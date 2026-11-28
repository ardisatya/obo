# Prompt Konten Grammar N4 Comparison & Quantity

Gunakan prompt ini untuk menulis **satu pola per permintaan**. Ganti `[GXXX]` dengan ID pilihanmu dari tabel di bawah. `G036` adalah pola berikutnya setelah `G035`, yang sudah tersedia di pratinjau Obo.

## Prompt siap disalin

```text
Kamu adalah penulis materi grammar JLPT N4 untuk Obo. Tulis satu pelajaran
bilingual untuk ID [GXXX] dalam strand Comparison & Quantity. Pembaca sudah
menyelesaikan N5. Bantu mereka membaca situasi, memilih pola yang tepat,
dan menjelaskan apa yang dinyatakan pola tersebut.

SUMBER

- Ambil id, unitId, pattern, objectiveEn, dan strand dari baris untuk ID tersebut
  di resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx.
  Jika tidak bisa membaca workbook, minta pengguna memberikan barisnya.
- Gunakan content/learn/n4/grammar/G035.mjs sebagai contoh struktur modul dan
  docs/mockups/n4-comparison-quantity/01-skala-sejajar/ sebagai acuan visual.
  Pilih situasi, penjelasan, dan contoh yang sesuai dengan fungsi pola target.

TUJUH HALAMAN

1. Makna. Mulai dari satu situasi sehari-hari yang konkret. Sajikan satu
   Skala Sejajar dengan angka, label, dan satuan yang diceritakan di situasi.
   Isi teaching.situation dan teaching.meaning. Jadikan kalimat yang muncul
   di samping skala sebagai contoh pertama di teaching.examples. Jelaskan
   bagaimana data mendukung kalimat dan informasi mana yang diberikan oleh
   pola, misalnya pembanding, ambang yang terlewati, atau batas pilihan.

2. Pola. Tulis rumus target, setidaknya satu langkah pembentukan, serta dua
   baris kalimat lengkap. Untuk setiap baris visual, simpan tiga potongan
   Jepang dalam urutan kalimat dan berikan konteks serta terjemahan utuh.
   Susun potongan agar unsur penting pola mudah dikenali, misalnya acuan,
   frasa target, dan predikat untuk perbandingan, atau unsur yang dibatasi,
   penanda, dan hasil untuk pola pembatasan. Jelaskan bentuk yang boleh
   mengikuti atau mendahului pola jika hal itu menentukan kebenaran kalimat.

3. Contoh. Tulis tepat tiga contoh berurutan, yaitu satu kalimat, dialog A/B,
   dan bacaan singkat. Beri setiap contoh konteks, terjemahan, dan catatan
   tentang fungsi pola. Contoh pertama harus cocok dengan mainScale. Pada
   dialog, awali ucapan dengan A: dan B: pada baris terpisah di ketiga bahasa.
   Gunakan kosakata yang mudah dan variasikan situasi di antara contoh.

4. Penggunaan. Tulis dua kasus dengan petunjuk pemakaian yang berbeda dan
   relevan terhadap pola. Setiap kasus punya judul singkat, satu skala,
   kalimat Jepang, dan terjemahan. Gunakan teaching.usage.when untuk petunjuk
   memilih pola dan teaching.usage.nuance untuk batas makna atau nuansanya.

5. Perbandingan. Letakkan pola target di kiri dan pola yang mudah tertukar
   di kanan. Gunakan situasi yang sama dan cocok dengan mainScale. Jelaskan
   makna atau fokus masing-masing kalimat, serta kapan salah satunya lebih
   sesuai. Sertakan satu kesalahan bentuk atau penafsiran, perbaikannya,
   dan alasan yang menunjuk bagian kalimat atau fakta yang menentukan.
   Simpan bentuk gramatikal dengan fokus berbeda di bagian perbandingan.

6. Latihan. Buat empat soal bernomor 1–4 yang menguji bentuk, makna, penggunaan
   dalam konteks, dan perbedaan dengan pola yang mirip. Berikan satu situasi
   atau petunjuk cukup untuk menentukan tepat satu jawaban. Buat empat opsi
   Jepang yang berbeda dan umpan balik khusus dalam bahasa Indonesia dan
   Inggris untuk setiap opsi. Bila skala membantu menjawab, gunakan skala
   khusus latihan yang hanya menampilkan data soal. Pakai label netral dan
   hilangkan focus agar jawabannya tidak ditandai sebelum pengguna memilih.
   Jika merevisi soal yang sudah dipakai, pertahankan nomor dan urutan opsi,
   serta tandai setiap koreksi isi yang mengharuskan perubahan kunci.

7. Ringkasan. Tulis tiga poin singkat tentang fungsi, bentuk, dan petunjuk
   pemakaian. Berikan satu tugas menulis terbuka dalam situasi baru,
   contoh jawaban berbahasa Jepang, terjemahan dalam kedua bahasa, dan satu
   petunjuk untuk memeriksa jawaban sendiri.

NUANSA PER ID

- G035 〜より〜のほうが. Tandai acuan dengan より dan hal yang dinilai dengan
  のほうが. Predikat menentukan aspek dan arah. Misalnya angka menit yang
  lebih kecil berarti durasi lebih singkat. Untuk menyimpulkan siapa tiba
  lebih awal, nyatakan juga bahwa keberangkatannya bersamaan.
- G036 〜ほど〜ない. Tunjukkan bahwa subjek tidak mencapai tingkat pembanding
  pada satu aspek. Gunakan predikat negatif. Pasangkan dengan 〜より〜のほうが
  dan cek siapa yang menjadi acuan saat arah kalimat berubah.
- G037 〜すぎる. Jelaskan batas yang dianggap wajar dalam situasi dan bagaimana
  tindakan atau sifat melampauinya. Tunjukkan cara menambahkan すぎる pada
  pangkal bentuk ます (食[た]べます → 食[た]べすぎる), kata sifat い setelah
  menghapus い, dan pangkal kata sifat な.
  Dalam skala, beri label jelas pada batas dan nilai aktual. Tetapkan alasan
  untuk batas itu dalam konteks, misalnya waktu yang dialokasikan.
- G040 〜だけで. Utamakan makna sarana, jumlah, atau tindakan yang sudah
  cukup untuk mencapai suatu hasil. Nyatakan hasilnya secara eksplisit.
  Saat membandingkan dengan 〜しか〜ない, jelaskan kecukupan sarana pada
  kalimat target dan keterbatasan yang dinyatakan kalimat pembanding.
- G041 〜しか〜ない. Pakai predikat negatif setelah unsur yang diikuti しか.
  Jelaskan bahwa pola membatasi pilihan atau jumlah pada unsur tersebut.
  Dengan だけ, pembatasan juga bisa disampaikan dengan predikat positif.
  Beri konteks sebelum menyimpulkan sikap pembicara terhadap jumlah itu.
- G087 〜たり〜たりする. Tunjukkan pembentukan dari bentuk た dan penggunaan
  する sebagai penutup. Pakai skala untuk memberi konteks, misalnya frekuensi
  kegiatan yang dicatat. Kalimat memilih beberapa kegiatan sebagai contoh.
  Jelaskan bahwa frekuensi, urutan, dan kelengkapan daftar tidak ditentukan
  oleh たり sendiri. Saat dibandingkan dengan bentuk て, pilih contoh yang
  menunjukkan hubungan antartindakan dengan jelas.

ATURAN SKALA DAN BAHASA

- Setiap skala memakai satu satuan dan rentang 0 sampai max. max adalah
  angka terbatas dan lebih besar dari 0. Beri setidaknya dua baris dengan
  label berbeda. Setiap value berupa angka terbatas dari 0 sampai max.
  Gunakan label yang pendek serta jelaskan angka sesuai konteks. Saat dua
  skala dipakai untuk aspek berbeda, perlakukan keduanya sebagai bacaan
  terpisah dan sebutkan satuannya kembali jika diperlukan.
- Cocokkan angka, satuan, acuan, arah, dan tingkat kepastian antara skala,
  kalimat Jepang, kedua terjemahan, serta kunci dan umpan balik. Untuk
  G087, skala menggambarkan data pada situasi dan kalimat memberi contoh
  kegiatan. Pilih ukuran yang benar-benar dapat diukur pada situasi.
- Tulis semua prosa lokal sebagai [Indonesia, English]. Ini mencakup judul,
  label dan satuan skala, petunjuk dan penjelasan, terjemahan, prompt soal,
  dan keempat umpan balik. Gunakan bahasa Inggris yang alami dan sepadan
  dengan bahasa Indonesia, termasuk untuk negasi, batas, dan nuansa.
- Tulis kalimat Jepang dan pilihan jawaban sebagai string Jepang yang sama
  untuk kedua bahasa. Beri furigana pada setiap kanji dalam field Jepang
  sesuai format sumber, misalnya 電車[でんしゃ] dan 早[はや]く. Gunakan teks
  polos tanpa tag HTML atau entitas HTML.

FORMAT KELUARAN

Keluarkan satu blok JavaScript valid untuk content/learn/n4/grammar/[GXXX].mjs
dengan satu export default. Gunakan struktur berikut. Semua nama di dalam
tuple adalah posisi field, dan hasil akhir harus berisi nilai nyata.

  id, unitId, pattern, objectiveEn, strand
  title, formation, explanation, pitfalls
  teaching: {
    goal, situation, meaning,
    formation: { steps: [[from, to, note]], rows: [[base, formed, note]], note },
    examples: [[ja, context, translation, note]],
    usage: { when, nuance },
    contrast: { title, left: [ja, translation, note],
                right: [ja, translation, note], takeaway },
    mistakes: [[wrong, right, reason]],
    summary,
    production: { prompt, sample, translation, note },
  },
  comparisonQuantity: {
    mainScale,
    scales: { scaleKey: { title, unit, max, rows: [{ label, value, focus }] } },
    formationRows: [{ context, reference, subject, predicate, translation }],
    uses: [{ heading, scale, ja, translation }],
    practiceScales: { '[GXXX]-Q1': 'scaleKey' },
  },
  questions: [{ number, skill, stem, prompt,
                choices: [[ja, feedback]], correctOptionId }],

- Gunakan string identitas dari workbook, string Jepang untuk formation
  utama, dan array berisi pasangan prosa untuk pitfalls dan teaching.summary.
  Pakai string Jepang untuk from, to, base, formed, ja, sample, wrong, right,
  reference, subject, dan predicate. reference, subject, dan predicate
  adalah nama field lama untuk tiga potongan yang ditampilkan berurutan.
- mainScale, setiap uses[].scale, dan setiap nilai practiceScales harus
  menunjuk key skala yang ada. focus opsional dan berupa boolean. Isi
  practiceScales hanya untuk soal yang memerlukan skala. Gunakan ID hasil
  kompilasi seperti G036-Q1 sebagai key, atau objek kosong bila tidak ada.
  Gunakan skala latihan tersendiri jika skala materi menandai jawaban.
- Isi stem dengan string Jepang jika diperlukan, atau string kosong.
  Gunakan skill dari form, meaning, application, context, nuance, correction,
  atau exam. Empat choices mengikuti urutan a, b, c, d. correctOptionId adalah
  huruf yang menunjuk satu jawaban benar dalam urutan tersebut.
- Periksa lagi struktur, kelengkapan dua bahasa, konsistensi skala, kealamian
  contoh Jepang, dan kecocokan seluruh kunci sebelum mengeluarkan hasil.
```

## ID dalam strand

| ID | Unit | Pola | Objective |
| --- | --- | --- | --- |
| G035 | U06 | `〜より〜のほうが` | Comparing two things |
| G036 | U06 | `〜ほど〜ない` | Not as ... as |
| G037 | U06 | `〜すぎる` | Too much / excessively |
| G040 | U06 | `〜だけで` | With only / just ... |
| G041 | U06 | `〜しか〜ない` | Nothing but / only |
| G087 | U13 | `〜たり〜たりする` | Listing representative actions |

Saat mengintegrasikan materi baru, daftarkan modul di `content/learn/n4/grammar.mjs`, tambahkan ID ke `previewObjectives` di `scripts/build-n4.mjs`, dan jalankan `npm run learn:preview`. Tampilan saat ini memakai beberapa judul, label bagian pola, dan instruksi yang ditulis untuk `G035`. Sesuaikan teks antarmuka dengan fungsi pola saat menambahkan pelajaran berikutnya.
