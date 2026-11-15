export default {
  id: 'G073',
  title: 'Bentuk plain lampau: Vた',
  heading: 'Vた — “sudah...” dalam bentuk plain.',
  definition: 'Bahasa Indonesia menandai lampau dengan kata “sudah” tanpa mengubah kata kerja. Bahasa Jepang mengubah ujung kata kerjanya: bentuk plain lampau Vた. Ia pasangan kasual dari Vました, dan pembentukannya memakai perubahan bunyi yang sama polanya dengan yang dipakai lagi di G075.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '書[か]く → 書[か]いた', label: 'V1 · BUNYI BERUBAH + た', note: 'く → いた; tiap akhiran punya pasangannya' },
      { form: '食[た]べる → 食[た]べた', label: 'V2 · る → た', note: 'Buang る, tambah た' },
      { form: 'した / 来[き]た', label: 'V3 · TIDAK BERATURAN', note: 'する → した, 来[く]る → 来[き]た' }
    ],
    caption: '書[か]いた — “sudah menulis” dalam bentuk plain. Lawan kasualnya Vました, lawan non-lampau-nya Vる (G068).',
    example: { ja: '昨日[きのう]、私[わたし]は映画[えいが]を見[み]た。', translation: 'Kemarin, saya menonton film. (gaya kasual, antar teman)' }
  },
  verbPages: {
    formation: {
      heading: 'Dari bentuk kamus ke Vた.', pattern: 'V1: akhiran kamus berubah bunyi ＋ た · V2: buang る ＋ た · V3: した / 来[き]た',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]く', result: '書[か]いた' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べる', result: '食[た]べた' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'する / 来[く]る', result: 'した / 来[き]た' }
      ],
      variants: [
        { use: 'V1: す → した', ja: '話[はな]す → 話[はな]した。', translation: 'Sudah berbicara.' },
        { use: 'V1: つ・う・る → った', ja: '立[た]つ → 立[た]った。会[あ]う → 会[あ]った。取[と]る → 取[と]った。', translation: 'Sudah berdiri, sudah bertemu, sudah mengambil.' },
        { use: 'V1: ぬ・ぶ・む → んだ', ja: '読[よ]む → 読[よ]んだ。遊[あそ]ぶ → 遊[あそ]んだ。', translation: 'Sudah membaca, sudah bermain.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan た pada bentuk kamus tanpa mengubah bunyinya (× 行[い]くた) dan jangan lupa pengecualian 行[い]く → 行[い]った (bukan 行[い]いた). Daftar lengkap perubahan bunyi V1: く → いた, ぐ → いだ, す → した, つ・う・る → った, ぬ・ぶ・む → んだ.'
    },
    examples: {
      heading: 'Tiga situasi lampau.',
      sentence: { label: '1 · Kalimat tunggal — kemarin', ja: '昨日[きのう]、私[わたし]は本[ほん]を読[よ]んだ。', translation: 'Kemarin, saya membaca buku.' },
      dialogue: {
        label: '2 · Dialog — antar teman',
        turns: [
          { ja: 'A：昨日[きのう]、何[なに]をした？', translation: 'Kemarin, kamu melakukan apa?' },
          { ja: 'B：映画[えいが]を見[み]た。', translation: 'Saya menonton film.' }
        ],
        note: 'Pertanyaan kasual tentang lampau memakai した; jawabannya memakai Vた.'
      },
      reading: { label: '3 · Bacaan singkat — hari Minggu lalu', ja: '日曜日[にちようび]、公園[こうえん]へ行[い]った。友達[ともだち]と話[はな]した。写真[しゃしん]を撮[と]った。', translation: 'Hari Minggu, saya pergi ke taman. Berbincang dengan teman. Mengambil foto.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kata kerjanya dan kelompoknya: V1, V2, atau V3.',
        'V1: ubah akhiran kamus sesuai pasangannya (く → いた, む → んだ, る → った).',
        'V2: buang る, tambah た. V3: hafalkan した dan 来[き]た.',
        'Periksa lawan bicara: teman dekat → Vた boleh; guru atau orang yang dihormati → pakai Vました.'
      ],
      borderlineTitle: 'Kasus batas: 行[い]く yang tidak mengikuti pola',
      borderline: '行[い]く berakhiran く, jadi menurut pola seharusnya menjadi 行[い]いた — tetapi bentuk yang benar adalah 行[い]った. Ini satu-satunya pengecualian く di N5. Hafalkan sebagai satu kata: 行[い]く → 行[い]った, dan ingat pola bunyi yang sama akan muncul lagi di G075.'
    },
    comparison: {
      heading: 'Vた vs Vました — sama-sama lampau, beda sopan santun.', leftLabel: 'Vた (plain)', rightLabel: 'Vました (sopan)',
      rows: [
        { aspect: 'Kesan', left: 'Kasual, antar teman dekat', right: 'Sopan, untuk umum' },
        { aspect: 'Dibuat dari', left: 'Bentuk kamus + perubahan bunyi + た', right: 'Masu stem + ました' },
        { aspect: 'Contoh', left: '本[ほん]を読[よ]んだ。', right: '本[ほん]を読[よ]みました。' }
      ],
      note: 'Artinya sama. Vた juga menjadi bahan baku pola lain, misalnya VたりVたりする (G078) dan Vたとき (G079).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '行[い]く → 行[い]いた', right: '行[い]く → 行[い]った', reason: '行[い]く adalah pengecualian: く → った, bukan いた.' },
        { wrong: '食[た]べる → 食[た]べるた', right: '食[た]べる → 食[た]べた', reason: 'V2 membuang る dulu, baru tambah た.' },
        { wrong: '書[か]く → 書[か]くた', right: '書[か]く → 書[か]いた', reason: 'V1 mengubah bunyi akhiran: く → いた, bukan sekadar tambah た.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vた = bentuk plain lampau: V1 ubah bunyi + た, V2 buang る + た, V3 hafalkan した / 来[き]た.',
        'Pasangan sopannya Vました; pasangan non-lampau-nya Vる (G068).',
        'Ingat pengecualian 行[い]く → 行[い]った dan pasangan bunyi ぐ → いだ.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kepada teman dekatmu: kemarin kamu pergi ke taman dan mengambil foto.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menandai lampau dengan “sudah” tanpa mengubah kata kerja. Bahasa Jepang mengubah ujungnya: 読[よ]みました (sopan) atau 読[よ]んだ (plain). Perubahan bunyi V1 — む menjadi んだ, く menjadi いた — tidak ada padanannya dalam bahasa Indonesia, jadi hafalkan per pasangan akhiran.',
  meaning: 'Vた menyatakan kejadian lampau dengan gaya kasual. Pembentukannya berangkat dari bentuk kamus (G068): V2 paling mudah — buang る, tambah た (食[た]べる → 食[た]べた, 見[み]る → 見[み]た). V3 dihafalkan (する → した, 来[く]る → 来[き]た). Bagian tersulit adalah V1, yang mengubah bunyi akhirannya.\n\nPasangan perubahan bunyi V1 ada lima: く → いた (書[か]く → 書[か]いた), ぐ → いだ (泳[およ]ぐ → 泳[およ]いだ), す → した (話[はな]す → 話[はな]した), つ・う・る → った (立[た]つ → 立[た]った, 会[あ]う → 会[あ]った, 取[と]る → 取[と]った), dan ぬ・ぶ・む → んだ (読[よ]む → 読[よ]んだ, 遊[あそ]ぶ → 遊[あそ]んだ). Satu pengecualian: 行[い]く → 行[い]った.\n\nVた adalah pasangan kasual dari Vました (U10): maknanya identik, yang membedakan hanya lawan bicara. Selain itu Vた adalah bahan baku pola U12 — VたりVたりする (G078) memakai bentuk た, dan Vたとき (G079) memakai bentuk た untuk menandai “ketika sudah...”.',
  visual: { kind: 'formation', caption: 'Dari bentuk kamus ke Vた: ubah bunyinya, lalu tambah た.', items: [
    { label: 'Bentuk kamus', form: '読[よ]む', description: 'Membaca (G068).' },
    { label: 'Bunyi berubah', form: '読[よ]ん', description: 'む → ん (pasangan んだ).' },
    { label: 'Bentuk plain lampau', form: '読[よ]んだ', description: 'Sudah membaca, gaya kasual.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kejadian itu sudah lampau.',
    'Tentukan kelompok kata kerjanya dan bentuk kamusnya (G068).',
    'Ubah bunyi akhiran sesuai pasangannya (V1) atau buang る (V2), lalu tambah た.',
    'Periksa lawan bicara: teman dekat → Vた; guru → Vました.'
  ], borderline: { situation: 'Teman dekat bertanya apa yang kamu lakukan kemarin. Kamu pergi ke taman.', choice: '昨日[きのう]、公園[こうえん]へ行[い]った。', reason: 'Bentuk lampau kasual yang benar untuk 行[い]く adalah 行[い]った, bukan 行[い]いた. Pengecualian ini wajib dihafal.' } },
  comparison: { title: 'Lampau kasual atau sopan', leftLabel: '本[ほん]を読[よ]んだ。', rightLabel: '本[ほん]を読[よ]みました。', rows: [
    { aspect: 'Isi utama', left: 'Sudah membaca buku.', right: 'Sudah membaca buku.' },
    { aspect: 'Tingkat kesopanan', left: 'Kasual — antar teman dekat.', right: 'Sopan — untuk umum.' },
    { aspect: 'Dibuat dari', left: 'Bentuk kamus 読[よ]む + んだ.', right: 'Masu stem 読[よ]み + ました.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu bercerita kepada teman dekat tentang kegiatanmu kemarin.', ja: '昨日[きのう]、私[わたし]は本[ほん]を読[よ]んだ。', translation: 'Kemarin, saya membaca buku.', note: '読[よ]む → 読[よ]んだ (V1: む → んだ). Kalimat kasual antar teman.' },
    { kind: 'dialogue', context: 'Teman dekat menanyakan kegiatanmu kemarin.', ja: 'A：昨日[きのう]、何[なに]をした？\nB：映画[えいが]を見[み]た。', translation: 'A: Kemarin, kamu melakukan apa?\nB: Saya menonton film.', note: 'Pertanyaan kasual memakai した; jawaban memakai Vた: 見[み]た.' },
    { kind: 'reading', context: 'Kamu menulis tiga kegiatan hari Minggu lalu dengan gaya kasual.', ja: '日曜日[にちようび]、公園[こうえん]へ行[い]った。友達[ともだち]と話[はな]した。写真[しゃしん]を撮[と]った。', translation: 'Hari Minggu, saya pergi ke taman. Berbincang dengan teman. Mengambil foto.', note: 'Tiga Vた: 行[い]った (pengecualian), 話[はな]した (す → した), 撮[と]った (る → った).' }
  ],
  production: { prompt: 'Katakan kepada teman dekatmu: kemarin kamu pergi ke taman dan mengambil foto.', given: ['昨日[きのう] — kemarin', '公園[こうえん]へ行[い]きます — pergi ke taman', '写真[しゃしん]を撮[と]ります — mengambil foto'], rubric: ['Kedua kata kerja memakai Vた.', '行[い]きます menjadi 行[い]った (pengecualian) dan 撮[と]ります menjadi 撮[と]った.', 'Tujuan memakai へ dan objek memakai を.'], sample: '昨日[きのう]、公園[こうえん]へ行[い]った。写真[しゃしん]を撮[と]った。', translation: 'Kemarin, saya pergi ke taman. Saya mengambil foto.', note: 'Periksa lawan bicaramu: kalimat ini untuk teman dekat, bukan untuk guru.' },
  questions: [
    { prompt: 'Teman dekat bertanya apa yang kamu lakukan kemarin. Kamu menonton film. Pilih jawaban yang kasual dan benar.', stem: '', options: ['昨日[きのう]、映画[えいが]を見[み]ました。', '昨日[きのう]、映画[えいが]を見[み]る。', '昨日[きのう]、映画[えいが]を見[み]た。', '昨日[きのう]、映画[えいが]を見[み]ない。'], answer: 2, feedback: ['Artinya benar, tetapi bentuk sopan; konteks ini kasual antar teman.', 'Bentuk non-lampau; kemarin membutuhkan bentuk lampau.', 'Tepat. 見[み]た adalah Vた dari 見[み]る, cocok untuk cerita lampau yang kasual.', 'Bentuk negatif non-lampau; bukan cerita lampau.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '昨日[きのう]、私[わたし]は公園[こうえん]へ行[い]った。', options: ['Pembicara akan pergi ke taman besok.', 'Pembicara pergi ke taman kemarin, dengan gaya kasual.', 'Pembicara tidak pergi ke taman.', 'Pembicara meminta pendengar pergi ke taman.'], answer: 1, feedback: ['行[い]った adalah bentuk lampau; bukan rencana.', 'Tepat. 行[い]った = sudah pergi, dan bentuk plain menandakan gaya kasual.', 'Tidak ada penanda negatif pada kalimat ini.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan kepada pendengar.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '昨日[きのう]、私[わたし]は学校[がっこう]へ行[い]いた。', options: ['昨日[きのう]、私[わたし]は学校[がっこう]へ行[い]った。', '昨日[きのう]、私[わたし]は学校[がっこう]へ行[い]く。', '昨日[きのう]、私[わたし]は学校[がっこう]へ行[い]かない。', '昨日[きのう]、私[わたし]は学校[がっこう]へ行[い]きました。'], answer: 0, feedback: ['Tepat. 行[い]く adalah pengecualian: bentuk lampau-nya 行[い]った.', 'Bentuk non-lampau; kemarin membutuhkan bentuk lampau.', 'Bentuk negatif non-lampau; maknanya berubah.', 'Artinya benar, tetapi bentuk sopan; kalimat asal memakai gaya kasual.'] },
    { prompt: 'Lengkapi kalimat kasual tentang kemarin.', stem: '昨日[きのう]、本[ほん]を＿＿。', options: ['読[よ]みます', '読[よ]む', '読[よ]まない', '読[よ]んだ'], answer: 3, feedback: ['Bentuk sopan non-lampau; kemarin membutuhkan Vた.', 'Bentuk kamus non-lampau; kemarin membutuhkan Vた.', 'Bentuk negatif non-lampau; bukan cerita lampau.', 'Tepat. 読[よ]む → 読[よ]んだ (む → んだ).'] }
  ],
  formation: { steps: [{ from: '読[よ]む', to: '読[よ]ん → 読[よ]んだ。', note: 'Ubah bunyi む menjadi ん, lalu tambah だ.' }], rows: [
    { base: '書[か]きます', formed: '書[か]いた。', note: 'V1: く → いた.' },
    { base: '話[はな]します', formed: '話[はな]した。', note: 'V1: す → した.' },
    { base: '食[た]べます', formed: '食[た]べた。', note: 'V2: buang る + た.' },
    { base: '行[い]きます', formed: '行[い]った。', note: 'V1 pengecualian: く → った.' }
  ], note: 'Berangkat dari bentuk kamus (G068). Hafalkan lima pasangan bunyi V1 dan pengecualian 行[い]く.' },
  mistakes: [
    { wrong: '行[い]く → 行[い]いた', right: '行[い]く → 行[い]った', reason: '行[い]く adalah pengecualian: く → った, bukan いた.' },
    { wrong: '食[た]べる → 食[た]べるた', right: '食[た]べる → 食[た]べた', reason: 'V2 membuang る dulu, baru tambah た.' }
  ]
};
