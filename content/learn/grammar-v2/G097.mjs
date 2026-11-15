export default {
  id: 'G097',
  title: 'Kebiasaan dengan Vています',
  heading: '“Biasa / suka...” — kegiatan yang dilakukan berulang.',
  definition: 'Bentuk yang sama, ています, juga dipakai untuk kegiatan yang dilakukan berulang sebagai kebiasaan: setiap hari, setiap minggu, setiap pagi. Bedanya dengan G096 bukan bentuknya, melainkan penanda waktunya: 毎日[まいにち] dan kawan-kawan, bukan 今[いま].',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '毎日[まいにち]', label: 'PENANDA RUTIN', note: 'setiap hari — kunci kebiasaan' },
      { form: '勉強[べんきょう]して', label: 'BENTUK TE', note: '勉強[べんきょう]します → 勉強[べんきょう]して' },
      { form: 'います', label: 'KEADAAN BERLANGSUNG', note: 'kebiasaan yang masih berjalan sampai sekarang' }
    ],
    caption: '私[わたし]は毎日[まいにち]日本語[にほんご]を勉強[べんきょう]しています。 — “Saya belajar bahasa Jepang setiap hari.”',
    example: { ja: '田中[たなか]さんは毎朝[まいあさ]走[はし]っています。', translation: 'Tanaka berlari setiap pagi. Bukan sedang berlari sekarang, melainkan rutin.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuknya sama dengan G096 — penanda waktunya yang beda.', pattern: 'V-te ＋ います ＋ penanda rutin (毎日[まいにち] / 毎週[まいしゅう] / 毎朝[まいあさ])',
      groups: [
        { group: 'V1 (godan)', verb: '泳[およ]ぎます', stem: '泳[およ]いで', result: '毎週[まいしゅう]、泳[およ]いでいます' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '毎朝[まいあさ]、パンを食[た]べています' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: '毎週[まいしゅう]、テニスをしています' }
      ],
      variants: [
        { use: 'Negatif', ja: '私[わたし]は毎朝[まいあさ]、テレビを見[み]ていません。', translation: 'Saya tidak menonton TV setiap pagi.' },
        { use: 'Lampau (dulu rutin)', ja: '子[こ]どもの時[とき]、毎日[まいにち]泳[およ]いでいました。', translation: 'Waktu kecil, saya berenang setiap hari.' },
        { use: 'Tanya', ja: '毎週[まいしゅう]、何[なに]をしていますか。', translation: 'Setiap minggu, kamu melakukan apa?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai ます biasa lalu mengira maknanya sama. 毎日[まいにち]泳[およ]ぎます memang benar dan juga berarti kebiasaan — tetapi ています menekankan kebiasaan itu masih berlangsung sampai sekarang, seperti “masih rutin berenang”. Di bab ini, latih ています untuk kebiasaan yang sedang berjalan.'
    },
    examples: {
      heading: 'Tiga situasi kebiasaan.',
      sentence: { label: '1 · Kalimat tunggal — rutinitas', ja: '私[わたし]は毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]しています。', translation: 'Saya belajar bahasa Jepang setiap hari.' },
      dialogue: {
        label: '2 · Dialog — bertanya kebiasaan',
        turns: [
          { ja: 'A：毎週[まいしゅう]、何[なに]をしていますか。', translation: 'Setiap minggu, kamu melakukan apa?' },
          { ja: 'B：毎週[まいしゅう]、テニスをしています。', translation: 'Setiap minggu, saya bermain tenis.' }
        ],
        note: 'Pertanyaan kebiasaan memakai penanda rutin (毎週[まいしゅう]), bukan 今[いま]. Jawabannya memakai ています yang sama.'
      },
      reading: { label: '3 · Bacaan singkat — minggu saya', ja: '私[わたし]は毎朝[まいあさ]、6時[じ]に起[お]きます。7時[じ]に朝[あさ]ご飯[はん]を食[た]べています。毎週[まいしゅう]土曜日[どようび]、図書館[としょかん]で本[ほん]を読[よ]んでいます。', translation: 'Setiap pagi saya bangun jam 6. Jam 7 saya makan pagi. Setiap hari Sabtu saya membaca buku di perpustakaan. Rutinitas yang masih berjalan.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kegiatannya berulang secara rutin — setiap hari, minggu, atau pagi?',
        'Ubah kata kerjanya ke bentuk te, lalu tambah います.',
        'Taruh penanda rutin di depan: 毎日[まいにち]、毎週[まいしゅう]、毎朝[まいあさ].',
        'Periksa: kalau kegiatannya hanya sekali dan sedang terjadi sekarang, itu progresif (G096), bukan kebiasaan.'
      ],
      borderlineTitle: 'Kasus batas: ています tanpa penanda waktu',
      borderline: '日本語[にほんご]を勉強[べんきょう]しています。 Tanpa penanda waktu, kalimat ini ambigu: bisa berarti “sedang belajar sekarang” (G096) atau “rutin belajar” (G097). Konteks yang memutuskan — misalnya pertanyaan sebelumnya: 今[いま]、何[なに]をしていますか (progresif) atau 毎日[まいにち]、何[なに]をしていますか (kebiasaan). Kalau ragu, tambahkan penanda waktu.'
    },
    comparison: {
      heading: '習慣[しゅうかん] vs 進行[しんこう] — rutin vs sedang.', leftLabel: '毎日[まいにち]、走[はし]っています。', rightLabel: '今[いま]、走[はし]っています。',
      rows: [
        { aspect: 'Waktu', left: 'Berulang: setiap hari / minggu', right: 'Sekali: sekarang, saat ini' },
        { aspect: 'Penanda waktu', left: '毎日[まいにち]・毎朝[まいあさ]・毎週[まいしゅう]', right: '今[いま]' },
        { aspect: 'Kalau berhenti', left: 'Kebiasaan berhenti → ていません (dulu rutin, sekarang tidak)', right: 'Kegiatan selesai → ました' }
      ],
      note: 'Fungsi ketiga ている adalah hasil (G098): 住[す]んでいます — “tinggal (di suatu tempat)”, bukan “sedang tinggal”. Kebiasaan memakai kata kerja kegiatan yang bisa diulang; hasil memakai kata kerja perubahan keadaan.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '今[いま]、毎日[まいにち]走[はし]っています。', right: '毎日[まいにち]、走[はし]っています。', reason: '今[いま] dan 毎日[まいにち] bertabrakan: satu menunjuk sekarang, satu menunjuk rutin. Pilih satu.' },
        { wrong: '毎週[まいしゅう]、テニスをしますいます。', right: '毎週[まいしゅう]、テニスをしています。', reason: 'います menempel pada bentuk te (して), bukan pada bentuk ます.' },
        { wrong: '私[わたし]は毎朝[まいあさ]走[はし]ります。', right: '私[わたし]は毎朝[まいあさ]走[はし]っています。', reason: 'Kalimat ini gramatikal, tetapi bab ini melatih kebiasaan dengan ています — nuansa “masih rutin sampai sekarang”.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vています kebiasaan = kegiatan rutin yang masih berjalan: bentuk te ＋ います ＋ penanda rutin.',
        'Penanda waktunya 毎日[まいにち]・毎朝[まいあさ]・毎週[まいしゅう] — bukan 今[いま].',
        'Bentuk sama dengan progresif (G096); konteks dan penanda waktu yang membedakan.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan satu kebiasaanmu setiap minggu.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia membedakan “sedang” dan “biasa” dengan kata yang berbeda: “Saya sedang berlari” vs “Saya biasa berlari setiap pagi.” Bahasa Jepang memakai bentuk yang sama, ています, untuk keduanya — yang membedakan adalah penanda waktunya, 今[いま] atau 毎日[まいにち].',
  meaning: 'ています kebiasaan menyatakan kegiatan yang dilakukan berulang sebagai rutinitas dan masih berjalan sampai sekarang. 毎日[まいにち]日本語[にほんご]を勉強[べんきょう]しています bukan berarti sedang belajar pada detik ini, melainkan belajar itu sudah menjadi kebiasaan yang terus berlangsung.\n\nBentuknya persis sama dengan progresif (G096): bentuk te + います. Yang membedakan adalah penanda waktu dan konteks. 今[いま] menunjuk satu kejadian yang sedang berjalan; 毎日[まいにち]、毎朝[まいあさ]、毎週[まいしゅう] menunjuk pengulangan. Karena itu, membaca kalimat ています selalu butuh melihat penanda waktunya dulu.\n\nKebiasaan dengan ています menekankan bahwa rutinitas itu masih hidup sampai sekarang. Bentuk lampau ていました dipakai untuk kebiasaan yang dulu rutin tetapi sekarang sudah berhenti: 子[こ]どもの時[とき]、毎日[まいにち]泳[およ]いでいました. Jangan tertukar dengan hasil (G098): 住[す]んでいます memakai kata kerja perubahan keadaan, sedangkan kebiasaan memakai kata kerja kegiatan yang bisa diulang.',
  visual: { kind: 'formation', caption: 'Bentuk sama dengan “sedang” — penanda rutin yang mengubah maknanya.', items: [
    { label: 'PENANDA RUTIN', form: '毎日[まいにち]', description: 'setiap hari — kunci kebiasaan' },
    { label: 'BENTUK TE', form: '勉強[べんきょう]して', description: 'dari 勉強[べんきょう]します' },
    { label: 'MASIH BERJALAN', form: '勉強[べんきょう]しています', description: 'rutin belajar sampai sekarang' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kegiatan ini berulang secara rutin?',
    'Ubah kata kerjanya ke bentuk te, lalu tambah います.',
    'Tambahkan penanda rutin: 毎日[まいにち]、毎週[まいしゅう]、毎朝[まいあさ].',
    'Periksa: kalau hanya sekali dan sedang terjadi, itu progresif (G096).'
  ], borderline: { situation: 'Teman bertanya apa yang kamu lakukan setiap minggu. Kamu bermain tenis setiap minggu.', choice: '毎週[まいしゅう]、テニスをしています。', reason: 'Kegiatannya berulang setiap minggu dan masih berjalan — ています kebiasaan, bukan ます biasa saja dan bukan progresif.' } },
  comparison: { title: 'Rutin vs sedang terjadi', leftLabel: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]しています。', rightLabel: '今[いま]、日本語[にほんご]を勉強[べんきょう]しています。', rows: [
    { aspect: 'Isi utama', left: 'Belajar setiap hari (kebiasaan).', right: 'Sedang belajar sekarang.' },
    { aspect: 'Waktu', left: 'Berulang, masih berjalan.', right: 'Sekali, saat ini.' },
    { aspect: 'Penanda waktu', left: '毎日[まいにち].', right: '今[いま].' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rutinitas pagimu kepada teman.', ja: '私[わたし]は毎朝[まいあさ]、6時[じ]に起[お]きています。', translation: 'Saya bangun jam 6 setiap pagi.', note: '毎朝[まいあさ] menandai kebiasaan; 起[お]きています = rutin bangun, bukan sedang bangun sekarang.' },
    { kind: 'dialogue', context: 'Teman bertanya kegiatan rutinmu setiap minggu.', ja: 'A：毎週[まいしゅう]、何[なに]をしていますか。\nB：毎週[まいしゅう]、図書館[としょかん]で本[ほん]を読[よ]んでいます。', translation: 'A: Setiap minggu, kamu melakukan apa?\nB: Setiap minggu, saya membaca buku di perpustakaan.', note: 'Pertanyaan dan jawaban sama-sama memakai penanda rutin 毎週[まいしゅう] dan ています.' },
    { kind: 'reading', context: 'Kamu menulis tiga kebiasaanmu dalam seminggu.', ja: '私[わたし]は毎日[まいにち]日本語[にほんご]を勉強[べんきょう]しています。毎朝[まいあさ]、公園[こうえん]で走[はし]っています。毎週[まいしゅう]日曜日[にちようび]、友達[ともだち]とテニスをしています。', translation: 'Saya belajar bahasa Jepang setiap hari. Setiap pagi saya berlari di taman. Setiap hari Minggu saya bermain tenis bersama teman.', note: 'Tiga kegiatan, tiga penanda rutin — semuanya kebiasaan yang masih berjalan.' }
  ],
  production: { prompt: 'Teman bertanya kegiatan rutinmu. Jawab dengan satu kebiasaan setiap minggu.', given: ['毎週[まいしゅう] — setiap minggu', 'テニスをします — bermain tenis', '図書館[としょかん]で本[ほん]を読[よ]みます — membaca buku di perpustakaan'], rubric: ['Kata kerja memakai bentuk te + います.', 'Penanda rutin 毎週[まいしゅう] ada di kalimat.', 'Kegiatan yang dipilih adalah kegiatan yang bisa diulang.'], sample: '毎週[まいしゅう]、テニスをしています。', translation: 'Setiap minggu, saya bermain tenis.', note: 'Jangan memakai 今[いま] — itu menandai progresif, bukan kebiasaan.' },
  questions: [
    { prompt: 'Teman bertanya kegiatan rutinmu setiap pagi. Kamu berlari setiap pagi. Pilih jawabanmu.', stem: '', options: ['今[いま]、走[はし]っています。', '毎朝[まいあさ]、走[はし]っています。', '昨日[きのう]、走[はし]りました。', '明日[あした]、走[はし]ります。'], answer: 1, feedback: ['今[いま] menandai kegiatan yang sedang terjadi sekarang, bukan rutinitas.', 'Tepat. 毎朝[まいあさ] + ています menyatakan kebiasaan berlari setiap pagi.', '走[はし]りました menyatakan sudah berlari kemarin — satu kejadian lampau.', '走[はし]ります menyatakan akan berlari besok — bukan kebiasaan.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '私[わたし]は毎週[まいしゅう]、テニスをしています。', options: ['Pembicara sedang bermain tenis sekarang.', 'Pembicara bermain tenis setiap minggu sebagai kebiasaan.', 'Pembicara sudah berhenti bermain tenis.', 'Pembicara akan bermain tenis sekali saja.'], answer: 1, feedback: ['Tidak ada 今[いま]; kalimat ini bukan tentang saat ini.', 'Tepat. 毎週[まいしゅう] + ています menandai kebiasaan yang masih berjalan.', 'Kalimat ini menyatakan kebiasaan masih berjalan, bukan sudah berhenti.', '毎週[まいしゅう] berarti berulang setiap minggu, bukan sekali saja.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '毎週[まいしゅう]、テニスをしますいます。', options: ['毎週[まいしゅう]、テニスをしています。', '毎週[まいしゅう]、テニスをします。', '今[いま]、テニスをしています。', '毎週[まいしゅう]、テニスをしました。'], answer: 0, feedback: ['Tepat. Bentuk te して + います; jangan menumpuk ます dan います.', 'Kalimat ini gramatikal, tetapi bab ini melatih kebiasaan dengan ています.', '今[いま] mengubah maknanya menjadi progresif — sedang bermain sekarang.', 'しました menyatakan sudah bermain (lampau), bukan kebiasaan yang berjalan.'] },
    { prompt: 'Lengkapi kalimat tentang kebiasaan: seseorang belajar bahasa Jepang setiap hari.', stem: '毎日[まいにち]、日本語[にほんご]を＿＿。', options: ['勉強[べんきょう]します', '勉強[べんきょう]しています', '勉強[べんきょう]しました', '勉強[べんきょう]しません'], answer: 1, feedback: ['勉強[べんきょう]します gramatikal untuk kebiasaan, tetapi soal ini melatih pola ています.', 'Tepat. 勉強[べんきょう]しています dengan 毎日[まいにち] menyatakan kebiasaan yang masih berjalan.', '勉強[べんきょう]しました menyatakan sudah belajar (lampau).', '勉強[べんきょう]しません adalah negatif — tidak belajar.'] }
  ],
  formation: { steps: [{ from: '泳[およ]ぎます', to: '泳[およ]いで → 毎週[まいしゅう]、泳[およ]いでいます。', note: 'Ubah ke bentuk te, tambah います, dan sertakan penanda rutin.' }], rows: [
    { base: '走[はし]ります', formed: '毎朝[まいあさ]、走[はし]っています。', note: '走[はし]って + います.' },
    { base: '食[た]べます', formed: '毎朝[まいあさ]、パンを食[た]べています。', note: '食[た]べて + います.' },
    { base: 'します', formed: '毎週[まいしゅう]、テニスをしています。', note: 'して + います.' },
    { base: '来[き]ます', formed: '毎週[まいしゅう]、学校[がっこう]へ来[き]ています。', note: '来[き]て + います.' }
  ], note: 'Bentuknya sama dengan progresif (G096). Bedanya hanya penanda waktu: 毎日[まいにち]・毎朝[まいあさ]・毎週[まいしゅう] untuk kebiasaan, 今[いま] untuk progresif.' },
  mistakes: [
    { wrong: '今[いま]、毎日[まいにち]走[はし]っています。', right: '毎日[まいにち]、走[はし]っています。', reason: '今[いま] dan 毎日[まいにち] bertabrakan: pilih satu penanda waktu.' },
    { wrong: '毎週[まいしゅう]、テニスをしますいます。', right: '毎週[まいしゅう]、テニスをしています。', reason: 'います menempel pada bentuk te, bukan pada bentuk ます.' }
  ]
};
