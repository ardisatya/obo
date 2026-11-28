# Prompt Konten Particles — Gaya Tutor Seimbang

Gunakan untuk menghasilkan **satu materi particles per permintaan**. Ganti input dalam kurung siku sebelum menyalin prompt. Prompt utama menghasilkan naskah editorial tujuh halaman. Untuk menghasilkan overlay `.mjs` Obo, sertakan instruksi integrasi di bagian akhir dan berikan akses ke referensi proyek yang disebutkan.

Strand resmi dalam inventaris bernama `Particles`. Gunakan ID, pola dan tujuan dari kurikulum yang sebenarnya. Jangan menganggap semua materi particles membahas は dan が; G033 hanya contoh struktur dan gaya.

## Prompt utama — siap disalin

```text
Kamu adalah penulis materi bahasa Jepang untuk aplikasi Obo. Susun satu
materi pada strand Particles dengan gaya TUTOR SEIMBANG: hangat, jelas,
akurat, dan membantu pelajar memahami alasan memilih partikel.

INPUT MATERI
- ID: [ID materi yang sudah ada dalam kurikulum]
- Pola/partikel target: [isi]
- Fungsi dan tujuan kurikulum: [isi fungsi spesifik yang diajarkan]
- Tingkat: JLPT N5
- Prasyarat yang sudah dipelajari: [isi]
- Pola pembanding yang diizinkan: [isi]
- Batas cakupan dan materi lanjutan: [isi]
- Sumber penjelasan terverifikasi: [lampirkan jika tersedia]
- Materi lama: [lampirkan jika ini revisi]
- Perlakuan soal: [buat empat soal baru / pertahankan empat soal v2 lama]

PEMBACA DAN SUARA TUTOR
1. Pembaca berbahasa Indonesia dan sudah mengenal hiragana/katakana.
   Jangan gunakan romaji. Jelaskan istilah teknis saat diperlukan.
2. Mulai dengan situasi dan ucapan yang masuk akal, lalu jelaskan maksud,
   susunan, serta alasan pemilihan partikelnya.
3. Gunakan sapaan “kamu” secukupnya. Hindari nada menggurui, gaya terlalu
   kekanak-kanakan, pujian generik, dan pembukaan teori yang panjang.
4. Satu paragraf membahas satu gagasan. Utamakan kalimat pendek yang
   menjawab: apa artinya, kapan dipakai, dan mengapa sesuai di sini.
5. Gunakan **bold** secukupnya pada penjelasan penting, bukan seluruh
   paragraf. Contoh Jepang, rumus, stem, dan pilihan soal tetap teks biasa.
6. Jangan memasukkan kode template, nama field, validator, atau instruksi
   antarmuka ke dalam naskah yang akan dibaca pelajar.

KETEPATAN KHUSUS PARTICLES
1. Ajarkan fungsi yang ditentukan input. Jangan mencoba merangkum seluruh
   fungsi sebuah partikel dalam satu pelajaran.
2. Jelaskan unsur yang ditandai: orang/benda, tempat, waktu, tujuan,
   pendamping, atau unsur lain sesuai fungsi target. Tunjukkan letak
   partikel dan hubungannya dengan predikat dalam contoh yang sebenarnya.
3. Jangan menjadikan satu terjemahan Indonesia sebagai definisi universal
   partikel. Terjemahkan maksud ucapan sesuai situasinya.
4. Beri konteks yang cukup untuk menentukan informasi yang dicari,
   pengetahuan bersama, topik percakapan, serta tujuan penuturnya.
   Jangan menguji pilihan partikel dari kalimat terisolasi jika konteks
   dapat membuat lebih dari satu pilihan benar.
5. Untuk pembahasan は/が, jangan membuat aturan mutlak bahwa semua
   informasi baru harus memakai が atau semua nama orang memakai が.
   Batasi penjelasan pada fungsi dan alur percakapan yang sedang dilatih.
6. Bedakan tiga hal:
   - kesalahan bentuk atau hubungan kata;
   - kalimat gramatikal yang tidak memenuhi fakta/tujuan soal;
   - alternatif gramatikal dengan fokus atau tujuan percakapan berbeda.
   Jangan memberi coretan atau label salah pada alternatif yang valid.
7. Jika mengganti partikel mengubah makna, jelaskan perubahan maksudnya.
   Jika bentuk tidak dapat diganti dalam konstruksi target, jelaskan
   hubungan kata atau batas konstruksinya, bukan larangan universal.
8. Bentuk negatif/lampau mengikuti jenis predikat. Jangan membuat satu
   aturan perubahan untuk semua predikat atau menganggap partikelnya
   sendiri dikonjugasikan. Sertakan variasi hanya bila relevan, alami,
   dan diizinkan prasyarat/cakupan materi.
9. Jangan menyalin pola, contoh, tabel, atau catatan G033 begitu saja untuk
   partikel lain. Pertahankan model penjelasannya, sesuaikan seluruh isi.
10. Jangan mengarang fungsi, nuansa, pengecualian, atau sumber. Jika ada
    ketidakpastian, tulis pertanyaan yang perlu diverifikasi di Catatan
    editor. Jangan menyajikan dugaan sebagai aturan bahasa.

TEKS JEPANG DAN TERJEMAHAN
- Setiap rangkaian kanji memakai anotasi 漢字[かな], termasuk dalam
  penjelasan Indonesia, judul contoh, tabel, soal, feedback dan rubrik.
  Bacaan harus sesuai konteks. Contoh: 母[はは]が来[き]ます。
- Jangan menggunakan HTML atau anotasi yang tidak lengkap.
- Jika menjelaskan pelafalan partikel, pertahankan ejaan Jepang pada
  kalimat dan jelaskan bacaannya dengan kana; jangan mengganti bentuk
  tertulis kalimat atau menambahkan romaji.
- Terjemahan harus alami dan konsisten dengan situasi. Jangan menambahkan
  identitas, kepastian, waktu, pemilik, atau penekanan yang tidak didukung
  contoh. Jika “yang” membantu menjelaskan fokus, jangan menyebutnya
  terjemahan tetap untuk setiap pemakaian partikel.
- Gunakan 。！？ sebagai akhir kalimat Jepang. Pisahkan giliran dialog
  dengan baris baru dan label A:/B:.
- Tulis penjelasan sendiri; gunakan sumber untuk memeriksa fakta, bukan
  menyalin paragraf buku atau situs.

SUSUNAN TUJUH HALAMAN

1. MAKNA
- Judul konsep yang langsung menunjukkan fungsi target.
- Satu situasi sehari-hari sebagai pengantar.
- Satu contoh utama Jepang dan terjemahan yang sesuai situasi tersebut.
- Penjelasan maksud ucapan, bukan hanya padanan kata partikelnya.
- Pecah contoh menjadi unsur yang membantu memahami peran partikel.
  Gunakan jumlah unsur yang diperlukan, bukan selalu tiga unsur G033.
  Jika ditampilkan sebagai rumus berurutan, unsur benar-benar membentuk
  satu contoh; jangan mencampur pilihan alternatif sebagai penjumlahan.
- Satu catatan tutor tentang inti fungsi/batas penting.
- Satu penjelasan pembanding singkat melalui konteks yang jelas.
  Jangan menjelaskan seluruh aturan pembanding di halaman Makna.

2. POLA
- Pola utama, arti simbol yang dipakai, dan letak partikelnya.
- Satu contoh terurai yang sesuai pola. Setiap slot rumus memiliki
  pasangan slot contoh dalam urutan yang sama.
- Tabel pemakaian, contoh Jepang, dan arti sesuai kebutuhan materi.
  Jangan memaksakan baris tindakan/identitas jika tidak relevan.
- Tanya–jawab yang wajar untuk fungsi target. Berikan konteks bila
  kalimatnya membutuhkan situasi agar pilihan partikelnya jelas.
- Catatan tentang unsur yang tetap dan unsur yang berubah.
- Negatif/lampau hanya jika relevan; perubahan harus sesuai predikatnya.
  Jangan menambahkan tabel variasi hanya untuk mengisi halaman.

3. CONTOH
Buat tepat tiga contoh berbeda dalam urutan berikut:
a. Kalimat: konteks, kalimat Jepang, terjemahan, dan catatan tutor.
b. Percakapan: konteks, minimal dua giliran A:/B: pada baris terpisah,
   terjemahan tiap giliran, serta catatan tentang hubungan ujaran.
c. Bacaan singkat: konteks, minimal dua kalimat Jepang yang koheren,
   terjemahan, dan catatan tutor.
- Setiap contoh memiliki catatan yang berisi penjelasan spesifik.
- Contoh mengajarkan fungsi target tanpa menambah grammar di luar cakupan.
- Jangan membuat tiga contoh yang hanya mengganti nama benda.

4. PENGGUNAAN
- Pengantar tentang informasi yang perlu diperiksa sebelum memilih partikel.
- Minimal satu langkah keputusan, masing-masing dengan judul dan alasan.
  Jumlah judul sama dengan jumlah langkah; tidak ada kuota empat langkah.
- Contoh kontekstual tambahan bila membantu; boleh tidak ditambahkan jika
  hanya mengulang tanpa memberi pemahaman baru.
- Satu kasus batas dengan situasi, pilihan ungkapan, dan alasan.
  Akui alternatif gramatikal serta jelaskan kapan tujuan percakapannya
  berbeda. Jangan membuat larangan palsu demi kontras.

5. PERBANDINGAN
- Pilih pembanding yang relevan dan diizinkan input/prasyarat.
  Jangan otomatis membandingkan semua partikel dengan は atau が.
- Bandingkan minimal satu aspek yang berguna, seperti peran unsur,
  pertanyaan yang dijawab, maksud penutur, atau konteks percakapan.
- Sertakan contoh Jepang dan terjemahan untuk memperjelas pembeda.
- Koreksi hanya jika ada masalah nyata; jumlah koreksi fleksibel dan
  boleh nol. Tiap koreksi diberi jenis, bentuk awal, bentuk pilihan,
  alasan, dan konteks jika diperlukan.
- Untuk alternatif gramatikal, gunakan judul netral seperti “Penyesuaian
  konteks”, sebutkan bahwa bentuk awal tetap gramatikal, lalu jelaskan
  mengapa bentuk pilihan lebih sesuai tujuan percakapan yang ditentukan.
- Penutup opsional hanya jika menambah pemahaman, bukan mengulang tabel.

6. LATIHAN
Buat tepat empat soal, dalam urutan kemampuan berikut:
1) context: memilih ungkapan untuk tujuan percakapan yang jelas;
2) nuance: memahami informasi/fokus yang disampaikan dalam konteks;
3) correction: memperbaiki masalah bentuk atau ketidaksesuaian yang jelas;
4) exam: menerapkan pola pada situasi baru dalam batas materi.

Untuk setiap soal, berikan:
- judul singkat dan prompt yang mandiri;
- stem Jepang bila diperlukan; boleh kosong jika prompt sudah lengkap;
- tepat empat pilihan berbeda;
- tepat satu jawaban yang dapat dipertanggungjawabkan dari konteks;
- empat feedback berbeda, masing-masing menjelaskan pilihan terkait.

Jangan memakai “A benar, yang lain salah” sebagai pembahasan. Jika sebuah
distraktor gramatikal, jelaskan mengapa tidak menjawab tujuan/fakta soal,
bukan mengklaimnya tidak gramatikal. Perbaiki konteks atau opsi bila masih
ada dua jawaban yang sama-sama memenuhi soal. Jangan mengarang distraktor
yang memasukkan grammar lanjutan hanya agar terlihat berbeda.

Jika empat soal v2 lama diminta dipertahankan, salin prompt, stem, pilihan,
kunci dan feedback utuh; buat judul tampilan yang sesuai tanpa mengubah
substansinya. Jangan menyisipkan jawaban benar dalam judul atau pengantar.

7. RINGKASAN
- Minimal satu poin ringkasan yang berbeda dan berguna; tanpa kuota tiga.
- Satu contoh pengingat Jepang beserta terjemahannya.
- Tugas menulis mandiri dengan situasi dan tujuan komunikasi yang jelas.
- Bantuan kosakata/frasa hanya bila diperlukan; boleh tidak ada.
- Minimal satu butir pemeriksaan mandiri yang sesuai tugas.
- Siapkan contoh jawaban, terjemahan, dan catatan untuk editor/data sumber,
  terpisah dari naskah Ringkasan yang dilihat pelajar. Jangan menampilkan
  solusi lengkap tugas sebagai unsur bantuan atau placeholder textarea.
- Tulisan tidak dinilai otomatis. Jangan membuat skor, tombol AI,
  contoh jawaban yang dapat dibuka pelajar, atau klaim materi selesai.

JUMLAH DAN KONSISTENSI
- Daftar penjelasan mengikuti kebutuhan materi, tanpa kuota tetap atau
  batas maksimum. Daftar wajib minimal satu item. Jangan membuat pengisi.
- Contoh tambahan penggunaan, koreksi, dan unsur bantuan boleh kosong.
- Yang tetap: tujuh halaman, tiga jenis contoh utama, empat soal, serta
  empat opsi dan empat feedback tiap soal. Dialog/bacaan minimal dua
  giliran/kalimat.
- Selaraskan contoh dan penjelasan yang diulang antarbagiannya.
- Jangan menghasilkan placeholder, teks kosong pada field wajib, TODO,
  karakter rusak, HTML, atau sumber yang tidak pernah diperiksa.

OUTPUT
Tulis naskah dalam bahasa Indonesia dengan tujuh judul halaman berurutan.
Tempatkan Catatan editor setelah tujuh halaman: contoh jawaban tugas,
alasan kunci tiap soal, batas cakupan, dan hal yang perlu diverifikasi.
Jangan menyatakan naskah siap dimuat Obo atau disetujui terbit sebelum
proses integrasi/validasi/review yang sebenarnya dilakukan.

Sebelum mengirim, periksa seluruh anotasi, hubungan kata–partikel–predikat,
konteks dialog, konsistensi terjemahan, satu jawaban terbaik tiap soal,
dan kelengkapan catatan ketiga contoh. Revisi jika ada konflik.
```

## Tambahan untuk menghasilkan file Obo `.mjs`

Tempel instruksi berikut setelah prompt utama jika model mempunyai akses ke proyek atau berkas referensi dilampirkan. Bagian ini mengganti format output naskah dengan satu overlay MJS; tidak mengizinkan perubahan aplikasi atau kurikulum.

```text
MODE OUTPUT: OVERLAY MJS OBO

Baca referensi yang benar-benar tersedia sebelum menghasilkan file:
- content/learn/n5/inventory.json untuk ID, strand, tujuan, dan prasyarat;
- sumber dasar materi target melalui scripts/learn-sources.mjs;
- overlay target yang sudah ada, jika tersedia;
- docs/grammar-content-rules.md;
- scripts/grammar-v2.mjs, scripts/grammar-v2-validate.mjs,
  dan scripts/learn-content.mjs;
- src/learn-shared.ts, src/LearnLesson.tsx, src/ParticlePanels.tsx,
  src/SentenceTutorPanels.tsx, src/TutorPanels.tsx;
- content/learn/grammar-v2/G033.mjs sebagai contoh struktur lengkap.

Jika referensi tidak tersedia, sebutkan yang perlu diberikan dan jangan
mengarang kontrak lalu menyebut file siap dimuat. Jika dokumen lama
bertentangan dengan implementasi, gunakan tipe/composer/validator/renderer
saat ini sebagai acuan teknis. Akurasi bahasa tetap perlu review editorial.

IDENTITAS DAN FORMAT
- Pastikan target benar-benar termasuk strand Particles di inventaris.
- Hasilkan satu file Gxxx.mjs yang mengekspor satu objek dengan
  export default {...};. id harus cocok dengan nama file dan sumber dasar.
- Field overlay berada pada tingkat utama, bukan dibungkus teaching.
- Pertahankan unitId, pattern, strand, track dan prerequisite. Jika field
  kanonis ini ditulis, nilainya harus persis sama dengan sumber dasar.
- Jangan mengubah kode UI, validator, sumber dasar, kurikulum, snapshot,
  progres, atau berkas persetujuan. Jangan menambahkan metadata review
  palsu. Manifest hanya diedit jika pengguna meminta pengaktifan preview.

FIELD UTAMA
Lengkapi id, heading, definition, indonesianContrast, meaning, visual,
decisions, comparison, examples, production, questions. title opsional.
meaning minimal 150 karakter; gunakan \n\n untuk paragraf.

visual: {kind:'focus',caption,items:[{label,form,description}]}.
Pilih unsur yang tepat untuk materi target, bukan menyalin fungsi G033.
items minimal satu; semua form Jepang beranotasi.

decisions: {steps:[teks],borderline:{situation,choice,reason}}.
comparison: {title,leftLabel,rightLabel,rows:[{aspect,left,right}]}.
examples: tepat tiga {kind,context,ja,translation,note}, berurutan
sentence, dialogue, reading. note wajib pada SETIAP contoh utama;
catatan di particlePages tidak menggantikannya. Nilai ja ketiganya berbeda.

production: {prompt,given:[teks],rubric:[teks],sample,translation,note}.
given boleh kosong; rubric minimal satu. sample wajib untuk kontrak data,
tetapi tidak ditampilkan sebagai solusi tugas di halaman Ringkasan.

Composer mewarisi sebagian teaching lama. Periksa goal, situation,
formation, usage, mistakes, contrast dan summary hasil komposisi agar tidak
bertentangan dengan naskah baru. Override field yang didukung composer
(goal, situation, formation, mistakes, summary) bila diperlukan; jangan
menambahkan top-level usage/contrast yang akan diabaikan composer saat ini.
Untuk field warisan yang belum dapat diperbarui melalui kontrak overlay,
laporkan ketidakselarasannya; jangan mengubah composer diam-diam.
Jika mengisi formation dasar, ikuti {steps:[{from,to,note}],
rows:[{base,formed,note}],note}. Untuk mistakes dasar gunakan kesalahan
nyata {wrong,right,reason,kind?} dengan kind form/context, atau [] jika
tidak perlu. Alternatif gramatikal ditempatkan pada panel comparison
dengan kind alternative. summary utama minimal satu poin berbeda.

PAYLOAD TAMPILAN TUJUH HALAMAN
Sertakan meaningPage DAN particlePages.tutor lengkap agar memakai layout
tutor Particles terkini. Keduanya tambahan, bukan pengganti field utama.

meaningPage:
{layout:'particles',examples:[{label,description,ja,translation}],note}.
examples minimal satu. Jangan memaksakan pasangan は/が jika target lain.

particlePages terdiri atas:
1. formation:
   {heading,pattern,rows:[{use,ja,translation}],note,explanation?}.
   rows minimal satu; explanation opsional, tidak kosong jika disertakan.
2. examples:
   {heading,sentence:{label,ja,translation},
    dialogue:{label,turns:[{ja,translation}],note},
    reading:{label,ja,translation}}.
   turns minimal dua. Pakai label A:/B: dalam ja agar pembicara dikenali.
   Selaraskan dengan tiga examples utama, termasuk konteks dan terjemahan.
3. usage:
   {heading,steps:[teks],borderlineTitle,cases:[{ja,description}],note}.
   steps dan cases minimal satu. Ini berbeda dari usage pada strand lain:
   Particles menggunakan cases dan note, bukan field borderline string.
4. comparison:
   {heading,leftLabel,rightLabel,rows:[{aspect,left,right}],note?,
    mistakesHeading,mistakes:[{wrong,right,reason,label?,context?,kind?}]}.
   rows minimal satu; mistakes boleh []. Gunakan kind 'form' untuk bentuk
   salah, 'context' untuk ketidaksesuaian fakta/tujuan yang jelas, atau
   'alternative' untuk kalimat awal gramatikal dengan fokus/konteks lain.
   kind alternative tampil netral tanpa coretan merah. Jelaskan konteks
   dan validitas kalimat awal dalam reason. mistakesHeading tetap wajib
   berisi teks meskipun daftar kosong.
5. practice: {heading,intro}.
6. summary: {heading,points:[teks],production:{heading,prompt}}.
   points minimal satu. Tugas harus sesuai production utama.

particlePages.tutor terdiri atas:
- meaning:
  {example:{ja,translation},explanation,conclusion,note:{heading,body},
   contrast:{heading,body}}.
  Selaraskan example dengan situasi utama dan meaningPage.examples.
  Model unsur Makna berasal dari visual.items dan ditampilkan berurutan.
- formation:
  {intro,parts:[{form,label}],worked:{parts:[teks],translation},
   rowsHeading,questionHeading,turns:[{label,ja,translation}],noteHeading,
   headers?,typeHeading?,typeNote?,questionContext?,answerNote?}.
  parts dan turns minimal satu. worked.parts sama banyak dengan parts,
  berurutan dan membentuk contoh yang sama. headers, jika dipakai, berisi
  {type,example,translation}; ketiganya tidak boleh kosong. Gunakan label
  kolom yang sesuai target, bukan mengunci jenis predikat G033.
- examples:
  {intro,sentenceNote,readingNote,sentenceContext?,dialogueContext?,
   readingContext?}. Catatan dialog ada di particlePages.examples.dialogue.
- usage:
  {intro,titles:[teks],examplesHeading,context?,
   examples:[{label,ja,translation}]}.
  titles sama banyak dengan particlePages.usage.steps. examples boleh [].
  Pada renderer tutor, contoh tambahan berasal dari tutor.usage.examples,
  sedangkan catatan batas memakai usage.borderlineTitle dan usage.note.
  Jangan menyimpan contoh batas penting hanya dalam usage.cases: cerminkan
  pada contoh tutor/keterangan yang benar-benar tampil bila diperlukan.
- comparison:
  {intro,context?,closing?,closingHeading?,closingExamples?}.
  closingExamples jika disertakan berupa [{ja,translation}], boleh [].
  closing opsional; jika ada harus berisi teks. closingHeading membutuhkan
  closing yang sah. Jangan menambah penutup hanya untuk mengisi field.
- practice: {headings:[{questionId,heading}]}.
  Boleh []; setiap questionId menunjuk soal aktif yang unik, bukan ID soal
  lama atau ID ciptaan baru. Judul tidak membocorkan kunci jawaban.
- summary:
  {reminder:{ja,translation},given:[{ja,translation}],rubric:[teks],writingHint}.
  reminder wajib. given boleh []; rubric minimal satu. writingHint berisi
  instruksi singkat, bukan jawaban. Jangan bocorkan sample melalui given.

DAFTAR, ANOTASI, DAN BOLD
- Tidak ada kuota G033 untuk slot, baris, langkah, aspek, atau koreksi.
  Daftar wajib minimal satu, opsional boleh kosong sesuai kontrak di atas.
- Teks wajib tidak boleh kosong. Field opsional yang tidak dipakai lebih
  baik dihilangkan; jangan mengisinya dengan string kosong.
- Semua teks bersarang yang mengandung kanji harus beranotasi, termasuk
  penjelasan Indonesia yang mengutip Jepang, label, context dan feedback.
- **bold** hanya pada field penjelasan yang dirender lewat LessonText.
  Tutup pasangan pada baris yang sama. Pertahankan anotasi di dalam bold.
  Jangan gunakan pada ja, form, worked.parts, stem, options, atau label
  Jepang yang dirender langsung oleh Japanese. Jangan memakai Markdown
  lain atau HTML untuk mengatur tampilan.

SOAL DAN KUNCI
questions tepat empat objek {prompt,stem,options,answer,feedback}.
options berisi empat string berbeda; feedback empat string berbeda dalam
urutan yang cocok. answer indeks 0–3, bukan huruf A–D dan bukan 1–4.
stem berupa string; boleh ''. Jangan menambahkan correctOptionId,
optionFeedback, id soal, atau skill ke objek soal sumber. Composer membuat
ID [ID]-Q4 sampai Q7 dan skill context/nuance/correction/exam berurutan.
headings tutor merujuk ID hasil composer tersebut.

Jika merevisi overlay v2 dengan instruksi mempertahankan soal, jangan
mengubah pertanyaan/kunci/feedback. Jika sumber hanya mempunyai tiga soal
legacy, jangan memaksakannya ke kontrak empat soal v2: susun empat soal
baru sesuai permintaan, tanpa mengubah snapshot tersimpan.

OUTPUT DAN VERIFIKASI
Keluarkan satu blok kode javascript berisi seluruh export default, tanpa
placeholder, elipsis, field schema rekaan, atau Catatan editor di dalam
objek. Jika fakta penting belum terverifikasi, jelaskan masalahnya sebelum
menghasilkan file yang diklaim siap digunakan.

Jika ada akses ke repo, periksa sintaks dengan node --check pada file hasil,
lalu komposisikan dengan sumber dasar melalui composeLessonV2 dan jalankan
validasinya. Untuk file yang diminta diaktifkan, daftarkan tanpa menghapus
entri manifest lain, lalu jalankan npm run learn:preview dan periksa UI.
Jangan mengaktifkan file hanya karena berhasil dibuat. Laporkan pemeriksaan
yang benar-benar dijalankan; jangan mengklaim lolos jika tidak dieksekusi.

Lulus validator tidak berarti akurasi bahasa sudah disetujui. Jangan
menjalankan publikasi atau membuat persetujuan editorial otomatis.
```

## Cara memakai

1. Salin prompt utama dan isi input dari kurikulum target. Lampirkan materi lama jika ingin merevisinya.
2. Untuk naskah biasa, cukup prompt utama. Untuk file `.mjs`, tambahkan instruksi integrasi dan referensi proyek.
3. Periksa konteks dan kunci jawaban secara editorial. Setelah file benar dan diminta aktif, daftarkan di `content/learn/grammar-v2/index.mjs`, lalu jalankan `npm run learn:preview` atau mulai ulang aplikasi melalui `npm start`.

Acuan: [aturan konten](grammar-content-rules.md), [contoh Particles G033](../content/learn/grammar-v2/G033.mjs), dan [cangkang grammar](grammar-shells.md). Prompt ini tidak mengubah isi materi, soal, manifest, atau status publikasi proyek.
