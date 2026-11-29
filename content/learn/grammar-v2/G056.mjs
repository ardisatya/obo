export default {
  "id": "G056",
  "title": "Menghitung benda tipis dengan 枚[まい]",
  "heading": "Menghitung benda pipih dengan 枚[まい]",
  "definition": "Gabungkan angka dengan 枚[まい] untuk menghitung benda tipis dan pipih satu per satu, seperti kertas, foto cetak, dan kemeja.",
  "indonesianContrast": "二枚[にまい] bisa menjadi “dua lembar” untuk foto atau “dua kemeja” untuk pakaian. Pilih satuan yang alami dalam bahasa Indonesia sesuai benda yang dihitung.",
  "meaning": "Ani sudah menunjuk model kemeja. シャツを menyebut barang yang ia minta. 二枚[にまい] menyebut jumlahnya. 二[に] berarti dua dan 枚[まい] adalah pencacah yang bisa dipakai untuk kemeja.\n\nPegawai memahami bahwa Ani meminta dua kemeja dari model yang ditunjuk. ください menyampaikan permintaan itu dalam bentuk sopan.",
  "visual": {
    "kind": "frame",
    "caption": "Baca permintaan Ani dari barang sampai penutup.",
    "items": [
      {
        "label": "Barang yang diminta",
        "form": "シャツを",
        "description": "シャツを menyebut kemeja dari model yang Ani tunjuk."
      },
      {
        "label": "Jumlah dan pencacah",
        "form": "二枚[にまい]",
        "description": "二枚[にまい] menyatakan dua kemeja."
      },
      {
        "label": "Permintaan sopan",
        "form": "ください。",
        "description": "ください menutup permintaan Ani."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan benda yang dihitung. Pada pesanan Ani, satu unitnya adalah satu kemeja dari model yang ia tunjuk.",
      "Pastikan jumlahnya. Jika jumlah belum diketahui, pakai 何枚[なんまい] ketika menanyakan lembar atau benda pipih itu.",
      "Pilih pencacah yang sesuai. Untuk kertas lepas, foto cetak, dan kemeja, gabungkan angka dengan 枚[まい]. Setelah itu, tempatkan jumlahnya sesuai pola yang digunakan."
    ],
    "borderline": {
      "situation": "Di meja ada tiga lembar kertas lepas. Ada juga tiga buku catatan yang halamannya masih terjilid.",
      "choice": "Tiga lembar kertas lepas bisa disebut 紙[かみ]が三枚[さんまい]. Saat menghitung buku catatan sebagai buku utuh, satuannya adalah buku.",
      "reason": "Pilih pencacah berdasarkan benda yang sedang dihitung. 冊[さつ] adalah pencacah untuk buku atau buku catatan utuh."
    }
  },
  "comparison": {
    "title": "Jumlah lembar dan jumlah umum",
    "leftLabel": "Pencacah khusus 枚[まい]",
    "rightLabel": "Pencacah umum 〜つ",
    "rows": [
      {
        "aspect": "Ucapan Mio",
        "left": "これを二枚[にまい]ください。",
        "right": "これを二[ふた]つください。"
      },
      {
        "aspect": "Arti",
        "left": "Minta dua lembar yang ini, ya.",
        "right": "Minta dua yang ini, ya."
      },
      {
        "aspect": "Satuan yang dipahami",
        "left": "二枚[にまい] menyatakan dua lembar. Foto yang ditunjuk memberi tahu lembar apa yang dimaksud.",
        "right": "二[ふた]つ menyebut dua barang. Dari foto yang ditunjuk dan cara penjualannya, pegawai paham bahwa maksudnya dua lembar."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Ken memilih satu model kemeja untuk timnya. Ia menunjuk model itu dan meminta empat kemeja kepada pegawai.",
      "ja": "このシャツを四枚[よんまい]ください。",
      "translation": "Minta empat kemeja model ini, ya.",
      "note": "このシャツ merujuk pada model yang ditunjuk Ken. 四枚[よんまい] menyebut jumlah kemeja yang diminta dari model tersebut."
    },
    {
      "kind": "dialogue",
      "context": "Pegawai tempat cetak foto (A) sudah tahu foto mana yang Mei (B) pilih. Ia menanyakan jumlah cetakan. Mei ingin tiga lembar.",
      "ja": "A: 写真[しゃしん]は何枚[なんまい]ですか。\nB: 三枚[さんまい]です。",
      "translation": "A: Berapa lembar fotonya?\nB: Tiga lembar.",
      "note": "何枚[なんまい] menanyakan jumlah lembar foto yang akan dicetak. Jawaban 三枚[さんまい] memberi jumlahnya. Foto yang dirujuk sudah jelas dari pertanyaan."
    },
    {
      "kind": "reading",
      "context": "Yui memeriksa perlengkapan di atas meja untuk kegiatan kelas. Ia mencatat jumlah kertas lepas dan bahwa buku catatan juga tersedia.",
      "ja": "机[つくえ]の上[うえ]に紙[かみ]が三枚[さんまい]あります。ノートもあります。",
      "translation": "Ada tiga lembar kertas di atas meja. Ada buku catatan juga.",
      "note": "三枚[さんまい] muncul setelah 紙[かみ]が dan menghitung kertas lepas pada kalimat pertama. Kalimat kedua menyebut bahwa ada buku catatan."
    }
  ],
  "production": {
    "prompt": "Di tempat cetak foto, pegawai sudah tahu foto mana yang kamu pilih. Kamu ingin satu lembar cetak. Tulis satu permintaan sopan yang menyebut foto dan memakai pencacah khusus benda pipih.",
    "given": [
      "写真[しゃしん] — foto",
      "一[いち] — satu"
    ],
    "rubric": [
      "Barang yang disebut adalah foto cetak.",
      "Jumlahnya satu dan pencacahnya memakai bacaan まい.",
      "Frasa jumlah berada setelah barang + を dan sebelum ください.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "写真[しゃしん]を一枚[いちまい]ください。",
    "translation": "Tolong satu lembar foto cetak.",
    "note": "写真[しゃしん]を menunjukkan bahwa foto adalah barang yang diminta. 一枚[いちまい] menyebut satu lembar cetak. ください melengkapi permintaan sopan."
  },
  "questions": [
    {
      "prompt": "Hana ingin membeli dua lembar kertas lepas. Pilih permintaan yang menyebut kertas dan memakai pencacah khusus untuk benda pipih.",
      "stem": "",
      "options": [
        "紙[かみ]を一枚[いちまい]ください。",
        "紙[かみ]を二枚[にまい]ください。",
        "写真[しゃしん]を二枚[にまい]ください。",
        "紙[かみ]を二[ふた]つください。"
      ],
      "answer": 1,
      "feedback": [
        "Barangnya sudah tepat, tetapi 一枚[いちまい] meminta satu lembar. Hana membutuhkan dua.",
        "Tepat. 紙[かみ] menyebut kertas dan 二枚[にまい] meminta dua lembar kertas lepas.",
        "二枚[にまい] sudah menunjukkan dua lembar. Namun, 写真[しゃしん] berarti foto, sedangkan Hana meminta kertas.",
        "二[ふた]つ menyatakan dua barang secara umum. Tugas ini meminta satuan lembar dengan 枚[まい]."
      ]
    },
    {
      "prompt": "Di meja, Rin dan Ken memeriksa buku catatan dan foto cetak. Berdasarkan pertanyaan Rin (A) dan jawaban Ken (B), apa yang dihitung dan berapa jumlahnya?",
      "stem": "A: 写真[しゃしん]は何枚[なんまい]ですか。\nB: 一枚[いちまい]です。",
      "options": [
        "Satu buku catatan.",
        "Dua lembar foto cetak.",
        "Satu lembar foto cetak.",
        "Satu lembar kertas kosong."
      ],
      "answer": 2,
      "feedback": [
        "Jumlah satu sudah tepat, tetapi pertanyaan menyebut 写真[しゃしん], yaitu foto.",
        "Benda yang dirujuk memang foto cetak. 一枚[いちまい] menyebut satu lembar.",
        "Tepat. Pertanyaannya menyebut foto, dan 一枚[いちまい] memberi jumlah satu lembar.",
        "枚[まい] bisa digunakan untuk kertas lepas. Pada dialog ini, benda yang ditanya adalah foto."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk meminta tiga lembar prangko dengan pencacah yang tepat.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        2,
        0,
        3
      ],
      "options": [
        "三枚[さんまい]",
        "切手[きって]",
        "を",
        "ください"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、切手[きって]を三枚[さんまい]ください。",
        "切手[きって] menempati slot pertama sebagai benda yang diminta.",
        "を menandai objek 切手[きって] di slot kedua sebelum jumlah.",
        "ください menutup permintaan sopan di slot terakhir."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk membeli dua helai kemeja memakai pencacah benda tipis.",
      "stem": "",
      "explanation": "Pakaian seperti kemeja dihitung dengan 枚[まい]: 二枚[にまい]ください.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "このシャツを",
            "after": "。"
          }
        ],
        "cues": [
          "dua helai (pencacah benda tipis) · tolong berikan"
        ],
        "accepted": [
          [
            "二枚[にまい]ください"
          ],
          [
            "にまいください"
          ],
          [
            "二枚[にまい]下[くだ]さい"
          ]
        ],
        "sample": "このシャツを二枚[にまい]ください。",
        "traps": [
          {
            "patterns": [
              "二本[にほん]ください",
              "にほんください"
            ],
            "feedback": "本[ほん] untuk benda panjang dan ramping. Untuk kemeja, gunakan 枚[まい]: 二枚[にまい]ください."
          },
          {
            "patterns": [
              "二個[にこ]ください",
              "にこください"
            ],
            "feedback": "個[こ] untuk benda kecil padat. Untuk kemeja yang pipih, gunakan 枚[まい]: 二枚[にまい]ください."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Petugas toko menanyakan berapa lembar kertas yang kamu perlukan. Jawab empat lembar dengan sopan.",
      "stem": "",
      "explanation": "Gunakan 四枚[よんまい] (bukan し) lalu tutup dengan です atau ください: 四枚[よんまい]です.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "紙[かみ]は何枚[なんまい]ですか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "empat lembar (四[よん] + pencacah benda tipis) · sopan"
        ],
        "accepted": [
          [
            "四枚[よんまい]です"
          ],
          [
            "よんまいです"
          ],
          [
            "四枚[よんまい]ください"
          ],
          [
            "よんまいください"
          ]
        ],
        "sample": "四枚[よんまい]です。",
        "traps": [
          {
            "patterns": [
              "四本[よんほん]です",
              "四個[よんこ]です",
              "よんほんです",
              "よんこです"
            ],
            "feedback": "Kertas berbentuk lembaran tipis sehingga memakai 枚[まい]: 四枚[よんまい]です."
          },
          {
            "patterns": [
              "四[よん]です",
              "よんです",
              "四[よっ]つです"
            ],
            "feedback": "Karena pertanyaan memakai 何枚[なんまい], jawab memakai pencacah 枚[まい]: 四枚[よんまい]です."
          }
        ]
      }
    }
  ],
  "goal": "Menghitung benda pipih dengan 枚[まい], menanyakan jumlahnya dengan 何枚[なんまい], dan menyebut jumlah dalam permintaan sopan.",
  "situation": "Di toko pakaian, Ani menunjuk model kemeja yang ia inginkan. Pegawai sudah tahu modelnya. Kini Ani menyebut jumlah yang ia minta, yaitu dua kemeja dari model itu.",
  "formationPattern": "N + を + angka + 枚[まい] + ください",
  "formation": {
    "steps": [
      {
        "from": "シャツ・二[に]・枚[まい]",
        "to": "シャツを二枚[にまい]ください。",
        "note": "Tambahkan を setelah nama barang, rangkai 二枚[にまい], lalu akhiri dengan ください."
      }
    ],
    "rows": [
      {
        "base": "二[に]・枚[まい]",
        "formed": "二枚[にまい]",
        "note": "Baca gabungannya にまい."
      },
      {
        "base": "四[よん]・枚[まい]",
        "formed": "四枚[よんまい]",
        "note": "Baca gabungannya よんまい."
      },
      {
        "base": "何[なん]・枚[まい]",
        "formed": "何枚[なんまい]",
        "note": "Pakai gabungan ini saat menanyakan jumlah benda pipih."
      }
    ],
    "note": "Dalam pola permintaan ini, letakkan jumlah setelah Nを dan sebelum ください. Pada kalimat keberadaan, jumlah bisa muncul setelah barang + が. Pada contoh kertas di atas meja, 三枚[さんまい] mengisi posisi jumlah. Untuk menanyakan jumlahnya, gunakan 何枚[なんまい] di posisi itu: 机[つくえ]の上[うえ]に紙[かみ]が何枚[なんまい]ありますか。 (“Ada berapa lembar kertas di atas meja?”)."
  },
  "mistakes": [
    {
      "wrong": "シャツをにまえください。",
      "right": "シャツを二枚[にまい]ください。",
      "reason": "Barangnya tetap kemeja dan jumlahnya tetap dua. Pada gabungan 二枚[にまい], pencacah dibaca まい.",
      "kind": "form"
    }
  ],
  "summary": [
    "Pakai angka + 枚[まい] untuk menghitung kertas lepas, foto cetak, atau kemeja. Pakai 何枚[なんまい] untuk menanyakan jumlahnya.",
    "Dalam pola Nを jumlah ください, letakkan frasa jumlah setelah barang + を.",
    "Perhatikan satuan barangnya. Angka dan 枚[まい] menyebut jumlah benda yang dihitung. Untuk menanyakan harga, gunakan いくら."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "シャツを二枚[にまい]ください。",
      "translation": "Minta dua kemeja, ya."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Gabungkan angka dengan 枚[まい]",
      "pattern": "N + を + angka + 枚[まい] + ください",
      "rows": [
        {
          "use": "1",
          "ja": "一枚[いちまい]",
          "translation": "Satu lembar atau satu kemeja."
        },
        {
          "use": "2",
          "ja": "二枚[にまい]",
          "translation": "Dua lembar atau dua kemeja."
        },
        {
          "use": "3",
          "ja": "三枚[さんまい]",
          "translation": "Tiga lembar atau tiga kemeja."
        },
        {
          "use": "4",
          "ja": "四枚[よんまい]",
          "translation": "Empat lembar atau empat kemeja."
        },
        {
          "use": "Menanyakan jumlah",
          "ja": "何枚[なんまい]",
          "translation": "Berapa lembar atau berapa kemeja?"
        }
      ],
      "note": "Dalam pola permintaan ini, letakkan jumlah setelah Nを dan sebelum ください. Pada kalimat keberadaan, jumlah bisa muncul setelah barang + が. Pada contoh kertas di atas meja, 三枚[さんまい] mengisi posisi jumlah. Untuk menanyakan jumlahnya, gunakan 何枚[なんまい] di posisi itu: 机[つくえ]の上[うえ]に紙[かみ]が何枚[なんまい]ありますか。 (“Ada berapa lembar kertas di atas meja?”)."
    },
    "examples": {
      "heading": "Pesanan dan jumlah benda pipih",
      "sentence": {
        "label": "Empat kemeja untuk tim",
        "ja": "このシャツを四枚[よんまい]ください。",
        "translation": "Minta empat kemeja model ini, ya."
      },
      "dialogue": {
        "label": "Jumlah cetakan foto",
        "turns": [
          {
            "ja": "A: 写真[しゃしん]は何枚[なんまい]ですか。",
            "translation": "A: Berapa lembar fotonya?"
          },
          {
            "ja": "B: 三枚[さんまい]です。",
            "translation": "B: Tiga lembar."
          }
        ],
        "note": "何枚[なんまい] menanyakan jumlah lembar foto yang akan dicetak. Jawaban 三枚[さんまい] memberi jumlahnya. Foto yang dirujuk sudah jelas dari pertanyaan."
      },
      "reading": {
        "label": "Catatan perlengkapan kelas",
        "ja": "机[つくえ]の上[うえ]に紙[かみ]が三枚[さんまい]あります。ノートもあります。",
        "translation": "Ada tiga lembar kertas di atas meja. Ada buku catatan juga."
      }
    },
    "usage": {
      "heading": "Perhatikan satuan yang dihitung",
      "steps": [
        "Tentukan benda yang dihitung. Pada pesanan Ani, satu unitnya adalah satu kemeja dari model yang ia tunjuk.",
        "Pastikan jumlahnya. Jika jumlah belum diketahui, pakai 何枚[なんまい] ketika menanyakan lembar atau benda pipih itu.",
        "Pilih pencacah yang sesuai. Untuk kertas lepas, foto cetak, dan kemeja, gabungkan angka dengan 枚[まい]. Setelah itu, tempatkan jumlahnya sesuai pola yang digunakan."
      ],
      "borderlineTitle": "Kertas lepas dan buku catatan utuh",
      "borderline": "Di meja ada tiga lembar kertas lepas. Ada juga tiga buku catatan yang halamannya masih terjilid. Tiga lembar kertas lepas bisa disebut 紙[かみ]が三枚[さんまい]. Saat menghitung buku catatan sebagai buku utuh, satuannya adalah buku. Pilih pencacah berdasarkan benda yang sedang dihitung. 冊[さつ] adalah pencacah untuk buku atau buku catatan utuh."
    },
    "comparison": {
      "heading": "Jumlah lembar dan jumlah umum",
      "leftLabel": "Pencacah khusus 枚[まい]",
      "rightLabel": "Pencacah umum 〜つ",
      "rows": [
        {
          "aspect": "Ucapan Mio",
          "left": "これを二枚[にまい]ください。",
          "right": "これを二[ふた]つください。"
        },
        {
          "aspect": "Arti",
          "left": "Minta dua lembar yang ini, ya.",
          "right": "Minta dua yang ini, ya."
        },
        {
          "aspect": "Satuan yang dipahami",
          "left": "二枚[にまい] menyatakan dua lembar. Foto yang ditunjuk memberi tahu lembar apa yang dimaksud.",
          "right": "二[ふた]つ menyebut dua barang. Dari foto yang ditunjuk dan cara penjualannya, pegawai paham bahwa maksudnya dua lembar."
        }
      ],
      "mistakesHeading": "Sesuaikan satuan dan periksa bacaan",
      "mistakes": [
        {
          "wrong": "これを二[ふた]つください。",
          "right": "これを二枚[にまい]ください。",
          "reason": "Dalam situasi ini, bentuk umum bisa dipahami karena foto tersebut dijual satuan per lembar. Untuk menyebut jumlah lembar secara khusus, gunakan 二枚[にまい].",
          "label": "Sebut satuan lembar secara khusus",
          "context": "Mio ingin memakai pencacah yang menyebut satuan foto cetak secara khusus.",
          "kind": "alternative"
        },
        {
          "wrong": "シャツをにまえください。",
          "right": "シャツを二枚[にまい]ください。",
          "reason": "Barangnya tetap kemeja dan jumlahnya tetap dua. Pada gabungan 二枚[にまい], pencacah dibaca まい.",
          "label": "Periksa bacaan pencacah",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan benda yang dihitung dan apakah yang ditanyakan jumlah barang. Pakai pencacah khusus jika tugas memintanya."
    },
    "summary": {
      "heading": "Minta dan hitung benda pipih",
      "points": [
        "Pakai angka + 枚[まい] untuk menghitung kertas lepas, foto cetak, atau kemeja. Pakai 何枚[なんまい] untuk menanyakan jumlahnya.",
        "Dalam pola Nを jumlah ください, letakkan frasa jumlah setelah barang + を.",
        "Perhatikan satuan barangnya. Angka dan 枚[まい] menyebut jumlah benda yang dihitung. Untuk menanyakan harga, gunakan いくら."
      ],
      "production": {
        "heading": "Minta satu lembar foto cetak",
        "prompt": "Di tempat cetak foto, pegawai sudah tahu foto mana yang kamu pilih. Kamu ingin satu lembar cetak. Tulis satu permintaan sopan yang menyebut foto dan memakai pencacah khusus benda pipih."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**シャツを** menyebut bahwa barang yang diminta adalah kemeja. **二枚[にまい]** menyatakan dua kemeja. **ください** menyampaikan permintaan dengan sopan.",
        "conclusion": "二[に] memberi jumlah dua. 枚[まい] menunjukkan satuan yang dihitung. Karena barangnya シャツ, yang dihitung satu per satu adalah kemeja dari model yang Ani tunjuk.",
        "note": {
          "heading": "Sesuaikan terjemahan dengan bendanya",
          "body": "枚[まい] dapat diterjemahkan sebagai “lembar” untuk kertas atau foto cetak. Untuk シャツ, “dua kemeja” terdengar alami."
        }
      },
      "formation": {
        "intro": "N adalah nama barang. Gabungkan angka dengan 枚[まい], lalu masukkan gabungan itu ke dalam permintaan. Pegawai yang sudah tahu model pilihan Ani memakai 何枚[なんまい] untuk menanyakan jumlah kemejanya.",
        "parts": [
          {
            "form": "barang + を",
            "label": "Barang yang diminta"
          },
          {
            "form": "jumlah + pencacah",
            "label": "Banyaknya barang"
          },
          {
            "form": "ください",
            "label": "Penutup sopan"
          }
        ],
        "worked": {
          "parts": [
            "シャツを",
            "二枚[にまい]",
            "ください。"
          ],
          "translation": "Minta dua kemeja, ya."
        },
        "rowsHeading": "Bacaan dasar angka dan 枚[まい]",
        "typeNote": "Pada empat angka dasar ini, pencacah tetap dibaca まい. Angka empat pada 四枚[よんまい] dibaca よん. Gunakan 何枚[なんまい] jika jumlah benda pipihnya belum diketahui.",
        "questionHeading": "Pegawai memastikan jumlah yang diminta",
        "turns": [
          {
            "label": "Pegawai toko",
            "ja": "A: シャツは何枚[なんまい]ですか。",
            "translation": "A: Mau berapa kemeja?"
          },
          {
            "label": "Ani",
            "ja": "B: シャツを二枚[にまい]ください。",
            "translation": "B: Minta dua kemeja, ya."
          }
        ],
        "noteHeading": "Letakkan jumlah sesuai pola kalimat"
      },
      "examples": {
        "intro": "Perhatikan apa yang dihitung dan bagaimana jumlahnya diberikan.",
        "sentenceContext": "Ken memilih satu model kemeja untuk timnya. Ia menunjuk model itu dan meminta empat kemeja kepada pegawai.",
        "dialogueContext": "Pegawai tempat cetak foto (A) sudah tahu foto mana yang Mei (B) pilih. Ia menanyakan jumlah cetakan. Mei ingin tiga lembar.",
        "readingContext": "Yui memeriksa perlengkapan di atas meja untuk kegiatan kelas. Ia mencatat jumlah kertas lepas dan bahwa buku catatan juga tersedia.",
        "sentenceNote": "このシャツ merujuk pada model yang ditunjuk Ken. 四枚[よんまい] menyebut jumlah kemeja yang diminta dari model tersebut.",
        "readingNote": "三枚[さんまい] muncul setelah 紙[かみ]が dan menghitung kertas lepas pada kalimat pertama. Kalimat kedua menyebut bahwa ada buku catatan."
      },
      "usage": {
        "intro": "Tentukan satu unit barang sebelum memilih pencacahnya.",
        "titles": [
          "Tentukan benda dan satu unitnya",
          "Pastikan jumlahnya",
          "Gabungkan angka dan pencacah"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Menghitung kertas atau tiket",
            "ja": "切符[きっぷ]を三枚[さんまい]買[か]いました。",
            "translation": "Saya membeli tiga lembar tiket."
          },
          {
            "label": "Menghitung piring",
            "ja": "お皿[さら]が五枚[ごまい]あります。",
            "translation": "Ada lima buah piring."
          }
        ]
      },
      "comparison": {
        "intro": "Mio menunjuk satu desain foto cetak yang dijual per lembar. Ia ingin dua lembar dengan desain yang sama. Di sini これ merujuk pada foto yang ditunjuk."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G056-Q4",
            "heading": "Pesan dua lembar kertas"
          },
          {
            "questionId": "G056-Q5",
            "heading": "Tentukan apa yang dihitung"
          },
          {
            "questionId": "G056-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G056-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G056-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "写真[しゃしん]",
            "translation": "foto"
          },
          {
            "ja": "一[いち]",
            "translation": "satu"
          }
        ],
        "rubric": [
          "Barang yang disebut adalah foto cetak.",
          "Jumlahnya satu dan pencacahnya memakai bacaan まい.",
          "Frasa jumlah berada setelah barang + を dan sebelum ください.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Rangkai angka dan pencacah sebagai satu unsur, lalu letakkan sebelum penutup permintaan."
      }
    }
  }
};
