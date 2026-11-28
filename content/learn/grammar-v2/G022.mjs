export default {
  id: 'G022',
  title: 'Menandai tempat kegiatan dengan ～で',
  heading: 'で menunjukkan di mana kegiatan berlangsung.',
  definition: 'Seorang teman bertanya di mana kamu biasanya sarapan sebelum berangkat ke sekolah. Kamu menyebut rumah sebagai tempat sarapan.',
  meaningPage: {
    layout: 'particles',
    examples: [
      {
        label: 'Menyebut tempat sarapan',
        description: 'Temanmu sudah tahu kegiatannya dan ingin mengetahui tempatnya.',
        ja: '家[いえ]で朝[あさ]ご飯[はん]を食[た]べます。',
        translation: 'Saya sarapan di rumah.'
      }
    ],
    note: '家[いえ]で menghubungkan rumah dengan tindakan makan.'
  },
  particlePages: {
    formation: {
      heading: 'Letakkan で setelah seluruh frasa tempat.',
      pattern: '[tempat] ＋ で ＋ [objek] ＋ を ＋ [verba]',
      rows: [
        { use: 'Belajar di sekolah', ja: '学校[がっこう]で勉強[べんきょう]します。', translation: 'Saya belajar di sekolah.' },
        { use: 'Membaca buku di kamar', ja: '部屋[へや]で本[ほん]を読[よ]みます。', translation: 'Saya membaca buku di kamar.' }
      ],
      explanation: 'Inti polanya adalah tempat ＋ で ＋ verba kegiatan. Jika ingin menyebut objek, tambahkan frasa objek dengan を seperti pada contoh sarapan.',
      note: 'Dalam pola ini, で mengikuti seluruh frasa yang menyebut tempat. Pada 私[わたし]の部屋[へや]で, misalnya, で mengikuti frasa “kamar saya”. Urutan unsur dalam contoh adalah salah satu susunan yang wajar.'
    },
    examples: {
      heading: 'Hubungkan setiap kegiatan dengan tempatnya.',
      sentence: {
        label: 'Menceritakan cara bersantai',
        ja: '部屋[へや]で音楽[おんがく]を聞[き]きます。',
        translation: 'Saya mendengarkan musik di kamar.'
      },
      dialogue: {
        label: 'Menanyakan tempat belajar',
        turns: [
          { ja: 'A: どこで勉強[べんきょう]しますか。', translation: 'A: Kamu belajar di mana?' },
          { ja: 'B: 学校[がっこう]で勉強[べんきょう]します。', translation: 'B: Saya belajar di sekolah.' }
        ],
        note: 'どこで meminta tempat kegiatan. B mengisi informasi itu dengan 学校[がっこう]で. Dalam kedua giliran, 勉強[べんきょう]します menyatakan kegiatan belajar.'
      },
      reading: {
        label: 'Membaca catatan dua tempat dalam satu hari',
        ja: '学校[がっこう]で昼[ひる]ご飯[はん]を食[た]べます。夜[よる]、家[いえ]でテレビを見[み]ます。',
        translation: 'Saya makan siang di sekolah. Malam hari, saya menonton televisi di rumah.'
      }
    },
    usage: {
      heading: 'Sebut tempat jika pendengar membutuhkannya.',
      steps: [
        'Temukan verbanya. Tanyakan “Di mana kegiatan ini berlangsung?” Jawabannya menjadi frasa tempat yang diikuti で.',
        'Periksa apa yang sudah dipahami bersama. Jika tempatnya sudah jelas dan pendengar hanya ingin tahu kegiatannya, kamu bisa langsung menyebut kegiatan.'
      ],
      borderlineTitle: 'Saat kedua teman sudah membicarakan kegiatan di rumah',
      cases: [
        { ja: 'テレビを見[み]ます。', description: 'Menyebut kegiatan ketika rumah sudah dipahami sebagai tempatnya.' },
        { ja: '家[いえ]でテレビを見[み]ます。', description: 'Menyebut rumah secara eksplisit ketika lokasi ditanyakan.' }
      ],
      note: 'Dalam obrolan tentang kegiatan di rumah, テレビを見[み]ます。 sudah menyampaikan kegiatan yang ditanyakan. Saat temanmu bertanya di mana kamu menonton televisi, 家[いえ]でテレビを見[み]ます。 menyebut tempatnya dengan jelas.'
    },
    comparison: {
      heading: 'Satu tindakan dengan tempat dan objek.',
      leftLabel: 'で untuk tempat',
      rightLabel: 'を untuk objek',
      rows: [
        { aspect: 'Frasa', left: '家[いえ]で', right: '朝[あさ]ご飯[はん]を' },
        { aspect: 'Pertanyaan yang dijawab', left: 'Di mana sarapan?', right: 'Apa yang dimakan?' },
        { aspect: 'Hubungan dengan 食[た]べます', left: 'Rumah adalah tempat kegiatan makan berlangsung.', right: 'Makanan pagi adalah objek dari tindakan makan.' }
      ],
      note: 'Jika orang sudah tahu kamu sarapan dan hanya menanyakan tempatnya, 家[いえ]で食[た]べます。 bisa menjawab pertanyaan itu. Kalimat lengkap juga menyebut makanannya.',
      mistakesHeading: 'Periksa posisi で.',
      mistakes: [
        {
          label: 'Perbaikan bentuk',
          kind: 'form',
          context: 'Kamu ingin mengatakan bahwa kamu membaca buku di kamar.',
          wrong: 'で部屋[へや]本[ほん]を読[よ]みます。',
          right: '部屋[へや]で本[ほん]を読[よ]みます。',
          reason: 'Letakkan で setelah 部屋[へや], yaitu tempat membaca. 本[ほん] tetap diikuti を karena buku adalah objek yang dibaca.'
        }
      ]
    },
    practice: {
      heading: 'Cek pemahamanmu.',
      intro: 'Baca situasinya, lalu cocokkan tempat dengan kegiatan yang berlangsung di sana.'
    },
    summary: {
      heading: 'Yang perlu diingat.',
      points: [
        'Dalam pola ini, で mengikuti seluruh frasa tempat kegiatan.',
        'Untuk menemukan tempatnya, tanyakan “Di mana kegiatan ini berlangsung?”',
        'Jika tempat sudah dipahami bersama, penutur dapat menyebut kegiatannya saja.'
      ],
      production: {
        heading: 'Ceritakan rutinitas setelah pulang sekolah.',
        prompt: 'Kamu sedang bercerita tentang kebiasaanmu sepulang sekolah. Kamu minum teh di dapur rumah. Tulis satu kalimat sopan yang menyebut dapur rumah dengan で dan teh sebagai objeknya.'
      }
    },
    tutor: {
      meaning: {
        example: { ja: '家[いえ]で朝[あさ]ご飯[はん]を食[た]べます。', translation: 'Saya sarapan di rumah.' },
        explanation: '家[いえ] berarti “rumah”. で cocok setelah 家[いえ] karena rumah adalah tempat berlangsungnya tindakan makan, yang dinyatakan dengan 食[た]べます.',
        conclusion: 'Temanmu dapat memahami kata “saya” dari percakapan karena kamu sedang menjelaskan rutinitasmu sendiri.',
        note: {
          heading: 'Mulai dari tindakannya.',
          body: 'Untuk memahami で pada contoh ini, cari dulu tindakan makan, lalu tanyakan di mana tindakan itu dilakukan. Jawabannya adalah 家[いえ]で, “di rumah”.'
        },
        contrast: {
          heading: 'Tempat dan makanan dalam kalimat yang sama',
          body: '家[いえ]で menyebut tempat sarapan. 朝[あさ]ご飯[はん]を menyebut makanan yang dimakan.'
        }
      },
      formation: {
        intro: 'Dalam jawaban tentang sarapan, kamu bisa menyebut tempat dulu, lalu objek, lalu tindakan.',
        parts: [
          { form: 'Tempat', label: 'Lokasi kegiatan' },
          { form: 'で', label: 'Penanda tempat kegiatan' },
          { form: 'Objek', label: 'Hal yang dimakan, dibaca, atau dikenai tindakan lain' },
          { form: 'を', label: 'Penanda objek' },
          { form: 'Verba', label: 'Kegiatan dalam bentuk sopan' }
        ],
        worked: { parts: ['家[いえ]', 'で', '朝[あさ]ご飯[はん]', 'を', '食[た]べます。'], translation: 'Saya sarapan di rumah.' },
        rowsHeading: 'Tempat kegiatan dengan dan tanpa objek yang disebut.',
        headers: { type: 'Tempat dan kegiatan', example: 'Kalimat', translation: 'Arti' },
        questionHeading: 'Dari tempat ke kalimat.',
        questionContext: 'Seorang teman bertanya, “Di mana kamu membaca buku?” Kamu biasa membacanya di kamar. 部屋[へや] berarti “kamar”.',
        turns: [{ label: 'Jawaban', ja: '部屋[へや]で本[ほん]を読[よ]みます。', translation: 'Saya membaca buku di kamar.' }],
        answerNote: '部屋[へや]で menyebut tempat. 本[ほん] berarti “buku” dan 読[よ]みます berarti “membaca”.',
        noteHeading: 'で mengikuti frasa tempat secara utuh.'
      },
      examples: {
        intro: 'Cari tempat yang disebut dengan で, lalu lihat tindakan yang terkait dengannya.',
        sentenceContext: 'Kamu memberi tahu teman di mana kamu biasa mendengarkan musik saat bersantai. 聞[き]きます berarti “mendengarkan” di sini.',
        dialogueContext: 'Seorang teman sudah tahu kamu rutin belajar. Ia ingin mengetahui tempatnya. どこ berarti “di mana” dan 勉強[べんきょう]します berarti “belajar”.',
        readingContext: 'Seorang pelajar mencatat rutinitas siang dan malamnya. 昼[ひる]ご飯[はん] berarti “makan siang”, dan 見[み]ます berarti “menonton” pada kalimat tentang televisi.',
        sentenceNote: '部屋[へや]で menyebut lokasi mendengarkan. 音楽[おんがく]を memberi tahu apa yang didengarkan, yaitu musik.',
        readingNote: '学校[がっこう]で menyebut tempat makan siang. 家[いえ]で menyebut tempat menonton televisi. Baca setiap frasa tempat bersama verba dalam kalimatnya.'
      },
      usage: {
        intro: 'Sebelum menyebut lokasi, pikirkan apakah pendengar sedang menanyakan tempat atau hanya ingin mengetahui kegiatan.',
        titles: ['Di mana tindakan berlangsung?', 'Apakah tempatnya perlu disebut?'],
        examplesHeading: 'Dua jawaban tentang menonton televisi.',
        context: 'Dua teman membahas kegiatan di rumah. Kemudian salah satunya ingin memastikan di mana temannya biasa menonton televisi.',
        examples: [
          { label: 'Kegiatan saat tempat sudah jelas', ja: 'テレビを見[み]ます。', translation: 'Saya menonton televisi.' },
          { label: 'Kegiatan dengan tempat yang disebut', ja: '家[いえ]でテレビを見[み]ます。', translation: 'Saya menonton televisi di rumah.' }
        ]
      },
      comparison: {
        intro: 'Temanmu bisa menanyakan lokasi sarapan atau apa yang dimakan. Kedua informasi dapat muncul dalam satu jawaban.',
        context: '家[いえ]で朝[あさ]ご飯[はん]を食[た]べます。 “Saya sarapan di rumah.”'
      },
      practice: {
        headings: [
          { questionId: 'G022-Q4', heading: 'Menjawab pertanyaan teman' },
          { questionId: 'G022-Q5', heading: 'Membaca keterangan dalam kalimat' },
          { questionId: 'G022-Q6', heading: 'Memperbaiki susunan kalimat' },
          { questionId: 'G022-Q7', heading: 'Mencocokkan dua kegiatan dan tempat' }
        ]
      },
      summary: {
        reminder: { ja: '家[いえ]で朝[あさ]ご飯[はん]を食[た]べます。', translation: 'Saya sarapan di rumah.' },
        given: [
          { ja: '家[いえ]の台所[だいどころ]', translation: 'dapur rumah' },
          { ja: 'お茶[ちゃ]', translation: 'teh' },
          { ja: '飲[の]みます', translation: 'minum' }
        ],
        rubric: [
          'Kalimat menyebut dapur rumah sebagai tempat minum teh.',
          'で ditulis setelah seluruh frasa tempat.',
          'Kalimat menyebut teh sebagai objek dan memakai verba minum dalam bentuk sopan.'
        ],
        writingHint: 'Tulis satu kalimat tentang kebiasaanmu.'
      }
    }
  },
  indonesianContrast: 'Dalam “sarapan di rumah”, kata “di” muncul sebelum “rumah”. Pada pola Jepang ini, で muncul setelah tempat seperti 家[いえ]で. Fungsinya di sini adalah menunjukkan tempat suatu tindakan berlangsung.',
  meaning: 'Temanmu bertanya di mana kamu biasa sarapan. Kamu menjawab 「家[いえ]で朝[あさ]ご飯[はん]を食[た]べます。」, “Saya sarapan di rumah.”\n\n家[いえ]で menyebut rumah sebagai tempat tindakan makan. 朝[あさ]ご飯[はん]を menyebut makanan yang dimakan, dan 食[た]べます menyatakan tindakan makan dalam bentuk sopan. Percakapan menunjukkan bahwa pelakunya adalah kamu.',
  visual: {
    kind: 'focus',
    caption: 'Tempat dan objek memiliki peran masing-masing dalam satu tindakan.',
    items: [
      { label: 'Tempat', form: '家[いえ]', description: 'Rumah adalah tempat kamu sarapan.' },
      { label: 'Penanda tempat kegiatan', form: 'で', description: 'Menandai tempat berlangsungnya tindakan makan.' },
      { label: 'Objek', form: '朝[あさ]ご飯[はん]を', description: 'Makanan pagi adalah yang dimakan. を menandainya sebagai objek.' },
      { label: 'Tindakan', form: '食[た]べます。', description: 'Makan, dalam bentuk sopan.' }
    ]
  },
  decisions: {
    steps: [
      'Temukan verbanya. Tanyakan “Di mana kegiatan ini berlangsung?” Jawabannya menjadi frasa tempat yang diikuti で.',
      'Periksa apa yang sudah dipahami bersama. Jika tempatnya sudah jelas dan pendengar hanya ingin tahu kegiatannya, kamu bisa langsung menyebut kegiatan.'
    ],
    borderline: {
      situation: 'Dua teman membahas kegiatan di rumah. Kemudian salah satunya ingin memastikan di mana temannya biasa menonton televisi.',
      choice: '家[いえ]でテレビを見[み]ます。',
      reason: 'Dalam obrolan tentang kegiatan di rumah, テレビを見[み]ます。 sudah menyampaikan kegiatan yang ditanyakan. Saat temanmu bertanya di mana kamu menonton televisi, 家[いえ]でテレビを見[み]ます。 menyebut tempatnya dengan jelas.'
    }
  },
  comparison: {
    title: 'Satu tindakan dengan tempat dan objek.',
    leftLabel: 'で untuk tempat',
    rightLabel: 'を untuk objek',
    rows: [
      { aspect: 'Frasa', left: '家[いえ]で', right: '朝[あさ]ご飯[はん]を' },
      { aspect: 'Pertanyaan yang dijawab', left: 'Di mana sarapan?', right: 'Apa yang dimakan?' },
      { aspect: 'Hubungan dengan 食[た]べます', left: 'Rumah adalah tempat kegiatan makan berlangsung.', right: 'Makanan pagi adalah objek dari tindakan makan.' }
    ]
  },
  examples: [
    {
      kind: 'sentence',
      context: 'Kamu memberi tahu teman di mana kamu biasa mendengarkan musik saat bersantai. 聞[き]きます berarti “mendengarkan” di sini.',
      ja: '部屋[へや]で音楽[おんがく]を聞[き]きます。',
      translation: 'Saya mendengarkan musik di kamar.',
      note: '部屋[へや]で menyebut lokasi mendengarkan. 音楽[おんがく]を memberi tahu apa yang didengarkan, yaitu musik.'
    },
    {
      kind: 'dialogue',
      context: 'Seorang teman sudah tahu kamu rutin belajar. Ia ingin mengetahui tempatnya. どこ berarti “di mana” dan 勉強[べんきょう]します berarti “belajar”.',
      ja: 'A: どこで勉強[べんきょう]しますか。\nB: 学校[がっこう]で勉強[べんきょう]します。',
      translation: 'A: Kamu belajar di mana?\nB: Saya belajar di sekolah.',
      note: 'どこで meminta tempat kegiatan. B mengisi informasi itu dengan 学校[がっこう]で. Dalam kedua giliran, 勉強[べんきょう]します menyatakan kegiatan belajar.'
    },
    {
      kind: 'reading',
      context: 'Seorang pelajar mencatat rutinitas siang dan malamnya. 昼[ひる]ご飯[はん] berarti “makan siang”, dan 見[み]ます berarti “menonton” pada kalimat tentang televisi.',
      ja: '学校[がっこう]で昼[ひる]ご飯[はん]を食[た]べます。夜[よる]、家[いえ]でテレビを見[み]ます。',
      translation: 'Saya makan siang di sekolah. Malam hari, saya menonton televisi di rumah.',
      note: '学校[がっこう]で menyebut tempat makan siang. 家[いえ]で menyebut tempat menonton televisi. Baca setiap frasa tempat bersama verba dalam kalimatnya.'
    }
  ],
  production: {
    prompt: 'Kamu sedang bercerita tentang kebiasaanmu sepulang sekolah. Kamu minum teh di dapur rumah. Tulis satu kalimat sopan yang menyebut dapur rumah dengan で dan teh sebagai objeknya.',
    given: ['家[いえ]の台所[だいどころ] — dapur rumah', 'お茶[ちゃ] — teh', '飲[の]みます — minum'],
    rubric: [
      'Kalimat menyebut dapur rumah sebagai tempat minum teh.',
      'で ditulis setelah seluruh frasa tempat.',
      'Kalimat menyebut teh sebagai objek dan memakai verba minum dalam bentuk sopan.'
    ],
    sample: '家[いえ]の台所[だいどころ]でお茶[ちゃ]を飲[の]みます。',
    translation: 'Saya minum teh di dapur rumah.',
    note: 'で mengikuti seluruh frasa 家[いえ]の台所[だいどころ]. お茶[ちゃ]を menyebut minumannya dan 飲[の]みます menyatakan tindakannya.'
  },
  questions: [
    {
      prompt: 'Temanmu bertanya di mana kamu biasa menonton televisi. Kamu menontonnya di rumah. Pilih kalimat yang menyebut tempat dan kegiatannya secara eksplisit.',
      stem: '',
      options: [
        'テレビを見[み]ます。',
        '学校[がっこう]でテレビを見[み]ます。',
        '家[いえ]でテレビを見[み]ます。',
        '家[いえ]で本[ほん]を読[よ]みます。'
      ],
      answer: 2,
      feedback: [
        'Kalimat ini menyebut kegiatan menonton televisi. Untuk menjawab pertanyaan tentang tempat, tambahkan frasa tempat yang diikuti で.',
        'で sudah mengikuti frasa tempat. 学校[がっこう] menyebut sekolah, sementara kamu menonton di rumah.',
        'Tepat. 家[いえ]で menyebut rumah sebagai tempat kamu menonton televisi.',
        '家[いえ]で menyebut tempat yang tepat. 本[ほん]を読[よ]みます menyatakan kegiatan membaca buku.'
      ]
    },
    {
      prompt: 'Nao menjelaskan rutinitas paginya. Pada kalimat berikut, frasa mana yang secara khusus menyebut tempat kegiatan?',
      stem: '七時[しちじ]に家[いえ]で朝[あさ]ご飯[はん]を食[た]べます。',
      options: ['七時[しちじ]に', '家[いえ]で', '朝[あさ]ご飯[はん]を', '食[た]べます'],
      answer: 1,
      feedback: [
        '七時[しちじ]に menyebut pukul tujuh sebagai waktu sarapan.',
        'Tepat. で mengikuti 家[いえ] dan menandai rumah sebagai tempat kegiatan makan.',
        '朝[あさ]ご飯[はん]を menyebut makanan yang dimakan.',
        '食[た]べます menyebut tindakan makan. Frasa berpartikel で menunjukkan tempatnya.'
      ]
    },
    {
      prompt: 'Kamu ingin mengatakan “Saya mendengarkan musik di kamar.” Pilih revisi yang memperbaiki posisi で sambil mempertahankan tempat dan kegiatan.',
      stem: 'で部屋[へや]音楽[おんがく]を聞[き]きます。',
      options: [
        '部屋[へや]で音楽[おんがく]を聞[き]きます。',
        '部屋[へや]でラジオを聞[き]きます。',
        '学校[がっこう]で音楽[おんがく]を聞[き]きます。',
        '部屋[へや]音楽[おんがく]を聞[き]きますで。'
      ],
      answer: 0,
      feedback: [
        'Tepat. で mengikuti 部屋[へや]. 音楽[おんがく]を聞[き]きます tetap menyatakan kegiatan mendengarkan musik.',
        'Posisi で sudah tepat. ラジオ mengubah objek yang didengarkan dari musik menjadi radio.',
        'Kegiatannya sesuai. 学校[がっこう]で mengubah tempatnya menjadi di sekolah.',
        'Untuk menandai tempat kegiatan, letakkan で tepat setelah 部屋[へや].'
      ]
    },
    {
      prompt: 'Sepulang sekolah, Emi membaca buku di perpustakaan (図書館[としょかん]). Pada malam hari ia mendengarkan musik di kamar. Pilih kalimat yang menyatakan tempat dan kegiatan Emi pada malam hari.',
      stem: '',
      options: [
        '部屋[へや]で本[ほん]を読[よ]みます。',
        '図書館[としょかん]で本[ほん]を読[よ]みます。',
        '図書館[としょかん]で音楽[おんがく]を聞[き]きます。',
        '部屋[へや]で音楽[おんがく]を聞[き]きます。'
      ],
      answer: 3,
      feedback: [
        '部屋[へや]で menyebut tempat yang tepat untuk malam hari. 本[ほん]を読[よ]みます mengambil kegiatan Emi sepulang sekolah.',
        'Kalimat ini cocok untuk rutinitas sepulang sekolah. Soal meminta rutinitas malam.',
        '音楽[おんがく]を聞[き]きます menyebut kegiatan yang tepat. 図書館[としょかん]で mengambil tempat dari kegiatan membaca buku.',
        'Tepat. 部屋[へや]で menyebut kamar sebagai tempat kegiatan malam, dan 音楽[おんがく]を聞[き]きます menyebut kegiatan mendengarkan musik.'
      ]
    }
  ],
  summary: [
    'Dalam pola ini, で mengikuti seluruh frasa tempat kegiatan.',
    'Untuk menemukan tempatnya, tanyakan “Di mana kegiatan ini berlangsung?”',
    'Jika tempat sudah dipahami bersama, penutur dapat menyebut kegiatannya saja.'
  ]
};
