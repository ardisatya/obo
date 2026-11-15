export default {
  id: 'G064',
  title: 'Menyatakan bukan sesuatu di masa lalu dengan Nじゃありませんでした',
  heading: '“Dulu bukan...” — menyangkal predikat kata benda bentuk lampau.',
  definition: 'Bahasa Indonesia menyangkal di masa lalu dengan “dulu bukan”: “Dulu saya bukan guru.” Bahasa Jepang menaruh penyangkalan lampau di akhir kalimat: kata benda tetap di depan, lalu じゃありませんでした menutup kalimat dengan sopan. Ini pasangan lampau dari ではありません (G002).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '先生[せんせい]', label: 'KATA BENDA', note: 'Hal yang disangkal di masa lalu: guru, pelajar, orang Jepang.' },
      { form: 'じゃありません', label: 'PENYANGKALAN SINGKAT', note: 'じゃ adalah bentuk singkat dari では, biasa dalam percakapan.' },
      { form: 'でした', label: 'LAMPAU', note: 'でした menggeser penyangkalan ke masa lalu.' }
    ],
    caption: '私[わたし]は先生[せんせい]じゃありませんでした。— “Dulu saya bukan guru.” Kata bendanya tetap, penutupnya yang lampau.',
    example: { ja: '山田[やまだ]さんは学生[がくせい]じゃありませんでした。', translation: 'Dulu Yamada bukan pelajar. Penyangkalan lampau tentang orang lain.' }
  },
  verbPages: {
    formation: {
      heading: 'Kata benda dulu, じゃありませんでした menutupnya.', pattern: 'N ＋ じゃありませんでした',
      groups: [
        { group: 'Profesi', verb: '先生[せんせい]ではありません', stem: '先生[せんせい]', result: '先生[せんせい]じゃありませんでした' },
        { group: 'Status', verb: '学生[がくせい]ではありません', stem: '学生[がくせい]', result: '学生[がくせい]じゃありませんでした' },
        { group: 'Kewarganegaraan', verb: '日本人[にほんじん]ではありません', stem: '日本人[にほんじん]', result: '日本人[にほんじん]じゃありませんでした' }
      ],
      variants: [
        { use: 'Pernyataan', ja: '私[わたし]は医者[いしゃ]じゃありませんでした。', translation: 'Dulu saya bukan dokter.' },
        { use: 'Bentuk lengkap', ja: '私[わたし]は医者[いしゃ]ではありませんでした。', translation: 'Dulu saya bukan dokter. (Bentuk lengkap, lebih formal.)' },
        { use: 'Pertanyaan', ja: '田中[たなか]さんは先生[せんせい]じゃありませんでしたか。', translation: 'Apakah dulu Tanaka bukan guru?' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai じゃありませんでした untuk menyangkal kata kerja — ia hanya menempel pada kata benda. Jangan juga menambahkan です lagi sesudahnya, dan jangan memakai bentuk nonpast ではありません untuk kejadian yang sudah lewat.'
    },
    examples: {
      heading: 'Tiga situasi penyangkalan lampau.',
      sentence: { label: '1 · Kalimat tunggal — dulu', ja: '私[わたし]は日本人[にほんじん]じゃありませんでした。', translation: 'Dulu saya bukan orang Jepang. (Maksudnya: keadaan yang disangkal itu di masa lalu.)' },
      dialogue: {
        label: '2 · Dialog — meluruskan dugaan tentang masa lalu',
        turns: [
          { ja: 'A：山田[やまだ]さんは先生[せんせい]でしたか。', translation: 'Apakah dulu Yamada guru?' },
          { ja: 'B：いいえ、先生[せんせい]じゃありませんでした。学生[がくせい]でした。', translation: 'Tidak, dulu (dia) bukan guru. (Dia) pelajar.' }
        ],
        note: 'Pola jawabannya tetap: sangkal dulu dengan じゃありませんでした, lalu beri yang benar dengan でした.'
      },
      reading: { label: '3 · Bacaan singkat — keluarga dulu', ja: '父[ちち]は医者[いしゃ]じゃありませんでした。母[はは]は先生[せんせい]じゃありませんでした。私[わたし]は学生[がくせい]でした。', translation: 'Dulu ayah bukan dokter. Dulu ibu bukan guru. Saya pelajar.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kata bendanya — apa yang hendak disangkal di masa lalu?',
        'Taruh kata benda itu sebelum penutup, setelah topik dengan は.',
        'Tutup dengan じゃありませんでした (atau ではありませんでした yang lebih formal).',
        'Kalau mau memberi yang benar, sambung dengan kalimat でした.'
      ],
      borderlineTitle: 'Kasus batas: じゃ vs では',
      borderline: 'じゃありませんでした dan ではありませんでした artinya sama — bedanya hanya gaya. じゃ adalah bentuk singkat dari では yang biasa dipakai dalam percakapan sehari-hari, sedangkan では adalah bentuk lengkap yang lebih formal dan lebih sering ditulis. Dalam ujian dan tulisan resmi, bentuk lengkap ではありませんでした lebih aman; dalam percakapan, じゃ lebih wajar.'
    },
    comparison: {
      heading: 'じゃありませんでした vs ではありません — lampau vs nonpast.', leftLabel: '～じゃありませんでした', rightLabel: '～ではありません (G002)',
      rows: [
        { aspect: 'Waktu', left: 'Lampau — dulu bukan', right: 'Nonpast — sekarang bukan' },
        { aspect: 'Contoh', left: '私[わたし]は先生[せんせい]じゃありませんでした。', right: '私[わたし]は先生[せんせい]ではありません。' },
        { aspect: 'Pasangan positif', left: '先生[せんせい]でした。', right: '先生[せんせい]です。' }
      ],
      note: 'Keduanya menyangkal predikat kata benda yang sama — hanya waktunya yang berbeda. Pasangan positif lampaunya adalah Nでした, pasangan positif nonpast-nya Nです.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '私[わたし]は先生[せんせい]ではありません。', right: '私[わたし]は先生[せんせい]じゃありませんでした。', reason: 'Untuk kejadian masa lalu, penutupnya harus lampau: じゃありませんでした, bukan ではありません.' },
        { wrong: '私[わたし]は先生[せんせい]じゃありませんでしたです。', right: '私[わたし]は先生[せんせい]じゃありませんでした。', reason: 'じゃありませんでした sudah lengkap sebagai penutup. Jangan menambahkan です lagi.' },
        { wrong: '私[わたし]は先生[せんせい]でしたじゃありません。', right: '私[わたし]は先生[せんせい]じゃありませんでした。', reason: 'Urutan penutupnya tetap: じゃありません dulu, baru でした. Jangan dibalik.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'じゃありませんでした menyangkal predikat kata benda di masa lalu: N ＋ じゃありませんでした.',
        'Bentuk lengkapnya ではありませんでした — sama artinya, lebih formal.',
        'Pasangan nonpast-nya ではありません (G002); pasangan positif lampaunya でした.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa dulu kamu bukan guru, melainkan pelajar.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menyangkal di masa lalu dengan menambahkan “dulu”: “Dulu saya bukan guru.” Bahasa Jepang mengubah penutupnya: ではありません menjadi じゃありませんでした. Kata bendanya tetap sama; yang berubah hanya penutup di akhir kalimat.',
  meaning: 'じゃありませんでした adalah penutup kalimat yang menyangkal identitas atau jenis sesuatu di masa lalu. Polanya selalu kata benda dulu, lalu じゃありませんでした: 私[わたし]は学生[がくせい]じゃありませんでした — “Dulu saya bukan pelajar.” Kata bendanya tidak berubah; yang berubah hanya penutupnya dari ではありません (G002) menjadi bentuk lampau.\n\nBentuk ini terdiri dari tiga bagian: じゃ (bentuk singkat dari では), ありません (penyangkalan sopan), dan でした (penanda lampau). Bentuk lengkapnya adalah ではありませんでした — sama artinya, hanya lebih formal dan lebih sering dipakai dalam tulisan. Dalam percakapan sehari-hari, bentuk singkat dengan じゃ jauh lebih umum.\n\nGunakan pola ini ketika dugaan tentang masa lalu salah dan perlu diluruskan. Seseorang mengira dulu kamu guru, padahal dulu kamu pelajar — jawaban yang tepat adalah menyangkal dulu dengan じゃありませんでした, baru memberi yang benar dengan でした. Satu kalimat penyangkalan saja sudah lengkap; kalimat kedua hanya tambahan kalau kamu mau menjelaskan.',
  visual: { kind: 'formation', caption: 'Kata bendanya tetap — penutupnya bergeser dari nonpast ke lampau.', items: [
    { label: 'Kata benda', form: '先生[せんせい]', description: 'Hal yang disangkal di masa lalu.' },
    { label: 'Penyangkalan', form: 'じゃありません', description: '“Bukan” — bentuk singkat dari ではありません.' },
    { label: 'Lampau', form: 'でした', description: 'Menggeser penyangkalan ke masa lalu.' }
  ] },
  decisions: { steps: [
    'Tentukan kata benda yang hendak disangkal di masa lalu.',
    'Taruh kata benda itu setelah topik dengan は.',
    'Tutup kalimat dengan じゃありませんでした.',
    'Periksa: tidak ada です lain yang menumpuk di belakangnya.'
  ], borderline: { situation: 'Kamu menulis surat resmi kepada sebuah perusahaan dan perlu menyatakan bahwa dulu kamu bukan karyawan perusahaan itu.', choice: '私[わたし]は会社員[かいしゃいん]ではありませんでした。', reason: 'Dalam tulisan resmi, bentuk lengkap ではありませんでした lebih tepat daripada bentuk singkat じゃありませんでした. Artinya sama — bedanya hanya gaya: lengkap dan formal vs singkat dan percakapan.' } },
  comparison: { title: 'Dulu bukan atau sekarang bukan', leftLabel: '私[わたし]は先生[せんせい]じゃありませんでした。', rightLabel: '私[わたし]は先生[せんせい]ではありません。', rows: [
    { aspect: 'Waktu', left: 'Dulu — masa lalu.', right: 'Sekarang — nonpast.' },
    { aspect: 'Penutup', left: 'じゃありませんでした.', right: 'ではありません.' },
    { aspect: 'Dipakai saat', left: 'Meluruskan dugaan tentang masa lalu.', right: 'Meluruskan dugaan tentang sekarang.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menjelaskan bahwa dulu kamu bukan orang Jepang yang tinggal di Tokyo.', ja: '私[わたし]は日本人[にほんじん]じゃありませんでした。', translation: 'Dulu saya bukan orang Jepang.', note: 'じゃありませんでした menyangkal identitas di masa lalu; kata bendanya tetap 日本人[にほんじん].' },
    { kind: 'dialogue', context: 'Teman menanyakan apakah dulu Yamada seorang guru.', ja: 'A：山田[やまだ]さんは先生[せんせい]でしたか。\nB：いいえ、先生[せんせい]じゃありませんでした。学生[がくせい]でした。', translation: 'A: Apakah dulu Yamada guru?\nB: Tidak, dulu (dia) bukan guru. (Dia) pelajar.', note: 'Jawaban lengkap: sangkal dengan じゃありませんでした, lalu beri yang benar dengan でした.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang keluargamu dulu.', ja: '父[ちち]は医者[いしゃ]じゃありませんでした。母[はは]は先生[せんせい]じゃありませんでした。私[わたし]は学生[がくせい]でした。', translation: 'Dulu ayah bukan dokter. Dulu ibu bukan guru. Saya pelajar.', note: 'Dua penyangkalan lampau dan satu pernyataan lampau — semuanya predikat kata benda.' }
  ],
  production: { prompt: 'Katakan bahwa dulu kamu bukan guru, melainkan pelajar.', given: ['私[わたし]は — saya', '先生[せんせい] — guru', '学生[がくせい] — pelajar'], rubric: ['Penyangkalan lampau memakai じゃありませんでした setelah kata benda.', 'Identitas yang benar memakai でした.', 'Tidak ada penutup ganda dalam satu kalimat.'], sample: '私[わたし]は先生[せんせい]じゃありませんでした。学生[がくせい]でした。', translation: 'Dulu saya bukan guru. Saya pelajar.', note: 'Dua kalimat pendek lebih jelas daripada satu kalimat panjang yang menumpuk penutup.' },
  questions: [
    { prompt: 'Teman mengira dulu kamu guru. Dulu kamu pelajar. Pilih jawaban yang meluruskan dugaan itu.', stem: '', options: ['私[わたし]は先生[せんせい]でした。', '私[わたし]は先生[せんせい]じゃありませんでした。学生[がくせい]でした。', '私[わたし]は先生[せんせい]ではありません。', '私[わたし]は先生[せんせい]じゃありませんでしたか。'], answer: 1, feedback: ['Kalimat ini menyatakan dulu kamu guru — justru menguatkan dugaan yang salah.', 'Tepat. じゃありませんでした menyangkal “guru” di masa lalu, lalu 学生[がくせい]でした memberi identitas yang benar.', 'Kalimat ini menyangkal keadaan sekarang, bukan masa lalu — waktunya tidak cocok dengan konteks “dulu”.', 'Ini bentuk pertanyaan, bukan pernyataan penyangkalan. Jawaban untuk dugaan butuh pernyataan, bukan pertanyaan.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '佐藤[さとう]さんは会社員[かいしゃいん]じゃありませんでした。', options: ['Dulu Sato bukan karyawan perusahaan.', 'Dulu Sato adalah karyawan perusahaan.', 'Sekarang Sato bukan karyawan perusahaan.', 'Sato bertanya apakah dulu dia karyawan perusahaan.'], answer: 0, feedback: ['Tepat. じゃありませんでした menyangkal bahwa dulu Sato karyawan perusahaan.', 'Kalimat ini memakai じゃありませんでした, bukan でした — maknanya berlawanan.', 'Penutup じゃありませんでした menandai masa lalu, bukan keadaan sekarang.', 'Tidak ada か di akhir kalimat, jadi ini pernyataan, bukan pertanyaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は医者[いしゃ]じゃありません。', options: ['私[わたし]は医者[いしゃ]じゃありませんでした。', '私[わたし]は医者[いしゃ]ではありません。', '私[わたし]は医者[いしゃ]でした。', '私[わたし]は医者[いしゃ]じゃありませんでしたです。'], answer: 0, feedback: ['Tepat. Untuk menyangkal masa lalu, penutupnya harus じゃありませんでした.', 'Kalimat ini gramatikal, tetapi menyangkal keadaan sekarang — bukan masa lalu.', 'Kalimat ini gramatikal, tetapi maknanya berbalik menjadi “dulu saya dokter”.', 'Menambahkan です setelah じゃありませんでした adalah penumpukan penutup yang salah.'] },
    { prompt: 'Lihat gambar: Budi menceritakan masa lalunya. Dulu ia pelajar, bukan guru. Pilih kalimat yang sesuai.', stem: '', options: ['私[わたし]は先生[せんせい]でした。', '私[わたし]は学生[がくせい]じゃありませんでした。', '私[わたし]は先生[せんせい]じゃありませんでした。学生[がくせい]でした。', '私[わたし]は学生[がくせい]でしたか。'], answer: 2, feedback: ['Kalimat ini menyatakan dulu Budi guru — berlawanan dengan gambar.', 'Kalimat ini menyangkal bahwa dulu Budi pelajar — berlawanan dengan gambar.', 'Tepat. Budi menyangkal “guru” di masa lalu dan menyatakan dirinya dulu pelajar.', 'Ini pertanyaan, bukan cerita tentang masa lalu. Budi sedang menyatakan identitasnya dulu, bukan bertanya.'] }
  ],
  formation: { steps: [{ from: '学生[がくせい]ではありません。', to: '学生[がくせい] → 学生[がくせい]じゃありませんでした。', note: 'Ganti penutup nonpast ではありません dengan bentuk lampau じゃありませんでした; kata bendanya tidak berubah.' }], rows: [
    { base: '先生[せんせい]ではありません。', formed: '先生[せんせい]じゃありませんでした。', note: 'Dulu bukan guru.' },
    { base: '学生[がくせい]ではありません。', formed: '学生[がくせい]じゃありませんでした。', note: 'Dulu bukan pelajar.' },
    { base: '日本人[にほんじん]ではありません。', formed: '日本人[にほんじん]じゃありませんでした。', note: 'Dulu bukan orang Jepang.' },
    { base: '医者[いしゃ]ではありません。', formed: '医者[いしゃ]じゃありませんでした。', note: 'Dulu bukan dokter.' }
  ], note: 'Bentuk lengkapnya ではありませんでした — sama artinya, lebih formal. Satu kalimat hanya punya satu penutup.' },
  mistakes: [
    { wrong: '私[わたし]は先生[せんせい]ではありません。', right: '私[わたし]は先生[せんせい]じゃありませんでした。', reason: 'Untuk kejadian masa lalu, penutupnya harus lampau: じゃありませんでした.' },
    { wrong: '私[わたし]は先生[せんせい]じゃありませんでしたです。', right: '私[わたし]は先生[せんせい]じゃありませんでした。', reason: 'じゃありませんでした sudah lengkap sebagai penutup; jangan menambahkan です.' },
    { wrong: '私[わたし]は先生[せんせい]でしたじゃありません。', right: '私[わたし]は先生[せんせい]じゃありませんでした。', reason: 'Urutan penutupnya tetap: じゃありません dulu, baru でした. Jangan dibalik.' }
  ]
};
