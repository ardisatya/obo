export default {
  "id": "G018",
  "heading": "Sekitar pukul berapa, atau selama berapa lama?",
  "definition": "Teman ingin tahu kapan kamu mulai belajar dan kira-kira berapa lama. Kamu menyampaikan dua informasi:",
  "meaningPage": {
    "layout": "time-counters",
    "example": {
      "ja": "二時[にじ]ごろから勉強[べんきょう]します。\n一時間[いちじかん]ぐらい勉強[べんきょう]します。",
      "translation": "Saya mulai belajar sekitar pukul dua. Saya belajar sekitar satu jam."
    }
  },
  "timeCounterPages": {
    "formation": {
      "heading": "Pilih penandanya setelah membaca satuan.",
      "pattern": "ごろ／ぐらい",
      "rows": [
        {
          "use": "Jam bangun",
          "ja": "七時[しちじ]ごろ起[お]きます。",
          "translation": "Saya bangun sekitar pukul tujuh."
        },
        {
          "use": "Lama belajar",
          "ja": "二時間[にじかん]ぐらい勉強[べんきょう]します。",
          "translation": "Saya belajar sekitar dua jam."
        },
        {
          "use": "Jumlah peserta",
          "ja": "三人[さんにん]ぐらいです。",
          "translation": "Sekitar tiga orang."
        }
      ],
      "note": "二時[にじ] menunjuk pukul dua; 二時間[にじかん] menyatakan dua jam. Pilih satuan sesuai maksudmu sebelum menambahkan ごろ atau ぐらい."
    },
    "examples": {
      "heading": "Pisahkan kapan dari berapa lama.",
      "sentence": {
        "label": "Memberi perkiraan jam bangun",
        "ja": "七時[しちじ]ごろ起[お]きます。",
        "translation": "Saya bangun sekitar pukul tujuh."
      },
      "dialogue": {
        "label": "Menanyakan jam pulang",
        "turns": [
          {
            "ja": "A：何時[なんじ]ごろ帰[かえ]りますか。",
            "translation": "Pulang sekitar pukul berapa?"
          },
          {
            "ja": "B：四時[よじ]ごろです。",
            "translation": "Sekitar pukul empat."
          }
        ],
        "note": "Jawaban mempertahankan ごろ karena informasi yang diminta adalah titik waktu."
      },
      "reading": {
        "label": "Menceritakan jadwal belajar",
        "ja": "二時[にじ]ごろから勉強[べんきょう]します。一時間[いちじかん]ぐらい勉強[べんきょう]します。三時[さんじ]ごろ帰[かえ]ります。",
        "translation": "Saya mulai belajar sekitar pukul dua. Saya belajar sekitar satu jam. Saya pulang sekitar pukul tiga."
      }
    },
    "usage": {
      "heading": "Tentukan apa yang ingin diperkirakan.",
      "steps": [
        "Bedakan titik pada jam dari durasi dan jumlah.",
        "二時[にじ] berarti pukul dua. 二時間[にじかん] berarti dua jam.",
        "Untuk pola dasar ini, gunakan ごろ setelah titik waktu dan ぐらい setelah durasi atau jumlah.",
        "“Pukul” harus tetap berbeda dari “selama”. Perkiraan tidak menjanjikan angka yang persis."
      ],
      "borderlineTitle": "Jam mulai belum memberi tahu lamanya.",
      "borderline": "Kalimat pertama memberi perkiraan kapan belajar dimulai. Kalimat kedua memberi panjang waktu belajar, tetapi tidak menyebut jam mulai."
    },
    "comparison": {
      "heading": "Pukul dua berbeda dari dua jam.",
      "leftLabel": "二時[にじ]ごろ",
      "rightLabel": "二時間[にじかん]ぐらい",
      "rows": [
        {
          "aspect": "Pertanyaan yang dijawab",
          "left": "Sekitar pukul berapa?",
          "right": "Kira-kira berapa lama?"
        },
        {
          "aspect": "Yang diukur",
          "left": "Letak pada jam",
          "right": "Panjang waktu kegiatan"
        },
        {
          "aspect": "Belum memberi tahu",
          "left": "Lamanya kegiatan",
          "right": "Jam mulainya"
        }
      ],
      "mistakesHeading": "Periksa bentuk dan konteksnya.",
      "mistakes": [
        {
          "label": "Perbaikan bentuk",
          "kind": "form",
          "context": "Maksudnya: belajar selama kira-kira tiga jam.",
          "wrong": "三時間[さんじかん]ごろ勉強[べんきょう]します。",
          "right": "三時間[さんじかん]ぐらい勉強[べんきょう]します。",
          "reason": "三時間[さんじかん] adalah durasi. Pertahankan satuannya dan gunakan ぐらい."
        },
        {
          "label": "Pilihan pada pola dasar",
          "kind": "alternative",
          "context": "Teman mengatakan akan tiba sekitar pukul empat.",
          "wrong": "四時[よじ]ぐらい",
          "right": "四時[よじ]ごろ",
          "reason": "四時[よじ]ぐらい dapat dipakai dalam percakapan. Ini tetap perkiraan jam tiba, bukan durasi empat jam. ごろ memperjelas titik waktu pada pola yang kita latih."
        }
      ]
    },
    "practice": {
      "heading": "Cek pemahamanmu.",
      "intro": "Jawab satu per satu. Pembahasan muncul setelah kamu menjawab."
    },
    "summary": {
      "heading": "Yang perlu diingat.",
      "points": [
        "Dalam pola dasar ini, ごろ memperkirakan kapan; ぐらい memperkirakan durasi atau jumlah.",
        "Bedakan 二時[にじ] pada jam dari 二時間[にじかん] sebagai durasi.",
        "Perkiraan memberi kelonggaran, bukan janji angka atau menit yang tepat."
      ],
      "production": {
        "heading": "Kirim perkiraan jadwal belajarmu.",
        "prompt": "Kirim dua kalimat kepada teman: perkiraan jam mulai belajar dan perkiraan lamanya. Gunakan angka yang diberikan."
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "二時[にじ]ごろから勉強[べんきょう]します。\n一時間[いちじかん]ぐらい勉強[べんきょう]します。",
          "translation": "Saya mulai belajar sekitar pukul dua. Saya belajar sekitar satu jam."
        },
        "explanation": "ごろ memberi perkiraan titik pada jam. ぐらい memperkirakan panjang kegiatan atau jumlah.",
        "conclusion": "Dua titik pada jam berbeda dari panjang kegiatan di antaranya.",
        "timeline": {
          "start": {
            "ja": "二時[にじ]ごろ",
            "translation": "Mulai sekitar pukul dua"
          },
          "duration": {
            "ja": "一時間[いちじかん]ぐらい",
            "translation": "Belajar sekitar satu jam"
          },
          "end": {
            "ja": "三時[さんじ]ごろ",
            "translation": "Pulang sekitar pukul tiga"
          }
        },
        "note": {
          "heading": "Baca satuannya, jangan hanya angkanya.",
          "body": "二時[にじ] berarti pukul dua. 二時間[にじかん] berarti dua jam. Angkanya sama, tetapi informasi yang disampaikan berbeda."
        },
        "contrast": {
          "heading": "Perkiraan memberi kelonggaran.",
          "body": "ごろ dan ぐらい tidak menjanjikan menit atau jumlah yang persis."
        }
      },
      "formation": {
        "intro": "Letakkan penanda perkiraan setelah jam, durasi, atau jumlah yang ingin kamu sampaikan.",
        "frames": [
          {
            "heading": "Titik waktu",
            "base": "Jam pada waktu tertentu",
            "marker": "ごろ",
            "example": {
              "base": "七時[しちじ]",
              "marker": "ごろ"
            },
            "translation": "sekitar pukul tujuh"
          },
          {
            "heading": "Durasi atau jumlah",
            "base": "Durasi / jumlah",
            "marker": "ぐらい",
            "example": {
              "base": "二時間[にじかん]",
              "marker": "ぐらい"
            },
            "translation": "sekitar dua jam"
          }
        ],
        "rowsHeading": "Masukkan ke dalam kalimat.",
        "headers": {
          "type": "Fungsi",
          "example": "Contoh kalimat",
          "translation": "Arti"
        },
        "noteHeading": "Pertahankan satuannya.",
        "closing": "Dalam percakapan, ぐらい juga dapat mengikuti jam. Pola dasar di halaman ini memakai ごろ agar fungsi titik waktu lebih jelas."
      },
      "examples": {
        "intro": "Perhatikan apakah kalimat memberi jam kegiatan atau panjang waktunya.",
        "sentenceContext": "Sebelum tidur, kamu memberi tahu keluarga perkiraan jam bangun besok.",
        "sentenceNote": "七時[しちじ] adalah titik pada jam. ごろ memberi kelonggaran di sekitar waktu itu.",
        "dialogueContext": "Teman bertanya kapan kamu pulang dari perpustakaan, bukan berapa lama kamu di sana.",
        "readingContext": "Kamu menulis jadwal sore agar teman tahu kapan bisa bertemu.",
        "readingNote": "Jam mulai dan pulang memakai ごろ. Lama belajar memakai ぐらい; ketiga informasi saling melengkapi."
      },
      "usage": {
        "intro": "Pilih penanda dari informasi yang ingin kamu berikan.",
        "titles": [
          "Kapan, berapa lama, atau berapa banyak?",
          "Baca satuan waktunya.",
          "Tambahkan penanda perkiraan.",
          "Periksa kembali terjemahannya."
        ],
        "examplesHeading": "Angka sama, informasi berbeda.",
        "examples": [
          {
            "label": "Jam mulai belajar",
            "ja": "二時[にじ]ごろから勉強[べんきょう]します。",
            "translation": "Saya mulai belajar sekitar pukul dua."
          },
          {
            "label": "Lama belajar",
            "ja": "二時間[にじかん]ぐらい勉強[べんきょう]します。",
            "translation": "Saya belajar sekitar dua jam."
          }
        ]
      },
      "comparison": {
        "intro": "Jangan memilih hanya dari angkanya. Satuan menentukan apakah kita berbicara tentang kapan atau berapa lama."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G018-Q4",
            "heading": "Berapa lama belajarnya?"
          },
          {
            "questionId": "G018-Q5",
            "heading": "Sekitar pukul berapa pulangnya?"
          },
          {
            "questionId": "G018-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G018-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G018-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "reminder": {
          "ja": "七時[しちじ]ごろ起[お]きます。",
          "translation": "Saya bangun sekitar pukul tujuh."
        },
        "given": [
          {
            "ja": "八時[はちじ]",
            "translation": "pukul delapan"
          },
          {
            "ja": "二時間[にじかん]",
            "translation": "dua jam"
          },
          {
            "ja": "勉強[べんきょう]します",
            "translation": "belajar"
          }
        ],
        "writingHint": "Tulis dua kalimatmu di sini…",
        "rubric": [
          "Jam mulai memakai ごろ dan dapat diikuti から.",
          "Durasi memakai 二時間[にじかん]ぐらい, tanpa mengubahnya menjadi pukul dua.",
          "Dua kalimat menyampaikan kapan dan berapa lama secara terpisah."
        ]
      }
    }
  },
  "indonesianContrast": "“Sekitar dua” dalam bahasa Indonesia bisa merujuk pukul dua atau dua jam. Dalam bahasa Jepang, tentukan dulu apakah angka menunjuk kapan atau berapa lama: 時[じ] dan 時間[じかん] berbeda fungsi.",
  "meaning": "Untuk waktu pada jam, ごろ memberi kelonggaran di sekitar titik tersebut. 二時[にじ]ごろ berarti sekitar pukul dua; bukan janji tepat pada menit itu. Untuk durasi, ぐらい memperkirakan panjang waktu: 二時間[にじかん]ぐらい berarti sekitar dua jam. Bentuk yang sama juga mengikuti jumlah, misalnya 三人[さんにん]ぐらい untuk sekitar tiga orang.\n\nJangan memilih hanya dari angka “dua”. Baca satuannya. Dalam percakapan, ぐらい juga dapat mengikuti waktu pada jam. Itu bukan otomatis kesalahan; pelajaran ini menggunakan ごろ untuk memperjelas titik waktu dan ぐらい untuk durasi atau jumlah.",
  "visual": {
    "kind": "timeline",
    "caption": "Dua titik pada jam berbeda dari panjang kegiatan di antaranya.",
    "items": [
      {
        "label": "Titik awal perkiraan",
        "form": "二時[にじ]ごろ",
        "description": "Sekitar pukul dua: kapan kegiatan dimulai."
      },
      {
        "label": "Panjang kegiatan",
        "form": "一時間[いちじかん]ぐらい",
        "description": "Sekitar satu jam: berapa lama kegiatannya."
      },
      {
        "label": "Titik akhir perkiraan",
        "form": "三時[さんじ]ごろ",
        "description": "Sekitar pukul tiga: titik lain pada jam."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tanyakan apa yang hendak diperkirakan: kapan, berapa lama, atau berapa banyak?",
      "Untuk titik waktu pada jam, gunakan satuan jam tanpa 間[かん], lalu tambahkan ごろ.",
      "Untuk lama waktu atau jumlah, pertahankan satuannya lalu tambahkan ぐらい.",
      "Periksa kembali terjemahannya: “pukul” harus tetap berbeda dari “selama”."
    ],
    "borderline": {
      "situation": "Teman mengatakan akan tiba sekitar pukul empat dengan ungkapan 四時[よじ]ぐらい. Apakah kamu harus menganggapnya salah?",
      "choice": "Untuk pola dasar yang sedang dilatih, tulis 四時[よじ]ごろ.",
      "reason": "ぐらい dapat dipakai dengan jam dalam percakapan. Maknanya tetap perkiraan waktu tiba, bukan durasi empat jam. ごろ membuat fungsi titik waktu lebih jelas dalam latihan ini."
    }
  },
  "comparison": {
    "title": "Titik waktu dan durasi",
    "leftLabel": "二時[にじ]ごろ",
    "rightLabel": "二時間[にじかん]ぐらい",
    "rows": [
      {
        "aspect": "Pertanyaan yang dijawab",
        "left": "Sekitar pukul berapa?",
        "right": "Kira-kira berapa lama?"
      },
      {
        "aspect": "Yang diukur",
        "left": "Letak pada jam.",
        "right": "Panjang waktu kegiatan."
      },
      {
        "aspect": "Informasi yang belum diketahui",
        "left": "Tidak memberi tahu lamanya kegiatan.",
        "right": "Tidak memberi tahu jam mulai."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Sebelum tidur, kamu memberi tahu keluarga perkiraan jam bangun besok.",
      "ja": "七時[しちじ]ごろ起[お]きます。",
      "translation": "Saya bangun sekitar pukul tujuh.",
      "note": "七時[しちじ] adalah titik pada jam. ごろ memberi sedikit kelonggaran waktu."
    },
    {
      "kind": "dialogue",
      "context": "Teman ingin tahu kapan kamu pulang dari perpustakaan, bukan berapa lama kamu di sana.",
      "ja": "A：何時[なんじ]ごろ帰[かえ]りますか。\nB：四時[よじ]ごろです。",
      "translation": "A: Pulang sekitar pukul berapa?\nB: Sekitar pukul empat.",
      "note": "Jawaban singkat mempertahankan ごろ karena informasi yang diminta ialah titik waktu."
    },
    {
      "kind": "reading",
      "context": "Kamu menulis jadwal belajar sore agar teman tahu kapan bisa bertemu.",
      "ja": "二時[にじ]ごろから勉強[べんきょう]します。一時間[いちじかん]ぐらい勉強[べんきょう]します。三時[さんじ]ごろ帰[かえ]ります。",
      "translation": "Saya mulai belajar sekitar pukul dua. Saya belajar sekitar satu jam. Saya pulang sekitar pukul tiga.",
      "note": "Jam mulai dan pulang memakai ごろ. Lama belajar memakai ぐらい; ketiga informasi ini saling melengkapi."
    }
  ],
  "production": {
    "prompt": "Kirim dua kalimat kepada teman: perkiraan jam mulai belajar dan perkiraan lamanya. Gunakan angka yang diberikan.",
    "given": [
      "八時[はちじ] — pukul delapan",
      "二時間[にじかん] — dua jam",
      "勉強[べんきょう]します — belajar"
    ],
    "rubric": [
      "Jam mulai memakai ごろ dan dapat diikuti から.",
      "Durasi memakai 二時間[にじかん]ぐらい, tanpa mengubahnya menjadi pukul dua.",
      "Dua kalimat menyampaikan kapan dan berapa lama secara terpisah."
    ],
    "sample": "八時[はちじ]ごろから勉強[べんきょう]します。二時間[にじかん]ぐらい勉強[べんきょう]します。",
    "translation": "Saya mulai belajar sekitar pukul delapan. Saya belajar sekitar dua jam.",
    "note": "Nilai sendiri apakah teman dapat membedakan jam mulai dari lama belajar."
  },
  "questions": [
    {
      "prompt": "Kamu punya waktu belajar sekitar dua jam sebelum makan. Lengkapi keterangan lamanya.",
      "stem": "二時間[にじかん]＿＿勉強[べんきょう]します。",
      "options": [
        "ごろ",
        "ぐらい",
        "の",
        "ですか"
      ],
      "answer": 1,
      "feedback": [
        "ごろ memperkirakan titik waktu, sedangkan 二時間[にじかん] adalah durasi.",
        "Tepat. ぐらい memperkirakan durasi dua jam yang tersedia untuk belajar.",
        "の tidak memberi arti “sekitar” dan tidak membentuk keterangan durasi ini.",
        "ですか tidak dapat menghubungkan durasi dengan 勉強[べんきょう]します; itu bukan penanda perkiraan."
      ]
    },
    {
      "prompt": "Apa yang dapat disimpulkan dari pesan berikut?",
      "stem": "六時[ろくじ]ごろ帰[かえ]ります。",
      "options": [
        "Pembicara pulang selama enam jam.",
        "Pembicara pasti pulang tepat pukul enam.",
        "Pembicara pulang sekitar pukul enam.",
        "Pembicara pulang enam kali."
      ],
      "answer": 2,
      "feedback": [
        "六時[ろくじ] menunjuk pukul enam, bukan durasi enam jam.",
        "ごろ memberi perkiraan, sehingga pesan tidak menjanjikan menit yang tepat.",
        "Tepat. Pesan memberi perkiraan titik waktu pulang.",
        "Angka pada 六時[ろくじ] menyatakan jam, bukan jumlah kejadian pulang."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyebut perkiraan lama belajar setiap malam.",
      "stem": "",
      "starOrder": {
        "before": "わたしは",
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
        "ぐらい",
        "毎晩[まいばん]",
        "勉強[べんきょう]します",
        "二時間[にじかん]"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya わたしは毎晩[まいばん]二時間[にじかん]ぐらい勉強[べんきょう]します。",
        "毎晩[まいばん] berada di slot pertama.",
        "勉強[べんきょう]します menutup kalimat di slot terakhir.",
        "二時間[にじかん] adalah durasi di slot kedua sebelum ぐらい."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan perkiraan titik waktu bangun “sekitar pukul 7”.",
      "stem": "",
      "explanation": "Untuk perkiraan titik waktu (jam), gunakan ごろ (bukan ぐらい): 七時[しちじ]ごろ.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "日曜日[にちようび]は",
            "after": "起[お]きます。"
          }
        ],
        "cues": [
          "sekitar pukul 7 (七時[しちじ] · titik waktu)"
        ],
        "accepted": [
          [
            "七時[しちじ]ごろ"
          ],
          [
            "七時[しちじ]ごろに"
          ],
          [
            "7時[しちじ]ごろ"
          ],
          [
            "7時[しちじ]ごろに"
          ]
        ],
        "sample": "日曜日[にちようび]は七時[しちじ]ごろ起[お]きます。",
        "traps": [
          {
            "patterns": [
              "七時[しちじ]ぐらい",
              "七時[しちじ]ぐらいに"
            ],
            "feedback": "ぐらい dipakai untuk durasi/jumlah (seperti 一時間[いちじかん]ぐらい), sedangkan titik jam memakai ごろ: 七時[しちじ]ごろ."
          },
          {
            "patterns": [
              "七時間[しちじかん]ごろ"
            ],
            "feedback": "七時間[しちじかん] berarti durasi 7 jam, bukan pukul 7. Untuk titik jam, pakai 七時[しちじ]ごろ."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu menanyakan lama belajar bahasa Jepang setiap hari. Jawab “sekitar 1 jam”.",
      "stem": "",
      "explanation": "Untuk perkiraan durasi 一時間[いちじかん], gunakan ぐらい: 一時間[いちじかん]ぐらい勉強[べんきょう]します.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "毎日[まいにち]、どのぐらい日本語[にほんご]を勉強[べんきょう]しますか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "sekitar 1 jam (一時間[いちじかん] · durasi)"
        ],
        "accepted": [
          [
            "一時間[いちじかん]ぐらいです"
          ],
          [
            "一時間[いちじかん]ぐらい勉強[べんきょう]します"
          ],
          [
            "1時間[いちじかん]ぐらいです"
          ],
          [
            "1時間[いちじかん]ぐらい勉強[べんきょう]します"
          ]
        ],
        "sample": "一時間[いちじかん]ぐらい勉強[べんきょう]します。",
        "traps": [
          {
            "patterns": [
              "一時間[いちじかん]ごろです",
              "一時間[いちじかん]ごろ勉強[べんきょう]します"
            ],
            "feedback": "ごろ dipakai untuk titik jam, bukan durasi! Untuk durasi 1 jam, pakai ぐらい: 一時間[いちじかん]ぐらい勉強[べんきょう]します."
          },
          {
            "patterns": [
              "一時[いちじ]ぐらいです",
              "一時[いちじ]ぐらい勉強[べんきょう]します"
            ],
            "feedback": "一時[いちじ] berarti pukul 1, sedangkan durasi 1 jam adalah 一時間[いちじかん]: 一時間[いちじかん]ぐらい勉強[べんきょう]します."
          }
        ]
      }
    }
  ],
  "summary": [
    "ごろ memperkirakan kapan; ぐらい memperkirakan jumlah atau lama.",
    "Bedakan 二時[にじ] pada jam dari 二時間[にじかん] sebagai durasi.",
    "Perkiraan tidak menjamin angka atau menit yang tepat."
  ]
};
