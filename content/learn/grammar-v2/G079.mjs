export default {
  id: 'G079',
  title: 'Ketika...: 〜とき (klausa kata kerja)',
  heading: '〜とき — “ketika...”.',
  definition: 'Bahasa Indonesia menaruh “ketika” di depan kegiatan: “Ketika pergi ke Jepang, saya membeli tas.” Bahasa Jepang menempelkan とき langsung pada kata kerja: 行[い]くとき. Bentuk kata kerjanya menentukan waktu: Vるとき untuk yang belum terjadi, Vたとき untuk yang sudah terjadi.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: 'Vる + とき', label: 'BELUM TERJADI', note: '行[い]くとき — ketika (akan) pergi' },
      { form: 'Vた + とき', label: 'SUDAH TERJADI', note: '行[い]ったとき — ketika (sudah) pergi' },
      { form: 'Vない + とき', label: 'NEGATIF', note: '行[い]かないとき — ketika tidak pergi' }
    ],
    caption: '日本[にほん]へ行[い]くとき、かばんを買[か]います — “Ketika pergi ke Jepang, saya membeli tas.”',
    example: { ja: 'ご飯[はん]を食[た]べるとき、手[て]を洗[あら]います。', translation: 'Ketika makan, saya mencuci tangan.' }
  },
  verbPages: {
    formation: {
      heading: 'Kata kerja plain + とき, lalu kalimat utama.', pattern: 'Vる / Vない / Vた ＋ とき、Vます',
      groups: [
        { group: 'Vる (non-lampau)', verb: '行[い]きます', stem: '行[い]く', result: '行[い]くとき' },
        { group: 'Vた (lampau)', verb: '行[い]きます', stem: '行[い]った', result: '行[い]ったとき' },
        { group: 'Vない (negatif)', verb: '行[い]きます', stem: '行[い]かない', result: '行[い]かないとき' }
      ],
      variants: [
        { use: 'Kebiasaan', ja: 'ご飯[はん]を食[た]べるとき、手[て]を洗[あら]います。', translation: 'Ketika makan, saya mencuci tangan.' },
        { use: 'Pengalaman lampau', ja: '日本[にほん]に来[き]たとき、日本語[にほんご]がわかりませんでした。', translation: 'Ketika datang ke Jepang, saya tidak mengerti bahasa Jepang.' },
        { use: 'Masa kecil', ja: '子[こ]どものとき、よく公園[こうえん]で遊[あそ]びました。', translation: 'Waktu kecil, saya sering bermain di taman.' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai bentuk ます sebelum とき (× 行[い]きますとき). Kata benda memakai のとき (子[こ]どものとき), bukan とき langsung — itu varian kata benda dari pola yang sama.'
    },
    examples: {
      heading: 'Tiga situasi “ketika”.',
      sentence: { label: '1 · Kalimat tunggal — kebiasaan', ja: 'ご飯[はん]を食[た]べるとき、手[て]を洗[あら]います。', translation: 'Ketika makan, saya mencuci tangan.' },
      dialogue: {
        label: '2 · Dialog — menanyakan waktu',
        turns: [
          { ja: 'A：日本[にほん]へ行[い]くとき、何[なに]を買[か]いますか。', translation: 'Ketika pergi ke Jepang, kamu membeli apa?' },
          { ja: 'B：かばんを買[か]います。', translation: 'Saya membeli tas.' }
        ],
        note: 'Pertanyaan memakai Vるとき karena keberangkatannya belum terjadi.'
      },
      reading: { label: '3 · Bacaan singkat — dulu dan sekarang', ja: '子[こ]どものとき、よく公園[こうえん]で遊[あそ]びました。日本[にほん]に来[き]たとき、日本語[にほんご]がわかりませんでした。', translation: 'Waktu kecil, saya sering bermain di taman. Ketika datang ke Jepang, saya tidak mengerti bahasa Jepang.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Tentukan kegiatan dalam klausa “ketika” dan kegiatan utama.',
        'Tentukan waktunya: belum terjadi → Vる; sudah terjadi → Vた; negatif → Vない.',
        'Ubah kata kerja klausa ke bentuk plain itu, lalu tempelkan とき.',
        'Tulis kalimat utama — boleh ます atau ました, sesuai waktunya.'
      ],
      borderlineTitle: 'Kasus batas: 行[い]くとき vs 行[い]ったとき',
      borderline: 'Kalimat 日本[にほん]へ行[い]くとき、かばんを買[か]います berarti membeli tas sebelum berangkat — keberangkatan belum terjadi. Kalimat 日本[にほん]へ行[い]ったとき、かばんを買[か]いました berarti membeli tas sesudah tiba — keberangkatan sudah terjadi. Satu huruf た membalik urutannya: Vるとき = sebelum/saat akan, Vたとき = sesudah/saat sudah.'
    },
    comparison: {
      heading: 'Vるとき vs Vたとき — belum vs sudah.', leftLabel: 'Vるとき', rightLabel: 'Vたとき',
      rows: [
        { aspect: 'Waktu klausa', left: 'Belum terjadi / kebiasaan', right: 'Sudah terjadi' },
        { aspect: 'Hubungan dengan kalimat utama', left: 'Kegiatan utama terjadi sebelum atau saat klausa', right: 'Kegiatan utama terjadi sesudah klausa' },
        { aspect: 'Contoh', left: '日本[にほん]へ行[い]くとき、かばんを買[か]います。', right: '日本[にほん]へ行[い]ったとき、かばんを買[か]いました。' }
      ],
      note: 'Perhatikan contohnya: kalimat pertama membeli sebelum berangkat, kalimat kedua membeli sesudah tiba.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '日本[にほん]へ行[い]きますとき、かばんを買[か]います。', right: '日本[にほん]へ行[い]くとき、かばんを買[か]います。', reason: 'Sebelum とき hanya boleh bentuk plain, bukan bentuk ます.' },
        { wrong: '日本[にほん]へ行[い]くとき、かばんを買[か]いました。（maksud: membeli sesudah tiba）', right: '日本[にほん]へ行[い]ったとき、かばんを買[か]いました。', reason: 'Kalau keberangkatannya sudah terjadi, klausa memakai Vた, bukan Vる.' },
        { wrong: '子[こ]どもとき、公園[こうえん]で遊[あそ]びました。', right: '子[こ]どものとき、公園[こうえん]で遊[あそ]びました。', reason: 'Kata benda sebelum とき memakai の: 子[こ]どものとき.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜とき = ketika: kata kerja plain + とき.',
        'Vるとき = belum terjadi; Vたとき = sudah terjadi; Vないとき = negatif.',
        'Jangan pakai ます sebelum とき; kata benda memakai のとき.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Katakan: ketika makan, kamu mencuci tangan; waktu kecil, kamu sering bermain di taman.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai satu kata “ketika” untuk semua waktu: “ketika pergi” dan “ketika sudah pergi” sama-sama “ketika”. Bahasa Jepang membedakannya lewat bentuk kata kerja: 行[い]くとき (belum pergi) vs 行[い]ったとき (sudah pergi). Bentuknya — bukan kata “ketika”-nya — yang membawa informasi waktu.',
  meaning: '〜とき menempelkan klausa waktu pada kalimat utama. Polanya: kata kerja bentuk plain, lalu とき, lalu kalimat utama — ご飯[はん]を食[た]べるとき、手[て]を洗[あら]います. Kata kerja sebelum とき tidak boleh bentuk ます; ia wajib bentuk plain (G068, G069, G073).\n\nKunci pola ini adalah memilih bentuk plain yang tepat. Vる dipakai untuk kegiatan yang belum terjadi atau kebiasaan: 行[い]くとき (ketika akan pergi). Vた dipakai untuk kegiatan yang sudah terjadi: 行[い]ったとき (ketika sudah pergi). Vない dipakai untuk kegiatan yang tidak terjadi: 行[い]かないとき (ketika tidak pergi). Memilih bentuk yang salah tidak membuat kalimat “tidak gramatikal” — ia membuat ceritanya berbalik.\n\nVarian kata benda mengikuti aturan yang sama dengan の: 子[こ]どものとき (waktu kecil), 休[やす]みのとき (waktu libur). Pola ini berbeda dengan Vる前[まえ]に (G071) yang selalu menandai “sebelum”: とき menandai “pada waktu itu”, dan waktu pastinya dibaca dari bentuk kata kerjanya.',
  visual: { kind: 'formation', caption: 'Bentuk plain + とき: bentuknya yang menentukan sudah atau belum.', items: [
    { label: 'Belum terjadi', form: '行[い]くとき', description: 'Ketika (akan) pergi.' },
    { label: 'Sudah terjadi', form: '行[い]ったとき', description: 'Ketika (sudah) pergi.' },
    { label: 'Kalimat utama', form: 'かばんを買[か]います', description: 'Membeli tas — sebelum atau sesudah, tergantung bentuknya.' }
  ] },
  decisions: { steps: [
    'Tentukan kegiatan dalam klausa “ketika” dan kegiatan utama.',
    'Tentukan waktunya: belum terjadi, sudah terjadi, atau negatif.',
    'Ubah kata kerja klausa ke bentuk plain yang sesuai.',
    'Tempelkan とき, lalu tulis kalimat utama.'
  ], borderline: { situation: 'Kamu bercerita bahwa kamu membeli tas sesudah tiba di Jepang. Kamu menulis klausa dengan bentuk non-lampau.', choice: '日本[にほん]へ行[い]ったとき、かばんを買[か]いました。', reason: 'Keberangkatan sudah terjadi, jadi klausa memakai Vた. 行[い]くとき justru berarti membeli sebelum berangkat.' } },
  comparison: { title: 'Ketika akan atau ketika sudah', leftLabel: '日本[にほん]へ行[い]くとき、かばんを買[か]います。', rightLabel: '日本[にほん]へ行[い]ったとき、かばんを買[か]いました。', rows: [
    { aspect: 'Waktu keberangkatan', left: 'Belum terjadi.', right: 'Sudah terjadi.' },
    { aspect: 'Waktu membeli tas', left: 'Sebelum berangkat.', right: 'Sesudah tiba.' },
    { aspect: 'Bentuk klausa', left: 'Vる: 行[い]く.', right: 'Vた: 行[い]った.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Kamu menceritakan kebiasaanmu ketika makan.', ja: 'ご飯[はん]を食[た]べるとき、手[て]を洗[あら]います。', translation: 'Ketika makan, saya mencuci tangan.', note: '食[た]べるとき memakai Vる karena makan adalah kebiasaan yang berulang.' },
    { kind: 'dialogue', context: 'Teman menanyakan apa yang kamu beli ketika pergi ke Jepang.', ja: 'A：日本[にほん]へ行[い]くとき、何[なに]を買[か]いますか。\nB：かばんを買[か]います。', translation: 'A: Ketika pergi ke Jepang, kamu membeli apa?\nB: Saya membeli tas.', note: '行[い]くとき memakai Vる karena keberangkatan belum terjadi.' },
    { kind: 'reading', context: 'Kamu menulis dua kenangan: masa kecil dan pertama kali datang ke Jepang.', ja: '子[こ]どものとき、よく公園[こうえん]で遊[あそ]びました。日本[にほん]に来[き]たとき、日本語[にほんご]がわかりませんでした。', translation: 'Waktu kecil, saya sering bermain di taman. Ketika datang ke Jepang, saya tidak mengerti bahasa Jepang.', note: '子[こ]どものとき memakai の (kata benda); 来[き]たとき memakai Vた karena kedatangan sudah terjadi.' }
  ],
  production: { prompt: 'Katakan: ketika makan, kamu mencuci tangan; waktu kecil, kamu sering bermain di taman.', given: ['ご飯[はん]を食[た]べます — makan', '手[て]を洗[あら]います — mencuci tangan', '子[こ]ども — anak kecil', '公園[こうえん]で遊[あそ]びます — bermain di taman'], rubric: ['Klausa “ketika makan” memakai Vる + とき.', 'Klausa “waktu kecil” memakai のとき.', 'Kegiatan masa kecil memakai bentuk lampau ました.'], sample: 'ご飯[はん]を食[た]べるとき、手[て]を洗[あら]います。子[こ]どものとき、よく公園[こうえん]で遊[あそ]びました。', translation: 'Ketika makan, saya mencuci tangan. Waktu kecil, saya sering bermain di taman.', note: 'Periksa bentuk sebelum とき: Vる untuk kebiasaan, の untuk kata benda.' },
  questions: [
    { prompt: 'Kamu mencuci tangan ketika makan. Lengkapi kalimatmu.', stem: 'ご飯[はん]を食[た]べる＿＿、手[て]を洗[あら]います。', options: ['前[まえ]に', 'とき', 'から', 'ながら'], answer: 1, feedback: ['前[まえ]に berarti “sebelum” — bukan “ketika”.', 'Tepat. 食[た]べるとき berarti “ketika makan”.', 'から sesudah bentuk te berarti “sesudah”; di sini bentuknya Vる.', 'ながら berarti “sambil” — kedua kegiatan bersamaan penuh, bukan klausa waktu.'] },
    { prompt: 'Apa yang dipastikan oleh kalimat berikut?', stem: '日本[にほん]へ行[い]ったとき、かばんを買[か]いました。', options: ['Pembicara membeli tas sebelum berangkat ke Jepang.', 'Pembicara membeli tas sesudah tiba di Jepang.', 'Pembicara tidak pergi ke Jepang.', 'Pembicara meminta pendengar membeli tas.'], answer: 1, feedback: ['Itu makna Vるとき, bukan Vたとき.', 'Tepat. 行[い]ったとき = ketika sudah pergi; pembelian terjadi sesudah tiba.', '行[い]った menyatakan sudah pergi.', 'Kalimat menyatakan kegiatan pembicara, bukan permintaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '日本[にほん]へ行[い]きますとき、かばんを買[か]います。', options: ['日本[にほん]へ行[い]くとき、かばんを買[か]います。', '日本[にほん]へ行[い]ったとき、かばんを買[か]います。', '日本[にほん]へ行[い]かないとき、かばんを買[か]います。', '日本[にほん]へ行[い]ってとき、かばんを買[か]います。'], answer: 0, feedback: ['Tepat. Sebelum とき hanya boleh bentuk plain: 行[い]くとき.', 'Bentuknya benar, tetapi maknanya berubah: keberangkatan sudah terjadi.', 'Artinya berubah menjadi “ketika tidak pergi”.', 'Bentuk te tidak boleh sebelum とき.'] },
    { prompt: 'Lengkapi kalimat tentang masa kecil.', stem: '子[こ]どもの＿＿、よく公園[こうえん]で遊[あそ]びました。', options: ['とき', 'のとき', 'るとき', 'たとき'], answer: 1, feedback: ['Kata benda tidak langsung menempel pada とき.', 'Tepat. Kata benda memakai のとき: 子[こ]どものとき.', 'るとき menempel pada kata kerja, bukan kata benda.', 'たとき menempel pada kata kerja bentuk た, bukan kata benda.'] }
  ],
  formation: { steps: [{ from: '行[い]きます', to: '行[い]く → 行[い]くとき。', note: 'Ubah ke bentuk plain dulu, baru tempel とき.' }], rows: [
    { base: '行[い]きます', formed: '行[い]くとき。', note: 'Vる: belum terjadi.' },
    { base: '行[い]きます', formed: '行[い]ったとき。', note: 'Vた: sudah terjadi.' },
    { base: '食[た]べます', formed: '食[た]べるとき。', note: 'Vる: kebiasaan.' },
    { base: '来[き]ます', formed: '来[き]たとき。', note: 'Vた: sudah terjadi.' }
  ], note: 'Kata kerja sebelum とき selalu bentuk plain (G068, G069, G073). Kata benda memakai のとき.' },
  mistakes: [
    { wrong: '日本[にほん]へ行[い]きますとき、かばんを買[か]います。', right: '日本[にほん]へ行[い]くとき、かばんを買[か]います。', reason: 'Sebelum とき hanya boleh bentuk plain, bukan bentuk ます.' },
    { wrong: '子[こ]どもとき、公園[こうえん]で遊[あそ]びました。', right: '子[こ]どものとき、公園[こうえん]で遊[あそ]びました。', reason: 'Kata benda sebelum とき memakai の.' }
  ]
};
