export default {
  "id": "G057",
  "title": "Menghitung benda panjang dengan 本[ほん]",
  "heading": "Bentuk benda dan perubahan bunyi 本[ほん]",
  "definition": "Gunakan 本[ほん] untuk menghitung benda panjang seperti pena, payung, dan botol. Bacaan pencacahnya mengikuti angka.",
  "indonesianContrast": "“Batang” dan “botol” dapat memakai pencacah Jepang yang sama. 本[ほん] pada jumlah pena bukan berarti buku.",
  "meaning": "Pena, payung dan botol minuman dapat dihitung dengan 本[ほん]. Pada 水[みず]を二本[にほん]ください, konteks botol menetapkan satuan air: dua botol, bukan dua gelas atau dua liter. Sebutkan konteks wadah bila belum jelas.\n\nHafalkan gabungan angkanya: 一本[いっぽん]、二本[にほん]、三本[さんぼん]、四本[よんほん]、五本[ごほん]、六本[ろっぽん]、七本[ななほん]、八本[はっぽん]、九本[きゅうほん]、十本[じゅっぽん]. Bunyi ほん、ぼん、ぽん tidak dipilih bebas. 本[ほん] yang berarti buku adalah kata benda berbeda fungsi.",
  "visual": {
    "kind": "frame",
    "caption": "Pisahkan barang, jumlah, dan tindakan.",
    "items": [
      {
        "form": "ペンを",
        "label": "Barang yang dibeli",
        "description": "ペン menyebut barangnya. を menandai objek."
      },
      {
        "form": "一本[いっぽん]",
        "label": "Jumlah dan pencacah",
        "description": "一本[いっぽん] berarti satu batang dalam konteks pena."
      },
      {
        "form": "買[か]います。",
        "label": "Tindakan",
        "description": "買[か]います berarti membeli."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan benda panjang atau botol yang dihitung.",
      "Pilih gabungan angka dan 本 dengan bacaannya.",
      "Jangan menafsirkan 本 sebagai buku ketika mengikuti angka dalam hitungan pena."
    ],
    "borderline": {
      "situation": "Anda meminta air tetapi penjual menjual botol dan gelas.",
      "choice": "この水[みず]を二本[にほん]ください。",
      "reason": "Penunjukan air botolan dan 本 memperjelas wadah yang dihitung. Dua gelas memakai satuan berbeda."
    }
  },
  "comparison": {
    "title": "Lembar dan batang",
    "leftLabel": "三枚[さんまい]",
    "rightLabel": "三本[さんぼん]",
    "rows": [
      {
        "aspect": "Jenis satuan",
        "left": "Misalnya tiga lembar kertas.",
        "right": "Misalnya tiga batang pena."
      },
      {
        "aspect": "Bunyi pencacah",
        "left": "まい tetap dalam contoh dasar.",
        "right": "ほん berubah menjadi ぼん sesudah tiga."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Anda membeli satu pena untuk ujian.",
      "ja": "ペンを一本[いっぽん]買[か]います。",
      "translation": "Saya membeli satu pena.",
      "note": "一本[いっぽん] menghitung pena, bukan buku."
    },
    {
      "kind": "dialogue",
      "context": "Petugas memeriksa payung yang dititipkan.",
      "ja": "A: 傘[かさ]は何本[なんぼん]ありますか。\nB: 三本[さんぼん]あります。",
      "translation": "A: Ada berapa payung?\nB: Ada tiga.",
      "note": "何本[なんぼん] meminta jumlah benda panjang."
    },
    {
      "kind": "reading",
      "context": "Air untuk perjalanan dijual dalam botol.",
      "ja": "水[みず]を二本[にほん]買[か]います。ジュースも一本[いっぽん]買[か]います。",
      "translation": "Saya membeli dua botol air. Saya juga membeli satu botol jus.",
      "note": "Wadah botol memungkinkan dua minuman memakai 本."
    }
  ],
  "production": {
    "prompt": "Pesan enam botol air yang terlihat di rak.",
    "given": [
      "水[みず] — air botolan",
      "六本[ろっぽん] — enam botol"
    ],
    "rubric": [
      "Jumlahnya enam botol, bukan enam lembar.",
      "Saya memeriksa bacaan ろっぽん."
    ],
    "sample": "水[みず]を六本[ろっぽん]ください。",
    "translation": "Saya minta enam botol air.",
    "note": "Satuan botol harus jelas dari konteks pesanan."
  },
  "questions": [
    {
      "prompt": "Anda memerlukan tiga pena. Pilih jumlahnya.",
      "stem": "ペンを＿＿ください。",
      "options": [
        "三枚[さんまい]",
        "三時[さんじ]",
        "三人[さんにん]",
        "三本[さんぼん]"
      ],
      "answer": 3,
      "feedback": [
        "枚[まい] adalah penghitung lembar, bukan pena.",
        "三時[さんじ] menyatakan jam.",
        "三人[さんにん] menghitung orang.",
        "三本[さんぼん] menghitung tiga pena panjang."
      ]
    },
    {
      "prompt": "Dalam konteks minuman botolan, apa arti kalimat ini?",
      "stem": "水[みず]が二本[にほん]あります。",
      "options": [
        "Ada dua botol air.",
        "Ada dua buku tentang air.",
        "Ada dua liter yang pasti terukur.",
        "Air berharga dua yen."
      ],
      "answer": 0,
      "feedback": [
        "本[ほん] menghitung botol air dalam konteks ini.",
        "本[ほん] bukan kata benda buku pada hitungan botol.",
        "Jumlah botol tidak menetapkan volumenya.",
        "Tidak ada nominal uang dalam kalimat."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk meminta satu buah payung memakai pencacah benda panjang.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        2,
        0,
        3,
        1
      ],
      "options": [
        "を",
        "ください",
        "傘[かさ]",
        "一本[いっぽん]"
      ],
      "answer": 3,
      "feedback": [
        "を menandai 傘[かさ] sebagai objek di slot kedua.",
        "ください menutup kalimat permintaan di slot terakhir.",
        "傘[かさ] menempati slot pertama sebelum partikel を.",
        "Tepat. Urutannya すみません、傘[かさ]を一本[いっぽん]ください。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan ada tiga batang pensil di atas meja.",
      "stem": "",
      "explanation": "Pensil dihitung dengan 本[ほん], dan angka tiga berubah bunyi menjadi 三本[さんぼん].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "机[つくえ]の上[うえ]に鉛筆[えんぴつ]が",
            "after": "あります。"
          }
        ],
        "cues": [
          "tiga batang (pencacah benda panjang)"
        ],
        "accepted": [
          [
            "三本[さんぼん]"
          ],
          [
            "さんぼん"
          ]
        ],
        "sample": "机[つくえ]の上[うえ]に鉛筆[えんぴつ]が三本[さんぼん]あります。",
        "traps": [
          {
            "patterns": [
              "さんほん",
              "三本[さんほん]"
            ],
            "feedback": "Perhatikan perubahan bunyi pada angka 3 dengan 本[ほん]: dibaca 三本[さんぼん], bukan さんほん."
          },
          {
            "patterns": [
              "三枚[さんまい]",
              "三個[さんこ]",
              "さんまい",
              "さんこ"
            ],
            "feedback": "Pensil berbentuk panjang dan ramping, sehingga pencacahnya 本[ほん]: 三本[さんぼん]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Penjual menanyakan berapa botol air yang ingin kamu beli. Minta satu botol dengan sopan.",
      "stem": "",
      "explanation": "Satu botol dibaca 一本[いっぽん] (bukan いちほん), lalu tutup dengan ください atau です.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "お水[みず]は何本[なんぼん]ですか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "satu botol (pencacah benda panjang) · sopan"
        ],
        "accepted": [
          [
            "一本[いっぽん]ください"
          ],
          [
            "いっぽんください"
          ],
          [
            "一本[いっぽん]です"
          ],
          [
            "いっぽんです"
          ]
        ],
        "sample": "一本[いっぽん]ください。",
        "traps": [
          {
            "patterns": [
              "いちほんください",
              "いちほんです"
            ],
            "feedback": "Perhatikan perubahan bunyi angka 1 dengan 本[ほん]: dibaca いっぽん, yaitu 一本[いっぽん]ください."
          },
          {
            "patterns": [
              "一枚[いちまい]ください",
              "一個[いっこ]ください",
              "一枚[いちまい]です",
              "一個[いっこ]です"
            ],
            "feedback": "Minuman botolan dihitung memakai 本[ほん]: 一本[いっぽん]ください."
          }
        ]
      }
    }
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "ペンを一本[いっぽん]買[か]います。",
      "translation": "Saya membeli satu pena."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun barang, jumlah, dan tindakan.",
      "pattern": "N + を + (angka + 本[ほん]) + verba",
      "rows": [
        {
          "use": "Bunyi ほん",
          "ja": "二本[にほん]、四本[よんほん]、五本[ごほん]、七本[ななほん]、九本[きゅうほん]",
          "translation": "Dua, empat, lima, tujuh, sembilan batang."
        },
        {
          "use": "Bunyi ぼん",
          "ja": "三本[さんぼん]",
          "translation": "Tiga batang."
        },
        {
          "use": "Bunyi ぽん",
          "ja": "一本[いっぽん]、六本[ろっぽん]、八本[はっぽん]、十本[じゅっぽん]",
          "translation": "Satu, enam, delapan, sepuluh batang."
        }
      ],
      "note": "Hafalkan angka dan pencacah sebagai satu bentuk. Misalnya, enam botol dibaca 六本[ろっぽん]."
    },
    "examples": {
      "heading": "Hitung benda yang berbeda dengan pencacah yang sama.",
      "sentence": {
        "label": "Membeli payung cadangan",
        "ja": "傘[かさ]を二本[にほん]買[か]います。",
        "translation": "Saya akan membeli dua payung."
      },
      "dialogue": {
        "label": "Payung yang dititipkan",
        "turns": [
          {
            "ja": "A: 傘[かさ]は何本[なんぼん]ありますか。",
            "translation": "Ada berapa payung?"
          },
          {
            "ja": "B: 三本[さんぼん]あります。",
            "translation": "Ada tiga."
          }
        ],
        "note": "何本[なんぼん] menanyakan jumlah payung. Jawabannya memakai 三本[さんぼん] karena jumlahnya tiga."
      },
      "reading": {
        "label": "Minuman untuk perjalanan",
        "ja": "水[みず]を二本[にほん]買[か]います。ジュースも一本[いっぽん]買[か]います。",
        "translation": "Saya membeli dua botol air. Saya juga membeli satu botol jus."
      }
    },
    "usage": {
      "heading": "Tentukan benda dan baca jumlahnya.",
      "steps": [
        "Periksa apakah bendanya biasa dihitung satu per satu sebagai benda panjang atau botol.",
        "Pilih angka yang diperlukan dan gunakan bacaan gabungannya, misalnya 二本[にほん] atau 三本[さんぼん].",
        "Jika lawan bicara belum tahu barangnya, sebutkan atau tunjuk barang tersebut sebelum menyebut jumlah."
      ],
      "borderlineTitle": "Air dijual dalam botol dan gelas.",
      "borderline": "Jika kedua wadah terlihat, tunjuk air botolan saat mengucapkan この水[みず]を二本[にほん]ください。 二本[にほん] menyatakan dua botol dalam situasi ini. Untuk menghitung gelas berisi air, diperlukan pencacah lain."
    },
    "comparison": {
      "heading": "Tiga lembar atau tiga batang?",
      "leftLabel": "三枚[さんまい]",
      "rightLabel": "三本[さんぼん]",
      "rows": [
        {
          "aspect": "Yang dihitung",
          "left": "Tiga lembar kertas.",
          "right": "Tiga batang pena."
        },
        {
          "aspect": "Bacaan pencacah",
          "left": "枚[まい] tetap dibaca まい pada angka tiga.",
          "right": "本[ほん] dibaca ぼん pada angka tiga."
        }
      ],
      "mistakesHeading": "Perbaiki bacaan jumlah.",
      "mistakes": [
        {
          "kind": "form",
          "wrong": "ペンをいちほんください。",
          "right": "ペンを一本[いっぽん]ください。",
          "reason": "Untuk satu pena, ucapkan いっぽん. Barang dan jumlahnya tetap sama."
        }
      ]
    },
    "practice": {
      "heading": "Cek pemahamanmu.",
      "intro": "Cocokkan jumlah dan pencacah dengan bentuk benda, lalu periksa bacaannya."
    },
    "summary": {
      "heading": "Yang perlu diingat.",
      "points": [
        "Pakai 本[ほん] untuk benda panjang dan botol.",
        "Angka menentukan bunyi pencacah. Pelajari gabungan seperti 一本[いっぽん]、二本[にほん]、三本[さんぼん].",
        "Gunakan 何本[なんぼん] untuk menanyakan jumlah benda yang dihitung dengan pencacah ini."
      ],
      "production": {
        "heading": "Pesan air untuk perjalanan.",
        "prompt": "Penjaga menunjuk ke rak air botolan. Tulis satu permintaan sopan untuk memesan enam botol air."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "ペンを menyebut barang yang dibeli. 一本[いっぽん] memberi jumlah satu batang. 買[か]います menjelaskan tindakannya.",
        "conclusion": "Pilih pencacah dari jenis bendanya. Angka sebelum pencacah menentukan bacaannya.",
        "note": {
          "heading": "Angka dan pencacah dibaca bersama.",
          "body": "Satu, dua, dan tiga terdengar berbeda pada bagian pencacah: 一本[いっぽん]、二本[にほん]、三本[さんぼん]."
        }
      },
      "formation": {
        "intro": "Sebut barang dengan を, tambahkan jumlahnya, lalu nyatakan tindakannya.",
        "parts": [
          {
            "form": "N を",
            "label": "Barang yang dihitung"
          },
          {
            "form": "数[かず] + 本[ほん]",
            "label": "Angka dan pencacah"
          },
          {
            "form": "V",
            "label": "Tindakan"
          }
        ],
        "worked": {
          "parts": [
            "ペンを",
            "一本[いっぽん]",
            "買[か]います。"
          ],
          "translation": "Saya membeli satu pena."
        },
        "rowsHeading": "Kenali tiga bunyi pencacah.",
        "typeNote": "Untuk menanyakan jumlah, bentuknya 何本[なんぼん].",
        "questionHeading": "Tanyakan jumlah payung.",
        "turns": [
          {
            "label": "A",
            "ja": "傘[かさ]は何本[なんぼん]ありますか。",
            "translation": "Ada berapa payung?"
          },
          {
            "label": "B",
            "ja": "三本[さんぼん]あります。",
            "translation": "Ada tiga."
          }
        ],
        "noteHeading": "Perhatikan perubahan bunyinya."
      },
      "examples": {
        "intro": "Cermati benda yang dihitung dalam setiap adegan.",
        "sentenceContext": "Langit mendung saat keluar kelas. Di toko, kamu memberi tahu teman bahwa kamu akan membeli dua payung.",
        "sentenceNote": "二本[にほん] memakai bacaan dasar ほん untuk menghitung dua benda panjang seperti payung.",
        "dialogueContext": "Petugas memeriksa payung yang dititipkan.",
        "readingContext": "Toko menjual air dan jus dalam botol.",
        "readingNote": "Baik air maupun jus memakai 本[ほん] karena keduanya dihitung per botol."
      },
      "usage": {
        "intro": "Sebutkan satuannya dengan jelas ketika barang dijual dalam beberapa bentuk.",
        "titles": [
          "Kenali jenis bendanya.",
          "Baca gabungan angkanya.",
          "Perjelas barangnya bila perlu."
        ],
        "examplesHeading": "Bandingkan dua pesanan air botolan.",
        "examples": [
          {
            "label": "Satu botol",
            "ja": "水[みず]を一本[いっぽん]ください。",
            "translation": "Saya minta satu botol air."
          },
          {
            "label": "Dua botol",
            "ja": "水[みず]を二本[にほん]ください。",
            "translation": "Saya minta dua botol air."
          }
        ]
      },
      "comparison": {
        "intro": "Jumlahnya sama. Jenis benda menentukan pencacah yang dipakai.",
        "closingHeading": "Sebutkan barangnya dalam pesanan.",
        "closing": "Dengan menyebut barang dan jumlahnya, kamu membantu penjaga mengambil pesanan yang tepat.",
        "closingExamples": [
          {
            "ja": "紙[かみ]を三枚[さんまい]ください。",
            "translation": "Saya minta tiga lembar kertas."
          },
          {
            "ja": "ペンを三本[さんぼん]ください。",
            "translation": "Saya minta tiga pena."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G057-Q4",
            "heading": "Pesan tiga pena."
          },
          {
            "questionId": "G057-Q5",
            "heading": "Apa yang dihitung?"
          },
          {
            "questionId": "G057-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G057-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G057-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "水[みず]",
            "translation": "air botolan"
          },
          {
            "ja": "六本[ろっぽん]",
            "translation": "enam botol"
          }
        ],
        "rubric": [
          "Pesan air dari rak yang ditunjuk penjaga.",
          "Sebut enam botol dengan bacaan ろっぽん.",
          "Akhiri permintaan dengan ください."
        ],
        "writingHint": "Tulis pesananmu di sini…"
      }
    }
  }
};
