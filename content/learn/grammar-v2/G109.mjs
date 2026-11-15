export default {
  id: 'G109',
  title: 'Menerangkan kata benda dengan Vる＋N',
  heading: '“Buku yang (akan) dibaca” — kata kerja menerangkan benda.',
  definition: 'Kata kerja bentuk kamus (Vる) dapat ditaruh tepat sebelum kata benda untuk menerangkannya: 読[よ]む本[ほん] berarti “buku yang (akan) dibaca”. Tidak ada partikel penghubung — kata kerja langsung menempel pada kata bendanya. Nuansanya: akan dilakukan, sedang dilakukan, atau biasa dilakukan — belum selesai.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '読[よ]む', label: 'BENTUK KAMUS', note: '読[よ]みます → 読[よ]む' },
      { form: '（langsung menempel）', label: 'TANPA PARTIKEL', note: 'tidak ada の atau が di antaranya' },
      { form: '本[ほん]', label: 'KATA BENDA', note: 'benda yang diterangkan' }
    ],
    caption: '読[よ]む本[ほん] — “buku yang (akan) dibaca”.',
    example: { ja: 'これは明日[あした]読[よ]む本[ほん]です。', translation: 'Ini buku yang akan saya baca besok. Vる menandai “belum dilakukan”.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk kamus, langsung tempel ke kata benda.', pattern: 'V-kamus ＋ N',
      groups: [
        { group: 'V1 (godan)', verb: '読[よ]みます', stem: '読[よ]む', result: '読[よ]む本[ほん]（buku yang dibaca）' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べる', result: '食[た]べるもの（hal yang dimakan）' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'する / 来[く]る', result: 'する仕事[しごと] / 来[く]る人[ひと]' }
      ],
      variants: [
        { use: 'Dengan tempat', ja: '住[す]む町[まち]', translation: 'Kota tempat tinggal.' },
        { use: 'Dengan orang', ja: '日本語[にほんご]を教[おし]える先生[せんせい]', translation: 'Guru yang mengajar bahasa Jepang.' },
        { use: 'Negatif', ja: '読[よ]まない本[ほん]', translation: 'Buku yang tidak dibaca.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menyisipkan の atau が antara kata kerja dan kata benda. 読[よ]むの本[ほん] salah — modifikasi nomina tidak memakai penghubung. Dan jangan memakai bentuk ます: 読[よ]みます本[ほん] salah — selalu bentuk kamus (atau bentuk ta untuk yang sudah selesai, G110).'
    },
    examples: {
      heading: 'Tiga situasi modifikasi nomina.',
      sentence: { label: '1 · Kalimat tunggal — benda yang akan dipakai', ja: 'これは明日[あした]読[よ]む本[ほん]です。', translation: 'Ini buku yang akan saya baca besok.' },
      dialogue: {
        label: '2 · Dialog — mencari orang',
        turns: [
          { ja: 'A：日本語[にほんご]を教[おし]える先生[せんせい]はどこにいますか。', translation: 'Guru yang mengajar bahasa Jepang ada di mana?' },
          { ja: 'B：あの部屋[へや]にいます。', translation: 'Ada di ruangan itu.' }
        ],
        note: '日本語[にほんご]を教[おし]える先生[せんせい] — kata kerja 教[おし]える menerangkan 先生[せんせい] tanpa partikel penghubung.'
      },
      reading: { label: '3 · Bacaan singkat — kota saya', ja: '私[わたし]の町[まち]は小[ち]さい町[まち]です。住[す]む人[ひと]は少[すく]ないです。でも、買[か]い物[もの]をする店[みせ]は多[おお]いです。', translation: 'Kota saya adalah kota kecil. Orang yang tinggal di sana sedikit. Tetapi toko tempat berbelanja banyak. Tiga modifikasi nomina dalam satu bacaan.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah kata benda itu perlu diterangkan dengan suatu perbuatan?',
        'Apakah perbuatan itu belum selesai — akan, sedang, atau biasa dilakukan?',
        'Ubah kata kerjanya ke bentuk kamus.',
        'Taruh bentuk kamus tepat sebelum kata benda, tanpa partikel di antaranya.'
      ],
      borderlineTitle: 'Kasus batas: Vる＋N vs Vた＋N',
      borderline: '明日[あした]読[よ]む本[ほん] (buku yang akan dibaca besok) vs 昨日[きのう]読[よ]んだ本[ほん] (buku yang dibaca kemarin). Kata kerja yang sama, kata benda yang sama — yang membedakan hanya waktunya: belum selesai → Vる (G109); sudah selesai → Vた (G110). Penanda waktu 明日[あした] dan 昨日[きのう] membantu memilih.'
    },
    comparison: {
      heading: 'Vる＋N vs Vた＋N — belum vs sudah.', leftLabel: '明日[あした]読[よ]む本[ほん]', rightLabel: '昨日[きのう]読[よ]んだ本[ほん]',
      rows: [
        { aspect: 'Waktu perbuatan', left: 'Belum selesai: akan / sedang / biasa', right: 'Sudah selesai' },
        { aspect: 'Bentuk kata kerja', left: 'Bentuk kamus (Vる)', right: 'Bentuk ta (Vた)' },
        { aspect: 'Contoh', left: '買[か]う本[ほん] — buku yang akan dibeli', right: '買[か]った本[ほん] — buku yang sudah dibeli' }
      ],
      note: 'Pasangan dekat lainnya adalah のが好[す]き (G100): 泳[およ]ぐのが好[す]きです memakai の untuk membungkus kata kerja menjadi kata benda tersendiri. Modifikasi nomina tidak memakai の — kata kerjanya langsung menempel pada kata benda yang diterangkan.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '読[よ]むの本[ほん]', right: '読[よ]む本[ほん]', reason: 'Modifikasi nomina tidak memakai penghubung の — kata kerja langsung menempel pada kata benda.' },
        { wrong: '読[よ]みます本[ほん]', right: '読[よ]む本[ほん]', reason: 'Yang menempel pada kata benda adalah bentuk kamus, bukan bentuk ます.' },
        { wrong: '昨日[きのう]読[よ]む本[ほん]', right: '昨日[きのう]読[よ]んだ本[ほん]', reason: 'Perbuatan yang sudah selesai kemarin memakai bentuk ta (G110), bukan bentuk kamus.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Vる＋N = kata kerja bentuk kamus menerangkan kata benda, tanpa penghubung.',
        'Nuansanya belum selesai: akan, sedang, atau biasa dilakukan.',
        'Sudah selesai? Ganti bentuknya: Vた＋N (G110).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: “Ini buku yang akan saya baca besok.”' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai kata “yang” untuk menghubungkan: “buku yang akan dibaca”. Bahasa Jepang tidak memakai kata penghubung sama sekali: 読[よ]む本[ほん] — kata kerja langsung menempel pada kata benda. Urutannya juga terbalik dari Indonesia: kata kerja dulu, kata benda kemudian.',
  meaning: 'Vる＋N dipakai ketika sebuah kata benda perlu diterangkan dengan perbuatan yang belum selesai. 読[よ]む本[ほん] berarti “buku yang (akan) dibaca” — bukunya belum dibaca, atau biasa dibaca. Kata kerja ditaruh dalam bentuk kamus tepat sebelum kata benda, tanpa partikel apa pun di antaranya.\n\nPola ini dipakai untuk tiga nuansa “belum selesai”: akan dilakukan (明日[あした]読[よ]む本[ほん]), sedang dilakukan (今[いま]読[よ]んでいる本[ほん] — perhatikan, di sini bentuknya tetap kamus 読[よ]む, bukan ています), dan biasa dilakukan (毎日[まいにち]読[よ]む本[ほん]). Yang penting adalah perbuatannya belum selesai pada saat dibicarakan.\n\nBedakan dengan Vた＋N (G110): perbuatan yang sudah selesai memakai bentuk ta. 昨日[きのう]読[よ]んだ本[ほん] berarti “buku yang dibaca kemarin”. Satu-satunya perbedaan antara G109 dan G110 adalah waktu perbuatan itu — belum atau sudah selesai.',
  visual: { kind: 'formation', caption: 'Kata kerja menempel langsung — tidak ada “yang”, tidak ada の.', items: [
    { label: 'BENTUK KAMUS', form: '読[よ]む', description: 'dari 読[よ]みます' },
    { label: 'TANPA PENGHUBUNG', form: '（langsung）', description: 'tidak ada の atau が' },
    { label: 'KATA BENDA', form: '読[よ]む本[ほん]', description: 'buku yang (akan) dibaca' }
  ] },
  decisions: { steps: [
    'Tanyakan: apakah kata benda ini perlu diterangkan dengan suatu perbuatan?',
    'Apakah perbuatan itu belum selesai?',
    'Ubah kata kerjanya ke bentuk kamus.',
    'Taruh bentuk kamus tepat sebelum kata benda, tanpa partikel.'
  ], borderline: { situation: 'Kamu menunjukkan buku kepada teman dan berkata buku itu akan kamu baca besok.', choice: 'これは明日[あした]読[よ]む本[ほん]です。', reason: 'Perbuatan membaca belum terjadi — besok. Bentuk kamus Vる menandai “belum selesai”; bentuk ta (G110) akan berarti sudah dibaca.' } },
  comparison: { title: 'Belum dibaca vs sudah dibaca', leftLabel: '明日[あした]読[よ]む本[ほん]', rightLabel: '昨日[きのう]読[よ]んだ本[ほん]', rows: [
    { aspect: 'Isi utama', left: 'Buku yang akan dibaca besok.', right: 'Buku yang dibaca kemarin.' },
    { aspect: 'Waktu', left: 'Belum selesai.', right: 'Sudah selesai.' },
    { aspect: 'Bentuk', left: 'Bentuk kamus.', right: 'Bentuk ta.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menunjukkan buku yang akan kamu baca besok.', ja: 'これは明日[あした]読[よ]む本[ほん]です。', translation: 'Ini buku yang akan saya baca besok.', note: '読[よ]む本[ほん]: bentuk kamus 読[よ]む menerangkan 本[ほん]; perbuatan belum terjadi.' },
    { kind: 'dialogue', context: 'Kamu mencari guru yang mengajar bahasa Jepang.', ja: 'A：日本語[にほんご]を教[おし]える先生[せんせい]はどこにいますか。\nB：あの部屋[へや]にいます。', translation: 'A: Guru yang mengajar bahasa Jepang ada di mana?\nB: Ada di ruangan itu.', note: '教[おし]える先生[せんせい]: kata kerja 教[おし]える menerangkan 先生[せんせい] tanpa penghubung.' },
    { kind: 'reading', context: 'Kamu menulis tentang kota tempat kamu tinggal.', ja: '私[わたし]の町[まち]は小[ち]さい町[まち]です。住[す]む人[ひと]は少[すく]ないです。買[か]い物[もの]をする店[みせ]は多[おお]いです。', translation: 'Kota saya adalah kota kecil. Orang yang tinggal di sana sedikit. Toko tempat berbelanja banyak.', note: 'Tiga modifikasi nomina: 住[す]む人[ひと]、買[か]い物[もの]をする店[みせ] — semuanya perbuatan yang biasa dilakukan.' }
  ],
  production: { prompt: 'Tunjukkan sebuah buku dan katakan itu buku yang akan kamu baca besok.', given: ['これ — ini', '明日[あした] — besok', '読[よ]みます — membaca', '本[ほん] — buku'], rubric: ['Kata kerja memakai bentuk kamus.', 'Bentuk kamus menempel langsung pada 本[ほん] tanpa penghubung.', '明日[あした] menunjukkan perbuatan belum terjadi.'], sample: 'これは明日[あした]読[よ]む本[ほん]です。', translation: 'Ini buku yang akan saya baca besok.', note: 'Jangan memakai 読[よ]みます atau 読[よ]むの — bentuk kamus langsung menempel.' },
  questions: [
    { prompt: 'Kamu menunjukkan buku yang akan kamu baca besok. Pilih kalimatmu.', stem: '', options: ['これは明日[あした]読[よ]みます本[ほん]です。', 'これは明日[あした]読[よ]むの本[ほん]です。', 'これは明日[あした]読[よ]む本[ほん]です。', 'これは明日[あした]読[よ]んだ本[ほん]です。'], answer: 2, feedback: ['Bentuk ます tidak bisa menerangkan kata benda — pakai bentuk kamus.', 'Modifikasi nomina tidak memakai の sebagai penghubung.', 'Tepat. 読[よ]む本[ほん]: bentuk kamus menerangkan buku yang akan dibaca.', '読[よ]んだ berarti sudah dibaca — padahal bukunya akan dibaca besok (G110).'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: 'これは明日[あした]読[よ]む本[ほん]です。', options: ['Buku itu sudah dibaca kemarin.', 'Buku itu akan dibaca besok.', 'Buku itu sedang dibaca sekarang.', 'Buku itu tidak akan dibaca.'], answer: 1, feedback: ['“Sudah dibaca” memakai bentuk ta: 読[よ]んだ本[ほん] (G110).', 'Tepat. Vる＋N dengan 明日[あした] berarti buku yang akan dibaca besok.', '“Sedang dibaca” tetap memakai bentuk kamus 読[よ]む, tetapi penanda waktunya bukan 明日[あした].', 'Kalimat ini menyatakan buku akan dibaca — bukan tidak akan dibaca.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '日本語[にほんご]を教[おし]えるの先生[せんせい]はどこにいますか。', options: ['日本語[にほんご]を教[おし]える先生[せんせい]はどこにいますか。', '日本語[にほんご]を教[おし]えます先生[せんせい]はどこにいますか。', '日本語[にほんご]を教[おし]えた先生[せんせい]はどこにいますか。', '日本語[にほんご]を教[おし]えるの先生[せんせい]はどこですか。'], answer: 0, feedback: ['Tepat. Buang の — kata kerja langsung menempel pada 先生[せんせい].', 'Bentuk ます tidak bisa menerangkan kata benda.', '教[おし]えた berarti sudah mengajar (lampau) — bukan guru yang sedang mengajar (G110).', 'Mengubah います menjadi です tidak memperbaiki kesalahan の-nya.'] },
    { prompt: 'Lengkapi kalimat: “kota tempat saya tinggal”.', stem: '私[わたし]が＿＿町[まち]は小[ち]さいです。', options: ['住[す]みます', '住[す]む', '住[す]んだ', '住[す]んでいます'], answer: 1, feedback: ['Bentuk ます tidak bisa menerangkan kata benda.', 'Tepat. 住[す]む町[まち] = kota tempat tinggal.', '住[す]んだ berarti sudah tinggal (lampau) — bukan tempat tinggal sekarang (G110).', 'ています tidak dipakai untuk menerangkan kata benda di pola ini.'] }
  ],
  formation: { steps: [{ from: '読[よ]みます', to: '読[よ]む → 読[よ]む本[ほん]。', note: 'Ubah ke bentuk kamus, lalu tempel langsung pada kata benda.' }], rows: [
    { base: '書[か]きます', formed: '書[か]く手紙[てがみ]。', note: 'Surat yang (akan) ditulis.' },
    { base: '食[た]べます', formed: '食[た]べるもの。', note: 'Hal yang (akan) dimakan.' },
    { base: 'します', formed: 'する仕事[しごと]。', note: 'Pekerjaan yang (akan) dilakukan.' },
    { base: '来[き]ます', formed: '来[く]る人[ひと]。', note: 'Orang yang (akan) datang.' }
  ], note: 'Selalu bentuk kamus. Bentuk ます, bentuk te, dan の tidak pernah muncul antara kata kerja dan kata benda di pola ini.' },
  mistakes: [
    { wrong: '読[よ]むの本[ほん]', right: '読[よ]む本[ほん]', reason: 'Modifikasi nomina tidak memakai penghubung の.' },
    { wrong: '読[よ]みます本[ほん]', right: '読[よ]む本[ほん]', reason: 'Yang menerangkan kata benda adalah bentuk kamus, bukan bentuk ます.' }
  ]
};
