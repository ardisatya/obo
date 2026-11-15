export default {
  id: 'G103',
  title: 'Menyatakan keinginan dengan Vたいです',
  heading: '“Saya ingin...” — keinginan untuk melakukan.',
  definition: 'Bahasa Indonesia memakai satu kata “ingin” untuk dua hal: ingin makan dan ingin mobil. Bahasa Jepang memisahkannya. ～たい khusus untuk keinginan melakukan suatu perbuatan — dan dalam kalimat pernyataan, keinginan itu pada dasarnya milik pembicara sendiri.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'たべ', label: 'MASU STEM', note: '食[た]べます → 食[た]べ（buang ます）' },
      { form: 'たい', label: 'BERPERILAKU SEPERTI SIFAT-i', note: 'たい / たくない / たかった' },
      { form: 'です', label: 'SOPAN' }
    ],
    caption: '食[た]べたいです — “Saya ingin makan.” Karena たい berperilaku seperti kata sifat-i (G040), negatif dan lampaunya memakai mesin yang sama.',
    example: { ja: '日本[にほん]へ行[い]きたいです。', translation: 'Saya ingin pergi ke Jepang. Keinginan si pembicara, dinyatakan langsung.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel たい.', pattern: 'V-masu stem ＋ たいです',
      groups: [
        { group: 'V1 (godan)', verb: '飲[の]みます', stem: '飲[の]み', result: '飲[の]みたいです' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べたいです' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'したいです / 来[き]たいです' }
      ],
      variants: [
        { use: 'Negatif', ja: '行[い]きたくないです。', translation: 'Saya tidak ingin pergi.' },
        { use: 'Lampau', ja: '行[い]きたかったです。', translation: 'Dulu saya ingin pergi.' },
        { use: 'Objek', ja: '水[みず]が / を飲[の]みたいです。', translation: 'Objek keinginan boleh ditandai が maupun を.' }
      ],
      note: 'Yang tidak boleh dilakukan: たい tidak menempel ke kata benda. “Ingin mobil” bukan 車[くるま]がたい — itu wilayah ほしい (lihat Perbandingan).'
    },
    examples: {
      heading: 'Tiga situasi keinginan.',
      sentence: { label: '1 · Kalimat tunggal — rencana diri', ja: '来年[らいねん]、日本[にほん]で働[はたら]きたいです。', translation: 'Tahun depan, saya ingin bekerja di Jepang.' },
      dialogue: {
        label: '2 · Dialog — bertanya ke lawan bicara',
        turns: [
          { ja: 'A：週末[しゅうまつ]、どこへ行[い]きたいですか。', translation: 'Akhir pekan ini, kamu ingin pergi ke mana?' },
          { ja: 'B：海[うみ]へ行[い]きたいです。', translation: 'Saya ingin pergi ke laut.' }
        ],
        note: 'Perhatikan bentuk tanyanya: untuk orang kedua, たい aman dipakai dalam pertanyaan — karena yang menjawab keinginannya adalah orang itu sendiri. Yang tidak bisa adalah menyatakan keinginan orang ketiga seolah kamu tahu isi kepalanya.'
      },
      reading: { label: '3 · Bacaan singkat — lampau', ja: '子[こ]どもの時[とき]、サッカー選手[せんしゅ]になりたかったです。', translation: 'Waktu kecil, saya ingin menjadi pemain sepak bola. なる → なり ＋ たかった: lampau たい.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Yang diinginkan itu perbuatan (ada kata kerjanya)? Kalau benda → berhenti, pakai ほしい.',
        'Ambil masu stem-nya: bentuk ます dibuang ます-nya.',
        'Siapa yang ingin? Saya (pernyataan) atau kamu (pertanyaan) → たい aman.',
        'Orang ketiga dalam pernyataan? → jangan nyatakan langsung dengan たい di level ini.'
      ],
      borderlineTitle: 'Kasus batas: keinginan orang ketiga',
      borderline: 'Kamu tidak bisa merasakan keinginan orang lain, jadi 彼[かれ]は行[い]きたいです sebagai pernyataan datar terdengar seperti membaca pikiran. Bahasa Jepang punya bentuk pelaporan khusus untuk itu — bentuk tersebut di luar inventaris N5 ini, jadi di bab ini cukup kenali batasnya: pernyataan たい = orang pertama; pertanyaan たいですか = orang kedua.'
    },
    comparison: {
      heading: '～たい vs ～ほしい — perbuatan vs benda.', leftLabel: '～たいです', rightLabel: '～ほしいです',
      rows: [
        { aspect: 'Menempel ke', left: 'masu stem kata kerja', right: 'Kata benda ＋ が' },
        { aspect: 'Makna', left: 'Ingin melakukan', right: 'Ingin memiliki' },
        { aspect: 'Contoh', left: '車[くるま]を買[か]いたいです。 ingin membeli mobil', right: '車[くるま]がほしいです。 ingin mobil' }
      ],
      note: 'Dua kalimat terakhir sama-sama soal mobil — bedanya di kata “membeli”. Ada perbuatan → たい; hanya bendanya → ほしい.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べほしいです', right: '食[た]べたいです', reason: 'ほしい tidak menempel ke kata kerja. Keinginan melakukan selalu たい.' },
        { wrong: '新[あたら]しい車[くるま]がたいです', right: '新[あたら]しい車[くるま]がほしいです', reason: 'たい tidak menempel ke kata benda. Keinginan memiliki selalu ほしい.' },
        { wrong: '彼[かれ]は日本[にほん]へ行[い]きたいです（pernyataan datar tentang orang ketiga）', right: 'Cukup: 私[わたし]は日本[にほん]へ行[い]きたいです / あなたは行[い]きたいですか', reason: 'Di N5, たい untuk pernyataan orang pertama dan pertanyaan orang kedua. Keinginan orang ketiga dilaporkan dengan bentuk lain di luar bab ini.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '～たい = ingin melakukan: masu stem ＋ たい, dan たい berubah seperti sifat-i.',
        'Pernyataan untuk diri sendiri, pertanyaan untuk lawan bicara — bukan pernyataan tentang orang ketiga.',
        'Bendanya yang diinginkan? Ganti mesin: N が ほしいです.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Gabungkan dua pola bab ini dalam satu kalimat: katakan kamu ingin minum kopi dan ingin membaca buku — cukup satu keinginan saja: “Saya ingin membaca buku sambil...” terlalu jauh; buat kalimat sederhana: kamu ingin pergi ke Kyoto tahun depan.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menambahkan “ingin” sebelum kata kerja tanpa mengubah kata kerjanya. Bahasa Jepang mengubah bagian akhir: 行[い]きます menjadi 行[い]きたいです. “Ingin pergi” juga belum sama dengan memastikan akan pergi.',
  meaning: 'たいです menyebut tindakan yang diinginkan, bukan sekadar benda yang diinginkan. Mulai dari bentuk ます, hilangkan ます, lalu tambahkan たいです. Karena itu, 読[よ]みます menjadi 読[よ]みたいです; jangan langsung menempelkan たい pada bentuk kamus.\n\nDalam pernyataan biasa, gunakan pola ini untuk keinginan diri sendiri. Pertanyaan langsung dapat menanyakan keinginan teman, misalnya 何[なに]をしたいですか. Jangan langsung menganggap keinginan orang ketiga sebagai fakta tanpa konteks pelaporan yang sesuai. Objek dapat tetap memakai を; pada banyak ungkapan keinginan, が juga dapat menandai objek. Latihan ini mempertahankan を agar perhatian tertuju pada pembentukan たいです.',
  visual: { kind: 'formation', caption: 'Ganti ます, bukan menambahkan たい sesudah kata kerja lengkap.', items: [
    { label: 'Bentuk sopan awal', form: '読[よ]みます', description: 'Membaca sebagai kegiatan.' },
    { label: 'Pangkal yang dipertahankan', form: '読[よ]み', description: 'Hilangkan hanya ます dari bentuk awal.' },
    { label: 'Keinginan melakukan kegiatan', form: '読[よ]みたいです', description: 'Ingin membaca, disampaikan dengan sopan.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah yang hendak disampaikan ialah keinginan melakukan tindakan.',
    'Pastikan keinginan itu milikmu, atau tanyakan langsung kepada lawan bicara.',
    'Ambil bentuk ます kata kerjanya lalu hilangkan ます.',
    'Tambahkan たいです dan periksa bahwa kalimat menyatakan keinginan, bukan menjanjikan rencana pasti.'
  ], borderline: { situation: 'Teman menanyakan apakah kamu pasti ikut perjalanan hari Minggu. Kamu ingin ikut, tetapi belum tahu apakah bisa libur.', choice: '行[い]きたいです。', reason: 'Ini menyatakan ingin pergi tanpa memastikan keberangkatan. 行[い]きます juga gramatikal, tetapi sebagai jawaban pada pertanyaan itu dapat memberi kesan bahwa kamu akan pergi; keinginan saja belum cukup untuk janji tersebut.' } },
  comparison: { title: 'Keinginan dan pernyataan kegiatan', leftLabel: '映画[えいが]を見[み]たいです。', rightLabel: '映画[えいが]を見[み]ます。', rows: [
    { aspect: 'Isi utama', left: 'Ingin menonton film.', right: 'Menonton atau akan menonton film.' },
    { aspect: 'Status tindakan', left: 'Keinginan belum memastikan tindakan terjadi.', right: 'Menyatakan kegiatan atau rencana sesuai konteks.' },
    { aspect: 'Bentuk akhir', left: 'Pangkal 見[み] + たいです.', right: 'Pangkal 見[み] + ます.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Di perpustakaan, kamu melihat buku Jepang yang ingin kamu baca saat liburan.', ja: '休[やす]みにこの本[ほん]を読[よ]みたいです。', translation: 'Saat liburan saya ingin membaca buku ini.', note: '読[よ]みたいです berasal dari 読[よ]みます. Kalimat menyatakan keinginan membaca, bukan memastikan buku itu sudah selesai dibaca.' },
    { kind: 'dialogue', context: 'Sebelum menyusun kegiatan akhir pekan, teman menanyakan apa yang kamu inginkan.', ja: 'A：日曜日[にちようび]、何[なに]をしたいですか。\nB：公園[こうえん]で写真[しゃしん]を撮[と]りたいです。', translation: 'A: Hari Minggu ingin melakukan apa?\nB: Saya ingin mengambil foto di taman.', note: 'Pertanyaan meminta keinginan lawan bicara. 撮[と]ります menjadi 撮[と]りたいです pada jawaban.' },
    { kind: 'reading', context: 'Kamu menulis tujuan wisata dan kegiatan yang ingin dilakukan di Kyoto.', ja: '京都[きょうと]へ行[い]きたいです。古[ふる]いお寺[てら]を見[み]たいです。友達[ともだち]と写真[しゃしん]を撮[と]りたいです。', translation: 'Saya ingin pergi ke Kyoto. Saya ingin melihat kuil tua. Saya ingin mengambil foto bersama teman.', note: 'Setiap kalimat menyatakan keinginan melakukan tindakan. Tujuan dan teman kegiatan tetap dapat disebut dengan partikel yang sudah dipelajari.' }
  ],
  production: { prompt: 'Teman menanyakan kegiatan yang kamu inginkan hari Minggu. Jawab dengan dua kegiatan dari unsur berikut.', given: ['公園[こうえん]で — di taman', '写真[しゃしん]を撮[と]ります — mengambil foto', '本[ほん]を読[よ]みます — membaca buku'], rubric: ['Kedua predikat menyatakan keinginanmu melakukan tindakan.', 'ます dihilangkan sebelum たいです; pangkal 撮[と]り dan 読[よ]み tetap benar.', 'Partikel tempat dan objek sesuai unsur yang diberikan.'], sample: '公園[こうえん]で写真[しゃしん]を撮[と]りたいです。本[ほん]を読[よ]みたいです。', translation: 'Saya ingin mengambil foto di taman. Saya ingin membaca buku.', note: 'Nilai apakah kalimatmu menjawab “ingin melakukan apa”, bukan sekadar menyebut kegiatan rutin.' },
  questions: [
    { prompt: 'Teman bertanya keinginanmu untuk liburan. Kamu ingin mengunjungi Kyoto, tetapi belum membeli tiket. Pilih jawaban yang menyatakan keinginan itu.', stem: '', options: ['京都[きょうと]へ行[い]きました。', '京都[きょうと]へ行[い]ってください。', '京都[きょうと]へ行[い]きたいです。', '京都[きょうと]へ行[い]きません。'], answer: 2, feedback: ['行[い]きました gramatikal, tetapi menyatakan sudah pergi, bukan keinginan untuk liburan.', '行[い]ってください adalah permintaan agar orang lain pergi; bukan keinginan pembicara.', 'Tepat. 行[い]きたいです menyatakan ingin pergi tanpa menjamin perjalanan sudah pasti.', '行[い]きません menyangkal kegiatan pergi; tidak menyatakan bahwa kamu ingin pergi.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '日本[にほん]で勉強[べんきょう]したいです。', options: ['Pembicara memiliki keinginan belajar di Jepang.', 'Pembicara pasti sudah diterima di sekolah Jepang.', 'Pembicara sudah selesai belajar di Jepang.', 'Pembicara meminta pendengar belajar di Jepang.'], answer: 0, feedback: ['Tepat. したいです menyatakan keinginan melakukan kegiatan belajar.', 'Keinginan tidak memastikan penerimaan sekolah atau kesiapan rencana.', 'Tidak ada pernyataan selesai atau kejadian lampau pada kalimat ini.', 'Kalimat menyatakan keinginan pembicara, bukan permintaan kepada pendengar.'] },
    { prompt: 'Penulis ingin mengatakan “Saya ingin membaca buku ini”. Pilih perbaikan pembentukannya.', stem: 'この本[ほん]を読[よ]むたいです。', options: ['この本[ほん]を読[よ]みますたいです。', 'この本[ほん]を読[よ]みたいです。', 'この本[ほん]を読[よ]みたいます。', 'この本[ほん]を読[よ]みました。'], answer: 1, feedback: ['ます harus dihilangkan sebelum menambahkan たいです; jangan menumpuk keduanya.', 'Tepat. 読[よ]みます menghasilkan pangkal 読[よ]み, lalu ditambah たいです.', 'たい tidak menerima ます sebagai penutup. Gunakan 読[よ]みたいです untuk keinginan yang sopan.', 'Kalimat ini gramatikal, tetapi menyatakan sudah membaca; makna keinginannya hilang.'] },
    { prompt: 'Lengkapi pertanyaan yang menanyakan kegiatan yang ingin dilakukan lawan bicara.', stem: '休[やす]みに何[なに]を＿＿か。', options: ['しますたいです', 'するたいです', 'してください', 'したいです'], answer: 3, feedback: ['Hilangkan ます dari します terlebih dahulu; bentuknya したいです.', 'たい tidak langsung mengikuti bentuk kamus する pada pola ini.', 'してください adalah bentuk permintaan. Itu tidak melengkapi pertanyaan tentang keinginan pada kalimat ini.', 'Tepat. します menjadi したいです; 何[なに]をしたいですか menanyakan ingin melakukan apa.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]み → 読[よ]みたいです。', note: 'Hilangkan ます, pertahankan pangkal, lalu tambahkan たいです.' }], rows: [
    { base: '書[か]きます', formed: '書[か]きたいです。', note: 'Pangkalnya 書[か]き.' },
    { base: '食[た]べます', formed: '食[た]べたいです。', note: 'Pangkalnya 食[た]べ.' },
    { base: 'します', formed: 'したいです。', note: 'Pangkalnya し.' },
    { base: '来[き]ます', formed: '来[き]たいです。', note: 'Pangkal 来[き] tetap dibaca き.' }
  ], note: 'Mulai dari bentuk ます yang benar; jangan menambahkan たい pada bentuk kamus atau setelah ます yang masih utuh.' },
  mistakes: [{ wrong: '行[い]くたいです。', right: '行[い]きたいです。', reason: 'Gunakan pangkal 行[い]き dari 行[い]きます, bukan bentuk kamus 行[い]く.' }]
};
