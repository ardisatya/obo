export default {
  id: 'G010',
  title: 'Menanyakan benda yang mana dengan どの',
  heading: 'Buku catatan yang mana?',
  definition: 'Untuk kegiatan kelas, B meminta A mengambil satu buku catatan yang sudah B pilih. Di meja ada tiga buku catatan berbeda warna, satu buku bacaan, dan dua pulpen. A ingin tahu buku catatan mana yang dimaksud B.',
  indonesianContrast: 'Dalam bahasa Indonesia, “yang mana” muncul setelah “buku catatan”. Dalam bahasa Jepang, どの muncul tepat sebelum ノート.',
  goal: 'Menanyakan satu benda dari beberapa pilihan dengan menyebut kelompok bendanya dalam pertanyaan sopan.',
  situation: 'Untuk kegiatan kelas, B meminta A mengambil satu buku catatan yang sudah B pilih. Di meja ada tiga buku catatan berbeda warna, satu buku bacaan, dan dua pulpen. Buku catatan biru yang dipilih B ada tepat di depan B.',
  meaning: 'Untuk kegiatan kelas, B meminta A mengambil satu buku catatan yang sudah B pilih. Di meja ada tiga buku catatan berbeda warna, satu buku bacaan, dan dua pulpen. A bertanya どのノートですか。 B menunjuk buku catatan biru di hadapannya dan menjawab このノートです。\n\nノート menetapkan kelompoknya, yaitu buku catatan. どの meminta B menunjukkan satu anggota kelompok itu. Warna atau posisi membantu B membedakan kandidatnya. Jika kelompoknya sudah dipahami bersama, どれですか。 juga bisa meminta B menunjukkan buku catatan yang sama.',
  visual: {
    kind: 'position',
    caption: 'Nama benda mempersempit pilihan. Warna, letak, atau label membantu mengenali benda yang dimaksud.',
    items: [
      {
        label: 'Buku catatan yang mana?',
        form: 'どのノート',
        description: 'ノート membatasi pilihan pada tiga buku catatan. どの meminta B menunjukkan salah satunya. B menunjuk buku catatan biru di hadapannya.',
      },
      {
        label: 'Yang mana?',
        form: 'どれ',
        description: 'Jika A dan B sudah sama-sama membicarakan buku catatan, どれ bisa merujuk pada ketiga pilihan itu.',
      },
    ],
  },
  meaningPage: {
    layout: 'demonstratives',
    example: {
      ja: 'A: どのノートですか。\nB: このノートです。',
      translation: 'A: Buku catatan yang mana?\nB: Buku catatan ini.',
    },
  },
  formationPattern: 'どの + N + です + か',
  formation: {
    steps: [
      { from: 'どの', to: 'どの', note: 'Letakkan kata tanya ini sebelum nama benda.' },
      { from: 'N', to: 'ノート', note: 'N adalah nomina atau kata benda. ノート menentukan kelompok benda yang ditanyakan.' },
      { from: 'です', to: 'です', note: 'Gunakan bentuk sopan.' },
      { from: 'か', to: 'か。', note: 'Tandai pertanyaan pada akhir kalimat.' },
    ],
    rows: [
      { base: 'ペン', formed: 'どのペンですか。', note: 'Pulpen yang mana?' },
      { base: '辞書[じしょ]', formed: 'どの辞書[じしょ]ですか。', note: 'Kamus yang mana?' },
    ],
    note: 'Letakkan nomina tepat setelah どの. Dalam pola ini, tidak ada partikel di antara どの dan nomina.',
  },
  mistakes: [
    {
      wrong: 'どれノートですか。',
      right: 'どのノートですか。',
      reason: 'Jika ノート tetap disebut, gunakan どの langsung sebelum ノート. どれ berdiri sebagai kata tanya mandiri.',
      kind: 'form',
    },
  ],
  examples: [
    {
      kind: 'sentence',
      context: 'Di pojok baca ada tiga buku bacaan. B sudah menentukan satu buku untuk latihan kelas. A ingin tahu buku mana yang dipilih B.',
      ja: 'どの本[ほん]ですか。',
      translation: 'Buku yang mana?',
      note: '本[ほん] menetapkan bahwa kandidatnya adalah buku. A meminta B mengidentifikasi satu buku dari tiga pilihan.',
    },
    {
      kind: 'dialogue',
      context: 'Ada tiga tas di kelas. B bilang salah satunya milik Rina. A ingin tahu tas yang dimaksud. B menunjuk tas berlabel nama Rina di rak belakang, jauh dari A dan B.',
      ja: 'A: どの鞄[かばん]ですか。\nB: あれです。',
      translation: 'A: Tas yang mana?\nB: Yang itu.',
      note: 'A menyebut 鞄[かばん] agar kelompoknya jelas. B cukup memakai あれ karena arah tunjukannya memperjelas tas yang jauh dari keduanya.',
    },
    {
      kind: 'reading',
      context: 'Saat merapikan pulpen di kelas, A memegang pulpen guru. Di meja ada dua pulpen lain. B tahu mana yang milik Yui. A menunjukkan pulpen guru lalu bertanya kepada B.',
      ja: 'これは先生[せんせい]のペンです。ユイさんのペンはどのペンですか。',
      translation: 'Ini pulpen guru. Pulpen Yui yang mana?',
      note: 'Kalimat pertama mengidentifikasi pulpen yang dipegang A. Dalam pertanyaan berikutnya, ユイさんのペン menetapkan pemilik yang dicari dan どのペン meminta satu pulpen yang cocok.',
    },
  ],
  decisions: {
    steps: [
      'Kenali kelompok bendanya. Jika yang sedang dicari adalah satu buku catatan, jadikan ノート sebagai nama kelompoknya.',
      'Sebut kelompoknya saat membantu pendengar. Dalam どのノートですか。, pendengar langsung tahu bahwa pilihannya terbatas pada buku catatan.',
      'Gunakan acuan bersama bila sudah jelas. Setelah kedua orang sepakat sedang membahas buku catatan tertentu, どれですか。 juga dapat meminta identifikasi benda yang sama.',
    ],
    borderline: {
      situation: 'A dan B sedang mencocokkan daftar barang kelas. Di meja ada beberapa buku catatan, buku bacaan, dan alat tulis. A ingin mengetahui satu buku catatan yang perlu dicatat. Kelompok itu belum disebut dalam percakapan.',
      choice: 'どのノートですか。',
      reason: 'ノート memperjelas kelompok yang perlu dipertimbangkan B. Jika A dan B sudah membicarakan buku catatan, どれですか。 juga gramatikal dan dapat merujuk pada pilihan yang sama.',
    },
  },
  comparison: {
    title: 'Dua cara menanyakan buku catatan yang sama',
    leftLabel: 'どのノートですか。',
    rightLabel: 'どれですか。',
    rows: [
      {
        aspect: 'Kelompok pilihan',
        left: 'ノート menyebut kelompok buku catatan langsung di dalam pertanyaan.',
        right: 'Kelompok buku catatan sudah dipahami oleh A dan B dari pembicaraan sebelumnya.',
      },
      {
        aspect: 'Susunan',
        left: 'どの langsung diikuti ノート, lalu ですか。',
        right: 'どれ berdiri sendiri sebelum ですか。',
      },
      {
        aspect: 'Benda yang dicari',
        left: 'Buku catatan yang sudah B pilih, yaitu yang biru.',
        right: 'Buku catatan yang sama, yaitu yang biru.',
      },
    ],
  },
  summary: [
    'どの + N berarti “N yang mana?” dan meminta satu benda dari kelompok yang disebut.',
    'Letakkan kata benda tepat setelah どの. Untuk bertanya dengan sopan dalam pola ini, tambahkan ですか。',
    'Contoh pengingat — どのノートですか。 Artinya “Buku catatan yang mana?”',
  ],
  production: {
    prompt: 'Ada tiga kamus di meja kelas. Kamus merah ada di dekat A, kamus abu-abu di dekat B, dan kamus hijau jauh dari keduanya. A tahu bahwa B sudah memilih satu kamus untuk latihan. B memilih kamus abu-abu.\n\nSebagai A, tulis pertanyaan sopan yang menyebut kamus dan menanyakan yang mana. Sebagai B, tulis jawaban yang menunjukkan kamus pilihanmu. Periksa apakah kata benda langsung mengikuti どの dan apakah jawaban menunjuk kamus abu-abu dari sudut pandang B.',
    given: ['辞書[じしょ] berarti “kamus”.'],
    rubric: [
      'Pertanyaan menyebut 辞書[じしょ] langsung setelah どの dan berakhir dengan ですか。',
      'Jawaban mengidentifikasi kamus abu-abu di dekat B. Kata tunjuk dalam jawaban sesuai dengan sudut pandang B.',
    ],
    sample: 'A: どの辞書[じしょ]ですか。\nB: この辞書[じしょ]です。',
    translation: 'A: Kamus yang mana?\nB: Kamus ini.',
    note: 'Kamus abu-abu ada di dekat B. Jika B menunjuk kamusnya dengan jelas, これです。 juga bisa menjadi jawaban.',
  },
  questions: [
    {
      prompt: 'Di meja kelas ada tiga penghapus, dua pulpen, dan sebuah buku. B meminta satu penghapus yang sudah dipilihnya, tetapi belum menunjuk benda itu. Satu penghapus ada tepat di depanmu. Pertanyaan apa yang meminta B mengidentifikasi penghapusnya tanpa menebak lebih dulu?',
      stem: '',
      options: [
        'どのペンですか。',
        'どの消[け]しゴムですか。',
        'この消[け]しゴムですか。',
        'どの本[ほん]ですか。',
      ],
      answer: 1,
      feedback: [
        'どのペン meminta B mengidentifikasi satu pulpen. B meminta penghapus.',
        '消[け]しゴム membatasi pilihan pada tiga penghapus. どの meminta B menunjukkan satu di antaranya.',
        'この消[け]しゴムですか。 mengajukan satu tebakan tentang penghapus yang ada tepat di depanmu.',
        'どの本[ほん] mengarahkan pertanyaan ke kelompok buku. Dalam adegan ini, benda yang diminta adalah penghapus.',
      ],
    },
    {
      prompt: 'Di meja ada dua kamus dan dua buku catatan. B sudah memilih satu kamus dan satu buku catatan. A ingin mengecek kamusnya dulu, tetapi belum mengatakan kelompok mana yang akan dibahas. Apa yang dilakukan pertanyaan di bawah ini sehingga maksud A lebih jelas?',
      stem: 'どの辞書[じしょ]ですか。',
      options: [
        'Pertanyaan meminta B menunjukkan letak kamus di meja.',
        'Pertanyaan meminta B menyebutkan siapa pemilik kamus.',
        'Pertanyaan menyebut kamus sekaligus meminta B mengidentifikasi salah satunya.',
        'Pertanyaan meminta B memastikan apakah benda yang dimaksud adalah kamus.',
      ],
      answer: 2,
      feedback: [
        'Pertanyaan meminta B mengenali satu kamus dari dua pilihan. Menunjuk kamusnya adalah salah satu cara B menjawab.',
        '辞書[じしょ] memberi kelompok benda. Pertanyaan ini dapat dijawab dengan menunjukkan salah satu kamus tanpa menyebut pemilik.',
        'Dengan menyebut 辞書[じしょ] setelah どの, A memperjelas bahwa B perlu menunjukkan salah satu kamus. どれですか。 juga dapat dipahami setelah kelompoknya jelas.',
        'Jenis bendanya sudah disebut sebagai kamus. どの meminta B membedakan satu kamus dari kamus lainnya.',
      ],
    },
    {
      prompt: 'Di ruang kelas ada tiga tas untuk kegiatan kelompok. B sudah memilih satu tas. A ingin bertanya tas yang mana dan ingin tetap menyebut 鞄[かばん] di dalam pertanyaan. Pilih perbaikan yang mempertahankan maksud itu.',
      stem: 'どれ鞄[かばん]ですか。',
      options: [
        'どの鞄[かばん]ですか。',
        'どれですか。',
        'どのの鞄[かばん]ですか。',
        'どのは鞄[かばん]ですか。',
      ],
      answer: 0,
      feedback: [
        'どの dapat langsung diikuti 鞄[かばん] untuk membentuk “tas yang mana?”',
        'どれですか。 bisa dipahami karena A dan B tahu bahwa pilihannya adalah tiga tas. Perbaikan yang diminta harus tetap menyebut 鞄[かばん] secara eksplisit.',
        'Sesudah どの, letakkan 鞄[かばん] langsung. Tambahan の memutus susunan frasanya.',
        'は dapat mengikuti sebuah topik. Dalam frasa yang sedang dibentuk, どの perlu langsung diikuti 鞄[かばん].',
      ],
    },
    {
      prompt: 'A dan B menyiapkan satu buku untuk dibaca di kelas. Buku pertama ada di dekat A, buku kedua di dekat B, dan buku ketiga di rak belakang yang jauh dari keduanya. B memilih buku ketiga dan menunjuknya. Lengkapi jawaban B.',
      stem: 'A: どの本[ほん]ですか。\nB: ＿＿',
      options: [
        'この本[ほん]です。',
        'その本[ほん]です。',
        '本[ほん]です。',
        'あの本[ほん]です。',
      ],
      answer: 3,
      feedback: [
        'この本[ほん] menunjuk buku di dekat orang yang menjawab. Dari posisi B, itu berarti buku kedua.',
        'その本[ほん] menunjuk buku di dekat lawan bicara dalam adegan ini. B akan merujuk pada buku pertama di dekat A.',
        '本[ほん] hanya menyebut jenis bendanya. Ketiga kandidat adalah buku, sehingga jawaban ini belum menunjukkan pilihan B.',
        'あの本[ほん] menunjuk buku yang jauh dari A dan B. Itu cocok dengan buku pilihan B di rak belakang.',
      ],
    },
  ],
  demonstrativePages: {
    formation: {
      heading: 'Letakkan nama benda setelah どの',
      pattern: 'どの + N + です + か',
      rows: [
        { use: 'Menanyakan pilihan pulpen', ja: 'どのペンですか。', translation: 'Pulpen yang mana?' },
        { use: 'Menanyakan pilihan kamus', ja: 'どの辞書[じしょ]ですか。', translation: 'Kamus yang mana?' },
      ],
      explanation: 'N berarti nomina atau kata benda. Pada contoh utama, empat slotnya terisi berurutan oleh どの | ノート | です | か. Kalimat utuhnya どのノートですか。 Bagian ですか membentuk pertanyaan sopan.',
      note: 'Ada tiga kamus di meja kerja kelompok. B sudah memilih kamus yang berada di dekat A, lalu menunjuknya saat menjawab.\n\nA: どの辞書[じしょ]ですか。\nB: その辞書[じしょ]です。\n\nA: Kamus yang mana?\nB: Kamus itu.\n\nその merujuk pada kamus di dekat A, lawan bicara B. Letakkan nomina tepat setelah どの tanpa partikel di antaranya.',
    },
    examples: {
      heading: 'Menanyakan benda dalam situasi kelas',
      sentence: {
        label: 'Kalimat · Di pojok baca, B sudah memilih satu dari tiga buku untuk latihan.',
        ja: 'どの本[ほん]ですか。',
        translation: 'Buku yang mana?',
      },
      dialogue: {
        label: 'Percakapan · Ada tiga tas di kelas. B tahu tas Rina ada di rak belakang, jauh dari keduanya. A bertanya setelah B menyebut tas Rina.',
        turns: [
          { ja: 'A: どの鞄[かばん]ですか。', translation: 'A: Tas yang mana?' },
          { ja: 'B: あれです。', translation: 'B: Yang itu.' },
        ],
        note: 'A menyebut 鞄[かばん] agar kelompoknya jelas. B menunjuk tas berlabel Rina di rak belakang. あれ cukup karena posisi dan arah tunjukannya jelas.',
      },
      reading: {
        label: 'Bacaan singkat · Saat merapikan pulpen, A memegang pulpen guru. Dua pulpen lain ada di meja, dan B tahu mana yang milik Yui.',
        ja: 'これは先生[せんせい]のペンです。ユイさんのペンはどのペンですか。',
        translation: 'Ini pulpen guru. Pulpen Yui yang mana?',
      },
    },
    usage: {
      heading: 'Kapan nama benda membantu?',
      steps: [
        '**Kenali kelompok bendanya.** Jika yang sedang dicari adalah satu buku catatan, jadikan ノート sebagai nama kelompoknya.',
        '**Sebut kelompoknya saat membantu pendengar.** Dalam どのノートですか。, pendengar langsung tahu bahwa pilihannya terbatas pada buku catatan.',
        '**Gunakan acuan bersama bila sudah jelas.** Setelah kedua orang sepakat sedang membahas buku catatan tertentu, どれですか。 juga dapat meminta identifikasi benda yang sama.',
      ],
      borderlineTitle: 'Beberapa jenis benda di satu meja',
      borderline: 'A dan B sedang mencocokkan daftar barang kelas. Di meja ada beberapa buku catatan, buku bacaan, dan alat tulis. A ingin mengetahui satu buku catatan yang perlu dicatat. Kelompok itu belum disebut dalam percakapan. どのノートですか。 memperjelas kelompok yang harus dipertimbangkan B. Jika A dan B sudah membicarakan buku catatan, どれですか。 juga dapat merujuk pada pilihan yang sama.',
    },
    comparison: {
      heading: 'Dua cara menanyakan buku catatan yang sama',
      leftLabel: 'どのノートですか。',
      rightLabel: 'どれですか。',
      rows: [
        {
          aspect: 'Kelompok pilihan',
          left: 'ノート menyebut kelompok buku catatan langsung di dalam pertanyaan.',
          right: 'Kelompok buku catatan sudah dipahami oleh A dan B dari pembicaraan sebelumnya.',
        },
        {
          aspect: 'Susunan',
          left: 'どの langsung diikuti ノート, lalu ですか。',
          right: 'どれ berdiri sendiri sebelum ですか。',
        },
        {
          aspect: 'Benda yang dicari',
          left: 'Buku catatan yang sudah B pilih, yaitu yang biru.',
          right: 'Buku catatan yang sama, yaitu yang biru.',
        },
      ],
      note: 'A dan B sedang membicarakan tiga buku catatan berbeda warna di meja. B memilih yang biru. Kedua pertanyaan wajar dalam adegan ini dan dapat dijawab dengan menunjuk buku catatan biru.',
      mistakesHeading: 'Perbaiki susunannya',
      mistakes: [
        {
          wrong: 'どれノートですか。',
          right: 'どのノートですか。',
          reason: 'Dalam adegan yang sama, A ingin menyebut ノート saat mencari satu dari tiga buku catatan. Gunakan どの langsung sebelum ノート. Jika kelompok itu sudah dipahami, A juga bisa memakai どれですか。 sebagai pertanyaan tersendiri.',
        },
      ],
    },
    practice: {
      heading: 'Berlatih menanyakan pilihan',
      intro: 'Perhatikan kelompok yang disebut, informasi yang sudah dibagi, dan posisi orang yang menjawab.',
    },
    summary: {
      heading: 'Mengingat pola どの',
      points: [
        'どの + N berarti “N yang mana?” dan meminta satu benda dari kelompok yang disebut.',
        'Letakkan kata benda tepat setelah どの. Untuk bertanya dengan sopan dalam pola ini, tambahkan ですか。',
        'Contoh pengingat — どのノートですか。 Artinya “Buku catatan yang mana?”',
      ],
      production: {
        heading: 'Tulis tanya–jawabmu sendiri',
        prompt: 'Ada tiga kamus di meja kelas. Kamus merah ada di dekat A, kamus abu-abu di dekat B, dan kamus hijau jauh dari keduanya. A tahu bahwa B sudah memilih satu kamus untuk latihan. B memilih kamus abu-abu.\n\n辞書[じしょ] berarti “kamus”. Sebagai A, tulis pertanyaan sopan yang menyebut kamus dan menanyakan yang mana. Sebagai B, tulis jawaban yang menunjukkan kamus pilihanmu. Periksa apakah kata benda langsung mengikuti どの dan apakah jawaban menunjuk kamus abu-abu dari sudut pandang B.',
      },
    },
  },
};
