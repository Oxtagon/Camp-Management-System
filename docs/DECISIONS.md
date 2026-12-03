# DECISIONS

> Catatan jawaban atas keputusan terbuka di `PRD.md` bagian 10 (Q1–Q18). Diisi saat agent bertanya "Tanya dulu" dan user menjawab.
> Jawaban kosong berarti **belum diputuskan**. Agent tidak boleh mengasumsikannya.

## Cara mengisi

- Satu baris per keputusan. Isi kolom **Jawaban** dan **Tanggal** setelah user menjawab.
- Jangan menghapus baris lama. Jika keputusan berubah, tambahkan baris di bagian "Perubahan Keputusan" di bawah.

## Keputusan

| Kode | Fase | Pertanyaan | Jawaban | Tanggal |
| --- | --- | --- | --- | --- |
| Q1 | 0 | Stack teknologi dan tempat deploy? | | |
| Q2 | 4 | Periode membership: satu bulan kalender atau 30 hari? | | |
| Q3 | 4 | Perpanjangan sebelum habis: periode baru mulai setelah tanggal akhir lama? | | |
| Q4 | 1 | Perlu unggah bukti pelajar atau cukup diverifikasi Admin? | Cukup diverifikasi Admin; tidak ada unggah bukti di form. | 2026-12-03 |
| Q5 | 2 | Jadwal kelas: hari, jam, dan jumlah sesi per hari? | | |
| Q6 | 2 | Apakah Visit memakai kuota 20 yang sama? | | |
| Q7 | 9 | Kuota ditahan saat QR dibuat atau saat Admin menyetujui? (Rekomendasi PRD: tahan selama QR pending.) | | |
| Q8 | 4 | Metode pembayaran, serta aturan pembatalan dan refund? | | |
| Q9 | 2 | Cara login/identifikasi Member (akun, telepon/OTP, nomor member)? | | |
| Q10 | 2 | Masa berlaku QR absensi dan QR visit? | | |
| Q11 | 4 | Perangkat scan Admin (kamera HP, webcam, scanner)? | | |
| Q12 | 1 | Kanal pemberitahuan ke user (halaman status saja, atau WhatsApp/email)? | Halaman status saja; tanpa WhatsApp/email. | 2026-12-03 |
| Q13 | 3 | Login Admin memakai email atau username? | | |
| Q14 | 1 | Field wajib form pendaftaran apa saja? | Nama, email, telepon, jenis kelamin, kategori, kelas. | 2026-12-03 |
| Q15 | 5 | Kategori pengeluaran apa saja, dan bukti berupa unggah file atau cukup catatan? | | |
| Q16 | 4 | Siapa yang boleh koreksi absensi: Admin atau hanya Super Admin? | | |
| Q17 | 1 | Acuan desain: ada logo, warna, atau contoh tampilan yang harus diikuti? | Admin: `docs/design/dashboard-admin.jpeg`. Halaman publik mengikuti bahasa visual yang sama. | 2026-12-03 |
| Q18 | Ditunda | Tarif ditunda: kapan dan bagaimana ditetapkan? Sementara, apakah nominal transaksi diisi manual oleh Admin? | | |
| QD1 | 3 | Tombol `Unduh laporan` ada di desain; apakah ekspor masuk cakupan? | | |
| QD2 | 3 | Ikon lonceng berisi apa? | Placeholder statis; belum ada panel notifikasi. | 2026-12-03 |
| QD3 | 3, 5 | Ikon pengaturan dan avatar berisi apa? | Placeholder statis; belum ada menu. | 2026-12-03 |
| QD4 | 1 | Member terikat satu kelas atau boleh ikut Boxing dan Muay Thai? | Satu kelas per member. | 2026-12-03 |
| QD5 | 3 | Ambang "Segera berakhir" 14 hari dan pembanding persen KPI? | Ambang 14 hari; persen dibandingkan dengan bulan lalu. | 2026-12-03 |
| QD6 | 3, 5 | Siapa yang boleh melihat kartu dan grafik keuangan di Dashboard? | Admin dan Super Admin. | 2026-12-03 |

## Keputusan Desain Fase 1

Gambar `docs/design/dashboard-admin.jpeg` belum tersedia saat implementasi dimulai. Nilai token di bawah adalah perkiraan dari deskripsi **Acuan Desain** di `TASKS.MD`; perbarui setelah gambar asli diperiksa.

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| Latar halaman | `#F5F5F2` | Abu sangat terang |
| Permukaan kartu | `#FFFFFF` | Kartu, form, panel |
| Teks utama | `#171717` | Judul dan angka |
| Teks sekunder | `#6B6B6B` | Subjudul, label |
| Garis | `#E7E5E0` | Border tipis |
| Boxing | `#E23E8C` | Pink/magenta |
| Muay Thai | `#3B6EF6` | Biru |
| Member aktif | `#1F9D61` | Hijau |
| Akan berakhir | `#E8A317` | Kuning/oranye |
| Tidak aktif | `#8A8A8A` | Abu |
| Uang masuk | `#0E8F7E` | Teal |
| Uang keluar | `#E9782E` | Oranye |
| Visit Umum | `#5B2A86` | Ungu tua |
| Visit Pelajar | `#B58AD9` | Ungu muda |
| Membership Umum | `#0F6B5E` | Teal tua |
| Membership Pelajar | `#8FD3C7` | Teal muda |
| Naik | `#1F9D61` | Positif |
| Turun | `#D64545` | Negatif |
| Radius kartu | `1.75rem` | Sudut membulat besar |
| Bayangan | `0 1px 2px rgb(0 0 0 / 0.04), 0 16px 40px rgb(0 0 0 / 0.05)` | Halus |
| Font judul | Geist Sans | Geometris |
| Font isi | Inter | Teks dan form |

**Grafik:** memakai SVG buatan sendiri, bukan pustaka chart baru. Recharts yang sudah ada dari template Capitalio tidak dipakai untuk dashboard FCC dan dapat dibersihkan saat preview Capitalio dihapus. Alasan: kontrol penuh atas tampilan desain, tanpa dependency tambahan, dan grafiknya sederhana (batang, donat, garis).

## Catatan Implementasi Fase 3

- Dashboard dikerjakan lebih dulu atas permintaan user. Halaman login Admin belum dibuat; user memilih **Dashboard saja**, sehingga Q13 tetap kosong dan login ditunda ke Fase 6.
- State per kartu dapat dipratinjau di `/dashboard?state=loading`, `?state=empty`, atau `?state=error`; `/dashboard` normal menampilkan data contoh.
- Atas permintaan user, dashboard kembali memakai **shell layout Capitalio**: sidebar dengan brand FCC dan menu Dashboard/Member/Kelas/Verifikasi/Keuangan, topbar dengan judul/periode/aksi, serta kartu `rounded-lg` bergaya template. Konten fitur tetap FCC. Sidebar tetap di desktop/tablet dan menjadi sheet di ponsel. Komponen `watermelon/capitalio-dashboard` tidak dihapus atau diubah; shell FCC baru memakai CSS dan primitif layout yang sama.
- `docs/design/dashboard-admin.jpeg` masih belum tersedia. Angka yang ditetapkan di `TASKS.MD` sudah dipakai; nilai bulanan Jun–Okt dan pecahan mingguan November adalah mock turunan sampai gambar asli diperiksa.
- Dashboard memakai data mock dari `web/src/lib/data/dashboard.ts`; tidak ada autentikasi, API, atau perhitungan server. Route `/dashboard` dirender dinamis (`instant = false`) karena membaca query state.

## Perubahan Keputusan

| Tanggal | Kode | Dari | Menjadi | Alasan |
| --- | --- | --- | --- | --- |
| | | | | |