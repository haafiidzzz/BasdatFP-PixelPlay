# Menyiapkan Supabase untuk PixelPlay

## Hubungkan project milikmu

1. Buat project baru di Supabase.
2. Buka **Project Settings → API** (atau **API Keys** pada dashboard baru), lalu salin Project URL dan publishable/anon key.
3. Salin `.env.example` menjadi `.env.local` di folder yang kamu jalankan (`pixelplay` atau `pixelplay/frontend`).
4. Isi nilai `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di `.env.local`, lalu restart Vite.
5. Jangan masukkan `service_role` key ke frontend atau commit `.env.local`.

Saat ini kedua salinan client membaca dua variabel tersebut. URL untuk gambar thumbnail di Library juga sekarang memakai URL yang sama.

## Data lama

Mengganti URL hanya mengalihkan aplikasi ke project baru; akun, game, pembelian, dan achievement tidak ikut berpindah. Jika temanmu memberi akses ekspor, ekspor data dari project lama lalu impor tabel yang sesuai ke project baru. Tanpa akses ekspor, isi game dan achievement perlu dimasukkan ulang. Pengguna juga perlu mendaftar ulang karena akun Supabase Auth tidak ikut tersalin melalui ekspor tabel biasa.

## Skema yang dibutuhkan

Project baru harus menyediakan tabel yang dipakai kode: `users`, `games`, `purchases`, `achievements`, `user_achievements`, `genres`, dan `game_genres`. Kolom yang dibaca/ditulis aplikasi terlihat di `src/services` dan halaman Genre. Buat tabel serta kebijakan Row Level Security (RLS) yang sesuai sebelum mengaktifkan aplikasi; jangan mematikan RLS untuk mengatasi error. Setelah konfigurasi Supabase dan isi tabel siap, jalankan `npm run dev` dari folder root.

Setelah membuat tabel dengan `supabase/schema.sql`, jalankan `supabase/seed.sql` di SQL Editor untuk menambahkan katalog game dan relasi genrenya. Seed ini aman dijalankan ulang. Jika schema sudah pernah dipasang tetapi halaman Toko masih kosong, cukup jalankan `seed.sql`.

Bucket Storage `game-thumbnail` perlu dibuat jika ingin thumbnail dari Supabase tampil. Atur kebijakan baca publik untuk bucket tersebut atau gunakan URL yang cocok dengan kebijakan Storage milikmu.
