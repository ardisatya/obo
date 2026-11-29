export default {
  "id": "G046",
  "heading": "Menanyakan jenis atau ciri",
  "definition": "Letakkan どんな tepat sebelum nomina untuk menanyakan jenis atau ciri hal yang disebut.",
  "indonesianContrast": "Dalam bahasa Indonesia, “seperti apa” umumnya muncul setelah hal yang ditanya, seperti “kotanya seperti apa?”. Dalam pola Jepang ini, どんな berada tepat sebelum nomina, seperti pada どんな町[まち].",
  "meaning": "Ani sudah tahu kota yang diceritakan Rin. Ia memakai そこは untuk menjadikan tempat itu topik pembicaraan. Dalam どんな町[まち], 町[まち] menunjukkan bahwa Ani bertanya tentang sebuah kota, dan どんな meminta gambaran kota itu.\n\nです menjaga ragam tutur tetap sopan, dan か di akhir menandai pertanyaan. Rin menjawab 静[しず]かな町[まち]です。 Ciri baru yang ia sampaikan adalah bahwa kotanya tenang.",
  "visual": {
    "kind": "frame",
    "caption": "Baca pertanyaan Ani dari topik sampai penutup.",
    "items": [
      {
        "label": "Topik",
        "form": "そこは",
        "description": "Tempat Rin berada menjadi topik pembicaraan."
      },
      {
        "label": "Frasa yang meminta gambaran",
        "form": "どんな町[まち]",
        "description": "町[まち] menyebut hal yang ditanya dan どんな meminta cirinya."
      },
      {
        "label": "Penutup pertanyaan",
        "form": "ですか。",
        "description": "です memberi ragam sopan dan か menandai pertanyaan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pastikan hal yang dirujuk sudah jelas. Ani sudah tahu tempat Rin berada, jadi そこは cukup untuk menunjukkan topiknya.",
      "Tentukan informasi yang ingin kamu dapatkan. Untuk meminta gambaran seperti suasana atau ukuran kota, gunakan どんな.",
      "Pilih nomina yang sesuai dengan hal yang ingin digambarkan. Ani memakai 町[まち] dan meletakkannya langsung setelah どんな. ですか mengakhiri pertanyaan sopan."
    ],
    "borderline": {
      "situation": "Ani dan Rin sama-sama tahu kota mana yang dimaksud. Ani menanyakan cirinya dengan そこはどんな町[まち]ですか。",
      "choice": "Rin bisa menjawab 静[しず]かな町[まち]です。 atau 静[しず]かです。 Keduanya berarti “Kotanya tenang” dalam percakapan itu.",
      "reason": "Jawaban pendek sudah jelas selama topiknya masih kota tersebut. Bentuk yang menyebut 町[まち] menegaskan kembali hal yang sedang digambarkan."
    }
  },
  "comparison": {
    "title": "Menanyakan ciri atau memilih satu buku",
    "leftLabel": "Meminta jenis atau ciri",
    "rightLabel": "Memilih satu buku",
    "rows": [
      {
        "aspect": "Konteks",
        "left": "Mei ingin tahu selera baca Sora secara umum.",
        "right": "Mei dan Sora melihat tiga buku di meja. Mei ingin tahu buku mana yang Sora sukai."
      },
      {
        "aspect": "Pertanyaan",
        "left": "どんな本[ほん]が好[す]きですか。",
        "right": "どの本[ほん]が好[す]きですか。"
      },
      {
        "aspect": "Arti pertanyaan",
        "left": "Kamu suka buku seperti apa?",
        "right": "Kamu suka buku yang mana?"
      },
      {
        "aspect": "Jawaban Sora",
        "left": "面白[おもしろ]い本[ほん]が好[す]きです。",
        "right": "この本[ほん]が好[す]きです。"
      },
      {
        "aspect": "Arti jawaban",
        "left": "Saya suka buku yang menarik.",
        "right": "Saya suka buku ini."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Saat naik ke bukit, Yui dan Nao melihat sebuah kota di kejauhan. Yui menunjuknya dan ingin tahu seperti apa kota itu.",
      "ja": "あそこはどんな町[まち]ですか。",
      "translation": "Kota yang di kejauhan itu seperti apa?",
      "note": "あそこは merujuk pada tempat jauh yang Yui tunjuk. Dengan どんな町[まち], ia dapat meminta gambaran, misalnya apakah kotanya besar atau tenang."
    },
    {
      "kind": "dialogue",
      "context": "Mei (A) ingin merekomendasikan bacaan kepada Sora (B). Ia menanyakan seleranya secara umum. Sora suka buku yang menarik.",
      "ja": "A: どんな本[ほん]が好[す]きですか。\nB: 面白[おもしろ]い本[ほん]が好[す]きです。",
      "translation": "A: Kamu suka buku seperti apa?\nB: Saya suka buku yang menarik.",
      "note": "Mei menanyakan buku seperti apa yang disukai Sora. Jawaban 面白[おもしろ]い本[ほん] menyebut ciri buku. が mengikuti frasa benda pada pertanyaan dan jawaban karena predikatnya 好[す]きです."
    },
    {
      "kind": "reading",
      "context": "Rin dan Mei baru pindah ke tempat tinggal masing-masing. Dalam pesan kepada Mei, Rin menanyakan ciri kamar Mei, lalu memberi tahu ukuran kamarnya sendiri.",
      "ja": "メイさんの新[あたら]しい部屋[へや]はどんな部屋[へや]ですか。私[わたし]の部屋[へや]は小[ちい]さいです。",
      "translation": "Kamar baru Mei seperti apa? Kamar saya kecil.",
      "note": "Pertanyaan pertama tentang kamar Mei. Kalimat kedua memperkenalkan topik 私[わたし]の部屋[へや]は, kamar Rin sebagai pengirim pesan. Jadi 小[ちい]さいです menggambarkan kamar Rin."
    }
  ],
  "production": {
    "prompt": "Rin baru pindah sekolah dan sudah menyebut nama sekolahnya. Kamu ingin tahu seperti apa sekolah itu. Tulis satu pertanyaan sopan dalam bahasa Jepang dengan どんな. Sebut sekolah Rin sebagai topik.",
    "given": [
      "リンさんの学校[がっこう] — sekolah Rin",
      "学校[がっこう] — sekolah"
    ],
    "rubric": [
      "Topik pertanyaan menunjuk sekolah Rin.",
      "どんな tepat sebelum nomina 学校[がっこう].",
      "Pertanyaannya meminta ciri sekolah dan berakhir dengan ですか。",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "リンさんの学校[がっこう]はどんな学校[がっこう]ですか。",
    "translation": "Sekolah Rin seperti apa?",
    "note": "リンさんの学校[がっこう]は menetapkan sekolah Rin sebagai topik. どんな学校[がっこう] meminta gambaran sekolah itu, dan ですか menutup pertanyaan sopan."
  },
  "questions": [
    {
      "prompt": "Aya sudah tahu sekolah mana yang sedang diceritakan teman barunya. Ia ingin bertanya dengan sopan seperti apa sekolah itu. Kalimat mana yang sesuai?",
      "stem": "",
      "options": [
        "学校[がっこう]はどこですか。",
        "そこはどんな学校[がっこう]ですか。",
        "そこは学校[がっこう]ですか。",
        "どの学校[がっこう]が好[す]きですか。"
      ],
      "answer": 1,
      "feedback": [
        "どこ meminta lokasi sekolah. Aya ingin mendengar gambaran sekolah yang sudah disebut.",
        "Tepat. そこは menunjuk sekolah yang sedang dibicarakan dan どんな学校[がっこう] meminta cirinya.",
        "Kalimat ini mengecek apakah tempat itu sebuah sekolah. Aya sudah tahu hal itu dan ingin mendengar cirinya.",
        "Pertanyaan ini meminta pilihan sekolah yang disukai. Aya sedang membahas satu sekolah dan ingin mengetahui seperti apa sekolah itu."
      ]
    },
    {
      "prompt": "Noa memperlihatkan tiga tas kepada Emi. Noa ingin Emi menunjuk satu tas yang ia sukai dari ketiganya. Pertanyaan mana yang sesuai dengan tujuan itu dan jawaban Emi?",
      "stem": "B: このかばんが好[す]きです。",
      "options": [
        "どんなかばんが好[す]きですか。",
        "かばんはどこですか。",
        "どのかばんが好[す]きですか。",
        "このかばんが好[す]きですか。"
      ],
      "answer": 2,
      "feedback": [
        "どんなかばん meminta jenis atau ciri tas yang disukai. Di sini Noa meminta satu pilihan dari tiga tas yang ditunjukkan.",
        "どこ meminta lokasi tas. Ketiga tas sudah ada di hadapan Noa dan Emi.",
        "Tepat. どのかばん meminta Emi memilih satu dari tas yang ada. このかばん menunjukkan pilihan Emi.",
        "このかばん sudah menunjuk satu tas. Pertanyaan ini meminta konfirmasi tentang tas tersebut, sedangkan Noa ingin Emi memilih sendiri."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan jenis musik apa yang disukai Ken.",
      "stem": "",
      "starOrder": {
        "before": "ケンさんは",
        "after": "か。",
        "starSlot": 0
      },
      "correctOrder": [
        2,
        0,
        1,
        3
      ],
      "options": [
        "音楽[おんがく]",
        "が",
        "どんな",
        "好[す]きです"
      ],
      "answer": 2,
      "feedback": [
        "音楽[おんがく] langsung mengikuti どんな di slot kedua.",
        "が menandai どんな音楽[おんがく] di slot ketiga sebelum 好[す]きです.",
        "Tepat. Urutannya ケンさんはどんな音楽[おんがく]が好[す]きですか。",
        "好[す]きです menempati slot terakhir sebelum か."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Kamu ingin tahu gambaran tentang kota Nara. Lengkapi pertanyaan berikut untuk menanyakan kota seperti apa Nara itu.",
      "stem": "",
      "explanation": "Letakkan どんな tepat di depan nomina 町[まち] untuk menanyakan sifat/gambaran: どんな町[まち].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "奈良[なら]は",
            "after": "ですか。"
          }
        ],
        "cues": [
          "kota (町[まち]) yang seperti apa"
        ],
        "accepted": [
          [
            "どんな町[まち]"
          ],
          [
            "どんなまち"
          ]
        ],
        "sample": "奈良[なら]はどんな町[まち]ですか。",
        "traps": [
          {
            "patterns": [
              "どの町[まち]",
              "どのまち"
            ],
            "feedback": "どの menanyakan pilihan “yang mana” dari daftar tertentu; untuk menanyakan sifat atau gambaran gunakan どんな町[まち]."
          },
          {
            "patterns": [
              "何[なん]の町[まち]",
              "なんのまち"
            ],
            "feedback": "Untuk menanyakan deskripsi kota, gunakan どんな町[まち]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu baru saja mengatakan ia suka olahraga. Tanyakan jenis olahraga apa yang ia sukai.",
      "stem": "",
      "explanation": "Gabungkan どんなスポーツ dengan が好[す]き sebelum ですか: どんなスポーツが好[す]き.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "わたしはスポーツが好[す]きです。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "ですか。"
          }
        ],
        "cues": [
          "olahraga (スポーツ) seperti apa yang disukai (好[す]き)"
        ],
        "accepted": [
          [
            "どんなスポーツが好[す]き"
          ],
          [
            "どんなスポーツがすき"
          ]
        ],
        "sample": "どんなスポーツが好[す]きですか。",
        "traps": [
          {
            "patterns": [
              "どのスポーツが好[す]き",
              "どのスポーツがすき"
            ],
            "feedback": "Karena tidak memilih dari daftar opsi di depan mata, gunakan どんな bukan どの: どんなスポーツが好[す]き."
          },
          {
            "patterns": [
              "どんなスポーツを好[す]き",
              "どんなスポーツをすき"
            ],
            "feedback": "好[す]き memakai partikel が, bukan を: どんなスポーツが好[す]き."
          }
        ]
      }
    }
  ],
  "goal": "Menanyakan jenis atau ciri dengan どんな + N dan memahami informasi deskriptif yang diberikan dalam jawaban.",
  "situation": "Rin sedang berkunjung ke sebuah kota dan menceritakannya kepada Ani lewat telepon. Ani sudah tahu kota mana yang dimaksud. Ia ingin tahu seperti apa suasana di sana.",
  "formationPattern": "topik + は + どんな + N + ですか",
  "formation": {
    "steps": [
      {
        "from": "そこ・どんな町[まち]・ですか",
        "to": "そこはどんな町[まち]ですか。",
        "note": "Tandai topik dengan は, tempatkan どんな tepat sebelum 町[まち], lalu tambahkan ですか."
      }
    ],
    "rows": [
      {
        "base": "町[まち]",
        "formed": "そこはどんな町[まち]ですか。",
        "note": "どんな町[まち] meminta gambaran kota yang dijadikan topik."
      },
      {
        "base": "本[ほん]",
        "formed": "どんな本[ほん]が好[す]きですか。",
        "note": "が mengikuti seluruh frasa どんな本[ほん] pada pola kesukaan."
      }
    ],
    "note": "Pada contoh buku, が mengikuti seluruh frasa どんな本[ほん] dan menandai hal yang disukai dalam pola 好[す]きです. Pada pertanyaan Ani, frasa どんな町[まち] langsung diikuti ですか."
  },
  "mistakes": [
    {
      "wrong": "そこは町[まち]どんなですか。",
      "right": "そこはどんな町[まち]ですか。",
      "reason": "Tujuan Ani tetap meminta gambaran kota yang sama. Tempatkan どんな sebelum 町[まち] supaya どんな町[まち] menjadi satu frasa.",
      "kind": "form"
    }
  ],
  "summary": [
    "Letakkan どんな tepat sebelum nomina untuk meminta jenis atau ciri.",
    "Gunakan ですか untuk menutup pertanyaan nominal yang sopan. Frasa どんな + N juga dapat muncul bersama predikat seperti 好[す]きですか.",
    "Jawab dengan informasi tentang jenis atau cirinya. Deskripsi singkat sudah cukup jika rujukannya jelas."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "そこはどんな町[まち]ですか。",
      "translation": "Kota di sana seperti apa?"
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Letakkan どんな sebelum nomina",
      "pattern": "topik + は + どんな + N + ですか",
      "rows": [
        {
          "use": "Meminta gambaran kota yang sedang dibicarakan",
          "ja": "そこはどんな町[まち]ですか。",
          "translation": "Kota di sana seperti apa?"
        },
        {
          "use": "Menanyakan jenis buku yang disukai",
          "ja": "どんな本[ほん]が好[す]きですか。",
          "translation": "Kamu suka buku seperti apa?"
        },
        {
          "use": "Menanyakan ciri kamar ketika rujukannya sudah jelas",
          "ja": "どんな部屋[へや]ですか。",
          "translation": "Kamarnya seperti apa?"
        }
      ],
      "note": "Pada contoh buku, が mengikuti seluruh frasa どんな本[ほん] dan menandai hal yang disukai dalam pola 好[す]きです. Pada pertanyaan Ani, frasa どんな町[まち] langsung diikuti ですか."
    },
    "examples": {
      "heading": "Tiga pertanyaan yang meminta gambaran",
      "sentence": {
        "label": "Kota yang terlihat dari bukit",
        "ja": "あそこはどんな町[まち]ですか。",
        "translation": "Kota yang di kejauhan itu seperti apa?"
      },
      "dialogue": {
        "label": "Selera baca Sora",
        "turns": [
          {
            "ja": "A: どんな本[ほん]が好[す]きですか。",
            "translation": "A: Kamu suka buku seperti apa?"
          },
          {
            "ja": "B: 面白[おもしろ]い本[ほん]が好[す]きです。",
            "translation": "B: Saya suka buku yang menarik."
          }
        ],
        "note": "Mei menanyakan buku seperti apa yang disukai Sora. Jawaban 面白[おもしろ]い本[ほん] menyebut ciri buku. が mengikuti frasa benda pada pertanyaan dan jawaban karena predikatnya 好[す]きです."
      },
      "reading": {
        "label": "Pesan tentang kamar baru",
        "ja": "メイさんの新[あたら]しい部屋[へや]はどんな部屋[へや]ですか。私[わたし]の部屋[へや]は小[ちい]さいです。",
        "translation": "Kamar baru Mei seperti apa? Kamar saya kecil."
      }
    },
    "usage": {
      "heading": "Susun pertanyaan dari hal yang sudah diketahui",
      "steps": [
        "Pastikan hal yang dirujuk sudah jelas. Ani sudah tahu tempat Rin berada, jadi そこは cukup untuk menunjukkan topiknya.",
        "Tentukan informasi yang ingin kamu dapatkan. Untuk meminta gambaran seperti suasana atau ukuran kota, gunakan どんな.",
        "Pilih nomina yang sesuai dengan hal yang ingin digambarkan. Ani memakai 町[まち] dan meletakkannya langsung setelah どんな. ですか mengakhiri pertanyaan sopan."
      ],
      "borderlineTitle": "Ketika jawaban cukup menyebut satu ciri",
      "borderline": "Ani dan Rin sama-sama tahu kota mana yang dimaksud. Ani menanyakan cirinya dengan そこはどんな町[まち]ですか。 Rin bisa menjawab 静[しず]かな町[まち]です。 atau 静[しず]かです。 Keduanya berarti “Kotanya tenang” dalam percakapan itu. Jawaban pendek sudah jelas selama topiknya masih kota tersebut. Bentuk yang menyebut 町[まち] menegaskan kembali hal yang sedang digambarkan."
    },
    "comparison": {
      "heading": "Menanyakan ciri atau memilih satu buku",
      "leftLabel": "Meminta jenis atau ciri",
      "rightLabel": "Memilih satu buku",
      "rows": [
        {
          "aspect": "Konteks",
          "left": "Mei ingin tahu selera baca Sora secara umum.",
          "right": "Mei dan Sora melihat tiga buku di meja. Mei ingin tahu buku mana yang Sora sukai."
        },
        {
          "aspect": "Pertanyaan",
          "left": "どんな本[ほん]が好[す]きですか。",
          "right": "どの本[ほん]が好[す]きですか。"
        },
        {
          "aspect": "Arti pertanyaan",
          "left": "Kamu suka buku seperti apa?",
          "right": "Kamu suka buku yang mana?"
        },
        {
          "aspect": "Jawaban Sora",
          "left": "面白[おもしろ]い本[ほん]が好[す]きです。",
          "right": "この本[ほん]が好[す]きです。"
        },
        {
          "aspect": "Arti jawaban",
          "left": "Saya suka buku yang menarik.",
          "right": "Saya suka buku ini."
        }
      ],
      "mistakesHeading": "Sesuaikan pertanyaan dan susun frasanya",
      "mistakes": [
        {
          "wrong": "どんな本[ほん]が好[す]きですか。",
          "right": "どの本[ほん]が好[す]きですか。",
          "reason": "Pertanyaan pertama wajar untuk mengenal selera baca Sora. Saat Mei memperlihatkan tiga buku dan ingin Sora memilih satu, pertanyaan kedua sesuai dengan tujuan baru itu.",
          "label": "Saat pembicaraan beralih ke pilihan tertentu",
          "context": "Sesudah membahas selera baca, Mei meletakkan tiga buku di meja.",
          "kind": "alternative"
        },
        {
          "wrong": "そこは町[まち]どんなですか。",
          "right": "そこはどんな町[まち]ですか。",
          "reason": "Tujuan Ani tetap meminta gambaran kota yang sama. Tempatkan どんな sebelum 町[まち] supaya どんな町[まち] menjadi satu frasa.",
          "label": "Rangkai どんな dengan nominanya",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Baca tujuannya sebelum memilih jawaban. Dalam percakapan, beberapa deskripsi bisa wajar. Di latihan ini, konteks dan isi dialog menentukan jawabannya."
    },
    "summary": {
      "heading": "Menanyakan jenis dan ciri",
      "points": [
        "Letakkan どんな tepat sebelum nomina untuk meminta jenis atau ciri.",
        "Gunakan ですか untuk menutup pertanyaan nominal yang sopan. Frasa どんな + N juga dapat muncul bersama predikat seperti 好[す]きですか.",
        "Jawab dengan informasi tentang jenis atau cirinya. Deskripsi singkat sudah cukup jika rujukannya jelas."
      ],
      "production": {
        "heading": "Tanya tentang sekolah Rin",
        "prompt": "Rin baru pindah sekolah dan sudah menyebut nama sekolahnya. Kamu ingin tahu seperti apa sekolah itu. Tulis satu pertanyaan sopan dalam bahasa Jepang dengan どんな. Sebut sekolah Rin sebagai topik."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**そこは** menunjuk tempat Rin berada dan menjadikannya topik. **どんな町[まち]** meminta gambaran kota tersebut. Pada **ですか**, です membuat bentuknya sopan dan か menandai pertanyaan.",
        "conclusion": "Rin menjawab 静[しず]かな町[まち]です。 Artinya “Kotanya tenang.” Kata 静[しず]か memberi informasi yang belum Ani ketahui, yaitu suasana kotanya.",
        "note": {
          "heading": "Perhatikan hal yang sudah diketahui",
          "body": "Ani sudah tahu kota yang dibicarakan. Ia memakai どんな町[まち] karena ingin mendengar cirinya. Nomina 町[まち] menetapkan hal yang ingin ia ketahui lebih jauh."
        }
      },
      "formation": {
        "intro": "N berarti nomina atau kata benda. Letakkan どんな tepat sebelum N. Dalam percakapan Ani dan Rin, どんな町[まち] muncul sebagai satu frasa setelah topik そこは.",
        "parts": [
          {
            "form": "topik + は",
            "label": "Hal yang dibicarakan"
          },
          {
            "form": "どんな + N",
            "label": "Frasa yang meminta gambaran"
          },
          {
            "form": "ですか",
            "label": "Penutup pertanyaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "そこは",
            "どんな町[まち]",
            "ですか。"
          ],
          "translation": "Kota di sana seperti apa?"
        },
        "rowsHeading": "Kenali frasa どんな + N di dalam kalimat",
        "typeNote": "Pada jawaban Rin, 静[しず]か adalah な-adjektiva, sehingga 静[しず]かな menerangkan 町[まち]. Dalam 面白[おもしろ]い本[ほん], い-adjektiva 面白[おもしろ]い langsung diikuti 本[ほん].",
        "questionHeading": "Perhatikan ciri yang diberikan Rin",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: そこはどんな町[まち]ですか。",
            "translation": "A: Kota di sana seperti apa?"
          },
          {
            "label": "Rin",
            "ja": "B: 静[しず]かな町[まち]です。",
            "translation": "B: Kotanya tenang."
          }
        ],
        "noteHeading": "Lihat unsur setelah frasa"
      },
      "examples": {
        "intro": "Perhatikan hal yang ditanya dan informasi yang dapat menjawabnya.",
        "sentenceContext": "Saat naik ke bukit, Yui dan Nao melihat sebuah kota di kejauhan. Yui menunjuknya dan ingin tahu seperti apa kota itu.",
        "dialogueContext": "Mei (A) ingin merekomendasikan bacaan kepada Sora (B). Ia menanyakan seleranya secara umum. Sora suka buku yang menarik.",
        "readingContext": "Rin dan Mei baru pindah ke tempat tinggal masing-masing. Dalam pesan kepada Mei, Rin menanyakan ciri kamar Mei, lalu memberi tahu ukuran kamarnya sendiri.",
        "sentenceNote": "あそこは merujuk pada tempat jauh yang Yui tunjuk. Dengan どんな町[まち], ia dapat meminta gambaran, misalnya apakah kotanya besar atau tenang.",
        "readingNote": "Pertanyaan pertama tentang kamar Mei. Kalimat kedua memperkenalkan topik 私[わたし]の部屋[へや]は, kamar Rin sebagai pengirim pesan. Jadi 小[ちい]さいです menggambarkan kamar Rin."
      },
      "usage": {
        "intro": "Pikirkan apa yang sudah diketahui dan apa yang masih ingin kamu tanyakan.",
        "titles": [
          "Kenali hal yang sudah diketahui",
          "Tentukan informasi yang belum diketahui",
          "Pilih nominanya"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Menanyakan jenis musik",
            "ja": "どんな音楽[おんがく]が好[す]きですか。",
            "translation": "Musik seperti apa yang kamu suka?"
          },
          {
            "label": "Menanyakan sifat seseorang",
            "ja": "新[あたら]しい先生[せんせい]はどんな人[ひと]ですか。",
            "translation": "Guru yang baru orang seperti apa?"
          }
        ]
      },
      "comparison": {
        "intro": "Mei memakai が好[す]きですか pada kedua pertanyaan. Perhatikan apakah ia ingin mendengar ciri buku atau meminta Sora memilih satu buku dari tiga buku yang mereka lihat."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G046-Q4",
            "heading": "Tanya ciri sekolah"
          },
          {
            "questionId": "G046-Q5",
            "heading": "Pilih satu tas"
          },
          {
            "questionId": "G046-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G046-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G046-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "リンさんの学校[がっこう]",
            "translation": "sekolah Rin"
          },
          {
            "ja": "学校[がっこう]",
            "translation": "sekolah"
          }
        ],
        "rubric": [
          "Topik pertanyaan menunjuk sekolah Rin.",
          "どんな tepat sebelum nomina 学校[がっこう].",
          "Pertanyaannya meminta ciri sekolah dan berakhir dengan ですか。",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Rangkai どんな dengan nomina pada kata bantu sebelum menambahkan penutup pertanyaan."
      }
    }
  }
};
