export default {
  "id": "G130",
  "heading": "Menyebut sesuatu tanpa merincinya",
  "definition": "A baru tiba di lokasi acara dan perlu bantuan mencari titik kumpul. Dari koridor, A belum bisa melihat meja penerimaan. A bertanya kepada B:",
  "indonesianContrast": "“Ada orang?” meminta konfirmasi keberadaan. “Siapa yang ada?” meminta identitas orangnya. Dalam bahasa Jepang, bedakan 誰[だれ]か dan 誰[だれ]が dalam adegan ini.",
  "goal": "Memakai tiga bentuk tak tentu sesuai jenis rujukan dan membedakan fungsi kedua か dalam pertanyaan.",
  "situation": "A baru tiba di lokasi acara dan perlu bantuan mencari titik kumpul. Dari koridor, A belum bisa melihat meja penerimaan. A bertanya kepada B:",
  "meaning": "A baru tiba di lokasi acara dan perlu bantuan mencari titik kumpul. Dari koridor, A belum bisa melihat meja penerimaan. A bertanya kepada B:\n\n受付[うけつけ]に誰[だれ]かいますか。\nAda orang di meja penerimaan?\n\nA hanya perlu memastikan apakah ada orang yang bisa dimintai bantuan. 誰[だれ]か menyebut seseorang tanpa menentukan siapa orangnya.\n\nRinciannya bisa belum diketahui atau sengaja tidak disebut. Di meja penerimaan, misalnya, B bisa tahu siapa yang ada di sana meski A hanya bertanya apakah ada orang. Untuk menanyakan identitasnya, A dapat memakai 誰[だれ]がいますか。",
  "visual": {
    "kind": "position",
    "caption": "Pilih bentuk sesuai jenis rujukan yang belum dirinci.",
    "items": [
      {
        "label": "Benda atau hal",
        "form": "何[なに]か",
        "description": "Sesuatu yang jenis atau namanya belum disebut."
      },
      {
        "label": "Orang",
        "form": "誰[だれ]か",
        "description": "Seseorang yang identitasnya belum disebut."
      },
      {
        "label": "Tempat",
        "form": "どこか",
        "description": "Suatu tempat yang namanya belum disebut."
      }
    ]
  },
  "meaningPage": {
    "layout": "demonstratives",
    "example": {
      "ja": "受付[うけつけ]に誰[だれ]かいますか。",
      "translation": "Ada orang di meja penerimaan?"
    }
  },
  "formationPattern": "Kata tanya + か",
  "formation": {
    "steps": [
      {
        "from": "Kata tanya",
        "to": "誰[だれ]",
        "note": "Pilih kata tanya sesuai jenis rujukan."
      },
      {
        "from": "Penanda tak tentu",
        "to": "か",
        "note": "Tambahkan langsung setelah kata tanya."
      }
    ],
    "rows": [
      {
        "base": "何[なに]",
        "formed": "何[なに]か",
        "note": "Sesuatu, misalnya makanan yang belum disebut jenisnya."
      },
      {
        "base": "誰[だれ]",
        "formed": "誰[だれ]か",
        "note": "Seseorang, misalnya orang yang datang tanpa disebut namanya."
      },
      {
        "base": "どこ",
        "formed": "どこか",
        "note": "Suatu tempat yang namanya tidak disebut."
      }
    ],
    "note": "Dua slot contohnya 誰[だれ] dan か. Setelah digabung menjadi 誰[だれ]か, frasa itu berarti “seseorang”."
  },
  "mistakes": [
    {
      "wrong": "受付[うけつけ]に誰[だれ]がかいますか。",
      "right": "受付[うけつけ]に誰[だれ]かいますか。",
      "reason": "Letakkan か langsung setelah 誰[だれ] untuk membentuk 誰[だれ]か. Pertahankan か penutup pada いますか。",
      "kind": "form"
    }
  ],
  "examples": [
    {
      "kind": "sentence",
      "context": "Saat persiapan acara, A melihat seseorang masuk lewat pintu aula. Dari tempat A berdiri, wajahnya tidak terlihat jelas. A memberi tahu teman yang sedang menyiapkan meja.",
      "ja": "誰[だれ]かが来[き]ました。",
      "translation": "Ada seseorang yang datang.",
      "note": "誰[だれ]か menyebut orang yang A lihat tanpa menamai orang itu. 来[き]ました menunjukkan bahwa orangnya sudah datang."
    },
    {
      "kind": "dialogue",
      "context": "Pada waktu jeda, A menawarkan makanan ringan kepada B. A membiarkan B memilih. B melihat roti di meja dan memintanya.",
      "ja": "A: 何[なに]か食[た]べますか。\nB: はい、パンをください。",
      "translation": "A: Mau makan sesuatu?\nB: Ya, saya mau roti.",
      "note": "A memakai 何[なに]か karena tawarannya terbuka. B boleh menyebut barang tertentu dalam jawaban. Di sini, B memilih パン."
    },
    {
      "kind": "reading",
      "context": "Seorang peserta membuat catatan untuk dirinya sendiri. Sore ini ada waktu bebas. Ia ingin pergi sebentar dan berencana kembali ke titik kumpul menjelang petang. Tujuannya belum ia tulis.",
      "ja": "午後[ごご]は自由時間[じゆうじかん]です。どこかに行[い]きます。夕方[ゆうがた]、集合場所[しゅうごうばしょ]に戻[もど]ります。",
      "translation": "Sore ini waktunya bebas. Saya akan pergi ke suatu tempat. Menjelang petang saya akan kembali ke titik kumpul.",
      "note": "Dalam どこかに行[い]きます。, pembaca belum diberi nama tempat yang dituju. Saat kembali, tempat tujuannya disebut secara langsung, yaitu 集合場所[しゅうごうばしょ], titik kumpul."
    }
  ],
  "decisions": {
    "steps": [
      "Pilih jenis rujukannya. Gunakan 何[なに]か untuk sesuatu, 誰[だれ]か untuk seseorang, dan どこか untuk suatu tempat.",
      "Tentukan informasi yang perlu dijawab. Jika kamu hanya ingin mengecek apakah ada orang di suatu lokasi, sebut 誰[だれ]か dalam pertanyaan. Jika identitas orangnya diperlukan, gunakan kata tanya 誰[だれ].",
      "Sesuaikan partikel dengan predikat. に menyatakan tujuan dengan 行[い]きます. で menyatakan tempat kegiatan dengan 休[やす]みます."
    ],
    "borderline": {
      "situation": "Ada langkah di lorong",
      "choice": "A mendengar langkah berhenti di depan ruang persiapan, lalu pintunya terbuka. A tahu seseorang datang, tetapi belum melihat siapa orangnya. A dapat melaporkan 誰[だれ]かが来[き]ました。 B mendengar laporan A dan kini tahu ada yang datang. Jika B ingin tahu siapa orangnya, B bisa bertanya 誰[だれ]が来[き]ましたか。 Pernyataan A tetap gramatikal dan cukup untuk memberi tahu bahwa ada kedatangan. Pertanyaan B meminta rincian tambahan.",
      "reason": "Sesuaikan partikel dengan predikat. に menyatakan tujuan dengan 行[い]きます. で menyatakan tempat kegiatan dengan 休[やす]みます."
    }
  },
  "comparison": {
    "title": "Ada orang, atau siapa orangnya?",
    "leftLabel": "受付[うけつけ]に誰[だれ]かいますか。",
    "rightLabel": "受付[うけつけ]に誰[だれ]がいますか。",
    "rows": [
      {
        "aspect": "Pertanyaan",
        "left": "受付[うけつけ]に誰[だれ]かいますか。",
        "right": "受付[うけつけ]に誰[だれ]がいますか。"
      },
      {
        "aspect": "Arti",
        "left": "Ada orang di meja penerimaan?",
        "right": "Siapa yang ada di meja penerimaan?"
      },
      {
        "aspect": "Informasi yang diminta",
        "left": "Apakah ada orang di sana. Jika ada, はい、います。 sudah menjawab pertanyaan.",
        "right": "Siapa orang yang ada di sana. Nama atau perannya bisa memperjelas orang yang dimaksud."
      }
    ]
  },
  "summary": [
    "何[なに]か, 誰[だれ]か, dan どこか menyebut sesuatu, seseorang, atau suatu tempat tanpa menyebut rinciannya.",
    "Dalam pertanyaan seperti 誰[だれ]かいますか。, か pertama menjadi bagian dari frasa. か terakhir menandai pertanyaan.",
    "Contoh pengingat\nどこかに行[い]きましたか。\nApa kamu pergi ke suatu tempat?"
  ],
  "production": {
    "prompt": "Kamu datang ke acara di Jepang dan perlu bantuan mencari titik kumpul. Seorang peserta lain baru saja melewati meja penerimaan. Tanyakan kepadanya dengan sopan apakah ada orang di meja itu. Gunakan dua か dengan fungsi yang berbeda.\n\nUntuk ucapan kedua, bayangkan acara sudah selesai. Kamu sudah memilih tujuan berikutnya dan ingin bilang bahwa kamu akan pergi ke suatu tempat. Tulis satu pernyataan tanpa menyebut nama tujuannya.\n\n**Periksa tulisanmu.** Apakah pertanyaanmu mengecek keberadaan seseorang? Bisakah kamu menunjukkan か yang membentuk frasa dan か yang mengakhiri pertanyaan? Dalam ucapan kedua, apakah bentuk yang kamu pilih merujuk pada tempat dan partikelnya sesuai dengan tujuan pergi?",
    "given": [
      "受付[うけつけ] berarti meja penerimaan."
    ],
    "rubric": [
      "Pertanyaan memakai 誰[だれ]か untuk mengecek keberadaan dan か kedua untuk menutup pertanyaan.",
      "Pernyataan memakai どこか dengan partikel yang sesuai dengan predikatnya."
    ],
    "sample": "受付[うけつけ]に誰[だれ]かいますか。\nこのあと、どこかに行[い]きます。",
    "translation": "Ada orang di meja penerimaan?\nSetelah ini, saya akan pergi ke suatu tempat.",
    "note": "Pada pertanyaan, に menunjukkan lokasi keberadaan dan kedua か memiliki fungsi berbeda. Pada pernyataan, に menandai tujuan pergi yang tidak disebut namanya."
  },
  "questions": [
    {
      "prompt": "A melihat B kembali dari kios makanan dan minuman. A ingin mengecek apakah B membeli sesuatu. Lengkapi kalimat dengan frasa yang merujuk pada barang yang dibeli tanpa meminta B menyebut jenisnya.",
      "stem": "＿＿買[か]いましたか。",
      "options": [
        "誰[だれ]か",
        "何[なに]を",
        "何[なに]か",
        "どこかで"
      ],
      "answer": 2,
      "feedback": [
        "Ini bisa merujuk pada seseorang yang melakukan pembelian. Dalam adegan ini, orang yang diajak bicara sudah jelas, yaitu B.",
        "Bagian ini akan meminta B menyebut apa yang dibelinya. A hanya ingin mengecek apakah ada pembelian.",
        "Frasa ini merujuk pada sesuatu yang mungkin dibeli B. Jenis barangnya tetap terbuka.",
        "Frasa ini memberi tempat terjadinya pembelian. Yang diperlukan di bagian kosong adalah rujukan untuk barangnya."
      ]
    },
    {
      "prompt": "Di depan pintu ruang acara, A mengucapkan pertanyaan berikut kepada B. Apa fungsi kedua か pada ucapan A?",
      "stem": "会場[かいじょう]に誰[だれ]かいますか。",
      "options": [
        "か pertama membentuk frasa “seseorang”. か kedua menandai pertanyaan.",
        "か pertama menandai pertanyaan. か kedua membentuk frasa “seseorang”.",
        "Kedua か sama-sama menandai pertanyaan.",
        "か pertama memberi lokasi. か kedua menanyakan nama orang."
      ],
      "answer": 0,
      "feedback": [
        "か setelah 誰[だれ] membentuk 誰[だれ]か. か pada akhir いますか berlaku untuk seluruh ucapan.",
        "Urutannya terbalik. Frasa 誰[だれ]か sudah muncul sebelum いますか.",
        "Hanya か di akhir yang menandai pertanyaan. 誰[だれ]か juga bisa muncul di pernyataan seperti 誰[だれ]かが来[き]ました。",
        "Lokasi ditandai dengan 会場[かいじょう]に. Akhiran いますか meminta konfirmasi keberadaan seseorang dalam kalimat ini."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan apakah ada sesuatu yang dingin untuk diminum.",
      "stem": "",
      "starOrder": {
        "before": "冷蔵庫[れいぞうこ]に",
        "after": "か。",
        "starSlot": 1
      },
      "correctOrder": [
        2,
        0,
        1,
        3
      ],
      "options": [
        "冷[つめ]たい",
        "飲[の]み物[もの]が",
        "何[なに]か",
        "あります"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya 冷蔵庫[れいぞうこ]に何[なに]か冷[つめ]たい飲[の]み物[もの]がありますか。",
        "飲[の]み物[もの]が adalah nomina subjek di slot ketiga.",
        "何[なに]か membuka frasa “sesuatu” di slot pertama.",
        "あります mendahului か di slot terakhir."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi pertanyaan berikut untuk menanyakan apakah temanmu akan pergi ke suatu tempat saat libur.",
      "stem": "",
      "explanation": "Tambahkan か pada kata tanya tempat どこ untuk arti “suatu tempat”: どこか.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "今度[こんど]の日曜日[にちようび]、",
            "after": "へ行[い]きますか。"
          }
        ],
        "cues": [
          "suatu tempat (どこ + か)"
        ],
        "accepted": [
          [
            "どこか"
          ]
        ],
        "sample": "今度[こんど]の日曜日[にちようび]、どこかへ行[い]きますか。",
        "traps": [
          {
            "patterns": [
              "どこも"
            ],
            "feedback": "どこも dipakai dengan negatif (“tidak ke mana-mana”). Untuk “ke suatu tempat”, pakai どこか."
          },
          {
            "patterns": [
              "だれか",
              "誰[だれ]か"
            ],
            "feedback": "誰[だれ]か berarti “seseorang”, bukan “suatu tempat”. Pakai どこか."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Kamu melihat kamar yang gelap dan ingin mengecek apakah ada seseorang di dalam. Ajukan pertanyaan sopan.",
      "stem": "",
      "explanation": "Gunakan 誰[だれ]か (“seseorang”) bersama いますか: 誰[だれ]かいますか.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "あ、会議室[かいぎしつ]の電気[でんき]がついていますよ。"
          }
        ],
        "template": [
          {
            "before": "本当[ほんとう]ですね。中[なか]に",
            "after": "。"
          }
        ],
        "cues": [
          "apakah ada seseorang (誰[だれ]か · いる) · sopan"
        ],
        "accepted": [
          [
            "誰[だれ]かいますか"
          ],
          [
            "だれかいますか"
          ]
        ],
        "sample": "本当[ほんとう]ですね。中[なか]に誰[だれ]かいますか。",
        "traps": [
          {
            "patterns": [
              "誰[だれ]もいますか",
              "だれもいますか"
            ],
            "feedback": "誰[だれ]も hanya berpasangan dengan bentuk negatif. Untuk menanyakan “apakah ada seseorang”, pakai 誰[だれ]かいますか."
          },
          {
            "patterns": [
              "誰[だれ]かありますか",
              "だれかありますか"
            ],
            "feedback": "Untuk orang, gunakan います bukan あります: 誰[だれ]かいますか."
          }
        ]
      }
    }
  ],
  "demonstrativePages": {
    "formation": {
      "heading": "Bentuk frasanya, lalu susun kalimatnya",
      "pattern": "Kata tanya + か",
      "rows": [
        {
          "use": "何[なに]",
          "ja": "何[なに]か",
          "translation": "Sesuatu, misalnya makanan yang belum disebut jenisnya."
        },
        {
          "use": "誰[だれ]",
          "ja": "誰[だれ]か",
          "translation": "Seseorang, misalnya orang yang datang tanpa disebut namanya."
        },
        {
          "use": "どこ",
          "ja": "どこか",
          "translation": "Suatu tempat yang namanya tidak disebut."
        }
      ],
      "explanation": "Dua slot contohnya 誰[だれ] dan か. Setelah digabung menjadi 誰[だれ]か, frasa itu berarti “seseorang”.",
      "note": "Partikel か yang melekat langsung pada 誰[だれ] membentuk frasa 誰[だれ]か (“seseorang”), sedangkan か di akhir いますか menandai kalimat tanya. Di sini 誰[だれ]か dapat langsung diikuti いますか tanpa perlu menambahkan が lagi."
    },
    "examples": {
      "heading": "Melihat bentuknya dalam konteks",
      "sentence": {
        "label": "Seseorang masuk ke aula",
        "ja": "誰[だれ]かが来[き]ました。",
        "translation": "Ada seseorang yang datang."
      },
      "dialogue": {
        "label": "Tawaran saat jeda",
        "turns": [
          {
            "ja": "A: 何[なに]か食[た]べますか。",
            "translation": "Mau makan sesuatu?"
          },
          {
            "ja": "B: はい、パンをください。",
            "translation": "Ya, saya mau roti."
          }
        ],
        "note": "A memakai 何[なに]か karena tawarannya terbuka. B boleh menyebut barang tertentu dalam jawaban. Di sini, B memilih パン."
      },
      "reading": {
        "label": "Rencana waktu bebas",
        "ja": "午後[ごご]は自由時間[じゆうじかん]です。どこかに行[い]きます。夕方[ゆうがた]、集合場所[しゅうごうばしょ]に戻[もど]ります。",
        "translation": "Sore ini waktunya bebas. Saya akan pergi ke suatu tempat. Menjelang petang saya akan kembali ke titik kumpul."
      }
    },
    "usage": {
      "heading": "Memilih bentuk sesuai situasi",
      "steps": [
        "Gunakan 何[なに]か untuk sesuatu, 誰[だれ]か untuk seseorang, dan どこか untuk suatu tempat.",
        "Jika ingin mengecek apakah ada orang, gunakan 誰[だれ]か. Jika perlu mengetahui identitasnya, tanyakan dengan 誰[だれ].",
        "Pakai に untuk tujuan dengan 行[い]きます dan で untuk tempat kegiatan dengan 休[やす]みます."
      ],
      "borderlineTitle": "Ada langkah di lorong",
      "borderline": "A mendengar langkah berhenti di depan ruang persiapan, lalu pintunya terbuka. A tahu seseorang datang, tetapi belum melihat siapa orangnya. A dapat melaporkan 誰[だれ]かが来[き]ました。 B mendengar laporan A dan kini tahu ada yang datang. Jika B ingin tahu siapa orangnya, B bisa bertanya 誰[だれ]が来[き]ましたか。 Pernyataan A tetap gramatikal dan cukup untuk memberi tahu bahwa ada kedatangan. Pertanyaan B meminta rincian tambahan."
    },
    "comparison": {
      "heading": "Ada orang, atau siapa orangnya?",
      "leftLabel": "受付[うけつけ]に誰[だれ]かいますか。",
      "rightLabel": "受付[うけつけ]に誰[だれ]がいますか。",
      "rows": [
        {
          "aspect": "Pertanyaan",
          "left": "受付[うけつけ]に誰[だれ]かいますか。",
          "right": "受付[うけつけ]に誰[だれ]がいますか。"
        },
        {
          "aspect": "Arti",
          "left": "Ada orang di meja penerimaan?",
          "right": "Siapa yang ada di meja penerimaan?"
        },
        {
          "aspect": "Informasi yang diminta",
          "left": "Apakah ada orang di sana. Jika ada, はい、います。 sudah menjawab pertanyaan.",
          "right": "Siapa orang yang ada di sana. Nama atau perannya bisa memperjelas orang yang dimaksud."
        }
      ],
      "note": "A membicarakan meja penerimaan yang sama dan memakai います di kedua pertanyaan. Jika B tahu identitas orangnya, B boleh menyebutkannya juga saat menjawab pertanyaan pertama.",
      "mistakesHeading": "Perbaiki susunannya",
      "mistakes": [
        {
          "wrong": "受付[うけつけ]に誰[だれ]がかいますか。",
          "right": "受付[うけつけ]に誰[だれ]かいますか。",
          "reason": "Letakkan か langsung setelah 誰[だれ] untuk membentuk 誰[だれ]か. Pertahankan か penutup pada いますか。"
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
        "何[なに]か, 誰[だれ]か, dan どこか menyebut sesuatu, seseorang, atau suatu tempat tanpa menyebut rinciannya.",
        "Dalam pertanyaan seperti 誰[だれ]かいますか。, か pertama menjadi bagian dari frasa. か terakhir menandai pertanyaan.",
        "Untuk tempat, gunakan に bagi tujuan pergi dan で bagi lokasi kegiatan."
      ],
      "production": {
        "heading": "Tulis dua ucapan",
        "prompt": "Kamu datang ke acara di Jepang dan perlu bantuan mencari titik kumpul. Seorang peserta lain baru saja melewati meja penerimaan. Tanyakan kepadanya dengan sopan apakah ada orang di meja itu. Gunakan dua か dengan fungsi yang berbeda.\n\nUntuk ucapan kedua, bayangkan acara sudah selesai. Kamu sudah memilih tujuan berikutnya dan ingin bilang bahwa kamu akan pergi ke suatu tempat. Tulis satu pernyataan tanpa menyebut nama tujuannya.\n\n**Periksa tulisanmu.** Apakah pertanyaanmu mengecek keberadaan seseorang? Bisakah kamu menunjukkan か yang membentuk frasa dan か yang mengakhiri pertanyaan? Dalam ucapan kedua, apakah bentuk yang kamu pilih merujuk pada tempat dan partikelnya sesuai dengan tujuan pergi?"
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "受付[うけつけ]に誰[だれ]かいますか。",
          "translation": "Ada orang di meja penerimaan?"
        },
        "explanation": "A ingin memastikan apakah ada orang di meja penerimaan. 誰[だれ]か berarti seseorang atau siapa saja dalam pertanyaan ini. Yang perlu dijawab adalah apakah ada orang di sana.",
        "conclusion": "Pilih frasa berdasarkan jenis rujukannya: benda, orang, atau tempat.",
        "note": {
          "heading": "Gabungkan kata tanya dan か.",
          "body": "何[なに]か, 誰[だれ]か, dan どこか membicarakan sesuatu yang rinciannya belum disebut."
        },
        "contrast": {
          "heading": "Saat identitasnya diperlukan.",
          "body": "Gunakan 誰[だれ]がいますか。 untuk meminta identitas orang yang ada di sana."
        }
      },
      "formation": {
        "intro": "Tambahkan か tepat setelah kata tanya untuk membentuk frasa seperti 誰[だれ]か. Setelah itu, gunakan frasanya dalam kalimat.",
        "parts": [
          {
            "form": "誰[だれ]",
            "label": "Kata tanya"
          },
          {
            "form": "か",
            "label": "Penanda rujukan tak tentu"
          }
        ],
        "worked": {
          "parts": [
            "誰[だれ]",
            "か"
          ],
          "translation": "seseorang"
        },
        "rowsHeading": "Pilih frasa sesuai rujukannya.",
        "questionHeading": "Dua か dalam satu pertanyaan.",
        "questionContext": "A perlu bantuan. B baru melewati meja penerimaan dan melihat ada orang di sana.",
        "turns": [
          {
            "label": "A",
            "ja": "受付[うけつけ]に誰[だれ]かいますか。",
            "translation": "Ada orang di meja penerimaan?"
          },
          {
            "label": "B",
            "ja": "はい、います。",
            "translation": "Ya, ada."
          }
        ],
        "noteHeading": "Periksa posisi setiap か."
      },
      "examples": {
        "intro": "Perhatikan rincian yang tidak disebut dalam cerita, tawaran, dan rencana berikut.",
        "sentenceNote": "誰[だれ]か menyatakan bahwa ada orang yang datang. が menandai orang itu sebagai subjek.",
        "readingNote": "どこか membiarkan tujuan tidak disebut. に menandai tujuan dari 行[い]きます.",
        "sentenceContext": "Saat persiapan acara, A melihat seseorang masuk lewat pintu aula. Dari tempat A berdiri, wajahnya tidak terlihat jelas. A memberi tahu teman yang sedang menyiapkan meja.",
        "dialogueContext": "Pada waktu jeda, A menawarkan makanan ringan kepada B. A membiarkan B memilih. B melihat roti di meja dan memintanya.",
        "readingContext": "Seorang peserta membuat catatan untuk dirinya sendiri. Sore ini ada waktu bebas. Ia ingin pergi sebentar dan berencana kembali ke titik kumpul menjelang petang. Tujuannya belum ia tulis."
      },
      "usage": {
        "intro": "Pilih frasa sesuai rujukannya, lalu tentukan apakah kamu ingin menanyakan keberadaan atau meminta rincian.",
        "titles": [
          "Kenali jenis rujukannya.",
          "Tentukan informasi yang dibutuhkan.",
          "Pilih partikel sesuai predikat."
        ],
        "examplesHeading": "Tujuan perjalanan dan tempat beristirahat.",
        "examples": [
          {
            "label": "Tujuan pergi",
            "ja": "どこかに行[い]きます。",
            "translation": "Saya akan pergi ke suatu tempat."
          },
          {
            "label": "Lokasi kegiatan",
            "ja": "どこかで休[やす]みます。",
            "translation": "Saya akan beristirahat di suatu tempat."
          }
        ]
      },
      "comparison": {
        "intro": "Di meja penerimaan yang sama, satu pertanyaan mengecek keberadaan. Pertanyaan lainnya meminta identitas.",
        "closingHeading": "Jawab sesuai informasi yang diminta.",
        "closing": "Kamu bisa mengonfirmasi bahwa ada orang di sana. Jika ditanya siapa, sebut nama atau peran orangnya.",
        "closingExamples": [
          {
            "ja": "はい、います。",
            "translation": "Ya, ada."
          },
          {
            "ja": "田中[たなか]さんがいます。",
            "translation": "Tanaka ada di sana."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G130-Q4",
            "heading": "Apakah B membeli sesuatu?"
          },
          {
            "questionId": "G130-Q5",
            "heading": "Bedakan fungsi kedua か."
          },
          {
            "questionId": "G130-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G130-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G130-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "受付[うけつけ]",
            "translation": "meja penerimaan"
          },
          {
            "ja": "行[い]きます",
            "translation": "pergi"
          }
        ],
        "rubric": [
          "Pertanyaan memakai 誰[だれ]か untuk mengecek keberadaan dan diakhiri dengan か.",
          "Pernyataan memakai どこか dan partikel yang menandai tujuan."
        ],
        "writingHint": "Tulis pertanyaan dan pernyataanmu di sini…"
      }
    }
  }
};
