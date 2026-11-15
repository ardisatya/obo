export default {
  id: 'G014',
  title: 'Menandai titik waktu dengan ～に',
  heading: 'に menancapkan jarum jam: “pada pukul...”',
  definition: 'Bahasa Indonesia memakai “pada pukul 9” atau “jam 9” tanpa membedakan titik dan durasi secara ketat. Bahasa Jepang membedakannya: に menandai satu titik waktu yang tepat — jam, hari, atau tanggal — tempat suatu kejadian terjadi.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'に (waktu)', description: 'Titik waktu yang tepat.', ja: '授業[じゅぎょう]は9時[じ]に始[はじ]まります。', translation: 'Pelajaran dimulai pada pukul 9.' },
    { label: '(tanpa に)', description: 'Tanpa に, waktunya jadi topik, bukan titik kejadian.', ja: '9時[じ]は授業[じゅぎょう]です。', translation: 'Pukul 9 adalah pelajaran. — Aneh: jamnya yang dibicarakan, bukan kejadiannya.' }
  ], note: 'に waktu hanya untuk titik yang tepat: jam, hari, bulan, tahun. Untuk rentang waktu (selama 3 jam) tidak pakai に — lihat G017.' },
  particlePages: {
    formation: { heading: 'Waktu yang tepat, lalu に.', pattern: 'Waktu ＋ に ＋ Vます', rows: [
      { use: 'Jam', ja: '3時[じ]に会[あ]います。', translation: 'Bertemu pada pukul 3.' },
      { use: 'Hari', ja: '月曜日[げつようび]に日本語[にほんご]を勉強[べんきょう]します。', translation: 'Belajar bahasa Jepang pada hari Senin.' },
      { use: 'Tanggal', ja: '5月[がつ]3日[にち]に来[き]ます。', translation: 'Datang pada tanggal 3 Mei.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan pakai に untuk waktu yang tidak tepat — 毎日[まいにち] (setiap hari), 明日[あした] (besok), 今日[きょう] (hari ini) tidak memakai に. Juga jangan pakai に untuk durasi: 3時間[じかん]に勉強[べんきょう]します salah — durasi tanpa partikel.', note: 'Catatan unit: pola ini memakai kata kerja ます sebagai pembawa; kata kerjanya sendiri dipelajari di U04. Di bab ini, fokuslah pada に, bukan pada kata kerjanya.' },
    examples: { heading: 'Tiga situasi titik waktu.',
      sentence: { label: '1 · Kalimat tunggal — jam mulai', ja: '授業[じゅぎょう]は10時[じ]に終[お]わります。', translation: 'Pelajaran berakhir pada pukul 10.' },
      dialogue: { label: '2 · Dialog — bertanya jam', turns: [
        { ja: 'A：授業[じゅぎょう]は何時[なんじ]に始[はじ]まりますか。', translation: 'Pelajaran mulai jam berapa?' },
        { ja: 'B：9時[じ]に始[はじ]まります。', translation: 'Mulai jam 9.' }
      ], note: 'Bertanya titik waktu memakai 何時[なんじ]に — kata tanyanya ikut membawa に, dan jawabannya mengulang pola yang sama.' },
      reading: { label: '3 · Bacaan singkat — jadwal seminggu', ja: '月曜日[げつようび]に日本語[にほんご]を勉強[べんきょう]します。火曜日[かようび]に英語[えいご]を勉強[べんきょう]します。', translation: 'Hari Senin belajar bahasa Jepang. Hari Selasa belajar bahasa Inggris. Dua titik hari yang berbeda, masing-masing memakai に.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah ini titik waktu yang tepat (jam / hari / tanggal)?',
      'Kalau ya, taruh waktu itu sebelum に.',
      'Kalau waktunya relatif (今日[きょう]・明日[あした]・毎日[まいにち]) atau durasi (3時間[じかん]), jangan pakai に.',
      'に waktu tidak pernah menggantikan に tujuan — bedakan dengan G027.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '9時[じ]に始[はじ]まります。', description: 'Titik tepat — pakai に.' },
      { ja: '毎日[まいにち]勉強[べんきょう]します。', description: '“Setiap hari” bukan titik — tanpa に.' }
    ], note: '“Titik” berarti satu posisi di garis waktu. Kalau waktunya mengambang (besok, setiap hari) atau membentang (3 jam), ia bukan titik.' },
    comparison: { heading: 'に waktu vs に tujuan (G027) — sama bentuk, beda peran.', leftLabel: 'に (waktu)', rightLabel: 'に (tujuan)', rows: [
      { aspect: 'Menempel ke', left: 'Waktu yang tepat', right: 'Tempat tujuan' },
      { aspect: 'Pertanyaan', left: '何時[なんじ]に？', right: 'どこに？' },
      { aspect: 'Contoh', left: '9時[じ]に始[はじ]まります。', right: '学校[がっこう]に行[い]きます。' },
      { aspect: 'Tanpa', left: '毎日[まいにち]・今日[きょう] tidak pakai に', right: 'Tempat asal pakai から (G030)' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '毎日[まいにち]に勉強[べんきょう]します。', right: '毎日[まいにち]勉強[べんきょう]します。', reason: '毎日[まいにち] bukan titik waktu — tidak memakai に.' },
      { wrong: '3時間[じかん]に勉強[べんきょう]します。', right: '3時間[じかん]勉強[べんきょう]します。', reason: '3時間[じかん] adalah durasi, bukan titik. Durasi tidak memakai に.' },
      { wrong: '9時[じ]で始[はじ]まります。', right: '9時[じ]に始[はじ]まります。', reason: 'Titik waktu memakai に, bukan で. で menandai tempat kegiatan (G022).' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'に menandai satu titik waktu yang tepat: jam, hari, tanggal.',
      'Waktu relatif (今日[きょう]・明日[あした]・毎日[まいにち]) dan durasi tidak memakai に.',
      'Jangan campur dengan に tujuan (G027) — bentuknya sama, perannya beda.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan pelajaran bahasa Jepangmu dimulai hari Senin pukul 9.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “pada pukul 9” atau “jam 9” tanpa membedakan titik dan durasi secara ketat. Bahasa Jepang membedakannya: titik tepat memakai に, durasi tidak memakai partikel, dan waktu relatif (hari ini, besok) juga tanpa に.',
  meaning: 'Bayangkan garis waktu dengan satu jarum jam. に menancapkan jarum itu pada satu titik: 9時[じ]に — tepat pukul sembilan, bukan sekitar sembilan, bukan selama sembilan jam. Kejadian yang ditandai に terjadi pada titik itu.\n\nKarena itu hanya waktu yang tepat yang boleh memakai に. 毎日[まいにち] bukan titik — ia adalah kebiasaan yang berulang. 今日[きょう] dan 明日[あした] bukan titik — ia adalah posisi relatif terhadap hari ini. 3時間[じかん] bukan titik — ia adalah panjang rentang. Ketiganya menolak に dengan alasan yang sama: bukan satu titik.\n\nに waktu juga berbeda dari に tujuan (G027) meski bentuknya sama. 9時[じ]に始[はじ]まります menandai kapan; 学校[がっこう]に行[い]きます menandai ke mana. Yang membedakan bukan bentuknya, melainkan kata yang ditempelinya: waktu atau tempat.',
  visual: { kind: 'focus', caption: 'に adalah jarum jam: ia hanya bisa menancap pada satu titik — bukan pada rentang, bukan pada kebiasaan.', items: [
    { label: 'TITIK', form: '9時[じ]に', description: 'satu titik di garis waktu — jam, hari, tanggal' },
    { label: 'BUKAN TITIK', form: '毎日[まいにち]・3時間[じかん]', description: 'rentang atau kebiasaan — tanpa に' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah waktunya satu titik yang tepat?',
    'Kalau ya — jam, hari, atau tanggal — taruh に sesudahnya.',
    'Kalau waktunya relatif atau berupa durasi, jangan pakai に.',
    'Periksa kata yang ditempeli に: waktu berarti titik waktu; tempat berarti tujuan (G027).'
  ], borderline: { situation: 'Kamu ingin bilang pelajaran dimulai besok, tanpa menyebut jam.', choice: '明日[あした]始[はじ]まります。', reason: '明日[あした] adalah waktu relatif, bukan titik — tanpa に. Kalau jamnya disebut (明日[あした]の9時[じ]に), barulah に dipakai.' } },
  comparison: { title: 'Titik waktu atau bukan', leftLabel: '9時[じ]に始[はじ]まります。', rightLabel: '毎日[まいにち]勉強[べんきょう]します。', rows: [
    { aspect: 'Waktu', left: 'Satu titik: pukul 9.', right: 'Kebiasaan: setiap hari.' },
    { aspect: 'に', left: 'Wajib.', right: 'Tidak dipakai.' },
    { aspect: 'Pertanyaan', left: '何時[なんじ]に？', right: 'いつ？ (tanpa に)' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu melihat jadwal dan memberi tahu teman jam mulai pelajaran.', ja: '授業[じゅぎょう]は9時[じ]に始[はじ]まります。', translation: 'Pelajaran dimulai pada pukul 9.', note: '9時[じ]に menandai titik mulai yang tepat.' },
    { kind: 'dialogue', context: 'Teman menanyakan jam pertemuan besok.', ja: 'A：明日[あした]、何時[なんじ]に会[あ]いますか。\nB：3時[じ]に会[あ]います。', translation: 'A: Besok, jam berapa kita bertemu?\nB: Bertemu jam 3.', note: '明日[あした] tanpa に; jamnya (3時[じ]に) memakai に. Dua aturan dalam satu dialog.' },
    { kind: 'reading', context: 'Kamu menulis jadwal ujian minggu ini.', ja: '試験[しけん]は金曜日[きんようび]です。金曜日[きんようび]の9時[じ]に始[はじ]まります。', translation: 'Ujiannya hari Jumat. Dimulai hari Jumat pukul 9.', note: '金曜日[きんようび] sendiri tanpa に saat menjadi topik; begitu jamnya disebut, に muncul.' }
  ],
  production: { prompt: 'Katakan pelajaran bahasa Jepangmu dimulai hari Senin pukul 9.', given: ['月曜日[げつようび] — hari Senin', '9時[じ] — pukul 9', '日本語[にほんご]の授業[じゅぎょう]は〜始[はじ]まります — pelajaran bahasa Jepang dimulai...'], rubric: ['Hari dan jam sama-sama memakai に.', 'Kata kerja 始[はじ]まります menutup kalimat.', 'Tidak ada に pada kata yang bukan titik.'], sample: '日本語[にほんご]の授業[じゅぎょう]は月曜日[げつようび]の9時[じ]に始[はじ]まります。', translation: 'Pelajaran bahasa Jepang dimulai hari Senin pukul 9.', note: '月曜日[げつようび]の9時[じ] adalah satu titik: hari dan jam digabung dengan の, lalu に menandai titik itu.' },
  questions: [
    { prompt: 'Pelajaran dimulai tepat pukul 9. Lengkapi kalimat jadwalmu.', stem: '授業[じゅぎょう]は9時[じ]＿＿始[はじ]まります。', options: ['で', 'に', 'を', 'から'], answer: 1, feedback: ['で menandai tempat kegiatan, bukan titik waktu.', 'Tepat. 9時[じ]に menandai titik mulai yang tepat.', 'を menandai objek; jam bukan objek di sini.', 'から menandai awal rentang (G015), bukan satu titik.'] },
    { prompt: 'Apa yang salah pada kalimat berikut?', stem: '毎日[まいにち]に勉強[べんきょう]します。', options: ['毎日[まいにち] tidak boleh memakai に karena bukan titik waktu.', '勉強[べんきょう]します harus diganti 勉強[べんきょう]です.', '毎日[まいにち] harus ditulis 毎[まい]日[にち]です.', 'Kalimat ini benar dan tidak perlu diperbaiki.'], answer: 0, feedback: ['Tepat. 毎日[まいにち] adalah kebiasaan, bukan satu titik — tanpa に.', 'Kata kerjanya sudah benar; yang salah partikelnya.', 'Penulisan 毎日[まいにち] sudah benar.', 'Kalimat ini salah: に tidak dipakai untuk kebiasaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '3時間[じかん]に勉強[べんきょう]します。', options: ['3時間[じかん]で勉強[べんきょう]します。', '3時間[じかん]勉強[べんきょう]します。', '3時間[じかん]を勉強[べんきょう]します。', '3時間[じかん]から勉強[べんきょう]します。'], answer: 1, feedback: ['で menandai tempat atau cara; durasi tidak memakai で di sini.', 'Tepat. Durasi 3時間[じかん] berdiri tanpa partikel.', 'を menandai objek; durasi bukan objek.', 'から menandai awal rentang, bukan durasi.'] },
    { prompt: 'Lihat jadwal: ujian hari Jumat, mulai pukul 9. Pilih kalimat yang sesuai.', stem: '', options: ['試験[しけん]は金曜日[きんようび]に9時[じ]です。', '試験[しけん]は金曜日[きんようび]の9時[じ]に始[はじ]まります。', '試験[しけん]は毎日[まいにち]に始[はじ]まります。', '試験[しけん]は9時[じ]で始[はじ]まります。'], answer: 1, feedback: ['Kalimat ini rancu: 9時[じ]です tidak menyatakan mulai.', 'Tepat. Titiknya lengkap — hari Jumat pukul 9 — dan ditandai に.', '毎日[まいにち] tidak memakai に, dan jadwalnya bukan setiap hari.', 'Titik waktu memakai に, bukan で.'] }
  ],
  summary: ['に menandai satu titik waktu yang tepat: jam, hari, tanggal.', 'Waktu relatif (今日[きょう]・明日[あした]・毎日[まいにち]) dan durasi tidak memakai に.', 'Jangan campur dengan に tujuan (G027) — bentuknya sama, perannya beda.']
};
