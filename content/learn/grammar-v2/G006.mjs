export default {
  id: 'G006',
  title: 'Juga / pun dengan ～も',
  heading: 'も menggantikan は: “saya juga.”',
  definition: 'Bahasa Indonesia memakai “juga / pun” setelah topik: “Saya juga pelajar.” Bahasa Jepang memakai も sebagai pengganti は: topik yang sama beritanya dengan kalimat sebelumnya ditandai も, bukan は. も selalu mengacu pada sesuatu yang sudah disebut sebelumnya.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'も', description: 'Topik yang sama dengan sebelumnya — “juga”.', ja: '私[わたし]も学生[がくせい]です。', translation: 'Saya juga pelajar.' },
    { label: 'は', description: 'Topik baru / netral.', ja: '私[わたし]は学生[がくせい]です。', translation: 'Saya pelajar.' }
  ], note: 'も menggantikan は, bukan menempel sesudahnya. 私[わたし]はも学生[がくせい]です salah.' },
  particlePages: {
    formation: { heading: 'Berita yang sama, topik yang baru.', pattern: 'N ＋ も ＋ N です', rows: [
      { use: 'Profesi sama', ja: 'アニさんも学生[がくせい]です。', translation: 'Ani juga pelajar.' },
      { use: 'Benda sama', ja: 'これも私[わたし]の本[ほん]です。', translation: 'Ini juga buku saya.' },
      { use: 'Negatif juga', ja: '私[わたし]も先生[せんせい]ではありません。', translation: 'Saya juga bukan guru.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai は dan も bersamaan pada satu topik. Dan ingat: も menggantikan は — jadi kalimat dengan も tidak lagi punya は untuk topik yang sama.', note: 'も selalu mengacu pada sesuatu yang sudah disebut sebelumnya. Tanpa kalimat sebelumnya, “juga” tidak punya acuan.' },
    examples: { heading: 'Tiga situasi “juga”.',
      sentence: { label: '1 · Kalimat tunggal — profesi yang sama', ja: '田中[たなか]さんも日本人[にほんじん]です。', translation: 'Bapak Tanaka juga orang Jepang. (Kalimat sebelumnya menyebut orang Jepang lain.)' },
      dialogue: { label: '2 · Dialog — menimpali', turns: [
        { ja: 'A：私[わたし]は学生[がくせい]です。', translation: 'Saya seorang pelajar.' },
        { ja: 'B：私[わたし]も学生[がくせい]です。', translation: 'Saya juga seorang pelajar.' }
      ], note: 'B tidak mengulang は — ia memakai も karena beritanya (“pelajar”) sama dengan kalimat A. Inilah fungsi inti も: “sama seperti yang baru disebut”.' },
      reading: { label: '3 · Bacaan singkat — は dan も bergantian', ja: 'アニさんは学生[がくせい]です。私[わたし]も学生[がくせい]です。田中[たなか]さんは先生[せんせい]です。私[わたし]は先生[せんせい]ではありません。', translation: 'Ani seorang pelajar. Saya juga seorang pelajar. Bapak Tanaka seorang guru. Saya bukan guru. Kalimat kedua memakai も karena beritanya sama; kalimat keempat kembali ke は karena beritanya berbeda.' }
    },
    usage: { heading: 'Cara memilih は atau も dalam 4 langkah.', steps: [
      'Dengarkan dulu kalimat sebelumnya — apa beritanya?',
      'Kalau beritanya sama untuk topik baru, pakai も.',
      'も menggantikan は pada topik itu.',
      'Kalau beritanya berbeda, kembali pakai は.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '私[わたし]も学生[がくせい]です。', description: '“Saya juga pelajar” — beritanya sama dengan kalimat sebelumnya.' },
      { ja: '私[わたし]は先生[せんせい]です。', description: 'Berita baru (guru, bukan pelajar) — pakai は, bukan も.' }
    ], note: 'も tidak menambah informasi baru tentang beritanya — ia hanya berkata “yang ini sama dengan yang tadi”.' },
    comparison: { heading: 'は vs も — topik baru vs “juga”.', leftLabel: 'は', rightLabel: 'も', rows: [
      { aspect: 'Peran', left: 'Menandai topik', right: 'Menandai topik yang “juga”' },
      { aspect: 'Acuan', left: 'Tidak perlu kalimat sebelumnya', right: 'Wajib ada kalimat sebelumnya' },
      { aspect: 'Berita', left: 'Apa pun', right: 'Sama dengan sebelumnya' },
      { aspect: 'Gabungan', left: 'Berdiri sendiri', right: 'Menggantikan は, tidak menempel sesudahnya' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '私[わたし]はも学生[がくせい]です。', right: '私[わたし]も学生[がくせい]です。', reason: 'も menggantikan は — keduanya tidak dipakai bersamaan pada satu topik.' },
      { wrong: '私[わたし]も先生[せんせい]です — padahal kalimat sebelumnya tentang pelajar', right: '私[わたし]は先生[せんせい]です。', reason: 'も berarti beritanya sama. Kalau beritanya berbeda (guru vs pelajar), pakai は.' },
      { wrong: 'これも本[ほん]です — tanpa konteks sebelumnya', right: 'これも私[わたし]の本[ほん]です — setelah “これは私[わたし]の本[ほん]です”.', reason: 'も butuh acuan sebelumnya. Tanpa itu, pendengar tidak tahu “juga apa”.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'も berarti “juga”: beritanya sama dengan kalimat sebelumnya.',
      'も menggantikan は — jangan pakai keduanya bersamaan.',
      'Beritanya berbeda? Kembali pakai は.'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Temanmu berkata ia seorang pelajar. Jawab bahwa kamu juga seorang pelajar.' } }
  },
  indonesianContrast: 'Bahasa Indonesia menambahkan “juga” setelah topik tanpa mengubah apa pun: “Saya juga pelajar.” Bahasa Jepang mengganti penanda topiknya: は dicopot, diganti も. Hasilnya, “juga” itu bukan kata tambahan — ia adalah penanda topiknya sendiri.',
  meaning: 'Bayangkan dua orang memperkenalkan diri bergantian. Orang pertama berkata 私[わたし]は学生[がくせい]です. Orang kedua tidak perlu mengulang は — ia berkata 私[わたし]も学生[がくせい]です. も berkata: “topik saya, beritanya sama dengan yang baru kamu dengar.”\n\nKarena itu も tidak pernah berdiri tanpa acuan. Kalimat pertama dalam percakapan hampir tidak pernah memakai も, kecuali acuannya sudah jelas dari situasi — misalnya dua orang sama-sama memegang kartu pelajar. Kalau tidak ada yang mendahului, pendengar akan bertanya: “juga seperti siapa?”\n\nも juga bisa dipakai untuk negatif: 私[わたし]も先生[せんせい]ではありません berarti “saya juga bukan guru” — beritanya (“bukan guru”) sama dengan kalimat sebelumnya. Yang sama selalu beritanya, bukan topiknya: topiknya justru yang baru.',
  visual: { kind: 'focus', caption: 'は membuka topik baru; も berkata “topik ini ikut berita yang tadi”.', items: [
    { label: 'TOPIK BARU', form: 'は', description: 'berita apa pun, tanpa acuan sebelumnya' },
    { label: 'IKUT SERTA', form: 'も', description: 'beritanya sama dengan kalimat sebelumnya' }
  ] },
  decisions: { steps: [
    'Dengarkan kalimat sebelumnya — apa beritanya?',
    'Tentukan topik barumu: orang atau benda yang lain.',
    'Kalau beritanya sama, ganti は dengan も.',
    'Kalau beritanya berbeda, pakai は seperti biasa.'
  ], borderline: { situation: 'Ani berkata ia pelajar. Kamu ingin berkata kamu guru — bukan pelajar.', choice: '私[わたし]は先生[せんせい]です。', reason: 'Beritanya berbeda (guru vs pelajar), jadi tidak ada “juga” yang bisa dipakai. も di sini akan mengklaim kamu juga pelajar.' } },
  comparison: { title: 'Topik baru atau “juga”', leftLabel: '私[わたし]は学生[がくせい]です。', rightLabel: '私[わたし]も学生[がくせい]です。', rows: [
    { aspect: 'Kapan dipakai', left: 'Memperkenalkan berita apa pun.', right: 'Menimpali berita yang sama.' },
    { aspect: 'Acuan', left: 'Tidak perlu kalimat sebelumnya.', right: 'Wajib ada kalimat sebelumnya.' },
    { aspect: 'Arti', left: '“Saya pelajar.”', right: '“Saya juga pelajar.”' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Di kelas, guru baru saja menyebut dirinya orang Jepang. Kamu menimpali.', ja: '私[わたし]も日本人[にほんじん]です。', translation: 'Saya juga orang Jepang.', note: 'も mengacu pada kalimat guru sebelumnya: beritanya (“orang Jepang”) sama.' },
    { kind: 'dialogue', context: 'Dua murid baru memperkenalkan diri bergantian.', ja: 'A：私[わたし]は学生[がくせい]です。\nB：私[わたし]も学生[がくせい]です。', translation: 'A: Saya seorang pelajar.\nB: Saya juga seorang pelajar.', note: 'B memakai も karena beritanya sama dengan A. Mengulang は juga gramatikal, tetapi kehilangan nuansa “juga”.' },
    { kind: 'reading', context: 'Kamu mencatat siapa saja yang pelajar dan siapa yang guru.', ja: 'アニさんは学生[がくせい]です。私[わたし]も学生[がくせい]です。田中[たなか]さんは先生[せんせい]です。', translation: 'Ani seorang pelajar. Saya juga seorang pelajar. Bapak Tanaka seorang guru.', note: 'Kalimat kedua memakai も; kalimat ketiga kembali ke は karena topik dan beritanya baru.' }
  ],
  production: { prompt: 'Temanmu berkata ia seorang pelajar. Jawab bahwa kamu juga seorang pelajar.', given: ['私[わたし]は学生[がくせい]です — temanmu seorang pelajar', '私[わたし] — saya', '学生[がくせい]です — seorang pelajar'], rubric: ['も menggantikan は pada topik 私[わたし].', 'Berita “pelajar” sama dengan kalimat temanmu.', 'Kalimat ditutup dengan です.'], sample: '私[わたし]も学生[がくせい]です。', translation: 'Saya juga seorang pelajar.', note: 'Jangan menulis 私[わたし]はも学生[がくせい]です — は dan も tidak dipakai bersamaan.' },
  questions: [
    { prompt: 'Ani berkata ia seorang pelajar. Kamu juga pelajar. Lengkapi jawabanmu.', stem: '私[わたし]＿＿学生[がくせい]です。', options: ['は', 'も', 'が', 'の'], answer: 1, feedback: ['は gramatikal, tetapi tidak menyampaikan “juga” seperti yang diminta konteks.', 'Tepat. も menggantikan は dan berarti beritanya sama dengan kalimat Ani.', 'が menyorot subjek sebagai jawaban “siapa?” — bukan “juga”.', 'の menghubungkan kata benda; ia tidak menandai topik “juga”.'] },
    { prompt: 'Apa yang disampaikan も dalam kalimat berikut?', stem: 'A：私[わたし]は学生[がくせい]です。\nB：私[わたし]も学生[がくせい]です。', options: ['B bukan pelajar.', 'B pelajar, sama seperti A.', 'B adalah guru A.', 'B bertanya tentang A.'], answer: 1, feedback: ['も berarti “juga” — B menyatakan dirinya pelajar.', 'Tepat. も menandai B ikut pada berita yang sama dengan A.', 'Tidak ada keterangan guru dalam kalimat B.', 'Kalimat B adalah pernyataan, bukan pertanyaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]はも学生[がくせい]です。', options: ['私[わたし]も学生[がくせい]です。', '私[わたし]はが学生[がくせい]です。', '私[わたし]はの学生[がくせい]です。', '私[わたし]はを学生[がくせい]です。'], answer: 0, feedback: ['Tepat. も menggantikan は — keduanya tidak dipakai bersamaan.', 'が tidak digabung dengan は seperti ini.', 'の tidak menggantikan は pada topik.', 'を tidak menggantikan は pada topik.'] },
    { prompt: 'Guru berkata ia orang Jepang. Kamu juga orang Jepang. Pilih kalimat yang tepat untuk menimpali.', stem: '', options: ['私[わたし]は日本人[にほんじん]です。', '私[わたし]も日本人[にほんじん]です。', '私[わたし]が日本人[にほんじん]です。', '私[わたし]の日本人[にほんじん]です。'], answer: 1, feedback: ['Kalimat ini gramatikal, tetapi tidak menyampaikan “juga” — konteksnya menimpali.', 'Tepat. も berarti kamu ikut pada berita yang sama dengan guru.', 'が menyorot “saya” sebagai jawaban “siapa?” — bukan “juga”.', 'Kalimat ini tidak lengkap sebagai pernyataan “saya juga orang Jepang”.'] }
  ],
  summary: ['も berarti “juga”: beritanya sama dengan kalimat sebelumnya.', 'も menggantikan は — jangan pakai keduanya bersamaan.', 'Beritanya berbeda? Kembali pakai は.']
};
