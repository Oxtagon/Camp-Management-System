# DECISIONS

> Catatan jawaban atas keputusan terbuka di `PRD.md` bagian 11 (Q1–Q16). Diisi saat agent bertanya "Tanya dulu" dan user menjawab.
> Jawaban kosong berarti **belum diputuskan**. Agent tidak boleh mengasumsikannya.

## Cara mengisi

- Satu baris per keputusan. Isi kolom **Jawaban** dan **Tanggal** setelah user menjawab.
- Jangan menghapus baris lama. Jika keputusan berubah, tambahkan baris di bagian "Perubahan Keputusan" di bawah.

## Keputusan

| Kode | Fase | Pertanyaan | Jawaban | Tanggal |
| --- | --- | --- | --- | --- |
| Q1 | 0 | Stack teknologi dan tempat deploy? | Next.js 16 App Router + React 19 + TypeScript + Tailwind 4 (lanjutkan scaffold `web/`, npm, Node 24); PostgreSQL + Prisma; login Admin dengan session database; deploy Vercel + PostgreSQL terkelola. Dipakai sebagai default karena user meminta Fase 0 langsung dikerjakan; belum dikonfirmasi eksplisit. | 2026-12-02 |
| Q2 | 3 | Periode membership: satu bulan kalender atau 30 hari? | | |
| Q3 | 3 | Perpanjangan sebelum habis: periode baru mulai setelah tanggal akhir lama? | | |
| Q4 | 1 | Perlu unggah bukti pelajar atau cukup diverifikasi Admin? | | |
| Q5 | 5 | Jadwal kelas: hari, jam, dan jumlah sesi per hari? | | |
| Q6 | 4 | Apakah Visit memakai kuota 20 yang sama? | | |
| Q7 | 6 | Kuota ditahan saat QR dibuat atau saat Admin menyetujui? (Rekomendasi PRD: tahan selama QR pending.) | | |
| Q8 | 3 | Metode pembayaran, serta aturan pembatalan dan refund? | | |
| Q9 | 6 | Cara login/identifikasi Member (akun, telepon/OTP, nomor member)? | | |
| Q10 | 4 | Masa berlaku QR absensi dan QR visit? | | |
| Q11 | 4 | Perangkat scan Admin (kamera HP, webcam, scanner)? | | |
| Q12 | 2 | Kanal pemberitahuan ke user (halaman status saja, atau WhatsApp/email)? | | |
| Q13 | 1 | Login Admin memakai email atau username? | | |
| Q14 | 2 | Field wajib form pendaftaran apa saja? | | |
| Q15 | 8 | Kategori pengeluaran apa saja, dan bukti berupa unggah file atau cukup catatan? | | |
| Q16 | 7 | Siapa yang boleh koreksi absensi: Admin atau hanya Super Admin? | | |

## Perubahan Keputusan

| Tanggal | Kode | Dari | Menjadi | Alasan |
| --- | --- | --- | --- | --- |
| | | | | |