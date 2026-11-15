export default {
  id: 'G019',
  title: 'Menyatakan kegiatan dengan Vます',
  heading: '“Saya (melakukan)...” — kata kerja sopan bentuk nonpast.',
  definition: 'Bahasa Indonesia memakai satu bentuk kata kerja untuk kebiasaan dan rencana: “Saya membaca setiap hari” dan “Saya membaca besok.” Bahasa Jepang memakai satu bentuk yang sama untuk keduanya: Vます. Bentuk inilah fondasi semua perubahan kata kerja sopan di N5.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '読[よ]み', label: 'MASU STEM', note: '読[よ]みます → 読[よ]み（buang ます）' },
      { form: 'ます', label: 'SOPAN NONPAST', note: 'Penutup sopan untuk kebiasaan dan masa depan.' },
      { form: 'か', label: 'TANYA', note: 'ますか menanyakan kebiasaan atau rencana.' }
    ],
    caption: '毎日[まいにち]、本[ほん]を読[よ]みます。— “Setiap hari, saya membaca buku.” Masu stem ＋ ます adalah mesin dasar kata kerja sopan.',
    example: { ja: '明日[あした]、友達[ともだち]に会[あ]います。', translation: 'Besok, saya bertemu teman. Rencana masa depan dengan ます.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel ます.', pattern: 'masu stem ＋ ます',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]き', result: '書[か]きます' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べます' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'します / 来[き]ます' }
      ],
      variants: [
        { use: 'Kebiasaan', ja: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]します。', translation: 'Setiap hari, saya belajar bahasa Jepang.' },
        { use: 'Rencana', ja: '明日[あした]、学校[がっこう]で日本語[にほんご]を勉強[べんきょう]します。', translation: 'Besok, saya belajar bahasa Jepang di sekolah.' },
        { use: 'Tanya', ja: '毎日[まいにち]、テレビを見[み]ますか。', translation: 'Apakah setiap hari kamu menonton TV?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempelkan ます pada bentuk kamus, jangan menggandakan ます (ますます), dan jangan menambahkan です setelah ます — ます sudah lengkap sebagai penutup sopan.'
    },
    examples: {
      heading: 'Tiga situasi kegiatan.',
      sentence: { label: '1 · Kalimat tunggal — kebiasaan pagi', ja: '毎朝[まいあさ]、ご飯[はん]を食[た]べます。', translation: 'Setiap pagi, saya makan nasi.' },
      dialogue: {
        label: '2 · Dialog — bertanya kebiasaan',
        turns: [
          { ja: 'A：毎日[まいにち]、何[なに]をしますか。', translation: 'Setiap hari, kamu melakukan apa?' },
          { ja: 'B：日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya belajar bahasa Jepang.' }
        ],
        note: 'Pertanyaan kebiasaan memakai ますか, dan jawabannya memakai ます yang sama.'
      },
      reading: { label: '3 · Bacaan singkat — pagi saya', ja: '私[わたし]は毎朝[まいあさ]6時[じ]に起[お]きます。朝[あさ]ご飯[はん]を食[た]べます。学校[がっこう]で日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya bangun jam 6 setiap pagi. Makan sarapan. Belajar bahasa Jepang di sekolah.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatannya — kata kerja apa yang dilakukan?',
        'Pastikan bentuk ます-nya benar menurut kelompoknya (V1 / V2 / V3).',
        'Tambahkan keterangan waktu bila perlu: 毎日[まいにち] untuk kebiasaan, 明日[あした] untuk rencana.',
        'Periksa penutup: satu ます saja, tanpa です sesudahnya.'
      ],
      borderlineTitle: 'Kasus batas: kebiasaan atau rencana?',
      borderline: 'ます yang sama dipakai untuk kebiasaan dan rencana — yang membedakan adalah keterangan waktunya. 毎日[まいにち]、勉強[べんきょう]します berarti kebiasaan; 明日[あした]、勉強[べんきょう]します berarti rencana besok. Tanpa keterangan waktu, lawan bicara menebak dari konteks percakapan.'
    },
    comparison: {
      heading: 'Vます vs Vません — melakukan vs tidak melakukan.', leftLabel: '～ます', rightLabel: '～ません (G020)',
      rows: [
        { aspect: 'Makna', left: 'Melakukan kegiatan', right: 'Tidak melakukan kegiatan' },
        { aspect: 'Masu stem', left: 'Sama: 読[よ]み', right: 'Sama: 読[よ]み' },
        { aspect: 'Contoh', left: '本[ほん]を読[よ]みます。', right: '本[ほん]を読[よ]みません。' }
      ],
      note: 'Keduanya berbagi masu stem yang sama — hanya penutupnya yang berbeda. Bentuk lampaunya dipelajari di U10: ました (G061) dan ませんでした (G062).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '本[ほん]を読[よ]みますです。', right: '本[ほん]を読[よ]みます。', reason: 'ます sudah lengkap sebagai penutup sopan. Jangan menambahkan です sesudahnya.' },
        { wrong: 'ご飯[はん]を食[た]みます。', right: 'ご飯[はん]を食[た]べます。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
        { wrong: '本[ほん]を読[よ]みますます。', right: '本[ほん]を読[よ]みます。', reason: 'Satu kalimat hanya punya satu penutup ます. Jangan menggandakannya.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vます = masu stem ＋ ます; kenali kelompok V1 / V2 / V3 dari bentuk ます-nya.',
        'ます dipakai untuk kebiasaan (毎日[まいにち]) dan rencana (明日[あした]).',
        'Negatifnya ません (G020); lampaunya ました (G061) di U10.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan dua kegiatanmu setiap pagi.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia tidak mengubah kata kerja untuk kesopanan: “saya membaca” sama untuk teman dan untuk guru. Bahasa Jepang mengubah penutupnya: bentuk ます adalah versi sopan yang dipakai dalam percakapan umum, dan masu stem-nya menjadi dasar hampir semua bentuk sopan lain di N5.',
  meaning: 'Vます menyatakan kegiatan yang dilakukan sebagai kebiasaan atau rencana. 毎日[まいにち]、本[ほん]を読[よ]みます berarti membaca itu kebiasaan harian; 明日[あした]、友達[ともだち]に会[あ]います berarti bertemu itu rencana besok. Bentuknya sama — keterangan waktulah yang memberi tahu apakah ini kebiasaan atau masa depan.\n\nUntuk membentuknya, kenali dulu kelompok kata kerjanya. Kata kerja V1 (godan) seperti 書[か]きます dan 読[よ]みます, V2 (ichidan) seperti 食[た]べます dan 見[み]ます, serta V3 (tidak beraturan) yaitu します dan 来[き]ます — ketiganya memakai pola yang sama di tingkat sopan: ambil masu stem, yaitu bentuk ます tanpa ます, lalu pakai sebagai dasar. Perbedaan kelompok baru terasa pada bentuk lain; di sini semuanya berakhiran ます.\n\nMasu stem ini bukan sekadar hafalan untuk satu pola. Ia adalah fondasi: negatif ません (G020), ajakan ましょう (G048), undangan ませんか (G049), dan lampau ました (G061) semuanya berangkat dari masu stem yang sama. Menguasai Vます berarti menguasai kunci seluruh kata kerja sopan N5.',
  visual: { kind: 'formation', caption: 'Buang ます, simpan masu stem-nya — dari sanalah semua bentuk sopan dibangun.', items: [
    { label: 'Bentuk sopan awal', form: '読[よ]みます', description: 'Membaca sebagai kegiatan.' },
    { label: 'Masu stem', form: '読[よ]み', description: 'Buang ます, sisanya dipakai ulang.' },
    { label: 'Kegiatan sopan', form: '読[よ]みます', description: 'Masu stem ＋ ます — kebiasaan atau rencana.' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan dan kata kerjanya.',
    'Pastikan bentuk ます-nya benar menurut kelompok V1 / V2 / V3.',
    'Tambahkan keterangan waktu bila perlu: 毎日[まいにち] untuk kebiasaan, 明日[あした] untuk rencana.',
    'Periksa penutup: satu ます saja, tanpa です sesudahnya.'
  ], borderline: { situation: 'Teman bertanya apa yang kamu lakukan besok, dan kamu sudah berencana belajar di sekolah.', choice: '明日[あした]、学校[がっこう]で日本語[にほんご]を勉強[べんきょう]します。', reason: 'ます dengan keterangan waktu 明日[あした] menyatakan rencana masa depan, bukan kebiasaan. Tanpa 明日[あした], kalimat yang sama akan terbaca sebagai kebiasaan.' } },
  comparison: { title: 'Melakukan atau tidak melakukan', leftLabel: '本[ほん]を読[よ]みます。', rightLabel: '本[ほん]を読[よ]みません。', rows: [
    { aspect: 'Makna', left: 'Membaca buku.', right: 'Tidak membaca buku.' },
    { aspect: 'Masu stem', left: '読[よ]み — sama.', right: '読[よ]み — sama.' },
    { aspect: 'Penutup', left: 'ます.', right: 'ません.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kebiasaan pagimu kepada teman.', ja: '毎朝[まいあさ]、ご飯[はん]を食[た]べます。', translation: 'Setiap pagi, saya makan nasi.', note: '毎朝[まいあさ] menandai kebiasaan; ます menutup kalimat dengan sopan.' },
    { kind: 'dialogue', context: 'Teman menanyakan kegiatan harianmu.', ja: 'A：毎日[まいにち]、何[なに]をしますか。\nB：日本語[にほんご]を勉強[べんきょう]します。', translation: 'A: Setiap hari, kamu melakukan apa?\nB: Saya belajar bahasa Jepang.', note: 'Pertanyaan dan jawaban sama-sama memakai ます.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang pagimu.', ja: '私[わたし]は毎朝[まいあさ]6時[じ]に起[お]きます。朝[あさ]ご飯[はん]を食[た]べます。学校[がっこう]で日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya bangun jam 6 setiap pagi. Makan sarapan. Belajar bahasa Jepang di sekolah.', note: 'Tiga kata kerja, tiga masu stem: 起[お]き、食[た]べ、勉強[べんきょう]し.' }
  ],
  production: { prompt: 'Katakan dua kegiatanmu setiap pagi.', given: ['毎朝[まいあさ] — setiap pagi', 'ご飯[はん]を食[た]べます — makan nasi', '新聞[しんぶん]を読[よ]みます — membaca koran'], rubric: ['Kedua kalimat memakai bentuk ます yang benar.', 'Masu stem utuh: 食[た]べ dan 読[よ]み.', '毎朝[まいあさ] berada di awal sebagai keterangan waktu.'], sample: '毎朝[まいあさ]、ご飯[はん]を食[た]べます。新聞[しんぶん]を読[よ]みます。', translation: 'Setiap pagi, saya makan nasi. Saya membaca koran.', note: 'Dua kegiatan, dua kalimat ます — jangan menggabungkannya dengan penutup ganda.' },
  questions: [
    { prompt: 'Kamu membaca buku setiap hari. Lengkapi kalimatmu.', stem: '毎日[まいにち]、本[ほん]を＿＿。', options: ['読[よ]みます', '読[よ]みません', '読[よ]みますです', '読[よ]み'], answer: 0, feedback: ['Tepat. 読[よ]みます menyatakan kebiasaan membaca setiap hari.', '読[よ]みません menyatakan tidak membaca — berlawanan dengan konteks.', 'ます sudah lengkap sebagai penutup; です tidak boleh ditambahkan.', 'Masu stem saja belum menjadi kalimat — perlu penutup ます.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '明日[あした]、学校[がっこう]で日本語[にほんご]を勉強[べんきょう]します。', options: ['Rencana besok belajar bahasa Jepang di sekolah.', 'Kegiatan belajar yang sudah selesai.', 'Permintaan agar orang lain belajar.', 'Pernyataan bahwa pembicara tidak belajar.'], answer: 0, feedback: ['Tepat. 明日[あした] ＋ ます menyatakan rencana masa depan.', 'Tidak ada penanda selesai pada kalimat ini; ます menyatakan nonpast, bukan lampau.', 'Kalimat ini menyatakan kegiatan pembicara sendiri, bukan permintaan kepada orang lain.', 'Penyangkalan memakai ません, bukan ます.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は毎朝[まいあさ]ご飯[はん]を食[た]みます。', options: ['私[わたし]は毎朝[まいあさ]ご飯[はん]を食[た]べます。', '私[わたし]は毎朝[まいあさ]ご飯[はん]を食[た]べますです。', '私[わたし]は毎朝[まいあさ]ご飯[はん]を食[た]べません。', '私[わたし]は毎朝[まいあさ]ご飯[はん]を食[た]べますます。'], answer: 0, feedback: ['Tepat. Masu stem 食[た]べ harus utuh sebelum ます.', 'Menambahkan です setelah ます adalah penumpukan penutup yang salah.', 'Kalimat ini gramatikal, tetapi maknanya berbalik menjadi “tidak makan”.', 'ます tidak boleh digandakan dalam satu kalimat.'] },
    { prompt: 'Lihat gambar: Sari berenang setiap minggu di kolam renang. Pilih kalimat yang sesuai.', stem: '', options: ['サリさんは毎週[まいしゅう]、プールで泳[およ]ぎます。', 'サリさんは毎週[まいしゅう]、プールで泳[およ]ぎません。', 'サリさんは毎週[まいしゅう]、プールで泳[およ]ぎますです。', 'サリさんは毎週[まいしゅう]、プールで泳[およ]ぎますます。'], answer: 0, feedback: ['Tepat. 毎週[まいしゅう] ＋ ます menyatakan kebiasaan berenang Sari.', 'Kalimat ini menyatakan Sari tidak berenang — berlawanan dengan gambar.', 'ます sudah lengkap; です tidak boleh ditambahkan setelahnya.', 'ます tidak boleh digandakan dalam satu kalimat.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]み → 読[よ]みます。', note: 'Buang ます untuk mendapat masu stem, lalu pakai stem itu sebagai dasar bentuk sopan.' }], rows: [
    { base: '書[か]きます', formed: '書[か]きます。', note: 'V1 — masu stem 書[か]き.' },
    { base: '食[た]べます', formed: '食[た]べます。', note: 'V2 — masu stem 食[た]べ.' },
    { base: 'します', formed: 'します。', note: 'V3 — masu stem し.' },
    { base: '来[き]ます', formed: '来[き]ます。', note: 'V3 — masu stem 来[き]（き）.' }
  ], note: 'Mulai dari bentuk ます yang benar menurut kelompoknya; jangan menggandakan ます dan jangan menambahkan です.' },
  mistakes: [
    { wrong: '本[ほん]を読[よ]みますです。', right: '本[ほん]を読[よ]みます。', reason: 'ます sudah lengkap sebagai penutup sopan; jangan menambahkan です.' },
    { wrong: 'ご飯[はん]を食[た]みます。', right: 'ご飯[はん]を食[た]べます。', reason: 'Masu stem 食[た]べ harus utuh — jangan menghilangkan べ.' },
    { wrong: '本[ほん]を読[よ]みますます。', right: '本[ほん]を読[よ]みます。', reason: 'Satu kalimat hanya punya satu penutup ます.' }
  ]
};
