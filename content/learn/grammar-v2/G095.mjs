export default {
  id: 'G095',
  title: 'Menyatakan lokasi orang dengan Nは場所[ばしょ]にいます',
  heading: '“Guru ada di kelas.” — menyatakan lokasi seseorang.',
  definition: 'Bahasa Indonesia memakai “ada di” untuk menyatakan lokasi orang. Bahasa Jepang memakai N は 場所[ばしょ][ばしょ]にいます: 先生[せんせい]は教室[きょうしつ]にいます — “Guru ada di kelas.” Orangnya menjadi topik dengan は, lokasinya ditandai に, dan kata kerjanya います — bukan あります (G094).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '先生[せんせい]は', label: 'TOPIK', note: '先生[せんせい]は — orang yang dibicarakan' },
      { form: '教室[きょうしつ]に', label: 'LOKASI', note: 'に menandai tempat keberadaan' },
      { form: 'います', label: 'KEBERADAAN ORANG', note: 'います = ada, untuk orang dan hewan' }
    ],
    caption: '先生[せんせい]は教室[きょうしつ]にいます — “Guru ada di kelas.” Pasangan dari Nは場所[ばしょ]にあります (G094), khusus untuk orang.',
    example: { ja: '山田[やまだ]さんは今[いま]、図書館[としょかん]にいます。', translation: 'Yamada sekarang ada di perpustakaan.' }
  },
  verbPages: {
    formation: {
      heading: 'Topik は, lokasi に, tutup います.', pattern: 'N は 場所[ばしょ]にいます',
      groups: [
        { group: 'Guru', verb: '先生[せんせい]', stem: '教室[きょうしつ]に', result: '先生[せんせい]は教室[きょうしつ]にいます。' },
        { group: 'Teman', verb: '友達[ともだち]', stem: '家[いえ]に', result: '友達[ともだち]は家[いえ]にいます。' },
        { group: 'Keluarga', verb: '母[はは]', stem: '台所[だいどころ]に', result: '母[はは]は台所[だいどころ]にいます。' }
      ],
      variants: [
        { use: 'Negatif', ja: '先生[せんせい]は教室[きょうしつ]にいません。', translation: 'Guru tidak ada di kelas.' },
        { use: 'Lampau', ja: '先生[せんせい]は教室[きょうしつ]にいました。', translation: 'Guru ada di kelas (dulu).' },
        { use: 'Pertanyaan — bukan di sini', ja: '先生[せんせい]はどこにいますか。', translation: 'Guru ada di mana? (G093 — pertanyaan lokasi orang)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai います untuk benda. 本[ほん]は机[つくえ]の上[うえ]にいます salah — benda memakai あります (G094). Jangan juga memakai で untuk tempat berada; tempat keberadaan memakai に. 上[うえ]・下[した]・中[なか] di sini hanya kosakata lokasi; polanya diajarkan di G089, bukan di bab ini.'
    },
    examples: {
      heading: 'Tiga situasi menyatakan lokasi orang.',
      sentence: { label: '1 · Kalimat tunggal — di sekolah', ja: '先生[せんせい]は教室[きょうしつ]にいます。', translation: 'Guru ada di kelas.' },
      dialogue: {
        label: '2 · Dialog — mencari teman',
        turns: [
          { ja: 'A：山田[やまだ]さんはどこにいますか。', translation: 'Yamada ada di mana?' },
          { ja: 'B：山田[やまだ]さんは図書館[としょかん]にいますよ。', translation: 'Yamada ada di perpustakaan.' }
        ],
        note: 'A bertanya dengan G093 (versi orang); B menjawab dengan pola bab ini — topik yang sama (山田[やまだ]さんは) diulang, lalu lokasinya disebut.'
      },
      reading: { label: '3 · Bacaan singkat — keluargaku di rumah', ja: '今日[きょう]は日曜日[にちようび]です。父[ちち]は庭[にわ]にいます。母[はは]は台所[だいどころ]にいます。私[わたし]は部屋[へや]にいます。', translation: 'Hari ini hari Minggu. Ayah ada di taman. Ibu ada di dapur. Saya ada di kamar.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu menyatakan lokasi seseorang? Kalau benda → G094.',
        'Taruh orangnya sebagai topik dengan は.',
        'Sebut lokasinya, lalu tempel に.',
        'Tutup dengan います — dan periksa bahwa yang dibicarakan memang orang atau hewan.'
      ],
      borderlineTitle: 'Kasus batas: orang atau benda?',
      borderline: 'います untuk orang dan hewan (先生[せんせい], 友達[ともだち], 猫[ねこ]), あります untuk benda (本[ほん], かばん, 図書館[としょかん]). 本[ほん]は机[つくえ]の上[うえ]にいます salah karena buku adalah benda. Uji cepatnya: apakah yang dibicarakan bisa bergerak sendiri? Kalau ya, います; kalau tidak, あります (G094).'
    },
    comparison: {
      heading: 'Nは場所[ばしょ]にいます vs Nは場所[ばしょ]にあります — orang vs benda.', leftLabel: 'Nは場所[ばしょ]にいます', rightLabel: 'Nは場所[ばしょ]にあります',
      rows: [
        { aspect: 'Yang dibicarakan', left: 'Orang atau hewan', right: 'Benda atau tempat' },
        { aspect: 'Kata kerja', left: 'います', right: 'あります' },
        { aspect: 'Contoh', left: '先生[せんせい]は教室[きょうしつ]にいます。 guru ada di kelas', right: '本[ほん]は机[つくえ]の上[うえ]にあります。 buku ada di atas meja' }
      ],
      note: 'Susunannya sama persis — topik は, lokasi に — hanya kata kerjanya yang berubah. Salah memilih kata kerja membuat kalimatmu salah meski lokasinya benar.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '本[ほん]は机[つくえ]の上[うえ]にいます。', right: '本[ほん]は机[つくえ]の上[うえ]にあります。', reason: 'Buku adalah benda — benda memakai あります (G094), bukan います.' },
        { wrong: '先生[せんせい]は教室[きょうしつ]でいます。', right: '先生[せんせい]は教室[きょうしつ]にいます。', reason: 'Tempat keberadaan memakai に, bukan で. で dipakai untuk tempat kegiatan (G022).' },
        { wrong: '教室[きょうしつ]に先生[せんせい]はいます。', right: '先生[せんせい]は教室[きょうしつ]にいます。', reason: 'Topik (先生[せんせい]は) di awal, lokasi di tengah. Pola bab ini dimulai dari orangnya, bukan dari lokasinya.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Nは場所[ばしょ]にいます = “orang ada di lokasi”: topik は, lokasi に, tutup います.',
        'Benda memakai あります, bukan います (G094).',
        'Ini jawaban lengkap atas pertanyaan どこにいますか (G093).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Jelaskan di mana gurumu dan di mana temanmu: guru di kelas, teman di perpustakaan.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “ada di” untuk orang maupun benda: “Guru ada di kelas” dan “Buku ada di atas meja” sama-sama memakai “ada”. Bahasa Jepang membedakan kata kerjanya: orang memakai います, benda memakai あります. Jadi “guru ada di kelas” menjadi 先生[せんせい]は教室[きょうしつ]にいます, sedangkan “buku ada di atas meja” menjadi 本[ほん]は机[つくえ]の上[うえ]にあります. Urutannya juga terbalik: bahasa Indonesia menaruh lokasi setelah “ada di”, bahasa Jepang menaruh lokasi sebelum kata kerja.',
  meaning: 'Nは場所[ばしょ]にいます menyatakan lokasi seseorang. Susunannya tetap: orang yang dibicarakan menjadi topik dengan は, lokasinya disebut lalu ditandai に, dan kalimat ditutup います. 先生[せんせい]は教室[きょうしつ]にいます berarti “guru ada di kelas” — dan pola ini adalah jawaban lengkap atas pertanyaan どこにいますか (G093).\n\nUntuk benda, kata kerjanya berubah menjadi あります (G094). Ini bukan pilihan gaya — memakai います untuk benda adalah kesalahan. Susunan kalimatnya sama persis, hanya kata kerjanya yang berbeda, jadi pembeda います/あります harus dihafalkan sebagai pasangan.\n\nPerhatikan juga partikelnya: tempat keberadaan memakai に, bukan で. で dipakai untuk tempat kegiatan (G022) — “belajar di kelas” memakai で, tetapi “guru ada di kelas” memakai に. Tertukar keduanya adalah kesalahan khas bab ini.',
  visual: { kind: 'formation', caption: 'Topik は, lokasi に, tutup います.', items: [
    { label: 'Topik orangnya', form: '先生[せんせい]は', description: 'guru — yang dibicarakan' },
    { label: 'Lokasi', form: '教室[きょうしつ]に', description: 'di kelas' },
    { label: 'Keberadaan orang', form: 'います', description: 'ada (orang)' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyatakan lokasi seseorang.',
    'Pastikan yang dibicarakan adalah orang atau hewan, bukan benda.',
    'Taruh orangnya sebagai topik dengan は.',
    'Sebut lokasinya dengan に, lalu tutup dengan います.'
  ], borderline: { situation: 'Temanmu bertanya di mana Yamada. Yamada ada di perpustakaan.', choice: '山田[やまだ]さんは図書館[としょかん]にいます。', reason: 'Yamada adalah orang, jadi kata kerjanya います dan lokasinya ditandai に. Topiknya adalah Yamada, bukan perpustakaan — perpustakaan hanya lokasinya.' } },
  comparison: { title: 'Menyatakan lokasi atau menanyakan lokasi', leftLabel: '先生[せんせい]は教室[きょうしつ]にいます。', rightLabel: '先生[せんせい]はどこにいますか。', rows: [
    { aspect: 'Isi utama', left: 'Guru ada di kelas (pernyataan).', right: 'Guru ada di mana? (pertanyaan).' },
    { aspect: 'Kata tanya', left: 'Tidak ada どこ — lokasinya sudah disebut.', right: 'Ada どこ — menanyakan lokasi.' },
    { aspect: 'Hubungan keduanya', left: 'Jawaban atas pertanyaan di kanan.', right: 'Pertanyaan yang dijawab kalimat di kiri.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Temanmu bertanya di mana guru.', ja: '先生[せんせい]は教室[きょうしつ]にいます。', translation: 'Guru ada di kelas.', note: '先生[せんせい]は menjadi topik; 教室[きょうしつ]に menyatakan lokasinya.' },
    { kind: 'dialogue', context: 'Di sekolah, seseorang mencari Yamada.', ja: 'A：山田[やまだ]さんはどこにいますか。\nB：山田[やまだ]さんは図書館[としょかん]にいますよ。', translation: 'A: Yamada ada di mana?\nB: Yamada ada di perpustakaan.', note: 'A bertanya (G093, versi orang); B menjawab dengan pola bab ini, mengulang topik 山田[やまだ]さんは.' },
    { kind: 'reading', context: 'Kamu menjelaskan keberadaan keluargamu di rumah pada hari Minggu.', ja: '父[ちち]は庭[にわ]にいます。母[はは]は台所[だいどころ]にいます。私[わたし]は部屋[へや]にいます。', translation: 'Ayah ada di taman. Ibu ada di dapur. Saya ada di kamar.', note: 'Tiga kalimat lokasi orang, semuanya memakai います dengan lokasi yang berbeda.' }
  ],
  production: { prompt: 'Jelaskan di mana gurumu dan di mana temanmu: guru di kelas, teman di perpustakaan.', given: ['先生[せんせい] — guru', '教室[きょうしつ] — kelas', '図書館[としょかん] — perpustakaan'], rubric: ['Kedua kalimat memakai N は 場所[ばしょ]にいます.', 'Orang (guru, teman) menjadi topik dengan は.', 'Lokasi ditandai に dan kata kerjanya います.'], sample: '先生[せんせい]は教室[きょうしつ]にいます。友達[ともだち]は図書館[としょかん]にいます。', translation: 'Guru ada di kelas. Teman ada di perpustakaan.', note: 'Nilai apakah kedua kalimatmu menyatakan lokasi orang dengan います, bukan あります.' },
  questions: [
    { prompt: 'Temanmu bertanya di mana guru. Guru ada di kelas. Pilih jawaban yang tepat.', stem: '', options: ['先生[せんせい]は教室[きょうしつ]にあります。', '先生[せんせい]は教室[きょうしつ]でいます。', '先生[せんせい]は教室[きょうしつ]にいます。', '先生[せんせい]は教室[きょうしつ]にいますか。'], answer: 2, feedback: ['Guru adalah orang — benda memakai あります, bukan guru.', 'Tempat keberadaan memakai に, bukan で.', 'Tepat. 先生[せんせい]は教室[きょうしつ]にいます menyatakan lokasi guru.', 'Kalimat ini pertanyaan, bukan jawaban — temanmu yang bertanya, kamulah yang menjawab.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '山田[やまだ]さんは今[いま]、図書館[としょかん]にいます。', options: ['Yamada ada di perpustakaan sekarang.', 'Yamada ada di mana?', 'Yamada pergi ke perpustakaan.', 'Yamada tidak ada di perpustakaan.'], answer: 0, feedback: ['Tepat. Kalimat ini menyatakan lokasi Yamada sekarang.', 'Menanyakan lokasi memakai 〜どこにいますか (G093).', 'Tidak ada kata kerja pergi di sini — ini kalimat keberadaan.', 'Bentuk negatifnya adalah いません; kalimat ini positif.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '本[ほん]は机[つくえ]の上[うえ]にいます。', options: ['本[ほん]は机[つくえ]の上[うえ]にあります。', '本[ほん]は机[つくえ]の上[うえ]でいます。', '本[ほん]は机[つくえ]の上[うえ]にいますか。', '本[ほん]は机[つくえ]の上[うえ]にいません。'], answer: 0, feedback: ['Tepat. Buku adalah benda, jadi memakai あります (G094).', 'Tempat keberadaan memakai に, dan kata kerjanya tetap salah untuk benda.', 'Kalimat ini pertanyaan dengan kata kerja yang salah untuk benda.', 'Kalimat ini menyatakan buku tidak ada di atas meja — maknanya berlawanan.'] },
    { prompt: 'Lihat gambar: Ayah ada di taman pada hari Minggu. Pilih kalimat yang sesuai dengan gambar.', stem: '', options: ['父[ちち]は庭[にわ]にあります。', '父[ちち]は庭[にわ]でいます。', '父[ちち]は庭[にわ]にいます。', '父[ちち]は庭[にわ]にいません。'], answer: 2, feedback: ['Ayah adalah orang — benda memakai あります, bukan ayah.', 'Tempat keberadaan memakai に, bukan で.', 'Tepat. 父[ちち]は庭[にわ]にいます menyatakan ayah ada di taman.', 'Kalimat ini menyatakan ayah tidak ada di taman — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '先生[せんせい]', to: '先生[せんせい]は → 先生[せんせい]は教室[きょうしつ]にいます。', note: 'Topik は, lokasi に, tutup dengan います.' }], rows: [
    { base: '先生[せんせい]', formed: '先生[せんせい]は教室[きょうしつ]にいます。', note: 'Lokasi: di kelas.' },
    { base: '友達[ともだち]', formed: '友達[ともだち]は家[いえ]にいます。', note: 'Lokasi: di rumah.' },
    { base: '母[はは]', formed: '母[はは]は台所[だいどころ]にいます。', note: 'Lokasi: di dapur.' },
    { base: '山田[やまだ]さん', formed: '山田[やまだ]さんは図書館[としょかん]にいます。', note: 'Lokasi: di perpustakaan.' }
  ], note: 'Selalu mulai dari orangnya sebagai topik; lokasi hanya penjelas, bukan topik.' },
  mistakes: [{ wrong: '本[ほん]は机[つくえ]の上[うえ]にいます。', right: '本[ほん]は机[つくえ]の上[うえ]にあります。', reason: 'Buku adalah benda — benda memakai あります (G094), bukan います.' }]
};
