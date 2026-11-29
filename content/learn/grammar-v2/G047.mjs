export default {
  "id": "G047",
  "heading": "Meminta barang atau memesan",
  "definition": "Gunakan N + を + ください untuk meminta barang, makanan, atau minuman dengan sopan.",
  "indonesianContrast": "Pesanan Ani dapat diterjemahkan sebagai “Teh, ya.” ください menyampaikan permintaannya. を menandai barang yang diminta dalam pola Jepang.",
  "meaning": "Ani sudah memilih teh. Ia berkata お茶[ちゃ]をください。 untuk memesan teh. を mengikuti お茶[ちゃ] dan menandai barang yang diminta.\n\nください membuat ucapan itu menjadi permintaan langsung yang sopan. Dalam adegan ini, pelayan memahami bahwa Ani meminta teh. Terjemahan yang alami saat memesan adalah “Teh, ya.”",
  "visual": {
    "kind": "frame",
    "caption": "Baca pesanan Ani dari nama barang sampai bentuk permintaan.",
    "items": [
      {
        "label": "Barang yang diminta",
        "form": "お茶[ちゃ]",
        "description": "Ani memilih teh dari menu."
      },
      {
        "label": "Penanda barang",
        "form": "を",
        "description": "を mengikuti お茶[ちゃ] karena teh yang diminta."
      },
      {
        "label": "Bentuk permintaan",
        "form": "ください。",
        "description": "ください menyampaikan permintaan langsung yang sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pastikan barang yang kamu mau. Ani memilih teh dari menu, sehingga お茶[ちゃ] memberi tahu pelayan minuman yang harus disiapkan.",
      "Sebut nama barang saat itu cara paling jelas. Pakai これ jika lawan bicara dapat melihat barang atau gambar yang kamu tunjuk.",
      "Letakkan を setelah nama barang atau これ, lalu tambahkan ください. Susunan ini menunjukkan barang yang diminta dan bahwa kamu ingin barang itu diberikan kepadamu."
    ],
    "borderline": {
      "situation": "Di kedai, barang yang dipesan sudah jelas dari percakapan. Kamu mungkin mendengar コーヒーください。 (“Kopi, ya.”).",
      "choice": "Saat latihan meminta pola lengkap, gunakan コーヒーをください。",
      "reason": "Bentuk tanpa を lazim dalam percakapan saat memesan. Pada bentuk lengkap, を menyatakan peran kopi sebagai barang yang diminta."
    }
  },
  "comparison": {
    "title": "Memesan teh dan menyebut kesukaan",
    "leftLabel": "Meminta teh",
    "rightLabel": "Mengatakan suka teh",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "お茶[ちゃ]をください。",
        "right": "お茶[ちゃ]が好[す]きです。"
      },
      {
        "aspect": "Arti",
        "left": "Teh, ya.",
        "right": "Saya suka teh."
      },
      {
        "aspect": "Yang dipahami pelayan",
        "left": "Ani memesan teh. Pelayan bisa menjawab はい。 (“Baik.”).",
        "right": "Ani menyampaikan bahwa ia suka teh. Pesanannya belum dinyatakan."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Di kedai, Nao sudah melihat daftar minuman. Ketika pelayan datang, ia memesan kopi.",
      "ja": "コーヒーをください。",
      "translation": "Kopi, ya.",
      "note": "Nao menyebut コーヒー sebelum を. Dengan ください, kopi menjadi pesanannya dalam percakapan dengan pelayan."
    },
    {
      "kind": "dialogue",
      "context": "Mio (A) menunjuk gambar kue di menu yang bisa dilihat pelayan (B). Ia memilih kue itu dan langsung menyampaikan pesanannya.",
      "ja": "A: これをください。\nB: はい。",
      "translation": "A: Saya minta yang ini.\nB: Baik.",
      "note": "これ menggantikan nama barang karena pelayan bisa melihat gambar kue yang ditunjuk. を mengikuti これ. Jawaban はい menunjukkan pelayan menerima pesanan."
    },
    {
      "kind": "reading",
      "context": "Sora membaca menu di sebuah kedai. Kalimat pertama menyebut pilihan yang tersedia. Kalimat kedua adalah pesanannya kepada pelayan.",
      "ja": "ラーメンとサラダがあります。ラーメンをください。",
      "translation": "Ada ramen dan salad. Saya minta ramen.",
      "note": "ラーメン dan サラダ sama-sama muncul dalam daftar pilihan. Barang yang dipesan hanya ramen karena ラーメンを diikuti ください."
    }
  ],
  "production": {
    "prompt": "Pelayan datang ke mejamu. Kamu ingin meminta air. Tulis satu permintaan sopan dalam bahasa Jepang dengan pola lengkap yang memakai を.",
    "given": [
      "水[みず] — air"
    ],
    "rubric": [
      "Barang yang diminta adalah 水[みず].",
      "を tepat setelah nama barang.",
      "Permintaan diakhiri dengan ください。",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "水[みず]をください。",
    "translation": "Tolong beri saya air.",
    "note": "水[みず] menyebut air. を menandainya sebagai barang yang diminta. ください menyampaikan permintaannya kepada pelayan dengan sopan."
  },
  "questions": [
    {
      "prompt": "Pelayan menunggu pesanan Yui. Yui memilih salad dan ingin mengatakannya langsung kepada pelayan. Ucapan mana yang menyampaikan pesanannya?",
      "stem": "",
      "options": [
        "サラダが好[す]きです。",
        "サラダをください。",
        "ラーメンをください。",
        "サラダですか。"
      ],
      "answer": 1,
      "feedback": [
        "好[す]きです menyatakan bahwa Yui suka salad. Untuk memesan salad, gunakan ください.",
        "Tepat. サラダ diikuti を dan ください. Salad adalah makanan yang Yui minta kepada pelayan.",
        "Pola permintaannya tepat, tetapi ラーメン berarti ramen. Yui memilih salad.",
        "ですか membentuk pertanyaan yang mengecek apakah makanannya salad. Yui ingin memesan salad."
      ]
    },
    {
      "prompt": "Sebelum pelayan datang, Rin mengatakan kalimat pertama kepada Ani. Kalimat kedua ia ucapkan ketika pelayan mencatat pesanan. Apa yang Rin pesan?",
      "stem": "コーヒーが好[す]きです。ジュースをください。",
      "options": [
        "Kopi saja.",
        "Kopi dan jus.",
        "Jus saja.",
        "Rin belum memesan minuman."
      ],
      "answer": 2,
      "feedback": [
        "Kopi muncul bersama 好[す]きです. Rin sedang menceritakan kesukaannya pada kalimat itu.",
        "Kedua minuman memang disebut. Hanya ジュース yang diikuti をください, sehingga yang dipesan hanya jus.",
        "Tepat. ジュースをください。 menyatakan permintaan jus. Kalimat tentang kopi menyampaikan kesukaan Rin.",
        "Rin memesan minuman dengan kalimat kedua. ください menunjukkan bahwa ia meminta jus kepada pelayan."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk memesan teh dingin dengan sopan.",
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
        "お茶[ちゃ]",
        "冷[つめ]たい",
        "ください",
        "を"
      ],
      "answer": 3,
      "feedback": [
        "お茶[ちゃ] berada di slot kedua setelah kata sifat 冷[つめ]たい.",
        "冷[つめ]たい menerangkan お茶[ちゃ] di slot pertama.",
        "ください menutup kalimat permintaan sopan di slot terakhir.",
        "Tepat. Urutannya すみません、冷[つめ]たいお茶[ちゃ]をください。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk memesan kari kepada pelayan secara sopan.",
      "stem": "",
      "explanation": "Pasangkan nomina pesanan カレー dengan をください: カレーをください.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "すみません、",
            "after": "。"
          }
        ],
        "cues": [
          "memesan kari (カレー) · sopan"
        ],
        "accepted": [
          [
            "カレーをください"
          ],
          [
            "カレーを下[くだ]さい"
          ]
        ],
        "sample": "すみません、カレーをください。",
        "traps": [
          {
            "patterns": [
              "カレーがください"
            ],
            "feedback": "Gunakan partikel を sebelum ください untuk benda yang dipesan: カレーをください."
          },
          {
            "patterns": [
              "カレーください",
              "カレーです"
            ],
            "feedback": "Gunakan pola lengkap 〜をください agar terdengar jelas dan sopan: カレーをください."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Pelayan menanyakan pesanan minumanmu. Pesanlah air putih dengan sopan.",
      "stem": "",
      "explanation": "Sebutkan 水[みず] (atau お水[みず]) lalu tutup dengan をください.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "いらっしゃいませ。何[なに]がいいですか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "memesan air (水[みず]) dengan sopan"
        ],
        "accepted": [
          [
            "水[みず]をください"
          ],
          [
            "みずをください"
          ],
          [
            "お水[みず]をください"
          ],
          [
            "おみずをください"
          ]
        ],
        "sample": "水[みず]をください。",
        "traps": [
          {
            "patterns": [
              "水[みず]がください",
              "みずがください",
              "お水[みず]がください"
            ],
            "feedback": "Partikel untuk objek pesanan sebelum ください adalah を, bukan が: 水[みず]をください."
          },
          {
            "patterns": [
              "水[みず]です",
              "みずです",
              "水[みず]をです"
            ],
            "feedback": "Untuk memesan langsung kepada pelayan, gunakan 〜をください: 水[みず]をください."
          }
        ]
      }
    }
  ],
  "goal": "Meminta barang, makanan, atau minuman dengan Nをください dan memperjelas barang yang dimaksud.",
  "situation": "Di restoran, Ani sudah memilih teh dari menu. Pelayan berdiri di dekat meja dan menunggu pesanannya. Ani menyebut apa yang ingin ia pesan.",
  "formationPattern": "N + を + ください",
  "formation": {
    "steps": [
      {
        "from": "お茶[ちゃ]・を・ください",
        "to": "お茶[ちゃ]をください。",
        "note": "Mulai dengan barang yang diminta. Letakkan を setelah お茶[ちゃ] dan akhiri dengan ください."
      }
    ],
    "rows": [
      {
        "base": "お茶[ちゃ]",
        "formed": "お茶[ちゃ]をください。",
        "note": "を menandai teh sebagai barang yang diminta."
      },
      {
        "base": "これ",
        "formed": "これをください。",
        "note": "これ merujuk pada barang atau gambar yang ditunjuk jika lawan bicara dapat melihatnya."
      }
    ],
    "note": "Letakkan を setelah seluruh nama barang atau frasa yang menunjuk barang, lalu ucapkan ください. Pada dialog ini, はい menunjukkan bahwa pelayan menerima pesanan Ani."
  },
  "mistakes": [
    {
      "wrong": "お茶[ちゃ]がください。",
      "right": "お茶[ちゃ]をください。",
      "reason": "Ani tetap ingin memesan teh. Pada bentuk lengkap dengan ください, gunakan を setelah お茶[ちゃ] untuk menandai minuman yang diminta.",
      "kind": "form"
    }
  ],
  "summary": [
    "Sebut barang yang kamu minta. Gunakan これ bila rujukannya jelas.",
    "Pada pola lengkap, letakkan を tepat setelah nama atau penunjuk barang.",
    "Akhiri permintaan sopan dengan ください."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "お茶[ちゃ]をください。",
      "translation": "Teh, ya."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun nama barang, を, dan ください",
      "pattern": "N + を + ください",
      "rows": [
        {
          "use": "Memesan teh",
          "ja": "お茶[ちゃ]をください。",
          "translation": "Teh, ya."
        },
        {
          "use": "Memesan salad",
          "ja": "サラダをください。",
          "translation": "Salad, ya."
        },
        {
          "use": "Memesan ramen",
          "ja": "ラーメンをください。",
          "translation": "Saya minta ramen."
        }
      ],
      "note": "Letakkan を setelah seluruh nama barang atau frasa yang menunjuk barang, lalu ucapkan ください. Pada dialog ini, はい menunjukkan bahwa pelayan menerima pesanan Ani."
    },
    "examples": {
      "heading": "Pesanan dalam tiga situasi",
      "sentence": {
        "label": "Memesan kopi",
        "ja": "コーヒーをください。",
        "translation": "Kopi, ya."
      },
      "dialogue": {
        "label": "Menunjuk kue di menu",
        "turns": [
          {
            "ja": "A: これをください。",
            "translation": "A: Saya minta yang ini."
          },
          {
            "ja": "B: はい。",
            "translation": "B: Baik."
          }
        ],
        "note": "これ menggantikan nama barang karena pelayan bisa melihat gambar kue yang ditunjuk. を mengikuti これ. Jawaban はい menunjukkan pelayan menerima pesanan."
      },
      "reading": {
        "label": "Memilih ramen dari menu",
        "ja": "ラーメンとサラダがあります。ラーメンをください。",
        "translation": "Ada ramen dan salad. Saya minta ramen."
      }
    },
    "usage": {
      "heading": "Buat barang yang diminta jelas",
      "steps": [
        "Pastikan barang yang kamu mau. Ani memilih teh dari menu, sehingga お茶[ちゃ] memberi tahu pelayan minuman yang harus disiapkan.",
        "Sebut nama barang saat itu cara paling jelas. Pakai これ jika lawan bicara dapat melihat barang atau gambar yang kamu tunjuk.",
        "Letakkan を setelah nama barang atau これ, lalu tambahkan ください. Susunan ini menunjukkan barang yang diminta dan bahwa kamu ingin barang itu diberikan kepadamu."
      ],
      "borderlineTitle": "Ketika を dihilangkan saat memesan",
      "borderline": "Di kedai, barang yang dipesan sudah jelas dari percakapan. Kamu mungkin mendengar コーヒーください。 (“Kopi, ya.”). Saat latihan meminta pola lengkap, gunakan コーヒーをください。 Bentuk tanpa を lazim dalam percakapan saat memesan. Pada bentuk lengkap, を menyatakan peran kopi sebagai barang yang diminta."
    },
    "comparison": {
      "heading": "Memesan teh dan menyebut kesukaan",
      "leftLabel": "Meminta teh",
      "rightLabel": "Mengatakan suka teh",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "お茶[ちゃ]をください。",
          "right": "お茶[ちゃ]が好[す]きです。"
        },
        {
          "aspect": "Arti",
          "left": "Teh, ya.",
          "right": "Saya suka teh."
        },
        {
          "aspect": "Yang dipahami pelayan",
          "left": "Ani memesan teh. Pelayan bisa menjawab はい。 (“Baik.”).",
          "right": "Ani menyampaikan bahwa ia suka teh. Pesanannya belum dinyatakan."
        }
      ],
      "mistakesHeading": "Sesuaikan maksud dan periksa partikelnya",
      "mistakes": [
        {
          "wrong": "お茶[ちゃ]が好[す]きです。",
          "right": "お茶[ちゃ]をください。",
          "reason": "Kalimat pertama wajar ketika Ani membicarakan seleranya. Saat Ani sudah siap memesan, ucapan kedua menyampaikan permintaannya kepada pelayan.",
          "label": "Saat Ani beralih dari selera ke pesanan",
          "context": "Ketika membicarakan pilihan minuman, Ani menyebut ia suka teh. Pelayan lalu menunggu pesanannya.",
          "kind": "alternative"
        },
        {
          "wrong": "お茶[ちゃ]がください。",
          "right": "お茶[ちゃ]をください。",
          "reason": "Ani tetap ingin memesan teh. Pada bentuk lengkap dengan ください, gunakan を setelah お茶[ちゃ] untuk menandai minuman yang diminta.",
          "label": "Pasangkan barang dengan partikel yang tepat",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan barang yang diminta dan maksud ucapannya. Jika diminta bentuk lengkap, cek posisi を."
    },
    "summary": {
      "heading": "Meminta barang dengan sopan",
      "points": [
        "Sebut barang yang kamu minta. Gunakan これ bila rujukannya jelas.",
        "Pada pola lengkap, letakkan を tepat setelah nama atau penunjuk barang.",
        "Akhiri permintaan sopan dengan ください."
      ],
      "production": {
        "heading": "Minta air kepada pelayan",
        "prompt": "Pelayan datang ke mejamu. Kamu ingin meminta air. Tulis satu permintaan sopan dalam bahasa Jepang dengan pola lengkap yang memakai を."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**お茶[ちゃ]** menyebut minuman yang Ani minta. **を** menandai teh sebagai barang yang diminta. **ください** menutup ucapan sebagai permintaan langsung yang sopan.",
        "conclusion": "Dalam situasi ini, pelayan memahami bahwa Ani memesan teh. “Teh, ya” menyampaikan maksud itu secara alami dalam bahasa Indonesia.",
        "note": {
          "heading": "Apa yang ditunjukkan oleh を?",
          "body": "を menunjukkan peran お茶[ちゃ] dalam ucapan Ani. Maksud meminta disampaikan oleh ください. Bentuk ini lazim saat memesan. Seberapa formal sebuah permintaan terasa juga bergantung pada situasi."
        }
      },
      "formation": {
        "intro": "N berarti nomina atau frasa nomina, yaitu nama atau sebutan untuk barang yang diminta. Pada dialog di bawah, Ani menyebut teh dan pelayan menanggapi pesanannya.",
        "parts": [
          {
            "form": "N",
            "label": "Barang yang diminta"
          },
          {
            "form": "を",
            "label": "Penanda barang"
          },
          {
            "form": "ください",
            "label": "Bentuk permintaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "お茶[ちゃ]",
            "を",
            "ください。"
          ],
          "translation": "Teh, ya."
        },
        "rowsHeading": "Ganti nama barang sesuai pilihanmu",
        "typeNote": "Partikel を ditulis を dan dibaca お. Dalam pesanan Ani, を muncul tepat setelah お茶[ちゃ] dan sebelum ください.",
        "questionHeading": "Pesanan Ani dan respons pelayan",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: お茶[ちゃ]をください。",
            "translation": "A: Teh, ya."
          },
          {
            "label": "Pelayan",
            "ja": "B: はい。",
            "translation": "B: Baik."
          }
        ],
        "noteHeading": "Letak を dalam permintaan"
      },
      "examples": {
        "intro": "Cari nama atau penunjuk barang yang diikuti をください.",
        "sentenceContext": "Di kedai, Nao sudah melihat daftar minuman. Ketika pelayan datang, ia memesan kopi.",
        "dialogueContext": "Mio (A) menunjuk gambar kue di menu yang bisa dilihat pelayan (B). Ia memilih kue itu dan langsung menyampaikan pesanannya.",
        "readingContext": "Sora membaca menu di sebuah kedai. Kalimat pertama menyebut pilihan yang tersedia. Kalimat kedua adalah pesanannya kepada pelayan.",
        "sentenceNote": "Nao menyebut コーヒー sebelum を. Dengan ください, kopi menjadi pesanannya dalam percakapan dengan pelayan.",
        "readingNote": "ラーメン dan サラダ sama-sama muncul dalam daftar pilihan. Barang yang dipesan hanya ramen karena ラーメンを diikuti ください."
      },
      "usage": {
        "intro": "Bayangkan apa yang bisa diketahui lawan bicara dari ucapan atau gerakanmu.",
        "titles": [
          "Tentukan barangnya",
          "Sebut nama atau tunjuk barangnya",
          "Susun permintaan lengkap"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Memesan di kafe",
            "ja": "水[みず]をください。",
            "translation": "Tolong air putih."
          },
          {
            "label": "Meminta barang di toko",
            "ja": "この切手[きって]をください。",
            "translation": "Tolong perangko ini."
          }
        ]
      },
      "comparison": {
        "intro": "Ani dan pelayan sedang melihat pilihan minuman yang sama. を mengikuti お茶[ちゃ] pada permintaan dengan ください. が mengikuti お茶[ちゃ] saat Ani menjelaskan kesukaannya dengan 好[す]きです."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G047-Q4",
            "heading": "Pesan salad"
          },
          {
            "questionId": "G047-Q5",
            "heading": "Bedakan selera dan pesanan"
          },
          {
            "questionId": "G047-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G047-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G047-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "水[みず]",
            "translation": "air"
          }
        ],
        "rubric": [
          "Barang yang diminta adalah 水[みず].",
          "を tepat setelah nama barang.",
          "Permintaan diakhiri dengan ください。",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Gunakan kata bantu untuk menyebut barang yang kamu minta."
      }
    }
  }
};
