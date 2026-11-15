export default {
  id: 'G098',
  title: 'Keadaan hasil dengan Vています',
  heading: '“Sudah...” — hasil yang bertahan sebagai keadaan.',
  definition: 'Fungsi ketiga ています: kata kerja perubahan keadaan yang sudah selesai, tetapi hasilnya masih bertahan sekarang. 結婚[けっこん]しています bukan “sedang menikah”, melainkan “sudah menikah (dan masih menikah)”. Di N5, fungsi ini dipakai untuk kata kerja perubahan yang paling dasar.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '結婚[けっこん]して', label: 'BENTUK TE', note: '結婚[けっこん]します → 結婚[けっこん]して' },
      { form: 'います', label: 'HASIL BERTAHAN', note: 'keadaan sesudah perubahan' },
      { form: '（今[いま]の状態[じょうたい]）', label: 'KEADAAN SEKARANG', note: 'bukan kegiatan yang sedang berjalan' }
    ],
    caption: '田中[たなか]さんは結婚[けっこん]しています。 — “Tanaka sudah menikah.”',
    example: { ja: '私[わたし]は東京[とうきょう]に住[す]んでいます。', translation: 'Saya tinggal di Tokyo. Hasil dari pindah — keadaan yang bertahan.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuknya sama — kata kerjanya yang khusus.', pattern: 'V-perubahan-te ＋ います',
      groups: [
        { group: 'V1 (godan)', verb: '知[し]ります', stem: '知[し]って', result: '知[し]っています（tahu）' },
        { group: 'V2 (ichidan)', verb: '着[き]ます', stem: '着[き]て', result: '着[き]ています（memakai）' },
        { group: 'V3 (tidak beraturan)', verb: '結婚[けっこん]します', stem: '結婚[けっこん]して', result: '結婚[けっこん]しています（sudah menikah）' }
      ],
      variants: [
        { use: 'Negatif', ja: '私[わたし]はまだ結婚[けっこん]していません。', translation: 'Saya belum menikah.' },
        { use: 'Tanya', ja: '山田[やまだ]さんは結婚[けっこん]していますか。', translation: 'Apakah Yamada sudah menikah?' },
        { use: 'Tempat tinggal', ja: '私[わたし]は大阪[おおさか]に住[す]んでいます。', translation: 'Saya tinggal di Osaka.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai ています hasil untuk semua kata kerja. 本[ほん]を読[よ]んでいます tidak berarti “sudah membaca” — itu progresif atau kebiasaan. Fungsi hasil hanya untuk kata kerja perubahan keadaan seperti 結婚[けっこん]する、知[し]る、住[す]む、着[き]る. Daftar lengkapnya di luar N5; di bab ini kuasai empat kata kerja ini. Daftar tertutup N5: 結婚[けっこん]する・知[し]る・住[す]む・着[き]る — jangan tambah kata kerja lain tanpa review editorial.'
    },
    examples: {
      heading: 'Tiga situasi keadaan hasil.',
      sentence: { label: '1 · Kalimat tunggal — status', ja: '山田[やまだ]さんは結婚[けっこん]しています。', translation: 'Yamada sudah menikah.' },
      dialogue: {
        label: '2 · Dialog — bertanya status',
        turns: [
          { ja: 'A：田中[たなか]さんは結婚[けっこん]していますか。', translation: 'Apakah Tanaka sudah menikah?' },
          { ja: 'B：はい、結婚[けっこん]しています。', translation: 'Ya, sudah menikah.' }
        ],
        note: 'Pertanyaan tentang status memakai ています hasil; jawabannya menegaskan keadaan yang bertahan.'
      },
      reading: { label: '3 · Bacaan singkat — perkenalan diri', ja: '私[わたし]はアニです。インドネシアに住[す]んでいます。日本語[にほんご]を知[し]っています。今日[きょう]は青[あお]いシャツを着[き]ています。', translation: 'Saya Ani. Saya tinggal di Indonesia. Saya tahu bahasa Jepang. Hari ini saya memakai kemeja biru. Empat keadaan hasil dalam satu perkenalan.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kata kerjanya kata kerja perubahan keadaan (結婚[けっこん]する・知[し]る・住[す]む・着[き]る)?',
        'Apakah perubahannya sudah terjadi dan hasilnya masih bertahan sekarang?',
        'Ubah ke bentuk te, lalu tambah います.',
        'Periksa: kalau yang dimaksud kegiatan yang sedang berjalan, itu progresif (G096) — bukan hasil.'
      ],
      borderlineTitle: 'Kasus batas: 知[し]っています vs 知[し]りません',
      borderline: 'あの人[ひと]を知[し]っていますか。 “Apakah kamu kenal orang itu?” — 知[し]る adalah perubahan: dari tidak tahu menjadi tahu. Sekali tahu, keadaannya bertahan, jadi ています. Lawannya bukan 知[し]っていません (G099 memakai pola itu untuk kegiatan), melainkan 知[し]りません — bentuk negatif biasa dari 知[し]る. Ini pengecualian yang wajib dihafal: 知[し]りません, bukan 知[し]っていません.'
    },
    comparison: {
      heading: '結果状態[けっかじょうたい] vs 進行[しんこう] — keadaan vs kegiatan.', leftLabel: '結婚[けっこん]しています。', rightLabel: '本[ほん]を読[よ]んでいます。',
      rows: [
        { aspect: 'Makna', left: 'Sudah berubah, hasilnya bertahan', right: 'Sedang melakukan sekarang' },
        { aspect: 'Kata kerja', left: 'Perubahan keadaan (結婚[けっこん]する・知[し]る)', right: 'Kegiatan (読[よ]む・食[た]べる・走[はし]る)' },
        { aspect: 'Penanda waktu', left: 'Tidak butuh 今[いま]; keadaannya sudah ada', right: '今[いま] — saat ini' }
      ],
      note: 'Kebiasaan (G097) memakai kata kerja kegiatan yang diulang: 毎日[まいにち]走[はし]っています. Hasil memakai kata kerja perubahan yang hanya terjadi sekali lalu bertahan: 結婚[けっこん]しています. Jenis kata kerjanya yang menentukan fungsi ている.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '田中[たなか]さんは今[いま]、結婚[けっこん]しています。', right: '田中[たなか]さんは結婚[けっこん]しています。', reason: '結婚[けっこん]しています adalah keadaan, bukan kegiatan sesaat — 今[いま] tidak diperlukan dan menyesatkan.' },
        { wrong: 'あの人[ひと]を知[し]っていません。', right: 'あの人[ひと]を知[し]りません。', reason: 'Negatif dari 知[し]っています adalah 知[し]りません — pengecualian yang wajib dihafal.' },
        { wrong: '本[ほん]を読[よ]んでいます（maksudnya: sudah membaca buku itu）。', right: '本[ほん]を読[よ]みました。', reason: '読[よ]む bukan kata kerja perubahan keadaan; “sudah membaca” memakai ました, bukan ています hasil.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vています hasil = perubahan sudah terjadi, hasilnya bertahan: 結婚[けっこん]しています.',
        'Hanya untuk kata kerja perubahan keadaan (結婚[けっこん]する・知[し]る・住[す]む・着[き]る di N5).',
        'Pengecualian: negatif “tidak tahu” adalah 知[し]りません, bukan 知[し]っていません.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Perkenalkan dirimu: katakan di mana kamu tinggal.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata yang berbeda untuk ketiganya: “sedang membaca”, “biasa membaca”, “sudah menikah”. Bahasa Jepang memakai satu bentuk, ています, untuk ketiganya — yang membedakan adalah jenis kata kerja dan konteksnya. 結婚[けっこん]しています tidak mungkin berarti “sedang menikah”, karena menikah bukan kegiatan yang sedang berjalan.',
  meaning: 'ています hasil dipakai ketika suatu perubahan sudah terjadi dan hasilnya masih bertahan sampai sekarang. 結婚[けっこん]しています berarti “sudah menikah” — pernikahannya terjadi di masa lalu, statusnya masih berlaku sekarang. Begitu juga 住[す]んでいます (“tinggal”) dan 知[し]っています (“tahu”).\n\nDi N5, fungsi hasil ini hanya dipakai untuk kata kerja perubahan keadaan yang paling dasar: 結婚[けっこん]する (menikah), 知[し]る (menjadi tahu), 住[す]む (mulai tinggal), 着[き]る (memakai pakaian). Kata kerja kegiatan biasa seperti 読[よ]む atau 食[た]べる tidak punya fungsi hasil — 読[よ]んでいます selalu berarti sedang membaca atau biasa membaca, tidak pernah “sudah membaca”.\n\nAda satu pengecualian penting: negatif dari 知[し]っています bukan 知[し]っていません, melainkan 知[し]りません. Ini bentuk yang dipakai sehari-hari dan wajib dihafal. Sementara itu, negatif biasa ています (G099) tetap dipakai untuk kegiatan: 今[いま]、テレビを見[み]ていません.',
  visual: { kind: 'formation', caption: 'Perubahan sudah terjadi — hasilnya yang bertahan sampai sekarang.', items: [
    { label: 'PERUBAHAN', form: '結婚[けっこん]する', description: 'dari belum menikah menjadi menikah' },
    { label: 'BENTUK TE', form: '結婚[けっこん]して', description: 'perubahan sudah terjadi' },
    { label: 'KEADAAN BERTAHAN', form: '結婚[けっこん]しています', description: 'sudah menikah, dan masih menikah' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kata kerjanya kata kerja perubahan keadaan?',
    'Apakah perubahannya sudah terjadi dan hasilnya masih bertahan?',
    'Ubah ke bentuk te, lalu tambah います.',
    'Periksa: kata kerja kegiatan (読[よ]む・食[た]べる) tidak punya fungsi hasil.'
  ], borderline: { situation: 'Teman bertanya apakah kamu kenal orang yang baru datang. Kamu tidak kenal dia.', choice: '知[し]りません。', reason: 'Negatif dari 知[し]っています adalah 知[し]りません — pengecualian. 知[し]っていません salah di sini.' } },
  comparison: { title: 'Keadaan hasil vs kegiatan yang sedang berjalan', leftLabel: '山田[やまだ]さんは結婚[けっこん]しています。', rightLabel: '山田[やまだ]さんは今[いま]、ご飯[はん]を食[た]べています。', rows: [
    { aspect: 'Isi utama', left: 'Sudah menikah (keadaan).', right: 'Sedang makan (kegiatan).' },
    { aspect: 'Kata kerja', left: 'Perubahan keadaan.', right: 'Kegiatan.' },
    { aspect: 'Waktu', left: 'Hasilnya bertahan sampai sekarang.', right: 'Berlangsung saat ini.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan status temanmu kepada orang lain.', ja: '山田[やまだ]さんは結婚[けっこん]しています。', translation: 'Yamada sudah menikah.', note: '結婚[けっこん]しています = sudah menikah; bukan “sedang menikah”.' },
    { kind: 'dialogue', context: 'Kamu bertanya di mana temanmu tinggal.', ja: 'A：どこに住[す]んでいますか。\nB：東京[とうきょう]に住[す]んでいます。', translation: 'A: Kamu tinggal di mana?\nB: Saya tinggal di Tokyo.', note: '住[す]んでいます = tinggal; hasil dari pindah yang bertahan sebagai keadaan.' },
    { kind: 'reading', context: 'Kamu menulis perkenalan singkat tentang dirimu.', ja: 'インドネシアに住[す]んでいます。日本語[にほんご]を少[すこ]し知[し]っています。今日[きょう]は白[しろ]いシャツを着[き]ています。', translation: 'Saya tinggal di Indonesia. Saya sedikit tahu bahasa Jepang. Hari ini saya memakai kemeja putih.', note: 'Tiga kata kerja hasil — 住[す]む、知[し]る、着[き]る — semuanya memakai ています untuk keadaan yang bertahan.' }
  ],
  production: { prompt: 'Perkenalkan dirimu: katakan di mana kamu tinggal.', given: ['私[わたし]は — saya', 'インドネシアに住[す]みます — tinggal di Indonesia', '東京[とうきょう] — Tokyo'], rubric: ['Kata kerja memakai bentuk te + います.', 'Tempat tinggal ditandai に.', 'Kalimat menyatakan keadaan, bukan kegiatan sesaat.'], sample: '私[わたし]はインドネシアに住[す]んでいます。', translation: 'Saya tinggal di Indonesia.', note: '住[す]んでいます adalah keadaan hasil — jangan memakai 住[す]みます saja kalau maksudnya “tinggal (sekarang)”.' },
  questions: [
    { prompt: 'Teman bertanya apakah gurumu sudah menikah. Gurumu sudah menikah. Pilih jawabanmu.', stem: '', options: ['先生[せんせい]は結婚[けっこん]します。', '先生[せんせい]は結婚[けっこん]しています。', '先生[せんせい]は今[いま]、結婚[けっこん]します。', '先生[せんせい]は結婚[けっこん]しました。'], answer: 1, feedback: ['結婚[けっこん]します berarti akan menikah — bukan status sekarang.', 'Tepat. 結婚[けっこん]しています menyatakan sudah menikah dan masih menikah.', '今[いま] tidak cocok: menikah bukan kegiatan sesaat yang sedang berjalan.', '結婚[けっこん]しました menyatakan kejadiannya di masa lalu, tetapi tidak menegaskan statusnya sekarang.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '私[わたし]は東京[とうきょう]に住[す]んでいます。', options: ['Pembicara sedang pindah ke Tokyo sekarang.', 'Pembicara tinggal di Tokyo.', 'Pembicara akan pindah ke Tokyo besok.', 'Pembicara sering berkunjung ke Tokyo.'], answer: 1, feedback: ['Tidak ada tanda perpindahan yang sedang terjadi.', 'Tepat. 住[す]んでいます menyatakan keadaan tinggal di Tokyo.', 'Tidak ada penanda masa depan; ini keadaan sekarang.', 'Kalimat ini menyatakan tempat tinggal, bukan kunjungan berulang.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'あの人[ひと]を知[し]っていません。', options: ['あの人[ひと]を知[し]りません。', 'あの人[ひと]を知[し]っています。', 'あの人[ひと]を知[し]りませんでした。', 'あの人[ひと]を知[し]りませんでしたか。'], answer: 0, feedback: ['Tepat. Negatif dari 知[し]っています adalah 知[し]りません — pengecualian yang wajib dihafal.', 'Ini berarti “tahu” — berlawanan dengan maksud “tidak tahu”.', 'Ini bentuk lampau — “dulu tidak tahu”, bukan “tidak tahu (sekarang)”.', 'Ini pertanyaan lampau — bukan pernyataan “tidak tahu”.'] },
    { prompt: 'Lengkapi perkenalan diri: seseorang tinggal di Osaka.', stem: '私[わたし]は大阪[おおさか]に＿＿。', options: ['住[す]みます', '住[す]んでいます', '住[す]みました', '住[す]みません'], answer: 1, feedback: ['住[す]みます bisa berarti akan tinggal — bukan keadaan tinggal sekarang.', 'Tepat. 住[す]んでいます menyatakan keadaan tinggal di Osaka.', '住[す]みました menyatakan sudah tinggal (lampau) — bukan keadaan sekarang.', '住[す]みません adalah negatif — tidak tinggal.'] }
  ],
  formation: { steps: [{ from: '結婚[けっこん]します', to: '結婚[けっこん]して → 結婚[けっこん]しています。', note: 'Ubah ke bentuk te, lalu tambah います; maknanya “sudah ... (dan masih ...)”.' }], rows: [
    { base: '知[し]ります', formed: '知[し]っています。', note: '知[し]って + います — “tahu”.' },
    { base: '住[す]みます', formed: '住[す]んでいます。', note: '住[す]んで + います — “tinggal”.' },
    { base: '着[き]ます', formed: '着[き]ています。', note: '着[き]て + います — “memakai”.' },
    { base: '結婚[けっこん]します', formed: '結婚[けっこん]しています。', note: '結婚[けっこん]して + います — “sudah menikah”.' }
  ], note: 'Di N5, fungsi hasil hanya untuk empat kata kerja perubahan ini. Kata kerja kegiatan tidak punya fungsi hasil.' },
  mistakes: [
    { wrong: 'あの人[ひと]を知[し]っていません。', right: 'あの人[ひと]を知[し]りません。', reason: 'Negatif dari 知[し]っています adalah 知[し]りません — pengecualian.' },
    { wrong: '本[ほん]を読[よ]んでいます（maksudnya: sudah membaca）。', right: '本[ほん]を読[よ]みました。', reason: '読[よ]む bukan kata kerja perubahan keadaan; “sudah membaca” memakai ました.' }
  ]
};
