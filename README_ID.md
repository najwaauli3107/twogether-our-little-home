# TWOGETHER — Our Little Home (Multiplayer Starter)

Paket ini adalah **fondasi multiplayer yang bisa dijalankan dan diuji**, bukan versi final seluruh game.

## Fitur yang sudah dibuat dalam paket ini
- Server Node.js + Express + Socket.IO.
- Membuat rumah dengan kode undangan 6 karakter.
- Pemain kedua dapat bergabung memakai kode.
- Maksimal 2 pemain per rumah.
- Posisi dan rotasi karakter disinkronkan secara real-time.
- Chat dua pemain melalui server.
- Tampilan 3D sederhana, kamera third-person, joystick sentuh, keyboard, dan tombol lompat.
- Endpoint pemeriksaan server: `/health`.

## Belum termasuk / belum boleh dianggap selesai
- Semua ruangan dan seluruh furnitur final.
- Character creator lengkap dan wardrobe.
- Seluruh resep, toko, inventaris, hewan peliharaan, misi, koin, pencapaian, serta mini-games.
- Penyimpanan akun dan progres permanen di database.
- Moderasi chat, autentikasi akun, perlindungan penyalahgunaan, dan pengujian beban.
- Pengujian pada berbagai perangkat Android.

Room dan pemain disimpan sementara di memori server. Jika server restart, sesi rumah akan hilang. Jangan gunakan paket ini untuk menyimpan data penting atau sebagai layanan publik final.

## Cara menjalankan di komputer
1. Install Node.js versi 20 atau lebih baru.
2. Ekstrak ZIP ini.
3. Buka terminal di folder hasil ekstrak.
4. Jalankan `npm install`.
5. Jalankan `npm start`.
6. Buka `http://localhost:10000`.

Untuk menguji dua pemain di perangkat berbeda, server harus memiliki URL publik dan kedua perangkat harus membuka URL yang sama.

## Deploy gratis melalui Render
1. Buat akun Render dan akun GitHub jika belum punya.
2. Upload seluruh isi folder ini ke repository GitHub.
3. Di Render pilih **New → Web Service**, lalu hubungkan repository.
4. Render dapat membaca `render.yaml`. Pastikan konfigurasi:
   - Build command: `npm install`
   - Start command: `npm start`
   - Runtime: Node
   - Plan: Free
5. Setelah deploy berhasil, buka URL `https://nama-aplikasi.onrender.com`.
6. Buat rumah dari perangkat pertama, salin kode, lalu masukkan kode dari perangkat kedua.

Catatan: Render Free dapat menghentikan layanan setelah 15 menit tanpa request atau pesan WebSocket masuk. Saat dibuka lagi, server bisa membutuhkan sekitar satu menit untuk aktif. Paket gratis cocok untuk uji coba, bukan jaminan layanan 24/7. Periksa batas terbaru sebelum deploy.

## Catatan Android
Untuk pengalaman terbaik, buka URL deploy melalui Chrome. Aktifkan mode landscape jika ingin area pandang lebih luas; layout tetap responsif pada layar ponsel.