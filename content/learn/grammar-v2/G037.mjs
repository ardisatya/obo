export default {
  id: 'G037',
  title: 'Menyatakan keberadaan benda di suatu tempat dengan NにNがあります',
  heading: '“Di (tempat) ada (benda)...” — benda di suatu tempat.',
  definition: 'Bahasa Indonesia menyebut tempat dengan “di”: “Di atas meja ada buku.” Bahasa Jepang menaruh tempat di depan dengan に, lalu menyatakan keberadaannya: 机[つくえ]の上[うえ]に本[ほん]があります. Tempat dulu, baru yang ada — dan yang ada harus benda.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '机[つくえ]の上[うえ]に', label: 'TEMPAT ＋ に', note: 'Tempat keberadaan ditandai に; 上[うえ] berarti “di atas”.' },
      { form: '本[ほん]が', label: 'YANG ADA ＋ が', note: 'Benda yang ada di tempat itu.' },
      { form: 'あります', label: 'ADA — BENDA', note: 'Keberadaan khusus benda (G035).' }
    ],
    caption: '机[つくえ]の上[うえ]に本[ほん]があります。— “Di atas meja ada buku.” Tempat dengan に, bendanya dengan あります.',
    example: { ja: '部屋[へや]にテレビがあります。', translation: 'Di kamar ada televisi. Tempat dulu, baru bendanya.' }
  },
  verbPages: {
    formation: {
      heading: 'Tempat ＋ に, lalu N ＋ が ＋ あります.', pattern: 'Tempat ＋ に ＋ N ＋ が ＋ あります',
      groups: [
        { group: 'Benda di atas meja', verb: '本[ほん]', stem: '机[つくえ]の上[うえ]に本[ほん]が', result: '机[つくえ]の上[うえ]に本[ほん]があります' },
        { group: 'Benda di kamar', verb: 'テレビ', stem: '部屋[へや]にテレビが', result: '部屋[へや]にテレビがあります' },
        { group: 'Fasilitas di sekolah', verb: '図書館[としょかん]', stem: '学校[がっこう]に図書館[としょかん]が', result: '学校[がっこう]に図書館[としょかん]があります' }
      ],
      variants: [
        { use: 'Pernyataan', ja: '学校[がっこう]に図書館[としょかん]があります。', translation: 'Di sekolah ada perpustakaan.' },
        { use: 'Pertanyaan', ja: '部屋[へや]にテレビがありますか。', translation: 'Apakah di kamar ada televisi?' },
        { use: 'Negatif', ja: '机[つくえ]の上[うえ]に本[ほん]がありません。', translation: 'Di atas meja tidak ada buku.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai で untuk tempat keberadaan — 部屋[へや]でテレビがあります salah, yang benar memakai に. で dipakai untuk tempat kegiatan (G022), sedangkan に dipakai untuk tempat sesuatu berada. Jangan juga memakai います untuk benda (G036 untuk makhluk hidup).'
    },
    examples: {
      heading: 'Tiga situasi keberadaan di tempat.',
      sentence: { label: '1 · Kalimat tunggal — di atas meja', ja: '机[つくえ]の上[うえ]に本[ほん]があります。', translation: 'Di atas meja ada buku.' },
      dialogue: {
        label: '2 · Dialog — mencari buku',
        turns: [
          { ja: 'A：本[ほん]はどこにありますか。', translation: 'Buku ada di mana?' },
          { ja: 'B：机[つくえ]の上[うえ]にあります。', translation: '(Buku itu) ada di atas meja.' }
        ],
        note: 'Bertanya tempat keberadaan benda memakai どこにありますか — どこ (di mana) ikut ditandai に.'
      },
      reading: { label: '3 · Bacaan singkat — kamar saya', ja: '私[わたし]の部屋[へや]に机[つくえ]があります。机[つくえ]の上[うえ]に本[ほん]があります。部屋[へや]にテレビもあります。', translation: 'Di kamar saya ada meja. Di atas meja ada buku. Di kamar ada juga televisi.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan tempatnya — di mana sesuatu berada?',
        'Tandai tempat itu dengan に; tambah kata posisi bila perlu (上[うえ] / 下[した] / 中[なか]).',
        'Tentukan yang ada — benda atau hal tak hidup? Kalau ya, pilih あります.',
        'Tandai yang ada dengan が: Tempat ＋ に ＋ N ＋ が ＋ あります.'
      ],
      borderlineTitle: 'Kasus batas: berada di tempat vs berkegiatan di tempat',
      borderline: '部屋[へや]に本[ほん]があります berarti buku berada di kamar — hanya keberadaannya yang dinyatakan. Kalau kamu membaca buku di kamar, tempat kegiatannya memakai で (G022): 部屋[へや]で本[ほん]を読[よ]みます. Uji cepatnya: hanya “ada” → に; ada kegiatan → で.'
    },
    comparison: {
      heading: 'NにNがあります vs NにNがいます — benda vs hidup di tempat.', leftLabel: '～に～があります', rightLabel: '～に～がいます (G036)',
      rows: [
        { aspect: 'Yang ada', left: 'Benda dan hal tak hidup', right: 'Orang dan hewan' },
        { aspect: 'Contoh', left: '公園[こうえん]に車[くるま]があります。', right: '公園[こうえん]に犬[いぬ]がいます。' },
        { aspect: 'Tanpa tempat', left: '車[くるま]があります。(G035)', right: '犬[いぬ]がいます。(G034)' }
      ],
      note: 'Tempatnya sama-sama memakai に; yang membedakan hanya kata kerja keberadaannya. Tanpa tempat, polanya kembali ke G035 (あります) dan G034 (います).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '部屋[へや]でテレビがあります。', right: '部屋[へや]にテレビがあります。', reason: 'Tempat keberadaan memakai に. で dipakai untuk tempat kegiatan (G022), bukan tempat berada.' },
        { wrong: '部屋[へや]に犬[いぬ]があります。', right: '部屋[へや]に犬[いぬ]がいます。', reason: 'Anjing adalah makhluk hidup — di tempat mana pun, ia memakai います (G036).' },
        { wrong: '机[つくえ]の上[うえ]本[ほん]があります。', right: '机[つくえ]の上[うえ]に本[ほん]があります。', reason: 'Tempat harus ditandai に. Tanpa に, hubungan meja dan buku tidak ditandai.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Tempat keberadaan memakai に: Tempat ＋ に ＋ N ＋ が ＋ あります.',
        'Yang ada benda → あります; makhluk hidup → います (G036).',
        'Hanya “ada” → に; ada kegiatan → で (G022).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan bahwa di atas meja ada buku dan di kamar ada televisi.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “di” untuk tempat berada dan tempat berkegiatan: “Ada buku di kamar” dan “Saya membaca di kamar.” Bahasa Jepang membedakannya: tempat sesuatu berada memakai に, sedangkan tempat melakukan kegiatan memakai で (G022). Jadi sebelum memilih, tanyakan: di tempat itu sesuatu hanya berada, atau ada kegiatan?',
  meaning: 'Pola ini menambahkan tempat pada keberadaan benda. 机[つくえ]の上[うえ]に本[ほん]があります berarti di atas meja ada buku — meja ditandai の上[うえ]に, buku ditandai が, dan あります menyatakan ia benda. Urutannya tetap: tempat dulu, baru yang ada.\n\nTempatnya bisa diperjelas dengan kata posisi: 上[うえ] (di atas), 下[した] (di bawah), 前[まえ] (di depan), 後[うし]ろ (di belakang), 中[なか] (di dalam), 外[そと] (di luar), 近[ちか]く (di dekat), 隣[となり] (di sebelah). Kata-kata ini menempel pada tempat dengan の, lalu seluruhnya ditandai に: 机[つくえ]の上[うえ]に, 学校[がっこう]の近[ちか]くに, 部屋[へや]の中[なか]に.\n\nJangan tertukar dengan で. 部屋[へや]に本[ほん]があります hanya menyatakan buku berada di kamar, sedangkan 部屋[へや]で本[ほん]を読[よ]みます menyatakan kegiatan membaca di kamar. Kalau kalimatnya tidak punya kata kerja kegiatan, hanya keberadaan — pakai に.',
  visual: { kind: 'formation', caption: 'Tempat dulu dengan に, baru bendanya dengan あります.', items: [
    { label: 'Tempat', form: '机[つくえ]の上[うえ]に', description: 'Di mana — ditandai に.' },
    { label: 'Yang ada', form: '本[ほん]が', description: 'Benda — ditandai が.' },
    { label: 'Keberadaan', form: 'あります', description: '“Ada” khusus benda.' }
  ] },
  decisions: { steps: [
    'Tentukan tempatnya — di mana sesuatu berada?',
    'Tandai tempat itu dengan に; tambah kata posisi bila perlu (上[うえ] / 下[した] / 中[なか]).',
    'Tentukan yang ada — benda atau hal tak hidup? Kalau ya, pilih あります.',
    'Tandai yang ada dengan が.'
  ], borderline: { situation: 'Buku berada di kamarmu, dan kamu sedang membacanya di kamar. Kamu ingin mengatakan buku itu berada di kamar.', choice: '部屋[へや]に本[ほん]があります。', reason: 'Kalimat ini hanya menyatakan keberadaan buku di kamar, jadi tempatnya memakai に. Kalau kamu ingin menekankan kegiatannya membaca, kalimatnya berubah menjadi 部屋[へや]で本[ほん]を読[よ]みます dengan で (G022).' } },
  comparison: { title: 'Di tempat itu ada benda atau ada yang hidup', leftLabel: '公園[こうえん]に車[くるま]があります。', rightLabel: '公園[こうえん]に犬[いぬ]がいます。', rows: [
    { aspect: 'Yang ada', left: 'Mobil — benda.', right: 'Anjing — makhluk hidup.' },
    { aspect: 'Kata kerja', left: 'あります.', right: 'います.' },
    { aspect: 'Tempat', left: '公園[こうえん]に — sama.', right: '公園[こうえん]に — sama.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu memberi tahu teman bahwa di atas meja ada buku.', ja: '机[つくえ]の上[うえ]に本[ほん]があります。', translation: 'Di atas meja ada buku.', note: '机[つくえ]の上[うえ]に menandai tempat; 本[ほん]が menandai yang ada.' },
    { kind: 'dialogue', context: 'Kamu menanyakan di mana buku berada.', ja: 'A：本[ほん]はどこにありますか。\nB：机[つくえ]の上[うえ]にあります。', translation: 'A: Buku ada di mana?\nB: (Buku itu) ada di atas meja.', note: 'どこにありますか menanyakan tempat keberadaan benda; jawabannya mengganti どこ dengan 机[つくえ]の上[うえ].' },
    { kind: 'reading', context: 'Kamu menulis tiga kalimat tentang kamarmu.', ja: '私[わたし]の部屋[へや]に机[つくえ]があります。机[つくえ]の上[うえ]に本[ほん]があります。部屋[へや]にテレビもあります。', translation: 'Di kamar saya ada meja. Di atas meja ada buku. Di kamar ada juga televisi.', note: 'Tiga tempat, tiga benda — semuanya memakai に dan あります.' }
  ],
  production: { prompt: 'Katakan bahwa di atas meja ada buku dan di kamar ada televisi.', given: ['机[つくえ]の上[うえ] — di atas meja', '本[ほん] — buku', '部屋[へや] — kamar', 'テレビ — televisi'], rubric: ['Kedua tempat ditandai に.', 'Buku dan televisi memakai あります.', 'Masing-masing ditandai が.'], sample: '机[つくえ]の上[うえ]に本[ほん]があります。部屋[へや]にテレビがあります。', translation: 'Di atas meja ada buku. Di kamar ada televisi.', note: 'Dua tempat, dua kalimat — jangan menggabungkannya menjadi satu kalimat dengan dua に.' },
  questions: [
    { prompt: 'Di atas meja ada sebuah buku. Lengkapi kalimatmu.', stem: '机[つくえ]の上[うえ]＿＿本[ほん]があります。', options: ['に', 'で', 'へ', 'を'], answer: 0, feedback: ['Tepat. Tempat keberadaan memakai に.', 'で dipakai untuk tempat kegiatan (G022), bukan tempat berada.', 'へ menandai arah perpindahan; buku di sini hanya berada, bukan pergi ke meja.', 'を menandai objek; meja bukan objek dari あります.'] },
    { prompt: 'Apa yang dinyatakan kalimat berikut?', stem: '部屋[へや]にテレビがあります。', options: ['Di kamar ada televisi.', 'Seseorang sedang menonton televisi di kamar.', 'Televisi dipindahkan ke kamar.', 'Di kamar ada seekor kucing.'], answer: 0, feedback: ['Tepat. Kalimat ini hanya menyatakan keberadaan televisi di kamar.', 'Tidak ada kata kerja menonton pada kalimat ini — hanya keberadaan yang dinyatakan.', 'Tidak ada kata kerja memindahkan pada kalimat ini.', 'Kucing adalah makhluk hidup dan memakai います (G036); kalimat ini tentang televisi.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '部屋[へや]でテレビがあります。', options: ['部屋[へや]にテレビがあります。', '部屋[へや]でテレビがいます。', '部屋[へや]にテレビがいます。', '部屋[へや]テレビがあります。'], answer: 0, feedback: ['Tepat. Tempat keberadaan memakai に, dan televisi memakai あります.', 'Kalimat ini masih salah dua hal: で untuk tempat berada dan います untuk benda.', 'Tempatnya sudah benar, tetapi televisi adalah benda — pakai あります, bukan います.', 'Tempat tanpa に tidak ditandai; kalimatnya tidak lengkap.'] },
    { prompt: 'Lihat gambar: Di atas meja ada sebuah buku. Pilih kalimat yang sesuai.', stem: '', options: ['机[つくえ]の上[うえ]に本[ほん]がいます。', '机[つくえ]で本[ほん]があります。', '机[つくえ]の上[うえ]に本[ほん]があります。', '机[つくえ]の上[うえ]に本[ほん]がありません。'], answer: 2, feedback: ['います untuk makhluk hidup; buku adalah benda.', 'で dipakai untuk tempat kegiatan; keberadaan memakai に.', 'Tepat. Buku di atas meja: tempat dengan に, buku dengan があります.', 'Kalimat ini menyatakan tidak ada buku — berlawanan dengan gambar.'] }
  ],
  formation: { steps: [{ from: '本[ほん]があります。', to: '机[つくえ]の上[うえ]に → 机[つくえ]の上[うえ]に本[ほん]があります。', note: 'Tambahkan tempat dengan に di depan pola keberadaan G035.' }], rows: [
    { base: 'テレビがあります。', formed: '部屋[へや]にテレビがあります。', note: 'Di kamar ada televisi.' },
    { base: '本[ほん]があります。', formed: '机[つくえ]の上[うえ]に本[ほん]があります。', note: 'Di atas meja ada buku.' },
    { base: '図書館[としょかん]があります。', formed: '学校[がっこう]に図書館[としょかん]があります。', note: 'Di sekolah ada perpustakaan.' },
    { base: '車[くるま]があります。', formed: '公園[こうえん]に車[くるま]があります。', note: 'Di taman ada mobil.' }
  ], note: 'Tempat keberadaan memakai に, bukan で. Yang ada harus benda — makhluk hidup memakai G036.' },
  mistakes: [
    { wrong: '部屋[へや]でテレビがあります。', right: '部屋[へや]にテレビがあります。', reason: 'Tempat keberadaan memakai に. で dipakai untuk tempat kegiatan (G022).' },
    { wrong: '部屋[へや]に犬[いぬ]があります。', right: '部屋[へや]に犬[いぬ]がいます。', reason: 'Anjing adalah makhluk hidup — di tempat mana pun, ia memakai います (G036).' },
    { wrong: '机[つくえ]の上[うえ]本[ほん]があります。', right: '机[つくえ]の上[うえ]に本[ほん]があります。', reason: 'Tempat harus ditandai に; tanpa に kalimatnya tidak lengkap.' }
  ]
};
