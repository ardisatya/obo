export default {
  id: 'G036',
  title: 'Menyatakan keberadaan makhluk hidup di suatu tempat dengan NにNがいます',
  heading: '“Di (tempat) ada (orang / hewan)...” — makhluk hidup di suatu tempat.',
  definition: 'Bahasa Indonesia menyebut tempat dengan “di”: “Di taman ada anjing.” Bahasa Jepang menaruh tempat di depan dengan に, lalu menyatakan keberadaannya: 公園[こうえん]に犬[いぬ]がいます. Tempat dulu, baru yang ada — dan yang ada harus makhluk hidup.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '公園[こうえん]に', label: 'TEMPAT ＋ に', note: 'Tempat keberadaan ditandai に.' },
      { form: '犬[いぬ]が', label: 'YANG ADA ＋ が', note: 'Orang atau hewan yang ada di tempat itu.' },
      { form: 'います', label: 'ADA — MAKHLUK HIDUP', note: 'Keberadaan khusus orang dan hewan (G034).' }
    ],
    caption: '公園[こうえん]に犬[いぬ]がいます。— “Di taman ada anjing.” Tempat dengan に, yang hidup dengan います.',
    example: { ja: '学校[がっこう]に先生[せんせい]がいます。', translation: 'Di sekolah ada guru. Tempat dulu, baru orangnya.' }
  },
  verbPages: {
    formation: {
      heading: 'Tempat ＋ に, lalu N ＋ が ＋ います.', pattern: 'Tempat ＋ に ＋ N ＋ が ＋ います',
      groups: [
        { group: 'Orang di sekolah', verb: '先生[せんせい]', stem: '学校[がっこう]に先生[せんせい]が', result: '学校[がっこう]に先生[せんせい]がいます' },
        { group: 'Hewan di taman', verb: '犬[いぬ]', stem: '公園[こうえん]に犬[いぬ]が', result: '公園[こうえん]に犬[いぬ]がいます' },
        { group: 'Hewan di rumah', verb: '猫[ねこ]', stem: '家[いえ]に猫[ねこ]が', result: '家[いえ]に猫[ねこ]がいます' }
      ],
      variants: [
        { use: 'Pernyataan', ja: '家[いえ]に猫[ねこ]がいます。', translation: 'Di rumah ada kucing.' },
        { use: 'Pertanyaan', ja: '公園[こうえん]に犬[いぬ]がいますか。', translation: 'Apakah di taman ada anjing?' },
        { use: 'Negatif', ja: '部屋[へや]に友達[ともだち]がいません。', translation: 'Di kamar tidak ada teman.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai で untuk tempat keberadaan — 公園[こうえん]で犬[いぬ]がいます salah, yang benar memakai に. で dipakai untuk tempat kegiatan (G022), sedangkan に dipakai untuk tempat sesuatu berada. Jangan juga memakai あります untuk orang atau hewan (G037 untuk benda).'
    },
    examples: {
      heading: 'Tiga situasi keberadaan di tempat.',
      sentence: { label: '1 · Kalimat tunggal — di taman', ja: '公園[こうえん]に犬[いぬ]がいます。', translation: 'Di taman ada anjing.' },
      dialogue: {
        label: '2 · Dialog — mencari guru',
        turns: [
          { ja: 'A：先生[せんせい]はどこにいますか。', translation: 'Guru ada di mana?' },
          { ja: 'B：学校[がっこう]にいます。', translation: '(Beliau) ada di sekolah.' }
        ],
        note: 'Bertanya tempat keberadaan memakai どこにいますか — どこ (di mana) ikut ditandai に.'
      },
      reading: { label: '3 · Bacaan singkat — sekolah saya', ja: '学校[がっこう]に先生[せんせい]がいます。友達[ともだち]もいます。図書館[としょかん]に学生[がくせい]がいます。', translation: 'Di sekolah ada guru. Ada juga teman. Di perpustakaan ada pelajar.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan tempatnya — di mana sesuatu berada?',
        'Tandai tempat itu dengan に.',
        'Tentukan yang ada — orang atau hewan? Kalau ya, pilih います.',
        'Tandai yang ada dengan が: Tempat ＋ に ＋ N ＋ が ＋ います.'
      ],
      borderlineTitle: 'Kasus batas: berada di tempat vs berkegiatan di tempat',
      borderline: '図書館[としょかん]に友達[ともだち]がいます berarti temanmu berada di perpustakaan — hanya keberadaannya yang dinyatakan. Kalau temanmu sedang belajar di sana, tempat kegiatannya memakai で (G022): 図書館[としょかん]で勉強[べんきょう]します. Uji cepatnya: hanya “ada” → に; ada kegiatan → で.'
    },
    comparison: {
      heading: 'NにNがいます vs NにNがあります — hidup vs benda di tempat.', leftLabel: '～に～がいます', rightLabel: '～に～があります (G037)',
      rows: [
        { aspect: 'Yang ada', left: 'Orang dan hewan', right: 'Benda dan hal tak hidup' },
        { aspect: 'Contoh', left: '公園[こうえん]に犬[いぬ]がいます。', right: '公園[こうえん]に車[くるま]があります。' },
        { aspect: 'Tanpa tempat', left: '犬[いぬ]がいます。(G034)', right: '車[くるま]があります。(G035)' }
      ],
      note: 'Tempatnya sama-sama memakai に; yang membedakan hanya kata kerja keberadaannya. Tanpa tempat, polanya kembali ke G034 (います) dan G035 (あります).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '公園[こうえん]で犬[いぬ]がいます。', right: '公園[こうえん]に犬[いぬ]がいます。', reason: 'Tempat keberadaan memakai に. で dipakai untuk tempat kegiatan (G022), bukan tempat berada.' },
        { wrong: '公園[こうえん]に車[くるま]がいます。', right: '公園[こうえん]に車[くるま]があります。', reason: 'Mobil adalah benda — di tempat mana pun, bendanya memakai あります (G037).' },
        { wrong: '公園[こうえん]犬[いぬ]がいます。', right: '公園[こうえん]に犬[いぬ]がいます。', reason: 'Tempat harus ditandai に. Tanpa に, hubungan taman dan anjing tidak ditandai.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Tempat keberadaan memakai に: Tempat ＋ に ＋ N ＋ が ＋ います.',
        'Yang ada makhluk hidup → います; benda → あります (G037).',
        'Hanya “ada” → に; ada kegiatan → で (G022).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa di taman ada anjing dan di rumah ada kucing.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “di” untuk tempat berada dan tempat berkegiatan: “Ada anjing di taman” dan “Saya belajar di perpustakaan.” Bahasa Jepang membedakannya: tempat sesuatu berada memakai に, sedangkan tempat melakukan kegiatan memakai で (G022). Jadi sebelum memilih, tanyakan: di tempat itu sesuatu hanya berada, atau ada kegiatan?',
  meaning: 'Pola ini menambahkan tempat pada keberadaan makhluk hidup. 公園[こうえん]に犬[いぬ]がいます berarti di taman ada anjing — taman ditandai に, anjing ditandai が, dan います menyatakan ia makhluk hidup. Urutannya tetap: tempat dulu, baru yang ada.\n\nに di sini adalah に tempat keberadaan, berbeda dengan に waktu (G014, U03) dan に tujuan (G027, U05). Bentuknya sama, perannya berbeda: di sini に menjawab “di mana (sesuatu) ada?” Bertanya tempat keberadaan memakai どこにいますか, dan jawabannya mengganti どこ dengan nama tempatnya.\n\nJangan tertukar dengan で. 図書館[としょかん]に友達[ともだち]がいます hanya menyatakan temanmu berada di perpustakaan, sedangkan 図書館[としょかん]で勉強[べんきょう]します menyatakan kegiatan belajar di sana. Kalau kalimatnya tidak punya kata kerja kegiatan, hanya keberadaan — pakai に.',
  visual: { kind: 'formation', caption: 'Tempat dulu dengan に, baru yang hidup dengan います.', items: [
    { label: 'Tempat', form: '公園[こうえん]に', description: 'Di mana — ditandai に.' },
    { label: 'Yang ada', form: '犬[いぬ]が', description: 'Orang atau hewan — ditandai が.' },
    { label: 'Keberadaan', form: 'います', description: '“Ada” khusus makhluk hidup.' }
  ] },
  decisions: { steps: [
    'Tentukan tempatnya — di mana sesuatu berada?',
    'Tandai tempat itu dengan に.',
    'Tentukan yang ada — orang atau hewan? Kalau ya, pilih います.',
    'Tandai yang ada dengan が.'
  ], borderline: { situation: 'Temanmu berada di perpustakaan, dan ia sedang belajar di sana. Kamu ingin mengatakan ia berada di sana.', choice: '図書館[としょかん]に友達[ともだち]がいます。', reason: 'Kalimat ini hanya menyatakan keberadaan temanmu di perpustakaan, jadi tempatnya memakai に. Kalau kamu ingin menekankan kegiatannya belajar, kalimatnya berubah menjadi 図書館[としょかん]で勉強[べんきょう]します dengan で (G022).' } },
  comparison: { title: 'Di tempat itu ada yang hidup atau ada benda', leftLabel: '公園[こうえん]に犬[いぬ]がいます。', rightLabel: '公園[こうえん]に車[くるま]があります。', rows: [
    { aspect: 'Yang ada', left: 'Anjing — makhluk hidup.', right: 'Mobil — benda.' },
    { aspect: 'Kata kerja', left: 'います.', right: 'あります.' },
    { aspect: 'Tempat', left: '公園[こうえん]に — sama.', right: '公園[こうえん]に — sama.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu memberi tahu teman bahwa di taman ada anjing.', ja: '公園[こうえん]に犬[いぬ]がいます。', translation: 'Di taman ada anjing.', note: '公園[こうえん]に menandai tempat; 犬[いぬ]が menandai yang ada.' },
    { kind: 'dialogue', context: 'Kamu menanyakan di mana guru berada.', ja: 'A：先生[せんせい]はどこにいますか。\nB：学校[がっこう]にいます。', translation: 'A: Guru ada di mana?\nB: (Beliau) ada di sekolah.', note: 'どこにいますか menanyakan tempat keberadaan; jawabannya mengganti どこ dengan 学校[がっこう].' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang sekolahmu.', ja: '学校[がっこう]に先生[せんせい]がいます。友達[ともだち]もいます。図書館[としょかん]に学生[がくせい]がいます。', translation: 'Di sekolah ada guru. Ada juga teman. Di perpustakaan ada pelajar.', note: 'Dua tempat berbeda, tiga makhluk hidup — semuanya memakai に dan います.' }
  ],
  production: { prompt: 'Katakan bahwa di taman ada anjing dan di rumah ada kucing.', given: ['公園[こうえん] — taman', '犬[いぬ] — anjing', '家[いえ] — rumah', '猫[ねこ] — kucing'], rubric: ['Kedua tempat ditandai に.', 'Anjing dan kucing memakai います.', 'Masing-masing ditandai が.'], sample: '公園[こうえん]に犬[いぬ]がいます。家[いえ]に猫[ねこ]がいます。', translation: 'Di taman ada anjing. Di rumah ada kucing.', note: 'Dua tempat, dua kalimat — jangan menggabungkannya menjadi satu kalimat dengan dua に.' },
  questions: [
    { prompt: 'Di taman ada seekor anjing. Lengkapi kalimatmu.', stem: '公園[こうえん]＿＿犬[いぬ]がいます。', options: ['に', 'で', 'へ', 'を'], answer: 0, feedback: ['Tepat. Tempat keberadaan memakai に.', 'で dipakai untuk tempat kegiatan (G022), bukan tempat berada.', 'へ menandai arah perpindahan; anjing di sini hanya berada, bukan pergi ke taman.', 'を menandai objek; taman bukan objek dari います.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '学校[がっこう]に先生[せんせい]がいます。', options: ['Di sekolah ada guru.', 'Guru sedang mengajar di sekolah.', 'Guru pergi ke sekolah.', 'Di sekolah ada sebuah mobil.'], answer: 0, feedback: ['Tepat. Kalimat ini hanya menyatakan keberadaan guru di sekolah.', 'Tidak ada kata kerja mengajar pada kalimat ini — hanya keberadaan yang dinyatakan.', 'Tidak ada kata kerja pergi pada kalimat ini.', 'Mobil adalah benda dan memakai あります (G037); kalimat ini tentang guru.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '公園[こうえん]で犬[いぬ]がいます。', options: ['公園[こうえん]に犬[いぬ]がいます。', '公園[こうえん]で犬[いぬ]があります。', '公園[こうえん]に犬[いぬ]があります。', '公園[こうえん]犬[いぬ]がいます。'], answer: 0, feedback: ['Tepat. Tempat keberadaan memakai に, dan anjing memakai います.', 'Kalimat ini masih salah dua hal: で untuk tempat berada dan あります untuk hewan.', 'Tempatnya sudah benar, tetapi anjing adalah makhluk hidup — pakai います, bukan あります.', 'Tempat tanpa に tidak ditandai; kalimatnya tidak lengkap.'] },
    { prompt: 'Lihat gambar: Di rumah ada seekor kucing. Pilih kalimat yang sesuai.', stem: '', options: ['家[いえ]に猫[ねこ]があります。', '家[いえ]で猫[ねこ]がいます。', '家[いえ]に猫[ねこ]がいます。', '家[いえ]に猫[ねこ]がいません。'], answer: 2, feedback: ['あります untuk benda; kucing adalah makhluk hidup.', 'で dipakai untuk tempat kegiatan; keberadaan memakai に.', 'Tepat. Kucing di rumah: tempat dengan に, kucing dengan がいます.', 'Kalimat ini menyatakan tidak ada kucing — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '犬[いぬ]がいます。', to: '公園[こうえん]に → 公園[こうえん]に犬[いぬ]がいます。', note: 'Tambahkan tempat dengan に di depan pola keberadaan G034.' }], rows: [
    { base: '猫[ねこ]がいます。', formed: '家[いえ]に猫[ねこ]がいます。', note: 'Di rumah ada kucing.' },
    { base: '先生[せんせい]がいます。', formed: '学校[がっこう]に先生[せんせい]がいます。', note: 'Di sekolah ada guru.' },
    { base: '友達[ともだち]がいます。', formed: '部屋[へや]に友達[ともだち]がいます。', note: 'Di kamar ada teman.' },
    { base: '犬[いぬ]がいます。', formed: '公園[こうえん]に犬[いぬ]がいます。', note: 'Di taman ada anjing.' }
  ], note: 'Tempat keberadaan memakai に, bukan で. Yang ada harus makhluk hidup — benda memakai G037.' },
  mistakes: [
    { wrong: '公園[こうえん]で犬[いぬ]がいます。', right: '公園[こうえん]に犬[いぬ]がいます。', reason: 'Tempat keberadaan memakai に. で dipakai untuk tempat kegiatan (G022).' },
    { wrong: '公園[こうえん]に車[くるま]がいます。', right: '公園[こうえん]に車[くるま]があります。', reason: 'Mobil adalah benda — bendanya memakai あります (G037).' },
    { wrong: '公園[こうえん]犬[いぬ]がいます。', right: '公園[こうえん]に犬[いぬ]がいます。', reason: 'Tempat harus ditandai に; tanpa に kalimatnya tidak lengkap.' }
  ]
};
