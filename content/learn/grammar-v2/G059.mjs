export default {
  "id": "G059",
  "heading": "Menyatakan pilihan yang lebih disukai",
  "definition": "Gunakan Nのほうが好[す]きです untuk menyebut pilihan yang lebih kamu sukai dari dua pilihan yang sudah jelas.",
  "indonesianContrast": "Dalam terjemahan Ani, “lebih” menunjukkan hubungan antara dua pilihan. Bentuk Jepang menandai hubungan itu melalui frasa dengan のほうが dan predikat 好[す]きです.",
  "meaning": "Ani menyebut 赤[あか]いシャツのほうが untuk menonjolkan kemeja merah di antara dua kemeja yang ia dan Rin lihat. 好[す]きです menunjukkan bahwa yang dibandingkan adalah kesukaan. Karena Ani sedang menjawab pertanyaan tentang seleranya sendiri, ia tidak perlu menyebut “saya”.\n\nKemeja putih dipahami sebagai pembanding karena itulah pilihan lain yang sedang mereka lihat. Ucapan Ani belum memberi tahu apakah ia juga suka atau tidak suka kemeja putih.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti ucapan Ani dari pilihan yang disebut sampai aspek yang dinilai.",
    "items": [
      {
        "label": "Pilihan yang ditonjolkan",
        "form": "赤[あか]いシャツのほうが",
        "description": "のほうが mengikuti 赤[あか]いシャツ dan menonjolkan kemeja merah."
      },
      {
        "label": "Predikat kesukaan",
        "form": "好[す]きです。",
        "description": "好[す]きです menunjukkan bahwa perbandingan menyangkut selera Ani."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pastikan dua barangnya sama-sama jelas. Ani dan Rin sudah tahu bahwa yang sedang dibahas adalah kemeja merah dan putih.",
      "Tentukan yang sedang dibandingkan. Jika kamu ingin menyatakan selera, gunakan 好[す]きです. Contoh harga dengan 安[やす]いです menyampaikan penilaian yang berbeda.",
      "Sebut pilihan yang lebih kamu sukai dan letakkan のほうが tepat setelah nama atau frasanya. Lanjutkan dengan 好[す]きです."
    ],
    "borderline": {
      "situation": "Di rak terlihat banyak kemeja, tetapi Rin belum tahu kemeja mana yang sedang Ani bandingkan.",
      "choice": "Tunjukkan kemeja merah dan putih atau sebut keduanya terlebih dahulu. Setelah Rin tahu dua pilihannya, Ani dapat mengatakan 赤[あか]いシャツのほうが好[す]きです。",
      "reason": "Dengan begitu Rin tahu bahwa pembandingnya adalah kemeja putih. Tanpa informasi itu, “lebih suka yang merah” belum menjelaskan kemeja mana yang menjadi pembanding di rak."
    }
  },
  "comparison": {
    "title": "Suka kemeja merah dan lebih suka kemeja merah",
    "leftLabel": "Menyebut kesukaan",
    "rightLabel": "Menandai preferensi relatif",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "赤[あか]いシャツが好[す]きです。",
        "right": "赤[あか]いシャツのほうが好[す]きです。"
      },
      {
        "aspect": "Arti",
        "left": "Saya suka kemeja merah.",
        "right": "Saya lebih suka kemeja merah."
      },
      {
        "aspect": "Yang ditunjukkan bentuknya",
        "left": "Ani menyukai kemeja merah. Dalam obrolan tentang pilihan, kalimat ini juga bisa memberi tahu Rin pilihannya.",
        "right": "Ani lebih menyukai kemeja merah dibanding kemeja putih yang sama-sama mereka lihat."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Hana sedang melihat dua tas bersama Mei, satu kecil dan satu besar. Hana lebih suka tas kecil dan menyebut pilihannya kepada Mei.",
      "ja": "小[ちい]さいかばんのほうが好[す]きです。",
      "translation": "Saya lebih suka tas kecil.",
      "note": "小[ちい]さいかばんのほうが menonjolkan tas kecil. Pembandingnya tas besar yang juga sedang mereka lihat."
    },
    {
      "kind": "dialogue",
      "context": "Ken (A) dan Yui (B) sedang memilih antara ramen dan udon di pusat jajanan. Ken menyebut bahwa ia suka udon, lalu meminta pendapat Yui.",
      "ja": "A: 私[わたし]はうどんが好[す]きです。ユイさんはどうですか。\nB: ラーメンのほうが好[す]きです。",
      "translation": "A: Saya suka udon. Kalau Yui?\nB: Saya lebih suka ramen.",
      "note": "Ken menyampaikan kesukaannya pada udon dengan が好[す]きです. Yui memakai ラーメンのほうが untuk menyatakan bahwa, bagi dirinya, ramen lebih disukai daripada udon."
    },
    {
      "kind": "reading",
      "context": "Nao mencatat hasil melihat dua kemeja. Label kemeja putih bertuliskan 1.000 yen. Label kemeja merah bertuliskan 2.000 yen. Nao lebih menyukai yang merah.",
      "ja": "白[しろ]いシャツのほうが安[やす]いです。でも、赤[あか]いシャツのほうが好[す]きです。",
      "translation": "Kemeja putih lebih murah. Tetapi saya lebih suka kemeja merah.",
      "note": "安[やす]いです membandingkan harga dengan data dari dua label. 好[す]きです membandingkan selera Nao. Predikatnya berbeda, sehingga pilihan yang menonjol juga bisa berbeda."
    }
  ],
  "production": {
    "prompt": "Kamu dan Mei sedang membandingkan sepatu putih dan merah. Kamu lebih suka sepatu putih. Tulis satu pernyataan sopan dalam bahasa Jepang yang menandai pilihanmu dengan のほうが.",
    "given": [
      "白[しろ]い靴[くつ] — sepatu putih",
      "赤[あか]い靴[くつ] — sepatu merah",
      "好[す]き — suka"
    ],
    "rubric": [
      "Pilihan yang disebut adalah sepatu putih.",
      "Konteks membuat sepatu merah jelas sebagai pembanding.",
      "のほうが muncul setelah frasa benda, lalu diikuti predikat 好[す]きです.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "白[しろ]い靴[くつ]のほうが好[す]きです。",
    "translation": "Saya lebih suka sepatu putih.",
    "note": "白[しろ]い靴[くつ] menyebut sepatu yang lebih disukai. のほうが menandainya sebagai pilihan dalam perbandingan, dan 好[す]きです menyatakan selera dengan sopan. Sepatu merah sudah jelas dari situasi."
  },
  "questions": [
    {
      "prompt": "Aya dan Mei sedang membandingkan payung merah dan putih. Aya lebih suka payung putih. Pilih ucapan yang secara langsung menandai preferensi itu dengan のほうが.",
      "stem": "",
      "options": [
        "赤[あか]い傘[かさ]のほうが好[す]きです。",
        "白[しろ]い傘[かさ]のほうが好[す]きです。",
        "白[しろ]い傘[かさ]のほうが安[やす]いです。",
        "赤[あか]い傘[かさ]が好[す]きです。"
      ],
      "answer": 1,
      "feedback": [
        "Polanya sudah tepat, tetapi 赤[あか]い傘[かさ] adalah payung merah. Aya lebih suka yang putih.",
        "Tepat. 白[しろ]い傘[かさ] disebut sebelum のほうが karena itulah payung yang lebih disukai Aya.",
        "安[やす]いです membahas harga. Aya ingin menyatakan seleranya terhadap dua payung.",
        "Kalimat ini menyebut kesukaan pada payung merah. Aya perlu menyatakan bahwa, dari dua pilihan itu, payung putih lebih ia sukai."
      ]
    },
    {
      "prompt": "Ken dan Rin melihat topi merah dan putih. Ken meminta pendapat Rin, lalu Rin mengucapkan kalimat berikut. Kesimpulan apa yang didukung ucapan Rin?",
      "stem": "赤[あか]い帽子[ぼうし]のほうが好[す]きです。",
      "options": [
        "Ken lebih suka topi merah.",
        "Rin pasti tidak suka topi putih.",
        "Rin lebih suka topi merah. Kesukaannya terhadap topi putih belum diketahui.",
        "Rin menganggap topi merah lebih murah."
      ],
      "answer": 2,
      "feedback": [
        "Ken yang bertanya. Rin yang menjawab dan menyampaikan preferensinya.",
        "Rin menempatkan topi merah di atas topi putih dalam pilihan ini. Ia belum menyatakan apakah topi putih juga ia sukai.",
        "Tepat. Topi merah lebih disukai Rin daripada topi putih dalam perbandingan ini. Kalimatnya tidak memberi penilaian tersendiri tentang topi putih.",
        "好[す]きです menyampaikan kesukaan. Harga kedua topi tidak disebut."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa kamu lebih menyukai teh.",
      "stem": "",
      "starOrder": {
        "before": "わたしは",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "が",
        "お茶[ちゃ]",
        "好[す]きです",
        "のほう"
      ],
      "answer": 3,
      "feedback": [
        "が menandai pilihan yang lebih disukai di slot ketiga.",
        "お茶[ちゃ] menempati slot pertama sebelum のほう.",
        "好[す]きです menutup predikat di slot terakhir.",
        "Tepat. Urutannya わたしはお茶[ちゃ]のほうが好[す]きです。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Bandingkan tas putih dan tas hitam, lalu nyatakan bahwa tas hitam lebih murah.",
      "stem": "",
      "explanation": "Pasangkan nomina 黒[くろ]いかばん dengan のほうが lalu sifat 安[やす]いです.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "白[しろ]いかばんと黒[くろ]いかばん、",
            "after": "。"
          }
        ],
        "cues": [
          "tas hitam (黒[くろ]いかばん) lebih murah (安[やす]い)"
        ],
        "accepted": [
          [
            "黒[くろ]いかばんのほうが安[やす]いです"
          ],
          [
            "くろいかばんのほうがやすいです"
          ]
        ],
        "sample": "白[しろ]いかばんと黒[くろ]いかばん、黒[くろ]いかばんのほうが安[やす]いです。",
        "traps": [
          {
            "patterns": [
              "黒[くろ]いかばんほうが安[やす]いです",
              "くろいかばんほうがやすいです"
            ],
            "feedback": "Setelah nomina, wajib sisipkan の sebelum ほう: 黒[くろ]いかばんのほうが安[やす]いです."
          },
          {
            "patterns": [
              "黒[くろ]いかばんのほうは安[やす]いです",
              "くろいかばんのほうはやすいです"
            ],
            "feedback": "Dalam pola perbandingan pilihan, gunakan が bukan は: 黒[くろ]いかばんのほうが安[やす]いです."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah kamu lebih suka kopi atau teh. Jawab bahwa kamu lebih suka kopi.",
      "stem": "",
      "explanation": "Gunakan pola Nのほうが好[す]きです: コーヒーのほうが好[す]きです.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "コーヒーとお茶[ちゃ]、どちらが好[す]きですか。"
          }
        ],
        "template": [
          {
            "before": "わたしは",
            "after": "。"
          }
        ],
        "cues": [
          "lebih suka kopi (コーヒー)"
        ],
        "accepted": [
          [
            "コーヒーのほうが好[す]きです"
          ],
          [
            "コーヒーのほうがすきです"
          ]
        ],
        "sample": "わたしはコーヒーのほうが好[す]きです。",
        "traps": [
          {
            "patterns": [
              "コーヒーほうが好[す]きです",
              "コーヒーほうがすきです"
            ],
            "feedback": "Tambahkan の di antara コーヒー dan ほう: コーヒーのほうが好[す]きです."
          },
          {
            "patterns": [
              "コーヒーより好[す]きです",
              "コーヒーよりすきです"
            ],
            "feedback": "コーヒーより berarti “daripada kopi” (membuat kopi jadi yang kalah). Gunakan コーヒーのほうが好[す]きです."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan preferensi relatif dengan Nのほうが好[す]きです saat dua pilihan sudah jelas.",
  "situation": "Di toko, Ani dan Rin membandingkan dua kemeja, satu merah dan satu putih. Rin meminta pendapat Ani tentang kedua kemeja itu. Ani lebih suka yang merah.",
  "formationPattern": "N + のほうが + predikat",
  "formation": {
    "steps": [
      {
        "from": "赤[あか]いシャツ・のほうが・好[す]きです",
        "to": "赤[あか]いシャツのほうが好[す]きです。",
        "note": "Hubungkan frasa pilihan dengan のほうが, lalu gunakan 好[す]きです untuk menyatakan preferensi."
      }
    ],
    "rows": [
      {
        "base": "赤[あか]いシャツ",
        "formed": "赤[あか]いシャツのほうが好[す]きです。",
        "note": "Kemeja merah lebih disukai Ani daripada kemeja putih yang sedang dibandingkan."
      },
      {
        "base": "白[しろ]い帽子[ぼうし]",
        "formed": "白[しろ]い帽子[ぼうし]のほうが好[す]きです。",
        "note": "Topi putih lebih disukai Mei daripada topi merah yang juga ia coba."
      }
    ],
    "note": "Letakkan のほうが tepat setelah seluruh frasa nomina yang kamu pilih, misalnya 赤[あか]いシャツ. Jika dua pilihan sudah jelas, lawan bicara dapat memahami pembanding dari situasi."
  },
  "mistakes": [
    {
      "wrong": "赤[あか]いシャツがのほう好[す]きです。",
      "right": "赤[あか]いシャツのほうが好[す]きです。",
      "reason": "Pilihan Ani tetap kemeja merah dalam perbandingan dengan kemeja putih. Tempatkan のほうが sebagai satu rangkaian setelah 赤[あか]いシャツ, lalu lanjutkan dengan 好[す]きです.",
      "kind": "form"
    }
  ],
  "summary": [
    "Letakkan のほうが setelah frasa yang menyebut pilihan yang lebih disukai, lalu gunakan 好[す]きです.",
    "Pastikan lawan bicara bisa mengenali kedua pilihan. Pembanding boleh tersirat jika sudah jelas.",
    "Perhatikan predikatnya. 好[す]きです membahas selera, sedangkan 安[やす]いです pada contoh harga membahas pilihan yang lebih murah."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "赤[あか]いシャツのほうが好[す]きです。",
      "translation": "Saya lebih suka kemeja merah."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Letakkan のほうが setelah pilihan",
      "pattern": "N + のほうが + predikat",
      "rows": [
        {
          "use": "Selera Ani. Ia melihat kemeja merah dan putih.",
          "ja": "赤[あか]いシャツのほうが好[す]きです。",
          "translation": "Saya lebih suka kemeja merah."
        },
        {
          "use": "Selera Mei. Ia mencoba topi putih dan merah.",
          "ja": "白[しろ]い帽子[ぼうし]のほうが好[す]きです。",
          "translation": "Saya lebih suka topi putih."
        },
        {
          "use": "Harga di rak. Kemeja putih 1.000 yen dan kemeja merah 2.000 yen.",
          "ja": "白[しろ]いシャツのほうが安[やす]いです。",
          "translation": "Kemeja putih lebih murah."
        }
      ],
      "note": "Letakkan のほうが tepat setelah seluruh frasa nomina yang kamu pilih, misalnya 赤[あか]いシャツ. Jika dua pilihan sudah jelas, lawan bicara dapat memahami pembanding dari situasi."
    },
    "examples": {
      "heading": "Pilihan, selera, dan harga",
      "sentence": {
        "label": "Memilih antara dua ukuran tas",
        "ja": "小[ちい]さいかばんのほうが好[す]きです。",
        "translation": "Saya lebih suka tas kecil."
      },
      "dialogue": {
        "label": "Ken dan Yui membicarakan selera",
        "turns": [
          {
            "ja": "A: 私[わたし]はうどんが好[す]きです。ユイさんはどうですか。",
            "translation": "A: Saya suka udon. Kalau Yui?"
          },
          {
            "ja": "B: ラーメンのほうが好[す]きです。",
            "translation": "B: Saya lebih suka ramen."
          }
        ],
        "note": "Ken menyampaikan kesukaannya pada udon dengan が好[す]きです. Yui memakai ラーメンのほうが untuk menyatakan bahwa, bagi dirinya, ramen lebih disukai daripada udon."
      },
      "reading": {
        "label": "Catatan harga dan selera Nao",
        "ja": "白[しろ]いシャツのほうが安[やす]いです。でも、赤[あか]いシャツのほうが好[す]きです。",
        "translation": "Kemeja putih lebih murah. Tetapi saya lebih suka kemeja merah."
      }
    },
    "usage": {
      "heading": "Perjelas dua pilihan yang dibandingkan",
      "steps": [
        "Pastikan dua barangnya sama-sama jelas. Ani dan Rin sudah tahu bahwa yang sedang dibahas adalah kemeja merah dan putih.",
        "Tentukan yang sedang dibandingkan. Jika kamu ingin menyatakan selera, gunakan 好[す]きです. Contoh harga dengan 安[やす]いです menyampaikan penilaian yang berbeda.",
        "Sebut pilihan yang lebih kamu sukai dan letakkan のほうが tepat setelah nama atau frasanya. Lanjutkan dengan 好[す]きです."
      ],
      "borderlineTitle": "Ketika rak berisi banyak pilihan",
      "borderline": "Di rak terlihat banyak kemeja, tetapi Rin belum tahu kemeja mana yang sedang Ani bandingkan. Tunjukkan kemeja merah dan putih atau sebut keduanya terlebih dahulu. Setelah Rin tahu dua pilihannya, Ani dapat mengatakan 赤[あか]いシャツのほうが好[す]きです。 Dengan begitu Rin tahu bahwa pembandingnya adalah kemeja putih. Tanpa informasi itu, “lebih suka yang merah” belum menjelaskan kemeja mana yang menjadi pembanding di rak."
    },
    "comparison": {
      "heading": "Suka kemeja merah dan lebih suka kemeja merah",
      "leftLabel": "Menyebut kesukaan",
      "rightLabel": "Menandai preferensi relatif",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "赤[あか]いシャツが好[す]きです。",
          "right": "赤[あか]いシャツのほうが好[す]きです。"
        },
        {
          "aspect": "Arti",
          "left": "Saya suka kemeja merah.",
          "right": "Saya lebih suka kemeja merah."
        },
        {
          "aspect": "Yang ditunjukkan bentuknya",
          "left": "Ani menyukai kemeja merah. Dalam obrolan tentang pilihan, kalimat ini juga bisa memberi tahu Rin pilihannya.",
          "right": "Ani lebih menyukai kemeja merah dibanding kemeja putih yang sama-sama mereka lihat."
        }
      ],
      "mistakesHeading": "Sesuaikan maksud dan susun polanya",
      "mistakes": [
        {
          "wrong": "赤[あか]いシャツが好[す]きです。",
          "right": "赤[あか]いシャツのほうが好[す]きです。",
          "reason": "Ucapan pertama wajar untuk menyampaikan kesukaan Ani. Jika Ani ingin menandai perbandingannya dengan kemeja putih, ia dapat mengganti が setelah frasa yang menyebut kemeja merah dengan のほうが.",
          "label": "Nyatakan preferensi relatif secara langsung",
          "context": "Ani dan Rin sudah melihat kemeja merah dan putih. Ani ingin menyatakan bahwa yang merah lebih ia sukai.",
          "kind": "alternative"
        },
        {
          "wrong": "赤[あか]いシャツがのほう好[す]きです。",
          "right": "赤[あか]いシャツのほうが好[す]きです。",
          "reason": "Pilihan Ani tetap kemeja merah dalam perbandingan dengan kemeja putih. Tempatkan のほうが sebagai satu rangkaian setelah 赤[あか]いシャツ, lalu lanjutkan dengan 好[す]きです.",
          "label": "Perbaiki letak のほうが",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Kenali dua pilihan dan siapa yang menilai. Lalu periksa apakah penutur menyatakan kesukaan atau membandingkan dua pilihan."
    },
    "summary": {
      "heading": "Sebut pilihan yang lebih disukai",
      "points": [
        "Letakkan のほうが setelah frasa yang menyebut pilihan yang lebih disukai, lalu gunakan 好[す]きです.",
        "Pastikan lawan bicara bisa mengenali kedua pilihan. Pembanding boleh tersirat jika sudah jelas.",
        "Perhatikan predikatnya. 好[す]きです membahas selera, sedangkan 安[やす]いです pada contoh harga membahas pilihan yang lebih murah."
      ],
      "production": {
        "heading": "Sampaikan seleramu kepada Mei",
        "prompt": "Kamu dan Mei sedang membandingkan sepatu putih dan merah. Kamu lebih suka sepatu putih. Tulis satu pernyataan sopan dalam bahasa Jepang yang menandai pilihanmu dengan のほうが."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**赤[あか]いシャツのほうが** menonjolkan kemeja merah di antara dua pilihan. **好[す]きです** menunjukkan bahwa yang dibandingkan adalah kesukaan Ani.",
        "conclusion": "Ani sedang menjawab pertanyaan Rin tentang seleranya sendiri. Itu sebabnya terjemahan memakai “saya”. Kata “lebih” muncul dari hubungan antara dua pilihan.",
        "note": {
          "heading": "Di mana kemeja putih disebut?",
          "body": "Rin dan Ani sudah melihat kemeja putih sebagai pilihan lain. Ani dapat membiarkan pembanding itu tersirat. Ucapannya menjelaskan bahwa ia lebih suka yang merah. Sikapnya terhadap kemeja putih belum diketahui."
        }
      },
      "formation": {
        "intro": "N adalah nomina atau frasa nomina yang menyebut pilihan yang lebih disukai. Pada dialog di bawah, Rin dan Ani melihat kemeja merah dan putih. Setelah menyampaikan seleranya, Rin bertanya tentang selera Ani.",
        "parts": [
          {
            "form": "N pilihan + のほうが",
            "label": "Pilihan yang ditonjolkan"
          },
          {
            "form": "predikat",
            "label": "Hal yang dibandingkan"
          }
        ],
        "worked": {
          "parts": [
            "赤[あか]いシャツのほうが",
            "好[す]きです。"
          ],
          "translation": "Saya lebih suka kemeja merah."
        },
        "rowsHeading": "Perhatikan pilihan dan predikatnya",
        "typeNote": "Pada 赤[あか]いシャツ, 赤[あか]い menerangkan warna kemeja. Tambahkan のほうが setelah frasa itu. Predikat 好[す]きです menunjukkan kesukaan, sedangkan 安[やす]いです menunjukkan harga yang lebih murah dalam perbandingan.",
        "questionHeading": "Rin mendengar pilihan Ani",
        "turns": [
          {
            "label": "Rin",
            "ja": "A: 私[わたし]は白[しろ]いシャツが好[す]きです。アニさんはどうですか。",
            "translation": "A: Saya suka kemeja putih. Kalau Ani?"
          },
          {
            "label": "Ani",
            "ja": "B: 赤[あか]いシャツのほうが好[す]きです。",
            "translation": "B: Saya lebih suka kemeja merah."
          }
        ],
        "noteHeading": "Hubungkan pola dengan dua pilihan"
      },
      "examples": {
        "intro": "Cari pilihan pembanding dari situasinya, lalu periksa aspek yang disebut oleh predikat.",
        "sentenceContext": "Hana sedang melihat dua tas bersama Mei, satu kecil dan satu besar. Hana lebih suka tas kecil dan menyebut pilihannya kepada Mei.",
        "dialogueContext": "Ken (A) dan Yui (B) sedang memilih antara ramen dan udon di pusat jajanan. Ken menyebut bahwa ia suka udon, lalu meminta pendapat Yui.",
        "readingContext": "Nao mencatat hasil melihat dua kemeja. Label kemeja putih bertuliskan 1.000 yen. Label kemeja merah bertuliskan 2.000 yen. Nao lebih menyukai yang merah.",
        "sentenceNote": "小[ちい]さいかばんのほうが menonjolkan tas kecil. Pembandingnya tas besar yang juga sedang mereka lihat.",
        "readingNote": "安[やす]いです membandingkan harga dengan data dari dua label. 好[す]きです membandingkan selera Nao. Predikatnya berbeda, sehingga pilihan yang menonjol juga bisa berbeda."
      },
      "usage": {
        "intro": "Tentukan barang dan aspek yang dinilai sebelum menyatakan pilihan.",
        "titles": [
          "Kenali dua pilihan",
          "Tentukan aspek penilaiannya",
          "Sebut pilihan yang lebih disukai"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Memilih salah satu rute",
            "ja": "地下鉄[ちかてつ]のほうが速[はや]いです。",
            "translation": "Kereta bawah tanah lebih cepat."
          },
          {
            "label": "Memilih waktu belajar",
            "ja": "朝[あさ]のほうが静[しず]かです。",
            "translation": "Pagi hari lebih tenang."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua ucapan membahas kemeja merah. Perhatikan bagaimana のほうが menyatakan hubungan antara dua pilihan secara langsung."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G059-Q4",
            "heading": "Nyatakan pilihan payung Aya"
          },
          {
            "questionId": "G059-Q5",
            "heading": "Apa yang bisa disimpulkan?"
          },
          {
            "questionId": "G059-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G059-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G059-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "白[しろ]い靴[くつ]",
            "translation": "sepatu putih"
          },
          {
            "ja": "赤[あか]い靴[くつ]",
            "translation": "sepatu merah"
          },
          {
            "ja": "好[す]き",
            "translation": "suka"
          }
        ],
        "rubric": [
          "Pilihan yang disebut adalah sepatu putih.",
          "Konteks membuat sepatu merah jelas sebagai pembanding.",
          "のほうが muncul setelah frasa benda, lalu diikuti predikat 好[す]きです.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Sebut pilihan yang lebih kamu sukai dan lanjutkan dengan pola perbandingan kesukaan."
      }
    }
  }
};
