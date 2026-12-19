# KING NOKOS: deposit lewat chat CS + panel admin

Alur: user pilih nominal, chat ke CS, bayar QRIS, kirim bukti transfer. Admin buka `admin.html`, cek chat, tekan **Tambah saldo**. Saldo user naik langsung (realtime) dan muncul konfetti.

## Isi folder
- `index.html` aplikasi user (login sekarang lewat Supabase, saldo disimpan di server)
- `admin.html` halaman khusus admin
- `api/admin.js` API (Vercel): tambah saldo, balas, tutup tiket
- `supabase.sql` semua tabel, aturan keamanan (RLS), fungsi, realtime, storage
- `config.js` isi URL dan anon key Supabase

## Langkah pasang
1. **Supabase**: buat project. Buka *SQL Editor*, tempel isi `supabase.sql`, tekan Run.
2. Supabase > *Authentication > Providers > Email*: matikan **Confirm email** (supaya daftar langsung masuk).
3. Supabase > *Project Settings > API*: salin **Project URL** dan **anon key** ke `config.js`.
4. **Vercel**: upload folder ini (lewat GitHub atau `npx vercel`). Di *Settings > Environment Variables* isi:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = service_role key (rahasia, jangan taruh di config.js atau GitHub publik)
   Lalu Redeploy.
5. **Jadikan dirimu admin**: daftar akun di aplikasi, lalu di SQL Editor jalankan
   `update public.kn_profiles set is_admin = true where email = 'emailmu@gmail.com';`
6. Buka `https://domainmu.vercel.app/admin.html`, masuk dengan akun itu.

## Keamanan yang sudah ada
- Saldo tidak bisa diubah dari browser user; hanya lewat fungsi server.
- Tambah saldo hanya lewat API yang mengecek akun admin, dan kebal klik ganda (`request_id`).
- Komisi referral 5% dikreditkan otomatis saat admin menambah saldo user yang diundang.
- Foto bukti transfer privat (hanya pemilik dan admin yang bisa lihat).

## Catatan
- Koreksi saldo salah tambah: lewat SQL Editor (`update public.kn_profiles set saldo = ... where email = ...`).
- Kode OTP belum pernah ada yang masuk karena `CODE_ENABLED=false` di kode lama, jadi semua pesanan berakhir refund. Sebelum menerima uang asli, pastikan layanan benar-benar jalan atau deposit bisa dikembalikan.
- Notifikasi "baru saja membeli" di aplikasi adalah data acak, bukan pembelian nyata. Menampilkannya sebagai aktivitas asli bisa menyesatkan pelanggan.
