# TASKS: Camp Management System

> Daftar pekerjaan berurutan. Centang `[x]` saat selesai. Rujukan kebutuhan ada di `PRD.md`, aturan kerja di `AGENTS.md`.

Legenda: `[x]` selesai, `[ ]` belum, `[~]` sedang dikerjakan.

Aturan per fase:

- **Tanya dulu:** pertanyaan yang harus dijawab user sebelum menulis kode (kode Q merujuk `PRD.md` bagian 11). Tunggu jawaban, catat di `docs/DECISIONS.md`.
- **Cek akhir:** pertanyaan yang harus dijawab dengan bukti (file, test, output perintah) sebelum fase dicentang selesai.
- **Cek jalur:** pertanyaan agar tidak keluar jalur. Dijawab setelah Cek akhir; jawaban yang "ya" berarti ada pekerjaan di luar fase yang harus dibatalkan atau dilaporkan.
- Kerjakan satu fase per sesi, berurutan. Jangan menyentuh hal di luar fase.

---

## Fase 0: Setup Project

**Tanya dulu:** Q1 (stack dan deploy).

- [x] Putuskan stack dan catat di `docs/DECISIONS.md`
- [x] Inisialisasi project dan struktur folder
- [x] Script `dev`, `build`, `test`, `lint`
- [x] `.env.example` tanpa nilai rahasia, `.gitignore`
- [x] `README.md` cara menjalankan lokal

**Cek akhir:**

- [x] Apakah `dev`, `build`, `lint`, `test` jalan tanpa error?
- [x] Apakah `.env.example` bebas secret?
- [x] Apakah belum ada fitur bisnis yang dibuat?

**Cek jalur:**

- [x] Apakah ada tabel, halaman, atau logika bisnis yang ikut dibuat? (Itu mulai Fase 1.)
- [x] Apakah ada dependency yang tidak dibutuhkan untuk setup?

## Fase 1: Database dan Login Admin

**Tanya dulu:** Q4 (menentukan field member); login Admin pakai email atau username?

- [ ] Skema database untuk semua entitas di `PRD.md` bagian 8
- [ ] Constraint unik: absensi (member + sesi) dan token QR
- [ ] Seed jenis kelas (Boxing, Muay Thai)
- [ ] Login/logout Admin, password di-hash
- [ ] Role Admin dan Super Admin, middleware kontrol akses
- [ ] Seed akun Super Admin lewat env atau perintah CLI
- [ ] Audit log dasar (aktor, aktivitas, objek, waktu, nilai sebelum/sesudah)

**Cek akhir:**

- [ ] Apakah migrasi jalan dari nol?
- [ ] Apakah route Admin tanpa login ditolak, dan Admin biasa ditolak di route Super Admin?
- [ ] Apakah password tersimpan sebagai hash dan tidak muncul di log?

**Cek jalur:**

- [ ] Apakah ada field di skema yang tidak ada di `PRD.md` bagian 8?
- [ ] Apakah saya membuat form publik, tarif, atau pembayaran? (Itu Fase 2 dan 3.)

## Fase 2: Tarif, Halaman Utama, dan Pendaftaran Member

**Tanya dulu:** field wajib form pendaftaran apa saja? Bagaimana user melihat status tanpa login (Q12)?

- [ ] Tarif di database (membership dan visit, Pelajar dan Umum)
- [ ] Fungsi hitung tarif berdasarkan jenis dan kategori
- [ ] Halaman utama dengan tombol Member dan Visit
- [ ] Menu Member dengan pilihan Absen dan Daftar
- [ ] Form pendaftaran dengan validasi server
- [ ] Pendaftaran tersimpan berstatus Pending
- [ ] Halaman status pendaftaran
- [ ] Pengaturan tarif untuk Super Admin (Should)

**Cek akhir:**

- [ ] Apakah tidak ada angka tarif di kode UI?
- [ ] Apakah validasi dilakukan di server, bukan hanya UI?
- [ ] Apakah pendaftaran baru selalu Pending?
- [ ] Apakah AC-01 dan AC-02 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya membuat persetujuan Admin, pembayaran, atau aktivasi membership? (Itu Fase 3.)
- [ ] Apakah saya menambah tarif atau biaya di luar empat nilai di PRD (diskon, biaya pendaftaran)?

## Fase 3: Persetujuan Pendaftaran dan Membership

**Tanya dulu:** Q2 (periode), Q3 (perpanjangan), Q8 (pembayaran).

- [ ] Antrean pendaftaran untuk Admin
- [ ] Setujui/tolak pendaftaran dengan alasan
- [ ] Konfirmasi pembayaran manual dan catat transaksi membership (snapshot tarif)
- [ ] Buat profil member dan membership aktif
- [ ] Perpanjangan membership (periode baru, riwayat lama tetap)
- [ ] Daftar membership akan/sudah berakhir (Should)
- [ ] Audit log persetujuan dan pembayaran

**Cek akhir:**

- [ ] Apakah membership hanya aktif setelah disetujui **dan** lunas?
- [ ] Apakah klik setujui dua kali tidak membuat data ganda?
- [ ] Apakah snapshot tarif tersimpan di transaksi?
- [ ] Apakah AC-03 dan AC-11 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya menyentuh visit/QR (Fase 4) atau absensi (Fase 6)?
- [ ] Apakah saya membuat status baru di luar yang ada di BR-07?

## Fase 4: Visit, QR, dan Verifikasi Admin

**Tanya dulu:** Q6 (kuota Visit), Q10 (masa berlaku QR), Q11 (perangkat scan).

- [ ] Form Visit dengan tarif per kategori
- [ ] Pembuatan token QR acak, sekali pakai, dengan masa berlaku
- [ ] Tampilan QR/barcode untuk user
- [ ] Halaman Scan/Verifikasi Admin (scan atau input manual)
- [ ] Tampilkan detail visit, setujui/tolak dengan alasan
- [ ] Konfirmasi pembayaran visit dan catat pemasukan
- [ ] Simpan admin dan waktu verifikasi, tandai token terpakai
- [ ] Riwayat visit dengan filter tanggal dan kategori

**Cek akhir:**

- [ ] Apakah QR tidak valid, kedaluwarsa, dan sudah terpakai ditolak?
- [ ] Apakah Visit tidak bisa disetujui tanpa pembayaran dikonfirmasi?
- [ ] Apakah approve dua kali tidak membuat pemasukan ganda?
- [ ] Apakah AC-04, AC-05, AC-08 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya membuat kelas, sesi, atau absensi? (Itu Fase 5 dan 6.)
- [ ] Apakah saya menerapkan kuota untuk Visit padahal Q6 belum dijawab?

## Fase 5: Kelas dan Sesi

**Tanya dulu:** Q5 (jadwal kelas).

- [ ] CRUD sesi Boxing dan Muay Thai oleh Admin
- [ ] Kapasitas default 20, tidak bisa diatur lebih
- [ ] Tampilan jadwal sesi

**Cek akhir:**

- [ ] Apakah kapasitas tidak bisa melebihi 20?
- [ ] Apakah hanya Boxing dan Muay Thai yang tersedia?

**Cek jalur:**

- [ ] Apakah saya membuat alur absen atau QR absensi? (Itu Fase 6.)
- [ ] Apakah ada jenis kelas selain Boxing dan Muay Thai, atau kapasitas selain maksimal 20?

## Fase 6: Alur Absen Member dan Kuota

**Tanya dulu:** Q9 (login member), Q7 (reservasi kuota).

- [ ] Identifikasi member sesuai keputusan Q9
- [ ] Pilih tanggal, sesi, dan kelas
- [ ] Validasi: membership aktif, absensi ganda, kuota
- [ ] Buat QR absensi (Pending)
- [ ] Reservasi kuota aman terhadap permintaan bersamaan
- [ ] Lepas kuota saat QR ditolak atau kedaluwarsa
- [ ] Halaman status absensi untuk member

**Cek akhir:**

- [ ] Apakah ada test konkurensi (30 permintaan bersamaan, sesi kapasitas 20) dan hasilnya tidak pernah lebih dari 20?
- [ ] Apakah member tidak aktif ditolak?
- [ ] Apakah kuota kembali saat QR ditolak atau kedaluwarsa?
- [ ] Apakah AC-06 dan AC-07 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya membuat persetujuan Admin untuk absensi atau dashboard? (Itu Fase 7.)
- [ ] Apakah mekanisme login/identifikasi member sesuai jawaban Q9, bukan asumsi saya?

## Fase 7: Verifikasi Absensi dan Dashboard

**Tanya dulu:** siapa yang boleh koreksi absensi (Admin atau Super Admin)?

- [ ] Admin setujui/tolak absensi di halaman Scan
- [ ] Cek ulang membership saat Admin menyetujui
- [ ] Koreksi absensi dengan alasan dan audit log
- [ ] Dashboard: member aktif/akan berakhir, antrean, absensi harian/mingguan/bulanan
- [ ] Filter rekap per kelas (Boxing/Muay Thai)
- [ ] Penggunaan kapasitas per sesi dan visit per kategori

**Cek akhir:**

- [ ] Apakah membership kedaluwarsa setelah QR dibuat tetap ditolak saat verifikasi?
- [ ] Apakah approve dua kali tidak membuat absensi ganda?
- [ ] Apakah angka dashboard cocok dengan data mentah?
- [ ] Apakah AC-08 dan AC-09 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya menyentuh keuangan? (Itu Fase 8.)
- [ ] Apakah saya menambah pengiriman notifikasi ke kanal luar padahal Q12 belum menjawab itu?

## Fase 8: Keuangan

**Tanya dulu:** kategori pengeluaran apa saja? Bukti berupa unggah file atau cukup catatan?

- [ ] Form dan daftar pengeluaran
- [ ] Rekap pemasukan membership dan visit per kategori
- [ ] Cashflow bersih per periode (pemasukan terkonfirmasi − pengeluaran)
- [ ] Filter tanggal, minggu, bulan, dan jenis transaksi
- [ ] Riwayat transaksi dengan admin pencatat

**Cek akhir:**

- [ ] Apakah hanya transaksi terkonfirmasi yang masuk pemasukan?
- [ ] Apakah ada test cashflow dengan data contoh yang cocok dengan hitungan manual?
- [ ] Apakah AC-10 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya menambah laporan, ekspor, atau saldo kas di luar `PRD.md`?
- [ ] Apakah ada jenis transaksi selain membership dan visit?

## Fase 9: Pengujian Akhir

**Tanya dulu:** tidak ada.

- [ ] Test alur: daftar → aktivasi → absen → verifikasi
- [ ] Test alur: visit → verifikasi → pemasukan
- [ ] Test akses per role di semua route Admin
- [ ] Pastikan tidak ada secret di repo
- [ ] Jalankan seluruh lint, typecheck, test, build

**Cek akhir:**

- [ ] Apakah setiap AC-01 sampai AC-11 punya test atau bukti tertulis?
- [ ] Apakah semua test lulus dan hasilnya dilaporkan apa adanya?

**Cek jalur:**

- [ ] Apakah saya menambah fitur baru saat menulis test?
- [ ] Apakah setiap test merujuk ke aturan (BR) atau kriteria (AC) di PRD, bukan perilaku karangan?

---

## Catatan Teknis yang Perlu Diingat

- Stack: Next.js 16.4.6 (App Router), React 19.3, TypeScript 5, Tailwind CSS 4.
- Database/ORM: PostgreSQL + Prisma (dipasang Fase 1).
- Package manager: npm 11.9.0; Node.js 24.21.0.
- Test: `node --test` bawaan Node; lint: ESLint 9 + `eslint-config-next`.
- Port dev: 3000 (default `next dev`).
- Sistem operasi pengembangan: Windows (win32).
- Deploy: Vercel + PostgreSQL terkelola (default, belum dikonfirmasi user).
- Tarif selalu dibaca dari database, bukan ditulis di kode.
- Verifikasi QR dan konfirmasi pembayaran harus aman dipanggil dua kali.
- Pemeriksaan kuota harus di server/database, bukan di klien.