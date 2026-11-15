export default {
  id: 'G022',
  title: 'Menandai tempat kegiatan dengan ～で',
  heading: 'で menandai panggung: “di mana kegiatannya.”',
  definition: 'Bahasa Indonesia memakai “di” untuk tempat kegiatan maupun tempat keberadaan. Bahasa Jepang memisahkannya: で menandai tempat suatu kegiatan dilakukan, sedangkan に menandai tempat sesuatu berada (U06). Kalau ada kata kerja tindakan, tempatnya memakai で.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'で (kegiatan)', description: 'Tempat suatu tindakan dilakukan.', ja: '学校[がっこう]で勉強[べんきょう]します。', translation: 'Belajar di sekolah. (Ada kegiatan belajar.)' },
    { label: 'に (keberadaan)', description: 'Tempat sesuatu berada — tanpa tindakan.', ja: '学校[がっこう]にいます。', translation: 'Berada di sekolah. (U06 — hanya keberadaan, tanpa kegiatan.)' }
  ], note: 'Uji cepatnya: kalau kalimatnya punya kata kerja tindakan (belajar, membaca, makan), tempatnya で. Kalau hanya “berada”, tempatnya に.' },
  particlePages: {
    formation: { heading: 'Tempat kegiatan, lalu で.', pattern: 'N (tempat) ＋ で ＋ Vます', rows: [
      { use: 'Belajar', ja: '学校[がっこう]で勉強[べんきょう]します。', translation: 'Belajar di sekolah.' },
      { use: 'Membaca', ja: '家[いえ]で本[ほん]を読[よ]みます。', translation: 'Membaca buku di rumah.' },
      { use: 'Memotret', ja: '公園[こうえん]で写真[しゃしん]を撮[と]ります。', translation: 'Mengambil foto di taman.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai に untuk tempat kegiatan. 学校[がっこう]に勉強[べんきょう]します salah — に menandai tempat keberadaan atau tujuan, bukan panggung kegiatan.', note: 'で juga punya fungsi lain: alat atau cara (バスで行[い]きます, U05). Di bab ini, latihannya hanya memakai で tempat kegiatan.' },
    examples: { heading: 'Tiga situasi tempat kegiatan.',
      sentence: { label: '1 · Kalimat tunggal — belajar di perpustakaan', ja: '図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya belajar bahasa Jepang di perpustakaan.' },
      dialogue: { label: '2 · Dialog — bertanya di mana', turns: [
        { ja: 'A：どこで勉強[べんきょう]しますか。', translation: 'Kamu belajar di mana?' },
        { ja: 'B：図書館[としょかん]で勉強[べんきょう]します。', translation: 'Saya belajar di perpustakaan.' }
      ], note: 'Bertanya tempat kegiatan memakai どこで — kata tanyanya ikut membawa で, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — hari Minggu', ja: '日曜日[にちようび]、家[いえ]で本[ほん]を読[よ]みます。午後[ごご]、公園[こうえん]で写真[しゃしん]を撮[と]ります。', translation: 'Hari Minggu, saya membaca buku di rumah. Sore hari, saya mengambil foto di taman. Dua tempat, dua kegiatan — masing-masing memakai で.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah kalimat ini punya kata kerja tindakan?',
      'Kalau ya, tanyakan “di mana kegiatannya?” — tempat itu memakai で.',
      'Kalau tidak ada tindakan, hanya “berada” — tempatnya memakai に (U06).',
      'Kalau tempat itu tujuan perpindahan (pergi ke...), pakai に atau へ (G027/G026).'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '学校[がっこう]で勉強[べんきょう]します。', description: 'Ada kegiatan belajar — pakai で.' },
      { ja: '学校[がっこう]にいます。', description: 'Hanya berada, tanpa kegiatan — pakai に (U06).' }
    ], note: 'Dua kalimat itu bisa menggambarkan orang yang sama di tempat yang sama. Bedanya: ada kegiatan atau hanya berada.' },
    comparison: { heading: 'で tempat vs で alat — sama bentuk, beda peran.', leftLabel: 'で (tempat)', rightLabel: 'で (alat / cara)', rows: [
      { aspect: 'Menempel ke', left: 'Tempat kegiatan', right: 'Alat atau sarana' },
      { aspect: 'Pertanyaan', left: 'どこで～？', right: '何[なに]で～？' },
      { aspect: 'Contoh', left: '学校[がっこう]で勉強[べんきょう]します。', right: 'バスで行[い]きます。' },
      { aspect: 'Bab', left: 'Bab ini (G022)', right: 'G028 (U05)' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '学校[がっこう]に勉強[べんきょう]します。', right: '学校[がっこう]で勉強[べんきょう]します。', reason: 'に menandai tempat keberadaan atau tujuan, bukan panggung kegiatan. Ada kata kerja tindakan → pakai で.' },
      { wrong: 'どこに勉強[べんきょう]しますか。', right: 'どこで勉強[べんきょう]しますか。', reason: 'Bertanya tempat kegiatan memakai どこで. どこに menanyakan tujuan atau keberadaan.' },
      { wrong: '家[いえ]でいます。', right: '家[いえ]にいます。', reason: 'います hanya menyatakan keberadaan — tanpa kegiatan, tempatnya に (U06).' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'で menandai tempat suatu kegiatan dilakukan.',
      'Hanya “berada” tanpa kegiatan memakai に (U06).',
      'Bertanya tempat kegiatan: どこで～？'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu belajar bahasa Jepang di perpustakaan.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “di” untuk semua tempat: “belajar di sekolah”, “berada di sekolah”, “pergi ke sekolah” memakai “ke” tetapi “di” tetap satu kata untuk dua fungsi pertama. Bahasa Jepang memisahkan ketiganya: kegiatan → で, keberadaan → に, tujuan → に/へ.',
  meaning: 'Bayangkan sebuah panggung. で menandai panggung tempat aksi berlangsung: 学校[がっこう]で勉強[べんきょう]します — sekolah adalah panggung, belajar adalah aksinya. Tanpa aksi, tidak ada panggung — hanya keberadaan, dan itu memakai に (U06).\n\nKarena itu uji cepatnya selalu kata kerjanya. Ada kata kerja tindakan (belajar, membaca, makan, memotret)? Tempatnya で. Hanya います/あります (berada)? Tempatnya に. Ada perpindahan (pergi, datang)? Tempatnya に atau へ (G027/G026).\n\nで juga dipakai untuk alat atau cara — バスで行[い]きます berarti “pergi dengan bus” (G028). Bentuknya sama, tetapi yang ditempelinya berbeda: tempat atau alat. Di bab ini, latihannya hanya memakai で tempat kegiatan.',
  visual: { kind: 'focus', caption: 'で adalah panggung: kalau ada aksi di atasnya, tempatnya で; kalau hanya berdiri, tempatnya に.', items: [
    { label: 'PANGGUNG', form: '学校[がっこう]で', description: 'ada kegiatan di sana — belajar, membaca, makan' },
    { label: 'KEBERADAAN', form: '学校[がっこう]に', description: 'hanya berada di sana, tanpa kegiatan (U06)' }
  ] },
  decisions: { steps: [
    'Periksa kata kerjanya: apakah ada tindakan?',
    'Kalau ada tindakan, tanyakan “di mana?” — tempat itu memakai で.',
    'Kalau hanya います/あります, tempatnya memakai に (U06).',
    'Kalau tempat itu tujuan perpindahan, pakai に atau へ (G027/G026).'
  ], borderline: { situation: 'Kamu berada di sekolah dan sedang belajar di sana. Teman bertanya di mana kamu belajar.', choice: '学校[がっこう]で勉強[べんきょう]します。', reason: 'Yang ditanyakan kegiatannya (belajar), bukan keberadaannya. Selama ada kata kerja tindakan, tempatnya で — meski orangnya juga “berada” di sana.' } },
  comparison: { title: 'Panggung kegiatan atau alat', leftLabel: '学校[がっこう]で勉強[べんきょう]します。', rightLabel: 'バスで行[い]きます。', rows: [
    { aspect: 'で menandai', left: 'Tempat kegiatan.', right: 'Alat / sarana.' },
    { aspect: 'Pertanyaan', left: 'どこで勉強[べんきょう]しますか。', right: '何[なに]で行[い]きますか。' },
    { aspect: 'Bab', left: 'Bab ini (G022).', right: 'G028 (U05).' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan tempat belajar favoritmu.', ja: '図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya belajar bahasa Jepang di perpustakaan.', note: '図書館[としょかん]で menandai tempat kegiatan belajar.' },
    { kind: 'dialogue', context: 'Teman menanyakan di mana kamu membaca buku.', ja: 'A：どこで本[ほん]を読[よ]みますか。\nB：家[いえ]で読[よ]みます。', translation: 'A: Kamu membaca buku di mana?\nB: Saya membaca di rumah.', note: 'どこで menanyakan tempat kegiatan; jawabannya mengulang で.' },
    { kind: 'reading', context: 'Kamu menulis dua kegiatan hari Minggu di tempat yang berbeda.', ja: '日曜日[にちようび]、家[いえ]で本[ほん]を読[よ]みます。午後[ごご]、公園[こうえん]で写真[しゃしん]を撮[と]ります。', translation: 'Hari Minggu, saya membaca buku di rumah. Sore hari, saya mengambil foto di taman.', note: 'Dua tempat, dua kegiatan — masing-masing memakai で.' }
  ],
  production: { prompt: 'Katakan kamu belajar bahasa Jepang di perpustakaan.', given: ['図書館[としょかん] — perpustakaan', '日本語[にほんご] — bahasa Jepang', '勉強[べんきょう]します — belajar'], rubric: ['Tempat kegiatan memakai で.', 'Objek belajar memakai を (G021).', 'Kalimat memakai ます sebagai penutup.'], sample: '図書館[としょかん]で日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya belajar bahasa Jepang di perpustakaan.', note: 'Jangan memakai に untuk tempat kegiatan — に untuk keberadaan atau tujuan.' },
  questions: [
    { prompt: 'Kamu belajar di perpustakaan. Lengkapi kalimatmu.', stem: '図書館[としょかん]＿＿勉強[べんきょう]します。', options: ['に', 'で', 'を', 'へ'], answer: 1, feedback: ['に menandai keberadaan atau tujuan, bukan tempat kegiatan.', 'Tepat. で menandai perpustakaan sebagai tempat kegiatan belajar.', 'を menandai objek; tempat bukan objek.', 'へ menandai arah perpindahan, bukan tempat kegiatan.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '学校[がっこう]で勉強[べんきょう]します。／ 学校[がっこう]にいます。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama punya kegiatan, kalimat kedua hanya keberadaan.', 'Kalimat kedua berarti pergi ke sekolah.', 'Kedua kalimat berarti hal yang sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. で = ada kegiatan belajar; に = hanya berada (U06).', '“Pergi ke sekolah” memakai に atau へ dengan kata kerja pergi.', 'Tempatnya sama, tetapi peran partikelnya berbeda.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '学校[がっこう]に勉強[べんきょう]します。', options: ['学校[がっこう]で勉強[べんきょう]します。', '学校[がっこう]へ勉強[べんきょう]します。', '学校[がっこう]を勉強[べんきょう]します。', '学校[がっこう]が勉強[べんきょう]します。'], answer: 0, feedback: ['Tepat. Tempat kegiatan memakai で.', 'へ menandai arah perpindahan, bukan tempat kegiatan.', 'を menandai objek; sekolah bukan objek belajar di sini.', 'が menandai pelaku; sekolah bukan pelaku.'] },
    { prompt: 'Lihat gambar: Ani membaca buku di rumah. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは家[いえ]に本[ほん]を読[よ]みます。', 'アニさんは家[いえ]で本[ほん]を読[よ]みます。', 'アニさんは家[いえ]へ本[ほん]を読[よ]みます。', 'アニさんは家[いえ]を本[ほん]を読[よ]みます。'], answer: 1, feedback: ['に tidak menandai tempat kegiatan membaca.', 'Tepat. で menandai rumah sebagai tempat kegiatan, を menandai buku sebagai objek.', 'へ menandai arah perpindahan.', 'を hanya untuk objek (buku); tempat tidak memakai を.'] }
  ],
  summary: ['で menandai tempat suatu kegiatan dilakukan.', 'Hanya “berada” tanpa kegiatan memakai に (U06).', 'Bertanya tempat kegiatan: どこで～？']
};
