# Product Requirements Document (PRD)
# Camp Management System

| Informasi | Keterangan |
|---|---|
| Nama produk | Camp Management System |
| Jenis dokumen | Product Requirements Document (PRD) |
| Versi | 1.0 |
| Tanggal | 1 Desember 2026 |
| Status | Draft kebutuhan awal untuk validasi dan pengembangan MVP |
| Platform | Web responsif (desktop, tablet, dan smartphone) |

> **Tujuan dokumen:** Menjadi acuan utama bagi pemilik camp, UI/UX designer, developer, tester, dan AI coding agent (termasuk OpenCode) dalam merancang, membangun, dan menguji Camp Management System. Jika implementasi bertentangan dengan dokumen ini, hentikan perubahan terkait dan minta klarifikasi sebelum memilih perilaku baru.

---

## 1. Ringkasan Produk

Camp Management System adalah aplikasi berbasis web untuk mengelola operasional camp olahraga, khususnya kelas **Boxing** dan **Muay Thai**. Sistem mengintegrasikan pendaftaran dan pengelolaan member, kunjungan harian (visit), absensi menggunakan QR Code/barcode dengan verifikasi admin, pengaturan jadwal dan kapasitas kelas, masa aktif serta perpanjangan membership, dan pencatatan keuangan.

Halaman awal menyediakan dua pilihan utama untuk pengguna:

1. **Member** — pengguna dapat memilih **Absen** atau **Daftar**.
2. **Visit** — pengunjung mengisi formulir kunjungan, mendapatkan QR Code/barcode, lalu menunjukkan kode tersebut kepada admin untuk diverifikasi.

Admin menggunakan dashboard untuk memverifikasi kode, mengelola data, mengatur jadwal dan kuota kelas, memantau kehadiran, memperpanjang membership, mencatat pemasukan dan pengeluaran, serta melihat laporan.

## 2. Latar Belakang dan Masalah

- Data member, pengunjung, absensi, dan transaksi berpotensi tersebar di buku, chat, atau spreadsheet.
- Admin membutuhkan proses verifikasi kehadiran dan kunjungan yang cepat serta konsisten.
- Jumlah peserta perlu dibatasi maksimal 20 member pada setiap kelas/sesi.
- Status membership, masa berlaku, dan perpanjangan perlu dipantau.
- Pemasukan, pengeluaran, dan cashflow perlu direkap berdasarkan periode.

## 3. Tujuan Produk dan Indikator Keberhasilan

### 3.1 Tujuan

- Memusatkan data member, visit, jadwal kelas, absensi, dan transaksi.
- Mengurangi pencatatan manual melalui formulir digital dan QR Code/barcode.
- Memastikan tarif dihitung sesuai kategori Pelajar atau Umum.
- Mencegah absensi oleh member dengan membership tidak aktif.
- Mengendalikan kapasitas kelas agar tidak melebihi 20 member per kelas/sesi.
- Menyediakan laporan operasional dan keuangan harian, mingguan, dan bulanan.

### 3.2 Indikator Keberhasilan

| Area | Indikator |
|---|---|
| Pendaftaran | Data calon member tercatat dan dapat ditinjau admin. |
| Visit | Setiap kunjungan memiliki data, tarif, status pembayaran, dan status verifikasi. |
| Absensi | Absensi yang disetujui menyimpan member, tanggal, kelas/sesi, dan admin verifikator. |
| Kapasitas | Sistem mencegah jumlah peserta yang disetujui melebihi 20 member per kelas/sesi. |
| Membership | Admin dapat melihat status aktif, tanggal berakhir, dan riwayat perpanjangan. |
| Keuangan | Pemasukan dan pengeluaran tercatat serta dapat difilter berdasarkan periode. |

## 4. Pengguna dan Hak Akses

| Peran | Kebutuhan | Hak akses |
|---|---|---|
| User / calon member | Melihat layanan dan mengajukan pendaftaran. | Halaman publik dan formulir pendaftaran. |
| Member | Mengajukan absensi kelas dan melihat status prosesnya. | Alur absensi serta informasi membership miliknya sesuai mekanisme autentikasi yang diputuskan. |
| Pengunjung (Visit) | Mengisi formulir kunjungan dan menunjukkan QR/barcode. | Halaman Visit dan status kunjungan. |
| Admin | Memverifikasi QR, pendaftaran, pembayaran, absensi, dan mengelola operasional. | Data member, visit, kelas/sesi, absensi, membership, transaksi, pengeluaran, dan laporan. |
| Super Admin / Pemilik | Mengatur kebijakan dan memantau kinerja camp. | Seluruh hak Admin, termasuk pengaturan tarif, akun, role, dan konfigurasi. |

**Catatan autentikasi:** Dashboard Admin wajib login. Mekanisme login Member (akun/password, nomor telepon/OTP, nomor member, atau metode lain) belum ditetapkan dan harus dikonfirmasi sebelum implementasi final. Jangan membuat mekanisme autentikasi member secara asumtif.

## 5. Ketentuan Tarif dan Pembayaran

Tarif berikut merupakan nilai awal (default). Super Admin dapat mengubah tarif untuk transaksi baru apabila fitur pengaturan tarif diaktifkan. Perubahan tarif tidak boleh mengubah nilai transaksi historis.

### 5.1 Tarif Membership

| Kategori Member | Tarif | Periode |
|---|---:|---|
| Pelajar | **Rp100.000** | 1 bulan (asumsi awal) |
| Umum | **Rp350.000** | 1 bulan (asumsi awal) |

### 5.2 Tarif Visit / Uang Masuk

| Kategori Pengunjung | Uang masuk | Dasar perhitungan |
|---|---:|---|
| Pelajar | **Rp20.000** | Per orang, per kunjungan |
| Umum | **Rp40.000** | Per orang, per kunjungan |

### 5.3 Aturan Pembayaran

- Sistem menghitung tarif berdasarkan jenis layanan dan kategori yang dipilih.
- Pembayaran dianggap lunas setelah Admin mengonfirmasi penerimaan dana atau sistem menerima konfirmasi dari kanal pembayaran yang kelak diintegrasikan.
- Untuk MVP, konfirmasi pembayaran dapat dilakukan secara manual oleh Admin.
- Pembayaran membership yang telah dikonfirmasi dicatat sebagai pemasukan membership.
- Pembayaran visit yang telah dikonfirmasi dicatat sebagai pemasukan visit.
- Setiap kunjungan visit merupakan transaksi tersendiri dan dikenakan tarif per kunjungan.
- Periode membership diasumsikan satu bulan. Aturan tepatnya (30 hari atau satu bulan kalender) perlu dikonfirmasi.
- Sistem harus menyimpan snapshot tarif pada transaksi agar perubahan tarif berikutnya tidak mengubah riwayat.

## 6. Ruang Lingkup Produk

### 6.1 Termasuk dalam MVP

1. Halaman awal dengan pilihan Member dan Visit.
2. Pilihan Member: Absen dan Daftar.
3. Form pendaftaran member dan pemeriksaan oleh Admin.
4. Kategori Pelajar dan Umum serta perhitungan tarif membership.
5. Form Visit, perhitungan uang masuk, serta pembuatan QR/barcode visit.
6. Pembuatan QR/barcode untuk permintaan absensi.
7. Pemindaian atau input kode oleh Admin dan proses approve/reject.
8. Pilihan kelas Boxing atau Muay Thai serta tanggal/sesi yang tersedia.
9. Validasi membership aktif, kuota kelas, dan absensi ganda.
10. Pengelolaan member, visit, membership, jadwal/sesi, dan absensi.
11. Pencatatan pemasukan, pengeluaran, dan ringkasan cashflow.
12. Dashboard dan laporan harian, mingguan, serta bulanan.
13. Hak akses Admin dan Super Admin.

### 6.2 Di Luar Cakupan MVP

- Payment gateway otomatis.
- Aplikasi native Android/iOS (MVP berfokus pada web responsif).
- Payroll pelatih, inventaris, dan penggajian.
- Leaderboard, komunitas, program latihan personal, atau penilaian performa atlet.
- Integrasi perangkat turnstile atau akses pintu otomatis.

## 7. Alur Proses Utama

### 7.1 Alur User — Member

1. User membuka website Camp Management System.
2. User memilih tombol **Member**.
3. Sistem menampilkan pilihan **Absen** atau **Daftar**.

**Jika memilih Daftar:**

4. User mengisi formulir pendaftaran, minimal nama, nomor telepon, kategori (Pelajar/Umum), dan data wajib lain yang ditetapkan camp.
5. Sistem menampilkan tarif sesuai kategori: Pelajar Rp100.000/bulan atau Umum Rp350.000/bulan.
6. User mengirim formulir pendaftaran.
7. Admin memeriksa data dan mengonfirmasi pembayaran.
8. Setelah disetujui dan pembayaran dikonfirmasi, sistem membuat profil member dan mengaktifkan membership.
9. User menerima status pendaftaran/aktivasi.

**Jika memilih Absen:**

4. User melakukan identifikasi sesuai mekanisme login/nomor member yang dipilih camp.
5. User memilih tanggal dan sesi latihan yang tersedia.
6. User memilih jenis kelas: **Boxing** atau **Muay Thai**.
7. Sistem memvalidasi status membership, jadwal, kuota kelas/sesi, dan kemungkinan absensi ganda.
8. Jika valid, sistem membuat QR Code/barcode unik untuk permintaan absensi.
9. User menunjukkan QR/barcode kepada Admin.
10. Admin memindai atau memasukkan kode, memeriksa detail, lalu menyetujui atau menolak.
11. Jika disetujui, sistem menyimpan absensi dan memperbarui kuota serta laporan kehadiran. Jika ditolak, sistem menyimpan alasan/status penolakan dan menampilkan notifikasi kepada user.

### 7.2 Alur User — Visit

1. User membuka website dan memilih tombol **Visit**.
2. User mengisi formulir kunjungan, minimal nama dan kategori (Pelajar/Umum); nomor telepon dapat diwajibkan sesuai kebijakan camp.
3. Sistem menghitung uang masuk: Pelajar Rp20.000 atau Umum Rp40.000.
4. User mengirim formulir.
5. Sistem membuat QR Code/barcode unik yang terhubung ke satu transaksi/kunjungan.
6. User menunjukkan kode kepada Admin.
7. Admin memindai kode, memeriksa data, dan mengonfirmasi pembayaran.
8. Jika data valid dan pembayaran dikonfirmasi, visit disetujui serta dicatat sebagai kunjungan dan pemasukan.
9. Jika tidak valid atau pembayaran belum dikonfirmasi, kunjungan tidak boleh ditandai selesai/lunas.

### 7.3 Alur Admin

1. Admin login ke dashboard.
2. Admin melihat ringkasan member aktif, membership yang akan berakhir, antrean pendaftaran, QR yang menunggu verifikasi, absensi, visit, dan ringkasan keuangan.
3. Admin membuka menu Scan QR/barcode atau memasukkan kode secara manual.
4. Sistem menampilkan jenis aktivitas (absensi member atau visit), identitas, kategori, jadwal/kelas bila relevan, nominal, dan status pembayaran/membership.
5. Admin memvalidasi detail lalu memilih Setujui atau Tolak.
6. Sistem memperbarui status, menyimpan waktu dan identitas Admin yang memverifikasi, serta memberikan notifikasi/status kepada user.
7. Admin mengelola data member, visit, jadwal/sesi, kapasitas, membership, transaksi, pengeluaran, dan laporan.
8. Tindakan penting dicatat dalam audit log.

## 8. Kebutuhan Fungsional

Prioritas: **Must** = wajib untuk MVP; **Should** = diutamakan setelah fungsi inti berjalan.

| ID | Fitur | Kebutuhan sistem | Prioritas |
|---|---|---|---|
| FR-01 | Halaman utama | Menampilkan tombol Member dan Visit. | Must |
| FR-02 | Menu Member | Menampilkan pilihan Absen dan Daftar. | Must |
| FR-03 | Form pendaftaran | Menyediakan formulir pendaftaran dan validasi field wajib. | Must |
| FR-04 | Tarif membership | Menghitung Pelajar Rp100.000/bulan dan Umum Rp350.000/bulan. | Must |
| FR-05 | Aktivasi member | Admin menyetujui data dan mengaktifkan membership setelah pembayaran dikonfirmasi. | Must |
| FR-06 | Form Visit | Menyediakan formulir visit dengan kategori Pelajar/Umum. | Must |
| FR-07 | Tarif Visit | Menghitung Pelajar Rp20.000 dan Umum Rp40.000 per kunjungan. | Must |
| FR-08 | QR/barcode | Membuat kode unik untuk absensi dan visit. | Must |
| FR-09 | Verifikasi Admin | Admin dapat scan/input kode, melihat detail, lalu menyetujui atau menolak. | Must |
| FR-10 | Pilihan kelas | Member dapat memilih Boxing atau Muay Thai serta tanggal/sesi yang tersedia. | Must |
| FR-11 | Validasi absensi | Memeriksa membership aktif, jadwal, kuota, kode, dan absensi ganda. | Must |
| FR-12 | Kapasitas kelas | Membatasi maksimal 20 member per kelas/sesi. | Must |
| FR-13 | Membership | Mencatat tanggal mulai, tanggal akhir, status, dan riwayat perpanjangan. | Must |
| FR-14 | Pengingat membership | Menampilkan membership yang akan atau sudah berakhir. | Should |
| FR-15 | Dashboard absensi | Menampilkan rekap harian, mingguan, dan bulanan serta filter kelas. | Must |
| FR-16 | Riwayat Visit | Menampilkan riwayat kunjungan berdasarkan tanggal dan kategori. | Must |
| FR-17 | Pemasukan | Mencatat pemasukan membership dan visit yang telah dikonfirmasi. | Must |
| FR-18 | Pengeluaran | Mencatat tanggal, kategori, deskripsi, nominal, dan bukti pengeluaran. | Must |
| FR-19 | Cashflow | Menghitung total pemasukan, pengeluaran, dan selisih per periode. | Must |
| FR-20 | Laporan | Menyediakan filter tanggal dan rekap operasional/keuangan. | Should |
| FR-21 | Pengaturan tarif | Super Admin dapat mengubah tarif untuk transaksi baru. | Should |
| FR-22 | Hak akses | Membatasi fitur berdasarkan role. | Must |
| FR-23 | Audit log | Mencatat tindakan penting, termasuk verifikasi, tarif, membership, dan transaksi. | Should |

## 9. Aturan Bisnis

| ID | Aturan |
|---|---|
| BR-01 | Kategori member dan visit adalah Pelajar dan Umum. |
| BR-02 | Tarif membership Pelajar adalah Rp100.000 per periode satu bulan (asumsi awal). |
| BR-03 | Tarif membership Umum adalah Rp350.000 per periode satu bulan (asumsi awal). |
| BR-04 | Tarif Visit Pelajar adalah Rp20.000 per orang per kunjungan. |
| BR-05 | Tarif Visit Umum adalah Rp40.000 per orang per kunjungan. |
| BR-06 | Kapasitas maksimal adalah 20 member pada setiap kelas/sesi. Sistem harus mencegah persetujuan peserta ke-21. |
| BR-07 | Hanya member dengan membership Aktif dan belum melewati tanggal akhir yang boleh menyelesaikan absensi. |
| BR-08 | Satu member hanya boleh memiliki satu absensi berhasil pada kelas/sesi yang sama, kecuali koreksi Admin dengan alasan dan audit log. |
| BR-09 | QR/barcode bersifat unik, terkait dengan satu aktivitas/transaksi, memiliki status dan masa berlaku, serta tidak dapat digunakan ulang setelah berhasil diverifikasi. |
| BR-10 | QR Visit hanya berlaku untuk satu kunjungan dan hanya dapat disetujui setelah data serta pembayaran divalidasi. |
| BR-11 | Pembayaran yang telah dikonfirmasi masuk ke laporan pemasukan. Koreksi/pembatalan harus memiliki hak akses dan jejak audit. |
| BR-12 | Perpanjangan membership membuat periode baru dan menyimpan riwayat periode sebelumnya. |
| BR-13 | Perubahan tarif hanya berlaku untuk transaksi baru; nominal transaksi lama tetap. |
| BR-14 | Status pendaftaran, pembayaran, QR, absensi, dan visit harus memiliki state yang jelas (misalnya Pending, Approved, Rejected, Expired, atau Paid sesuai konteks). |
| BR-15 | Pemeriksaan dan reservasi kuota harus dilakukan secara aman agar dua permintaan bersamaan tidak membuat kapasitas melebihi 20. QR pending dapat menahan kuota sampai diverifikasi, ditolak, atau kedaluwarsa sesuai kebijakan masa berlaku QR. |

## 10. Data Utama yang Dikelola

| Entitas | Atribut minimum | Keterangan |
|---|---|---|
| Member | ID member, nama, telepon, kategori, tanggal daftar, status | Kategori Pelajar/Umum. |
| Membership | ID, member ID, tarif, tanggal mulai, tanggal akhir, status | Menyimpan periode aktif dan riwayat perpanjangan. |
| Visit | ID visit, nama, kontak, kategori, waktu kunjungan, biaya, status | Satu record per kunjungan. |
| Class | ID kelas, nama/jenis kelas, status | Jenis kelas Boxing atau Muay Thai. |
| Session | ID sesi, class ID, tanggal, waktu mulai/selesai, kapasitas, status | Kapasitas default 20 member. |
| Attendance | ID absensi, member ID, session ID, waktu, QR token, status, admin verifier | Mencegah absensi ganda. |
| QR Token | Token, tipe aktivitas, referensi data, status, waktu dibuat, waktu kedaluwarsa | Token harus sulit ditebak dan sekali pakai. |
| Transaction | ID, tipe, referensi, kategori tarif, nominal, metode bayar, status, waktu konfirmasi | Tipe: membership atau visit. |
| Expense | ID, tanggal, kategori, deskripsi, nominal, bukti, admin pencatat | Digunakan untuk laporan cashflow. |
| Admin User | ID, nama, email/username, password hash, role, status | Password wajib disimpan sebagai hash. |
| Audit Log | Aktor, aktivitas, objek data, waktu, nilai sebelum/sesudah | Untuk pelacakan tindakan penting. |

## 11. Dashboard dan Laporan

### 11.1 Dashboard Operasional

Dashboard Admin setidaknya menampilkan:

- Jumlah member aktif, akan berakhir, dan tidak aktif.
- Jumlah pendaftaran baru dan antrean yang menunggu persetujuan.
- Absensi hari ini, minggu ini, dan bulan ini.
- Filter absensi berdasarkan Boxing dan Muay Thai.
- Jumlah visit hari ini dan rekap berdasarkan Pelajar/Umum.
- Penggunaan kapasitas per kelas/sesi dibandingkan batas 20 member.
- Daftar QR yang menunggu verifikasi dan riwayat verifikasi.

### 11.2 Financial Management

- Total pemasukan membership Pelajar dan Umum.
- Total pemasukan Visit Pelajar dan Umum.
- Total pengeluaran berdasarkan kategori.
- Ringkasan cashflow: pemasukan terkonfirmasi dikurangi pengeluaran tercatat.
- Filter laporan berdasarkan tanggal, minggu, bulan, dan jenis transaksi.
- Riwayat transaksi dengan nominal, kategori, waktu, status, serta admin yang mencatat/mengonfirmasi.

**Definisi:** Cashflow bersih pada periode = total pemasukan yang dikonfirmasi pada periode tersebut − total pengeluaran yang tercatat pada periode tersebut. Saldo kas awal/akhir dapat ditambahkan jika camp memerlukan rekonsiliasi kas.

## 12. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
|---|---|
| Responsif | Dapat digunakan melalui desktop, tablet, dan smartphone. |
| Keamanan | Dashboard wajib login; password di-hash; kontrol akses berbasis role; token QR sulit ditebak. |
| Privasi | Data pribadi hanya ditampilkan kepada role yang berwenang dan dibatasi sesuai kebutuhan operasional. |
| Konsistensi data | Transaksi, absensi, pembayaran, dan verifikasi tidak boleh menghasilkan data ganda. |
| Kapasitas | Pemeriksaan kuota harus aman terhadap permintaan bersamaan. |
| Auditabilitas | Perubahan status penting dapat ditelusuri melalui audit log. |
| Backup | Database dicadangkan secara berkala dan prosedur pemulihan disiapkan. |
| Usability | Form memiliki label jelas, validasi input, serta pesan sukses/gagal. |
| Kinerja | Halaman utama, formulir, dan dashboard harus responsif pada koneksi internet normal. |

## 13. Kriteria Penerimaan MVP

| ID | Kriteria |
|---|---|
| AC-01 | User dapat memilih Member atau Visit dari halaman utama. |
| AC-02 | Menu Member menampilkan pilihan Absen dan Daftar. |
| AC-03 | Tarif membership yang tampil sesuai kategori: Pelajar Rp100.000/bulan dan Umum Rp350.000/bulan. |
| AC-04 | Tarif visit yang tampil sesuai kategori: Pelajar Rp20.000 dan Umum Rp40.000 per kunjungan. |
| AC-05 | Member dapat memilih tanggal/sesi dan kelas Boxing atau Muay Thai. |
| AC-06 | Sistem menghasilkan QR/barcode unik dan Admin dapat memverifikasinya. |
| AC-07 | QR yang tidak valid, kedaluwarsa, atau telah digunakan ditolak. |
| AC-08 | Member dengan membership tidak aktif tidak dapat menyelesaikan absensi. |
| AC-09 | Kapasitas kelas/sesi tidak dapat melebihi 20 member yang disetujui. |
| AC-10 | Visit hanya disetujui setelah data valid dan pembayaran dikonfirmasi. |
| AC-11 | Pemasukan membership dan visit yang dikonfirmasi muncul dalam laporan keuangan. |
| AC-12 | Admin dapat memasukkan pengeluaran dan melihat cashflow berdasarkan filter periode. |
| AC-13 | Admin dapat melihat rekap absensi harian, mingguan, dan bulanan. |
| AC-14 | Admin dapat melihat masa aktif dan riwayat perpanjangan membership. |
| AC-15 | Sistem mencatat siapa Admin yang menyetujui/menolak verifikasi. |

## 14. Asumsi dan Keputusan yang Perlu Dikonfirmasi

### 14.1 Asumsi Draft

- Tarif membership Pelajar Rp100.000 dan Umum Rp350.000 berlaku untuk satu bulan.
- Tarif Visit Pelajar Rp20.000 dan Umum Rp40.000 dikenakan per orang untuk setiap kunjungan.
- Batas 20 orang berlaku untuk member pada setiap kelas/sesi, bukan total seluruh member camp.
- QR/barcode ditampilkan oleh user dan diverifikasi oleh Admin melalui perangkat yang memiliki akses ke sistem.
- Pembayaran dikonfirmasi manual oleh Admin pada MVP jika belum ada payment gateway.
- Jadwal kelas dikelola melalui dashboard Admin; hari dan jam spesifik belum dikunci di dokumen ini.

### 14.2 Keputusan Terbuka

| Topik | Pertanyaan yang harus diputuskan |
|---|---|
| Periode membership | Apakah satu bulan kalender atau 30 hari sejak aktivasi? |
| Perpanjangan | Jika diperpanjang sebelum masa aktif habis, apakah periode baru dimulai setelah tanggal akhir lama? |
| Bukti pelajar | Apakah perlu unggah kartu pelajar/mahasiswa atau cukup diverifikasi Admin saat datang? |
| Jadwal kelas | Hari dan jam Boxing serta Muay Thai; apakah satu hari memiliki beberapa sesi? |
| Kapasitas | Apakah Visit menggunakan kuota 20 orang yang sama atau memiliki aturan kapasitas tersendiri? |
| Reservasi kuota | Apakah kuota langsung ditahan saat QR dibuat atau baru dihitung saat Admin menyetujui? Rekomendasi: tahan sementara selama QR pending untuk mencegah overbooking. |
| Pembayaran | Metode tunai, transfer, QRIS, atau kombinasi? Siapa yang mengonfirmasi? |
| Pembatalan/refund | Bagaimana menangani pembatalan visit, transaksi salah, dan refund? |
| Login member | Apakah member punya akun, menggunakan nomor telepon/OTP, atau nomor member? |
| Masa berlaku QR | Berapa lama QR absensi dan QR visit berlaku? |
| Perangkat scan | Apakah Admin menggunakan kamera smartphone, webcam, atau scanner barcode khusus? |

## 15. Rekomendasi Tahapan Implementasi

| Fase | Fokus | Output |
|---|---|---|
| 1. Fondasi | Setup project, database, autentikasi Admin, role, dan UI dasar. | Aplikasi dasar dan dashboard. |
| 2. Member & Visit | Form pendaftaran, tarif, form visit, QR/barcode, dan verifikasi Admin. | Alur pendaftaran dan visit berjalan. |
| 3. Kelas & Absensi | Pengelolaan kelas/sesi, kuota 20, validasi membership, QR absensi, riwayat. | Alur absensi Boxing dan Muay Thai. |
| 4. Keuangan | Pemasukan, pengeluaran, kategori, cashflow, dan laporan. | Modul Financial Management. |
| 5. QA & Rilis | Pengujian end-to-end, keamanan, backup, UAT, dan deployment. | MVP siap digunakan. |

## 16. Panduan Implementasi untuk AI Coding Agent

Bagian ini ditujukan bagi OpenCode atau AI coding agent lain yang membantu mengembangkan aplikasi.

1. Baca seluruh dokumen PRD ini sebelum membuat rencana atau mengubah kode.
2. Gunakan PRD sebagai sumber kebutuhan produk utama. Jangan mengarang aturan bisnis yang belum ditentukan.
3. Jika ada keputusan terbuka yang memengaruhi struktur database, alur pembayaran, autentikasi, atau kapasitas, jelaskan dampaknya dan minta keputusan sebelum mengunci implementasi.
4. Kerjakan secara bertahap berdasarkan fase implementasi. Mulai dari analisis struktur project dan rencana perubahan sebelum coding.
5. Pertahankan kode dan fitur yang sudah ada. Jangan menghapus, menimpa, atau melakukan refactor besar tanpa alasan teknis yang jelas.
6. Jangan menyimpan secret, API key, password, atau kredensial di source code. Gunakan environment variables dan sediakan `.env.example` tanpa nilai rahasia.
7. Validasi input di sisi server. Jangan hanya mengandalkan validasi UI.
8. Pastikan perhitungan harga menggunakan nilai yang tersimpan di konfigurasi/database dan snapshot harga pada transaksi.
9. Pastikan verifikasi QR, pembayaran, dan pencatatan absensi berjalan idempotent agar kode tidak dapat digunakan berulang.
10. Pastikan pemeriksaan kuota dilakukan secara aman terhadap dua permintaan yang terjadi bersamaan.
11. Terapkan role-based access control pada seluruh endpoint dan halaman Admin.
12. Jangan menjalankan `git push`, `git merge`, menghapus branch, atau menjalankan perintah destruktif tanpa persetujuan eksplisit pengguna.
13. Sebelum menyelesaikan setiap task, jalankan pemeriksaan yang relevan (lint, typecheck, test, atau build) jika tersedia dan laporkan hasilnya.
14. Setelah perubahan, rangkum file yang dibuat/diubah, perilaku yang ditambahkan, pengujian yang dijalankan, serta keputusan yang masih diperlukan.

## 17. Glosarium

| Istilah | Definisi |
|---|---|
| Member | Pengguna terdaftar dengan membership yang memiliki masa aktif. |
| Visit | Pengunjung yang membayar uang masuk untuk satu kali kunjungan. |
| Membership | Hak mengikuti latihan sebagai member dalam periode tertentu. |
| QR Code/barcode | Kode unik untuk identifikasi dan verifikasi aktivitas oleh Admin. |
| Kelas/sesi | Jadwal latihan tertentu untuk Boxing atau Muay Thai pada tanggal dan jam tertentu. |
| Kapasitas kelas | Jumlah maksimal member pada satu kelas/sesi, yaitu 20 orang. |
| Cashflow | Ringkasan pemasukan dan pengeluaran dalam periode tertentu. |
| MVP | Minimum Viable Product, versi awal dengan fitur inti yang dapat digunakan. |

---

**Penutup:** PRD ini menjadi acuan awal pengembangan Camp Management System. Bagian asumsi dan keputusan terbuka harus divalidasi bersama pemilik camp sebelum implementasi final, terutama periode membership, jadwal kelas, metode pembayaran, masa berlaku QR, dan aturan kapasitas Visit.
