export default {
  id: 'G016',
  title: 'Menandai akhir dengan ～まで',
  heading: 'まで menutup gerbang: “sampai sini.”',
  definition: 'Bahasa Indonesia memakai “sampai” untuk akhir waktu maupun akhir tempat. Bahasa Jepang memakai まで untuk keduanya — tetapi bab ini hanya membahas まで sebagai akhir waktu. まで menandai titik tempat sesuatu berakhir, dan hampir selalu berpasangan dengan awal から (G015).',
  meaningPage: { layout: 'particles', examples: [
    { label: 'まで (akhir)', description: 'Titik akhir rentang.', ja: '授業[じゅぎょう]は12時[じ]までです。', translation: 'Pelajaran (sampai) pukul 12.' },
    { label: 'から (awal)', description: 'Titik awal rentang.', ja: '授業[じゅぎょう]は9時[じ]からです。', translation: 'Pelajaran (mulai) dari pukul 9. (G015)' }
  ], note: 'まで hampir tidak pernah berdiri sendiri tanpa bayangan awal — kalaupun awalnya tidak disebut, pendengar menganggapnya sudah diketahui.' },
  particlePages: {
    formation: { heading: 'Titik akhir, lalu まで.', pattern: 'Waktu ＋ まで', rows: [
      { use: 'Berakhir jam', ja: '授業[じゅぎょう]は12時[じ]までです。', translation: 'Pelajaran sampai pukul 12.' },
      { use: 'Berakhir hari', ja: '金曜日[きんようび]まで試験[しけん]です。', translation: 'Ujian sampai hari Jumat.' },
      { use: 'Dengan から', ja: '9時[じ]から12時[じ]までです。', translation: 'Dari pukul 9 sampai pukul 12. (G017)' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai まで untuk satu titik kejadian. 12時[じ]までに会[あ]います berarti “bertemu sebelum / paling lambat pukul 12” — itu までに (di luar N5 ini), bukan まで. Di bab ini, まで selalu berarti ujung rentang.', note: 'Catatan unit: pola ini memakai kata kerja ます sebagai pembawa di beberapa contoh; kata kerjanya sendiri dipelajari di U04. Di bab ini, fokuslah pada まで.' },
    examples: { heading: 'Tiga situasi akhir waktu.',
      sentence: { label: '1 · Kalimat tunggal — jam tutup', ja: '図書館[としょかん]は5時[じ]までです。', translation: 'Perpustakaan (buka) sampai pukul 5.' },
      dialogue: { label: '2 · Dialog — bertanya jam selesai', turns: [
        { ja: 'A：授業[じゅぎょう]は何時[なんじ]までですか。', translation: 'Pelajaran sampai jam berapa?' },
        { ja: 'B：12時[じ]までです。', translation: 'Sampai jam 12.' }
      ], note: 'Bertanya akhir memakai 何時[なんじ]まで — kata tanyanya ikut membawa まで, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — jadwal hari ini', ja: '今日[きょう]の授業[じゅぎょう]は9時[じ]から12時[じ]までです。昼休[ひるやす]みは12時[じ]から1時[じ]までです。', translation: 'Pelajaran hari ini dari pukul 9 sampai pukul 12. Istirahat siang dari pukul 12 sampai pukul 1. Setiap rentang ditutup dengan まで.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah ini titik akhir dari sesuatu yang berlangsung?',
      'Kalau ya, taruh waktu itu sebelum まで.',
      'Kalau awalnya juga disebut, pasangkan: から … まで (G017).',
      'Kalau akhirnya tempat, bukan waktu — itu まで到達点[とうたつてん] (G031), bukan bab ini.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '授業[じゅぎょう]は12時[じ]までです。', description: 'Akhir rentang pelajaran — pakai まで.' },
      { ja: '授業[じゅぎょう]は12時[じ]に終[お]わります。', description: 'Satu titik berakhir — pakai に (G014).' }
    ], note: 'Dua kalimat itu bisa menggambarkan jam yang sama. Bedanya: まで menutup rentang, に menandai titik.' },
    comparison: { heading: 'まで vs に — akhir rentang vs satu titik.', leftLabel: 'まで', rightLabel: 'に', rows: [
      { aspect: 'Peran', left: 'Titik akhir rentang', right: 'Satu titik kejadian' },
      { aspect: 'Pasangan', left: 'Sering dengan から', right: 'Berdiri sendiri' },
      { aspect: 'Contoh', left: '12時[じ]までです。', right: '12時[じ]に終[お]わります。' },
      { aspect: 'Pertanyaan', left: '何時[なんじ]まで？', right: '何時[なんじ]に？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '授業[じゅぎょう]は12時[じ]にです — untuk maksud “pelajaran sampai jam 12”', right: '授業[じゅぎょう]は12時[じ]までです。', reason: 'に saja tidak menutup rentang. Ujung rentang memakai まで.' },
      { wrong: '9時[じ]から12時[じ]です — tanpa まで', right: '9時[じ]から12時[じ]までです。', reason: 'Kalau ujungnya disebut, tutup dengan まで. から saja meninggalkan rentang yang tidak ditutup.' },
      { wrong: '12時[じ]までに授業[じゅぎょう]です — untuk maksud “pelajaran sampai jam 12”', right: '授業[じゅぎょう]は12時[じ]までです。', reason: 'までに berarti “paling lambat” — pola lain di luar bab ini. Ujung rentang memakai まで saja.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'まで menandai titik akhir — sesuatu berlangsung sampai sini.',
      'Satu titik berakhir tanpa rentang memakai に (G014).',
      'Awal dan akhir berpasangan: から … まで (G017).'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan pelajaranmu berlangsung sampai pukul 12.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “sampai” untuk akhir waktu dan akhir tempat tanpa membedakan bab. Bahasa Jepang memakai まで yang sama untuk keduanya — tetapi inventaris ini memisahnya menjadi dua bab: まで waktu (bab ini) dan まで tempat (G031). Di bab ini, yang ditempeli まで selalu waktu.',
  meaning: 'Bayangkan garis waktu dengan sebuah gerbang penutup. まで adalah gerbang itu: segala sesuatu sebelumnya berada “di dalam” rentang yang berakhir di situ. 12時[じ]までです berarti gerbangnya ditutup pukul dua belas — pelajaran berlangsung sampai situ.\n\nKarena itu まで hampir selalu punya pasangan: awalnya, entah disebut (9時[じ]から12時[じ]までです) atau sudah diketahui dari konteks. まで sendirian tetap bisa dipakai — 授業[じゅぎょう]は12時[じ]までです — karena pendengar menganggap awalnya sudah jelas.\n\nJangan campur まで waktu dengan まで tempat (G031). Bentuknya sama, tetapi yang ditempelinya berbeda: waktu atau tempat. Di bab ini, latihannya hanya memakai waktu — jam dan hari.',
  visual: { kind: 'focus', caption: 'まで adalah gerbang penutup: apa yang sebelumnya berada di dalam rentang yang berakhir di situ.', items: [
    { label: 'GERBANG AKHIR', form: '12時[じ]まで', description: 'rentang ditutup di sini' },
    { label: 'SATU TITIK', form: '12時[じ]に', description: 'kejadian sekali pada titik itu (G014)' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah ini akhir dari sesuatu yang berlangsung?',
    'Kalau ya, taruh waktu akhir itu sebelum まで.',
    'Kalau awalnya juga disebut, pasangkan: から … まで (G017).',
    'Kalau hanya satu titik berakhir, pakai に (G014).'
  ], borderline: { situation: 'Kamu ingin bilang pelajaran berakhir jam 12, tanpa membahas jam mulainya.', choice: '授業[じゅぎょう]は12時[じ]までです。', reason: 'Menyebut akhir saja sudah cukup — まで menutup rentang walau awalnya tidak disebut. Kalau yang ditekankan hanya titik berakhirnya, barulah に yang dipakai.' } },
  comparison: { title: 'Akhir rentang atau satu titik', leftLabel: '12時[じ]までです。', rightLabel: '12時[じ]に終[お]わります。', rows: [
    { aspect: 'Makna', left: 'Berlangsung sampai pukul 12.', right: 'Berakhir tepat pukul 12.' },
    { aspect: 'Gagasan', left: 'Ada rentang sebelumnya.', right: 'Satu titik kejadian.' },
    { aspect: 'Pasangan', left: 'Sering dibuka から.', right: 'Berdiri sendiri.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu melihat jam tutup perpustakaan di papan pengumuman.', ja: '図書館[としょかん]は5時[じ]までです。', translation: 'Perpustakaan (buka) sampai pukul 5.', note: 'まで menandai akhir jam buka.' },
    { kind: 'dialogue', context: 'Teman menanyakan jam selesai ujian.', ja: 'A：試験[しけん]は何時[なんじ]までですか。\nB：12時[じ]までです。', translation: 'A: Ujian sampai jam berapa?\nB: Sampai jam 12.', note: '何時[なんじ]まで menanyakan titik akhir; jawabannya mengulang まで.' },
    { kind: 'reading', context: 'Kamu menulis jadwal hari ini di buku catatan.', ja: '今日[きょう]の授業[じゅぎょう]は9時[じ]から12時[じ]までです。昼休[ひるやす]みは12時[じ]から1時[じ]までです。', translation: 'Pelajaran hari ini dari pukul 9 sampai pukul 12. Istirahat siang dari pukul 12 sampai pukul 1.', note: 'Setiap rentang dibuka から dan ditutup まで.' }
  ],
  production: { prompt: 'Katakan pelajaranmu berlangsung sampai pukul 12.', given: ['授業[じゅぎょう] — pelajaran', '12時[じ] — pukul 12', 'までです — sampai...'], rubric: ['Waktu akhir memakai まで.', 'Kalimat memakai です sebagai penutup.', 'Tidak ada に pada titik akhir ini.'], sample: '授業[じゅぎょう]は12時[じ]までです。', translation: 'Pelajaran (berlangsung) sampai pukul 12.', note: 'Kalimat ini tidak menyebut awalnya — まで saja sudah cukup untuk menyatakan akhir.' },
  questions: [
    { prompt: 'Pelajaran berlangsung sampai pukul 12. Lengkapi kalimat jadwalmu.', stem: '授業[じゅぎょう]は12時[じ]＿＿です。', options: ['に', 'から', 'まで', 'で'], answer: 2, feedback: ['に menandai satu titik, bukan akhir rentang.', 'から menandai awal rentang, bukan akhirnya.', 'Tepat. まで menutup rentang pelajaran pada pukul 12.', 'で menandai tempat kegiatan, bukan akhir waktu.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '授業[じゅぎょう]は12時[じ]までです。／ 授業[じゅぎょう]は12時[じ]に終[お]わります。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama menutup rentang, kalimat kedua menandai satu titik berakhir.', 'Kalimat kedua berarti pelajaran mulai jam 12.', 'Kedua kalimat berarti hal yang persis sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. まで menutup rentang; に menandai titik berakhir.', '終[お]わります berarti “berakhir”, bukan “mulai”.', 'Keduanya memakai jam yang sama, tetapi gagasan rentang vs titiknya berbeda.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah untuk maksud “dari jam 9 sampai jam 12”. Pilih perbaikannya.', stem: '9時[じ]から12時[じ]です。', options: ['9時[じ]から12時[じ]までです。', '9時[じ]に12時[じ]です。', '9時[じ]まで12時[じ]からです。', '9時[じ]で12時[じ]です。'], answer: 0, feedback: ['Tepat. Ujung rentang ditutup dengan まで.', 'に tidak menutup rentang.', 'Urutan terbalik: awal memakai から, akhir memakai まで.', 'で tidak menandai awal atau akhir waktu.'] },
    { prompt: 'Lihat papan pengumuman: perpustakaan buka sampai pukul 5. Pilih kalimat yang sesuai.', stem: '', options: ['図書館[としょかん]は5時[じ]にです。', '図書館[としょかん]は5時[じ]からです。', '図書館[としょかん]は5時[じ]までです。', '図書館[としょかん]は5時[じ]でです。'], answer: 2, feedback: ['Kalimat ini tidak lengkap: に butuh kata kerja atau keterangan lain.', 'から menandai awal — perpustakaan buka jam 5, bukan tutup.', 'Tepat. まで menandai akhir jam buka.', 'で tidak menandai akhir waktu.'] }
  ],
  summary: ['まで menandai titik akhir — sesuatu berlangsung sampai sini.', 'Satu titik berakhir tanpa rentang memakai に (G014).', 'Awal dan akhir berpasangan: から … まで (G017).']
};
