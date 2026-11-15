export default {
  id: 'G035',
  title: 'Menyatakan keberadaan benda dengan Nがあります',
  heading: '“Ada (benda)...” — keberadaan benda dan hal yang tidak hidup.',
  definition: 'Bahasa Indonesia memakai satu kata “ada” untuk semua: “Ada kucing” dan “Ada buku.” Bahasa Jepang membedakannya: benda, tumbuhan, dan hal yang tidak bergerak sendiri memakai あります, sedangkan orang dan hewan memakai います (G034).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '本[ほん]', label: 'KATA BENDA TAK HIDUP', note: 'Benda, tumbuhan, atau hal yang keberadaannya dinyatakan.' },
      { form: 'が', label: 'PENANDA SUBJEK', note: 'が menandai apa yang ada (G033).' },
      { form: 'あります', label: 'ADA — BENDA', note: 'Kata kerja keberadaan khusus untuk benda.' }
    ],
    caption: '本[ほん]があります。— “Ada buku.” Kalau yang ada tidak bisa bergerak sendiri, pakai あります.',
    example: { ja: '車[くるま]があります。', translation: 'Ada mobil. Keberadaan benda, tanpa menyebut tempat.' }
  },
  verbPages: {
    formation: {
      heading: 'Kata benda ＋ が ＋ あります.', pattern: 'N ＋ が ＋ あります',
      groups: [
        { group: 'Benda', verb: '本[ほん]', stem: '本[ほん]が', result: '本[ほん]があります' },
        { group: 'Kendaraan', verb: '車[くるま]', stem: '車[くるま]が', result: '車[くるま]があります' },
        { group: 'Hal tak berwujud', verb: '時間[じかん]', stem: '時間[じかん]が', result: '時間[じかん]があります' }
      ],
      variants: [
        { use: 'Pernyataan', ja: '机[つくえ]があります。', translation: 'Ada meja.' },
        { use: 'Pertanyaan', ja: '時間[じかん]がありますか。', translation: 'Apakah kamu punya waktu?' },
        { use: 'Negatif', ja: 'お金[かね]がありません。', translation: 'Tidak ada uang. / Saya tidak punya uang.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai あります untuk orang atau hewan — 犬[いぬ]があります salah, yang benar 犬[いぬ]がいます (G034). Jangan juga menghilangkan が: 本[ほん]あります tidak lengkap.'
    },
    examples: {
      heading: 'Tiga situasi keberadaan.',
      sentence: { label: '1 · Kalimat tunggal — benda di sekitar', ja: '私[わたし]は車[くるま]があります。', translation: 'Saya punya mobil. (Secara harfiah: mobil ada [pada saya].)' },
      dialogue: {
        label: '2 · Dialog — bertanya tentang waktu',
        turns: [
          { ja: 'A：時間[じかん]がありますか。', translation: 'Apakah kamu punya waktu?' },
          { ja: 'B：はい、時間[じかん]があります。', translation: 'Ya, saya punya waktu.' }
        ],
        note: 'あります juga dipakai untuk hal yang tidak berwujud seperti waktu dan rencana: 時間[じかん]があります, 予定[よてい]があります.'
      },
      reading: { label: '3 · Bacaan singkat — kamar saya', ja: '机[つくえ]があります。本[ほん]があります。テレビもあります。', translation: 'Ada meja. Ada buku. Ada juga televisi.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan apa yang ada — benda atau hal tak hidup?',
        'Kalau benda atau hal tak hidup, pilih あります (bukan います).',
        'Tandai dengan が: N ＋ が ＋ あります.',
        'Untuk meniadakan, pakai ありません: N ＋ が ＋ ありません.'
      ],
      borderlineTitle: 'Kasus batas: ikan sebagai makanan',
      borderline: 'Ikan yang berenang di akuarium adalah makhluk hidup: 魚[さかな]がいます (G034). Tetapi ikan bakar di atas meja sudah menjadi hidangan, yaitu benda: 魚[さかな]があります. Bukan jenisnya yang menentukan, melainkan keadaannya — masih hidup dan bergerak, atau sudah menjadi barang.'
    },
    comparison: {
      heading: 'あります vs います — benda vs hidup.', leftLabel: '～があります', rightLabel: '～がいます (G034)',
      rows: [
        { aspect: 'Untuk', left: 'Benda, tumbuhan, hal tak hidup', right: 'Orang dan hewan' },
        { aspect: 'Contoh', left: '本[ほん]があります。', right: '犬[いぬ]がいます。' },
        { aspect: 'Makna “punya”', left: '私[わたし]は車[くるま]があります。', right: '私[わたし]は犬[いぬ]がいます。' }
      ],
      note: 'Keduanya sama-sama berarti “ada” dan sama-sama bisa berarti “punya”. Bedanya hanya pada jenis yang ada. Kalau tempatnya disebut, polanya menjadi NにNがあります (G037) dan NにNがいます (G036).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '犬[いぬ]があります。', right: '犬[いぬ]がいます。', reason: 'Anjing adalah makhluk hidup — keberadaannya memakai います, bukan あります.' },
        { wrong: '本[ほん]あります。', right: '本[ほん]があります。', reason: 'Yang ada harus ditandai が. Tanpa が, kalimatnya tidak lengkap.' },
        { wrong: '私[わたし]は車[くるま]です。', right: '私[わたし]は車[くるま]があります。', reason: '“Saya mobil” dan “saya punya mobil” berbeda. Kepemilikan benda memakai があります, bukan です.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'あります hanya untuk benda dan hal tak hidup: N ＋ が ＋ あります.',
        'Orang dan hewan memakai います (G034) — jangan tertukar.',
        'あります juga berarti “punya” untuk benda, waktu, dan rencana.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa kamu punya meja dan buku.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “ada” dan “punya” untuk semua hal: “Ada buku”, “Ada kucing”, “Saya punya mobil”, “Saya punya waktu.” Bahasa Jepang memisahkan berdasarkan jenisnya: yang benda memakai あります, yang hidup memakai います. Jadi sebelum memilih kata, tanyakan dulu: yang ada ini benda atau makhluk hidup?',
  meaning: 'あります menyatakan keberadaan benda dan hal yang tidak bergerak sendiri: buku, meja, mobil, televisi, bahkan hal yang tidak berwujud seperti waktu dan rencana. 本[ほん]があります berarti ada buku; 時間[じかん]があります berarti ada waktu. Polanya selalu kata benda ＋ が ＋ あります, dan が menandai apa yang ada.\n\nPola yang sama juga dipakai untuk menyatakan kepemilikan atas benda. 私[わたし]は車[くるま]があります secara harfiah berarti “mobil ada (pada saya)”, tetapi diterjemahkan “Saya punya mobil.” Begitu pula 予定[よてい]があります berarti “saya punya rencana” — hal yang tidak berwujud pun memakai あります, karena ia bukan makhluk hidup.\n\nBatasnya jelas: あります tidak pernah dipakai untuk orang atau hewan. Anak, guru, anjing, dan kucing memakai います (G034). Pengecualian yang perlu diingat adalah keadaan, bukan jenisnya: ikan hidup memakai います, tetapi ikan sebagai hidangan memakai あります. Kalau ragu, tanyakan apakah hal itu masih hidup dan bisa bergerak sendiri.',
  visual: { kind: 'formation', caption: 'Yang ada tidak bisa bergerak sendiri? Pakai あります — bukan います.', items: [
    { label: 'Yang ada', form: '本[ほん]', description: 'Benda atau hal tak hidup.' },
    { label: 'Penanda', form: 'が', description: 'Menandai apa yang ada.' },
    { label: 'Keberadaan', form: 'あります', description: '“Ada” khusus benda.' }
  ] },
  decisions: { steps: [
    'Tentukan apa yang ada — benda atau hal tak hidup?',
    'Kalau benda atau hal tak hidup, pilih あります (bukan います).',
    'Tandai dengan が: N ＋ が ＋ あります.',
    'Untuk meniadakan, pakai ありません.'
  ], borderline: { situation: 'Di atas meja makan ada ikan bakar, dan di akuarium ada ikan yang berenang.', choice: '魚[さかな]があります。魚[さかな]がいます。', reason: 'Ikan bakar di atas meja sudah menjadi hidangan, yaitu benda — pakai あります. Ikan di akuarium masih hidup dan bergerak — pakai います (G034). Jenisnya sama, keadaannya yang berbeda.' } },
  comparison: { title: 'Ada benda atau ada yang hidup', leftLabel: '本[ほん]があります。', rightLabel: '犬[いぬ]がいます。', rows: [
    { aspect: 'Yang ada', left: 'Buku — benda.', right: 'Anjing — makhluk hidup.' },
    { aspect: 'Kata kerja', left: 'あります.', right: 'います.' },
    { aspect: 'Arti “punya”', left: '私[わたし]は本[ほん]があります。', right: '私[わたし]は犬[いぬ]がいます。' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan barang yang kamu punya kepada teman.', ja: '私[わたし]は車[くるま]があります。', translation: 'Saya punya mobil.', note: 'が menandai mobil sebagai yang ada; あります menunjukkan ia benda.' },
    { kind: 'dialogue', context: 'Teman menanyakan apakah kamu punya waktu luang.', ja: 'A：時間[じかん]がありますか。\nB：はい、時間[じかん]があります。', translation: 'A: Apakah kamu punya waktu?\nB: Ya, saya punya waktu.', note: 'Waktu adalah hal tak hidup, jadi memakai あります — bukan います.' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang barang di kamarmu.', ja: '机[つくえ]があります。本[ほん]があります。テレビもあります。', translation: 'Ada meja. Ada buku. Ada juga televisi.', note: 'Semua yang disebut adalah benda — semuanya memakai あります.' }
  ],
  production: { prompt: 'Katakan bahwa kamu punya meja dan buku.', given: ['机[つくえ] — meja', '本[ほん] — buku', 'あります — ada (benda)'], rubric: ['Kedua benda memakai あります.', 'Masing-masing ditandai が.', 'Tidak ada います untuk benda.'], sample: '机[つくえ]があります。本[ほん]もあります。', translation: 'Saya punya meja. Ada juga buku.', note: 'も pada kalimat kedua berarti “juga” — buku ditambahkan ke daftar yang ada.' },
  questions: [
    { prompt: 'Kamu punya sebuah mobil. Lengkapi kalimatmu.', stem: '私[わたし]は車[くるま]＿＿。', options: ['があります', 'がいます', 'です', 'がありません'], answer: 0, feedback: ['Tepat. Mobil adalah benda — keberadaannya memakai があります.', 'います untuk makhluk hidup; mobil bukan makhluk hidup.', 'です menyatakan identitas (“saya mobil”), bukan kepemilikan.', 'Kalimat ini menyatakan tidak ada mobil — berlawanan dengan konteks.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '時間[じかん]があります。', options: ['Ada waktu. / Pembicara punya waktu.', 'Ada seorang teman di sini.', 'Pembicara adalah orang yang sibuk.', 'Pembicara sedang menunggu seseorang.'], answer: 0, feedback: ['Tepat. 時間[じかん]があります menyatakan ada waktu — hal tak hidup memakai あります.', 'Teman adalah orang dan memakai います; kalimat ini tentang waktu.', 'Tidak ada pernyataan identitas pada kalimat ini.', 'Tidak ada keterangan kegiatan menunggu pada kalimat ini.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '犬[いぬ]があります。', options: ['犬[いぬ]がいます。', '犬[いぬ]があります。', '犬[いぬ]です。', '犬[いぬ]がありません。'], answer: 0, feedback: ['Tepat. Anjing adalah makhluk hidup — keberadaannya memakai います.', 'Kalimat ini salah: あります hanya untuk benda dan hal tak hidup.', 'Kalimat ini menyatakan “(ini) anjing”, bukan “ada anjing”.', 'Kalimat ini menyatakan tidak ada anjing — maknanya berlawanan dan kata kerjanya tetap salah untuk hewan.'] },
    { prompt: 'Lihat gambar: Ada sebuah buku. Pilih kalimat yang sesuai.', stem: '', options: ['本[ほん]がいます。', '本[ほん]があります。', '本[ほん]です。', '本[ほん]がありません。'], answer: 1, feedback: ['います untuk makhluk hidup; buku adalah benda.', 'Tepat. Buku adalah benda — keberadaannya memakai があります.', 'です menyatakan identitas, bukan keberadaan.', 'Kalimat ini menyatakan tidak ada buku — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '本[ほん]', to: '本[ほん] → 本[ほん]があります。', note: 'Tambahkan が setelah kata benda, lalu tutup dengan あります.' }], rows: [
    { base: '机[つくえ]', formed: '机[つくえ]があります。', note: 'Ada meja.' },
    { base: '車[くるま]', formed: '車[くるま]があります。', note: 'Ada mobil.' },
    { base: '時間[じかん]', formed: '時間[じかん]があります。', note: 'Ada waktu.' },
    { base: 'テレビ', formed: 'テレビがあります。', note: 'Ada televisi.' }
  ], note: 'あります hanya untuk benda dan hal tak hidup. Orang dan hewan memakai います (G034).' },
  mistakes: [
    { wrong: '犬[いぬ]があります。', right: '犬[いぬ]がいます。', reason: 'Anjing adalah makhluk hidup — keberadaannya memakai います, bukan あります.' },
    { wrong: '本[ほん]あります。', right: '本[ほん]があります。', reason: 'Yang ada harus ditandai が; tanpa が kalimatnya tidak lengkap.' },
    { wrong: '私[わたし]は車[くるま]です。', right: '私[わたし]は車[くるま]があります。', reason: '“Saya mobil” dan “saya punya mobil” berbeda. Kepemilikan benda memakai があります.' }
  ]
};
