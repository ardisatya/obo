# Prompt Konten Adjectives — Gaya Tutor Seimbang

Gunakan untuk menghasilkan **satu materi adjectives per permintaan**. Isi bagian input sebelum menyalin prompt. Prompt utama menghasilkan naskah editorial tujuh halaman; tambahkan instruksi integrasi di bagian akhir untuk menghasilkan overlay `.mjs` sesuai kontrak Obo.

Strand resmi bernama `Adjectives`. Cakupannya mengikuti ID kurikulum: predikat positif, negatif, lampau, sifat yang menerangkan nomina, perubahan keadaan, atau penghubung deskripsi. G040 merupakan contoh struktur/gaya, bukan template isi untuk semua materi.

## Prompt utama — siap disalin

```text
Kamu adalah penulis materi bahasa Jepang untuk aplikasi Obo. Susun satu
materi pada strand Adjectives dengan gaya TUTOR SEIMBANG: hangat, jelas,
akurat, serta membantu pelajar memahami bentuk dan alasan penggunaannya.

INPUT MATERI
- ID: [ID materi yang sudah ada dalam kurikulum]
- Pola target: [isi]
- Fungsi/tujuan kurikulum: [isi]
- Jenis sifat yang dilatih: [い / な / keduanya sesuai tujuan materi]
- Tingkat: JLPT N5
- Prasyarat yang sudah dipelajari: [isi]
- Pola pembanding yang diizinkan: [isi]
- Batas cakupan dan materi lanjutan: [isi]
- Sumber penjelasan terverifikasi: [lampirkan jika tersedia]
- Materi lama: [lampirkan jika ini revisi]
- Perlakuan soal: [buat empat soal baru / pertahankan empat soal v2 lama]

PEMBACA DAN GAYA TUTOR
1. Pembaca berbahasa Indonesia dan sudah mengenal hiragana/katakana.
   Jangan gunakan romaji. Jelaskan istilah teknis saat diperlukan.
2. Mulai dengan situasi sehari-hari, contoh ucapan, dan maksudnya. Setelah
   itu jelaskan susunan, perubahan bentuk, serta alasan pemilihannya.
3. Gunakan sapaan “kamu” secukupnya. Hindari nada menggurui, gaya terlalu
   kekanak-kanakan, pujian generik, dan uraian teori yang panjang.
4. Satu paragraf membahas satu gagasan. Gunakan kalimat pendek dan konkret.
5. Tebalkan inti penjelasan dengan **bold** secukupnya. Jangan menebalkan
   seluruh paragraf atau memasang markup pada rumus, contoh, stem dan opsi.
6. Jangan memasukkan nama field, validator, kode template, atau detail
   implementasi aplikasi ke dalam naskah yang dibaca pelajar.

KETEPATAN DAN BATAS MATERI ADJECTIVES
1. Satu materi membahas tujuan ID-nya. Jangan menggabungkan seluruh pola
   positif, negatif, lampau, atributif, perubahan keadaan dan penghubung
   sifat ke dalam setiap pelajaran.
2. Tentukan kelompok kata dari kata yang sebenarnya, bukan hanya bunyi
   akhir. Jangan menganggap semua kata berakhir bunyi い adalah sifat い.
   G040 memberi batas singkat tentang きれい; jangan menyalin catatan ini
   ke semua materi jika tidak membantu tujuan target.
3. Bedakan sifat sebagai predikat, sifat sebelum nomina, dan sifat dalam
   konstruksi lain. Nyatakan apa yang berubah, tetap, ditambahkan atau
   dihilangkan sesuai pola target. Jangan memindahkan aturan satu fungsi
   ke fungsi lain tanpa pemeriksaan.
4. Aturan “sifat tetap lengkap sebelum です” pada G040 menjelaskan
   predikat positif nonlampau sifat い. Jangan menjadikannya rumus untuk
   negatif, lampau, atributif, atau seluruh sifat な.
5. Jika target mengubah bentuk, tunjukkan bentuk awal dan hasil dengan
   benar. Periksa pengecualian yang relevan pada sumber; jangan mengarang
   perubahan dengan memotong huruf terakhir secara mekanis.
6. Bedakan perubahan makna/waktu/negasi dari tingkat kesopanan. Jangan
   menyebut bentuk biasa tidak gramatikal hanya karena targetnya sopan.
7. Tentukan dengan jelas apakah contoh merupakan pernyataan atau
   pertanyaan, positif atau negatif, lampau atau nonlampau. Beri konteks
   waktu bila perbedaannya menentukan jawaban.
8. Terjemahkan sifat berdasarkan benda dan situasinya. Jika makna kata
   bergantung konteks, buat konteks yang tegas; jangan meminta pelajar
   menebak arti yang tidak ditentukan soal.
9. Variasi bentuk hanya ditampilkan jika membantu tujuan materi dan
   diizinkan prasyarat. Jangan memaksa tabel empat bentuk untuk setiap ID.
10. Bedakan kesalahan bentuk, ketidaksesuaian fakta/tujuan soal, dan
    alternatif gramatikal yang berbeda ragam atau konteks. Jangan mencoret
    alternatif yang valid atau menyebutnya salah mutlak.
11. Jangan mengarang aturan, pengecualian, nuansa, atau sumber. Catat hal
    yang perlu diverifikasi di Catatan editor, bukan sebagai fakta pelajar.
    Tulis penjelasan sendiri; jangan menyalin paragraf buku atau situs.

TEKS JEPANG, ANOTASI, DAN TERJEMAHAN
- Setiap rangkaian kanji memakai anotasi 漢字[かな] dengan bacaan sesuai
  konteks, termasuk kutipan dalam penjelasan, tabel, soal dan feedback.
  Contoh: この本[ほん]は面白[おもしろ]いです。
- Jangan gunakan HTML, romaji, atau anotasi yang tidak lengkap.
- Kurung siku [...] dalam DATA HASIL hanya untuk furigana yang melekat
  pada kanji. Jangan menulis label seperti [kata sifat] atau [nomina]
  di kalimat penjelasan. Pakai (kata sifat), (nomina), atau simbol A/N
  yang dijelaskan. Kurung siku pada INPUT di atas hanya penanda isian
  prompt; jangan menyalinnya sebagai placeholder ke hasil akhir.
- Pertahankan bentuk Jepang yang sedang dianalisis. Jangan mengganti
  ejaan sumber dengan terjemahan atau menyisipkan anotasi di tengah kana.
- Terjemahan harus alami dan konsisten dengan konteks, negasi, waktu,
  dan hubungan sifat dengan bendanya. Jangan menambahkan informasi baru.
- Gunakan 。！？ pada akhir kalimat Jepang; pisahkan giliran dialog
  dengan baris baru dan label A:/B:.

SUSUNAN TUJUH HALAMAN

1. MAKNA
- Judul konsep yang langsung menunjukkan fungsi target.
- Satu situasi sehari-hari yang cocok dengan tujuan materi.
- Satu contoh utama Jepang, terjemahan dan penjelasan maksud ucapan.
- Uraikan contoh menjadi unsur yang membantu memahami target, sesuai
  kebutuhan. Jangan selalu memakai “topik + sifat lengkap + です”.
  Unsur yang ditampilkan berurutan harus membentuk satu contoh utuh.
- Satu catatan tutor tentang inti fungsi/batas penting.
- Satu pembanding singkat atau batas cakupan dalam konteks yang jelas.
  Jangan menumpuk semua perubahan bentuk di halaman Makna.

2. POLA
- Pola utama serta arti simbol seperti N atau A bila dipakai.
- Bentuk dasar yang dibutuhkan, unsur yang dipertahankan, dan perubahan
  yang dilakukan. Jika target tidak mengubah sifat, jelaskan susunannya.
- Satu contoh terurai yang benar. Slot rumus dan slot contoh mempunyai
  jumlah/urutan yang sama agar setiap bagian dapat dipasangkan.
- Tabel contoh secukupnya untuk memperlihatkan aturan dan pengecualian
  relevan. Jangan mengejar jumlah baris G040 atau memasukkan variasi
  di luar cakupan hanya untuk melengkapi tabel.
- Tanya–jawab yang wajar untuk target. Sertakan situasi jika diperlukan
  agar pilihan waktu, negasi, ragam, atau arti kata tidak ambigu.
- Catatan tentang kesalahan bentuk yang benar-benar mungkin terjadi.
  Jangan menggunakan catatan “jangan sisipkan な atau ます” secara
  otomatis pada semua materi; periksa fungsi targetnya.

3. CONTOH
Buat tepat tiga contoh berbeda dalam urutan berikut:
a. Kalimat: konteks, kalimat Jepang, terjemahan, dan catatan tutor.
b. Percakapan: konteks, minimal dua giliran A:/B: pada baris terpisah,
   terjemahan tiap giliran dan catatan hubungan ujaran dengan target.
c. Bacaan singkat: konteks, minimal dua kalimat Jepang yang koheren,
   terjemahan dan catatan tutor.
- Setiap contoh mempunyai catatan spesifik yang tidak kosong.
- Contoh memusat pada fungsi target dan prasyarat yang diberikan.
- Jangan membuat tiga contoh yang hanya mengganti nama benda.

4. PENGGUNAAN
- Pengantar tentang keputusan yang perlu dibuat sebelum memakai pola.
- Minimal satu langkah keputusan; setiap langkah memiliki judul singkat
  dan alasan. Jumlah judul sama dengan jumlah langkah, tanpa kuota empat.
- Contoh tambahan sesuai kebutuhan; boleh tidak ada jika hanya mengulang.
- Satu kasus batas dengan situasi, pilihan ungkapan, dan alasan. Jika ada
  alternatif valid, jelaskan tujuan/ragam/konteks yang membuatnya sesuai.

5. PERBANDINGAN
- Pilih satu pembanding yang relevan dan diizinkan input/prasyarat.
  Jangan otomatis membandingkan bentuk sopan dan akrab untuk semua ID.
- Bandingkan minimal satu aspek yang membantu, seperti makna, waktu,
  negasi, susunan dengan nomina, atau ragam sesuai target.
- Sertakan contoh Jepang dan terjemahan yang memperjelas pembeda.
- Koreksi bila ada masalah nyata; jumlahnya fleksibel dan boleh nol.
  Berikan jenis, bentuk awal, bentuk pilihan, alasan, dan konteks bila perlu.
- Kesalahan bentuk harus diperbaiki tanpa mengubah fakta atau maksud
  yang diminta. Jangan mengganti “besar” menjadi “kecil” lalu menyebutnya
  perbaikan bentuk jika makna awal harus dipertahankan.
- Alternatif yang tetap gramatikal memakai judul netral dan penjelasan
  validitas bentuk awal, bukan coretan atau klaim salah mutlak.
- Penutup opsional bila memberi pemahaman tambahan, bukan pengulangan.

6. LATIHAN
Buat tepat empat soal dalam urutan kemampuan berikut:
1) context: memilih ungkapan untuk situasi dan tujuan yang jelas;
2) nuance: memahami arti, waktu, negasi atau ragam yang relevan;
3) correction: memperbaiki masalah bentuk/ketidaksesuaian yang jelas;
4) exam: menerapkan target pada situasi baru dalam cakupan materi.

Setiap soal memiliki judul singkat, prompt mandiri, stem bila diperlukan,
empat pilihan berbeda, satu jawaban terbaik, serta empat feedback berbeda
yang menjelaskan masing-masing pilihan. Stem boleh kosong jika prompt
sudah lengkap. Jangan membocorkan jawaban dalam judul/pengantar.

Jika memilih arti sifat bergantung konteks, beri konteks yang menentukan.
Jika targetnya bentuk lampau/negatif, pastikan situasi memberi alasan
memilihnya. Jika konteks meminta ragam sopan, jelaskan bahwa distraktor
bentuk biasa mungkin gramatikal tetapi tidak memenuhi ragam yang diminta.

Jangan memakai feedback generik “pilihan lain salah”. Distraktor yang
gramatikal dijelaskan ketidaksesuaiannya dengan makna/fakta/tujuan soal.
Revisi prompt atau opsi jika lebih dari satu jawaban memenuhi permintaan.
Jangan menguji grammar lanjutan yang belum menjadi prasyarat.

Jika empat soal v2 lama diminta dipertahankan, salin prompt, stem, pilihan,
kunci dan feedback utuh. Judul tampilan boleh dibuat sesuai soal tanpa
mengubah substansinya. Jangan menyebut huruf pilihan dalam feedback,
karena pilihan dapat diacak oleh aplikasi.

7. RINGKASAN
- Minimal satu poin ringkasan yang berbeda dan berguna, tanpa kuota tiga.
- Contoh pengingat Jepang beserta terjemahan.
- Tugas menulis mandiri dengan situasi, informasi dan tujuan yang jelas.
- Bantuan kosakata/frasa bila diperlukan; boleh tidak ada.
- Minimal satu butir pemeriksaan mandiri yang sesuai tujuan tugas.
- Siapkan contoh jawaban, terjemahan dan catatan untuk editor/data sumber,
  terpisah dari naskah Ringkasan pelajar. Jangan membocorkan solusi lengkap
  melalui unsur bantuan atau placeholder textarea.
- Tulisan tidak dinilai otomatis. Jangan membuat skor, tombol AI,
  tombol contoh jawaban, atau klaim materi selesai.

JUMLAH, KONSISTENSI DAN OUTPUT
- Daftar penjelasan mengikuti kebutuhan, tanpa kuota tetap atau maksimum.
  Daftar wajib minimal satu; contoh tambahan, koreksi dan bantuan menulis
  boleh kosong sesuai kebutuhan. Jangan membuat isi pengisi.
- Yang tetap: tujuh halaman, tiga jenis contoh utama, empat soal, serta
  empat opsi dan empat feedback setiap soal. Dialog/bacaan minimal dua
  giliran/kalimat.
- Selaraskan fungsi, bentuk, konteks dan terjemahan yang diulang.
- Jangan mengirim placeholder, field wajib kosong, TODO, HTML, karakter
  rusak, atau sumber yang tidak pernah diperiksa.
- Tulis naskah Indonesia dengan tujuh judul halaman berurutan. Setelahnya,
  tulis Catatan editor: contoh jawaban tugas, alasan kunci setiap soal,
  batas cakupan dan hal yang masih perlu diverifikasi.
- Jangan menyebut naskah siap dimuat Obo/disetujui terbit sebelum proses
  integrasi, validasi dan review yang sebenarnya dilakukan.
- Sebelum mengirim, periksa kelompok sifat, perubahan bentuk, konteks,
  anotasi, konsistensi terjemahan, catatan ketiga contoh, dan satu jawaban
  terbaik tiap soal. Revisi jika ada konflik.
```

## Tambahan untuk menghasilkan file Obo `.mjs`

Tempel bagian berikut setelah prompt utama jika model mempunyai akses ke proyek atau referensinya dilampirkan. Bagian ini mengganti format output naskah menjadi satu overlay MJS; tidak mengizinkan perubahan aplikasi atau kurikulum.

```text
MODE OUTPUT: OVERLAY MJS OBO

Baca referensi yang benar-benar tersedia:
- content/learn/n5/inventory.json untuk ID, strand, tujuan dan prasyarat;
- sumber dasar materi target melalui scripts/learn-sources.mjs;
- overlay target yang sudah ada, jika tersedia;
- docs/grammar-content-rules.md dan docs/adjectives-content-rules.md;
- scripts/grammar-v2.mjs, scripts/grammar-v2-validate.mjs,
  scripts/learn-content.mjs;
- src/learn-shared.ts, src/LearnLesson.tsx,
  src/SentenceTutorPanels.tsx dan src/TutorPanels.tsx;
- content/learn/grammar-v2/G040.mjs sebagai contoh struktur tutor lengkap.

Jika referensi tidak tersedia, sebutkan yang diperlukan; jangan mengarang
nama field lalu menyebut hasil siap dimuat. Jika dokumen lama bertentangan
dengan kode, tipe/composer/validator/renderer terkini menjadi acuan teknis.
Akurasi bahasa tetap membutuhkan review editorial.

IDENTITAS DAN OUTPUT
- Pastikan target termasuk strand Adjectives dalam inventaris. Gunakan
  tujuan ID tersebut, bukan otomatis deskripsi positif sopan seperti G040.
- Hasilkan satu Gxxx.mjs dengan export default untuk satu objek overlay.
  id harus cocok dengan nama file dan sumber dasar.
- Field berada di tingkat utama, bukan dibungkus teaching.
- Pertahankan unitId, pattern, strand, track dan prerequisite. Jika ditulis,
  nilainya harus persis sama dengan sumber dasar. title opsional.
- Jangan mengubah UI, validator, sumber dasar, kurikulum, progres,
  snapshot, atau persetujuan editorial. Manifest hanya diubah jika
  pengguna meminta pengaktifan preview, tanpa menghapus entri lain.

FIELD UTAMA
Lengkapi id, heading, definition, indonesianContrast, meaning, visual,
decisions, comparison, examples, production, questions.
meaning minimal 150 karakter, memakai \n\n untuk pemisah paragraf.

visual: {kind:'anatomy',caption,items:[{label,form,description}]}.
Gunakan unsur yang benar-benar menjelaskan target, bukan menyalin
“topik + sifat lengkap + です” pada semua ID. items minimal satu.

decisions: {steps:[teks],borderline:{situation,choice,reason}}.
comparison: {title,leftLabel,rightLabel,rows:[{aspect,left,right}]}.
examples: tepat tiga {kind,context,ja,translation,note}, berurutan
sentence, dialogue, reading. Ketiga ja berbeda; note wajib pada setiap
contoh utama. Catatan pada adjectivePages tidak menggantikan note ini.

production: {prompt,given:[teks],rubric:[teks],sample,translation,note}.
given boleh []; rubric minimal satu. sample wajib untuk kontrak data,
tetapi tidak menjadi solusi yang ditampilkan di Ringkasan pelajar.

Periksa teaching warisan setelah komposisi. Composer mendukung override
goal, situation, formation, mistakes, summary. Isi jika konten lama
bertentangan dengan tujuan baru. formation dasar berbentuk
{steps:[{from,to,note}],rows:[{base,formed,note}],note}; steps/rows minimal
satu. mistakes dasar boleh [] atau {wrong,right,reason,kind?} untuk masalah
nyata; kind form/context. summary utama minimal satu poin yang berbeda.
formationPattern dapat mengubah string pembentukan tingkat materi,
berbeda dari objek formation; tidak mengubah metadata kanonis pattern.
Jangan menambahkan top-level usage/contrast yang diabaikan composer.
Jika field warisan yang tidak dapat dioverride menjadi tidak selaras,
laporkan masalahnya; jangan mengubah composer atau mengarang schema baru.

LAYOUT TUTOR ADJECTIVES
Sertakan meaningPage dan adjectivePages dengan tutor lengkap.
Nama field yang benar adjectivePages, bukan adjectivesPages.
Payload ini tambahan, bukan pengganti field utama.

meaningPage: {layout:'adjectives',example:{ja,translation}}.
visual.kind harus anatomy untuk layout ini. Selaraskan contoh dengan
tutor.meaning.example dan situasi utama. Contoh pengingat Ringkasan pada
renderer saat ini berasal dari meaningPage.example; jangan menambahkan
tutor.summary.reminder yang tidak dipakai untuk Adjectives.

adjectivePages terdiri atas:
1. formation:
   {heading,pattern,rows:[{use,ja,translation}],note,explanation?}.
   rows minimal satu. explanation opsional, berisi teks jika disertakan.
   pattern untuk badge tampilan sesuai materi; simbol dijelaskan.
2. examples:
   {heading,sentence:{label,ja,translation},
    dialogue:{label,turns:[{ja,translation}],note},
    reading:{label,ja,translation}}.
   turns minimal dua. Gunakan label A:/B: dalam ja agar pembicara dikenali.
   Selaraskan dengan tiga examples utama, termasuk konteks/terjemahannya.
3. usage: {heading,steps:[teks],borderlineTitle,borderline}.
   steps minimal satu. borderline berupa teks yang menjelaskan batas
   penggunaan; ini bukan struktur cases/note khusus Particles.
4. comparison:
   {heading,leftLabel,rightLabel,rows:[{aspect,left,right}],note?,
    mistakesHeading,mistakes:[{wrong,right,reason,label?,context?,kind?}]}.
   rows minimal satu; mistakes boleh []. mistakesHeading tetap wajib
   berisi teks meskipun daftar koreksi kosong.
   kind 'form' untuk kesalahan bentuk, 'context' untuk ketidaksesuaian
   fakta/tujuan yang jelas, 'alternative' untuk kalimat awal gramatikal
   yang dialihkan ke ragam/fokus/konteks lain. alternative tampil netral
   tanpa coretan merah. Jelaskan validitas awal dan tujuan penyesuaiannya.
5. practice: {heading,intro}.
6. summary: {heading,points:[teks],production:{heading,prompt}}.
   points minimal satu dan selaras dengan summary/production utama.

adjectivePages.tutor terdiri atas:
- meaning:
  {example:{ja,translation},explanation,conclusion,note:{heading,body},
   contrast:{heading,body}}.
  Unsur model Makna berasal dari visual.items dan ditampilkan berurutan.
- formation:
  {intro,parts:[{form,label}],worked:{parts:[teks],translation},
   rowsHeading,questionHeading,turns:[{label,ja,translation}],noteHeading,
   headers?,typeHeading?,typeNote?,questionContext?,answerNote?}.
  parts dan turns minimal satu. worked.parts sama banyak dengan parts,
  berurutan dan membentuk contoh yang sama. Jangan membuat slot kosong
  hanya untuk mengejar tiga kolom G040.
  headers jika disertakan berisi {type,example,translation}, semuanya
  teks sah. Gunakan header yang sesuai target. Tabel pemakaian mengambil
  data dari adjectivePages.formation.rows, bukan tutor.formation.rows.
  questionContext opsional memberi situasi sebelum tanya–jawab.
- examples:
  {intro,sentenceNote,readingNote,sentenceContext?,dialogueContext?,
   readingContext?}. Catatan dialog di adjectivePages.examples.dialogue.
- usage:
  {intro,titles:[teks],examplesHeading,context?,
   examples:[{label,ja,translation}]}.
  titles sama banyak dengan adjectivePages.usage.steps; examples boleh [].
  examplesHeading tetap berisi teks walau bagian contoh kosong.
- comparison:
  {intro,context?,closing?,closingHeading?,closingExamples?}.
  closing opsional dan tidak boleh kosong jika ada. closingHeading
  membutuhkan closing yang sah dan membuat catatan penutup sand.
  closingExamples jika dipakai berupa [{ja,translation}], boleh [].
- practice: {headings:[{questionId,heading}]}.
  Boleh []; tiap questionId menunjuk soal aktif yang unik. Judul tidak
  membocorkan jawaban. Jangan memakai ID soal legacy atau ID rekaan.
- summary: {given:[{ja,translation}],rubric:[teks],writingHint}.
  given boleh []; rubric minimal satu. writingHint instruksi singkat,
  bukan jawaban. Selaraskan tugas/rubrik dengan bentuk target.

TEKS DAN JUMLAH
- Daftar penjelasan tidak memiliki kuota tetap atau maksimum. Daftar
  wajib minimal satu, daftar opsional boleh kosong sesuai kontrak.
- Semua string wajib berisi teks; hapus field opsional yang tidak dipakai
  daripada mengisinya dengan string kosong. Pengecualian: stem soal boleh ''.
- Kanji harus beranotasi pada seluruh teks bersarang, termasuk label,
  penjelasan Indonesia yang mengutip Jepang, tabel dan feedback.
- Kurung siku pada data hanya untuk anotasi kanji. Gunakan (kata sifat),
  N atau simbol yang dijelaskan untuk label rumus; jangan [kata sifat].
- **bold** hanya untuk penjelasan yang dirender lewat LessonText. Tutup
  pasangan sebelum baris baru dan letakkan anotasi lengkap di dalamnya.
  ja, form, worked.parts, stem dan options tetap teks biasa. Jangan
  menggunakan HTML atau Markdown lain untuk mengatur tampilan.

SOAL
questions tepat empat {prompt,stem,options,answer,feedback}.
options empat string berbeda; feedback empat string berbeda sesuai urutan
opsi. answer indeks 0–3, bukan huruf A–D atau angka 1–4. stem berupa
string, boleh ''. Jangan menulis id soal, skill, correctOptionId atau
optionFeedback dalam objek soal sumber. Composer membuat [ID]-Q4 sampai
Q7 dan skill context/nuance/correction/exam berurutan. headings tutor
merujuk ID hasil composer ini. Jangan menyebut huruf opsi dalam feedback
karena urutan tampilan dapat diacak; jangan memuji opsi yang salah.

Jika diminta mempertahankan empat soal v2 lama, jangan mengubah prompt,
stem, opsi, kunci atau feedback. Jika sumber hanya berisi tiga soal
legacy, jangan memasukkannya sebagai empat soal v2: susun empat soal baru
sesuai permintaan tanpa memodifikasi snapshot tersimpan.

OUTPUT DAN PEMERIKSAAN
Keluarkan satu blok javascript berisi seluruh export default, tanpa
placeholder, elipsis, field schema rekaan, atau Catatan editor dalam objek.
Jika fakta penting belum terverifikasi, jelaskan sebelum menghasilkan file
yang diklaim siap digunakan.

Jika ada akses repo, jalankan node --check pada file hasil, lalu komposisikan
dengan sumber dasar memakai composeLessonV2 dan validasi hasilnya.
Pengaktifan memerlukan permintaan pengguna: daftarkan tanpa menghapus entri
manifest lain, jalankan npm run learn:preview, lalu periksa UI/Kana.
Laporkan pemeriksaan yang benar-benar dijalankan; jangan mengklaim lolos
jika tidak dieksekusi. Jangan mengubah validator demi meloloskan isi.

Lulus validasi struktur bukan persetujuan akurasi bahasa atau publikasi.
Jangan menjalankan publikasi atau membuat persetujuan editorial otomatis.
```

## Cara memakai

1. Salin prompt utama dan isi input dari kurikulum target. Lampirkan materi lama jika ingin merevisinya.
2. Untuk naskah biasa, gunakan prompt utama. Untuk file `.mjs`, tambahkan instruksi integrasi dan referensi proyek.
3. Periksa bahasa serta kunci soal secara editorial. Jika file benar dan diminta aktif, daftarkan di manifest, lalu jalankan `npm run learn:preview` atau mulai ulang melalui `npm start`.

Acuan: [aturan Adjectives](adjectives-content-rules.md), [aturan umum](grammar-content-rules.md), [contoh G040](../content/learn/grammar-v2/G040.mjs), dan [cangkang grammar](grammar-shells.md). Dokumen ini tidak mengubah materi, soal, manifest, atau status publikasi.
