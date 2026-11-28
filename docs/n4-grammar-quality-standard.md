# Standar Kualitas Penjelasan Grammar JLPT N4 (Lintas Strand)

Dokumen ini menetapkan standar kedalaman penjelasan bilingual (Indonesia + Inggris) untuk seluruh *strand* Grammar JLPT N4 agar setara dengan standar acuan **Time, Aspect & Change** ([n4-time-aspect-change-content-prompt.md](./n4-time-aspect-change-content-prompt.md)).

## Prinsip Inti

1. **Bebas copy-paste lintas halaman**: setiap dari 7 halaman materi (*Makna*, *Pola*, *Contoh*, *Penggunaan*, *Perbandingan*, *Latihan*, *Ringkasan*) harus memberi nilai belajar yang berbeda:
   - `teaching.goal` ≠ `title`
   - `teaching.meaning` ≠ `explanation`
   - `teaching.formation.note` ≠ catatan baris tabel
   - `teaching.contrast.takeaway` ≠ `teaching.usage.nuance`
   - `teaching.summary` berisi 3 poin ringkas baru (kapan dipakai, cara membentuk, batas/perbedaan kunci) — bukan salinan mentah paragraf lain.
   - Ketiga `teaching.examples[i].note` masing-masing menjelaskan fungsi pola dalam contoh spesifik tersebut.
2. **Skenario konkret sebelum teori (`Makna`)**:
   - `teaching.situation` (≥ 80 karakter): cerita pendek 2–3 kalimat yang jelas menyebut pelaku, konteks, dan kebutuhan komunikasi.
   - `teaching.meaning` (≥ 150 karakter): membedah bagian utama kalimat contoh, inti makna pola, serta nuansa yang ditonjolkan.
3. **Pembentukan bertahap & variasi lengkap (`Pola`)**:
   - `teaching.formation.steps`: minimal 2 langkah bertahap (mis. bentuk kamus → bentuk dasar target → bentuk sopan/lampau/kalimat).
   - `teaching.formation.rows`: minimal 3 baris contoh yang mencakup variasi kelompok kata kerja (Kelompok 1 / 2 / 3), kata sifat, atau kala/negasi.
   - `teaching.formation.note` (≥ 100 karakter): menjelaskan aturan sambung, pengecualian utama, serta posisi penanda kesopanan dan kala lampau/negatif.
4. **Sinyal konteks & batas pemakaian (`Penggunaan`)**:
   - `teaching.usage.when` (≥ 130 karakter): tunjukkan kata/frasa sinyal konkret dalam kalimat atau dialog (mis. partikel pelaku, penanda waktu, relasi pembicara, jenis bukti).
   - `teaching.usage.nuance` (≥ 140 karakter): jelaskan nuansa halus **dan batas kapan pola TIDAK cocok dipakai** (disertai perbandingan singkat bila membantu).
5. **Kontras dekat & kesalahan umum berbasis makna (`Perbandingan`)**:
   - `teaching.contrast.title`: gunakan format eksplisit **`Sisi A vs Sisi B`** (mis. `Ajakan akrab vs Ajakan sopan`) agar panel UI otomatis menampilkan judul kolom yang jelas, bukan label generik.
   - Pertahankan situasi dan kosakata sedekat mungkin antara `contrast.left` dan `contrast.right`.
   - `teaching.contrast.takeaway` (≥ 100 karakter) menjelaskan inti perbedaan fokus/makna.
   - `teaching.mistakes[0].reason` (≥ 100 karakter): jelaskan mengapa bentuk keliru tidak tepat **dan** kapan bentuk alternatif itu justru sah dipakai (jika relevan).
6. **Empat soal latihan orisinal (`Latihan`)**:
   - Tulis 4 soal kontekstual (`form`, `meaning`, `application`, `nuance` atau `correction`) yang benar-benar menguji pemahaman (bukan merakit ulang kalimat contoh lewat `author-grammar.mjs`).
   - Setiap soal memiliki 4 opsi unik (`a`–`d`), 1 jawaban benar, dan 4 umpan balik unik yang spesifik (≥ 25 karakter; jawaban benar diawali `Tepat.` / `Correct.`).
7. **Bilingual & Furigana penuh**:
   - Setiap teks pelajar ditulis dalam pasangan `[Indonesia, Inggris]` yang alami dan setara makna; teks Jepang dan kunci jawaban dibagi bersama.
   - Seluruh kanji di kalimat Jepang maupun teks prosa wajib beranotasi `漢字[ふりがな]` sesuai `validateAnnotated`.

## Pemeriksaan Otomatis

Jalankan audit kedalaman pada satu *strand* atau seluruh kursus N4:

```powershell
node scripts/audit-n4-grammar-depth.mjs --strand "Verb Forms & Voice"
node scripts/audit-n4-grammar-depth.mjs --all
```
