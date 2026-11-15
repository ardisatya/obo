export default {
  id: 'G002',
  title: 'Menyatakan bukan sesuatu dengan Nではありません',
  heading: '“Bukan...” — menyangkal predikat kata benda dengan sopan.',
  definition: 'Bahasa Indonesia menyangkal dengan “bukan” sebelum kata benda: “Saya bukan guru.” Bahasa Jepang menaruh penyangkalan di akhir kalimat: kata benda tetap di depan, lalu ではありません menutup kalimat dengan sopan.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '先生[せんせい]', label: 'KATA BENDA', note: 'Hal yang disangkal: guru, pelajar, orang Jepang.' },
      { form: 'では', label: 'PENANDA PENYANGKALAN', note: 'では membuka bentuk negatif dari です.' },
      { form: 'ありません', label: 'BENTUK SOPAN NEGATIF', note: 'Penutup sopan yang menyatakan “bukan”.' }
    ],
    caption: '私[わたし]は先生[せんせい]ではありません。— “Saya bukan guru.” Kata bendanya tetap, penutupnya yang berubah.',
    example: { ja: '山田[やまだ]さんは学生[がくせい]ではありません。', translation: 'Yamada bukan pelajar. Penyangkalan sopan tentang orang lain.' }
  },
  verbPages: {
    formation: {
      heading: 'Kata benda dulu, ではありません menutupnya.', pattern: 'N ＋ ではありません',
      groups: [
        { group: 'Profesi', verb: '先生[せんせい]です', stem: '先生[せんせい]', result: '先生[せんせい]ではありません' },
        { group: 'Status', verb: '学生[がくせい]です', stem: '学生[がくせい]', result: '学生[がくせい]ではありません' },
        { group: 'Kewarganegaraan', verb: '日本人[にほんじん]です', stem: '日本人[にほんじん]', result: '日本人[にほんじん]ではありません' }
      ],
      variants: [
        { use: 'Pernyataan', ja: '私[わたし]は医者[いしゃ]ではありません。', translation: 'Saya bukan dokter.' },
        { use: 'Pertanyaan', ja: '田中[たなか]さんは先生[せんせい]ではありませんか。', translation: 'Apakah Tanaka bukan guru?' },
        { use: 'Jawaban singkat', ja: 'いいえ、会社員[かいしゃいん]ではありません。', translation: 'Tidak, (saya) bukan karyawan perusahaan.' }
      ],
      note: 'Yang tidak boleh dilakukan: ではありません hanya menempel pada kata benda. Jangan menaruhnya setelah kata kerja, dan jangan menambahkan です lagi sesudahnya — ではありません sudah lengkap sebagai penutup.'
    },
    examples: {
      heading: 'Tiga situasi penyangkalan.',
      sentence: { label: '1 · Kalimat tunggal — memperkenalkan diri', ja: '私[わたし]は日本人[にほんじん]ではありません。', translation: 'Saya bukan orang Jepang.' },
      dialogue: {
        label: '2 · Dialog — meluruskan dugaan',
        turns: [
          { ja: 'A：山田[やまだ]さんは先生[せんせい]ですか。', translation: 'Apakah Yamada guru?' },
          { ja: 'B：いいえ、先生[せんせい]ではありません。学生[がくせい]です。', translation: 'Tidak, (dia) bukan guru. (Dia) pelajar.' }
        ],
        note: 'Pola jawabannya tetap: sangkal dulu dengan ではありません, lalu beri yang benar dengan です.'
      },
      reading: { label: '3 · Bacaan singkat — keluarga', ja: '父[ちち]は医者[いしゃ]ではありません。母[はは]は先生[せんせい]ではありません。私[わたし]は学生[がくせい]です。', translation: 'Ayah bukan dokter. Ibu bukan guru. Saya pelajar.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kata bendanya — apa yang hendak disangkal?',
        'Taruh kata benda itu sebelum penutup, setelah topik dengan は.',
        'Tutup dengan ではありません, bukan dengan です.',
        'Kalau mau memberi yang benar, sambung dengan kalimat です.'
      ],
      borderlineTitle: 'Kasus batas: menyangkal dugaan orang lain',
      borderline: 'Ketika seseorang menduga kamu guru dan kamu bukan, jawaban yang tepat adalah 私[わたし]は先生[せんせい]ではありません。Kalimat itu tidak mengatakan kamu apa — ia hanya menolak dugaan itu. Tambahkan kalimat kedua (学生[がくせい]です) kalau kamu mau memberi tahu yang benar.'
    },
    comparison: {
      heading: 'ではありません vs です — menyangkal vs menyatakan.', leftLabel: '～ではありません', rightLabel: '～です',
      rows: [
        { aspect: 'Makna', left: 'Bukan hal itu', right: 'Hal itu' },
        { aspect: 'Contoh', left: '私[わたし]は先生[せんせい]ではありません。', right: '私[わたし]は先生[せんせい]です。' },
        { aspect: 'Dipakai saat', left: 'Meluruskan dugaan yang salah', right: 'Memperkenalkan atau menyatakan identitas' }
      ],
      note: 'Pasangan ini adalah dua sisi predikat kata benda yang sama: ganti penutupnya, dan maknanya berbalik. Bentuk lampaunya dipelajari di U10 (G064: じゃありませんでした).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '私[わたし]は先生[せんせい]ですではありません。', right: '私[わたし]は先生[せんせい]ではありません。', reason: 'です dan ではありません tidak boleh ditumpuk. Pilih satu penutup saja.' },
        { wrong: '私[わたし]は先生[せんせい]ありません。', right: '私[わたし]は先生[せんせい]ではありません。', reason: 'Tanpa では, kalimatnya kehilangan penanda penyangkalan. Bentuk lengkapnya ではありません.' },
        { wrong: '私[わたし]は先生[せんせい]ではありませんです。', right: '私[わたし]は先生[せんせい]ではありません。', reason: 'ではありません sudah lengkap sebagai penutup. Jangan menambahkan です lagi di belakangnya.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'ではありません menyangkal predikat kata benda: N ＋ ではありません.',
        'です dan ではありません tidak pernah dipakai bersamaan.',
        'Sangkal dulu, beri yang benar sesudahnya: ～ではありません。～です。'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa kamu bukan guru, melainkan pelajar.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menaruh “bukan” sebelum kata benda: “Saya bukan guru.” Bahasa Jepang menaruh penyangkalan di akhir: 先生[せんせい]ではありません. Urutannya terbalik dari kebiasaan bahasa Indonesia, jadi jangan menerjemahkan kata demi kata dari depan.',
  meaning: 'ではありません adalah penutup kalimat yang menyangkal identitas atau jenis sesuatu. Polanya selalu kata benda dulu, lalu ではありません: 私[わたし]は学生[がくせい]ではありません — “Saya bukan pelajar.” Kata bendanya tidak berubah; yang berubah hanya penutupnya dari です menjadi ではありません.\n\nGunakan pola ini ketika dugaan orang lain salah dan perlu diluruskan. Teman mengira kamu guru, padahal kamu pelajar — jawaban yang tepat adalah menyangkal dulu, baru memberi yang benar. Satu kalimat penyangkalan saja sudah lengkap; kalimat kedua dengan です hanya tambahan kalau kamu mau menjelaskan.\n\nPerhatikan bahwa ではありません hanya bekerja untuk kata benda. Ia tidak bisa menyangkal kata kerja — untuk itu ada ません (G020, U04). Dan jangan menumpuk penutup: ですではありません bukan kalimat yang benar, karena satu kalimat hanya punya satu penutup predikat.',
  visual: { kind: 'formation', caption: 'Kata bendanya tetap — penutupnya yang berbalik dari です menjadi ではありません.', items: [
    { label: 'Yang dibicarakan', form: '私[わたし]は', description: 'Topik kalimat, tetap sama.' },
    { label: 'Kata benda', form: '先生[せんせい]', description: 'Hal yang disangkal.' },
    { label: 'Penutup negatif', form: 'ではありません', description: '“Bukan” — menutup kalimat dengan sopan.' }
  ] },
  decisions: { steps: [
    'Tentukan kata benda yang hendak disangkal.',
    'Taruh kata benda itu setelah topik dengan は.',
    'Tutup kalimat dengan ではありません.',
    'Periksa: tidak ada です lain yang menumpuk di belakangnya.'
  ], borderline: { situation: 'Teman baru mengira kamu dokter karena kamu membawa tas medis, padahal kamu pelajar.', choice: '私[わたし]は医者[いしゃ]ではありません。学生[がくせい]です。', reason: 'ではありません menolak dugaan “dokter” itu, dan kalimat kedua memberi identitas yang benar. Hanya menjawab 学生[がくせい]です tanpa menyangkal juga bisa dimengerti, tetapi dugaan yang salah tidak diluruskan secara langsung.' } },
  comparison: { title: 'Menyangkal atau menyatakan', leftLabel: '私[わたし]は先生[せんせい]ではありません。', rightLabel: '私[わたし]は先生[せんせい]です。', rows: [
    { aspect: 'Makna', left: 'Saya bukan guru.', right: 'Saya guru.' },
    { aspect: 'Penutup', left: 'ではありません.', right: 'です.' },
    { aspect: 'Dipakai saat', left: 'Dugaan orang lain salah.', right: 'Memperkenalkan diri.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Saat perkenalan, kamu menjelaskan bahwa kamu bukan orang Jepang.', ja: '私[わたし]は日本人[にほんじん]ではありません。', translation: 'Saya bukan orang Jepang.', note: '日本人[にほんじん] adalah kata benda, jadi penyangkalannya memakai ではありません.' },
    { kind: 'dialogue', context: 'Teman menanyakan apakah Yamada seorang guru.', ja: 'A：山田[やまだ]さんは先生[せんせい]ですか。\nB：いいえ、先生[せんせい]ではありません。学生[がくせい]です。', translation: 'A: Apakah Yamada guru?\nB: Tidak, (dia) bukan guru. (Dia) pelajar.', note: 'Jawaban lengkap: sangkal dengan ではありません, lalu beri yang benar dengan です.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang keluargamu.', ja: '父[ちち]は医者[いしゃ]ではありません。母[はは]は先生[せんせい]ではありません。私[わたし]は学生[がくせい]です。', translation: 'Ayah bukan dokter. Ibu bukan guru. Saya pelajar.', note: 'Dua penyangkalan dan satu pernyataan — semuanya predikat kata benda.' }
  ],
  production: { prompt: 'Katakan bahwa kamu bukan guru, melainkan pelajar.', given: ['私[わたし]は — saya', '先生[せんせい] — guru', '学生[がくせい] — pelajar'], rubric: ['Penyangkalan memakai ではありません setelah kata benda.', 'Identitas yang benar memakai です.', 'Tidak ada penutup ganda dalam satu kalimat.'], sample: '私[わたし]は先生[せんせい]ではありません。学生[がくせい]です。', translation: 'Saya bukan guru. Saya pelajar.', note: 'Dua kalimat pendek lebih jelas daripada satu kalimat panjang yang menumpuk penutup.' },
  questions: [
    { prompt: 'Teman mengira kamu guru. Kamu pelajar. Pilih jawaban yang meluruskan dugaan itu.', stem: '', options: ['私[わたし]は先生[せんせい]です。', '私[わたし]は先生[せんせい]ではありません。学生[がくせい]です。', '私[わたし]は学生[がくせい]です。', '私[わたし]は先生[せんせい]ではありませんか。'], answer: 1, feedback: ['Kalimat ini menyatakan kamu guru — justru menguatkan dugaan yang salah.', 'Tepat. ではありません menyangkal “guru”, lalu 学生[がくせい]です memberi identitas yang benar.', 'Kalimat ini benar, tetapi hanya memberi identitas tanpa menyangkal dugaan “guru” secara langsung.', 'Ini bentuk pertanyaan, bukan pernyataan penyangkalan. Jawaban untuk dugaan butuh pernyataan, bukan pertanyaan.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '佐藤[さとう]さんは会社員[かいしゃいん]ではありません。', options: ['Sato bukan karyawan perusahaan.', 'Sato adalah karyawan perusahaan.', 'Sato dulu karyawan perusahaan.', 'Sato bertanya apakah dia karyawan perusahaan.'], answer: 0, feedback: ['Tepat. ではありません menyangkal bahwa Sato karyawan perusahaan.', 'Kalimat ini memakai ではありません, bukan です — maknanya berlawanan.', 'Tidak ada penanda lampau pada kalimat ini; ではありません menyatakan keadaan sekarang.', 'Tidak ada か di akhir kalimat, jadi ini pernyataan, bukan pertanyaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は医者[いしゃ]ですではありません。', options: ['私[わたし]は医者[いしゃ]ではありません。', '私[わたし]は医者[いしゃ]です。', '私[わたし]は医者[いしゃ]ありません。', '私[わたし]は医者[いしゃ]ではありませんです。'], answer: 0, feedback: ['Tepat. Satu penutup saja: ではありません menggantikan です.', 'Kalimat ini gramatikal, tetapi maknanya berbalik — menyatakan “saya dokter”, bukan menyangkal.', 'Tanpa では, penyangkalannya tidak lengkap. Bentuk yang benar adalah ではありません.', 'Menambahkan です setelah ではありません adalah penumpukan penutup yang salah.'] },
    { prompt: 'Lihat gambar: Budi memperkenalkan diri di kelas. Ia pelajar, bukan guru. Pilih kalimat yang sesuai.', stem: '', options: ['私[わたし]は先生[せんせい]です。', '私[わたし]は学生[がくせい]ではありません。', '私[わたし]は先生[せんせい]ではありません。学生[がくせい]です。', '私[わたし]は学生[がくせい]ですか。'], answer: 2, feedback: ['Kalimat ini menyatakan Budi guru — berlawanan dengan gambar.', 'Kalimat ini menyangkal bahwa Budi pelajar — berlawanan dengan gambar.', 'Tepat. Budi menyangkal “guru” dan menyatakan dirinya pelajar.', 'Ini pertanyaan, bukan perkenalan diri. Budi sedang menyatakan identitasnya, bukan bertanya.'] }
  ],
  formation: { steps: [{ from: '学生[がくせい]です。', to: '学生[がくせい] → 学生[がくせい]ではありません。', note: 'Ganti penutup です dengan ではありません; kata bendanya tidak berubah.' }], rows: [
    { base: '先生[せんせい]です。', formed: '先生[せんせい]ではありません。', note: 'Bukan guru.' },
    { base: '学生[がくせい]です。', formed: '学生[がくせい]ではありません。', note: 'Bukan pelajar.' },
    { base: '日本人[にほんじん]です。', formed: '日本人[にほんじん]ではありません。', note: 'Bukan orang Jepang.' },
    { base: '医者[いしゃ]です。', formed: '医者[いしゃ]ではありません。', note: 'Bukan dokter.' }
  ], note: 'Satu kalimat hanya punya satu penutup: pilih です atau ではありません, jangan keduanya.' },
  mistakes: [
    { wrong: '私[わたし]は先生[せんせい]ですではありません。', right: '私[わたし]は先生[せんせい]ではありません。', reason: 'です dan ではありません tidak boleh ditumpuk. Pilih satu penutup saja.' },
    { wrong: '私[わたし]は先生[せんせい]ありません。', right: '私[わたし]は先生[せんせい]ではありません。', reason: 'Tanpa では, kalimatnya kehilangan penanda penyangkalan.' },
    { wrong: '私[わたし]は先生[せんせい]ではありませんです。', right: '私[わたし]は先生[せんせい]ではありません。', reason: 'ではありません sudah lengkap sebagai penutup; jangan menambahkan です lagi.' }
  ]
};
