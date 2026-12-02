# AGENTS.md

Kebutuhan produk ada di `PRD.md`. Urutan kerja ada di `TASKS.md`. Jangan menyalin isinya ke sini atau ke kode sebagai aturan baru.

## Cara kerja

1. Baca `PRD.md` dan `TASKS.md`. Kerjakan **satu fase per sesi**, berurutan, yang diminta user. Jangan lompat fase.
2. **Tanya dulu:** ajukan pertanyaan "Tanya dulu" milik fase itu, lalu **tunggu jawaban**. Jangan menulis kode sebelum dijawab. Catat jawaban (kode Q, pertanyaan, jawaban, tanggal) di `docs/DECISIONS.md`.
3. Kerjakan hanya item checklist di fase itu. Jangan menambah fitur, field, atau aturan yang tidak ada di PRD. Ide tambahan cukup ditulis di laporan.
4. Tandai item di `TASKS.md` dengan `[~]` saat dikerjakan dan `[x]` saat selesai.
5. **Cek akhir:** jalankan lint/test/build yang ada, lalu jawab tiap butir "Cek akhir" fase itu dengan bukti (file, test, output perintah). Butir tanpa bukti berarti belum selesai.
6. **Cek jalur:** setelah Cek akhir, jawab butir "Cek jalur" fase itu, lalu tiga pertanyaan standar ini:
   - Apakah semua file yang saya ubah memang dibutuhkan item checklist fase ini?
   - Apakah ada aturan, field, status, atau tarif yang saya tambahkan tanpa dasar di `PRD.md` atau jawaban user?
   - Apakah ada pekerjaan dari fase lain yang ikut saya kerjakan?
     Jika ada jawaban "ya", batalkan perubahan itu atau laporkan ke user dan minta keputusan sebelum lanjut.
7. Centang fase sebagai selesai hanya jika semua butir Cek akhir terpenuhi dan Cek jalur bersih.
8. Jaga bagian "Catatan Teknis" di `TASKS.md` tetap sesuai kenyataan jika stack atau konfigurasi berubah.
9. **Urutan besar:** Fase 1–5 hanya frontend dengan data mock lewat satu lapisan akses data. Jangan membuat database, API, atau logika server sebelum Fase 6. Fase 6–10 membuat backend dan menyambungkan halaman ke API.

## Jika PRD belum memutuskan sesuatu

Lihat `PRD.md` bagian 10 (Keputusan Terbuka, Q1–Q18). Berhenti dan tanyakan. Jangan mengarang. Jika jawaban user bertentangan dengan PRD, tunjukkan bagian yang bertentangan dan minta keputusan.

## Aturan teknis

Ikuti `PRD.md` bagian 8. Ringkasnya: validasi di server, kontrol akses per role, password di-hash, verifikasi QR dan pembayaran aman dipanggil dua kali, kuota dicek di server/database dan aman terhadap permintaan bersamaan, tanpa secret di kode.

## Tarif ditunda

Jangan menambahkan harga, tarif, atau perhitungan biaya otomatis. Nominal transaksi diisi Admin sampai ada keputusan (Q18).

## Larangan

- Jangan `git push`, `git merge`, `git reset --hard`, hapus branch, atau `rm -rf` tanpa persetujuan user.
- Jangan refactor atau menimpa kode di luar fase.
- Jangan menaruh secret di kode.

## Laporan akhir (singkat)

- Fase yang dikerjakan
- File yang dibuat/diubah
- Hasil lint/test/build
- Jawaban per butir "Cek akhir" dan "Cek jalur" (termasuk tiga pertanyaan standar)
- Keputusan yang masih diperlukan
