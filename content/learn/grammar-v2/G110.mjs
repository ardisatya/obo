export default {
  id: 'G110',
  title: 'Menerangkan kata benda dengan Vた＋N',
  heading: '“Buku yang (sudah) dibaca” — perbuatan selesai menerangkan benda.',
  definition: 'Kata kerja bentuk ta (Vた) dapat ditaruh tepat sebelum kata benda untuk menerangkannya: 読[よ]んだ本[ほん] berarti “buku yang (sudah) dibaca”. Bentuk ta menandai perbuatan itu sudah selesai — cerminan dari Vる＋N (G109) yang menandai belum selesai.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '読[よ]んだ', label: 'BENTUK TA', note: '読[よ]みます → 読[よ]んだ' },
      { form: '（langsung menempel）', label: 'TANPA PARTIKEL', note: 'tidak ada の atau が di antaranya' },
      { form: '本[ほん]', label: 'KATA BENDA', note: 'benda yang diterangkan' }
    ],
    caption: '読[よ]んだ本[ほん] — “buku yang (sudah) dibaca”.',
    example: { ja: 'これは昨日[きのう]読[よ]んだ本[ほん]です。', translation: 'Ini buku yang saya baca kemarin. Vた menandai “sudah dilakukan”.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk ta, langsung tempel ke kata benda.', pattern: 'V-ta ＋ N',
      groups: [
        { group: 'V1 (godan)', verb: '読[よ]みます', stem: '読[よ]んだ', result: '読[よ]んだ本[ほん]（buku yang sudah dibaca）' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べた', result: '食[た]べたもの（hal yang sudah dimakan）' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'した / 来[き]た', result: 'した仕事[しごと] / 来[き]た人[ひと]' }
      ],
      variants: [
        { use: 'Dengan tempat', ja: '昨日[きのう]行[い]った店[みせ]', translation: 'Toko yang dikunjungi kemarin.' },
        { use: 'Dengan orang', ja: '日本語[にほんご]を教[おし]えた先生[せんせい]', translation: 'Guru yang (dulu) mengajar bahasa Jepang.' },
        { use: 'Negatif', ja: '読[よ]まなかった本[ほん]', translation: 'Buku yang tidak dibaca.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menyisipkan の atau が antara kata kerja dan kata benda. 読[よ]んだの本[ほん] salah — sama seperti G109, modifikasi nomina tidak memakai penghubung. Dan jangan memakai bentuk ました: 読[よ]みました本[ほん] salah — selalu bentuk ta biasa (tanpa ます).'
    },
    examples: {
      heading: 'Tiga situasi perbuatan selesai.',
      sentence: { label: '1 · Kalimat tunggal — benda yang sudah dipakai', ja: 'これは昨日[きのう]読[よ]んだ本[ほん]です。', translation: 'Ini buku yang saya baca kemarin.' },
      dialogue: {
        label: '2 · Dialog — mencari barang',
        turns: [
          { ja: 'A：昨日[きのう]買[か]った本[ほん]はどこにありますか。', translation: 'Buku yang dibeli kemarin ada di mana?' },
          { ja: 'B：机[つくえ]の上[うえ]にあります。', translation: 'Ada di atas meja.' }
        ],
        note: '昨日[きのう]買[か]った本[ほん] — bentuk ta 買[か]った menerangkan 本[ほん]; pembeliannya sudah selesai kemarin.'
      },
      reading: { label: '3 · Bacaan singkat — kemarin', ja: '昨日[きのう]は楽[たの]しい日[ひ]でした。昨日[きのう]行[い]った店[みせ]は新[あたら]しい店[みせ]でした。昨日[きのう]食[た]べた料理[りょうり]はおいしかったです。', translation: 'Kemarin adalah hari yang menyenangkan. Toko yang dikunjungi kemarin adalah toko baru. Masakan yang dimakan kemarin enak. Tiga perbuatan selesai menerangkan tiga benda.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kata benda itu perlu diterangkan dengan suatu perbuatan?',
        'Apakah perbuatan itu sudah selesai?',
        'Ubah kata kerjanya ke bentuk ta.',
        'Taruh bentuk ta tepat sebelum kata benda, tanpa partikel di antaranya.'
      ],
      borderlineTitle: 'Kasus batas: Vた＋N vs Vる＋N',
      borderline: '昨日[きのう]読[よ]んだ本[ほん] (buku yang dibaca kemarin) vs 明日[あした]読[よ]む本[ほん] (buku yang akan dibaca besok). Kata kerja yang sama, kata benda yang sama — yang membedakan hanya waktunya: sudah selesai → Vた (G110); belum selesai → Vる (G109). Kalau tidak ada penanda waktu, konteks yang memutuskan.'
    },
    comparison: {
      heading: 'Vた＋N vs Vる＋N — sudah vs belum.', leftLabel: '昨日[きのう]読[よ]んだ本[ほん]', rightLabel: '明日[あした]読[よ]む本[ほん]',
      rows: [
        { aspect: 'Waktu perbuatan', left: 'Sudah selesai', right: 'Belum selesai: akan / sedang / biasa' },
        { aspect: 'Bentuk kata kerja', left: 'Bentuk ta (Vた)', right: 'Bentuk kamus (Vる)' },
        { aspect: 'Contoh', left: '買[か]った本[ほん] — buku yang sudah dibeli', right: '買[か]う本[ほん] — buku yang akan dibeli' }
      ],
      note: 'Bentuk ta juga dipakai untuk pengalaman (G122: 行[い]ったことがあります) dan “sesudah” (G123: 食[た]べた後[あと]で). Di ketiga pola itu, bentuk ta sama-sama menandai “sudah selesai” — tetapi yang mengikutinya berbeda: kata benda (G110), ことがあります (G122), atau 後[あと]で (G123).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '読[よ]んだの本[ほん]', right: '読[よ]んだ本[ほん]', reason: 'Modifikasi nomina tidak memakai penghubung の — kata kerja langsung menempel pada kata benda.' },
        { wrong: '読[よ]みました本[ほん]', right: '読[よ]んだ本[ほん]', reason: 'Yang menempel pada kata benda adalah bentuk ta biasa, bukan bentuk ました.' },
        { wrong: '明日[あした]読[よ]んだ本[ほん]', right: '明日[あした]読[よ]む本[ほん]', reason: 'Perbuatan yang akan dilakukan besok memakai bentuk kamus (G109), bukan bentuk ta.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vた＋N = kata kerja bentuk ta menerangkan kata benda, tanpa penghubung.',
        'Nuansanya sudah selesai — cerminan Vる＋N (G109) yang belum selesai.',
        'Bentuk ta juga menandai “sudah” di G122 dan G123 — yang mengikutinya yang berbeda.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: “Ini buku yang saya baca kemarin.”' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “yang” yang sama untuk perbuatan selesai dan belum selesai: “buku yang dibaca kemarin” dan “buku yang akan dibaca besok”. Bahasa Jepang membedakan bentuk kata kerjanya: sudah selesai memakai bentuk ta (読[よ]んだ本[ほん]), belum selesai memakai bentuk kamus (読[よ]む本[ほん]).',
  meaning: 'Vた＋N dipakai ketika sebuah kata benda perlu diterangkan dengan perbuatan yang sudah selesai. 読[よ]んだ本[ほん] berarti “buku yang (sudah) dibaca” — pembacaannya sudah terjadi, misalnya kemarin. Kata kerja ditaruh dalam bentuk ta tepat sebelum kata benda, tanpa partikel apa pun di antaranya.\n\nBentuk ta di sini sama dengan bentuk ta pada kalimat lampau biasa: 読[よ]みました dan 読[よ]んだ berasal dari perubahan yang sama, hanya saja yang satu memakai ます dan yang satu tidak. Karena itu, menguasai bentuk ta lampau berarti sudah setengah menguasai pola ini.\n\nBedakan dengan Vる＋N (G109): perbuatan yang belum selesai memakai bentuk kamus. 明日[あした]読[よ]む本[ほん] berarti “buku yang akan dibaca besok”. Penanda waktu adalah petunjuk tercepat: 昨日[きのう] dan 先週[せんしゅう] menunjuk Vた; 明日[あした] dan 来週[らいしゅう] menunjuk Vる.',
  visual: { kind: 'formation', caption: 'Bentuk ta menempel langsung — perbuatan sudah selesai, bendanya diterangkan.', items: [
    { label: 'BENTUK TA', form: '読[よ]んだ', description: 'dari 読[よ]みます' },
    { label: 'TANPA PENGHUBUNG', form: '（langsung）', description: 'tidak ada の atau が' },
    { label: 'KATA BENDA', form: '読[よ]んだ本[ほん]', description: 'buku yang (sudah) dibaca' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kata benda ini perlu diterangkan dengan suatu perbuatan?',
    'Apakah perbuatan itu sudah selesai?',
    'Ubah kata kerjanya ke bentuk ta.',
    'Taruh bentuk ta tepat sebelum kata benda, tanpa partikel.'
  ], borderline: { situation: 'Kamu menunjukkan buku kepada teman dan berkata buku itu kamu baca kemarin.', choice: 'これは昨日[きのう]読[よ]んだ本[ほん]です。', reason: 'Perbuatan membaca sudah selesai — kemarin. Bentuk ta menandai “sudah”; bentuk kamus (G109) akan berarti akan dibaca.' } },
  comparison: { title: 'Sudah dibaca vs akan dibaca', leftLabel: '昨日[きのう]読[よ]んだ本[ほん]', rightLabel: '明日[あした]読[よ]む本[ほん]', rows: [
    { aspect: 'Isi utama', left: 'Buku yang dibaca kemarin.', right: 'Buku yang akan dibaca besok.' },
    { aspect: 'Waktu', left: 'Sudah selesai.', right: 'Belum selesai.' },
    { aspect: 'Bentuk', left: 'Bentuk ta.', right: 'Bentuk kamus.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menunjukkan buku yang kamu baca kemarin.', ja: 'これは昨日[きのう]読[よ]んだ本[ほん]です。', translation: 'Ini buku yang saya baca kemarin.', note: '読[よ]んだ本[ほん]: bentuk ta 読[よ]んだ menerangkan 本[ほん]; perbuatan sudah selesai.' },
    { kind: 'dialogue', context: 'Kamu mencari buku yang kamu beli kemarin.', ja: 'A：昨日[きのう]買[か]った本[ほん]はどこにありますか。\nB：机[つくえ]の上[うえ]にあります。', translation: 'A: Buku yang dibeli kemarin ada di mana?\nB: Ada di atas meja.', note: '買[か]った本[ほん]: bentuk ta 買[か]った menerangkan 本[ほん].' },
    { kind: 'reading', context: 'Kamu menulis tentang kemarin.', ja: '昨日[きのう]は楽[たの]しい日[ひ]でした。昨日[きのう]行[い]った公園[こうえん]は大[おお]きい公園[こうえん]でした。昨日[きのう]食[た]べた料理[りょうり]はおいしかったです。', translation: 'Kemarin adalah hari yang menyenangkan. Taman yang dikunjungi kemarin adalah taman besar. Masakan yang dimakan kemarin enak.', note: 'Tiga modifikasi nomina bentuk ta: 行[い]った公園[こうえん]、食[た]べた料理[りょうり] — semuanya perbuatan yang sudah selesai.' }
  ],
  production: { prompt: 'Tunjukkan sebuah buku dan katakan itu buku yang kamu baca kemarin.', given: ['これ — ini', '昨日[きのう] — kemarin', '読[よ]みます — membaca', '本[ほん] — buku'], rubric: ['Kata kerja memakai bentuk ta.', 'Bentuk ta menempel langsung pada 本[ほん] tanpa penghubung.', '昨日[きのう] menunjukkan perbuatan sudah terjadi.'], sample: 'これは昨日[きのう]読[よ]んだ本[ほん]です。', translation: 'Ini buku yang saya baca kemarin.', note: 'Jangan memakai 読[よ]みました atau 読[よ]んだの — bentuk ta biasa langsung menempel.' },
  questions: [
    { prompt: 'Kamu menunjukkan buku yang kamu baca kemarin. Pilih kalimatmu.', stem: '', options: ['これは昨日[きのう]読[よ]む本[ほん]です。', 'これは昨日[きのう]読[よ]んだ本[ほん]です。', 'これは昨日[きのう]読[よ]みました本[ほん]です。', 'これは昨日[きのう]読[よ]んだの本[ほん]です。'], answer: 1, feedback: ['読[よ]む berarti akan dibaca — padahal bukunya sudah dibaca kemarin (G109).', 'Tepat. 読[よ]んだ本[ほん]: bentuk ta menerangkan buku yang sudah dibaca.', 'Bentuk ました tidak bisa menerangkan kata benda — pakai bentuk ta biasa.', 'Modifikasi nomina tidak memakai の sebagai penghubung.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: 'これは昨日[きのう]買[か]った本[ほん]です。', options: ['Buku itu akan dibeli besok.', 'Buku itu sedang dibeli sekarang.', 'Buku itu sudah dibeli kemarin.', 'Buku itu tidak akan dibeli.'], answer: 2, feedback: ['“Akan dibeli” memakai bentuk kamus: 買[か]う本[ほん] (G109).', '“Sedang dibeli” tetap memakai bentuk kamus 買[か]う, bukan bentuk ta.', 'Tepat. 買[か]った本[ほん] dengan 昨日[きのう] berarti buku yang sudah dibeli kemarin.', 'Kalimat ini menyatakan buku sudah dibeli — bukan tidak akan dibeli.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '昨日[きのう]食[た]べました料理[りょうり]はおいしかったです。', options: ['昨日[きのう]食[た]べた料理[りょうり]はおいしかったです。', '昨日[きのう]食[た]べる料理[りょうり]はおいしかったです。', '昨日[きのう]食[た]べたの料理[りょうり]はおいしかったです。', '昨日[きのう]食[た]べます料理[りょうり]はおいしかったです。'], answer: 0, feedback: ['Tepat. Bentuk ta 食[た]べた menerangkan 料理[りょうり].', '食[た]べる berarti akan dimakan — padahal masakannya sudah dimakan kemarin (G109).', 'Modifikasi nomina tidak memakai の sebagai penghubung.', 'Bentuk ます tidak bisa menerangkan kata benda.'] },
    { prompt: 'Lengkapi kalimat: “toko yang dikunjungi kemarin”.', stem: '昨日[きのう]行[い]＿＿店[みせ]は新[あたら]しい店[みせ]でした。', options: ['く', 'きます', 'った', 'きました'], answer: 2, feedback: ['行[い]く adalah bentuk kamus — untuk perbuatan yang belum selesai (G109).', '行[い]きます adalah bentuk ます — tidak bisa menerangkan kata benda.', 'Tepat. 行[い]った店[みせ] = toko yang dikunjungi kemarin.', '行[い]きました adalah bentuk ました — tidak bisa menerangkan kata benda.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]んだ → 読[よ]んだ本[ほん]。', note: 'Ubah ke bentuk ta, lalu tempel langsung pada kata benda.' }], rows: [
    { base: '書[か]きます', formed: '書[か]いた手紙[てがみ]。', note: 'Surat yang (sudah) ditulis.' },
    { base: '食[た]べます', formed: '食[た]べたもの。', note: 'Hal yang (sudah) dimakan.' },
    { base: 'します', formed: 'した仕事[しごと]。', note: 'Pekerjaan yang (sudah) dilakukan.' },
    { base: '来[き]ます', formed: '来[き]た人[ひと]。', note: 'Orang yang (sudah) datang.' }
  ], note: 'Selalu bentuk ta biasa (tanpa ます). Bentuk ます, bentuk kamus untuk perbuatan selesai, dan の tidak pernah muncul antara kata kerja dan kata benda di pola ini.' },
  mistakes: [
    { wrong: '読[よ]んだの本[ほん]', right: '読[よ]んだ本[ほん]', reason: 'Modifikasi nomina tidak memakai penghubung の.' },
    { wrong: '読[よ]みました本[ほん]', right: '読[よ]んだ本[ほん]', reason: 'Yang menerangkan kata benda adalah bentuk ta biasa, bukan bentuk ました.' }
  ]
};
