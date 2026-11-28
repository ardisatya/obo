export default {
  id: "G107",
  title: "Menjelaskan alasan dengan ～から",
  heading: "から menghubungkan alasan dengan hal yang dijelaskan.",
  definition: "Rina dan Emi sedang membicarakan tempat yang ingin mereka kunjungi. Rina ingin pergi ke Jepang. Ia menjelaskan kepada Emi apa yang membuatnya ingin pergi.",
  meaningPage: {
    layout: "particles",
    examples: [
      {
        label: "Menjelaskan keinginan pergi ke Jepang",
        description: "Rina menyebut apa yang membuatnya ingin pergi ke Jepang.",
        ja: "日本[にほん]の文化[ぶんか]が好[す]きですから、日本[にほん]に行[い]きたいです。",
        translation: "Karena saya suka budaya Jepang, saya ingin pergi ke Jepang."
      }
    ],
    note: "Rina suka budaya Jepang. Itulah alasan di balik keinginannya."
  },
  particlePages: {
    formation: {
      heading: "Tempatkan から setelah predikat klausa alasan.",
      pattern: "[klausa alasan] ＋ から、 ＋ [klausa yang dijelaskan]",
      explanation: "Sampaikan alasannya terlebih dahulu. Tambahkan から setelah predikat alasan, lalu sebutkan keinginan, rencana, atau keputusan yang dijelaskan. Koma membantu memisahkan kedua bagian.",
      rows: [
        {
          use: "Verba · 行[い]くから / 行[い]きますから",
          ja: "日本[にほん]に行[い]くから、日本語[にほんご]を勉強[べんきょう]します。",
          translation: "Karena saya akan pergi ke Jepang, saya akan belajar bahasa Jepang."
        },
        {
          use: "Kata sifat い · 高[たか]いから / 高[たか]いですから",
          ja: "このかばんは高[たか]いから、買[か]いません。",
          translation: "Karena tas ini mahal, saya tidak akan membelinya."
        },
        {
          use: "Kata sifat な · 静[しず]かだから / 静[しず]かですから",
          ja: "図書館[としょかん]は静[しず]かですから、そこで勉強[べんきょう]します。",
          translation: "Karena perpustakaannya tenang, saya akan belajar di sana."
        },
        {
          use: "Nomina · 休[やす]みだから / 休[やす]みですから",
          ja: "明日[あした]は休[やす]みだから、公園[こうえん]に行[い]きます。",
          translation: "Karena besok hari libur, saya akan pergi ke taman."
        }
      ],
      note: "Pada bentuk biasa afirmatif, verba dan kata sifat い langsung diikuti から. Kata sifat な dan nomina memakai だ sebelum から. Klausa alasan berbentuk biasa bisa diikuti klausa utama sopan, seperti 行[い]くから dengan 勉強[べんきょう]します."
    },
    examples: {
      heading: "Temukan alasan pada tiap situasi.",
      sentence: {
        label: "Memilih barang berdasarkan harga",
        ja: "このノートは安[やす]いから、買[か]います。",
        translation: "Karena buku catatan ini murah, saya akan membelinya."
      },
      dialogue: {
        label: "Menjelaskan tempat belajar",
        turns: [
          {
            ja: "A: 今日[きょう]は家[いえ]で勉強[べんきょう]しますか。",
            translation: "A: Hari ini kamu akan belajar di rumah?"
          },
          {
            ja: "B: はい。今日[きょう]は学校[がっこう]が休[やす]みですから、家[いえ]で勉強[べんきょう]します。",
            translation: "B: Iya. Karena sekolah libur hari ini, saya akan belajar di rumah."
          }
        ],
        note: "A menanyakan rencana belajar. B mengiyakan dan memberi alasan tambahan. 休[やす]みですから menghubungkan kondisi sekolah yang libur dengan pilihan belajar di rumah."
      },
      reading: {
        label: "Membaca catatan tentang rencana masa depan",
        ja: "将来[しょうらい]、日本[にほん]で働[はたら]きたいです。日本[にほん]で働[はたら]きたいですから、毎日[まいにち]日本語[にほんご]の本[ほん]を読[よ]みます。",
        translation: "Kelak, saya ingin bekerja di Jepang. Karena saya ingin bekerja di Jepang, saya membaca buku berbahasa Jepang setiap hari."
      }
    },
    usage: {
      heading: "Sesuaikan jawaban dengan informasi yang sudah diketahui.",
      steps: [
        "Temukan rencana, keputusan, atau keadaan yang sedang dijelaskan. Tanyakan “Mengapa?”, lalu pilih alasan yang masuk akal dalam situasi itu.",
        "Periksa apa yang sudah diketahui lawan bicara. Sebutkan kedua klausa jika rencana dan alasannya perlu dijelaskan. Jika rencananya sudah disebut, jawaban ～からです dapat cukup."
      ],
      borderlineTitle: "Saat lawan bicara sudah tahu rencananya",
      cases: [
        {
          ja: "どうして日本[にほん]に行[い]きたいですか。",
          description: "Emi menanyakan alasan setelah mengetahui keinginan Rina."
        },
        {
          ja: "日本[にほん]の文化[ぶんか]が好[す]きだからです。",
          description: "Rina memberi alasan saja karena Emi sudah menyebut keinginannya."
        },
        {
          ja: "日本[にほん]の文化[ぶんか]が好[す]きですから、日本[にほん]に行[い]きたいです。",
          description: "Rina menyebut alasan sekaligus keinginannya dalam satu kalimat."
        }
      ],
      note: "Karena keinginannya sudah jelas, Rina cukup menyebut alasannya. Pada pola jawaban singkat ～からです, 好[す]きだ adalah bentuk biasa afirmatif. Dalam kalimat lengkap, Rina juga bisa memakai 好[す]きですから sebelum menyebut keinginannya."
    },
    comparison: {
      heading: "Membedakan alasan dan waktu mulai",
      leftLabel: "から untuk waktu mulai",
      rightLabel: "から untuk alasan",
      rows: [
        {
          aspect: "Contoh",
          left: "明日[あした]から日本語[にほんご]を勉強[べんきょう]します。",
          right: "日本[にほん]で働[はたら]きたいですから、日本語[にほんご]を勉強[べんきょう]します。"
        },
        {
          aspect: "Arti",
          left: "Saya akan belajar bahasa Jepang mulai besok.",
          right: "Karena saya ingin bekerja di Jepang, saya akan belajar bahasa Jepang."
        },
        {
          aspect: "Unsur sebelum から",
          left: "明日[あした] adalah keterangan waktu.",
          right: "日本[にほん]で働[はたら]きたいです adalah klausa yang menyatakan keinginan."
        },
        {
          aspect: "Pertanyaan yang dijawab",
          left: "Mulai kapan belajar bahasa Jepang? Mulai besok.",
          right: "Mengapa belajar bahasa Jepang? Karena ingin bekerja di Jepang."
        }
      ],
      mistakesHeading: "Periksa bentuk sebelum から.",
      mistakes: [
        {
          label: "Perbaikan bentuk kata sifat い",
          context: "Harga sebuah barang membuat pelanggan memilih untuk tidak membelinya.",
          wrong: "高[たか]いだから、買[か]いません。",
          right: "高[たか]いから、買[か]いません。",
          reason: "高[たか]い adalah kata sifat い yang dapat langsung diikuti から. Bentuk sopan 高[たか]いですから juga wajar untuk alasan ini.",
          kind: "form"
        }
      ]
    },
    practice: {
      heading: "Cek pemahamanmu.",
      intro: "Baca situasinya, lalu periksa fungsi から dan hubungan antara kedua bagian kalimat."
    },
    summary: {
      heading: "Yang perlu diingat.",
      points: [
        "Letakkan から setelah predikat klausa yang menjawab “Mengapa?”.",
        "Dalam bentuk biasa afirmatif, verba dan kata sifat い langsung diikuti から. Kata sifat な dan nomina memakai だ sebelum から.",
        "Periksa unsur sebelum から. Klausa dapat memberi alasan, sedangkan keterangan waktu seperti 明日[あした] dapat memberi waktu mulai."
      ],
      production: {
        heading: "Jelaskan alasan rencanamu.",
        prompt: "Hari ini kamu libur, jadi kamu akan membaca buku di rumah. Temanmu ingin tahu alasan rencanamu. Tulis satu kalimat dengan から dan akhiri klausa utama dengan bentuk sopan."
      }
    },
    tutor: {
      meaning: {
        example: {
          ja: "日本[にほん]の文化[ぶんか]が好[す]きですから、日本[にほん]に行[い]きたいです。",
          translation: "Karena saya suka budaya Jepang, saya ingin pergi ke Jepang."
        },
        explanation: "日本[にほん]の文化[ぶんか]が好[す]きです adalah klausa alasan, yaitu bagian yang menyatakan bahwa Rina suka budaya Jepang. から menghubungkan alasan itu dengan keinginan Rina untuk pergi ke Jepang.",
        conclusion: "行[い]きたいです menyatakan “ingin pergi”. Rina sedang menjelaskan keinginannya.",
        note: {
          heading: "Mulai dari hal yang dijelaskan",
          body: "Tanyakan “Mengapa Rina ingin pergi ke Jepang?”. Jawabannya ada di klausa sebelum から. 文化[ぶんか] berarti “budaya”."
        },
        contrast: {
          heading: "Bandingkan dengan waktu mulai",
          body: "Dalam 明日[あした]から, から mengikuti kata waktu “besok”. Pada contoh Rina, から muncul setelah klausa utuh yang menyatakan alasan."
        }
      },
      formation: {
        intro: "Sampaikan alasannya terlebih dahulu. Tambahkan から setelah predikat alasan, lalu sebutkan keinginan, rencana, atau keputusan yang dijelaskan. Koma membantu memisahkan kedua bagian.",
        parts: [
          {
            form: "[klausa alasan]",
            label: "Hal yang menjadi alasan"
          },
          {
            form: "から、",
            label: "Penghubung setelah predikat alasan"
          },
          {
            form: "[klausa yang dijelaskan]",
            label: "Keinginan, rencana, atau keputusan"
          }
        ],
        worked: {
          parts: [
            "日本[にほん]の文化[ぶんか]が好[す]きです",
            "から、",
            "日本[にほん]に行[い]きたいです。"
          ],
          translation: "Karena saya suka budaya Jepang, saya ingin pergi ke Jepang."
        },
        rowsHeading: "Empat jenis predikat pada klausa alasan",
        headers: {
          type: "Jenis dan bentuk sebelum から",
          example: "Kalimat lengkap",
          translation: "Arti"
        },
        typeNote: "静[しず]か berarti “tenang” dan 休[やす]み berarti “libur” pada contoh ini. Bentuk sebelum garis miring adalah bentuk biasa. Bentuk setelahnya adalah bentuk sopan.",
        questionHeading: "Menghubungkan alasan dengan keinginan",
        questionContext: "Saat membicarakan tujuan perjalanan, Emi ingin mengetahui alasan di balik keinginan Rina.",
        turns: [
          {
            label: "A",
            ja: "どうして日本[にほん]に行[い]きたいですか。",
            translation: "Mengapa kamu ingin pergi ke Jepang?"
          },
          {
            label: "B",
            ja: "日本[にほん]の文化[ぶんか]が好[す]きですから、日本[にほん]に行[い]きたいです。",
            translation: "Karena saya suka budaya Jepang, saya ingin pergi ke Jepang."
          }
        ],
        answerNote: "どうして berarti “mengapa”. Rina memakai 好[す]きですから pada jawaban lengkap yang menyebut alasan dan keinginannya.",
        noteHeading: "Periksa bentuk predikat tepat sebelum から."
      },
      examples: {
        intro: "Cari hal yang dijelaskan, lalu tanyakan alasan di baliknya.",
        sentenceContext: "Nao perlu sebuah buku catatan. Buku yang dipegangnya harganya sesuai dengan anggaran, lalu ia memberi tahu temannya alasan memilihnya.",
        dialogueContext: "Seorang teman menanyakan apakah Emi akan belajar di rumah hari ini. Emi mengiyakan dan menyebut alasan ia memilih belajar di rumah.",
        readingContext: "Rina menulis catatan tentang rencana masa depan dan kebiasaan yang mendukungnya. 将来[しょうらい] berarti “di masa depan”, dan 働[はたら]く berarti “bekerja”.",
        sentenceNote: "安[やす]いから menyatakan alasan membeli buku. 買[か]います berarti “membeli” dan menyampaikan keputusan Nao.",
        readingNote: "Kalimat pertama menyatakan keinginan. Kalimat kedua memakai keinginan itu sebagai alasan untuk kebiasaan membaca. 働[はたら]きたい adalah pola Vたい, “ingin bekerja”. Bentuknya mengikuti kata sifat い, seperti 働[はたら]きたいから atau 働[はたら]きたいですから."
      },
      usage: {
        intro: "Pilih panjang jawaban sesuai kebutuhan percakapan.",
        titles: [
          "Apa yang perlu dijelaskan?",
          "Apakah hal itu sudah diketahui?"
        ],
        examplesHeading: "Dari pertanyaan ke jawaban singkat.",
        context: "Emi sudah tahu Rina ingin pergi ke Jepang. Ia bertanya mengapa Rina ingin pergi. どうして adalah ungkapan siap pakai untuk “mengapa”.",
        examples: [
          {
            label: "Pertanyaan Emi",
            ja: "どうして日本[にほん]に行[い]きたいですか。",
            translation: "Mengapa kamu ingin pergi ke Jepang?"
          },
          {
            label: "Jawaban yang menyebut alasan saja",
            ja: "日本[にほん]の文化[ぶんか]が好[す]きだからです。",
            translation: "Karena saya suka budaya Jepang."
          },
          {
            label: "Jawaban lengkap dengan alasan dan keinginan",
            ja: "日本[にほん]の文化[ぶんか]が好[す]きですから、日本[にほん]に行[い]きたいです。",
            translation: "Karena saya suka budaya Jepang, saya ingin pergi ke Jepang."
          }
        ]
      },
      comparison: {
        intro: "Kedua kalimat membicarakan kegiatan belajar bahasa Jepang. Untuk membaca fungsi から, lihat unsur yang langsung mendahuluinya."
      },
      practice: {
        headings: [
          {
            questionId: "G107-Q4",
            heading: "Memilih alasan untuk rencana yang sudah ditetapkan"
          },
          {
            questionId: "G107-Q5",
            heading: "Menentukan fungsi から dalam dua kalimat"
          },
          {
            questionId: "G107-Q6",
            heading: "Memperbaiki bentuk predikat sebelum から"
          },
          {
            questionId: "G107-Q7",
            heading: "Menghubungkan keinginan dan keputusan"
          }
        ]
      },
      summary: {
        reminder: {
          ja: "日本[にほん]の文化[ぶんか]が好[す]きですから、日本[にほん]に行[い]きたいです。",
          translation: "Karena saya suka budaya Jepang, saya ingin pergi ke Jepang."
        },
        given: [
          {
            ja: "今日[きょう]は休[やす]み",
            translation: "hari ini libur"
          },
          {
            ja: "本[ほん]を読[よ]みます",
            translation: "membaca buku"
          },
          {
            ja: "家[いえ]で",
            translation: "di rumah"
          }
        ],
        rubric: [
          "Hari libur menjadi alasan, dan membaca buku di rumah menjadi rencana yang dijelaskan.",
          "から mengikuti predikat pada klausa alasan.",
          "Nomina 休[やす]み memakai だ atau です sebelum から. Klausa rencana memakai bentuk sopan."
        ],
        writingHint: "Tulis alasan dan rencanamu dalam satu kalimat sopan."
      }
    }
  },
  indonesianContrast: "Dalam “karena saya suka budaya Jepang”, “karena” muncul sebelum alasan. Pada contoh Jepang, から mengikuti seluruh klausa 日本[にほん]の文化[ぶんか]が好[す]きです.",
  meaning: "Rina dan Emi sedang membicarakan tempat yang ingin mereka kunjungi. Rina ingin pergi ke Jepang. Ia menjelaskan kepada Emi apa yang membuatnya ingin pergi.\n\n日本[にほん]の文化[ぶんか]が好[す]きです adalah klausa alasan, yaitu bagian yang menyatakan bahwa Rina suka budaya Jepang. から menghubungkan alasan itu dengan keinginan Rina untuk pergi ke Jepang. 行[い]きたいです menyatakan “ingin pergi”. Rina sedang menjelaskan keinginannya.",
  visual: {
    kind: "focus",
    caption: "Pisahkan alasan dari keinginan yang dijelaskan.",
    items: [
      {
        label: "Klausa alasan",
        form: "日本[にほん]の文化[ぶんか]が好[す]きです",
        description: "Rina suka budaya Jepang."
      },
      {
        label: "Penghubung alasan",
        form: "から、",
        description: "Menghubungkan alasan dengan keinginan yang muncul dari alasan itu."
      },
      {
        label: "Klausa yang dijelaskan",
        form: "日本[にほん]に行[い]きたいです。",
        description: "Rina ingin pergi ke Jepang."
      }
    ]
  },
  decisions: {
    steps: [
      "Temukan rencana, keputusan, atau keadaan yang sedang dijelaskan. Tanyakan “Mengapa?”, lalu pilih alasan yang masuk akal dalam situasi itu.",
      "Periksa apa yang sudah diketahui lawan bicara. Sebutkan kedua klausa jika rencana dan alasannya perlu dijelaskan. Jika rencananya sudah disebut, jawaban ～からです dapat cukup."
    ],
    borderline: {
      situation: "Emi sudah tahu Rina ingin pergi ke Jepang. Ia bertanya mengapa Rina ingin pergi. どうして adalah ungkapan siap pakai untuk “mengapa”.",
      choice: "日本[にほん]の文化[ぶんか]が好[す]きだからです。",
      reason: "Karena keinginannya sudah jelas, Rina cukup menyebut alasannya. Pada pola jawaban singkat ～からです, 好[す]きだ adalah bentuk biasa afirmatif. Dalam kalimat lengkap, Rina juga bisa memakai 好[す]きですから sebelum menyebut keinginannya."
    }
  },
  comparison: {
    title: "Membedakan alasan dan waktu mulai",
    leftLabel: "から untuk waktu mulai",
    rightLabel: "から untuk alasan",
    rows: [
      {
        aspect: "Contoh",
        left: "明日[あした]から日本語[にほんご]を勉強[べんきょう]します。",
        right: "日本[にほん]で働[はたら]きたいですから、日本語[にほんご]を勉強[べんきょう]します。"
      },
      {
        aspect: "Arti",
        left: "Saya akan belajar bahasa Jepang mulai besok.",
        right: "Karena saya ingin bekerja di Jepang, saya akan belajar bahasa Jepang."
      },
      {
        aspect: "Unsur sebelum から",
        left: "明日[あした] adalah keterangan waktu.",
        right: "日本[にほん]で働[はたら]きたいです adalah klausa yang menyatakan keinginan."
      },
      {
        aspect: "Pertanyaan yang dijawab",
        left: "Mulai kapan belajar bahasa Jepang? Mulai besok.",
        right: "Mengapa belajar bahasa Jepang? Karena ingin bekerja di Jepang."
      }
    ]
  },
  examples: [
    {
      kind: "sentence",
      context: "Nao perlu sebuah buku catatan. Buku yang dipegangnya harganya sesuai dengan anggaran, lalu ia memberi tahu temannya alasan memilihnya.",
      ja: "このノートは安[やす]いから、買[か]います。",
      translation: "Karena buku catatan ini murah, saya akan membelinya.",
      note: "安[やす]いから menyatakan alasan membeli buku. 買[か]います berarti “membeli” dan menyampaikan keputusan Nao."
    },
    {
      kind: "dialogue",
      context: "Seorang teman menanyakan apakah Emi akan belajar di rumah hari ini. Emi mengiyakan dan menyebut alasan ia memilih belajar di rumah.",
      ja: "A: 今日[きょう]は家[いえ]で勉強[べんきょう]しますか。\nB: はい。今日[きょう]は学校[がっこう]が休[やす]みですから、家[いえ]で勉強[べんきょう]します。",
      translation: "A: Hari ini kamu akan belajar di rumah?\nB: Iya. Karena sekolah libur hari ini, saya akan belajar di rumah.",
      note: "A menanyakan rencana belajar. B mengiyakan dan memberi alasan tambahan. 休[やす]みですから menghubungkan kondisi sekolah yang libur dengan pilihan belajar di rumah."
    },
    {
      kind: "reading",
      context: "Rina menulis catatan tentang rencana masa depan dan kebiasaan yang mendukungnya. 将来[しょうらい] berarti “di masa depan”, dan 働[はたら]く berarti “bekerja”.",
      ja: "将来[しょうらい]、日本[にほん]で働[はたら]きたいです。日本[にほん]で働[はたら]きたいですから、毎日[まいにち]日本語[にほんご]の本[ほん]を読[よ]みます。",
      translation: "Kelak, saya ingin bekerja di Jepang. Karena saya ingin bekerja di Jepang, saya membaca buku berbahasa Jepang setiap hari.",
      note: "Kalimat pertama menyatakan keinginan. Kalimat kedua memakai keinginan itu sebagai alasan untuk kebiasaan membaca. 働[はたら]きたい adalah pola Vたい, “ingin bekerja”. Bentuknya mengikuti kata sifat い, seperti 働[はたら]きたいから atau 働[はたら]きたいですから."
    }
  ],
  production: {
    prompt: "Hari ini kamu libur, jadi kamu akan membaca buku di rumah. Temanmu ingin tahu alasan rencanamu. Tulis satu kalimat dengan から dan akhiri klausa utama dengan bentuk sopan.",
    given: [
      "今日[きょう]は休[やす]み — hari ini libur",
      "本[ほん]を読[よ]みます — membaca buku",
      "家[いえ]で — di rumah"
    ],
    rubric: [
      "Hari libur menjadi alasan, dan membaca buku di rumah menjadi rencana yang dijelaskan.",
      "から mengikuti predikat pada klausa alasan.",
      "Nomina 休[やす]み memakai だ atau です sebelum から. Klausa rencana memakai bentuk sopan."
    ],
    sample: "今日[きょう]は休[やす]みだから、家[いえ]で本[ほん]を読[よ]みます。",
    translation: "Karena hari ini libur, saya akan membaca buku di rumah.",
    note: "Terima juga 今日[きょう]は休[やす]みですから、家[いえ]で本[ほん]を読[よ]みます。 Kedua bentuk menyatakan alasan dan rencana yang sama."
  },
  questions: [
    {
      prompt: "Emi akan belajar di rumah karena rumahnya tenang. Pilih kalimat dengan から yang menyatakan alasan dan rencana Emi.",
      stem: "",
      options: [
        "家[いえ]は静[しず]かですから、図書館[としょかん]で勉強[べんきょう]します。",
        "家[いえ]は静[しず]かですから、家[いえ]で勉強[べんきょう]します。",
        "明日[あした]から家[いえ]で勉強[べんきょう]します。",
        "学校[がっこう]が休[やす]みですから、家[いえ]で勉強[べんきょう]します。"
      ],
      answer: 1,
      feedback: [
        "静[しず]かですから memberi alasan yang sesuai. 図書館[としょかん]で menempatkan kegiatan belajar di perpustakaan, sedangkan Emi memilih rumah.",
        "Tepat. 静[しず]かですから menyatakan alasan, lalu 家[いえ]で menunjukkan bahwa Emi akan belajar di rumah.",
        "Rumah adalah tempat yang sesuai. 明日[あした]から menjawab kapan belajar dimulai. Soal meminta alasan memilih tempat itu.",
        "Rencana belajarnya sesuai. 学校[がっこう]が休[やす]みですから memberi alasan sekolah libur, sedangkan alasan Emi adalah suasana rumah yang tenang."
      ]
    },
    {
      prompt: "Dua orang menyampaikan rencana belajar di perpustakaan. Kalimat mana yang memberi alasan, dan kalimat mana yang memberi waktu mulai?",
      stem: "① 来週[らいしゅう]から図書館[としょかん]で勉強[べんきょう]します。\n② 図書館[としょかん]は静[しず]かだから、そこで勉強[べんきょう]します。",
      options: [
        "① dan ② sama-sama memberi alasan.",
        "① memberi alasan, ② memberi waktu mulai.",
        "① dan ② sama-sama memberi waktu mulai.",
        "① memberi waktu mulai, ② memberi alasan."
      ],
      answer: 3,
      feedback: [
        "② memang memberi alasan. 来週[らいしゅう] pada ① berarti “minggu depan” dan menjawab kapan kegiatan dimulai.",
        "Pada ①, 来週[らいしゅう] menyatakan waktu. Pada ②, 静[しず]かだ menyatakan keadaan yang menjadi alasan.",
        "① memberi waktu mulai. Pada ②, keadaan perpustakaan yang tenang menjelaskan pilihan tempat belajar.",
        "Tepat. 来週[らいしゅう]から berarti “mulai minggu depan”. 静[しず]かだから berarti “karena tenang”."
      ]
    },
    {
      prompt: "Kamu ingin mengatakan bahwa kamu akan membeli sepatu ini karena harganya murah. Pilih revisi afirmatif yang mempertahankan alasan dan keputusan tersebut.",
      stem: "この靴[くつ]は安[やす]いだから、買[か]います。",
      options: [
        "この靴[くつ]は安[やす]いから、買[か]います。",
        "この靴[くつ]は高[たか]いから、買[か]います。",
        "この靴[くつ]は安[やす]いだから、買[か]いません。",
        "この靴[くつ]は安[やす]いから、買[か]いません。"
      ],
      answer: 0,
      feedback: [
        "Tepat. 安[やす]い adalah kata sifat い. Bentuk biasa afirmatif 安[やす]い langsung diikuti から dan 買[か]います mempertahankan keputusan membeli.",
        "Letak から sudah sesuai. 高[たか]い berarti mahal, sedangkan alasan yang diminta adalah murah.",
        "Bentuk 安[やす]いだから masih menyisipkan だ setelah kata sifat い. 買[か]いません juga mengubah keputusan menjadi tidak membeli.",
        "安[やす]いから memberi alasan yang sesuai. 買[か]いません menyatakan bahwa kamu tidak akan membeli sepatu itu."
      ]
    },
    {
      prompt: "Nao ingin berbicara dalam bahasa Jepang. Karena itu, ia memutuskan untuk belajar bahasa Jepang setiap hari. Pilih kalimat sopan dengan から yang menyampaikan alasan dan keputusannya.",
      stem: "",
      options: [
        "毎日[まいにち]日本語[にほんご]を勉強[べんきょう]しますから、日本語[にほんご]で話[はな]したいです。",
        "明日[あした]から日本語[にほんご]を勉強[べんきょう]します。",
        "日本語[にほんご]で話[はな]したいですから、毎日[まいにち]日本語[にほんご]を勉強[べんきょう]します。",
        "日本語[にほんご]で話[はな]したいですから、毎週[まいしゅう]日本語[にほんご]を勉強[べんきょう]します。"
      ],
      answer: 2,
      feedback: [
        "Urutan klausa mengubah hubungan makna. Kalimat ini menjadikan belajar setiap hari sebagai alasan timbulnya keinginan berbicara.",
        "明日[あした]から menunjukkan waktu mulai belajar. Ucapan ini belum menyebut keinginan berbicara sebagai alasan, atau bahwa Nao akan belajar setiap hari.",
        "Tepat. 話[はな]したいですから menyatakan bahwa keinginan berbicara menjadi alasan. 毎日[まいにち] menegaskan bahwa Nao akan belajar setiap hari.",
        "Keinginan berbicara sudah menjadi alasan yang sesuai. 毎週[まいしゅう] berarti “setiap minggu”, sedangkan Nao akan belajar setiap hari."
      ]
    }
  ],
  summary: [
    "Letakkan から setelah predikat klausa yang menjawab “Mengapa?”.",
    "Dalam bentuk biasa afirmatif, verba dan kata sifat い langsung diikuti から. Kata sifat な dan nomina memakai だ sebelum から.",
    "Periksa unsur sebelum から. Klausa dapat memberi alasan, sedangkan keterangan waktu seperti 明日[あした] dapat memberi waktu mulai."
  ]
};
