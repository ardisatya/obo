export default {
  id: 'G034',
  title: 'Menyatakan keberadaan makhluk hidup dengan Nがいます',
  heading: '“Ada (orang / hewan)...” — keberadaan makhluk hidup.',
  definition: 'Bahasa Indonesia memakai satu kata “ada” untuk semua: “Ada kucing” dan “Ada buku.” Bahasa Jepang membedakannya: makhluk hidup yang bisa bergerak sendiri — orang dan hewan — memakai います, sedangkan benda memakai あります (G035).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '犬[いぬ]', label: 'KATA BENDA HIDUP', note: 'Orang atau hewan yang keberadaannya dinyatakan.' },
      { form: 'が', label: 'PENANDA SUBJEK', note: 'が menandai siapa yang ada (G033).' },
      { form: 'います', label: 'ADA — MAKHLUK HIDUP', note: 'Kata kerja keberadaan khusus untuk orang dan hewan.' }
    ],
    caption: '犬[いぬ]がいます。— “Ada anjing.” Kalau yang ada bisa bergerak sendiri, pakai います.',
    example: { ja: '先生[せんせい]がいます。', translation: 'Ada guru. Keberadaan orang, tanpa menyebut tempat.' }
  },
  verbPages: {
    formation: {
      heading: 'Kata benda hidup ＋ が ＋ います.', pattern: 'N ＋ が ＋ います',
      groups: [
        { group: 'Orang', verb: '先生[せんせい]', stem: '先生[せんせい]が', result: '先生[せんせい]がいます' },
        { group: 'Keluarga', verb: '妹[いもうと]', stem: '妹[いもうと]が', result: '妹[いもうと]がいます' },
        { group: 'Hewan', verb: '犬[いぬ]', stem: '犬[いぬ]が', result: '犬[いぬ]がいます' }
      ],
      variants: [
        { use: 'Pernyataan', ja: '友達[ともだち]がいます。', translation: 'Ada teman. / Saya punya teman.' },
        { use: 'Pertanyaan', ja: '兄弟[きょうだい]がいますか。', translation: 'Apakah kamu punya saudara?' },
        { use: 'Negatif', ja: '犬[いぬ]がいません。', translation: 'Tidak ada anjing.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai います untuk benda — 本[ほん]がいます salah, yang benar 本[ほん]があります (G035). Jangan juga menghilangkan が: 犬[いぬ]います tidak lengkap.'
    },
    examples: {
      heading: 'Tiga situasi keberadaan.',
      sentence: { label: '1 · Kalimat tunggal — hewan peliharaan', ja: '私[わたし]は犬[いぬ]がいます。', translation: 'Saya punya anjing. (Secara harfiah: anjing ada [pada saya].)' },
      dialogue: {
        label: '2 · Dialog — bertanya tentang keluarga',
        turns: [
          { ja: 'A：兄弟[きょうだい]がいますか。', translation: 'Apakah kamu punya saudara?' },
          { ja: 'B：はい、妹[いもうと]がいます。', translation: 'Ya, saya punya adik perempuan.' }
        ],
        note: 'Pertanyaan “punya...?” dalam bahasa Jepang memakai pola keberadaan: ～がいますか.'
      },
      reading: { label: '3 · Bacaan singkat — keluarga saya', ja: '私[わたし]の家族[かぞく]は4人[にん]です。父[ちち]と母[はは]と妹[いもうと]がいます。犬[いぬ]もいます。', translation: 'Keluarga saya 4 orang. Ada ayah, ibu, dan adik perempuan. Ada juga anjing.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan siapa atau apa yang ada — orang atau hewan?',
        'Kalau orang atau hewan, pilih います (bukan あります).',
        'Tandai dengan が: N ＋ が ＋ います.',
        'Untuk meniadakan, pakai いません: N ＋ が ＋ いません.'
      ],
      borderlineTitle: 'Kasus batas: ikan — hidup atau makanan?',
      borderline: 'Ikan yang berenang di akuarium adalah makhluk hidup: 水族館[すいぞくかん]に魚[さかな]がいます. Tetapi ikan yang sudah menjadi hidangan di atas meja adalah benda: 魚[さかな]があります. Bukan jenis bendanya yang menentukan, melainkan keadaannya — masih hidup dan bergerak, atau sudah menjadi barang.'
    },
    comparison: {
      heading: 'います vs あります — hidup vs benda.', leftLabel: '～がいます', rightLabel: '～があります (G035)',
      rows: [
        { aspect: 'Untuk', left: 'Orang dan hewan', right: 'Benda dan tumbuhan' },
        { aspect: 'Contoh', left: '犬[いぬ]がいます。', right: '本[ほん]があります。' },
        { aspect: 'Makna “punya”', left: '私[わたし]は友達[ともだち]がいます。', right: '私[わたし]は車[くるま]があります。' }
      ],
      note: 'Keduanya sama-sama berarti “ada” dan sama-sama bisa berarti “punya”. Bedanya hanya pada jenis yang ada. Kalau tempatnya disebut, polanya menjadi NにNがいます (G036) dan NにNがあります (G037).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '本[ほん]がいます。', right: '本[ほん]があります。', reason: 'Buku adalah benda — keberadaannya memakai あります, bukan います.' },
        { wrong: '犬[いぬ]います。', right: '犬[いぬ]がいます。', reason: 'Yang ada harus ditandai が. Tanpa が, kalimatnya tidak lengkap.' },
        { wrong: '私[わたし]は犬[いぬ]です。', right: '私[わたし]は犬[いぬ]がいます。', reason: '“Saya anjing” dan “saya punya anjing” berbeda. Keberadaan memakai がいます, bukan です.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'います hanya untuk orang dan hewan: N ＋ が ＋ います.',
        'Benda memakai あります (G035) — jangan tertukar.',
        'います juga berarti “punya” untuk orang dan hewan.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa kamu punya adik perempuan dan seekor kucing.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “ada” dan “punya” untuk semua hal: “Ada kucing”, “Ada buku”, “Saya punya teman”, “Saya punya mobil.” Bahasa Jepang memisahkan berdasarkan jenisnya: yang hidup memakai います, yang benda memakai あります. Jadi sebelum memilih kata, tanyakan dulu: yang ada ini makhluk hidup atau benda?',
  meaning: 'います menyatakan keberadaan makhluk hidup — orang dan hewan yang bisa bergerak sendiri. 犬[いぬ]がいます berarti ada anjing; 友達[ともだち]がいます berarti ada teman. Polanya selalu kata benda ＋ が ＋ います, dan が menandai siapa yang ada.\n\nPola yang sama juga dipakai untuk menyatakan kepemilikan atas makhluk hidup. 私[わたし]は犬[いぬ]がいます secara harfiah berarti “anjing ada (pada saya)”, tetapi diterjemahkan “Saya punya anjing.” Begitu pula 兄弟[きょうだい]がいますか menanyakan “Apakah kamu punya saudara?” — pertanyaan tentang kepemilikan yang memakai mesin keberadaan.\n\nBatasnya jelas: います tidak pernah dipakai untuk benda. Buku, mobil, meja, dan rumah memakai あります (G035). Pengecualian yang perlu diingat adalah keadaan, bukan jenisnya: ikan hidup di akuarium memakai います, tetapi ikan sebagai hidangan memakai あります. Kalau ragu, tanyakan apakah hal itu masih hidup dan bisa bergerak sendiri.',
  visual: { kind: 'formation', caption: 'Yang ada bisa bergerak sendiri? Pakai います — bukan あります.', items: [
    { label: 'Yang ada', form: '犬[いぬ]', description: 'Orang atau hewan — makhluk hidup.' },
    { label: 'Penanda', form: 'が', description: 'Menandai siapa yang ada.' },
    { label: 'Keberadaan', form: 'います', description: '“Ada” khusus makhluk hidup.' }
  ] },
  decisions: { steps: [
    'Tentukan siapa atau apa yang ada — orang atau hewan?',
    'Kalau orang atau hewan, pilih います (bukan あります).',
    'Tandai dengan が: N ＋ が ＋ います.',
    'Untuk meniadakan, pakai いません.'
  ], borderline: { situation: 'Kamu melihat ikan berenang di akuarium dan ikan bakar di atas meja makan.', choice: '水族館[すいぞくかん]に魚[さかな]がいます。魚[さかな]があります。', reason: 'Ikan di akuarium masih hidup dan bergerak — pakai います. Ikan di atas meja sudah menjadi hidangan, yaitu benda — pakai あります. Jenisnya sama, keadaannya yang berbeda.' } },
  comparison: { title: 'Ada yang hidup atau ada benda', leftLabel: '犬[いぬ]がいます。', rightLabel: '本[ほん]があります。', rows: [
    { aspect: 'Yang ada', left: 'Anjing — makhluk hidup.', right: 'Buku — benda.' },
    { aspect: 'Kata kerja', left: 'います.', right: 'あります.' },
    { aspect: 'Arti “punya”', left: '私[わたし]は犬[いぬ]がいます。', right: '私[わたし]は本[ほん]があります。' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan hewan peliharaanmu kepada teman.', ja: '私[わたし]は犬[いぬ]がいます。', translation: 'Saya punya anjing.', note: 'が menandai anjing sebagai yang ada; います menunjukkan ia makhluk hidup.' },
    { kind: 'dialogue', context: 'Teman menanyakan apakah kamu punya saudara.', ja: 'A：兄弟[きょうだい]がいますか。\nB：はい、妹[いもうと]がいます。', translation: 'A: Apakah kamu punya saudara?\nB: Ya, saya punya adik perempuan.', note: 'Pertanyaan “punya...?” memakai pola keberadaan ～がいますか.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang keluargamu.', ja: '私[わたし]の家族[かぞく]は4人[にん]です。父[ちち]と母[はは]と妹[いもうと]がいます。犬[いぬ]もいます。', translation: 'Keluarga saya 4 orang. Ada ayah, ibu, dan adik perempuan. Ada juga anjing.', note: 'Semua yang disebut adalah makhluk hidup — semuanya memakai います.' }
  ],
  production: { prompt: 'Katakan bahwa kamu punya adik perempuan dan seekor kucing.', given: ['妹[いもうと] — adik perempuan', '猫[ねこ] — kucing', 'います — ada (makhluk hidup)'], rubric: ['Kedua makhluk hidup memakai います.', 'Masing-masing ditandai が.', 'Tidak ada あります untuk orang atau hewan.'], sample: '妹[いもうと]がいます。猫[ねこ]もいます。', translation: 'Saya punya adik perempuan. Ada juga kucing.', note: 'も pada kalimat kedua berarti “juga” — kucing ditambahkan ke daftar yang ada.' },
  questions: [
    { prompt: 'Kamu punya seekor anjing. Lengkapi kalimatmu.', stem: '私[わたし]は犬[いぬ]＿＿。', options: ['がいます', 'があります', 'です', 'がありません'], answer: 0, feedback: ['Tepat. Anjing makhluk hidup — keberadaannya memakai がいます.', 'あります untuk benda; anjing bukan benda.', 'です menyatakan identitas (“saya anjing”), bukan kepemilikan.', 'Kalimat ini menyatakan tidak ada anjing — berlawanan dengan konteks.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '友達[ともだち]がいます。', options: ['Ada teman. / Pembicara punya teman.', 'Ada buku di atas meja.', 'Pembicara adalah teman seseorang.', 'Pembicara sedang bersama teman di taman.'], answer: 0, feedback: ['Tepat. 友達[ともだち]がいます menyatakan ada teman, bisa berarti “punya teman”.', 'Buku adalah benda dan memakai あります; kalimat ini tentang teman.', 'です yang menyatakan identitas tidak ada pada kalimat ini.', 'Tidak ada keterangan tempat pada kalimat ini; hanya keberadaan teman yang dinyatakan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '本[ほん]がいます。', options: ['本[ほん]があります。', '本[ほん]がいます。', '本[ほん]です。', '本[ほん]がいません。'], answer: 0, feedback: ['Tepat. Buku adalah benda — keberadaannya memakai あります.', 'Kalimat ini salah: います hanya untuk makhluk hidup.', 'Kalimat ini menyatakan “(ini) buku”, bukan “ada buku”.', 'Kalimat ini menyatakan tidak ada buku — maknanya berlawanan dan kata kerjanya tetap salah untuk benda.'] },
    { prompt: 'Lihat gambar: Ani punya seekor kucing. Pilih kalimat yang sesuai.', stem: '', options: ['アニさんは猫[ねこ]があります。', 'アニさんは猫[ねこ]がいます。', 'アニさんは猫[ねこ]です。', 'アニさんは猫[ねこ]がいません。'], answer: 1, feedback: ['あります untuk benda; kucing adalah makhluk hidup.', 'Tepat. Kucing adalah makhluk hidup — keberadaannya memakai がいます.', 'です menyatakan identitas, bukan keberadaan.', 'Kalimat ini menyatakan tidak ada kucing — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '犬[いぬ]', to: '犬[いぬ] → 犬[いぬ]がいます。', note: 'Tambahkan が setelah kata benda hidup, lalu tutup dengan います.' }], rows: [
    { base: '友達[ともだち]', formed: '友達[ともだち]がいます。', note: 'Ada teman.' },
    { base: '猫[ねこ]', formed: '猫[ねこ]がいます。', note: 'Ada kucing.' },
    { base: '先生[せんせい]', formed: '先生[せんせい]がいます。', note: 'Ada guru.' },
    { base: '子[こ]ども', formed: '子[こ]どもがいます。', note: 'Ada anak.' }
  ], note: 'います hanya untuk orang dan hewan. Benda memakai あります (G035).' },
  mistakes: [
    { wrong: '本[ほん]がいます。', right: '本[ほん]があります。', reason: 'Buku adalah benda — keberadaannya memakai あります, bukan います.' },
    { wrong: '犬[いぬ]います。', right: '犬[いぬ]がいます。', reason: 'Yang ada harus ditandai が; tanpa が kalimatnya tidak lengkap.' },
    { wrong: '私[わたし]は犬[いぬ]です。', right: '私[わたし]は犬[いぬ]がいます。', reason: '“Saya anjing” dan “saya punya anjing” berbeda. Keberadaan memakai がいます.' }
  ]
};
