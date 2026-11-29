export default {
  "id": "G125",
  "heading": "Membatasi jenis atau jumlah dengan だけ",
  "definition": "だけ berarti “hanya” atau “saja”. Letakkan setelah nomina atau ungkapan jumlah yang ingin kamu batasi.",
  "indonesianContrast": "Dalam “saya hanya minum air putih”, batasnya jenis minuman. Dalam “saya minum air putih hanya satu gelas”, batasnya jumlah. Dalam bahasa Jepang, batas itu terlihat dari unsur yang langsung diikuti だけ.",
  "meaning": "**今日[きょう]は** menetapkan waktu yang dibicarakan. **水[みず]だけ** membatasi jenis minuman pada air putih. **飲[の]みました** menyatakan tindakan minum yang sudah terjadi dengan bentuk sopan lampau.\n\nPetugas memahami bahwa sejak awal hari ini sampai saat ditanya, Ani sudah minum air putih dan belum minum jenis minuman lain. Jumlah gelas dan makanan yang Ani makan masih perlu ditanyakan. Jawaban Ani hanya memberi tahu jenis minuman yang ia minum.",
  "visual": {
    "kind": "frame",
    "caption": "Tiga bagian dalam jawaban Ani.",
    "items": [
      {
        "label": "Waktu yang dibicarakan",
        "form": "今日[きょう]は",
        "description": "Hari ini sampai saat petugas bertanya."
      },
      {
        "label": "Jenis minuman + だけ",
        "form": "水[みず]だけ",
        "description": "Air putih menjadi satu-satunya jenis minuman dalam jawaban Ani."
      },
      {
        "label": "Predikat sopan lampau",
        "form": "飲[の]みました。",
        "description": "Ani sudah minum."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Perhatikan pertanyaannya. Untuk menjawab “minum apa saja?”, pilih jenis minuman. Untuk menjawab “berapa gelas?”, pilih jumlahnya.",
      "Tempelkan だけ tepat setelah unsur pilihanmu. 水[みず]だけ membatasi jenis, sedangkan 一杯[いっぱい]だけ membatasi jumlah.",
      "Coba ucapkan artinya dengan “hanya” atau “saja” di dekat unsur yang kamu batasi. Periksa pula informasi apa yang masih perlu ditanyakan."
    ],
    "borderline": {
      "situation": "Petugas bertanya 水[みず]は何杯[なんばい]飲[の]みましたか。 Ani sempat menjawab 水[みず]だけ飲[の]みました。",
      "choice": "Jawaban itu gramatikal dan menjelaskan jenis minuman. Jika Ani memang minum satu gelas, jawaban yang sesuai adalah 水[みず]を一杯[いっぱい]だけ飲[の]みました。",
      "reason": "一杯[いっぱい]だけ menjawab pertanyaan jumlah dengan menyebut satu gelas air putih."
    }
  },
  "comparison": {
    "title": "Apa yang berubah ketika だけ ditambahkan?",
    "leftLabel": "Tanpa だけ",
    "rightLabel": "Dengan だけ",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "今日[きょう]は水[みず]を飲[の]みました。",
        "right": "今日[きょう]は水[みず]だけを飲[の]みました。"
      },
      {
        "aspect": "Arti",
        "left": "Hari ini saya minum air putih.",
        "right": "Hari ini saya hanya minum air putih."
      },
      {
        "aspect": "Yang dipahami petugas",
        "left": "Ani minum air putih. Bisa saja ia juga minum yang lain.",
        "right": "Dalam rentang hari ini yang sedang dibahas, air putih adalah satu-satunya jenis minuman yang Ani minum."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Sebelum diperiksa, Nao ditanya apa yang ia minum tadi pagi. Ia menjawab petugas dengan sopan.",
      "ja": "今朝[けさ]はお茶[ちゃ]だけ飲[の]みました。",
      "translation": "Tadi pagi saya hanya minum teh.",
      "note": "だけ mengikuti お茶[ちゃ]. Teh satu-satunya jenis minuman yang diminum Nao pagi itu. Jumlah tehnya masih terbuka."
    },
    {
      "kind": "dialogue",
      "context": "Setelah menemani Emi ke klinik, Ren (B) hendak mampir ke kios. Emi (A) bertanya apa yang akan ia beli.",
      "ja": "A: 何[なに]を買[か]いますか。\nB: 水[みず]だけを買[か]います。",
      "translation": "A: Apa yang akan kamu beli?\nB: Saya hanya akan membeli air putih.",
      "note": "だけ mengikuti 水[みず]. Dalam rencana belanja di kios itu, Ren hanya akan membeli air putih. Kalimat ini menyampaikan rencana, jadi pembelian belum dilaporkan terjadi."
    },
    {
      "kind": "reading",
      "context": "Saat menunggu giliran di klinik, Miki menulis catatan singkat tentang minumannya.",
      "ja": "午前[ごぜん]はお茶[ちゃ]を二杯[にはい]飲[の]みました。午後[ごご]はジュースを一杯[いっぱい]だけ飲[の]みました。",
      "translation": "Pagi ini saya minum dua gelas teh. Setelah tengah hari saya minum jus hanya satu gelas.",
      "note": "だけ mengikuti 一杯[いっぱい]. Batas satu gelas berlaku untuk jus setelah tengah hari. Catatan juga menyebut dua gelas teh pada pagi hari. Minuman lain setelah tengah hari masih mungkin."
    }
  ],
  "production": {
    "prompt": "Petugas bertanya berapa gelas air putih yang kamu minum setelah tengah hari. Kamu minum dua gelas saja. Tulis satu jawaban sopan dengan だけ yang menegaskan jumlah air putih yang kamu minum.",
    "given": [
      "午後[ごご] — setelah tengah hari",
      "水[みず] — air putih",
      "二杯[にはい] — dua gelas",
      "飲[の]む — minum"
    ],
    "rubric": [
      "Waktu, minuman, dan jumlah sesuai fakta.",
      "だけ langsung mengikuti ungkapan jumlah.",
      "Predikat memakai bentuk afirmatif sopan lampau.",
      "Jawaban membatasi jumlah air putih menjadi dua gelas. Informasi tentang jenis minuman lain tetap terbuka."
    ],
    "sample": "午後[ごご]は水[みず]を二杯[にはい]だけ飲[の]みました。",
    "translation": "Setelah tengah hari, saya minum air putih hanya dua gelas.",
    "note": "午後[ごご]は menyebut waktu. 水[みず]を menyebut apa yang diminum. だけ mengikuti 二杯[にはい], sehingga batas jumlahnya berlaku untuk air putih."
  },
  "questions": [
    {
      "prompt": "Pagi ini, Yui hanya minum teh. Petugas klinik ingin tahu apa yang Yui minum tadi pagi. Pilih jawaban sopan yang menyatakan bahwa teh adalah satu-satunya minuman.",
      "stem": "",
      "options": [
        "今朝[けさ]はお茶[ちゃ]を飲[の]みました。",
        "今朝[けさ]はお茶[ちゃ]だけを飲[の]みました。",
        "今朝[けさ]は水[みず]だけ飲[の]みました。",
        "今朝[けさ]はお茶[ちゃ]を一杯[いっぱい]だけ飲[の]みました。"
      ],
      "answer": 1,
      "feedback": [
        "Kalimat ini menyatakan bahwa Yui minum teh. Masih mungkin ia juga minum minuman lain.",
        "Tepat. お茶[ちゃ]だけ membatasi jenis minuman pada teh. を menandai objek.",
        "水[みず]だけ membatasi jenis minuman pada air putih. Dalam situasi ini, minuman Yui adalah teh.",
        "一杯[いっぱい]だけ membatasi jumlah teh pada satu gelas. Pertanyaannya meminta jenis minuman yang ia minum."
      ]
    },
    {
      "prompt": "Sora mencatat minumannya untuk disampaikan kepada petugas. Pilih tafsiran yang sesuai dengan isi catatan.",
      "stem": "昼[ひる]に牛乳[ぎゅうにゅう]を一杯[いっぱい]だけ飲[の]みました。",
      "options": [
        "Siang itu, Sora hanya minum susu. Jumlah gelasnya belum diketahui.",
        "Siang itu, Sora minum dua gelas susu.",
        "Siang itu, Sora minum susu satu gelas saja. Ia mungkin juga minum minuman lain.",
        "Siang itu, Sora minum satu gelas susu dan satu gelas teh."
      ],
      "answer": 2,
      "feedback": [
        "だけ mengikuti 一杯[いっぱい], sehingga justru jumlah gelas susu yang jelas. Jenis minuman lain masih terbuka.",
        "一杯[いっぱい] menyatakan satu gelas. Untuk dua gelas, bentuknya 二杯[にはい].",
        "Tepat. 一杯[いっぱい]だけ membatasi jumlah susu pada satu gelas. Catatan itu masih memungkinkan adanya minuman lain.",
        "Catatan menyebut 牛乳[ぎゅうにゅう], susu. Teh dan jumlahnya memerlukan informasi tambahan."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa kamu hanya makan roti pagi ini.",
      "stem": "",
      "starOrder": {
        "before": "今朝[けさ]は",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        0,
        3,
        2,
        1
      ],
      "options": [
        "パン",
        "食[た]べました",
        "を",
        "だけ"
      ],
      "answer": 3,
      "feedback": [
        "パン menyebut makanan di slot pertama.",
        "食[た]べました menutup kalimat di slot keempat.",
        "を menandai frasa パンだけ sebagai objek di slot ketiga.",
        "Tepat. Urutannya 今朝[けさ]はパンだけ食[た]べました（パンだけを食[た]べました）。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa kamu hanya punya waktu sepuluh menit.",
      "stem": "",
      "explanation": "Tempelkan だけ langsung setelah jumlah waktu: 十分[じゅっぷん]だけ.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "次[つぎ]の授業[じゅぎょう]まで",
            "after": "休[やす]めます。"
          }
        ],
        "cues": [
          "hanya sepuluh menit (十分[じゅっぷん])"
        ],
        "accepted": [
          [
            "十分[じゅっぷん]だけ"
          ],
          [
            "じゅっぷんだけ"
          ]
        ],
        "sample": "次[つぎ]の授業[じゅぎょう]まで十分[じゅっぷん]だけ休[やす]めます。",
        "traps": [
          {
            "patterns": [
              "十分[じゅっぷん]しか",
              "じゅっぷんしか"
            ],
            "feedback": "しか selalu berpasangan dengan bentuk negatif, sedangkan predikatnya afirmatif 休[やす]めます. Pakai 十分[じゅっぷん]だけ."
          },
          {
            "patterns": [
              "十分[じゅっぷん]など",
              "じゅっぷんなど"
            ],
            "feedback": "など berarti “dan lain-lain”, bukan “hanya”. Gunakan 十分[じゅっぷん]だけ."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Dokter bertanya apa yang kamu makan siang tadi. Jawab bahwa kamu hanya minum sup.",
      "stem": "",
      "explanation": "Tempelkan だけ pada nomina スープ: スープだけ飲[の]みました.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "お昼[ひる]に何[なに]を食[た]べましたか。"
          }
        ],
        "template": [
          {
            "before": "食欲[しょくよく]がなくて、",
            "after": "。"
          }
        ],
        "cues": [
          "hanya minum sup (スープ · 飲[の]む · lampau) · sopan"
        ],
        "accepted": [
          [
            "スープだけ飲[の]みました"
          ],
          [
            "スープだけのみました"
          ],
          [
            "スープだけを飲[の]みました"
          ],
          [
            "スープだけをのみました"
          ]
        ],
        "sample": "食欲[しょくよく]がなくて、スープだけ飲[の]みました。",
        "traps": [
          {
            "patterns": [
              "スープしか飲[の]みました",
              "スープしかのみました"
            ],
            "feedback": "しか tidak bisa dipakai dengan bentuk afirmatif 飲[の]みました. Gunakan スープだけ飲[の]みました."
          },
          {
            "patterns": [
              "スープも飲[の]みました",
              "スープものみました"
            ],
            "feedback": "も berarti “juga”, bukan “hanya”. Gunakan スープだけ飲[の]みました."
          }
        ]
      }
    }
  ],
  "goal": "Membatasi jenis minuman atau jumlahnya dengan だけ dan memahami informasi yang masih terbuka.",
  "situation": "Di klinik, petugas (A) bertanya kepada Ani (B) apa saja yang sudah ia minum hari ini. 今日[きょう]は何[なに]を飲[の]みましたか。",
  "formationPattern": "waktu yang dibicarakan + (jenis minuman + だけ) + predikat sopan lampau",
  "formation": {
    "steps": [
      {
        "from": "水[みず]",
        "to": "今日[きょう]は水[みず]だけ飲[の]みました。",
        "note": "Tambahkan だけ setelah 水[みず], kemudian gunakan predikat yang menyatakan kegiatan minum."
      }
    ],
    "rows": [
      {
        "base": "水[みず]",
        "formed": "水[みず]だけ飲[の]みました。",
        "note": "水[みず]だけ membatasi jenis minuman pada air putih. Jumlahnya masih terbuka."
      },
      {
        "base": "一杯[いっぱい]",
        "formed": "水[みず]を一杯[いっぱい]だけ飲[の]みました。",
        "note": "一杯[いっぱい]だけ membatasi jumlah air putih pada satu gelas. Dari kalimat ini saja, kita belum tahu apakah ia juga minum minuman lain."
      },
      {
        "base": "水[みず]だけ",
        "formed": "今日[きょう]は水[みず]だけを飲[の]みました。",
        "note": "だけ membatasi jenis minuman pada 水[みず]. を menandai frasa 水[みず]だけ sebagai objek langsung dari 飲[の]む."
      }
    ],
    "note": "Untuk objek dalam contoh ini, 水[みず]だけを飲[の]みました。 dan 水[みず]だけ飲[の]みました。 sama-sama alami. Pada bentuk dengan を, だけ membatasi 水[みず] dan を menandai objek."
  },
  "mistakes": [
    {
      "wrong": "今日[きょう]はだけ水[みず]を飲[の]みました。",
      "right": "今日[きょう]は水[みず]だけを飲[の]みました。",
      "reason": "Untuk membatasi jenis minuman, letakkan だけ tepat setelah 水[みず]. を menandai objek.",
      "kind": "form"
    }
  ],
  "summary": [
    "だけ mengikuti unsur yang ingin dibatasi. Dalam bahasa Indonesia, letakkan “hanya” atau “saja” dekat unsur itu.",
    "水[みず]だけ membatasi jenis minuman. 一杯[いっぱい]だけ membatasi jumlah gelas.",
    "Periksa cakupan waktu dan rincian yang masih perlu ditanyakan."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "今日[きょう]は水[みず]だけ飲[の]みました。",
      "translation": "Hari ini saya hanya minum air putih."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Letakkan だけ setelah unsur yang dibatasi",
      "pattern": "waktu yang dibicarakan + (jenis minuman + だけ) + predikat sopan lampau",
      "rows": [
        {
          "use": "Membatasi jenis minuman",
          "ja": "水[みず]だけ飲[の]みました。",
          "translation": "Saya hanya minum air putih."
        },
        {
          "use": "Membatasi jumlah air putih",
          "ja": "水[みず]を一杯[いっぱい]だけ飲[の]みました。",
          "translation": "Saya minum air putih hanya satu gelas."
        },
        {
          "use": "Membatasi jenis dengan pola objek Nだけを",
          "ja": "今日[きょう]は水[みず]だけを飲[の]みました。",
          "translation": "Hari ini saya hanya minum air putih."
        }
      ],
      "note": "Untuk objek dalam contoh ini, 水[みず]だけを飲[の]みました。 dan 水[みず]だけ飲[の]みました。 sama-sama alami. Pada bentuk dengan を, だけ membatasi 水[みず] dan を menandai objek.",
      "explanation": "N + だけ + predikat ／ jumlah + だけ + predikat"
    },
    "examples": {
      "heading": "Jenis minuman, pilihan belanja, dan jumlah gelas",
      "sentence": {
        "label": "Jawaban tentang minuman pagi",
        "ja": "今朝[けさ]はお茶[ちゃ]だけ飲[の]みました。",
        "translation": "Tadi pagi saya hanya minum teh."
      },
      "dialogue": {
        "label": "Menyebut barang yang akan dibeli",
        "turns": [
          {
            "ja": "A: 何[なに]を買[か]いますか。",
            "translation": "A: Apa yang akan kamu beli?"
          },
          {
            "ja": "B: 水[みず]だけを買[か]います。",
            "translation": "B: Saya hanya akan membeli air putih."
          }
        ],
        "note": "だけ mengikuti 水[みず]. Dalam rencana belanja di kios itu, Ren hanya akan membeli air putih. Kalimat ini menyampaikan rencana, jadi pembelian belum dilaporkan terjadi."
      },
      "reading": {
        "label": "Catatan minuman hari ini",
        "ja": "午前[ごぜん]はお茶[ちゃ]を二杯[にはい]飲[の]みました。午後[ごご]はジュースを一杯[いっぱい]だけ飲[の]みました。",
        "translation": "Pagi ini saya minum dua gelas teh. Setelah tengah hari saya minum jus hanya satu gelas."
      }
    },
    "usage": {
      "heading": "Pilih unsur sesuai pertanyaan",
      "steps": [
        "Perhatikan pertanyaannya. Untuk menjawab “minum apa saja?”, pilih jenis minuman. Untuk menjawab “berapa gelas?”, pilih jumlahnya.",
        "Tempelkan だけ tepat setelah unsur pilihanmu. 水[みず]だけ membatasi jenis, sedangkan 一杯[いっぱい]だけ membatasi jumlah.",
        "Coba ucapkan artinya dengan “hanya” atau “saja” di dekat unsur yang kamu batasi. Periksa pula informasi apa yang masih perlu ditanyakan."
      ],
      "borderlineTitle": "Saat petugas bertanya “berapa gelas?”",
      "borderline": "Petugas bertanya 水[みず]は何杯[なんばい]飲[の]みましたか。 Ani sempat menjawab 水[みず]だけ飲[の]みました。 Jawaban itu gramatikal dan menjelaskan jenis minuman. Jika Ani memang minum satu gelas, jawaban yang sesuai adalah 水[みず]を一杯[いっぱい]だけ飲[の]みました。 一杯[いっぱい]だけ menjawab pertanyaan jumlah dengan menyebut satu gelas air putih."
    },
    "comparison": {
      "heading": "Apa yang berubah ketika だけ ditambahkan?",
      "leftLabel": "Tanpa だけ",
      "rightLabel": "Dengan だけ",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "今日[きょう]は水[みず]を飲[の]みました。",
          "right": "今日[きょう]は水[みず]だけを飲[の]みました。"
        },
        {
          "aspect": "Arti",
          "left": "Hari ini saya minum air putih.",
          "right": "Hari ini saya hanya minum air putih."
        },
        {
          "aspect": "Yang dipahami petugas",
          "left": "Ani minum air putih. Bisa saja ia juga minum yang lain.",
          "right": "Dalam rentang hari ini yang sedang dibahas, air putih adalah satu-satunya jenis minuman yang Ani minum."
        }
      ],
      "mistakesHeading": "Posisi だけ dan perubahan fokus",
      "mistakes": [
        {
          "wrong": "今日[きょう]はだけ水[みず]を飲[の]みました。",
          "right": "今日[きょう]は水[みず]だけを飲[の]みました。",
          "reason": "Untuk membatasi jenis minuman, letakkan だけ tepat setelah 水[みず]. を menandai objek.",
          "label": "Tempatkan だけ setelah jenis minuman",
          "kind": "form"
        },
        {
          "wrong": "今日[きょう]は水[みず]だけ飲[の]みました。",
          "right": "今日[きょう]は水[みず]を一杯[いっぱい]だけ飲[の]みました。",
          "reason": "Kalimat pertama wajar ketika petugas menanyakan jenis minuman. Ketika ia menanyakan jumlah dan Ani tahu ia minum satu gelas, batasnya berpindah ke 一杯[いっぱい].",
          "label": "Alihkan fokus ke jumlah gelas",
          "context": "Petugas melanjutkan percakapan dengan menanyakan jumlah air putih yang sudah diminum Ani hari ini.",
          "kind": "alternative"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Cari kata tepat sebelum だけ. Cocokkan batasnya dengan pertanyaan atau informasi yang tersedia."
    },
    "summary": {
      "heading": "Ingat posisi だけ",
      "points": [
        "だけ mengikuti unsur yang ingin dibatasi. Dalam bahasa Indonesia, letakkan “hanya” atau “saja” dekat unsur itu.",
        "水[みず]だけ membatasi jenis minuman. 一杯[いっぱい]だけ membatasi jumlah gelas.",
        "Periksa cakupan waktu dan rincian yang masih perlu ditanyakan."
      ],
      "production": {
        "heading": "Laporkan jumlah minuman",
        "prompt": "Petugas bertanya berapa gelas air putih yang kamu minum setelah tengah hari. Kamu minum dua gelas saja. Tulis satu jawaban sopan dengan だけ yang menegaskan jumlah air putih yang kamu minum."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**今日[きょう]は** menetapkan waktu yang dibicarakan. **水[みず]だけ** membatasi jenis minuman pada air putih. **飲[の]みました** menyatakan tindakan minum yang sudah terjadi dengan bentuk sopan lampau.",
        "conclusion": "Petugas memahami bahwa sejak awal hari ini sampai saat ditanya, Ani sudah minum air putih dan belum minum jenis minuman lain.",
        "note": {
          "heading": "Berapa gelas?",
          "body": "Jumlah gelas dan makanan yang Ani makan masih perlu ditanyakan. Jawaban Ani hanya memberi tahu jenis minuman yang ia minum."
        }
      },
      "formation": {
        "intro": "Setelah mengetahui jenis minumannya, petugas menanyakan berapa gelas air putih yang sudah diminum Ani. 一杯[いっぱい] berarti “satu gelas” dalam situasi ini. 何杯[なんばい] berarti “berapa gelas”.",
        "parts": [
          {
            "form": "waktu yang dibicarakan",
            "label": "Kapan"
          },
          {
            "form": "jenis minuman + だけ",
            "label": "Apa yang dibatasi"
          },
          {
            "form": "predikat sopan lampau",
            "label": "Tindakan yang terjadi"
          }
        ],
        "worked": {
          "parts": [
            "今日[きょう]は",
            "水[みず]だけ",
            "飲[の]みました。"
          ],
          "translation": "Hari ini saya hanya minum air putih."
        },
        "rowsHeading": "Batas jenis dan batas jumlah",
        "typeNote": "Pada 水[みず]だけ, batasnya jenis minuman. Pada 一杯[いっぱい]だけ, batasnya jumlah air putih. Kalimat tentang jumlah itu sendiri masih memungkinkan adanya minuman lain. Predikat afirmatif 飲[の]みました menyatakan bahwa minum benar-benar terjadi.",
        "questionHeading": "Petugas menanyakan jumlah gelas",
        "turns": [
          {
            "label": "Petugas",
            "ja": "A: 水[みず]は何杯[なんばい]飲[の]みましたか。",
            "translation": "A: Berapa gelas air putih yang kamu minum?"
          },
          {
            "label": "Ani",
            "ja": "B: 水[みず]を一杯[いっぱい]だけ飲[の]みました。",
            "translation": "B: Saya minum air putih hanya satu gelas."
          }
        ],
        "noteHeading": "Pemakaian を pada objek"
      },
      "examples": {
        "intro": "Perhatikan unsur yang langsung diikuti だけ pada setiap situasi.",
        "sentenceContext": "Sebelum diperiksa, Nao ditanya apa yang ia minum tadi pagi. Ia menjawab petugas dengan sopan.",
        "dialogueContext": "Setelah menemani Emi ke klinik, Ren (B) hendak mampir ke kios. Emi (A) bertanya apa yang akan ia beli.",
        "readingContext": "Saat menunggu giliran di klinik, Miki menulis catatan singkat tentang minumannya.",
        "sentenceNote": "だけ mengikuti お茶[ちゃ]. Teh satu-satunya jenis minuman yang diminum Nao pagi itu. Jumlah tehnya masih terbuka.",
        "readingNote": "だけ mengikuti 一杯[いっぱい]. Batas satu gelas berlaku untuk jus setelah tengah hari. Catatan juga menyebut dua gelas teh pada pagi hari. Minuman lain setelah tengah hari masih mungkin."
      },
      "usage": {
        "intro": "Mulai dari informasi yang ingin diketahui lawan bicara.",
        "titles": [
          "Tentukan yang ingin dibatasi",
          "Letakkan だけ setelah unsur itu",
          "Baca ulang batasnya"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Membatasi waktu yang tersedia",
            "ja": "十分[じゅっぷん]だけ待[ま]ってください。",
            "translation": "Tolong tunggu sepuluh menit saja."
          },
          {
            "label": "Membatasi jumlah barang",
            "ja": "ノートを一冊[いっさつ]だけ買[か]いました。",
            "translation": "Saya hanya membeli satu buku catatan."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua kalimat sama-sama menyampaikan bahwa Ani minum air putih hari ini. Perbedaannya muncul ketika petugas ingin tahu apakah Ani juga minum jenis minuman lain."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G125-Q4",
            "heading": "Pilih jenis minuman yang dibatasi"
          },
          {
            "questionId": "G125-Q5",
            "heading": "Tafsirkan batas satu gelas"
          },
          {
            "questionId": "G125-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G125-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G125-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "午後[ごご]",
            "translation": "setelah tengah hari"
          },
          {
            "ja": "水[みず]",
            "translation": "air putih"
          },
          {
            "ja": "二杯[にはい]",
            "translation": "dua gelas"
          },
          {
            "ja": "飲[の]む",
            "translation": "minum"
          }
        ],
        "rubric": [
          "Waktu, minuman, dan jumlah sesuai fakta.",
          "だけ langsung mengikuti ungkapan jumlah.",
          "Predikat memakai bentuk afirmatif sopan lampau.",
          "Jawaban membatasi jumlah air putih menjadi dua gelas. Informasi tentang jenis minuman lain tetap terbuka."
        ],
        "writingHint": "Sebut waktunya, lalu tempatkan “dua gelas” tepat sebelum だけ. Gunakan verba minum dalam bentuk sopan lampau."
      }
    }
  }
};
