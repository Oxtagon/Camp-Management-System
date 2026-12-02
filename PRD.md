# PRD: Camp Management System

> Hanya mendefinisikan **apa yang dibangun**. Urutan pengerjaan ada di `TASKS.md`, aturan kerja agent di `AGENTS.md`. Jika implementasi bertentangan dengan dokumen ini, berhenti dan minta klarifikasi.

## 1. Ringkasan

Aplikasi web responsif untuk camp **Boxing** dan **Muay Thai**: pendaftaran member, visit, absensi dengan QR/barcode yang diverifikasi Admin, kuota kelas, masa aktif membership, dan pencatatan keuangan.

Halaman awal punya dua tombol:

- **Member** → pilihan **Absen** atau **Daftar**.
- **Visit** → isi formulir, dapat QR/barcode, tunjukkan ke Admin.

## 2. Di Luar Cakupan

Payment gateway, aplikasi native, payroll, inventaris, leaderboard, program latihan personal, integrasi pintu/turnstile.

## 3. Peran

| Peran | Bisa apa |
| --- | --- |
| Calon member / Pengunjung | Halaman publik: daftar, isi form visit, lihat status pendaftaran |
| Member | Ajukan absensi dan lihat statusnya (cara login: lihat Q9) |
| Admin | Login; verifikasi QR, setujui pendaftaran dan pembayaran, kelola data, catat keuangan |
| Super Admin | Semua hak Admin + tarif, akun, role |

## 4. Tarif (default, simpan di database, bukan di kode)

| Layanan | Pelajar | Umum |
| --- | ---: | ---: |
| Membership (1 bulan) | Rp100.000 | Rp350.000 |
| Visit (per orang per kunjungan) | Rp20.000 | Rp40.000 |

Setiap transaksi menyimpan snapshot tarif. Perubahan tarif hanya berlaku untuk transaksi baru.

## 5. Alur

**Daftar member**

1. User isi formulir (nama, telepon, kategori Pelajar/Umum, dan field wajib lain; lihat Q14).
2. Sistem tampilkan tarif sesuai kategori; pendaftaran berstatus **Pending** dan user bisa melihat statusnya.
3. Admin periksa data, setujui atau tolak (dengan alasan), dan konfirmasi pembayaran manual.
4. Jika disetujui dan lunas: dibuat profil member dan membership aktif.

**Absen member**

1. Member identifikasi diri (Q9), pilih tanggal, sesi, dan kelas (Boxing/Muay Thai).
2. Sistem cek: membership aktif, kuota, absensi ganda. Jika valid, buat QR absensi (Pending).
3. Member tunjukkan QR; Admin scan/input kode, lalu **Setujui** atau **Tolak** (dengan alasan).
4. Disetujui: absensi tersimpan dan kuota terpakai. Ditolak: alasan disimpan dan kuota dilepas. Member bisa melihat status absensinya.

**Visit**

1. User isi formulir (nama, kategori; telepon sesuai kebijakan).
2. Sistem hitung uang masuk dan buat QR yang terkait satu kunjungan.
3. Admin scan kode, cek data, konfirmasi pembayaran, lalu setujui atau tolak (dengan alasan).
4. Visit hanya dihitung selesai dan masuk pemasukan jika data valid dan pembayaran dikonfirmasi.

**Admin** login, lihat ringkasan, scan/input kode, setujui/tolak, kelola data. Setiap persetujuan menyimpan siapa Admin-nya dan kapan.

## 6. Fitur

Kolom **Fase** merujuk ke `TASKS.md`.

| ID | Fitur | Prioritas | Fase |
| --- | --- | --- | --- |
| FR-01 | Halaman utama (Member/Visit) dan menu Member (Absen/Daftar) | Must | 2 |
| FR-02 | Form pendaftaran dengan validasi, tarif per kategori, dan halaman status pendaftaran | Must | 2 |
| FR-03 | Admin menyetujui/menolak pendaftaran dan mengaktifkan membership setelah pembayaran dikonfirmasi | Must | 3 |
| FR-04 | Form Visit dengan tarif per kategori dan riwayat visit (filter tanggal dan kategori) | Must | 4 |
| FR-05 | QR/barcode unik untuk absensi dan visit | Must | 4, 6 |
| FR-06 | Verifikasi Admin: scan/input kode, lihat detail, setujui/tolak dengan alasan | Must | 4, 7 |
| FR-07 | Kelas dan sesi (Boxing, Muay Thai), kapasitas maksimal 20 | Must | 5 |
| FR-08 | Alur absen member: validasi membership aktif, kuota, absensi ganda, dan halaman status absensi | Must | 6 |
| FR-09 | Membership: tanggal mulai/akhir, status, perpanjangan, riwayat periode | Must | 3 |
| FR-10 | Dashboard: member aktif/akan berakhir, antrean, rekap absensi harian/mingguan/bulanan dengan filter kelas, kapasitas per sesi, visit per kategori | Must | 7 |
| FR-11 | Pengeluaran, rekap pemasukan, cashflow, dan riwayat transaksi dengan filter periode | Must | 8 |
| FR-12 | Login Admin, role Admin/Super Admin, seed akun Super Admin | Must | 1 |
| FR-13 | Pengaturan tarif oleh Super Admin | Should | 2 |
| FR-14 | Daftar membership yang akan/sudah berakhir | Should | 3 |
| FR-15 | Audit log tindakan penting | Should | 1 |

## 7. Aturan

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

## 8. Data

| Entitas | Isi minimum |
| --- | --- |
| Member | nama, telepon, kategori, tanggal daftar, status |
| Membership | member, tarif, tanggal mulai, tanggal akhir, status |
| Visit | nama, kontak, kategori, waktu, biaya, status |
| Class | jenis (Boxing/Muay Thai), status |
| Session | kelas, tanggal, jam mulai/selesai, kapasitas (default 20), status |
| Attendance | member, sesi, waktu, token QR, status, admin verifikator |
| QR Token | token, tipe, referensi, status, dibuat, kedaluwarsa |
| Transaction | tipe (membership/visit), referensi, kategori, nominal, metode bayar, status, waktu konfirmasi |
| Expense | tanggal, kategori, deskripsi, nominal, bukti, admin pencatat |
| Admin User | nama, email/username, password hash, role, status |
| Audit Log | aktor, aktivitas, objek, waktu, nilai sebelum/sesudah |

Constraint database: unik untuk absensi (member + sesi) dan token QR.

## 9. Persyaratan Teknis

- Dashboard wajib login; kontrol akses per role di semua endpoint Admin.
- Password di-hash. Tidak ada secret di kode; pakai environment variable dan `.env.example`.
- Validasi di server, bukan hanya di UI.
- Tarif dibaca dari database, bukan ditulis di kode UI.
- Verifikasi QR dan konfirmasi pembayaran tidak boleh menghasilkan data ganda jika dipanggil dua kali.
- Pemeriksaan kuota dilakukan di server/database dan aman terhadap permintaan bersamaan.
- Data pribadi hanya tampil untuk role berwenang.
- Responsif di desktop, tablet, dan smartphone.

## 10. Kriteria Selesai (MVP)

| ID | Kriteria | Fase |
| --- | --- | --- |
| AC-01 | Halaman utama menampilkan Member/Visit; menu Member menampilkan Absen/Daftar. | 2 |
| AC-02 | Tarif membership dan visit tampil sesuai kategori. | 2 |
| AC-03 | Pendaftaran: Pending → Admin setujui dan konfirmasi bayar → membership aktif. | 3 |
| AC-04 | Visit baru selesai setelah Admin memverifikasi dan pembayaran dikonfirmasi. | 4 |
| AC-05 | QR tidak valid, kedaluwarsa, atau sudah dipakai ditolak. | 4 |
| AC-06 | Member tidak aktif tidak bisa menyelesaikan absensi. | 6 |
| AC-07 | Sesi tidak pernah melebihi 20 peserta yang disetujui. | 6 |
| AC-08 | Admin tercatat pada setiap persetujuan/penolakan. | 4, 7 |
| AC-09 | Rekap absensi harian, mingguan, bulanan dengan filter kelas. | 7 |
| AC-10 | Pemasukan terkonfirmasi dan pengeluaran muncul di cashflow per periode. | 8 |
| AC-11 | Admin melihat masa aktif dan riwayat perpanjangan membership. | 3 |

## 11. Keputusan Terbuka

Belum diputuskan. Jangan diasumsikan; tanyakan sebelum mengerjakan fase yang bergantung padanya. Jawaban dicatat di `docs/DECISIONS.md`.

| Kode | Pertanyaan | Fase |
| --- | --- | --- |
| Q1 | Stack teknologi dan tempat deploy? | 0 |
| Q2 | Periode membership: satu bulan kalender atau 30 hari? | 3 |
| Q3 | Perpanjangan sebelum habis: periode baru mulai setelah tanggal akhir lama? | 3 |
| Q4 | Perlu unggah bukti pelajar atau cukup diverifikasi Admin? | 1 |
| Q5 | Jadwal kelas: hari, jam, dan jumlah sesi per hari? | 5 |
| Q6 | Apakah Visit memakai kuota 20 yang sama? | 4 |
| Q7 | Kuota ditahan saat QR dibuat atau saat Admin menyetujui? (Rekomendasi: tahan selama QR pending.) | 6 |
| Q8 | Metode pembayaran, serta aturan pembatalan dan refund? | 3 |
| Q9 | Cara login/identifikasi Member (akun, telepon/OTP, nomor member)? | 6 |
| Q10 | Masa berlaku QR absensi dan QR visit? | 4 |
| Q11 | Perangkat scan Admin (kamera HP, webcam, scanner)? | 4 |
| Q12 | Kanal pemberitahuan ke user (halaman status saja, atau WhatsApp/email)? | 2 |
| Q13 | Login Admin memakai email atau username? | 1 |
| Q14 | Field wajib form pendaftaran apa saja? | 2 |
| Q15 | Kategori pengeluaran apa saja, dan bukti berupa unggah file atau cukup catatan? | 8 |
| Q16 | Siapa yang boleh koreksi absensi: Admin atau hanya Super Admin? | 7 |