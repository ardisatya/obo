export default {
  id: 'G015',
  title: 'Menandai awal dengan ～から',
  heading: 'から membuka gerbang: “mulai dari sini.”',
  definition: 'Bahasa Indonesia memakai “dari” untuk awal waktu maupun awal tempat. Bahasa Jepang juga memakai から untuk keduanya — tetapi bab ini hanya membahas から sebagai awal waktu. から menandai titik tempat sesuatu dimulai, dan selalu berpasangan dengan gagasan “sampai” (まで, G016) atau berdiri sendiri sebagai awal.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'から (awal)', description: 'Titik mulai.', ja: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran (mulai) dari pukul 9.' },
    { label: 'に (titik)', description: 'Satu titik, bukan awal rentang.', ja: '授業[じゅぎょう]は9時[じ]に始[はじ]まります。', translation: 'Pelajaran dimulai pada pukul 9. (G014)' }
  ], note: 'から dan に bisa sama-sama memakai jam 9 — bedanya, から membuka rentang, に menandai satu titik.' },
  particlePages: {
    formation: { heading: 'Titik awal, lalu から.', pattern: 'Waktu ＋ から', rows: [
      { use: 'Mulai jam', ja: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran dari pukul 9.' },
      { use: 'Mulai hari', ja: '月曜日[げつようび]から試験[しけん]です。', translation: 'Ujian dari hari Senin.' },
      { use: 'Dengan まで', ja: '9時[じ]から12時[じ]までです。', translation: 'Dari pukul 9 sampai pukul 12. (G017)' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai から untuk satu titik kejadian tanpa rentang yang dimaksud. 3時[じ]から会[あ]います bisa berarti “bertemu mulai jam 3 (dan berlanjut)” — kalau maksudmu hanya “bertemu jam 3”, pakai に (G014).', note: 'Catatan unit: pola ini memakai kata kerja ます sebagai pembawa di beberapa contoh; kata kerjanya sendiri dipelajari di U04. Di bab ini, fokuslah pada から.' },
    examples: { heading: 'Tiga situasi awal waktu.',
      sentence: { label: '1 · Kalimat tunggal — jam buka', ja: '図書館[としょかん]は9時[じ]からです。', translation: 'Perpustakaan (buka) dari pukul 9.' },
      dialogue: { label: '2 · Dialog — bertanya jam mulai', turns: [
        { ja: 'A：授業[じゅぎょう]は何時[なんじ]からですか。', translation: 'Pelajaran mulai jam berapa?' },
        { ja: 'B：9時[じ]からです。', translation: 'Dari jam 9.' }
      ], note: 'Bertanya awal memakai 何時[なんじ]から — kata tanyanya ikut membawa から, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — jadwal hari ini', ja: '今日[きょう]の授業[じゅぎょう]は9時[じ]からです。昼休[ひるやす]みは12時[じ]からです。', translation: 'Pelajaran hari ini dari pukul 9. Istirahat siang dari pukul 12. Dua titik awal yang berbeda, masing-masing memakai から.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah ini titik awal dari sesuatu yang berlanjut?',
      'Kalau ya, taruh waktu itu sebelum から.',
      'Kalau hanya satu titik kejadian tanpa kelanjutan, pakai に (G014).',
      'Kalau awalnya tempat, bukan waktu — itu から起点[きてん] (G030), bukan bab ini.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '授業[じゅぎょう]は9時[じ]からです。', description: 'Awal rentang pelajaran — pakai から.' },
      { ja: '授業[じゅぎょう]は9時[じ]に始[はじ]まります。', description: 'Satu titik mulai — pakai に (G014).' }
    ], note: 'Dua kalimat itu bisa menggambarkan jam yang sama. Bedanya: から membuka rentang, に menandai titik.' },
    comparison: { heading: 'から vs に — awal rentang vs satu titik.', leftLabel: 'から', rightLabel: 'に', rows: [
      { aspect: 'Peran', left: 'Titik awal rentang', right: 'Satu titik kejadian' },
      { aspect: 'Pasangan', left: 'Sering dengan まで', right: 'Berdiri sendiri' },
      { aspect: 'Contoh', left: '9時[じ]からです。', right: '9時[じ]に始[はじ]まります。' },
      { aspect: 'Pertanyaan', left: '何時[なんじ]から？', right: '何時[なんじ]に？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '授業[じゅぎょう]は9時[じ]から始[はじ]まります — untuk maksud “tepat jam 9 mulai”', right: '授業[じゅぎょう]は9時[じ]に始[はじ]まります。', reason: 'Kalau maksudnya satu titik mulai tanpa menekankan rentang, pakai に. から menekankan “mulai dari sini dan berlanjut”.' },
      { wrong: '月曜日[げつようび]に試験[しけん]です — untuk maksud “ujian mulai Senin dan berlanjut”', right: '月曜日[げつようび]から試験[しけん]です。', reason: 'Awal rentang memakai から. に hanya menandai satu titik.' },
      { wrong: '9時[じ]から12時[じ]です — tanpa まで', right: '9時[じ]から12時[じ]までです。', reason: 'Kalau ujungnya disebut, pakai まで (G016/G017). から saja meninggalkan rentang yang tidak ditutup.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'から menandai titik awal — sesuatu dimulai dari sini dan berlanjut.',
      'Satu titik kejadian tanpa rentang memakai に (G014).',
      'Ujung rentang memakai まで (G016); keduanya berpasangan di G017.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan pelajaranmu dimulai dari pukul 9.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “dari” untuk awal waktu dan awal tempat tanpa membedakan bab. Bahasa Jepang memakai から yang sama untuk keduanya — tetapi inventaris ini memisahnya menjadi dua bab: から waktu (bab ini) dan から tempat (G030). Di bab ini, yang ditempeli から selalu waktu.',
  meaning: 'Bayangkan garis waktu dengan sebuah gerbang. から adalah gerbang itu: segala sesuatu sesudahnya berada “di dalam” rentang yang dimulai di situ. 9時[じ]からです berarti gerbangnya dibuka pukul sembilan — pelajaran berlangsung sesudahnya.\n\nKarena itu から selalu membawa gagasan kelanjutan. Kalau kejadiannya hanya satu titik — bertemu jam 3, sekali saja — gerbang tidak dibutuhkan; pakai に (G014). Kalau rentangnya punya ujung, tutup dengan まで (G016): 9時[じ]から12時[じ]までです.\n\nJangan campur から waktu dengan から tempat (G030). Bentuknya sama, tetapi yang ditempelinya berbeda: waktu atau tempat. Di bab ini, latihannya hanya memakai waktu — jam, hari, dan tanggal.',
  visual: { kind: 'focus', caption: 'から adalah gerbang awal: apa yang sesudahnya berada di dalam rentang yang dimulai di situ.', items: [
    { label: 'GERBANG AWAL', form: '9時[じ]から', description: 'rentang dibuka di sini, berlanjut sesudahnya' },
    { label: 'SATU TITIK', form: '9時[じ]に', description: 'kejadian sekali pada titik itu (G014)' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah ini awal dari sesuatu yang berlanjut?',
    'Kalau ya, taruh waktu awal itu sebelum から.',
    'Kalau hanya satu titik kejadian, pakai に (G014).',
    'Kalau ujung rentangnya disebut, tutup dengan まで (G016).'
  ], borderline: { situation: 'Kamu ingin bilang pertemuan dimulai jam 3 dan kamu hanya menyebut jam mulainya, tanpa membahas berapa lama.', choice: '3時[じ]からです。', reason: 'Menyebut awal saja sudah cukup — から membuka rentang walau ujungnya tidak disebut. Kalau yang ditekankan hanya titik bertemunya, barulah に yang dipakai.' } },
  comparison: { title: 'Awal rentang atau satu titik', leftLabel: '9時[じ]からです。', rightLabel: '9時[じ]に始[はじ]まります。', rows: [
    { aspect: 'Makna', left: 'Mulai dari pukul 9 (dan berlanjut).', right: 'Dimulai tepat pukul 9.' },
    { aspect: 'Gagasan', left: 'Ada rentang sesudahnya.', right: 'Satu titik kejadian.' },
    { aspect: 'Pasangan', left: 'Sering ditutup まで.', right: 'Berdiri sendiri.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu melihat jam buka perpustakaan di papan pengumuman.', ja: '図書館[としょかん]は9時[じ]からです。', translation: 'Perpustakaan (buka) dari pukul 9.', note: 'から menandai awal jam buka.' },
    { kind: 'dialogue', context: 'Teman menanyakan jam mulai ujian.', ja: 'A：試験[しけん]は何時[なんじ]からですか。\nB：10時[じ]からです。', translation: 'A: Ujian mulai jam berapa?\nB: Dari jam 10.', note: '何時[なんじ]から menanyakan titik awal; jawabannya mengulang から.' },
    { kind: 'reading', context: 'Kamu menulis jadwal hari ini di buku catatan.', ja: '今日[きょう]の授業[じゅぎょう]は9時[じ]からです。昼休[ひるやす]みは12時[じ]からです。', translation: 'Pelajaran hari ini dari pukul 9. Istirahat siang dari pukul 12.', note: 'Dua titik awal yang berbeda, masing-masing memakai から.' }
  ],
  production: { prompt: 'Katakan pelajaranmu dimulai dari pukul 9.', given: ['授業[じゅぎょう] — pelajaran', '9時[じ] — pukul 9', 'からです — mulai dari...'], rubric: ['Waktu awal memakai から.', 'Kalimat memakai です sebagai penutup.', 'Tidak ada に pada titik awal ini.'], sample: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran (mulai) dari pukul 9.', note: 'Kalimat ini tidak menyebut ujungnya — から saja sudah cukup untuk menyatakan awal.' },
  questions: [
    { prompt: 'Pelajaran dimulai dari pukul 9 dan berlanjut. Lengkapi kalimat jadwalmu.', stem: '授業[じゅぎょう]は9時[じ]＿＿です。', options: ['に', 'から', 'まで', 'で'], answer: 1, feedback: ['に menandai satu titik, bukan awal rentang.', 'Tepat. から membuka rentang pelajaran dari pukul 9.', 'まで menandai ujung rentang, bukan awalnya.', 'で menandai tempat kegiatan, bukan awal waktu.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '授業[じゅぎょう]は9時[じ]からです。／ 授業[じゅぎょう]は9時[じ]に始[はじ]まります。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama membuka rentang, kalimat kedua menandai satu titik mulai.', 'Kalimat kedua berarti pelajaran berakhir jam 9.', 'Kedua kalimat berarti hal yang persis sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. から membuka rentang; に menandai titik mulai.', '始[はじ]まります berarti “dimulai”, bukan “berakhir”.', 'Keduanya memakai jam yang sama, tetapi gagasan rentang vs titiknya berbeda.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah untuk maksud “ujian mulai Senin dan berlanjut”. Pilih perbaikannya.', stem: '月曜日[げつようび]に試験[しけん]です。', options: ['月曜日[げつようび]から試験[しけん]です。', '月曜日[げつようび]まで試験[しけん]です。', '月曜日[げつようび]で試験[しけん]です。', '月曜日[げつようび]を試験[しけん]です。'], answer: 0, feedback: ['Tepat. Awal rentang memakai から.', 'まで menandai ujung, bukan awal.', 'で menandai tempat kegiatan, bukan awal waktu.', 'を menandai objek; tidak ada kata kerja di kalimat ini.'] },
    { prompt: 'Lihat papan pengumuman: perpustakaan buka dari pukul 9. Pilih kalimat yang sesuai.', stem: '', options: ['図書館[としょかん]は9時[じ]にです。', '図書館[としょかん]は9時[じ]からです。', '図書館[としょかん]は9時[じ]までです。', '図書館[としょかん]は9時[じ]でです。'], answer: 1, feedback: ['Kalimat ini tidak lengkap: に butuh kata kerja atau keterangan lain.', 'Tepat. から menandai awal jam buka.', 'まで menandai ujung — perpustakaan tutup jam 9, bukan buka.', 'で tidak menandai awal waktu.'] }
  ],
  summary: ['から menandai titik awal — sesuatu dimulai dari sini dan berlanjut.', 'Satu titik kejadian tanpa rentang memakai に (G014).', 'Ujung rentang memakai まで (G016); keduanya berpasangan di G017.']
};
