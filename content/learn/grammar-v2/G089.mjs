export default {
  "id": "G089",
  "heading": "Menyebut letak benda dengan 上[うえ]・下[した]・中[なか]",
  "definition": "Gunakan nomina acuan + の + kata posisi untuk menunjukkan letak benda terhadap sebuah acuan. Letakkan に setelah seluruh frasa posisi saat menyebut keberadaan benda dengan あります.",
  "indonesianContrast": "Bahasa Indonesia menyebut posisi dulu pada “di dalam kotak”. Dalam frasa Jepang 箱[はこ]の中[なか], sebut kotaknya dulu, lalu の dan kata untuk “dalam”.",
  "meaning": "Rin memakai kotak sebagai acuan agar Ani tahu bagian mana yang perlu ia periksa. 箱[はこ]の中[なか] menyebut bagian dalam kotak. に menandai seluruh frasa itu sebagai lokasi.\n\n鍵[かぎ]が menyebut benda yang ada di lokasi tersebut. あります menyatakan bahwa kunci ada di sana. Ani bisa mencari langsung di bagian dalam kotak.",
  "visual": {
    "kind": "frame",
    "caption": "Baca petunjuk Rin dari lokasi sampai predikat.",
    "items": [
      {
        "label": "Posisi relatif",
        "form": "箱[はこ]の中[なか]に",
        "description": "Seluruh frasa sebelum に menunjuk bagian dalam kotak."
      },
      {
        "label": "Benda yang dicari",
        "form": "鍵[かぎ]が",
        "description": "鍵[かぎ]が menyebut kunci sebagai benda yang ada di lokasi itu."
      },
      {
        "label": "Keberadaan benda",
        "form": "あります。",
        "description": "あります menyatakan bahwa benda itu ada di lokasi tersebut."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan benda yang perlu ditemukan. Kalau Ani mencari kunci, kuncilah yang disebut dengan 鍵[かぎ]が.",
      "Pilih acuan yang mudah dikenali dan cukup dekat dengan benda itu. Kotak yang ada di depan Ani membantu mempersempit pencarian.",
      "Lihat posisi benda terhadap acuan itu. Pilih 上[うえ], 下[した], atau 中[なか] sesuai letaknya, lalu letakkan に setelah frasa posisi."
    ],
    "borderline": {
      "situation": "Sebuah kotak terbuka berada di atas meja. Bukunya ada di dalam kotak itu.",
      "choice": "Jika acuannya kotak, katakan 箱[はこ]の中[なか]に本[ほん]があります。 Jika acuannya meja, letak buku secara umum dapat disebut dengan 机[つくえ]の上[うえ]に本[ほん]があります。",
      "reason": "Kedua deskripsi dapat sesuai dengan posisi buku yang sama. Dalam contoh kedua, kotak dan isinya berada di atas meja. Jika teman perlu mengambil buku, sebut bagian dalam kotak agar petunjuknya lebih tepat."
    }
  },
  "comparison": {
    "title": "Dari kamar ke bagian dalam kotak",
    "leftLabel": "Lokasi umum",
    "rightLabel": "Posisi relatif",
    "rows": [
      {
        "aspect": "Ucapan Rin",
        "left": "部屋[へや]に鍵[かぎ]があります。",
        "right": "箱[はこ]の中[なか]に鍵[かぎ]があります。"
      },
      {
        "aspect": "Arti",
        "left": "Ada kunci di kamar.",
        "right": "Ada kunci di dalam kotak."
      },
      {
        "aspect": "Kapan dipakai?",
        "left": "Saat Ani hanya perlu tahu bahwa kuncinya ada di kamar.",
        "right": "Saat Ani perlu tahu bagian mana yang harus diperiksa untuk menemukan kunci."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Hana meletakkan buku di atas tutup kotak yang tertutup. Ia memberi tahu Rin, yang akan meminjam buku itu.",
      "ja": "箱[はこ]の上[うえ]に本[ほん]があります。",
      "translation": "Ada buku di atas kotak.",
      "note": "箱[はこ]の上[うえ]に menunjuk permukaan atas kotak. Dalam adegan ini, buku bertumpu pada tutupnya."
    },
    {
      "kind": "dialogue",
      "context": "Mei (A) mencari tasnya sebelum berangkat. Nao (B) melihat tas itu di lantai tepat di bawah meja.",
      "ja": "A: かばんはどこにありますか。\nB: 机[つくえ]の下[した]にあります。",
      "translation": "A: Tasnya ada di mana?\nB: Ada di bawah meja.",
      "note": "Mei memakai どこにありますか untuk menanyakan lokasi. Nao cukup menyebut 机[つくえ]の下[した]に karena tasnya sudah disebut dalam pertanyaan."
    },
    {
      "kind": "reading",
      "context": "Yui menulis catatan untuk teman sekamarnya setelah merapikan meja. Ia mencatat letak kunci dan buku.",
      "ja": "かばんの中[なか]に鍵[かぎ]があります。机[つくえ]の上[うえ]に本[ほん]があります。",
      "translation": "Ada kunci di dalam tas. Ada buku di atas meja.",
      "note": "Catatan pertama memakai tas sebagai acuan untuk kunci. Catatan kedua memakai meja sebagai acuan untuk buku. Kata setelah の menunjukkan bagian yang perlu diperiksa pada masing-masing acuan."
    }
  ],
  "production": {
    "prompt": "Mei sedang mencari buku. Kamu melihatnya di lantai, tepat di bawah meja. Tulis satu kalimat sopan yang memberi tahu Mei bahwa ada buku di bawah meja.",
    "given": [
      "机[つくえ] — meja",
      "下[した] — bawah",
      "本[ほん] — buku"
    ],
    "rubric": [
      "Meja adalah acuan. Kata untuk bawah muncul sesudah の.",
      "に berada setelah seluruh frasa posisi.",
      "Buku disebut sebagai benda yang ada di lokasi itu dengan が, lalu kalimat diakhiri dengan あります。",
      "Kana diterima untuk kanji yang belum kamu pelajari."
    ],
    "sample": "机[つくえ]の下[した]に本[ほん]があります。",
    "translation": "Ada buku di bawah meja.",
    "note": "机[つくえ]の下[した] memakai meja sebagai acuan dan menunjuk ruang di bawahnya. に menandai seluruh frasa sebagai lokasi. 本[ほん]が menyebut benda yang perlu ditemukan Mei."
  },
  "questions": [
    {
      "prompt": "Hana melihat sebuah tas terletak di lantai, tepat di bawah meja. Pilih kalimat yang menyatakan posisi tas dengan meja sebagai acuan.",
      "stem": "",
      "options": [
        "机[つくえ]の上[うえ]にかばんがあります。",
        "机[つくえ]の下[した]にかばんがあります。",
        "机[つくえ]の中[なか]にかばんがあります。",
        "かばんの下[した]に机[つくえ]があります。"
      ],
      "answer": 1,
      "feedback": [
        "上[うえ] mengarahkan pencarian ke bagian atas meja. Tasnya berada di lantai tepat di bawah meja.",
        "Tepat. 机[つくえ] adalah acuan dan 下[した] menunjukkan ruang di bawahnya.",
        "中[なか] menunjuk bagian dalam meja, misalnya ruang penyimpanan. Tasnya ada di ruang di bawah meja.",
        "Kalimat ini menjadikan tas sebagai acuan dan meja sebagai benda yang berada di bawahnya. Situasi meminta posisi tas terhadap meja."
      ]
    },
    {
      "prompt": "Sebuah kotak terbuka berada di atas meja. Di dalam kotak itu ada sebuah kunci. Mei meminta petunjuk yang memakai kotak sebagai acuan. Kalimat mana yang memenuhi permintaannya?",
      "stem": "",
      "options": [
        "机[つくえ]の上[うえ]に鍵[かぎ]があります。",
        "机[つくえ]の上[うえ]に箱[はこ]があります。",
        "箱[はこ]の中[なか]に鍵[かぎ]があります。",
        "箱[はこ]の上[うえ]に鍵[かぎ]があります。"
      ],
      "answer": 2,
      "feedback": [
        "Kalimat ini dapat menyebut letak kunci secara umum di atas meja. Mei meminta kotak sebagai acuan.",
        "Kalimat ini menyatakan letak kotak terhadap meja. Mei ingin menemukan kunci.",
        "Tepat. 箱[はこ] menjadi acuan dan 中[なか] mengarahkan Mei ke bagian dalamnya. 鍵[かぎ]が menyebut benda yang ia cari.",
        "Acuannya sudah tepat. 上[うえ] mengarahkan Mei ke bagian atas kotak, sedangkan kuncinya ada di dalam."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan ada kunci kecil di atas meja.",
      "stem": "",
      "starOrder": {
        "before": "あ、",
        "after": "があります。",
        "starSlot": 1
      },
      "correctOrder": [
        1,
        0,
        3,
        2
      ],
      "options": [
        "上[うえ]に",
        "机[つくえ]の",
        "鍵[かぎ]",
        "小[ちい]さい"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya あ、机[つくえ]の上[うえ]に小[ちい]さい鍵[かぎ]があります。",
        "机[つくえ]の menjadi benda acuan di slot pertama sebelum 上[うえ]に.",
        "鍵[かぎ] adalah benda yang berada di sana pada slot terakhir.",
        "小[ちい]さい menerangkan 鍵[かぎ] pada slot ketiga."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Jelaskan bahwa dompet berada di dalam tas.",
      "stem": "",
      "explanation": "Gabungkan benda acuan かばん dengan の + 中[なか].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "財布[さいふ]は",
            "after": "にあります。"
          }
        ],
        "cues": [
          "di dalam tas (かばん)"
        ],
        "accepted": [
          [
            "かばんの中[なか]"
          ],
          [
            "かばんのなか"
          ]
        ],
        "sample": "財布[さいふ]はかばんの中[なか]にあります。",
        "traps": [
          {
            "patterns": [
              "かばん中[なか]",
              "かばんなか"
            ],
            "feedback": "Sisipkan partikel の di antara かばん dan 中[なか]: かばんの中[なか]."
          },
          {
            "patterns": [
              "かばんの上[うえ]",
              "かばんのうえ"
            ],
            "feedback": "上[うえ] berarti “di atas”. Untuk “di dalam”, gunakan 中[なか]: かばんの中[なか]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu mencari sandal rumahnya. Beri tahu bahwa sandal itu ada di bawah tempat tidur.",
      "stem": "",
      "explanation": "Pasangkan の + 下[した] setelah ベッド untuk menyatakan “di bawah tempat tidur”.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "わたしのスリッパはどこにありますか。"
          }
        ],
        "template": [
          {
            "before": "ベッド",
            "after": "にありますよ。"
          }
        ],
        "cues": [
          "di bawah (tempat tidur)"
        ],
        "accepted": [
          [
            "の下[した]"
          ],
          [
            "のした"
          ]
        ],
        "sample": "ベッドの下[した]にありますよ。",
        "traps": [
          {
            "patterns": [
              "下[した]",
              "した"
            ],
            "feedback": "Jangan lupa partikel の antara ベッド dan 下[した]: の下[した]."
          },
          {
            "patterns": [
              "の上[うえ]",
              "のうえ"
            ],
            "feedback": "上[うえ] berarti “di atas”, sedangkan sandal ada “di bawah”: の下[した]."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan posisi benda yang berada di atas, di bawah, atau di dalam benda acuan dengan あります。",
  "situation": "Ani mencari kuncinya di kamar. Rin melihat kunci itu di dalam kotak terbuka di dekat Ani. Untuk membantu Ani menemukannya, Rin menunjuk kotak dan memberi petunjuk ini.",
  "formationPattern": "frasa posisi + に + benda + が + あります",
  "formation": {
    "steps": [
      {
        "from": "箱[はこ]",
        "to": "箱[はこ]の中[なか]",
        "note": "Hubungkan acuan dengan kata posisi menggunakan の."
      },
      {
        "from": "箱[はこ]の中[なか]",
        "to": "箱[はこ]の中[なか]に鍵[かぎ]があります。",
        "note": "Tambahkan に setelah frasa posisi, lalu sebut benda dengan が dan gunakan あります。"
      }
    ],
    "rows": [
      {
        "base": "箱[はこ]",
        "formed": "箱[はこ]の上[うえ]",
        "note": "上[うえ] — benda bertumpu pada tutup kotak."
      },
      {
        "base": "箱[はこ]",
        "formed": "箱[はこ]の下[した]",
        "note": "下[した] — benda berada di ruang tepat di bawah kotak."
      },
      {
        "base": "箱[はこ]",
        "formed": "箱[はこ]の中[なか]",
        "note": "中[なか] — benda berada di bagian dalam kotak."
      }
    ],
    "note": "Ani sudah menyebut kunci dan bagian dalam kotak. Rin cukup menjawab はい、あります。 karena keduanya masih jelas dari pertanyaan."
  },
  "mistakes": [
    {
      "wrong": "箱[はこ]の上[うえ]に鍵[かぎ]があります。",
      "right": "箱[はこ]の中[なか]に鍵[かぎ]があります。",
      "reason": "Susunan kalimat pertama benar. Namun, 上[うえ] akan mengarahkan Ani ke bagian atas kotak. Ganti dengan 中[なか] karena kuncinya ada di dalam.",
      "kind": "context"
    }
  ],
  "summary": [
    "Rangkai acuan + の + kata posisi. 上[うえ] menunjuk bagian atas, 下[した] bagian bawah, dan 中[なか] bagian dalam.",
    "Untuk menyebut keberadaan benda, letakkan に setelah seluruh frasa posisi, lalu sebut bendanya dengan が dan akhiri dengan あります。",
    "Pilih acuan yang membantu temanmu menemukan benda. Jika ia ingin tahu bagian mana yang perlu diperiksa, sebut posisi terhadap acuan itu."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "箱[はこ]の中[なか]に鍵[かぎ]があります。",
      "translation": "Ada kunci di dalam kotak."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun frasa posisi",
      "pattern": "frasa posisi + に + benda + が + あります",
      "rows": [
        {
          "use": "上[うえ] — benda bertumpu pada tutup kotak.",
          "ja": "箱[はこ]の上[うえ]",
          "translation": "di atas kotak"
        },
        {
          "use": "下[した] — benda berada di ruang tepat di bawah kotak.",
          "ja": "箱[はこ]の下[した]",
          "translation": "di bawah kotak"
        },
        {
          "use": "中[なか] — benda berada di bagian dalam kotak.",
          "ja": "箱[はこ]の中[なか]",
          "translation": "di dalam kotak"
        }
      ],
      "note": "Ani sudah menyebut kunci dan bagian dalam kotak. Rin cukup menjawab はい、あります。 karena keduanya masih jelas dari pertanyaan."
    },
    "examples": {
      "heading": "Posisi benda di kamar",
      "sentence": {
        "label": "Buku di atas tutup kotak",
        "ja": "箱[はこ]の上[うえ]に本[ほん]があります。",
        "translation": "Ada buku di atas kotak."
      },
      "dialogue": {
        "label": "Mencari tas sebelum berangkat",
        "turns": [
          {
            "ja": "A: かばんはどこにありますか。",
            "translation": "A: Tasnya ada di mana?"
          },
          {
            "ja": "B: 机[つくえ]の下[した]にあります。",
            "translation": "B: Ada di bawah meja."
          }
        ],
        "note": "Mei memakai どこにありますか untuk menanyakan lokasi. Nao cukup menyebut 机[つくえ]の下[した]に karena tasnya sudah disebut dalam pertanyaan."
      },
      "reading": {
        "label": "Catatan setelah merapikan meja",
        "ja": "かばんの中[なか]に鍵[かぎ]があります。机[つくえ]の上[うえ]に本[ほん]があります。",
        "translation": "Ada kunci di dalam tas. Ada buku di atas meja."
      }
    },
    "usage": {
      "heading": "Pilih acuan yang jelas",
      "steps": [
        "Tentukan benda yang perlu ditemukan. Kalau Ani mencari kunci, kuncilah yang disebut dengan 鍵[かぎ]が.",
        "Pilih acuan yang mudah dikenali dan cukup dekat dengan benda itu. Kotak yang ada di depan Ani membantu mempersempit pencarian.",
        "Lihat posisi benda terhadap acuan itu. Pilih 上[うえ], 下[した], atau 中[なか] sesuai letaknya, lalu letakkan に setelah frasa posisi."
      ],
      "borderlineTitle": "Saat ada dua acuan yang masuk akal",
      "borderline": "Sebuah kotak terbuka berada di atas meja. Bukunya ada di dalam kotak itu. Jika acuannya kotak, katakan 箱[はこ]の中[なか]に本[ほん]があります。 Jika acuannya meja, letak buku secara umum dapat disebut dengan 机[つくえ]の上[うえ]に本[ほん]があります。 Kedua deskripsi dapat sesuai dengan posisi buku yang sama. Dalam contoh kedua, kotak dan isinya berada di atas meja. Jika teman perlu mengambil buku, sebut bagian dalam kotak agar petunjuknya lebih tepat."
    },
    "comparison": {
      "heading": "Dari kamar ke bagian dalam kotak",
      "leftLabel": "Lokasi umum",
      "rightLabel": "Posisi relatif",
      "rows": [
        {
          "aspect": "Ucapan Rin",
          "left": "部屋[へや]に鍵[かぎ]があります。",
          "right": "箱[はこ]の中[なか]に鍵[かぎ]があります。"
        },
        {
          "aspect": "Arti",
          "left": "Ada kunci di kamar.",
          "right": "Ada kunci di dalam kotak."
        },
        {
          "aspect": "Kapan dipakai?",
          "left": "Saat Ani hanya perlu tahu bahwa kuncinya ada di kamar.",
          "right": "Saat Ani perlu tahu bagian mana yang harus diperiksa untuk menemukan kunci."
        }
      ],
      "mistakesHeading": "Sesuaikan petunjuk dengan situasi",
      "mistakes": [
        {
          "wrong": "部屋[へや]に鍵[かぎ]があります。",
          "right": "箱[はこ]の中[なか]に鍵[かぎ]があります。",
          "reason": "Kalimat pertama benar karena kotaknya ada di kamar. Kalimat kedua mempersempit pencarian hingga ke bagian dalam kotak.",
          "label": "Perjelas petunjuk pencarian",
          "context": "Ani sudah tahu kunci ada di kamar. Ia ingin segera menemukannya.",
          "kind": "alternative"
        },
        {
          "wrong": "箱[はこ]の上[うえ]に鍵[かぎ]があります。",
          "right": "箱[はこ]の中[なか]に鍵[かぎ]があります。",
          "reason": "Susunan kalimat pertama benar. Namun, 上[うえ] akan mengarahkan Ani ke bagian atas kotak. Ganti dengan 中[なか] karena kuncinya ada di dalam.",
          "label": "Cocokkan petunjuk dengan letak kunci",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan benda yang dicari, benda acuannya, dan posisi fisik yang disebut di setiap situasi."
    },
    "summary": {
      "heading": "Bantu teman menemukan benda",
      "points": [
        "Rangkai acuan + の + kata posisi. 上[うえ] menunjuk bagian atas, 下[した] bagian bawah, dan 中[なか] bagian dalam.",
        "Untuk menyebut keberadaan benda, letakkan に setelah seluruh frasa posisi, lalu sebut bendanya dengan が dan akhiri dengan あります。",
        "Pilih acuan yang membantu temanmu menemukan benda. Jika ia ingin tahu bagian mana yang perlu diperiksa, sebut posisi terhadap acuan itu."
      ],
      "production": {
        "heading": "Tulis petunjuk untuk Mei",
        "prompt": "Mei sedang mencari buku. Kamu melihatnya di lantai, tepat di bawah meja. Tulis satu kalimat sopan yang memberi tahu Mei bahwa ada buku di bawah meja."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**箱[はこ]の中[なか]に** menyebut bagian dalam kotak sebagai lokasi. **鍵[かぎ]が** menyebut benda yang ada di sana. **あります** menyatakan keberadaan benda itu.",
        "conclusion": "Rin memilih kotak sebagai acuan supaya Ani tahu tempat yang perlu ia periksa.",
        "note": {
          "heading": "Mana acuan, mana benda yang dicari?",
          "body": "Kotak memberi patokan lokasi. Kunci adalah benda yang dicari. の menghubungkan 箱[はこ] dengan 中[なか], dan に menandai seluruh 箱[はこ]の中[なか] sebagai lokasi."
        }
      },
      "formation": {
        "intro": "N adalah nomina yang menjadi acuan. Pakai の untuk menghubungkan acuan dengan kata posisi. Pada dialog, Ani memastikan apakah kuncinya ada di dalam kotak.",
        "parts": [
          {
            "form": "frasa posisi + に",
            "label": "Lokasi relatif"
          },
          {
            "form": "benda + が",
            "label": "Benda yang ada di sana"
          },
          {
            "form": "あります",
            "label": "Predikat keberadaan"
          }
        ],
        "worked": {
          "parts": [
            "箱[はこ]の中[なか]に",
            "鍵[かぎ]が",
            "あります。"
          ],
          "translation": "Ada kunci di dalam kotak."
        },
        "rowsHeading": "Tiga posisi terhadap kotak yang sama",
        "typeNote": "Susun acuan dulu, lalu の dan kata posisi. Pada 箱[はこ]の中[なか]に, に muncul setelah 中[なか] karena yang menjadi lokasi adalah seluruh frasa 箱[はこ]の中[なか].",
        "questionHeading": "Memastikan letak kunci",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: 箱[はこ]の中[なか]に鍵[かぎ]がありますか。",
            "translation": "A: Ada kunci di dalam kotak?"
          },
          {
            "label": "Rin",
            "ja": "B: はい、あります。",
            "translation": "B: Ya, ada."
          }
        ],
        "noteHeading": "Jawaban saat letaknya sudah disebut"
      },
      "examples": {
        "intro": "Cari benda yang dimaksud dan acuan yang dipakai untuk menunjukkan tempatnya.",
        "sentenceContext": "Hana meletakkan buku di atas tutup kotak yang tertutup. Ia memberi tahu Rin, yang akan meminjam buku itu.",
        "dialogueContext": "Mei (A) mencari tasnya sebelum berangkat. Nao (B) melihat tas itu di lantai tepat di bawah meja.",
        "readingContext": "Yui menulis catatan untuk teman sekamarnya setelah merapikan meja. Ia mencatat letak kunci dan buku.",
        "sentenceNote": "箱[はこ]の上[うえ]に menunjuk permukaan atas kotak. Dalam adegan ini, buku bertumpu pada tutupnya.",
        "readingNote": "Catatan pertama memakai tas sebagai acuan untuk kunci. Catatan kedua memakai meja sebagai acuan untuk buku. Kata setelah の menunjukkan bagian yang perlu diperiksa pada masing-masing acuan."
      },
      "usage": {
        "intro": "Bayangkan temanmu akan memakai kalimatmu sebagai petunjuk mencari benda.",
        "titles": [
          "Kenali benda yang dicari",
          "Pilih benda acuan",
          "Sebut posisi terhadap acuan"
        ],
        "examplesHeading": "Satu buku dengan dua acuan",
        "examples": [
          {
            "label": "Acuan kotak",
            "ja": "箱[はこ]の中[なか]に本[ほん]があります。",
            "translation": "Ada buku di dalam kotak."
          },
          {
            "label": "Acuan meja",
            "ja": "机[つくえ]の上[うえ]に本[ほん]があります。",
            "translation": "Ada buku di atas meja."
          }
        ]
      },
      "comparison": {
        "intro": "Kunci ada di dalam kotak, dan kotak itu ada di kamar. Rin bisa memilih tingkat ketepatan petunjuk sesuai kebutuhan Ani."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G089-Q4",
            "heading": "Tas di sekitar meja"
          },
          {
            "questionId": "G089-Q5",
            "heading": "Pilih acuan yang diminta"
          },
          {
            "questionId": "G089-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G089-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G089-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "机[つくえ]",
            "translation": "meja"
          },
          {
            "ja": "下[した]",
            "translation": "bawah"
          },
          {
            "ja": "本[ほん]",
            "translation": "buku"
          }
        ],
        "rubric": [
          "Meja adalah acuan. Kata untuk bawah muncul sesudah の.",
          "に berada setelah seluruh frasa posisi.",
          "Buku disebut sebagai benda yang ada di lokasi itu dengan が, lalu kalimat diakhiri dengan あります。",
          "Kana diterima untuk kanji yang belum kamu pelajari."
        ],
        "writingHint": "Mulai dari meja sebagai acuan, lalu sebut posisi buku dan bendanya."
      }
    }
  }
};
