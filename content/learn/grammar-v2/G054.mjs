export default {
  "id": "G054",
  "heading": "Menanyakan harga dengan いくら",
  "definition": "Gunakan いくらですか untuk menanyakan harga barang dengan sopan.",
  "indonesianContrast": "“Topi ini harganya berapa?” meminta nominal untuk satu topi. いくら menyampaikan bagian “harganya berapa” dan か menandai pertanyaan dalam pola sopan Jepang.",
  "meaning": "Ani sudah tahu barang mana yang ia maksud. この帽子[ぼうし]は menetapkan topi yang ditunjuk sebagai topik. いくら meminta nominal harga, dan か pada ですか menandai pertanyaan dalam bentuk sopan.\n\nPegawai menjawab 千円[せんえん]です。 千円[せんえん] adalah nominal utuh yang memadukan angka seribu dan satuan yen. Itulah informasi yang belum Ani ketahui.",
  "visual": {
    "kind": "frame",
    "caption": "Baca pertanyaan Ani dari topi yang ditunjuk sampai penutup pertanyaan.",
    "items": [
      {
        "label": "Barang yang dibicarakan",
        "form": "この帽子[ぼうし]は",
        "description": "この帽子[ぼうし] menunjuk topi tertentu, dan は menandainya sebagai topik."
      },
      {
        "label": "Harga yang ingin diketahui",
        "form": "いくら",
        "description": "いくら menanyakan nominal harga."
      },
      {
        "label": "Penutup pertanyaan",
        "form": "ですか。",
        "description": "です menjaga ragam sopan dan か menandai pertanyaan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan barangnya. Jika ada beberapa barang, sebutkan nama barang yang kamu tunjuk, misalnya この帽子[ぼうし]は, agar pegawai tahu harga mana yang diminta.",
      "Periksa apakah rujukannya sudah jelas. Gunakan これ jika pegawai bisa melihat barang yang kamu tunjuk. Jika satu barang sudah menjadi topik bersama, いくらですか。 sudah cukup.",
      "Pilih informasi yang ingin kamu dapatkan. Pakai いくらですか saat nominal belum diketahui. Jika sudah menduga harganya, sebut nominal yang ingin kamu konfirmasi."
    ],
    "borderline": {
      "situation": "Pelanggan baru menunjuk satu topi, dan pegawai sudah melihatnya. Dalam situasi lain, ada satu topi dan satu kemeja dengan harga berbeda di meja.",
      "choice": "Pada situasi pertama, いくらですか。 sudah jelas. Pada situasi kedua, sebut barangnya atau tunjuk dengan jelas dan pakai これはいくらですか。",
      "reason": "Harga mengikuti rujukan barangnya. Jika yang ditunjuk adalah satu set yang dijual bersama, pertanyaan bisa meminta harga set. Jika harga tiap barang berbeda, pastikan pegawai tahu harga barang mana yang kamu perlukan."
    }
  },
  "comparison": {
    "title": "Meminta harga atau mengonfirmasi dugaan",
    "leftLabel": "Harga belum diketahui",
    "rightLabel": "Harga diduga seribu yen",
    "rows": [
      {
        "aspect": "Tujuan Ani",
        "left": "Meminta nominal harga topi.",
        "right": "Memastikan apakah dugaannya benar."
      },
      {
        "aspect": "Pertanyaan",
        "left": "この帽子[ぼうし]はいくらですか。",
        "right": "この帽子[ぼうし]は千円[せんえん]ですか。"
      },
      {
        "aspect": "Arti pertanyaan",
        "left": "Topi ini harganya berapa?",
        "right": "Apakah topi ini seribu yen?"
      },
      {
        "aspect": "Jawaban pegawai",
        "left": "千円[せんえん]です。",
        "right": "はい、千円[せんえん]です。"
      },
      {
        "aspect": "Arti jawaban",
        "left": "Seribu yen.",
        "right": "Iya, seribu yen."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Ken menunjuk payung di etalase. Labelnya menghadap ke dalam sehingga Ken tidak bisa membaca harganya. Ia bertanya kepada pegawai.",
      "ja": "この傘[かさ]はいくらですか。",
      "translation": "Payung ini harganya berapa?",
      "note": "この傘[かさ]は menetapkan payung yang ditunjuk sebagai topik. いくら meminta harga payung itu."
    },
    {
      "kind": "dialogue",
      "context": "Mei (A) mengangkat satu buku bekas dari rak. Pegawai (B) melihat buku yang ada di tangan Mei. Harga buku itu lima ratus yen.",
      "ja": "A: これはいくらですか。\nB: 五百円[ごひゃくえん]です。",
      "translation": "A: Yang ini harganya berapa?\nB: Lima ratus yen.",
      "note": "これ merujuk pada buku yang diangkat Mei. 五百円[ごひゃくえん] menyatakan harga buku itu, yaitu lima ratus yen."
    },
    {
      "kind": "reading",
      "context": "Pegawai baru memberi tahu Mio bahwa kemeja yang Mio pegang harganya dua ribu yen. Dalam pesan kepada temannya, Mio menyebut harga itu dan rencananya untuk membeli kemeja tersebut.",
      "ja": "このシャツは二千円[にせんえん]です。これを買[か]います。",
      "translation": "Kemeja ini harganya dua ribu yen. Saya akan membeli yang ini.",
      "note": "二千円[にせんえん] pada kalimat pertama menyebut harga satu kemeja. これ pada kalimat kedua merujuk pada kemeja yang sama."
    }
  ],
  "production": {
    "prompt": "Pelanggan menunjuk satu kemeja tanpa label harga. Kemeja itu harganya 500 yen. Tulis satu pertanyaan sopan yang menyebut kemeja itu, lalu satu jawaban pegawai yang memberikan harga. Gunakan A: untuk pelanggan dan B: untuk pegawai.",
    "given": [
      "このシャツ — kemeja ini",
      "円[えん] — yen"
    ],
    "rubric": [
      "Pertanyaan menyebut kemeja yang ditunjuk.",
      "いくら berada sebelum ですか.",
      "Jawaban menyebut harga 500 yen untuk satu kemeja dan memakai です.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "A: このシャツはいくらですか。\nB: 五百円[ごひゃくえん]です。",
    "translation": "A: Kemeja ini harganya berapa?\nB: Lima ratus yen.",
    "note": "このシャツは menetapkan kemeja itu sebagai topik. いくらですか meminta harga, dan 五百円[ごひゃくえん]です memberi nominal lima ratus yen."
  },
  "questions": [
    {
      "prompt": "Aya menunjuk sepasang kaus kaki. Ia belum tahu harga pasangan itu. Pilih pertanyaan sopan yang meminta nominal harganya.",
      "stem": "",
      "options": [
        "この靴下[くつした]はどこですか。",
        "この靴下[くつした]はいくらですか。",
        "この靴下[くつした]は千円[せんえん]ですか。",
        "この靴下[くつした]はいくつですか。"
      ],
      "answer": 1,
      "feedback": [
        "どこ menanyakan lokasi. Aya sudah menemukan barangnya dan ingin tahu harganya.",
        "Tepat. この靴下[くつした]は menunjukkan kaus kaki yang ditunjuk dan いくら meminta harga pasangan itu.",
        "千円[せんえん]ですか meminta konfirmasi atas dugaan seribu yen. Aya belum punya dugaan nominal.",
        "いくつ menanyakan jumlah. Aya meminta nominal harga, jadi gunakan いくら."
      ]
    },
    {
      "prompt": "Nao menduga harga satu pena adalah seratus yen. Harga sebenarnya lima ratus yen. Pilih ucapan pegawai yang meluruskan dugaan itu dan memberi nominal yang benar.",
      "stem": "このペンは百円[ひゃくえん]ですか。",
      "options": [
        "はい、百円[ひゃくえん]です。",
        "いいえ、千円[せんえん]です。",
        "いいえ、五百円[ごひゃくえん]です。",
        "いいえ、百円[ひゃくえん]ですか。"
      ],
      "answer": 2,
      "feedback": [
        "はい menyetujui dugaan Nao bahwa harganya seratus yen. Harga yang tercatat adalah lima ratus yen.",
        "いいえ menolak dugaan Nao, tetapi 千円[せんえん] berarti seribu yen.",
        "Tepat. いいえ menolak dugaan seratus yen dan 五百円[ごひゃくえん] memberi harga yang benar.",
        "ですか mengakhiri pertanyaan. Pegawai perlu memberi tahu harga yang benar, yaitu 五百円[ごひゃくえん]."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan harga topi di dekatmu.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "いくら",
        "この",
        "ですか",
        "帽子[ぼうし]は"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、この帽子[ぼうし]はいくらですか。",
        "この mengawali frasa benda di slot pertama sebelum 帽子[ぼうし]は.",
        "ですか menutup pertanyaan sopan di slot terakhir.",
        "帽子[ぼうし]は melengkapi topik barang di slot kedua."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menanyakan harga payung yang dipegang petugas toko.",
      "stem": "",
      "explanation": "Gunakan いくらですか untuk menanyakan harga secara sopan.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "すみません、その傘[かさ]は",
            "after": "。"
          }
        ],
        "cues": [
          "menanyakan harga · sopan"
        ],
        "accepted": [
          [
            "いくらですか"
          ]
        ],
        "sample": "すみません、その傘[かさ]はいくらですか。",
        "traps": [
          {
            "patterns": [
              "いくつですか"
            ],
            "feedback": "いくつ menanyakan jumlah benda, bukan harga. Untuk harga, gunakan いくらですか."
          },
          {
            "patterns": [
              "いくらです"
            ],
            "feedback": "Tambahkan か di akhir agar menjadi kalimat tanya sopan: いくらですか."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Petugas toko menunjukkan kemeja baru. Tanyakan harganya dengan sopan.",
      "stem": "",
      "explanation": "Tanyakan nominal harga dengan pola いくらですか.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "いらっしゃいませ。このシャツは新[あたら]しいですよ。"
          }
        ],
        "template": [
          {
            "before": "すみません、このシャツは",
            "after": "。"
          }
        ],
        "cues": [
          "menanyakan berapa harganya · sopan"
        ],
        "accepted": [
          [
            "いくらですか"
          ]
        ],
        "sample": "すみません、このシャツはいくらですか。",
        "traps": [
          {
            "patterns": [
              "いくつですか"
            ],
            "feedback": "いくつ dipakai untuk jumlah satuan. Untuk menanyakan harga, gunakan いくらですか."
          },
          {
            "patterns": [
              "いくらです",
              "何円[なんえん]です"
            ],
            "feedback": "Jangan lupa penanda tanya か di akhir: いくらですか."
          }
        ]
      }
    }
  ],
  "goal": "Menanyakan harga barang yang dirujuk dan memberi nominal harga dalam yen dengan sopan.",
  "situation": "Ani menunjuk satu topi di toko. Pegawai melihat topi yang ia tunjuk. Label harganya tidak terlihat, jadi Ani ingin tahu berapa harga topi itu.",
  "formationPattern": "barang + は + いくらですか",
  "formation": {
    "steps": [
      {
        "from": "この帽子[ぼうし]は・いくら・ですか",
        "to": "この帽子[ぼうし]はいくらですか。",
        "note": "Sebut topik barang, tambahkan いくら, lalu tutup dengan ですか."
      }
    ],
    "rows": [
      {
        "base": "この帽子[ぼうし]",
        "formed": "この帽子[ぼうし]はいくらですか。",
        "note": "Sebut barangnya saat menanyakan harga topi tertentu."
      },
      {
        "base": "これ",
        "formed": "これはいくらですか。",
        "note": "Gunakan これ jika barang yang ditunjuk bisa dikenali pegawai."
      },
      {
        "base": "千円[せんえん]",
        "formed": "千円[せんえん]です。",
        "note": "Tambahkan です pada nominal untuk menjawab dengan sopan."
      }
    ],
    "note": "Gunakan pola angka + 円[えん] + です untuk menjawab. Pada contoh Ani, 千円[せんえん] dibaca sebagai satu nominal yang mencakup angka seribu dan satuan yen."
  },
  "mistakes": [
    {
      "wrong": "この帽子[ぼうし]はですかいくら。",
      "right": "この帽子[ぼうし]はいくらですか。",
      "reason": "Ani tetap menanyakan harga topi yang sama. Letakkan いくら setelah この帽子[ぼうし]は, lalu tutup dengan ですか。",
      "kind": "form"
    }
  ],
  "summary": [
    "Gunakan いくらですか untuk meminta nominal harga yang belum diketahui.",
    "Sebutkan barang atau gunakan これ jika kamu menunjuknya. Rujukan boleh tersirat jika sudah jelas bagi kedua orang.",
    "Jawab dengan nominal yang mencakup angka dan satuan yen. Gunakan nominal itu dalam pertanyaan jika kamu ingin mengonfirmasi dugaan."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "この帽子[ぼうし]はいくらですか。",
      "translation": "Topi ini harganya berapa?"
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Letakkan いくら sebelum ですか",
      "pattern": "barang + は + いくらですか",
      "rows": [
        {
          "use": "Nama barang disebut. Ani menunjuk topi dan menyebutnya.",
          "ja": "この帽子[ぼうし]はいくらですか。",
          "translation": "Topi ini harganya berapa?"
        },
        {
          "use": "Barang ditunjuk dengan jelas. Pegawai bisa melihat benda yang dirujuk.",
          "ja": "これはいくらですか。",
          "translation": "Yang ini harganya berapa?"
        },
        {
          "use": "Rujukannya sudah jelas. Pelanggan dan pegawai hanya sedang membahas satu barang.",
          "ja": "いくらですか。",
          "translation": "Harganya berapa?"
        }
      ],
      "note": "Gunakan pola angka + 円[えん] + です untuk menjawab. Pada contoh Ani, 千円[せんえん] dibaca sebagai satu nominal yang mencakup angka seribu dan satuan yen."
    },
    "examples": {
      "heading": "Harga dalam tiga situasi belanja",
      "sentence": {
        "label": "Harga payung tanpa label yang terlihat",
        "ja": "この傘[かさ]はいくらですか。",
        "translation": "Payung ini harganya berapa?"
      },
      "dialogue": {
        "label": "Harga buku yang ditunjuk",
        "turns": [
          {
            "ja": "A: これはいくらですか。",
            "translation": "A: Yang ini harganya berapa?"
          },
          {
            "ja": "B: 五百円[ごひゃくえん]です。",
            "translation": "B: Lima ratus yen."
          }
        ],
        "note": "これ merujuk pada buku yang diangkat Mei. 五百円[ごひゃくえん] menyatakan harga buku itu, yaitu lima ratus yen."
      },
      "reading": {
        "label": "Pesan tentang harga kemeja",
        "ja": "このシャツは二千円[にせんえん]です。これを買[か]います。",
        "translation": "Kemeja ini harganya dua ribu yen. Saya akan membeli yang ini."
      }
    },
    "usage": {
      "heading": "Perjelas barang sebelum bertanya",
      "steps": [
        "Tentukan barangnya. Jika ada beberapa barang, sebutkan nama barang yang kamu tunjuk, misalnya この帽子[ぼうし]は, agar pegawai tahu harga mana yang diminta.",
        "Periksa apakah rujukannya sudah jelas. Gunakan これ jika pegawai bisa melihat barang yang kamu tunjuk. Jika satu barang sudah menjadi topik bersama, いくらですか。 sudah cukup.",
        "Pilih informasi yang ingin kamu dapatkan. Pakai いくらですか saat nominal belum diketahui. Jika sudah menduga harganya, sebut nominal yang ingin kamu konfirmasi."
      ],
      "borderlineTitle": "Ketika ada dua barang di meja",
      "borderline": "Pelanggan baru menunjuk satu topi, dan pegawai sudah melihatnya. Dalam situasi lain, ada satu topi dan satu kemeja dengan harga berbeda di meja. Pada situasi pertama, いくらですか。 sudah jelas. Pada situasi kedua, sebut barangnya atau tunjuk dengan jelas dan pakai これはいくらですか。 Harga mengikuti rujukan barangnya. Jika yang ditunjuk adalah satu set yang dijual bersama, pertanyaan bisa meminta harga set. Jika harga tiap barang berbeda, pastikan pegawai tahu harga barang mana yang kamu perlukan."
    },
    "comparison": {
      "heading": "Meminta harga atau mengonfirmasi dugaan",
      "leftLabel": "Harga belum diketahui",
      "rightLabel": "Harga diduga seribu yen",
      "rows": [
        {
          "aspect": "Tujuan Ani",
          "left": "Meminta nominal harga topi.",
          "right": "Memastikan apakah dugaannya benar."
        },
        {
          "aspect": "Pertanyaan",
          "left": "この帽子[ぼうし]はいくらですか。",
          "right": "この帽子[ぼうし]は千円[せんえん]ですか。"
        },
        {
          "aspect": "Arti pertanyaan",
          "left": "Topi ini harganya berapa?",
          "right": "Apakah topi ini seribu yen?"
        },
        {
          "aspect": "Jawaban pegawai",
          "left": "千円[せんえん]です。",
          "right": "はい、千円[せんえん]です。"
        },
        {
          "aspect": "Arti jawaban",
          "left": "Seribu yen.",
          "right": "Iya, seribu yen."
        }
      ],
      "mistakesHeading": "Sesuaikan tujuan dan urutan kata",
      "mistakes": [
        {
          "wrong": "この帽子[ぼうし]はいくらですか。",
          "right": "この帽子[ぼうし]は千円[せんえん]ですか。",
          "reason": "Pertanyaan pertama wajar jika Ani membutuhkan nominal. Jika ia sudah menduga seribu yen dan ingin mengeceknya, pertanyaan kedua menyebut angka yang perlu dikonfirmasi.",
          "label": "Saat Ani sudah punya dugaan",
          "context": "Teman Ani menduga harga topi itu seribu yen. Ani ingin memeriksa dugaan itu kepada pegawai.",
          "kind": "alternative"
        },
        {
          "wrong": "この帽子[ぼうし]はですかいくら。",
          "right": "この帽子[ぼうし]はいくらですか。",
          "reason": "Ani tetap menanyakan harga topi yang sama. Letakkan いくら setelah この帽子[ぼうし]は, lalu tutup dengan ですか。",
          "label": "Susun kata tanya sebelum ですか",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan barang yang dirujuk, harga yang diketahui, dan informasi yang diminta."
    },
    "summary": {
      "heading": "Tanya harga dan jawab dengan nominal",
      "points": [
        "Gunakan いくらですか untuk meminta nominal harga yang belum diketahui.",
        "Sebutkan barang atau gunakan これ jika kamu menunjuknya. Rujukan boleh tersirat jika sudah jelas bagi kedua orang.",
        "Jawab dengan nominal yang mencakup angka dan satuan yen. Gunakan nominal itu dalam pertanyaan jika kamu ingin mengonfirmasi dugaan."
      ],
      "production": {
        "heading": "Tanya dan jawab harga kemeja",
        "prompt": "Pelanggan menunjuk satu kemeja tanpa label harga. Kemeja itu harganya 500 yen. Tulis satu pertanyaan sopan yang menyebut kemeja itu, lalu satu jawaban pegawai yang memberikan harga. Gunakan A: untuk pelanggan dan B: untuk pegawai."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**この帽子[ぼうし]は** menjadikan topi yang ditunjuk sebagai topik. **いくら** menanyakan nominal harga. Pada **ですか**, です menjaga ragam tutur sopan dan か menandai pertanyaan.",
        "conclusion": "Pegawai menjawab 千円[せんえん]です。 Bagian 千円[せんえん] menyebut “seribu yen” dan mengisi informasi harga yang Ani tanyakan.",
        "note": {
          "heading": "Barangnya sudah jelas, harganya belum",
          "body": "Ani menunjuk satu topi. Pegawai dapat langsung menyebut harga topi itu. Dalam nominal 千円[せんえん], angka seribu dan satuan yen dibaca bersama."
        }
      },
      "formation": {
        "intro": "Jika perlu menyebut barangnya, letakkan は setelah nama atau penunjuk barang. Letakkan いくら sebelum ですか. Ani memakai この帽子[ぼうし]は karena ia menunjuk satu topi dan menyebut nama barangnya.",
        "parts": [
          {
            "form": "barang + は",
            "label": "Topik pertanyaan"
          },
          {
            "form": "いくら",
            "label": "Nominal yang ingin diketahui"
          },
          {
            "form": "ですか",
            "label": "Penutup pertanyaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "この帽子[ぼうし]は",
            "いくら",
            "ですか。"
          ],
          "translation": "Topi ini harganya berapa?"
        },
        "rowsHeading": "Sesuaikan pertanyaan dengan rujukan barang",
        "typeNote": "Pada contoh Ani, いくら berada setelah topik dan tepat sebelum ですか. Jika barang sudah jelas dan topiknya tidak diucapkan, いくら langsung membuka pertanyaan.",
        "questionHeading": "Ani mendengar harga topinya",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: この帽子[ぼうし]はいくらですか。",
            "translation": "A: Topi ini harganya berapa?"
          },
          {
            "label": "Pegawai toko",
            "ja": "B: 千円[せんえん]です。",
            "translation": "B: Seribu yen."
          }
        ],
        "noteHeading": "Jawab dengan angka dan satuan yen"
      },
      "examples": {
        "intro": "Perhatikan barang yang dirujuk dan apakah harga sudah disebut.",
        "sentenceContext": "Ken menunjuk payung di etalase. Labelnya menghadap ke dalam sehingga Ken tidak bisa membaca harganya. Ia bertanya kepada pegawai.",
        "dialogueContext": "Mei (A) mengangkat satu buku bekas dari rak. Pegawai (B) melihat buku yang ada di tangan Mei. Harga buku itu lima ratus yen.",
        "readingContext": "Pegawai baru memberi tahu Mio bahwa kemeja yang Mio pegang harganya dua ribu yen. Dalam pesan kepada temannya, Mio menyebut harga itu dan rencananya untuk membeli kemeja tersebut.",
        "sentenceNote": "この傘[かさ]は menetapkan payung yang ditunjuk sebagai topik. いくら meminta harga payung itu.",
        "readingNote": "二千円[にせんえん] pada kalimat pertama menyebut harga satu kemeja. これ pada kalimat kedua merujuk pada kemeja yang sama."
      },
      "usage": {
        "intro": "Perhatikan apa yang ditunjuk dan apa yang sudah dibicarakan bersama.",
        "titles": [
          "Tentukan barang yang ditanya",
          "Pastikan pegawai melihat rujukannya",
          "Tentukan apakah kamu perlu harga atau konfirmasi"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Menanyakan harga tiket",
            "ja": "この切符[きっぷ]はいくらですか。",
            "translation": "Tiket ini berapa harganya?"
          },
          {
            "label": "Menanyakan harga buah",
            "ja": "りんごは一[ひと]ついくらですか。",
            "translation": "Apel satunya berapa?"
          }
        ]
      },
      "comparison": {
        "intro": "Harga topi yang ditunjuk Ani adalah seribu yen. Pada percakapan pertama, Ani belum tahu harganya. Pada percakapan kedua, Ani menduga harganya seribu yen dan ingin memastikan kepada pegawai."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G054-Q4",
            "heading": "Tanya harga kaus kaki"
          },
          {
            "questionId": "G054-Q5",
            "heading": "Tanggapi dugaan harga pena"
          },
          {
            "questionId": "G054-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G054-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G054-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "このシャツ",
            "translation": "kemeja ini"
          },
          {
            "ja": "円[えん]",
            "translation": "yen"
          }
        ],
        "rubric": [
          "Pertanyaan menyebut kemeja yang ditunjuk.",
          "いくら berada sebelum ですか.",
          "Jawaban menyebut harga 500 yen untuk satu kemeja dan memakai です.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Sebut barangnya pada giliran pelanggan. Pakai harga yang diberikan pada giliran pegawai."
      }
    }
  }
};
