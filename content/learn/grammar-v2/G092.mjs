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
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa kedai kopi berada tepat di sebelah bank.",
      "stem": "",
      "starOrder": {
        "before": "喫茶店[きっさてん]は",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        0,
        2,
        3
      ],
      "options": [
        "の",
        "銀行[ぎんこう]",
        "隣[となり]",
        "にあります"
      ],
      "answer": 2,
      "feedback": [
        "の menghubungkan 銀行[ぎんこう] dengan 隣[となり] di slot kedua.",
        "銀行[ぎんこう] menjadi bangunan acuan di slot pertama.",
        "Tepat. Urutannya 喫茶店[きっさてん]は銀行[ぎんこう]の隣[となり]にあります。",
        "にあります menutup pernyataan lokasi di slot terakhir."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Sampaikan bahwa taman berada di area sekitar dekat sekolah (tidak harus persis berdempetan).",
      "stem": "",
      "explanation": "Gunakan 学校[がっこう] + の + 近[ちか]く untuk menyatakan “di dekat sekolah”.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "公園[こうえん]は",
            "after": "にあります。"
          }
        ],
        "cues": [
          "di dekat sekolah (学校[がっこう])"
        ],
        "accepted": [
          [
            "学校[がっこう]の近[ちか]く"
          ],
          [
            "がっこうのちかく"
          ]
        ],
        "sample": "公園[こうえん]は学校[がっこう]の近[ちか]くにあります。",
        "traps": [
          {
            "patterns": [
              "学校[がっこう]の隣[となり]",
              "がっこうのとなり"
            ],
            "feedback": "隣[となり] berarti “persis di sebelah”. Untuk area sekitar “dekat”, gunakan 学校[がっこう]の近[ちか]く."
          },
          {
            "patterns": [
              "学校[がっこう]近[ちか]く",
              "がっこうちかく"
            ],
            "feedback": "Sisipkan partikel の antara 学校[がっこう] dan 近[ちか]く: 学校[がっこう]の近[ちか]く."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Seseorang menanyakan letak kamar Ken. Jelaskan bahwa kamar Ken berada tepat di sebelah kamarmu.",
      "stem": "",
      "explanation": "Gunakan の隣[となり] setelah わたしの部屋[へや] untuk menyatakan “tepat di sebelah”.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ケンさんの部屋[へや]はどこですか。"
          }
        ],
        "template": [
          {
            "before": "わたしの部屋[へや]",
            "after": "です。"
          }
        ],
        "cues": [
          "tepat di sebelah (kamar saya)"
        ],
        "accepted": [
          [
            "の隣[となり]"
          ],
          [
            "のとなり"
          ]
        ],
        "sample": "わたしの部屋[へや]の隣[となり]です。",
        "traps": [
          {
            "patterns": [
              "隣[となり]",
              "となり"
            ],
            "feedback": "Tambahkan partikel の setelah 部屋[へや]: の隣[となり]."
          },
          {
            "patterns": [
              "の近[ちか]く",
              "のちかく"
            ],
            "feedback": "近[ちか]く berarti “dekat secara umum”. Untuk dua kamar berdampingan, gunakan の隣[となり]."
          }
        ]
      }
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
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G092-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G092-Q8",
            "heading": "Jawab dialog secara alami"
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
