# PRD: Camp Management System

> Hanya mendefinisikan **apa yang dibangun**. Urutan pengerjaan ada di `TASKS.md`, aturan kerja agent di `AGENTS.md`. Jika implementasi bertentangan dengan dokumen ini, berhenti dan minta klarifikasi.

## 1. Ringkasan

Aplikasi web responsif untuk camp **Boxing** dan **Muay Thai**: pendaftaran member, visit, absensi dengan QR/barcode yang diverifikasi Admin, kuota kelas, masa aktif membership, dan pencatatan keuangan.

Halaman awal punya dua tombol:

- **Member** → pilihan **Absen** atau **Daftar**.
- **Visit** → isi formulir, dapat QR/barcode, tunjukkan ke Admin.

## 2. Di Luar Cakupan

Payment gateway, aplikasi native, payroll, inventaris, leaderboard, program latihan personal, integrasi pintu/turnstile.

**Ditunda:** tarif (harga membership dan visit, perhitungan otomatis, snapshot tarif, pengaturan tarif). Jangan menambahkan harga atau perhitungan tarif sampai ada keputusan (Q18). Untuk sementara, nominal transaksi diisi Admin saat konfirmasi pembayaran.

## 3. Peran

| Peran | Bisa apa |
| --- | --- |
| Calon member / Pengunjung | Halaman publik: daftar, isi form visit, lihat status pendaftaran |
| Member | Ajukan absensi dan lihat statusnya (cara login: lihat Q9) |
| Admin | Login; verifikasi QR, setujui pendaftaran dan pembayaran, kelola data, catat keuangan |
| Super Admin | Semua hak Admin + akun, role, audit log |

## 4. Alur (Frontend dan Backend)

Tiap langkah dipecah menjadi bagian **Frontend** (halaman yang dibangun di Fase 1–5, data mock) dan **Backend** (API/proses yang dibangun di Fase 6–10). Kolom **Fase** berisi nomor fase `TASKS.md` untuk FE / BE.

### 4.1 Daftar member

| Langkah | Frontend (halaman) | Backend (API/proses) | Fase FE / BE |
| --- | --- | --- | --- |
| 1. User buka halaman utama, pilih Member → Daftar | Halaman utama, menu Member | - | 1 / - |
| 2. Isi dan kirim formulir (nama, telepon, kategori Pelajar/Umum, field wajib lain; Q14) | Form pendaftaran dengan validasi UI | Validasi server, simpan pendaftaran berstatus **Pending** | 1 / 7 |
| 3. Lihat status pendaftaran | Halaman status pendaftaran | Baca status pendaftaran | 1 / 7 |
| 4. Admin periksa, setujui/tolak (dengan alasan), konfirmasi pembayaran manual | Antrean pendaftaran (Admin) | Setujui/tolak, catat transaksi (nominal diisi Admin), audit log | 4 / 8 |
| 5. Setelah disetujui dan lunas, membership aktif | Halaman member dan membership | Buat profil member dan membership aktif | 4 / 8 |

### 4.2 Absen member

| Langkah | Frontend (halaman) | Backend (API/proses) | Fase FE / BE |
| --- | --- | --- | --- |
| 1. Member identifikasi diri (Q9) | Halaman identifikasi member | Identifikasi sesuai Q9 | 2 / 9 |
| 2. Pilih tanggal, sesi, dan kelas (Boxing/Muay Thai) | Halaman pilih sesi, kuota tersisa | Daftar sesi; cek membership aktif, absensi ganda, kuota | 2 / 9 |
| 3. Dapat QR absensi (Pending) | Halaman QR absensi | Buat token QR dan tahan kuota | 2 / 9 |
| 4. Admin scan/input kode | Halaman Scan/Verifikasi | Cari token; cek ulang membership | 4 / 9 |
| 5. Admin **Setujui** atau **Tolak** (dengan alasan) | Tombol setujui/tolak | Simpan absensi, admin, waktu; token terpakai; lepas kuota jika ditolak | 4 / 9 |
| 6. Member lihat status absensi | Halaman status absensi | Baca status absensi | 2 / 9 |

### 4.3 Visit

| Langkah | Frontend (halaman) | Backend (API/proses) | Fase FE / BE |
| --- | --- | --- | --- |
| 1. Isi formulir (nama, kategori; telepon sesuai kebijakan) | Form Visit | Validasi server, simpan visit (belum lunas) | 2 / 7 |
| 2. Dapat QR yang terkait satu kunjungan | Halaman QR visit | Buat token QR | 2 / 7 |
| 3. Admin scan, cek data, konfirmasi pembayaran, setujui/tolak | Halaman Scan/Verifikasi | Validasi token, konfirmasi pembayaran, catat pemasukan, token terpakai | 4 / 8 |

Visit hanya dihitung selesai dan masuk pemasukan jika data valid dan pembayaran dikonfirmasi.

### 4.4 Admin

| Kebutuhan | Frontend (halaman) | Backend (API/proses) | Fase FE / BE |
| --- | --- | --- | --- |
| Login | Halaman login, layout dashboard | Autentikasi, role, kontrol akses | 3 / 6 |
| Ringkasan | Dashboard | Ringkasan dan rekap absensi | 3 / 10 |
| Kelola data | Member, membership, visit, sesi, rekap absensi dan koreksi | API terkait (lihat 4.1 sampai 4.3) | 4 / 8, 9 |
| Keuangan | Pengeluaran, rekap pemasukan, cashflow, riwayat transaksi | API pengeluaran dan cashflow | 5 / 10 |

Setiap persetujuan menyimpan siapa Admin-nya dan kapan.

## 5. Fitur

Kolom **Fase** merujuk ke `TASKS.md`: Fase 1–5 frontend (data mock), Fase 6–10 backend, Fase 11 pengujian.

| ID | Fitur | Prioritas | Fase |
| --- | --- | --- | --- |
| FR-01 | Halaman utama (Member/Visit) dan menu Member (Absen/Daftar) | Must | 1, 7 |
| FR-02 | Form pendaftaran dengan validasi dan halaman status pendaftaran | Must | 1, 7 |
| FR-03 | Admin menyetujui/menolak pendaftaran dan mengaktifkan membership setelah pembayaran dikonfirmasi | Must | 4, 8 |
| FR-04 | Form Visit dengan kategori dan riwayat visit (filter tanggal dan kategori) | Must | 2, 7 |
| FR-05 | QR/barcode unik untuk absensi dan visit | Must | 2, 7, 9 |
| FR-06 | Verifikasi Admin: scan/input kode, lihat detail, setujui/tolak dengan alasan | Must | 4, 8, 9 |
| FR-07 | Kelas dan sesi (Boxing, Muay Thai), kapasitas maksimal 20 | Must | 4, 9 |
| FR-08 | Alur absen member: validasi membership aktif, kuota, absensi ganda, dan halaman status absensi | Must | 2, 9 |
| FR-09 | Membership: tanggal mulai/akhir, status, perpanjangan, riwayat periode | Must | 4, 8 |
| FR-10 | Dashboard: member aktif/akan berakhir, antrean, rekap absensi harian/mingguan/bulanan dengan filter kelas, kapasitas per sesi, visit per kategori | Must | 3, 10 |
| FR-11 | Pengeluaran, rekap pemasukan, cashflow, dan riwayat transaksi dengan filter periode | Must | 5, 10 |
| FR-12 | Login Admin, role Admin/Super Admin, seed akun Super Admin | Must | 3, 6 |
| FR-14 | Daftar membership yang akan/sudah berakhir | Should | 4, 8 |
| FR-15 | Audit log tindakan penting | Should | 5, 6 |

Catatan: nomor FR-13 (pengaturan tarif) dan AC-02 (tampil tarif) dihapus karena tarif ditunda. Nomor lain tidak diurutkan ulang agar rujukan di dokumen lain tetap berlaku.

## 6. Aturan

| ID | Aturan |
| --- | --- |
| BR-01 | Kapasitas maksimal 20 member per kelas/sesi; peserta ke-21 harus dicegah, termasuk pada permintaan bersamaan. Kuota yang ditahan dilepas saat QR ditolak atau kedaluwarsa. |
| BR-02 | Hanya member dengan membership Aktif dan belum lewat tanggal akhir yang boleh absen. Dicek saat QR dibuat **dan** saat Admin menyetujui. |
| BR-03 | Satu member hanya satu absensi berhasil per sesi, kecuali koreksi Admin dengan alasan dan audit log. |
| BR-04 | QR unik, terkait satu aktivitas, punya masa berlaku, dan tidak bisa dipakai ulang setelah terverifikasi. |
| BR-05 | Visit hanya disetujui setelah data valid dan pembayaran dikonfirmasi. |
| BR-06 | Perpanjangan membuat periode baru; periode lama tetap tersimpan. |
| BR-07 | Status memakai state jelas: Pending, Approved, Rejected, Expired, Paid sesuai konteks. |
| BR-08 | Cashflow bersih = pemasukan terkonfirmasi − pengeluaran tercatat pada periode yang sama. |

## 7. Data

| Entitas | Isi minimum |
| --- | --- |
| Member | nama, telepon, kategori, tanggal daftar, status |
| Membership | member, tanggal mulai, tanggal akhir, status |
| Visit | nama, kontak, kategori, waktu, status |
| Class | jenis (Boxing/Muay Thai), status |
| Session | kelas, tanggal, jam mulai/selesai, kapasitas (default 20), status |
| Attendance | member, sesi, waktu, token QR, status, admin verifikator |
| QR Token | token, tipe, referensi, status, dibuat, kedaluwarsa |
| Transaction | tipe (membership/visit), referensi, kategori, nominal (diisi Admin), metode bayar, status, waktu konfirmasi |
| Expense | tanggal, kategori, deskripsi, nominal, bukti, admin pencatat |
| Admin User | nama, email/username, password hash, role, status |
| Audit Log | aktor, aktivitas, objek, waktu, nilai sebelum/sesudah |

Constraint database: unik untuk absensi (member + sesi) dan token QR.

## 8. Persyaratan Teknis

- Dashboard wajib login; kontrol akses per role di semua endpoint Admin.
- Password di-hash. Tidak ada secret di kode; pakai environment variable dan `.env.example`.
- Validasi di server, bukan hanya di UI.
- Verifikasi QR dan konfirmasi pembayaran tidak boleh menghasilkan data ganda jika dipanggil dua kali.
- Pemeriksaan kuota dilakukan di server/database dan aman terhadap permintaan bersamaan.
- Data pribadi hanya tampil untuk role berwenang.
- Responsif di desktop, tablet, dan smartphone.
- Frontend dibangun lebih dulu dengan data mock yang bentuknya mengikuti bagian 7; backend menyusul dan menggantikan mock.

## 9. Kriteria Selesai (MVP)

| ID | Kriteria | Fase |
| --- | --- | --- |
| AC-01 | Halaman utama menampilkan Member/Visit; menu Member menampilkan Absen/Daftar. | 1, 7 |
| AC-03 | Pendaftaran: Pending → Admin setujui dan konfirmasi bayar → membership aktif. | 8 |
| AC-04 | Visit baru selesai setelah Admin memverifikasi dan pembayaran dikonfirmasi. | 8 |
| AC-05 | QR tidak valid, kedaluwarsa, atau sudah dipakai ditolak. | 8, 9 |
| AC-06 | Member tidak aktif tidak bisa menyelesaikan absensi. | 9 |
| AC-07 | Sesi tidak pernah melebihi 20 peserta yang disetujui. | 9 |
| AC-08 | Admin tercatat pada setiap persetujuan/penolakan. | 8, 9 |
| AC-09 | Rekap absensi harian, mingguan, bulanan dengan filter kelas. | 10 |
| AC-10 | Pemasukan terkonfirmasi dan pengeluaran muncul di cashflow per periode. | 10 |
| AC-11 | Admin melihat masa aktif dan riwayat perpanjangan membership. | 8 |

## 10. Keputusan Terbuka

Belum diputuskan. Jangan diasumsikan; tanyakan sebelum mengerjakan fase yang bergantung padanya. Jawaban dicatat di `docs/DECISIONS.md`.

| Kode | Pertanyaan | Fase |
| --- | --- | --- |
| Q1 | Stack teknologi dan tempat deploy? | 0 |
| Q2 | Periode membership: satu bulan kalender atau 30 hari? | 4 |
| Q3 | Perpanjangan sebelum habis: periode baru mulai setelah tanggal akhir lama? | 4 |
| Q4 | Perlu unggah bukti pelajar atau cukup diverifikasi Admin? | 1 |
| Q5 | Jadwal kelas: hari, jam, dan jumlah sesi per hari? | 2 |
| Q6 | Apakah Visit memakai kuota 20 yang sama? | 2 |
| Q7 | Kuota ditahan saat QR dibuat atau saat Admin menyetujui? (Rekomendasi: tahan selama QR pending.) | 9 |
| Q8 | Metode pembayaran, serta aturan pembatalan dan refund? | 4 |
| Q9 | Cara login/identifikasi Member (akun, telepon/OTP, nomor member)? | 2 |
| Q10 | Masa berlaku QR absensi dan QR visit? | 2 |
| Q11 | Perangkat scan Admin (kamera HP, webcam, scanner)? | 4 |
| Q12 | Kanal pemberitahuan ke user (halaman status saja, atau WhatsApp/email)? | 1 |
| Q13 | Login Admin memakai email atau username? | 3 |
| Q14 | Field wajib form pendaftaran apa saja? | 1 |
| Q15 | Kategori pengeluaran apa saja, dan bukti berupa unggah file atau cukup catatan? | 5 |
| Q16 | Siapa yang boleh koreksi absensi: Admin atau hanya Super Admin? | 4 |
| Q17 | Acuan desain: ada logo, warna, atau contoh tampilan yang harus diikuti? | 1 |
| Q18 | Tarif ditunda: kapan dan bagaimana ditetapkan? Sementara, apakah nominal transaksi diisi manual oleh Admin? | Ditunda |