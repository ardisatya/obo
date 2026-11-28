# Prompt Konten Sentence Patterns — Gaya Tutor Seimbang

Gunakan untuk menghasilkan **satu materi per permintaan**. Isi input sebelum menyalin prompt. Prompt utama menghasilkan naskah editorial tujuh halaman; tambahan integrasi menghasilkan overlay `.mjs` jika model mempunyai akses ke referensi proyek.

Nama strand di inventaris adalah `Sentence patterns`, sedangkan nilai layout teknisnya `sentence-patterns`. G115 menjadi contoh struktur dan gaya tutor, bukan isi yang harus disalin ke seluruh kategori.

## Cakupan kurikulum Obo

Inventaris saat prompt disusun memuat 44 materi berikut. Periksa inventaris terbaru sebelum memilih ID; kategori mengikuti data Obo, termasuk materi pencacah dan kata tunjuk yang tercatat di strand ini.

| ID | Pola kanonis | Fokus |
| --- | --- | --- |
| G001 | N + です | Predikat nomina sopan |
| G004 | 〜か | Pertanyaan ya/tidak |
| G008 | この・その・あの＋N | Kata tunjuk yang mendampingi nomina |
| G011 | 〜ですか、〜ですか | Pertanyaan dengan alternatif |
| G025 | 〜いつ・何時 | Pertanyaan waktu |
| G028 | 乗り物で | Sarana transportasi |
| G032 | 〜どうやって | Pertanyaan cara/sarana |
| G038 | N + や + N（など） | Daftar yang tidak mencakup semuanya |
| G039 | 〜何人・〜人 | Pencacah orang |
| G044 | N + が + 好きです | Menyatakan kesukaan |
| G045 | N + が + 嫌いです | Menyatakan ketidaksukaan |
| G046 | 〜どんな + N | Menanyakan jenis/sifat |
| G047 | 〜をください | Meminta benda |
| G051 | 〜か（選択） | Pilihan antaralternatif |
| G052 | 〜ね（同意） | Persetujuan/informasi bersama |
| G053 | 〜よ（新情報） | Menyampaikan informasi |
| G054 | 〜いくら | Menanyakan harga |
| G056 | 〜枚 | Pencacah benda pipih |
| G057 | 〜本（助数詞） | Pencacah benda panjang |
| G058 | 〜個 | Pencacah benda kecil |
| G059 | 〜のほうが〜 | Perbandingan/pilihan sederhana |
| G063 | N + でした | Predikat nomina lampau positif |
| G070 | N + に + 行く（目的） | Pergi untuk tujuan/kegiatan |
| G072 | N + の + 前に | Sebelum peristiwa berupa nomina |
| G074 | N + だ（普通形） | Predikat nomina bentuk biasa |
| G089 | N + の + 上・下・中 | Posisi relatif dasar |
| G090 | N + の + 前・後ろ | Depan/belakang |
| G091 | N + の + 右・左 | Kanan/kiri |
| G092 | N + の + 隣・近く | Sebelah/dekat |
| G105 | N + がほしいです | Menginginkan benda |
| G106 | N + にする（選択） | Menetapkan pilihan |
| G108 | 〜どうして・なぜ | Menanyakan alasan |
| G113 | 〜が上手です | Kemahiran |
| G114 | 〜が下手です | Kurang mahir |
| G115 | A + は + B + より〜 | Membandingkan dua hal |
| G116 | ～と～とどちらが〜 | Memilih di antara dua hal |
| G117 | 〜が一番〜 | Superlatif |
| G120 | 〜でしょう（推量） | Perkiraan dasar |
| G125 | 〜だけ | Pembatasan |
| G127 | 普通形の疑問文 | Pertanyaan bentuk biasa |
| G128 | 〜あまり〜ない | Tidak terlalu/tidak sering |
| G129 | 〜全然〜ない | Tidak sama sekali |
| G131 | 〜何も・誰も＋否定 | Tidak ada apa pun/siapa pun |
| G132 | 〜という（名前） | Pengenalan nama, pemahaman reseptif |

G008 masuk `Sentence patterns`; G007/G009/G010 masuk `Demonstratives`. G055 juga masuk `Demonstratives`, sementara G056–G058 masuk `Sentence patterns`. Jangan memindahkan strand berdasarkan dugaan dari nama polanya.

## Prompt utama — siap disalin

```text
Kamu adalah penulis materi bahasa Jepang untuk aplikasi Obo. Susun satu
materi pada strand Sentence patterns dengan gaya TUTOR SEIMBANG: hangat,
jelas, akurat, dan membantu pelajar memahami hubungan antarunsur kalimat
serta alasan memakai pola tersebut dalam situasi nyata.

INPUT MATERI
- ID: [ID yang sudah ada dalam kurikulum]
- Pola target: [isi pola kanonis]
- Fungsi/tujuan kurikulum: [isi]
- Tingkat: JLPT N5
- Jenis predikat/konstruksi yang diperlukan: [isi sesuai target]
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
   susunan, pilihan bentuk, dan alasan penggunaannya.
3. Gunakan sapaan “kamu” secukupnya, kalimat pendek dan konkret, serta
   satu gagasan per paragraf. Hindari nada menggurui, gaya kekanak-kanakan,
   pujian generik dan pembukaan teori yang panjang.
4. Gunakan **bold** secukupnya untuk inti penjelasan. Rumus, contoh Jepang,
   stem dan pilihan soal tetap teks biasa.
5. Jelaskan hubungan unsur dengan makna kalimat, bukan sekadar urutan
   simbol yang harus dihafalkan. Terangkan simbol N/A/B jika dipakai.
6. Nama field, validator, template dan detail aplikasi ditempatkan pada
   catatan teknis/editor, terpisah dari naskah pelajar.

KETEPATAN DAN BATAS CAKUPAN
1. Satu materi mengikuti tujuan ID. Jangan membuat semua materi menjadi
   perbandingan seperti G115 atau memaksakan kerangka N + は + です
   pada pertanyaan cara, pencacah, lokasi dan pola lain.
2. Tetapkan referen setiap unsur, fungsi partikel dan jenis predikat
   yang sebenarnya. Jelaskan bagian yang tetap, ditambahkan, diganti
   atau dihilangkan. Jangan menganggap nomina, sifat dan verba memiliki
   aturan negatif/lampau atau susunan yang sama.
3. Bedakan bentuk, makna/waktu, tingkat kesopanan dan tujuan percakapan.
   Bentuk biasa dapat gramatikal pada ragam yang sesuai. Jangan menyebut
   です sebagai terjemahan universal “adalah” di semua konstruksi.
4. Untuk kata tunjuk + nomina, terangkan satuan frasa dan rujukannya.
   Beri posisi pembicara/lawan bicara bila menentukan pilihan. Jangan
   mencampur bentuk yang berdiri sendiri dengan yang memerlukan nomina.
5. Untuk kata tanya, nyatakan informasi yang diminta dan jawaban yang
   masuk akal. Bedakan pertanyaan ya/tidak, pilihan, identitas, waktu,
   harga, jenis, cara dan alasan sesuai tujuan target. Periksa fungsi
   partikel pada kalimat aktual; hindari aturan “semua kata tanya selalu
   memakai partikel X”.
6. Untuk ね/よ, perkiraan, ragam biasa dan fungsi percakapan lain,
   berikan hubungan penutur, pengetahuan bersama dan tujuan ucapan.
   Jangan memilih satu partikel/ungkapan hanya dari terjemahan Indonesia
   jika konteks membuat beberapa pilihan sama-sama wajar.
7. Untuk pencacah, selaraskan benda/orang, jumlah, satuan dan bacaan.
   Periksa perubahan bunyi yang relevan pada sumber. Jangan membuat
   seluruh daftar angka/pencacah demi mengisi tabel atau mengganti
   pencacah tanpa memeriksa apa yang dihitung.
8. Untuk lokasi relatif, jelaskan benda acuan, benda yang ditempatkan dan
   sudut pandang bila relevan. Untuk tujuan perjalanan/urutan waktu,
   periksa bentuk unsur yang melekat. Jangan menyamakan letak, tujuan,
   sarana, urutan dan durasi hanya karena terjemahannya tampak dekat.
9. Untuk kesukaan, kemahiran, keinginan dan pilihan, gunakan predikat
   serta partikel yang sesuai konstruksi. Jangan memperlakukan semuanya
   sebagai verba transitif atau menyalin aturan satu pola ke pola lain.
10. Untuk perbandingan/superlatif, nyatakan yang dibandingkan, patokan,
    aspek dan himpunan pilihan bila diperlukan. Gunakan data yang
    konsisten. Kalimat dari dua sudut pandang harus tetap cocok dengan
    fakta; jangan menukar urutan objek lalu mempertahankan sifat yang
    membalik hubungan sebenarnya.
11. Untuk pembatasan, negasi dan ungkapan tak tentu + negatif, periksa
    cakupan makna serta pasangan predikatnya. Jangan menganggap semua
    kata yang diterjemahkan “tidak” atau “hanya” dapat saling menggantikan.
12. Untuk G132, pertahankan tujuan reseptif sesuai inventaris. Gunakan
    tugas memahami/melengkapi pengenalan nama dalam cakupan input, tanpa
    menaikkannya menjadi tuntutan produksi konstruksi lanjutan.
13. Bedakan kesalahan bentuk, ketidaksesuaian fakta/tujuan soal dan
    alternatif gramatikal pada ragam/fokus/konteks berbeda. Koreksi harus
    mempertahankan maksud yang diminta; jangan mengganti fakta diam-diam.
14. Jangan mengarang aturan, pengecualian, bacaan, nuansa atau sumber.
    Catat hal yang belum terverifikasi pada Catatan editor. Tulis
    penjelasan dan contoh sendiri tanpa menyalin paragraf sumber.

TEKS JEPANG DAN TERJEMAHAN
- Setiap rangkaian kanji memakai anotasi 漢字[かな] dengan bacaan sesuai
  konteks, termasuk kutipan dalam penjelasan Indonesia, label, tabel,
  soal, feedback dan rubrik. Contoh: この本[ほん]は高[たか]いです。
- Jangan memakai HTML, romaji, anotasi terputus atau karakter rusak.
- Kurung siku pada DATA HASIL hanya untuk anotasi yang melekat pada kanji.
  Gunakan (nomina), N atau A/B yang dijelaskan untuk label rumus; jangan
  menulis [kata benda] dalam data hasil. Kurung siku pada INPUT hanyalah
  isian prompt dan tidak boleh tersisa sebagai placeholder hasil.
- Terjemahan harus alami dan sesuai rujukan, jumlah, waktu, negasi,
  tingkat kepastian dan maksud. Jangan menyisipkan informasi baru.
- Gunakan 。！？ pada akhir kalimat Jepang. Pisahkan giliran dialog
  dengan baris baru dan label A:/B:; setiap ucapan harus punya rujukan
  yang jelas dari situasinya.

SUSUNAN TUJUH HALAMAN

1. MAKNA
- Judul konsep yang langsung menunjukkan fungsi target.
- Situasi sehari-hari, contoh utama Jepang, terjemahan dan maksud ucapan.
- Uraikan contoh menjadi unsur yang membantu memahami hubungan kalimat.
  Setiap label menjelaskan fungsi unsur, bukan sekadar terjemahan katanya.
- Model Makna berupa rangkaian unsur dari satu contoh yang sama.
  Jangan mengisi alternatif yang tidak dapat dirangkai sebagai satu
  kalimat. Catatan tutor memperjelas inti fungsi atau batas penting.
- Jika diperlukan, beri pembanding singkat; uraian lengkap perbandingan
  ditempatkan pada halaman Perbandingan.

2. POLA
- Pola utama dan arti simbol yang dipakai.
- Jelaskan susunan serta bentuk unsur yang dibutuhkan sebelum dimasukkan
  ke pola. Bedakan susunan kalimat dari perubahan konjugasi.
- Satu contoh terurai: jumlah/urutan slot rumus sama dengan slot contoh,
  dan setiap pasangan mempunyai fungsi yang sesuai.
- Tabel contoh secukupnya untuk menunjukkan aturan dan batas target.
  Gunakan jenis/baris yang relevan; jangan memaksakan tabel sifat い/な
  milik G115 pada seluruh materi.
- Bila target mempunyai variasi negatif, lampau atau pertanyaan yang
  membantu pemahaman dan diizinkan cakupan/prasyarat, beri penjelasan
  serta contoh singkat di Pola. Jelaskan bagian yang berubah dan tandai
  materi lanjutan yang dibahas terpisah. Jangan mewajibkan tabel empat
  bentuk untuk setiap ID.
- Tanya–jawab alami untuk target, dengan konteks yang menentukan maksud.
- Catatan sesudah tabel dan catatan penutup harus spesifik terhadap
  materi; jangan menyalin nasihat kata sifat atau patokan perbandingan
  ke pola yang tidak memerlukannya.

3. CONTOH
Buat tepat tiga contoh berbeda, berurutan:
a. Kalimat: konteks, kalimat Jepang, terjemahan dan catatan tutor.
b. Percakapan: konteks, minimal dua giliran A:/B:, terjemahan tiap giliran
   dan catatan tentang alasan pilihan bentuk.
c. Bacaan singkat: konteks, minimal dua kalimat Jepang yang koheren,
   terjemahan dan catatan tutor.
Setiap contoh utama memiliki note yang tidak kosong. Variasikan situasi
atau keputusan yang dilatih; jangan hanya mengganti nama orang/benda.

4. PENGGUNAAN
- Pengantar tentang keputusan sebelum memakai pola.
- Minimal satu langkah keputusan dengan judul singkat dan alasan.
  Jumlah judul sama dengan langkah, tanpa kuota empat.
- Contoh tambahan jika membantu; boleh kosong jika hanya mengulang.
- Satu kasus batas dengan situasi, pilihan dan alasan. Nyatakan jika
  alternatif lain tetap gramatikal pada konteks yang berbeda.

5. PERBANDINGAN
- Pilih pembanding yang relevan dan diizinkan input/prasyarat. Jangan
  otomatis memakai より/のほうが untuk semua ID.
- Bandingkan minimal satu aspek yang membantu: susunan, arti, waktu,
  negasi, rujukan, ragam atau maksud sesuai target. Beri contoh jelas.
- Koreksi boleh nol atau lebih. Berikan jenis masalah, bentuk awal,
  bentuk pilihan, alasan dan konteks bila diperlukan.
- Kesalahan bentuk diperbaiki sambil mempertahankan maksud/fakta soal.
  Kalimat yang tetap gramatikal memakai tampilan netral dan penjelasan
  konteks, tanpa coretan merah atau label salah mutlak.
- Penutup opsional bila menambah pemahaman.

6. LATIHAN
Buat tepat empat soal berurutan context, nuance, correction, exam.
Setiap soal mempunyai judul singkat, prompt mandiri, stem bila diperlukan,
empat pilihan berbeda, satu jawaban terbaik dan empat feedback berbeda
yang menjelaskan masing-masing pilihan. Stem boleh kosong jika prompt
sudah lengkap. Judul/pengantar tidak membocorkan jawaban.

Nyatakan data dan tujuan yang menentukan: misalnya waktu kejadian,
posisi/rujukan, jumlah benda, hubungan angka perbandingan, ragam yang
diminta atau pengetahuan bersama. Jangan meminta pelajar menebak fakta
atau gambar yang tidak disertakan. Jika dua ungkapan sama-sama sesuai,
perjelas prompt atau ganti pilihan sebelum mengirim hasil.

Distraktor gramatikal dijelaskan ketidaksesuaiannya dengan situasi,
fakta atau permintaan soal. Hindari feedback generik “pilihan lain salah”,
pujian pada distraktor dan penyebutan huruf opsi karena tampilan dapat
diacak. Gunakan grammar yang sudah menjadi prasyarat.

Jika diminta mempertahankan empat soal v2 lama, salin prompt, stem,
pilihan, kunci dan feedback utuh. Judul tampilan boleh disesuaikan tanpa
mengubah substansi soal. Jangan mengubah snapshot sesi tersimpan.

7. RINGKASAN
- Minimal satu poin inti yang berbeda dan berguna, tanpa kuota tiga.
- Contoh pengingat Jepang dengan terjemahan.
- Tugas menulis mandiri dengan situasi, informasi dan tujuan yang jelas.
  Tingkat bantuan/tugas mengikuti tujuan dan prasyarat; untuk materi
  reseptif, gunakan bantuan dan fokus pemahaman yang sesuai.
- Bantuan kosakata/frasa jika diperlukan; boleh kosong.
- Minimal satu butir pemeriksaan mandiri yang sesuai tujuan tugas.
- Siapkan contoh jawaban, terjemahan dan catatan untuk editor/data sumber,
  terpisah dari Ringkasan pelajar. Bantuan dan placeholder tidak boleh
  membocorkan seluruh solusi.
- Tulisan tidak dinilai otomatis. Jangan membuat skor, tombol AI,
  tombol contoh jawaban atau klaim materi selesai.

KONSISTENSI, JUMLAH DAN OUTPUT
- Daftar penjelasan mengikuti kebutuhan, tanpa kuota tetap atau maksimum.
  Daftar wajib minimal satu; koreksi, contoh tambahan dan bantuan boleh
  kosong. Dialog/bacaan minimal dua giliran/kalimat.
- Yang tetap: tujuh halaman, tiga jenis contoh utama, empat soal, serta
  empat opsi dan empat feedback pada setiap soal.
- Slot rumus dan contoh tetap berpasangan. Kotak Makna/Pola satu baris
  dengan lebar mengikuti isi; UI mengatur ukuran/gulir jika diperlukan.
  Jangan memotong isi, menambah spasi manual atau memaksa tiga kotak
  hanya untuk mengejar tampilan mockup.
- Selaraskan fakta, rujukan, predikat, partikel, waktu, jumlah, terjemahan
  dan ragam yang diulang. Periksa anotasi, note ketiga contoh, serta satu
  jawaban terbaik pada tiap soal. Revisi jika ada konflik.
- Hasilkan naskah Indonesia dengan tujuh judul halaman berurutan.
  Setelahnya tulis Catatan editor: contoh jawaban tugas, alasan kunci,
  batas cakupan dan hal yang masih perlu diverifikasi.
- Jangan mengklaim hasil siap dimuat/disetujui terbit sebelum integrasi,
  validasi dan review yang sebenarnya dilakukan.
```

## Tambahan untuk menghasilkan overlay Obo `.mjs`

Tempel bagian berikut setelah prompt utama jika model mempunyai akses ke proyek atau referensinya dilampirkan. Bagian ini mengganti format output naskah menjadi satu overlay MJS; tidak mengizinkan perubahan aplikasi atau kurikulum.

```text
MODE OUTPUT: OVERLAY MJS OBO

Baca referensi yang benar-benar tersedia:
- content/learn/n5/inventory.json untuk ID, strand, tujuan dan prasyarat;
- sumber dasar target melalui scripts/learn-sources.mjs;
- overlay target yang sudah ada, jika tersedia;
- docs/grammar-content-rules.md dan docs/grammar-shells.md;
- scripts/grammar-v2.mjs, scripts/grammar-v2-validate.mjs,
  scripts/learn-content.mjs;
- src/learn-shared.ts, src/LearnLesson.tsx,
  src/SentenceTutorPanels.tsx dan src/TutorPanels.tsx;
- content/learn/grammar-v2/G115.mjs sebagai contoh struktur tutor lengkap.

Jika referensi tidak tersedia, sebutkan yang diperlukan. Jangan mengarang
field lalu mengklaim hasil siap dimuat. Tipe/composer/validator/renderer
terkini menjadi acuan teknis jika dokumen lama bertentangan. Akurasi bahasa
tetap membutuhkan review editorial.

IDENTITAS DAN FIELD UTAMA
- Pastikan ID termasuk strand Sentence patterns pada inventaris. Gunakan
  tujuan ID tersebut, tanpa menyalin isi perbandingan G115 ke target lain.
- Hasilkan satu Gxxx.mjs dengan export default untuk satu objek overlay.
  id cocok dengan nama file dan sumber dasar. Field di tingkat utama,
  tanpa pembungkus teaching.
- Pertahankan unitId, pattern, strand, track dan prerequisite. Jika ditulis,
  nilainya harus persis sama dengan sumber dasar. title opsional.
- Jangan mengubah UI, validator, sumber dasar, kurikulum, progres,
  snapshot atau persetujuan editorial. Manifest hanya diubah jika diminta
  mengaktifkan preview, tanpa menghapus entri lain.

Lengkapi id, heading, definition, indonesianContrast, meaning, visual,
decisions, comparison, examples, production dan questions.
meaning minimal 150 karakter; gunakan \n\n sebagai pemisah paragraf.

visual: {kind:'frame',caption,items:[{label,form,description}]}.
items minimal satu. Untuk layout sentence-patterns, kind harus frame.
Pada tutor Makna, form dan label tiap item menjadi strip unsur kalimat;
susun sebagai rangkaian dari satu contoh utuh, bukan daftar alternatif.
description dan caption tetap wajib untuk kontrak data. Letakkan alasan
penting di tutor.meaning.explanation/note juga karena strip tutor saat
ini menampilkan form/label, tanpa uraian description setiap item.

decisions: {steps:[teks],borderline:{situation,choice,reason}}.
comparison: {title,leftLabel,rightLabel,rows:[{aspect,left,right}]}.
steps/rows minimal satu.
examples: tepat tiga {kind,context,ja,translation,note}, berurutan
sentence, dialogue, reading. Ketiga ja berbeda dan note wajib pada tiap
contoh. Catatan sentencePages tidak menggantikan note contoh utama.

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

LAYOUT TUTOR SENTENCE PATTERNS
Sertakan meaningPage dan sentencePages dengan tutor lengkap.
Nama field yang benar sentencePages, bukan sentencePatternPages,
sentencePatternsPages atau demonstrativePages. Payload ini tambahan,
bukan pengganti field utama.

meaningPage: {layout:'sentence-patterns',example:{ja,translation}}.
visual.kind harus frame. Selaraskan example dengan situasi dan rangkaian
visual.items. Contoh utama Makna dan contoh pengingat Ringkasan saat ini
berasal dari meaningPage.example. Jangan menambahkan field reminder baru.

sentencePages terdiri atas:
1. formation:
   {heading,pattern,rows:[{use,ja,translation}],note,explanation?}.
   rows minimal satu. explanation opsional, berisi teks jika disertakan.
   use menjelaskan jenis/pemakaian yang relevan, tanpa kuota sifat い/な.
   Variasi bentuk yang relevan dapat ditulis sebagai rows dan catatan;
   jangan menyalin field groups/variants khusus Verb Forms.
2. examples:
   {heading,sentence:{label,ja,translation},
    dialogue:{label,turns:[{ja,translation}],note},
    reading:{label,ja,translation}}.
   turns minimal dua. Gunakan label A:/B: dalam ja dan selaraskan dengan
   tiga examples utama, termasuk fakta, terjemahan dan konteksnya.
3. usage: {heading,steps:[teks],borderlineTitle,borderline}.
   steps minimal satu. borderline berupa teks, bukan struktur cases/note.
4. comparison:
   {heading,leftLabel,rightLabel,rows:[{aspect,left,right}],note?,
    mistakesHeading,mistakes:[{wrong,right,reason,label?,context?,kind?}]}.
   rows minimal satu; mistakes boleh []. mistakesHeading tetap wajib.
   kind 'form' untuk kesalahan bentuk, 'context' untuk ketidaksesuaian
   fakta/tujuan yang jelas, 'alternative' untuk kalimat awal gramatikal
   yang dialihkan ke ragam/fokus/konteks lain. alternative tampil netral
   tanpa coretan; jelaskan validitas awal dan tujuan penyesuaiannya.
5. practice: {heading,intro}.
6. summary: {heading,points:[teks],production:{heading,prompt}}.
   points minimal satu, selaras dengan summary dan production utama.

sentencePages.tutor terdiri atas:
- meaning: {explanation,conclusion,note:{heading,body}}.
  Contoh berasal dari meaningPage.example, bukan tutor.meaning.example.
  Jangan menyalin contrast/example tambahan dari schema tutor Adjectives
  atau Demonstratives; gunakan field SentenceTutor yang benar.
- formation:
  {intro,parts:[{form,label}],worked:{parts:[teks],translation},
   rowsHeading,typeNote,questionHeading,turns:[{label,ja,translation}],
   noteHeading}.
  parts dan turns minimal satu. worked.parts sama banyak, seurut dan
  sefungsi dengan parts, membentuk satu contoh utuh. Selaraskan anotasi
  jika potongan contoh digabungkan; jangan memotong rangkaian kanji
  sehingga menyisakan anotasi yang terputus.
  typeNote WAJIB berisi teks spesifik untuk target; jangan mengisinya ''
  atau menghilangkannya karena varian tutor frame lain mengizinkannya.
  Tabel memakai sentencePages.formation.rows; catatan akhir memakai
  sentencePages.formation.note. Jangan mengarang schema baru untuk tabel.
  Gunakan field SentenceTutor yang tersedia. Konteks tanya–jawab dapat
  dijelaskan di intro, dengan rujukan jelas ke percakapan pada bagian itu;
  jangan mengandalkan field opsional varian lain tanpa memeriksa dukungan
  tipe/composer/validator/renderer terkini.
- examples:
  {intro,sentenceNote,readingNote,
   sentenceContext?,dialogueContext?,readingContext?}.
  Catatan dialog berada pada sentencePages.examples.dialogue.note.
- usage:
  {intro,titles:[teks],examplesHeading,context?,
   examples:[{label,ja,translation}]}.
  titles sama banyak dengan usage.steps. examples boleh [], tetapi
  examplesHeading tetap wajib; bagian kosong disembunyikan renderer.
- comparison:
  {intro,context?,closing?,closingHeading?,
   closingExamples?:[{ja,translation}]}.
  closingHeading mensyaratkan closing. closingExamples boleh [].
- practice: {headings:[{questionId,heading}]}.
  Boleh []; ID yang disertakan unik dan menunjuk soal aktif.
- summary: {given:[{ja,translation}],rubric:[teks],writingHint}.
  given boleh []; rubric minimal satu. writingHint instruksi singkat,
  tanpa contoh jawaban lengkap. Jangan menambahkan tutor.summary.reminder.

TEKS DAN SOAL
- Field teks wajib tidak boleh kosong, dihilangkan atau diisi spasi.
  Field opsional berisi teks bermakna bila disertakan. stem soal boleh ''.
- Anotasi kanji berlaku pada seluruh teks bersarang, termasuk penjelasan
  Indonesia yang mengutip Jepang, label, tabel, opsi dan feedback.
- **bold** hanya pada penjelasan yang dirender lewat LessonText. Tutup
  pasangan sebelum baris baru; anotasi lengkap berada di dalamnya.
  ja, form, worked.parts, stem dan options tetap teks biasa.
- questions tepat empat {prompt,stem,options,answer,feedback}.
  options empat string berbeda; feedback empat string berbeda sesuai
  urutan opsi. answer indeks 0–3. Jangan menulis id, skill,
  correctOptionId atau optionFeedback dalam objek soal sumber.
  Composer membuat ID-Q4 hingga ID-Q7 dengan skill context/nuance/
  correction/exam berurutan. headings tutor merujuk ID hasil tersebut,
  misalnya G001-Q4 untuk soal pertama. Jangan menyebut huruf opsi dalam
  feedback karena urutan tampilan dapat diacak.
- Pertahankan empat soal v2 lama utuh jika itu input pengguna. Tiga soal
  legacy tidak dapat disalin sebagai empat soal v2; susun empat soal baru
  sesuai permintaan tanpa mengubah snapshot historis.

OUTPUT DAN PEMERIKSAAN
Keluarkan satu blok javascript berisi export default lengkap, tanpa
placeholder, elipsis, field rekaan atau Catatan editor dalam objek.
Jika informasi penting belum tersedia/terverifikasi, laporkan keterbatasan
sebelum mengklaim file siap digunakan.

Jika ada akses repo, jalankan node --check pada file hasil. Komposisikan
dengan sumber dasar memakai composeLessonV2 dan validasi hasilnya.
Periksa kecocokan parts/worked.parts meskipun pemeriksaan struktur
tertentu belum menolak ketidaksesuaian; renderer memasangkan keduanya.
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
3. Periksa bahasa, fakta dan kunci soal. Aktifkan file hanya jika diminta, lalu periksa preview melalui `npm run learn:preview` atau mulai ulang `npm start`.

Contoh input singkat:

```text
ID: G001
Pola target: N + です
Fungsi/tujuan: Polite noun predicate — mengenalkan identitas/status dengan nomina
Tingkat: JLPT N5
Jenis predikat/konstruksi: predikat nomina sopan
Prasyarat kurikulum: Kana; U00
Pola pembanding yang diizinkan: bentuk negatif nomina sebagai variasi singkat
Batas cakupan: fungsi predikat nomina nonlampau; pertanyaan dan ragam biasa
  dibahas lebih lanjut pada ID terkait. Variasi pendukung harus sesuai
  sumber dasar dan pengetahuan pelajar, tanpa memperluas tujuan utama.
Perlakuan soal: buat empat soal baru
```

Lengkapi sumber penjelasan dan materi lama sebelum meminta integrasi yang mempertahankan isi atau soalnya.

Acuan proyek: [aturan umum](grammar-content-rules.md), [cangkang grammar](grammar-shells.md), [inventaris](../content/learn/n5/inventory.json), [contoh G115](../content/learn/grammar-v2/G115.mjs), [tipe tutor](../src/learn-shared.ts), dan [validator](../scripts/grammar-v2-validate.mjs).

Rujukan bahasa untuk pemeriksaan editorial, bukan teks untuk disalin: [TUFS — Nです／Nではありません](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/card/001.html) memberi contoh predikat nomina positif/negatif; [TUFS — このN／そのN／あのN](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/card/013.html) memperlihatkan konstruksi kata tunjuk dengan nomina; [TUFS — 終助詞](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/card/096.html) memberi contoh partikel akhir kalimat. Periksa sumber tambahan yang sesuai untuk target lain. Dokumen ini tidak mengubah materi, soal, manifest atau status publikasi.
