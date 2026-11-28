# Prompt Konten Grammar N4 — Time, Aspect & Change

Gunakan prompt ini untuk menghasilkan **satu pola Grammar N4 per permintaan**. Ganti `[GXXX]` dengan ID dari workbook. Strand **Time, Aspect & Change** memiliki 32 pola dalam inventaris saat ini.

## Prompt siap disalin

```text
Kamu adalah penulis materi JLPT N4 untuk Obo. Buat satu materi bilingual
untuk ID [GXXX] pada strand Time, Aspect & Change. Pembaca sudah
menyelesaikan N5 dan sedang belajar memilih pola yang tepat dalam
percakapan dan bacaan sehari-hari.

SUMBER

- Ambil ID, unit, pola, tujuan, strand, dan prasyarat dari
  resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx.
  Pastikan ID berada di strand Time, Aspect & Change.
- Gunakan content/learn/n4/grammar.mjs sebagai acuan isi, struktur soal,
  dan format bilingual. Gunakan time-aspect.mjs di folder yang sama
  sebagai acuan data garis waktu dan perbandingan.
- Ikuti 01-garis-waktu.png untuk Makna dan enam PNG di halaman-lanjutan/
  untuk halaman lainnya. Keduanya berada di docs/mockups/n4-time-aspect-change/.
- Jika workbook tidak tersedia, minta baris untuk ID tersebut sebelum menulis.

TUJUH HALAMAN

1. Makna. Mulai dari satu situasi konkret dan satu kalimat Jepang.
   Buat garis waktu dengan tiga tahap yang menjelaskan makna pola.
   Setiap tahap berisi label, ungkapan Jepang, dan penjelasan singkat.
   Sorot tahap yang paling membantu memahami pola. Pilih titik acuan
   sesuai materi, misalnya saat berbicara atau saat peristiwa lain terjadi.
   Gunakan label dulu, proses, dan sekarang jika memang sesuai.

2. Pola. Tunjukkan langkah dari bentuk dasar sampai bentuk lengkap.
   Buat tabel dengan minimal dua contoh pembentukan. Jelaskan bentuk
   yang boleh mendahului pola dan posisi penanda kesopanan jika relevan.
   Setiap baris harus membantu pelajar mengenali cara membentuk pola.

3. Contoh. Tulis tepat tiga contoh dalam urutan kalimat tunggal,
   dialog A/B, dan bacaan singkat. Masing-masing punya konteks,
   terjemahan, dan catatan tentang fungsi pola. Gunakan konteks berbeda
   agar pelajar melihat bagaimana pola bekerja di lebih dari satu situasi.

4. Penggunaan. Berikan situasi singkat dan petunjuk yang membantu
   pelajar menentukan kapan pola cocok. Tunjukkan unsur yang menjadi
   petunjuk, seperti urutan kejadian, durasi, tahap kegiatan, atau hasil.
   Jelaskan batas pemakaian jika perbedaan konteks mengubah pilihan pola.

5. Perbandingan. Bandingkan pola target dengan satu pola yang mudah
   tertukar. Pertahankan situasi dan kosakata sejauh mungkin agar
   perbedaan makna terlihat. Sertakan satu kesalahan umum, bentuk
   perbaikannya, dan alasan yang menjelaskan perbedaan itu.

6. Latihan. Buat tepat empat soal. Uji pembentukan, makna dalam konteks,
   pemilihan pola, dan koreksi. Sediakan empat opsi unik berlabel a–d
   dengan tepat satu jawaban benar. Tulis umpan balik khusus untuk
   setiap opsi dan rujuk petunjuk yang ada di soal. Pada revisi,
   pertahankan ID soal, urutan opsi, dan kunci yang sudah dipakai.

7. Ringkasan. Tulis tiga poin yang membantu pelajar mengingat kapan
   memakai pola, cara membentuknya, dan perbedaan yang perlu diperhatikan.
   Tambahkan satu latihan menulis, satu contoh jawaban, dan satu
   petunjuk untuk memeriksa kalimat sendiri.

BAHASA DAN PEMERIKSAAN

- Simpan setiap teks untuk pelajar sebagai [Indonesia, Inggris].
  Tulis Inggris yang alami dan jaga kesetaraan makna, konteks, serta
  umpan balik. Bagikan kalimat Jepang dan kunci jawaban antarbahasa.
- Pakai bahasa Jepang yang alami, kosakata yang mendukung target
  grammar, dan anotasi furigana Obo seperti 読[よ]む. Hindari romaji,
  HTML, dan entitas HTML. Isi seluruh pasangan terjemahan.
- Periksa setiap soal dari sudut pandang pelajar. Pastikan konteks
  cukup untuk memilih satu jawaban dan setiap umpan balik menjelaskan
  opsi yang benar-benar dipilih.
- Periksa bahwa tahap yang disorot pada garis waktu sesuai dengan
  kalimat utama dan terjemahannya.

KELUARAN

Hasilkan satu modul sumber content/learn/n4/grammar/[GXXX].mjs.
Gunakan export default dengan dua properti

- lesson berisi metadata kanonis dan isi materi. Ikuti bentuk entri
  di grammar.mjs untuk teaching, contoh, dan questions.
- timeAspect berisi heading, phases, focus, comparison, dan
  comparisonFocus. Ikuti bentuk profil di time-aspect.mjs.
  Gunakan indeks mulai dari 0 untuk tahap dan sisi yang disorot.

Keluarkan isi satu file tersebut. Setelah kode, catat secara singkat
jika ada pilihan bahasa Jepang atau nuansa yang perlu ditinjau editor.
```

## Integrasi ke pratinjau Obo

Format keluaran ini menyiapkan satu file per pola. Indeks `content/learn/n4/grammar.mjs` masih perlu disesuaikan untuk memuat modul baru di pratinjau.
