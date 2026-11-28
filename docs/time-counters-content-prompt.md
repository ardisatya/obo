# Prompt Konten Time & Counters — Gaya Tutor Seimbang

Gunakan untuk menghasilkan **satu materi per permintaan**. Isi input sebelum menyalin prompt. Prompt utama menghasilkan naskah editorial tujuh halaman; tambahan integrasi menghasilkan overlay `.mjs` jika model mempunyai akses ke referensi proyek.

Nama strand di inventaris adalah `Time & counters`. Nilai layout tutor khususnya `time-counters`, dengan payload `timeCounterPages`.

## Cakupan dan pilihan renderer

| ID | Pola kanonis | Tujuan inventaris | Acuan integrasi saat ini |
| --- | --- | --- | --- |
| G013 | 〜時・〜分 | Clock times | Tutor khusus; visual `timeline`, dengan contoh jam tepat, jam dan menit, serta `半` |
| G018 | 〜ぐらい・〜ごろ | Approximate amount vs time | Tutor khusus; visual `timeline`, `meaningPage.layout: 'time-counters'`, `timeCounterPages` lengkap |

Periksa inventaris terbaru sebelum membuat materi. Banyak materi yang berkaitan dengan waktu/pencacah berada di strand lain: misalnya G025 dan G056–G058 pada `Sentence patterns`, serta G055 pada `Demonstratives`. Jangan memindahkan strand berdasarkan nama polanya.

Kedua materi memakai tujuh panel tutor khusus, dengan diagram **awal–durasi–akhir** dan kelompok rumus **basis + penanda**. G013 memakai jam tepat untuk menunjukkan waktu sekarang, waktu tersisa, dan awal kelas. G018 memakai perkiraan untuk membedakan titik waktu, durasi, dan jumlah.

## Prompt utama — siap disalin

```text
Kamu adalah penulis materi bahasa Jepang untuk aplikasi Obo. Susun satu
materi pada strand Time & counters dengan gaya TUTOR SEIMBANG: hangat,
jelas, akurat, dan membantu pelajar membedakan apa yang diukur, cara
membacanya, serta maksud ungkapan dalam situasi sehari-hari.

INPUT MATERI
- ID: [ID yang sudah ada dalam kurikulum]
- Pola target: [isi pola kanonis]
- Fungsi/tujuan kurikulum: [isi]
- Tingkat: JLPT N5
- Informasi yang dilatih: [pembacaan jam / perkiraan titik waktu,
  durasi atau jumlah sesuai tujuan ID]
- Prasyarat yang sudah dipelajari: [isi]
- Pola pembanding yang diizinkan: [isi]
- Batas cakupan dan materi lanjutan: [isi]
- Sumber penjelasan terverifikasi: [lampirkan jika tersedia]
- Materi lama: [lampirkan jika ini revisi]
- Perlakuan soal: [buat empat soal baru / pertahankan empat soal v2 lama]
- Integrasi: [tutor khusus sesuai acuan G013 atau G018]

PEMBACA DAN GAYA
1. Pembaca berbahasa Indonesia dan sudah mengenal hiragana/katakana.
   Jangan gunakan romaji. Jelaskan istilah teknis saat diperlukan.
2. Mulai dengan situasi, contoh ucapan dan maksudnya. Setelah itu jelaskan
   satuan, susunan, bacaan dan alasan pemilihan ungkapan.
3. Gunakan sapaan “kamu” secukupnya, kalimat pendek dan konkret, serta
   satu gagasan per paragraf. Hindari nada menggurui, gaya kekanak-kanakan,
   pujian generik dan pembukaan teori yang panjang.
4. Gunakan **bold** secukupnya pada inti penjelasan. Rumus, contoh Jepang,
   stem dan pilihan soal tetap teks biasa.
5. Angka dan gambar harus membantu memahami bahasa. Soal memusat pada
   target grammar, tanpa menyembunyikan jawaban di balik hitungan rumit.
6. Nama field, validator, kode template dan detail aplikasi berada pada
   catatan teknis/editor, terpisah dari naskah pelajar.

KETEPATAN KHUSUS WAKTU DAN JUMLAH
1. Ikuti tujuan ID. G013 memusat pada pembacaan jam/menit; G018 pada
   perkiraan waktu versus durasi/jumlah. Jangan merangkum semua jam,
   tanggal, frekuensi, durasi dan pencacah pada setiap materi.
2. Tentukan apakah angka menunjukkan titik waktu, panjang waktu, jumlah
   benda/orang atau jumlah kejadian. Jangan memilih bentuk hanya karena
   angka dan terjemahan “jam”-nya sama.
3. Bedakan 時[じ] pada jam dan 時間[じかん] sebagai durasi. Jangan membuat
   aturan bahwa semua durasi wajib menambahkan 間[かん]; durasi menit
   dapat memakai 分[ふん]. Fungsi keterangan tetap ditentukan konteks.
4. Periksa bacaan gabungan pada sumber: angka + satuan tidak selalu dapat
   dibaca dengan menyambung bacaan angka lepas. Misalnya 四時[よじ],
   九時[くじ], 一分[いっぷん] dan 十分[じゅっぷん]. Jangan mengarang
   bacaan, menyalin bacaan jam ke durasi secara mekanis, atau menandai
   varian bacaan yang sah sebagai salah tanpa pemeriksaan.
5. Untuk G013, jelaskan urutan bagian hari, jam dan menit sesuai kebutuhan.
   Periksa 午前[ごぜん]/午後[ごご] serta konversi format 12/24 jam.
   Jelaskan hari bila batas tengah malam memengaruhi arti.
6. Jelaskan 半[はん] setelah jam sebagai lewat tiga puluh menit. Periksa
   perbedaan penyebutan Indonesia: “setengah delapan” adalah 07.30,
   sedangkan 七時[しちじ]半[はん] menyebut jam tujuh yang sudah lewat.
   Jangan menggeser jam hanya karena angka dalam terjemahan berbeda.
7. Bedakan menit pada tampilan jam dari total menit durasi. Periksa angka,
   satuan dan format sebelum menyebut suatu bentuk benar atau keliru.
8. Untuk G018, ajarkan pola dasar ごろ pada titik waktu dan ぐらい pada
   durasi/jumlah, dengan contoh yang memperlihatkan fungsi satuannya.
   Perkiraan memberi kelonggaran, tanpa janji angka atau menit yang tepat.
9. Jangan menjadikan penyederhanaan pola dasar sebagai larangan universal.
   Materi G018 Obo mengakui ぐらい pada jam dalam percakapan. Jangan
   mencoretnya sebagai tidak gramatikal atau mengubah maknanya menjadi
   durasi hanya karena penandanya ぐらい. Verifikasi variasi pemakaian
   dan ragam pada sumber sebelum membuat klaim di luar cakupan.
10. Jika くらい dan ぐらい sama-sama sah dalam konteks yang dipakai,
    jangan menaruh keduanya sebagai dua pilihan dengan satu kunci tunggal.
    Pertahankan pola kanonis metadata; jelaskan variasi relevan secukupnya.
11. Periksa letak penanda terhadap satuan dan partikel sesuai kalimat
    sebenarnya. Jangan membuat aturan semua keterangan waktu selalu
    memerlukan に atau selalu melarang に setelah ごろ.
12. Jika menggunakan jadwal/diagram, selaraskan awal, akhir dan durasinya.
    Contoh: pukul 14.00–15.00 memuat satu jam. Periksa pergantian hari jika
    rentang melewati tengah malam. Perkiraan awal dan durasi tidak
    menentukan jam akhir yang persis; jelaskan jika akhirnya juga perkiraan.
13. Seluruh angka pada situasi, contoh, tabel, diagram, soal dan terjemahan
    harus cocok. Jangan menambah waktu akhir yang tidak disebut tanpa
    menjelaskan bahwa itu bagian dari situasi contoh.
14. Bedakan kesalahan bentuk/bacaan, ketidaksesuaian fakta/tujuan soal,
    dan alternatif gramatikal. Koreksi harus mempertahankan maksud:
    memperbaiki durasi tiga jam tidak boleh mengubahnya menjadi pukul tiga.
15. Jangan mengarang aturan, nuansa, bacaan atau sumber. Catat masalah
    yang belum terverifikasi pada Catatan editor. Tulis penjelasan dan
    contoh sendiri tanpa menyalin paragraf sumber.

TEKS JEPANG DAN TERJEMAHAN
- Setiap rangkaian kanji memakai anotasi 漢字[かな] dengan bacaan sesuai
  konteks, termasuk kutipan dalam penjelasan Indonesia, label diagram,
  tabel, soal, feedback dan rubrik. Contoh: 二時間[にじかん]ぐらいです。
- Jangan menggunakan HTML, romaji, anotasi terputus atau karakter rusak.
- Kurung siku pada DATA HASIL hanya untuk anotasi yang melekat pada kanji.
  Gunakan (waktu), (durasi), N atau simbol yang dijelaskan untuk label
  rumus; jangan menulis [jam] dalam data hasil. Kurung siku pada INPUT
  hanya penanda isian dan tidak boleh tersisa sebagai placeholder hasil.
- Terjemahan harus membedakan “pukul”, “selama”, “sekitar”, “sampai” dan
  “mulai” sesuai ungkapan sebenarnya. Pertahankan angka dan satuan.
- Jangan membuat soal yang menganggap dua penulisan waktu setara sebagai
  dua jawaban berbeda jika keduanya benar untuk situasi yang sama.
- Gunakan 。！？ pada akhir kalimat Jepang; giliran dialog dipisahkan
  baris baru dengan label A:/B:.

SUSUNAN TUJUH HALAMAN

1. MAKNA
- Judul konsep yang langsung menunjukkan fungsi target.
- Situasi sehari-hari, contoh utama Jepang, terjemahan dan maksud ucapan.
- G013: jelaskan bagian hari, jam dan menit. Kaitkan diagram dengan jam
  sekarang, waktu yang tersisa, dan jam mulai acara dalam situasi utama.
- G018: gunakan situasi dengan awal, lama kegiatan dan akhir yang
  konsisten untuk membedakan titik waktu dari rentang durasi. Nyatakan
  informasi contoh sehingga diagram tidak mengarang fakta tambahan.
- Catatan tutor tentang inti/batas penting dan pembanding singkat bila
  membantu. Jangan menumpuk semua pencacah atau variasi waktu di sini.

2. POLA
- Pola utama beserta arti simbol/labelnya.
- Jelaskan satuan, urutan, bacaan dan penanda sesuai target.
- G013: contoh pembentukan ungkapan jam, menit atau 半[はん] sesuai
  kebutuhan, beserta tabel bacaan yang relevan. Jangan memaksakan pasangan
  basis + ごろ/ぐらい yang mengubah tujuan pelajaran.
- G018: kelompok rumus basis + penanda dengan contoh yang sepadan.
  Basis pola “durasi/jumlah + ぐらい” harus cocok dengan contoh satuannya;
  basis pola “titik waktu + ごろ” memakai contoh titik waktu.
- Tabel contoh secukupnya. Jumlah kelompok/baris bebas mengikuti kebutuhan.
- Catatan tentang batas/variasi yang benar-benar relevan. Bentuk
  negatif/pertanyaan dapat disertakan jika membantu dan diizinkan
  prasyarat; jangan membuat tabel empat bentuk wajib untuk setiap ID.

3. CONTOH
Buat tepat tiga contoh berbeda, berurutan:
a. Kalimat: konteks, kalimat Jepang, terjemahan dan catatan tutor.
b. Percakapan: konteks, minimal dua giliran A:/B:, terjemahan tiap giliran
   dan catatan hubungan pertanyaan dengan informasi pada jawaban.
c. Bacaan singkat: konteks, minimal dua kalimat Jepang yang koheren,
   terjemahan dan catatan tutor.
Setiap contoh utama memiliki note yang tidak kosong. Variasikan situasi
dan keputusan yang dilatih; jangan hanya mengganti angka jam.

4. PENGGUNAAN
- Pengantar tentang keputusan sebelum memakai pola.
- Minimal satu langkah keputusan dengan judul singkat dan alasan.
  Jumlah judul sama dengan langkah, tanpa kuota empat.
- Contoh tambahan sesuai kebutuhan; boleh kosong jika hanya mengulang.
- Satu kasus batas dengan situasi, pilihan dan alasan. Misalnya beda
  cara menyebut setengah jam untuk G013 atau alternatif percakapan yang
  tetap valid untuk G018. Sesuaikan dengan target yang sebenarnya.

5. PERBANDINGAN
- Pilih pembanding yang relevan dan diizinkan prasyarat. G013 dapat
  membandingkan pembacaan waktu yang sering tertukar; G018 dapat
  membandingkan titik waktu dengan durasi/jumlah.
- Bandingkan minimal satu aspek yang membantu dan beri contoh jelas.
- Koreksi boleh nol atau lebih. Berikan jenis masalah, bentuk awal,
  bentuk pilihan, alasan dan konteks bila perlu.
- Alternatif gramatikal memakai tampilan netral tanpa coretan. Jangan
  mencoret 四時[よじ]ぐらい hanya untuk memaksakan ごろ, atau menyebut
  bacaan sah salah karena berbeda dari satu bentuk acuan.
- Penutup opsional bila memberi pemahaman tambahan.

6. LATIHAN
Buat tepat empat soal berurutan context, nuance, correction, exam.
Setiap soal memiliki judul singkat, prompt mandiri, stem bila diperlukan,
empat pilihan berbeda, satu jawaban terbaik dan empat feedback berbeda
yang menjelaskan masing-masing pilihan. Stem boleh kosong jika prompt
sudah lengkap. Judul/pengantar tidak membocorkan jawaban.

Nyatakan apakah soal meminta pembacaan, waktu yang setara, perkiraan,
durasi atau jumlah. Jika bagian hari menentukan jawaban, berikan konteks
pagi/sore atau format 24 jam. Jangan meminta membaca jam dari gambar
yang tidak disertakan. Jika memakai angka digital, nyatakan nilainya
secara jelas dalam prompt atau stem.

Hindari pasangan opsi yang sama-sama benar: misalnya bentuk 半[はん]
dan tiga puluh menit yang setara, varian bacaan yang sah, atau くらい/
ぐらい dalam konteks yang menerima keduanya. Jangan menguji kata
“sekitar” dengan dua ungkapan jam yang sama-sama wajar tanpa pembatas
tujuan yang benar-benar menentukan. Revisi soal bila kuncinya ambigu.

Distraktor gramatikal dijelaskan ketidaksesuaiannya dengan fakta/maksud
soal. Hindari feedback generik “pilihan lain salah”, pujian pada
distraktor dan penyebutan huruf opsi karena tampilan dapat diacak.
Gunakan grammar dan kosakata dalam prasyarat.

Jika diminta mempertahankan empat soal v2 lama, salin prompt, stem,
pilihan, kunci dan feedback utuh. Judul tampilan boleh disesuaikan tanpa
mengubah substansi soal. Jangan mengubah snapshot sesi tersimpan.

7. RINGKASAN
- Minimal satu poin inti yang berbeda dan berguna, tanpa kuota tiga.
- Contoh pengingat Jepang dengan terjemahan. Pada tutor khusus G018,
  tentukan pengingat ini secara eksplisit dan terpisah dari contoh Makna.
- Tugas menulis mandiri dengan situasi, informasi dan tujuan yang jelas.
  G013 dapat meminta penyebutan waktu; G018 dapat meminta perkiraan jam
  dan durasi yang dibedakan. Sesuaikan jumlah kalimat dengan tugas.
- Bantuan kosakata/frasa bila diperlukan; boleh kosong.
- Minimal satu pemeriksaan mandiri yang sesuai tujuan tugas.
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
- Pada tutor khusus, start/duration/end adalah tiga peran struktural;
  basis + penanda adalah dua bagian tiap kelompok rumus. Ini berbeda
  dari jumlah kelompok/baris penjelasan yang fleksibel.
- Time & counters mempertahankan layout khususnya; jangan memaksakan
  aturan kotak satu baris/kolom berbobot dari strand lain. Jangan memotong
  isi, menambah spasi manual atau mengarang slot demi tampilan mockup.
- Periksa angka, satuan, bacaan, bagian hari, durasi, tingkat perkiraan,
  konteks, terjemahan, anotasi, note ketiga contoh dan satu jawaban terbaik
  tiap soal. Selaraskan diagram dan contoh, lalu revisi jika bertentangan.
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
  src/TimeCounterPanels.tsx dan src/TutorPanels.tsx;
- content/learn/grammar-v2/G013.mjs sebagai contoh tutor pembacaan jam;
- content/learn/grammar-v2/G018.mjs sebagai contoh tutor perkiraan.

Jika referensi tidak tersedia, sebutkan yang diperlukan. Jangan mengarang
field lalu mengklaim hasil siap dimuat. Tipe/composer/validator/renderer
terkini menjadi acuan teknis jika dokumen lama bertentangan. Akurasi bahasa
tetap membutuhkan review editorial.

IDENTITAS DAN FIELD UTAMA
- Pastikan ID termasuk strand Time & counters pada inventaris. Jangan
  memindahkan materi dari kategori lain atau menambah ID kurikulum baru.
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

visual: {kind,caption,items:[{label,form,description}]}.
items minimal satu; kind mengikuti mode integrasi di bawah.
decisions: {steps:[teks],borderline:{situation,choice,reason}}.
comparison: {title,leftLabel,rightLabel,rows:[{aspect,left,right}]}.
steps/rows minimal satu.
examples: tepat tiga {kind,context,ja,translation,note}, berurutan
sentence, dialogue, reading. Ketiga ja berbeda dan note wajib pada tiap
contoh. Catatan panel khusus tidak menggantikan note contoh utama.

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

LAYOUT TUTOR TIME & COUNTERS
Gunakan visual.kind:'timeline' dan sertakan meaningPage serta
timeCounterPages dengan tutor lengkap. Nama field yang benar
timeCounterPages, bukan timeCountersPages. Payload ini tambahan,
bukan pengganti field utama.

Untuk G013, gunakan dua jam tepat dengan selang yang dapat dihitung dari
situasi. Fokus Pola pada jam tepat, jam dan menit, serta 半. Untuk G018,
gunakan titik waktu perkiraan dan durasi yang sesuai dengan situasi,
lalu bedakan fungsi ごろ dan ぐらい dalam Pola.

meaningPage: {layout:'time-counters',example:{ja,translation}}.
Selaraskan dengan tutor.meaning.example dan situasi utama.
visual.items tetap wajib; jaga konsistensi dengan diagram. Diagram tutor
yang terlihat berasal dari tutor.meaning.timeline, sehingga mengisi
visual.items saja tidak menggantikan tiga peran timeline tersebut.

timeCounterPages terdiri atas:
1. formation:
   {heading,pattern,rows:[{use,ja,translation}],note,explanation?}.
   rows minimal satu. explanation opsional, berisi teks jika disertakan.
2. examples:
   {heading,sentence:{label,ja,translation},
    dialogue:{label,turns:[{ja,translation}],note},
    reading:{label,ja,translation}}.
   turns minimal dua. Gunakan label A:/B: dalam ja dan selaraskan dengan
   tiga examples utama, termasuk fakta, angka, terjemahan dan konteksnya.
3. usage: {heading,steps:[teks],borderlineTitle,borderline}.
   steps minimal satu. borderline berupa teks, bukan struktur cases/note.
4. comparison:
   {heading,leftLabel,rightLabel,rows:[{aspect,left,right}],note?,
    mistakesHeading,mistakes:[{wrong,right,reason,label?,context?,kind?}]}.
   rows minimal satu; mistakes boleh []. mistakesHeading tetap wajib.
   kind 'form' untuk kesalahan bentuk/bacaan, 'context' untuk
   ketidaksesuaian fakta/tujuan yang jelas, 'alternative' untuk kalimat
   awal gramatikal yang dialihkan ke ragam/fokus/konteks lain.
   alternative tampil netral tanpa coretan; jelaskan validitas awalnya.
5. practice: {heading,intro}.
6. summary: {heading,points:[teks],production:{heading,prompt}}.
   points minimal satu, selaras dengan summary dan production utama.

timeCounterPages.tutor terdiri atas:
- meaning:
  {example:{ja,translation},explanation,conclusion,note:{heading,body},
   contrast:{heading,body},timeline:{start,duration,end}}.
  start, duration dan end masing-masing {ja,translation}, semuanya wajib.
  start/end adalah titik pada jam; duration panjang kegiatan di antaranya.
  conclusion menjadi caption diagram. Nyatakan situasinya dengan angka
  yang konsisten; diagram ini bukan tiga potongan kalimat yang dijumlahkan.
- formation:
  {intro,frames:[{heading,base,marker,example:{base,marker},translation}],
   rowsHeading,headers:{type,example,translation},noteHeading,closing}.
  frames minimal satu tanpa kuota dua; setiap frame tetap mempunyai dua
  bagian basis + penanda. base menjelaskan kategori basis, marker bentuk
  Jepang. example.base/example.marker berisi potongan Jepang yang dapat
  dirangkai, dengan terjemahan gabungannya pada translation.
  headers lengkap wajib, bukan opsional. closing wajib berisi teks.
  Tabel memakai timeCounterPages.formation.rows; catatan akhir memakai
  timeCounterPages.formation.note. Jangan menyalin parts/worked/turns
  khusus tutor Sentence patterns untuk menggantikan frames ini.
- examples:
  {intro,sentenceNote,readingNote,
   sentenceContext?,dialogueContext?,readingContext?}.
  Catatan dialog berada pada timeCounterPages.examples.dialogue.note.
- usage:
  {intro,titles:[teks],examplesHeading,context?,
   examples:[{label,ja,translation}]}.
  titles sama banyak dengan usage.steps. examples boleh [], tetapi
  examplesHeading tetap wajib; bagian kosong disembunyikan renderer.
- comparison:
  {intro,context?,closing?,closingHeading?,
   closingExamples?:[{ja,translation}]}.
  closingHeading mensyaratkan closing. closingExamples boleh [].
  closing pembanding ini opsional, berbeda dari formation.closing wajib.
- practice: {headings:[{questionId,heading}]}.
  Boleh []; ID yang disertakan unik dan menunjuk soal aktif.
- summary:
  {reminder:{ja,translation},given:[{ja,translation}],rubric:[teks],
   writingHint}.
  reminder WAJIB dan menjadi contoh pengingat Ringkasan. Jangan berharap
  fallback ke meaningPage.example. Pengingat boleh memakai contoh lain,
  tetapi fungsi, bacaan, angka dan terjemahannya harus tetap selaras.
  given boleh []; rubric minimal satu. writingHint instruksi singkat,
  tanpa contoh jawaban lengkap.

TEKS DAN SOAL — KEDUA MODE
- Field teks wajib tidak boleh kosong, dihilangkan atau diisi spasi.
  Field opsional berisi teks bermakna bila disertakan. stem soal boleh ''.
- Anotasi kanji berlaku pada seluruh teks bersarang, termasuk label dan
  terjemahan yang mengutip Jepang, timeline, frame, tabel, opsi, feedback
  dan catatan. Periksa bacaan gabungan sesuai angka/satuan sebenarnya.
- **bold** hanya pada penjelasan yang dirender lewat LessonText. Tutup
  pasangan sebelum baris baru; anotasi lengkap berada di dalamnya.
  ja, form, frame.marker, frame.example.base, frame.example.marker,
  stem dan options tetap teks biasa.
- questions tepat empat {prompt,stem,options,answer,feedback}.
  options empat string berbeda; feedback empat string berbeda sesuai
  urutan opsi. answer indeks 0–3. Jangan menulis id, skill,
  correctOptionId atau optionFeedback dalam objek soal sumber.
  Composer membuat ID-Q4 hingga ID-Q7 dengan skill context/nuance/
  correction/exam berurutan. headings tutor merujuk ID hasil tersebut,
  misalnya G018-Q4 untuk soal pertama. Jangan menyebut huruf opsi dalam
  feedback karena urutan tampilan dapat diacak.
- Pertahankan empat soal v2 lama utuh jika itu input pengguna. Tiga soal
  legacy tidak dapat disalin sebagai empat soal v2; susun empat soal baru
  sesuai permintaan tanpa mengubah snapshot historis.

OUTPUT DAN PEMERIKSAAN
Keluarkan satu blok javascript berisi export default lengkap sesuai mode,
tanpa placeholder, elipsis, field rekaan atau Catatan editor dalam objek.
Jika informasi penting belum tersedia/terverifikasi, laporkan keterbatasan
sebelum mengklaim file siap digunakan.

Jika ada akses repo, jalankan node --check pada file hasil. Komposisikan
dengan sumber dasar memakai composeLessonV2 dan validasi hasilnya.
Selain struktur, periksa ulang hitungan waktu, pasangan satuan/penanda,
kesepadanan bacaan, bentuk yang sama-sama sah, diagram dan terjemahan.
Pengaktifan memerlukan permintaan pengguna: tambahkan ke lessonFiles
tanpa menghapus entri lain, jalankan npm run learn:preview dan periksa
seluruh halaman serta mode Kana. Konten yang sudah diminta aktif boleh
diintegrasikan sesuai otorisasi tersebut.

Laporkan pemeriksaan yang benar-benar dijalankan. Jangan mengubah
validator demi meloloskan isi. Lulus struktur tidak menjadi persetujuan
akurasi bahasa atau publikasi. Jangan menerbitkan atau membuat approval
editorial otomatis.
```

## Cara memakai

1. Pilih G013 atau G018 dari inventaris terbaru, isi input, lalu salin prompt utama.
2. Untuk naskah, gunakan prompt utama. Untuk overlay `.mjs`, tambahkan instruksi integrasi dan berikan referensi proyek. Pilih mode sesuai renderer yang benar-benar tersedia.
3. Periksa bahasa, angka, bacaan dan kunci soal. Aktifkan file hanya jika diminta, lalu periksa preview melalui `npm run learn:preview` atau mulai ulang `npm start`.

Contoh input singkat:

```text
ID: G018
Pola target: 〜ぐらい・〜ごろ
Fungsi/tujuan: Approximate amount vs time — membedakan perkiraan titik waktu,
  durasi dan jumlah dalam konteks sederhana
Tingkat: JLPT N5
Informasi yang dilatih: kapan, berapa lama, dan jumlah sesuai satuannya
Prasyarat kurikulum: Prior units U01–U02
Pola pembanding yang diizinkan: jam pada waktu tertentu versus durasi;
  variasi ぐらい pada jam disebut singkat sebagai alternatif percakapan
Batas cakupan: perkiraan sederhana; tidak membahas fungsi tingkat lanjut
  atau seluruh tabel pencacah. Pakai kosakata/prasyarat yang diverifikasi.
Perlakuan soal: buat empat soal baru
Integrasi: G018 tutor khusus, dengan timeline dan timeCounterPages lengkap
```

Lengkapi sumber penjelasan dan materi lama sebelum meminta integrasi yang mempertahankan isi atau soalnya.

Acuan proyek: [aturan umum](grammar-content-rules.md), [cangkang grammar](grammar-shells.md), [inventaris](../content/learn/n5/inventory.json), [contoh G013](../content/learn/grammar-v2/G013.mjs), [contoh G018](../content/learn/grammar-v2/G018.mjs), [renderer khusus](../src/TimeCounterPanels.tsx), dan [validator](../scripts/grammar-v2-validate.mjs).

Rujukan bahasa untuk pemeriksaan editorial, bukan teks untuk disalin: [The Japan Foundation — ぐらい／ごろ](https://www.kyozai.jpf.go.jp/kyozai/material/BTS00019/ja/render.do) menjelaskan pola dasar perkiraan jumlah/durasi dan titik waktu; [TUFS — ○○分・半](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/019.html) membahas pembacaan menit dan pemakaian 半. Periksa sumber tambahan untuk variasi pemakaian di luar penjelasan dasar tersebut. Dokumen ini tidak mengubah materi, soal, manifest, renderer atau status publikasi.
