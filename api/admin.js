// API admin KING NOKOS  (Vercel Serverless Function)
// Endpoint: POST /api/admin   header: Authorization: Bearer <access_token Supabase>
// Body JSON: { action: "credit" | "reply" | "close", ... }
//
// Membaca data (daftar tiket, pesan) dilakukan admin.html langsung ke Supabase lewat RLS.
// Hanya aksi yang mengubah data/saldo lewat API ini, memakai SERVICE ROLE KEY yang
// tersimpan di Environment Variables Vercel (tidak pernah dikirim ke browser).

const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const sb = (SUPABASE_URL && SERVICE_KEY)
  ? createClient(SUPABASE_URL, SERVICE_KEY, { auth: { persistSession: false, autoRefreshToken: false } })
  : null;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const send = (res, code, obj) => res.status(code).json(obj);

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch (e) { return null; }
}

// ubah pesan error Postgres jadi kode HTTP yang masuk akal
function fail(res, error) {
  const msg = error && error.message ? error.message : 'Terjadi kesalahan';
  if (error && error.code === '23505') return send(res, 409, { error: 'Permintaan ini sudah pernah diproses.' });
  if (/Bukan admin/i.test(msg)) return send(res, 403, { error: msg });
  if (/tidak ditemukan|sudah ditutup|tidak valid|kosong|wajib|belum dipilih/i.test(msg)) return send(res, 400, { error: msg });
  console.error('[api/admin]', error);
  return send(res, 500, { error: 'Server error: ' + msg });
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return send(res, 405, { error: 'Gunakan POST' });
  if (!sb) return send(res, 500, { error: 'SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY belum diisi di Vercel.' });

  // 1) siapa yang memanggil?
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return send(res, 401, { error: 'Belum masuk' });
  const { data: auth, error: authErr } = await sb.auth.getUser(token);
  if (authErr || !auth || !auth.user) return send(res, 401, { error: 'Sesi tidak valid, silakan masuk lagi.' });
  const admin = auth.user.id;

  // 2) harus admin
  const { data: prof, error: profErr } = await sb.from('kn_profiles').select('is_admin').eq('id', admin).maybeSingle();
  if (profErr) return fail(res, profErr);
  if (!prof || !prof.is_admin) return send(res, 403, { error: 'Akun ini bukan admin.' });

  const b = readBody(req);
  if (!b) return send(res, 400, { error: 'Body bukan JSON yang benar.' });

  try {
    // ---------- tambah saldo ----------
    if (b.action === 'credit') {
      const amount = Number(b.amount);
      if (!Number.isInteger(amount) || amount < 1 || amount > 50000000)
        return send(res, 400, { error: 'Nominal harus bilangan bulat 1 sampai 50.000.000.' });
      if (!UUID.test(String(b.request_id || '')))
        return send(res, 400, { error: 'request_id (UUID) wajib diisi.' });
      const ticket = b.ticket_id == null ? null : Number(b.ticket_id);
      const user = b.user_id == null ? null : String(b.user_id);
      if (ticket == null && !UUID.test(String(user || '')))
        return send(res, 400, { error: 'Pilih tiket atau user.' });
      if (ticket != null && !Number.isInteger(ticket)) return send(res, 400, { error: 'ticket_id tidak valid.' });

      const { data, error } = await sb.rpc('kn_admin_credit', {
        p_admin: admin,
        p_user: ticket != null ? null : user,
        p_ticket: ticket,
        p_amount: amount,
        p_note: String(b.note || '').slice(0, 60),
        p_request: b.request_id
      });
      if (error) return fail(res, error);
      return send(res, 200, { ok: true, ...data });
    }

    // ---------- balas chat ----------
    if (b.action === 'reply') {
      const ticket = Number(b.ticket_id);
      const body = String(b.body || '').trim();
      if (!Number.isInteger(ticket)) return send(res, 400, { error: 'ticket_id tidak valid.' });
      if (!body) return send(res, 400, { error: 'Pesan kosong.' });
      const { data, error } = await sb.rpc('kn_admin_reply', { p_admin: admin, p_ticket: ticket, p_body: body.slice(0, 500) });
      if (error) return fail(res, error);
      return send(res, 200, { ok: true, id: data });
    }

    // ---------- tutup tiket ----------
    if (b.action === 'close') {
      const ticket = Number(b.ticket_id);
      if (!Number.isInteger(ticket)) return send(res, 400, { error: 'ticket_id tidak valid.' });
      const { error } = await sb.rpc('kn_admin_close_ticket', { p_admin: admin, p_ticket: ticket });
      if (error) return fail(res, error);
      return send(res, 200, { ok: true });
    }

    return send(res, 400, { error: 'action tidak dikenal.' });
  } catch (e) {
    return fail(res, e);
  }
};
