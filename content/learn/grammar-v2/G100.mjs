export default {
  id: 'G100',
  title: 'Suka melakukan dengan Vるのが好[す]き',
  heading: '“Suka...” — menyukai suatu kegiatan.',
  definition: 'Untuk menyukai kegiatan, kata kerja harus diubah dulu menjadi kata benda. Caranya: bentuk kamus kata kerja + の + が好[す]きです. の di sini membungkus kata kerja menjadi “hal melakukan...”, lalu が menandai hal itu sebagai yang disukai.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '歌[うた]う', label: 'BENTUK KAMUS', note: '歌[うた]います → 歌[うた]う' },
      { form: 'の', label: 'PEMBUNGKUS', note: 'mengubah kata kerja menjadi kata benda' },
      { form: 'が好[す]きです', label: 'SUKA', note: 'hal itu disukai' }
    ],
    caption: '歌[うた]うのが好[す]きです。 — “Saya suka bernyanyi.”',
    example: { ja: '私[わたし]は泳[およ]ぐのが好[す]きです。', translation: 'Saya suka berenang. Kegiatan berenang dibungkus の menjadi “hal berenang”.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk kamus, tambah の, lalu が好[す]きです.', pattern: 'V-kamus ＋ のが好[す]きです',
      groups: [
        { group: 'V1 (godan)', verb: '歌[うた]います', stem: '歌[うた]う', result: '歌[うた]うのが好[す]きです' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べる', result: '食[た]べるのが好[す]きです' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'する / 来[く]る', result: 'するのが好[す]きです / 来[く]るのが好[す]きです' }
      ],
      variants: [
        { use: 'Negatif', ja: '私[わたし]は走[はし]るのが好[す]きではありません。', translation: 'Saya tidak suka berlari.' },
        { use: 'Sangat suka', ja: '私[わたし]は映画[えいが]を見[み]るのが大好[だいす]きです。', translation: 'Saya sangat suka menonton film.' },
        { use: 'Tanya', ja: '何[なに]をするのが好[す]きですか。', translation: 'Kamu suka melakukan apa?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempel が好[す]き langsung pada bentuk ます. 歌[うた]いますが好[す]きです salah — harus bentuk kamus + の. Dan jangan tertukar dengan ほしい (G105): ほしい untuk benda yang diinginkan (“ingin mobil”), sedangkan のが好[す]き untuk kegiatan yang disukai (“suka bernyanyi”).'
    },
    examples: {
      heading: 'Tiga situasi kesukaan.',
      sentence: { label: '1 · Kalimat tunggal — hobi', ja: '私[わたし]は本[ほん]を読[よ]むのが好[す]きです。', translation: 'Saya suka membaca buku.' },
      dialogue: {
        label: '2 · Dialog — bertanya hobi',
        turns: [
          { ja: 'A：何[なに]をするのが好[す]きですか。', translation: 'Kamu suka melakukan apa?' },
          { ja: 'B：写真[しゃしん]を撮[と]るのが好[す]きです。', translation: 'Saya suka mengambil foto.' }
        ],
        note: 'Pertanyaan hobi memakai 何[なに]をするのが好[す]きですか; jawabannya mengganti する dengan kata kerja kegiatan yang disukai.'
      },
      reading: { label: '3 · Bacaan singkat — hobi saya', ja: '私[わたし]の趣味[しゅみ]は音楽[おんがく]です。歌[うた]うのが好[す]きです。ギターを弾[ひ]くのも好[す]きです。毎週[まいしゅう]、友達[ともだち]と歌[うた]っています。', translation: 'Hobi saya adalah musik. Saya suka bernyanyi. Saya juga suka bermain gitar. Setiap minggu saya bernyanyi bersama teman.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah yang disukai itu kegiatan (ada kata kerjanya)? Kalau benda → Nが好[す]きです, tanpa の.',
        'Ubah kata kerja ke bentuk kamus.',
        'Tambahkan の, lalu が好[す]きです.',
        'Periksa: の wajib ada — tanpa の, kata kerja tidak bisa menjadi subjek yang disukai.'
      ],
      borderlineTitle: 'Kasus batas: suka kegiatan vs suka benda',
      borderline: '映画[えいが]を見[み]るのが好[す]きです (suka menonton film) vs 映画[えいが]が好[す]きです (suka film). Keduanya benar, tetapi maknanya beda: yang pertama menyukai kegiatannya, yang kedua menyukai bendanya. Kalau yang disukai adalah perbuatannya — menonton, membaca, berenang — pakai Vるのが好[す]きです.'
    },
    comparison: {
      heading: 'Vるのが好[す]き vs Nが好[す]き — kegiatan vs benda.', leftLabel: '泳[およ]ぐのが好[す]きです。', rightLabel: '水[みず]が好[す]きです。',
      rows: [
        { aspect: 'Yang disukai', left: 'Kegiatan (berenang)', right: 'Benda (air)' },
        { aspect: 'Bentuk', left: 'Bentuk kamus ＋ の ＋ が好[す]きです', right: 'Kata benda ＋ が好[す]きです' },
        { aspect: 'Tanpa の', left: 'Salah — kata kerja tidak bisa langsung memakai が', right: 'Tidak butuh の — bendanya sudah kata benda' }
      ],
      note: 'Pasangan dekat lainnya adalah ほしい (G105): 車[くるま]がほしいです berarti “ingin mobil” — keinginan memiliki benda, bukan kesukaan. Suka kegiatan → のが好[す]き; ingin benda → Nがほしい.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '歌[うた]いますが好[す]きです。', right: '歌[うた]うのが好[す]きです。', reason: 'が好[す]き tidak menempel pada bentuk ます — pakai bentuk kamus + の.' },
        { wrong: '歌[うた]うが好[す]きです。', right: '歌[うた]うのが好[す]きです。', reason: 'Tanpa の, kata kerja tidak bisa menjadi hal yang disukai — の wajib ada.' },
        { wrong: '車[くるま]を買[か]うのがほしいです。', right: '車[くるま]がほしいです。', reason: 'ほしい menempel pada kata benda, bukan pada kata kerja yang dibungkus の (G105).' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vるのが好[す]き = suka melakukan: bentuk kamus ＋ の ＋ が好[す]きです.',
        'の wajib ada — ia mengubah kata kerja menjadi “hal melakukan...”.',
        'Benda yang disukai tidak pakai の: Nが好[す]きです. Ingin benda: Nがほしい (G105).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan satu kegiatan yang kamu sukai.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “suka” yang sama untuk benda dan kegiatan: “Saya suka berenang” dan “Saya suka air”. Bahasa Jepang membedakannya: kegiatan harus dibungkus の dulu (泳[およ]ぐのが好[す]きです), sedangkan benda langsung memakai が (水[みず]が好[す]きです).',
  meaning: 'のが好[す]き dipakai untuk menyatakan kesukaan terhadap suatu kegiatan. Kata kerja tidak bisa langsung menjadi subjek kalimat, jadi ia dibungkus の menjadi kata benda: 歌[うた]う (“bernyanyi”) menjadi 歌[うた]うの (“hal bernyanyi”), lalu が menandai hal itu sebagai yang disukai. Inilah yang disebut nominalisasi — mengubah kata kerja menjadi kata benda.\n\nBentuk kata kerja yang dipakai adalah bentuk kamus: 歌[うた]います menjadi 歌[うた]う, 食[た]べます menjadi 食[た]べる, します menjadi する. Jangan memakai bentuk ます, dan jangan lupa の — keduanya kesalahan yang paling sering muncul.\n\nBedakan dengan dua pola tetangga. Nが好[す]きです untuk benda: 本[ほん]が好[す]きです (“suka buku”). Nがほしいです (G105) untuk keinginan memiliki benda: 車[くるま]がほしいです (“ingin mobil”). Tiga pola ini sering tertukar karena ketiganya memakai が — tetapi yang ditempeli が berbeda: kegiatan yang dibungkus の, benda yang disukai, atau benda yang diinginkan.',
  visual: { kind: 'formation', caption: 'Bungkus kata kerja dengan の, baru ia bisa disukai.', items: [
    { label: 'BENTUK KAMUS', form: '歌[うた]う', description: 'bernyanyi — dari 歌[うた]います' },
    { label: 'PEMBUNGKUS の', form: '歌[うた]うの', description: '“hal bernyanyi” — sekarang kata benda' },
    { label: 'SUKA', form: '歌[うた]うのが好[す]きです', description: 'saya suka bernyanyi' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah yang disukai itu kegiatan?',
    'Ubah kata kerjanya ke bentuk kamus.',
    'Tambahkan の, lalu が好[す]きです.',
    'Periksa: kalau yang disukai benda, buang の (Nが好[す]きです).'
  ], borderline: { situation: 'Teman bertanya hobimu. Kamu suka menonton film — kegiatannya, bukan sekadar bendanya.', choice: '映画[えいが]を見[み]るのが好[す]きです。', reason: 'Yang disukai adalah kegiatan menonton — kata kerja 見[み]る dibungkus の. 映画[えいが]が好[す]きです hanya berarti “suka film” sebagai benda.' } },
  comparison: { title: 'Suka kegiatan vs suka benda', leftLabel: '本[ほん]を読[よ]むのが好[す]きです。', rightLabel: '本[ほん]が好[す]きです。', rows: [
    { aspect: 'Isi utama', left: 'Suka membaca buku (kegiatan).', right: 'Suka buku (benda).' },
    { aspect: 'Bentuk', left: 'Bentuk kamus ＋ の ＋ が好[す]きです.', right: 'Kata benda ＋ が好[す]きです.' },
    { aspect: 'Tanpa の', left: 'Salah — kata kerja butuh の.', right: 'Tidak butuh の.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan hobimu kepada teman baru.', ja: '私[わたし]は泳[およ]ぐのが好[す]きです。', translation: 'Saya suka berenang.', note: '泳[およ]ぐのが好[す]きです: bentuk kamus 泳[およ]ぐ + の + が好[す]きです.' },
    { kind: 'dialogue', context: 'Teman bertanya apa hobimu.', ja: 'A：何[なに]をするのが好[す]きですか。\nB：映画[えいが]を見[み]るのが好[す]きです。', translation: 'A: Kamu suka melakukan apa?\nB: Saya suka menonton film.', note: 'Jawaban mengganti する dengan 見[み]る — kata kerja kegiatan yang disukai.' },
    { kind: 'reading', context: 'Kamu menulis tiga hal yang kamu sukai.', ja: '私[わたし]は歌[うた]うのが好[す]きです。踊[おど]るのも好[す]きです。本[ほん]を読[よ]むのも好[す]きです。', translation: 'Saya suka bernyanyi. Saya juga suka menari. Saya juga suka membaca buku.', note: 'Tiga kegiatan, semuanya memakai Vるのが好[す]きです — の kedua dan ketiga boleh diganti も.' }
  ],
  production: { prompt: 'Teman bertanya hobimu. Jawab dengan satu kegiatan yang kamu sukai.', given: ['歌[うた]います — bernyanyi', '泳[およ]ぎます — berenang', '本[ほん]を読[よ]みます — membaca buku'], rubric: ['Kata kerja memakai bentuk kamus + の.', 'が好[す]きです menutup kalimat.', 'Kegiatan yang dipilih adalah kegiatan, bukan benda.'], sample: '私[わたし]は歌[うた]うのが好[す]きです。', translation: 'Saya suka bernyanyi.', note: 'Jangan memakai bentuk ます — harus bentuk kamus + の.' },
  questions: [
    { prompt: 'Teman bertanya hobimu. Kamu suka berenang. Pilih jawabanmu.', stem: '', options: ['私[わたし]は泳[およ]ぎますが好[す]きです。', '私[わたし]は泳[およ]ぐのが好[す]きです。', '私[わたし]は泳[およ]ぐが好[す]きです。', '私[わたし]は水[みず]がほしいです。'], answer: 1, feedback: ['が好[す]き tidak menempel pada bentuk ます — pakai bentuk kamus + の.', 'Tepat. 泳[およ]ぐのが好[す]きです: bentuk kamus + の + が好[す]きです.', 'Tanpa の, kata kerja tidak bisa menjadi hal yang disukai.', 'ほしい berarti “ingin (memiliki)” — bukan “suka melakukan” (G105).'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '私[わたし]は本[ほん]を読[よ]むのが好[す]きです。', options: ['Pembicara suka buku sebagai benda.', 'Pembicara suka kegiatan membaca buku.', 'Pembicara ingin membeli buku.', 'Pembicara sedang membaca buku sekarang.'], answer: 1, feedback: ['Itu 本[ほん]が好[す]きです — tanpa kata kerja.', 'Tepat. のが好[す]き menandai kesukaan terhadap kegiatan membaca.', 'Keinginan membeli memakai たい atau ほしい — bukan のが好[す]き.', '“Sedang membaca” memakai ています (G096).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は歌[うた]いますのが好[す]きです。', options: ['私[わたし]は歌[うた]うのが好[す]きです。', '私[わたし]は歌[うた]うが好[す]きです。', '私[わたし]は歌[うた]いますが好[す]きです。', '私[わたし]は歌[うた]うのがほしいです。'], answer: 0, feedback: ['Tepat. Bentuk kamus 歌[うた]う + の + が好[す]きです.', 'Tanpa の, kata kerja tidak bisa menjadi hal yang disukai.', 'が好[す]き tidak menempel pada bentuk ます.', 'ほしい untuk benda yang diinginkan — bukan untuk kegiatan yang disukai.'] },
    { prompt: 'Lengkapi pertanyaan tentang hobi lawan bicara.', stem: '何[なに]をするのが＿＿か。', options: ['好[す]きです', 'ほしいです', 'たいです', 'しています'], answer: 0, feedback: ['Tepat. 何[なに]をするのが好[す]きですか menanyakan kegiatan yang disukai.', 'ほしい menanyakan benda yang diinginkan — bukan kegiatan yang disukai.', 'たい menanyakan keinginan melakukan — bukan kesukaan.', 'しています menanyakan kegiatan yang sedang/rutin dilakukan — bukan kesukaan.'] }
  ],
  formation: { steps: [{ from: '歌[うた]います', to: '歌[うた]う → 歌[うた]うのが好[す]きです。', note: 'Ubah ke bentuk kamus, tambah の, lalu が好[す]きです.' }], rows: [
    { base: '読[よ]みます', formed: '読[よ]むのが好[す]きです。', note: 'Bentuk kamusnya 読[よ]む.' },
    { base: '食[た]べます', formed: '食[た]べるのが好[す]きです。', note: 'Bentuk kamusnya 食[た]べる.' },
    { base: 'します', formed: 'するのが好[す]きです。', note: 'Bentuk kamusnya する.' },
    { base: '来[き]ます', formed: '来[く]るのが好[す]きです。', note: 'Bentuk kamusnya 来[く]る.' }
  ], note: 'Selalu bentuk kamus + の. Bentuk ます dan bentuk te tidak bisa dibungkus の di pola ini.' },
  mistakes: [
    { wrong: '歌[うた]いますが好[す]きです。', right: '歌[うた]うのが好[す]きです。', reason: 'が好[す]き tidak menempel pada bentuk ます — pakai bentuk kamus + の.' },
    { wrong: '歌[うた]うが好[す]きです。', right: '歌[うた]うのが好[す]きです。', reason: 'Tanpa の, kata kerja tidak bisa menjadi hal yang disukai.' }
  ]
};
