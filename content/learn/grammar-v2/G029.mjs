export default {
  id: 'G029',
  title: 'Menandai teman kegiatan dengan ～と',
  heading: 'と berarti “bersama”: “dengan siapa.”',
  definition: 'Bahasa Indonesia memakai “dengan / bersama” untuk teman kegiatan: “Saya pergi dengan Ani.” Bahasa Jepang memakai と: orang sebelum と adalah teman yang melakukan kegiatan itu bersama pembicara. と yang sama juga dipakai untuk mendaftar kata benda (G050) — yang membedakan adalah kata yang mengikutinya.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'と (teman)', description: 'Teman kegiatan — diikuti kata kerja.', ja: '友達[ともだち]と行[い]きます。', translation: 'Saya pergi bersama teman.' },
    { label: 'と (daftar)', description: 'Daftar kata benda — diikuti kata benda.', ja: '友達[ともだち]と先生[せんせい]です。', translation: 'Teman dan guru. (G050 — daftar, bukan teman kegiatan.)' }
  ], note: 'Uji cepatnya: sesudah と ada kata kerja → teman kegiatan (bab ini). Sesudah と ada kata benda → daftar (G050).' },
  particlePages: {
    formation: { heading: 'Teman dulu, kegiatan menyusul.', pattern: 'N (orang) ＋ と ＋ Vます', rows: [
      { use: 'Pergi bersama', ja: '友達[ともだち]と学校[がっこう]へ行[い]きます。', translation: 'Pergi ke sekolah bersama teman.' },
      { use: 'Makan bersama', ja: '家族[かぞく]とご飯[はん]を食[た]べます。', translation: 'Makan bersama keluarga.' },
      { use: 'Dengan 一緒[いっしょ]に', ja: '友達[ともだち]と一緒[いっしょ]に行[い]きます。', translation: 'Pergi bersama-sama dengan teman.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai と untuk alat. ペンと書[か]きます salah — alat memakai で. と hanya untuk teman kegiatan (orang), bukan benda.', note: '一緒[いっしょ]に (“bersama-sama”) sering ditambahkan setelah と untuk menegaskan, tetapi と saja sudah cukup: 友達[ともだち]と行[い]きます sudah berarti “pergi bersama teman”.' },
    examples: { heading: 'Tiga situasi bersama.',
      sentence: { label: '1 · Kalimat tunggal — pergi bersama', ja: '毎日[まいにち]、友達[ともだち]と学校[がっこう]へ行[い]きます。', translation: 'Setiap hari, saya pergi ke sekolah bersama teman.' },
      dialogue: { label: '2 · Dialog — bertanya dengan siapa', turns: [
        { ja: 'A：だれと行[い]きますか。', translation: 'Kamu pergi dengan siapa?' },
        { ja: 'B：友達[ともだち]と行[い]きます。', translation: 'Saya pergi dengan teman.' }
      ], note: 'Bertanya teman kegiatan memakai だれと — kata tanyanya ikut membawa と, dan jawabannya mengganti だれ dengan orangnya.' },
      reading: { label: '3 · Bacaan singkat — akhir pekan', ja: '土曜日[どようび]、友達[ともだち]と映画[えいが]を見[み]ます。日曜日[にちようび]、家族[かぞく]とご飯[はん]を食[た]べます。', translation: 'Hari Sabtu, saya menonton film bersama teman. Hari Minggu, saya makan bersama keluarga. Dua teman yang berbeda, polanya sama.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tanyakan: apakah kegiatannya dilakukan bersama seseorang?',
      'Kalau ya, taruh orang itu sebelum と.',
      'Kata kerjanya tetap satu — kegiatannya dilakukan bersama.',
      'Kalau yang sesudah と adalah kata benda, itu daftar (G050), bukan teman kegiatan.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '友達[ともだち]と行[い]きます。', description: 'Sesudah と ada kata kerja — teman kegiatan.' },
      { ja: '友達[ともだち]と先生[せんせい]です。', description: 'Sesudah と ada kata benda — daftar (G050).' }
    ], note: 'Dua kalimat itu memakai と yang sama dengan fungsi yang berbeda. Yang membedakan selalu kata sesudah と.' },
    comparison: { heading: 'と teman vs と daftar (G050).', leftLabel: 'と (teman)', rightLabel: 'と (daftar)', rows: [
      { aspect: 'Sesudah と', left: 'Kata kerja', right: 'Kata benda' },
      { aspect: 'Arti', left: '“Bersama”', right: '“Dan”' },
      { aspect: 'Contoh', left: '友達[ともだち]と行[い]きます。', right: '友達[ともだち]と先生[せんせい]です。' },
      { aspect: 'Pertanyaan', left: 'だれと～？', right: 'だれとだれ？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: 'ペンと書[か]きます。', right: 'ペンで書[か]きます。', reason: 'と hanya untuk teman kegiatan (orang). Alat memakai で.' },
      { wrong: '友達[ともだち]と行[い]きます — untuk maksud “teman dan saya pergi (daftar orang)”', right: '友達[ともだち]と私[わたし]が行[い]きます。', reason: 'Kalau mau mendaftar orangnya (“teman dan saya”), keduanya disebut sebagai subjek. と saja sudah berarti “bersama teman” — jangan menambahkan daftar di belakangnya.' },
      { wrong: '友達[ともだち]で学校[がっこう]へ行[い]きます。', right: '友達[ともだち]と学校[がっこう]へ行[い]きます。', reason: 'Teman kegiatan memakai と, bukan で. で menandai tempat atau alat.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'と menandai teman kegiatan: orang yang melakukan bersama.',
      'Sesudah と ada kata kerja → teman; ada kata benda → daftar (G050).',
      'Bertanya teman kegiatan: だれと～？'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu pergi ke sekolah bersama teman setiap hari.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “dengan” untuk teman kegiatan dan juga untuk alat: “pergi dengan teman”, “menulis dengan pena”. Bahasa Jepang memisahkannya: teman kegiatan → と, alat → で. Pemula Indonesia sering memakai と untuk alat karena “dengan”-nya sama.',
  meaning: 'Bayangkan dua orang berjalan berdampingan menuju tempat yang sama. と adalah penghubung di antara mereka: 友達[ともだち]と行[い]きます — saya dan teman berjalan bersama, satu kegiatan, dua orang.\n\nKarena itu と teman selalu diikuti kata kerja. Begitu sesudah と muncul kata benda, fungsinya berubah menjadi daftar (G050): 友達[ともだち]と先生[せんせい] berarti “teman dan guru” — bukan “bersama teman, guru (melakukan sesuatu)”.\n\n一緒[いっしょ]に (“bersama-sama”) sering ditambahkan untuk menegaskan: 友達[ともだち]と一緒[いっしょ]に行[い]きます. Ia opsional — と saja sudah cukup. Jangan menganggap 一緒[いっしょ]に wajib, dan jangan menganggap と tanpa 一緒[いっしょ]に berarti “dan”.',
  visual: { kind: 'focus', caption: 'と adalah penghubung dua orang yang berjalan berdampingan: satu kegiatan, dua pelaku.', items: [
    { label: 'TEMAN KEGIATAN', form: '友達[ともだち]と', description: 'sesudahnya kata kerja — “bersama teman”' },
    { label: 'DAFTAR', form: '友達[ともだち]と先生[せんせい]', description: 'sesudahnya kata benda — “teman dan guru” (G050)' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kegiatannya dilakukan bersama seseorang?',
    'Kalau ya, taruh orang itu sebelum と.',
    'Periksa kata sesudah と: kata kerja berarti teman kegiatan.',
    'Kalau kata benda, itu daftar (G050) — bukan bab ini.'
  ], borderline: { situation: 'Kamu makan bersama keluarga. Keluargamu ikut makan, bukan hanya menemani.', choice: '家族[かぞく]とご飯[はん]を食[た]べます。', reason: 'Keluarga ikut melakukan kegiatan yang sama (makan). Selama orang itu ikut melakukan kata kerjanya, ia teman kegiatan dengan と.' } },
  comparison: { title: 'Bersama atau dan', leftLabel: '友達[ともだち]と行[い]きます。', rightLabel: '友達[ともだち]と先生[せんせい]です。', rows: [
    { aspect: 'Sesudah と', left: 'Kata kerja (行[い]きます).', right: 'Kata benda (先生[せんせい]).' },
    { aspect: 'Arti', left: '“Pergi bersama teman.”', right: '“Teman dan guru.”' },
    { aspect: 'Bab', left: 'Bab ini (G029).', right: 'G050.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan rutinitas pagimu.', ja: '毎日[まいにち]、友達[ともだち]と学校[がっこう]へ行[い]きます。', translation: 'Setiap hari, saya pergi ke sekolah bersama teman.', note: '友達[ともだち]と menandai teman yang ikut pergi.' },
    { kind: 'dialogue', context: 'Teman menanyakan dengan siapa kamu menonton film.', ja: 'A：だれと映画[えいが]を見[み]ますか。\nB：友達[ともだち]と見[み]ます。', translation: 'A: Kamu menonton film dengan siapa?\nB: Saya menonton dengan teman.', note: 'だれと menanyakan teman kegiatan; jawabannya mengganti だれ dengan 友達[ともだち].' },
    { kind: 'reading', context: 'Kamu menulis dua kegiatan akhir pekan dengan orang yang berbeda.', ja: '土曜日[どようび]、友達[ともだち]と映画[えいが]を見[み]ます。日曜日[にちようび]、家族[かぞく]とご飯[はん]を食[た]べます。', translation: 'Hari Sabtu, saya menonton film bersama teman. Hari Minggu, saya makan bersama keluarga.', note: 'Dua teman kegiatan yang berbeda, polanya sama.' }
  ],
  production: { prompt: 'Katakan kamu pergi ke sekolah bersama teman setiap hari.', given: ['毎日[まいにち] — setiap hari', '友達[ともだち] — teman', '学校[がっこう]へ行[い]きます — pergi ke sekolah'], rubric: ['Teman kegiatan memakai と.', 'Tujuan pergi memakai へ (G026).', '毎日[まいにち] berada di awal sebagai keterangan waktu.'], sample: '毎日[まいにち]、友達[ともだち]と学校[がっこう]へ行[い]きます。', translation: 'Setiap hari, saya pergi ke sekolah bersama teman.', note: 'Jangan memakai で untuk teman — で menandai tempat atau alat.' },
  questions: [
    { prompt: 'Kamu pergi ke sekolah bersama teman. Lengkapi kalimatmu.', stem: '友達[ともだち]＿＿学校[がっこう]へ行[い]きます。', options: ['で', 'と', 'を', 'に'], answer: 1, feedback: ['で menandai tempat atau alat, bukan teman kegiatan.', 'Tepat. と menandai teman yang ikut pergi.', 'を menandai objek; teman bukan objek.', 'に menandai tujuan atau penerima, bukan teman kegiatan.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '友達[ともだち]と行[い]きます。／ 友達[ともだち]と先生[せんせい]です。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat pertama “bersama teman”, kalimat kedua “teman dan guru”.', 'Kalimat kedua berarti pergi bersama guru.', 'Kedua kalimat berarti hal yang sama.'], answer: 1, feedback: ['Kalimat pertama gramatikal.', 'Tepat. Sesudah と ada kata kerja → teman; ada kata benda → daftar (G050).', 'Kalimat kedua tidak punya kata kerja pergi.', 'Fungsi と-nya berbeda.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: 'ペンと書[か]きます。', options: ['ペンで書[か]きます。', 'ペンと書[か]きません。', 'ペンに書[か]きます。', 'ペンを書[か]きます。'], answer: 0, feedback: ['Tepat. Alat menulis memakai で, bukan と.', 'Kalimat ini tetap memakai と untuk alat — salahnya tidak diperbaiki.', 'に tidak menandai alat.', 'Kalimat ini berarti “menulis pena” — penanya menjadi objek, bukan alat.'] },
    { prompt: 'Lihat gambar: Ani makan bersama keluarganya. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは家族[かぞく]でご飯[はん]を食[た]べます。', 'アニさんは家族[かぞく]とご飯[はん]を食[た]べます。', 'アニさんは家族[かぞく]にご飯[はん]を食[た]べます。', 'アニさんは家族[かぞく]を食[た]べます。'], answer: 1, feedback: ['で menandai tempat atau alat, bukan teman makan.', 'Tepat. と menandai keluarga sebagai teman kegiatan.', 'に menandai penerima atau tujuan, bukan teman kegiatan.', 'Kalimat ini berarti “memakan keluarga” — salah fatal.'] }
  ],
  summary: ['と menandai teman kegiatan: orang yang melakukan bersama.', 'Sesudah と ada kata kerja → teman; ada kata benda → daftar (G050).', 'Bertanya teman kegiatan: だれと～？']
};
