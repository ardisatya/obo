export default {
  id: 'G104',
  title: 'Tidak ingin melakukan dengan Vたくないです',
  heading: '“Tidak ingin...” — menolak keinginan melakukan.',
  definition: 'Pasangan negatif dari Vたいです (G103): masu stem + たくないです. Pola ini menyatakan tidak ingin melakukan suatu perbuatan — dan seperti たいです, dalam kalimat pernyataan keinginan itu pada dasarnya milik pembicara sendiri.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '行[い]き', label: 'MASU STEM', note: '行[い]きます → 行[い]き（buang ます）' },
      { form: 'たくない', label: 'TIDAK INGIN', note: 'たい → たくない (negatif sifat-i)' },
      { form: 'です', label: 'SOPAN' }
    ],
    caption: '行[い]きたくないです。 — “Saya tidak ingin pergi.” Karena たい berperilaku seperti kata sifat-i (G040), negatifnya memakai mesin yang sama.',
    example: { ja: '今日[きょう]は勉強[べんきょう]したくないです。', translation: 'Hari ini saya tidak ingin belajar. Penolakan keinginan si pembicara.' }
  },
  verbPages: {
    formation: {
      heading: 'Ambil masu stem, tempel たくない.', pattern: 'V-masu stem ＋ たくないです',
      groups: [
        { group: 'V1 (godan)', verb: '飲[の]みます', stem: '飲[の]み', result: '飲[の]みたくないです' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べ', result: '食[た]べたくないです' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'し / 来[き]（き）', result: 'したくないです / 来[き]たくないです' }
      ],
      variants: [
        { use: 'Positif (bandingkan)', ja: '行[い]きたいです。', translation: 'Saya ingin pergi.' },
        { use: 'Lampau', ja: '昨日[きのう]は行[い]きたくなかったです。', translation: 'Kemarin saya tidak ingin pergi.' },
        { use: 'Objek', ja: '水[みず]が / を飲[の]みたくないです。', translation: 'Objek penolakan boleh ditandai が maupun を.' }
      ],
      note: 'Yang tidak boleh dilakukan: たくない tidak menempel ke kata benda. “Tidak ingin mobil” bukan 車[くるま]がたくない — itu wilayah ほしくない (G105). Dan seperti たいです, jangan menyatakan penolakan orang ketiga seolah kamu tahu isi kepalanya: 彼[かれ]は行[い]きたくないです sebagai pernyataan datar terdengar seperti membaca pikiran.'
    },
    examples: {
      heading: 'Tiga situasi penolakan.',
      sentence: { label: '1 · Kalimat tunggal — menolak ajakan', ja: '今日[きょう]は外[そと]へ行[い]きたくないです。', translation: 'Hari ini saya tidak ingin pergi ke luar.' },
      dialogue: {
        label: '2 · Dialog — menolak ajakan teman',
        turns: [
          { ja: 'A：明日[あした]、映画[えいが]を見[み]に行[い]きませんか。', translation: 'Besok, mau pergi menonton film?' },
          { ja: 'B：すみません、明日[あした]は見[み]に行[い]きたくないです。', translation: 'Maaf, besok saya tidak ingin pergi menonton.' }
        ],
        note: 'Penolakan sopan memakai すみません + たくないです. Bentuk tanya ajakannya memakai ませんか — jawaban negatifnya memakai たくないです.'
      },
      reading: { label: '3 · Bacaan singkat — hari yang melelahkan', ja: '今日[きょう]は疲[つか]れました。外[そと]へ行[い]きたくないです。ご飯[はん]を作[つく]りたくないです。家[いえ]で休[やす]みたいです。', translation: 'Hari ini saya lelah. Saya tidak ingin pergi ke luar. Saya tidak ingin memasak. Saya ingin beristirahat di rumah. Dua penolakan, satu keinginan.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Yang ditolak itu perbuatan (ada kata kerjanya)? Kalau benda → berhenti, pakai ほしくない (G105).',
        'Ambil masu stem-nya: bentuk ます dibuang ます-nya.',
        'Siapa yang tidak ingin? Saya (pernyataan) atau kamu (pertanyaan) → たくない aman.',
        'Orang ketiga dalam pernyataan? → jangan nyatakan langsung dengan たくない di level ini.'
      ],
      borderlineTitle: 'Kasus batas: tidak ingin vs tidak akan',
      borderline: '行[い]きたくないです (tidak ingin pergi) vs 行[い]きません (tidak pergi / tidak akan pergi). Yang pertama menolak keinginan — mungkin tetap pergi kalau terpaksa. Yang kedua menyatakan tidak pergi. Menolak ajakan dengan たくないです lebih lembut daripada menolak dengan ません, karena yang ditolak hanya keinginannya, bukan perbuatannya.'
    },
    comparison: {
      heading: '～たくない vs ～たい — tidak ingin vs ingin.', leftLabel: '行[い]きたくないです。', rightLabel: '行[い]きたいです。',
      rows: [
        { aspect: 'Makna', left: 'Tidak ingin melakukan', right: 'Ingin melakukan' },
        { aspect: 'Bentuk', left: 'Masu stem ＋ たくないです', right: 'Masu stem ＋ たいです' },
        { aspect: 'Sifat', left: 'たい berubah seperti sifat-i: たくない', right: 'たい berubah seperti sifat-i: たかった (lampau)' }
      ],
      note: 'Pasangan bendanya: ほしい (ingin benda, G105) vs ほしくない (tidak ingin benda). “Tidak ingin mobil” adalah 車[くるま]がほしくないです — bukan 車[くるま]がたくないです.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べるたくないです', right: '食[た]べたくないです', reason: 'たくない menempel pada masu stem (食[た]べ), bukan pada bentuk kamus (食[た]べる).' },
        { wrong: '新[あたら]しい車[くるま]がたくないです', right: '新[あたら]しい車[くるま]がほしくないです', reason: 'たくない tidak menempel ke kata benda. Penolakan terhadap benda memakai ほしくない (G105).' },
        { wrong: '彼[かれ]は日本[にほん]へ行[い]きたくないです（pernyataan datar tentang orang ketiga）', right: 'Cukup: 私[わたし]は日本[にほん]へ行[い]きたくないです / あなたは行[い]きたくないですか', reason: 'Di N5, たい / たくない untuk pernyataan orang pertama dan pertanyaan orang kedua. Keinginan orang ketiga dilaporkan dengan bentuk lain di luar bab ini.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '～たくない = tidak ingin melakukan: masu stem ＋ たくないです, pasangan negatif たいです (G103).',
        'Pernyataan untuk diri sendiri, pertanyaan untuk lawan bicara — bukan pernyataan tentang orang ketiga.',
        'Bendanya yang ditolak? Ganti mesin: N が ほしくないです (G105).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Tolak ajakan teman: katakan kamu tidak ingin pergi ke luar hari ini.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menambahkan “tidak ingin” sebelum kata kerja tanpa mengubah kata kerjanya. Bahasa Jepang mengubah bagian akhir: 行[い]きます menjadi 行[い]きたくないです. “Tidak ingin pergi” juga belum sama dengan memastikan tidak akan pergi — yang ditolak hanya keinginannya.',
  meaning: 'たくないです menyebut penolakan terhadap keinginan melakukan suatu tindakan. Mulai dari bentuk ます, hilangkan ます, lalu tambahkan たくないです. Karena itu, 読[よ]みます menjadi 読[よ]みたくないです; jangan langsung menempelkan たくない pada bentuk kamus.\n\nDalam pernyataan biasa, gunakan pola ini untuk penolakan diri sendiri. Pertanyaan langsung dapat menanyakan penolakan teman, misalnya 何[なに]もしたくないですか. Jangan langsung menganggap penolakan orang ketiga sebagai fakta tanpa konteks pelaporan yang sesuai — batas yang sama dengan たいです (G103). Objek dapat tetap memakai を; pada banyak ungkapan keinginan, が juga dapat menandai objek.\n\nMenolak dengan たくないです lebih lembut daripada menolak dengan ません. 行[い]きたくないです berarti “tidak ingin pergi” — mungkin tetap pergi kalau terpaksa. 行[い]きません berarti “tidak pergi” — keputusannya sudah dibuat. Untuk menolak ajakan secara sopan, たくないです adalah pilihan yang paling wajar di N5.',
  visual: { kind: 'formation', caption: 'Ganti ます, bukan menambahkan たくない sesudah kata kerja lengkap.', items: [
    { label: 'Bentuk sopan awal', form: '読[よ]みます', description: 'Membaca sebagai kegiatan.' },
    { label: 'Pangkal yang dipertahankan', form: '読[よ]み', description: 'Hilangkan hanya ます dari bentuk awal.' },
    { label: 'Tidak ingin melakukan', form: '読[よ]みたくないです', description: 'Tidak ingin membaca, disampaikan dengan sopan.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah yang hendak disampaikan ialah penolakan melakukan tindakan.',
    'Pastikan penolakan itu milikmu, atau tanyakan langsung kepada lawan bicara.',
    'Ambil bentuk ます kata kerjanya lalu hilangkan ます.',
    'Tambahkan たくないです dan periksa bahwa kalimat menyatakan penolakan keinginan, bukan keputusan tidak melakukan.'
  ], borderline: { situation: 'Teman mengajakmu pergi ke luar, tetapi kamu lelah. Kamu mungkin tetap pergi kalau dia memaksa, tetapi sekarang kamu tidak ingin pergi.', choice: '行[い]きたくないです。', reason: 'Ini menyatakan tidak ingin pergi tanpa memastikan tidak akan pergi. 行[い]きません juga gramatikal, tetapi sebagai jawaban pada ajakan itu dapat memberi kesan bahwa kamu sudah memutuskan tidak pergi; penolakan keinginan saja lebih lembut.' } },
  comparison: { title: 'Tidak ingin vs tidak akan', leftLabel: '行[い]きたくないです。', rightLabel: '行[い]きません。', rows: [
    { aspect: 'Isi utama', left: 'Tidak ingin pergi.', right: 'Tidak pergi / tidak akan pergi.' },
    { aspect: 'Status tindakan', left: 'Keinginan ditolak; perbuatan masih mungkin.', right: 'Perbuatan dinyatakan tidak terjadi.' },
    { aspect: 'Bentuk akhir', left: 'Pangkal 行[い]き + たくないです.', right: 'Pangkal 行[い]き + ません.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu lelah dan teman mengajakmu pergi ke luar.', ja: '今日[きょう]は外[そと]へ行[い]きたくないです。', translation: 'Hari ini saya tidak ingin pergi ke luar.', note: '行[い]きたくないです berasal dari 行[い]きます. Kalimat menyatakan penolakan keinginan, bukan keputusan tidak pergi.' },
    { kind: 'dialogue', context: 'Teman mengajakmu menonton film besok, tetapi kamu tidak ingin pergi.', ja: 'A：明日[あした]、映画[えいが]を見[み]に行[い]きませんか。\nB：すみません、明日[あした]は行[い]きたくないです。', translation: 'A: Besok, mau pergi menonton film?\nB: Maaf, besok saya tidak ingin pergi.', note: 'Penolakan sopan memakai すみません + たくないです.' },
    { kind: 'reading', context: 'Kamu menulis perasaanmu setelah hari yang panjang.', ja: 'ご飯[はん]を作[つく]りたくないです。外[そと]へ行[い]きたくないです。家[いえ]で休[やす]みたいです。', translation: 'Saya tidak ingin memasak. Saya tidak ingin pergi ke luar. Saya ingin beristirahat di rumah.', note: 'Dua penolakan (たくないです) dan satu keinginan (たいです) dalam satu bacaan — pasangan G103 dan G104 berdampingan.' }
  ],
  production: { prompt: 'Teman mengajakmu pergi ke luar hari ini. Tolak dengan sopan: katakan kamu tidak ingin pergi ke luar.', given: ['今日[きょう] — hari ini', '外[そと]へ行[い]きます — pergi ke luar', 'すみません — maaf'], rubric: ['Predikat menyatakan penolakan keinginanmu.', 'ます dihilangkan sebelum たくないです; pangkal 行[い]き tetap benar.', 'Penolakan diawali すみません.'], sample: 'すみません、今日[きょう]は外[そと]へ行[い]きたくないです。', translation: 'Maaf, hari ini saya tidak ingin pergi ke luar.', note: 'Nilai apakah kalimatmu menolak keinginan, bukan memutuskan tidak pergi.' },
  questions: [
    { prompt: 'Teman mengajakmu pergi ke luar. Kamu lelah dan tidak ingin pergi. Pilih jawabanmu.', stem: '', options: ['今日[きょう]は外[そと]へ行[い]きません。', '今日[きょう]は外[そと]へ行[い]きました。', '今日[きょう]は外[そと]へ行[い]きたくないです。', '今日[きょう]は外[そと]へ行[い]ってください。'], answer: 2, feedback: ['行[い]きません menyatakan tidak pergi — lebih keras daripada menolak keinginan.', '行[い]きました menyatakan sudah pergi — berlawanan dengan maksud.', 'Tepat. 行[い]きたくないです menyatakan tidak ingin pergi, penolakan yang lembut.', '行[い]ってください adalah permintaan agar orang lain pergi; bukan penolakanmu.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '今日[きょう]は勉強[べんきょう]したくないです。', options: ['Pembicara tidak akan belajar hari ini.', 'Pembicara tidak ingin belajar hari ini.', 'Pembicara sudah selesai belajar hari ini.', 'Pembicara meminta pendengar belajar hari ini.'], answer: 1, feedback: ['Tidak ingin belum berarti tidak akan — perbuatan masih mungkin terjadi.', 'Tepat. したくないです menyatakan penolakan keinginan belajar.', 'Tidak ada pernyataan selesai atau kejadian lampau pada kalimat ini.', 'Kalimat menyatakan penolakan pembicara, bukan permintaan kepada pendengar.'] },
    { prompt: 'Penulis ingin mengatakan “Saya tidak ingin membaca buku ini”. Pilih perbaikan pembentukannya.', stem: 'この本[ほん]を読[よ]むたくないです。', options: ['この本[ほん]を読[よ]みますたくないです。', 'この本[ほん]を読[よ]みたくないです。', 'この本[ほん]を読[よ]みたくありません。', 'この本[ほん]を読[よ]みません。'], answer: 1, feedback: ['ます harus dihilangkan sebelum menambahkan たくないです; jangan menumpuk keduanya.', 'Tepat. 読[よ]みます menghasilkan pangkal 読[よ]み, lalu ditambah たくないです.', 'たくありません adalah bentuk formal dari たくない — di bab ini dipakai たくないです.', 'Kalimat ini gramatikal, tetapi menyatakan tidak membaca; makna penolakan keinginannya hilang.'] },
    { prompt: 'Lengkapi kalimat: seseorang tidak ingin pergi ke Kyoto.', stem: '京都[きょうと]へ行[い]き＿＿。', options: ['たいです', 'たくないです', 'ません', 'ました'], answer: 1, feedback: ['たいです berarti ingin pergi — berlawanan dengan maksud.', 'Tepat. 行[い]きたくないです menyatakan tidak ingin pergi.', 'ません berarti tidak pergi — bukan “tidak ingin pergi”.', 'ました berarti sudah pergi — berlawanan dengan maksud.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]み → 読[よ]みたくないです。', note: 'Hilangkan ます, pertahankan pangkal, lalu tambahkan たくないです.' }], rows: [
    { base: '書[か]きます', formed: '書[か]きたくないです。', note: 'Pangkalnya 書[か]き.' },
    { base: '食[た]べます', formed: '食[た]べたくないです。', note: 'Pangkalnya 食[た]べ.' },
    { base: 'します', formed: 'したくないです。', note: 'Pangkalnya し.' },
    { base: '来[き]ます', formed: '来[き]たくないです。', note: 'Pangkal 来[き] tetap dibaca き.' }
  ], note: 'Mulai dari bentuk ます yang benar; jangan menambahkan たくない pada bentuk kamus atau setelah ます yang masih utuh.' },
  mistakes: [
    { wrong: '行[い]くたくないです。', right: '行[い]きたくないです。', reason: 'Gunakan pangkal 行[い]き dari 行[い]きます, bukan bentuk kamus 行[い]く.' },
    { wrong: '新[あたら]しい車[くるま]がたくないです。', right: '新[あたら]しい車[くるま]がほしくないです。', reason: 'たくない tidak menempel ke kata benda; penolakan terhadap benda memakai ほしくない (G105).' }
  ]
};
