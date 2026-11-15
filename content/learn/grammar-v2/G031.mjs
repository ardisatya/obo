export default {
  id: 'G031',
  title: 'Menandai titik tiba dengan ～まで',
  heading: 'まで menandai ujung perjalanan: “sampai di...”',
  definition: 'Bahasa Indonesia memakai “sampai” untuk akhir waktu maupun akhir tempat. Bahasa Jepang memakai まで untuk keduanya — tetapi bab ini hanya membahas まで sebagai titik tiba perpindahan. まで menandai tempat perpindahan itu berakhir, dan hampir selalu berpasangan dengan asal から (G030).',
  meaningPage: { layout: 'particles', examples: [
    { label: 'まで (tempat)', description: 'Titik tiba perpindahan.', ja: '家[いえ]から学校[がっこう]まで行[い]きます。', translation: 'Saya pergi dari rumah sampai ke sekolah.' },
    { label: 'まで (waktu)', description: 'Titik akhir rentang waktu.', ja: '9時[じ]から12時[じ]までです。', translation: 'Dari pukul 9 sampai pukul 12. (G017)' }
  ], note: 'Bentuknya sama persis dengan まで waktu (G016/G017) — yang membedakan adalah kata yang ditempelinya: tempat atau waktu.' },
  particlePages: {
    formation: { heading: 'Titik tiba, lalu まで.', pattern: 'N (tempat) ＋ まで ＋ Vます', rows: [
      { use: 'Pergi', ja: '家[いえ]から学校[がっこう]まで行[い]きます。', translation: 'Pergi dari rumah sampai ke sekolah.' },
      { use: 'Datang', ja: 'ジャカルタから京都[きょうと]まで来[き]ます。', translation: 'Datang dari Jakarta sampai ke Kyoto.' },
      { use: 'Pulang', ja: '学校[がっこう]から家[いえ]まで帰[かえ]ります。', translation: 'Pulang dari sekolah sampai ke rumah.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai まで untuk tempat kegiatan. 学校[がっこう]まで勉強[べんきょう]します salah — belajar bukan perpindahan; tempat kegiatan memakai で (G022).', note: 'まで tiba hampir selalu berpasangan dengan から asal. Kalau asalnya tidak disebut, pendengar menganggapnya sudah diketahui.' },
    examples: { heading: 'Tiga situasi titik tiba.',
      sentence: { label: '1 · Kalimat tunggal — sampai sekolah', ja: '家[いえ]から学校[がっこう]まで行[い]きます。', translation: 'Saya pergi dari rumah sampai ke sekolah.' },
      dialogue: { label: '2 · Dialog — bertanya sampai mana', turns: [
        { ja: 'A：どこまで行[い]きますか。', translation: 'Kamu pergi sampai mana?' },
        { ja: 'B：学校[がっこう]まで行[い]きます。', translation: 'Saya pergi sampai ke sekolah.' }
      ], note: 'Bertanya titik tiba memakai どこまで — kata tanyanya ikut membawa まで, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — tiga perjalanan', ja: '朝[あさ]、家[いえ]から学校[がっこう]まで行[い]きます。午後[ごご]、学校[がっこう]から家[いえ]まで帰[かえ]ります。', translation: 'Pagi hari, saya pergi dari rumah sampai ke sekolah. Sore hari, saya pulang dari sekolah sampai ke rumah. Setiap perjalanan punya asal (から) dan titik tiba (まで).' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah kata kerjanya perpindahan?',
      'Kalau ya, tanyakan “sampai mana tibanya?” — tempat itu memakai まで.',
      'Asal perpindahannya memakai から (G030) — jangan tertukar.',
      'Kalau akhirnya waktu, bukan tempat — itu まで waktu (G016), bukan bab ini.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '学校[がっこう]まで行[い]きます。', description: 'Tibanya sampai di sekolah — pakai まで.' },
      { ja: '学校[がっこう]に行[い]きます。', description: 'Tibanya di sekolah — pakai に (G027). Bedanya: まで menekankan “sampai sejauh itu”, に hanya menandai tujuan.' }
    ], note: 'まで dan に sama-sama bisa menandai sekolah sebagai tujuan. まで menambahkan nuansa jarak: perjalanan itu mencapai sejauh sekolah.' },
    comparison: { heading: 'まで vs に — sampai sejauh vs tujuan.', leftLabel: 'まで', rightLabel: 'に', rows: [
      { aspect: 'Menekankan', left: 'Jarak yang ditempuh sampai ke sana', right: 'Titik tujuan' },
      { aspect: 'Pasangan', left: 'Sering dengan から', right: 'Berdiri sendiri' },
      { aspect: 'Contoh', left: '学校[がっこう]まで行[い]きます。', right: '学校[がっこう]に行[い]きます。' },
      { aspect: 'Pertanyaan', left: 'どこまで～？', right: 'どこに～？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '学校[がっこう]まで勉強[べんきょう]します。', right: '学校[がっこう]で勉強[べんきょう]します。', reason: 'まで tiba hanya untuk perpindahan. Belajar adalah kegiatan di tempat — pakai で (G022).' },
      { wrong: '学校[がっこう]まで家[いえ]から行[い]きます。', right: '家[いえ]から学校[がっこう]まで行[い]きます。', reason: 'Urutan terbalik: asal (から) disebut dulu, titik tiba (まで) belakangan.' },
      { wrong: '12時[じ]まで行[い]きます — untuk maksud “pergi sampai ke sekolah”', right: '学校[がっこう]まで行[い]きます。', reason: '12時[じ]まで adalah akhir waktu (G016), bukan titik tiba tempat. Titik tibanya tetap sekolah dengan まで.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'まで menandai titik tiba perpindahan — “sampai di...”.',
      'Asal memakai から (G030); urutan: asal dulu, tiba belakangan.',
      'Bertanya titik tiba: どこまで～？'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu pergi dari rumah sampai ke sekolah.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “sampai” untuk akhir waktu dan akhir tempat tanpa membedakan bab. Bahasa Jepang memakai まで yang sama untuk keduanya — tetapi inventaris ini memisahnya menjadi dua bab: まで waktu (G016) dan まで tempat (bab ini). Di bab ini, yang ditempeli まで selalu tempat.',
  meaning: 'Bayangkan sebuah perjalanan dengan dua ujung: titik berangkat dan titik tiba. まで menandai titik tibanya: 家[いえ]から学校[がっこう]まで行[い]きます — perjalanan berakhir di sekolah. Titik berangkatnya ditandai から — dan keduanya sering muncul dalam satu kalimat.\n\nKarena itu まで tiba hampir selalu punya pasangan: asalnya, entah disebut atau sudah diketahui dari konteks. まで sendirian tetap bisa dipakai — 学校[がっこう]まで行[い]きます — karena pendengar menganggap asalnya sudah jelas.\n\nJangan campur まで tempat dengan まで waktu (G016). Bentuknya sama, tetapi yang ditempelinya berbeda: tempat atau waktu. Di bab ini, latihannya hanya memakai tempat — sekolah, rumah, dan kota.',
  visual: { kind: 'focus', caption: 'まで adalah garis akhir perjalanan: asal dimulai dengan から, perjalanan berakhir di situ.', items: [
    { label: 'TITIK BERANGKAT', form: '家[いえ]から', description: 'asal perpindahan (G030)' },
    { label: 'GARIS AKHIR', form: '学校[がっこう]まで', description: 'titik tiba perpindahan' }
  ] },
  decisions: { steps: [
    'Periksa kata kerjanya: apakah perpindahan?',
    'Kalau ya, tanyakan “sampai mana tibanya?” — tempat itu memakai まで.',
    'Asal perpindahannya memakai から (G030).',
    'Kalau akhirnya waktu, itu まで waktu (G016) — bukan bab ini.'
  ], borderline: { situation: 'Kamu pergi ke sekolah dan ingin menekankan jaraknya — perjalanan itu mencapai sejauh sekolah.', choice: '学校[がっこう]まで行[い]きます。', reason: 'まで menekankan “sampai sejauh itu”. に (G027) juga gramatikal, tetapi hanya menandai tujuan tanpa nuansa jarak.' } },
  comparison: { title: 'Sampai sejauh atau sekadar tujuan', leftLabel: '学校[がっこう]まで行[い]きます。', rightLabel: '学校[がっこう]に行[い]きます。', rows: [
    { aspect: 'Yang ditekankan', left: 'Jarak yang ditempuh sampai ke sana.', right: 'Titik tujuannya.' },
    { aspect: 'Pasangan', left: 'Sering dengan から.', right: 'Berdiri sendiri.' },
    { aspect: 'Di N5', left: 'Benar.', right: 'Benar — keduanya diterima.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan perjalanan pagimu.', ja: '家[いえ]から学校[がっこう]まで行[い]きます。', translation: 'Saya pergi dari rumah sampai ke sekolah.', note: '家[いえ]から asal; 学校[がっこう]まで titik tiba.' },
    { kind: 'dialogue', context: 'Teman menanyakan sampai mana kamu pergi.', ja: 'A：どこまで行[い]きますか。\nB：学校[がっこう]まで行[い]きます。', translation: 'A: Kamu pergi sampai mana?\nB: Saya pergi sampai ke sekolah.', note: 'どこまで menanyakan titik tiba; jawabannya mengulang まで.' },
    { kind: 'reading', context: 'Kamu menulis perjalananmu dalam sehari.', ja: '朝[あさ]、家[いえ]から学校[がっこう]まで行[い]きます。午後[ごご]、学校[がっこう]から家[いえ]まで帰[かえ]ります。', translation: 'Pagi hari, saya pergi dari rumah sampai ke sekolah. Sore hari, saya pulang dari sekolah sampai ke rumah.', note: 'Setiap kalimat punya asal (から) dan titik tiba (まで) yang berlawanan.' }
  ],
  production: { prompt: 'Katakan kamu pergi dari rumah sampai ke sekolah.', given: ['家[いえ] — rumah', '学校[がっこう] — sekolah', '行[い]きます — pergi'], rubric: ['Asal memakai から, titik tiba memakai まで.', 'Urutan: asal dulu, tiba belakangan.', 'Kalimat memakai ます sebagai penutup.'], sample: '家[いえ]から学校[がっこう]まで行[い]きます。', translation: 'Saya pergi dari rumah sampai ke sekolah.', note: 'Jangan menukar urutan atau menghilangkan まで — perjalanan yang tidak ditutup terasa belum selesai.' },
  questions: [
    { prompt: 'Kamu pergi dari rumah sampai ke sekolah. Lengkapi kalimatmu.', stem: '家[いえ]から学校[がっこう]＿＿行[い]きます。', options: ['に', 'まで', 'から', 'で'], answer: 1, feedback: ['に menandai tujuan tanpa nuansa jarak; soal meminta titik tiba “sampai”.', 'Tepat. まで menandai sekolah sebagai titik tiba perjalanan.', 'から menandai asal — rumah sudah memakai から.', 'で menandai tempat kegiatan, bukan titik tiba.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '学校[がっこう]まで行[い]きます。／ 学校[がっこう]に行[い]きます。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama menekankan jarak sampai ke sana, kalimat kedua hanya tujuan.', 'Kalimat kedua berarti pulang dari sekolah.', 'Kedua kalimat berarti hal yang persis sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. まで menambahkan nuansa “sampai sejauh itu”; に hanya menandai tujuan.', 'Kalimat kedua berarti “pergi ke sekolah”.', 'Nuansa jaraknya berbeda.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '学校[がっこう]まで家[いえ]から行[い]きます。', options: ['家[いえ]から学校[がっこう]まで行[い]きます。', '学校[がっこう]に家[いえ]から行[い]きます。', '家[いえ]まで学校[がっこう]から行[い]きます。', '学校[がっこう]で家[いえ]から行[い]きます。'], answer: 0, feedback: ['Tepat. Asal (から) disebut dulu, titik tiba (まで) belakangan.', 'に tidak menutup perjalanan “sampai”.', 'Urutannya tetap terbalik: rumah adalah asal, bukan titik tiba.', 'で tidak menandai asal atau titik tiba.'] },
    { prompt: 'Lihat gambar: Ani pulang dari sekolah sampai ke rumah. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは学校[がっこう]まで家[いえ]に帰[かえ]ります。', 'アニさんは学校[がっこう]から家[いえ]まで帰[かえ]ります。', 'アニさんは家[いえ]から学校[がっこう]まで帰[かえ]ります。', 'アニさんは学校[がっこう]で家[いえ]まで帰[かえ]ります。'], answer: 1, feedback: ['Urutannya terbalik dan partikelnya tidak berpasangan dengan benar.', 'Tepat. Asal sekolah dengan から, titik tiba rumah dengan まで.', 'Kalimat ini berarti berangkat dari rumah ke sekolah — terbalik.', 'で tidak menandai asal perpindahan.'] }
  ],
  summary: ['まで menandai titik tiba perpindahan — “sampai di...”.', 'Asal memakai から (G030); urutan: asal dulu, tiba belakangan.', 'Bertanya titik tiba: どこまで～？']
};
