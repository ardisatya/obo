export default {
  "id": "G132",
  "heading": "Mengenali nama dengan という",
  "definition": "Dalam pola penamaan ini, という menghubungkan nama dengan nomina yang memberi tahu jenis tempat, benda, atau orang yang dimaksud. Padanannya sering berupa “bernama” atau “yang disebut”.",
  "indonesianContrast": "Bahasa Indonesia lazim menyebut kategori dahulu, misalnya “toko bernama Komorebi”. Pola Jepang ini menempatkan nama dahulu, lalu という dan kategori.",
  "meaning": "**駅[えき]の近[ちか]くに** memberi tahu lokasi. **「こもれび」** adalah nama. **という** menghubungkan nama itu dengan **店[みせ]**, kategorinya. **が** menandai seluruh frasa penamaan sebagai entitas yang keberadaannya disampaikan oleh **あります**.\n\nAni kini tahu nama toko yang perlu ia cari di papan nama atau peta. 「こもれび」という店[みせ] berarti “toko bernama Komorebi”. Untuk mengetahui lokasinya, baca frasa di awal kalimat.",
  "visual": {
    "kind": "frame",
    "caption": "Baca jawaban Hana dari keterangan tempat hingga predikat.",
    "items": [
      {
        "label": "Lokasi",
        "form": "駅[えき]の近[ちか]くに、",
        "description": "Di dekat stasiun."
      },
      {
        "label": "Nama",
        "form": "「こもれび」",
        "description": "Nama toko yang diperkenalkan Hana."
      },
      {
        "label": "Penghubung nama",
        "form": "という",
        "description": "Mengaitkan nama Komorebi dengan kategori toko."
      },
      {
        "label": "Kategori dan partikel",
        "form": "店[みせ]が",
        "description": "店[みせ] adalah kategori. が menandai seluruh frasa toko bernama Komorebi."
      },
      {
        "label": "Predikat keberadaan",
        "form": "あります。",
        "description": "Menyatakan bahwa toko itu ada."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Cari という ketika nama baru muncul dalam petunjuk atau percakapan. Gunakan titik itu untuk membaca unsur di kedua sisinya.",
      "Ambil nama yang terletak sebelum という. Dalam tulisan, tanda 「」 bisa membantu menunjukkan batas nama.",
      "Baca nomina setelah という. Kata seperti 店[みせ] atau 公園[こうえん] memberi tahu jenis tempat yang sedang diperkenalkan.",
      "Lanjutkan membaca kalimat. Cari keterangan lokasi, waktu, atau tindakan pada unsur yang menyatakannya."
    ],
    "borderline": {
      "situation": "Pada peta sekitar stasiun, kamu membaca 駅前[えきまえ]にあおぞらというカフェがあります。",
      "choice": "Walaupun ditulis tanpa 「」, あおぞら berada sebelum という dan カフェ berada sesudahnya.",
      "reason": "Urutan itu menunjukkan bahwa Aozora adalah nama kafe. 駅前[えきまえ]に memberi tahu letaknya, yaitu di depan stasiun."
    }
  },
  "comparison": {
    "title": "Menyebut adanya toko dan memperkenalkan namanya",
    "leftLabel": "Menyebut kategori",
    "rightLabel": "Menambahkan nama",
    "rows": [
      {
        "aspect": "Ucapan Hana",
        "left": "駅[えき]の近[ちか]くに店[みせ]があります。",
        "right": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。"
      },
      {
        "aspect": "Arti",
        "left": "Di dekat stasiun ada toko.",
        "right": "Di dekat stasiun ada toko bernama Komorebi."
      },
      {
        "aspect": "Informasi bagi Ani",
        "left": "Ada toko di dekat stasiun. Ani masih perlu menanyakan namanya.",
        "right": "Ada toko di dekat stasiun, dan Ani tahu namanya Komorebi."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Setelah melihat menu sebuah kedai, Mei memberi tahu temannya tentang salah satu hidangan yang tersedia di sana.",
      "ja": "この店[みせ]には、「ゆきもち」という料理[りょうり]があります。",
      "translation": "Di kedai ini tersedia hidangan bernama Yukimochi.",
      "note": "ゆきもち adalah nama dan 料理[りょうり] berarti “hidangan”. この店[みせ]には menyebut tempat hidangan itu tersedia."
    },
    {
      "kind": "dialogue",
      "context": "Nao (A) bertanya kepada rekannya, Ren (B), siapa yang ada di meja penerimaan acara. Ren baru saja melihat siapa yang ada di sana.",
      "ja": "A: 受付[うけつけ]に誰[だれ]がいますか。\nB: ユイさんという人[ひと]がいます。",
      "translation": "A: Siapa yang ada di meja penerimaan?\nB: Ada seseorang bernama Yui.",
      "note": "ユイさん muncul sebelum という. Namanya Yui dan さん adalah sapaan yang menyertainya. 人[ひと] setelah という menunjukkan bahwa yang dimaksud adalah orang. Lokasinya diketahui dari pertanyaan Nao. Jika ingin tahu peran Yui di acara itu, Nao perlu menanyakannya."
    },
    {
      "kind": "reading",
      "context": "Peserta jalan-jalan bersama membaca pengumuman tentang lokasi dan waktu berkumpul. 集合場所[しゅうごうばしょ] berarti “tempat berkumpul”.",
      "ja": "集合場所[しゅうごうばしょ]は「みずいろ」という公園[こうえん]です。午前[ごぜん]九時[くじ]に来[き]てください。",
      "translation": "Tempat berkumpulnya adalah taman bernama Mizuiro. Silakan datang pukul sembilan pagi.",
      "note": "みずいろ adalah nama dan 公園[こうえん] adalah jenis tempatnya. Waktu kedatangan, pukul sembilan pagi, disebut pada kalimat kedua."
    }
  ],
  "production": {
    "prompt": "Baca kalimat berikut. Salin nama yang diperkenalkan dalam bahasa Jepang, lalu sebutkan jenis tempatnya.",
    "given": [
      "ホテルの近[ちか]くに、まどかという映画館[えいがかん]があります。"
    ],
    "rubric": [
      "Nama disalin dari bagian sebelum という.",
      "Kategori dikenali dari nomina sesudah という. Istilah Jepang atau padanan Indonesianya dapat dipakai.",
      "Keterangan “di dekat hotel” dipahami sebagai lokasi."
    ],
    "sample": "まどか — 映画館[えいがかん]",
    "translation": "Madoka — bioskop.",
    "note": "まどか berada sebelum という sebagai nama. 映画館[えいがかん], “bioskop”, berada sesudahnya sebagai kategori. ホテルの近[ちか]くに menyebut lokasi bioskop."
  },
  "questions": [
    {
      "prompt": "Mio memberi tahu temannya tentang tempat membeli roti. Kata mana yang merupakan nama tempat itu?",
      "stem": "学校[がっこう]の近[ちか]くに、すずらんというパン屋[や]があります。",
      "options": [
        "学校[がっこう]",
        "すずらん",
        "パン屋[や]",
        "近[ちか]く"
      ],
      "answer": 1,
      "feedback": [
        "学校[がっこう] berarti “sekolah”. Kalimat menjadikannya patokan untuk lokasi toko roti.",
        "Tepat. すずらん muncul tepat sebelum という dan merupakan nama toko roti.",
        "パン屋[や] berarti “toko roti”. Letaknya sesudah という karena kata itu menunjukkan kategori.",
        "近[ちか]く berarti “dekat” dan menjadi bagian dari keterangan tempat."
      ]
    },
    {
      "prompt": "Hana bercerita tentang belanja kemarin. Informasi mana yang berasal langsung dari frasa 「あかね」という店[みせ]?",
      "stem": "昨日[きのう]、駅前[えきまえ]の「あかね」という店[みせ]でお茶[ちゃ]を買[か]いました。",
      "options": [
        "Hana berbelanja kemarin.",
        "Tempat belanjanya berada di depan stasiun.",
        "Tempat itu sebuah toko bernama Akane.",
        "Hana membeli teh."
      ],
      "answer": 2,
      "feedback": [
        "Waktu belanja berasal dari 昨日[きのう], yang berarti “kemarin”.",
        "Lokasi di depan stasiun berasal dari 駅前[えきまえ], yang berada di luar inti frasa penamaan.",
        "Tepat. あかね berada sebelum という sebagai nama. 店[みせ] sesudahnya menunjukkan kategori toko.",
        "Barang yang dibeli diketahui dari お茶[ちゃ]を買[か]いました, bagian yang menyebut tindakan."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk memperkenalkan restoran bernama “Sakura”.",
      "stem": "",
      "starOrder": {
        "before": "駅[えき]の北口[きたぐち]に",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        3,
        0,
        1,
        2
      ],
      "options": [
        "という",
        "レストランが",
        "あります",
        "「さくら」"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya 駅[えき]の北口[きたぐち]に「さくら」というレストランがあります。",
        "レストランが adalah kategori tempat di slot ketiga.",
        "あります menutup keberadaan tempat di slot keempat.",
        "「さくら」 adalah nama restoran sebelum という di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk memperkenalkan film berjudul “Aozora”.",
      "stem": "",
      "explanation": "Sambungkan nama dengan kategori memakai という: 「あおぞら」という映画[えいが].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "昨日[きのう]、",
            "after": "を見[み]ました。"
          }
        ],
        "cues": [
          "film (映画[えいが]) yang berjudul “Aozora” (あおぞら)"
        ],
        "accepted": [
          [
            "あおぞらという映画[えいが]"
          ],
          [
            "「あおぞら」という映画[えいが]"
          ],
          [
            "あおぞらというえいが"
          ],
          [
            "「あおぞら」というえいが"
          ]
        ],
        "sample": "昨日[きのう]、「あおぞら」という映画[えいが]を見[み]ました。",
        "traps": [
          {
            "patterns": [
              "あおぞらの映画[えいが]",
              "あおぞらのえいが"
            ],
            "feedback": "Untuk memperkenalkan nama baru yang mungkin belum dikenal lawan bicara, gunakan という: 「あおぞら」という映画[えいが]."
          },
          {
            "patterns": [
              "あおぞらというの映画[えいが]",
              "あおぞらというのえいが"
            ],
            "feedback": "という langsung menempel sebelum nomina tanpa の: 「あおぞら」という映画[えいが]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya kota tempat asalmu. Jawab bahwa kamu berasal dari kota bernama Bandung.",
      "stem": "",
      "explanation": "Gunakan pola Nama + という + 町[まち]: バンドンという町[まち]です.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ご出身[しゅっしん]はどちらですか。"
          }
        ],
        "template": [
          {
            "before": "インドネシアの",
            "after": "。"
          }
        ],
        "cues": [
          "kota (町[まち]) yang bernama Bandung (バンドン) · sopan"
        ],
        "accepted": [
          [
            "バンドンという町[まち]です"
          ],
          [
            "バンドンというまちです"
          ]
        ],
        "sample": "インドネシアのバンドンという町[まち]です。",
        "traps": [
          {
            "patterns": [
              "バンドンというの町[まち]です",
              "バンドンというのまちです"
            ],
            "feedback": "Langsung letakkan 町[まち] setelah という tanpa の: バンドンという町[まち]です."
          },
          {
            "patterns": [
              "バンドンと言[い]うの町[まち]です"
            ],
            "feedback": "Gunakan という dalam bentuk kamus tanpa の sebelum nomina: バンドンという町[まち]です."
          }
        ]
      }
    }
  ],
  "goal": "Mengenali nama dan kategori pada frasa dengan という serta memahami rincian yang disebut pada kalimat yang sama.",
  "situation": "Ani ingin membeli camilan sebelum naik kereta. Ia bertanya kepada kenalannya, Hana, apakah ada toko di sekitar stasiun. Hana memperkenalkan sebuah toko yang namanya baru Ani dengar. 駅[えき]の近[ちか]くに店[みせ]がありますか。",
  "formationPattern": "Nama + という + nomina kategori",
  "formation": {
    "steps": [
      {
        "from": "「こもれび」 + 店[みせ]",
        "to": "「こもれび」という店[みせ]",
        "note": "Baca nama sebelum という dan nomina kategori setelahnya sebagai satu frasa."
      }
    ],
    "rows": [
      {
        "base": "「こもれび」という店[みせ]",
        "formed": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。",
        "note": "こもれび menamai toko. Frasa lokasinya berada di awal kalimat."
      },
      {
        "base": "ひだまりという公園[こうえん]",
        "formed": "駅[えき]の北[きた]に、ひだまりという公園[こうえん]があります。",
        "note": "ひだまり adalah nama. 公園[こうえん] memberi tahu bahwa tempat itu taman."
      },
      {
        "base": "ミナさんという人[ひと]",
        "formed": "受付[うけつけ]にミナさんという人[ひと]がいます。",
        "note": "ミナ adalah nama, さん adalah sapaan yang menyertainya, dan 人[ひと] menunjukkan kategorinya. 受付[うけつけ] berarti “meja penerimaan”."
      }
    ],
    "note": "Dalam jawaban Hana, が menandai seluruh frasa ひだまりという公園[こうえん]. Partikel dapat berubah sesuai peran frasanya. Dalam 「こもれび」という店[みせ]でパンを買[か]いました。, で menandai toko sebagai tempat membeli roti."
  },
  "mistakes": [
    {
      "wrong": "駅[えき]の近[ちか]くに、「こもれび」というの店[みせ]があります。",
      "right": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。",
      "reason": "Dalam frasa penamaan ini, 店[みせ] langsung mengikuti という. Hilangkan の agar nama dan kategori tersambung dengan bentuk yang tepat.",
      "kind": "form"
    }
  ],
  "summary": [
    "Baca nama sebelum という dan kategori sesudahnya.",
    "Nama, という, dan nomina kategori membentuk satu frasa.",
    "Ambil informasi lokasi, waktu, atau tindakan dari bagian kalimat yang menyatakannya."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。",
      "translation": "Di dekat stasiun ada toko bernama Komorebi."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Baca urutan nama dan kategori",
      "pattern": "lokasi + nama + という + kategori dan が + predikat keberadaan",
      "rows": [
        {
          "use": "Toko · nama ditandai dengan 「」",
          "ja": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。",
          "translation": "Di dekat stasiun ada toko bernama Komorebi."
        },
        {
          "use": "Taman · nama ditulis tanpa 「」",
          "ja": "駅[えき]の北[きた]に、ひだまりという公園[こうえん]があります。",
          "translation": "Di sebelah utara stasiun ada taman bernama Hidamari."
        },
        {
          "use": "Orang · keberadaannya dinyatakan dengan います",
          "ja": "受付[うけつけ]にミナさんという人[ひと]がいます。",
          "translation": "Ada seseorang bernama Mina di meja penerimaan."
        }
      ],
      "note": "Dalam jawaban Hana, が menandai seluruh frasa ひだまりという公園[こうえん]. Partikel dapat berubah sesuai peran frasanya. Dalam 「こもれび」という店[みせ]でパンを買[か]いました。, で menandai toko sebagai tempat membeli roti.",
      "explanation": "Nama + という + nomina kategori"
    },
    "examples": {
      "heading": "Nama hidangan, orang, dan tempat berkumpul",
      "sentence": {
        "label": "Menemukan nama hidangan",
        "ja": "この店[みせ]には、「ゆきもち」という料理[りょうり]があります。",
        "translation": "Di kedai ini tersedia hidangan bernama Yukimochi."
      },
      "dialogue": {
        "label": "Mendengar nama seseorang",
        "turns": [
          {
            "ja": "A: 受付[うけつけ]に誰[だれ]がいますか。",
            "translation": "A: Siapa yang ada di meja penerimaan?"
          },
          {
            "ja": "B: ユイさんという人[ひと]がいます。",
            "translation": "B: Ada seseorang bernama Yui."
          }
        ],
        "note": "ユイさん muncul sebelum という. Namanya Yui dan さん adalah sapaan yang menyertainya. 人[ひと] setelah という menunjukkan bahwa yang dimaksud adalah orang. Lokasinya diketahui dari pertanyaan Nao. Jika ingin tahu peran Yui di acara itu, Nao perlu menanyakannya."
      },
      "reading": {
        "label": "Membaca tempat berkumpul",
        "ja": "集合場所[しゅうごうばしょ]は「みずいろ」という公園[こうえん]です。午前[ごぜん]九時[くじ]に来[き]てください。",
        "translation": "Tempat berkumpulnya adalah taman bernama Mizuiro. Silakan datang pukul sembilan pagi."
      }
    },
    "usage": {
      "heading": "Mengenali nama dalam ujaran dan tulisan",
      "steps": [
        "Cari という ketika nama baru muncul dalam petunjuk atau percakapan. Gunakan titik itu untuk membaca unsur di kedua sisinya.",
        "Ambil nama yang terletak sebelum という. Dalam tulisan, tanda 「」 bisa membantu menunjukkan batas nama.",
        "Baca nomina setelah という. Kata seperti 店[みせ] atau 公園[こうえん] memberi tahu jenis tempat yang sedang diperkenalkan.",
        "Lanjutkan membaca kalimat. Cari keterangan lokasi, waktu, atau tindakan pada unsur yang menyatakannya."
      ],
      "borderlineTitle": "Saat tanda 「」 tidak ditulis",
      "borderline": "Pada peta sekitar stasiun, kamu membaca 駅前[えきまえ]にあおぞらというカフェがあります。 Walaupun ditulis tanpa 「」, あおぞら berada sebelum という dan カフェ berada sesudahnya. Urutan itu menunjukkan bahwa Aozora adalah nama kafe. 駅前[えきまえ]に memberi tahu letaknya, yaitu di depan stasiun."
    },
    "comparison": {
      "heading": "Menyebut adanya toko dan memperkenalkan namanya",
      "leftLabel": "Menyebut kategori",
      "rightLabel": "Menambahkan nama",
      "rows": [
        {
          "aspect": "Ucapan Hana",
          "left": "駅[えき]の近[ちか]くに店[みせ]があります。",
          "right": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。"
        },
        {
          "aspect": "Arti",
          "left": "Di dekat stasiun ada toko.",
          "right": "Di dekat stasiun ada toko bernama Komorebi."
        },
        {
          "aspect": "Informasi bagi Ani",
          "left": "Ada toko di dekat stasiun. Ani masih perlu menanyakan namanya.",
          "right": "Ada toko di dekat stasiun, dan Ani tahu namanya Komorebi."
        }
      ],
      "mistakesHeading": "Susunan frasa penamaan",
      "mistakes": [
        {
          "wrong": "駅[えき]の近[ちか]くに、「こもれび」というの店[みせ]があります。",
          "right": "駅[えき]の近[ちか]くに、「こもれび」という店[みせ]があります。",
          "reason": "Dalam frasa penamaan ini, 店[みせ] langsung mengikuti という. Hilangkan の agar nama dan kategori tersambung dengan bentuk yang tepat.",
          "label": "Baca nomina kategori sesudah という",
          "context": "Pada catatan nama toko, ada satu partikel tambahan antara という dan 店[みせ].",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Temukan nama dan kategori lebih dulu. Setelah itu, lihat bagian lain jika pertanyaannya meminta lokasi, waktu, atau tindakan."
    },
    "summary": {
      "heading": "Pisahkan nama, kategori, dan rincian lain",
      "points": [
        "Baca nama sebelum という dan kategori sesudahnya.",
        "Nama, という, dan nomina kategori membentuk satu frasa.",
        "Ambil informasi lokasi, waktu, atau tindakan dari bagian kalimat yang menyatakannya."
      ],
      "production": {
        "heading": "Temukan nama dan kategorinya",
        "prompt": "Baca kalimat berikut. Salin nama yang diperkenalkan dalam bahasa Jepang, lalu sebutkan jenis tempatnya."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**駅[えき]の近[ちか]くに** memberi tahu lokasi. **「こもれび」** adalah nama. **という** menghubungkan nama itu dengan **店[みせ]**, kategorinya. **が** menandai seluruh frasa penamaan sebagai entitas yang keberadaannya disampaikan oleh **あります**.",
        "conclusion": "Ani kini tahu nama toko yang perlu ia cari di papan nama atau peta.",
        "note": {
          "heading": "Nama dan kategori berada dalam satu frasa",
          "body": "「こもれび」という店[みせ] berarti “toko bernama Komorebi”. Untuk mengetahui lokasinya, baca frasa di awal kalimat."
        }
      },
      "formation": {
        "intro": "Baca nama, という, lalu kategorinya sebagai satu frasa. Saat mengurai seluruh kalimat, baca partikel dan predikat sesudah frasa itu. 受付[うけつけ] pada contoh orang berarti “meja penerimaan”.\n\nAni juga ingin berjalan-jalan sebelum naik kereta. Ia menanyakan taman di sekitar stasiun, lalu Hana memperkenalkan Hidamari.",
        "parts": [
          {
            "form": "lokasi",
            "label": "Di mana"
          },
          {
            "form": "nama",
            "label": "Apa namanya"
          },
          {
            "form": "という",
            "label": "Penghubung nama"
          },
          {
            "form": "nomina kategori + が",
            "label": "Apa jenisnya dan perannya"
          },
          {
            "form": "predikat keberadaan",
            "label": "Apa yang disampaikan"
          }
        ],
        "worked": {
          "parts": [
            "駅[えき]の近[ちか]くに、",
            "「こもれび」",
            "という",
            "店[みせ]が",
            "あります。"
          ],
          "translation": "Di dekat stasiun ada toko bernama Komorebi."
        },
        "rowsHeading": "Nama toko, taman, dan orang",
        "typeNote": "Nama muncul sebelum という dan nomina kategori muncul setelahnya. Pada frasa 「こもれび」という店[みせ], kategorinya 店[みせ]. Pada kalimat lengkap, が menandai seluruh frasa yang berakhir pada 店[みせ].",
        "questionHeading": "Mendengar nama taman untuk pertama kali",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: 駅[えき]の近[ちか]くに公園[こうえん]がありますか。",
            "translation": "A: Apakah ada taman di dekat stasiun?"
          },
          {
            "label": "Hana",
            "ja": "B: はい、ひだまりという公園[こうえん]があります。",
            "translation": "B: Ya, ada taman bernama Hidamari."
          }
        ],
        "noteHeading": "Partikel sesudah frasa penamaan"
      },
      "examples": {
        "intro": "Cari nama dan kategorinya pada setiap contoh. Lalu periksa dari mana rincian lain diketahui.",
        "sentenceContext": "Setelah melihat menu sebuah kedai, Mei memberi tahu temannya tentang salah satu hidangan yang tersedia di sana.",
        "dialogueContext": "Nao (A) bertanya kepada rekannya, Ren (B), siapa yang ada di meja penerimaan acara. Ren baru saja melihat siapa yang ada di sana.",
        "readingContext": "Peserta jalan-jalan bersama membaca pengumuman tentang lokasi dan waktu berkumpul. 集合場所[しゅうごうばしょ] berarti “tempat berkumpul”.",
        "sentenceNote": "ゆきもち adalah nama dan 料理[りょうり] berarti “hidangan”. この店[みせ]には menyebut tempat hidangan itu tersedia.",
        "readingNote": "みずいろ adalah nama dan 公園[こうえん] adalah jenis tempatnya. Waktu kedatangan, pukul sembilan pagi, disebut pada kalimat kedua."
      },
      "usage": {
        "intro": "Saat membaca atau mendengar nama yang baru, ikuti urutan unsurnya.",
        "titles": [
          "Temukan という",
          "Baca nama di sebelah kiri",
          "Kenali kategori di sebelah kanan",
          "Baca rincian lain"
        ],
        "examplesHeading": "Contoh tanpa tanda 「」",
        "examples": [
          {
            "label": "Nama kafe pada petunjuk",
            "ja": "駅前[えきまえ]にあおぞらというカフェがあります。",
            "translation": "Di depan stasiun ada kafe bernama Aozora."
          },
          {
            "label": "Nama taman di dekat rumah",
            "ja": "家[いえ]の近[ちか]くに、「みどり」という公園[こうえん]があります。",
            "translation": "Di dekat rumah ada taman bernama Midori."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua kalimat menyebut lokasi dan kategori yang sama. Frasa dengan という menambahkan nama yang bisa dipakai Ani saat mencari toko itu.",
        "closingHeading": "Setelah nama tokonya dikenal",
        "closing": "Sesudah Komorebi disebut, Hana bisa memakai その店[みせ] saat menjawab pertanyaan tentang letaknya. Penyebutan singkat itu wajar karena Ani sudah tahu toko mana yang dirujuk.",
        "closingExamples": [
          {
            "ja": "その店[みせ]は駅[えき]の近[ちか]くにあります。",
            "translation": "Toko itu ada di dekat stasiun."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G132-Q4",
            "heading": "Temukan nama tempat"
          },
          {
            "questionId": "G132-Q5",
            "heading": "Pisahkan frasa dari rincian lain"
          },
          {
            "questionId": "G132-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G132-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G132-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "ホテルの近[ちか]くに、まどかという映画館[えいがかん]があります。",
            "translation": "Di dekat hotel ada [kategori yang dicari] bernama [nama yang dicari]."
          }
        ],
        "rubric": [
          "Nama disalin dari bagian sebelum という.",
          "Kategori dikenali dari nomina sesudah という. Istilah Jepang atau padanan Indonesianya dapat dipakai.",
          "Keterangan “di dekat hotel” dipahami sebagai lokasi."
        ],
        "writingHint": "Ambil nama dan kategori dari kedua sisi という."
      }
    }
  }
};
