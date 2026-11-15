export default {
  id: 'G050',
  title: 'Mendaftar kata benda dengan ～と',
  heading: 'と mendaftar: “A dan B — hanya itu.”',
  definition: 'Bahasa Indonesia memakai “dan” untuk mendaftar: “Ani dan Budi”. Bahasa Jepang memakai と di antara kata bendanya — dan daftarnya bersifat lengkap (exhaustive): yang disebut itulah semuanya, tidak ada tambahan. Lawan mainnya adalah や (G038), yang berarti “dan lain-lain”.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'と (lengkap)', description: 'Daftar lengkap — hanya yang disebut.', ja: '本[ほん]とペンです。', translation: 'Buku dan pena. (Hanya itu.)' },
    { label: 'や (tidak lengkap)', description: 'Daftar contoh — masih ada yang lain.', ja: '本[ほん]やペンなどです。', translation: 'Buku, pena, dan lain-lain. (G038)' }
  ], note: 'Uji cepatnya: kalau daftarnya sudah lengkap dan tidak ada tambahan, pakai と. Kalau hanya contoh, pakai や.' },
  particlePages: {
    formation: { heading: 'Satu と di antara setiap benda.', pattern: 'N1 ＋ と ＋ N2', rows: [
      { use: 'Dua benda', ja: '本[ほん]とペンです。', translation: 'Buku dan pena.' },
      { use: 'Tiga benda', ja: '本[ほん]とペンとノートです。', translation: 'Buku, pena, dan buku catatan.' },
      { use: 'Dua orang', ja: 'アニさんとブディさんです。', translation: 'Ani dan Budi.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai と untuk daftar yang tidak lengkap. 本[ほん]とペンです berarti hanya buku dan pena — kalau masih ada yang lain, pakai や (G038). Jangan juga memakai と sebelum kata kerja: itu teman kegiatan (G029).', note: 'と daftar selalu berada di antara kata benda. Kata benda terakhir tidak diikuti と lagi sebelum です.' },
    examples: { heading: 'Tiga situasi daftar.',
      sentence: { label: '1 · Kalimat tunggal — isi tas', ja: 'かばんの中[なか]に本[ほん]とペンがあります。', translation: 'Di dalam tas ada buku dan pena.' },
      dialogue: { label: '2 · Dialog — bertanya isinya', turns: [
        { ja: 'A：かばんの中[なか]に何[なに]がありますか。', translation: 'Di dalam tas ada apa?' },
        { ja: 'B：本[ほん]とペンがあります。', translation: 'Ada buku dan pena.' }
      ], note: 'Jawaban memakai と karena isinya hanya buku dan pena. Kalau masih ada yang lain, jawabannya memakai や.' },
      reading: { label: '3 · Bacaan singkat — daftar belanja', ja: '今日[きょう]、本[ほん]とペンとノートを買[か]います。', translation: 'Hari ini, saya membeli buku, pena, dan buku catatan. Tiga benda, dua と — benda terakhir tanpa と.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah daftarnya sudah lengkap?',
      'Kalau lengkap — hanya yang disebut — pakai と di antara bendanya.',
      'Kalau hanya contoh dan masih ada yang lain, pakai や (G038).',
      'Kalau sesudah と ada kata kerja, itu teman kegiatan (G029), bukan daftar.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '本[ほん]とペンです。', description: 'Hanya buku dan pena — pakai と.' },
      { ja: '本[ほん]やペンなどです。', description: 'Buku, pena, dan lain-lain — pakai や (G038).' }
    ], note: 'Dua kalimat itu bisa menggambarkan tas yang sama. Bedanya: apakah daftarnya sudah lengkap atau hanya contoh.' },
    comparison: { heading: 'と vs や — lengkap vs contoh.', leftLabel: 'と', rightLabel: 'や', rows: [
      { aspect: 'Daftar', left: 'Lengkap — hanya yang disebut', right: 'Tidak lengkap — contoh saja' },
      { aspect: 'Penutup', left: 'Tidak perlu など', right: 'Sering ditutup など' },
      { aspect: 'Contoh', left: '本[ほん]とペンです。', right: '本[ほん]やペンなどです。' },
      { aspect: 'Bab', left: 'Bab ini (G050)', right: 'G038 (U06)' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '本[ほん]とペンです — padahal masih adaノート', right: '本[ほん]やペンなどです。', reason: 'Kalau masih ada yang lain, daftarnya tidak lengkap — pakai や, bukan と.' },
      { wrong: '本[ほん]とペンとです。', right: '本[ほん]とペンです。', reason: 'Kata benda terakhir tidak diikuti と lagi sebelum です.' },
      { wrong: '本[ほん]とペンとノートと買[か]います。', right: '本[ほん]とペンとノートを買[か]います。', reason: 'Daftar memakai と, tetapi objeknya tetap memakai を sebelum kata kerja. と tidak menggantikan を.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'と mendaftar kata benda — dan daftarnya lengkap.',
      'Daftar tidak lengkap memakai や (G038).',
      'Sesudah と ada kata kerja → teman kegiatan (G029).'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan di dalam tasmu ada buku dan pena — hanya itu.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “dan” untuk daftar lengkap maupun tidak lengkap — pendengar menebak dari konteks. Bahasa Jepang memisahkannya secara eksplisit: と berarti daftarnya sudah lengkap, や berarti hanya contoh. Pemula Indonesia sering memakai と untuk daftar contoh karena “dan”-nya sama.',
  meaning: 'Bayangkan sebuah tas yang dibuka. 本[ほん]とペンです berarti isi tas itu hanya buku dan pena — tidak ada yang lain. Kata と menutup daftarnya: yang disebut itulah semuanya.\n\nKarena itu と berlawanan dengan や (G038). 本[ほん]やペンなどです berarti “buku, pena, dan lain-lain” — daftarnya hanya contoh, masih ada yang lain. Memilih と atau や berarti memilih apakah daftarnya sudah lengkap.\n\nJangan campur と daftar dengan と teman (G029). Yang membedakan selalu kata sesudah と: kata benda berarti daftar, kata kerja berarti teman kegiatan. 本[ほん]とペンです (daftar) vs 友達[ともだち]と行[い]きます (teman).',
  visual: { kind: 'focus', caption: 'と menutup daftar: yang disebut itulah semuanya — tidak ada tambahan.', items: [
    { label: 'DAFTAR LENGKAP', form: '本[ほん]とペン', description: 'hanya itu — pakai と' },
    { label: 'DAFTAR CONTOH', form: '本[ほん]やペンなど', description: 'masih ada yang lain — pakai や (G038)' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah daftarnya sudah lengkap?',
    'Kalau lengkap, sambung bendanya dengan と.',
    'Kalau hanya contoh, pakai や (G038).',
    'Periksa kata sesudah と: kata benda berarti daftar; kata kerja berarti teman (G029).'
  ], borderline: { situation: 'Di dalam tasmu ada buku, pena, dan buku catatan. Kamu ingin menyebut ketiganya.', choice: '本[ほん]とペンとノートです。', reason: 'Daftarnya lengkap — tiga benda, dua と. Benda terakhir tidak diikuti と lagi. Kalau masih ada benda lain yang tidak disebut, barulah や yang dipakai.' } },
  comparison: { title: 'Lengkap atau contoh', leftLabel: '本[ほん]とペンです。', rightLabel: '本[ほん]やペンなどです。', rows: [
    { aspect: 'Isi tas', left: 'Hanya buku dan pena.', right: 'Buku, pena, dan lain-lain.' },
    { aspect: 'Partikel', left: 'と.', right: 'や … など.' },
    { aspect: 'Dipakai saat', left: 'Daftarnya sudah lengkap.', right: 'Daftarnya hanya contoh.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menyebutkan isi tasmu kepada teman.', ja: 'かばんの中[なか]に本[ほん]とペンがあります。', translation: 'Di dalam tas ada buku dan pena.', note: 'と menandai daftar lengkap isi tas. あります adalah kata kerja keberadaan (U06) — di bab ini ia hanya pembawa pola.' },
    { kind: 'dialogue', context: 'Teman menanyakan isi tasmu.', ja: 'A：かばんの中[なか]に何[なに]がありますか。\nB：本[ほん]とペンがあります。', translation: 'A: Di dalam tas ada apa?\nB: Ada buku dan pena.', note: 'Jawabannya memakai と karena isinya hanya dua benda itu.' },
    { kind: 'reading', context: 'Kamu menulis daftar belanja hari ini.', ja: '今日[きょう]、本[ほん]とペンとノートを買[か]います。まず店[みせ]で本[ほん]とペンを買[か]います。それからノートを買[か]います。', translation: 'Hari ini, saya membeli buku, pena, dan buku catatan. Pertama, di toko saya membeli buku dan pena. Setelah itu, saya membeli buku catatan.', note: 'Tiga benda, dua と — benda terakhir tanpa と, lalu objek memakai を.' }
  ],
  production: { prompt: 'Katakan di dalam tasmu ada buku dan pena — hanya itu.', given: ['かばんの中[なか]に — di dalam tas', '本[ほん]とペン — buku dan pena', 'あります — ada (U06, pembawa pola)'], rubric: ['Dua benda disambung dengan と.', 'Tidak ada など — daftarnya lengkap.', 'Kalimat memakai あります sebagai penutup.'], sample: 'かばんの中[なか]に本[ほん]とペンがあります。', translation: 'Di dalam tas ada buku dan pena.', note: 'Jangan memakai や di sini — や berarti masih ada yang lain.' },
  questions: [
    { prompt: 'Di dalam tasmu hanya ada buku dan pena. Lengkapi kalimatmu.', stem: 'かばんの中[なか]に本[ほん]＿＿ペンがあります。', options: ['や', 'と', 'も', 'が'], answer: 1, feedback: ['や berarti daftar contoh — masih ada yang lain.', 'Tepat. と menandai daftar lengkap: hanya buku dan pena.', 'も berarti “juga” — bukan penghubung daftar.', 'が menandai subjek; di sini yang dibutuhkan penghubung daftar.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '本[ほん]とペンです。／ 本[ほん]やペンなどです。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama daftar lengkap, kalimat kedua daftar contoh.', 'Kalimat kedua berarti hanya buku dan pena.', 'Kedua kalimat berarti hal yang sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. と = lengkap; や … など = contoh saja (G038).', 'Kalimat kedua justru berarti masih ada yang lain.', 'Kelengkapan daftarnya berbeda.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Daftarnya masih ada buku catatan yang tidak disebut. Pilih perbaikannya.', stem: '本[ほん]とペンです。', options: ['本[ほん]やペンなどです。', '本[ほん]とペンとです。', '本[ほん]もペンです。', '本[ほん]がペンです。'], answer: 0, feedback: ['Tepat. Daftar tidak lengkap memakai や … など.', 'Kata benda terakhir tidak diikuti と lagi.', 'も berarti “juga” — bukan penghubung daftar.', 'が menandai subjek; bukan penghubung daftar.'] },
    { prompt: 'Lihat gambar: di atas meja hanya ada buku, pena, dan buku catatan. Pilih kalimat yang sesuai.', stem: '', options: ['机[つくえ]の上[うえ]に本[ほん]やペンやノートがあります。', '机[つくえ]の上[うえ]に本[ほん]とペンとノートがあります。', '机[つくえ]の上[うえ]に本[ほん]もペンもノートがあります。', '机[つくえ]の上[うえ]に本[ほん]がペンがノートがあります。'], answer: 1, feedback: ['や berarti daftar contoh — gambar menunjukkan daftar lengkap.', 'Tepat. Tiga benda, dua と, daftar lengkap.', 'も berarti “juga” — bukan penghubung daftar lengkap.', 'が tidak menghubungkan daftar kata benda.'] }
  ],
  summary: ['と mendaftar kata benda — dan daftarnya lengkap.', 'Daftar tidak lengkap memakai や (G038).', 'Sesudah と ada kata kerja → teman kegiatan (G029).']
};
