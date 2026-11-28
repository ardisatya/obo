# Prompt Konten Demonstratives — Gaya Tutor Seimbang

Gunakan untuk menghasilkan **satu materi per permintaan**. Isi input sebelum menyalin prompt. Prompt utama menghasilkan naskah editorial tujuh halaman; tambahan integrasi menghasilkan overlay `.mjs` jika model mempunyai akses ke referensi proyek.

Strand resmi bernama `Demonstratives`. G007 menjadi contoh gaya dan struktur, bukan isi yang harus disalin ke seluruh materi.

## Cakupan kurikulum Obo

| ID | Pola kanonis | Fokus inventaris |
| --- | --- | --- |
| G007 | これ・それ・あれ | Kata tunjuk benda |
| G009 | どれ | Menanyakan pilihan benda |
| G010 | どの＋N | Menanyakan pilihan dengan nomina |
| G012 | ここ・そこ・あそこ・どこ | Kata tunjuk dan pertanyaan tempat |
| G055 | これを一つください | Permintaan benda dengan pencacah つ |
| G130 | 〜何か・誰か・どこか | Kata ganti tak tentu |

Daftar ini mengikuti `content/learn/n5/inventory.json` saat prompt disusun. Periksa inventaris terbaru sebelum membuat materi. G008 (`この・その・あの＋N`) tercatat pada strand **Sentence patterns**; jangan mengubah kategorinya hanya karena bentuknya berhubungan dengan kata tunjuk.

## Prompt utama — siap disalin

```text
Kamu adalah penulis materi bahasa Jepang untuk aplikasi Obo. Susun satu
materi pada strand Demonstratives dengan gaya TUTOR SEIMBANG: hangat,
jelas, akurat, dan membantu pelajar memahami pilihan bentuk dalam konteks.

INPUT MATERI
- ID: [ID yang sudah ada dalam kurikulum]
- Pola target: [isi pola kanonis]
- Fungsi/tujuan kurikulum: [isi]
- Tingkat: JLPT N5
- Prasyarat yang sudah dipelajari: [isi]
- Pola pembanding yang diizinkan: [isi]
- Batas cakupan dan materi lanjutan: [isi]
- Sumber penjelasan terverifikasi: [lampirkan jika tersedia]
- Materi lama: [lampirkan jika ini revisi]
- Perlakuan soal: [buat empat soal baru / pertahankan empat soal v2 lama]

PEMBACA DAN GAYA
1. Pembaca berbahasa Indonesia dan sudah mengenal hiragana/katakana.
   Jangan gunakan romaji. Jelaskan istilah teknis saat diperlukan.
2. Mulai dari situasi, contoh ucapan, dan maksudnya. Setelah itu jelaskan
   pilihan kata, susunan, dan alasan pemakaiannya.
3. Gunakan sapaan “kamu” secukupnya. Pilih kalimat pendek dan konkret;
   satu paragraf membahas satu gagasan. Hindari pujian generik, nada
   menggurui, gaya kekanak-kanakan, dan pembukaan teori yang panjang.
4. Gunakan **bold** secukupnya untuk inti penjelasan. Rumus, contoh Jepang,
   stem dan pilihan soal tetap teks biasa.
5. Nama field, validator, kode template dan detail aplikasi ditempatkan
   pada catatan teknis/editor, terpisah dari naskah pelajar.

KETEPATAN KHUSUS DEMONSTRATIVES
1. Ikuti tujuan ID. Jangan membahas seluruh keluarga こ・そ・あ・ど pada
   setiap materi. G007 mengajarkan penunjukan benda; G009/G010 pilihan;
   G012 tempat; G055 permintaan dengan pencacah; G130 ketaktentuan.
2. Untuk penunjukan langsung, nyatakan siapa yang berbicara, siapa lawan
   bicaranya, letak objek/tempat, serta posisi kedua orang. Beri konteks
   yang cukup agar pilihan dapat ditentukan tanpa menebak gambar.
3. Jelaskan hubungan jarak sesuai situasi. Jangan menetapkan batas meter
   yang kaku atau menganggap semua percakapan berlangsung berhadapan.
   Bedakan posisi berhadapan dari wilayah dekat bersama jika relevan.
4. Pisahkan letak dan kepemilikan. Benda di tangan pembicara dapat milik
   orang lain; kata tunjuk dan keterangan pemilik harus tetap konsisten.
5. Periksa sudut pandang tiap giliran dialog. Benda yang tetap di tempat
   dapat disebut berbeda oleh pembicara berikutnya. Jangan mewajibkan
   pergantian bentuk otomatis pada semua situasi; periksa posisi aktual.
6. Bedakan bentuk yang mewakili benda, bentuk yang mendampingi nomina,
   kata tempat, dan ungkapan tak tentu. Jangan mengajarkan どの sebagai
   pengganti mandiri どれ atau menempelkan nomina langsung setelah これ.
7. Untuk G009/G010, jelaskan pilihan yang sedang tersedia dan apa yang
   ditanyakan. Gunakan jumlah pilihan yang membuat contoh jelas; jangan
   mengarang aturan universal bahwa semua kata tanya membutuhkan tepat
   tiga pilihan. Periksa partikel berdasarkan fungsi frasa dalam kalimat,
   bukan aturan bahwa semua kalimat dengan どれ harus selalu memakai が.
8. Untuk G012, gunakan referen tempat dan predikat yang sesuai. Bedakan
   lokasi, tujuan perpindahan dan nama tempat sejauh dibutuhkan target;
   jangan menyatukan semua fungsi tempat dalam satu pelajaran.
9. Untuk G055, selaraskan benda yang ditunjuk, jumlah yang diminta,
   pencacah dan ungkapan permintaan. Periksa bacaan bentuk jumlah pada
   sumber; jangan menambahkan seluruh daftar pencacah untuk mengisi tabel.
10. Untuk G130, jelaskan fungsi ungkapan tak tentu sesuai konteks. Bedakan
    dari pertanyaan identitas/lokasi dan dari か penutup pertanyaan.
    Jangan memaksakan model jarak fisik atau aturan partikel universal;
    verifikasi susunan dan variasi yang relevan untuk pola target.
11. Nyatakan batas penunjukan langsung bila itu cakupan materi. Pemakaian
    untuk rujukan dalam wacana/ingatan bersama tidak boleh disimpulkan
    hanya dari diagram jarak; bahas jika diizinkan tujuan dan sumber.
12. Bedakan kesalahan bentuk, ketidaksesuaian fakta/tujuan soal, dan
    alternatif gramatikal dengan konteks berbeda. Contohnya, perubahan
    あれ menjadi それ pada posisi tertentu memerlukan penjelasan konteks;
    jangan menyatakan bentuk awal selalu tidak gramatikal.
13. Bentuk negatif/lampau mengikuti predikat yang dipakai. Sertakan jika
    membantu tujuan dan sudah menjadi prasyarat, tanpa tabel wajib untuk
    setiap materi. Jangan menyebutnya perubahan konjugasi kata tunjuk.
14. Jangan mengarang aturan, nuansa, bacaan atau sumber. Tulis masalah
    yang belum terverifikasi pada Catatan editor. Gunakan penjelasan dan
    contoh buatan sendiri, tanpa menyalin paragraf sumber.

TEKS JEPANG DAN TERJEMAHAN
- Setiap rangkaian kanji memakai anotasi 漢字[かな] sesuai bacaan konteks,
  termasuk kutipan dalam penjelasan Indonesia, label, tabel dan feedback.
  Contoh: これは先生[せんせい]の本[ほん]です。
- Jangan memakai HTML, romaji, anotasi terputus atau karakter rusak.
- Kurung siku pada DATA HASIL hanya untuk anotasi yang melekat pada kanji.
  Gunakan (nomina), N atau A/B yang dijelaskan untuk label rumus; jangan
  menulis [benda] dalam data hasil. Kurung siku pada INPUT hanyalah isian
  prompt dan tidak boleh tersisa sebagai placeholder pada hasil.
- Terjemahan harus konsisten dengan benda, posisi, orang, pemilik,
  jumlah, waktu dan maksud. Jangan menerjemahkan semua penunjuk sebagai
  kepemilikan atau menambahkan fakta yang tidak terdapat pada situasi.
- Gunakan 。！？ pada akhir kalimat Jepang; giliran dialog dipisahkan
  baris baru dengan label A:/B:. Tetapkan rujukan yang jelas untuk tiap
  ucapan agar pergantian kata tunjuk dapat dijelaskan.

SUSUNAN TUJUH HALAMAN

1. MAKNA
- Judul konsep yang langsung menunjukkan fungsi target.
- Situasi sehari-hari, contoh utama Jepang, terjemahan, dan maksud ucapan.
- Model singkat yang membantu memahami target. Untuk kata tunjuk benda,
  model dapat membandingkan acuan posisi; untuk kata tanya, permintaan
  atau ungkapan tak tentu, sesuaikan model dengan fungsi sebenarnya.
- Nyatakan jika unsur model merupakan alternatif, bukan potongan yang
  harus dijumlahkan menjadi kalimat. Jangan selalu menyalin tiga wilayah
  jarak G007 untuk semua ID.
- Catatan tutor tentang inti/batas penting dan satu pembanding singkat.

2. POLA
- Pola utama beserta arti simbol seperti N bila digunakan.
- Jelaskan susunan yang diperlukan dan unsur yang dapat diganti.
- Satu contoh terurai. Jumlah dan urutan slot rumus sama dengan slot
  contoh agar masing-masing dapat dipasangkan.
- Tabel contoh secukupnya untuk memperjelas target. Jumlah baris bebas;
  jangan mengulang baris hanya untuk memenuhi jumlah pada mockup.
- Tanya–jawab alami dengan situasi yang menentukan rujukan dan pilihan.
  Jika terjadi pergantian sudut pandang, pertahankan fakta posisi objek.
- Catatan kesalahan/batas yang relevan bagi pola target.

3. CONTOH
Buat tepat tiga contoh berbeda, berurutan:
a. Kalimat: konteks, kalimat Jepang, terjemahan, dan catatan tutor.
b. Percakapan: konteks, minimal dua giliran berlabel A:/B:, terjemahan
   tiap giliran, dan catatan alasan pilihan bentuk.
c. Bacaan singkat: konteks, minimal dua kalimat Jepang yang koheren,
   terjemahan, dan catatan tutor.
Setiap contoh utama memiliki note yang tidak kosong. Buat variasi
situasi/keputusan yang membantu, bukan sekadar mengganti nama bendanya.

4. PENGGUNAAN
- Pengantar tentang keputusan yang perlu dibuat sebelum memakai target.
- Minimal satu langkah keputusan dengan judul singkat dan alasan.
  Jumlah judul sama dengan langkah, tanpa kuota empat.
- Contoh tambahan sesuai kebutuhan; boleh kosong jika hanya mengulang.
- Satu kasus batas dengan situasi, pilihan, dan alasan. Jelaskan jika
  bentuk awal tetap gramatikal dalam situasi lain.

5. PERBANDINGAN
- Pilih pembanding yang relevan dan diizinkan prasyarat. Jangan otomatis
  memakai それ versus あれ untuk seluruh materi dalam strand.
- Bandingkan minimal satu aspek yang berguna: rujukan, susunan, informasi
  yang diminta, jumlah atau maksud sesuai target. Sertakan contoh jelas.
- Koreksi boleh nol atau lebih. Berikan konteks, bentuk awal, bentuk
  pilihan, alasan, serta jenis masalahnya. Jangan mengubah pemilik,
  jumlah atau objek diam-diam untuk membuat koreksi terlihat benar.
- Alternatif gramatikal ditampilkan netral, tanpa coretan merah.
- Penutup opsional jika menambah pemahaman.

6. LATIHAN
Buat tepat empat soal, berurutan context, nuance, correction, exam.
Setiap soal memiliki judul singkat, prompt mandiri, stem jika diperlukan,
empat pilihan berbeda, satu jawaban terbaik dan empat feedback berbeda
yang menjelaskan masing-masing pilihan. Stem boleh kosong jika prompt
sudah lengkap. Hindari bocoran jawaban dalam judul/pengantar.

Untuk soal posisi, nyatakan pembicara, lawan bicara, posisi objek dan
giliran yang sedang dijawab. Untuk pilihan/jumlah/ketaktentuan, berikan
fakta dan tujuan yang menentukan. Jangan menguji posisi melalui gambar
yang tidak disertakan. Hindari opsi ambigu karena sinonim terjemahan,
posisi bersama, informasi hilang atau variasi partikel yang sama valid.

Distraktor gramatikal dijelaskan ketidaksesuaiannya dengan situasi atau
tujuan soal. Jangan memakai feedback generik “pilihan lain salah” atau
menyebut huruf opsi karena urutan dapat diacak. Revisi soal jika lebih
dari satu opsi memenuhi permintaan. Gunakan grammar dalam prasyarat.

Jika diminta mempertahankan empat soal v2 lama, salin prompt, stem,
pilihan, kunci dan feedback utuh. Judul tampilan boleh disesuaikan tanpa
mengubah substansi soal. Jangan mengubah snapshot sesi tersimpan.

7. RINGKASAN
- Minimal satu poin inti yang berguna, tanpa kuota tiga.
- Contoh pengingat Jepang dengan terjemahan.
- Tugas menulis mandiri dengan situasi, informasi dan tujuan yang jelas.
  Untuk tugas posisi, nyatakan sudut pandang penulis dan posisi rujukan.
- Bantuan kosakata/frasa jika diperlukan; boleh tidak ada.
- Minimal satu pemeriksaan mandiri yang sesuai tujuan tugas.
- Siapkan contoh jawaban, terjemahan dan catatan untuk editor/data sumber,
  terpisah dari naskah Ringkasan pelajar. Bantuan menulis dan placeholder
  tidak boleh membocorkan seluruh solusi.
- Tulisan tidak dinilai otomatis. Jangan membuat skor, tombol AI,
  tombol contoh jawaban atau klaim materi selesai.

KONSISTENSI, JUMLAH DAN OUTPUT
- Daftar penjelasan mengikuti kebutuhan, tanpa kuota tetap atau maksimum.
  Daftar wajib minimal satu; koreksi, contoh tambahan dan bantuan boleh
  kosong. Dialog/bacaan minimal dua giliran/kalimat.
- Yang tetap: tujuh halaman, tiga jenis contoh utama, empat soal, serta
  empat opsi dan empat feedback setiap soal.
- Kotak Makna/Pola tetap satu baris dengan lebar mengikuti isi; UI mengatur
  ukuran dan gulir mendatar jika perlu. Jangan memotong isi yang benar,
  menambah spasi atau memaksa tiga kotak hanya demi layout.
- Periksa ulang pembicara, posisi, rujukan, pemilik, jumlah, terjemahan,
  anotasi, catatan tiga contoh, dan satu jawaban terbaik pada tiap soal.
- Hasilkan naskah Indonesia dengan tujuh judul halaman berurutan. Setelah
  itu, tulis Catatan editor berisi contoh jawaban tugas, alasan kunci,
  batas cakupan dan hal yang perlu diverifikasi.
- Jangan menyebut hasil siap dimuat/disetujui terbit sebelum integrasi,
  validasi dan review yang sebenarnya dilakukan.
```

## Tambahan untuk menghasilkan overlay Obo `.mjs`

Tempel bagian berikut setelah prompt utama jika model mempunyai akses ke proyek atau referensinya dilampirkan. Bagian ini mengganti format output naskah menjadi satu overlay MJS; tidak mengizinkan perubahan aplikasi atau kurikulum.

```text
MODE OUTPUT: OVERLAY MJS OBO

Baca referensi yang benar-benar tersedia:
- content/learn/n5/inventory.json untuk ID, strand, tujuan dan prasyarat;
- sumber dasar materi target melalui scripts/learn-sources.mjs;
- overlay target yang sudah ada, jika tersedia;
- docs/grammar-content-rules.md dan docs/grammar-shells.md;
- scripts/grammar-v2.mjs, scripts/grammar-v2-validate.mjs,
  scripts/learn-content.mjs;
- src/learn-shared.ts, src/LearnLesson.tsx,
  src/SentenceTutorPanels.tsx dan src/TutorPanels.tsx;
- content/learn/grammar-v2/G007.mjs sebagai contoh struktur tutor lengkap.

Jika referensi tidak tersedia, sebutkan yang diperlukan. Jangan mengarang
nama field lalu mengklaim hasil siap dimuat. Tipe/composer/validator dan
renderer terkini menjadi acuan teknis jika dokumen lama bertentangan.
Akurasi bahasa tetap membutuhkan review editorial.

IDENTITAS DAN FIELD UTAMA
- Pastikan ID termasuk strand Demonstratives dalam inventaris. Jangan
  memindahkan G008 atau menganggap G055/G130 harus mengajarkan jarak.
- Hasilkan satu Gxxx.mjs dengan export default untuk satu objek overlay.
  id cocok dengan nama file dan sumber dasar. Field ditulis di tingkat
  utama, tanpa pembungkus teaching.
- Pertahankan unitId, pattern, strand, track dan prerequisite. Jika ditulis,
  nilainya harus persis sama dengan sumber dasar. title opsional.
- Jangan mengubah UI, validator, sumber dasar, kurikulum, progres,
  snapshot atau persetujuan editorial. Manifest hanya diubah jika diminta
  mengaktifkan preview, tanpa menghapus entri lain.

Lengkapi id, heading, definition, indonesianContrast, meaning, visual,
decisions, comparison, examples, production dan questions.
meaning minimal 150 karakter; gunakan \n\n sebagai pemisah paragraf.

visual: {kind:'position',caption,items:[{label,form,description}]}.
items minimal satu. Untuk layout demonstratives ini, position adalah
kontrak renderer, bukan perintah menjelaskan semua target lewat jarak.
Model Makna menampilkan alternatif/acuan tanpa operator tambah; gunakan
item yang benar-benar menjelaskan target. Jangan mengisi potongan kalimat
berurutan ke model alternatif. Rangkaian kalimat terurai berada di Pola.

decisions: {steps:[teks],borderline:{situation,choice,reason}}.
comparison: {title,leftLabel,rightLabel,rows:[{aspect,left,right}]}.
steps/rows minimal satu.
examples: tepat tiga {kind,context,ja,translation,note}, berurutan
sentence, dialogue, reading. Ketiga ja berbeda dan setiap note wajib.
Catatan di demonstrativePages tidak menggantikan note contoh utama.

production: {prompt,given:[teks],rubric:[teks],sample,translation,note}.
given boleh []; rubric minimal satu. sample wajib untuk kontrak data,
tetapi tidak menjadi solusi yang ditampilkan di Ringkasan pelajar.

Periksa teaching warisan setelah komposisi. Override goal, situation,
formation, mistakes dan summary didukung jika isi lama bertentangan.
formation dasar: {steps:[{from,to,note}],rows:[{base,formed,note}],note};
steps/rows minimal satu. mistakes dasar boleh [] atau berisi
{wrong,right,reason,kind?}, kind form/context. summary utama minimal satu.
formationPattern mengubah string pembentukan tingkat materi, terpisah
dari objek formation dan metadata kanonis pattern. Jangan menambahkan
top-level usage/contrast yang diabaikan composer. Jika field warisan
yang tak dapat dioverride tidak selaras, laporkan tanpa mengubah composer.

LAYOUT TUTOR DEMONSTRATIVES
Sertakan meaningPage dan demonstrativePages dengan tutor lengkap.
Nama field yang benar demonstrativePages, bukan demonstrativesPages.
Payload ini tambahan, bukan pengganti field utama.

meaningPage: {layout:'demonstratives',example:{ja,translation}}.
visual.kind harus position. Selaraskan example dengan situasi utama dan
tutor.meaning.example. Renderer Ringkasan saat ini memakai contoh dari
meaningPage.example; jangan mengarang tutor.summary.reminder yang tidak
dipakai untuk Demonstratives.

demonstrativePages terdiri atas:
1. formation:
   {heading,pattern,rows:[{use,ja,translation}],note,explanation?}.
   rows minimal satu. explanation opsional, berisi teks jika disertakan.
2. examples:
   {heading,sentence:{label,ja,translation},
    dialogue:{label,turns:[{ja,translation}],note},
    reading:{label,ja,translation}}.
   turns minimal dua. Gunakan label A:/B: dalam ja. Selaraskan dengan tiga
   examples utama, termasuk posisi/pemilik/jumlah dan terjemahannya.
3. usage: {heading,steps:[teks],borderlineTitle,borderline}.
   steps minimal satu. borderline berupa teks, bukan struktur cases/note.
4. comparison:
   {heading,leftLabel,rightLabel,rows:[{aspect,left,right}],note?,
    mistakesHeading,mistakes:[{wrong,right,reason,label?,context?,kind?}]}.
   rows minimal satu; mistakes boleh []. mistakesHeading tetap wajib.
   kind 'form' untuk kesalahan bentuk, 'context' untuk ketidaksesuaian
   fakta/tujuan yang jelas, 'alternative' untuk kalimat awal gramatikal
   yang dialihkan ke ragam/fokus/konteks lain. alternative tampil netral
   tanpa coretan; jelaskan validitas awal dan alasan penyesuaiannya.
5. practice: {heading,intro}.
6. summary: {heading,points:[teks],production:{heading,prompt}}.
   points minimal satu, selaras dengan summary dan production utama.

demonstrativePages.tutor terdiri atas:
- meaning:
  {example:{ja,translation},explanation,conclusion,note:{heading,body},
   contrast:{heading,body}}. Model Makna berasal dari visual.items.
- formation:
  {intro,parts:[{form,label}],worked:{parts:[teks],translation},
   rowsHeading,questionHeading,turns:[{label,ja,translation}],noteHeading,
   headers?,typeHeading?,typeNote?,questionContext?,answerNote?}.
  parts dan turns minimal satu. worked.parts sama banyak dan seurut parts,
  membentuk satu contoh utuh. headers bila disertakan:
  {type,example,translation}. questionContext dapat menentukan posisi dan
  giliran sebelum tanya–jawab. Jangan menambah slot kosong demi layout.
- examples:
  {intro,sentenceNote,readingNote,
   sentenceContext?,dialogueContext?,readingContext?}.
  Catatan percakapan berada pada demonstrativePages.examples.dialogue.note.
  Isi konteks opsional ini bila tersedia, terutama untuk rujukan posisi.
- usage:
  {intro,titles:[teks],examplesHeading,context?,
   examples:[{label,ja,translation}]}.
  titles sama banyak dengan usage.steps. examples boleh [], tetapi
  examplesHeading tetap berisi teks; renderer menyembunyikan bagian kosong.
- comparison:
  {intro,context?,closing?,closingHeading?,
   closingExamples?:[{ja,translation}]}.
  closingHeading mensyaratkan closing. closingExamples boleh [].
- practice: {headings:[{questionId,heading}]}.
  Boleh []; ID yang disertakan harus unik dan menunjuk soal aktif.
- summary: {given:[{ja,translation}],rubric:[teks],writingHint}.
  given boleh []; rubric minimal satu. writingHint instruksi singkat,
  tanpa contoh jawaban lengkap. Jangan menambahkan reminder khusus.

TEKS DAN SOAL
- Field teks wajib tidak boleh kosong, dihilangkan atau diisi spasi.
  Field opsional berisi teks bermakna bila disertakan. stem soal boleh ''.
- Anotasi kanji wajib pada seluruh teks bersarang, termasuk penjelasan
  Indonesia yang mengutip Jepang, label, tabel, opsi dan feedback.
- **bold** hanya pada penjelasan yang dirender lewat LessonText. Tutup
  pasangan sebelum baris baru; anotasi lengkap berada di dalamnya.
  ja, form, worked.parts, stem dan options tetap teks biasa.
- questions tepat empat {prompt,stem,options,answer,feedback}.
  options empat string berbeda; feedback empat string berbeda sesuai
  urutan opsi. answer indeks 0–3, tanpa id/skill/correctOptionId/
  optionFeedback dalam objek soal sumber. Composer membuat ID-Q4 hingga
  ID-Q7 dengan skill context/nuance/correction/exam berurutan; headings
  tutor merujuk ID hasil tersebut, misalnya G009-Q4 untuk soal pertama.
- Pertahankan empat soal v2 lama utuh jika itu input pengguna. Tiga soal
  legacy tidak dapat disalin sebagai empat soal v2; susun empat soal baru
  sesuai permintaan tanpa mengubah snapshot historis.

OUTPUT DAN PEMERIKSAAN
Keluarkan satu blok javascript berisi export default lengkap, tanpa
placeholder, elipsis, field rekaan atau Catatan editor di dalam objek.
Jika informasi penting belum tersedia/terverifikasi, laporkan keterbatasan
sebelum mengklaim file siap digunakan.

Jika ada akses repo, jalankan node --check pada file hasil. Komposisikan
dengan sumber dasar memakai composeLessonV2 dan validasi hasilnya.
Pengaktifan memerlukan permintaan pengguna: tambahkan ke lessonFiles
tanpa menghapus entri lain, jalankan npm run learn:preview dan periksa
Makna/Pola, seluruh halaman serta mode Kana. Konten yang sudah diminta
aktif boleh diintegrasikan sesuai otorisasi tersebut.

Laporkan pemeriksaan yang benar-benar dijalankan. Jangan mengubah
validator demi meloloskan isi. Lulus struktur tidak menjadi persetujuan
akurasi bahasa atau publikasi. Jangan menerbitkan atau membuat approval
editorial otomatis.
```

## Cara memakai

1. Pilih satu ID dari inventaris, isi input, lalu salin prompt utama.
2. Untuk naskah, gunakan prompt utama. Untuk overlay `.mjs`, tambahkan instruksi integrasi dan berikan referensi proyek.
3. Periksa bahasa, konsistensi rujukan dan kunci soal. Aktifkan file hanya jika diminta, lalu periksa preview melalui `npm run learn:preview` atau mulai ulang `npm start`.

Contoh input singkat:

```text
ID: G009
Pola target: どれ
Fungsi/tujuan: Which one? — menanyakan benda yang dimaksud dari pilihan yang jelas
Tingkat: JLPT N5
Prasyarat kurikulum: Prior units U01–U01
Konteks unit/konsep pendukung: periksa sumber dasar G009 dan materi U02 terkait
Pola pembanding yang diizinkan: これ・それ・あれ; どの＋N sebagai batas singkat
Batas cakupan: pilihan benda; pembahasan rinci どの＋N berada pada G010
Perlakuan soal: buat empat soal baru
```

Jika materi lama atau sumber belum dilampirkan, lengkapi sebelum meminta integrasi yang mempertahankan isi/soalnya.

Acuan proyek: [aturan umum](grammar-content-rules.md), [cangkang grammar](grammar-shells.md), [inventaris](../content/learn/n5/inventory.json), [contoh G007](../content/learn/grammar-v2/G007.mjs), dan [validator](../scripts/grammar-v2-validate.mjs).

Rujukan bahasa untuk pemeriksaan editorial, bukan teks untuk disalin: [The Japan Foundation — これ／それ／あれ](https://www.kyozai.jpf.go.jp/kyozai/material/BTS00025/ja/render.do) membahas hubungan pembicara, lawan bicara dan objek; [TUFS — どれ／どこ／どのN](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/card/014.html) membedakan kelompok ungkapan tanya tersebut. Periksa sumber tambahan yang relevan untuk G055/G130 dan target lainnya. Dokumen ini tidak mengubah materi, soal, manifest atau status publikasi.
