export default {
  id: 'G080',
  title: 'Sambil melakukan: Vながら',
  heading: 'Vながら — “sambil...”.',
  definition: 'Bahasa Indonesia menaruh “sambil” di depan kegiatan latar: “Sambil mendengarkan musik, saya belajar.” Bahasa Jepang menempelkan ながら pada masu stem kegiatan latar: 聞[き]きながら. Dua kegiatan terjadi bersamaan, dilakukan oleh orang yang sama — dan kegiatan utama adalah yang kedua.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'V masu stem', label: 'KEGIATAN LATAR', note: 'Buang ます: 聞[き]きます → 聞[き]き' },
      { form: 'ながら', label: 'SAMBIL', note: 'Menempel pada masu stem' },
      { form: 'Vます', label: 'KEGIATAN UTAMA', note: 'Kegiatan kedua adalah yang utama' }
    ],
    caption: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します — “Sambil mendengarkan musik, saya belajar.”',
    example: { ja: '歩[ある]きながら、友達[ともだち]と話[はな]します。', translation: 'Sambil berjalan, saya berbincang dengan teman.' }
  },
  verbPages: {
    formation: {
      heading: 'Masu stem + ながら, lalu kegiatan utama.', pattern: 'V-masu stem ＋ ながら ＋ Vます',
      groups: [
        { group: 'V1', verb: '聞[き]きます', stem: '聞[き]き', result: '聞[き]きながら' },
        { group: 'V2', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べながら' },
        { group: 'V3', verb: 'します', stem: 'し', result: 'しながら' }
      ],
      variants: [
        { use: 'Belajar', ja: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', translation: 'Sambil mendengarkan musik, saya belajar.' },
        { use: 'Makan', ja: 'ご飯[はん]を食[た]べながら、テレビを見[み]ます。', translation: 'Sambil makan, saya menonton TV.' },
        { use: 'Berjalan', ja: '歩[ある]きながら、友達[ともだち]と話[はな]します。', translation: 'Sambil berjalan, saya berbincang dengan teman.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk kamus atau bentuk te sebelum ながら (× 聞[き]くながら, × 聞[き]いてながら). Kedua kegiatan dilakukan oleh subjek yang sama; kegiatan utama adalah kegiatan kedua, bukan yang pertama.'
    },
    examples: {
      heading: 'Tiga situasi “sambil”.',
      sentence: { label: '1 · Kalimat tunggal — belajar', ja: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', translation: 'Sambil mendengarkan musik, saya belajar.' },
      dialogue: {
        label: '2 · Dialog — menanyakan kebiasaan',
        turns: [
          { ja: 'A：ご飯[はん]を食[た]べながら、テレビを見[み]ますか。', translation: 'Apakah kamu menonton TV sambil makan?' },
          { ja: 'B：はい、見[み]ます。', translation: 'Ya, saya menonton.' }
        ],
        note: 'Pertanyaan memakai ながら untuk kegiatan yang bersamaan; jawabannya menegaskan kegiatan utama.'
      },
      reading: { label: '3 · Bacaan singkat — sore hari', ja: '歩[ある]きながら、友達[ともだち]と話[はな]します。音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', translation: 'Sambil berjalan, saya berbincang dengan teman. Sambil mendengarkan musik, saya belajar.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan dua kegiatan yang terjadi bersamaan dan siapa pelakunya.',
        'Tentukan mana kegiatan latar dan mana kegiatan utama (yang utama ditulis kedua).',
        'Ubah kegiatan latar ke masu stem, lalu tempelkan ながら.',
        'Tulis kegiatan utama dengan ます. Periksa: subjek keduanya sama.'
      ],
      borderlineTitle: 'Kasus batas: mana kegiatan utamanya?',
      borderline: 'Dalam kalimat 音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します, kegiatan utamanya adalah belajar — musik hanya latar. Kalau yang utama justru mendengarkan musik, susunannya dibalik: 勉強[べんきょう]しながら、音楽[おんがく]を聞[き]きます. Posisi menentukan mana yang utama: kegiatan kedua selalu yang utama.'
    },
    comparison: {
      heading: 'Vながら vs Vて、Vます — bersamaan vs berurutan.', leftLabel: 'Vながら (G080)', rightLabel: 'Vて、Vます (G076)',
      rows: [
        { aspect: 'Waktu kegiatan', left: 'Bersamaan — terjadi pada saat yang sama', right: 'Berurutan — satu selesai, baru yang lain' },
        { aspect: 'Kegiatan utama', left: 'Kegiatan kedua', right: 'Keduanya setara dalam rangkaian' },
        { aspect: 'Contoh', left: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', right: '音楽[おんがく]を聞[き]いて、勉強[べんきょう]します。' }
      ],
      note: 'Dua kalimat contoh memakai kata kerja yang sama — bedanya hanya waktu: bersamaan atau berurutan.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '音楽[おんがく]を聞[き]くながら、勉強[べんきょう]します。', right: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', reason: 'ながら menempel pada masu stem (聞[き]き), bukan bentuk kamus.' },
        { wrong: '音楽[おんがく]を聞[き]いてながら、勉強[べんきょう]します。', right: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', reason: 'ながら tidak menempel pada bentuk te.' },
        { wrong: '音楽[おんがく]を聞[き]きながら、友達[ともだち]が勉強[べんきょう]します。', right: '音楽[おんがく]を聞[き]きながら、私[わたし]は勉強[べんきょう]します。', reason: 'Kedua kegiatan harus dilakukan oleh subjek yang sama.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vながら = sambil: masu stem + ながら, lalu kegiatan utama.',
        'Dua kegiatan bersamaan, satu subjek; kegiatan kedua adalah yang utama.',
        'Berbeda dengan Vて、Vます (G076) yang merangkai kegiatan berurutan.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: sambil mendengarkan musik, kamu belajar; sambil berjalan, kamu berbincang dengan teman.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menaruh “sambil” di awal dan tidak mengubah kata kerja. Bahasa Jepang mengubah kegiatan latar menjadi masu stem lalu menempelkan ながら: 聞[き]きながら. Dan “sambil” di sini hanya untuk dua kegiatan oleh orang yang sama — bukan untuk dua orang yang kebetulan bersamaan.',
  meaning: 'Vながら menyatakan dua kegiatan yang terjadi pada saat yang sama. Polanya: masu stem kegiatan latar, lalu ながら, lalu kegiatan utama — 音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します. Pembentukannya memakai masu stem yang sudah kamu kenal sejak bentuk ます: buang ます, tempelkan ながら.\n\nDua aturan menentukan benar tidaknya kalimat ながら. Pertama, subjek keduanya harus sama: orang yang mendengarkan musik adalah orang yang belajar. Kedua, kegiatan utama adalah kegiatan kedua — yang ditulis sesudah ながら. Kalau kamu membalik susunannya, kegiatan utamanya ikut berbalik.\n\nKarena itu ながら berbeda dengan Vて、Vます (G076) yang merangkai kegiatan berurutan, dan berbeda dengan 〜とき (G079) yang menandai “pada waktu” suatu kegiatan. ながら khusus untuk dua kegiatan yang benar-benar tumpang tindih waktunya.',
  visual: { kind: 'formation', caption: 'Kegiatan latar dalam masu stem + ながら, lalu kegiatan utama.', items: [
    { label: 'Kegiatan latar', form: '聞[き]きながら', description: 'Mendengarkan — masu stem + ながら.' },
    { label: 'Kegiatan utama', form: '勉強[べんきょう]します', description: 'Belajar — yang utama, ditulis kedua.' },
    { label: 'Subjek', form: '私[わたし]は', description: 'Satu orang melakukan keduanya.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah dua kegiatan terjadi bersamaan.',
    'Tentukan mana kegiatan latar dan mana kegiatan utama.',
    'Ubah kegiatan latar ke masu stem, lalu tempelkan ながら.',
    'Tulis kegiatan utama dan periksa subjeknya sama.'
  ], borderline: { situation: 'Kamu belajar sambil mendengarkan musik. Temanmu bertanya mana yang lebih penting bagimu — belajar atau musik?', choice: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', reason: 'Kegiatan kedua adalah kegiatan utama: belajar. Musik hanya latar. Kalau musik yang utama, susunannya harus dibalik.' } },
  comparison: { title: 'Sambil atau lalu', leftLabel: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', rightLabel: '音楽[おんがく]を聞[き]いて、勉強[べんきょう]します。', rows: [
    { aspect: 'Waktu kegiatan', left: 'Bersamaan — musik dan belajar sekaligus.', right: 'Berurutan — musik dulu, lalu belajar.' },
    { aspect: 'Bentuk kegiatan pertama', left: 'Masu stem + ながら.', right: 'Bentuk te.' },
    { aspect: 'Kegiatan utama', left: 'Belajar (kegiatan kedua).', right: 'Keduanya dalam satu rangkaian.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan cara belajarmu kepada teman.', ja: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', translation: 'Sambil mendengarkan musik, saya belajar.', note: '聞[き]きながら memakai masu stem 聞[き]き; kegiatan utama adalah 勉強[べんきょう]します.' },
    { kind: 'dialogue', context: 'Teman menanyakan apakah kamu menonton TV sambil makan.', ja: 'A：ご飯[はん]を食[た]べながら、テレビを見[み]ますか。\nB：はい、見[み]ます。', translation: 'A: Apakah kamu menonton TV sambil makan?\nB: Ya, saya menonton.', note: '食[た]べながら adalah kegiatan latar; 見[み]ます adalah kegiatan utama.' },
    { kind: 'reading', context: 'Kamu menulis dua kebiasaan “sambil” di sore hari.', ja: '歩[ある]きながら、友達[ともだち]と話[はな]します。音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', translation: 'Sambil berjalan, saya berbincang dengan teman. Sambil mendengarkan musik, saya belajar.', note: 'Dua pola ながら: 歩[ある]きながら dan 聞[き]きながら.' }
  ],
  production: { prompt: 'Katakan: sambil mendengarkan musik, kamu belajar; sambil berjalan, kamu berbincang dengan teman.', given: ['音楽[おんがく]を聞[き]きます — mendengarkan musik', '勉強[べんきょう]します — belajar', '歩[ある]きます — berjalan', '友達[ともだち]と話[はな]します — berbincang dengan teman'], rubric: ['Kedua kegiatan latar memakai masu stem + ながら.', '聞[き]きます menjadi 聞[き]きながら dan 歩[ある]きます menjadi 歩[ある]きながら.', 'Kegiatan utama ditulis sesudah ながら.'], sample: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。歩[ある]きながら、友達[ともだち]と話[はな]します。', translation: 'Sambil mendengarkan musik, saya belajar. Sambil berjalan, saya berbincang dengan teman.', note: 'Periksa: kegiatan utama (belajar, berbincang) ditulis kedua.' },
  questions: [
    { prompt: 'Kamu belajar sambil mendengarkan musik. Lengkapi kalimatmu.', stem: '音楽[おんがく]を聞[き]き＿＿、勉強[べんきょう]します。', options: ['ながら', 'ときに', 'から', '前[まえ]に'], answer: 0, feedback: ['Tepat. 聞[き]きながら berarti “sambil mendengarkan”.', 'ときに berarti “ketika” — bukan “sambil”.', 'から sesudah bentuk te berarti “sesudah”.', '前[まえ]に berarti “sebelum”.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: 'ご飯[はん]を食[た]べながら、テレビを見[み]ます。', options: ['Pembicara makan dulu, lalu menonton TV.', 'Pembicara makan dan menonton TV pada saat yang sama.', 'Pembicara hanya makan, tidak menonton TV.', 'Pembicara meminta pendengar makan.'], answer: 1, feedback: ['Itu makna pola て, bukan ながら.', 'Tepat. ながら menandai dua kegiatan yang bersamaan.', 'Ada dua kegiatan dalam kalimat ini.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '音楽[おんがく]を聞[き]くながら、勉強[べんきょう]します。', options: ['音楽[おんがく]を聞[き]いてながら、勉強[べんきょう]します。', '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', '音楽[おんがく]を聞[き]きますながら、勉強[べんきょう]します。', '音楽[おんがく]を聞[き]かないながら、勉強[べんきょう]します。'], answer: 1, feedback: ['ながら tidak menempel pada bentuk te.', 'Tepat. ながら menempel pada masu stem: 聞[き]きながら.', 'ながら tidak menempel pada bentuk ます.', 'Artinya berubah menjadi “sambil tidak mendengarkan”.'] },
    { prompt: 'Lengkapi kalimat tentang kebiasaan sore hari.', stem: '歩[ある]き＿＿、友達[ともだち]と話[はな]します。', options: ['ながら', 'てから', 'ときに', 'たり'], answer: 0, feedback: ['Tepat. 歩[ある]きながら berarti “sambil berjalan”.', 'てから berarti “sesudah” — kegiatannya berurutan, bukan bersamaan.', 'ときに berarti “ketika” — bukan “sambil”.', 'たり menandai contoh kegiatan, bukan kegiatan yang bersamaan.'] }
  ],
  formation: { steps: [{ from: '聞[き]きます', to: '聞[き]き → 聞[き]きながら。', note: 'Buang ます, tempel ながら pada masu stem.' }], rows: [
    { base: '聞[き]きます', formed: '聞[き]きながら、勉強[べんきょう]します。', note: 'V1: masu stem + ながら.' },
    { base: '食[た]べます', formed: '食[た]べながら、見[み]ます。', note: 'V2: masu stem + ながら.' },
    { base: '歩[ある]きます', formed: '歩[ある]きながら、話[はな]します。', note: 'V1: masu stem + ながら.' },
    { base: 'します', formed: 'しながら、見[み]ます。', note: 'V3: し + ながら.' }
  ], note: 'ながら menempel pada masu stem, bukan bentuk kamus atau bentuk te. Subjek kedua kegiatan harus sama.' },
  mistakes: [
    { wrong: '音楽[おんがく]を聞[き]くながら、勉強[べんきょう]します。', right: '音楽[おんがく]を聞[き]きながら、勉強[べんきょう]します。', reason: 'ながら menempel pada masu stem, bukan bentuk kamus.' },
    { wrong: '音楽[おんがく]を聞[き]きながら、友達[ともだち]が勉強[べんきょう]します。', right: '音楽[おんがく]を聞[き]きながら、私[わたし]は勉強[べんきょう]します。', reason: 'Kedua kegiatan harus dilakukan oleh subjek yang sama.' }
  ]
};
