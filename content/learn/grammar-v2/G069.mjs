export default {
  id: 'G069',
  title: 'Bentuk plain negatif: Vない',
  heading: 'Vない — “tidak...” dalam bentuk plain.',
  definition: 'Bahasa Indonesia menyangkal dengan “tidak” di depan kata kerja. Bahasa Jepang mengubah ujung kata kerjanya: bentuk plain negatif Vない. Ia pasangan kasual dari Vません, dan seperti Vる (G068), ia diturunkan dari bentuk kamus.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '書[か]く → 書[か]かない', label: 'V1 · BARIS-A + ない', note: 'Akhiran kamus baris-u ganti ke baris-a: く → か' },
      { form: '食[た]べる → 食[た]べない', label: 'V2 · + ない', note: 'Buang る, tambah ない' },
      { form: 'しない / 来[こ]ない', label: 'V3 · TIDAK BERATURAN', note: 'する → しない, 来[く]る → 来[こ]ない' }
    ],
    caption: '書[か]かない — “tidak menulis” dalam bentuk plain. Lawan kasualnya Vません, lawan positifnya Vる (G068).',
    example: { ja: '私[わたし]は今朝[けさ]、ご飯[はん]を食[た]べない。', translation: 'Saya tidak makan nasi pagi ini. (gaya kasual, antar teman)' }
  },
  verbPages: {
    formation: {
      heading: 'Dari bentuk kamus ke Vない.', pattern: 'V1: akhiran kamus baris-u → baris-a ＋ ない · V2: buang る ＋ ない · V3: しない / 来[こ]ない',
      groups: [
        { group: 'V1 (godan)', verb: '書[か]きます', stem: '書[か]く', result: '書[か]かない' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べる', result: '食[た]べない' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'する / 来[く]る', result: 'しない / 来[こ]ない' }
      ],
      variants: [
        { use: 'V1 lain', ja: '話[はな]す → 話[はな]さない。', translation: 'Tidak berbicara.' },
        { use: 'V1 khusus う', ja: '買[か]う → 買[か]わない。', translation: 'Tidak membeli. う → わ, bukan あ.' },
        { use: 'V1 lain', ja: '飲[の]む → 飲[の]まない。', translation: 'Tidak minum.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai ます sebelum ない (× 食[た]べますない) dan jangan lupa pengecualian う → わ. Pengecualian lain: あります → ない (bukan あらない).'
    },
    examples: {
      heading: 'Tiga situasi penyangkalan.',
      sentence: { label: '1 · Kalimat tunggal — kebiasaan', ja: '私[わたし]は肉[にく]を食[た]べない。', translation: 'Saya tidak makan daging.' },
      dialogue: {
        label: '2 · Dialog — antar teman',
        turns: [
          { ja: 'A：明日[あした]、学校[がっこう]へ行[い]く？', translation: 'Besok, kamu pergi ke sekolah?' },
          { ja: 'B：ううん、行[い]かない。', translation: 'Tidak, saya tidak pergi.' }
        ],
        note: 'Jawaban kasual memakai Vない. Jawaban sopannya adalah 行[い]きません (U04).'
      },
      reading: { label: '3 · Bacaan singkat — hari Minggu', ja: '日曜日[にちようび]、私[わたし]は働[はたら]かない。テレビを見[み]ない。本[ほん]を読[よ]む。', translation: 'Hari Minggu, saya tidak bekerja. Tidak menonton TV. Saya membaca buku.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kata kerjanya dan kelompoknya: V1, V2, atau V3.',
        'V1: ubah akhiran kamus ke baris-a lalu tambah ない (う → わ). V2: buang る, tambah ない.',
        'V3: hafalkan しない dan 来[こ]ない. Ingat あります → ない.',
        'Periksa lawan bicara: teman dekat → Vない boleh; guru atau orang yang dihormati → pakai Vません.'
      ],
      borderlineTitle: 'Kasus batas: menjawab “tidak” kepada guru',
      borderline: 'Kepada 先生[せんせい], jawaban 行[い]かない terdengar kasar meski artinya benar. Yang sopan adalah 行[い]きません. Vない bukan bentuk “salah” — ia bentuk yang salah alamat, sama seperti Vる (G068).'
    },
    comparison: {
      heading: 'Vない vs Vません — sama-sama “tidak”, beda sopan santun.', leftLabel: 'Vない (plain)', rightLabel: 'Vません (sopan)',
      rows: [
        { aspect: 'Kesan', left: 'Kasual, antar teman dekat', right: 'Sopan, untuk umum' },
        { aspect: 'Dibuat dari', left: 'Bentuk kamus + ない', right: 'Masu stem + ません' },
        { aspect: 'Contoh', left: '行[い]かない。', right: '行[い]きません。' }
      ],
      note: 'Artinya sama. Pilih berdasarkan lawan bicara, bukan berdasarkan makna.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '食[た]べますない', right: '食[た]べない', reason: 'Buang ます dan る dulu; ない menempel pada masu stem (V2), bukan pada ます.' },
        { wrong: '買[か]う → 買[か]あない', right: '買[か]う → 買[か]わない', reason: 'Kata kerja berakhiran う memakai わ, bukan あ: う → わない.' },
        { wrong: '来[き]ます → 来[き]ない', right: '来[き]ます → 来[こ]ない', reason: '来[く]る tidak beraturan: bentuk negatifnya 来[こ]ない.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vない = bentuk plain negatif: V1 baris-a + ない, V2 buang る + ない, V3 hafalkan しない / 来[こ]ない.',
        'Pasangan sopannya Vません; pasangan positifnya Vる (G068).',
        'Ingat dua pengecualian: う → わない dan あります → ない.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan kepada teman dekatmu: hari Minggu kamu tidak bekerja dan tidak menonton TV.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menyangkal dengan “tidak” tanpa mengubah kata kerja. Bahasa Jepang mengubah ujungnya: 行[い]きます menjadi 行[い]きません (sopan) atau 行[い]かない (plain). Bentuk plain negatif diturunkan dari bentuk kamus, bukan dari bentuk ます.',
  meaning: 'Vない menyatakan “tidak melakukan” dengan gaya kasual. Pembentukannya berangkat dari bentuk kamus (G068): V1 mengubah akhiran kamus dari baris-u ke baris-a lalu menambah ない (書[か]く → 書[か]かない, 話[はな]す → 話[はな]さない), V2 membuang る lalu menambah ない (食[た]べる → 食[た]べない), dan V3 dihafalkan (する → しない, 来[く]る → 来[こ]ない).\n\nAda dua pengecualian yang wajib dihafal. Kata kerja V1 berakhiran う tidak memakai あ, melainkan わ: 買[か]う → 買[か]わない, 会[あ]う → 会[あ]わない. Dan kata kerja keberadaan あります punya negatif plain yang sama sekali berbeda: ない.\n\nVない adalah pasangan kasual dari Vません yang sudah kamu kenal sejak U04. Maknanya identik; yang membedakan hanya lawan bicara. Kepada teman dekat, 行[い]かない terdengar alami; kepada 先生[せんせい], pakai 行[い]きません.',
  visual: { kind: 'formation', caption: 'Dari bentuk kamus ke Vない: ubah akhiran ke baris-a, lalu tambah ない.', items: [
    { label: 'Bentuk kamus', form: '書[か]く', description: 'Menulis (G068).' },
    { label: 'Baris-a', form: '書[か]か', description: 'Akhiran く berubah menjadi か.' },
    { label: 'Bentuk plain negatif', form: '書[か]かない', description: 'Tidak menulis, gaya kasual.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu menyangkal suatu kegiatan.',
    'Tentukan kelompok kata kerjanya dan bentuk kamusnya (G068).',
    'Ubah akhiran kamus ke baris-a (V1) atau buang る (V2), lalu tambah ない.',
    'Periksa lawan bicara: teman dekat → Vない; guru → Vません.'
  ], borderline: { situation: 'Teman dekat bertanya apakah besok kamu pergi ke sekolah. Kamu tidak pergi.', choice: 'ううん、行[い]かない。', reason: 'Antar teman dekat, Vない adalah jawaban yang alami. 行[い]きません juga benar, tetapi terlalu formal untuk percakapan ini.' } },
  comparison: { title: 'Menyangkal dengan gaya kasual atau sopan', leftLabel: '行[い]かない。', rightLabel: '行[い]きません。', rows: [
    { aspect: 'Isi utama', left: 'Tidak pergi.', right: 'Tidak pergi.' },
    { aspect: 'Tingkat kesopanan', left: 'Kasual — antar teman dekat.', right: 'Sopan — untuk umum.' },
    { aspect: 'Dibuat dari', left: 'Bentuk kamus 行[い]く + ない.', right: 'Masu stem 行[い]き + ません.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu bercerita kepada teman dekat tentang makanan yang tidak kamu makan.', ja: '私[わたし]は肉[にく]を食[た]べない。', translation: 'Saya tidak makan daging.', note: '食[た]べる → 食[た]べない (V2). Kalimat kasual antar teman.' },
    { kind: 'dialogue', context: 'Teman dekat menanyakan apakah besok kamu pergi ke sekolah.', ja: 'A：明日[あした]、学校[がっこう]へ行[い]く？\nB：ううん、行[い]かない。', translation: 'A: Besok, kamu pergi ke sekolah?\nB: Tidak, saya tidak pergi.', note: 'Pertanyaan kasual dijawab dengan Vない: 行[い]く → 行[い]かない.' },
    { kind: 'reading', context: 'Kamu menulis kegiatan hari Minggumu dengan gaya kasual.', ja: '日曜日[にちようび]、私[わたし]は働[はたら]かない。テレビを見[み]ない。本[ほん]を読[よ]む。', translation: 'Hari Minggu, saya tidak bekerja. Tidak menonton TV. Saya membaca buku.', note: 'Dua penyangkalan Vない (働[はたら]かない, 見[み]ない) dan satu bentuk kamus positif (読[よ]む).' }
  ],
  production: { prompt: 'Katakan kepada teman dekatmu: hari Minggu kamu tidak bekerja dan tidak menonton TV.', given: ['日曜日[にちようび] — hari Minggu', '働[はたら]きます — bekerja', 'テレビを見[み]ます — menonton TV'], rubric: ['Kedua kata kerja memakai Vない.', '働[はたら]きます menjadi 働[はたら]かない dan 見[み]ます menjadi 見[み]ない.', 'Objek televisi memakai を.'], sample: '日曜日[にちようび]、私[わたし]は働[はたら]かない。テレビを見[み]ない。', translation: 'Hari Minggu, saya tidak bekerja. Saya tidak menonton TV.', note: 'Kalimat ini untuk teman dekat; kepada guru, pakai 働[はたら]きません dan 見[み]ません.' },
  questions: [
    { prompt: 'Teman dekat bertanya apakah kamu makan daging. Kamu tidak makan daging. Pilih jawaban yang kasual dan benar.', stem: '', options: ['肉[にく]を食[た]べます。', '肉[にく]を食[た]べる。', '肉[にく]を食[た]べない。', '肉[にく]を食[た]べません。'], answer: 2, feedback: ['食[た]べます adalah bentuk sopan yang menyatakan “makan daging” — maknanya berlawanan dengan maksudmu, dan gaya sopannya juga tidak cocok untuk jawaban kasual kepada teman dekat.', 'Artinya “makan daging” — berlawanan dengan maksudmu.', 'Tepat. 食[た]べない adalah Vない dari 食[た]べる, cocok untuk teman dekat.', 'Artinya benar, tetapi bentuk sopan; konteks ini kasual antar teman.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: '明日[あした]、私[わたし]は学校[がっこう]へ行[い]かない。', options: ['Pembicara pergi ke sekolah besok.', 'Pembicara tidak pergi ke sekolah besok, dengan gaya kasual.', 'Pembicara sudah pergi ke sekolah kemarin.', 'Pembicara meminta pendengar tidak pergi ke sekolah.'], answer: 1, feedback: ['行[い]かない adalah bentuk negatif, bukan positif.', 'Tepat. 行[い]かない = tidak pergi, dan bentuk plain menandakan gaya kasual.', 'Tidak ada penanda lampau; 明日[あした] menunjuk besok.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan kepada pendengar.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '私[わたし]は買[か]あない。', options: ['私[わたし]は買[か]わない。', '私[わたし]は買[か]いません。', '私[わたし]は買[か]う。', '私[わたし]は買[か]った。'], answer: 0, feedback: ['Tepat. Kata kerja berakhiran う memakai わ: 買[か]う → 買[か]わない.', 'Artinya benar, tetapi bentuk sopan; kalimat asal memakai bentuk plain.', 'Artinya “membeli” — maknanya berubah menjadi positif.', 'Bentuk lampau; kalimat asal menyatakan penolakan saat ini, bukan kejadian lampau.'] },
    { prompt: 'Lengkapi kalimat kasual berikut.', stem: '今日[きょう]、私[わたし]はコーヒーを＿＿。', options: ['飲[の]みます', '飲[の]む', '飲[の]まない', '飲[の]んだ'], answer: 2, feedback: ['Bentuk sopan positif; kalimat ini membutuhkan bentuk negatif kasual.', 'Bentuk kamus positif; kalimat ini membutuhkan bentuk negatif.', 'Tepat. 飲[の]みます → 飲[の]む → 飲[の]まない.', 'Bentuk lampau positif; bukan negatif kasual.'] }
  ],
  formation: { steps: [{ from: '書[か]く', to: '書[か]か → 書[か]かない。', note: 'Ubah akhiran kamus ke baris-a, lalu tambah ない.' }], rows: [
    { base: '書[か]きます', formed: '書[か]かない。', note: 'V1: く → か + ない.' },
    { base: '買[か]います', formed: '買[か]わない。', note: 'V1: う → わ + ない.' },
    { base: '食[た]べます', formed: '食[た]べない。', note: 'V2: buang る + ない.' },
    { base: '来[き]ます', formed: '来[こ]ない。', note: 'V3: tidak beraturan.' }
  ], note: 'Berangkat dari bentuk kamus (G068), bukan dari bentuk ます. Ingat: あります → ない.' },
  mistakes: [
    { wrong: '食[た]べますない', right: '食[た]べない', reason: 'Buang ます dan る dulu; ない menempel pada masu stem, bukan pada ます.' },
    { wrong: '買[か]う → 買[か]あない', right: '買[か]う → 買[か]わない', reason: 'Kata kerja berakhiran う memakai わ, bukan あ.' }
  ]
};
