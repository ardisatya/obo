export default {
  id: 'G085',
  title: 'Meminta izin dengan Vてもいいですか',
  heading: '“Bolehkah saya...?” — meminta izin sebelum bertindak.',
  definition: 'Bahasa Indonesia memakai “bolehkah saya” untuk meminta izin. Bahasa Jepang memakai bentuk te dari kata kerja ditambah もいいですか: 窓[まど]を開[あ]けてもいいですか — “Bolehkah saya membuka jendela?” Ini pertanyaan meminta izin, berbeda dari pernyataan izin てもいいです (G084).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '開[あ]けて', label: 'BENTUK TE', note: '開[あ]けます → 開[あ]けて (U12)' },
      { form: 'もいい', label: 'PENANDA IZIN', note: 'も ＋ いい — “tidak apa-apa”' },
      { form: 'ですか', label: 'PERTANYAAN SOPAN', note: 'ですか mengubah pernyataan menjadi pertanyaan' }
    ],
    caption: '開[あ]けてもいいですか — “Bolehkah saya membuka jendela?” Pertanyaan izin yang paling sering dipakai di N5.',
    example: { ja: 'すみません、ここで写真[しゃしん]を撮[と]ってもいいですか。', translation: 'Maaf, bolehkah saya mengambil foto di sini?' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, tempel もいいですか.', pattern: 'V te-form ＋ もいいですか',
      groups: [
        { group: 'V1 (godan)', verb: '開[あ]けます', stem: '開[あ]けて', result: '開[あ]けてもいいですか' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べてもいいですか' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'してもいいですか / 来[き]てもいいですか' }
      ],
      variants: [
        { use: 'Jawaban ya', ja: 'はい、どうぞ。', translation: 'Ya, silakan.' },
        { use: 'Jawaban ya (penuh)', ja: 'はい、開[あ]けてもいいですよ。', translation: 'Ya, boleh dibuka.' },
        { use: 'Jawaban tidak (halus)', ja: 'すみません、ちょっと…。', translation: 'Maaf, sebentar... (penolakan halus)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan menjawab pertanyaan izin dengan てください. “Bolehkah saya masuk?” dijawab はい、どうぞ atau はい、入[はい]ってもいいですよ — bukan 入[はい]ってください, karena itu justru meminta lawan bicara masuk.'
    },
    examples: {
      heading: 'Tiga situasi meminta izin.',
      sentence: { label: '1 · Kalimat tunggal — di kelas', ja: '先生[せんせい]、トイレへ行[い]ってもいいですか。', translation: 'Pak/Bu Guru, bolehkah saya pergi ke toilet?' },
      dialogue: {
        label: '2 · Dialog — minta membuka jendela',
        turns: [
          { ja: 'A：すみません、窓[まど]を開[あ]けてもいいですか。', translation: 'Maaf, bolehkah saya membuka jendela?' },
          { ja: 'B：はい、どうぞ。', translation: 'Ya, silakan.' }
        ],
        note: 'A yang mau bertindak (membuka jendela) dan meminta izin. Jawaban ya yang paling singkat adalah はい、どうぞ.'
      },
      reading: { label: '3 · Bacaan singkat — di rumah teman', ja: '友達[ともだち]の家[いえ]へ行[い]きました。「ここで靴[くつ]を脱[ぬ]いでもいいですか。」「はい、どうぞ。あそこで座[すわ]ってもいいですよ。」', translation: 'Saya pergi ke rumah teman. “Bolehkah saya melepas sepatu di sini?” “Ya, silakan. Boleh duduk di sana.”' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamulah yang mau bertindak dan belum tahu apakah boleh? Kalau orang lain yang bertindak → てください (G082).',
        'Ambil bentuk te dari kata kerjanya (U12).',
        'Tempel もいいですか di belakang bentuk te.',
        'Dengarkan jawabannya: はい、どうぞ berarti boleh; penolakan biasanya diucapkan dengan halus.'
      ],
      borderlineTitle: 'Kasus batas: meminta izin vs meminta tolong',
      borderline: 'てもいいですか: kamulah yang bertindak dan meminta izin (“bolehkah saya membuka jendela?”). てください: lawan bicara yang bertindak (“tolong buka jendela”). Salah memilih membuat arah tindakan terbalik: 窓[まど]を開[あ]けてください kepada teman yang duduk jauh dari jendela meminta dia yang membuka; 窓[まど]を開[あ]けてもいいですか berarti kamu sendiri yang mau membuka dan meminta persetujuannya.'
    },
    comparison: {
      heading: 'てもいいですか vs てください — minta izin vs minta tolong.', leftLabel: '〜てもいいですか', rightLabel: '〜てください',
      rows: [
        { aspect: 'Siapa yang bertindak', left: 'Pembicara sendiri yang mau bertindak', right: 'Lawan bicara yang diminta bertindak' },
        { aspect: 'Makna', left: '“Bolehkah saya melakukan ini?”', right: '“Tolong lakukan ini”' },
        { aspect: 'Contoh', left: '窓[まど]を開[あ]けてもいいですか。 bolehkah saya membuka jendela', right: '窓[まど]を開[あ]けてください。 tolong buka jendela' }
      ],
      note: 'Dua kalimat sama-sama soal jendela — bedanya siapa yang membuka. てもいいですか: saya yang membuka, minta izin dulu. てください: kamu yang membuka, saya yang meminta.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '窓[まど]を開[あ]けてもいいです（saat kamu bertanya kepada guru apakah boleh membuka jendela）。', right: '窓[まど]を開[あ]けてもいいですか。', reason: 'Kalau kamu bertanya, ujungnya harus ですか. Bentuk pernyataan terdengar seperti kamu yang memberi izin.' },
        { wrong: '開[あ]けもいいですか。', right: '開[あ]けてもいいですか。', reason: 'もいいですか menempel ke bentuk te, bukan ke masu stem. 開[あ]けます → 開[あ]けて → 開[あ]けてもいいですか.' },
        { wrong: 'はい、開[あ]けてください。（sebagai jawaban atas “開[あ]けてもいいですか”)', right: 'はい、どうぞ。/ はい、開[あ]けてもいいですよ。', reason: 'てください meminta lawan bicara bertindak. Menjawab izin dengan てください justru meminta si penanya bertindak — arahnya terbalik.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜てもいいですか = “bolehkah saya...?”: bentuk te ＋ もいいですか, untuk meminta izin sebelum bertindak.',
        'Yang bertindak adalah kamu sendiri — kalau orang lain yang bertindak, pakai 〜てください (G082).',
        'Jawaban ya: はい、どうぞ. Jawaban tidak biasanya diucapkan dengan halus.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Minta izin kepada guru untuk pergi ke toilet dan untuk memakai kamus.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “bolehkah saya” untuk meminta izin. Bahasa Jepang menempelkan もいいですか pada bentuk te kata kerja: “bolehkah saya membuka jendela” menjadi 窓[まど]を開[あ]けてもいいですか. Perhatikan perbedaan satu huruf saja dengan pernyataan izin: てもいいです menyatakan, てもいいですか menanyakan (G084). Salah ujung, salah arah pembicaraan.',
  meaning: 'てもいいですか dipakai ketika kamulah yang mau melakukan sesuatu dan kamu meminta izin dulu. Kata kerjanya diubah ke bentuk te: 開[あ]けます menjadi 開[あ]けて, lalu ditambah もいいですか. Tanda tanya ですか inilah yang mengubah pernyataan izin menjadi pertanyaan izin.\n\nJangan tertukar dengan てください (G082). Pada てください, lawan bicara yang bertindak; pada てもいいですか, kamulah yang bertindak. 窓[まど]を開[あ]けてください berarti “tolong buka jendela” — temanmu yang membuka. 窓[まど]を開[あ]けてもいいですか berarti “bolehkah saya membuka jendela” — kamulah yang membuka, setelah mendapat izin.\n\nJawaban yang paling umum adalah はい、どうぞ (“ya, silakan”) atau jawaban penuh はい、〜てもいいですよ. Penolakan jarang diucapkan langsung dengan いいえ; biasanya orang Jepang menjawab dengan halus, misalnya すみません、ちょっと… dan menunggu kamu memahami maksudnya.',
  visual: { kind: 'formation', caption: 'Ubah ke bentuk te dulu, baru tempel もいいですか.', items: [
    { label: 'Bentuk sopan awal', form: '開[あ]けます', description: 'Membuka sebagai kegiatan.' },
    { label: 'Bentuk te', form: '開[あ]けて', description: 'Bentuk penghubung dari U12.' },
    { label: 'Pertanyaan izin', form: '開[あ]けてもいいですか', description: 'Bolehkah saya membuka?' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamulah yang mau bertindak dan perlu izin dulu.',
    'Pastikan yang bertindak adalah dirimu sendiri, bukan lawan bicara.',
    'Ambil bentuk te dari kata kerjanya.',
    'Tempel もいいですか dan dengarkan jawabannya sebelum bertindak.'
  ], borderline: { situation: 'Jendela kelas tertutup dan ruangan terasa panas. Kamu duduk di dekat jendela dan ingin membukanya, tetapi tidak yakin apakah boleh.', choice: 'すみません、窓[まど]を開[あ]けてもいいですか。', reason: 'Kamulah yang mau membuka jendela dan kamu meminta izin dulu. Memakai てください di sini justru meminta orang lain yang membuka.' } },
  comparison: { title: 'Meminta izin atau menyatakan izin', leftLabel: '開[あ]けてもいいですか。', rightLabel: '開[あ]けてもいいです。', rows: [
    { aspect: 'Isi utama', left: 'Bolehkah saya membuka? (pertanyaan).', right: 'Boleh membuka (pernyataan).' },
    { aspect: 'Siapa yang belum tahu', left: 'Pembicara belum tahu dan bertanya.', right: 'Pembicara tahu aturan dan memberitahu.' },
    { aspect: 'Jawaban yang diharapkan', left: 'Ya / tidak — ini pertanyaan.', right: 'Tidak perlu dijawab — ini pemberitahuan.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Di tengah pelajaran, kamu ingin pergi ke toilet.', ja: '先生[せんせい]、トイレへ行[い]ってもいいですか。', translation: 'Pak/Bu Guru, bolehkah saya pergi ke toilet?', note: '行[い]ってもいいですか meminta izin pergi. Yang pergi adalah pembicara sendiri.' },
    { kind: 'dialogue', context: 'Ruangan terasa panas dan kamu duduk di dekat jendela.', ja: 'A：すみません、窓[まど]を開[あ]けてもいいですか。\nB：はい、どうぞ。', translation: 'A: Maaf, bolehkah saya membuka jendela?\nB: Ya, silakan.', note: 'A meminta izin; B memberi izin dengan jawaban singkat はい、どうぞ.' },
    { kind: 'reading', context: 'Kamu berkunjung ke rumah teman untuk pertama kalinya.', ja: '「ここで靴[くつ]を脱[ぬ]いでもいいですか。」「はい、どうぞ。あそこで座[すわ]ってもいいですよ。」', translation: '“Bolehkah saya melepas sepatu di sini?” “Ya, silakan. Boleh duduk di sana.”', note: 'Satu pertanyaan izin (てもいいですか) dan satu pernyataan izin sebagai jawaban (てもいいですよ).' }
  ],
  production: { prompt: 'Minta izin kepada guru untuk pergi ke toilet dan untuk memakai kamus.', given: ['トイレ — toilet', '行[い]きます — pergi', '辞書[じしょ]を使[つか]います — memakai kamus'], rubric: ['Kedua permintaan memakai bentuk te ＋ もいいですか.', 'Bentuk te dari 行[い]きます dan 使[つか]います benar.', 'Guru disebut sebagai orang yang dimintai izin.'], sample: '先生[せんせい]、トイレへ行[い]ってもいいですか。辞書[じしょ]を使[つか]ってもいいですか。', translation: 'Pak/Bu Guru, bolehkah saya pergi ke toilet? Bolehkah saya memakai kamus?', note: 'Nilai apakah kedua kalimatmu meminta izin untuk tindakanmu sendiri, bukan meminta guru bertindak.' },
  questions: [
    { prompt: 'Kamu duduk di dekat jendela dan ruangan terasa panas. Pilih kalimat yang meminta izin untuk membuka jendela.', stem: '', options: ['窓[まど]を開[あ]けてください。', '窓[まど]を開[あ]けてもいいですか。', '窓[まど]を開[あ]けてもいいです。', '窓[まど]を開[あ]けてはいけません。'], answer: 1, feedback: ['Bentuk ini meminta orang lain membuka jendela — bukan kamu yang membuka.', 'Tepat. 開[あ]けてもいいですか meminta izin agar kamu sendiri yang membuka.', 'Bentuk ini menyatakan izin, bukan bertanya — aneh dipakai saat kamu yang belum tahu.', 'Bentuk ini menyatakan larangan membuka jendela.'] },
    { prompt: 'Apa yang ditanyakan oleh kalimat berikut?', stem: 'すみません、ここで写真[しゃしん]を撮[と]ってもいいですか。', options: ['Apakah pembicara boleh mengambil foto di sini?', 'Apakah pendengar mau mengambil foto di sini?', 'Apakah mengambil foto di sini dilarang?', 'Apakah pembicara harus mengambil foto di sini?'], answer: 0, feedback: ['Tepat. 撮[と]ってもいいですか menanyakan izin untuk tindakan pembicara sendiri.', 'Kalimat ini bukan meminta pendengar bertindak; yang mau memotret adalah pembicara.', 'Larangan memakai 〜てはいけません (G086).', 'Kewajiban memakai 〜なければなりません (G088).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '窓[まど]を開[あ]けもいいですか。', options: ['窓[まど]を開[あ]けますもいいですか。', '窓[まど]を開[あ]けてもいいですか。', '窓[まど]を開[あ]けないもいいですか。', '窓[まど]を開[あ]けるもいいですか。'], answer: 1, feedback: ['もいいですか tidak menempel ke bentuk ます.', 'Tepat. 開[あ]けます menjadi bentuk te 開[あ]けて, lalu ditambah もいいですか.', 'もいいですか tidak menempel ke bentuk ない pada pola ini.', 'もいいですか tidak menempel ke bentuk kamus.'] },
    { prompt: 'Lihat situasi: Temanmu bertanya “トイレへ行[い]ってもいいですか。” Pilih jawaban yang memberi izin.', stem: '', options: ['いいえ、行[い]ってください。', 'はい、どうぞ。', 'すみません、行[い]かないでください。', 'はい、行[い]ってはいけません。'], answer: 1, feedback: ['いいえ menolak, dan てください meminta lawan bicara bertindak — bukan jawaban izin.', 'Tepat. はい、どうぞ adalah jawaban ya yang paling umum untuk pertanyaan izin.', 'Bentuk ini meminta jangan pergi — menolak dengan cara yang salah arah.', 'はい bertentangan dengan larangan てはいけません; jawabannya tidak konsisten.'] }
  ],
  formation: { steps: [{ from: '開[あ]けます', to: '開[あ]けて → 開[あ]けてもいいですか。', note: 'Ubah ke bentuk te (U12), lalu tempel もいいですか.' }], rows: [
    { base: '座[すわ]ります', formed: '座[すわ]ってもいいですか。', note: 'Bentuk te-nya 座[すわ]って.' },
    { base: '食[た]べます', formed: '食[た]べてもいいですか。', note: 'Bentuk te-nya 食[た]べて.' },
    { base: 'します', formed: 'してもいいですか。', note: 'Bentuk te-nya して.' },
    { base: '来[き]ます', formed: '来[き]てもいいですか。', note: 'Bentuk te-nya 来[き]て.' }
  ], note: 'Mulai dari bentuk te yang benar (U12); ujung ですか inilah yang membuat kalimat menjadi pertanyaan izin.' },
  mistakes: [{ wrong: '開[あ]けもいいですか。', right: '開[あ]けてもいいですか。', reason: 'もいいですか menempel ke bentuk te. 開[あ]けます harus diubah dulu menjadi 開[あ]けて.' }]
};
