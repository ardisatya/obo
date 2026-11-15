export default {
  id: 'G003',
  title: 'Menandai topik dengan ～は',
  heading: 'は membuka panggung: “yang kita bicarakan adalah...”',
  definition: 'Bahasa Indonesia tidak punya penanda topik — topik hanya ditebak dari urutan kata. Bahasa Jepang menandainya secara eksplisit dengan は: kata benda sebelum は adalah hal yang sedang dibicarakan, dan semua yang sesudahnya adalah berita tentang hal itu. \n Dalam percakapan natural bahasa Jepang, jika topiknya sudah diketahui, topik tidak akan disebut lagi pada percakapan.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'は', description: 'Topik — hal yang sedang dibicarakan.', ja: '私[わたし]は学生[がくせい]です。', translation: 'Saya seorang pelajar. (Topiknya saya.)' },
    { label: '(tanpa は)', description: 'Tanpa topik, kalimat hanya bisa dipahami bila topiknya sudah jelas dari konteks.', ja: '学生[がくせい]です。', translation: '(Saya) seorang pelajar. — Bisa dipahami, tapi hanya bila topiknya sudah jelas dari pembicaraan sebelumnya.' }
  ], note: 'は menandai “tentang apa kalimat ini”. Setelah topik dibuka, semua keterangan sesudahnya membicarakan topik itu.' },
  particlePages: {
    formation: { heading: 'Topik dulu, beritanya menyusul.', pattern: 'N ＋ は ＋ N です', rows: [
      { use: 'Identitas', ja: '私[わたし]はアニです。', translation: 'Saya Ani.' },
      { use: 'Profesi', ja: '田中[たなか]さんは先生[せんせい]です。', translation: 'Bapak Tanaka seorang guru.' },
      { use: 'Negatif', ja: '私[わたし]は先生[せんせい]ではありません。', translation: 'Saya bukan guru.' },
      { use: 'Waktu sebagai topik', ja: '今日[きょう]は雨[あめ]です。', translation: 'Hari ini hujan.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan menaruh は setelah kata tanya. だれは… salah — yang ditanyakan belum diketahui, jadi belum bisa jadi topik. Kata tanya subjek memakai が (G033).', note: 'は dibaca “wa” meski ditulis は. Ia tidak berarti “adalah” — fungsinya menandai topik.' },
    examples: { heading: 'Tiga situasi perkenalan.',
      sentence: { label: '1 · Kalimat tunggal — perkenalan diri', ja: '私[わたし]はインドネシア人[じん]です。', translation: 'Saya orang Indonesia.' },
      dialogue: { label: '2 · Dialog — bertanya dan menjawab', turns: [
        { ja: 'A：あなたは学生[がくせい]ですか。', translation: 'Apakah kamu seorang pelajar?' },
        { ja: 'B：はい、私[わたし]は学生[がくせい]です。', translation: 'Ya, saya seorang pelajar.' }
      ], note: 'は muncul di pertanyaan maupun jawaban: topiknya tetap “kamu / saya”. Kalau B menjawab 私[わたし]が学生[がくせい]です, artinya bergeser menjadi penekanan “saya yang pelajar” — lihat G033.' },
      reading: { label: '3 · Bacaan singkat — tiga topik', ja: '私[わたし]はアニです。学生[がくせい]です。田中[たなか]さんは私[わたし]の先生[せんせい]です。', translation: 'Saya Ani. (Saya) seorang pelajar. Bapak Tanaka adalah guru saya.' }
    },
    usage: { heading: 'Cara memilih topik dalam 4 langkah.', steps: [
      'Tentukan dulu hal yang sedang dibicarakan — orang atau benda itu jadi topik.',
      'Taruh topik di awal kalimat, langsung ikuti dengan は.',
      'Setelah は, sampaikan beritanya: identitas, profesi, atau keterangan dengan です.',
      'Satu kalimat biasanya satu topik. Kalau membandingkan dua hal, masing-masing memakai は: 私[わたし]は学生[がくせい]です、田中[たなか]さんは先生[せんせい]です.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '私[わたし]は学生[がくせい]です。', description: 'Pernyataan biasa tentang saya. Topiknya saya, beritanya “pelajar”. Netral.' },
      { ja: '私[わたし]が学生[がくせい]です。', description: '“Saya yang pelajar.” Menjawab “siapa?” — subjek disorot dengan が, lihat G033.' }
    ], note: 'Dua kalimat itu sama-sama benar — yang berbeda adalah pertanyaannya. Jangan pakai が sebagai default hanya karena ingin terdengar tegas.' },
    comparison: { heading: 'は vs が — topik vs subjek.', leftLabel: 'は', rightLabel: 'が', rows: [
      { aspect: 'Peran', left: 'Penanda topik', right: 'Penanda subjek' },
      { aspect: 'Info', left: 'Sudah diketahui bersama', right: 'Baru / disorot' },
      { aspect: 'Fokus kalimat', left: 'Pada berita setelahnya', right: 'Pada subjeknya' },
      { aspect: 'Setelah kata tanya', left: 'Tidak bisa', right: 'Wajib' },
      { aspect: 'Topik = subjek?', left: 'Tidak selalu — 象[ぞう]は鼻[はな]が長[なが]いです: topiknya gajah, yang panjang hidungnya', right: 'が selalu menandai subjek kalimatnya' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: 'だれは学生[がくせい]ですか。', right: 'だれが学生[がくせい]ですか。', reason: '“Siapa” belum diketahui, jadi tidak bisa menjadi topik. Kata tanya subjek selalu diikuti が.' },
      { wrong: '私[わたし]はは学生[がくせい]です。', right: '私[わたし]は学生[がくせい]です。', reason: 'は ditulis sekali saja setelah topik — は kedua tidak ada fungsinya.' },
      { wrong: '田中[たなか]さん学生[がくせい]です。', right: '田中[たなか]さんは学生[がくせい]です。', reason: 'Tanpa は, topiknya tidak ditandai; kalimat kehilangan “tentang siapa”-nya.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'は membuka topik: “tentang hal ini, beritanya adalah...”.',
      'は dibaca “wa” dan tidak berarti “adalah”.',
      'Kata tanya tidak pernah memakai は — itu wilayah が (G033).'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Perkenalkan dirimu dalam dua kalimat: sebutkan namamu dan katakan kamu seorang pelajar.' } }
  },
  indonesianContrast: 'Bahasa Indonesia menandai topik dengan urutan kata atau tekanan suara: “Saya, pelajar.” Bahasa Jepang menandainya secara eksplisit dengan は. Tanpa は, pendengar tetap bisa menebak, tetapi kalimat Jepang kehilangan penanda “tentang siapa ini dibicarakan”.',
  meaning: 'Bayangkan kelas baru dan guru meminta setiap orang memperkenalkan diri. Kamu berdiri dan berkata 私[わたし]はアニです. は setelah 私[わたし] memberi tahu pendengar: kalimat ini tentang saya. Semua yang menyusul — nama, profesi, asal — adalah berita tentang topik itu.\n\nKarena itu は selalu berada di awal, menempel pada topiknya, dan dibaca “wa” meski ditulis は. Jangan menerjemahkannya sebagai “adalah”: 私[わたし]は学生[がくせい]です bukan “saya adalah adalah pelajar”. は hanya penanda peran, dan です yang menutup kalimat sebagai predikat sopan.\n\nは juga dipakai dalam pertanyaan: あなたは学生[がくせい]ですか menanyakan berita tentang topik “kamu”. Jawabannya mempertahankan topik yang sama: はい、私[わたし]は学生[がくせい]です. Yang tidak bisa dilakukan は adalah menandai sesuatu yang belum diketahui — itulah sebabnya kata tanya memakai が, yang dibahas di G033.\n\nは juga dipakai untuk membandingkan: 私[わたし]は学生[がくせい]です。田中[たなか]さんは先生[せんせい]です — masing-masing topik memakai は sendiri. は pun bisa menempel pada keterangan waktu: 今日[きょう]は雨[あめ]です (“hari ini, hujan”).\n\nSetelah topik dibuka, kalimat berikutnya boleh menghilangkan topiknya: 私[わたし]はアニです。学生[がくせい]です。Pendengar sudah tahu yang dibicarakan adalah saya. Nanti kamu akan bertemu kalimat seperti 象[ぞう]は鼻[はな]が長[なが]いです — topiknya gajah, tetapi yang panjang adalah hidungnya. Itu bukti は menandai topik, bukan subjek.',
  visual: { kind: 'focus', caption: 'は menyalakan lampu ruangan: topiknya sudah terang bagi berdua, lalu beritanya disampaikan dengan tenang.', items: [
    { label: 'PANGGUNG', form: 'は', description: 'topik dibuka di awal, semua berita sesudahnya membicarakannya' },
    { label: 'SOROTAN', form: 'が', description: 'subjek diterangi karena baru atau sedang dicari (G033)' },
    { label: 'BANDING', form: '私[わたし]は…田中[たなか]さんは…', description: 'dua topik dibandingkan, masing-masing memakai は' }
  ] },
  decisions: { steps: [
    'Tentukan hal yang sedang dibicarakan — itulah topiknya.',
    'Taruh topik di awal kalimat dan ikuti langsung dengan は.',
    'Sampaikan beritanya sesudah は dengan です atau ではありません.',
    'Jika yang ditanyakan adalah “siapa?”, jangan pakai は — pakai が (G033).',
    'Kalau membandingkan dua hal, masing-masing memakai は: 私[わたし]は学生[がくせい]です。田中[たなか]さんは先生[せんせい]です.'
  ], borderline: { situation: 'Teman bertanya siapa yang pelajar di antara kalian. Kamu ingin menjawab bahwa kamulah pelajarnya.', choice: '私[わたし]が学生[がくせい]です。', reason: 'Ini jawaban atas “siapa?”, jadi subjeknya disorot dengan が. 私[わたし]は学生[がくせい]です juga gramatikal, tetapi itu pernyataan biasa — bukan jawaban penekanan.' } },
  comparison: { title: 'Topik biasa atau jawaban penekanan', leftLabel: '私[わたし]は学生[がくせい]です。', rightLabel: '私[わたし]が学生[がくせい]です。', rows: [
    { aspect: 'Situasi', left: 'Perkenalan biasa.', right: 'Menjawab “siapa yang pelajar?”' },
    { aspect: 'Peran 私[わたし]', left: 'Topik yang dibahas.', right: 'Subjek yang disorot.' },
    { aspect: 'Nuansa', left: 'Netral.', right: '“Saya — bukan yang lain.”' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Perkenalan pertama di kelas bahasa Jepang.', ja: '私[わたし]はアニです。', translation: 'Saya Ani.', note: 'は membuka topik: kalimat ini tentang saya.' },
    { kind: 'dialogue', context: 'Guru menanyakan profesi murid baru.', ja: 'A：あなたは先生[せんせい]ですか。\nB：いいえ、私[わたし]は先生[せんせい]ではありません。私[わたし]は学生[がくせい]です。', translation: 'A: Apakah kamu seorang guru?\nB: Tidak, saya bukan guru. Saya seorang pelajar.', note: 'は dipakai di pertanyaan dan jawaban. Negatifnya memakai ではありません, bukan は yang berubah.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat perkenalan untuk teman sekelas.', ja: '田中[たなか]さんは先生[せんせい]です。アニさんは学生[がくせい]です。インドネシア人[じん]です。', translation: 'Bapak Tanaka seorang guru. Ani seorang pelajar. (Ani) orang Indonesia.', note: 'Topik yang sudah dibuka boleh dihilangkan di kalimat berikutnya: kalimat ketiga tidak mengulang アニさんは.' }
  ],
  production: { prompt: 'Perkenalkan dirimu dalam dua kalimat: sebutkan namamu dan katakan kamu seorang pelajar.', given: ['私[わたし]は〜です — saya adalah...', 'アニ — Ani', '学生[がくせい]です — seorang pelajar'], rubric: ['Topik 私[わたし] dibuka dengan は di kalimat pertama.', 'Nama disebut setelah は.', 'Kalimat kedua menyatakan profesi dengan です.'], sample: '私[わたし]はアニです。私[わたし]は学生[がくせい]です。', translation: 'Saya Ani. Saya seorang pelajar.', note: 'Dua kalimat, dua topik yang sama. Jangan menaruh は setelah kata tanya atau menumpuknya dengan も (G006).' },
  questions: [
    { prompt: 'Kamu memperkenalkan diri di kelas. Lengkapi kalimat perkenalanmu.', stem: '私[わたし]＿＿アニです。', options: ['を', 'は', 'が', 'の'], answer: 1, feedback: ['を menandai objek; nama bukan objek dalam kalimat perkenalan ini.', 'Tepat. は membuka topik “saya”, lalu namanya menjadi berita.', 'が menyorot subjek sebagai jawaban “siapa?” — di sini tidak ada pertanyaan seperti itu.', 'の menghubungkan dua kata benda; ia tidak membuka topik kalimat.'] },
    { prompt: 'Apa perbedaan utama kedua kalimat berikut?', stem: '私[わたし]は学生[がくせい]です。／ 私[わたし]が学生[がくせい]です。', options: ['Kalimat pertama salah tata bahasa.', 'Kalimat kedua menyatakan “saya yang pelajar” sebagai jawaban penekanan.', 'Kalimat pertama berarti saya bukan pelajar.', 'Kedua kalimat menanyakan profesi.'], answer: 1, feedback: ['Kalimat pertama gramatikal — itu pernyataan identitas biasa.', 'Tepat. が menyorot “saya” sebagai jawaban atas “siapa yang pelajar?”.', 'Kalimat pertama menyatakan saya pelajar, bukan sebaliknya.', 'Keduanya pernyataan, bukan pertanyaan.'] },
    { prompt: 'Seorang pemula ingin bertanya “Siapa yang guru?” Pilih perbaikan partikelnya.', stem: 'だれは先生[せんせい]ですか。', options: ['だれの先生[せんせい]ですか。', 'だれが先生[せんせい]ですか。', 'だれを先生[せんせい]ですか。', 'だれも先生[せんせい]ですか。'], answer: 1, feedback: ['の menghubungkan kata benda; ia tidak menanyakan identitas subjek di sini.', 'Tepat. Kata tanya subjek selalu diikuti が, bukan は.', 'を menandai objek tindakan; kalimat ini menanyakan identitas orang.', 'も berarti “juga” dan tidak membentuk pertanyaan “siapa” di sini.'] },
    { prompt: 'Lihat kartu nama Bapak Tanaka. Lengkapi kalimat tentang beliau.', stem: '田中[たなか]さん＿＿先生[せんせい]です。', options: ['は', 'が', 'を', 'に'], answer: 0, feedback: ['Tepat. は membuka topik “Bapak Tanaka”, lalu profesinya menjadi berita.', 'が akan menyorot beliau sebagai jawaban “siapa?” — di sini tidak ada pertanyaan itu.', 'を menandai objek; profesi bukan objek dalam kalimat ini.', 'に tidak membuka topik dalam pola identitas ini.'] }
  ],
  summary: ['は membuka topik: “tentang hal ini, beritanya adalah...”.', 'は dibaca “wa” dan tidak berarti “adalah”.', 'Kata tanya tidak pernah memakai は — itu wilayah が (G033).']
};
