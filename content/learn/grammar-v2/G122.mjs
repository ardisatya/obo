export default {
  id: 'G122',
  title: 'Pengalaman dengan Vたことがあります',
  heading: '“Pernah...” — pengalaman yang sudah dilakukan.',
  definition: 'Vたことがあります menyatakan pengalaman: pernah melakukan sesuatu setidaknya sekali dalam hidup. Bentuk ta menandai perbuatannya sudah terjadi; ことがあります menambahkan makna “ada pengalaman itu”. Negatifnya: Vたことがありません — belum pernah.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '行[い]った', label: 'BENTUK TA', note: '行[い]きます → 行[い]った' },
      { form: 'こと', label: 'HAL / PENGALAMAN', note: 'membungkus perbuatan menjadi “hal”' },
      { form: 'があります', label: 'ADA', note: 'pengalaman itu ada' }
    ],
    caption: '日本[にほん]へ行[い]ったことがあります。 — “Saya pernah pergi ke Jepang.”',
    example: { ja: 'すしを食[た]べたことがあります。', translation: 'Saya pernah makan sushi. Sekali atau lebih — pengalaman itu ada.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk ta, tambah ことがあります.', pattern: 'V-ta ＋ ことがあります',
      groups: [
        { group: 'V1 (godan)', verb: '行[い]きます', stem: '行[い]った', result: '行[い]ったことがあります' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べた', result: '食[た]べたことがあります' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'した / 来[き]た', result: 'したことがあります / 来[き]たことがあります' }
      ],
      variants: [
        { use: 'Negatif', ja: '日本[にほん]へ行[い]ったことがありません。', translation: 'Saya belum pernah pergi ke Jepang.' },
        { use: 'Tanya', ja: 'すしを食[た]べたことがありますか。', translation: 'Apakah kamu pernah makan sushi?' },
        { use: 'Jawaban singkat', ja: 'はい、あります。／いいえ、ありません。', translation: 'Ya, pernah. / Tidak, belum pernah.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk ました di pola ini. 行[い]きましたことがあります salah — selalu bentuk ta biasa. Dan jangan memakai ことがあります untuk satu kejadian lampau yang spesifik: 昨日[きのう]、すしを食[た]べたことがあります aneh — untuk kejadian kemarin yang spesifik, pakai ました saja.'
    },
    examples: {
      heading: 'Tiga situasi pengalaman.',
      sentence: { label: '1 · Kalimat tunggal — pernah', ja: '私[わたし]は日本[にほん]へ行[い]ったことがあります。', translation: 'Saya pernah pergi ke Jepang.' },
      dialogue: {
        label: '2 · Dialog — bertanya pengalaman',
        turns: [
          { ja: 'A：すしを食[た]べたことがありますか。', translation: 'Apakah kamu pernah makan sushi?' },
          { ja: 'B：はい、あります。おいしかったです。', translation: 'Ya, pernah. Enak.' }
        ],
        note: 'Pertanyaan pengalaman memakai ことがありますか; jawaban singkatnya cukup はい、あります / いいえ、ありません.'
      },
      reading: { label: '3 · Bacaan singkat — pengalaman saya', ja: '私[わたし]は日本[にほん]へ行[い]ったことがあります。富士山[ふじさん]を見[み]たことがあります。すしを食[た]べたことがあります。でも、スキーをしたことがありません。', translation: 'Saya pernah pergi ke Jepang. Pernah melihat Gunung Fuji. Pernah makan sushi. Tetapi saya belum pernah bermain ski. Tiga “pernah”, satu “belum pernah”.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah yang ditanyakan adalah pengalaman — pernah atau belum pernah?',
        'Ubah kata kerjanya ke bentuk ta.',
        'Tambahkan ことがあります (atau ことがありません untuk negatif).',
        'Periksa: kalau kejadiannya spesifik dan waktunya jelas (kemarin, minggu lalu), pakai ました saja — bukan ことがあります.'
      ],
      borderlineTitle: 'Kasus batas: pengalaman vs kejadian lampau',
      borderline: 'すしを食[た]べたことがあります (pernah makan sushi) vs 昨日[きのう]、すしを食[た]べました (kemarin makan sushi). Yang pertama berbicara tentang pengalaman hidup — kapan pun itu terjadi. Yang kedua berbicara tentang satu kejadian spesifik kemarin. ことがあります tidak memakai penanda waktu spesifik seperti 昨日[きのう]; ました memakainya.'
    },
    comparison: {
      heading: 'Vたことがあります vs Vました — pernah vs sudah.', leftLabel: 'すしを食[た]べたことがあります。', rightLabel: '昨日[きのう]、すしを食[た]べました。',
      rows: [
        { aspect: 'Makna', left: 'Pernah — pengalaman hidup', right: 'Sudah — satu kejadian spesifik' },
        { aspect: 'Waktu', left: 'Tidak spesifik — kapan pun', right: 'Spesifik — kemarin, minggu lalu' },
        { aspect: 'Negatif', left: '食[た]べたことがありません — belum pernah', right: '食[た]べませんでした — tidak makan (saat itu)' }
      ],
      note: 'Pasangan bentuk ta lainnya: Vた＋N (G110) menerangkan kata benda (読[よ]んだ本[ほん]), dan Vた後[あと]で (G123) berarti “sesudah melakukan”. Ketiganya memakai bentuk ta yang sama untuk menandai “sudah selesai” — yang mengikutinya yang berbeda.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '日本[にほん]へ行[い]きましたことがあります。', right: '日本[にほん]へ行[い]ったことがあります。', reason: 'Pola ini memakai bentuk ta biasa, bukan bentuk ました.' },
        { wrong: '昨日[きのう]、すしを食[た]べたことがあります。', right: '昨日[きのう]、すしを食[た]べました。', reason: 'Kejadian spesifik kemarin memakai ました; ことがあります untuk pengalaman tanpa waktu spesifik.' },
        { wrong: 'すしを食[た]べることがあります。', right: 'すしを食[た]べたことがあります。', reason: 'Pengalaman memakai bentuk ta, bukan bentuk kamus — perbuatannya sudah terjadi.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vたことがあります = pernah melakukan: bentuk ta ＋ ことがあります.',
        'Negatifnya: Vたことがありません — belum pernah.',
        'Untuk kejadian spesifik dengan waktu jelas, pakai ました saja.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan satu hal yang pernah kamu lakukan dan satu hal yang belum pernah.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “pernah” yang berdiri sendiri: “Saya pernah makan sushi.” Bahasa Jepang memakai konstruksi ことがあります sesudah bentuk ta: 食[た]べたことがあります. “Belum pernah” juga berbeda: ことがありません, bukan sekadar “tidak pernah” dengan ません.',
  meaning: 'Vたことがあります menyatakan pengalaman — pernah melakukan sesuatu setidaknya sekali. 日本[にほん]へ行[い]ったことがあります berarti “saya pernah pergi ke Jepang”; berapa kali dan kapan tidak penting, yang penting pengalaman itu ada dalam hidup si pembicara.\n\nBentuknya: kata kerja bentuk ta + こと + があります. こと di sini membungkus perbuatan menjadi “hal”, dan があります menyatakan hal itu ada. Negatifnya mengganti あります dengan ありません: 行[い]ったことがありません berarti “belum pernah pergi”. Jawaban singkat untuk pertanyaan pengalaman cukup はい、あります / いいえ、ありません.\n\nBedakan dengan bentuk lampau biasa ました. 昨日[きのう]、すしを食[た]べました berbicara tentang satu kejadian spesifik kemarin. すしを食[た]べたことがあります berbicara tentang pengalaman hidup tanpa waktu spesifik. Karena itu ことがあります tidak pernah memakai penanda waktu seperti 昨日[きのう] atau 先週[せんしゅう].',
  visual: { kind: 'formation', caption: 'Bentuk ta menandai sudah terjadi — ことがあります menandai pengalaman itu ada.', items: [
    { label: 'BENTUK TA', form: '行[い]った', description: 'dari 行[い]きます' },
    { label: 'HAL', form: 'こと', description: 'perbuatan dibungkus menjadi “hal”' },
    { label: 'PENGALAMAN ADA', form: '行[い]ったことがあります', description: 'pernah pergi' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah ini tentang pengalaman — pernah atau belum pernah?',
    'Ubah kata kerjanya ke bentuk ta.',
    'Tambahkan ことがあります (atau ことがありません).',
    'Periksa: kalau waktunya spesifik (kemarin), pakai ました saja.'
  ], borderline: { situation: 'Teman bertanya apakah kamu pernah makan sushi. Kamu pernah makan sushi sekali, dua tahun lalu.', choice: 'はい、すしを食[た]べたことがあります。', reason: 'Waktunya tidak spesifik dan yang ditanyakan adalah pengalaman — ことがあります. 昨日[きのう]、食[た]べました hanya untuk kejadian spesifik kemarin.' } },
  comparison: { title: 'Pernah vs sudah (kejadian spesifik)', leftLabel: 'すしを食[た]べたことがあります。', rightLabel: '昨日[きのう]、すしを食[た]べました。', rows: [
    { aspect: 'Isi utama', left: 'Pernah makan sushi.', right: 'Makan sushi kemarin.' },
    { aspect: 'Waktu', left: 'Tidak spesifik.', right: 'Spesifik — kemarin.' },
    { aspect: 'Negatif', left: '食[た]べたことがありません.', right: '食[た]べませんでした.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan pengalamanmu kepada teman.', ja: '私[わたし]は富士山[ふじさん]を見[み]たことがあります。', translation: 'Saya pernah melihat Gunung Fuji.', note: '見[み]たことがあります: bentuk ta 見[み]た + ことがあります — pengalaman, tanpa waktu spesifik.' },
    { kind: 'dialogue', context: 'Teman bertanya apakah kamu pernah pergi ke Jepang.', ja: 'A：日本[にほん]へ行[い]ったことがありますか。\nB：はい、あります。去年[きょねん]行[い]きました。', translation: 'A: Apakah kamu pernah pergi ke Jepang?\nB: Ya, pernah. Saya pergi tahun lalu.', note: 'Jawaban singkat はい、あります, lalu detail waktunya memakai ました (去年[きょねん]行[い]きました).' },
    { kind: 'reading', context: 'Kamu menulis tiga pengalamanmu.', ja: '私[わたし]はすしを食[た]べたことがあります。富士山[ふじさん]を見[み]たことがあります。でも、スキーをしたことがありません。', translation: 'Saya pernah makan sushi. Pernah melihat Gunung Fuji. Tetapi saya belum pernah bermain ski.', note: 'Dua “pernah” (ことがあります) dan satu “belum pernah” (ことがありません).' }
  ],
  production: { prompt: 'Teman bertanya pengalamanmu. Katakan satu hal yang pernah kamu lakukan dan satu hal yang belum pernah.', given: ['すしを食[た]べます — makan sushi', 'スキーをします — bermain ski', '日本[にほん]へ行[い]きます — pergi ke Jepang'], rubric: ['Kedua kalimat memakai bentuk ta + ことがあります / ことがありません.', 'Satu positif (pernah), satu negatif (belum pernah).', 'Tidak ada penanda waktu spesifik seperti 昨日[きのう].'], sample: 'すしを食[た]べたことがあります。でも、スキーをしたことがありません。', translation: 'Saya pernah makan sushi. Tetapi saya belum pernah bermain ski.', note: 'Jangan memakai ました — pengalaman memakai bentuk ta + ことがあります.' },
  questions: [
    { prompt: 'Teman bertanya apakah kamu pernah pergi ke Jepang. Kamu pernah pergi sekali. Pilih jawabanmu.', stem: '', options: ['日本[にほん]へ行[い]きました。', '日本[にほん]へ行[い]ったことがあります。', '日本[にほん]へ行[い]くことがあります。', '日本[にほん]へ行[い]っていません。'], answer: 1, feedback: ['行[い]きました menyatakan satu kejadian lampau — bukan “pernah” sebagai pengalaman.', 'Tepat. 行[い]ったことがあります menyatakan pengalaman pernah pergi.', 'Bentuk kamus 行[い]く salah — pengalaman memakai bentuk ta.', '行[い]っていません menyatakan tidak sedang pergi — bukan tentang pengalaman.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: 'すしを食[た]べたことがありません。', options: ['Pembicara tidak suka sushi.', 'Pembicara belum pernah makan sushi.', 'Pembicara tidak makan sushi kemarin.', 'Pembicara tidak akan makan sushi.'], answer: 1, feedback: ['Kalimat ini tidak menyatakan suka atau tidak suka — hanya pengalaman.', 'Tepat. ことがありません berarti belum pernah.', '“Tidak makan kemarin” memakai ませんでした — bukan ことがありません.', 'Kalimat ini tidak menyatakan rencana masa depan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '日本[にほん]へ行[い]きましたことがあります。', options: ['日本[にほん]へ行[い]ったことがあります。', '日本[にほん]へ行[い]くことがあります。', '日本[にほん]へ行[い]きました。', '日本[にほん]へ行[い]っています。'], answer: 0, feedback: ['Tepat. Pengalaman memakai bentuk ta biasa: 行[い]ったことがあります.', 'Bentuk kamus salah — pengalaman memakai bentuk ta.', 'Kalimat ini gramatikal, tetapi maknanya satu kejadian lampau, bukan “pernah”.', '行[い]っています berarti sedang pergi — bukan pengalaman.'] },
    { prompt: 'Lengkapi pertanyaan tentang pengalaman: apakah lawan bicara pernah melihat Gunung Fuji?', stem: '富士山[ふじさん]を見[み]たことが＿＿か。', options: ['あります', 'ありません', 'います', 'でした'], answer: 0, feedback: ['Tepat. 見[み]たことがありますか menanyakan pengalaman pernah melihat.', 'ありません dipakai untuk pernyataan negatif — bukan untuk pertanyaan “pernah?”.', 'います tidak dipakai dalam pola pengalaman ini.', 'でした tidak cocok dengan ことが — pola pengalaman memakai あります.'] }
  ],
  formation: { steps: [{ from: '行[い]きます', to: '行[い]った → 行[い]ったことがあります。', note: 'Ubah ke bentuk ta, tambah ことがあります.' }], rows: [
    { base: '見[み]ます', formed: '見[み]たことがあります。', note: 'Bentuk ta-nya 見[み]た.' },
    { base: '食[た]べます', formed: '食[た]べたことがあります。', note: 'Bentuk ta-nya 食[た]べた.' },
    { base: 'します', formed: 'したことがあります。', note: 'Bentuk ta-nya した.' },
    { base: '来[き]ます', formed: '来[き]たことがあります。', note: 'Bentuk ta-nya 来[き]た.' }
  ], note: 'Selalu bentuk ta biasa + ことがあります. Jangan memakai ました, bentuk kamus, atau penanda waktu spesifik.' },
  mistakes: [
    { wrong: '日本[にほん]へ行[い]きましたことがあります。', right: '日本[にほん]へ行[い]ったことがあります。', reason: 'Pola ini memakai bentuk ta biasa, bukan bentuk ました.' },
    { wrong: '昨日[きのう]、すしを食[た]べたことがあります。', right: '昨日[きのう]、すしを食[た]べました。', reason: 'Kejadian spesifik kemarin memakai ました; ことがあります untuk pengalaman tanpa waktu spesifik.' }
  ]
};
