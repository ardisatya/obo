export default {
  "id": "G050",
  "title": "Menyebut item dalam satu daftar dengan ～と",
  "heading": "と menghubungkan item yang disebut dalam satu daftar.",
  "definition": "Di restoran, Rina melihat menu dan memilih ramen serta salad. Saat pelayan datang, Rina menyebut kedua item dalam satu pesanan.",
  "meaningPage": {
    "layout": "particles",
    "examples": [
      {
        "label": "Memesan ramen dan salad",
        "description": "Rina menyebut dua item yang sudah dipilihnya kepada pelayan.",
        "ja": "ラーメンとサラダをください。",
        "translation": "Saya pesan ramen dan salad."
      }
    ],
    "note": "Pelayan mencatat kedua item karena をください berlaku pada seluruh daftar."
  },
  "particlePages": {
    "formation": {
      "heading": "Letakkan と di antara item.",
      "pattern": "[N₁] ＋ と ＋ [N₂] ＋ をください",
      "explanation": "N adalah nomina atau kata benda yang menamai item. Pola daftarnya N₁ と N₂. Untuk tiga item, gunakan N₁ と N₂ と N₃, dengan と di antara setiap dua item yang bersebelahan.",
      "rows": [
        {
          "use": "Dua item untuk pesanan Rina",
          "ja": "ラーメンとサラダをください。",
          "translation": "Saya pesan ramen dan salad."
        },
        {
          "use": "Tiga minuman untuk beberapa orang",
          "ja": "水[みず]とお茶[ちゃ]とジュースをください。",
          "translation": "Saya pesan air putih, teh, dan jus."
        }
      ],
      "note": "Nama item dan jumlahnya bisa berubah. と tetap menghubungkan item yang bersebelahan. Dalam pesanan ini, letakkan を sekali setelah item terakhir, karena seluruh daftar adalah objek permintaan."
    },
    "examples": {
      "heading": "Periksa item yang termasuk dalam tiap daftar.",
      "sentence": {
        "label": "Memesan dua item untuk satu hidangan",
        "ja": "パンとスープをください。",
        "translation": "Saya pesan roti dan sup."
      },
      "dialogue": {
        "label": "Mengoreksi daftar minuman",
        "turns": [
          {
            "ja": "A: お茶[ちゃ]とジュースですか。",
            "translation": "A: Teh dan jus, ya?"
          },
          {
            "ja": "B: いいえ、水[みず]とジュースをください。",
            "translation": "B: Bukan. Saya pesan air putih dan jus."
          }
        ],
        "note": "Dialog ini mengoreksi satu item. Rina mengganti お茶[ちゃ] dengan 水[みず] dan mempertahankan ジュース. Daftar yang perlu dicatat adalah 水[みず]とジュース."
      },
      "reading": {
        "label": "Membaca pilihan dua orang",
        "ja": "エミさんはパンとスープを食[た]べます。私[わたし]はラーメンとサラダを食[た]べます。",
        "translation": "Emi akan makan roti dan sup. Saya akan makan ramen dan salad."
      }
    },
    "usage": {
      "heading": "Tentukan apa yang disebut dalam daftar.",
      "steps": [
        "Periksa apa saja yang diminta dalam satu giliran. Jika pelayan ingin mencatat pesanan, sebut semua item yang sudah dipilih dan hubungkan item yang bersebelahan dengan と.",
        "Baca sampai partikel setelah item terakhir. Pada ラーメンとサラダを, を menandai seluruh daftar sebagai objek. Pada リナさんと昼[ひる]ご飯[はん]を, frasa objeknya adalah 昼[ひる]ご飯[はん]を."
      ],
      "borderlineTitle": "Saat と berada di dekat nama orang",
      "cases": [
        {
          "ja": "ラーメンとサラダを食[た]べます。",
          "description": "と menghubungkan dua makanan dalam satu daftar objek."
        },
        {
          "ja": "リナさんと昼[ひる]ご飯[はん]を食[た]べます。",
          "description": "リナさんと menjawab pertanyaan tentang teman makan. Makan siang adalah objeknya."
        },
        {
          "ja": "リナさんとエミさんが来[き]ます。",
          "description": "と menghubungkan dua nama dalam satu daftar subjek."
        }
      ],
      "note": "Pada ラーメンとサラダを食[た]べます。, ramen dan salad sama-sama mengisi daftar makanan yang dimakan. Pada リナさんと昼[ひる]ご飯[はん]を食[た]べます。, リナさんと menyebut teman makan dan 昼[ひる]ご飯[はん]を menyebut apa yang dimakan. Dua nama orang juga bisa membentuk daftar, seperti リナさんとエミさん yang bersama-sama menjadi subjek dari 来[き]ます."
    },
    "comparison": {
      "heading": "Menyebut pilihan tertentu atau memberi contoh",
      "leftLabel": "と untuk daftar pilihan",
      "rightLabel": "や untuk daftar contoh",
      "rows": [
        {
          "aspect": "Pertanyaan teman",
          "left": "Apa saja yang sudah kamu pilih untuk makan siang hari ini?",
          "right": "Kalau makan di sini, biasanya kamu memilih makanan seperti apa?"
        },
        {
          "aspect": "Jawaban",
          "left": "ラーメンとサラダを食[た]べます。",
          "right": "ラーメンやサラダを食[た]べます。"
        },
        {
          "aspect": "Arti jawaban",
          "left": "Saya akan makan ramen dan salad.",
          "right": "Saya biasa makan makanan seperti ramen dan salad."
        },
        {
          "aspect": "Informasi yang disampaikan",
          "left": "Ramen dan salad adalah pilihan yang disebut untuk makan siang ini.",
          "right": "Ramen dan salad adalah contoh makanan yang biasa dipilih."
        }
      ],
      "mistakesHeading": "Periksa posisi penghubung.",
      "mistakes": [
        {
          "label": "Perbaikan letak と",
          "context": "Pelanggan hendak memesan air putih dan sup dalam satu kalimat.",
          "wrong": "と水[みず]スープをください。",
          "right": "水[みず]とスープをください。",
          "reason": "Air putih dan sup adalah dua item yang ingin dihubungkan. Letakkan と di antaranya. を mengikuti daftar air putih dan sup.",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Cek pemahamanmu.",
      "intro": "Baca apa yang diminta, lalu periksa item dan fungsi penghubungnya."
    },
    "summary": {
      "heading": "Yang perlu diingat.",
      "points": [
        "Letakkan と di antara item yang ingin disebut dalam satu daftar. Untuk tiga item, gunakan N₁ と N₂ と N₃.",
        "Pada pesanan dengan をください, を mengikuti seluruh daftar sehingga semua item termasuk dalam permintaan.",
        "と menyebut item yang dimaksud pada giliran itu. や menyajikan sejumlah contoh."
      ],
      "production": {
        "heading": "Sebutkan pesananmu dalam satu kalimat.",
        "prompt": "Kamu akan memesan sup, salad, dan air putih. Pelayan siap mencatat ketiganya. Tulis satu kalimat permintaan sopan dengan と dan をください."
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "ラーメンとサラダをください。",
          "translation": "Saya pesan ramen dan salad."
        },
        "explanation": "と menyatukan ラーメン dan サラダ. Frasa ラーメンとサラダ adalah seluruh objek permintaan, sehingga を diletakkan setelah サラダ.",
        "conclusion": "Pelayan dapat mencatat ramen dan salad sebagai dua item yang diminta pada giliran ini.",
        "note": {
          "heading": "Daftar untuk pesanan saat ini",
          "body": "Rina menyebut semua item yang ingin ia pesan saat itu. Ia masih bisa menambah minuman atau makanan lain nanti."
        },
        "contrast": {
          "heading": "Saat teman meminta contoh",
          "body": "Jika teman meminta contoh makanan yang biasa dipilih, ラーメンやサラダ dapat memperkenalkan ramen dan salad sebagai contoh."
        }
      },
      "formation": {
        "intro": "N adalah nomina atau kata benda yang menamai item. Pola daftarnya N₁ と N₂. Untuk tiga item, gunakan N₁ と N₂ と N₃, dengan と di antara setiap dua item yang bersebelahan.",
        "parts": [
          {
            "form": "[N₁]",
            "label": "Nama item pertama"
          },
          {
            "form": "と",
            "label": "Penghubung dua item yang bersebelahan"
          },
          {
            "form": "[N₂]",
            "label": "Nama item kedua"
          },
          {
            "form": "をください",
            "label": "Permintaan untuk seluruh daftar"
          }
        ],
        "worked": {
          "parts": [
            "ラーメン",
            "と",
            "サラダ",
            "をください。"
          ],
          "translation": "Saya pesan ramen dan salad."
        },
        "rowsHeading": "Menyusun pesanan dua atau tiga item",
        "headers": {
          "type": "Situasi",
          "example": "Daftar dalam pesanan",
          "translation": "Arti"
        },
        "typeNote": "Untuk pesanan minuman beberapa orang, pelanggan menyebut tiap pilihan. 水[みず] berarti “air putih”, お茶[ちゃ] berarti “teh”, dan ジュース berarti “jus”.",
        "questionHeading": "Memastikan semua item tercatat",
        "questionContext": "Pelayan mendengar pilihan Rina dan ingin memastikan kedua item sebelum mencatat pesanan.",
        "turns": [
          {
            "label": "A",
            "ja": "ラーメンとサラダですか。",
            "translation": "Ramen dan salad, ya?"
          },
          {
            "label": "B",
            "ja": "はい、そうです。",
            "translation": "Ya, betul."
          }
        ],
        "answerNote": "Pelayan mengulang ラーメンとサラダ sebagai satu daftar. Jawaban Rina mengonfirmasi ramen dan salad sekaligus.",
        "noteHeading": "Tutup daftar sebelum を."
      },
      "examples": {
        "intro": "Baca tiap daftar sebagai satu frasa, lalu periksa siapa yang memesan atau memilihnya.",
        "sentenceContext": "Emi ingin makan siang ringan. Ia memilih roti dan sup, lalu menyebut kedua item kepada pelayan.",
        "dialogueContext": "Pelayan akan mencatat minuman. Ia mengira Rina memilih teh dan jus. Rina ingin mengganti teh dengan air putih sambil tetap memesan jus.",
        "readingContext": "Nao mencatat menu yang dipilihnya dan menu Emi agar mereka mudah menyebut pesanan kepada pelayan.",
        "sentenceNote": "パンとスープ adalah satu daftar permintaan. を setelah スープ mencakup roti dan sup.",
        "readingNote": "エミさんは memperkenalkan pilihan Emi, yaitu パンとスープ. 私[わたし]は berpindah ke pilihan Nao, penulis catatan, yaitu ラーメンとサラダ."
      },
      "usage": {
        "intro": "Mulai dari pertanyaan yang dijawab. “Apa saja?” dapat meminta daftar. “Dengan siapa?” meminta pendamping.",
        "titles": [
          "Apa saja yang perlu disebut?",
          "Di mana daftar berakhir?"
        ],
        "examplesHeading": "Baca peran と dalam tiap kalimat.",
        "context": "Nao dan Emi sedang membicarakan makan siang. Emi ingin tahu menu pilihan Nao. Ia juga ingin tahu dengan siapa Nao akan makan. Dalam dua jawaban itu, と berhubungan dengan unsur yang berbeda.",
        "examples": [
          {
            "label": "Menjawab “Menu apa saja?”",
            "ja": "ラーメンとサラダを食[た]べます。",
            "translation": "Saya akan makan ramen dan salad."
          },
          {
            "label": "Menjawab “Makan dengan siapa?”",
            "ja": "リナさんと昼[ひる]ご飯[はん]を食[た]べます。",
            "translation": "Saya akan makan siang bersama Rina."
          },
          {
            "label": "Menyebut dua orang dalam daftar",
            "ja": "リナさんとエミさんが来[き]ます。",
            "translation": "Rina dan Emi akan datang."
          }
        ]
      },
      "comparison": {
        "intro": "Rina menyebut ramen dan salad dalam dua percakapan. Pada percakapan pertama, temannya ingin mencatat menu yang sudah dipilih. Pada percakapan kedua, temannya meminta contoh makanan yang biasa Rina pilih.",
        "closing": "Kalimat dengan と menyebut item untuk daftar yang sedang dibicarakan. Kalimat dengan や menyajikan contoh. Ada atau tidaknya pilihan lain bergantung pada konteks."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G050-Q4",
            "heading": "Menyebut pilihan yang sudah ditetapkan"
          },
          {
            "questionId": "G050-Q5",
            "heading": "Membaca daftar contoh"
          },
          {
            "questionId": "G050-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G050-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G050-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "reminder": {
          "ja": "ラーメンとサラダをください。",
          "translation": "Saya pesan ramen dan salad."
        },
        "given": [
          {
            "ja": "スープ",
            "translation": "sup"
          },
          {
            "ja": "サラダ",
            "translation": "salad"
          },
          {
            "ja": "水[みず]",
            "translation": "air putih"
          }
        ],
        "rubric": [
          "Pesanan menyebut sup, salad, dan air putih. Urutan ketiga item boleh berbeda.",
          "と muncul di antara setiap dua item yang bersebelahan.",
          "をください muncul setelah item terakhir dan berlaku untuk seluruh daftar."
        ],
        "writingHint": "Gabungkan pilihanmu dalam satu kalimat permintaan."
      }
    }
  },
  "indonesianContrast": "Dalam “air putih, teh, dan jus”, bahasa Indonesia lazim memakai koma sebelum item kedua dan “dan” sebelum item terakhir. Pada pola Jepang yang dipelajari di sini, と muncul di antara setiap pasangan item yang bersebelahan.",
  "meaning": "Di restoran, Rina melihat menu dan memilih ramen serta salad. Saat pelayan datang, Rina menyebut kedua item dalam satu pesanan.\n\nと menyatukan ラーメン dan サラダ. Frasa ラーメンとサラダ adalah seluruh objek permintaan, sehingga を diletakkan setelah サラダ. Pelayan dapat mencatat ramen dan salad sebagai dua item yang diminta pada giliran ini.",
  "visual": {
    "kind": "focus",
    "caption": "Lihat item apa saja yang diminta Rina.",
    "items": [
      {
        "label": "Item pertama",
        "form": "ラーメン",
        "description": "Ramen, salah satu item yang dipesan."
      },
      {
        "label": "Penghubung",
        "form": "と",
        "description": "Menghubungkan ramen dan salad dalam satu daftar."
      },
      {
        "label": "Item kedua",
        "form": "サラダ",
        "description": "Salad, item kedua yang termasuk dalam pesanan."
      },
      {
        "label": "Permintaan",
        "form": "をください。",
        "description": "を mengikuti seluruh daftar, lalu ください menyampaikan permintaan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Periksa apa saja yang diminta dalam satu giliran. Jika pelayan ingin mencatat pesanan, sebut semua item yang sudah dipilih dan hubungkan item yang bersebelahan dengan と.",
      "Baca sampai partikel setelah item terakhir. Pada ラーメンとサラダを, を menandai seluruh daftar sebagai objek. Pada リナさんと昼[ひる]ご飯[はん]を, frasa objeknya adalah 昼[ひる]ご飯[はん]を."
    ],
    "borderline": {
      "situation": "Nao dan Emi sedang membicarakan makan siang. Emi ingin tahu menu pilihan Nao. Ia juga ingin tahu dengan siapa Nao akan makan. Dalam dua jawaban itu, と berhubungan dengan unsur yang berbeda.",
      "choice": "ラーメンとサラダを食[た]べます。",
      "reason": "Pada ラーメンとサラダを食[た]べます。, ramen dan salad sama-sama mengisi daftar makanan yang dimakan. Pada リナさんと昼[ひる]ご飯[はん]を食[た]べます。, リナさんと menyebut teman makan dan 昼[ひる]ご飯[はん]を menyebut apa yang dimakan. Dua nama orang juga bisa membentuk daftar, seperti リナさんとエミさん yang bersama-sama menjadi subjek dari 来[き]ます."
    }
  },
  "comparison": {
    "title": "Menyebut pilihan tertentu atau memberi contoh",
    "leftLabel": "と untuk daftar pilihan",
    "rightLabel": "や untuk daftar contoh",
    "rows": [
      {
        "aspect": "Pertanyaan teman",
        "left": "Apa saja yang sudah kamu pilih untuk makan siang hari ini?",
        "right": "Kalau makan di sini, biasanya kamu memilih makanan seperti apa?"
      },
      {
        "aspect": "Jawaban",
        "left": "ラーメンとサラダを食[た]べます。",
        "right": "ラーメンやサラダを食[た]べます。"
      },
      {
        "aspect": "Arti jawaban",
        "left": "Saya akan makan ramen dan salad.",
        "right": "Saya biasa makan makanan seperti ramen dan salad."
      },
      {
        "aspect": "Informasi yang disampaikan",
        "left": "Ramen dan salad adalah pilihan yang disebut untuk makan siang ini.",
        "right": "Ramen dan salad adalah contoh makanan yang biasa dipilih."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Emi ingin makan siang ringan. Ia memilih roti dan sup, lalu menyebut kedua item kepada pelayan.",
      "ja": "パンとスープをください。",
      "translation": "Saya pesan roti dan sup.",
      "note": "パンとスープ adalah satu daftar permintaan. を setelah スープ mencakup roti dan sup."
    },
    {
      "kind": "dialogue",
      "context": "Pelayan akan mencatat minuman. Ia mengira Rina memilih teh dan jus. Rina ingin mengganti teh dengan air putih sambil tetap memesan jus.",
      "ja": "A: お茶[ちゃ]とジュースですか。\nB: いいえ、水[みず]とジュースをください。",
      "translation": "A: Teh dan jus, ya?\nB: Bukan. Saya pesan air putih dan jus.",
      "note": "Dialog ini mengoreksi satu item. Rina mengganti お茶[ちゃ] dengan 水[みず] dan mempertahankan ジュース. Daftar yang perlu dicatat adalah 水[みず]とジュース."
    },
    {
      "kind": "reading",
      "context": "Nao mencatat menu yang dipilihnya dan menu Emi agar mereka mudah menyebut pesanan kepada pelayan.",
      "ja": "エミさんはパンとスープを食[た]べます。私[わたし]はラーメンとサラダを食[た]べます。",
      "translation": "Emi akan makan roti dan sup. Saya akan makan ramen dan salad.",
      "note": "エミさんは memperkenalkan pilihan Emi, yaitu パンとスープ. 私[わたし]は berpindah ke pilihan Nao, penulis catatan, yaitu ラーメンとサラダ."
    }
  ],
  "production": {
    "prompt": "Kamu akan memesan sup, salad, dan air putih. Pelayan siap mencatat ketiganya. Tulis satu kalimat permintaan sopan dengan と dan をください.",
    "given": [
      "スープ — sup",
      "サラダ — salad",
      "水[みず] — air putih"
    ],
    "rubric": [
      "Pesanan menyebut sup, salad, dan air putih. Urutan ketiga item boleh berbeda.",
      "と muncul di antara setiap dua item yang bersebelahan.",
      "をください muncul setelah item terakhir dan berlaku untuk seluruh daftar."
    ],
    "sample": "スープとサラダと水[みず]をください。",
    "translation": "Saya pesan sup, salad, dan air putih.",
    "note": "と menghubungkan tiga item. を mengikuti seluruh daftar. Terima juga urutan lain jika tiga item dan susunannya tepat."
  },
  "questions": [
    {
      "prompt": "Temanmu meminta kamu memesan teh dan sup untuknya. Pilih satu kalimat permintaan sopan yang menyebut kedua item dengan と.",
      "stem": "",
      "options": [
        "お茶[ちゃ]とパンをください。",
        "スープをください。",
        "お茶[ちゃ]とスープをください。",
        "水[みず]とスープをください。"
      ],
      "answer": 2,
      "feedback": [
        "お茶[ちゃ] adalah minuman yang tepat. パン berarti roti, sedangkan temanmu memilih sup.",
        "スープ sesuai dengan pesanan. Tambahkan お茶[ちゃ] agar kedua item disebut.",
        "Tepat. お茶[ちゃ]とスープ menggabungkan teh dan sup. をください meminta kedua item itu.",
        "スープ sesuai dengan pesanan. 水[みず] adalah air putih, sedangkan minuman yang diminta adalah teh."
      ]
    },
    {
      "prompt": "Emi bertanya makanan seperti apa yang biasa dipilih Rina saat datang ke restoran itu. Apa yang bisa Emi pahami dari jawabannya?",
      "stem": "ラーメンやサラダを食[た]べます。",
      "options": [
        "Ramen dan salad adalah contoh makanannya. Jawaban membiarkan pilihan lain terbuka.",
        "Ramen dan salad adalah seluruh pilihan yang Rina tetapkan untuk hari ini.",
        "Rina pasti biasa memilih satu makanan lain selain ramen dan salad.",
        "Rina sudah memesan ramen dan salad kepada pelayan."
      ],
      "answer": 0,
      "feedback": [
        "Tepat. や memperkenalkan ramen dan salad sebagai contoh dalam percakapan tentang kebiasaan.",
        "Pertanyaannya tentang kebiasaan. や menyajikan contoh, sehingga rincian menu yang dipilih hari ini masih perlu ditanyakan.",
        "や memberi ruang bagi pilihan lain. Ada atau tidaknya pilihan tambahan perlu diketahui dari informasi lain.",
        "食[た]べます menyatakan kegiatan makan. Ucapan ini menjawab pertanyaan teman tentang kebiasaan makan."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk memesan kari dan salad sekaligus.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        2,
        0,
        1,
        3
      ],
      "options": [
        "と",
        "サラダを",
        "カレー",
        "ください"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、カレーとサラダをください。",
        "サラダを melengkapi daftar makanan di slot ketiga.",
        "カレー menyebut item pertama di slot pertama sebelum と.",
        "ください menutup kalimat pesanan di slot terakhir."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyebut bahwa setiap pagi kamu makan roti dan sup (keduanya).",
      "stem": "",
      "explanation": "Hubungkan kedua item lengkap パン dan スープ dengan partikel と: パンとスープ.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "毎朝[まいあさ]、",
            "after": "を食[た]べます。"
          }
        ],
        "cues": [
          "roti (パン) dan sup (スープ) · daftar lengkap"
        ],
        "accepted": [
          [
            "パンとスープ"
          ],
          [
            "スープとパン"
          ]
        ],
        "sample": "毎朝[まいあさ]、パンとスープを食[た]べます。",
        "traps": [
          {
            "patterns": [
              "パンやスープ",
              "スープやパン"
            ],
            "feedback": "や dipakai untuk contoh terbuka (“seperti roti, sup, dll.”). Untuk daftar lengkap dua item, gunakan と: パンとスープ."
          },
          {
            "patterns": [
              "パンかスープ",
              "スープかパン"
            ],
            "feedback": "か berarti pilihan “atau”, bukan keduanya. Gunakan と: パンとスープ."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Pelayan menanyakan pesanan minumanmu. Pesanlah kopi dan air sekaligus.",
      "stem": "",
      "explanation": "Gabungkan コーヒー dan 水[みず] dengan と: コーヒーと水[みず].",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "お飲[の]み物[もの]は何[なに]がいいですか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "をください。"
          }
        ],
        "cues": [
          "kopi (コーヒー) dan air (水[みず]) · keduanya"
        ],
        "accepted": [
          [
            "コーヒーと水[みず]"
          ],
          [
            "コーヒーとみず"
          ],
          [
            "水[みず]とコーヒー"
          ],
          [
            "みずとコーヒー"
          ],
          [
            "コーヒーとお水[みず]"
          ],
          [
            "お水[みず]とコーヒー"
          ]
        ],
        "sample": "コーヒーと水[みず]をください。",
        "traps": [
          {
            "patterns": [
              "コーヒーか水[みず]",
              "コーヒーかみず",
              "水[みず]かコーヒー"
            ],
            "feedback": "か menyatakan pilihan salah satu (“atau”). Untuk memesan keduanya, gunakan と: コーヒーと水[みず]."
          },
          {
            "patterns": [
              "コーヒーや水[みず]",
              "コーヒーやみず",
              "水[みず]やコーヒー"
            ],
            "feedback": "Saat memesan dua item pasti kepada pelayan, gunakan と bukan や: コーヒーと水[みず]."
          }
        ]
      }
    }
  ],
  "summary": [
    "Letakkan と di antara item yang ingin disebut dalam satu daftar. Untuk tiga item, gunakan N₁ と N₂ と N₃.",
    "Pada pesanan dengan をください, を mengikuti seluruh daftar sehingga semua item termasuk dalam permintaan.",
    "と menyebut item yang dimaksud pada giliran itu. や menyajikan sejumlah contoh."
  ]
};
