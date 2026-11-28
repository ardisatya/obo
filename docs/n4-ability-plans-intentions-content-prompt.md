# Prompt Konten Grammar N4 Ability, Plans & Intentions

Gunakan prompt ini untuk menulis **satu pola per permintaan**. Ganti `[GXXX]` dengan ID yang ingin dikerjakan. `G008` adalah pola berikutnya setelah `G002` yang sudah tersedia di pratinjau lokal Obo.

## Prompt siap disalin

```text
Kamu adalah penulis materi grammar JLPT N4 untuk Obo. Tulis satu materi
bilingual untuk ID [GXXX] pada strand Ability, Plans & Intentions. Pembaca
sudah menyelesaikan N5. Bantu mereka mengenali maksud pembicara, memilih
ungkapan yang cocok, dan menggunakannya dalam situasi sehari-hari.

SUMBER DAN FORMAT

- Gunakan resources/syllabus/JLPT_N4_Canonical_Content_Inventory_N5_Format.xlsx
  sebagai sumber metadata. Cocokkan ID, unit, pattern, objectiveEn, strand,
  track, dan prerequisite. Jika workbook tidak tersedia, minta baris kanonis
  untuk ID yang dipilih.
- Pakai entri G002 di content/learn/n4/grammar.mjs sebagai acuan struktur
  teaching dan questions. Pakai content/learn/n4/ability-plans.mjs sebagai
  acuan profil Peta Keputusan. Cocokkan hasil dengan kedua bentuk sumber ini.
- Acuan tampilan ketujuh halaman ada di
  docs/mockups/n4-ability-plans-intentions/01-peta-keputusan/.
  Tulis label singkat yang tetap jelas ketika muncul di kartu atau baris.

TUJUH HALAMAN

1. Makna. Buat satu situasi konkret, satu maksud, dan satu kalimat Jepang
   utama. Jadikan kalimat itu contoh pertama karena muncul juga di Makna.
   Susun path dengan dua atau tiga tahap yang menjelaskan pilihan tersebut.
   Contoh alur untuk keputusan: situasi → keputusan → tindakan yang dipilih.
   Untuk kemampuan, cara, kemudahan, atau kesulitan, sesuaikan tahapnya
   dengan fungsi pola. Gunakan meaningNote sebagai judul singkat untuk
   catatan yang isinya berasal dari teaching.meaning.

2. Pola. Jelaskan bentuk dasar dan bentuk yang dipakai dengan minimal satu
   langkah pembentukan serta dua baris contoh. Setiap baris menampilkan
   bentuk asal, bentuk jadi, dan alasan singkat. Buat label pada
   abilityPlans.formation.labels untuk setiap baris, dengan urutan yang sama.
   Jika pola hanya punya satu struktur dasar, variasikan kata atau situasi
   secara alami. Jelaskan batas bentuk negatif, waktu, atau kesopanan hanya
   jika relevan. Isi formation.lead, question, dan note pada profil, lalu
   gunakan teaching.formation.note untuk penjelasan pelengkap.

3. Contoh. Tulis tepat tiga contoh dalam urutan kalimat, dialog A/B, dan
   bacaan singkat. Masing-masing punya konteks, terjemahan, dan catatan
   tentang fungsi pola. Pada dialog, gunakan baris A dan B yang terpisah
   dalam teks Jepang serta kedua terjemahannya. Buat ketiga situasi cukup
   berbeda sehingga tiap contoh mengajarkan sesuatu yang baru.

4. Penggunaan. Buat dua atau tiga cases berdasarkan maksud atau kondisi
   yang benar-benar berbeda. Setiap case punya label kontekstual, satu
   ungkapan Jepang, dan terjemahan. Gunakan usageClue untuk petunjuk konkret
   seperti jadwal yang sudah dibahas, siapa yang mengambil keputusan, atau
   keadaan yang memungkinkan tindakan. Gunakan teaching.usage.when untuk
   kriteria pemakaian dan teaching.usage.nuance untuk batasnya. Cases juga
   tampil di Ringkasan.

5. Perbandingan. Gunakan dua kalimat alami tentang situasi yang sebanding.
   Letakkan pola target di sisi kiri dan pola pembanding di sisi kanan.
   Gunakan comparison.labels dalam urutan yang sama. Jelaskan petunjuk yang
   membuat pilihan masuk akal, serta kondisi saat kedua pola bisa dipakai
   dengan nuansa berbeda. Tambahkan minimal satu kesalahan pembentukan,
   bentuk perbaikan, dan alasan. Simpan alternatif gramatikal di bagian
   perbandingan agar tidak ditampilkan sebagai kesalahan bentuk.

6. Latihan. Buat empat soal bernomor 1–4 yang masing-masing menguji bentuk,
   makna, penggunaan dalam konteks, atau perbedaan dengan pola yang mirip.
   Setiap soal punya tepat empat pilihan Jepang yang berbeda dan satu
   jawaban benar. Pastikan konteks cukup untuk memilih satu jawaban.
   Berikan umpan balik khusus untuk masing-masing opsi. Jika sebuah opsi
   gramatikal tetapi tidak cocok, jelaskan petunjuk situasi yang membedakannya.
   Pada revisi prosa soal yang sudah dipakai, pertahankan nomor, urutan opsi,
   dan kunci. Tandai bila koreksi isi memerlukan perubahan kunci.

7. Ringkasan. Tulis tiga poin berbeda tentang fungsi, bentuk, dan petunjuk
   pemakaian. Buat tugas menulis satu kalimat dalam situasi baru, satu
   contoh jawaban dengan terjemahan, dan petunjuk pemeriksaan mandiri.
   Gunakan summaryHeading dan writingHeading yang sesuai dengan pola.
   Isi summaryCheck dan teaching.production.note dengan dua pemeriksaan
   yang saling melengkapi, misalnya kecocokan maksud dan bentuk kata kerja.

NUANSA YANG PERLU DIJAGA

- G002 ようにする berfokus pada upaya yang disengaja. Bedakan upaya atau
  kebiasaan yang dijaga dari perubahan kemampuan atau kebiasaan ようになる.
- G008 ようと思う memakai bentuk volisional sebelum と思う. Untuk G009
  つもりだ dan G010 予定だ, bedakan niat pribadi dari rencana yang dijadwalkan.
  Jelaskan bahwa keduanya dapat merujuk pada rencana pribadi dalam konteks
  yang berbeda.
- Untuk G011 ことにする, G012 ことになる, dan G013 ことにしている,
  bedakan mengambil keputusan, pengaturan yang sudah ditetapkan, dan
  aturan pribadi yang terus dijalankan. Pada ことになる, jelaskan bahwa
  kalimat berfokus pada hasil pengaturan atau keadaan, termasuk ketika
  pembicara ikut menentukan hasilnya.
- G015 ことができる dapat menyatakan kemampuan atau kesempatan yang
  dimungkinkan oleh keadaan. Untuk G018 方, G019 やすい, dan G020 にくい,
  gunakan pangkal bentuk ます. Pisahkan cara melakukan tindakan dari
  kemudahan atau kesulitannya.
- G039 にする menunjukkan pilihan dari beberapa opsi. Untuk G094 てくる,
  ikuti sasaran inventaris, yaitu pergi melakukan sesuatu lalu kembali.
  Sertakan konteks yang membuat arah perjalanan itu jelas.

BAHASA DAN VALIDASI ISI

- Tulis seluruh prosa untuk pelajar sebagai pasangan [Indonesia, Inggris],
  termasuk judul, label, konteks, terjemahan, petunjuk, dan umpan balik.
  Gunakan bahasa Inggris alami dengan makna setara. Bagikan kalimat Jepang,
  bentuk kata, stem, urutan pilihan, dan kunci di kedua bahasa.
- Tambahkan anotasi furigana Obo pada kanji dalam bidang Jepang dan contoh
  yang disisipkan dalam prosa, misalnya 読[よ]む, 旅行[りょこう], dan
  書[か]き方[かた]. Salin pattern kanonis persis dari inventaris.
  Gunakan teks biasa tanpa romaji, HTML, atau entitas HTML.
- Periksa pelaku, waktu, situasi, bentuk positif atau negatif, dan ragam
  bicara pada setiap contoh. Pastikan alur Peta Keputusan menjelaskan
  kalimat utama, label Pola sejajar dengan baris pembentukan, label
  Perbandingan sejajar dengan kedua sisi, serta terjemahan dan umpan balik
  membahas isi yang sama di kedua bahasa.

KELUARAN

Berikan dua blok kode JavaScript yang siap ditempatkan di struktur Obo.

1. Modul content/learn/n4/grammar/[GXXX].mjs dengan export default dan
   field tingkat atas id, unitId, pattern, objectiveEn, strand, track,
   prerequisite, title, formation, explanation, pitfalls, teaching, dan
   questions. Gunakan string Jepang beranotasi untuk formation tingkat atas.
   teaching memuat goal, situation, meaning, formation, examples, usage,
   mistakes, contrast, summary, dan production, mengikuti struktur G002.
   Gunakan bentuk data berikut untuk bagian berbentuk tuple:
   - teaching.formation.steps dan rows: [asal, hasil, catatan bilingual].
   - teaching.examples: [ja, konteks bilingual, terjemahan bilingual,
     catatan bilingual] dalam urutan kalimat, dialog, bacaan.
   - teaching.mistakes: [bentuk keliru, bentuk benar, alasan bilingual].
   - teaching.contrast.left dan right: [ja, terjemahan bilingual,
     catatan bilingual]. Lengkapi juga title dan takeaway.
   - teaching.production: prompt, sample, translation, dan note.
   - questions: objek dengan number, skill, prompt, stem, choices,
     correctOptionId. Gunakan skill dari form, meaning, application,
     context, nuance, correction, exam. stem adalah string Jepang atau
     string kosong. choices adalah empat [teks Jepang, umpan balik
     bilingual] dalam urutan a–d. Isi correctOptionId dengan a, b, c, atau d.

2. Entri [GXXX] untuk objek profiles di content/learn/n4/ability-plans.mjs.
   Isi meaningHeading, path, meaningNote, formation, cases, usageClue,
   comparison, summaryHeading, writingHeading, dan summaryCheck.
   - path: [label bilingual, penjelasan bilingual] per tahap.
   - formation: lead, question, labels, dan note.
   - cases: [ja, label bilingual, terjemahan bilingual] per kasus.
   - comparison: heading, lead, dan tepat dua labels bilingual dalam
     urutan sisi kiri dan kanan pada teaching.contrast.

Setelah kedua blok, tulis catatan editorial singkat jika ada nuansa yang
masih membutuhkan peninjauan. Gunakan ID yang dipilih pada setiap keluaran.
```

## ID dalam strand

| Unit | ID dan pola |
| --- | --- |
| U01 | G002 `〜ようにする` |
| U02 | G008 `〜ようと思う`, G009 `〜つもりだ`, G010 `〜予定だ`, G011 `〜ことにする`, G012 `〜ことになる`, G013 `〜ことにしている` |
| U03 | G015 `〜ことができる`, G018 `Vます-stem + 方`, G019 `Vます-stem + やすい`, G020 `Vます-stem + にくい` |
| U06 | G039 `N＋にする` |
| U14 | G094 `〜てくる` |

Untuk memuat materi baru di pratinjau, daftarkan modul pada `content/learn/n4/grammar.mjs`, masukkan profil pada `content/learn/n4/ability-plans.mjs`, lalu tambahkan ID pada `previewObjectives` di `scripts/build-n4.mjs`. Jalankan `npm run learn:preview` untuk memvalidasi dan membangun pratinjau bilingual.
