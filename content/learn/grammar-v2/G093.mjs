export default {
  id: 'G093',
  title: 'Menanyakan lokasi dengan 〜どこにありますか',
  heading: '“Di mana...?” — menanyakan tempat suatu benda berada.',
  definition: 'Bahasa Indonesia memakai “di mana” untuk menanyakan lokasi. Bahasa Jepang memakai どこにありますか: 図書館[としょかん]はどこにありますか — “Perpustakaan ada di mana?” Pola ini menanyakan lokasi benda; untuk orang, kata kerjanya berubah menjadi います (lihat Perbandingan).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'どこ', label: 'KATA TANYA', note: 'どこ = di mana' },
      { form: 'に', label: 'TEMPAT BERADA', note: 'に menandai tempat keberadaan (U06)' },
      { form: 'ありますか', label: 'KEBERADAAN BENDA', note: 'あります = ada, untuk benda' }
    ],
    caption: '図書館[としょかん]はどこにありますか — “Perpustakaan ada di mana?” Pertanyaan lokasi yang paling dasar di N5.',
    example: { ja: 'すみません、トイレはどこにありますか。', translation: 'Maaf, toilet ada di mana?' }
  },
  verbPages: {
    formation: {
      heading: 'Topik は、tanya どこに、tutup ありますか.', pattern: 'N は どこにありますか',
      groups: [
        { group: 'Benda — あります', verb: '図書館[としょかん]', stem: 'どこに', result: '図書館[としょかん]はどこにありますか。' },
        { group: 'Orang — います', verb: '先生[せんせい]', stem: 'どこに', result: '先生[せんせい]はどこにいますか。' },
        { group: 'Jawaban lokasi', verb: '駅[えき]の前[まえ]', stem: 'に', result: '駅[えき]の前[まえ]にあります。' }
      ],
      variants: [
        { use: 'Jawaban — tempat', ja: '駅[えき]の前[まえ]にあります。', translation: 'Ada di depan stasiun.' },
        { use: 'Jawaban — orang', ja: '先生[せんせい]は教室[きょうしつ]にいます。', translation: 'Guru ada di kelas.' },
        { use: 'Negatif — tidak ada di sini', ja: 'ここにありません。', translation: 'Tidak ada di sini.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai あります untuk orang. 先生[せんせい]はどこにありますか salah — orang memakai います: 先生[せんせい]はどこにいますか. Jangan juga memakai で untuk tempat berada; tempat keberadaan memakai に (G022 memakai で hanya untuk tempat kegiatan).'
    },
    examples: {
      heading: 'Tiga situasi menanyakan lokasi.',
      sentence: { label: '1 · Kalimat tunggal — di stasiun', ja: 'すみません、銀行[ぎんこう]はどこにありますか。', translation: 'Maaf, bank ada di mana?' },
      dialogue: {
        label: '2 · Dialog — mencari toilet',
        turns: [
          { ja: 'A：すみません、トイレはどこにありますか。', translation: 'Maaf, toilet ada di mana?' },
          { ja: 'B：あそこにありますよ。', translation: 'Ada di sana.' }
        ],
        note: 'Jawaban singkat memakai あそこにあります — tempatnya ditunjuk dengan あそこ, lalu ditutup あります. Pola jawaban lengkapnya adalah G094.'
      },
      reading: { label: '3 · Bacaan singkat — hari pertama di sekolah', ja: '今日[きょう]は学校[がっこう]の初[はじ]めての日[ひ]です。「すみません、図書館[としょかん]はどこにありますか。」「2階[かい]にありますよ。」「教室[きょうしつ]はどこにありますか。」「3階[かい]にありますよ。」', translation: 'Hari ini hari pertama di sekolah. “Maaf, perpustakaan ada di mana?” “Ada di lantai 2.” “Kelas ada di mana?” “Ada di lantai 3.”' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu menanyakan lokasi sesuatu? Kalau menyatakan lokasi → G094 atau G095.',
        'Tentukan bendanya benda atau orang: benda → あります, orang → います.',
        'Taruh benda itu sebagai topik dengan は, lalu どこに.',
        'Tutup dengan ありますか (benda) atau いますか (orang).'
      ],
      borderlineTitle: 'Kasus batas: benda atau orang?',
      borderline: 'あります untuk benda dan tempat (本[ほん], 図書館[としょかん], 駅[えき]), います untuk orang dan hewan (先生[せんせい], 友達[ともだち], 猫[ねこ]). 先生[せんせい]はどこにありますか salah karena guru adalah orang. Sebaliknya, 本[ほん]はどこにいますか juga salah karena buku adalah benda. Uji cepatnya selalu: apakah yang dicari bisa bergerak sendiri? Kalau ya, います; kalau tidak, あります.'
    },
    comparison: {
      heading: 'どこにありますか vs どこにいますか — benda vs orang.', leftLabel: '〜どこにありますか', rightLabel: '〜どこにいますか',
      rows: [
        { aspect: 'Yang dicari', left: 'Benda atau tempat', right: 'Orang atau hewan' },
        { aspect: 'Kata kerja', left: 'あります', right: 'います' },
        { aspect: 'Contoh', left: '本[ほん]はどこにありますか。 buku ada di mana', right: '先生[せんせい]はどこにいますか。 guru ada di mana' }
      ],
      note: 'Pertanyaannya sama (“di mana?”), jawabannya beda mesin. Salah memilih kata kerja membuat kalimatmu salah meski lokasinya benar.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '先生[せんせい]はどこにありますか。', right: '先生[せんせい]はどこにいますか。', reason: 'Guru adalah orang — orang memakai います, bukan あります.' },
        { wrong: '図書館[としょかん]はどこでありますか。', right: '図書館[としょかん]はどこにありますか。', reason: 'Tempat keberadaan memakai に, bukan で. で dipakai untuk tempat kegiatan (G022).' },
        { wrong: 'どこに図書館[としょかん]はありますか。', right: '図書館[としょかん]はどこにありますか。', reason: 'Topik (図書館[としょかん]は) di awal, kata tanya どこに di tengah. Jangan menaruh どこに di depan topik.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜どこにありますか = “di mana (benda) itu?”: N は どこにありますか.',
        'Orang dan hewan memakai います: 〜どこにいますか.',
        'Tempat keberadaan memakai に, bukan で — dan topik は selalu di awal.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Tanyakan di mana perpustakaan dan di mana toilet, lalu jawab bahwa perpustakaan ada di lantai 2.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “di mana” untuk benda maupun orang: “Guru ada di mana?” dan “Buku ada di mana?” sama-sama memakai “ada”. Bahasa Jepang membedakan kata kerjanya: benda memakai あります, orang memakai います. Jadi “guru ada di mana” menjadi 先生[せんせい]はどこにいますか, sedangkan “buku ada di mana” menjadi 本[ほん]はどこにありますか. Perbedaan ini tidak ada dalam bahasa Indonesia dan harus dihafalkan sebagai pasangan.',
  meaning: 'どこにありますか menanyakan lokasi suatu benda. Susunannya tetap: benda yang dicari menjadi topik dengan は, lalu どこに, lalu ありますか. 図書館[としょかん]はどこにありますか berarti “perpustakaan ada di mana?” — dan jawaban lengkapnya memakai pola G094: 図書館[としょかん]は駅[えき]の前[まえ]にあります.\n\nUntuk orang dan hewan, kata kerjanya berubah menjadi います: 先生[せんせい]はどこにいますか. Ini bukan pilihan gaya — memakai あります untuk orang adalah kesalahan. Sebaliknya, memakai います untuk benda juga salah. Pasangan あります/います adalah pembeda paling penting di bab lokasi ini.\n\nPerhatikan juga partikelnya: tempat keberadaan memakai に, bukan で. で dipakai untuk tempat kegiatan (G022) — “belajar di perpustakaan” memakai で, tetapi “perpustakaan ada di mana” memakai に. Tertukar keduanya adalah kesalahan khas bab ini.',
  visual: { kind: 'formation', caption: 'Topik は, tanya どこに, tutup ありますか.', items: [
    { label: 'Topik yang dicari', form: '図書館[としょかん]は', description: 'perpustakaan — bendanya' },
    { label: 'Kata tanya lokasi', form: 'どこに', description: 'di mana' },
    { label: 'Keberadaan benda', form: 'ありますか', description: 'ada (benda)?' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menanyakan lokasi sesuatu.',
    'Tentukan bendanya benda atau orang: benda → あります, orang → います.',
    'Taruh yang dicari sebagai topik dengan は.',
    'Tambahkan どこに dan tutup dengan ありますか atau いますか.'
  ], borderline: { situation: 'Kamu baru sampai di sekolah dan mencari guru, tetapi kamu tidak tahu ia di kelas atau di kantor.', choice: 'すみません、先生[せんせい]はどこにいますか。', reason: 'Yang dicari adalah orang, jadi kata kerjanya います. Memakai あります untuk guru salah, meski pertanyaannya sama-sama “di mana”.' } },
  comparison: { title: 'Menanyakan lokasi atau menyatakan lokasi', leftLabel: '図書館[としょかん]はどこにありますか。', rightLabel: '図書館[としょかん]は駅[えき]の前[まえ]にあります。', rows: [
    { aspect: 'Isi utama', left: 'Perpustakaan ada di mana? (pertanyaan).', right: 'Perpustakaan ada di depan stasiun (pernyataan).' },
    { aspect: 'Kata tanya', left: 'Ada どこ — menanyakan lokasi.', right: 'Tidak ada どこ — lokasinya sudah disebut.' },
    { aspect: 'Jawaban yang diharapkan', left: 'Lokasi perpustakaan.', right: 'Tidak perlu dijawab — ini pemberitahuan.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu baru tiba di kota dan mencari bank.', ja: 'すみません、銀行[ぎんこう]はどこにありますか。', translation: 'Maaf, bank ada di mana?', note: '銀行[ぎんこう]は menjadi topik; どこに menanyakan lokasinya.' },
    { kind: 'dialogue', context: 'Di sekolah, kamu mencari toilet.', ja: 'A：すみません、トイレはどこにありますか。\nB：あそこにありますよ。', translation: 'A: Maaf, toilet ada di mana?\nB: Ada di sana.', note: 'Jawaban singkat: あそこにあります — tempatnya ditunjuk, kata kerjanya tetap あります.' },
    { kind: 'reading', context: 'Hari pertama di sekolah baru, kamu bertanya tentang dua tempat.', ja: '今日[きょう]は学校[がっこう]の初[はじ]めての日[ひ]です。「すみません、図書館[としょかん]はどこにありますか。」「2階[かい]にありますよ。」', translation: 'Hari ini hari pertama di sekolah. “Maaf, perpustakaan ada di mana?” “Ada di lantai 2.”', note: 'Satu pertanyaan lokasi dengan jawaban singkat memakai angka lantai dan にあります.' }
  ],
  production: { prompt: 'Tanyakan di mana perpustakaan dan di mana toilet, lalu jawab bahwa perpustakaan ada di lantai 2.', given: ['図書館[としょかん] — perpustakaan', 'トイレ — toilet', '2階[かい] — lantai 2'], rubric: ['Kedua pertanyaan memakai N は どこにありますか.', 'Jawaban memakai 2階[かい]にあります.', 'Kata kerja あります dipakai untuk benda, bukan います.'], sample: 'すみません、図書館[としょかん]はどこにありますか。トイレはどこにありますか。図書館[としょかん]は2階[かい]にあります。', translation: 'Maaf, perpustakaan ada di mana? Toilet ada di mana? Perpustakaan ada di lantai 2.', note: 'Nilai apakah pertanyaanmu menanyakan lokasi benda dengan あります, bukan います.' },
  questions: [
    { prompt: 'Kamu baru tiba di stasiun dan mencari bank. Pilih kalimat yang menanyakan lokasi bank.', stem: '', options: ['銀行[ぎんこう]はどこにいますか。', '銀行[ぎんこう]はどこにありますか。', '銀行[ぎんこう]はどこでありますか。', '銀行[ぎんこう]はどこにあります。'], answer: 1, feedback: ['Bank adalah benda — orang dan hewan memakai います, bukan bank.', 'Tepat. 銀行[ぎんこう]はどこにありますか menanyakan lokasi bank.', 'Tempat keberadaan memakai に, bukan で.', 'Kalimat ini pernyataan, bukan pertanyaan — tidak ada ですか.'] },
    { prompt: 'Apa yang ditanyakan oleh kalimat berikut?', stem: 'すみません、トイレはどこにありますか。', options: ['Apakah toilet ada di sini?', 'Di mana lokasi toilet?', 'Apakah pembicara boleh memakai toilet?', 'Apakah toilet sedang dipakai?'], answer: 1, feedback: ['Kalimat ini tidak menanyakan ada atau tidak — ia menanyakan lokasinya.', 'Tepat. どこにありますか menanyakan di mana toilet berada.', 'Meminta izin memakai 〜てもいいですか (G085).', 'Tidak ada informasi tentang toilet sedang dipakai atau tidak.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '先生[せんせい]はどこにありますか。', options: ['先生[せんせい]はどこにあります。', '先生[せんせい]はどこでいますか。', '先生[せんせい]はどこにいますか。', '先生[せんせい]はどこにありますか。'], answer: 2, feedback: ['Kalimat ini pernyataan, bukan pertanyaan — dan kata kerjanya tetap salah untuk orang.', 'Tempat keberadaan memakai に, bukan で.', 'Tepat. Guru adalah orang, jadi memakai います: どこにいますか.', 'Kalimat ini sama dengan kalimat yang salah — guru memakai います, bukan あります.'] },
    { prompt: 'Lihat situasi: Seorang turis bertanya kepada petugas stasiun tentang lokasi perpustakaan. Pilih kalimat turis yang sesuai.', stem: '', options: ['図書館[としょかん]は駅[えき]の前[まえ]にあります。', '図書館[としょかん]はどこにありますか。', '図書館[としょかん]へ行[い]ってもいいですか。', '図書館[としょかん]で本[ほん]を読[よ]んでください。'], answer: 1, feedback: ['Kalimat ini menyatakan lokasi — turis belum tahu lokasinya, jadi ia bertanya.', 'Tepat. どこにありますか menanyakan lokasi perpustakaan.', 'Kalimat ini meminta izin pergi — bukan menanyakan lokasi.', 'Kalimat ini meminta orang lain membaca — bukan menanyakan lokasi.'] }
  ],
  formation: { steps: [{ from: '図書館[としょかん]', to: '図書館[としょかん]は → 図書館[としょかん]はどこにありますか。', note: 'Topik は, lalu どこに, tutup dengan ありますか.' }], rows: [
    { base: '銀行[ぎんこう]', formed: '銀行[ぎんこう]はどこにありますか。', note: 'Bank adalah benda — pakai あります.' },
    { base: 'トイレ', formed: 'トイレはどこにありますか。', note: 'Toilet adalah tempat — pakai あります.' },
    { base: '先生[せんせい]', formed: '先生[せんせい]はどこにいますか。', note: 'Guru adalah orang — pakai います.' },
    { base: '友達[ともだち]', formed: '友達[ともだち]はどこにいますか。', note: 'Teman adalah orang — pakai います.' }
  ], note: 'Uji cepatnya selalu benda atau orang: benda → あります, orang → います.' },
  mistakes: [{ wrong: '先生[せんせい]はどこにありますか。', right: '先生[せんせい]はどこにいますか。', reason: 'Guru adalah orang — orang memakai います, bukan あります.' }]
};
