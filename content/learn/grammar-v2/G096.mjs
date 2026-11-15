export default {
  id: 'G096',
  title: 'Sedang melakukan dengan Vています',
  heading: '“Sedang...” — kegiatan yang berlangsung sekarang.',
  definition: 'Bahasa Indonesia memakai kata “sedang” di depan kata kerja. Bahasa Jepang memakai bentuk ています: bentuk te kata kerja ditambah います. Pola ini menyatakan kegiatan yang sedang berlangsung tepat saat berbicara.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '読[よ]んで', label: 'BENTUK TE', note: '読[よ]みます → 読[よ]んで' },
      { form: 'い', label: 'PENGHUBUNG', note: 'て ＋ います' },
      { form: 'ます', label: 'SOPAN', note: 'います / いません / いました' }
    ],
    caption: '今[いま]、本[ほん]を読[よ]んでいます。 — “Sekarang saya sedang membaca buku.”',
    example: { ja: '今[いま]、雨[あめ]が降[ふ]っています。', translation: 'Sekarang sedang turun hujan. Kegiatan berlangsung saat ini.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, lalu tempel います.', pattern: 'V-te ＋ います',
      groups: [
        { group: 'V1 (godan)', verb: '読[よ]みます', stem: '読[よ]んで', result: '読[よ]んでいます' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べています' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'しています / 来[き]ています' }
      ],
      variants: [
        { use: 'Negatif', ja: '今[いま]、テレビを見[み]ていません。', translation: 'Sekarang saya tidak sedang menonton TV.' },
        { use: 'Lampau', ja: '昨日[きのう]、雨[あめ]が降[ふ]っていました。', translation: 'Kemarin, hujan sedang turun.' },
        { use: 'Tanya', ja: '今[いま]、何[なに]をしていますか。', translation: 'Sekarang, kamu sedang melakukan apa?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menempel います pada bentuk ます. 読[よ]みますいます salah — bentuk te dulu, baru います. Dan ている progresif hanya untuk kegiatan yang sedang berjalan, bukan untuk kebiasaan (G097) atau keadaan hasil (G098).'
    },
    examples: {
      heading: 'Tiga situasi “sedang”.',
      sentence: { label: '1 · Kalimat tunggal — saat ini', ja: '今[いま]、私[わたし]はご飯[はん]を食[た]べています。', translation: 'Sekarang saya sedang makan.' },
      dialogue: {
        label: '2 · Dialog — menelepon',
        turns: [
          { ja: 'A：今[いま]、何[なに]をしていますか。', translation: 'Sekarang, kamu sedang melakukan apa?' },
          { ja: 'B：日本語[にほんご]を勉強[べんきょう]しています。', translation: 'Saya sedang belajar bahasa Jepang.' }
        ],
        note: 'Pertanyaan dengan 今[いま] menanyakan kegiatan saat ini; jawabannya memakai ています juga.'
      },
      reading: { label: '3 · Bacaan singkat — sore di rumah', ja: '午後[ごご]5時[じ]です。母[はは]は台所[だいどころ]でご飯[はん]を作[つく]っています。父[ちち]はテレビを見[み]ています。私[わたし]は宿題[しゅくだい]をしています。', translation: 'Jam 5 sore. Ibu sedang memasak di dapur. Ayah sedang menonton TV. Saya sedang mengerjakan PR. Tiga kegiatan, semuanya sedang berlangsung pada waktu yang sama.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kegiatannya sedang berlangsung sekarang, saat berbicara?',
        'Ubah kata kerjanya ke bentuk te.',
        'Tambahkan います (atau いません / いました untuk negatif dan lampau).',
        'Periksa penanda waktu: 今[いま] berarti progresif. Kalau kegiatannya rutin (毎日[まいにち]) atau sudah selesai menjadi keadaan, ini bukan G096 — lihat G097 dan G098.'
      ],
      borderlineTitle: 'Kasus batas: sedang vs kebiasaan',
      borderline: '田中[たなか]さんは毎朝[まいあさ]走[はし]っています。 Kalimat ini memakai ています tetapi maknanya kebiasaan, bukan “sedang berlari sekarang”. Penanda waktunya yang menentukan: 今[いま] → progresif (G096); 毎日[まいにち]・毎朝[まいあさ] → kebiasaan (G097). Tanpa penanda waktu, konteks percakapan yang memutuskan.'
    },
    comparison: {
      heading: '進行[しんこう] vs 習慣[しゅうかん] — sedang vs rutin.', leftLabel: '今[いま]、走[はし]っています。', rightLabel: '毎日[まいにち]、走[はし]っています。',
      rows: [
        { aspect: 'Waktu', left: 'Sekarang, saat berbicara', right: 'Rutin, berulang-ulang' },
        { aspect: 'Penanda waktu', left: '今[いま]', right: '毎日[まいにち]・毎朝[まいあさ]・毎週[まいしゅう]' },
        { aspect: 'Pertanyaan', left: '今[いま]、何[なに]をしていますか。', right: '毎朝[まいあさ]、何[なに]をしますか。' }
      ],
      note: 'Fungsi ketiga ている adalah hasil (G098): 結婚[けっこん]しています — “sudah menikah”, bukan “sedang menikah”. Tiga fungsi itu bentuknya sama, maknanya dibedakan dari kata kerja dan penanda waktunya.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '今[いま]、本[ほん]を読[よ]みますいます。', right: '今[いま]、本[ほん]を読[よ]んでいます。', reason: 'います menempel pada bentuk te, bukan pada bentuk ます.' },
        { wrong: '今[いま]、本[ほん]を読[よ]みます。', right: '今[いま]、本[ほん]を読[よ]んでいます。', reason: 'ます saja tidak menandai “sedang”; untuk kegiatan yang sedang berlangsung perlu ています.' },
        { wrong: '今[いま]、雨[あめ]が降[ふ]ります。', right: '今[いま]、雨[あめ]が降[ふ]っています。', reason: '降[ふ]ります bisa berarti kebiasaan atau masa depan; “sedang turun sekarang” memakai 降[ふ]っています.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vています progresif = sedang berlangsung sekarang: bentuk te ＋ います.',
        'Penanda waktunya 今[いま] — kegiatan terjadi saat berbicara.',
        'Bentuk sama, makna beda: rutin itu G097, keadaan hasil itu G098.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan apa yang sedang kamu lakukan sekarang (satu kegiatan).' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “sedang” yang berdiri sendiri: “Saya sedang membaca.” Bahasa Jepang mengubah kata kerjanya: 読[よ]みます menjadi 読[よ]んでいます. Kata “sedang” tidak diterjemahkan menjadi kata tersendiri.',
  meaning: 'ています progresif dipakai untuk kegiatan yang sedang berlangsung tepat saat berbicara. 今[いま]、本[ほん]を読[よ]んでいます berarti “sekarang saya sedang membaca buku” — kegiatan itu dimulai sebelum kalimat diucapkan dan belum selesai.\n\nCara membentuknya: ubah kata kerja ke bentuk te, lalu tambah います. 読[よ]みます → 読[よ]んで → 読[よ]んでいます; 食[た]べます → 食[た]べて → 食[た]べています; します → して → しています. Bentuk te inilah yang harus dikuasai dulu — います tidak pernah menempel langsung pada bentuk ます.\n\nHati-hati: ている punya tiga fungsi yang bentuknya identik. G096 ini hanya yang progresif — “sedang”. Kalau kegiatannya berulang setiap hari, itu kebiasaan (G097); kalau kata kerjanya sudah selesai dan hasilnya bertahan sebagai keadaan, itu hasil (G098). Penanda waktu adalah kunci tercepat: 今[いま] menunjuk progresif, 毎日[まいにち] menunjuk kebiasaan.',
  visual: { kind: 'formation', caption: 'Bentuk te dulu, baru います — ます tidak pernah bertemu います.', items: [
    { label: 'BENTUK SOPAN AWAL', form: '読[よ]みます', description: 'Membaca sebagai kegiatan.' },
    { label: 'BENTUK TE', form: '読[よ]んで', description: 'Ubah ます menjadi bentuk te.' },
    { label: 'SEDANG BERLANGSUNG', form: '読[よ]んでいます', description: 'Sedang membaca sekarang.' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kegiatan ini sedang berlangsung saat saya berbicara?',
    'Ubah kata kerjanya ke bentuk te.',
    'Tambahkan います.',
    'Periksa penanda waktu: 今[いま] cocok dengan progresif; 毎日[まいにち] berarti kebiasaan (G097).'
  ], borderline: { situation: 'Teman menelepon dan bertanya apa yang kamu lakukan. Kamu sedang memasak.', choice: '今[いま]、ご飯[はん]を作[つく]っています。', reason: 'Kegiatan sedang berlangsung saat telepon itu — pakai ています progresif, bukan ます biasa yang bisa berarti kebiasaan.' } },
  comparison: { title: 'Sedang berlangsung vs biasa dilakukan', leftLabel: '今[いま]、本[ほん]を読[よ]んでいます。', rightLabel: '毎日[まいにち]、本[ほん]を読[よ]みます。', rows: [
    { aspect: 'Isi utama', left: 'Sedang membaca sekarang.', right: 'Biasa membaca setiap hari.' },
    { aspect: 'Waktu', left: 'Saat ini, belum selesai.', right: 'Rutin, berulang.' },
    { aspect: 'Penanda waktu', left: '今[いま].', right: '毎日[まいにち].' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menelepon teman dan ia bertanya apa yang sedang kamu lakukan.', ja: '今[いま]、宿題[しゅくだい]をしています。', translation: 'Sekarang saya sedang mengerjakan PR.', note: '宿題[しゅくだい]をしています = sedang mengerjakan PR saat ini; bentuk te して + います.' },
    { kind: 'dialogue', context: 'Di telepon, teman bertanya kegiatanmu saat ini.', ja: 'A：今[いま]、何[なに]をしていますか。\nB：ご飯[はん]を食[た]べています。', translation: 'A: Sekarang, kamu sedang melakukan apa?\nB: Saya sedang makan.', note: 'Pertanyaan 今[いま]、何[なに]をしていますか menanyakan kegiatan yang sedang berlangsung; jawabannya memakai ています juga.' },
    { kind: 'reading', context: 'Kamu menulis apa yang terjadi di rumah sore ini.', ja: '母[はは]は台所[だいどころ]でご飯[はん]を作[つく]っています。父[ちち]はテレビを見[み]ています。私[わたし]は宿題[しゅくだい]をしています。', translation: 'Ibu sedang memasak di dapur. Ayah sedang menonton TV. Saya sedang mengerjakan PR.', note: 'Tiga kegiatan, semuanya sedang berlangsung pada waktu yang sama — semuanya memakai ています.' }
  ],
  production: { prompt: 'Teman menelepon dan bertanya apa yang sedang kamu lakukan. Jawab dengan satu kegiatan.', given: ['今[いま] — sekarang', '本[ほん]を読[よ]みます — membaca buku', '音楽[おんがく]を聞[き]きます — mendengarkan musik'], rubric: ['Kata kerja memakai bentuk te + います.', '今[いま] menunjukkan kegiatan sedang berlangsung.', 'Partikel を menandai objek kegiatan.'], sample: '今[いま]、本[ほん]を読[よ]んでいます。', translation: 'Sekarang saya sedang membaca buku.', note: 'Jangan memakai ます biasa — ます tidak menandai “sedang”.' },
  questions: [
    { prompt: 'Teman meneleponmu sekarang dan bertanya apa yang sedang kamu lakukan. Kamu sedang membaca buku. Pilih jawabanmu.', stem: '', options: ['今[いま]、本[ほん]を読[よ]みます。', '今[いま]、本[ほん]を読[よ]んでいます。', '毎日[まいにち]、本[ほん]を読[よ]んでいます。', '昨日[きのう]、本[ほん]を読[よ]みました。'], answer: 1, feedback: ['ます biasa tidak menandai “sedang”; ini bisa berarti kebiasaan.', 'Tepat. ています dengan 今[いま] menyatakan sedang membaca sekarang.', '毎日[まいにち] menandai kebiasaan, bukan kegiatan saat ini (G097).', 'ました menyatakan sudah selesai kemarin, bukan sedang berlangsung.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '今[いま]、雨[あめ]が降[ふ]っています。', options: ['Hujan turun setiap hari.', 'Hujan sedang turun sekarang.', 'Hujan sudah berhenti.', 'Hujan akan turun besok.'], answer: 1, feedback: ['Tidak ada penanda kebiasaan seperti 毎日[まいにち] di kalimat ini.', 'Tepat. 降[ふ]っています dengan 今[いま] berarti sedang turun sekarang.', 'Kalimat ini menyatakan hujan sedang turun, bukan sudah berhenti.', 'Tidak ada penanda masa depan; ています progresif berbicara tentang sekarang.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '今[いま]、ご飯[はん]を食[た]べますいます。', options: ['今[いま]、ご飯[はん]を食[た]べています。', '今[いま]、ご飯[はん]を食[た]べます。', '今[いま]、ご飯[はん]を食[た]べていません。', '今[いま]、ご飯[はん]を食[た]べました。'], answer: 0, feedback: ['Tepat. Bentuk te 食[た]べて + います; jangan menumpuk ます dan います.', 'Kalimat ini gramatikal, tetapi ます biasa tidak menyatakan “sedang”.', 'ていません adalah negatif — maknanya “tidak sedang makan”, berlawanan dengan maksud.', 'ました menyatakan sudah selesai makan; bukan sedang makan.'] },
    { prompt: 'Lengkapi kalimat: seseorang sedang menonton TV sekarang.', stem: '今[いま]、テレビを＿＿。', options: ['見[み]ます', '見[み]ています', '見[み]ました', '見[み]ません'], answer: 1, feedback: ['見[み]ます tidak menandai kegiatan yang sedang berlangsung.', 'Tepat. 見[み]ています menyatakan sedang menonton sekarang.', '見[み]ました menyatakan sudah menonton (lampau).', '見[み]ません adalah negatif — tidak menonton.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]んで → 読[よ]んでいます。', note: 'Ubah ke bentuk te, lalu tambah います.' }], rows: [
    { base: '書[か]きます', formed: '書[か]いています。', note: '書[か]いて + います.' },
    { base: '食[た]べます', formed: '食[た]べています。', note: '食[た]べて + います.' },
    { base: 'します', formed: 'しています。', note: 'して + います.' },
    { base: '来[き]ます', formed: '来[き]ています。', note: '来[き]て + います.' }
  ], note: 'Bentuk te adalah kuncinya: V1 berubah bunyi (読[よ]む → 読[よ]んで), V2 hanya ganti ます dengan て, V3 tidak beraturan (して・来[き]て).' },
  mistakes: [
    { wrong: '今[いま]、本[ほん]を読[よ]みますいます。', right: '今[いま]、本[ほん]を読[よ]んでいます。', reason: 'います menempel pada bentuk te, bukan pada bentuk ます.' },
    { wrong: '今[いま]、本[ほん]を読[よ]みます。', right: '今[いま]、本[ほん]を読[よ]んでいます。', reason: 'ます saja tidak cukup untuk “sedang”; perlu ています.' }
  ]
};
