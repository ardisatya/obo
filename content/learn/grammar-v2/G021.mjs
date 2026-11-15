export default {
  id: 'G021',
  title: 'Menandai objek dengan ～を',
  heading: 'を menunjuk sasaran: “apa yang dilakukan.”',
  definition: 'Bahasa Indonesia menandai objek dengan urutan kata: “Saya membaca buku.” Bahasa Jepang menandainya secara eksplisit dengan を: kata benda sebelum を adalah sasaran dari kata kerja sesudahnya. を dibaca “o” meski ditulis を.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'を', description: 'Objek — sasaran kata kerja.', ja: '本[ほん]を読[よ]みます。', translation: 'Membaca buku. (Buku adalah sasarannya.)' },
    { label: '(tanpa を)', description: 'Tanpa を, sasarannya tidak ditandai.', ja: '本[ほん]読[よ]みます。', translation: 'Tidak gramatikal — “buku membaca” tanpa penghubung.' }
  ], note: 'を selalu menempel pada objek, tepat sebelum kata kerja. Ia tidak pernah menandai subjek atau topik.' },
  particlePages: {
    formation: { heading: 'Objek dulu, kata kerja menyusul.', pattern: 'N ＋ を ＋ Vます', rows: [
      { use: 'Membaca', ja: '本[ほん]を読[よ]みます。', translation: 'Membaca buku.' },
      { use: 'Makan', ja: 'ご飯[はん]を食[た]べます。', translation: 'Makan nasi.' },
      { use: 'Mendengar', ja: '音楽[おんがく]を聞[き]きます。', translation: 'Mendengarkan musik.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai が untuk objek. 本[ほん]が読[よ]みます salah — が menandai subjek (G033), sedangkan buku di sini adalah sasaran, bukan pelaku.', note: 'を dibaca “o”. Jangan tertukar dengan お (huruf o biasa) — fungsinya sebagai penanda objek.' },
    examples: { heading: 'Tiga situasi sasaran.',
      sentence: { label: '1 · Kalimat tunggal — kegiatan harian', ja: '毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]します。', translation: 'Setiap hari, saya belajar bahasa Jepang.' },
      dialogue: { label: '2 · Dialog — bertanya kegiatan', turns: [
        { ja: 'A：毎日[まいにち]、何[なに]を勉強[べんきょう]しますか。', translation: 'Setiap hari, kamu belajar apa?' },
        { ja: 'B：日本語[にほんご]を勉強[べんきょう]します。', translation: 'Saya belajar bahasa Jepang.' }
      ], note: 'Bertanya objek memakai 何[なに]を — kata tanyanya ikut membawa を, dan jawabannya mengganti 何[なに] dengan objeknya.' },
      reading: { label: '3 · Bacaan singkat — hari Minggu', ja: '日曜日[にちようび]、本[ほん]を読[よ]みます。音楽[おんがく]を聞[き]きます。映画[えいが]を見[み]ます。', translation: 'Hari Minggu, saya membaca buku. Mendengarkan musik. Menonton film. Tiga objek yang berbeda, semuanya memakai を.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tentukan kata kerjanya — apa yang dilakukan?',
      'Tanyakan “apa / siapa yang menjadi sasaran?” — itulah objeknya.',
      'Taruh objek sebelum kata kerja, langsung ikuti dengan を.',
      'Satu kata kerja biasanya punya satu objek を. Objek kedua memakai partikel lain (に, G023).'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '本[ほん]を読[よ]みます。', description: 'Buku adalah sasaran membaca — pakai を.' },
      { ja: '本[ほん]が好[す]きです。', description: 'Buku adalah hal yang disukai — dengan 好[す]き, sasarannya ditandai が, bukan を (U07).' }
    ], note: 'Tidak semua kata kerja memakai を. Kata kerja rasa seperti 好[す]き dan わかる memakai が untuk sasarannya — itu pengecualian yang dipelajari di U07.' },
    comparison: { heading: 'を vs が — sasaran vs pelaku.', leftLabel: 'を', rightLabel: 'が', rows: [
      { aspect: 'Peran', left: 'Penanda objek (sasaran)', right: 'Penanda subjek (pelaku)' },
      { aspect: 'Menempel ke', left: 'Benda yang dikenai tindakan', right: 'Orang / hal yang melakukan' },
      { aspect: 'Contoh', left: '本[ほん]を読[よ]みます。', right: '私[わたし]が読[よ]みます。' },
      { aspect: 'Pertanyaan', left: '何[なに]を～？', right: 'だれが～？' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '本[ほん]が読[よ]みます。', right: '本[ほん]を読[よ]みます。', reason: 'Buku bukan pelaku membaca — ia sasarannya. Objek memakai を, bukan が.' },
      { wrong: '本[ほん]読[よ]みます。', right: '本[ほん]を読[よ]みます。', reason: 'Tanpa を, hubungan buku dan kata kerja tidak ditandai.' },
      { wrong: '日本語[にほんご]は勉強[べんきょう]します。', right: '日本語[にほんご]を勉強[べんきょう]します。', reason: 'は menandai topik, bukan objek. Kalau “bahasa Jepang” adalah sasaran belajar, pakai を — kecuali memang sedang dikontraskan dengan bahasa lain.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'を menandai objek: sasaran dari kata kerja.',
      'を dibaca “o” dan selalu tepat sebelum kata kerja.',
      'Jangan pakai が untuk objek — が menandai pelaku (G033).'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu membaca buku setiap hari.' } }
  },
  indonesianContrast: 'Bahasa Indonesia menandai objek dengan urutan kata: “Saya membaca buku” — buku setelah kata kerja. Bahasa Jepang menaruh objek sebelum kata kerja dan menandainya dengan を. Tanpa を, urutan “buku membaca” tidak memberi tahu siapa sasarannya.',
  meaning: 'Bayangkan kata kerja sebagai panah. を adalah ujung panah itu: ia menunjuk tepat pada sasaran. 本[ほん]を読[よ]みます — panah “membaca” mengenai “buku”. Tanpa を, panah itu tidak punya sasaran yang ditandai.\n\nKarena itu を selalu menempel pada objek dan selalu berada tepat sebelum kata kerja. Urutan baku kalimat Jepang adalah topik – objekを – kata kerja. Mengubah urutan itu tanpa alasan akan mengaburkan siapa sasaran siapa.\n\nTidak semua kata kerja memakai を. Kata kerja yang tidak punya sasaran — misalnya 行[い]きます (pergi) — tidak memakai を. Dan beberapa kata kerja rasa memakai が untuk sasarannya (U07). Di bab ini, latihannya memakai kata kerja tindakan biasa: 読[よ]む, 食[た]べる, 聞[き]く, 見[み]る, 勉強[べんきょう]する.',
  visual: { kind: 'focus', caption: 'を adalah ujung panah: ia menunjuk tepat pada sasaran kata kerja.', items: [
    { label: 'SASARAN', form: '本[ほん]を', description: 'benda yang dikenai tindakan' },
    { label: 'PELAKU', form: '私[わたし]が', description: 'orang yang melakukan (G033)' }
  ] },
  decisions: { steps: [
    'Tentukan kata kerjanya.',
    'Tanyakan “apa yang menjadi sasaran?” — itulah objeknya.',
    'Taruh objek sebelum kata kerja dengan を.',
    'Periksa: kalau kata kerjanya kata kerja rasa (好[す]き), sasarannya memakai が (U07).'
  ], borderline: { situation: 'Kamu ingin bilang “Saya suka buku” — buku adalah hal yang disukai.', choice: '本[ほん]が好[す]きです。', reason: 'Dengan 好[す]き, hal yang dirasakan berperan sebagai subjek dan ditandai が (U07). Memakai を di sini salah, meski “buku” terasa seperti objek.' } },
  comparison: { title: 'Sasaran atau pelaku', leftLabel: '本[ほん]を読[よ]みます。', rightLabel: '私[わたし]が読[よ]みます。', rows: [
    { aspect: 'Yang ditandai', left: 'Buku — sasaran membaca.', right: 'Saya — pelaku membaca.' },
    { aspect: 'Partikel', left: 'を.', right: 'が.' },
    { aspect: 'Pertanyaan', left: '何[なに]を読[よ]みますか。', right: 'だれが読[よ]みますか。' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kegiatan harianmu kepada teman.', ja: '毎日[まいにち]、本[ほん]を読[よ]みます。', translation: 'Setiap hari, saya membaca buku.', note: '本[ほん]を menandai buku sebagai sasaran membaca.' },
    { kind: 'dialogue', context: 'Teman menanyakan apa yang kamu makan setiap pagi.', ja: 'A：毎朝[まいあさ]、何[なに]を食[た]べますか。\nB：ご飯[はん]を食[た]べます。', translation: 'A: Setiap pagi, kamu makan apa?\nB: Saya makan nasi.', note: '何[なに]を menanyakan objek; jawabannya mengganti 何[なに] dengan ご飯[はん].' },
    { kind: 'reading', context: 'Kamu menulis tiga kegiatan hari Minggu.', ja: '日曜日[にちようび]、本[ほん]を読[よ]みます。音楽[おんがく]を聞[き]きます。映画[えいが]を見[み]ます。', translation: 'Hari Minggu, saya membaca buku. Mendengarkan musik. Menonton film.', note: 'Tiga kata kerja, tiga objek — semuanya memakai を.' }
  ],
  production: { prompt: 'Katakan kamu membaca buku setiap hari.', given: ['毎日[まいにち] — setiap hari', '本[ほん] — buku', '読[よ]みます — membaca'], rubric: ['Buku ditandai を sebagai objek.', '毎日[まいにち] berada di awal sebagai keterangan waktu.', 'Kalimat memakai ます sebagai penutup.'], sample: '毎日[まいにち]、本[ほん]を読[よ]みます。', translation: 'Setiap hari, saya membaca buku.', note: 'Jangan memakai が untuk buku — buku adalah sasaran, bukan pelaku.' },
  questions: [
    { prompt: 'Kamu belajar bahasa Jepang setiap hari. Lengkapi kalimatmu.', stem: '毎日[まいにち]、日本語[にほんご]＿＿勉強[べんきょう]します。', options: ['が', 'を', 'に', 'で'], answer: 1, feedback: ['が menandai pelaku; bahasa Jepang di sini sasarannya.', 'Tepat. 日本語[にほんご]を menandai bahasa Jepang sebagai objek belajar.', 'に menandai waktu, tujuan, atau penerima — bukan objek.', 'で menandai tempat kegiatan — bukan objek.'] },
    { prompt: 'Apa peran 本[ほん] dalam kalimat berikut?', stem: '本[ほん]を読[よ]みます。', options: ['Pelaku yang membaca.', 'Sasaran yang dibaca.', 'Tempat membaca.', 'Waktu membaca.'], answer: 1, feedback: ['Pelaku tidak disebut dalam kalimat ini.', 'Tepat. を menandai buku sebagai sasaran membaca.', 'Tempat kegiatan memakai で (G022).', 'Waktu memakai に (G014) atau tanpa partikel.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '本[ほん]が読[よ]みます。', options: ['本[ほん]を読[よ]みます。', '本[ほん]は読[よ]みます。', '本[ほん]に読[よ]みます。', '本[ほん]で読[よ]みます。'], answer: 0, feedback: ['Tepat. Buku adalah objek membaca — pakai を.', 'は menandai topik; di sini buku adalah sasaran, bukan topik yang dikontraskan.', 'に tidak menandai objek.', 'で menandai tempat; buku bukan tempat membaca di sini.'] },
    { prompt: 'Lihat gambar: Ani sedang mendengarkan musik. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは音楽[おんがく]が聞[き]きます。', 'アニさんは音楽[おんがく]を聞[き]きます。', 'アニさんは音楽[おんがく]に聞[き]きます。', 'アニさんは音楽[おんがく]で聞[き]きます。'], answer: 1, feedback: ['が menandai pelaku; musik di sini sasarannya.', 'Tepat. 音楽[おんがく]を menandai musik sebagai objek mendengarkan.', 'に tidak menandai objek.', 'で menandai tempat atau alat; musik bukan tempat di sini.'] }
  ],
  summary: ['を menandai objek: sasaran dari kata kerja.', 'を dibaca “o” dan selalu tepat sebelum kata kerja.', 'Jangan pakai が untuk objek — が menandai pelaku (G033).']
};
