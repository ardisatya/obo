export default {
  "id": "G106",
  "heading": "Menyampaikan pilihan dengan にします",
  "definition": "Gunakan N + に + する untuk menyatakan pilihan yang sudah kamu putuskan. Gunakan N + に + します saat menyampaikannya dengan sopan.",
  "indonesianContrast": "Dalam bahasa Indonesia, “Saya pilih teh hitam” menyebut tindakan memilih sebelum barangnya. Pada 紅茶[こうちゃ]にします。, opsi yang dipilih muncul lebih dulu. Siapa yang memilih sudah jelas dari giliran bicara.",
  "meaning": "Ani sudah melihat kedua opsi yang ditawarkan. 紅茶[こうちゃ]に menunjukkan teh hitam sebagai opsi yang dipilih. Gabungannya dengan します menyampaikan keputusan Ani kepada pelayan secara sopan.\n\nPelayan tahu bahwa Ani yang memilih karena Ani sedang menjawab untuk dirinya sendiri. Kopi tidak perlu disebut lagi karena keduanya sudah tahu pilihan yang tersedia.",
  "visual": {
    "kind": "frame",
    "caption": "Baca ucapan Ani dari opsi yang dipilih sampai penutup sopannya.",
    "items": [
      {
        "label": "Opsi yang dipilih",
        "form": "紅茶[こうちゃ]に",
        "description": "に menandai 紅茶[こうちゃ] sebagai opsi yang dipilih Ani."
      },
      {
        "label": "Bentuk sopan pada pola pilihan",
        "form": "します。",
        "description": "します mengikuti opsi dan に untuk menyampaikan keputusan secara sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Kenali opsi yang tersedia. Di kafe, Ani bisa memilih teh hitam atau kopi. Kalau lawan bicara sudah tahu pilihannya, kamu bisa langsung menyebut opsi yang kamu ambil.",
      "Pastikan keputusanmu sudah dibuat. Gunakan にします saat kamu siap menyebut hasil pilihan. Selama masih menimbang, kamu bisa menyampaikan barang yang kamu inginkan dengan がほしいです.",
      "Ucapkan nama opsi atau gunakan kata tunjuk jika acuannya jelas. Letakkan に setelah opsi itu, lalu gunakan します untuk menyampaikan keputusan dengan sopan."
    ],
    "borderline": {
      "situation": "Pelayan menunjuk satu baris menu bertuliskan teh hitam. Ani memutuskan memesan minuman itu.",
      "choice": "Ani bisa menjawab それにします。 karena keduanya tahu bahwa それ merujuk pada teh hitam.",
      "reason": "Jika pelayan menunjuk dua baris sekaligus atau acuannya belum jelas, sebut nama barangnya. 紅茶[こうちゃ]にします。 membuat pilihan Ani jelas."
    }
  },
  "comparison": {
    "title": "Keinginan dan keputusan",
    "leftLabel": "Menyebut keinginan",
    "rightLabel": "Menyampaikan keputusan",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "紅茶[こうちゃ]がほしいです。",
        "right": "紅茶[こうちゃ]にします。"
      },
      {
        "aspect": "Arti",
        "left": "Saya ingin teh hitam.",
        "right": "Saya pilih teh hitam."
      },
      {
        "aspect": "Situasi",
        "left": "Ani berkata kepada Rin bahwa ia ingin teh hitam sambil melihat menu.",
        "right": "Setelah mempertimbangkan teh hitam dan kopi, Ani memberi tahu pelayan bahwa ia memilih teh hitam."
      },
      {
        "aspect": "Yang dipahami lawan bicara",
        "left": "Teh hitam adalah minuman yang Ani inginkan. Pilihan akhirnya belum disampaikan.",
        "right": "Ani menetapkan teh hitam sebagai pilihannya. Pelayan bisa mencatatnya sebagai pesanan."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Di kantin, Mei bisa memilih kari atau ramen. Setelah melihat kedua pilihan, ia memberi tahu petugas bahwa ia memilih kari.",
      "ja": "カレーにします。",
      "translation": "Saya pilih kari.",
      "note": "カレーに menyebut kari sebagai pilihan yang Mei ambil dari dua hidangan. Dengan します, ia menyampaikan keputusannya secara sopan kepada petugas."
    },
    {
      "kind": "dialogue",
      "context": "Penjual (A) menawarkan dua tas kepada Ken (B). Penjual mengangkat salah satunya untuk memastikan tas mana yang sedang Ken pertimbangkan. Ken memutuskan mengambil tas yang sedang diangkat.",
      "ja": "A: このかばんですか。\nB: はい、それにします。",
      "translation": "A: Tas yang ini?\nB: Ya, saya pilih yang itu.",
      "note": "それ pada jawaban Ken merujuk pada tas yang sedang diangkat penjual. Kata tunjuk itu menempati slot pilihan, sehingga Ken cukup menambahkan にします."
    },
    {
      "kind": "reading",
      "context": "Yui menulis pesan singkat kepada teman yang sedang mencatat pilihan makan siang. Keduanya sedang memilih antara udon dan soba.",
      "ja": "お昼[ひる]はうどんかそばです。私[わたし]はそばにします。",
      "translation": "Untuk makan siang, pilihannya udon atau soba. Saya pilih soba.",
      "note": "うどんかそば memperkenalkan dua pilihan. Pada kalimat kedua, そばにします menunjukkan bahwa Yui sudah memilih soba. 私[わたし]は menjelaskan bahwa keputusan itu milik Yui."
    }
  ],
  "production": {
    "prompt": "Di sebuah warung, kamu ditawari air putih atau teh. Setelah mempertimbangkan keduanya, kamu memilih air putih. Tulis satu kalimat sopan yang menyebut nama minuman pilihanmu kepada pelayan dengan pola yang baru dipelajari.",
    "given": [
      "水[みず] — air putih",
      "お茶[ちゃ] — teh"
    ],
    "rubric": [
      "Kalimat menyebut air putih sebagai opsi yang dipilih.",
      "に muncul langsung setelah nama minuman.",
      "Kalimat berakhir dengan します。",
      "Kana diterima untuk kanji yang belum kamu pelajari."
    ],
    "sample": "水[みず]にします。",
    "translation": "Saya pilih air putih.",
    "note": "水[みず] adalah opsi yang kamu pilih. に menghubungkan opsi itu dengan します, bentuk sopan yang sesuai saat menjawab pelayan."
  },
  "questions": [
    {
      "prompt": "Nao ditawari jus atau susu. Setelah mempertimbangkan keduanya, ia memilih jus. Pilih kalimat sopan yang menyebut nama minumannya dengan pola Nにします.",
      "stem": "",
      "options": [
        "ジュースがほしいです。",
        "ジュースにします。",
        "牛乳[ぎゅうにゅう]にします。",
        "ジュースをください。"
      ],
      "answer": 1,
      "feedback": [
        "がほしいです menyatakan bahwa Nao menginginkan jus. Tugas meminta keputusan dengan pola Nにします.",
        "Tepat. ジュース adalah minuman yang dipilih. にします menyampaikan pilihan Nao.",
        "Pola keputusan sudah tepat. 牛乳[ぎゅうにゅう] berarti susu, sedangkan Nao memilih jus.",
        "Ucapan ini bisa dipakai untuk memesan jus dengan meminta secara langsung. Tugas meminta pola untuk menyatakan keputusan."
      ]
    },
    {
      "prompt": "Hana sedang mempertimbangkan kari dan ramen. Sebelum memberi tahu pelayan keputusannya, ia mengatakan kalimat berikut kepada temannya. Apa yang bisa dipahami dari ucapan Hana?",
      "stem": "カレーがほしいです。",
      "options": [
        "Hana sudah menyampaikan keputusan untuk memesan kari.",
        "Hana sudah memilih ramen.",
        "Hana ingin kari. Pilihan akhirnya belum disampaikan.",
        "Hana langsung meminta temannya membawakan kari."
      ],
      "answer": 2,
      "feedback": [
        "Kalimat itu menyebut kari sebagai barang yang Hana inginkan. Untuk menyampaikan keputusan memilih kari, Hana bisa memakai カレーにします。",
        "Hana menyebut カレー, yaitu kari. Ramen hanya salah satu opsi yang ia pertimbangkan.",
        "Tepat. がほしいです menyatakan keinginan. Ucapan itu belum memberitahukan hasil pilihan Hana.",
        "Hana sedang berbagi keinginannya dengan teman. Pola 〜をください dapat dipakai jika ia ingin meminta barang secara langsung."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk memutuskan memesan teh hijau dingin.",
      "stem": "",
      "starOrder": {
        "before": "飲[の]み物[もの]は",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        3,
        2,
        1,
        0
      ],
      "options": [
        "します",
        "お茶[ちゃ]に",
        "冷[つめ]たい",
        "私[わたし]は"
      ],
      "answer": 1,
      "feedback": [
        "します menutup pola keputusan にします di slot terakhir.",
        "Tepat. Urutannya 飲[の]み物[もの]は私[わたし]は冷[つめ]たいお茶[ちゃ]にします。",
        "冷[つめ]たい menerangkan お茶[ちゃ] di slot kedua.",
        "私[わたし]は menyebut pembicara yang memilih di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa kamu memutuskan memilih kopi panas.",
      "stem": "",
      "explanation": "Untuk menyatakan keputusan memilih dari opsi yang ada, gunakan N + にします: コーヒーにします.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "紅茶[こうちゃ]もおいしそうですが、今日[きょう]は",
            "after": "。"
          }
        ],
        "cues": [
          "memilih kopi (コーヒー) · sopan"
        ],
        "accepted": [
          [
            "コーヒーにします"
          ]
        ],
        "sample": "紅茶[こうちゃ]もおいしそうですが、今日[きょう]はコーヒーにします。",
        "traps": [
          {
            "patterns": [
              "コーヒーをします"
            ],
            "feedback": "Pola memilih opsi memakai partikel に, bukan を: コーヒーにします."
          },
          {
            "patterns": [
              "コーヒーがほしいです"
            ],
            "feedback": "がほしいです hanya menyatakan ingin; untuk menetapkan pilihan pesanan, pakai コーヒーにします."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Pelayan menanyakan pesanan makan siangmu. Putuskan untuk memesan udon.",
      "stem": "",
      "explanation": "Nyatakan pilihan pesanan dengan N + にします: うどんにします.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ご注文[ちゅうもん]はお決[き]まりですか。"
          }
        ],
        "template": [
          {
            "before": "はい、私[わたし]は",
            "after": "。"
          }
        ],
        "cues": [
          "memilih udon (うどん) · sopan"
        ],
        "accepted": [
          [
            "うどんにします"
          ]
        ],
        "sample": "はい、私[わたし]はうどんにします。",
        "traps": [
          {
            "patterns": [
              "うどんをします"
            ],
            "feedback": "Untuk memutuskan pilihan, pakai にします: うどんにします."
          },
          {
            "patterns": [
              "うどんです"
            ],
            "feedback": "Pola Nにします secara eksplisit menyatakan keputusan pilihanmu: うどんにします."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan pilihan yang sudah dibuat dari beberapa opsi dengan pola sopan Nにします.",
  "situation": "Paket makan siang di kafe menyediakan dua pilihan minuman, teh hitam atau kopi. Ani mempertimbangkan keduanya. Setelah memilih teh hitam, ia menyampaikan pilihannya kepada pelayan.",
  "formationPattern": "N + に + します",
  "formation": {
    "steps": [
      {
        "from": "紅茶[こうちゃ]にする",
        "to": "紅茶[こうちゃ]にします。",
        "note": "Pertahankan 紅茶[こうちゃ]に dan gunakan します sebagai bentuk sopan dari する."
      }
    ],
    "rows": [
      {
        "base": "コーヒー",
        "formed": "コーヒーにします。",
        "note": "に mengikuti コーヒー karena kopi adalah opsi yang dipilih."
      },
      {
        "base": "サラダ",
        "formed": "サラダにします。",
        "note": "に mengikuti サラダ karena salad adalah opsi yang dipilih."
      }
    ],
    "note": "何[なに] mengisi tempat pilihan yang belum diketahui, dan か menandai pertanyaan. Ani mengisi tempat itu dengan 紅茶[こうちゃ]. Karena ia menyampaikan keputusan, kalimatnya berakhir dengan します。"
  },
  "mistakes": [
    {
      "wrong": "紅茶[こうちゃ]がします。",
      "right": "紅茶[こうちゃ]にします。",
      "reason": "Dalam pola keputusan Nにします, に mengikuti opsi yang dipilih. Pertahankan 紅茶[こうちゃ] dan します, lalu ganti が dengan に.",
      "kind": "form"
    }
  ],
  "summary": [
    "Gunakan Nにします setelah kamu memutuskan opsi yang akan diambil.",
    "Letakkan に langsung setelah nama opsi atau kata tunjuk yang acuannya sudah jelas. Akhiri dengan します untuk bentuk sopan.",
    "Dalam pemesanan, keputusan yang kamu sampaikan membantu pelayan mengetahui pesananmu."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "紅茶[こうちゃ]にします。",
      "translation": "Saya pilih teh hitam."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun pernyataan pilihan",
      "pattern": "N + に + します",
      "rows": [
        {
          "use": "Minuman yang dipilih Ani",
          "ja": "紅茶[こうちゃ]にします。",
          "translation": "Saya pilih teh hitam."
        },
        {
          "use": "Minuman lain dari paket yang sama",
          "ja": "コーヒーにします。",
          "translation": "Saya pilih kopi."
        },
        {
          "use": "Pilihan lauk pendamping",
          "ja": "サラダにします。",
          "translation": "Saya pilih salad."
        }
      ],
      "note": "何[なに] mengisi tempat pilihan yang belum diketahui, dan か menandai pertanyaan. Ani mengisi tempat itu dengan 紅茶[こうちゃ]. Karena ia menyampaikan keputusan, kalimatnya berakhir dengan します。",
      "explanation": "Pola dasarnya adalah N + に + する. Dalam bentuk sopan, する menjadi します."
    },
    "examples": {
      "heading": "Pilihan dalam tiga situasi",
      "sentence": {
        "label": "Memilih makan siang di kantin",
        "ja": "カレーにします。",
        "translation": "Saya pilih kari."
      },
      "dialogue": {
        "label": "Menetapkan tas yang dipilih",
        "turns": [
          {
            "ja": "A: このかばんですか。",
            "translation": "A: Tas yang ini?"
          },
          {
            "ja": "B: はい、それにします。",
            "translation": "B: Ya, saya pilih yang itu."
          }
        ],
        "note": "それ pada jawaban Ken merujuk pada tas yang sedang diangkat penjual. Kata tunjuk itu menempati slot pilihan, sehingga Ken cukup menambahkan にします."
      },
      "reading": {
        "label": "Mengirim pilihan lewat pesan",
        "ja": "お昼[ひる]はうどんかそばです。私[わたし]はそばにします。",
        "translation": "Untuk makan siang, pilihannya udon atau soba. Saya pilih soba."
      }
    },
    "usage": {
      "heading": "Sampaikan pilihan yang sudah dibuat",
      "steps": [
        "Kenali opsi yang tersedia. Di kafe, Ani bisa memilih teh hitam atau kopi. Kalau lawan bicara sudah tahu pilihannya, kamu bisa langsung menyebut opsi yang kamu ambil.",
        "Pastikan keputusanmu sudah dibuat. Gunakan にします saat kamu siap menyebut hasil pilihan. Selama masih menimbang, kamu bisa menyampaikan barang yang kamu inginkan dengan がほしいです.",
        "Ucapkan nama opsi atau gunakan kata tunjuk jika acuannya jelas. Letakkan に setelah opsi itu, lalu gunakan します untuk menyampaikan keputusan dengan sopan."
      ],
      "borderlineTitle": "Saat cukup menunjuk pilihan",
      "borderline": "Pelayan menunjuk satu baris menu bertuliskan teh hitam. Ani memutuskan memesan minuman itu. Ani bisa menjawab それにします。 karena keduanya tahu bahwa それ merujuk pada teh hitam. Jika pelayan menunjuk dua baris sekaligus atau acuannya belum jelas, sebut nama barangnya. 紅茶[こうちゃ]にします。 membuat pilihan Ani jelas."
    },
    "comparison": {
      "heading": "Keinginan dan keputusan",
      "leftLabel": "Menyebut keinginan",
      "rightLabel": "Menyampaikan keputusan",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "紅茶[こうちゃ]がほしいです。",
          "right": "紅茶[こうちゃ]にします。"
        },
        {
          "aspect": "Arti",
          "left": "Saya ingin teh hitam.",
          "right": "Saya pilih teh hitam."
        },
        {
          "aspect": "Situasi",
          "left": "Ani berkata kepada Rin bahwa ia ingin teh hitam sambil melihat menu.",
          "right": "Setelah mempertimbangkan teh hitam dan kopi, Ani memberi tahu pelayan bahwa ia memilih teh hitam."
        },
        {
          "aspect": "Yang dipahami lawan bicara",
          "left": "Teh hitam adalah minuman yang Ani inginkan. Pilihan akhirnya belum disampaikan.",
          "right": "Ani menetapkan teh hitam sebagai pilihannya. Pelayan bisa mencatatnya sebagai pesanan."
        }
      ],
      "mistakesHeading": "Sesuaikan kalimat dengan tujuanmu",
      "mistakes": [
        {
          "wrong": "紅茶[こうちゃ]がします。",
          "right": "紅茶[こうちゃ]にします。",
          "reason": "Dalam pola keputusan Nにします, に mengikuti opsi yang dipilih. Pertahankan 紅茶[こうちゃ] dan します, lalu ganti が dengan に.",
          "label": "Hubungkan opsi dengan に",
          "kind": "form"
        },
        {
          "wrong": "紅茶[こうちゃ]にします。",
          "right": "紅茶[こうちゃ]をください。",
          "reason": "Pelayan bisa memahami kedua ucapan sebagai pesanan. 紅茶[こうちゃ]にします。 menyampaikan pilihan Ani. 紅茶[こうちゃ]をください。 meminta teh hitam secara langsung dan bisa diterjemahkan “Tolong beri saya teh hitam.”",
          "label": "Dua cara memesan teh hitam",
          "context": "Ani sudah memilih teh hitam dan sedang berbicara kepada pelayan.",
          "kind": "alternative"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan opsi yang tersedia dan apa yang sudah diputuskan penutur."
    },
    "summary": {
      "heading": "Pilih satu opsi dan sebutkan",
      "points": [
        "Gunakan Nにします setelah kamu memutuskan opsi yang akan diambil.",
        "Letakkan に langsung setelah nama opsi atau kata tunjuk yang acuannya sudah jelas. Akhiri dengan します untuk bentuk sopan.",
        "Dalam pemesanan, keputusan yang kamu sampaikan membantu pelayan mengetahui pesananmu."
      ],
      "production": {
        "heading": "Sampaikan pilihan minumanmu",
        "prompt": "Di sebuah warung, kamu ditawari air putih atau teh. Setelah mempertimbangkan keduanya, kamu memilih air putih. Tulis satu kalimat sopan yang menyebut nama minuman pilihanmu kepada pelayan dengan pola yang baru dipelajari."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**紅茶[こうちゃ]に** menyebut teh hitam sebagai opsi yang dipilih. **します** adalah bentuk sopan dari する. Bersama-sama, keduanya menyampaikan keputusan Ani kepada pelayan.",
        "conclusion": "Ani sedang menjawab untuk dirinya sendiri, jadi “saya” pada terjemahan merujuk pada Ani.",
        "note": {
          "heading": "Cukup sebut pilihanmu",
          "body": "Pelayan sudah tahu bahwa minumannya bisa teh hitam atau kopi. Ucapan Ani cukup menyebut opsi yang akhirnya ia pilih."
        }
      },
      "formation": {
        "intro": "N adalah nama opsi, misalnya 紅茶[こうちゃ]. Pelayan dan Ani sudah tahu pilihan minumannya adalah 紅茶[こうちゃ]かコーヒー, teh hitam atau kopi. Pada dialog, pelayan meminta Ani menetapkan salah satunya.",
        "parts": [
          {
            "form": "N + に",
            "label": "Opsi yang dipilih"
          },
          {
            "form": "します",
            "label": "Bentuk sopan"
          }
        ],
        "worked": {
          "parts": [
            "紅茶[こうちゃ]に",
            "します。"
          ],
          "translation": "Saya pilih teh hitam."
        },
        "rowsHeading": "Ganti opsi, pakai pola yang sama",
        "typeNote": "Letakkan に tepat setelah opsi yang kamu pilih. Gunakan します, bentuk sopan dari する. Pahami Nにします sebagai satu pola untuk menyampaikan pilihan.",
        "questionHeading": "Pelayan menanyakan pilihan Ani",
        "turns": [
          {
            "label": "Pelayan",
            "ja": "A: 飲[の]み物[もの]は何[なに]にしますか。",
            "translation": "A: Pilih minuman apa?"
          },
          {
            "label": "Ani",
            "ja": "B: 紅茶[こうちゃ]にします。",
            "translation": "B: Saya pilih teh hitam."
          }
        ],
        "noteHeading": "Posisi 何[なに] dan か"
      },
      "examples": {
        "intro": "Perhatikan opsi yang tersedia dan cara penutur menyebut pilihannya.",
        "sentenceContext": "Di kantin, Mei bisa memilih kari atau ramen. Setelah melihat kedua pilihan, ia memberi tahu petugas bahwa ia memilih kari.",
        "dialogueContext": "Penjual (A) menawarkan dua tas kepada Ken (B). Penjual mengangkat salah satunya untuk memastikan tas mana yang sedang Ken pertimbangkan. Ken memutuskan mengambil tas yang sedang diangkat.",
        "readingContext": "Yui menulis pesan singkat kepada teman yang sedang mencatat pilihan makan siang. Keduanya sedang memilih antara udon dan soba.",
        "sentenceNote": "カレーに menyebut kari sebagai pilihan yang Mei ambil dari dua hidangan. Dengan します, ia menyampaikan keputusannya secara sopan kepada petugas.",
        "readingNote": "うどんかそば memperkenalkan dua pilihan. Pada kalimat kedua, そばにします menunjukkan bahwa Yui sudah memilih soba. 私[わたし]は menjelaskan bahwa keputusan itu milik Yui."
      },
      "usage": {
        "intro": "Bayangkan kamu sedang menyampaikan keputusan kepada orang yang menawarkan beberapa pilihan.",
        "titles": [
          "Kenali opsi yang tersedia",
          "Pastikan pilihanmu",
          "Sampaikan opsi yang dipilih"
        ],
        "examplesHeading": "Menyebut opsi yang dipilih",
        "examples": [
          {
            "label": "Memutuskan pesanan minuman",
            "ja": "私[わたし]は冷[つめ]たいお茶[ちゃ]にします。",
            "translation": "Saya pilih teh dingin saja."
          },
          {
            "label": "Memutuskan tanggal pertemuan",
            "ja": "会議[かいぎ]は水曜日[すいようび]にします。",
            "translation": "Rapatnya kita tetapkan hari Rabu saja."
          }
        ]
      },
      "comparison": {
        "intro": "Ani bisa menginginkan teh hitam dan akhirnya memilih teh hitam. Perhatikan apa yang disampaikan kalimatnya pada tiap tahap."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G106-Q4",
            "heading": "Tetapkan minuman pilihan"
          },
          {
            "questionId": "G106-Q5",
            "heading": "Keinginan atau keputusan?"
          },
          {
            "questionId": "G106-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G106-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G106-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "水[みず]",
            "translation": "air putih"
          },
          {
            "ja": "お茶[ちゃ]",
            "translation": "teh"
          }
        ],
        "rubric": [
          "Kalimat menyebut air putih sebagai opsi yang dipilih.",
          "に muncul langsung setelah nama minuman.",
          "Kalimat berakhir dengan します。",
          "Kana diterima untuk kanji yang belum kamu pelajari."
        ],
        "writingHint": "Ambil nama minuman yang sudah kamu putuskan, lalu gunakan bentuk sopan untuk menyampaikan pilihan."
      }
    }
  }
};
