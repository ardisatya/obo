export default {
  "id": "G055",
  "heading": "Memesan barang dan menyebut jumlahnya",
  "definition": "Di kios buah, kamu menunjuk baki apel di dekatmu. Ada beberapa apel sejenis di baki itu, dan penjaga kios melihat baki yang kamu tunjuk. Kamu hanya ingin membeli satu apel.",
  "indonesianContrast": "Dalam “Saya mau yang ini, satu, ya”, arah tunjukan memilih barang dan kata “satu” menyatakan jumlah. Dalam pola Jepang, jumlah muncul setelah これを.",
  "goal": "Meminta barang yang sudah dipilih dalam jumlah tertentu dan memakai bacaan pencacah yang sesuai.",
  "situation": "Di kios buah, kamu menunjuk baki apel di dekatmu. Ada beberapa apel sejenis di baki itu, dan penjaga kios melihat baki yang kamu tunjuk. Kamu hanya ingin membeli satu apel.",
  "meaning": "Di kios buah, kamu menunjuk baki apel di dekatmu. Ada beberapa apel sejenis di baki itu, dan penjaga kios melihat baki yang kamu tunjuk. Kamu hanya ingin membeli satu apel.\n\nこれを一[ひと]つください。\nSaya mau yang ini, satu, ya.\n\nGerakan menunjuk menunjukkan pilihanmu. Ucapanmu memberi tahu jumlahnya. Kalau kamu menunjuk baki yang sama dan mengganti jumlahnya, penjaga tetap mengambil apel dari baki itu.\n\nこれをください。 juga bisa dipakai untuk meminta barang yang ditunjuk. Jika jumlah perlu dipastikan, sebutkan langsung. Dalam contoh ini, 一[ひと]つ memberi tahu penjaga bahwa kamu ingin satu apel.",
  "visual": {
    "kind": "position",
    "caption": "Tunjuk baki apel yang sama, lalu ubah jumlahnya sesuai pesanan.",
    "items": [
      {
        "label": "Satu apel",
        "form": "一[ひと]つ",
        "description": "Bacaan utuhnya ひとつ. Penjaga menyiapkan satu apel dari baki yang ditunjuk."
      },
      {
        "label": "Dua apel",
        "form": "二[ふた]つ",
        "description": "Bacaan utuhnya ふたつ. Penjaga menyiapkan dua apel dari jenis yang sama."
      }
    ]
  },
  "meaningPage": {
    "layout": "demonstratives",
    "example": {
      "ja": "これを一[ひと]つください。",
      "translation": "Saya mau yang ini, satu, ya."
    }
  },
  "formationPattern": "これ + を + jumlah dengan 〜つ + ください",
  "formation": {
    "steps": [
      {
        "from": "Barang",
        "to": "これ",
        "note": "Tunjuk jenis barang yang bisa dikenali penjaga."
      },
      {
        "from": "Penanda objek",
        "to": "を",
        "note": "Tandai barang yang diminta."
      },
      {
        "from": "Jumlah",
        "to": "一[ひと]つ",
        "note": "Sebut jumlah satu unit dengan bacaan ひとつ."
      },
      {
        "from": "Permintaan",
        "to": "ください",
        "note": "Sampaikan permintaan dengan sopan."
      }
    ],
    "rows": [
      {
        "base": "一[ひと]つ",
        "formed": "これを一[ひと]つください。",
        "note": "Saya mau yang ini, satu, ya."
      },
      {
        "base": "二[ふた]つ",
        "formed": "これを二[ふた]つください。",
        "note": "Saya mau yang ini, dua, ya."
      },
      {
        "base": "三[みっ]つ",
        "formed": "これを三[みっ]つください。",
        "note": "Saya mau yang ini, tiga, ya."
      }
    ],
    "note": "Empat slot contohnya これ, を, 一[ひと]つ, dan ください. Kalimat utuhnya これを一[ひと]つください。 Bacaan jumlahnya dipelajari utuh, yaitu ひとつ, ふたつ, dan みっつ."
  },
  "mistakes": [
    {
      "wrong": "パンをさんつください。",
      "right": "パンを三[みっ]つください。",
      "reason": "Barang dan jumlahnya tetap tiga roti. Bacaan untuk tiga unit dengan 〜つ adalah みっつ.",
      "kind": "form"
    }
  ],
  "examples": [
    {
      "kind": "sentence",
      "context": "Di kios buah, kamu tahu kios itu menjual satu jenis apel. Penjaga ada di depanmu dan kamu ingin membeli dua buah. Kamu menyebut nama buahnya.",
      "ja": "りんごを二[ふた]つください。",
      "translation": "Saya mau dua apel, ya.",
      "note": "りんご menyebut barang secara langsung. Penjaga tahu barang yang dimaksud dari ucapanmu, sehingga kamu bisa memesan tanpa menunjuk."
    },
    {
      "kind": "dialogue",
      "context": "A menunjuk baki berisi beberapa potong kue sejenis di dekatnya. B, pegawai toko, melihat baki yang dimaksud. A ingin tiga potong. B mendengar permintaan pertama dan menanyakan jumlahnya.",
      "ja": "A: これをください。\nB: いくつですか。\nA: 三[みっ]つください。",
      "translation": "A: Saya mau yang ini, ya.\nB: Berapa potong?\nA: Tiga potong, ya.",
      "note": "B sudah tahu kue mana yang dipilih A. Setelah B menanyakan jumlah, 三[みっ]つください。 cukup untuk melengkapi pesanan karena keduanya masih membicarakan kue yang sama."
    },
    {
      "kind": "reading",
      "context": "Di kios buah ada apel dan jeruk mandarin. Seorang pelanggan memesan satu apel untuk bekal dan tiga jeruk mandarin untuk dibawa pulang. Ia menyampaikan dua permintaan berturut-turut kepada penjaga.",
      "ja": "りんごを一[ひと]つください。みかんを三[みっ]つください。",
      "translation": "Saya mau satu apel, ya. Saya juga mau tiga jeruk mandarin.",
      "note": "一[ひと]つ menghitung apel pada kalimat pertama. 三[みっ]つ menghitung jeruk mandarin pada kalimat kedua. Setiap kalimat memberi penjaga barang dan jumlah untuk satu bagian pesanan."
    }
  ],
  "decisions": {
    "steps": [
      "Buat acuan barang jelas. Pakai これ ketika penjaga dapat melihat barang atau baki yang kamu tunjuk. Kalau lebih mudah menyebut nama barangnya, sebutkan namanya sebelum を.",
      "Sebut jumlah dalam bentuk utuh. Pilih ひとつ, ふたつ, atau みっつ sesuai pesanan. Dalam pola lengkap ini, letakkan jumlah setelah を dan langsung ikuti dengan ください.",
      "Perjelas pesanan bila perlu. Jika jenisnya sudah disepakati, kamu bisa menyebut jumlah saja. Jika belum, sebut atau tunjuk barangnya sebelum memberi jumlah."
    ],
    "borderline": {
      "situation": "Dua varian di meja",
      "choice": "Toko roti menjual roti polos dan roti isi di baki yang berbeda. Kamu ingin dua roti isi. Kalau kamu dan penjaga sudah menyepakati bahwa pesanannya roti isi, 二[ふた]つください。 cukup. Kalau jenis rotinya belum jelas, tunjuk baki roti isi dan ucapkan これを二[ふた]つください。 Dalam percakapan, これ、二[ふた]つください。 juga wajar jika penjaga melihat pilihanmu. Pakai を saat berlatih menyusun bentuk lengkap.",
      "reason": "Perjelas pesanan bila perlu. Jika jenisnya sudah disepakati, kamu bisa menyebut jumlah saja. Jika belum, sebut atau tunjuk barangnya sebelum memberi jumlah."
    }
  },
  "comparison": {
    "title": "Apa yang penjaga ketahui dari pesananmu?",
    "leftLabel": "これをください。",
    "rightLabel": "これを一[ひと]つください。",
    "rows": [
      {
        "aspect": "Barang yang dipilih",
        "left": "Apel dari baki yang ditunjuk.",
        "right": "Apel dari baki yang ditunjuk."
      },
      {
        "aspect": "Jumlah yang diucapkan",
        "left": "Jumlah belum disebut. Penjaga bisa memahaminya jika konteks sudah jelas, atau menanyakannya jika perlu.",
        "right": "Satu apel disebut secara langsung."
      },
      {
        "aspect": "Terjemahan",
        "left": "Saya mau yang ini, ya.",
        "right": "Saya mau yang ini, satu, ya."
      }
    ]
  },
  "summary": [
    "Setelah barang dipilih, sebut jumlahnya agar penjaga tahu berapa unit yang perlu disiapkan.",
    "Baca 一[ひと]つ, 二[ふた]つ, dan 三[みっ]つ sebagai ひとつ, ふたつ, dan みっつ.",
    "Contoh pengingat\nこれを一[ひと]つください。\nSaya mau yang ini, satu, ya."
  ],
  "production": {
    "prompt": "Di kios buah ada baki apel hijau dan baki jeruk mandarin. Kamu menunjuk baki jeruk mandarin di dekatmu, dan penjaga melihatnya. Kamu ingin membeli **tiga jeruk mandarin** dari baki itu.\n\nTulis satu ucapan permintaan lengkap memakai これを, jumlah dengan pencacah 〜つ, dan ください.\n\n**Periksa tulisanmu.** Apakah これ merujuk pada baki yang kamu tunjuk? Saat dibaca utuh, apakah jumlahnya tiga? Apakah jumlah terletak setelah を dan diikuti ください?",
    "given": [
      "Ada baki apel hijau dan baki jeruk mandarin. Penjaga melihat baki yang ditunjuk."
    ],
    "rubric": [
      "これを merujuk pada jeruk mandarin yang ditunjuk.",
      "Jumlah memakai 三[みっ]つ dan dibaca みっつ.",
      "Ucapan diakhiri dengan ください."
    ],
    "sample": "これを三[みっ]つください。",
    "translation": "Saya mau yang ini, tiga, ya.",
    "note": "これ merujuk pada baki jeruk mandarin. 三[みっ]つ menyatakan tiga buah dan muncul sesudah を."
  },
  "questions": [
    {
      "prompt": "Di etalase ada roti polos dan jeruk mandarin pada baki terpisah. Kamu menunjuk baki roti polos di dekatmu. Penjaga melihat baki yang ditunjuk. Kamu ingin memesan dua roti polos. Pilih ucapanmu.",
      "stem": "",
      "options": [
        "これを一[ひと]つください。",
        "みかんを二[ふた]つください。",
        "これはいくらですか。",
        "これを二[ふた]つください。"
      ],
      "answer": 3,
      "feedback": [
        "これ menunjuk roti yang kamu pilih. 一[ひと]つ akan membuat penjaga menyiapkan satu roti.",
        "二[ふた]つ sesuai dengan jumlah pesanan. みかん menyebut jeruk mandarin, sehingga penjaga akan menyiapkan buah.",
        "Ini menanyakan harga roti yang ditunjuk. Penjaga belum menerima pesanan dua roti dari pertanyaan itu.",
        "これ merujuk pada roti polos di baki yang ditunjuk dan 二[ふた]つ menyebut jumlah dua."
      ]
    },
    {
      "prompt": "Pelanggan menunjuk baki berisi beberapa apel sejenis di dekatnya. Penjaga melihat baki itu. Pelanggan ingin membeli tiga apel, tetapi hanya mengucapkan kalimat berikut. Dari ucapan dan gerakan menunjuk itu, apa yang sudah diketahui penjaga?",
      "stem": "これをください。",
      "options": [
        "Pelanggan meminta satu apel karena hanya menunjuk satu baki.",
        "Pelanggan meminta apel dari baki yang ditunjuk. Jumlahnya belum disebut.",
        "Pelanggan sudah meminta tiga apel secara lisan.",
        "Pelanggan ingin mengetahui harga apel di baki itu."
      ],
      "answer": 1,
      "feedback": [
        "Satu baki menunjukkan pilihan barang. Dari baki itu, pelanggan bisa meminta satu apel atau beberapa apel.",
        "Penjaga bisa mengenali barang dari arah tunjukan. Kalau belum tahu jumlahnya dari konteks, penjaga dapat menanyakannya.",
        "Tiga adalah jumlah yang diinginkan pelanggan. Ucapannya belum memuat 三[みっ]つ atau penanda jumlah lain.",
        "ください menyampaikan permintaan untuk mendapatkan apel. Pertanyaan seperti これはいくらですか。 akan meminta informasi harga."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menunjuk barang di dekatmu dan meminta dua buah.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        0,
        3,
        2
      ],
      "options": [
        "を",
        "これ",
        "ください",
        "二[ふた]つ"
      ],
      "answer": 3,
      "feedback": [
        "を menandai objek これ di slot kedua sebelum jumlah.",
        "これ menempati slot pertama untuk menunjuk barang di dekatmu.",
        "ください menutup permintaan sopan di slot terakhir.",
        "Tepat. Urutannya すみません、これを二[ふた]つください。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Kamu menunjuk nampan apel tepat di depanmu. Lengkapi kalimat untuk meminta tiga buah.",
      "stem": "",
      "explanation": "Letakkan jumlah 三[みっ]つ setelah これを, lalu tutup dengan ください: これを三[みっ]つください.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "すみません、",
            "after": "。"
          }
        ],
        "cues": [
          "minta ini (これ) tiga buah (三[みっ]つ)"
        ],
        "accepted": [
          [
            "これを三[みっ]つください"
          ],
          [
            "これをみっつください"
          ],
          [
            "これを三[みっ]つ下[くだ]さい"
          ]
        ],
        "sample": "すみません、これを三[みっ]つください。",
        "traps": [
          {
            "patterns": [
              "これを三[さん]ください",
              "これをさんください"
            ],
            "feedback": "Untuk menghitung jumlah benda umum, gunakan 三[みっ]つ bukan angka polos 三[さん]: これを三[みっ]つください."
          },
          {
            "patterns": [
              "これを三[みっ]つをください",
              "これをみっつをください"
            ],
            "feedback": "Partikel を cukup diletakkan setelah これ saja, tidak diulang setelah 三[みっ]つ: これを三[みっ]つください."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Penjaga toko merekomendasikan jeruk mandarin di dekatnya. Minta satu buah dengan sopan.",
      "stem": "",
      "explanation": "Gunakan それを一[ひと]つください untuk menunjuk barang di dekat penjual dan meminta satu buah.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "このみかんはおいしいですよ。"
          }
        ],
        "template": [
          {
            "before": "じゃあ、",
            "after": "。"
          }
        ],
        "cues": [
          "minta itu (それ) satu buah (一[ひと]つ)"
        ],
        "accepted": [
          [
            "それを一[ひと]つください"
          ],
          [
            "それをひとつください"
          ],
          [
            "これを一[ひと]つください"
          ],
          [
            "これをひとつください"
          ]
        ],
        "sample": "じゃあ、それを一[ひと]つください。",
        "traps": [
          {
            "patterns": [
              "それを一[いち]ください",
              "それをいちください"
            ],
            "feedback": "Untuk “satu buah”, pakai 一[ひと]つ bukan angka polos 一[いち]: それを一[ひと]つください."
          },
          {
            "patterns": [
              "それを一[ひと]つをください",
              "それをひとつをください"
            ],
            "feedback": "Tidak perlu menambahkan を lagi setelah 一[ひと]つ: それを一[ひと]つください."
          }
        ]
      }
    }
  ],
  "demonstrativePages": {
    "formation": {
      "heading": "Susun barang, jumlah, dan permintaan",
      "pattern": "これ + を + jumlah dengan 〜つ + ください",
      "rows": [
        {
          "use": "一[ひと]つ",
          "ja": "これを一[ひと]つください。",
          "translation": "Saya mau yang ini, satu, ya."
        },
        {
          "use": "二[ふた]つ",
          "ja": "これを二[ふた]つください。",
          "translation": "Saya mau yang ini, dua, ya."
        },
        {
          "use": "三[みっ]つ",
          "ja": "これを三[みっ]つください。",
          "translation": "Saya mau yang ini, tiga, ya."
        }
      ],
      "explanation": "Empat slot contohnya これ, を, 一[ひと]つ, dan ください. Kalimat utuhnya これを一[ひと]つください。 Bacaan jumlahnya dipelajari utuh, yaitu ひとつ, ふたつ, dan みっつ.",
      "note": "B mengulang jenis barang dan jumlahnya untuk memastikan pesanan. Ingat pencacah umum 〜つ hanya dipakai untuk angka 1 sampai 9 dengan bacaan khusus (seperti ふたつ untuk dua), dan letakkan jumlah setelah partikel を."
    },
    "examples": {
      "heading": "Melihat bentuknya dalam konteks",
      "sentence": {
        "label": "Dua apel di kios buah",
        "ja": "りんごを二[ふた]つください。",
        "translation": "Saya mau dua apel, ya."
      },
      "dialogue": {
        "label": "Berapa potong kue?",
        "turns": [
          {
            "ja": "A: これをください。",
            "translation": "Saya mau yang ini, ya."
          },
          {
            "ja": "B: いくつですか。",
            "translation": "Berapa potong?"
          },
          {
            "ja": "A: 三[みっ]つください。",
            "translation": "Tiga potong, ya."
          }
        ],
        "note": "B sudah tahu kue mana yang dipilih A. Setelah B menanyakan jumlah, 三[みっ]つください。 cukup untuk melengkapi pesanan karena keduanya masih membicarakan kue yang sama."
      },
      "reading": {
        "label": "Dua pesanan dari baki berbeda",
        "ja": "りんごを一[ひと]つください。みかんを三[みっ]つください。",
        "translation": "Saya mau satu apel, ya. Saya juga mau tiga jeruk mandarin."
      }
    },
    "usage": {
      "heading": "Memilih bentuk sesuai situasi",
      "steps": [
        "Pakai これ jika penjaga melihat barang yang kamu tunjuk, atau sebut nama barangnya sebelum を.",
        "Pilih ひとつ, ふたつ, atau みっつ. Dalam pola lengkap, letakkan jumlah setelah を dan sebelum ください.",
        "Jika jenis barang sudah disepakati, kamu bisa meminta jumlahnya saja. Jika belum, sebut atau tunjuk barangnya terlebih dahulu."
      ],
      "borderlineTitle": "Dua varian di meja",
      "borderline": "Toko roti menjual roti polos dan roti isi di baki yang berbeda. Kamu ingin dua roti isi. Kalau kamu dan penjaga sudah menyepakati bahwa pesanannya roti isi, 二[ふた]つください。 cukup. Kalau jenis rotinya belum jelas, tunjuk baki roti isi dan ucapkan これを二[ふた]つください。 Dalam percakapan, これ、二[ふた]つください。 juga wajar jika penjaga melihat pilihanmu. Pakai を saat berlatih menyusun bentuk lengkap."
    },
    "comparison": {
      "heading": "Apa yang penjaga ketahui dari pesananmu?",
      "leftLabel": "これをください。",
      "rightLabel": "これを一[ひと]つください。",
      "rows": [
        {
          "aspect": "Barang yang dipilih",
          "left": "Apel dari baki yang ditunjuk.",
          "right": "Apel dari baki yang ditunjuk."
        },
        {
          "aspect": "Jumlah yang diucapkan",
          "left": "Jumlah belum disebut. Penjaga bisa memahaminya jika konteks sudah jelas, atau menanyakannya jika perlu.",
          "right": "Satu apel disebut secara langsung."
        },
        {
          "aspect": "Terjemahan",
          "left": "Saya mau yang ini, ya.",
          "right": "Saya mau yang ini, satu, ya."
        }
      ],
      "note": "A menunjuk baki apel yang sama. これを二[ふた]つください。 juga gramatikal dan memesan dua buah. Jika A ingin satu buah, ia memilih 一[ひと]つ.",
      "mistakesHeading": "Perbaiki susunannya",
      "mistakes": [
        {
          "wrong": "パンをさんつください。",
          "right": "パンを三[みっ]つください。",
          "reason": "Barang dan jumlahnya tetap tiga roti. Bacaan untuk tiga unit dengan 〜つ adalah みっつ."
        }
      ]
    },
    "practice": {
      "heading": "Latihan dalam konteks",
      "intro": "Baca situasinya, lalu pilih ucapan atau penjelasan yang sesuai dengan maksud penutur."
    },
    "summary": {
      "heading": "Ringkasan dan latihan menulis",
      "points": [
        "Setelah barang dipilih, sebut jumlahnya agar penjaga tahu berapa unit yang perlu disiapkan.",
        "Baca 一[ひと]つ, 二[ふた]つ, dan 三[みっ]つ sebagai ひとつ, ふたつ, dan みっつ.",
        "Dalam permintaan lengkap, letakkan jumlah setelah を dan sebelum ください."
      ],
      "production": {
        "heading": "Tulis satu pesanan",
        "prompt": "Di kios buah ada baki apel hijau dan baki jeruk mandarin. Kamu menunjuk baki jeruk mandarin di dekatmu, dan penjaga melihatnya. Kamu ingin membeli **tiga jeruk mandarin** dari baki itu.\n\nTulis satu ucapan permintaan lengkap memakai これを, jumlah dengan pencacah 〜つ, dan ください.\n\n**Periksa tulisanmu.** Apakah これ merujuk pada baki yang kamu tunjuk? Saat dibaca utuh, apakah jumlahnya tiga? Apakah jumlah terletak setelah を dan diikuti ください?"
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "これを一[ひと]つください。",
          "translation": "Saya mau yang ini, satu, ya."
        },
        "explanation": "これを menunjuk langsung barang yang kamu pilih di etalase tanpa harus mengulang nama barangnya. 一[ひと]つ memberi tahu penjaga jumlah satu buah, lalu ください menutup permintaan dengan sopan saat berbelanja.",
        "conclusion": "Barang yang ditunjuk bisa tetap sama walaupun jumlah yang dipesan berbeda.",
        "note": {
          "heading": "Baca jumlahnya sebagai satu bentuk.",
          "body": "Satu, dua, dan tiga unit dibaca ひとつ, ふたつ, dan みっつ."
        },
        "contrast": {
          "heading": "Saat jumlah belum disebut.",
          "body": "これをください。 dapat mengidentifikasi barang dari baki yang kamu tunjuk. Tambahkan jumlah jika penjaga masih perlu tahu berapa buah yang harus disiapkan."
        }
      },
      "formation": {
        "intro": "Sebut atau tunjuk barangnya, tambahkan を, lalu ucapkan jumlah dan ください.",
        "parts": [
          {
            "form": "これ",
            "label": "Barang yang ditunjuk"
          },
          {
            "form": "を",
            "label": "Penanda objek"
          },
          {
            "form": "〜つ",
            "label": "Jumlah"
          },
          {
            "form": "ください",
            "label": "Permintaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "これ",
            "を",
            "一[ひと]つ",
            "ください。"
          ],
          "translation": "Saya mau yang ini, satu, ya."
        },
        "rowsHeading": "Ganti jumlah sesuai pesananmu.",
        "questionHeading": "Penjaga mengonfirmasi pesanan.",
        "questionContext": "A menunjuk baki jeruk mandarin dan ingin membeli dua buah. B melihat baki yang ditunjuk.",
        "turns": [
          {
            "label": "A",
            "ja": "これを二[ふた]つください。",
            "translation": "Saya mau yang ini, dua, ya."
          },
          {
            "label": "B",
            "ja": "はい、みかん、二[ふた]つですね。",
            "translation": "Baik, dua jeruk mandarin, ya."
          }
        ],
        "noteHeading": "Periksa bacaan jumlahnya."
      },
      "examples": {
        "intro": "Perhatikan kapan pelanggan menyebut jenis barang dan kapan cukup menunjuknya.",
        "sentenceNote": "りんご menyebut jenis barang. 二[ふた]つ menjelaskan bahwa pesanannya dua buah.",
        "readingNote": "Setiap permintaan menyebut jenis dan jumlahnya sendiri. Penjaga bisa menyiapkan kedua pesanan dari baki yang tepat.",
        "sentenceContext": "Di kios buah, kamu tahu kios itu menjual satu jenis apel. Penjaga ada di depanmu dan kamu ingin membeli dua buah. Kamu menyebut nama buahnya.",
        "dialogueContext": "A menunjuk baki berisi beberapa potong kue sejenis di dekatnya. B, pegawai toko, melihat baki yang dimaksud. A ingin tiga potong. B mendengar permintaan pertama dan menanyakan jumlahnya.",
        "readingContext": "Di kios buah ada apel dan jeruk mandarin. Seorang pelanggan memesan satu apel untuk bekal dan tiga jeruk mandarin untuk dibawa pulang. Ia menyampaikan dua permintaan berturut-turut kepada penjaga."
      },
      "usage": {
        "intro": "Sebelum memesan, periksa apakah penjaga sudah tahu jenis barang dan jumlah yang kamu inginkan.",
        "titles": [
          "Perjelas barangnya.",
          "Sebutkan jumlahnya.",
          "Gunakan acuan yang sudah jelas."
        ],
        "examplesHeading": "Memesan dua roti isi.",
        "examples": [
          {
            "label": "Baki perlu ditunjuk",
            "ja": "これを二[ふた]つください。",
            "translation": "Saya mau yang ini, dua, ya."
          },
          {
            "label": "Jenis rotinya sudah disepakati",
            "ja": "二[ふた]つください。",
            "translation": "Dua buah, ya."
          }
        ]
      },
      "comparison": {
        "intro": "Di kedua ucapan, penjaga melihat baki apel yang sama. Perhatikan informasi jumlah yang diterima penjaga.",
        "closingHeading": "Jika jumlahnya berubah.",
        "closing": "Pertahankan barang yang diminta dan ganti bagian jumlahnya.",
        "closingExamples": [
          {
            "ja": "これを一[ひと]つください。",
            "translation": "Saya mau yang ini, satu, ya."
          },
          {
            "ja": "これを二[ふた]つください。",
            "translation": "Saya mau yang ini, dua, ya."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G055-Q4",
            "heading": "Pesan dua roti polos."
          },
          {
            "questionId": "G055-Q5",
            "heading": "Apa yang sudah diketahui penjaga?"
          },
          {
            "questionId": "G055-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G055-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G055-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "みかん",
            "translation": "jeruk mandarin dari baki yang ditunjuk"
          },
          {
            "ja": "三[みっ]つ",
            "translation": "tiga buah · dibaca みっつ"
          }
        ],
        "rubric": [
          "これ merujuk pada baki jeruk mandarin.",
          "三[みっ]つ terletak setelah を dan sebelum ください."
        ],
        "writingHint": "Tulis pesananmu di sini…"
      }
    }
  }
};
