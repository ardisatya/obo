export default {
  "id": "G090",
  "heading": "Menyebut letak di depan atau di belakang",
  "definition": "Gunakan nomina acuan + の + 前[まえ] atau 後[うし]ろ untuk menyebut posisi terhadap acuan. Tambahkan に setelah seluruh frasa posisi untuk menyatakan keberadaan benda dengan あります.",
  "indonesianContrast": "Bahasa Indonesia menyebut posisi lebih dulu pada “di belakang rak”. Dalam 棚[たな]の後[うし]ろ, sebut rak lebih dulu, lalu の dan kata untuk “belakang”.",
  "meaning": "Rin memakai rak sebagai acuan. 棚[たな]の後[うし]ろ menunjuk ruang di sisi punggung rak. に menandai seluruh frasa itu sebagai lokasi.\n\nかばんが menyebut tas sebagai benda yang ada di sana. あります menyatakan keberadaan tas. Dengan petunjuk itu, Ani bisa mencari di celah antara punggung rak dan dinding.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti petunjuk Rin dari lokasi sampai predikat.",
    "items": [
      {
        "label": "Posisi relatif",
        "form": "棚[たな]の後[うし]ろに",
        "description": "Rak menjadi acuan. Frasa sebelum に menunjuk ruang di sisi belakangnya."
      },
      {
        "label": "Benda yang dicari",
        "form": "かばんが",
        "description": "かばんが menyebut tas sebagai benda yang ada di sana."
      },
      {
        "label": "Keberadaan benda",
        "form": "あります。",
        "description": "あります menyatakan bahwa tas berada di lokasi tersebut."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan benda yang akan dicari atau ditunjukkan. Jika Ani mencari tas, sebut かばんが agar ia tahu benda yang dimaksud.",
      "Pilih acuan yang mudah dikenali. Untuk rak dalam adegan Ani, gunakan sisi bukaan sebagai depan dan sisi punggung sebagai belakang.",
      "Tentukan letak benda terhadap sisi itu. Bentuk frasa dengan の dan kata posisi yang sesuai, lalu tambahkan に. Selama acuannya tetap sisi rak, perpindahan tempatmu tidak mengubah sisi depan atau belakang rak."
    ],
    "borderline": {
      "situation": "Ada kotak polos di tengah kamar. Semua sisinya tampak serupa. Ani melihat dari ambang pintu, dan kuncinya terletak di lantai antara Ani dan kotak.",
      "choice": "Ani dan Rin menyepakati bahwa sisi kotak yang menghadap pintu adalah sisi depan. Dengan patokan itu, Ani bisa berkata 箱[はこ]の前[まえ]に鍵[かぎ]があります。",
      "reason": "Sisi depan kotak baru jelas setelah ada patokan bersama. Jika memakai sudut pandang, sebutkan dari mana benda dilihat agar temanmu memeriksa sisi yang sama."
    }
  },
  "comparison": {
    "title": "Bukaan rak atau punggung rak",
    "leftLabel": "Sisi depan rak",
    "rightLabel": "Sisi belakang rak",
    "rows": [
      {
        "aspect": "Ucapan Rin",
        "left": "棚[たな]の前[まえ]にかばんがあります。",
        "right": "棚[たな]の後[うし]ろにかばんがあります。"
      },
      {
        "aspect": "Arti",
        "left": "Ada tas di depan rak.",
        "right": "Ada tas di belakang rak."
      },
      {
        "aspect": "Posisi tas",
        "left": "Di lantai dekat sisi bukaan yang menghadap ke tengah kamar.",
        "right": "Di celah antara punggung rak dan dinding."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Hana menyiapkan buku untuk temannya. Ia menaruhnya di bangku rendah yang berada tepat di sisi bukaan rak. Hana menyebut letak buku agar mudah ditemukan.",
      "ja": "棚[たな]の前[まえ]に本[ほん]があります。",
      "translation": "Ada buku di depan rak.",
      "note": "棚[たな]の前[まえ]に menunjuk area di sisi bukaan rak, tempat bangku itu berada. 本[ほん]が menyebut buku sebagai benda yang perlu diambil."
    },
    {
      "kind": "dialogue",
      "context": "Nao (A) mencari kotak penyimpanan di dekat area masuk rumah. Mei (B) melihatnya di ruang antara punggung rak dan dinding. Bukaan rak menghadap ke area masuk.",
      "ja": "A: 箱[はこ]はどこにありますか。\nB: 棚[たな]の後[うし]ろにあります。",
      "translation": "A: Kotaknya ada di mana?\nB: Ada di belakang rak.",
      "note": "Nao memakai どこにありますか untuk menanyakan tempat. Mei menyebut 棚[たな]の後[うし]ろに untuk menunjuk sisi punggung rak. Kotaknya sudah disebut dalam pertanyaan."
    },
    {
      "kind": "reading",
      "context": "Yui mencatat letak dua barang untuk teman sekamarnya. Di kamar itu, bukaan rak menghadap ke tengah ruangan dan masih ada ruang antara punggung rak dan dinding.",
      "ja": "棚[たな]の前[まえ]にかばんがあります。棚[たな]の後[うし]ろに本[ほん]があります。",
      "translation": "Ada tas di depan rak. Ada buku di belakang rak.",
      "note": "Rak menjadi acuan untuk kedua barang. Untuk menemukan tas, periksa sisi bukaan. Untuk menemukan buku, periksa sisi punggung."
    }
  ],
  "production": {
    "prompt": "Hana mencari kunci. Bukaan rak menghadap meja. Ada celah antara punggung rak dan dinding. Kunci berada di lantai di celah itu. Gunakan rak sebagai acuan dan tulis satu kalimat sopan untuk membantu Hana menemukan kunci.",
    "given": [
      "棚[たな] — rak",
      "鍵[かぎ] — kunci"
    ],
    "rubric": [
      "Frasa dimulai dengan rak sebagai acuan, lalu の dan kata untuk sisi punggung.",
      "に muncul setelah seluruh frasa posisi.",
      "Kunci disebut dengan が sebagai benda yang ada di lokasi itu. Kalimat diakhiri dengan あります。",
      "Kana diterima untuk kanji yang belum kamu pelajari."
    ],
    "sample": "棚[たな]の後[うし]ろに鍵[かぎ]があります。",
    "translation": "Ada kunci di belakang rak.",
    "note": "棚[たな] menjadi acuan. Kunci berada di sisi punggung, sehingga frasanya 棚[たな]の後[うし]ろ. に menandai lokasi itu, lalu 鍵[かぎ]が menyebut benda yang dicari."
  },
  "questions": [
    {
      "prompt": "Sebuah rak menghadap ke tengah kamar. Nao meletakkan kotak di lantai tepat di sisi bukaan rak. Pilih kalimat yang menyatakan letak kotak terhadap rak.",
      "stem": "",
      "options": [
        "棚[たな]の後[うし]ろに箱[はこ]があります。",
        "棚[たな]の前[まえ]に箱[はこ]があります。",
        "箱[はこ]の前[まえ]に棚[たな]があります。",
        "棚[たな]の中[なか]に箱[はこ]があります。"
      ],
      "answer": 1,
      "feedback": [
        "後[うし]ろ mengarahkan pencarian ke sisi punggung rak. Kotaknya ada di sisi bukaan.",
        "Tepat. Rak menjadi acuan, dan 前[まえ] menunjuk lantai di sisi bukaannya.",
        "Kalimat ini memakai kotak sebagai acuan dan menempatkan rak di depannya. Tugas meminta letak kotak terhadap rak.",
        "中[なか] mengarahkan pencarian ke bagian dalam rak. Kotaknya ada di lantai dekat bukaan."
      ]
    },
    {
      "prompt": "Bukaan rak menghadap ke tengah kamar. Sebuah buku ada di ruang antara punggung rak dan dinding. Ken berjalan dari tengah kamar ke sisi rak. Rak dan buku tetap di tempat semula. Jika acuannya sisi rak, bagaimana posisi buku?",
      "stem": "",
      "options": [
        "Buku kini ada di depan rak.",
        "Buku kini ada di dalam rak.",
        "Buku tetap ada di belakang rak.",
        "Posisi buku baru bisa disebut setelah Ken kembali ke tengah kamar."
      ],
      "answer": 2,
      "feedback": [
        "Sisi depan rak tetap di arah bukaannya. Perpindahan Ken tidak memindahkan buku ke sisi itu.",
        "Buku masih berada di celah antara punggung rak dan dinding. Bagian dalam rak adalah tempat yang berbeda.",
        "Tepat. 後[うし]ろ mengikuti sisi punggung rak dalam situasi ini. Orientasi rak dan letak buku tetap sama.",
        "Ken bisa memakai orientasi rak dari tempat ia berdiri sekarang. Sisi bukaan dan punggung rak sudah jelas."
      ]
    },
    {
      "prompt": "Bukaan rak menghadap ke tengah kamar. Sora meletakkan kunci di lantai pada sisi bukaan. Perbaiki susunan frasa lokasi pada kalimat berikut dengan mempertahankan kunci, rak, dan sisi depan.",
      "stem": "棚[たな]にの前[まえ]鍵[かぎ]があります。",
      "options": [
        "棚[たな]の中[なか]に鍵[かぎ]があります。",
        "棚[たな]にの前[まえ]に鍵[かぎ]があります。",
        "棚[たな]の前[まえ]が鍵[かぎ]にあります。",
        "棚[たな]の前[まえ]に鍵[かぎ]があります。"
      ],
      "answer": 3,
      "feedback": [
        "Susunannya benar untuk bagian dalam rak. Kuncinya ada di lantai pada sisi bukaan, jadi pilih 前[まえ].",
        "に yang pertama memisahkan rak dari の. Satukan 棚[たな]の前[まえ], lalu pakai satu に setelah frasa itu.",
        "が menandai bagian depan rak sebagai benda, dan に menjadikan kunci sebagai lokasi. Susun frasa rak sebagai lokasi dan sebut kuncinya dengan が.",
        "Tepat. 棚[たな]の前[まえ] adalah frasa posisi yang utuh. Tambahkan に setelahnya dan sebut benda dengan 鍵[かぎ]が."
      ]
    },
    {
      "prompt": "Mei akan mengambil kotak dari area masuk rumah, 玄関[げんかん]. Di sana ada rak dengan bukaan menghadap pintu masuk dan punggung menghadap dinding. Baca catatan tentang rak itu. Bagian mana yang perlu Mei periksa untuk menemukan kotak?",
      "stem": "棚[たな]の後[うし]ろに箱[はこ]があります。棚[たな]の前[まえ]にかばんがあります。",
      "options": [
        "Celah antara punggung rak dan dinding.",
        "Lantai di sisi bukaan rak.",
        "Bagian dalam rak.",
        "Di atas rak."
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Kalimat pertama menempatkan kotak di belakang rak, yaitu pada celah di sisi punggung rak.",
        "Sisi bukaan adalah bagian depan rak. Catatan menyebut tas berada pada sisi itu.",
        "Jika kotak ada di bagian dalam rak, catatan bisa memakai 棚[たな]の中[なか]に. Kalimatnya memakai 後[うし]ろ.",
        "上[うえ] akan menunjuk bagian atas rak. Catatan memakai 後[うし]ろ untuk mengarahkan Mei ke sisi punggung."
      ]
    }
  ],
  "goal": "Menyatakan keberadaan benda di depan atau di belakang sebuah acuan yang arahnya jelas.",
  "situation": "Ani mencari tasnya di kamar. Di sana ada rak yang berdiri agak jauh dari dinding. Sisi bukaannya menghadap ke tengah kamar. Rin melihat tas Ani di celah antara punggung rak dan dinding, lalu menunjuk ke celah itu.",
  "formationPattern": "frasa posisi + に + benda + が + あります",
  "formation": {
    "steps": [
      {
        "from": "棚[たな]",
        "to": "棚[たな]の後[うし]ろ",
        "note": "Hubungkan rak dan kata posisi dengan の."
      },
      {
        "from": "棚[たな]の後[うし]ろ",
        "to": "棚[たな]の後[うし]ろにかばんがあります。",
        "note": "Tambahkan に setelah seluruh frasa posisi, lalu sebut benda dengan が dan gunakan あります。"
      }
    ],
    "rows": [
      {
        "base": "棚[たな]",
        "formed": "棚[たな]の前[まえ]",
        "note": "前[まえ] — di sisi bukaan rak yang menghadap ke tengah kamar."
      },
      {
        "base": "棚[たな]",
        "formed": "棚[たな]の後[うし]ろ",
        "note": "後[うし]ろ — di sisi punggung rak yang menghadap ke dinding."
      }
    ],
    "note": "Pertanyaan Ani sudah menyebut tas dan bagian belakang rak. Karena keduanya masih jelas, Rin cukup menjawab はい、あります。"
  },
  "mistakes": [
    {
      "wrong": "棚[たな]の前[まえ]にかばんがあります。",
      "right": "棚[たな]の後[うし]ろにかばんがあります。",
      "reason": "Ucapan pertama sesuai jika tas ada di sisi bukaan. Dalam adegan Ani, tas ada di sisi punggung. Gunakan 後[うし]ろ agar petunjuknya sesuai dengan letak tas.",
      "kind": "context"
    }
  ],
  "summary": [
    "Pilih acuan dan tentukan sisi depannya. Jika bendanya tidak punya sisi depan yang jelas, sepakati patokan atau sebutkan sudut pandang.",
    "Susun acuan + の + 前[まえ] atau 後[うし]ろ. Letakkan に setelah seluruh frasa posisi.",
    "Untuk menyebut benda yang ada di lokasi itu, pakai benda + が + あります."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "棚[たな]の後[うし]ろにかばんがあります。",
      "translation": "Ada tas di belakang rak."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun frasa posisi",
      "pattern": "frasa posisi + に + benda + が + あります",
      "rows": [
        {
          "use": "前[まえ] — di sisi bukaan rak yang menghadap ke tengah kamar.",
          "ja": "棚[たな]の前[まえ]",
          "translation": "di depan rak"
        },
        {
          "use": "後[うし]ろ — di sisi punggung rak yang menghadap ke dinding.",
          "ja": "棚[たな]の後[うし]ろ",
          "translation": "di belakang rak"
        }
      ],
      "note": "Pertanyaan Ani sudah menyebut tas dan bagian belakang rak. Karena keduanya masih jelas, Rin cukup menjawab はい、あります。"
    },
    "examples": {
      "heading": "Menunjukkan letak barang",
      "sentence": {
        "label": "Buku yang disiapkan Hana",
        "ja": "棚[たな]の前[まえ]に本[ほん]があります。",
        "translation": "Ada buku di depan rak."
      },
      "dialogue": {
        "label": "Menanyakan tempat kotak",
        "turns": [
          {
            "ja": "A: 箱[はこ]はどこにありますか。",
            "translation": "A: Kotaknya ada di mana?"
          },
          {
            "ja": "B: 棚[たな]の後[うし]ろにあります。",
            "translation": "B: Ada di belakang rak."
          }
        ],
        "note": "Nao memakai どこにありますか untuk menanyakan tempat. Mei menyebut 棚[たな]の後[うし]ろに untuk menunjuk sisi punggung rak. Kotaknya sudah disebut dalam pertanyaan."
      },
      "reading": {
        "label": "Catatan untuk teman sekamar",
        "ja": "棚[たな]の前[まえ]にかばんがあります。棚[たな]の後[うし]ろに本[ほん]があります。",
        "translation": "Ada tas di depan rak. Ada buku di belakang rak."
      }
    },
    "usage": {
      "heading": "Tentukan sisi dari acuannya",
      "steps": [
        "Tentukan benda yang akan dicari atau ditunjukkan. Jika Ani mencari tas, sebut かばんが agar ia tahu benda yang dimaksud.",
        "Pilih acuan yang mudah dikenali. Untuk rak dalam adegan Ani, gunakan sisi bukaan sebagai depan dan sisi punggung sebagai belakang.",
        "Tentukan letak benda terhadap sisi itu. Bentuk frasa dengan の dan kata posisi yang sesuai, lalu tambahkan に. Selama acuannya tetap sisi rak, perpindahan tempatmu tidak mengubah sisi depan atau belakang rak."
      ],
      "borderlineTitle": "Saat kotak polos tidak punya sisi depan yang jelas",
      "borderline": "Ada kotak polos di tengah kamar. Semua sisinya tampak serupa. Ani melihat dari ambang pintu, dan kuncinya terletak di lantai antara Ani dan kotak. Ani dan Rin menyepakati bahwa sisi kotak yang menghadap pintu adalah sisi depan. Dengan patokan itu, Ani bisa berkata 箱[はこ]の前[まえ]に鍵[かぎ]があります。 Sisi depan kotak baru jelas setelah ada patokan bersama. Jika memakai sudut pandang, sebutkan dari mana benda dilihat agar temanmu memeriksa sisi yang sama."
    },
    "comparison": {
      "heading": "Bukaan rak atau punggung rak",
      "leftLabel": "Sisi depan rak",
      "rightLabel": "Sisi belakang rak",
      "rows": [
        {
          "aspect": "Ucapan Rin",
          "left": "棚[たな]の前[まえ]にかばんがあります。",
          "right": "棚[たな]の後[うし]ろにかばんがあります。"
        },
        {
          "aspect": "Arti",
          "left": "Ada tas di depan rak.",
          "right": "Ada tas di belakang rak."
        },
        {
          "aspect": "Posisi tas",
          "left": "Di lantai dekat sisi bukaan yang menghadap ke tengah kamar.",
          "right": "Di celah antara punggung rak dan dinding."
        }
      ],
      "mistakesHeading": "Sesuaikan petunjuk dengan posisi benda",
      "mistakes": [
        {
          "wrong": "棚[たな]の前[まえ]にかばんがあります。",
          "right": "棚[たな]の後[うし]ろにかばんがあります。",
          "reason": "Ucapan pertama sesuai jika tas ada di sisi bukaan. Dalam adegan Ani, tas ada di sisi punggung. Gunakan 後[うし]ろ agar petunjuknya sesuai dengan letak tas.",
          "label": "Cocokkan petunjuk dengan letak tas",
          "context": "Tas Ani ada di celah antara punggung rak dan dinding.",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan sisi depan acuan, lalu cocokkan letak benda dengan keterangan tertulis."
    },
    "summary": {
      "heading": "Sebut letak terhadap sisi acuan",
      "points": [
        "Pilih acuan dan tentukan sisi depannya. Jika bendanya tidak punya sisi depan yang jelas, sepakati patokan atau sebutkan sudut pandang.",
        "Susun acuan + の + 前[まえ] atau 後[うし]ろ. Letakkan に setelah seluruh frasa posisi.",
        "Untuk menyebut benda yang ada di lokasi itu, pakai benda + が + あります."
      ],
      "production": {
        "heading": "Tulis petunjuk untuk Hana",
        "prompt": "Hana mencari kunci. Bukaan rak menghadap meja. Ada celah antara punggung rak dan dinding. Kunci berada di lantai di celah itu. Gunakan rak sebagai acuan dan tulis satu kalimat sopan untuk membantu Hana menemukan kunci."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**棚[たな]の後[うし]ろに** menunjuk ruang di sisi punggung rak. **かばんが** menyebut tas sebagai benda yang ada di sana. **あります** menyatakan bahwa tas itu ada di lokasi tersebut.",
        "conclusion": "Rin memberi Ani petunjuk untuk memeriksa celah antara rak dan dinding.",
        "note": {
          "heading": "Sisi mana yang disebut belakang?",
          "body": "Bukaan rak menghadap ke tengah kamar, sehingga punggung rak ada di sisi sebaliknya. Dalam adegan ini, 後[うし]ろ mengikuti sisi belakang rak, dan に menandai seluruh posisi itu sebagai lokasi."
        }
      },
      "formation": {
        "intro": "Pola frasanya adalah N acuan + の + 前[まえ] / 後[うし]ろ. N adalah nomina yang menjadi acuan. Di sini, 棚[たな] menjadi patokan. Dalam dialog, Ani memastikan letak tasnya.",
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
            "棚[たな]の後[うし]ろに",
            "かばんが",
            "あります。"
          ],
          "translation": "Ada tas di belakang rak."
        },
        "rowsHeading": "Dua sisi pada rak yang sama",
        "typeNote": "Tentukan sisi depan rak dari arah bukaannya. Pilih 前[まえ] untuk ruang di sisi bukaan dan 後[うし]ろ untuk ruang di sisi punggung. Letakkan に setelah seluruh frasa posisi, seperti 棚[たな]の後[うし]ろに.",
        "questionHeading": "Memastikan letak tas",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: 棚[たな]の後[うし]ろにかばんがありますか。",
            "translation": "A: Ada tas di belakang rak?"
          },
          {
            "label": "Rin",
            "ja": "B: はい、あります。",
            "translation": "B: Ya, ada."
          }
        ],
        "noteHeading": "Jawaban singkat saat benda dan letaknya sudah jelas"
      },
      "examples": {
        "intro": "Perhatikan sisi rak yang perlu diperiksa pada tiap situasi.",
        "sentenceContext": "Hana menyiapkan buku untuk temannya. Ia menaruhnya di bangku rendah yang berada tepat di sisi bukaan rak. Hana menyebut letak buku agar mudah ditemukan.",
        "dialogueContext": "Nao (A) mencari kotak penyimpanan di dekat area masuk rumah. Mei (B) melihatnya di ruang antara punggung rak dan dinding. Bukaan rak menghadap ke area masuk.",
        "readingContext": "Yui mencatat letak dua barang untuk teman sekamarnya. Di kamar itu, bukaan rak menghadap ke tengah ruangan dan masih ada ruang antara punggung rak dan dinding.",
        "sentenceNote": "棚[たな]の前[まえ]に menunjuk area di sisi bukaan rak, tempat bangku itu berada. 本[ほん]が menyebut buku sebagai benda yang perlu diambil.",
        "readingNote": "Rak menjadi acuan untuk kedua barang. Untuk menemukan tas, periksa sisi bukaan. Untuk menemukan buku, periksa sisi punggung."
      },
      "usage": {
        "intro": "Bayangkan temanmu mengikuti petunjukmu untuk menemukan barang.",
        "titles": [
          "Kenali benda yang dicari",
          "Pilih acuan dan tentukan sisi depannya",
          "Sebut posisi benda terhadap acuan"
        ],
        "examplesHeading": "Benda dan arah acuannya",
        "examples": [
          {
            "label": "Tempat di depan stasiun",
            "ja": "駅[えき]の前[まえ]にカフェがあります。",
            "translation": "Di depan stasiun ada kafe."
          },
          {
            "label": "Tempat di belakang gedung",
            "ja": "学校[がっこう]の後[うし]ろに公園[こうえん]があります。",
            "translation": "Di belakang sekolah ada taman."
          }
        ]
      },
      "comparison": {
        "intro": "Bayangkan tas dipindahkan dari satu sisi rak ke sisi lainnya. Arah rak tetap sama. Kata posisi berubah mengikuti letak tas terhadap rak.",
        "closingHeading": "Tempat dan waktu dengan 前[まえ]に",
        "closing": "棚[たな]の前[まえ]に berarti “di depan rak” dan menjawab pertanyaan tempat. 旅行[りょこう]の前[まえ]に berarti “sebelum bepergian” dan menjawab pertanyaan waktu, misalnya kapan Ani membeli tiket."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G090-Q4",
            "heading": "Kotak di sisi bukaan rak"
          },
          {
            "questionId": "G090-Q5",
            "heading": "Saat posisi pengamat berpindah"
          },
          {
            "questionId": "G090-Q6",
            "heading": "Lengkapi frasa sebelum に"
          },
          {
            "questionId": "G090-Q7",
            "heading": "Baca catatan di area masuk"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "棚[たな]",
            "translation": "rak"
          },
          {
            "ja": "鍵[かぎ]",
            "translation": "kunci"
          }
        ],
        "rubric": [
          "Frasa dimulai dengan rak sebagai acuan, lalu の dan kata untuk sisi punggung.",
          "に muncul setelah seluruh frasa posisi.",
          "Kunci disebut dengan が sebagai benda yang ada di lokasi itu. Kalimat diakhiri dengan あります。",
          "Kana diterima untuk kanji yang belum kamu pelajari."
        ],
        "writingHint": "Mulai dengan rak sebagai acuan. Pilih kata posisi dari sisi rak tempat kunci berada."
      }
    }
  }
};
