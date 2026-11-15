export default {
  id: 'G023',
  title: 'Menandai penerima dengan ～に',
  heading: 'に menunjuk penerima: “kepada siapa.”',
  definition: 'Bahasa Indonesia memakai “kepada / untuk” untuk penerima: “Saya menulis surat kepada teman.” Bahasa Jepang memakai に: orang sebelum に adalah penerima dari kata kerja sesudahnya. に yang sama juga dipakai untuk waktu (G014) dan tujuan (G027) — yang membedakan adalah kata yang ditempelinya.',
  meaningPage: { layout: 'particles', examples: [
    { label: 'に (penerima)', description: 'Orang yang menerima tindakan.', ja: '友達[ともだち]に手紙[てがみ]を書[か]きます。', translation: 'Saya menulis surat kepada teman.' },
    { label: 'を (objek)', description: 'Benda yang menjadi sasaran.', ja: '手紙[てがみ]を書[か]きます。', translation: 'Saya menulis surat. (Suratnya adalah objek, G021.)' }
  ], note: 'Satu kalimat bisa punya keduanya: penerima に dan objek を. Urutannya: penerima dulu, objek sesudahnya, kata kerja terakhir.' },
  particlePages: {
    formation: { heading: 'Penerima dulu, objek menyusul.', pattern: 'N (orang) ＋ に ＋ N を ＋ Vます', rows: [
      { use: 'Menulis surat', ja: '友達[ともだち]に手紙[てがみ]を書[か]きます。', translation: 'Menulis surat kepada teman.' },
      { use: 'Bertanya', ja: '先生[せんせい]に質問[しつもん]します。', translation: 'Bertanya kepada guru.' },
      { use: 'Menelepon', ja: '母[はは]に電話[でんわ]をします。', translation: 'Menelepon ibu.' }
    ], explanation: 'Yang tidak boleh dilakukan: jangan memakai を untuk penerima. 友達[ともだち]を手紙[てがみ]を書[か]きます salah — teman bukan objek yang ditulis, melainkan penerima suratnya. Satu kalimat tidak boleh punya dua を.', note: 'に penerima selalu menempel pada orang (atau pihak yang diperlakukan seperti orang). Benda mati tidak bisa menjadi penerima.' },
    examples: { heading: 'Tiga situasi penerima.',
      sentence: { label: '1 · Kalimat tunggal — menulis surat', ja: '毎日[まいにち]、母[はは]に手紙[てがみ]を書[か]きます。', translation: 'Setiap hari, saya menulis surat kepada ibu.' },
      dialogue: { label: '2 · Dialog — bertanya kepada siapa', turns: [
        { ja: 'A：だれに手紙[てがみ]を書[か]きますか。', translation: 'Kamu menulis surat kepada siapa?' },
        { ja: 'B：友達[ともだち]に書[か]きます。', translation: 'Saya menulis kepada teman.' }
      ], note: 'Bertanya penerima memakai だれに — kata tanyanya ikut membawa に, dan jawabannya mengganti だれ dengan orangnya.' },
      reading: { label: '3 · Bacaan singkat — tiga penerima', ja: '母[はは]に電話[でんわ]をします。先生[せんせい]に質問[しつもん]します。友達[ともだち]に手紙[てがみ]を書[か]きます。', translation: 'Saya menelepon ibu. Bertanya kepada guru. Menulis surat kepada teman. Tiga penerima yang berbeda, semuanya memakai に.' }
    },
    usage: { heading: 'Cara memilih dalam 4 langkah.', steps: [
      'Tentukan kata kerjanya — apakah ada yang menerima?',
      'Kalau ada orang yang menerima surat, pertanyaan, atau telepon — itulah penerimanya.',
      'Taruh penerima sebelum kata kerja dengan に.',
      'Objeknya (surat, pertanyaan) memakai を — jangan tertukar dengan に.'
    ], borderlineTitle: 'Kasus batas yang wajib dikenali', cases: [
      { ja: '友達[ともだち]に手紙[てがみ]を書[か]きます。', description: 'Teman menerima surat — pakai に. Surat adalah objek — pakai を.' },
      { ja: '友達[ともだち]に会[あ]います。', description: '“Bertemu teman” — teman adalah lawan bertemu, juga memakai に. Bukan penerima surat, tetapi pola yang sama.' }
    ], note: 'に penerima dan に tujuan (G027) memakai bentuk yang sama. Bedakan dari kata yang ditempelinya: orang berarti penerima, tempat berarti tujuan.' },
    comparison: { heading: 'に penerima vs に tujuan (G027) — orang vs tempat.', leftLabel: 'に (penerima)', rightLabel: 'に (tujuan)', rows: [
      { aspect: 'Menempel ke', left: 'Orang', right: 'Tempat' },
      { aspect: 'Pertanyaan', left: 'だれに～？', right: 'どこに～？' },
      { aspect: 'Contoh', left: '友達[ともだち]に書[か]きます。', right: '学校[がっこう]に行[い]きます。' },
      { aspect: 'Kata kerja', left: 'Menulis, bertanya, menelepon', right: 'Pergi, datang, pulang' }
    ], mistakesHeading: 'Kesalahan yang paling sering muncul', mistakes: [
      { wrong: '友達[ともだち]を手紙[てがみ]を書[か]きます。', right: '友達[ともだち]に手紙[てがみ]を書[か]きます。', reason: 'Teman bukan objek yang ditulis — ia penerimanya. Satu kalimat tidak boleh punya dua を.' },
      { wrong: '先生[せんせい]を質問[しつもん]します。', right: '先生[せんせい]に質問[しつもん]します。', reason: 'Guru adalah pihak yang ditanya — penerima pertanyaan, bukan objek.' },
      { wrong: '学校[がっこう]に手紙[てがみ]を書[か]きます — untuk maksud “menulis surat kepada teman di sekolah”', right: '友達[ともだち]に手紙[てがみ]を書[か]きます。', reason: 'に menempel pada penerima (teman), bukan pada tempatnya berada. Tempat ditulis terpisah bila perlu.' }
    ] },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: { heading: 'Yang perlu diingat.', points: [
      'に menandai penerima: orang yang menerima tindakan.',
      'Penerima memakai に, objek memakai を — jangan tertukar.',
      'Bertanya penerima: だれに～？'
    ], production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kamu menulis surat kepada teman setiap hari.' } }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “kepada” untuk penerima dan membedakannya jelas dari objek: “menulis surat kepada teman”. Bahasa Jepang memakai に — partikel yang sama dengan waktu (G014) dan tujuan (G027). Yang membedakan bukan bentuknya, melainkan kata yang ditempelinya: orang berarti penerima.',
  meaning: 'Bayangkan surat yang berpindah tangan. を menandai suratnya — benda yang ditulis. に menandai tangannya — orang yang menerima. 友達[ともだち]に手紙[てがみ]を書[か]きます menempatkan keduanya sekaligus: suratnya ditulis, temannya menerima.\n\nKarena itu urutan baku kalimatnya adalah penerimaに – objekを – kata kerja. Membalik keduanya tidak mengubah arti secara fatal, tetapi urutan baku inilah yang dipakai dalam buku dan ujian: penerima dulu, objek sesudahnya.\n\nHati-hati: tidak semua に adalah penerima. 学校[がっこう]に行[い]きます memakai に untuk tempat tujuan (G027), dan 9時[じ]に memakai に untuk waktu (G014). Ketiganya memakai bentuk yang sama — yang membedakan adalah kata sebelum に: orang, tempat, atau waktu.',
  visual: { kind: 'focus', caption: 'に menunjuk tangan penerima: suratnya ditulis (を), temannya menerima (に).', items: [
    { label: 'PENERIMA', form: '友達[ともだち]に', description: 'orang yang menerima — selalu orang' },
    { label: 'OBJEK', form: '手紙[てがみ]を', description: 'benda yang menjadi sasaran' }
  ] },
  decisions: { steps: [
    'Tentukan kata kerjanya: menulis, bertanya, atau menelepon?',
    'Tanyakan “kepada siapa?” — itulah penerimanya.',
    'Taruh penerima sebelum kata kerja dengan に.',
    'Objeknya (surat, pertanyaan) memakai を — bukan に.'
  ], borderline: { situation: 'Kamu bertemu teman di sekolah. Teman adalah lawan bertemu, bukan penerima surat.', choice: '友達[ともだち]に会[あ]います。', reason: '会[あ]います juga memakai に untuk lawan bertemu. Bentuknya sama dengan penerima — tetapi di sini tidak ada objek を, karena “bertemu” tidak menulis atau memberi apa pun.' } },
  comparison: { title: 'Penerima atau objek', leftLabel: '友達[ともだち]に手紙[てがみ]を書[か]きます。', rightLabel: '手紙[てがみ]を書[か]きます。', rows: [
    { aspect: 'Informasi', left: 'Kepada siapa surat ditulis.', right: 'Hanya suratnya yang ditulis.' },
    { aspect: 'Partikel', left: 'に untuk penerima, を untuk objek.', right: 'を saja.' },
    { aspect: 'Dipakai saat', left: 'Penerimanya penting disebutkan.', right: 'Penerimanya sudah jelas dari konteks.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kebiasaanmu menulis surat.', ja: '毎日[まいにち]、母[はは]に手紙[てがみ]を書[か]きます。', translation: 'Setiap hari, saya menulis surat kepada ibu.', note: '母[はは]に penerima; 手紙[てがみ]を objek.' },
    { kind: 'dialogue', context: 'Teman menanyakan kepada siapa kamu menulis surat.', ja: 'A：だれに手紙[てがみ]を書[か]きますか。\nB：友達[ともだち]に書[か]きます。', translation: 'A: Kamu menulis surat kepada siapa?\nB: Saya menulis kepada teman.', note: 'だれに menanyakan penerima; jawabannya mengganti だれ dengan 友達[ともだち].' },
    { kind: 'reading', context: 'Kamu menulis tiga kebiasaan yang melibatkan orang lain.', ja: '母[はは]に電話[でんわ]をします。先生[せんせい]に質問[しつもん]します。友達[ともだち]に手紙[てがみ]を書[か]きます。', translation: 'Saya menelepon ibu. Bertanya kepada guru. Menulis surat kepada teman.', note: 'Tiga penerima yang berbeda, semuanya memakai に.' }
  ],
  production: { prompt: 'Katakan kamu menulis surat kepada teman setiap hari.', given: ['毎日[まいにち] — setiap hari', '友達[ともだち] — teman', '手紙[てがみ]を書[か]きます — menulis surat'], rubric: ['Penerima (teman) memakai に.', 'Objek (surat) memakai を.', '毎日[まいにち] berada di awal sebagai keterangan waktu.'], sample: '毎日[まいにち]、友達[ともだち]に手紙[てがみ]を書[か]きます。', translation: 'Setiap hari, saya menulis surat kepada teman.', note: 'Jangan memakai を untuk teman — satu kalimat tidak boleh punya dua を.' },
  questions: [
    { prompt: 'Kamu menulis surat kepada ibu. Lengkapi kalimatmu.', stem: '母[はは]＿＿手紙[てがみ]を書[か]きます。', options: ['を', 'に', 'で', 'へ'], answer: 1, feedback: ['を untuk objek (surat) sudah dipakai sekali; ibu bukan objek kedua.', 'Tepat. に menandai ibu sebagai penerima surat.', 'で menandai tempat kegiatan, bukan penerima.', 'へ menandai arah perpindahan, bukan penerima.'] },
    { prompt: 'Apa peran 友達[ともだち] dalam kalimat berikut?', stem: '友達[ともだち]に手紙[てがみ]を書[か]きます。', options: ['Objek yang ditulis.', 'Penerima surat.', 'Tempat menulis.', 'Pelaku yang menulis.'], answer: 1, feedback: ['Objeknya adalah 手紙[てがみ], bukan teman.', 'Tepat. に menandai teman sebagai penerima surat.', 'Tempat kegiatan memakai で (G022).', 'Pelakunya tidak disebut dalam kalimat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '友達[ともだち]を手紙[てがみ]を書[か]きます。', options: ['友達[ともだち]に手紙[てがみ]を書[か]きます。', '友達[ともだち]は手紙[てがみ]を書[か]きます。', '友達[ともだち]が手紙[てがみ]を書[か]きます。', '友達[ともだち]で手紙[てがみ]を書[か]きます。'], answer: 0, feedback: ['Tepat. Penerima memakai に; hanya objek yang memakai を.', 'は akan menjadikan teman topik — kalimatnya berarti “teman menulis surat”.', 'が akan menjadikan teman pelaku — kalimatnya berarti “teman yang menulis surat”.', 'で menandai tempat atau alat, bukan penerima.'] },
    { prompt: 'Lihat gambar: Ani sedang menelepon ibunya. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは母[はは]を電話[でんわ]をします。', 'アニさんは母[はは]に電話[でんわ]をします。', 'アニさんは母[はは]で電話[でんわ]をします。', 'アニさんは母[はは]へ電話[でんわ]をします。'], answer: 1, feedback: ['Dua を dalam satu kalimat salah; ibu bukan objek.', 'Tepat. に menandai ibu sebagai penerima telepon.', 'で menandai tempat atau alat, bukan penerima.', 'へ menandai arah perpindahan, bukan penerima telepon.'] }
  ],
  summary: ['に menandai penerima: orang yang menerima tindakan.', 'Penerima memakai に, objek memakai を — jangan tertukar.', 'Bertanya penerima: だれに～？']
};
