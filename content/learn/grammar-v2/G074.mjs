export default {
  "id": "G074",
  "heading": "Menyatakan informasi dengan N + だ",
  "definition": "Gunakan N + だ untuk menyampaikan identitas, kategori, status, atau informasi lain yang disebut dengan nomina dalam pernyataan nonlampau ragam biasa.",
  "indonesianContrast": "Terjemahan “Berangkatnya besok” dapat dipakai untuk kedua ragam. Dalam bahasa Jepang, Ani memilih だ atau です setelah 明日[あした] sesuai cara ia berbicara dengan lawan bicaranya.",
  "meaning": "Saat Ani membaca tiket, ia memakai 出発[しゅっぱつ]は untuk menetapkan keberangkatan sebagai topik. 明日[あした] adalah nomina yang menyebut waktunya. Ani mengakhiri predikat dengan だ, bentuk afirmatif nonlampau dalam ragam biasa.\n\nAni dan Rin biasa berbicara santai satu sama lain. Dalam konteks itu, だ cocok untuk menyatakan jadwal yang baru dipastikan. Kata 明日[あした] memberi tahu bahwa keberangkatan masih akan berlangsung besok.",
  "visual": {
    "kind": "frame",
    "caption": "Baca ucapan Ani dari topik sampai penutup predikat.",
    "items": [
      {
        "label": "Topik",
        "form": "出発[しゅっぱつ]は",
        "description": "出発[しゅっぱつ]は menetapkan keberangkatan sebagai topik."
      },
      {
        "label": "Informasi waktu",
        "form": "明日[あした]",
        "description": "明日[あした] menunjukkan bahwa waktu keberangkatan adalah besok."
      },
      {
        "label": "Penutup ragam biasa",
        "form": "だ。",
        "description": "だ menutup predikat nomina afirmatif nonlampau."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pilih nomina yang memberi informasi tentang topik. Misalnya 学生[がくせい] menyebut status seseorang dan 明日[あした] menyebut waktu keberangkatan.",
      "Perhatikan hubunganmu dengan lawan bicara dan cara kalian biasa berbicara. Ani dan Rin sudah dekat dan biasa berbicara santai, jadi ragam biasa cocok dalam percakapan mereka.",
      "Letakkan だ langsung setelah nomina. Sebut topik dengan は bila pembaca atau pendengar perlu tahu apa yang kamu bicarakan."
    ],
    "borderline": {
      "situation": "Rin sudah menunjuk jadwal keberangkatan dan hanya membutuhkan jawaban tentang harinya.",
      "choice": "Ani bisa menjawab singkat 明日[あした]。 (“Besok.”). Jika diminta menyebut topik dan membentuk pernyataan lengkap dengan だ, Ani dapat mengatakan 出発[しゅっぱつ]は明日[あした]だ。",
      "reason": "Dalam jawaban singkat, Rin sudah tahu bahwa “besok” merujuk pada keberangkatan. Pernyataan lengkap menuliskan topik dan penutup predikat."
    }
  },
  "comparison": {
    "title": "Jadwal yang sama dalam dua ragam",
    "leftLabel": "Ragam biasa",
    "rightLabel": "Ragam sopan",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "出発[しゅっぱつ]は明日[あした]だ。",
        "right": "出発[しゅっぱつ]は明日[あした]です。"
      },
      {
        "aspect": "Arti",
        "left": "Berangkatnya besok.",
        "right": "Berangkatnya besok."
      },
      {
        "aspect": "Situasi",
        "left": "Ani memberi tahu Rin, teman dekat yang biasa berbicara santai dengannya.",
        "right": "Ani menjawab petugas hotel yang baru ia temui saat ditanya kapan rombongannya berangkat."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Ken mencocokkan jadwal perjalanan dengan teman dekatnya. Setelah membaca tiket, Ken memastikan bahwa mereka berangkat hari Minggu.",
      "ja": "出発[しゅっぱつ]は日曜日[にちようび]だ。",
      "translation": "Berangkatnya hari Minggu.",
      "note": "日曜日[にちようび] memberi tahu hari keberangkatan. Dengan だ setelah nomina itu, Ken menyampaikan jadwalnya dalam ragam biasa."
    },
    {
      "kind": "dialogue",
      "context": "Di titik kumpul, Mei (A) menunjukkan Nao kepada Ken (B). Kedua teman dekat itu mengenali Nao. Ken tahu bahwa Nao mengajar adik perempuannya.",
      "ja": "A: あの人[ひと]はナオさんだ。\nB: うん。妹[いもうと]の先生[せんせい]だ。",
      "translation": "A: Orang itu Nao.\nB: Iya. Nao guru adik perempuanku.",
      "note": "Mei memakai ナオさんだ untuk menyebut identitas orang yang ia tunjuk. Ken memakai 妹[いもうと]の先生[せんせい]だ untuk menambahkan informasi tentang Nao. Ia bisa menghilangkan topik karena Nao sudah disebut."
    },
    {
      "kind": "reading",
      "context": "Rin membuat catatan perjalanan untuk dirinya sendiri. Ia mencatat hari libur dan kapan ia berangkat.",
      "ja": "明日[あした]は休[やす]みだ。出発[しゅっぱつ]は明後日[あさって]だ。",
      "translation": "Besok aku libur. Berangkatnya lusa.",
      "note": "休[やす]みだ menyebut status besok sebagai hari libur. 明後日[あさって]だ menetapkan hari yang berbeda untuk keberangkatan. Kedua predikat memakai だ dalam catatan pribadi Rin."
    }
  ],
  "production": {
    "prompt": "Kamu dan Mei teman dekat yang biasa berbicara santai. Tiket kalian menunjukkan keberangkatan hari Senin. Tulis satu pernyataan lengkap dalam ragam biasa untuk Mei. Sebut keberangkatan sebagai topik.",
    "given": [
      "出発[しゅっぱつ] — keberangkatan",
      "月曜日[げつようび] — hari Senin"
    ],
    "rubric": [
      "Kalimat menyebut keberangkatan sebagai topik dengan は.",
      "Nomina menyebut hari Senin sesuai tiket.",
      "だ hadir langsung setelah nomina sebagai penutup ragam biasa.",
      "Boleh menulis dalam kana jika kanjinya belum dipelajari."
    ],
    "sample": "出発[しゅっぱつ]は月曜日[げつようび]だ。",
    "translation": "Berangkatnya hari Senin.",
    "note": "出発[しゅっぱつ]は menetapkan keberangkatan sebagai topik. 月曜日[げつようび] menyebut hari yang tertera di tiket. だ menutup predikat dalam ragam biasa yang sesuai untuk percakapan dengan Mei."
  },
  "questions": [
    {
      "prompt": "Mei memberi tahu teman dekatnya bahwa perjalanan mereka dijadwalkan hari Sabtu. Mereka biasa berbicara santai. Pilih pernyataan lengkap yang menyebut perjalanan sebagai topik dan memakai N + だ.",
      "stem": "",
      "options": [
        "旅行[りょこう]は土曜日[どようび]です。",
        "旅行[りょこう]は土曜日[どようび]だ。",
        "旅行[りょこう]は日曜日[にちようび]だ。",
        "土曜日[どようび]。"
      ],
      "answer": 1,
      "feedback": [
        "Jadwal Sabtu sudah tepat. です menutup predikat dalam ragam sopan, sementara tugas meminta ragam biasa dengan だ.",
        "Tepat. 旅行[りょこう]は menyebut topik, 土曜日[どようび] memberi hari yang tepat, dan だ menutup predikat dalam ragam biasa.",
        "だ sudah sesuai dengan ragam yang diminta. 日曜日[にちようび] berarti hari Minggu, padahal perjalanannya hari Sabtu.",
        "土曜日[どようび]。 wajar sebagai jawaban pendek saat topiknya jelas. Tugas ini meminta topik disebut dan predikat lengkap diakhiri だ."
      ]
    },
    {
      "prompt": "Sora mengatakan kalimat pertama kepada petugas perjalanan, lalu mengatakan kalimat kedua kepada temannya. Apa yang berubah?",
      "stem": "出発[しゅっぱつ]は日曜日[にちようび]です。\n出発[しゅっぱつ]は日曜日[にちようび]だ。",
      "options": [
        "Hari keberangkatan berubah, lalu ragamnya juga berubah.",
        "Keberangkatan tetap hari Minggu. Ragam berubah dari biasa ke sopan.",
        "Keberangkatan tetap hari Minggu. Ragam berubah dari sopan ke biasa.",
        "Kalimat pertama menyebut rencana, sementara kalimat kedua menyebut keberangkatan yang sudah terjadi."
      ],
      "answer": 2,
      "feedback": [
        "Ragamnya berubah. 日曜日[にちようび] tetap muncul di kedua kalimat, jadi hari keberangkatan tetap sama.",
        "Hari keberangkatannya sama. Urutan ragamnya adalah です yang sopan, lalu だ yang biasa.",
        "Tepat. Sora mempertahankan 日曜日[にちようび] dan mengganti penutup sopan です dengan だ dalam ragam biasa.",
        "Kedua bentuk penutup di sini afirmatif nonlampau. Perubahan ke だ mengubah ragam dan tetap menyatakan jadwal yang sama."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut menjadi kalimat ragam biasa dengan N + だ.",
      "stem": "",
      "starOrder": {
        "before": "次[つぎ]の",
        "after": "。",
        "starSlot": 3
      },
      "correctOrder": [
        3,
        0,
        2,
        1
      ],
      "options": [
        "の",
        "京都[きょうと]だ",
        "場所[ばしょ]は",
        "旅行[りょこう]"
      ],
      "answer": 1,
      "feedback": [
        "の menghubungkan 旅行[りょこう] dengan 場所[ばしょ] di slot kedua.",
        "Tepat. Urutannya 次[つぎ]の旅行[りょこう]の場所[ばしょ]は京都[きょうと]だ。",
        "場所[ばしょ]は menandai topik di slot ketiga sebelum predikat.",
        "旅行[りょこう] mengikuti 次[つぎ]の di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi catatan cuaca berikut menggunakan ragam biasa N + だ.",
      "stem": "",
      "explanation": "Tempelkan だ langsung di belakang nomina 晴[は]れ untuk pernyataan ragam biasa.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "明日[あした]の天気[てんき]は",
            "after": "。"
          }
        ],
        "cues": [
          "cerah (晴[は]れ) · ragam biasa"
        ],
        "accepted": [
          [
            "晴[は]れだ"
          ],
          [
            "はれだ"
          ]
        ],
        "sample": "明日[あした]の天気[てんき]は晴[は]れだ。",
        "traps": [
          {
            "patterns": [
              "晴[は]れです",
              "はれです"
            ],
            "feedback": "晴[は]れです adalah ragam sopan; untuk ragam biasa gunakan 晴[は]れだ."
          },
          {
            "patterns": [
              "晴[は]れの",
              "はれの",
              "晴[は]れな",
              "はれな"
            ],
            "feedback": "Untuk menutup kalimat pernyataan nomina ragam biasa, gunakan だ: 晴[は]れだ."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Jawab pertanyaan teman dekatmu secara santai bahwa besok adalah hari Jumat.",
      "stem": "",
      "explanation": "Gunakan nomina hari 金曜日[きんようび] diikuti だ: 金曜日[きんようび]だ.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "明日[あした]は何曜日[なんようび]？"
          }
        ],
        "template": [
          {
            "before": "明日[あした]は",
            "after": "。"
          }
        ],
        "cues": [
          "hari Jumat (金曜日[きんようび]) · ragam biasa"
        ],
        "accepted": [
          [
            "金曜日[きんようび]だ"
          ],
          [
            "きんようびだ"
          ]
        ],
        "sample": "明日[あした]は金曜日[きんようび]だ。",
        "traps": [
          {
            "patterns": [
              "金曜日[きんようび]です",
              "きんようびです"
            ],
            "feedback": "Dalam obrolan santai dengan teman dekat, ubah です menjadi だ: 金曜日[きんようび]だ."
          },
          {
            "patterns": [
              "金曜日[きんようび]な",
              "きんようびな"
            ],
            "feedback": "な tidak dipakai untuk menutup kalimat pernyataan biasa; gunakan 金曜日[きんようび]だ."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan informasi lewat predikat nomina afirmatif nonlampau dalam ragam biasa.",
  "situation": "Ani dan Rin, dua teman dekat, sedang memeriksa jadwal perjalanan. Rin ragu kapan mereka berangkat. Ia menemukan tiket dan menunjukkannya kepada Ani. Ani membaca tanggal pada tiket.",
  "formationPattern": "topik + は + N + だ",
  "formation": {
    "steps": [
      {
        "from": "出発[しゅっぱつ]は明日[あした]です。",
        "to": "出発[しゅっぱつ]は明日[あした]だ。",
        "note": "Pertahankan topik dan nomina. Ganti penutup です menjadi だ untuk percakapan dalam ragam biasa."
      }
    ],
    "rows": [
      {
        "base": "明日[あした]です",
        "formed": "明日[あした]だ。",
        "note": "明日[あした] menyampaikan waktu yang sama pada kedua ragam."
      },
      {
        "base": "学生[がくせい]です",
        "formed": "学生[がくせい]だ。",
        "note": "学生[がくせい] menyampaikan identitas yang sama pada kedua ragam."
      },
      {
        "base": "休[やす]みです",
        "formed": "休[やす]みだ。",
        "note": "休[やす]み menyampaikan status yang sama pada kedua ragam."
      }
    ],
    "note": "Pada kedua giliran, だ muncul tepat setelah frasa nomina. Dalam ucapan Ani, seluruh frasa 電車[でんしゃ]の切符[きっぷ] menyebut jenis dokumen yang sedang ia tunjuk."
  },
  "mistakes": [
    {
      "wrong": "出発[しゅっぱつ]は明日[あした]だです。",
      "right": "出発[しゅっぱつ]は明日[あした]だ。",
      "reason": "Ani sedang berbicara kepada Rin dalam ragam biasa. Pilih satu penutup, yaitu だ, langsung setelah 明日[あした].",
      "kind": "form"
    }
  ],
  "summary": [
    "Pakai N + だ untuk pernyataan nomina afirmatif nonlampau dalam ragam biasa.",
    "Saat mengganti です dengan だ, pertahankan nomina dan fakta yang disampaikan.",
    "Gunakan topik + は jika perlu memperjelas siapa atau apa yang sedang dibicarakan."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "出発[しゅっぱつ]は明日[あした]だ。",
      "translation": "Berangkatnya besok."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Dari です ke だ",
      "pattern": "topik + は + N + だ",
      "rows": [
        {
          "use": "Waktu · ragam sopan",
          "ja": "明日[あした]です。",
          "translation": "Besok."
        },
        {
          "use": "Waktu · ragam biasa",
          "ja": "明日[あした]だ。",
          "translation": "Besok."
        },
        {
          "use": "Identitas · ragam sopan",
          "ja": "学生[がくせい]です。",
          "translation": "Seorang pelajar."
        },
        {
          "use": "Identitas · ragam biasa",
          "ja": "学生[がくせい]だ。",
          "translation": "Seorang pelajar."
        },
        {
          "use": "Status · ragam sopan",
          "ja": "休[やす]みです。",
          "translation": "Libur."
        },
        {
          "use": "Status · ragam biasa",
          "ja": "休[やす]みだ。",
          "translation": "Libur."
        }
      ],
      "note": "Pada kedua giliran, だ muncul tepat setelah frasa nomina. Dalam ucapan Ani, seluruh frasa 電車[でんしゃ]の切符[きっぷ] menyebut jenis dokumen yang sedang ia tunjuk."
    },
    "examples": {
      "heading": "Ragam biasa untuk informasi sehari-hari",
      "sentence": {
        "label": "Menetapkan hari keberangkatan",
        "ja": "出発[しゅっぱつ]は日曜日[にちようび]だ。",
        "translation": "Berangkatnya hari Minggu."
      },
      "dialogue": {
        "label": "Mengenali seseorang",
        "turns": [
          {
            "ja": "A: あの人[ひと]はナオさんだ。",
            "translation": "A: Orang itu Nao."
          },
          {
            "ja": "B: うん。妹[いもうと]の先生[せんせい]だ。",
            "translation": "B: Iya. Nao guru adik perempuanku."
          }
        ],
        "note": "Mei memakai ナオさんだ untuk menyebut identitas orang yang ia tunjuk. Ken memakai 妹[いもうと]の先生[せんせい]だ untuk menambahkan informasi tentang Nao. Ia bisa menghilangkan topik karena Nao sudah disebut."
      },
      "reading": {
        "label": "Catatan perjalanan Rin",
        "ja": "明日[あした]は休[やす]みだ。出発[しゅっぱつ]は明後日[あさって]だ。",
        "translation": "Besok aku libur. Berangkatnya lusa."
      }
    },
    "usage": {
      "heading": "Memilih ragam biasa",
      "steps": [
        "Pilih nomina yang memberi informasi tentang topik. Misalnya 学生[がくせい] menyebut status seseorang dan 明日[あした] menyebut waktu keberangkatan.",
        "Perhatikan hubunganmu dengan lawan bicara dan cara kalian biasa berbicara. Ani dan Rin sudah dekat dan biasa berbicara santai, jadi ragam biasa cocok dalam percakapan mereka.",
        "Letakkan だ langsung setelah nomina. Sebut topik dengan は bila pembaca atau pendengar perlu tahu apa yang kamu bicarakan."
      ],
      "borderlineTitle": "Saat jawaban satu kata sudah cukup",
      "borderline": "Rin sudah menunjuk jadwal keberangkatan dan hanya membutuhkan jawaban tentang harinya. Ani bisa menjawab singkat 明日[あした]。 (“Besok.”). Jika diminta menyebut topik dan membentuk pernyataan lengkap dengan だ, Ani dapat mengatakan 出発[しゅっぱつ]は明日[あした]だ。 Dalam jawaban singkat, Rin sudah tahu bahwa “besok” merujuk pada keberangkatan. Pernyataan lengkap menuliskan topik dan penutup predikat."
    },
    "comparison": {
      "heading": "Jadwal yang sama dalam dua ragam",
      "leftLabel": "Ragam biasa",
      "rightLabel": "Ragam sopan",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "出発[しゅっぱつ]は明日[あした]だ。",
          "right": "出発[しゅっぱつ]は明日[あした]です。"
        },
        {
          "aspect": "Arti",
          "left": "Berangkatnya besok.",
          "right": "Berangkatnya besok."
        },
        {
          "aspect": "Situasi",
          "left": "Ani memberi tahu Rin, teman dekat yang biasa berbicara santai dengannya.",
          "right": "Ani menjawab petugas hotel yang baru ia temui saat ditanya kapan rombongannya berangkat."
        }
      ],
      "mistakesHeading": "Sesuaikan penutup kalimat",
      "mistakes": [
        {
          "wrong": "出発[しゅっぱつ]は明日[あした]だ。",
          "right": "出発[しゅっぱつ]は明日[あした]です。",
          "reason": "Kalimat dengan だ sesuai saat Ani berbicara santai dengan Rin. Saat Ani beralih ke ragam sopan dengan petugas hotel, ia mengganti だ menjadi です dan tetap menyebut besok.",
          "label": "Sesuaikan ragam dengan lawan bicara",
          "context": "Ani baru saja memastikan jadwal kepada Rin. Kemudian, petugas hotel menanyakan jadwal yang sama.",
          "kind": "alternative"
        },
        {
          "wrong": "出発[しゅっぱつ]は明日[あした]だです。",
          "right": "出発[しゅっぱつ]は明日[あした]だ。",
          "reason": "Ani sedang berbicara kepada Rin dalam ragam biasa. Pilih satu penutup, yaitu だ, langsung setelah 明日[あした].",
          "label": "Pilih satu penutup predikat",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Periksa isi kalimat dan hubungan antartokohnya. Pilih satu jawaban untuk setiap situasi."
    },
    "summary": {
      "heading": "Predikat nomina dalam ragam biasa",
      "points": [
        "Pakai N + だ untuk pernyataan nomina afirmatif nonlampau dalam ragam biasa.",
        "Saat mengganti です dengan だ, pertahankan nomina dan fakta yang disampaikan.",
        "Gunakan topik + は jika perlu memperjelas siapa atau apa yang sedang dibicarakan."
      ],
      "production": {
        "heading": "Tulis jadwal keberangkatanmu",
        "prompt": "Kamu dan Mei teman dekat yang biasa berbicara santai. Tiket kalian menunjukkan keberangkatan hari Senin. Tulis satu pernyataan lengkap dalam ragam biasa untuk Mei. Sebut keberangkatan sebagai topik."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**出発[しゅっぱつ]は** menetapkan keberangkatan sebagai topik. **明日[あした]** menyebut waktu keberangkatan. **だ** menutup predikat nomina dalam ragam biasa.",
        "conclusion": "Ani memakai ragam biasa saat memastikan jadwal kepada Rin. Mereka teman dekat yang biasa berbicara santai.",
        "note": {
          "heading": "Bentuk nonlampau bisa merujuk ke masa depan",
          "body": "Dalam ucapan Ani, 明日[あした] menempatkan keberangkatan pada hari berikutnya. Bentuk afirmatif nonlampau だ dapat dipakai untuk menyampaikan jadwal yang akan datang."
        }
      },
      "formation": {
        "intro": "N adalah nomina. Topik + は dapat ditulis di depan untuk menunjukkan apa yang dibicarakan. Pada dialog di bawah, Rin dan Ani menunjukkan dokumen yang berbeda saat memeriksa berkas perjalanan.",
        "parts": [
          {
            "form": "topik + は",
            "label": "Yang dibicarakan"
          },
          {
            "form": "N",
            "label": "Informasi sebagai nomina"
          },
          {
            "form": "だ",
            "label": "Penutup ragam biasa"
          }
        ],
        "worked": {
          "parts": [
            "出発[しゅっぱつ]は",
            "明日[あした]",
            "だ。"
          ],
          "translation": "Berangkatnya besok."
        },
        "rowsHeading": "Satu nomina dalam dua ragam",
        "typeNote": "Untuk mengubah pernyataan nomina afirmatif nonlampau ke ragam biasa, ganti です dengan だ tepat setelah nomina. N tetap sama sehingga isi pernyataan juga tetap sama.",
        "questionHeading": "Rin dan Ani mencocokkan dokumen",
        "turns": [
          {
            "label": "Rin",
            "ja": "A: これはホテルの予約[よやく]だ。",
            "translation": "A: Ini reservasi hotel kita."
          },
          {
            "label": "Ani",
            "ja": "B: これは電車[でんしゃ]の切符[きっぷ]だ。",
            "translation": "B: Kalau yang ini tiket kereta."
          }
        ],
        "noteHeading": "Posisi だ setelah frasa nomina"
      },
      "examples": {
        "intro": "Perhatikan informasi yang muncul tepat sebelum だ dalam tiga situasi ini.",
        "sentenceContext": "Ken mencocokkan jadwal perjalanan dengan teman dekatnya. Setelah membaca tiket, Ken memastikan bahwa mereka berangkat hari Minggu.",
        "dialogueContext": "Di titik kumpul, Mei (A) menunjukkan Nao kepada Ken (B). Kedua teman dekat itu mengenali Nao. Ken tahu bahwa Nao mengajar adik perempuannya.",
        "readingContext": "Rin membuat catatan perjalanan untuk dirinya sendiri. Ia mencatat hari libur dan kapan ia berangkat.",
        "sentenceNote": "日曜日[にちようび] memberi tahu hari keberangkatan. Dengan だ setelah nomina itu, Ken menyampaikan jadwalnya dalam ragam biasa.",
        "readingNote": "休[やす]みだ menyebut status besok sebagai hari libur. 明後日[あさって]だ menetapkan hari yang berbeda untuk keberangkatan. Kedua predikat memakai だ dalam catatan pribadi Rin."
      },
      "usage": {
        "intro": "Saat memberi kabar, cocokkan informasi dan cara menyampaikannya dengan situasi.",
        "titles": [
          "Pilih informasi nominal",
          "Tentukan ragam dari hubungan penutur",
          "Susun pernyataan lengkap"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Catatan jadwal pribadi",
            "ja": "会議[かいぎ]は金曜日[きんようび]だ。",
            "translation": "Rapatnya hari Jumat."
          },
          {
            "label": "Percakapan santai dengan teman",
            "ja": "あそこは図書館[としょかん]だ。",
            "translation": "Di sana itu perpustakaan."
          }
        ]
      },
      "comparison": {
        "intro": "Ani menyebut jadwal keberangkatan yang sama kepada dua orang. Dalam bahasa Indonesia, kedua kalimat ini wajar diterjemahkan dengan “Berangkatnya besok.”"
      },
      "practice": {
        "headings": [
          {
            "questionId": "G074-Q4",
            "heading": "Sebut jadwal perjalanan"
          },
          {
            "questionId": "G074-Q5",
            "heading": "Apa yang berubah?"
          },
          {
            "questionId": "G074-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G074-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G074-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "出発[しゅっぱつ]",
            "translation": "keberangkatan"
          },
          {
            "ja": "月曜日[げつようび]",
            "translation": "hari Senin"
          }
        ],
        "rubric": [
          "Kalimat menyebut keberangkatan sebagai topik dengan は.",
          "Nomina menyebut hari Senin sesuai tiket.",
          "だ hadir langsung setelah nomina sebagai penutup ragam biasa.",
          "Boleh menulis dalam kana jika kanjinya belum dipelajari."
        ],
        "writingHint": "Mulai dari topik keberangkatan. Sebut hari pada tiket, lalu pilih penutup ragam biasa."
      }
    }
  }
};
