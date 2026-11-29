export default {
  "id": "G105",
  "heading": "Menyebut barang yang diinginkan dengan がほしいです",
  "definition": "Gunakan N + が + ほしいです untuk menyatakan bahwa kamu ingin punya atau mendapatkan sesuatu. N dapat berupa nomina atau frasa nomina.",
  "indonesianContrast": "Bahasa Indonesia lazim mengatakan “Saya ingin punya kamera”. Pada カメラがほしいです。, frasa カメラが muncul sebelum predikat ほしいです. Siapa yang ingin punya kamera dipahami dari konteks.",
  "meaning": "Ani menyebut kamera sebagai barang yang ia inginkan. が menandai kamera, dan ほしいです menyatakan keinginan itu secara sopan. Dari giliran bicara dan daftar yang ditunjuk, Rin tahu bahwa Ani sedang membicarakan keinginannya sendiri.\n\nUcapannya menyampaikan barang yang diinginkan. Bagaimana kamera itu akan didapatkan masih terbuka. Membeli, meminjam, atau menerima kamera dari orang lain adalah kemungkinan yang dapat dijelaskan kemudian.",
  "visual": {
    "kind": "frame",
    "caption": "Baca ucapan Ani dari barang yang diinginkan sampai predikat.",
    "items": [
      {
        "label": "Barang yang diinginkan",
        "form": "カメラが",
        "description": "が muncul setelah カメラ dan menandainya sebagai barang yang diinginkan Ani."
      },
      {
        "label": "Keinginan dalam ragam sopan",
        "form": "ほしいです。",
        "description": "です mengikuti kata sifat い ほしい untuk membentuk predikat afirmatif sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Perhatikan siapa yang sedang berbicara atau ditanya. Ani boleh langsung menyebut kamera karena Rin sudah tahu siapa yang menginginkannya. Saat perlu memperjelas topik, Ani dapat memakai 私[わたし]は.",
      "Sebut barang yang diinginkan, lalu tambahkan が setelah nama atau seluruh frasa barang itu. Dengan begitu, lawan bicara tahu keinginanmu merujuk pada barang yang mana.",
      "Tentukan apa yang ingin kamu sampaikan. Pakai ほしいです untuk menyebut keinginanmu. Di kasir, jika tujuanmu meminta penjual memberikan barang tertentu, pola 〜をください bisa menyampaikan permintaan itu secara langsung."
    ],
    "borderline": {
      "situation": "Ani berkata カメラがほしいです。 saat membicarakan daftar liburannya. Rin ingin tahu apakah Ani berencana membeli kamera.",
      "choice": "Dari ucapan itu, Rin bisa tahu bahwa Ani ingin punya kamera. Jika cara mendapatkannya penting, Rin perlu menanyakannya.",
      "reason": "Keinginan terhadap barang dan rencana untuk mendapatkannya adalah dua informasi berbeda. Rencana membeli baru dapat diketahui dari informasi tambahan."
    }
  },
  "comparison": {
    "title": "Ingin punya kamera atau ingin membelinya",
    "leftLabel": "Keinginan terhadap barang",
    "rightLabel": "Keinginan melakukan tindakan",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "カメラがほしいです。",
        "right": "カメラを買[か]いたいです。"
      },
      {
        "aspect": "Arti",
        "left": "Saya ingin punya kamera.",
        "right": "Saya ingin membeli kamera."
      },
      {
        "aspect": "Apa yang disampaikan?",
        "left": "Ani ingin punya kamera. Cara mendapatkannya masih terbuka.",
        "right": "Ani ingin melakukan tindakan membeli kamera."
      },
      {
        "aspect": "Peran partikel",
        "left": "が menandai kamera sebagai barang yang diinginkan.",
        "right": "を menandai kamera sebagai objek dari tindakan 買[か]う dalam kalimat ini."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Mei dan Nao membicarakan barang untuk perjalanan. Setelah mendengar pilihan Nao, Mei menyebut barang yang ia inginkan untuk dirinya sendiri.",
      "ja": "私[わたし]は青[あお]いかばんがほしいです。",
      "translation": "Saya ingin punya tas biru.",
      "note": "私[わたし]は menetapkan Mei sebagai topik pada gilirannya. が muncul setelah seluruh 青[あお]いかばん, yaitu tas dengan warna yang diinginkan Mei."
    },
    {
      "kind": "dialogue",
      "context": "Hana (A) membantu Ken (B) memilih hadiah. Ken menunjuk salah satu buku di meja.",
      "ja": "A: 何[なに]がほしいですか。\nB: この本[ほん]がほしいです。",
      "translation": "A: Kamu ingin apa?\nB: Saya ingin punya buku ini.",
      "note": "Pertanyaan Hana ditujukan kepada Ken. この本[ほん] pada jawaban Ken menunjuk buku tertentu yang sedang ia tunjuk."
    },
    {
      "kind": "reading",
      "context": "Dalam catatan pribadinya, Yui menuliskan satu keinginan dan menjelaskan kondisi barang yang sudah ia punya.",
      "ja": "新[あたら]しい靴[くつ]がほしいです。今[いま]の靴[くつ]は小[ちい]さいです。",
      "translation": "Saya ingin punya sepatu baru. Sepatu saya yang sekarang kekecilan.",
      "note": "Kalimat pertama menyebut sepatu baru yang Yui inginkan. Kalimat kedua menjelaskan mengapa Yui ingin sepatu baru. Isi catatan merujuk pada Yui karena ia menulis tentang kebutuhannya sendiri."
    }
  ],
  "production": {
    "prompt": "Seorang teman menanyakan barang yang kamu inginkan untuk kamar. Kamu ingin punya jam baru. Tulis satu kalimat sopan yang menjawab pertanyaan temanmu.",
    "given": [
      "新[あたら]しい — baru",
      "時計[とけい] — jam"
    ],
    "rubric": [
      "Kalimat menyebut jam baru sebagai barang yang diinginkan.",
      "が muncul setelah seluruh frasa yang menyebut jam baru.",
      "Kalimat berakhir dengan ほしいです。",
      "Temanmu dapat memahami bahwa kamu sedang menyampaikan keinginanmu sendiri. Jika perlu, sebutkan topiknya.",
      "Kana diterima untuk kanji yang belum kamu pelajari."
    ],
    "sample": "新[あたら]しい時計[とけい]がほしいです。",
    "translation": "Saya ingin punya jam baru.",
    "note": "新[あたら]しい時計[とけい] menyebut barang beserta cirinya. が menandai seluruh frasa itu. Karena temanmu bertanya langsung kepadamu, “saya” sudah dipahami dari giliran bicara."
  },
  "questions": [
    {
      "prompt": "Nao dan Mei sedang membicarakan barang untuk musim hujan. Nao ingin punya payung. Ia hanya ingin menyebut barang yang diinginkan. Pilih ucapan Nao.",
      "stem": "",
      "options": [
        "傘[かさ]を買[か]いたいです。",
        "傘[かさ]がほしいです。",
        "かばんがほしいです。",
        "傘[かさ]をください。"
      ],
      "answer": 1,
      "feedback": [
        "買[か]いたいです menyebut keinginan untuk membeli. Nao hanya ingin memberi tahu Mei barang yang ia inginkan.",
        "Tepat. 傘[かさ]が menandai payung sebagai barang yang Nao ingin punya.",
        "Pola ほしいです sudah tepat. かばん berarti tas, sedangkan Nao ingin punya payung.",
        "〜をください meminta lawan bicara menyerahkan barang. Di sini, Nao sedang berbagi keinginannya dengan Mei."
      ]
    },
    {
      "prompt": "Ken menunjukkan daftar barang yang ia inginkan dan berkata seperti di bawah. Informasi apa yang bisa dipahami dari ucapannya saja?",
      "stem": "自転車[じてんしゃ]がほしいです。",
      "options": [
        "Ken ingin membeli sepeda.",
        "Ken ingin meminjam sepeda.",
        "Ken ingin punya sepeda. Cara mendapatkannya belum disebut.",
        "Ken sudah punya sepeda dan ingin menjualnya."
      ],
      "answer": 2,
      "feedback": [
        "Kalimat Ken tidak menyebut tindakan membeli. Untuk menyatakan keinginan itu, ia bisa memakai 買[か]いたいです.",
        "Meminjam mungkin menjadi salah satu cara untuk menggunakan sepeda. Ucapan Ken belum menyebut cara apa pun.",
        "Tepat. 自転車[じてんしゃ]が menyebut sepeda sebagai barang yang diinginkan, dan ほしいです menyatakan keinginan itu.",
        "Ucapan Ken menyatakan keinginan punya sepeda. Ucapan itu tidak memberi informasi tentang sepeda yang sudah ia miliki atau niat untuk menjualnya."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa kamu menginginkan kamus baru.",
      "stem": "",
      "starOrder": {
        "before": "私[わたし]は",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        1,
        0,
        2,
        3
      ],
      "options": [
        "辞書[じしょ]が",
        "新[あたら]しい",
        "ほしい",
        "です"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya 私[わたし]は新[あたら]しい辞書[じしょ]がほしいです。",
        "新[あたら]しい menerangkan 辞書[じしょ] di slot pertama.",
        "ほしい menyatakan keinginan terhadap benda di slot ketiga.",
        "です menutup kalimat sopan di slot terakhir."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa kamu ingin memiliki komputer baru.",
      "stem": "",
      "explanation": "Benda yang diinginkan ditandai partikel が sebelum ほしいです: パソコンがほしいです.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "古[ふる]いのが壊[こわ]れましたから、新[あたら]しい",
            "after": "。"
          }
        ],
        "cues": [
          "ingin punya komputer (パソコン) · sopan"
        ],
        "accepted": [
          [
            "パソコンがほしいです"
          ],
          [
            "パソコンが欲[ほ]しいです"
          ]
        ],
        "sample": "古[ふる]いのが壊[こわ]れましたから、新[あたら]しいパソコンがほしいです。",
        "traps": [
          {
            "patterns": [
              "パソコンをほしいです"
            ],
            "feedback": "Objek dari ほしい memakai partikel が, bukan を: パソコンがほしいです."
          },
          {
            "patterns": [
              "パソコンがたいです"
            ],
            "feedback": "たい dipakai untuk verba; untuk menginginkan nomina, pakai パソコンがほしいです."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya hadiah apa yang kamu inginkan untuk ulang tahunmu. Jawab bahwa kamu ingin jam tangan.",
      "stem": "",
      "explanation": "Gunakan pola N + がほしいです: 時計[とけい]がほしいです.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "誕生日[たんじょうび]に何[なに]がほしいですか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "ingin jam (時計[とけい]) · sopan"
        ],
        "accepted": [
          [
            "時計[とけい]がほしいです"
          ],
          [
            "とけいがほしいです"
          ]
        ],
        "sample": "時計[とけい]がほしいです。",
        "traps": [
          {
            "patterns": [
              "時計[とけい]をほしいです",
              "とけいをほしいです"
            ],
            "feedback": "Gunakan partikel が sebelum ほしいです: 時計[とけい]がほしいです."
          },
          {
            "patterns": [
              "時計[とけい]が買[か]いたいです",
              "とけいがかいたいです"
            ],
            "feedback": "Di sini kamu cukup menyebut benda yang diinginkan dengan ほしい: 時計[とけい]がほしいです."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan keinginan punya barang dan menanyakan barang yang diinginkan lawan bicara dengan pola ほしいです.",
  "situation": "Menjelang liburan, Ani membuat daftar barang yang ia inginkan. Saat menunjukkan daftar itu kepada Rin, Ani menunjuk satu baris dan menyebut barang yang ingin ia punya.",
  "formationPattern": "N + が + ほしいです",
  "formation": {
    "steps": [
      {
        "from": "カメラ",
        "to": "カメラがほしいです。",
        "note": "Letakkan が setelah nama barang, lalu tambahkan ほしいです."
      }
    ],
    "rows": [
      {
        "base": "本[ほん]",
        "formed": "本[ほん]がほしいです。",
        "note": "本[ほん] adalah barang yang diinginkan."
      },
      {
        "base": "青[あお]いかばん",
        "formed": "青[あお]いかばんがほしいです。",
        "note": "Letakkan が setelah seluruh frasa 青[あお]いかばん."
      }
    ],
    "note": "Pada pertanyaan Rin, 何[なに] menempati slot barang. か di akhir menjadikannya pertanyaan. Saat menjawab, Ani mengisi slot itu dengan カメラ dan menghilangkan か karena ia sedang menyatakan keinginannya."
  },
  "mistakes": [
    {
      "wrong": "カメラをほしいです。",
      "right": "カメラがほしいです。",
      "reason": "Dalam pola dasar pelajaran ini, が menandai barang yang diinginkan. Pertahankan カメラ dan ほしいです, lalu gunakan が setelah カメラ.",
      "kind": "form"
    }
  ],
  "summary": [
    "Gunakan N + が + ほしいです untuk menyebut barang yang ingin kamu punya atau dapatkan.",
    "Letakkan が setelah seluruh frasa barang. Tambahkan です langsung setelah kata sifat い ほしい.",
    "Sebut topik jika orang yang menginginkan belum jelas. Jika ingin menyampaikan tindakan tertentu, gunakan bentuk たい dengan verba yang menyatakan tindakan itu."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "カメラがほしいです。",
      "translation": "Saya ingin punya kamera."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun kalimat keinginan",
      "pattern": "N + が + ほしいです",
      "rows": [
        {
          "use": "Barang untuk liburan",
          "ja": "カメラがほしいです。",
          "translation": "Saya ingin punya kamera."
        },
        {
          "use": "Buku untuk dibaca",
          "ja": "本[ほん]がほしいです。",
          "translation": "Saya ingin punya buku."
        },
        {
          "use": "Barang dengan ciri tertentu",
          "ja": "青[あお]いかばんがほしいです。",
          "translation": "Saya ingin punya tas biru."
        }
      ],
      "note": "Pada pertanyaan Rin, 何[なに] menempati slot barang. か di akhir menjadikannya pertanyaan. Saat menjawab, Ani mengisi slot itu dengan カメラ dan menghilangkan か karena ia sedang menyatakan keinginannya."
    },
    "examples": {
      "heading": "Keinginan dalam tiga situasi",
      "sentence": {
        "label": "Mei menyebut pilihannya",
        "ja": "私[わたし]は青[あお]いかばんがほしいです。",
        "translation": "Saya ingin punya tas biru."
      },
      "dialogue": {
        "label": "Memilih hadiah untuk Ken",
        "turns": [
          {
            "ja": "A: 何[なに]がほしいですか。",
            "translation": "A: Kamu ingin apa?"
          },
          {
            "ja": "B: この本[ほん]がほしいです。",
            "translation": "B: Saya ingin punya buku ini."
          }
        ],
        "note": "Pertanyaan Hana ditujukan kepada Ken. この本[ほん] pada jawaban Ken menunjuk buku tertentu yang sedang ia tunjuk."
      },
      "reading": {
        "label": "Catatan Yui tentang sepatu",
        "ja": "新[あたら]しい靴[くつ]がほしいです。今[いま]の靴[くつ]は小[ちい]さいです。",
        "translation": "Saya ingin punya sepatu baru. Sepatu saya yang sekarang kekecilan."
      }
    },
    "usage": {
      "heading": "Tentukan maksud ucapanmu",
      "steps": [
        "Perhatikan siapa yang sedang berbicara atau ditanya. Ani boleh langsung menyebut kamera karena Rin sudah tahu siapa yang menginginkannya. Saat perlu memperjelas topik, Ani dapat memakai 私[わたし]は.",
        "Sebut barang yang diinginkan, lalu tambahkan が setelah nama atau seluruh frasa barang itu. Dengan begitu, lawan bicara tahu keinginanmu merujuk pada barang yang mana.",
        "Tentukan apa yang ingin kamu sampaikan. Pakai ほしいです untuk menyebut keinginanmu. Di kasir, jika tujuanmu meminta penjual memberikan barang tertentu, pola 〜をください bisa menyampaikan permintaan itu secara langsung."
      ],
      "borderlineTitle": "Ingin punya kamera, bagaimana mendapatkannya?",
      "borderline": "Ani berkata カメラがほしいです。 saat membicarakan daftar liburannya. Rin ingin tahu apakah Ani berencana membeli kamera. Dari ucapan itu, Rin bisa tahu bahwa Ani ingin punya kamera. Jika cara mendapatkannya penting, Rin perlu menanyakannya. Keinginan terhadap barang dan rencana untuk mendapatkannya adalah dua informasi berbeda. Rencana membeli baru dapat diketahui dari informasi tambahan."
    },
    "comparison": {
      "heading": "Ingin punya kamera atau ingin membelinya",
      "leftLabel": "Keinginan terhadap barang",
      "rightLabel": "Keinginan melakukan tindakan",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "カメラがほしいです。",
          "right": "カメラを買[か]いたいです。"
        },
        {
          "aspect": "Arti",
          "left": "Saya ingin punya kamera.",
          "right": "Saya ingin membeli kamera."
        },
        {
          "aspect": "Apa yang disampaikan?",
          "left": "Ani ingin punya kamera. Cara mendapatkannya masih terbuka.",
          "right": "Ani ingin melakukan tindakan membeli kamera."
        },
        {
          "aspect": "Peran partikel",
          "left": "が menandai kamera sebagai barang yang diinginkan.",
          "right": "を menandai kamera sebagai objek dari tindakan 買[か]う dalam kalimat ini."
        }
      ],
      "mistakesHeading": "Sesuaikan kalimat dengan maksudmu",
      "mistakes": [
        {
          "wrong": "カメラをほしいです。",
          "right": "カメラがほしいです。",
          "reason": "Dalam pola dasar pelajaran ini, が menandai barang yang diinginkan. Pertahankan カメラ dan ほしいです, lalu gunakan が setelah カメラ.",
          "label": "Tandai barang yang diinginkan",
          "kind": "form"
        },
        {
          "wrong": "カメラがほしいです。",
          "right": "このカメラをください。",
          "reason": "Kalimat pertama wajar untuk menyatakan keinginan. Penjual juga bisa memahami maksudnya dari konteks. Ketika Ani sudah menunjuk kamera tertentu dan ingin meminta penjual menyerahkannya, このカメラをください。 berarti “Tolong berikan kamera ini.”",
          "label": "Saat Ani sudah memilih kamera di toko",
          "context": "Ani menunjuk satu kamera di etalase dan ingin meminta penjual menyerahkan kamera itu.",
          "kind": "alternative"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan siapa yang menginginkan barang dan apakah kalimat menyebut barang, tindakan, atau permintaan kepada lawan bicara."
    },
    "summary": {
      "heading": "Sebut barang yang kamu inginkan",
      "points": [
        "Gunakan N + が + ほしいです untuk menyebut barang yang ingin kamu punya atau dapatkan.",
        "Letakkan が setelah seluruh frasa barang. Tambahkan です langsung setelah kata sifat い ほしい.",
        "Sebut topik jika orang yang menginginkan belum jelas. Jika ingin menyampaikan tindakan tertentu, gunakan bentuk たい dengan verba yang menyatakan tindakan itu."
      ],
      "production": {
        "heading": "Jawab pertanyaan temanmu",
        "prompt": "Seorang teman menanyakan barang yang kamu inginkan untuk kamar. Kamu ingin punya jam baru. Tulis satu kalimat sopan yang menjawab pertanyaan temanmu."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**カメラが** menunjukkan barang yang diinginkan. **ほしいです** menyatakan keinginan itu secara sopan.",
        "conclusion": "Rin tahu bahwa “saya” merujuk pada Ani karena Ani sendiri yang sedang menjelaskan daftar keinginannya.",
        "note": {
          "heading": "Barangnya sudah jelas",
          "body": "Ucapan Ani menyebut kamera. Apakah ia akan membeli, meminjam, atau menerimanya sebagai hadiah baru bisa diketahui dari percakapan selanjutnya."
        }
      },
      "formation": {
        "intro": "N dapat berupa nama barang atau frasa yang menjelaskan barang itu. Pada dialog, Rin membantu memilih hadiah dan bertanya langsung kepada Ani.",
        "parts": [
          {
            "form": "N + が",
            "label": "Barang yang diinginkan"
          },
          {
            "form": "ほしいです",
            "label": "Predikat sopan"
          }
        ],
        "worked": {
          "parts": [
            "カメラが",
            "ほしいです。"
          ],
          "translation": "Saya ingin punya kamera."
        },
        "rowsHeading": "Isi slot N dengan barang yang diinginkan",
        "typeNote": "Letakkan が setelah seluruh nomina atau frasa nomina yang menyebut barang. ほしい termasuk kata sifat い. Pertahankan い, lalu tambahkan です langsung setelahnya untuk membentuk ほしいです.",
        "questionHeading": "Rin membantu memilih hadiah",
        "turns": [
          {
            "label": "Rin",
            "ja": "A: 何[なに]がほしいですか。",
            "translation": "A: Kamu ingin apa?"
          },
          {
            "label": "Ani",
            "ja": "B: カメラがほしいです。",
            "translation": "B: Saya ingin punya kamera."
          }
        ],
        "noteHeading": "Dari pertanyaan ke jawaban"
      },
      "examples": {
        "intro": "Perhatikan siapa yang sedang dibicarakan dan barang apa yang diinginkan.",
        "sentenceContext": "Mei dan Nao membicarakan barang untuk perjalanan. Setelah mendengar pilihan Nao, Mei menyebut barang yang ia inginkan untuk dirinya sendiri.",
        "dialogueContext": "Hana (A) membantu Ken (B) memilih hadiah. Ken menunjuk salah satu buku di meja.",
        "readingContext": "Dalam catatan pribadinya, Yui menuliskan satu keinginan dan menjelaskan kondisi barang yang sudah ia punya.",
        "sentenceNote": "私[わたし]は menetapkan Mei sebagai topik pada gilirannya. が muncul setelah seluruh 青[あお]いかばん, yaitu tas dengan warna yang diinginkan Mei.",
        "readingNote": "Kalimat pertama menyebut sepatu baru yang Yui inginkan. Kalimat kedua menjelaskan mengapa Yui ingin sepatu baru. Isi catatan merujuk pada Yui karena ia menulis tentang kebutuhannya sendiri."
      },
      "usage": {
        "intro": "Mulai dari situasi percakapan. Tentukan informasi yang dibutuhkan lawan bicara.",
        "titles": [
          "Tentukan siapa yang menginginkan",
          "Tandai barang yang diinginkan",
          "Sesuaikan ucapan dengan tujuan"
        ],
        "examplesHeading": "Saat topik perlu disebut",
        "context": "私[わたし]は menandai topik. が tetap melekat pada カメラ sebagai barang yang Ani inginkan.",
        "examples": [
          {
            "label": "Ani menyebut dirinya sendiri",
            "ja": "私[わたし]はカメラがほしいです。",
            "translation": "Saya ingin punya kamera."
          },
          {
            "label": "Menyebut barang untuk belajar",
            "ja": "新[あたら]しい辞書[じしょ]がほしいです。",
            "translation": "Saya ingin kamus baru."
          }
        ]
      },
      "comparison": {
        "intro": "Ani bisa punya kedua keinginan itu sekaligus. Saat membicarakan daftar barang, ia dapat menyoroti kameranya. Saat membicarakan apa yang ingin dilakukan, ia dapat menyoroti kegiatan membelinya.",
        "closing": "Pada contoh kanan, を menandai objek dari 買[か]う. Pemilihan partikel pada bentuk たい mengikuti verba dan penggunaannya dalam kalimat."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G105-Q4",
            "heading": "Sebut barang yang diinginkan"
          },
          {
            "questionId": "G105-Q5",
            "heading": "Barang atau cara mendapatkannya?"
          },
          {
            "questionId": "G105-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G105-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G105-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "新[あたら]しい",
            "translation": "baru"
          },
          {
            "ja": "時計[とけい]",
            "translation": "jam"
          }
        ],
        "rubric": [
          "Kalimat menyebut jam baru sebagai barang yang diinginkan.",
          "が muncul setelah seluruh frasa yang menyebut jam baru.",
          "Kalimat berakhir dengan ほしいです。",
          "Temanmu dapat memahami bahwa kamu sedang menyampaikan keinginanmu sendiri. Jika perlu, sebutkan topiknya.",
          "Kana diterima untuk kanji yang belum kamu pelajari."
        ],
        "writingHint": "Rangkai kata untuk “baru” dan “jam”, lalu tandai barang tersebut sebelum menyatakan keinginanmu."
      }
    }
  }
};
