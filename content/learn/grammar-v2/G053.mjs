export default {
  "id": "G053",
  "heading": "Menyoroti informasi dengan よ",
  "definition": "Tambahkan よ di akhir pernyataan sopan untuk menarik perhatian lawan bicara pada informasi atau penilaian yang relevan baginya.",
  "indonesianContrast": "“Lho” membantu menonjolkan informasi dalam terjemahan ucapan Ani. Pada situasi lain, terjemahan dapat menyampaikan informasinya tanpa padanan khusus untuk よ.",
  "meaning": "Ani sudah mencicipi supnya. このスープは menyebut sup sebagai topik, lalu 美味[おい]しいです menyatakan penilaiannya tentang rasa sup. よ menyoroti penilaian itu agar Rin memperhatikannya saat memilih hidangan.\n\nAni menyampaikan sesuatu yang menurutnya perlu diketahui Rin. Apa yang sebenarnya sudah diketahui Rin tetap bergantung pada percakapan dan situasinya.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti ucapan Ani dari topik sampai informasi yang ingin ia soroti.",
    "items": [
      {
        "label": "Topik",
        "form": "このスープは",
        "description": "Ani membicarakan sup yang sudah ia cicipi."
      },
      {
        "label": "Predikat sopan",
        "form": "美味[おい]しいです",
        "description": "Ani menilai bahwa supnya enak."
      },
      {
        "label": "Penanda perhatian",
        "form": "よ。",
        "description": "よ mengarahkan perhatian Rin pada penilaian Ani."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan informasi yang berguna bagi temanmu. Rasa sup relevan ketika Rin sedang memilih makanan. Adanya ramen relevan ketika Aya mencari pilihan lain.",
      "Pertimbangkan informasi yang sudah terlihat atau terdengar oleh temanmu. Jika ia melewatkan bagian menu atau menduga sesuatu yang keliru, sebutkan informasi yang perlu ia perhatikan.",
      "Susun pernyataan dalam bentuk sopan. Tambahkan よ jika kamu ingin menyoroti informasi itu. Sesuaikan nadanya dengan hubunganmu dan situasinya."
    ],
    "borderline": {
      "situation": "Tadi Aya sudah diberi tahu bahwa kedai ini menyediakan ramen. Ia lupa dan mulai mencari kedai lain karena ingin makan ramen.",
      "choice": "Nao bisa mengingatkannya dengan ラーメンもありますよ。 (“Di sini ada ramen juga, lho.”).",
      "reason": "Pilihan ramen kembali relevan saat Aya akan beralih ke kedai lain. よ wajar untuk mengarahkan perhatiannya kembali pada informasi yang sudah pernah ia dengar."
    }
  },
  "comparison": {
    "title": "Penilaian yang sama, tujuan yang berbeda",
    "leftLabel": "Menyoroti informasi dengan よ",
    "rightLabel": "Mengajak berbagi kesan dengan ね",
    "rows": [
      {
        "aspect": "Keadaan Rin",
        "left": "Rin belum mencicipi sup dan sedang memilih hidangan.",
        "right": "Rin sudah mencicipi sup yang sama dengan Ani."
      },
      {
        "aspect": "Ucapan Ani",
        "left": "このスープは美味[おい]しいですよ。",
        "right": "このスープは美味[おい]しいですね。"
      },
      {
        "aspect": "Arti",
        "left": "Sup ini enak, lho.",
        "right": "Supnya enak, ya."
      },
      {
        "aspect": "Tujuan Ani",
        "left": "Membantu pilihan Rin dengan memberi tahu bahwa supnya enak.",
        "right": "Mengajak Rin menanggapi penilaian tentang sup yang sudah mereka cicipi."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Sora sudah mencicipi roti di kedai. Mio belum mencicipinya dan masih ragu mau memesan apa. Sora merekomendasikan roti itu.",
      "ja": "このパンは美味[おい]しいですよ。",
      "translation": "Roti ini enak, lho.",
      "note": "美味[おい]しいです menyampaikan penilaian Sora tentang roti. よ menyoroti penilaian itu karena bisa membantu Mio memilih."
    },
    {
      "kind": "dialogue",
      "context": "Aya (A) melihat kari di bagian atas menu, tetapi belum melihat bagian bawah. Ia bertanya apakah kedai juga menyediakan ramen. Nao (B) sudah membaca bagian yang memuat ramen dan menunjukkannya kepada Aya.",
      "ja": "A: ラーメンもありますか。\nB: ラーメンもありますよ。",
      "translation": "A: Ada ramen juga?\nB: Ada ramen juga, lho.",
      "note": "も pada ラーメンも menambahkan ramen pada pilihan yang sudah diketahui, yaitu kari. あります menyatakan ketersediaannya. よ mengarahkan perhatian Aya pada pilihan tersebut."
    },
    {
      "kind": "reading",
      "context": "Rin mengira minuman di cangkirnya adalah kopi. Mei baru mendengar dari pelayan bahwa isinya teh. Mei meluruskan dugaan Rin.",
      "ja": "いいえ、コーヒーではありません。これはお茶[ちゃ]ですよ。",
      "translation": "Bukan kopi. Ini teh, lho.",
      "note": "Kalimat pertama menyangkal dugaan bahwa minumannya kopi. Pada kalimat kedua, お茶[ちゃ]です menyebut minuman yang sebenarnya dan よ menyoroti koreksi itu untuk Rin."
    }
  ],
  "production": {
    "prompt": "Temanmu sudah melihat pilihan kopi. Ia belum membaca bagian menu yang juga mencantumkan teh. Tulis satu ucapan sopan dalam bahasa Jepang yang memakai よ untuk menarik perhatiannya pada pilihan teh.",
    "given": [
      "お茶[ちゃ] — teh",
      "も — juga",
      "あります — ada"
    ],
    "rubric": [
      "Informasi yang disampaikan adalah bahwa teh juga tersedia.",
      "よ berada setelah predikat sopan yang sudah lengkap.",
      "Ucapan menyoroti pilihan yang belum temanmu baca.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "お茶[ちゃ]もありますよ。",
    "translation": "Ada teh juga, lho.",
    "note": "お茶[ちゃ]も menyebut teh sebagai tambahan pada pilihan kopi. あります menyatakan bahwa teh tersedia. よ menarik perhatian temanmu pada pilihan yang belum ia lihat."
  },
  "questions": [
    {
      "prompt": "Yui baru melihat bagian menu yang memuat nasi dan belum melihat pilihan mi. Nao tahu kedai juga menyajikan udon. Ucapan sopan mana yang memakai よ untuk menarik perhatian Yui pada pilihan udon?",
      "stem": "",
      "options": [
        "うどんもあります。",
        "うどんもありますよ。",
        "ラーメンもありますよ。",
        "うどんもありますか。"
      ],
      "answer": 1,
      "feedback": [
        "Kalimat ini menyatakan bahwa ada udon juga. Untuk menyoroti pilihan itu dengan pola yang diminta, tambahkan よ.",
        "Tepat. うどんもあります menyebut bahwa ada udon juga. よ membuat pilihan itu lebih menonjol bagi Yui.",
        "よ sudah dipakai untuk menyoroti informasi. Pilihan yang disebut adalah ramen, sedangkan Nao ingin menunjukkan udon.",
        "か meminta konfirmasi apakah ada udon. Nao sudah tahu jawabannya dan ingin menyampaikannya kepada Yui."
      ]
    },
    {
      "prompt": "Sebelum Rin memesan, Ani mengucapkan kalimat pertama. Setelah Rin ikut mencicipi sup, Ani mengucapkan kalimat kedua. Apa perbedaan tujuan Ani?",
      "stem": "このスープは美味[おい]しいですよ。\nこのスープは美味[おい]しいですね。",
      "options": [
        "Pertama mengajak berbagi kesan. Kedua memberi tahu agar Rin bisa memilih.",
        "Pertama mengatakan supnya enak. Kedua mengubah penilaiannya setelah Rin mencicipi.",
        "Pertama menyoroti rasa sup untuk membantu Rin memilih. Kedua mengajak Rin berbagi kesan.",
        "Keduanya menyampaikan bahwa Rin pasti setuju supnya enak."
      ],
      "answer": 2,
      "feedback": [
        "Urutannya terbalik. よ menyoroti penilaian Ani sebelum Rin memesan. ね mengajak Rin menanggapi setelah ia mencicipi.",
        "美味[おい]しいです tetap menyampaikan penilaian yang sama. Partikel akhirnya mengubah tujuan ucapan Ani.",
        "Tepat. よ membuat informasi rasa lebih menonjol saat Rin memilih. ね membuka ruang untuk berbagi kesan setelah keduanya mencicipi.",
        "Kedua ucapan berasal dari Ani. Persetujuan Rin baru bisa diketahui dari tanggapannya."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk memberi tahu teman bahwa ramen di kedai itu enak.",
      "stem": "",
      "starOrder": {
        "before": "あ、あの店[みせ]は",
        "after": "。",
        "starSlot": 3
      },
      "correctOrder": [
        2,
        0,
        3,
        1
      ],
      "options": [
        "が美味[おい]しい",
        "よ",
        "ラーメン",
        "です"
      ],
      "answer": 1,
      "feedback": [
        "が美味[おい]しい menerangkan ラーメン di slot kedua.",
        "Tepat. Urutannya あ、あの店[みせ]はラーメンが美味[おい]しいですよ。",
        "ラーメン menempati slot pertama sebagai hidangan yang direkomendasikan.",
        "です menempati slot ketiga tepat sebelum partikel akhir よ."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Temanmu belum pernah mencoba kafe ini. Beri tahu dia bahwa kopinya enak dengan memakai partikel info baru.",
      "stem": "",
      "explanation": "Tambahkan よ setelah 美味[おい]しいです untuk menyampaikan informasi baru: 美味[おい]しいですよ.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "このカフェのコーヒーは",
            "after": "。"
          }
        ],
        "cues": [
          "enak (美味[おい]しい) · memberi tahu informasi baru"
        ],
        "accepted": [
          [
            "美味[おい]しいですよ"
          ],
          [
            "おいしいですよ"
          ]
        ],
        "sample": "このカフェのコーヒーは美味[おい]しいですよ。",
        "traps": [
          {
            "patterns": [
              "美味[おい]しいですね",
              "おいしいですね"
            ],
            "feedback": "ね dipakai saat lawan bicara juga sudah mencicipinya. Untuk memberi tahu info baru, pakai よ: 美味[おい]しいですよ."
          },
          {
            "patterns": [
              "美味[おい]しいですか",
              "おいしいですか"
            ],
            "feedback": "か membentuk pertanyaan. Untuk merekomendasikan kopi secara sopan, gunakan よ: 美味[おい]しいですよ."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah kedai ini menyediakan udon karena ia belum melihatnya di menu. Beri tahu dia bahwa ada.",
      "stem": "",
      "explanation": "Tambahkan よ setelah あります untuk memberi tahu informasi baru: ありますよ.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "この店[みせ]にうどんはありますか。"
          }
        ],
        "template": [
          {
            "before": "はい、",
            "after": "。"
          }
        ],
        "cues": [
          "memberi tahu bahwa ada (あります) · informasi baru"
        ],
        "accepted": [
          [
            "ありますよ"
          ],
          [
            "うどんがありますよ"
          ],
          [
            "うどんはありますよ"
          ]
        ],
        "sample": "はい、ありますよ。",
        "traps": [
          {
            "patterns": [
              "ありますね",
              "うどんがありますね"
            ],
            "feedback": "Temanmu belum tahu apakah udon ada. Gunakan よ untuk memberi tahu info baru: ありますよ."
          },
          {
            "patterns": [
              "ありますか",
              "うどんがありますか"
            ],
            "feedback": "か mengulang pertanyaan. Untuk menjawab dan memberi tahu, gunakan よ: ありますよ."
          }
        ]
      }
    }
  ],
  "goal": "Memakai よ setelah predikat sopan untuk menyoroti pemberitahuan, rekomendasi, atau koreksi sederhana.",
  "situation": "Ani sudah mencicipi sup di restoran. Rin belum mencicipinya dan masih memilih hidangan. Ani merasa supnya enak dan ingin memberi Rin informasi yang bisa membantu pilihannya.",
  "formationPattern": "topik + は + predikat sopan + よ",
  "formation": {
    "steps": [
      {
        "from": "このスープは美味[おい]しいです",
        "to": "このスープは美味[おい]しいですよ。",
        "note": "Pertahankan predikat sopan. Tambahkan よ setelah です untuk menyoroti penilaian Ani."
      }
    ],
    "rows": [
      {
        "base": "美味[おい]しいです",
        "formed": "美味[おい]しいですよ。",
        "note": "よ menyoroti penilaian tentang rasa."
      },
      {
        "base": "あります",
        "formed": "ありますよ。",
        "note": "よ mengikuti bentuk sopan verba yang sudah lengkap."
      },
      {
        "base": "お茶[ちゃ]です",
        "formed": "お茶[ちゃ]ですよ。",
        "note": "よ dapat menyoroti penjelasan tentang minuman yang dimaksud."
      }
    ],
    "note": "Letakkan よ setelah predikat sopan yang lengkap, sebelum tanda akhir kalimat. Dalam percakapan ini, よ mengarahkan perhatian Rin pada rasa sup. そうですか。 menanggapi informasi itu."
  },
  "mistakes": [
    {
      "wrong": "このスープは美味[おい]しいよです。",
      "right": "このスープは美味[おい]しいですよ。",
      "reason": "Ani tetap ingin memberi tahu Rin bahwa supnya enak. Lengkapi dahulu predikat 美味[おい]しいです, lalu tempatkan よ di akhir.",
      "kind": "form"
    }
  ],
  "summary": [
    "Letakkan よ setelah predikat sopan yang sudah lengkap.",
    "Pakai よ untuk menyoroti informasi yang relevan, termasuk pilihan yang terlewat atau fakta yang perlu diluruskan.",
    "Pertimbangkan tujuan penutur dan situasinya. Informasi yang sudah pernah disampaikan juga bisa disoroti kembali."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "このスープは美味[おい]しいですよ。",
      "translation": "Sup ini enak, lho."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Tambahkan よ setelah predikat sopan",
      "pattern": "topik + は + predikat sopan + よ",
      "rows": [
        {
          "use": "い-adjektiva + ですよ · memberi saran berdasarkan rasa",
          "ja": "このスープは美味[おい]しいですよ。",
          "translation": "Sup ini enak, lho."
        },
        {
          "use": "Verba sopan + よ · menunjukkan pilihan lain di menu",
          "ja": "ラーメンもありますよ。",
          "translation": "Ada ramen juga, lho."
        },
        {
          "use": "Nomina + ですよ · meluruskan dugaan tentang minuman",
          "ja": "これはお茶[ちゃ]ですよ。",
          "translation": "Ini teh, lho."
        }
      ],
      "note": "Letakkan よ setelah predikat sopan yang lengkap, sebelum tanda akhir kalimat. Dalam percakapan ini, よ mengarahkan perhatian Rin pada rasa sup. そうですか。 menanggapi informasi itu."
    },
    "examples": {
      "heading": "Rekomendasi, pemberitahuan, dan koreksi",
      "sentence": {
        "label": "Rekomendasi roti",
        "ja": "このパンは美味[おい]しいですよ。",
        "translation": "Roti ini enak, lho."
      },
      "dialogue": {
        "label": "Ramen di bagian bawah menu",
        "turns": [
          {
            "ja": "A: ラーメンもありますか。",
            "translation": "A: Ada ramen juga?"
          },
          {
            "ja": "B: ラーメンもありますよ。",
            "translation": "B: Ada ramen juga, lho."
          }
        ],
        "note": "も pada ラーメンも menambahkan ramen pada pilihan yang sudah diketahui, yaitu kari. あります menyatakan ketersediaannya. よ mengarahkan perhatian Aya pada pilihan tersebut."
      },
      "reading": {
        "label": "Meluruskan dugaan tentang minuman",
        "ja": "いいえ、コーヒーではありません。これはお茶[ちゃ]ですよ。",
        "translation": "Bukan kopi. Ini teh, lho."
      }
    },
    "usage": {
      "heading": "Pilih informasi yang perlu diperhatikan",
      "steps": [
        "Tentukan informasi yang berguna bagi temanmu. Rasa sup relevan ketika Rin sedang memilih makanan. Adanya ramen relevan ketika Aya mencari pilihan lain.",
        "Pertimbangkan informasi yang sudah terlihat atau terdengar oleh temanmu. Jika ia melewatkan bagian menu atau menduga sesuatu yang keliru, sebutkan informasi yang perlu ia perhatikan.",
        "Susun pernyataan dalam bentuk sopan. Tambahkan よ jika kamu ingin menyoroti informasi itu. Sesuaikan nadanya dengan hubunganmu dan situasinya."
      ],
      "borderlineTitle": "Ketika pilihan menu pernah disebut",
      "borderline": "Tadi Aya sudah diberi tahu bahwa kedai ini menyediakan ramen. Ia lupa dan mulai mencari kedai lain karena ingin makan ramen. Nao bisa mengingatkannya dengan ラーメンもありますよ。 (“Di sini ada ramen juga, lho.”). Pilihan ramen kembali relevan saat Aya akan beralih ke kedai lain. よ wajar untuk mengarahkan perhatiannya kembali pada informasi yang sudah pernah ia dengar."
    },
    "comparison": {
      "heading": "Penilaian yang sama, tujuan yang berbeda",
      "leftLabel": "Menyoroti informasi dengan よ",
      "rightLabel": "Mengajak berbagi kesan dengan ね",
      "rows": [
        {
          "aspect": "Keadaan Rin",
          "left": "Rin belum mencicipi sup dan sedang memilih hidangan.",
          "right": "Rin sudah mencicipi sup yang sama dengan Ani."
        },
        {
          "aspect": "Ucapan Ani",
          "left": "このスープは美味[おい]しいですよ。",
          "right": "このスープは美味[おい]しいですね。"
        },
        {
          "aspect": "Arti",
          "left": "Sup ini enak, lho.",
          "right": "Supnya enak, ya."
        },
        {
          "aspect": "Tujuan Ani",
          "left": "Membantu pilihan Rin dengan memberi tahu bahwa supnya enak.",
          "right": "Mengajak Rin menanggapi penilaian tentang sup yang sudah mereka cicipi."
        }
      ],
      "mistakesHeading": "Sesuaikan tujuan dan urutan kata",
      "mistakes": [
        {
          "wrong": "このスープは美味[おい]しいですよ。",
          "right": "このスープは美味[おい]しいですね。",
          "reason": "Ucapan dengan よ wajar saat Ani menyoroti rasa sup untuk membantu Rin memilih. Setelah mereka sama-sama mencicipi, Ani bisa memakai ね jika ingin mengajak Rin berbagi kesan.",
          "label": "Sesuaikan ucapan dengan tujuan Ani",
          "context": "Rin akhirnya mencicipi sup. Ani kini ingin mendengar apakah Rin punya kesan yang sama.",
          "kind": "alternative"
        },
        {
          "wrong": "このスープは美味[おい]しいよです。",
          "right": "このスープは美味[おい]しいですよ。",
          "reason": "Ani tetap ingin memberi tahu Rin bahwa supnya enak. Lengkapi dahulu predikat 美味[おい]しいです, lalu tempatkan よ di akhir.",
          "label": "Perbaiki letak よ",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan informasi yang disampaikan, tujuan penutur, dan posisi よ."
    },
    "summary": {
      "heading": "Menyoroti informasi dengan よ",
      "points": [
        "Letakkan よ setelah predikat sopan yang sudah lengkap.",
        "Pakai よ untuk menyoroti informasi yang relevan, termasuk pilihan yang terlewat atau fakta yang perlu diluruskan.",
        "Pertimbangkan tujuan penutur dan situasinya. Informasi yang sudah pernah disampaikan juga bisa disoroti kembali."
      ],
      "production": {
        "heading": "Tunjukkan pilihan teh",
        "prompt": "Temanmu sudah melihat pilihan kopi. Ia belum membaca bagian menu yang juga mencantumkan teh. Tulis satu ucapan sopan dalam bahasa Jepang yang memakai よ untuk menarik perhatiannya pada pilihan teh."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**このスープは** menetapkan sup sebagai topik. **美味[おい]しいです** menyatakan penilaian Ani bahwa supnya enak. **よ** membuat penilaian itu lebih menonjol bagi Rin yang sedang memilih hidangan.",
        "conclusion": "Rin belum mencicipi supnya. Penilaian Ani bisa menjadi pertimbangan bagi Rin sebelum memesan.",
        "note": {
          "heading": "Lihat ucapan dari sisi Ani",
          "body": "よ menunjukkan bahwa Ani menganggap penilaiannya patut diperhatikan. Dari よ saja, kita belum bisa tahu apa yang sebelumnya sudah Rin ketahui tentang sup itu."
        }
      },
      "formation": {
        "intro": "Mulai dari pernyataan sopan. Ani menyebut topik このスープは dan memakai predikat 美味[おい]しいです. Dalam dialog berikut, ia menambahkan よ karena ingin memberi tahu Rin tentang rasa sup saat Rin memilih hidangan.",
        "parts": [
          {
            "form": "topik + は",
            "label": "Hal yang dibicarakan"
          },
          {
            "form": "predikat sopan",
            "label": "Penilaian atau informasi"
          },
          {
            "form": "よ",
            "label": "Penanda perhatian"
          }
        ],
        "worked": {
          "parts": [
            "このスープは",
            "美味[おい]しいです",
            "よ。"
          ],
          "translation": "Sup ini enak, lho."
        },
        "rowsHeading": "Perhatikan letak よ pada beberapa predikat",
        "typeNote": "Pada 美味[おい]しいですよ, よ mengikuti です. Pada ありますよ, よ mengikuti seluruh bentuk あります. Jika topiknya sudah jelas, kamu bisa langsung menyampaikan informasi yang diperlukan.",
        "questionHeading": "Rin menanggapi informasi Ani",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: このスープは美味[おい]しいですよ。",
            "translation": "A: Sup ini enak, lho."
          },
          {
            "label": "Rin",
            "ja": "B: そうですか。",
            "translation": "B: Oh, begitu."
          }
        ],
        "noteHeading": "Lengkapi predikat sebelum menambah よ"
      },
      "examples": {
        "intro": "Perhatikan apa yang perlu diketahui lawan bicara pada tiap situasi.",
        "sentenceContext": "Sora sudah mencicipi roti di kedai. Mio belum mencicipinya dan masih ragu mau memesan apa. Sora merekomendasikan roti itu.",
        "dialogueContext": "Aya (A) melihat kari di bagian atas menu, tetapi belum melihat bagian bawah. Ia bertanya apakah kedai juga menyediakan ramen. Nao (B) sudah membaca bagian yang memuat ramen dan menunjukkannya kepada Aya.",
        "readingContext": "Rin mengira minuman di cangkirnya adalah kopi. Mei baru mendengar dari pelayan bahwa isinya teh. Mei meluruskan dugaan Rin.",
        "sentenceNote": "美味[おい]しいです menyampaikan penilaian Sora tentang roti. よ menyoroti penilaian itu karena bisa membantu Mio memilih.",
        "readingNote": "Kalimat pertama menyangkal dugaan bahwa minumannya kopi. Pada kalimat kedua, お茶[ちゃ]です menyebut minuman yang sebenarnya dan よ menyoroti koreksi itu untuk Rin."
      },
      "usage": {
        "intro": "Lihat apa yang berguna bagi lawan bicara pada saat itu.",
        "titles": [
          "Pilih informasi yang berguna",
          "Periksa apa yang mungkin terlewat",
          "Soroti informasi itu dengan よ"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Memberi tahu jadwal baru",
            "ja": "明日[あした]の授業[じゅぎょう]は九時[くじ]からですよ。",
            "translation": "Kelas besok mulai pukul sembilan, lho."
          },
          {
            "label": "Memberi tahu letak barang",
            "ja": "辞書[じしょ]はあの棚[たな]の上[うえ]にありますよ。",
            "translation": "Kamusnya ada di atas rak itu, lho."
          }
        ]
      },
      "comparison": {
        "intro": "Pada kedua ucapan, Ani tetap menilai supnya enak. Pengalaman Rin membantu menjelaskan adegannya. Tujuan Ani menentukan apakah ia menyoroti informasi dengan よ atau mengajak Rin berbagi kesan dengan ね.",
        "closingHeading": "Pernyataan biasa dan terjemahan よ",
        "closing": "このスープは美味[おい]しいです。 juga wajar untuk menyampaikan penilaian bahwa supnya enak. よ menambahkan perhatian pada penilaian itu. Dalam terjemahan, “lho” cocok jika mendukung nada ucapan, seperti saat Ani memberi saran kepada Rin. Kadang menyampaikan informasinya saja sudah terasa alami."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G053-Q4",
            "heading": "Tunjukkan pilihan udon"
          },
          {
            "questionId": "G053-Q5",
            "heading": "Bandingkan tujuan Ani"
          },
          {
            "questionId": "G053-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G053-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G053-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "お茶[ちゃ]",
            "translation": "teh"
          },
          {
            "ja": "も",
            "translation": "juga"
          },
          {
            "ja": "あります",
            "translation": "ada"
          }
        ],
        "rubric": [
          "Informasi yang disampaikan adalah bahwa teh juga tersedia.",
          "よ berada setelah predikat sopan yang sudah lengkap.",
          "Ucapan menyoroti pilihan yang belum temanmu baca.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Sampaikan dulu pilihan tambahan yang tersedia, lalu tambahkan よ."
      }
    }
  }
};
