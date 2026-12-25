# Simulator Preman, versi server sendiri

Isi paket: halaman game (`publik/`), server (`server.js`), menu Daftar dan Masuk (`daring.js`), dan pengaturan Docker.

## Memasang di Dokploy
1. Taruh isi folder ini di repo GitHub.
2. Di Dokploy, buat proyek baru, lalu **Create Service > Compose**, pilih repo itu. Compose Path: `./docker-compose.yml`.
3. Buka tab **Domains**, tambah domain untuk service `game`, port `3000`, dan nyalakan HTTPS. Arahkan DNS domain itu ke server. Kalau servernya memakai Cloudflare Tunnel, biarkan HTTPS di Dokploy mati (Cloudflare yang mengurusnya) dan tambahkan domainnya di Public Hostname tunnel.
4. Tekan **Deploy**. Cek `https://domainmu/sehat`, jawabannya harus `{"ok":true,...}`.

Domain wajib memakai HTTPS, karena password dikirim lewat sambungan ini. Kalau domainnya tidak lewat Cloudflare, ubah `CLOUDFLARE` menjadi `"0"` di `docker-compose.yml`.

## Mencoba di komputer sendiri
Butuh Node 22.13 atau lebih baru.

    npm install
    npm start

Lalu buka http://localhost:3000

## Data dan cadangan
Semua akun dan simpanan ada di satu berkas, `/data/preman.db`, di volume `data`. Volume ini tetap ada saat game diperbarui. Jangan hapus volumenya, dan buat cadangan berkala lewat menu backup volume di Dokploy.

## Pemain lupa password
Tidak ada email, jadi admin yang menggantinya. Jalankan di terminal container:

    node server.js sandi NamaPemain

Password baru muncul di layar dan semua sesi lamanya ditutup.

## Yang perlu diketahui
- Password disimpan sebagai hash scrypt, bukan teks aslinya.
- Satu akun hanya bisa main di satu tempat. Yang dibuka terakhir yang jalan.
- Chatroom menyimpan 500 pesan terakhir per ruang. Pesan pribadi hanya terkirim antar teman, tetapi admin server bisa membacanya di database.
- Uang, level, dan hasil tarung masih dihitung di browser pemain, jadi pemain yang paham teknis masih bisa curang.
- Jalankan satu container saja, jangan digandakan.
- Sepuluh bot bermain 24 jam lewat `bot.js`. Matikan dengan variabel lingkungan `BOT=0`. `/sehat` menulis jumlah pemain dan jumlah bot terpisah.
- `jalan.json` adalah peta jalan kaki untuk bot. Buat ulang bila tata kota berubah.

## Memperbarui game
`node rakit.mjs folder-game` menyalin versi baru ke `publik/`, lalu deploy ulang.
