# TASKS: Camp Management System

> Daftar pekerjaan berurutan. Centang `[x]` saat selesai. Rujukan kebutuhan ada di `PRD.md`, aturan kerja di `AGENTS.md`.

Legenda: `[x]` selesai, `[ ]` belum, `[~]` sedang dikerjakan.

**Urutan besar:** Setup → **Frontend (halaman, data mock)** → **Backend (database, auth, API)** → Penyambungan dan pengujian.

Aturan per fase:

- **Tanya dulu:** pertanyaan yang harus dijawab user sebelum menulis kode (kode Q merujuk `PRD.md` bagian 11). Cek `docs/DECISIONS.md` dulu; tanyakan hanya yang masih kosong. Tunggu jawaban, lalu catat.
- **Cek akhir:** pertanyaan yang harus dijawab dengan bukti (file, test, output perintah, tangkapan layar) sebelum fase dicentang selesai.
- **Cek jalur:** pertanyaan agar tidak keluar jalur. Dijawab setelah Cek akhir; jawaban yang "ya" berarti ada pekerjaan di luar fase yang harus dibatalkan atau dilaporkan.
- Kerjakan satu fase per sesi, berurutan. Jangan menyentuh hal di luar fase.

Aturan frontend (Fase 1–5): semua halaman memakai **data mock** yang bentuknya mengikuti entitas di `PRD.md` bagian 8. Akses data lewat satu lapisan (misal `lib/data`) agar nanti tinggal diganti ke API. Jangan membuat database, API, atau logika server di fase frontend.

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

---

# BAGIAN A: FRONTEND (data mock)

## Fase 1: Halaman Publik Dasar

**Tanya dulu:** Q17 (acuan desain), Q14 (field form pendaftaran), Q4 (bukti pelajar), Q12 (cara user melihat status).

- [ ] Layout dasar, komponen bersama (tombol, input, kartu, tabel), responsif desktop/tablet/smartphone
- [ ] Data mock: contoh pendaftaran
- [ ] Halaman utama dengan tombol Member dan Visit
- [ ] Menu Member dengan pilihan Absen dan Daftar
- [ ] Form pendaftaran member (kategori Pelajar/Umum, validasi di UI)
- [ ] Halaman status pendaftaran (Pending/Approved/Rejected)
- [ ] State UI: loading, kosong, error, sukses

**Cek akhir:**

- [ ] Apakah halaman tampil baik di lebar ponsel dan desktop (bukti tangkapan layar)?
- [ ] Apakah AC-01 terpenuhi di sisi tampilan?
- [ ] Apakah `lint` dan `build` lulus?

**Cek jalur:**

- [ ] Apakah saya membuat database, API, atau logika server? (Itu Bagian B.)
- [ ] Apakah saya membuat halaman Visit, Absen, atau Admin? (Itu Fase 2 dan seterusnya.)
- [ ] Apakah saya menambah harga, tarif, atau perhitungan biaya? (Tarif ditunda, lihat Q18.)

## Fase 2: Halaman Visit dan Absen Member

**Tanya dulu:** Q10 (masa berlaku QR), Q9 (login/identifikasi member), Q5 (jadwal untuk data mock), Q6 (kuota Visit).

- [ ] Form Visit (nama, kategori, telepon sesuai kebijakan)
- [ ] Halaman tampilan QR/barcode untuk visit (data mock), termasuk status dan masa berlaku
- [ ] Halaman identifikasi member sesuai jawaban Q9
- [ ] Halaman pilih tanggal, sesi, dan kelas (Boxing/Muay Thai), kuota tersisa dari data mock
- [ ] Halaman QR absensi dan halaman status absensi member
- [ ] Pesan penolakan di UI (membership tidak aktif, sesi penuh, absensi ganda)

**Cek akhir:**

- [ ] Apakah semua alur terbaca penuh dari halaman utama sampai QR?
- [ ] Apakah halaman nyaman di ponsel (karena QR akan ditunjukkan dari ponsel)?
- [ ] Apakah `lint` dan `build` lulus?

**Cek jalur:**

- [ ] Apakah saya membuat logika kuota, validasi membership, atau pembuatan token QR asli? (Itu Bagian B.)
- [ ] Apakah mekanisme identifikasi member sesuai jawaban Q9, bukan asumsi saya?
- [ ] Apakah saya menerapkan kuota untuk Visit padahal Q6 belum dijawab?

## Fase 3: Admin: Login, Layout, dan Dashboard

**Tanya dulu:** Q13 (login Admin email atau username).

- [ ] Halaman login Admin
- [ ] Layout dashboard dengan navigasi (menu menyesuaikan role Admin/Super Admin, dari data mock)
- [ ] Dashboard: member aktif/akan berakhir/tidak aktif, antrean pendaftaran, QR menunggu verifikasi
- [ ] Dashboard: rekap absensi harian/mingguan/bulanan dengan filter Boxing/Muay Thai
- [ ] Dashboard: penggunaan kapasitas per sesi dan visit per kategori

**Cek akhir:**

- [ ] Apakah dashboard terbaca baik di tablet dan desktop?
- [ ] Apakah menu Super Admin tidak muncul pada tampilan Admin biasa?
- [ ] Apakah `lint` dan `build` lulus?

**Cek jalur:**

- [ ] Apakah saya membuat autentikasi asli, sesi, atau pembatasan akses di server? (Itu Fase 6.)
- [ ] Apakah ada angka dashboard yang dihitung dengan logika server? (Itu Fase 10; di sini cukup data mock.)

## Fase 4: Admin: Verifikasi dan Pengelolaan Data

**Tanya dulu:** Q11 (perangkat scan), Q2 (periode membership), Q3 (perpanjangan), Q8 (metode pembayaran, pembatalan), Q5 (jadwal kelas), Q16 (siapa koreksi absensi).

- [ ] Halaman Scan/Verifikasi: input kode manual dan pemindai sesuai Q11
- [ ] Tampilan detail hasil scan (visit atau absensi): identitas, kategori, kelas/sesi, status
- [ ] Tombol Setujui/Tolak (dengan alasan) dan konfirmasi pembayaran (isian nominal oleh Admin)
- [ ] Halaman antrean pendaftaran: detail, setujui/tolak
- [ ] Halaman member dan membership: masa aktif, riwayat perpanjangan, tombol perpanjang, daftar akan/sudah berakhir
- [ ] Halaman riwayat visit dengan filter tanggal dan kategori
- [ ] Halaman kelola kelas dan sesi (kapasitas default 20, tidak bisa lebih)
- [ ] Halaman rekap absensi dan formulir koreksi (dengan alasan)

**Cek akhir:**

- [ ] Apakah semua tombol dan formulir tampil lengkap dengan state kosong, loading, dan error?
- [ ] Apakah isian kapasitas tidak bisa diisi lebih dari 20 di UI?
- [ ] Apakah halaman scan bisa dipakai di layar ponsel?
- [ ] Apakah `lint` dan `build` lulus?

**Cek jalur:**

- [ ] Apakah saya membuat logika persetujuan, pembayaran, atau kuota yang jalan sungguhan? (Itu Bagian B.)
- [ ] Apakah ada status baru di luar yang ada di BR-07?

## Fase 5: Admin: Keuangan dan Pengaturan Tarif

**Tanya dulu:** Q15 (kategori pengeluaran dan bukti).

- [ ] Halaman form dan daftar pengeluaran
- [ ] Halaman rekap pemasukan membership dan visit per kategori
- [ ] Halaman cashflow bersih per periode dengan filter tanggal, minggu, bulan, dan jenis transaksi
- [ ] Halaman riwayat transaksi dengan admin pencatat
- [ ] Halaman daftar audit log untuk Super Admin (Should)

**Cek akhir:**

- [ ] Apakah halaman keuangan terbaca di desktop dan tablet?
- [ ] Apakah halaman audit log hanya tampil pada tampilan Super Admin?
- [ ] Apakah `lint` dan `build` lulus?

**Cek jalur:**

- [ ] Apakah saya menghitung cashflow dengan logika server? (Itu Fase 10; di sini cukup data mock.)
- [ ] Apakah saya menambah laporan, ekspor, atau saldo kas di luar `PRD.md`?

---

# BAGIAN B: BACKEND (database, auth, API) dan penyambungan

Setiap fase backend berakhir dengan **menyambungkan halaman frontend terkait ke API dan menghapus data mock-nya**.

## Fase 6: Database, Login, dan Audit Log

**Tanya dulu:** cek `docs/DECISIONS.md`; tanyakan yang masih kosong: Q4, Q9 (menentukan skema member), Q13.

- [ ] Skema database (Prisma) untuk semua entitas di `PRD.md` bagian 8
- [ ] Constraint unik: absensi (member + sesi) dan token QR
- [ ] Seed jenis kelas (Boxing, Muay Thai)
- [ ] Login/logout Admin, password di-hash, sesi aman
- [ ] Role Admin dan Super Admin, kontrol akses di semua route Admin
- [ ] Seed akun Super Admin lewat env atau perintah CLI
- [ ] Audit log dasar (aktor, aktivitas, objek, waktu, nilai sebelum/sesudah)
- [ ] Sambungkan halaman login dan layout Admin (Fase 3)

**Cek akhir:**

- [ ] Apakah migrasi jalan dari nol?
- [ ] Apakah route Admin tanpa login ditolak, dan Admin biasa ditolak di route Super Admin?
- [ ] Apakah password tersimpan sebagai hash dan tidak muncul di log?
- [ ] Apakah ada test untuk tiga hal di atas?

**Cek jalur:**

- [ ] Apakah ada field di skema yang tidak ada di `PRD.md` bagian 8?
- [ ] Apakah saya membuat API tarif, pendaftaran, atau pembayaran? (Itu Fase 7 dan 8.)
- [ ] Apakah saya mengubah tampilan di luar penyambungan login?

## Fase 7: API Pendaftaran, Visit, dan QR

**Tanya dulu:** cek `docs/DECISIONS.md`; tanyakan yang masih kosong: Q10, Q14.

- [ ] API pendaftaran member (validasi server, status Pending) dan status pendaftaran
- [ ] API Visit (validasi server, transaksi visit belum lunas)
- [ ] Pembuatan token QR acak, sekali pakai, dengan masa berlaku
- [ ] Sambungkan halaman Fase 1 dan Fase 2 (publik, Visit) ke API, hapus mock-nya

**Cek akhir:**

- [ ] Apakah validasi dilakukan di server, bukan hanya UI?
- [ ] Apakah pendaftaran baru selalu Pending dan Visit baru tidak otomatis lunas?
- [ ] Apakah token QR acak dan tidak berisi data pribadi?
- [ ] Apakah AC-01 terpenuhi dari ujung ke ujung?

**Cek jalur:**

- [ ] Apakah saya membuat persetujuan Admin, konfirmasi pembayaran, atau aktivasi membership? (Itu Fase 8.)
- [ ] Apakah saya menambah harga, tarif, atau perhitungan biaya? (Tarif ditunda, lihat Q18.)

## Fase 8: API Persetujuan, Membership, dan Pembayaran

**Tanya dulu:** cek `docs/DECISIONS.md`; tanyakan yang masih kosong: Q2, Q3, Q8.

- [ ] API antrean pendaftaran, setujui/tolak dengan alasan
- [ ] Konfirmasi pembayaran manual dan transaksi membership (nominal diisi Admin)
- [ ] Buat profil member dan membership aktif; perpanjangan (periode baru, riwayat lama tetap)
- [ ] API verifikasi Visit: setujui/tolak, konfirmasi pembayaran, pemasukan visit, tandai token terpakai
- [ ] Daftar membership akan/sudah berakhir (Should)
- [ ] Audit log persetujuan, pembayaran, dan verifikasi
- [ ] Sambungkan halaman Fase 4 untuk pendaftaran, membership, visit, dan scan Visit

**Cek akhir:**

- [ ] Apakah membership hanya aktif setelah disetujui **dan** lunas?
- [ ] Apakah klik setujui/verifikasi dua kali tidak membuat data atau pemasukan ganda?
- [ ] Apakah Visit tidak bisa disetujui tanpa pembayaran dikonfirmasi?
- [ ] Apakah QR tidak valid, kedaluwarsa, dan sudah terpakai ditolak?
- [ ] Apakah nominal, admin pengonfirmasi, dan waktu konfirmasi tersimpan di transaksi?
- [ ] Apakah AC-03, AC-04, AC-05, AC-08, dan AC-11 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya menyentuh kelas, sesi, atau absensi? (Itu Fase 9.)
- [ ] Apakah saya membuat status baru di luar yang ada di BR-07?

## Fase 9: API Kelas, Absensi, dan Kuota

**Tanya dulu:** cek `docs/DECISIONS.md`; tanyakan yang masih kosong: Q5, Q6, Q7, Q9, Q16.

- [ ] API CRUD sesi Boxing dan Muay Thai (kapasitas default 20, tidak bisa lebih)
- [ ] Identifikasi member sesuai Q9
- [ ] Validasi absen: membership aktif, absensi ganda, kuota
- [ ] Buat QR absensi (Pending) dan reservasi kuota yang aman terhadap permintaan bersamaan
- [ ] Lepas kuota saat QR ditolak atau kedaluwarsa
- [ ] Verifikasi Admin untuk absensi: cek ulang membership, setujui/tolak, simpan admin dan waktu
- [ ] Koreksi absensi dengan alasan dan audit log
- [ ] Sambungkan halaman Fase 2 (absen) dan Fase 4 (sesi, scan absensi, koreksi)

**Cek akhir:**

- [ ] Apakah ada test konkurensi (30 permintaan bersamaan, sesi kapasitas 20) dan hasilnya tidak pernah lebih dari 20?
- [ ] Apakah member tidak aktif ditolak, termasuk jika membership berakhir setelah QR dibuat?
- [ ] Apakah kuota kembali saat QR ditolak atau kedaluwarsa?
- [ ] Apakah approve dua kali tidak membuat absensi ganda?
- [ ] Apakah AC-05, AC-06, AC-07, dan AC-08 terpenuhi?

**Cek jalur:**

- [ ] Apakah saya mengerjakan dashboard atau keuangan? (Itu Fase 10.)
- [ ] Apakah saya menerapkan kuota Visit atau mengirim notifikasi ke kanal luar padahal Q6/Q12 tidak menjawab itu?
- [ ] Apakah mekanisme identifikasi member sesuai jawaban Q9?

## Fase 10: API Dashboard dan Keuangan

**Tanya dulu:** cek `docs/DECISIONS.md`; tanyakan yang masih kosong: Q15.

- [ ] API ringkasan dashboard dan rekap absensi harian/mingguan/bulanan (filter kelas)
- [ ] API pengeluaran (CRUD dengan audit log)
- [ ] API rekap pemasukan membership dan visit per kategori
- [ ] Cashflow bersih per periode (pemasukan terkonfirmasi − pengeluaran) dan riwayat transaksi
- [ ] Sambungkan halaman Fase 3 dan Fase 5, hapus semua data mock yang tersisa

**Cek akhir:**

- [ ] Apakah hanya transaksi terkonfirmasi yang masuk pemasukan?
- [ ] Apakah ada test cashflow dengan data contoh yang cocok dengan hitungan manual?
- [ ] Apakah angka dashboard cocok dengan data mentah?
- [ ] Apakah AC-09 dan AC-10 terpenuhi?
- [ ] Apakah tidak ada data mock tersisa di kode produksi?

**Cek jalur:**

- [ ] Apakah saya menambah laporan, ekspor, atau saldo kas di luar `PRD.md`?
- [ ] Apakah ada jenis transaksi selain membership dan visit?

## Fase 11: Pengujian Akhir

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
- Database/ORM: PostgreSQL + Prisma (dipasang Fase 6).
- Package manager: npm 11.9.0; Node.js 24.21.0.
- Test: `node --test` bawaan Node; lint: ESLint 9 + `eslint-config-next`.
- Port dev: 3000 (default `next dev`).
- Sistem operasi pengembangan: Windows (win32).
- Deploy: Vercel + PostgreSQL terkelola (default, belum dikonfirmasi user).
- Fase 1–5 memakai data mock lewat satu lapisan akses data; diganti ke API di Fase 6–10.
- Tarif ditunda (Q18). Jangan menambahkan harga atau perhitungan tarif; nominal transaksi diisi Admin.
- Verifikasi QR dan konfirmasi pembayaran harus aman dipanggil dua kali.
- Pemeriksaan kuota harus di server/database, bukan di klien.