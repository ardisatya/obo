export default {
  "id": "G009",
  "heading": "Menanyakan benda yang mana",
  "definition": "Di atas meja kelas ada tiga buku catatan. A tahu salah satunya milik Mika, tetapi belum tahu yang mana. B tahu buku catatan mana yang milik Mika.",
  "indonesianContrast": "“Yang mana?” membantu mencari satu benda dalam sekumpulan pilihan. “Apa ini?” menanyakan jenis benda yang sudah ditunjuk.",
  "goal": "Menanyakan dengan sopan benda mana yang dimaksud dan memahami jawaban yang mengidentifikasinya.",
  "situation": "Di atas meja kelas ada tiga buku catatan. A tahu salah satunya milik Mika, tetapi belum tahu yang mana. B tahu buku catatan mana yang milik Mika.",
  "meaning": "Di atas meja kelas ada tiga buku catatan. A tahu salah satunya milik Mika, tetapi belum tahu yang mana. B tahu buku catatan mana yang milik Mika.\n\nミカさんのノートはどれですか。\nBuku catatan Mika yang mana?\n\nA sudah tahu bahwa targetnya buku catatan milik Mika. どれ meminta B mengidentifikasi satu benda yang sesuai dari pilihan yang dipahami bersama. Pilihannya bisa terlihat atau sudah diketahui dari percakapan. Jika satu benda sudah ditunjuk dan yang belum diketahui adalah jenisnya, pakai これは何[なん]ですか。",
  "visual": {
    "kind": "position",
    "caption": "Dari beberapa buku catatan, cari milik Mika.",
    "items": [
      {
        "label": "Memilih dari beberapa benda",
        "form": "どれ",
        "description": "Menanyakan satu benda yang sesuai dengan keterangan, misalnya buku catatan milik Mika."
      },
      {
        "label": "Mengenali jenis benda yang ditunjuk",
        "form": "何[なん]",
        "description": "Menanyakan benda apa yang sudah ditunjuk, seperti pada これは何[なん]ですか。"
      }
    ]
  },
  "meaningPage": {
    "layout": "demonstratives",
    "example": {
      "ja": "ミカさんのノートはどれですか。",
      "translation": "Buku catatan Mika yang mana?"
    }
  },
  "formationPattern": "N + は + どれ + です + か",
  "formation": {
    "steps": [
      {
        "from": "N",
        "to": "ミカさんのノート",
        "note": "Isi dengan kata atau frasa yang menyebut benda yang dicari."
      },
      {
        "from": "は",
        "to": "は",
        "note": "Tandai topik."
      },
      {
        "from": "どれ",
        "to": "どれ",
        "note": "Tanyakan benda mana."
      },
      {
        "from": "です",
        "to": "です",
        "note": "Pakai bentuk sopan."
      },
      {
        "from": "か",
        "to": "か。",
        "note": "Tandai akhir pertanyaan."
      }
    ],
    "rows": [
      {
        "base": "ユイさんのペン",
        "formed": "ユイさんのペンはどれですか。",
        "note": "Pulpen Yui yang mana?"
      },
      {
        "base": "先生[せんせい]の本[ほん]",
        "formed": "先生[せんせい]の本[ほん]はどれですか。",
        "note": "Buku guru yang mana?"
      }
    ],
    "note": "N adalah kata atau frasa nomina. Slot contoh terisi ミカさんのノート, は, どれ, です, dan か. Kalimat utuhnya ミカさんのノートはどれですか。"
  },
  "mistakes": [
    {
      "wrong": "先生[せんせい]の本[ほん]はですどれか。",
      "right": "先生[せんせい]の本[ほん]はどれですか。",
      "reason": "Untuk menanyakan buku guru yang mana, letakkan どれ setelah topik dan tutup dengan ですか。",
      "kind": "form"
    }
  ],
  "examples": [
    {
      "kind": "sentence",
      "context": "Tiga buku di meja pengembalian berlabel pemilik. A tahu ada satu buku milik guru. B sudah memeriksa labelnya.",
      "ja": "先生[せんせい]の本[ほん]はどれですか。",
      "translation": "Buku guru yang mana?",
      "note": "先生[せんせい]の本[ほん] memberi kriteria yang bisa dipakai B saat memeriksa label pemilik. A meminta B mengidentifikasi satu buku."
    },
    {
      "kind": "dialogue",
      "context": "Ada tiga buku catatan. Satu di depan A, satu di depan B, dan satu di meja belakang yang jauh dari keduanya. B tahu buku catatan Rina ada di meja belakang. A menunjuk buku catatan di depannya.",
      "ja": "A: リナさんのノートはこれですか。\nB: いいえ。\nA: どれですか。\nB: あれです。",
      "translation": "A: Buku catatan Rina yang ini?\nB: Bukan.\nA: Yang mana?\nB: Yang itu.",
      "note": "A memakai どれですか karena buku catatan Rina sudah disebut. あれ menunjuk buku catatan di meja belakang, jauh dari A dan B."
    },
    {
      "kind": "reading",
      "context": "A dan B melihat tiga benda di kelas. Buku catatan ada di dekat A, buku bacaan di dekat B, dan kamus Mika jauh dari keduanya. A mengucapkan dua kalimat pertama. B menjawab dengan kalimat terakhir.",
      "ja": "それは本[ほん]です。ミカさんの辞書[じしょ]はどれですか。あれです。",
      "translation": "Itu buku. Kamus Mika yang mana? Yang itu.",
      "note": "それ merujuk pada buku di sisi lawan bicara A. Jawaban あれです。 menunjukkan kamus yang letaknya jauh dari kedua orang itu."
    }
  ],
  "decisions": {
    "steps": [
      "Kenali pilihan bersama. Pastikan lawan bicara tahu benda mana saja yang perlu dipertimbangkan.",
      "Perjelas targetnya. Jika masih bisa tertukar, sebutkan jenis, pemilik, atau keterangan lain yang membantu.",
      "Pilih bentuk singkat saat target sudah jelas. Setelah kedua orang membicarakan benda yang sama, どれですか。 sudah cukup."
    ],
    "borderline": {
      "situation": "Buku catatan siapa yang sedang dibahas?",
      "choice": "Jika A baru saja menyebut buku catatan Mika dan B tahu pilihan yang dimaksud, A cukup bertanya どれですか。 Jika beberapa orang membahas buku catatan milik orang yang berbeda, gunakan ミカさんのノートはどれですか。 Kedua bentuk gramatikal. Menyebut Mika kembali membantu B mengenali target.",
      "reason": "Pilih bentuk singkat saat target sudah jelas. Setelah kedua orang membicarakan benda yang sama, どれですか。 sudah cukup."
    }
  },
  "comparison": {
    "title": "Yang mana atau apa ini?",
    "leftLabel": "Nはどれですか。",
    "rightLabel": "これは何[なん]ですか。",
    "rows": [
      {
        "aspect": "Adegan di kelas",
        "left": "Ada tiga kamus di meja. Satu milik guru dan dua milik murid. A tahu salah satunya milik guru, tetapi belum tahu yang mana.",
        "right": "A menunjuk sebuah benda di depannya. A belum tahu benda apa itu."
      },
      {
        "aspect": "Pertanyaan",
        "left": "先生[せんせい]の辞書[じしょ]はどれですか。",
        "right": "これは何[なん]ですか。"
      },
      {
        "aspect": "Arti",
        "left": "Kamus guru yang mana?",
        "right": "Ini apa?"
      },
      {
        "aspect": "Yang ingin diketahui",
        "left": "Kamus mana yang milik guru.",
        "right": "Jenis benda yang sudah ditunjuk. B bisa menjawab 辞書[じしょ]です。 jika benda itu kamus."
      }
    ]
  },
  "summary": [
    "どれ meminta lawan bicara mengidentifikasi satu benda dari pilihan yang dipahami bersama.",
    "Pakai Nはどれですか。 saat target perlu disebutkan. Pakai どれですか。 saat target sudah jelas dari percakapan.",
    "Contoh pengingat — ミカさんのノートはどれですか。 Artinya “Buku catatan Mika yang mana?”"
  ],
  "production": {
    "prompt": "Di kelas ada tiga buku catatan. Satu di dekat A, satu di dekat B, dan satu jauh dari keduanya. A tahu salah satunya milik Sora. B tahu buku catatan Sora ada di dekat B. Tulis satu pertanyaan sopan sebagai A dan satu jawaban sebagai B yang mengidentifikasi buku catatan Sora. ノート berarti buku catatan. Periksa apakah target dan posisi buku catatan jelas dari tanya–jawabmu.",
    "given": [
      "ノート berarti buku catatan.",
      "ソラさん adalah nama pemilik yang dicari."
    ],
    "rubric": [
      "A memakai どれ dan menyebut buku catatan Sora.",
      "B mengidentifikasi buku catatan di dekat B dari sudut pandang B."
    ],
    "sample": "A: ソラさんのノートはどれですか。\nB: これです。",
    "translation": "A: Buku catatan Sora yang mana?\nB: Yang ini.",
    "note": "これ sesuai dengan posisi buku catatan di dekat B, orang yang menjawab."
  },
  "questions": [
    {
      "prompt": "Ada tiga pulpen di kelas. Pulpen hitam dan merah ada di meja depan. Pulpen biru ada di meja belakang, jauh dari kamu dan temanmu. Kamu tahu satu pulpen milik guru, tetapi belum tahu yang mana. Lengkapi pertanyaan terbuka yang meminta temanmu menunjukkan pulpen milik guru.",
      "stem": "先生[せんせい]のペンは＿＿ですか。",
      "options": [
        "何[なん]",
        "どれ",
        "あれ",
        "ペン"
      ],
      "answer": 1,
      "feedback": [
        "何[なん] menanyakan benda apa yang dimaksud. Jenis bendanya sudah diketahui, yaitu pulpen.",
        "どれ meminta temanmu mengidentifikasi satu pulpen dari tiga pilihan yang sudah kalian ketahui.",
        "あれ akan meminta konfirmasi tentang pulpen di meja belakang. Kamu ingin temanmu menunjukkan pulpen yang tepat tanpa menebak lebih dulu.",
        "ペン mengulang jenis benda yang sudah disebut, sehingga pertanyaannya tidak membantu menemukan pulpen guru."
      ]
    },
    {
      "prompt": "Di meja ada dua buku catatan dan satu benda lain. Kamu dan temanmu tahu bahwa salah satu buku catatan itu milik Mika. Kamu menunjuk benda lain di depanmu karena belum tahu benda apa itu. Pertanyaan apa yang meminta temanmu menyebutkan jenisnya tanpa mengajukan tebakan?",
      "stem": "",
      "options": [
        "ミカさんのノートはどれですか。",
        "これはノートですか。",
        "これはミカさんのノートですか。",
        "これは何[なん]ですか。"
      ],
      "answer": 3,
      "feedback": [
        "Pertanyaan ini mencari buku catatan Mika di antara pilihan. Benda yang ingin kamu kenali sudah kamu tunjuk.",
        "Pertanyaan ini meminta konfirmasi tebakan bahwa benda di depanmu adalah buku catatan.",
        "Pertanyaan ini meminta konfirmasi bahwa benda yang kamu tunjuk adalah buku catatan Mika. Hal yang ingin diketahui adalah jenis bendanya.",
        "これ merujuk pada benda di depanmu. 何[なん] meminta temanmu menyebutkan benda apa itu."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan benda mana yang milik Ken.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "ですか。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "は",
        "ケンさん",
        "どれ",
        "のかばん"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、ケンさんのかばんはどれですか。",
        "ケンさん mengawali frasa pemilik di slot pertama.",
        "どれ menanyakan “yang mana” tepat sebelum ですか.",
        "のかばん menerangkan tas milik Ken pada slot kedua."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Ada tiga payung di rak. Kamu ingin bertanya payung mana yang milik Rina.",
      "stem": "",
      "explanation": "Gunakan kata tanya どれ untuk menanyakan “yang mana” dari tiga pilihan atau lebih: どれですか.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "リナさんの傘[かさ]は",
            "after": "。"
          }
        ],
        "cues": [
          "menanyakan yang mana (dari 3 payung) · sopan"
        ],
        "accepted": [
          [
            "どれですか"
          ]
        ],
        "sample": "リナさんの傘[かさ]はどれですか。",
        "traps": [
          {
            "patterns": [
              "どのですか"
            ],
            "feedback": "どの wajib diikuti nomina. Tanpa nomina di belakangnya, pakai どれですか."
          },
          {
            "patterns": [
              "どこですか"
            ],
            "feedback": "どこ menanyakan tempat (“di mana”), bukan memilih benda (“yang mana”). Gunakan どれですか."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Di meja ada beberapa kamus. Tanyakan kepada guru kamus mana milik beliau.",
      "stem": "",
      "explanation": "Tanyakan dengan 先生[せんせい]の辞書[じしょ]はどれですか.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ここに辞書[じしょ]が三[みっ]つありますね。"
          }
        ],
        "template": [
          {
            "before": "先生[せんせい]の辞書[じしょ]は",
            "after": "。"
          }
        ],
        "cues": [
          "menanyakan yang mana milik guru"
        ],
        "accepted": [
          [
            "どれですか"
          ]
        ],
        "sample": "先生[せんせい]の辞書[じしょ]はどれですか。",
        "traps": [
          {
            "patterns": [
              "何[なん]ですか"
            ],
            "feedback": "何[なん]ですか menanyakan “apa itu”, padahal bendanya sudah diketahui kamus. Pakai どれですか."
          },
          {
            "patterns": [
              "どのですか"
            ],
            "feedback": "Tanpa nomina langsung setelahnya, gunakan どれですか."
          }
        ]
      }
    }
  ],
  "demonstrativePages": {
    "formation": {
      "heading": "Membentuk pertanyaan sopan",
      "pattern": "N + は + どれ + です + か",
      "rows": [
        {
          "use": "ユイさんのペン",
          "ja": "ユイさんのペンはどれですか。",
          "translation": "Pulpen Yui yang mana?"
        },
        {
          "use": "先生[せんせい]の本[ほん]",
          "ja": "先生[せんせい]の本[ほん]はどれですか。",
          "translation": "Buku guru yang mana?"
        }
      ],
      "explanation": "N adalah kata atau frasa nomina. Slot contoh terisi ミカさんのノート, は, どれ, です, dan か. Kalimat utuhnya ミカさんのノートはどれですか。",
      "note": "どれ berdiri sendiri sebagai kata ganti tanpa diikuti nomina. Jika ingin menyebut nama bendanya langsung setelah kata tanya, gunakan どの seperti pada どのノート. Partikel は mengikuti topik, seperti ミカさんのノート pada contoh di atas."
    },
    "examples": {
      "heading": "Melihat bentuknya dalam konteks",
      "sentence": {
        "label": "Buku milik guru",
        "ja": "先生[せんせい]の本[ほん]はどれですか。",
        "translation": "Buku guru yang mana?"
      },
      "dialogue": {
        "label": "Buku catatan Rina",
        "turns": [
          {
            "ja": "A: リナさんのノートはこれですか。",
            "translation": "Buku catatan Rina yang ini?"
          },
          {
            "ja": "B: いいえ。",
            "translation": "Bukan."
          },
          {
            "ja": "A: どれですか。",
            "translation": "Yang mana?"
          },
          {
            "ja": "B: あれです。",
            "translation": "Yang itu."
          }
        ],
        "note": "A memakai どれですか karena buku catatan Rina sudah disebut. あれ menunjuk buku catatan di meja belakang, jauh dari A dan B."
      },
      "reading": {
        "label": "Tiga benda di kelas",
        "ja": "それは本[ほん]です。ミカさんの辞書[じしょ]はどれですか。あれです。",
        "translation": "Itu buku. Kamus Mika yang mana? Yang itu."
      }
    },
    "usage": {
      "heading": "Memilih bentuk sesuai situasi",
      "steps": [
        "Pastikan lawan bicara tahu benda mana saja yang perlu dipertimbangkan.",
        "Sebut jenis atau pemiliknya jika masih ada beberapa target yang bisa tertukar.",
        "Setelah target dipahami bersama, どれですか。 sudah cukup."
      ],
      "borderlineTitle": "Buku catatan siapa yang sedang dibahas?",
      "borderline": "Jika A baru saja menyebut buku catatan Mika dan B tahu pilihan yang dimaksud, A cukup bertanya どれですか。 Jika beberapa orang membahas buku catatan milik orang yang berbeda, gunakan ミカさんのノートはどれですか。 Kedua bentuk gramatikal. Menyebut Mika kembali membantu B mengenali target."
    },
    "comparison": {
      "heading": "Yang mana atau apa ini?",
      "leftLabel": "Nはどれですか。",
      "rightLabel": "これは何[なん]ですか。",
      "rows": [
        {
          "aspect": "Adegan di kelas",
          "left": "Ada tiga kamus di meja. Satu milik guru dan dua milik murid. A tahu salah satunya milik guru, tetapi belum tahu yang mana.",
          "right": "A menunjuk sebuah benda di depannya. A belum tahu benda apa itu."
        },
        {
          "aspect": "Pertanyaan",
          "left": "先生[せんせい]の辞書[じしょ]はどれですか。",
          "right": "これは何[なん]ですか。"
        },
        {
          "aspect": "Arti",
          "left": "Kamus guru yang mana?",
          "right": "Ini apa?"
        },
        {
          "aspect": "Yang ingin diketahui",
          "left": "Kamus mana yang milik guru.",
          "right": "Jenis benda yang sudah ditunjuk. B bisa menjawab 辞書[じしょ]です。 jika benda itu kamus."
        }
      ],
      "note": "Pilih pertanyaan berdasarkan informasi yang masih diperlukan. Dalam adegan pertama, A sudah tahu jenis dan pemiliknya. Dalam adegan kedua, A sudah menunjuk bendanya.",
      "mistakesHeading": "Perbaiki susunannya",
      "mistakes": [
        {
          "wrong": "先生[せんせい]の本[ほん]はですどれか。",
          "right": "先生[せんせい]の本[ほん]はどれですか。",
          "reason": "Untuk menanyakan buku guru yang mana, letakkan どれ setelah topik dan tutup dengan ですか。"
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
        "どれ meminta lawan bicara mengidentifikasi satu benda dari pilihan yang dipahami bersama.",
        "Pakai Nはどれですか。 saat target perlu disebutkan. Pakai どれですか。 saat target sudah jelas dari percakapan.",
        "Dalam jawaban, kata tunjuk mengikuti posisi orang yang menjawab."
      ],
      "production": {
        "heading": "Tulis tanya–jawabmu sendiri",
        "prompt": "Di kelas ada tiga buku catatan. Satu di dekat A, satu di dekat B, dan satu jauh dari keduanya. A tahu salah satunya milik Sora. B tahu buku catatan Sora ada di dekat B. Tulis satu pertanyaan sopan sebagai A dan satu jawaban sebagai B yang mengidentifikasi buku catatan Sora. ノート berarti buku catatan. Periksa apakah target dan posisi buku catatan jelas dari tanya–jawabmu."
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "ミカさんのノートはどれですか。",
          "translation": "Buku catatan Mika yang mana?"
        },
        "explanation": "Di antara beberapa buku catatan yang terlihat bersama, kamu ingin temanmu menunjukkan satu buku catatan milik Mika. Dalam adegan ini, ada beberapa benda. Kata tanya どれ meminta lawan bicara memilih satu di antaranya.",
        "conclusion": "Tentukan apakah yang kamu perlukan adalah pilihan benda atau nama jenisnya.",
        "note": {
          "heading": "Sebut target bila perlu.",
          "body": "ミカさんのノート memperjelas bahwa kamu mencari buku catatan Mika di antara pilihan yang ada."
        },
        "contrast": {
          "heading": "Ketika bendanya sudah ditunjuk.",
          "body": "Jika kamu sudah menunjuk satu benda dan ingin tahu jenisnya, tanyakan これは何[なん]ですか。"
        }
      },
      "formation": {
        "intro": "Sebutkan target sebagai topik dengan は, lalu gunakan どれですか untuk menanyakan pilihannya.",
        "parts": [
          {
            "form": "N",
            "label": "Benda yang dicari"
          },
          {
            "form": "は",
            "label": "Penanda topik"
          },
          {
            "form": "どれ",
            "label": "Yang mana"
          },
          {
            "form": "ですか",
            "label": "Penutup pertanyaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "ミカさんのノート",
            "は",
            "どれ",
            "ですか。"
          ],
          "translation": "Buku catatan Mika yang mana?"
        },
        "rowsHeading": "Ganti topik sesuai benda yang dicari.",
        "questionHeading": "Minta temanmu menunjuk pilihannya.",
        "questionContext": "Ada tiga penghapus di meja. B tahu penghapus Saki ada tepat di depannya.",
        "turns": [
          {
            "label": "A",
            "ja": "サキさんの消[け]しゴムはどれですか。",
            "translation": "Penghapus Saki yang mana?"
          },
          {
            "label": "B",
            "ja": "これです。",
            "translation": "Yang ini."
          }
        ],
        "noteHeading": "Posisi kata tanya."
      },
      "examples": {
        "intro": "Amati cara orang menyebut target, bertanya, dan menunjuk jawaban.",
        "sentenceNote": "A menyebut pemiliknya agar B tahu buku mana yang perlu dicari di antara pilihan.",
        "readingNote": "A menyebut kamus Mika secara lengkap. B memakai あれ untuk benda yang jauh dari mereka berdua.",
        "sentenceContext": "Tiga buku di meja pengembalian berlabel pemilik. A tahu ada satu buku milik guru. B sudah memeriksa labelnya.",
        "dialogueContext": "Ada tiga buku catatan. Satu di depan A, satu di depan B, dan satu di meja belakang yang jauh dari keduanya. B tahu buku catatan Rina ada di meja belakang. A menunjuk buku catatan di depannya.",
        "readingContext": "A dan B melihat tiga benda di kelas. Buku catatan ada di dekat A, buku bacaan di dekat B, dan kamus Mika jauh dari keduanya. A mengucapkan dua kalimat pertama. B menjawab dengan kalimat terakhir."
      },
      "usage": {
        "intro": "Gunakan どれ saat pilihan sudah diketahui bersama dan kamu perlu mengidentifikasi satu benda.",
        "titles": [
          "Lihat pilihan yang ada.",
          "Perjelas benda yang dicari.",
          "Singkat pertanyaannya jika target jelas."
        ],
        "examplesHeading": "Dua cara bertanya tentang buku catatan Mika.",
        "examples": [
          {
            "label": "Target belum disebut",
            "ja": "ミカさんのノートはどれですか。",
            "translation": "Buku catatan Mika yang mana?"
          },
          {
            "label": "Target sudah jelas",
            "ja": "どれですか。",
            "translation": "Yang mana?"
          }
        ]
      },
      "comparison": {
        "intro": "Pertanyaan yang tepat bergantung pada informasi yang sudah kamu ketahui tentang bendanya.",
        "closingHeading": "Perhatikan bentuk jawabannya.",
        "closing": "Satu jawaban menunjuk benda pilihan. Jawaban lainnya menyebut nama benda.",
        "closingExamples": [
          {
            "ja": "これです。",
            "translation": "Yang ini."
          },
          {
            "ja": "辞書[じしょ]です。",
            "translation": "Ini kamus."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G009-Q4",
            "heading": "Pulpen guru yang mana?"
          },
          {
            "questionId": "G009-Q5",
            "heading": "Apa benda yang ditunjuk?"
          },
          {
            "questionId": "G009-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G009-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G009-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "ノート",
            "translation": "buku catatan"
          },
          {
            "ja": "ソラさん",
            "translation": "Sora, pemilik buku catatan"
          }
        ],
        "rubric": [
          "Pertanyaan A menyebut buku catatan Sora dan memakai どれ.",
          "Jawaban B menunjuk buku yang dekat dengan B."
        ],
        "writingHint": "Tulis pertanyaan A dan jawaban B…"
      }
    }
  }
};
