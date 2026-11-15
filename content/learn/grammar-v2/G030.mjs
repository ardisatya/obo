export default {
  id: 'G030',
  title: 'Menandai asal tempat dengan ～から',
  heading: 'から menandai titik berangkat: “dari...”',
  definition: 'Bahasa Indonesia memakai “dari” untuk asal waktu maupun asal tempat. Bahasa Jepang juga memakai から untuk keduanya — tetapi bab ini hanya membahas から sebagai asal tempat. から menandai tempat sesuatu berasal atau berangkat.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'から (tempat)', description: 'Tempat asal.', ja: '私[わたし]はジャカルタから来[き]ました。', translation: 'Saya datang dari Jakarta.' },
    { label: 'から (waktu)', description: 'Waktu awal.', ja: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran dari pukul 9. (G015)' }
  ], note: 'Bentuknya sama persis dengan から waktu (G015) — yang membedakan adalah kata yang ditempelinya: tempat atau waktu. Catatan: 来[き]ました adalah bentuk lampau (U10); di bab ini ia hanya pembawa pola.' },
  particlePages: {
    formation: { heading: 'Tempat asal, lalu から.', pattern: 'N (tempat) ＋ から ＋ Vます', rows: [
      { use: 'Datang', ja: 'ジャカルタから来[き]ます。', translation: 'Datang dari Jakarta.' },
      { use: 'Pulang', ja: '学校[がっこう]から帰[かえ]ります。', translation: 'Pulang dari sekolah.' },
      { use: 'Berangkat', ja: '家[いえ]から行[い]きます。', translation: 'Berangkat dari rumah.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai から untuk tempat tujuan. 学校[がっこう]から行[い]きます berarti “berangkat dari sekolah” — bukan “pergi ke sekolah”. Tujuan memakai に (G027) atau へ (G026).', note: 'から asal selalu berpasangan dengan kata kerja perpindahan. Tanpa perpindahan, から tidak punya titik berangkat.' },
    examples: { heading: 'Tiga situasi asal tempat.',
      sentence: { label: '1 · Kalimat tunggal — asal kota', ja: '私[わたし]はジャカルタから来[き]ました。', translation: 'Saya datang dari Jakarta.' },
      dialogue: { label: '2 · Dialog — bertanya asal', turns: [
        { ja: 'A：どこから来[き]ましたか。', translation: 'Kamu datang dari mana?' },
        { ja: 'B：ジャカルタから来[き]ました。', translation: 'Saya datang dari Jakarta.' }
      ], note: 'Bertanya asal memakai どこから — kata tanyanya ikut membawa から, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — tiga asal', ja: '朝[あさ]、家[いえ]から学校[がっこう]へ行[い]きます。午後[ごご]、学校[がっこう]から家[いえ]へ帰[かえ]ります。', translation: 'Pagi hari, saya berangkat dari rumah ke sekolah. Sore hari, saya pulang dari sekolah ke rumah. Setiap perpindahan punya asal (から) dan tujuan (へ).' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah kata kerjanya perpindahan?',
      'Kalau ya, tanyakan “dari mana berangkatnya?” — tempat itu memakai から.',
      'Tujuan perpindahannya memakai に (G027) atau へ (G026) — jangan tertukar.',
      'Kalau awalnya waktu, bukan tempat — itu から waktu (G015), bukan bab ini.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '学校[がっこう]から帰[かえ]ります。', description: 'Berangkat dari sekolah — pakai から.' },
      { ja: '学校[がっこう]へ行[い]きます。', description: 'Tujuan ke sekolah — pakai へ (G026). Arahnya berlawanan.' }
    ], note: 'から dan へ/に sering muncul dalam satu kalimat: asal dengan から, tujuan dengan へ/に. Keduanya menandai ujung perpindahan yang berlawanan.' },
    comparison: { heading: 'から vs へ — asal vs tujuan.', leftLabel: 'から', rightLabel: 'へ / に', rows: [
      { aspect: 'Peran', left: 'Titik berangkat', right: 'Titik tiba / arah' },
      { aspect: 'Pertanyaan', left: 'どこから～？', right: 'どこへ / どこに～？' },
      { aspect: 'Contoh', left: '学校[がっこう]から帰[かえ]ります。', right: '学校[がっこう]へ行[い]きます。' },
      { aspect: 'Pasangan', left: 'Sering dengan へ / に', right: 'Sering dengan から' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '学校[がっこう]から行[い]きます — untuk maksud “pergi ke sekolah”', right: '学校[がっこう]へ行[い]きます。', reason: 'から berarti “dari sekolah” — arahnya berlawanan. Tujuan memakai へ atau に.' },
      { wrong: 'ジャカルタに来[き]ました — untuk maksud “datang dari Jakarta”', right: 'ジャカルタから来[き]ました。', reason: 'に menandai titik tiba, bukan asal. Asal memakai から.' },
      { wrong: '9時[じ]から来[き]ます — untuk maksud “datang dari Jakarta jam 9”', right: 'ジャカルタから来[き]ます。', reason: '9時[じ]から adalah awal waktu (G015), bukan asal tempat. Asal tempatnya tetap Jakarta dengan から.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'から menandai tempat asal perpindahan.',
      'Tujuan memakai に (G027) atau へ (G026) — jangan tertukar arahnya.',
      'Bertanya asal: どこから～？'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu datang dari Jakarta.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “dari” untuk asal waktu dan asal tempat tanpa membedakan bab. Bahasa Jepang memakai から yang sama untuk keduanya — tetapi inventaris ini memisahnya menjadi dua bab: から waktu (G015) dan から tempat (bab ini). Di bab ini, yang ditempeli から selalu tempat.',
  meaning: 'Bayangkan sebuah perjalanan dengan dua ujung: titik berangkat dan titik tiba. から menandai titik berangkatnya: ジャカルタから来[き]ました — perjalanan dimulai di Jakarta. Titik tibanya ditandai に atau へ — dan keduanya sering muncul dalam satu kalimat: 家[いえ]から学校[がっこう]へ行[い]きます.\n\nKarena itu から asal selalu berpasangan dengan kata kerja perpindahan. Tanpa perpindahan, から tidak punya titik berangkat: 学校[がっこう]から勉強[べんきょう]します tidak masuk akal — belajar bukan perpindahan.\n\nJangan campur から tempat dengan から waktu (G015). Bentuknya sama, tetapi yang ditempelinya berbeda: tempat atau waktu. Di bab ini, latihannya hanya memakai tempat — kota, sekolah, dan rumah.',
  visual: { kind: 'focus', caption: 'から adalah titik berangkat: perjalanan dimulai di situ, dan tujuannya ditandai へ atau に.', items: [
    { label: 'TITIK BERANGKAT', form: 'ジャカルタから', description: 'asal perpindahan' },
    { label: 'TITIK TIBA', form: '学校[がっこう]へ', description: 'tujuan perpindahan (G026)' }
  ] },
  decisions: { steps: [
    'Periksa kata kerjanya: apakah perpindahan?',
    'Kalau ya, tanyakan “dari mana berangkatnya?” — tempat itu memakai から.',
    'Tujuan perpindahannya memakai に (G027) atau へ (G026).',
    'Kalau awalnya waktu, itu から waktu (G015) — bukan bab ini.'
  ], borderline: { situation: 'Kamu berangkat dari rumah menuju sekolah. Keduanya perlu disebut.', choice: '家[いえ]から学校[がっこう]へ行[い]きます。', reason: 'Asal (rumah) memakai から, tujuan (sekolah) memakai へ. Satu kalimat, dua ujung perpindahan yang berlawanan.' } },
  comparison: { title: 'Berangkat atau tiba', leftLabel: '家[いえ]から行[い]きます。', rightLabel: '学校[がっこう]へ行[い]きます。', rows: [
    { aspect: 'Yang ditandai', left: 'Tempat berangkat: rumah.', right: 'Tempat tujuan: sekolah.' },
    { aspect: 'Partikel', left: 'から.', right: 'へ.' },
    { aspect: 'Pertanyaan', left: 'どこから行[い]きますか。', right: 'どこへ行[い]きますか。' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu memperkenalkan asal kotamu kepada teman baru.', ja: '私[わたし]はジャカルタから来[き]ました。', translation: 'Saya datang dari Jakarta.', note: 'ジャカルタから menandai asal kotamu. 来[き]ました adalah bentuk lampau (U10) — di bab ini ia hanya pembawa pola.' },
    { kind: 'dialogue', context: 'Teman baru menanyakan asalmu.', ja: 'A：どこから来[き]ましたか。\nB：ジャカルタから来[き]ました。', translation: 'A: Kamu datang dari mana?\nB: Saya datang dari Jakarta.', note: 'どこから menanyakan asal; jawabannya mengulang から.' },
    { kind: 'reading', context: 'Kamu menulis perjalananmu dalam sehari.', ja: '朝[あさ]、家[いえ]から学校[がっこう]へ行[い]きます。午後[ごご]、学校[がっこう]から家[いえ]へ帰[かえ]ります。', translation: 'Pagi hari, saya berangkat dari rumah ke sekolah. Sore hari, saya pulang dari sekolah ke rumah.', note: 'Setiap kalimat punya asal (から) dan tujuan (へ) yang berlawanan.' }
  ],
  production: { prompt: 'Katakan kamu datang dari Jakarta.', given: ['ジャカルタ — Jakarta', '来[き]ました — datang (lampau)', 'から — dari...'], rubric: ['Tempat asal memakai から.', 'Kata kerja 来[き]ました menutup kalimat.', 'Tidak ada に pada tempat asal ini.'], sample: 'ジャカルタから来[き]ました。', translation: 'Saya datang dari Jakarta.', note: '来[き]ました adalah bentuk lampau (U10) — di bab ini ia hanya pembawa pola から. Fokuslah pada から, bukan pada bentuk lampau.' },
  questions: [
    { prompt: 'Kamu datang dari Jakarta. Lengkapi kalimatmu.', stem: 'ジャカルタ＿＿来[き]ました。', options: ['に', 'へ', 'から', 'で'], answer: 2, feedback: ['に menandai titik tiba, bukan asal.', 'へ menandai arah tujuan, bukan asal.', 'Tepat. から menandai Jakarta sebagai tempat asal.', 'で menandai tempat kegiatan, bukan asal perpindahan.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '学校[がっこう]から帰[かえ]ります。／ 学校[がっこう]へ行[い]きます。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama berangkat dari sekolah, kalimat kedua menuju sekolah.', 'Kalimat kedua berarti pulang dari sekolah.', 'Kedua kalimat berarti hal yang sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. から = titik berangkat; へ = titik tujuan. Arahnya berlawanan.', 'Kalimat kedua berarti “pergi ke sekolah”.', 'Arah perpindahannya berlawanan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah untuk maksud “pergi ke sekolah”. Pilih perbaikannya.', stem: '学校[がっこう]から行[い]きます。', options: ['学校[がっこう]へ行[い]きます。', '学校[がっこう]から帰[かえ]ります。', '学校[がっこう]に勉強[べんきょう]します。', '学校[がっこう]で帰[かえ]ります。'], answer: 0, feedback: ['Tepat. Tujuan memakai へ (atau に); から berarti “dari sekolah”.', 'Kalimat ini berarti “pulang dari sekolah” — arahnya tetap dari sekolah.', 'に tidak menandai tempat kegiatan.', 'で tidak menandai asal perpindahan.'] },
    { prompt: 'Lihat gambar: Ani berangkat dari rumah menuju sekolah. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは家[いえ]へ学校[がっこう]から行[い]きます。', 'アニさんは家[いえ]から学校[がっこう]へ行[い]きます。', 'アニさんは学校[がっこう]から家[いえ]へ行[い]きます。', 'アニさんは家[いえ]に学校[がっこう]で行[い]きます。'], answer: 1, feedback: ['Urutannya terbalik: asal (から) disebut dulu, tujuan (へ) belakangan.', 'Tepat. Asal rumah dengan から, tujuan sekolah dengan へ.', 'Kalimat ini berarti berangkat dari sekolah ke rumah — terbalik.', 'に dan で tidak membentuk pasangan asal-tujuan di sini.'] }
  ],
  summary: ['から menandai tempat asal perpindahan.', 'Tujuan memakai に (G027) atau へ (G026) — jangan tertukar arahnya.', 'Bertanya asal: どこから～？']
};
