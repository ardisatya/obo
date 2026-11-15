export default {
  id: 'G086',
  title: 'Menyatakan larangan dengan Vてはいけません',
  heading: '“Dilarang...” — larangan keras yang harus ditaati.',
  definition: 'Bahasa Indonesia memakai “dilarang” atau “tidak boleh” untuk larangan. Bahasa Jepang memakai bentuk te dari kata kerja ditambah はいけません: ここでタバコを吸[す]ってはいけません — “Dilarang merokok di sini.” Ini larangan keras, berbeda dari permintaan sopan “tolong jangan” (ないでください, G083).',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '吸[す]って', label: 'BENTUK TE', note: '吸[す]います → 吸[す]って (U12)' },
      { form: 'は', label: 'PENANDA KONTRAST', note: 'は menegaskan “hal ini tidak boleh”' },
      { form: 'いけません', label: 'TIDAK BOLEH', note: 'いけない = tidak baik / tidak boleh' }
    ],
    caption: '吸[す]ってはいけません — “Dilarang merokok.” Larangan resmi yang tidak bisa ditawar.',
    example: { ja: '図書館[としょかん]では、大[おお]きい声[こえ]で話[はな]してはいけません。', translation: 'Di perpustakaan, dilarang berbicara dengan suara keras.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, tempel はいけません.', pattern: 'V te-form ＋ はいけません',
      groups: [
        { group: 'V1 (godan)', verb: '吸[す]います', stem: '吸[す]って', result: '吸[す]ってはいけません' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べてはいけません' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'してはいけません / 来[き]てはいけません' }
      ],
      variants: [
        { use: 'Dengan tempat', ja: 'ここで写真[しゃしん]を撮[と]ってはいけません。', translation: 'Dilarang mengambil foto di sini.' },
        { use: 'Dengan waktu', ja: '夜[よる]、大[おお]きい声[こえ]で話[はな]してはいけません。', translation: 'Di malam hari, dilarang berbicara dengan suara keras.' },
        { use: 'Permintaan sopan — bukan di sini', ja: 'ここで写真[しゃしん]を撮[と]らないでください。', translation: 'Tolong jangan mengambil foto di sini. (G083 — permintaan, bukan larangan)' }
      ],
      note: 'Yang tidak boleh dilakukan: jangan memakai はいけません untuk meminta dengan sopan kepada teman. Kepada teman, pakai ないでください (G083). はいけません adalah suara aturan — papan pengumuman, guru, atau peraturan resmi.'
    },
    examples: {
      heading: 'Tiga situasi larangan.',
      sentence: { label: '1 · Kalimat tunggal — di perpustakaan', ja: '図書館[としょかん]では、大[おお]きい声[こえ]で話[はな]してはいけません。', translation: 'Di perpustakaan, dilarang berbicara dengan suara keras.' },
      dialogue: {
        label: '2 · Dialog — di museum',
        turns: [
          { ja: 'A：ここで写真[しゃしん]を撮[と]ってもいいですか。', translation: 'Bolehkah saya mengambil foto di sini?' },
          { ja: 'B：すみません、撮[と]ってはいけません。', translation: 'Maaf, dilarang mengambil foto.' }
        ],
        note: 'B menolak izin dengan larangan. Perhatikan pasangannya: pertanyaan izin (G085) dijawab dengan larangan (G086) — bukan dengan ないでください.'
      },
      reading: { label: '3 · Bacaan singkat — peraturan sekolah', ja: '学校[がっこう]では、タバコを吸[す]ってはいけません。教室[きょうしつ]で食[た]べ物[もの]を食[た]べてはいけません。携帯電話[けいたいでんわ]を使[つか]ってもいいです。', translation: 'Di sekolah, dilarang merokok. Dilarang makan makanan di kelas. Boleh memakai ponsel.' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Apakah ini aturan yang harus ditaati semua orang? Kalau hanya permintaan antar orang → ないでください (G083).',
        'Ambil bentuk te dari kata kerjanya (U12).',
        'Tempel はいけません di belakang bentuk te.',
        'Periksa: kalimatmu melarang, bukan memberi izin atau menyatakan kewajiban.'
      ],
      borderlineTitle: 'Kasus batas: larangan vs permintaan jangan',
      borderline: 'てはいけません adalah larangan keras dari aturan — papan pengumuman, peraturan sekolah, atau guru yang menegakkan aturan. ないでください adalah permintaan sopan antar orang. “Tolong jangan berisik ya” kepada teman memakai ないでください; “Dilarang berisik” di papan perpustakaan memakai てはいけません. Memakai はいけません kepada teman terdengar seperti kamu menghakimi atau menegakkan aturan.'
    },
    comparison: {
      heading: 'てはいけません vs なければなりません — dilarang vs wajib.', leftLabel: '〜てはいけません', rightLabel: '〜なければなりません',
      rows: [
        { aspect: 'Makna', left: 'Dilarang melakukan — tidak boleh', right: 'Wajib melakukan — harus' },
        { aspect: 'Arah aturan', left: 'Tindakan itu dilarang', right: 'Tindakan itu diwajibkan' },
        { aspect: 'Contoh', left: 'ここで吸[す]ってはいけません。 dilarang merokok di sini', right: '宿題[しゅくだい]をしなければなりません。 harus mengerjakan PR' }
      ],
      note: 'Keduanya aturan, tetapi berlawanan arah. てはいけません menutup pintu: jangan lakukan. なければなりません membuka kewajiban: harus lakukan. Keduanya memakai bentuk dasar yang berbeda — bentuk te vs bentuk ない.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '吸[す]わないでいけません。', right: '吸[す]ってはいけません。', reason: 'はいけません menempel ke bentuk te, bukan ke bentuk ない. 吸[す]います → 吸[す]って → 吸[す]ってはいけません.' },
        { wrong: '吸[す]ってはいけません（saat meminta teman dengan sopan agar tidak merokok）。', right: 'タバコを吸[す]わないでください。', reason: 'Kepada teman, permintaan sopan memakai ないでください (G083). はいけません adalah larangan resmi.' },
        { wrong: 'ここで食[た]べてもいいです（saat maksudmu “dilarang makan di sini”）。', right: 'ここで食[た]べてはいけません。', reason: 'てもいいです berarti “boleh” — kebalikan dari larangan. Larangan memakai てはいけません.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜てはいけません = “dilarang”: bentuk te ＋ はいけません, untuk larangan keras dari aturan.',
        'Permintaan sopan “tolong jangan” memakai mesin lain: 〜ないでください (G083).',
        'Kebalikannya — “harus” — adalah 〜なければなりません (G088), bukan てはいけません.'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Tulis dua larangan di sekolah: dilarang merokok dan dilarang makan di kelas.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia memakai “dilarang” atau “tidak boleh” untuk larangan. Bahasa Jepang menempelkan はいけません pada bentuk te kata kerja: “dilarang merokok” menjadi 吸[す]ってはいけません. Perhatikan juga: bahasa Indonesia tidak selalu membedakan “tolong jangan” dan “dilarang”, sedangkan bahasa Jepang membedakannya dengan tegas — ないでください untuk permintaan, てはいけません untuk larangan (G083).',
  meaning: 'てはいけません menyatakan larangan keras: suatu tindakan tidak boleh dilakukan karena aturan. Kata kerjanya diubah dulu ke bentuk te: 吸[す]います menjadi 吸[す]って, lalu ditambah はいけません. Kalimat seperti ini biasa muncul di papan pengumuman, peraturan sekolah, dan jawaban penolakan izin.\n\nJangan memakai pola ini untuk meminta dengan sopan kepada teman. Kalau temanmu merokok di dekatmu dan kamu ingin memintanya berhenti dengan sopan, pakai ないでください (G083). Memakai はいけません kepada teman terdengar seperti kamu menegakkan aturan atas namanya — nadanya terlalu keras untuk percakapan antar teman.\n\nPola ini juga pasangan berlawanan dari kewajiban なければなりません (G088). てはいけません menutup tindakan, なければなりません menuntut tindakan. Keduanya aturan, tetapi arahnya berlawanan.',
  visual: { kind: 'formation', caption: 'Ubah ke bentuk te dulu, baru tempel はいけません.', items: [
    { label: 'Bentuk sopan awal', form: '吸[す]います', description: 'Merokok sebagai kegiatan.' },
    { label: 'Bentuk te', form: '吸[す]って', description: 'Bentuk penghubung dari U12.' },
    { label: 'Larangan keras', form: '吸[す]ってはいけません', description: 'Dilarang merokok.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah ini aturan yang melarang suatu tindakan.',
    'Pastikan larangan ini berlaku umum, bukan sekadar permintaan pribadi.',
    'Ambil bentuk te dari kata kerjanya.',
    'Tempel はいけません dan periksa bahwa kalimatmu melarang, bukan meminta.'
  ], borderline: { situation: 'Di museum ada papan “dilarang mengambil foto”. Temanmu hendak memotret dan kamu ingin mengingatkannya.', choice: 'ここで写真[しゃしん]を撮[と]ってはいけません。', reason: 'Ini aturan museum, bukan permintaan pribadimu. Karena larangannya berasal dari aturan resmi, てはいけません tepat. Kalau ini hanya keinginanmu sendiri, pakai ないでください (G083).' } },
  comparison: { title: 'Larangan keras atau permintaan jangan', leftLabel: '撮[と]ってはいけません。', rightLabel: '撮[と]らないでください。', rows: [
    { aspect: 'Isi utama', left: 'Dilarang mengambil foto.', right: 'Tolong jangan mengambil foto.' },
    { aspect: 'Bentuk yang ditempel', left: 'Bentuk te ＋ はいけません.', right: 'Bentuk ない ＋ でください.' },
    { aspect: 'Siapa yang bicara', left: 'Aturan atau pengumuman resmi.', right: 'Seseorang meminta kepada orang lain.' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Di perpustakaan, ada papan peraturan tentang suara.', ja: '図書館[としょかん]では、大[おお]きい声[こえ]で話[はな]してはいけません。', translation: 'Di perpustakaan, dilarang berbicara dengan suara keras.', note: '話[はな]してはいけません menyatakan larangan dari peraturan perpustakaan.' },
    { kind: 'dialogue', context: 'Di museum, seorang pengunjung bertanya apakah boleh memotret.', ja: 'A：ここで写真[しゃしん]を撮[と]ってもいいですか。\nB：すみません、撮[と]ってはいけません。', translation: 'A: Bolehkah saya mengambil foto di sini?\nB: Maaf, dilarang mengambil foto.', note: 'Pertanyaan izin (G085) dijawab dengan larangan (G086).' },
    { kind: 'reading', context: 'Kamu membaca peraturan sekolah yang ditempel di dinding.', ja: '学校[がっこう]では、タバコを吸[す]ってはいけません。教室[きょうしつ]で食[た]べ物[もの]を食[た]べてはいけません。携帯電話[けいたいでんわ]を使[つか]ってもいいです。', translation: 'Di sekolah, dilarang merokok. Dilarang makan makanan di kelas. Boleh memakai ponsel.', note: 'Dua larangan (てはいけません) dan satu izin (てもいいです, G084) dalam satu peraturan.' }
  ],
  production: { prompt: 'Tulis dua larangan di sekolah: dilarang merokok dan dilarang makan di kelas.', given: ['学校[がっこう] — sekolah', 'タバコを吸[す]います — merokok', '食[た]べます — makan'], rubric: ['Kedua larangan memakai bentuk te ＋ はいけません.', 'Bentuk te dari 吸[す]います dan 食[た]べます benar.', 'Tempatnya (sekolah / kelas) disebut dengan benar.'], sample: '学校[がっこう]では、タバコを吸[す]ってはいけません。教室[きょうしつ]で食[た]べ物[もの]を食[た]べてはいけません。', translation: 'Di sekolah, dilarang merokok. Dilarang makan makanan di kelas.', note: 'Nilai apakah kedua kalimatmu menyatakan larangan resmi, bukan permintaan sopan.' },
  questions: [
    { prompt: 'Di papan perpustakaan tertulis larangan berbicara keras. Pilih kalimat yang menyatakan larangan itu.', stem: '', options: ['図書館[としょかん]で話[はな]さないでください。', '図書館[としょかん]で話[はな]してはいけません。', '図書館[としょかん]で話[はな]してもいいです。', '図書館[としょかん]で話[はな]さなくてもいいです。'], answer: 1, feedback: ['Bentuk ini permintaan sopan antar orang — bukan larangan resmi di papan.', 'Tepat. 話[はな]してはいけません menyatakan larangan keras dari peraturan.', 'Bentuk ini menyatakan boleh berbicara — kebalikan dari larangan.', 'Bentuk ini menyatakan tidak wajib berbicara — bukan larangan.'] },
    { prompt: 'Apa yang dinyatakan oleh kalimat berikut?', stem: 'ここでタバコを吸[す]ってはいけません。', options: ['Merokok di sini diperbolehkan.', 'Merokok di sini dilarang.', 'Pembicara meminta izin merokok di sini.', 'Pembicara meminta pendengar merokok di sini.'], answer: 1, feedback: ['Izin memakai 〜てもいいです (G084).', 'Tepat. 吸[す]ってはいけません menyatakan larangan merokok.', 'Meminta izin memakai 〜てもいいですか (G085).', 'Meminta orang lain bertindak memakai 〜てください (G082).'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '吸[す]わないでいけません。', options: ['吸[す]わないでください。', '吸[す]ってはいけません。', '吸[す]ってもいいです。', '吸[す]わなくてもいいです。'], answer: 1, feedback: ['Bentuk ini permintaan sopan “tolong jangan” — bukan larangan keras yang dimaksud.', 'Tepat. はいけません menempel ke bentuk te: 吸[す]ってはいけません.', 'Bentuk ini menyatakan boleh merokok — kebalikan dari larangan.', 'Bentuk ini menyatakan tidak wajib merokok — bukan larangan.'] },
    { prompt: 'Lihat situasi: Di museum, pengunjung bertanya “ここで写真[しゃしん]を撮[と]ってもいいですか。” Petugas menjawab bahwa memotret dilarang. Pilih jawaban petugas.', stem: '', options: ['はい、撮[と]ってください。', 'すみません、撮[と]ってはいけません。', 'はい、撮[と]ってもいいですよ。', 'すみません、撮[と]らないでくださいね。'], answer: 1, feedback: ['Bentuk ini meminta pengunjung memotret — kebalikan dari larangan.', 'Tepat. 撮[と]ってはいけません menolak izin dengan larangan resmi.', 'Bentuk ini memberi izin memotret.', 'Bentuk ini permintaan sopan, bukan jawaban resmi atas pertanyaan izin di museum.'] }
  ],
  formation: { steps: [{ from: '吸[す]います', to: '吸[す]って → 吸[す]ってはいけません。', note: 'Ubah ke bentuk te (U12), lalu tempel はいけません.' }], rows: [
    { base: '話[はな]します', formed: '話[はな]してはいけません。', note: 'Bentuk te-nya 話[はな]して.' },
    { base: '食[た]べます', formed: '食[た]べてはいけません。', note: 'Bentuk te-nya 食[た]べて.' },
    { base: 'します', formed: 'してはいけません。', note: 'Bentuk te-nya して.' },
    { base: '来[き]ます', formed: '来[き]てはいけません。', note: 'Bentuk te-nya 来[き]て.' }
  ], note: 'Mulai dari bentuk te yang benar (U12); jangan menempelkan はいけません pada bentuk ない.' },
  mistakes: [{ wrong: '吸[す]わないでいけません。', right: '吸[す]ってはいけません。', reason: 'はいけません menempel ke bentuk te. 吸[す]います harus diubah dulu menjadi 吸[す]って.' }]
};
