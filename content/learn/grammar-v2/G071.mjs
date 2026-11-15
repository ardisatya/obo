export default {
  id: 'G071',
  title: 'Sebelum melakukan: Vる前[まえ]に',
  heading: 'Vる前[まえ]に — “sebelum...”.',
  definition: 'Bahasa Indonesia menaruh “sebelum” di depan kegiatan pertama: “Sebelum makan, saya mencuci tangan.” Bahasa Jepang menempelkan 前[まえ]に langsung pada bentuk kamus kegiatan pertama: 食[た]べる前[まえ]に. Kegiatan yang disebut lebih dulu justru terjadi lebih dulu.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'Vる', label: 'BENTUK KAMUS', note: 'Kegiatan yang terjadi lebih dulu, selalu bentuk kamus (G068)' },
      { form: '前[まえ]に', label: 'SEBELUM', note: 'Menempel pada bentuk kamus' },
      { form: 'Vます', label: 'KEGIATAN UTAMA', note: 'Kegiatan yang terjadi sesudahnya' }
    ],
    caption: '食[た]べる前[まえ]に、手[て]を洗[あら]います — “Sebelum makan, saya mencuci tangan.” Urutan kalimat = urutan kejadian.',
    example: { ja: '寝[ね]る前[まえ]に、歯[は]を磨[みが]きます。', translation: 'Sebelum tidur, saya menggosok gigi.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk kamus + 前[まえ]に, lalu kegiatan utama.', pattern: 'Vる ＋ 前[まえ]に ＋ Vます',
      groups: [
        { group: 'V1', verb: '食[た]べます', stem: '食[た]べる', result: '食[た]べる前[まえ]に' },
        { group: 'V2', verb: '寝[ね]ます', stem: '寝[ね]る', result: '寝[ね]る前[まえ]に' },
        { group: 'V3', verb: '来[き]ます', stem: '来[く]る', result: '来[く]る前[まえ]に' }
      ],
      variants: [
        { use: 'Kegiatan harian', ja: '学校[がっこう]へ行[い]く前[まえ]に、朝[あさ]ご飯[はん]を食[た]べます。', translation: 'Sebelum pergi ke sekolah, saya makan pagi.' },
        { use: 'Rencana', ja: '日本[にほん]へ行[い]く前[まえ]に、日本語[にほんご]を勉強[べんきょう]します。', translation: 'Sebelum pergi ke Jepang, saya belajar bahasa Jepang.' },
        { use: 'Kegiatan utama lampau', ja: '日本[にほん]へ行[い]く前[まえ]に、かばんを買[か]いました。', translation: 'Sebelum pergi ke Jepang, saya membeli tas.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk ます atau bentuk lampau sebelum 前[まえ]に (× 食[た]べます前[まえ]に, × 食[た]べた前[まえ]に). Perhatikan varian ketiga: kegiatan utama boleh lampau, tetapi kata kerja sebelum 前[まえ]に tetap bentuk kamus.'
    },
    examples: {
      heading: 'Tiga situasi “sebelum”.',
      sentence: { label: '1 · Kalimat tunggal — kebiasaan', ja: '寝[ね]る前[まえ]に、歯[は]を磨[みが]きます。', translation: 'Sebelum tidur, saya menggosok gigi.' },
      dialogue: {
        label: '2 · Dialog — menanyakan kebiasaan',
        turns: [
          { ja: 'A：ご飯[はん]を食[た]べる前[まえ]に、何[なに]をしますか。', translation: 'Sebelum makan, kamu melakukan apa?' },
          { ja: 'B：手[て]を洗[あら]います。', translation: 'Saya mencuci tangan.' }
        ],
        note: 'Pertanyaan memakai Vる前[まえ]に; jawabannya kegiatan utama yang terjadi sesudahnya.'
      },
      reading: { label: '3 · Bacaan singkat — pagi hari', ja: '学校[がっこう]へ行[い]く前[まえ]に、朝[あさ]ご飯[はん]を食[た]べます。家[いえ]を出[で]る前[まえ]に、かばんを見[み]ます。', translation: 'Sebelum pergi ke sekolah, saya makan pagi. Sebelum keluar rumah, saya memeriksa tas.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan dua kegiatan: mana yang terjadi lebih dulu?',
        'Ubah kegiatan pertama ke bentuk kamus (G068).',
        'Tempelkan 前[まえ]に pada bentuk kamus itu.',
        'Tulis kegiatan utama sesudahnya — boleh bentuk sekarang atau lampau.'
      ],
      borderlineTitle: 'Kasus batas: kegiatan utama sudah lampau',
      borderline: 'Kalimat 日本[にほん]へ行[い]く前[まえ]に、かばんを買[か]いました memakai kegiatan utama lampau (買[か]いました), tetapi kata kerja sebelum 前[まえ]に tetap 行[い]く, bukan 行[い]った. Waktu kegiatan pertama ditentukan oleh posisinya sebelum 前[まえ]に, bukan oleh bentuknya.'
    },
    comparison: {
      heading: 'Vる前[まえ]に vs Vてから — sebelum vs sesudah.', leftLabel: 'Vる前[まえ]に', rightLabel: 'Vてから (G077)',
      rows: [
        { aspect: 'Posisi waktu', left: 'Kegiatan pertama terjadi lebih dulu', right: 'Kegiatan pertama sudah selesai, lalu kegiatan kedua' },
        { aspect: 'Bentuk sebelum', left: 'Bentuk kamus (Vる)', right: 'Bentuk te (Vて)' },
        { aspect: 'Contoh', left: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', right: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。' }
      ],
      note: 'Keduanya menyusun dua kegiatan berurutan — bedanya dari sisi mana kamu melihatnya: sebelum atau sesudah. Pasangan “sesudah” yang memakai bentuk lampau adalah Vた後[あと]で (G123, U19).',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べます前[まえ]に、手[て]を洗[あら]います。', right: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', reason: 'Sebelum 前[まえ]に hanya boleh bentuk kamus, bukan bentuk ます.' },
        { wrong: '食[た]べた前[まえ]に、手[て]を洗[あら]います。', right: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', reason: 'Bentuk lampau sebelum 前[まえ]に salah — kegiatan pertama memakai bentuk kamus walau kegiatan utama sudah lampau.' },
        { wrong: '前[まえ]に食[た]べる、手[て]を洗[あら]います。', right: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', reason: '前[まえ]に menempel sesudah kata kerja, bukan di awal kalimat seperti “sebelum” dalam bahasa Indonesia.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vる前[まえ]に = sebelum melakukan: bentuk kamus + 前[まえ]に.',
        'Kata kerja sebelum 前[まえ]に selalu bentuk kamus, walau kegiatan utama sudah lampau.',
        'Kebalikannya adalah “sesudah”: Vてから (G077) dan Vた後[あと]で (G123).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: sebelum tidur, kamu menggosok gigi dan membaca buku.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menaruh “sebelum” di awal: “Sebelum makan, saya mencuci tangan.” Bahasa Jepang menaruh penandanya sesudah kegiatan pertama: 食[た]べる前[まえ]に. Dan kegiatan pertama itu wajib bentuk kamus, bukan bentuk ます seperti “makan” dalam bahasa Indonesia.',
  meaning: 'Vる前[まえ]に menyusun dua kegiatan dalam urutan waktu: kegiatan yang disebut pertama terjadi lebih dulu. Polanya sederhana — bentuk kamus, lalu 前[まえ]に, lalu kegiatan utama: 寝[ね]る前[まえ]に、歯[は]を磨[みが]きます. Urutan kalimat sama dengan urutan kejadian, jadi pola ini mudah dibaca.\n\nSatu aturan yang tidak boleh dilanggar: kata kerja sebelum 前[まえ]に selalu bentuk kamus. Bukan bentuk ます, bukan bentuk lampau. Bahkan ketika kegiatan utama sudah lampau — 日本[にほん]へ行[い]く前[まえ]に、かばんを買[か]いました — kata kerja pertamanya tetap 行[い]く. Waktu kegiatan pertama tidak ditandai oleh bentuknya, melainkan oleh posisinya sebelum 前[まえ]に.\n\nKarena itu pola ini bergantung penuh pada G068: kalau bentuk kamusmu benar, Vる前[まえ]に-mu benar. Latih dulu perubahan ます → kamus (食[た]べます → 食[た]べる, 行[い]きます → 行[い]く), baru rangkai dengan 前[まえ]に.',
  visual: { kind: 'formation', caption: 'Kegiatan pertama dalam bentuk kamus, lalu 前[まえ]に — urutan kalimat sama dengan urutan kejadian.', items: [
    { label: 'Kegiatan pertama', form: '食[た]べる', description: 'Makan — bentuk kamus (G068).' },
    { label: 'Penanda “sebelum”', form: '前[まえ]に', description: 'Menempel sesudah kata kerja.' },
    { label: 'Kegiatan utama', form: '手[て]を洗[あら]います', description: 'Mencuci tangan — terjadi sesudahnya.' }
  ] },
  decisions: { steps: [
    'Tentukan dua kegiatan dan mana yang terjadi lebih dulu.',
    'Ubah kegiatan pertama ke bentuk kamus.',
    'Tempelkan 前[まえ]に pada bentuk kamus itu.',
    'Tulis kegiatan utama — bentuk sekarang atau lampau, sesuai waktunya.'
  ], borderline: { situation: 'Kamu bercerita tentang persiapan sebelum pergi ke Jepang tahun lalu. Kamu membeli tas sebelum berangkat.', choice: '日本[にほん]へ行[い]く前[まえ]に、かばんを買[か]いました。', reason: 'Kegiatan utama sudah lampau (買[か]いました), tetapi kata kerja sebelum 前[まえ]に tetap bentuk kamus 行[い]く. Mengubahnya menjadi 行[い]った adalah kesalahan.' } },
  comparison: { title: 'Sebelum atau sesudah', leftLabel: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', rightLabel: 'ご飯[はん]を食[た]べてから、宿題[しゅくだい]をします。', rows: [
    { aspect: 'Yang ditandai', left: 'Kegiatan sebelum makan.', right: 'Kegiatan sesudah makan.' },
    { aspect: 'Bentuk kegiatan pertama', left: 'Bentuk kamus: 食[た]べる.', right: 'Bentuk te: 食[た]べて.' },
    { aspect: 'Urutan kejadian', left: 'Cuci tangan dulu, lalu makan.', right: 'Makan dulu, lalu mengerjakan PR.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kebiasaanmu sebelum tidur.', ja: '寝[ね]る前[まえ]に、歯[は]を磨[みが]きます。', translation: 'Sebelum tidur, saya menggosok gigi.', note: '寝[ね]る adalah bentuk kamus dari 寝[ね]ます; 前[まえ]に menempel sesudahnya.' },
    { kind: 'dialogue', context: 'Teman menanyakan apa yang kamu lakukan sebelum makan.', ja: 'A：ご飯[はん]を食[た]べる前[まえ]に、何[なに]をしますか。\nB：手[て]を洗[あら]います。', translation: 'A: Sebelum makan, kamu melakukan apa?\nB: Saya mencuci tangan.', note: 'Pertanyaan memakai Vる前[まえ]に; jawabannya kegiatan utama.' },
    { kind: 'reading', context: 'Kamu menulis rutinitas pagimu sebelum berangkat sekolah.', ja: '学校[がっこう]へ行[い]く前[まえ]に、朝[あさ]ご飯[はん]を食[た]べます。家[いえ]を出[で]る前[まえ]に、かばんを見[み]ます。', translation: 'Sebelum pergi ke sekolah, saya makan pagi. Sebelum keluar rumah, saya memeriksa tas.', note: 'Dua pola Vる前[まえ]に dalam satu bacaan: 行[い]く前[まえ]に dan 出[で]る前[まえ]に.' }
  ],
  production: { prompt: 'Katakan: sebelum tidur, kamu menggosok gigi dan membaca buku.', given: ['寝[ね]ます — tidur', '歯[は]を磨[みが]きます — menggosok gigi', '本[ほん]を読[よ]みます — membaca buku'], rubric: ['Kata kerja “tidur” memakai bentuk kamus sebelum 前[まえ]に.', 'Kedua kegiatan utama memakai bentuk ます.', 'Objek gigi dan buku memakai を.'], sample: '寝[ね]る前[まえ]に、歯[は]を磨[みが]きます。本[ほん]を読[よ]みます。', translation: 'Sebelum tidur, saya menggosok gigi. Saya membaca buku.', note: 'Kedua kegiatan utama terjadi sebelum tidur; 前[まえ]に hanya perlu disebut sekali.' },
  questions: [
    { prompt: 'Kamu menggosok gigi sebelum tidur. Lengkapi kalimatmu.', stem: '寝[ね]る＿＿、歯[は]を磨[みが]きます。', options: ['前[まえ]に', '後[あと]で', 'ときに', 'ながら'], answer: 0, feedback: ['Tepat. 寝[ね]る前[まえ]に berarti “sebelum tidur”.', '後[あと]で berarti “sesudah” — urutannya terbalik.', 'ときに berarti “ketika” — bukan “sebelum”.', 'ながら berarti “sambil” — kedua kegiatan bersamaan, bukan berurutan.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '日本[にほん]へ行[い]く前[まえ]に、かばんを買[か]いました。', options: ['Pembicara membeli tas sesudah pergi ke Jepang.', 'Pembicara membeli tas sebelum pergi ke Jepang.', 'Pembicara belum membeli tas.', 'Pembicara tidak pergi ke Jepang.'], answer: 1, feedback: ['Urutan itu justru terbalik: 前[まえ]に menandai kegiatan yang lebih dulu.', 'Tepat. Membeli tas terjadi sebelum pergi, walau kegiatan utamanya lampau.', '買[か]いました menyatakan sudah membeli.', 'Kalimat tidak menyangkal keberangkatan; ia mengatur urutan dua kegiatan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '食[た]べます前[まえ]に、手[て]を洗[あら]います。', options: ['食[た]べた前[まえ]に、手[て]を洗[あら]います。', '食[た]べる前[まえ]に、手[て]を洗[あら]います。', '食[た]べない前[まえ]に、手[て]を洗[あら]います。', '食[た]べる前[まえ]に、手[て]を洗[あら]いません。'], answer: 1, feedback: ['Bentuk lampau juga tidak boleh sebelum 前[まえ]に.', 'Tepat. Sebelum 前[まえ]に hanya boleh bentuk kamus: 食[た]べる.', 'Artinya berubah menjadi “sebelum tidak makan” — bukan maksud kalimat.', 'Kegiatan utamanya berubah menjadi negatif; yang salah hanya bentuk sebelum 前[まえ]に.'] },
    { prompt: 'Lengkapi kalimat tentang persiapan sebelum pergi ke Jepang.', stem: '日本[にほん]へ行[い]く前[まえ]に、日本語[にほんご]を＿＿。', options: ['勉強[べんきょう]します', '勉強[べんきょう]しました', '勉強[べんきょう]しません', '勉強[べんきょう]する'], answer: 0, feedback: ['Tepat. Kegiatan utama memakai bentuk ます; kegiatan pertama sudah ditandai 前[まえ]に.', 'Bentuk lampau mengubah waktu kegiatan utama; konteks ini rencana, bukan cerita lampau.', 'Artinya “tidak belajar” — berlawanan dengan maksud kalimat.', 'Bentuk kamus untuk kegiatan utama terdengar kasual; kalimat ini memakai gaya sopan.'] }
  ],
  formation: { steps: [{ from: '食[た]べます', to: '食[た]べる → 食[た]べる前[まえ]に。', note: 'Ubah ke bentuk kamus dulu, baru tempel 前[まえ]に.' }], rows: [
    { base: '食[た]べます', formed: '食[た]べる前[まえ]に。', note: 'V2: tambah る.' },
    { base: '寝[ね]ます', formed: '寝[ね]る前[まえ]に。', note: 'V2: tambah る.' },
    { base: '行[い]きます', formed: '行[い]く前[まえ]に。', note: 'V1: き → く.' },
    { base: '来[き]ます', formed: '来[く]る前[まえ]に。', note: 'V3: tidak beraturan.' }
  ], note: 'Kegiatan pertama selalu bentuk kamus. Kegiatan utama boleh ます atau ました, sesuai waktunya.' },
  mistakes: [
    { wrong: '食[た]べます前[まえ]に、手[て]を洗[あら]います。', right: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', reason: 'Sebelum 前[まえ]に hanya boleh bentuk kamus, bukan bentuk ます.' },
    { wrong: '前[まえ]に食[た]べる、手[て]を洗[あら]います。', right: '食[た]べる前[まえ]に、手[て]を洗[あら]います。', reason: '前[まえ]に menempel sesudah kata kerja, bukan di awal kalimat.' }
  ]
};
