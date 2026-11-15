export default {
  id: 'G082',
  title: 'Meminta tolong dengan Vてください',
  heading: '“Tolong...” — meminta orang lain melakukan sesuatu.',
  definition: 'Bahasa Indonesia memakai “tolong” di depan kata kerja tanpa mengubah kata kerjanya. Bahasa Jepang memakai bentuk te dari kata kerja ditambah ください: 待[ま]ってください — “tolong tunggu.” Bentuk ini sopan dan menjadi cara standar meminta bantuan di N5.',
  meaningPage: {
    layout: 'verb-forms',
    parts: [
      { form: '待[ま]って', label: 'BENTUK TE', note: '待[ま]ちます → 待[ま]って (U12)' },
      { form: 'ください', label: 'PERMINTAAN SOPAN', note: '“tolong” — meminta dengan sopan' },
      { form: 'すみません、…', label: 'PEMBUKA SOPAN', note: 'すみません、待[ま]ってください。 — sering ditambah di awal' }
    ],
    caption: '待[ま]ってください — “Tolong tunggu.” Permintaan sopan yang paling dasar di N5, dipakai ke guru, teman, dan orang yang baru dikenal.',
    example: { ja: 'すみません、もう少[すこ]しゆっくり話[はな]してください。', translation: 'Maaf, tolong bicara sedikit lebih pelan.' }
  },
  verbPages: {
    formation: {
      heading: 'Bentuk te, tempel ください.', pattern: 'V te-form ＋ ください',
      groups: [
        { group: 'V1 (godan)', verb: '待[ま]ちます', stem: '待[ま]って', result: '待[ま]ってください' },
        { group: 'V2 (ichidan)', verb: '食[た]べます', stem: '食[た]べて', result: '食[た]べてください' },
        { group: 'V3 (tidak beraturan)', verb: 'します / 来[き]ます', stem: 'して / 来[き]て', result: 'してください / 来[き]てください' }
      ],
      variants: [
        { use: 'Dengan objek', ja: 'この本[ほん]を見[み]てください。', translation: 'Tolong lihat buku ini.' },
        { use: 'Dengan すみません', ja: 'すみません、教[おし]えてください。', translation: 'Maaf, tolong ajari saya.' },
        { use: 'Minta jangan — bukan di sini', ja: '話[はな]さないでください。', translation: 'Tolong jangan bicara. (G083 — bentuk ない ＋ でください)' }
      ],
      note: 'Yang tidak boleh dilakukan: ください tidak menempel ke bentuk kamus atau bentuk ます. 行[い]くください dan 行[い]きますください salah — harus 行[い]ってください.'
    },
    examples: {
      heading: 'Tiga situasi permintaan.',
      sentence: { label: '1 · Kalimat tunggal — di kelas', ja: '先生[せんせい]、もう一度[いちど]言[い]ってください。', translation: 'Pak/Bu Guru, tolong ucapkan sekali lagi.' },
      dialogue: {
        label: '2 · Dialog — minta dibacakan',
        turns: [
          { ja: 'A：すみません、この漢字[かんじ]を読[よ]んでください。', translation: 'Maaf, tolong bacakan kanji ini.' },
          { ja: 'B：はい、これは「山[やま]」です。', translation: 'Baik, ini dibaca “yama”.' }
        ],
        note: 'A meminta B melakukan sesuatu (membaca). Yang diminta adalah tindakan B, bukan izin untuk A sendiri — itu wilayah G085.'
      },
      reading: { label: '3 · Bacaan singkat — saat ujian', ja: '今日[きょう]は日本語[にほんご]の試験[しけん]です。先生[せんせい]は言[い]いました。「静[しず]かに書[か]いてください。分[わ]からない言葉[ことば]があったら、手[て]を上[あ]げてください。」', translation: 'Hari ini ujian bahasa Jepang. Guru berkata: “Tolong tulis dengan tenang. Kalau ada kata yang tidak dimengerti, tolong angkat tangan.”' }
    },
    usage: {
      heading: 'Cara memilih dalam 4 langkah.',
      steps: [
        'Kamu ingin orang lain melakukan sesuatu? Kalau kamu sendiri yang mau melakukan → bukan pola ini.',
        'Ambil bentuk te dari kata kerjanya (U12).',
        'Tempel ください di belakang bentuk te.',
        'Tambahkan すみません di awal kalau meminta kepada orang yang lebih senior atau baru dikenal.'
      ],
      borderlineTitle: 'Kasus batas: permintaan atau perintah?',
      borderline: 'てください sopan, tetapi tetap sebuah permintaan — bukan perintah kasar dan bukan pula permohonan yang sangat formal. Kepada guru atau atasan, tambahkan すみません di awal; kepada teman dekat, てください saja sudah cukup. Kalau kamu ingin meminta jangan melakukan sesuatu, mesinnya berubah total: bentuk ない ＋ でください (G083), bukan てください dengan ない.'
    },
    comparison: {
      heading: 'てください vs てもいいですか — minta tolong vs minta izin.', leftLabel: '〜てください', rightLabel: '〜てもいいですか',
      rows: [
        { aspect: 'Siapa yang bertindak', left: 'Lawan bicara yang diminta bertindak', right: 'Pembicara sendiri yang mau bertindak' },
        { aspect: 'Makna', left: '“Tolong lakukan ini”', right: '“Bolehkah saya melakukan ini?”' },
        { aspect: 'Contoh', left: '窓[まど]を開[あ]けてください。 tolong buka jendela', right: '窓[まど]を開[あ]けてもいいですか。 bolehkah saya membuka jendela' }
      ],
      note: 'Dua kalimat sama-sama soal jendela — bedanya siapa yang membuka. てください: orang lain yang membuka. てもいいですか: saya yang mau membuka dan meminta izin.',
      mistakesHeading: 'Kesalahan yang paling sering muncul',
      mistakes: [
        { wrong: '行[い]きますください。', right: '行[い]ってください。', reason: 'ください menempel ke bentuk te, bukan ke bentuk ます. Buang ます dulu, ubah ke bentuk te.' },
        { wrong: '行[い]くください。', right: '行[い]ってください。', reason: 'ください tidak menempel ke bentuk kamus. Selalu mulai dari bentuk te (U12).' },
        { wrong: '私[わたし]は行[い]ってください。', right: '行[い]ってください。/ 私[わたし]は行[い]きます。', reason: 'てください meminta lawan bicara bertindak. “Saya, tolong pergi” tidak masuk akal — kalau kamulah yang pergi, pakai 行[い]きます.' }
      ]
    },
    practice: { heading: 'Cek pemahamanmu.', intro: 'Empat soal pilihan mengikuti kode template: L1 pilih konteks, L2 makna/nuansa, L3 koreksi, L5 gaya JLPT — tanpa petunjuk pola. Soal L4 (produksi terikat) ada di bagian Ringkasan.' },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        '〜てください = “tolong lakukan”: bentuk te ＋ ください, untuk meminta orang lain bertindak.',
        'Minta jangan melakukan sesuatu memakai mesin lain: bentuk ない ＋ でください (G083).',
        'Minta izin untuk dirimu sendiri bukan てください, melainkan 〜てもいいですか (G085).'
      ],
      production: { heading: 'Produksi terikat (L4)', prompt: 'Minta gurumu mengulang satu kalimat dan menuliskan kata yang sulit di papan tulis.' }
    }
  },
  indonesianContrast: 'Bahasa Indonesia menaruh “tolong” sebelum kata kerja dan kata kerjanya tidak berubah: “tolong tunggu”, “tolong baca”. Bahasa Jepang mengubah kata kerjanya dulu menjadi bentuk te, baru menambahkan ください di belakang: “tolong tunggu” menjadi 待[ま]ってください. Urutannya terbalik dari kebiasaan bahasa Indonesia.',
  meaning: 'てください dipakai ketika kamu ingin orang lain melakukan sesuatu dan memintanya dengan sopan. Kata kerjanya harus diubah dulu ke bentuk te yang sudah dipelajari di U12: 待[ま]ちます menjadi 待[ま]って, lalu ditambah ください. Tanpa bentuk te, permintaan ini tidak terbentuk.\n\nPola ini selalu mengarah ke lawan bicara. 先生[せんせい]、教[おし]えてください berarti gurulah yang diminta mengajar, bukan pembicara. Karena itu jangan memakai てください untuk menyatakan keinginanmu sendiri melakukan sesuatu — keinginan dan izin punya pola sendiri di keluarga U13 ini.\n\nDalam percakapan sehari-hari, てください sering didahului すみません, terutama kepada orang yang lebih senior atau belum akrab. Kepada teman dekat, てください saja sudah cukup sopan. Bentuk ini juga dipakai dalam petunjuk dan pengumuman, misalnya di kelas atau di stasiun.',
  visual: { kind: 'formation', caption: 'Ubah ke bentuk te dulu, baru tempel ください.', items: [
    { label: 'Bentuk sopan awal', form: '待[ま]ちます', description: 'Menunggu sebagai kegiatan.' },
    { label: 'Bentuk te', form: '待[ま]って', description: 'Bentuk penghubung dari U12.' },
    { label: 'Permintaan sopan', form: '待[ま]ってください', description: 'Tolong tunggu.' }
  ] },
  decisions: { steps: [
    'Tentukan apakah kamu meminta orang lain melakukan sesuatu.',
    'Pastikan yang bertindak adalah lawan bicara, bukan dirimu sendiri.',
    'Ambil bentuk te dari kata kerjanya.',
    'Tempel ください dan tambahkan すみません di awal bila perlu.'
  ], borderline: { situation: 'Kamu ingin guru mengulang penjelasan, tetapi takut terdengar seperti memerintah.', choice: 'すみません、もう一度[いちど]説明[せつめい]してください。', reason: 'てください dengan すみません adalah permintaan yang sopan, bukan perintah. Menambahkan すみません melembutkan permintaan kepada orang yang lebih senior.' } },
  comparison: { title: 'Meminta melakukan atau meminta jangan', leftLabel: '待[ま]ってください。', rightLabel: '待[ま]たないでください。', rows: [
    { aspect: 'Isi utama', left: 'Tolong tunggu (lakukan).', right: 'Tolong jangan tunggu / tolong jangan (lakukan).' },
    { aspect: 'Bentuk yang ditempel', left: 'Bentuk te ＋ ください.', right: 'Bentuk ない ＋ でください.' },
    { aspect: 'Contoh lain', left: '話[はな]してください。 tolong bicara', right: '話[はな]さないでください。 tolong jangan bicara' }
  ] },
  examples: [
    { kind: 'sentence', context: 'Di kelas, kamu tidak mendengar penjelasan guru dengan jelas.', ja: '先生[せんせい]、もう一度[いちど]言[い]ってください。', translation: 'Pak/Bu Guru, tolong ucapkan sekali lagi.', note: '言[い]ってください meminta guru mengulang ucapan. Bentuk te dari 言[い]います adalah 言[い]って.' },
    { kind: 'dialogue', context: 'Kamu sedang membaca buku dan menemukan kanji yang tidak kamu kenal.', ja: 'A：すみません、この漢字[かんじ]を読[よ]んでください。\nB：はい、これは「山[やま]」です。', translation: 'A: Maaf, tolong bacakan kanji ini.\nB: Baik, ini dibaca “yama”.', note: 'A meminta B membaca; B menjawab dengan membacakan kanjinya.' },
    { kind: 'reading', context: 'Guru memberi petunjuk sebelum ujian dimulai.', ja: '先生[せんせい]は言[い]いました。「静[しず]かに書[か]いてください。分[わ]からない言葉[ことば]があったら、手[て]を上[あ]げてください。」', translation: 'Guru berkata: “Tolong tulis dengan tenang. Kalau ada kata yang tidak dimengerti, tolong angkat tangan.”', note: 'Dua permintaan sekaligus: menulis dengan tenang dan mengangkat tangan. Keduanya memakai てください.' }
  ],
  production: { prompt: 'Kamu di kelas bahasa Jepang. Minta guru mengulang satu kalimat dan menuliskan kata yang sulit di papan tulis.', given: ['もう一度[いちど] — sekali lagi', '言[い]います — mengucapkan', '書[か]きます — menulis'], rubric: ['Kedua permintaan memakai bentuk te ＋ ください.', 'Bentuk te dari 言[い]います dan 書[か]きます benar.', 'Guru disebut sebagai lawan bicara yang diminta bertindak.'], sample: '先生[せんせい]、もう一度[いちど]言[い]ってください。黒板[こくばん]に書[か]いてください。', translation: 'Pak/Bu Guru, tolong ucapkan sekali lagi. Tolong tulis di papan tulis.', note: 'Nilai apakah kedua kalimatmu meminta guru bertindak, bukan menyatakan keinginanmu sendiri.' },
  questions: [
    { prompt: 'Guru berbicara terlalu cepat dan kamu tidak sempat mencatat. Pilih kalimat yang meminta guru berbicara lebih pelan.', stem: '', options: ['先生[せんせい]、ゆっくり話[はな]します。', '先生[せんせい]、ゆっくり話[はな]してください。', '先生[せんせい]、ゆっくり話[はな]さないでください。', '先生[せんせい]、ゆっくり話[はな]してもいいですか。'], answer: 1, feedback: ['Kalimat ini menyatakan gurulah yang berbicara pelan sebagai kegiatan, bukan permintaan.', 'Tepat. 話[はな]してください meminta guru berbicara lebih pelan.', 'Bentuk ini meminta guru jangan berbicara — kebalikan dari yang kamu mau.', 'Bentuk ini meminta izin agar kamulah yang berbicara — bukan meminta guru.'] },
    { prompt: 'Apa yang diminta oleh kalimat berikut?', stem: 'すみません、窓[まど]を開[あ]けてください。', options: ['Pembicara meminta pendengar membuka jendela.', 'Pembicara meminta izin untuk membuka jendela.', 'Pembicara melarang pendengar membuka jendela.', 'Pembicara menyatakan jendela sudah terbuka.'], answer: 0, feedback: ['Tepat. 開[あ]けてください meminta lawan bicara membuka jendela.', 'Meminta izin memakai 〜てもいいですか (G085), bukan てください.', 'Larangan memakai 〜てはいけません (G086).', 'Tidak ada pernyataan tentang keadaan jendela; ini sebuah permintaan.'] },
    { prompt: 'Seorang pemula menulis kalimat di bawah. Pilih perbaikannya.', stem: '先生[せんせい]、行[い]きますください。', options: ['先生[せんせい]、行[い]くください。', '先生[せんせい]、行[い]ってください。', '先生[せんせい]、行[い]かないでください。', '先生[せんせい]、行[い]ってもいいですか。'], answer: 1, feedback: ['ください tidak menempel ke bentuk kamus.', 'Tepat. 行[い]きます menjadi bentuk te 行[い]って, lalu ditambah ください.', 'Bentuk ini meminta jangan pergi — maknanya berlawanan dengan permintaan pergi.', 'Bentuk ini meminta izin pergi untuk diri sendiri, bukan meminta guru pergi.'] },
    { prompt: 'Lihat situasi: Di perpustakaan, kamu ingin temanmu menutup pintu karena suara dari luar masuk. Pilih kalimat yang sesuai.', stem: '', options: ['ドアを閉[し]めてください。', 'ドアを閉[し]めないでください。', 'ドアを閉[し]めてもいいですか。', 'ドアを閉[し]めてはいけません。'], answer: 0, feedback: ['Tepat. 閉[し]めてください meminta teman menutup pintu.', 'Bentuk ini meminta jangan menutup — kebalikan dari yang dibutuhkan.', 'Bentuk ini meminta izin agar kamu yang menutup pintu.', 'Bentuk ini menyatakan larangan menutup pintu.'] }
  ],
  formation: { steps: [{ from: '待[ま]ちます', to: '待[ま]って → 待[ま]ってください。', note: 'Ubah ke bentuk te (U12), lalu tempel ください.' }], rows: [
    { base: '話[はな]します', formed: '話[はな]してください。', note: 'Bentuk te-nya 話[はな]して.' },
    { base: '食[た]べます', formed: '食[た]べてください。', note: 'Bentuk te-nya 食[た]べて.' },
    { base: 'します', formed: 'してください。', note: 'Bentuk te-nya して.' },
    { base: '来[き]ます', formed: '来[き]てください。', note: 'Bentuk te-nya 来[き]て.' }
  ], note: 'Mulai dari bentuk te yang benar (U12); jangan menempelkan ください pada bentuk kamus atau bentuk ます yang masih utuh.' },
  mistakes: [{ wrong: '行[い]きますください。', right: '行[い]ってください。', reason: 'ください menempel ke bentuk te. 行[い]きます harus diubah dulu menjadi 行[い]って.' }]
};
