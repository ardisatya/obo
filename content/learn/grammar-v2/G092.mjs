export default {
  "id": "G092",
  "heading": "Menyebut letak di sebelah atau di dekat",
  "definition": "N + の + 隣[となり] menunjukkan letak tepat di sebelah acuan. N + の + 近[ちか]く menunjukkan area dekat acuan.",
  "indonesianContrast": "Dalam bahasa Indonesia, “dekat stasiun” memberi gambaran jarak. Kalau yang dimaksud “tepat di sebelah stasiun”, gunakan 駅[えき]の隣[となり] agar hubungan kedua tempat lebih jelas.",
  "situation": "Temanmu akan datang ke rumahmu. Stasiun mudah ia kenali, dan rumahmu ada di kawasan dekat stasiun. Ada beberapa bangunan di antara keduanya.",
  "meaning": "駅[えき]の近[ちか]く menunjuk kawasan dekat stasiun. の menghubungkan stasiun dengan area di sekitarnya, lalu に menandai seluruh frasa itu sebagai lokasi rumah.\n\nJika rumah berada tepat di sebelah stasiun, 駅[えき]の隣[となり] memberi informasi tambahan tentang posisinya. Kata 近[ちか]く sendiri masih bisa dipakai untuk lokasi yang bersebelahan.",
  "visual": {
    "kind": "frame",
    "caption": "Stasiun menjadi acuan untuk memberi gambaran lokasi rumah.",
    "items": [
      {
        "label": "Tempat yang dijelaskan",
        "form": "私[わたし]の家[いえ]は",
        "description": "Pembicara menyebut rumahnya."
      },
      {
        "label": "Lokasi relatif",
        "form": "駅[えき]の近[ちか]くに",
        "description": "Rumah itu berada di area dekat stasiun."
      },
      {
        "label": "Keberadaan tempat",
        "form": "あります。",
        "description": "Predikat ini menyatakan keberadaan rumah di lokasi itu."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pilih tempat yang mudah dikenali sebagai acuan dan sebutkan sebelum の.",
      "Pakai 隣[となり] untuk menyebut tempat yang tepat bersebelahan. Pakai 近[ちか]く jika yang ingin kamu sampaikan adalah jaraknya yang dekat.",
      "Tambahkan に setelah frasa lokasi. Pakai あります untuk benda atau tempat dan います untuk orang atau hewan."
    ],
    "borderline": {
      "situation": "Toko berada tepat di sebelah sekolah. Temanmu awalnya hanya ingin tahu apakah toko itu jauh, lalu bertanya bangunan mana yang perlu ia cari.",
      "choice": "学校[がっこう]の近[ちか]く menyampaikan bahwa toko itu dekat. 学校[がっこう]の隣[となり] memberi petunjuk yang lebih spesifik ketika ia mencarinya.",
      "reason": "Tempat yang bersebelahan juga dekat. Pilih seberapa rinci petunjuknya sesuai kebutuhan temanmu."
    }
  },
  "comparison": {
    "title": "Tepat di sebelah atau di sekitar acuan",
    "leftLabel": "隣[となり]",
    "rightLabel": "近[ちか]く",
    "rows": [
      {
        "aspect": "Lokasi rumah",
        "left": "私[わたし]の家[いえ]は駅[えき]の隣[となり]にあります。",
        "right": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。"
      },
      {
        "aspect": "Informasi yang didapat",
        "left": "Rumah tepat di sebelah stasiun.",
        "right": "Rumah berada di kawasan dekat stasiun. Letak persisnya belum diketahui."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Kamu menjelaskan susunan ruangan di rumah. Dapur dan ruang keluarga berdampingan.",
      "ja": "台所[だいどころ]は居間[いま]の隣[となり]にあります。",
      "translation": "Dapur ada tepat di sebelah ruang keluarga.",
      "note": "居間[いま] menjadi acuan. 隣[となり] menyatakan bahwa kedua ruangan bersebelahan."
    },
    {
      "kind": "dialogue",
      "context": "Hana melihat kucing yang dicari temannya di lantai dekat tempat tidur.",
      "ja": "A: 猫[ねこ]はどこにいますか。\nB: ベッドの近[ちか]くにいます。",
      "translation": "A: Kucingnya ada di mana?\nB: Ada di dekat tempat tidur.",
      "note": "ベッドの近[ちか]く menunjuk area dekat tempat tidur. Jawaban memakai います karena yang dicari adalah kucing."
    },
    {
      "kind": "reading",
      "context": "Sebuah catatan mengenalkan lingkungan sekitar rumah kepada teman yang berkunjung.",
      "ja": "家[いえ]の近[ちか]くに公園[こうえん]があります。公園[こうえん]の隣[となり]に店[みせ]があります。",
      "translation": "Ada taman di dekat rumah. Ada toko tepat di sebelah taman.",
      "note": "Rumah menjadi acuan untuk taman. Pada kalimat kedua, taman menjadi acuan untuk toko."
    }
  ],
  "mistakes": [
    {
      "wrong": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くをあります。",
      "right": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。",
      "reason": "Gunakan に setelah 駅[えき]の近[ちか]く untuk menandai lokasi rumah.",
      "kind": "form"
    }
  ],
  "summary": [
    "隣[となり] menyatakan letak tepat di sebelah acuan. 近[ちか]く menyatakan jarak dekat.",
    "Susun acuan + の + kata posisi, lalu tandai lokasi dengan に.",
    "Sebutkan acuan yang bisa dikenali lawan bicara."
  ],
  "production": {
    "prompt": "Seorang teman mencari minimarket. Minimarket ada tepat di sebelah sekolah. Tulis satu kalimat sopan yang memberi petunjuk itu dengan sekolah sebagai acuan.",
    "given": [
      "コンビニ — minimarket",
      "学校[がっこう] — sekolah"
    ],
    "rubric": [
      "Sebut minimarket sebagai tempat yang dicari dan sekolah sebagai acuan sebelum の.",
      "Pilih kata posisi yang menyatakan bersebelahan, lalu tandai seluruh frasa dengan に.",
      "Gunakan あります untuk menyatakan keberadaan minimarket."
    ],
    "sample": "コンビニは学校[がっこう]の隣[となり]にあります。",
    "translation": "Minimarket ada tepat di sebelah sekolah.",
    "note": "学校[がっこう]の隣[となり]に memberi petunjuk yang spesifik karena minimarket bersebelahan dengan sekolah."
  },
  "questions": [
    {
      "prompt": "Dapur dan ruang keluarga adalah dua ruangan yang berdampingan. Lengkapi kalimat dengan kata yang secara khusus menyatakan “tepat di sebelah”.",
      "stem": "台所[だいどころ]は居間[いま]の（　）にあります。",
      "options": [
        "中[なか]",
        "上[うえ]",
        "隣[となり]",
        "近[ちか]く"
      ],
      "answer": 2,
      "feedback": [
        "中[なか] menempatkan dapur di dalam ruang keluarga.",
        "上[うえ] menempatkan dapur di atas ruang keluarga.",
        "Tepat. 隣[となり] secara khusus menyatakan bahwa kedua ruangan bersebelahan.",
        "近[ちか]く menyatakan jarak dekat. Hubungan bersebelahan masih mungkin, tetapi kata itu tidak menyatakannya secara khusus."
      ]
    },
    {
      "prompt": "Temanmu menyebut lokasi rumahnya. Informasi apa yang bisa kamu simpulkan dari kalimatnya?",
      "stem": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。",
      "options": [
        "Rumah dekat stasiun, dan posisi persisnya belum diketahui.",
        "Rumah pasti tepat di sebelah stasiun.",
        "Rumah pasti berada di depan stasiun.",
        "Rumah berada di dalam stasiun."
      ],
      "answer": 0,
      "feedback": [
        "Tepat. 駅[えき]の近[ちか]く memberi gambaran jarak tanpa menentukan posisi persis rumah.",
        "Posisi bersebelahan mungkin saja, tetapi 近[ちか]く hanya memastikan jarak dekat.",
        "近[ちか]く tidak menentukan sisi depan stasiun.",
        "Untuk menyatakan bagian dalam stasiun, diperlukan kata posisi seperti 中[なか]."
      ]
    },
    {
      "prompt": "Rumahmu dekat stasiun. Perbaiki penanda lokasi pada kalimat ini sambil mempertahankan maknanya.",
      "stem": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くをあります。",
      "options": [
        "私[わたし]の家[いえ]は駅[えき]の近[ちか]くがあります。",
        "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。",
        "私[わたし]の家[いえ]は駅[えき]を近[ちか]くにあります。",
        "私[わたし]の家[いえ]は駅[えき]の中[なか]にあります。"
      ],
      "answer": 1,
      "feedback": [
        "が memperlakukan area dekat stasiun sebagai hal yang ada. Kalimat ini perlu menandai area itu sebagai lokasi rumah.",
        "Tepat. に mengikuti seluruh frasa 駅[えき]の近[ちか]く untuk menandai letak rumah.",
        "を antara stasiun dan kata posisi perlu diganti dengan の agar terbentuk satu frasa lokasi.",
        "中[なか] mengubah faktanya menjadi lokasi di dalam stasiun."
      ]
    },
    {
      "prompt": "Baca catatan ini. Tempat mana yang disebut tepat di sebelah minimarket?",
      "stem": "駅[えき]の近[ちか]くにコンビニがあります。コンビニの隣[となり]に銀行[ぎんこう]があります。",
      "options": [
        "Stasiun.",
        "Sekolah.",
        "Rumah.",
        "Bank."
      ],
      "answer": 3,
      "feedback": [
        "Kalimat pertama menyatakan jarak antara minimarket dan stasiun melalui 近[ちか]く. Hubungan bersebelahan tidak disebut.",
        "Sekolah tidak muncul dalam kalimat yang memakai コンビニの隣[となり].",
        "Catatan menyebut stasiun, minimarket, dan bank. Tidak ada petunjuk tentang rumah.",
        "Tepat. コンビニの隣[となり]に銀行[ぎんこう]があります menempatkan bank tepat di sebelah minimarket."
      ]
    }
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。",
      "translation": "Rumah saya ada di dekat stasiun."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Rangkai acuan dengan kata letak",
      "pattern": "N acuan + の + 隣[となり]／近[ちか]く + に",
      "rows": [
        {
          "use": "Bersebelahan",
          "ja": "駅[えき]の隣[となり]に",
          "translation": "tepat di sebelah stasiun"
        },
        {
          "use": "Jarak dekat",
          "ja": "駅[えき]の近[ちか]くに",
          "translation": "di dekat stasiun"
        }
      ],
      "note": "に menandai tempat keberadaan. Jika rumahnya sudah disebut di pertanyaan, jawaban bisa dimulai dari frasa lokasinya."
    },
    "examples": {
      "heading": "Petunjuk di rumah dan di lingkungan sekitar",
      "sentence": {
        "label": "Letak dapur",
        "ja": "台所[だいどころ]は居間[いま]の隣[となり]にあります。",
        "translation": "Dapur ada tepat di sebelah ruang keluarga."
      },
      "dialogue": {
        "label": "Mencari kucing",
        "turns": [
          {
            "ja": "A: 猫[ねこ]はどこにいますか。",
            "translation": "A: Kucingnya ada di mana?"
          },
          {
            "ja": "B: ベッドの近[ちか]くにいます。",
            "translation": "B: Ada di dekat tempat tidur."
          }
        ],
        "note": "ベッドの近[ちか]く menunjuk area dekat tempat tidur. Jawaban memakai います karena yang dicari adalah kucing."
      },
      "reading": {
        "label": "Catatan sekitar rumah",
        "ja": "家[いえ]の近[ちか]くに公園[こうえん]があります。公園[こうえん]の隣[となり]に店[みせ]があります。",
        "translation": "Ada taman di dekat rumah. Ada toko tepat di sebelah taman."
      }
    },
    "usage": {
      "heading": "Pilih seberapa rinci petunjuknya",
      "steps": [
        "Pilih tempat yang mudah dikenali sebagai acuan dan sebutkan sebelum の.",
        "Pakai 隣[となり] untuk menyebut tempat yang tepat bersebelahan. Pakai 近[ちか]く jika yang ingin kamu sampaikan adalah jaraknya yang dekat.",
        "Tambahkan に setelah frasa lokasi. Pakai あります untuk benda atau tempat dan います untuk orang atau hewan."
      ],
      "borderlineTitle": "Tempat yang bersebelahan juga dekat",
      "borderline": "Toko berada tepat di sebelah sekolah. Temanmu awalnya hanya ingin tahu apakah toko itu jauh, lalu bertanya bangunan mana yang perlu ia cari. 学校[がっこう]の近[ちか]く menyampaikan bahwa toko itu dekat. 学校[がっこう]の隣[となり] memberi petunjuk yang lebih spesifik ketika ia mencarinya. Tempat yang bersebelahan juga dekat. Pilih seberapa rinci petunjuknya sesuai kebutuhan temanmu."
    },
    "comparison": {
      "heading": "Tepat di sebelah atau di sekitar acuan",
      "leftLabel": "隣[となり]",
      "rightLabel": "近[ちか]く",
      "rows": [
        {
          "aspect": "Lokasi rumah",
          "left": "私[わたし]の家[いえ]は駅[えき]の隣[となり]にあります。",
          "right": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。"
        },
        {
          "aspect": "Informasi yang didapat",
          "left": "Rumah tepat di sebelah stasiun.",
          "right": "Rumah berada di kawasan dekat stasiun. Letak persisnya belum diketahui."
        }
      ],
      "mistakesHeading": "Penanda lokasi sebelum あります",
      "mistakes": [
        {
          "wrong": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くをあります。",
          "right": "私[わたし]の家[いえ]は駅[えき]の近[ちか]くにあります。",
          "reason": "Gunakan に setelah 駅[えき]の近[ちか]く untuk menandai lokasi rumah.",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan acuan dan jenis hubungan lokasi yang diminta."
    },
    "summary": {
      "heading": "Mengulang petunjuk sebelah dan dekat",
      "points": [
        "隣[となり] menyatakan letak tepat di sebelah acuan. 近[ちか]く menyatakan jarak dekat.",
        "Susun acuan + の + kata posisi, lalu tandai lokasi dengan に.",
        "Sebutkan acuan yang bisa dikenali lawan bicara."
      ],
      "production": {
        "heading": "Tulis letak minimarket",
        "prompt": "Seorang teman mencari minimarket. Minimarket ada tepat di sebelah sekolah. Tulis satu kalimat sopan yang memberi petunjuk itu dengan sekolah sebagai acuan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**私[わたし]の家[いえ]は** menyebut rumahmu. **駅[えき]の近[ちか]くに** memberi kawasan tempat rumah itu berada, lalu **あります** menyatakan keberadaannya.",
        "conclusion": "Temanmu bisa mulai mencari di sekitar stasiun.",
        "note": {
          "heading": "Seberapa rinci petunjuknya?",
          "body": "近[ちか]く menyampaikan jarak dekat. 隣[となり] memberi petunjuk lebih rinci ketika dua tempat tepat bersebelahan."
        }
      },
      "formation": {
        "intro": "N adalah nomina yang dijadikan acuan. Dalam contoh ini, acuannya stasiun.",
        "parts": [
          {
            "form": "tempat + は",
            "label": "Tempat yang dijelaskan"
          },
          {
            "form": "N acuan + の + 隣[となり]／近[ちか]く + に",
            "label": "Lokasi relatif"
          },
          {
            "form": "あります",
            "label": "Predikat keberadaan"
          }
        ],
        "worked": {
          "parts": [
            "私[わたし]の家[いえ]は",
            "駅[えき]の近[ちか]くに",
            "あります。"
          ],
          "translation": "Rumah saya ada di dekat stasiun."
        },
        "rowsHeading": "Dua frasa dengan stasiun sebagai acuan",
        "typeNote": "の menyatukan nomina acuan dengan kata letak. に muncul setelah kedua unsur itu membentuk satu frasa.",
        "questionHeading": "Menanyakan letak rumah",
        "noteHeading": "Acuan dalam jawaban",
        "turns": [
          {
            "label": "A",
            "ja": "家[いえ]はどこにありますか。",
            "translation": "Rumahmu ada di mana?"
          },
          {
            "label": "B",
            "ja": "駅[えき]の近[ちか]くにあります。",
            "translation": "Ada di dekat stasiun."
          }
        ]
      },
      "examples": {
        "intro": "Perhatikan informasi yang diberikan setiap kata letak.",
        "sentenceContext": "Kamu menjelaskan susunan ruangan di rumah. Dapur dan ruang keluarga berdampingan.",
        "dialogueContext": "Hana melihat kucing yang dicari temannya di lantai dekat tempat tidur.",
        "readingContext": "Sebuah catatan mengenalkan lingkungan sekitar rumah kepada teman yang berkunjung.",
        "sentenceNote": "居間[いま] menjadi acuan. 隣[となり] menyatakan bahwa kedua ruangan bersebelahan.",
        "readingNote": "Rumah menjadi acuan untuk taman. Pada kalimat kedua, taman menjadi acuan untuk toko."
      },
      "usage": {
        "intro": "Bayangkan temanmu akan mengikuti petunjukmu. Tentukan rincian yang ia perlukan.",
        "titles": [
          "Pilih acuan",
          "Pilih kata letak",
          "Lengkapi kalimat"
        ],
        "examplesHeading": "Contoh petunjuk",
        "examples": [
          {
            "label": "Bangunan bersebelahan langsung",
            "ja": "郵便局[ゆうびんきょく]の隣[となり]に銀行[ぎんこう]があります。",
            "translation": "Di sebelah kantor pos ada bank."
          },
          {
            "label": "Lokasi di sekitar taman",
            "ja": "公園[こうえん]の近[ちか]くにパン屋[や]があります。",
            "translation": "Di dekat taman ada toko roti."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua kalimat menunjukkan rumah dengan stasiun sebagai acuan. Perhatikan rincian letak yang ditambahkan oleh 隣[となり]."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G092-Q4",
            "heading": "Dapur dan ruang keluarga"
          },
          {
            "questionId": "G092-Q5",
            "heading": "Informasi letak rumah"
          },
          {
            "questionId": "G092-Q6",
            "heading": "Perbaiki penanda lokasi"
          },
          {
            "questionId": "G092-Q7",
            "heading": "Baca catatan lingkungan"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "コンビニ",
            "translation": "minimarket"
          },
          {
            "ja": "学校[がっこう]",
            "translation": "sekolah"
          }
        ],
        "rubric": [
          "Sebut minimarket sebagai tempat yang dicari dan sekolah sebagai acuan sebelum の.",
          "Pilih kata posisi yang menyatakan bersebelahan, lalu tandai seluruh frasa dengan に.",
          "Gunakan あります untuk menyatakan keberadaan minimarket."
        ],
        "writingHint": "Sebut minimarket lebih dulu. Kemudian sebut sekolah dan hubungan letak yang diberikan dalam soal."
      }
    }
  }
};
