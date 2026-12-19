-- =====================================================================
--  KING NOKOS  -  skema Supabase (deposit lewat chat CS + saldo aman)
--  Cara pakai: Supabase > SQL Editor > New query > tempel semua > Run
--  Aman dijalankan ulang. Semua nama diawali kn_ supaya tidak bentrok
--  dengan tabel proyek lain di Supabase yang sama.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. TABEL
-- ---------------------------------------------------------------------
create table if not exists public.kn_profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  name        text not null default 'Pengguna',
  saldo       bigint not null default 0 check (saldo >= 0),
  ref_code    text unique not null,
  referred_by text,
  ref_earn    bigint not null default 0,
  is_admin    boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists kn_profiles_refby on public.kn_profiles(referred_by);

create table if not exists public.kn_tickets (
  id              bigint generated always as identity primary key,
  user_id         uuid not null references public.kn_profiles(id) on delete cascade,
  amount_req      bigint not null default 0 check (amount_req >= 0),
  status          text not null default 'open' check (status in ('open','closed')),
  credited        bigint not null default 0,
  unread_admin    boolean not null default true,
  unread_user     boolean not null default false,
  last_message    text,
  last_message_at timestamptz not null default now(),
  created_at      timestamptz not null default now(),
  closed_at       timestamptz
);
-- satu pengguna hanya boleh punya satu tiket yang masih terbuka
create unique index if not exists kn_one_open_ticket on public.kn_tickets(user_id) where status = 'open';
create index if not exists kn_tickets_status on public.kn_tickets(status, last_message_at desc);

create table if not exists public.kn_messages (
  id         bigint generated always as identity primary key,
  ticket_id  bigint not null references public.kn_tickets(id) on delete cascade,
  sender     text not null check (sender in ('user','admin','system')),
  sender_id  uuid references auth.users(id) on delete set null,
  body       text check (char_length(body) <= 500),
  image_path text,
  created_at timestamptz not null default now(),
  check (body is not null or image_path is not null)
);
create index if not exists kn_messages_ticket on public.kn_messages(ticket_id, id);

create table if not exists public.kn_transactions (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references public.kn_profiles(id) on delete cascade,
  type          text not null check (type in ('masuk','keluar')),
  title         text not null,
  amount        bigint not null,          -- positif = masuk, negatif = keluar
  balance_after bigint not null,
  ticket_id     bigint,
  friend_id     uuid,                     -- diisi untuk komisi referral
  request_id    uuid unique,              -- mencegah kredit ganda (klik dua kali)
  created_at    timestamptz not null default now()
);
create index if not exists kn_tx_user on public.kn_transactions(user_id, created_at desc);

create table if not exists public.kn_orders (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.kn_profiles(id) on delete cascade,
  svc        text not null,
  num        text not null,
  st         text not null default 'menunggu' check (st in ('menunggu','sukses','batal','refund')),
  price      bigint not null check (price > 0),
  cancelled  boolean not null default false,
  created_at timestamptz not null default now(),
  exp_at     timestamptz not null
);
create index if not exists kn_orders_user on public.kn_orders(user_id, id desc);

-- ---------------------------------------------------------------------
-- 2. FUNGSI BANTU
-- ---------------------------------------------------------------------
create or replace function public.kn_is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.kn_profiles where id = auth.uid()), false)
$$;

create or replace function public.kn_rp(n bigint)
returns text language sql immutable as $$
  select 'Rp ' || replace(to_char(n, 'FM999,999,999,999'), ',', '.')
$$;

create or replace function public.kn_gen_ref_code()
returns text language plpgsql as $$
declare a text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  loop
    c := 'PING-';
    for i in 1..4 loop
      c := c || substr(a, 1 + floor(random() * length(a))::int, 1);
    end loop;
    exit when not exists (select 1 from public.kn_profiles where ref_code = c);
  end loop;
  return c;
end $$;

-- profil dibuat otomatis saat akun email baru terdaftar (login anonim dilewati)
create or replace function public.kn_handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_name text; v_ref text;
begin
  if new.email is null then return new; end if;
  v_name := left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'name'), ''), split_part(new.email, '@', 1)), 24);
  v_ref  := upper(trim(coalesce(new.raw_user_meta_data ->> 'ref', '')));
  if v_ref = '' or not exists (select 1 from public.kn_profiles where ref_code = v_ref) then v_ref := null; end if;
  insert into public.kn_profiles (id, email, name, ref_code, referred_by)
  values (new.id, new.email, v_name, public.kn_gen_ref_code(), v_ref)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists kn_on_auth_user_created on auth.users;
create trigger kn_on_auth_user_created
  after insert on auth.users for each row execute function public.kn_handle_new_user();

-- ---------------------------------------------------------------------
-- 3. TRIGGER PESAN (validasi + update ringkasan tiket)
-- ---------------------------------------------------------------------
create or replace function public.kn_msg_before()
returns trigger language plpgsql security definer set search_path = public as $$
declare t public.kn_tickets; last_at timestamptz;
begin
  select * into t from public.kn_tickets where id = new.ticket_id;
  if not found then raise exception 'Tiket tidak ditemukan'; end if;
  if t.status <> 'open' and new.sender <> 'system' then
    raise exception 'Tiket sudah ditutup';
  end if;
  if new.sender = 'user' then
    select max(created_at) into last_at from public.kn_messages
      where ticket_id = new.ticket_id and sender = 'user';
    if last_at is not null and now() - last_at < interval '1 second' then
      raise exception 'Terlalu cepat, tunggu sebentar';
    end if;
  end if;
  return new;
end $$;

create or replace function public.kn_msg_after()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.kn_tickets set
    last_message    = coalesce(left(new.body, 80), '[foto]'),
    last_message_at = new.created_at,
    unread_admin = case when new.sender = 'user'  then true  when new.sender = 'admin' then false else unread_admin end,
    unread_user  = case when new.sender in ('admin','system') then true else unread_user end
  where id = new.ticket_id;
  return new;
end $$;

drop trigger if exists kn_msg_before_ins on public.kn_messages;
create trigger kn_msg_before_ins before insert on public.kn_messages
  for each row execute function public.kn_msg_before();
drop trigger if exists kn_msg_after_ins on public.kn_messages;
create trigger kn_msg_after_ins after insert on public.kn_messages
  for each row execute function public.kn_msg_after();

-- ---------------------------------------------------------------------
-- 4. HAK AKSES + RLS
--    Klien (anon / authenticated) hanya boleh MEMBACA dan mengirim pesan.
--    Semua perubahan saldo lewat fungsi di bawah, bukan update langsung.
-- ---------------------------------------------------------------------
revoke all on public.kn_profiles, public.kn_tickets, public.kn_messages,
              public.kn_transactions, public.kn_orders from anon, authenticated;

grant select on public.kn_profiles, public.kn_tickets, public.kn_messages,
                public.kn_transactions, public.kn_orders to authenticated;
grant update (name) on public.kn_profiles to authenticated;
grant insert on public.kn_messages to authenticated;
grant update (unread_admin) on public.kn_tickets to authenticated;   -- hanya admin lolos policy

alter table public.kn_profiles     enable row level security;
alter table public.kn_tickets      enable row level security;
alter table public.kn_messages     enable row level security;
alter table public.kn_transactions enable row level security;
alter table public.kn_orders       enable row level security;

drop policy if exists kn_profiles_sel   on public.kn_profiles;
drop policy if exists kn_profiles_upd   on public.kn_profiles;
drop policy if exists kn_tickets_sel    on public.kn_tickets;
drop policy if exists kn_tickets_upd    on public.kn_tickets;
drop policy if exists kn_messages_sel   on public.kn_messages;
drop policy if exists kn_messages_ins   on public.kn_messages;
drop policy if exists kn_tx_sel         on public.kn_transactions;
drop policy if exists kn_orders_sel     on public.kn_orders;

create policy kn_profiles_sel on public.kn_profiles for select to authenticated
  using (id = auth.uid() or public.kn_is_admin());
create policy kn_profiles_upd on public.kn_profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

create policy kn_tickets_sel on public.kn_tickets for select to authenticated
  using (user_id = auth.uid() or public.kn_is_admin());
create policy kn_tickets_upd on public.kn_tickets for update to authenticated
  using (public.kn_is_admin()) with check (public.kn_is_admin());

create policy kn_messages_sel on public.kn_messages for select to authenticated
  using (public.kn_is_admin()
         or exists (select 1 from public.kn_tickets t where t.id = ticket_id and t.user_id = auth.uid()));
create policy kn_messages_ins on public.kn_messages for insert to authenticated
  with check (
    sender = 'user' and sender_id = auth.uid()
    and exists (select 1 from public.kn_tickets t
                where t.id = ticket_id and t.user_id = auth.uid() and t.status = 'open')
    and (image_path is null or image_path like auth.uid()::text || '/%')
  );

create policy kn_tx_sel on public.kn_transactions for select to authenticated
  using (user_id = auth.uid() or public.kn_is_admin());
create policy kn_orders_sel on public.kn_orders for select to authenticated
  using (user_id = auth.uid() or public.kn_is_admin());

-- ---------------------------------------------------------------------
-- 5. FUNGSI UNTUK PENGGUNA (dipanggil dari index.html lewat supabase.rpc)
-- ---------------------------------------------------------------------
create or replace function public.kn_check_ref_code(p_code text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.kn_profiles where ref_code = upper(trim(p_code)))
$$;

create or replace function public.kn_apply_ref_code(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare me public.kn_profiles; inv public.kn_profiles;
begin
  select * into me from public.kn_profiles where id = auth.uid() for update;
  if not found then raise exception 'Belum masuk'; end if;
  if me.referred_by is not null then raise exception 'Akun ini sudah memakai kode referral'; end if;
  p_code := upper(trim(p_code));
  select * into inv from public.kn_profiles where ref_code = p_code;
  if not found then raise exception 'Kode referral tidak ditemukan'; end if;
  if inv.id = me.id then raise exception 'Kode milikmu sendiri tidak bisa dipakai'; end if;
  if inv.referred_by = me.ref_code then raise exception 'Kode ini milik orang yang kamu undang'; end if;
  update public.kn_profiles set referred_by = p_code where id = me.id;
end $$;

create or replace function public.kn_my_referrals()
returns table (name text, earn bigint, joined timestamptz)
language sql stable security definer set search_path = public as $$
  select p.name,
         coalesce((select sum(t.amount) from public.kn_transactions t
                   where t.user_id = auth.uid() and t.friend_id = p.id), 0)::bigint,
         p.created_at
  from public.kn_profiles p
  where p.referred_by = (select ref_code from public.kn_profiles where id = auth.uid())
  order by p.created_at desc
$$;

-- buka tiket deposit (kalau sudah ada yang terbuka, dipakai yang itu)
create or replace function public.kn_open_ticket(p_amount bigint)
returns public.kn_tickets language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); t public.kn_tickets; amt bigint := greatest(coalesce(p_amount, 0), 0);
begin
  if u is null then raise exception 'Belum masuk'; end if;
  if amt > 100000000 then raise exception 'Nominal terlalu besar'; end if;
  select * into t from public.kn_tickets where user_id = u and status = 'open';
  if found then return t; end if;
  begin
    insert into public.kn_tickets (user_id, amount_req) values (u, amt) returning * into t;
  exception when unique_violation then
    select * into t from public.kn_tickets where user_id = u and status = 'open';
    return t;
  end;
  insert into public.kn_messages (ticket_id, sender, sender_id, body)
  values (t.id, 'user', u,
          case when amt > 0 then 'Halo CS, saya mau deposit ' || public.kn_rp(amt) || '.'
               else 'Halo CS, saya mau deposit.' end);
  insert into public.kn_messages (ticket_id, sender, body)
  values (t.id, 'system',
          'Tiket deposit dibuka. Bayar lewat QRIS di kartu Info pembayaran, lalu kirim foto bukti transfer di sini. Admin akan mengecek dan menambahkan saldomu.');
  select * into t from public.kn_tickets where id = t.id;
  return t;
end $$;

create or replace function public.kn_mark_read(p_ticket bigint)
returns void language sql security definer set search_path = public as $$
  update public.kn_tickets set unread_user = false where id = p_ticket and user_id = auth.uid()
$$;

-- pesan nomor: saldo dipotong di server
create or replace function public.kn_place_order(p_svc text, p_num text, p_price bigint)
returns json language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); s bigint; o public.kn_orders;
begin
  if u is null then raise exception 'Belum masuk'; end if;
  if p_price is null or p_price <= 0 or p_price > 100000000 then raise exception 'Harga tidak valid'; end if;
  update public.kn_profiles set saldo = saldo - p_price where id = u and saldo >= p_price returning saldo into s;
  if not found then raise exception 'Saldo kurang'; end if;
  insert into public.kn_orders (user_id, svc, num, price, exp_at)
  values (u, left(p_svc, 60), left(p_num, 30), p_price, now() + interval '183 seconds')
  returning * into o;
  insert into public.kn_transactions (user_id, type, title, amount, balance_after)
  values (u, 'keluar', 'Beli ' || o.svc, -p_price, s);
  return json_build_object('order', row_to_json(o), 'saldo', s);
end $$;

-- refund: otomatis setelah 183 detik, atau dibatalkan pengguna kapan saja
create or replace function public.kn_refund_order(p_id bigint, p_cancel boolean default false)
returns json language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); o public.kn_orders; s bigint;
begin
  if u is null then raise exception 'Belum masuk'; end if;
  select * into o from public.kn_orders where id = p_id and user_id = u for update;
  if not found then raise exception 'Pesanan tidak ditemukan'; end if;
  if o.st <> 'menunggu' then
    return json_build_object('refunded', false, 'saldo', (select saldo from public.kn_profiles where id = u));
  end if;
  if not p_cancel and now() < o.exp_at - interval '3 seconds' then
    raise exception 'Belum waktunya refund';
  end if;
  update public.kn_orders set st = 'refund', cancelled = coalesce(p_cancel, false) where id = o.id;
  update public.kn_profiles set saldo = saldo + o.price where id = u returning saldo into s;
  insert into public.kn_transactions (user_id, type, title, amount, balance_after)
  values (u, 'masuk',
          case when p_cancel then 'Refund ' || o.svc || ' (dibatalkan)' else 'Refund ' || o.svc end,
          o.price, s);
  return json_build_object('refunded', true, 'saldo', s);
end $$;

-- refund semua pesanan kedaluwarsa (dipanggil saat masuk, kalau tab sempat ditutup)
create or replace function public.kn_settle_orders()
returns json language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); o public.kn_orders; s bigint; n int := 0;
begin
  if u is null then raise exception 'Belum masuk'; end if;
  for o in select * from public.kn_orders where user_id = u and st = 'menunggu' and exp_at <= now() for update loop
    update public.kn_orders set st = 'refund' where id = o.id;
    update public.kn_profiles set saldo = saldo + o.price where id = u;
    select saldo into s from public.kn_profiles where id = u;
    insert into public.kn_transactions (user_id, type, title, amount, balance_after)
    values (u, 'masuk', 'Refund ' || o.svc, o.price, s);
    n := n + 1;
  end loop;
  return json_build_object('settled', n, 'saldo', (select saldo from public.kn_profiles where id = u));
end $$;

create or replace function public.kn_clear_orders()
returns integer language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  delete from public.kn_orders where user_id = auth.uid() and st <> 'menunggu';
  get diagnostics n = row_count;
  return n;
end $$;

-- ---------------------------------------------------------------------
-- 6. FUNGSI ADMIN  (HANYA bisa dipanggil lewat API dengan service_role key)
-- ---------------------------------------------------------------------
create or replace function public.kn_admin_credit(
  p_admin uuid, p_user uuid, p_ticket bigint, p_amount bigint, p_note text, p_request uuid)
returns json language plpgsql security definer set search_path = public as $$
declare t public.kn_tickets; u public.kn_profiles; inv public.kn_profiles;
        s bigint; s2 bigint; comm bigint := 0; note text := nullif(trim(coalesce(p_note, '')), '');
begin
  if not exists (select 1 from public.kn_profiles where id = p_admin and is_admin) then
    raise exception 'Bukan admin';
  end if;
  if p_request is null then raise exception 'request_id wajib diisi'; end if;
  if p_amount is null or p_amount < 1 or p_amount > 50000000 then
    raise exception 'Nominal tidak valid (1 sampai 50.000.000)';
  end if;

  -- permintaan yang sama (misalnya klik dua kali) tidak dikredit lagi
  select balance_after into s from public.kn_transactions where request_id = p_request;
  if found then
    return json_build_object('duplicate', true, 'saldo', s);
  end if;

  if p_ticket is not null then
    select * into t from public.kn_tickets where id = p_ticket;
    if not found then raise exception 'Tiket tidak ditemukan'; end if;
    p_user := t.user_id;
  end if;
  if p_user is null then raise exception 'User belum dipilih'; end if;

  update public.kn_profiles set saldo = saldo + p_amount where id = p_user returning saldo into s;
  if not found then raise exception 'User tidak ditemukan'; end if;

  insert into public.kn_transactions (user_id, type, title, amount, balance_after, ticket_id, request_id)
  values (p_user, 'masuk', 'Deposit via CS' || coalesce(' (' || left(note, 40) || ')', ''),
          p_amount, s, p_ticket, p_request);

  if p_ticket is not null then
    update public.kn_tickets set credited = credited + p_amount where id = p_ticket;
    insert into public.kn_messages (ticket_id, sender, body)
    values (p_ticket, 'system',
            'Deposit ' || public.kn_rp(p_amount) || ' berhasil ditambahkan. Saldo kamu sekarang ' || public.kn_rp(s) || '.');
  end if;

  -- komisi referral 5% untuk pengundang
  select * into u from public.kn_profiles where id = p_user;
  if u.referred_by is not null then
    select * into inv from public.kn_profiles where ref_code = u.referred_by;
    if found and inv.id <> u.id then
      comm := floor(p_amount * 0.05);
      if comm > 0 then
        update public.kn_profiles set saldo = saldo + comm, ref_earn = ref_earn + comm
          where id = inv.id returning saldo into s2;
        insert into public.kn_transactions (user_id, type, title, amount, balance_after, friend_id)
        values (inv.id, 'masuk', 'Komisi referral 5% dari ' || u.name, comm, s2, u.id);
      end if;
    end if;
  end if;

  return json_build_object('duplicate', false, 'saldo', s, 'commission', comm, 'user_id', p_user);
end $$;

create or replace function public.kn_admin_reply(p_admin uuid, p_ticket bigint, p_body text)
returns bigint language plpgsql security definer set search_path = public as $$
declare mid bigint; b text := trim(coalesce(p_body, ''));
begin
  if not exists (select 1 from public.kn_profiles where id = p_admin and is_admin) then
    raise exception 'Bukan admin';
  end if;
  if b = '' then raise exception 'Pesan kosong'; end if;
  insert into public.kn_messages (ticket_id, sender, sender_id, body)
  values (p_ticket, 'admin', p_admin, left(b, 500)) returning id into mid;
  return mid;
end $$;

create or replace function public.kn_admin_close_ticket(p_admin uuid, p_ticket bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.kn_profiles where id = p_admin and is_admin) then
    raise exception 'Bukan admin';
  end if;
  if not exists (select 1 from public.kn_tickets where id = p_ticket and status = 'open') then
    raise exception 'Tiket tidak ditemukan atau sudah ditutup';
  end if;
  insert into public.kn_messages (ticket_id, sender, body)
  values (p_ticket, 'system', 'Tiket ditutup oleh admin. Kamu bisa membuka tiket baru kapan saja lewat menu Deposit.');
  update public.kn_tickets
     set status = 'closed', closed_at = now(), unread_admin = false, unread_user = true
   where id = p_ticket;
end $$;

-- ---------------------------------------------------------------------
-- 7. IZIN EKSEKUSI FUNGSI
-- ---------------------------------------------------------------------
revoke execute on function
  public.kn_check_ref_code(text), public.kn_apply_ref_code(text), public.kn_my_referrals(),
  public.kn_open_ticket(bigint), public.kn_mark_read(bigint),
  public.kn_place_order(text, text, bigint), public.kn_refund_order(bigint, boolean),
  public.kn_settle_orders(), public.kn_clear_orders(),
  public.kn_admin_credit(uuid, uuid, bigint, bigint, text, uuid),
  public.kn_admin_reply(uuid, bigint, text), public.kn_admin_close_ticket(uuid, bigint)
  from public, anon, authenticated;

grant execute on function public.kn_check_ref_code(text) to anon, authenticated;
grant execute on function
  public.kn_apply_ref_code(text), public.kn_my_referrals(),
  public.kn_open_ticket(bigint), public.kn_mark_read(bigint),
  public.kn_place_order(text, text, bigint), public.kn_refund_order(bigint, boolean),
  public.kn_settle_orders(), public.kn_clear_orders()
  to authenticated;
grant execute on function
  public.kn_admin_credit(uuid, uuid, bigint, bigint, text, uuid),
  public.kn_admin_reply(uuid, bigint, text), public.kn_admin_close_ticket(uuid, bigint)
  to service_role;

-- ---------------------------------------------------------------------
-- 8. REALTIME (pesan masuk dan saldo berubah langsung tampil)
-- ---------------------------------------------------------------------
do $$ begin
  begin alter publication supabase_realtime add table public.kn_messages; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.kn_tickets;  exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.kn_profiles; exception when duplicate_object then null; end;
end $$;

-- ---------------------------------------------------------------------
-- 9. STORAGE: foto bukti transfer (privat, maks 2,5 MB)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('deposit-proofs', 'deposit-proofs', false, 2621440, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "kn_proof_insert" on storage.objects;
drop policy if exists "kn_proof_select" on storage.objects;
create policy "kn_proof_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'deposit-proofs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "kn_proof_select" on storage.objects for select to authenticated
  using (bucket_id = 'deposit-proofs'
         and ((storage.foldername(name))[1] = auth.uid()::text or public.kn_is_admin()));

-- ---------------------------------------------------------------------
-- 10. JADIKAN AKUNMU ADMIN
--     1) daftar dulu di aplikasi pakai email admin
--     2) hapus tanda -- di baris bawah, ganti emailnya, lalu Run
-- ---------------------------------------------------------------------
-- update public.kn_profiles set is_admin = true where email = 'emailadminmu@gmail.com';
