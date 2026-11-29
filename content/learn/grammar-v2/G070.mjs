export default {
  "id": "G070",
  "heading": "Menyebut tujuan kegiatan saat pergi",
  "definition": "Gunakan nomina kegiatan + に + 行[い]きます untuk menyampaikan kegiatan yang menjadi tujuan pergi.",
  "indonesianContrast": "Dalam terjemahan, “ke pusat perbelanjaan” menyebut tempat dan “untuk berbelanja” menyebut tujuan kegiatan. Pada ucapan Ani, へ mengikuti nama tempat, dan に mengikuti nomina kegiatan.",
  "meaning": "Ani menyebut デパートへ untuk memberi tahu tempat yang dituju. 買[か]い物[もの] adalah nomina kegiatan, dan に setelahnya menandai bahwa berbelanja adalah tujuan perjalanannya. 行[い]きます menyatakan tindakan pergi dalam bentuk sopan.\n\nDalam percakapan itu, Ani juga bisa mengatakan 買[か]い物[もの]に行[い]きます。 Rin sudah tahu tempatnya, jadi tujuan kegiatan tetap jelas meski nama tempat tidak diucapkan ulang.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti ucapan Ani dari tempat tujuan sampai tindakan pergi.",
    "items": [
      {
        "label": "Tempat yang dituju",
        "form": "デパートへ",
        "description": "へ mengikuti デパート dan menandai arah atau tempat yang dituju."
      },
      {
        "label": "Kegiatan yang menjadi tujuan",
        "form": "買[か]い物[もの]に",
        "description": "に mengikuti nomina kegiatan 買[か]い物[もの] untuk menyatakan tujuan berbelanja."
      },
      {
        "label": "Tindakan pergi",
        "form": "行[い]きます。",
        "description": "行[い]きます menyatakan tindakan pergi dalam ragam sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan informasi yang dicari lawan bicara. Sebut tempat jika ia perlu tahu ke mana kamu pergi. Sebut kegiatan jika ia ingin tahu untuk apa kamu pergi.",
      "Pilih nomina yang benar-benar menyebut kegiatan, seperti 散歩[さんぽ] untuk berjalan-jalan. Letakkan に setelahnya.",
      "Jika tempatnya belum jelas atau kamu ingin menyebut kedua informasi, tambahkan tempat + へ sebelum kegiatan. Pilih 行[い]きます untuk rencana seperti Ani, atau 行[い]きました bila sedang menceritakan perjalanan yang sudah terjadi."
    ],
    "borderline": {
      "situation": "Rin ingin pergi ke pusat perbelanjaan untuk membeli baju. Ia tahu barang yang ingin dibeli, yaitu 服[ふく].",
      "choice": "Untuk menyampaikan kegiatan secara umum dengan pola ini, Rin dapat mengatakan デパートへ買[か]い物[もの]に行[い]きます。",
      "reason": "服[ふく] menyebut barang yang ingin dibeli. 買[か]い物[もの] menyebut kegiatan berbelanja. Untuk menyatakan tindakan khusus “pergi untuk membeli baju”, bentuk tujuan berbasis verba dipelajari terpisah."
    }
  },
  "comparison": {
    "title": "Ke mana pergi dan untuk apa",
    "leftLabel": "Tempat + に",
    "rightLabel": "Kegiatan + に",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "デパートに行[い]きます。",
        "right": "買[か]い物[もの]に行[い]きます。"
      },
      {
        "aspect": "Arti",
        "left": "Saya pergi ke pusat perbelanjaan.",
        "right": "Saya pergi berbelanja."
      },
      {
        "aspect": "Informasi sebelum に",
        "left": "デパート adalah tempat yang dituju.",
        "right": "買[か]い物[もの] adalah kegiatan yang menjadi tujuan pergi."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Sora ingin membeli bahan untuk makan malam besok. Ia memberi tahu Hana bahwa ia akan pergi berbelanja ke supermarket.",
      "ja": "明日[あした]、スーパーへ買[か]い物[もの]に行[い]きます。",
      "translation": "Besok saya pergi ke supermarket untuk berbelanja.",
      "note": "明日[あした] menetapkan waktunya. スーパーへ menyebut tempat yang dituju Sora. 買[か]い物[もの]に menyebut kegiatan yang ia rencanakan."
    },
    {
      "kind": "dialogue",
      "context": "Nao (A) sudah mendengar bahwa Mio (B) mungkin akan pergi ke taman. Nao menanyakan rencana itu. Mio mengonfirmasi dan menyebut bahwa ia ingin berjalan-jalan.",
      "ja": "A: 今日[きょう]は公園[こうえん]へ行[い]きますか。\nB: はい、散歩[さんぽ]に行[い]きます。",
      "translation": "A: Hari ini kamu akan pergi ke taman?\nB: Iya, saya akan pergi berjalan-jalan.",
      "note": "Nao sudah menyebut 公園[こうえん]へ, jadi Mio tidak perlu mengulang tempatnya. 散歩[さんぽ]に menambahkan informasi bahwa tujuan Mio adalah berjalan-jalan."
    },
    {
      "kind": "reading",
      "context": "Pada Senin, Yui menulis catatan akhir pekan. Ia menyebut jadwalnya pada Minggu pagi dan tujuannya pergi ke taman.",
      "ja": "昨日[きのう]の朝[あさ]は休[やす]みでした。公園[こうえん]へ散歩[さんぽ]に行[い]きました。",
      "translation": "Kemarin pagi saya libur. Saya pergi ke taman untuk berjalan-jalan.",
      "note": "Kalimat pertama memberi waktu untuk catatannya. 行[い]きました menyatakan bahwa Yui sudah pergi, dan 散歩[さんぽ]に memberi tujuannya. Catatan itu belum menyebut apakah ia menyelesaikan kegiatan jalan-jalannya."
    }
  ],
  "production": {
    "prompt": "Kamu akan pergi ke taman pada hari Minggu untuk berjalan-jalan. Tulis satu kalimat sopan dalam bahasa Jepang yang menyebut tempat dan kegiatan yang menjadi tujuan pergimu.",
    "given": [
      "日曜日[にちようび] — hari Minggu",
      "公園[こうえん] — taman",
      "散歩[さんぽ] — jalan-jalan"
    ],
    "rubric": [
      "Nomina sebelum に menyebut kegiatan berjalan-jalan.",
      "Taman dinyatakan dengan へ atau に agar perannya sebagai tempat tujuan jelas.",
      "行[い]きます mengikuti frasa tujuan dan sesuai dengan rencana hari Minggu.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "日曜日[にちようび]、公園[こうえん]へ散歩[さんぽ]に行[い]きます。",
    "translation": "Hari Minggu saya pergi ke taman untuk berjalan-jalan.",
    "note": "日曜日[にちようび] menyebut waktu. 公園[こうえん]へ menunjukkan ke mana kamu pergi, sedangkan 散歩[さんぽ]に menjelaskan untuk apa. 行[い]きます menyatakan rencananya dengan sopan."
  },
  "questions": [
    {
      "prompt": "Mei sudah tahu Ken akan pergi ke taman. Ken ingin memberi tahu Mei bahwa ia pergi untuk berjalan-jalan. Ucapan sopan mana yang menyampaikan tujuan itu?",
      "stem": "",
      "options": [
        "公園[こうえん]に行[い]きます。",
        "散歩[さんぽ]に行[い]きます。",
        "買[か]い物[もの]に行[い]きます。",
        "旅行[りょこう]に行[い]きます。"
      ],
      "answer": 1,
      "feedback": [
        "公園[こうえん] memberi tahu tempat yang dituju. Mei sudah tahu tempatnya dan ingin tahu untuk apa Ken pergi.",
        "Tepat. 散歩[さんぽ]に menjelaskan bahwa tujuan Ken pergi adalah berjalan-jalan.",
        "買[か]い物[もの]に menyatakan tujuan berbelanja. Kegiatan Ken di taman adalah berjalan-jalan.",
        "旅行[りょこう]に menyebut berwisata sebagai tujuan. Ken ingin menyampaikan rencana berjalan-jalan di taman."
      ]
    },
    {
      "prompt": "Ani dan Rin sedang membahas satu rencana: Ani pergi ke pusat perbelanjaan untuk berbelanja. Baca dua ucapan Ani berikut. Apa fungsi に pada masing-masing kalimat?",
      "stem": "デパートに行[い]きます。\n買[か]い物[もの]に行[い]きます。",
      "options": [
        "Keduanya menandai tempat tujuan.",
        "Kalimat pertama menandai tujuan kegiatan. Kalimat kedua menandai tempat tujuan.",
        "Kalimat pertama menandai tempat tujuan. Kalimat kedua menandai tujuan kegiatan.",
        "Keduanya menandai waktu keberangkatan."
      ],
      "answer": 2,
      "feedback": [
        "デパート adalah tempat. 買[か]い物[もの] adalah kegiatan berbelanja, jadi に pada kalimat kedua menyatakan tujuan kegiatan.",
        "Urutannya terbalik. デパート menjawab “ke mana”, sedangkan 買[か]い物[もの] menjawab “untuk apa”.",
        "Tepat. に mengikuti nama tempat di kalimat pertama dan nama kegiatan di kalimat kedua.",
        "Kedua kalimat belum menyebut waktu. Perhatikan bahwa に mengikuti nama tempat atau kegiatan."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan tujuan perjalanan ke Kyoto.",
      "stem": "",
      "starOrder": {
        "before": "明日[あした]、",
        "after": "行[い]きます。",
        "starSlot": 3
      },
      "correctOrder": [
        3,
        0,
        1,
        2
      ],
      "options": [
        "へ",
        "旅行[りょこう]",
        "に",
        "京都[きょうと]"
      ],
      "answer": 2,
      "feedback": [
        "へ menandai arah tujuan 京都[きょうと] di slot kedua.",
        "旅行[りょこう] adalah nomina tujuan kegiatan di slot ketiga.",
        "Tepat. Urutannya 明日[あした]、京都[きょうと]へ旅行[りょこう]に行[い]きます。",
        "京都[きょうと] mengawali keterangan tempat di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan tujuan pergi makan bersama teman.",
      "stem": "",
      "explanation": "Pasangkan nomina kegiatan 食事[しょくじ] dengan partikel に sebelum 行[い]きます.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "週末[しゅうまつ]、友達[ともだち]と",
            "after": "行[い]きます。"
          }
        ],
        "cues": [
          "untuk makan (食事[しょくじ])"
        ],
        "accepted": [
          [
            "食事[しょくじ]に"
          ],
          [
            "しょくじに"
          ]
        ],
        "sample": "週末[しゅうまつ]、友達[ともだち]と食事[しょくじ]に行[い]きます。",
        "traps": [
          {
            "patterns": [
              "食事[しょくじ]を",
              "しょくじを"
            ],
            "feedback": "Partikel penanda tujuan sebelum 行[い]きます adalah に, bukan を: 食事[しょくじ]に."
          },
          {
            "patterns": [
              "食事[しょくじ]で",
              "しょくじで"
            ],
            "feedback": "Gunakan に setelah nomina kegiatan untuk menyatakan tujuan pergi: 食事[しょくじ]に."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Jawab pertanyaan temanmu secara sopan bahwa kamu pergi untuk berbelanja.",
      "stem": "",
      "explanation": "Gunakan pola nomina kegiatan + に + 行[い]きます: 買[か]い物[もの]に行[い]きます.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "明日[あした]、町[まち]へ行[い]きますか。"
          }
        ],
        "template": [
          {
            "before": "はい、",
            "after": "。"
          }
        ],
        "cues": [
          "pergi untuk berbelanja (買[か]い物[もの]) · sopan"
        ],
        "accepted": [
          [
            "買[か]い物[もの]に行[い]きます"
          ],
          [
            "かいものにいきます"
          ]
        ],
        "sample": "はい、買[か]い物[もの]に行[い]きます。",
        "traps": [
          {
            "patterns": [
              "買[か]い物[もの]を行[い]きます",
              "かいものをいきます"
            ],
            "feedback": "Untuk tujuan pergi, gunakan に bukan を: 買[か]い物[もの]に行[い]きます."
          },
          {
            "patterns": [
              "買[か]い物[もの]で行[い]きます",
              "かいものでいきます"
            ],
            "feedback": "で menandai tempat/alat, bukan tujuan pergi. Gunakan 買[か]い物[もの]に行[い]きます."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan kegiatan yang menjadi tujuan pergi dengan N kegiatan + に + 行[い]きます.",
  "situation": "Ani berencana pergi ke pusat perbelanjaan. Rin sudah tahu tempat yang Ani tuju dan ingin tahu untuk apa Ani pergi. Ani menjelaskan bahwa ia akan pergi ke sana untuk berbelanja.",
  "formationPattern": "tempat + へ + N kegiatan + に + 行[い]きます",
  "formation": {
    "steps": [
      {
        "from": "デパート・買[か]い物[もの]・行[い]きます",
        "to": "デパートへ買[か]い物[もの]に行[い]きます。",
        "note": "Gunakan へ setelah tempat, に setelah kegiatan, lalu tambahkan 行[い]きます."
      }
    ],
    "rows": [
      {
        "base": "買[か]い物[もの]",
        "formed": "買[か]い物[もの]に行[い]きます。",
        "note": "に menandai tujuan berbelanja."
      },
      {
        "base": "散歩[さんぽ]",
        "formed": "散歩[さんぽ]に行[い]きます。",
        "note": "に menandai tujuan berjalan-jalan."
      },
      {
        "base": "旅行[りょこう]",
        "formed": "旅行[りょこう]に行[い]きます。",
        "note": "に menandai tujuan berwisata."
      }
    ],
    "note": "Letakkan に tepat setelah nomina kegiatan. Pada contoh Ani, tempatnya disebut lebih dulu dengan へ. Jika lawan bicara sudah tahu tempatnya, kamu cukup menyebut kegiatan yang diikuti に dan 行[い]きます."
  },
  "mistakes": [
    {
      "wrong": "デパートへ買[か]い物[もの]を行[い]きます。",
      "right": "デパートへ買[か]い物[もの]に行[い]きます。",
      "reason": "Rencana Ani tetap pergi ke pusat perbelanjaan untuk berbelanja. Dalam pola ini, gunakan に setelah 買[か]い物[もの] untuk menunjukkan tujuan kegiatan.",
      "kind": "form"
    }
  ],
  "summary": [
    "Gunakan N kegiatan + に + 行[い]きます untuk menyatakan kegiatan yang menjadi tujuan pergi.",
    "Sebut tempat dengan partikel tempat jika perlu. Jika tempatnya jelas, kamu bisa langsung menyebut kegiatan.",
    "Dalam cerita masa lalu, 行[い]きました menyatakan bahwa orang itu sudah pergi. Kegiatan sebelum に tetap menyebut tujuannya."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "デパートへ買[か]い物[もの]に行[い]きます。",
      "translation": "Saya pergi ke pusat perbelanjaan untuk berbelanja."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Letakkan に setelah nama kegiatan",
      "pattern": "tempat + へ + N kegiatan + に + 行[い]きます",
      "rows": [
        {
          "use": "買[か]い物[もの] · berbelanja. Tempat belanja sudah disebut.",
          "ja": "買[か]い物[もの]に行[い]きます。",
          "translation": "Saya pergi berbelanja."
        },
        {
          "use": "散歩[さんぽ] · berjalan-jalan. Teman sudah tahu tempatnya di taman.",
          "ja": "散歩[さんぽ]に行[い]きます。",
          "translation": "Saya pergi berjalan-jalan."
        },
        {
          "use": "旅行[りょこう] · berwisata. Tujuan wisatanya sudah dibicarakan.",
          "ja": "旅行[りょこう]に行[い]きます。",
          "translation": "Saya pergi berwisata."
        }
      ],
      "note": "Letakkan に tepat setelah nomina kegiatan. Pada contoh Ani, tempatnya disebut lebih dulu dengan へ. Jika lawan bicara sudah tahu tempatnya, kamu cukup menyebut kegiatan yang diikuti に dan 行[い]きます."
    },
    "examples": {
      "heading": "Rencana dan tujuan pergi",
      "sentence": {
        "label": "Rencana belanja besok",
        "ja": "明日[あした]、スーパーへ買[か]い物[もの]に行[い]きます。",
        "translation": "Besok saya pergi ke supermarket untuk berbelanja."
      },
      "dialogue": {
        "label": "Rencana pergi ke taman",
        "turns": [
          {
            "ja": "A: 今日[きょう]は公園[こうえん]へ行[い]きますか。",
            "translation": "A: Hari ini kamu akan pergi ke taman?"
          },
          {
            "ja": "B: はい、散歩[さんぽ]に行[い]きます。",
            "translation": "B: Iya, saya akan pergi berjalan-jalan."
          }
        ],
        "note": "Nao sudah menyebut 公園[こうえん]へ, jadi Mio tidak perlu mengulang tempatnya. 散歩[さんぽ]に menambahkan informasi bahwa tujuan Mio adalah berjalan-jalan."
      },
      "reading": {
        "label": "Catatan akhir pekan Yui",
        "ja": "昨日[きのう]の朝[あさ]は休[やす]みでした。公園[こうえん]へ散歩[さんぽ]に行[い]きました。",
        "translation": "Kemarin pagi saya libur. Saya pergi ke taman untuk berjalan-jalan."
      }
    },
    "usage": {
      "heading": "Pilih informasi sesuai percakapan",
      "steps": [
        "Tentukan informasi yang dicari lawan bicara. Sebut tempat jika ia perlu tahu ke mana kamu pergi. Sebut kegiatan jika ia ingin tahu untuk apa kamu pergi.",
        "Pilih nomina yang benar-benar menyebut kegiatan, seperti 散歩[さんぽ] untuk berjalan-jalan. Letakkan に setelahnya.",
        "Jika tempatnya belum jelas atau kamu ingin menyebut kedua informasi, tambahkan tempat + へ sebelum kegiatan. Pilih 行[い]きます untuk rencana seperti Ani, atau 行[い]きました bila sedang menceritakan perjalanan yang sudah terjadi."
      ],
      "borderlineTitle": "Saat ingin membeli baju",
      "borderline": "Rin ingin pergi ke pusat perbelanjaan untuk membeli baju. Ia tahu barang yang ingin dibeli, yaitu 服[ふく]. Untuk menyampaikan kegiatan secara umum dengan pola ini, Rin dapat mengatakan デパートへ買[か]い物[もの]に行[い]きます。 服[ふく] menyebut barang yang ingin dibeli. 買[か]い物[もの] menyebut kegiatan berbelanja. Untuk menyatakan tindakan khusus “pergi untuk membeli baju”, bentuk tujuan berbasis verba dipelajari terpisah."
    },
    "comparison": {
      "heading": "Ke mana pergi dan untuk apa",
      "leftLabel": "Tempat + に",
      "rightLabel": "Kegiatan + に",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "デパートに行[い]きます。",
          "right": "買[か]い物[もの]に行[い]きます。"
        },
        {
          "aspect": "Arti",
          "left": "Saya pergi ke pusat perbelanjaan.",
          "right": "Saya pergi berbelanja."
        },
        {
          "aspect": "Informasi sebelum に",
          "left": "デパート adalah tempat yang dituju.",
          "right": "買[か]い物[もの] adalah kegiatan yang menjadi tujuan pergi."
        }
      ],
      "mistakesHeading": "Sesuaikan fokus dan periksa partikelnya",
      "mistakes": [
        {
          "wrong": "デパートに行[い]きます。",
          "right": "買[か]い物[もの]に行[い]きます。",
          "reason": "Ucapan pertama wajar untuk memberi tahu Rin ke mana Ani pergi. Setelah tempatnya jelas, ucapan kedua menyampaikan tujuan pergi, yaitu berbelanja.",
          "label": "Alihkan fokus dari tempat ke kegiatan",
          "context": "Rin sudah tahu bahwa Ani akan pergi ke pusat perbelanjaan. Kini ia ingin tahu untuk apa Ani pergi.",
          "kind": "alternative"
        },
        {
          "wrong": "デパートへ買[か]い物[もの]を行[い]きます。",
          "right": "デパートへ買[か]い物[もの]に行[い]きます。",
          "reason": "Rencana Ani tetap pergi ke pusat perbelanjaan untuk berbelanja. Dalam pola ini, gunakan に setelah 買[か]い物[もの] untuk menunjukkan tujuan kegiatan.",
          "label": "Tandai tujuan kegiatan dengan に",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan apakah nomina sebelum に menyebut tempat atau kegiatan. Gunakan informasi dari setiap adegan untuk menentukan jawaban."
    },
    "summary": {
      "heading": "Sebut tujuan pergi dengan に",
      "points": [
        "Gunakan N kegiatan + に + 行[い]きます untuk menyatakan kegiatan yang menjadi tujuan pergi.",
        "Sebut tempat dengan partikel tempat jika perlu. Jika tempatnya jelas, kamu bisa langsung menyebut kegiatan.",
        "Dalam cerita masa lalu, 行[い]きました menyatakan bahwa orang itu sudah pergi. Kegiatan sebelum に tetap menyebut tujuannya."
      ],
      "production": {
        "heading": "Ceritakan rencana hari Minggu",
        "prompt": "Kamu akan pergi ke taman pada hari Minggu untuk berjalan-jalan. Tulis satu kalimat sopan dalam bahasa Jepang yang menyebut tempat dan kegiatan yang menjadi tujuan pergimu."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**デパートへ** menyebut pusat perbelanjaan sebagai tempat yang Ani tuju. **買[か]い物[もの]に** menjelaskan tujuannya, yaitu berbelanja. **行[い]きます** menyatakan tindakan pergi dalam bentuk sopan.",
        "conclusion": "Rin sudah tahu tempatnya. Informasi yang ia perlukan dari jawaban Ani adalah kegiatan yang ingin Ani lakukan di sana.",
        "note": {
          "heading": "Jika tempatnya sudah diketahui",
          "body": "Ani bisa mengatakan 買[か]い物[もの]に行[い]きます。 tentang rencana yang sama. Bagian 買[か]い物[もの]に tetap menyampaikan tujuan pergi."
        }
      },
      "formation": {
        "intro": "N kegiatan adalah nomina yang menyebut apa yang hendak dilakukan. Di bawah, Rin mengecek apakah Ani akan pergi berbelanja. Ani mengonfirmasi sambil menyebut tempatnya.",
        "parts": [
          {
            "form": "tempat + へ",
            "label": "Ke mana"
          },
          {
            "form": "N kegiatan + に",
            "label": "Untuk apa"
          },
          {
            "form": "行[い]きます",
            "label": "Tindakan pergi"
          }
        ],
        "worked": {
          "parts": [
            "デパートへ",
            "買[か]い物[もの]に",
            "行[い]きます。"
          ],
          "translation": "Saya pergi ke pusat perbelanjaan untuk berbelanja."
        },
        "rowsHeading": "Pilih nomina berdasarkan tujuan pergi",
        "typeNote": "Pada 買[か]い物[もの]に, に menjadikan kegiatan berbelanja sebagai tujuan pergi. Nama kegiatannya langsung mendahului に. 行[い]きます adalah bentuk sopan dari 行[い]く.",
        "questionHeading": "Ani mengonfirmasi rencana belanjanya",
        "turns": [
          {
            "label": "Rin",
            "ja": "A: 買[か]い物[もの]に行[い]きますか。",
            "translation": "A: Kamu mau pergi berbelanja?"
          },
          {
            "label": "Ani",
            "ja": "B: はい、デパートへ買[か]い物[もの]に行[い]きます。",
            "translation": "B: Iya, saya pergi ke pusat perbelanjaan untuk berbelanja."
          }
        ],
        "noteHeading": "Tempat dan kegiatan punya peran masing-masing"
      },
      "examples": {
        "intro": "Cari tempat dan kegiatan pada ucapan. Perhatikan juga waktu yang diketahui dari konteks.",
        "sentenceContext": "Sora ingin membeli bahan untuk makan malam besok. Ia memberi tahu Hana bahwa ia akan pergi berbelanja ke supermarket.",
        "dialogueContext": "Nao (A) sudah mendengar bahwa Mio (B) mungkin akan pergi ke taman. Nao menanyakan rencana itu. Mio mengonfirmasi dan menyebut bahwa ia ingin berjalan-jalan.",
        "readingContext": "Pada Senin, Yui menulis catatan akhir pekan. Ia menyebut jadwalnya pada Minggu pagi dan tujuannya pergi ke taman.",
        "sentenceNote": "明日[あした] menetapkan waktunya. スーパーへ menyebut tempat yang dituju Sora. 買[か]い物[もの]に menyebut kegiatan yang ia rencanakan.",
        "readingNote": "Kalimat pertama memberi waktu untuk catatannya. 行[い]きました menyatakan bahwa Yui sudah pergi, dan 散歩[さんぽ]に memberi tujuannya. Catatan itu belum menyebut apakah ia menyelesaikan kegiatan jalan-jalannya."
      },
      "usage": {
        "intro": "Bayangkan apa yang sudah diketahui lawan bicara sebelum kamu menjelaskan tujuan pergi.",
        "titles": [
          "Kenali informasi yang dibutuhkan",
          "Pilih nama kegiatannya",
          "Tentukan apakah tempat perlu disebut"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Pergi ke perpustakaan untuk belajar",
            "ja": "図書館[としょかん]へ勉強[べんきょう]に行[い]きます。",
            "translation": "Saya pergi ke perpustakaan untuk belajar."
          },
          {
            "label": "Pergi ke taman untuk jalan-jalan",
            "ja": "朝[あさ]、公園[こうえん]へ散歩[さんぽ]に行[い]きます。",
            "translation": "Pagi hari saya pergi ke taman untuk jalan-jalan."
          }
        ]
      },
      "comparison": {
        "intro": "Ani punya satu rencana, yaitu pergi ke pusat perbelanjaan untuk berbelanja. Ia dapat menyebut tempat atau kegiatan sesuai informasi yang dibutuhkan Rin.",
        "closingHeading": "Saat tempat dan kegiatan disebut bersama",
        "closing": "Untuk menyebut keduanya, Ani memakai デパートへ untuk tempatnya dan 買[か]い物[もの]に untuk kegiatannya. Keduanya muncul sebelum 行[い]きます dalam ucapan yang sama.",
        "closingExamples": [
          {
            "ja": "デパートへ買[か]い物[もの]に行[い]きます。",
            "translation": "Saya pergi ke pusat perbelanjaan untuk berbelanja."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G070-Q4",
            "heading": "Sebut tujuan pergi Ken"
          },
          {
            "questionId": "G070-Q5",
            "heading": "Bedakan dua fungsi に"
          },
          {
            "questionId": "G070-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G070-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G070-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "日曜日[にちようび]",
            "translation": "hari Minggu"
          },
          {
            "ja": "公園[こうえん]",
            "translation": "taman"
          },
          {
            "ja": "散歩[さんぽ]",
            "translation": "jalan-jalan"
          }
        ],
        "rubric": [
          "Nomina sebelum に menyebut kegiatan berjalan-jalan.",
          "Taman dinyatakan dengan へ atau に agar perannya sebagai tempat tujuan jelas.",
          "行[い]きます mengikuti frasa tujuan dan sesuai dengan rencana hari Minggu.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Tentukan dulu frasa tempat dan frasa kegiatan, lalu gunakan bentuk sopan untuk rencana pergi."
      }
    }
  }
};
