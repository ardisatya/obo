export default {
  id: 'G068',
  title: 'Bentuk kamus kata kerja: Vる',
  heading: 'Bentuk kamus — bentuk dasar kata kerja.',
  definition: 'Bahasa Indonesia punya satu bentuk dasar kata kerja: “makan”, “pergi”. Bahasa Jepang juga punya: bentuk kamus (Vる), bentuk yang tercantum di kamus. Dari bentuk inilah bentuk plain lain — Vない (G069) dan Vた (G073) — diturunkan.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '書[か]き → 書[か]く', label: 'V1 · BARIS-U', note: 'Masu stem berakhiran i, ganti ke baris-u: き → く' },
      { form: '食[た]べ → 食[た]べる', label: 'V2 · + る', note: 'Buang ます, tambah る' },
      { form: 'する / 来[く]る', label: 'V3 · TIDAK BERATURAN', note: 'します → する, 来[き]ます → 来[く]る' }
    ],
    caption: '書[か]く — “menulis” dalam bentuk kamus. Bentuk ini netral: belum sopan, belum kasual — ia adalah bahan baku bentuk plain.',
    example: { ja: '私[わたし]は毎日[まいにち]、本[ほん]を読[よ]む。', translation: 'Saya membaca buku setiap hari. (gaya kasual, antar teman)' }
  },
  verbPages: {
    formation: {
      heading: 'Dari bentuk ます ke bentuk kamus.', pattern: 'V1: masu stem (baris-i → baris-u) · V2: masu stem ＋ る · V3: する / 来[く]る',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]き', result: '書[か]く' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べる' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]', result: 'する / 来[く]る' }
      ],
      variants: [
        { use: 'V1 lain', ja: '話[はな]します → 話[はな]す。', translation: 'Berbicara.' },
        { use: 'V1 lain', ja: '買[か]います → 買[か]う。', translation: 'Membeli. Perhatikan: い → う.' },
        { use: 'V2 lain', ja: '見[み]ます → 見[み]る。', translation: 'Melihat.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan る pada bentuk ます (× 食[た]べまする) dan jangan memakai bentuk kamus kepada guru atau orang yang dihormati — untuk mereka, pakai bentuk ます.'
    },
    examples: {
      heading: 'Tiga situasi bentuk kamus.',
      sentence: { label: '1 · Kalimat tunggal — kebiasaan', ja: '私[わたし]は朝[あさ]、コーヒーを飲[の]む。', translation: 'Pagi hari saya minum kopi.' },
      dialogue: {
        label: '2 · Dialog — antar teman',
        turns: [
          { ja: 'A：明日[あした]、何[なに]をする？', translation: 'Besok, kamu melakukan apa?' },
          { ja: 'B：映画[えいが]を見[み]る。', translation: 'Saya menonton film.' }
        ],
        note: 'Antar teman dekat, bentuk kamus menggantikan ます. Pertanyaan kasual memakai する, bukan します.'
      },
      reading: { label: '3 · Bacaan singkat — rencana', ja: '日曜日[にちようび]、公園[こうえん]へ行[い]く。友達[ともだち]と話[はな]す。', translation: 'Hari Minggu, (saya) pergi ke taman. Berbincang dengan teman.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kata kerjanya dan kelompoknya: V1, V2, atau V3.',
        'V1: ubah akhiran masu stem dari baris-i ke baris-u (き → く, し → す, み → む).',
        'V2: buang ます, tambah る. V3: hafalkan する dan 来[く]る.',
        'Periksa lawan bicara: teman dekat → bentuk kamus boleh; guru atau orang yang dihormati → pakai ます.'
      ],
      borderlineTitle: 'Kasus batas: bentuk kamus kepada orang yang lebih tua',
      borderline: 'Kepada 先生[せんせい], kalimat 私[わたし]は日本語[にほんご]を勉強[べんきょう]する terdengar kasar, meski artinya benar. Bentuk kamus bukan bentuk “salah” — ia bentuk yang salah alamat. Di U11, bentuk kamus dipelajari sebagai bahan baku pola lain (Vない, Vた, Vる前[まえ]に); untuk berbicara sopan, tetap pakai ます.'
    },
    comparison: {
      heading: 'Vる vs Vます — sama artinya, beda sopan santun.', leftLabel: 'Vる (bentuk kamus)', rightLabel: 'Vます (bentuk sopan)',
      rows: [
        { aspect: 'Kesan', left: 'Kasual, antar teman dekat', right: 'Sopan, untuk umum' },
        { aspect: 'Dipakai untuk', left: 'Percakapan santai; bahan baku pola plain', right: 'Percakapan sopan; bentuk dasar di U01–U10' },
        { aspect: 'Contoh', left: '本[ほん]を読[よ]む。', right: '本[ほん]を読[よ]みます。' }
      ],
      note: 'Artinya sama — yang berubah hanya tingkat kesopanan dan fungsi sebagai bahan baku.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べまする', right: '食[た]べる', reason: 'Buang ます dulu, baru tambah る. Jangan menumpuk keduanya.' },
        { wrong: '書[か]きる', right: '書[か]く', reason: 'V1 tidak memakai る. Akhiran masu stem berubah ke baris-u: き → く.' },
        { wrong: '来[き]ます → 来[き]る', right: '来[き]ます → 来[く]る', reason: '来[く]る tidak beraturan: き berubah menjadi く, bukan sekadar tambah る.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vる = bentuk kamus: V1 ubah baris-i ke baris-u, V2 tambah る, V3 hafalkan する / 来[く]る.',
        'Bentuk kamus dipakai antar teman dekat dan sebagai bahan baku Vない (G069), Vた (G073), dan Vる前[まえ]に (G071).',
        'Kepada guru atau orang yang dihormati, tetap pakai Vます.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kepada teman dekatmu: besok kamu pergi ke Kyoto dan menonton film.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia tidak mengubah kata kerja untuk kesopanan: “membaca” tetap “membaca”. Bahasa Jepang mengubah ujungnya: 読[よ]みます (sopan) menjadi 読[よ]む (kamus). Bentuk kamus juga menjadi titik awal semua bentuk plain lain di U11.',
  meaning: 'Bentuk kamus adalah bentuk yang tercantum di kamus Jepang. Cara membuatnya selalu berangkat dari bentuk ます yang sudah kamu kuasai: V1 mengubah akhiran masu stem dari baris-i ke baris-u (書[か]きます → 書[か]く, 飲[の]みます → 飲[の]む), V2 membuang ます lalu menambah る (食[た]べます → 食[た]べる), dan V3 dihafalkan (します → する, 来[き]ます → 来[く]る).\n\nBentuk kamus punya dua fungsi. Pertama, ia dipakai dalam percakapan kasual antar teman dekat, menggantikan ます. Kedua — dan ini alasan ia diajarkan di U11 — ia adalah bahan baku: Vない (G069) dan Vた (G073) diturunkan dari bentuk kamus, dan pola Vる前[まえ]に (G071) menempel langsung pada bentuk kamus.\n\nJangan menghafal bentuk kamus sebagai daftar kata baru. Kenali polanya dari bentuk ます: kalau kamu tahu ます-nya dan kelompoknya, kamusnya bisa diturunkan. Satu-satunya yang wajib dihafal di luar pola adalah V3 dan perubahan bunyi khusus V1 seperti 買[か]います → 買[か]う (い → う).',
  visual: { kind: 'formation', caption: 'Dari ます ke bentuk kamus: ubah ujungnya, bukan menambah る di belakang ます.', items: [
    { label: 'Bentuk sopan awal', form: '食[た]べます', description: 'Makan, disampaikan dengan sopan.' },
    { label: 'Masu stem', form: '食[た]べ', description: 'Buang ます.' },
    { label: 'Bentuk kamus', form: '食[た]べる', description: 'Tambah る — bentuk dasar V2.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu berbicara kasual atau sopan.',
    'Tentukan kelompok kata kerjanya: V1, V2, atau V3.',
    'Ubah bentuk ます sesuai kelompoknya.',
    'Periksa: tidak ada ます yang tertinggal, dan lawan bicara memang teman dekat.'
  ], borderline: { situation: 'Teman dekat bertanya apa yang kamu lakukan besok. Kamu menjawab dengan bentuk sopan.', choice: '明日[あした]、本[ほん]を読[よ]む。', reason: 'Antar teman dekat, bentuk kamus terdengar alami. 本[ほん]を読[よ]みます juga benar, tetapi terlalu formal untuk percakapan santai ini.' } },
  comparison: { title: 'Bentuk kamus dan bentuk sopan', leftLabel: '本[ほん]を読[よ]む。', rightLabel: '本[ほん]を読[よ]みます。', rows: [
    { aspect: 'Isi utama', left: 'Membaca buku.', right: 'Membaca buku.' },
    { aspect: 'Tingkat kesopanan', left: 'Kasual — antar teman dekat.', right: 'Sopan — untuk umum.' },
    { aspect: 'Fungsi lain', left: 'Bahan baku bentuk plain (G069, G073).', right: 'Bentuk dasar yang dipakai sejak U04.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu bercerita kepada teman dekat tentang kebiasaan pagimu.', ja: '毎朝[まいあさ]、コーヒーを飲[の]む。', translation: 'Setiap pagi, saya minum kopi.', note: '飲[の]みます → 飲[の]む (V1: み → む). Kalimat kasual antar teman.' },
    { kind: 'dialogue', context: 'Teman dekat menanyakan rencanamu besok.', ja: 'A：明日[あした]、何[なに]をする？\nB：京都[きょうと]へ行[い]く。', translation: 'A: Besok kamu melakukan apa?\nB: Saya pergi ke Kyoto.', note: 'Pertanyaan dan jawaban kasual memakai bentuk kamus: する dan 行[い]く.' },
    { kind: 'reading', context: 'Kamu menulis tiga kegiatan hari Minggu dengan gaya kasual.', ja: '日曜日[にちようび]、公園[こうえん]へ行[い]く。友達[ともだち]と話[はな]す。映画[えいが]を見[み]る。', translation: 'Hari Minggu, saya pergi ke taman. Berbincang dengan teman. Menonton film.', note: 'Tiga kata kerja V1 dan V2 dalam bentuk kamus: 行[い]く, 話[はな]す, 見[み]る.' }
  ],
  production: { prompt: 'Katakan kepada teman dekatmu: besok kamu pergi ke Kyoto dan menonton film.', given: ['明日[あした] — besok', '京都[きょうと]へ行[い]きます — pergi ke Kyoto', '映画[えいが]を見[み]ます — menonton film'], rubric: ['Kedua kata kerja memakai bentuk kamus.', '行[い]きます menjadi 行[い]く dan 見[み]ます menjadi 見[み]る.', 'Tujuan memakai へ dan objek memakai を.'], sample: '明日[あした]、京都[きょうと]へ行[い]く。映画[えいが]を見[み]る。', translation: 'Besok, saya pergi ke Kyoto. Menonton film.', note: 'Periksa lawan bicaramu: kalimat ini untuk teman dekat, bukan untuk guru.' },
  questions: [
    { prompt: 'Teman dekat bertanya apa yang kamu lakukan setiap pagi. Kamu minum kopi. Pilih jawaban yang kasual dan benar.', stem: '', options: ['毎朝[まいあさ]、コーヒーを飲[の]みます。', '毎朝[まいあさ]、コーヒーを飲[の]む。', '毎朝[まいあさ]、コーヒーを飲[の]まない。', '毎朝[まいあさ]、コーヒーを飲[の]んだ。'], answer: 1, feedback: ['Gramatikal dan sopan, tetapi terlalu formal untuk teman dekat dalam konteks ini.', 'Tepat. 飲[の]む adalah bentuk kamus dari 飲[の]みます, cocok untuk percakapan kasual.', 'Artinya “tidak minum” — berlawanan dengan maksudmu.', 'Artinya “sudah minum” (lampau) — bukan kebiasaan pagi.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '私[わたし]は日本語[にほんご]を勉強[べんきょう]する。', options: ['Pembicara belajar bahasa Jepang, dengan gaya kasual.', 'Pembicara sudah selesai belajar bahasa Jepang.', 'Pembicara tidak belajar bahasa Jepang.', 'Pembicara meminta pendengar belajar bahasa Jepang.'], answer: 0, feedback: ['Tepat. する adalah bentuk kamus dari します; kalimatnya kasual, bukan lampau atau perintah.', 'Tidak ada penanda lampau pada kalimat ini.', 'Bentuk negatifnya adalah しない, bukan する.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan kepada pendengar.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は毎日[まいにち]、本[ほん]を読[よ]みまする。', options: ['私[わたし]は毎日[まいにち]、本[ほん]を読[よ]みます。', '私[わたし]は毎日[まいにち]、本[ほん]を読[よ]む。', '私[わたし]は毎日[まいにち]、本[ほん]を読[よ]まない。', '私[わたし]は毎日[まいにち]、本[ほん]を読[よ]んだ。'], answer: 1, feedback: ['Kalimat ini sopan dan benar, tetapi soal meminta bentuk kamus, bukan bentuk ます.', 'Tepat. 読[よ]みます menjadi 読[よ]む; ます harus dibuang, bukan ditambah る di belakangnya.', 'Artinya “tidak membaca” — maknanya berubah.', 'Artinya “sudah membaca” — waktunya berubah menjadi lampau.'] },
    { prompt: 'Lengkapi kalimat kasual berikut.', stem: '明日[あした]、友達[ともだち]と映画[えいが]を＿＿。', options: ['見[み]ます', '見[み]る', '見[み]ない', '見[み]た'], answer: 1, feedback: ['Bentuk sopan; kalimat ini kasual, antar teman.', 'Tepat. 見[み]ます menjadi 見[み]る dalam bentuk kamus.', 'Artinya “tidak menonton” — berlawanan dengan rencana.', 'Bentuk lampau; rencana besok memakai bentuk non-lampau.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べ → 食[た]べる。', note: 'Buang ます, tambah る untuk V2.' }], rows: [
    { base: '書[か]きます', formed: '書[か]く。', note: 'V1: き → く.' },
    { base: '話[はな]します', formed: '話[はな]す。', note: 'V1: し → す.' },
    { base: '見[み]ます', formed: '見[み]る。', note: 'V2: tambah る.' },
    { base: 'します', formed: 'する。', note: 'V3: tidak beraturan.' }
  ], note: 'Mulai dari bentuk ます yang benar; V1 mengubah akhiran masu stem ke baris-u, V2 menambah る, V3 dihafalkan.' },
  mistakes: [
    { wrong: '食[た]べまする', right: '食[た]べる', reason: 'Buang ます dulu sebelum menambah る.' },
    { wrong: '来[き]ます → 来[き]る', right: '来[き]ます → 来[く]る', reason: '来[く]る tidak beraturan: き menjadi く.' }
  ]
};
