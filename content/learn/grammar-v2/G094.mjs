export default {
  id: 'G094',
  title: 'Menyatakan lokasi benda dengan Nは場所[ばしょ]にあります',
  heading: '“Buku ada di atas meja.” — menyatakan lokasi suatu benda.',
  definition: 'Bahasa Indonesia memakai “ada di” untuk menyatakan lokasi benda. Bahasa Jepang memakai N は 場所[ばしょ][ばしょ]にあります: 本[ほん]は机[つくえ]の上[うえ]にあります — “Buku ada di atas meja.” Bendanya menjadi topik dengan は, lokasinya ditandai に, dan kata kerjanya あります.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '本[ほん]は', label: 'TOPIK', note: '本[ほん]は — benda yang dibicarakan' },
      { form: '机[つくえ]の上[うえ]に', label: 'LOKASI', note: 'に menandai tempat keberadaan' },
      { form: 'あります', label: 'KEBERADAAN BENDA', note: 'あります = ada, untuk benda' }
    ],
    caption: '本[ほん]は机[つくえ]の上[うえ]にあります — “Buku ada di atas meja.” Jawaban lengkap atas pertanyaan どこにありますか (G093).',
    example: { ja: '図書館[としょかん]は駅[えき]の前[まえ]にあります。', translation: 'Perpustakaan ada di depan stasiun.' }
  },
  verbPages: {
    formation: {
      heading: 'Topik は, lokasi に, tutup あります.', pattern: 'N は 場所[ばしょ]にあります',
      groups: [
        { group: 'Benda kecil', verb: '本[ほん]', stem: '机[つくえ]の上[うえ]に', result: '本[ほん]は机[つくえ]の上[うえ]にあります。' },
        { group: 'Bangunan', verb: '図書館[としょかん]', stem: '駅[えき]の前[まえ]に', result: '図書館[としょかん]は駅[えき]の前[まえ]にあります。' },
        { group: 'Benda di ruangan', verb: 'かばん', stem: '部屋[へや]に', result: 'かばんは部屋[へや]にあります。' }
      ],
      variants: [
        { use: 'Negatif', ja: '本[ほん]はここにありません。', translation: 'Buku tidak ada di sini.' },
        { use: 'Lampau', ja: '本[ほん]は机[つくえ]の上[うえ]にありました。', translation: 'Buku ada di atas meja (dulu).' },
        { use: 'Pertanyaan — bukan di sini', ja: '本[ほん]はどこにありますか。', translation: 'Buku ada di mana? (G093 — pertanyaan lokasi)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai あります untuk orang. 先生[せんせい]は教室[きょうしつ]にあります salah — orang memakai います (G095). Jangan juga memakai で untuk tempat berada; tempat keberadaan memakai に. 上[うえ]・下[した]・中[なか] di sini hanya kosakata lokasi; polanya diajarkan di G089, bukan di bab ini.'
    },
    examples: {
      heading: 'Tiga situasi menyatakan lokasi benda.',
      sentence: { label: '1 · Kalimat tunggal — di kamar', ja: '本[ほん]は机[つくえ]の上[うえ]にあります。', translation: 'Buku ada di atas meja.' },
      dialogue: {
        label: '2 · Dialog — mencari tas',
        turns: [
          { ja: 'A：かばんはどこにありますか。', translation: 'Tas ada di mana?' },
          { ja: 'B：かばんは部屋[へや]にありますよ。', translation: 'Tas ada di kamar.' }
        ],
        note: 'A bertanya dengan G093; B menjawab dengan pola bab ini — topik yang sama (かばんは) diulang, lalu lokasinya disebut.'
      },
      reading: { label: '3 · Bacaan singkat — kamarku', ja: '私[わたし]の部屋[へや]は小[ちい]さいです。ベッドは窓[まど]のそばにあります。本[ほん]は机[つくえ]の上[うえ]にあります。かばんはベッドの下[した]にあります。', translation: 'Kamarku kecil. Tempat tidur ada di dekat jendela. Buku ada di atas meja. Tas ada di bawah tempat tidur.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu menyatakan lokasi suatu benda? Kalau orang → G095.',
        'Taruh bendanya sebagai topik dengan は.',
        'Sebut lokasinya, lalu tempel に.',
        'Tutup dengan あります — dan periksa bahwa bendanya memang benda, bukan orang.'
      ],
      borderlineTitle: 'Kasus batas: benda atau orang?',
      borderline: 'あります untuk benda (本[ほん], かばん, 図書館[としょかん]), います untuk orang (先生[せんせい], 友達[ともだち]). 先生[せんせい]は教室[きょうしつ]にあります salah karena guru adalah orang. Uji cepatnya: apakah yang dibicarakan bisa bergerak sendiri? Kalau ya, います (G095); kalau tidak, あります.'
    },
    comparison: {
      heading: 'Nは場所[ばしょ]にあります vs Nは場所[ばしょ]にいます — benda vs orang.', leftLabel: 'Nは場所[ばしょ]にあります', rightLabel: 'Nは場所[ばしょ]にいます',
      rows: [
        { aspect: 'Yang dibicarakan', left: 'Benda atau tempat', right: 'Orang atau hewan' },
        { aspect: 'Kata kerja', left: 'あります', right: 'います' },
        { aspect: 'Contoh', left: '本[ほん]は机[つくえ]の上[うえ]にあります。 buku ada di atas meja', right: '先生[せんせい]は教室[きょうしつ]にいます。 guru ada di kelas' }
      ],
      note: 'Susunannya sama persis — topik は, lokasi に — hanya kata kerjanya yang berubah. Salah memilih kata kerja membuat kalimatmu salah meski lokasinya benar.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '先生[せんせい]は教室[きょうしつ]にあります。', right: '先生[せんせい]は教室[きょうしつ]にいます。', reason: 'Guru adalah orang — orang memakai います (G095), bukan あります.' },
        { wrong: '本[ほん]は机[つくえ]の上[うえ]であります。', right: '本[ほん]は机[つくえ]の上[うえ]にあります。', reason: 'Tempat keberadaan memakai に, bukan で. で dipakai untuk tempat kegiatan (G022).' },
        { wrong: '机[つくえ]の上[うえ]に本[ほん]はあります。', right: '本[ほん]は机[つくえ]の上[うえ]にあります。', reason: 'Topik (本[ほん]は) di awal, lokasi di tengah. Pola bab ini dimulai dari bendanya, bukan dari lokasinya.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Nは場所[ばしょ]にあります = “benda ada di lokasi”: topik は, lokasi に, tutup あります.',
        'Orang dan hewan memakai います, bukan あります (G095).',
        'Ini jawaban lengkap atas pertanyaan どこにありますか (G093).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Jelaskan di mana bukumu dan di mana tasmu: buku di atas meja, tas di bawah tempat tidur.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “ada di” untuk benda maupun orang: “Buku ada di atas meja” dan “Guru ada di kelas” sama-sama memakai “ada”. Bahasa Jepang membedakan kata kerjanya: benda memakai あります, orang memakai います. Jadi “buku ada di atas meja” menjadi 本[ほん]は机[つくえ]の上[うえ]にあります, sedangkan “guru ada di kelas” menjadi 先生[せんせい]は教室[きょうしつ]にいます. Urutannya juga terbalik: bahasa Indonesia menaruh lokasi setelah “ada di”, bahasa Jepang menaruh lokasi sebelum kata kerja.',
  meaning: 'Nは場所[ばしょ]にあります menyatakan lokasi suatu benda. Susunannya tetap: benda yang dibicarakan menjadi topik dengan は, lokasinya disebut lalu ditandai に, dan kalimat ditutup あります. 本[ほん]は机[つくえ]の上[うえ]にあります berarti “buku ada di atas meja” — dan pola ini adalah jawaban lengkap atas pertanyaan どこにありますか (G093).\n\nUntuk orang dan hewan, kata kerjanya berubah menjadi います (G095). Ini bukan pilihan gaya — memakai あります untuk orang adalah kesalahan. Susunan kalimatnya sama persis, hanya kata kerjanya yang berbeda, jadi pembeda あります/います harus dihafalkan sebagai pasangan.\n\nPerhatikan juga partikelnya: tempat keberadaan memakai に, bukan で. で dipakai untuk tempat kegiatan (G022) — “membaca di perpustakaan” memakai で, tetapi “buku ada di perpustakaan” memakai に. Tertukar keduanya adalah kesalahan khas bab ini.',
  visual: { kind: 'formation', caption: 'Topik は, lokasi に, tutup あります.', items: [
    { label: 'Topik bendanya', form: '本[ほん]は', description: 'buku — yang dibicarakan' },
    { label: 'Lokasi', form: '机[つくえ]の上[うえ]に', description: 'di atas meja' },
    { label: 'Keberadaan benda', form: 'あります', description: 'ada (benda)' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyatakan lokasi suatu benda.',
    'Pastikan yang dibicarakan adalah benda, bukan orang.',
    'Taruh bendanya sebagai topik dengan は.',
    'Sebut lokasinya dengan に, lalu tutup dengan あります.'
  ], borderline: { situation: 'Temanmu bertanya di mana bukumu. Buku itu ada di atas meja di kamarmu.', choice: '本[ほん]は机[つくえ]の上[うえ]にあります。', reason: 'Buku adalah benda, jadi kata kerjanya あります dan lokasinya ditandai に. Topiknya adalah buku, bukan meja — meja hanya lokasinya.' } },
  comparison: { title: 'Menyatakan lokasi atau menanyakan lokasi', leftLabel: '本[ほん]は机[つくえ]の上[うえ]にあります。', rightLabel: '本[ほん]はどこにありますか。', rows: [
    { aspect: 'Isi utama', left: 'Buku ada di atas meja (pernyataan).', right: 'Buku ada di mana? (pertanyaan).' },
    { aspect: 'Kata tanya', left: 'Tidak ada どこ — lokasinya sudah disebut.', right: 'Ada どこ — menanyakan lokasi.' },
    { aspect: 'Hubungan keduanya', left: 'Jawaban atas pertanyaan di kanan.', right: 'Pertanyaan yang dijawab kalimat di kiri.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Temanmu bertanya di mana bukumu.', ja: '本[ほん]は机[つくえ]の上[うえ]にあります。', translation: 'Buku ada di atas meja.', note: '本[ほん]は menjadi topik; 机[つくえ]の上[うえ]に menyatakan lokasinya.' },
    { kind: 'dialogue', context: 'Di rumah, seseorang mencari tas.', ja: 'A：かばんはどこにありますか。\nB：かばんは部屋[へや]にありますよ。', translation: 'A: Tas ada di mana?\nB: Tas ada di kamar.', note: 'A bertanya (G093); B menjawab dengan pola bab ini, mengulang topik かばんは.' },
    { kind: 'reading', context: 'Kamu menjelaskan isi kamarmu kepada teman.', ja: 'ベッドは窓[まど]のそばにあります。本[ほん]は机[つくえ]の上[うえ]にあります。かばんはベッドの下[した]にあります。', translation: 'Tempat tidur ada di dekat jendela. Buku ada di atas meja. Tas ada di bawah tempat tidur.', note: 'Tiga kalimat lokasi benda, semuanya memakai あります dengan lokasi yang berbeda.' }
  ],
  production: { prompt: 'Jelaskan di mana bukumu dan di mana tasmu: buku di atas meja, tas di bawah tempat tidur.', given: ['本[ほん] — buku', '机[つくえ]の上[うえ] — di atas meja', 'ベッドの下[した] — di bawah tempat tidur'], rubric: ['Kedua kalimat memakai N は 場所[ばしょ]にあります.', 'Benda (buku, tas) menjadi topik dengan は.', 'Lokasi ditandai に dan kata kerjanya あります.'], sample: '本[ほん]は机[つくえ]の上[うえ]にあります。かばんはベッドの下[した]にあります。', translation: 'Buku ada di atas meja. Tas ada di bawah tempat tidur.', note: 'Nilai apakah kedua kalimatmu menyatakan lokasi benda dengan あります, bukan います.' },
  questions: [
    { prompt: 'Temanmu bertanya di mana bukumu. Buku itu ada di atas meja. Pilih jawaban yang tepat.', stem: '', options: ['本[ほん]は机[つくえ]の上[うえ]にいます。', '本[ほん]は机[つくえ]の上[うえ]であります。', '本[ほん]は机[つくえ]の上[うえ]にあります。', '本[ほん]は机[つくえ]の上[うえ]にありますか。'], answer: 2, feedback: ['Buku adalah benda — orang memakai います, bukan buku.', 'Tempat keberadaan memakai に, bukan で.', 'Tepat. 本[ほん]は机[つくえ]の上[うえ]にあります menyatakan lokasi buku.', 'Kalimat ini pertanyaan, bukan jawaban — temanmu yang bertanya, kamulah yang menjawab.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '図書館[としょかん]は駅[えき]の前[まえ]にあります。', options: ['Perpustakaan ada di depan stasiun.', 'Perpustakaan ada di mana?', 'Seseorang pergi ke perpustakaan.', 'Perpustakaan tidak ada di depan stasiun.'], answer: 0, feedback: ['Tepat. Kalimat ini menyatakan lokasi perpustakaan.', 'Menanyakan lokasi memakai 〜どこにありますか (G093).', 'Tidak ada kata kerja pergi di sini — ini kalimat keberadaan.', 'Bentuk negatifnya adalah ありません; kalimat ini positif.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '先生[せんせい]は教室[きょうしつ]にあります。', options: ['先生[せんせい]は教室[きょうしつ]にいます。', '先生[せんせい]は教室[きょうしつ]であります。', '先生[せんせい]は教室[きょうしつ]にありますか。', '先生[せんせい]は教室[きょうしつ]にありません。'], answer: 0, feedback: ['Tepat. Guru adalah orang, jadi memakai います (G095).', 'Tempat keberadaan memakai に, dan kata kerjanya tetap salah untuk orang.', 'Kalimat ini pertanyaan dengan kata kerja yang salah untuk orang.', 'Kalimat ini menyatakan guru tidak ada di kelas — maknanya berlawanan.'] },
    { prompt: 'Lihat gambar: Sebuah tas ada di dalam kamar. Pilih kalimat yang sesuai dengan gambar.', stem: '', options: ['かばんは部屋[へや]にいます。', 'かばんは部屋[へや]であります。', 'かばんは部屋[へや]にあります。', 'かばんは部屋[へや]にありません。'], answer: 2, feedback: ['Tas adalah benda — orang memakai います, bukan tas.', 'Tempat keberadaan memakai に, bukan で.', 'Tepat. かばんは部屋[へや]にあります menyatakan tas ada di kamar.', 'Kalimat ini menyatakan tas tidak ada di kamar — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '本[ほん]', to: '本[ほん]は → 本[ほん]は机[つくえ]の上[うえ]にあります。', note: 'Topik は, lokasi に, tutup dengan あります.' }], rows: [
    { base: '本[ほん]', formed: '本[ほん]は机[つくえ]の上[うえ]にあります。', note: 'Lokasi: di atas meja.' },
    { base: '図書館[としょかん]', formed: '図書館[としょかん]は駅[えき]の前[まえ]にあります。', note: 'Lokasi: di depan stasiun.' },
    { base: 'かばん', formed: 'かばんは部屋[へや]にあります。', note: 'Lokasi: di kamar.' },
    { base: 'トイレ', formed: 'トイレは2階[かい]にあります。', note: 'Lokasi: di lantai 2.' }
  ], note: 'Selalu mulai dari bendanya sebagai topik; lokasi hanya penjelas, bukan topik.' },
  mistakes: [{ wrong: '先生[せんせい]は教室[きょうしつ]にあります。', right: '先生[せんせい]は教室[きょうしつ]にいます。', reason: 'Guru adalah orang — orang memakai います (G095), bukan あります.' }]
};
