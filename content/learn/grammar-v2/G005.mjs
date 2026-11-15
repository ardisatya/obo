export default {
  id: 'G005',
  title: 'Menghubungkan kata benda dengan ～の',
  heading: 'の menempelkan: “punya siapa, jenis apa.”',
  definition: 'Bahasa Indonesia memakai “punya” atau urutan kata: “buku saya”. Bahasa Jepang memakai の tanpa kata tambahan: N1のN2, dengan penjelas di depan dan yang dijelaskan di belakang. の hanya menghubungkan kata benda dengan kata benda — tidak pernah berdiri sendiri.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'の (milik)', description: 'AのB = B milik A.', ja: 'これは私[わたし]の本[ほん]です。', translation: 'Ini buku saya.' },
    { label: 'の (jenis)', description: 'AのB = B jenis A.', ja: 'これは日本語[にほんご]の本[ほん]です。', translation: 'Ini buku bahasa Jepang.' }
  ], note: 'の tidak pernah berdiri sendiri sebagai predikat. Ia selalu berada di antara dua kata benda.' },
  particlePages: {
    formation: { heading: 'Penjelas dulu, yang dijelaskan belakangan.', pattern: 'N1 ＋ の ＋ N2', rows: [
      { use: 'Kepemilikan', ja: '先生[せんせい]のかばんです。', translation: 'Tas milik guru.' },
      { use: 'Jenis / bahasa', ja: '日本語[にほんご]の先生[せんせい]です。', translation: 'Guru bahasa Jepang.' },
      { use: 'Asal / tempat', ja: '学校[がっこう]の時計[とけい]です。', translation: 'Jam sekolah.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menaruh の setelah kata kerja atau kata sifat di level ini. の hanya menghubungkan kata benda dengan kata benda. Jangan juga membalik urutannya: 本[ほん]の私[わたし] berarti “saya milik buku” — terbalik.', note: 'Urutan selalu penjelas dulu, yang dijelaskan belakangan: 私[わたし]の本[ほん] = “buku (yang) saya”.' },
    examples: { heading: 'Tiga situasi kepemilikan.',
      sentence: { label: '1 · Kalimat tunggal — menunjuk milik guru', ja: 'あれは先生[せんせい]の車[くるま]です。', translation: 'Itu mobil milik guru.' },
      dialogue: { label: '2 · Dialog — bertanya pemilik', turns: [
        { ja: 'A：これはだれの本[ほん]ですか。', translation: 'Ini buku siapa?' },
        { ja: 'B：私[わたし]の本[ほん]です。', translation: 'Buku saya.' }
      ], note: 'Bertanya pemilik memakai だれの — kata tanya だれ ditambah の, persis seperti 私[わたし]の. Jawabannya cukup 私[わたし]の本[ほん]です.' },
      reading: { label: '3 · Bacaan singkat — tiga の', ja: '私[わたし]の名前[なまえ]はアニです。私[わたし]の先生[せんせい]は田中[たなか]さんです。田中[たなか]さんは日本語[にほんご]の先生[せんせい]です。', translation: 'Nama saya Ani. Guru saya Bapak Tanaka. Bapak Tanaka adalah guru bahasa Jepang. の pertama milik, の ketiga jenis.' }
    },
    usage: { heading: 'Cara menyusunnya dalam 4 langkah.', steps: [
      'Tentukan benda yang mau dijelaskan — itu N2, taruh di belakang.',
      'Tentukan penjelasnya — pemilik atau jenisnya — itu N1, taruh di depan.',
      'Sambung dengan の: N1のN2.',
      'Kalau mau bertanya pemiliknya, ganti N1 dengan だれの: だれの本[ほん]ですか。'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '私[わたし]の本[ほん]です。', description: 'Buku milik saya. の menghubungkan saya dan buku menjadi satu frasa.' },
      { ja: '私[わたし]は学生[がくせい]です。', description: '“Saya pelajar” — は menandai topik, bukan milik. Jangan campur: 私[わたし]の学生[がくせい] berarti “pelajar milik saya”.' }
    ], note: 'の dan は sering muncul dalam satu kalimat, tetapi perannya berbeda: の di dalam frasa benda, は membuka topik kalimat.' },
    comparison: { heading: 'の vs は — penghubung vs topik.', leftLabel: 'AのB', rightLabel: 'AはBです', rows: [
      { aspect: 'Peran', left: 'Menghubungkan dua kata benda', right: 'Menandai topik lalu memberi berita' },
      { aspect: 'Hasil', left: 'Satu frasa benda', right: 'Satu kalimat utuh' },
      { aspect: 'Contoh', left: '私[わたし]の本[ほん]', right: '私[わたし]は学生[がくせい]です' },
      { aspect: 'Setelahnya', left: 'Wajib kata benda', right: 'Predikat (です)' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '本[ほん]の私[わたし]です。', right: '私[わたし]の本[ほん]です。', reason: 'Urutan terbalik: penjelas (pemilik) selalu di depan, yang dijelaskan di belakang.' },
      { wrong: '私[わたし]の学生[がくせい]です。', right: '私[わたし]は学生[がくせい]です。', reason: 'Mau menyatakan identitas diri, bukan “pelajar milik saya” — pakai は, bukan の.' },
      { wrong: 'だれは本[ほん]ですか。', right: 'だれの本[ほん]ですか。', reason: 'Bertanya pemilik memakai だれの. だれは menanyakan topik, bukan pemilik.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'の menghubungkan dua kata benda: penjelas di depan, yang dijelaskan di belakang.',
      'AのB bisa berarti milik (私[わたし]の本[ほん]) atau jenis (日本語[にほんご]の本[ほん]).',
      'Bertanya pemilik: だれの ＋ N ですか.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Perkenalkan buku catatanmu: katakan itu buku catatan milikmu.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “punya” atau urutan “buku saya”. Bahasa Jepang memakai の tanpa kata tambahan, dan urutannya tetap: penjelas dulu, yang dijelaskan belakangan. “Buku Ani” dalam bahasa Indonesia sudah berurutan sama — tetapi “Ani buku” tanpa の tidak bisa berdiri dalam bahasa Jepang.',
  meaning: 'Bayangkan kamu memegang sebuah buku dan teman bertanya milik siapa. Jawaban 私[わたし]の本[ほん]です menempelkan 私[わたし] ke 本[ほん] dengan の. Tanpa の, 私[わたし] 本[ほん]です tidak membentuk frasa apa pun — dua kata benda yang berdiri berdampingan tanpa hubungan.\n\nの tidak hanya berarti milik. 日本語[にほんご]の本[ほん] berarti “buku bahasa Jepang” — 日本語[にほんご] menjelaskan jenis bukunya. 学校[がっこう]の時計[とけい] berarti “jam sekolah” — 学校[がっこう] menjelaskan asalnya. Dalam semua kasus, polanya sama: yang di depan menjelaskan, yang di belakang dijelaskan.\n\nKarena の bekerja di dalam frasa benda, ia bisa muncul berkali-kali dalam satu kalimat: 私[わたし]の先生[せんせい]の本[ほん] berarti “buku milik guru saya”. Baca dari belakang: bukunya, milik guru, gurunya milik saya — rantai の dibaca dari yang paling belakang.',
  visual: { kind: 'focus', caption: 'の adalah lem: ia menempelkan penjelas ke kata benda — dan tidak pernah berdiri sendiri.', items: [
    { label: 'PENJELAS (N1)', form: '私[わたし]の', description: 'pemilik atau jenis — selalu di depan' },
    { label: 'YANG DIJELASKAN (N2)', form: '本[ほん]', description: 'kata benda yang dijelaskan — selalu di belakang' }
  ] },
  decisions: { steps: [
    'Tentukan benda yang mau dijelaskan — itu N2, taruh di belakang.',
    'Tentukan penjelasnya — pemilik atau jenisnya — itu N1, taruh di depan.',
    'Sambung dengan の: N1のN2.',
    'Periksa urutannya: kalau dibalik, artinya ikut terbalik.'
  ], borderline: { situation: 'Kamu ingin bilang “buku ini milik guru”, bukan “guru adalah buku”.', choice: 'これは先生[せんせい]の本[ほん]です。', reason: '先生[せんせい]の menjelaskan 本[ほん]. Kalau memakai は — 先生[せんせい]は本[ほん]です — artinya berubah menjadi “guru adalah buku”.' } },
  comparison: { title: 'Milik atau identitas', leftLabel: '私[わたし]の本[ほん]です。', rightLabel: '私[わたし]は学生[がくせい]です。', rows: [
    { aspect: 'Fungsi', left: 'Menjelaskan benda: milik siapa / jenis apa.', right: 'Menyatakan identitas topik.' },
    { aspect: 'Struktur', left: 'Satu frasa benda.', right: 'Satu kalimat utuh.' },
    { aspect: 'Salah kalau ditukar', left: '私[わたし]は本[ほん]です — “saya adalah buku”.', right: '私[わたし]の学生[がくせい]です — “pelajar milik saya”.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menunjukkan payung milik Ani kepada teman.', ja: 'これはアニさんの傘[かさ]です。', translation: 'Ini payung milik Ani.', note: 'アニさんの menjelaskan 傘[かさ]: payung milik Ani.' },
    { kind: 'dialogue', context: 'Di kelas, ada tas yang tidak diketahui pemiliknya.', ja: 'A：それはだれのかばんですか。\nB：先生[せんせい]のかばんです。', translation: 'A: Itu tas siapa?\nB: Tas milik guru.', note: 'だれの menanyakan pemilik; jawabannya mengganti だれ dengan 先生[せんせい].' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat perkenalan yang semuanya memakai の.', ja: '私[わたし]の名前[なまえ]はアニです。私[わたし]の先生[せんせい]は田中[たなか]さんです。田中[たなか]さんは日本語[にほんご]の先生[せんせい]です。', translation: 'Nama saya Ani. Guru saya Bapak Tanaka. Bapak Tanaka adalah guru bahasa Jepang.', note: 'の pertama dan kedua berarti milik; の ketiga berarti jenis.' }
  ],
  production: { prompt: 'Perkenalkan buku catatanmu: katakan itu buku catatan milikmu.', given: ['私[わたし]のノート — buku catatan saya', 'これ — ini', 'です — adalah'], rubric: ['の menghubungkan 私[わたし] dan ノート.', 'Penunjuk これ membuka kalimat.', 'Kalimat ditutup dengan です.'], sample: 'これは私[わたし]のノートです。', translation: 'Ini buku catatan saya.', note: 'Jangan membalik urutannya: ノートの私[わたし] berarti “saya milik buku catatan”.' },
  questions: [
    { prompt: 'Kamu menunjukkan kamus milik guru. Lengkapi kalimatmu.', stem: 'これは先生[せんせい]＿＿辞書[じしょ]です。', options: ['は', 'が', 'の', 'を'], answer: 2, feedback: ['は membuka topik; di sini yang dibutuhkan penghubung antara guru dan kamus.', 'が menyorot subjek; di sini yang dibutuhkan penghubung milik.', 'Tepat. 先生[せんせい]の menjelaskan 辞書[じしょ]: kamus milik guru.', 'を menandai objek; tidak ada kata kerja di kalimat ini.'] },
    { prompt: 'Apa arti 日本語[にほんご]の本[ほん] dalam kalimat berikut?', stem: 'これは日本語[にほんご]の本[ほん]です。', options: ['Buku milik orang Jepang.', 'Buku berbahasa Jepang.', 'Buku yang ditulis oleh saya.', 'Buku tentang negara Jepang.'], answer: 1, feedback: ['“Milik orang Jepang” membutuhkan pemilik orang, bukan bahasa.', 'Tepat. の di sini menjelaskan jenis: buku berbahasa Jepang.', 'Tidak ada 私[わたし]の dalam kalimat ini.', 'Kalimat ini tidak menyebut negara Jepang sebagai topik.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Urutannya terbalik. Pilih perbaikannya.', stem: '本[ほん]の私[わたし]です。', options: ['私[わたし]は本[ほん]です。', '私[わたし]の本[ほん]です。', '私[わたし]が本[ほん]です。', '本[ほん]は私[わたし]です。'], answer: 1, feedback: ['Kalimat ini berarti “saya adalah buku” — bukan perbaikan milik.', 'Tepat. Pemilik (私[わたし]) di depan, yang dijelaskan (本[ほん]) di belakang.', 'が menyorot subjek; kalimat ini bukan jawaban “siapa”.', 'Kalimat ini berarti “buku adalah saya” — urutannya tetap terbalik.'] },
    { prompt: 'Lihat tas di meja guru. Ani bertanya pemiliknya. Lengkapi pertanyaan Ani.', stem: 'それは＿＿かばんですか。', options: ['だれの', 'だれは', 'だれが', 'だれも'], answer: 0, feedback: ['Tepat. だれの menanyakan pemilik tas.', 'だれは menanyakan topik, bukan pemilik.', 'だれが menanyakan identitas subjek — di sini yang ditanya pemiliknya.', 'だれも berarti “siapa pun juga” dan tidak membentuk pertanyaan pemilik di sini.'] }
  ],
  summary: ['の menghubungkan dua kata benda: penjelas di depan, yang dijelaskan di belakang.', 'AのB bisa berarti milik (私[わたし]の本[ほん]) atau jenis (日本語[にほんご]の本[ほん]).', 'Bertanya pemilik: だれの ＋ N ですか.']
};
