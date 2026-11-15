export default {
  id: 'G107',
  title: 'Menandai alasan dengan ～から',
  heading: 'から memberi alasan: “karena...”',
  definition: 'Bahasa Indonesia memakai “karena” sebelum alasan: “Saya tidak pergi karena sakit.” Bahasa Jepang memakai から setelah alasannya: alasan ＋ から ＋ akibat. から yang sama juga dipakai untuk awal waktu (G015) dan asal tempat (G030) — yang membedakan adalah kata yang ditempelinya: kalimat alasan.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'から (alasan)', description: 'Alasan di depan, akibat di belakang.', ja: '頭[あたま]が痛[いた]いですから、学校[がっこう]へ行[い]きません。', translation: 'Karena kepala saya sakit, saya tidak pergi ke sekolah.' },
    { label: 'から (awal waktu)', description: 'Titik awal rentang.', ja: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran dari pukul 9. (G015)' }
  ], note: 'から alasan menempel pada kalimat, bukan pada kata benda. Kalau sesudah から ada kalimat utuh, itu alasan; kalau sesudah から ada kata benda waktu/tempat, itu awal.' },
  particlePages: {
    formation: { heading: 'Alasan dulu, akibat menyusul.', pattern: 'Alasan ＋ から ＋ Akibat', rows: [
      { use: 'Sakit', ja: '頭[あたま]が痛[いた]いですから、学校[がっこう]へ行[い]きません。', translation: 'Karena kepala saya sakit, saya tidak pergi ke sekolah.' },
      { use: 'Hujan', ja: '雨[あめ]が降[ふ]っていますから、家[いえ]にいます。', translation: 'Karena hujan sedang turun, saya di rumah.' },
      { use: 'Lelah', ja: '疲[つか]れましたから、早[はや]く寝[ね]ます。', translation: 'Karena saya lelah, saya tidur lebih awal.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menaruh から sebelum kata benda sebagai alasan. 頭[あたま]から行[い]きません tidak berarti “karena kepala” — から setelah kata benda berarti awal/asal, bukan alasan. Alasan selalu berupa kalimat (dengan です/ます).', note: 'Alasan memakai bentuk sopan (です/ます) di depan から dalam bahasa tulis dan ujian N5. Bentuk biasa (だ/る) untuk alasan dipelajari di tingkat lanjut.' },
    examples: { heading: 'Tiga situasi alasan.',
      sentence: { label: '1 · Kalimat tunggal — tidak pergi karena sakit', ja: '頭[あたま]が痛[いた]いですから、学校[がっこう]へ行[い]きません。', translation: 'Karena kepala saya sakit, saya tidak pergi ke sekolah.' },
      dialogue: { label: '2 · Dialog — bertanya alasan', turns: [
        { ja: 'A：どうして学校[がっこう]へ行[い]きませんでしたか。', translation: 'Kenapa kamu tidak pergi ke sekolah?' },
        { ja: 'B：頭[あたま]が痛[いた]いですから、行[い]きませんでした。', translation: 'Karena kepala saya sakit, saya tidak pergi.' }
      ], note: 'Bertanya alasan memakai どうして (G108). Jawabannya memakai pola alasan ＋ から ＋ akibat. 行[い]きませんでした adalah bentuk lampau negatif (U10).' },
      reading: { label: '3 · Bacaan singkat — hari hujan', ja: '今日[きょう]は雨[あめ]が降[ふ]っていますから、家[いえ]で本[ほん]を読[よ]みます。明日[あした]は天[てん]気[き]がいいですから、公園[こうえん]へ行[い]きます。', translation: 'Hari ini hujan sedang turun, jadi saya membaca buku di rumah. Besok cuacanya bagus, jadi saya pergi ke taman. Dua alasan, dua akibat.' }
    },
    usage: { heading: 'Cara menyusunnya dalam 4 langkah.', steps: [
      'Tentukan akibatnya dulu — apa yang terjadi?',
      'Tanyakan “kenapa?” — jawabannya adalah alasannya.',
      'Taruh alasan di depan dengan です/ます, langsung ikuti dengan から.',
      'Tutup dengan akibatnya. Alasan selalu mendahului akibat.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '頭[あたま]が痛[いた]いですから、行[い]きません。', description: 'Alasan (sakit) di depan, akibat (tidak pergi) di belakang — pakai から.' },
      { ja: '行[い]きません。頭[あたま]が痛[いた]いです。', description: 'Dua kalimat terpisah tanpa から — tetap benar, tetapi hubungannya tidak ditandai.' }
    ], note: 'から alasan bersifat menjelaskan: pembicara memberi tahu kenapa. Tanpa から, dua kalimat itu hanya berdiri berdampingan.' },
    comparison: { heading: 'から alasan vs から awal (G015) — kalimat vs waktu.', leftLabel: 'から (alasan)', rightLabel: 'から (awal)', rows: [
      { aspect: 'Menempel ke', left: 'Kalimat (dengan です/ます)', right: 'Waktu atau tempat' },
      { aspect: 'Arti', left: '“Karena”', right: '“Dari”' },
      { aspect: 'Contoh', left: '頭[あたま]が痛[いた]いですから…', right: '9時[じ]からです。' },
      { aspect: 'Bab', left: 'Bab ini (G107)', right: 'G015 / G030' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '頭[あたま]から行[い]きません。', right: '頭[あたま]が痛[いた]いですから、行[い]きません。', reason: 'から setelah kata benda berarti awal/asal, bukan alasan. Alasan harus berupa kalimat lengkap dengan です/ます.' },
      { wrong: '行[い]きませんから、頭[あたま]が痛[いた]いです。', right: '頭[あたま]が痛[いた]いですから、行[い]きません。', reason: 'Urutan terbalik: alasan selalu mendahului akibat. Kalau dibalik, “tidak pergi” menjadi alasan sakit — tidak masuk akal.' },
      { wrong: '雨[あめ]ですから、家[いえ]にいます — untuk maksud “karena hujan”', right: '雨[あめ]が降[ふ]っていますから、家[いえ]にいます。', reason: '“Hujan” sebagai alasan membutuhkan kalimat kejadian (hujan sedang turun), bukan sekadar kata benda “hujan”.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'から alasan: alasan (kalimat) ＋ から ＋ akibat.',
      'Alasan selalu mendahului akibat.',
      'Bertanya alasan: どうして～？ (G108)'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu tidak pergi ke sekolah karena kepalamu sakit.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “karena” sebelum alasan dan urutannya sama: alasan dulu, akibat belakangan. Bedanya, “karena” adalah kata yang berdiri sendiri, sedangkan から menempel di akhir kalimat alasan. Pemula Indonesia sering menaruh から di awal kalimat seperti “karena” — itu terbalik.',
  meaning: 'Bayangkan dua kalimat: “Kepala saya sakit” dan “Saya tidak pergi ke sekolah.” から merekatkan keduanya menjadi satu hubungan sebab-akibat: 頭[あたま]が痛[いた]いですから、行[い]きません. Alasannya di depan, akibatnya di belakang, dan から adalah lem di antara keduanya.\n\nKarena itu urutannya tidak bisa ditukar. 行[い]きませんから、頭[あたま]が痛[いた]いです berarti “tidak pergi” menjadi alasan “sakit” — tidak masuk akal. Kalau mau menyebut akibatnya dulu, pisahkan menjadi dua kalimat tanpa から.\n\nJangan campur から alasan dengan から awal (G015) dan から asal (G030). Ketiganya memakai bentuk yang sama — yang membedakan adalah apa yang ditempeli から: kalimat alasan, waktu, atau tempat.',
  visual: { kind: 'focus', caption: 'から adalah lem sebab-akibat: alasan di depan, akibat di belakang — dan urutannya tidak bisa ditukar.', items: [
    { label: 'ALASAN', form: '頭[あたま]が痛[いた]いですから', description: 'kalimat alasan — selalu di depan' },
    { label: 'AKIBAT', form: '行[い]きません', description: 'apa yang terjadi karenanya' }
  ] },
  decisions: { steps: [
    'Tentukan akibatnya — apa yang terjadi?',
    'Tanyakan “kenapa?” — jawabannya adalah alasannya.',
    'Tulis alasan sebagai kalimat dengan です/ます, lalu tambah から.',
    'Tutup dengan akibatnya.'
  ], borderline: { situation: 'Kamu ingin bilang kamu tidak pergi, lalu menambahkan alasannya sebagai kalimat terpisah.', choice: '行[い]きません。頭[あたま]が痛[いた]いです。', reason: 'Dua kalimat terpisah tetap benar — tetapi hubungan sebab-akibatnya tidak ditandai. Kalau mau menandainya, gabungkan dengan から: alasan dulu, akibat belakangan.' } },
  comparison: { title: 'Alasan atau awal', leftLabel: '頭[あたま]が痛[いた]いですから、行[い]きません。', rightLabel: '9時[じ]からです。', rows: [
    { aspect: 'から menempel ke', left: 'Kalimat alasan.', right: 'Waktu awal.' },
    { aspect: 'Arti', left: '“Karena kepala saya sakit...”', right: '“Dari pukul 9...”' },
    { aspect: 'Bab', left: 'Bab ini (G107).', right: 'G015.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu memberi tahu guru kenapa tidak masuk sekolah.', ja: '頭[あたま]が痛[いた]いですから、学校[がっこう]へ行[い]きません。', translation: 'Karena kepala saya sakit, saya tidak pergi ke sekolah.', note: 'Alasan (sakit) di depan dengan から; akibat (tidak pergi) di belakang.' },
    { kind: 'dialogue', context: 'Teman menanyakan kenapa kamu tidak pergi kemarin.', ja: 'A：どうして学校[がっこう]へ行[い]きませんでしたか。\nB：頭[あたま]が痛[いた]いですから、行[い]きませんでした。', translation: 'A: Kenapa kamu tidak pergi ke sekolah?\nB: Karena kepala saya sakit, saya tidak pergi.', note: 'どうして menanyakan alasan; jawabannya memakai pola alasan ＋ から ＋ akibat.' },
    { kind: 'reading', context: 'Kamu menulis dua rencana dengan alasannya.', ja: '今日[きょう]は雨[あめ]が降[ふ]っていますから、家[いえ]で本[ほん]を読[よ]みます。明日[あした]は天[てん]気[き]がいいですから、公園[こうえん]へ行[い]きます。', translation: 'Hari ini hujan sedang turun, jadi saya membaca buku di rumah. Besok cuacanya bagus, jadi saya pergi ke taman.', note: 'Dua pasangan alasan-akibat, polanya sama.' }
  ],
  production: { prompt: 'Katakan kamu tidak pergi ke sekolah karena kepalamu sakit.', given: ['頭[あたま]が痛[いた]いです — kepala saya sakit', '学校[がっこう]へ行[い]きません — tidak pergi ke sekolah', 'から — karena...'], rubric: ['Alasan memakai です dan diikuti から.', 'Akibat (tidak pergi) berada sesudah から.', 'Alasan mendahului akibat.'], sample: '頭[あたま]が痛[いた]いですから、学校[がっこう]へ行[い]きません。', translation: 'Karena kepala saya sakit, saya tidak pergi ke sekolah.', note: 'Jangan menaruh から di awal kalimat seperti “karena” — から menempel di akhir kalimat alasan.' },
  questions: [
    { prompt: 'Kepalamu sakit dan kamu tidak pergi ke sekolah. Lengkapi kalimatmu.', stem: '頭[あたま]が痛[いた]いです＿＿、学校[がっこう]へ行[い]きません。', options: ['に', 'から', 'まで', 'で'], answer: 1, feedback: ['に tidak menghubungkan alasan dan akibat.', 'Tepat. から menempel di akhir kalimat alasan.', 'まで menandai akhir rentang, bukan alasan.', 'で menandai tempat atau alat, bukan alasan.'] },
    { prompt: 'Apa yang salah pada kalimat berikut?', stem: '行[い]きませんから、頭[あたま]が痛[いた]いです。', options: ['Urutan alasan dan akibatnya terbalik.', '行[い]きません harus diganti 行[い]きます.', '頭[あたま]が harus diganti 頭[あたま]を.', 'Kalimat ini benar dan tidak perlu diperbaiki.'], answer: 0, feedback: ['Tepat. Alasan selalu mendahului akibat — kalau dibalik, “tidak pergi” menjadi alasan sakit.', 'Kata kerjanya sudah benar; yang salah urutannya.', 'が sudah benar sebagai penanda subjek sakit.', 'Kalimat ini salah urutan: alasan dan akibatnya tertukar.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '頭[あたま]から行[い]きません。', options: ['頭[あたま]が痛[いた]いですから、行[い]きません。', '頭[あたま]に行[い]きません。', '頭[あたま]で行[い]きません。', '頭[あたま]を痛[いた]いですから、行[い]きません。'], answer: 0, feedback: ['Tepat. Alasan harus berupa kalimat lengkap: “kepala saya sakit”, lalu から.', 'に tidak membentuk alasan di sini.', 'で tidak membentuk alasan di sini.', 'を tidak menandai subjek sakit; yang sakit ditandai が.'] },
    { prompt: 'Lihat gambar: hari ini hujan, jadi Ani membaca buku di rumah. Pilih kalimat yang sesuai.', stem: '', options: ['雨[あめ]が降[ふ]っていますから、家[いえ]で本[ほん]を読[よ]みます。', '家[いえ]で本[ほん]を読[よ]みますから、雨[あめ]が降[ふ]っています。', '雨[あめ]が降[ふ]っていますに、家[いえ]で本[ほん]を読[よ]みます。', '雨[あめ]が降[ふ]っていますまで、家[いえ]で本[ほん]を読[よ]みます。'], answer: 0, feedback: ['Tepat. Alasan (hujan) di depan dengan から, akibat (membaca di rumah) di belakang.', 'Urutannya terbalik: membaca di rumah menjadi alasan hujan.', 'に tidak menghubungkan alasan dan akibat.', 'まで tidak menghubungkan alasan dan akibat.'] }
  ],
  summary: ['から alasan: alasan (kalimat) ＋ から ＋ akibat.', 'Alasan selalu mendahului akibat.', 'Bertanya alasan: どうして～？ (G108)']
};
