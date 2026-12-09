# Halaman User (Mock UI)

Tanggal: 2026-12-09  
Acuan: `docs/design/Beranda.png`, `Jadwal.png`, `Riwayat.png`, `Profil.png`, `Materi.png`, `Member.png`, `Drawer.png`

Semua halaman di bawah ini adalah **frontend dengan data mock**. Belum ada login, API, database, QR asli, atau perhitungan tarif. Keputusan produk yang belum final tetap merujuk ke `PRD.md` dan `docs/DECISIONS.md`.

## Route

| Route | Layar | Acuan | Isi dan interaksi |
| --- | --- | --- | --- |
| `/user` | Beranda | `Beranda.png` | Sapaan Karina, minggu 6–13 Des, ringkasan 3 sesi, pilih Sesi 1/2, QR Absen drawer, kartu membership. Dock nav Beranda/Jadwal/Riwayat/Profil tampil di semua route user. |
| `/user/jadwal` | Jadwal | `Jadwal.png` | Kelas Muay Thai Sen · Rab · Jum, sesi 19.00–21.00 dan 21.00–23.00, jadwal minggu ini/depan, tombol Absen hari ini, info kelas Boxing. |
| `/user/materi` | Materi | `Materi.png` | Kurikulum Boxing 12 pertemuan/4 minggu, toggle Boxing/Muay Thai, accordion materi. Tautan masuk dari Profil; topbar tanpa tombol kembali. |
| `/user/riwayat` | Riwayat Absensi | `Riwayat.png` | Ringkasan 2 hadir/1 tidak hadir/9 sisa, filter Semua/Hadir/Tidak hadir, daftar riwayat. |
| `/user/profil` | Profil | `Profil.png` | Avatar, kelas/status, kartu Keanggotaan dan Data diri, tautan Materi latihan, Perpanjang member, Keluar. Ikon pensil edit profil ada di topbar kanan. |
| `/user/perpanjang` | Perpanjang Member | `Member.png` | Status member, paket 1/3/6 bulan, pilihan kelas, total placeholder, tombol pembayaran. |

## Data dan komponen

- Data mock: `web/src/lib/data/user.ts` (member, jadwal, absensi, kurikulum, paket, kelas).
- Shell halaman, topbar, bottom nav, dan toast: `web/src/components/fcc/user/user-shell.tsx`.
- Latar area user memakai komponen React Bits `Heatwave` di `web/src/components/Heatwave.tsx` dengan palette default; kartu header dan ringkasan Beranda memakai glass transparan. Topbar semua halaman user tidak memakai tombol kembali.
- Skala tipografi Beranda dibuat ringkas (nama/judul 18 px, angka sesi utama 44 px, metrik 20 px, label 10–13 px) dengan padding kartu yang dirapatkan agar pas di viewport pendek 1495×766 dan tetap aman di 390×1000.
- Dock navigasi pengguna dirender di `web/src/app/user/layout.tsx`, sehingga tampil di semua halaman `/user/*`; dashboard Admin tidak memakainya. Tab aktif mengikuti route, sedangkan Materi dan Perpanjang menandai tab Profil.
- QR dekoratif: `web/src/components/fcc/user/mock-qr.tsx`.
- Drawer QR: `QrSheet` di `web/src/components/fcc/user/qr-sheet.tsx`, memakai `MockQr` dan komponen `Sheet` yang sudah ada di `web/src/components/ui/sheet.tsx`. Hanya dipasang dari Beranda; tidak ada markup drawer QR di halaman lain.
- Font halaman user: Plus Jakarta Sans lewat `web/src/app/user/layout.tsx`; tidak mengubah font dashboard Admin.

## Interaksi yang berfungsi (state lokal)

- Pilih sesi di Beranda; QR drawer menampilkan sesi yang dipilih.
- Filter riwayat.
- Toggle kurikulum dan accordion materi.
- Pilih paket dan kelas perpanjangan.
- Tombol yang belum punya alur backend menampilkan toast: notifikasi kosong, Keluar, dan pembayaran.
- Ikon pensil di topbar Profil baru menampilkan toast placeholder; form edit profil belum dibuat.

## Batasan dan keputusan yang masih terbuka

- **Q5/Q9/Q10/Q18 belum diputuskan.** Data jadwal dan QR berasal dari desain; tidak ada login, identifikasi member, token QR, atau masa berlaku QR.
- **Tarif ditunda (Q18).** Semua harga di halaman Perpanjang tetap `Rp [HARGA]`; tidak ada total atau perhitungan otomatis. Tombol pembayaran hanya menampilkan notice. Aturan periode/perpanjangan (Q2/Q3) belum diterapkan.
- **Materi Muay Thai belum punya isi.** Gambar hanya menyediakan kurikulum Boxing; tab Muay Thai menampilkan keadaan kosong dan tidak mengarang materi.
- **Materi tidak masuk bottom nav.** Bottom nav desain tetap 4 tab; tautan Materi diletakkan di kartu Keanggotaan Profil.
- **Belum ada tautan dari `/`.** Halaman user diakses lewat route langsung; halaman publik `/` tetap placeholder agar tidak menambah scope Fase 1.
- QR absen adalah pola dekoratif, bukan QR yang dapat dipindai. Verifikasi dan kuota tetap pekerjaan backend Fase 6.
