export default {
  "id": "G010",
  "title": "Menanyakan benda yang mana dengan どの",
  "heading": "Buku catatan yang mana?",
  "definition": "Untuk kegiatan kelas, B meminta A mengambil satu buku catatan yang sudah B pilih. Di meja ada tiga buku catatan berbeda warna, satu buku bacaan, dan dua pulpen. A ingin tahu buku catatan mana yang dimaksud B.",
  "indonesianContrast": "Dalam bahasa Indonesia, “yang mana” muncul setelah “buku catatan”. Dalam bahasa Jepang, どの muncul tepat sebelum ノート.",
  "goal": "Menanyakan satu benda dari beberapa pilihan dengan menyebut kelompok bendanya dalam pertanyaan sopan.",
  "situation": "Untuk kegiatan kelas, B meminta A mengambil satu buku catatan yang sudah B pilih. Di meja ada tiga buku catatan berbeda warna, satu buku bacaan, dan dua pulpen. Buku catatan biru yang dipilih B ada tepat di depan B.",
  "meaning": "Untuk kegiatan kelas, B meminta A mengambil satu buku catatan yang sudah B pilih. Di meja ada tiga buku catatan berbeda warna, satu buku bacaan, dan dua pulpen. A bertanya どのノートですか。 B menunjuk buku catatan biru di hadapannya dan menjawab このノートです。\n\nノート menetapkan kelompoknya, yaitu buku catatan. どの meminta B menunjukkan satu anggota kelompok itu. Warna atau posisi membantu B membedakan kandidatnya. Jika kelompoknya sudah dipahami bersama, どれですか。 juga bisa meminta B menunjukkan buku catatan yang sama.",
  "visual": {
    "kind": "position",
    "caption": "Nama benda mempersempit pilihan. Warna, letak, atau label membantu mengenali benda yang dimaksud.",
    "items": [
      {
        "label": "Buku catatan yang mana?",
        "form": "どのノート",
        "description": "ノート membatasi pilihan pada tiga buku catatan. どの meminta B menunjukkan salah satunya. B menunjuk buku catatan biru di hadapannya."
      },
      {
        "label": "Yang mana?",
        "form": "どれ",
        "description": "Jika A dan B sudah sama-sama membicarakan buku catatan, どれ bisa merujuk pada ketiga pilihan itu."
      }
    ]
  },
  "meaningPage": {
    "layout": "demonstratives",
    "example": {
      "ja": "A: どのノートですか。\nB: このノートです。",
      "translation": "A: Buku catatan yang mana?\nB: Buku catatan ini."
    }
  },
  "formationPattern": "どの + N + です + か",
  "formation": {
    "steps": [
      {
        "from": "どの",
        "to": "どの",
        "note": "Letakkan kata tanya ini sebelum nama benda."
      },
      {
        "from": "N",
        "to": "ノート",
        "note": "N adalah nomina atau kata benda. ノート menentukan kelompok benda yang ditanyakan."
      },
      {
        "from": "です",
        "to": "です",
        "note": "Gunakan bentuk sopan."
      },
      {
        "from": "か",
        "to": "か。",
        "note": "Tandai pertanyaan pada akhir kalimat."
      }
    ],
    "rows": [
      {
        "base": "ペン",
        "formed": "どのペンですか。",
        "note": "Pulpen yang mana?"
      },
      {
        "base": "辞書[じしょ]",
        "formed": "どの辞書[じしょ]ですか。",
        "note": "Kamus yang mana?"
      }
    ],
    "note": "Letakkan nomina tepat setelah どの. Dalam pola ini, tidak ada partikel di antara どの dan nomina."
  },
  "mistakes": [
    {
      "wrong": "どれノートですか。",
      "right": "どのノートですか。",
      "reason": "Jika ノート tetap disebut, gunakan どの langsung sebelum ノート. どれ berdiri sebagai kata tanya mandiri.",
      "kind": "form"
    }
  ],
  "examples": [
    {
      "kind": "sentence",
      "context": "Di pojok baca ada tiga buku bacaan. B sudah menentukan satu buku untuk latihan kelas. A ingin tahu buku mana yang dipilih B.",
      "ja": "どの本[ほん]ですか。",
      "translation": "Buku yang mana?",
      "note": "本[ほん] menetapkan bahwa kandidatnya adalah buku. A meminta B mengidentifikasi satu buku dari tiga pilihan."
    },
    {
      "kind": "dialogue",
      "context": "Ada tiga tas di kelas. B bilang salah satunya milik Rina. A ingin tahu tas yang dimaksud. B menunjuk tas berlabel nama Rina di rak belakang, jauh dari A dan B.",
      "ja": "A: どの鞄[かばん]ですか。\nB: あれです。",
      "translation": "A: Tas yang mana?\nB: Yang itu.",
      "note": "A menyebut 鞄[かばん] agar kelompoknya jelas. B cukup memakai あれ karena arah tunjukannya memperjelas tas yang jauh dari keduanya."
    },
    {
      "kind": "reading",
      "context": "Saat merapikan pulpen di kelas, A memegang pulpen guru. Di meja ada dua pulpen lain. B tahu mana yang milik Yui. A menunjukkan pulpen guru lalu bertanya kepada B.",
      "ja": "これは先生[せんせい]のペンです。ユイさんのペンはどのペンですか。",
      "translation": "Ini pulpen guru. Pulpen Yui yang mana?",
      "note": "Kalimat pertama mengidentifikasi pulpen yang dipegang A. Dalam pertanyaan berikutnya, ユイさんのペン menetapkan pemilik yang dicari dan どのペン meminta satu pulpen yang cocok."
    }
  ],
  "decisions": {
    "steps": [
      "Kenali kelompok bendanya. Jika yang sedang dicari adalah satu buku catatan, jadikan ノート sebagai nama kelompoknya.",
      "Sebut kelompoknya saat membantu pendengar. Dalam どのノートですか。, pendengar langsung tahu bahwa pilihannya terbatas pada buku catatan.",
      "Gunakan acuan bersama bila sudah jelas. Setelah kedua orang sepakat sedang membahas buku catatan tertentu, どれですか。 juga dapat meminta identifikasi benda yang sama."
    ],
    "borderline": {
      "situation": "A dan B sedang mencocokkan daftar barang kelas. Di meja ada beberapa buku catatan, buku bacaan, dan alat tulis. A ingin mengetahui satu buku catatan yang perlu dicatat. Kelompok itu belum disebut dalam percakapan.",
      "choice": "どのノートですか。",
      "reason": "ノート memperjelas kelompok yang perlu dipertimbangkan B. Jika A dan B sudah membicarakan buku catatan, どれですか。 juga gramatikal dan dapat merujuk pada pilihan yang sama."
    }
  },
  "comparison": {
    "title": "Dua cara menanyakan buku catatan yang sama",
    "leftLabel": "どのノートですか。",
    "rightLabel": "どれですか。",
    "rows": [
      {
        "aspect": "Kelompok pilihan",
        "left": "ノート menyebut kelompok buku catatan langsung di dalam pertanyaan.",
        "right": "Kelompok buku catatan sudah dipahami oleh A dan B dari pembicaraan sebelumnya."
      },
      {
        "aspect": "Susunan",
        "left": "どの langsung diikuti ノート, lalu ですか。",
        "right": "どれ berdiri sendiri sebelum ですか。"
      },
      {
        "aspect": "Benda yang dicari",
        "left": "Buku catatan yang sudah B pilih, yaitu yang biru.",
        "right": "Buku catatan yang sama, yaitu yang biru."
      }
    ]
  },
  "summary": [
    "どの + N berarti “N yang mana?” dan meminta satu benda dari kelompok yang disebut.",
    "Letakkan kata benda tepat setelah どの. Untuk bertanya dengan sopan dalam pola ini, tambahkan ですか。",
    "Contoh pengingat — どのノートですか。 Artinya “Buku catatan yang mana?”"
  ],
  "production": {
    "prompt": "Ada tiga kamus di meja kelas. Kamus merah ada di dekat A, kamus abu-abu di dekat B, dan kamus hijau jauh dari keduanya. A tahu bahwa B sudah memilih satu kamus untuk latihan. B memilih kamus abu-abu.\n\nSebagai A, tulis pertanyaan sopan yang menyebut kamus dan menanyakan yang mana. Sebagai B, tulis jawaban yang menunjukkan kamus pilihanmu. Periksa apakah kata benda langsung mengikuti どの dan apakah jawaban menunjuk kamus abu-abu dari sudut pandang B.",
    "given": [
      "辞書[じしょ] berarti “kamus”."
    ],
    "rubric": [
      "Pertanyaan menyebut 辞書[じしょ] langsung setelah どの dan berakhir dengan ですか。",
      "Jawaban mengidentifikasi kamus abu-abu di dekat B. Kata tunjuk dalam jawaban sesuai dengan sudut pandang B."
    ],
    "sample": "A: どの辞書[じしょ]ですか。\nB: この辞書[じしょ]です。",
    "translation": "A: Kamus yang mana?\nB: Kamus ini.",
    "note": "Kamus abu-abu ada di dekat B. Jika B menunjuk kamusnya dengan jelas, これです。 juga bisa menjadi jawaban."
  },
  "questions": [
    {
      "prompt": "Di meja kelas ada tiga penghapus, dua pulpen, dan sebuah buku. B meminta satu penghapus yang sudah dipilihnya, tetapi belum menunjuk benda itu. Satu penghapus ada tepat di depanmu. Pertanyaan apa yang meminta B mengidentifikasi penghapusnya tanpa menebak lebih dulu?",
      "stem": "",
      "options": [
        "どのペンですか。",
        "どの消[け]しゴムですか。",
        "この消[け]しゴムですか。",
        "どの本[ほん]ですか。"
      ],
      "answer": 1,
      "feedback": [
        "どのペン meminta B mengidentifikasi satu pulpen. B meminta penghapus.",
        "消[け]しゴム membatasi pilihan pada tiga penghapus. どの meminta B menunjukkan satu di antaranya.",
        "この消[け]しゴムですか。 mengajukan satu tebakan tentang penghapus yang ada tepat di depanmu.",
        "どの本[ほん] mengarahkan pertanyaan ke kelompok buku. Dalam adegan ini, benda yang diminta adalah penghapus."
      ]
    },
    {
      "prompt": "Di meja ada dua kamus dan dua buku catatan. B sudah memilih satu kamus dan satu buku catatan. A ingin mengecek kamusnya dulu, tetapi belum mengatakan kelompok mana yang akan dibahas. Apa yang dilakukan pertanyaan di bawah ini sehingga maksud A lebih jelas?",
      "stem": "どの辞書[じしょ]ですか。",
      "options": [
        "Pertanyaan meminta B menunjukkan letak kamus di meja.",
        "Pertanyaan meminta B menyebutkan siapa pemilik kamus.",
        "Pertanyaan menyebut kamus sekaligus meminta B mengidentifikasi salah satunya.",
        "Pertanyaan meminta B memastikan apakah benda yang dimaksud adalah kamus."
      ],
      "answer": 2,
      "feedback": [
        "Pertanyaan meminta B mengenali satu kamus dari dua pilihan. Menunjuk kamusnya adalah salah satu cara B menjawab.",
        "辞書[じしょ] memberi kelompok benda. Pertanyaan ini dapat dijawab dengan menunjukkan salah satu kamus tanpa menyebut pemilik.",
        "Dengan menyebut 辞書[じしょ] setelah どの, A memperjelas bahwa B perlu menunjukkan salah satu kamus. どれですか。 juga dapat dipahami setelah kelompoknya jelas.",
        "Jenis bendanya sudah disebut sebagai kamus. どの meminta B membedakan satu kamus dari kamus lainnya."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan pena mana yang milik Ani.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "ですか。",
        "starSlot": 1
      },
      "correctOrder": [
        1,
        0,
        3,
        2
      ],
      "options": [
        "ペン",
        "どの",
        "アニさんの",
        "が"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、どのペンがアニさんのですか。",
        "どの menempel langsung sebelum nomina ペン di slot pertama.",
        "アニさんの menerangkan pemilik tepat sebelum ですか.",
        "が menandai kata tanya どのペン sebagai subjek di slot ketiga."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi pertanyaan berikut untuk menanyakan “buku yang mana” yang menjadi buku bahasa Jepang.",
      "stem": "",
      "explanation": "Letakkan どの tepat di depan nomina 本[ほん]: どの本[ほん].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "",
            "after": "が日本語[にほんご]の本[ほん]ですか。"
          }
        ],
        "cues": [
          "buku (本[ほん]) yang mana"
        ],
        "accepted": [
          [
            "どの本[ほん]"
          ]
        ],
        "sample": "どの本[ほん]が日本語[にほんご]の本[ほん]ですか。",
        "traps": [
          {
            "patterns": [
              "どれ本[ほん]",
              "どれの本[ほん]"
            ],
            "feedback": "Sebelum nomina langsung, ganti どれ menjadi どの: どの本[ほん]."
          },
          {
            "patterns": [
              "何[なん]の本[ほん]"
            ],
            "feedback": "何[なん]の本[ほん] menanyakan topik/jenis buku (“buku tentang apa”), bukan memilih satu dari beberapa buku. Pakai どの本[ほん]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Di depan kelas ada beberapa orang. Kamu ingin bertanya siapa di antara mereka yang guru bahasa Jepang (dengan menyebut “orang yang mana”).",
      "stem": "",
      "explanation": "Pasangkan どの + 人[ひと] + が + 日本語[にほんご]の先生[せんせい]ですか.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "あそこに先生[せんせい]がいますよ。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "が日本語[にほんご]の先生[せんせい]ですか。"
          }
        ],
        "cues": [
          "orang (人[ひと]) yang mana"
        ],
        "accepted": [
          [
            "どの人[ひと]"
          ],
          [
            "どの方[かた]"
          ]
        ],
        "sample": "どの人[ひと]が日本語[にほんご]の先生[せんせい]ですか。",
        "traps": [
          {
            "patterns": [
              "どれ人[ひと]",
              "どれの人[ひと]"
            ],
            "feedback": "Sebelum nomina 人[ひと], gunakan どの bukan どれ: どの人[ひと]."
          },
          {
            "patterns": [
              "だれ人[ひと]"
            ],
            "feedback": "だれ tidak ditempelkan langsung di depan 人[ひと]. Gunakan どの人[ひと]."
          }
        ]
      }
    }
  ],
  "demonstrativePages": {
    "formation": {
      "heading": "Letakkan nama benda setelah どの",
      "pattern": "どの + N + です + か",
      "rows": [
        {
          "use": "Menanyakan pilihan pulpen",
          "ja": "どのペンですか。",
          "translation": "Pulpen yang mana?"
        },
        {
          "use": "Menanyakan pilihan kamus",
          "ja": "どの辞書[じしょ]ですか。",
          "translation": "Kamus yang mana?"
        }
      ],
      "explanation": "N berarti nomina atau kata benda. Pada contoh utama, empat slotnya terisi berurutan oleh どの | ノート | です | か. Kalimat utuhnya どのノートですか。 Bagian ですか membentuk pertanyaan sopan.",
      "note": "Letakkan nomina tepat setelah どの tanpa menyisipkan partikel の di antaranya. Saat menjawab, pasangan alaminya adalah この・その・あの diikuti nomina yang sama, seperti その untuk kamus di dekat lawan bicara."
    },
    "examples": {
      "heading": "Menanyakan benda dalam situasi kelas",
      "sentence": {
        "label": "Pilihan di pojok baca",
        "ja": "どの本[ほん]ですか。",
        "translation": "Buku yang mana?"
      },
      "dialogue": {
        "label": "Tas Rina",
        "turns": [
          {
            "ja": "A: どの鞄[かばん]ですか。",
            "translation": "Tas yang mana?"
          },
          {
            "ja": "B: あれです。",
            "translation": "Yang itu."
          }
        ],
        "note": "A menyebut 鞄[かばん] agar kelompoknya jelas. B menunjuk tas berlabel Rina di rak belakang. あれ cukup karena posisi dan arah tunjukannya jelas."
      },
      "reading": {
        "label": "Pulpen milik Yui",
        "ja": "これは先生[せんせい]のペンです。ユイさんのペンはどのペンですか。",
        "translation": "Ini pulpen guru. Pulpen Yui yang mana?"
      }
    },
    "usage": {
      "heading": "Kapan nama benda membantu?",
      "steps": [
        "Jika yang dicari satu buku catatan, kata bendanya adalah ノート.",
        "どのノートですか。 membatasi pilihan pada buku catatan yang dimaksud.",
        "Setelah kedua orang sepakat sedang membahas buku catatan, どれですか。 juga bisa dipakai."
      ],
      "borderlineTitle": "Beberapa jenis benda di satu meja",
      "borderline": "A dan B sedang mencocokkan daftar barang kelas. Di meja ada beberapa buku catatan, buku bacaan, dan alat tulis. A ingin mengetahui satu buku catatan yang perlu dicatat. Kelompok itu belum disebut dalam percakapan. どのノートですか。 memperjelas kelompok yang harus dipertimbangkan B. Jika A dan B sudah membicarakan buku catatan, どれですか。 juga dapat merujuk pada pilihan yang sama."
    },
    "comparison": {
      "heading": "Dua cara menanyakan buku catatan yang sama",
      "leftLabel": "どのノートですか。",
      "rightLabel": "どれですか。",
      "rows": [
        {
          "aspect": "Kelompok pilihan",
          "left": "ノート menyebut kelompok buku catatan langsung di dalam pertanyaan.",
          "right": "Kelompok buku catatan sudah dipahami oleh A dan B dari pembicaraan sebelumnya."
        },
        {
          "aspect": "Susunan",
          "left": "どの langsung diikuti ノート, lalu ですか。",
          "right": "どれ berdiri sendiri sebelum ですか。"
        },
        {
          "aspect": "Benda yang dicari",
          "left": "Buku catatan yang sudah B pilih, yaitu yang biru.",
          "right": "Buku catatan yang sama, yaitu yang biru."
        }
      ],
      "note": "A dan B sedang membicarakan tiga buku catatan berbeda warna di meja. B memilih yang biru. Kedua pertanyaan wajar dalam adegan ini dan dapat dijawab dengan menunjuk buku catatan biru.",
      "mistakesHeading": "Perbaiki susunannya",
      "mistakes": [
        {
          "wrong": "どれノートですか。",
          "right": "どのノートですか。",
          "reason": "Dalam adegan yang sama, A ingin menyebut ノート saat mencari satu dari tiga buku catatan. Gunakan どの langsung sebelum ノート. Jika kelompok itu sudah dipahami, A juga bisa memakai どれですか。 sebagai pertanyaan tersendiri."
        }
      ]
    },
    "practice": {
      "heading": "Berlatih menanyakan pilihan",
      "intro": "Perhatikan kelompok yang disebut, informasi yang sudah dibagi, dan posisi orang yang menjawab."
    },
    "summary": {
      "heading": "Mengingat pola どの",
      "points": [
        "どの + N berarti “N yang mana?” dan meminta satu benda dari kelompok yang disebut.",
        "Letakkan kata benda tepat setelah どの. Untuk bertanya dengan sopan dalam pola ini, tambahkan ですか。",
        "Jawaban dapat menyebut kata tunjuk bersama nomina untuk menunjukkan benda yang dipilih."
      ],
      "production": {
        "heading": "Tulis tanya–jawabmu sendiri",
        "prompt": "Ada tiga kamus di meja kelas. Kamus merah ada di dekat A, kamus abu-abu di dekat B, dan kamus hijau jauh dari keduanya. A tahu bahwa B sudah memilih satu kamus untuk latihan. B memilih kamus abu-abu.\n\n辞書[じしょ] berarti “kamus”. Sebagai A, tulis pertanyaan sopan yang menyebut kamus dan menanyakan yang mana. Sebagai B, tulis jawaban yang menunjukkan kamus pilihanmu. Periksa apakah kata benda langsung mengikuti どの dan apakah jawaban menunjuk kamus abu-abu dari sudut pandang B."
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "A: どのノートですか。\nB: このノートです。",
          "translation": "A: Buku catatan yang mana?\nB: Buku catatan ini."
        },
        "explanation": "Ada beberapa buku catatan di depan kalian dan kamu perlu memastikan satu yang dimaksud. Dalam どのノート, kata ノート menyebut kelompok bendanya dan どの meminta lawan bicara memilih satu anggota spesifik dari kelompok itu.",
        "conclusion": "Sebut nama bendanya jika lawan bicara perlu tahu kelompok mana yang sedang dibahas.",
        "note": {
          "heading": "Pasangkan dengan kata benda.",
          "body": "どの langsung diikuti kata benda, misalnya どのノート."
        },
        "contrast": {
          "heading": "Ketika kelompoknya sudah jelas.",
          "body": "Jika kalian sudah membicarakan buku catatan, kamu juga bisa bertanya どれですか。"
        }
      },
      "formation": {
        "intro": "Letakkan どの sebelum nama benda, lalu tambahkan ですか untuk bertanya dengan sopan.",
        "parts": [
          {
            "form": "どの",
            "label": "Penanya pilihan"
          },
          {
            "form": "N",
            "label": "Nama benda"
          },
          {
            "form": "ですか",
            "label": "Penutup pertanyaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "どの",
            "ノート",
            "ですか。"
          ],
          "translation": "Buku catatan yang mana?"
        },
        "rowsHeading": "Ganti kata benda sesuai kelompok pilihan.",
        "questionHeading": "Tunjukkan pilihan sambil menyebut bendanya.",
        "questionContext": "Ada tiga kamus. B memilih kamus yang berada di dekat A.",
        "turns": [
          {
            "label": "A",
            "ja": "どの辞書[じしょ]ですか。",
            "translation": "Kamus yang mana?"
          },
          {
            "label": "B",
            "ja": "その辞書[じしょ]です。",
            "translation": "Kamus itu."
          }
        ],
        "noteHeading": "Periksa letak kata benda."
      },
      "examples": {
        "intro": "Perhatikan bagaimana nama benda membatasi pilihan di setiap adegan.",
        "sentenceNote": "本[ほん] memberi tahu B bahwa pilihan yang dimaksud adalah buku bacaan.",
        "readingNote": "ユイさんのペン menjadi topik. どのペン mengarahkan jawaban pada satu pulpen dari pilihan yang ada.",
        "sentenceContext": "Di pojok baca ada tiga buku bacaan. B sudah menentukan satu buku untuk latihan kelas. A ingin tahu buku mana yang dipilih B.",
        "dialogueContext": "Ada tiga tas di kelas. B bilang salah satunya milik Rina. A ingin tahu tas yang dimaksud. B menunjuk tas berlabel nama Rina di rak belakang, jauh dari A dan B.",
        "readingContext": "Saat merapikan pulpen di kelas, A memegang pulpen guru. Di meja ada dua pulpen lain. B tahu mana yang milik Yui. A menunjukkan pulpen guru lalu bertanya kepada B."
      },
      "usage": {
        "intro": "Lihat apakah lawan bicara sudah tahu kelompok benda yang dimaksud sebelum memilih bentuk pertanyaan.",
        "titles": [
          "Kenali kelompoknya.",
          "Sebut kelompoknya bila perlu.",
          "Gunakan acuan bersama bila sudah jelas."
        ],
        "examplesHeading": "Bandingkan pertanyaan di meja yang sama.",
        "examples": [
          {
            "label": "Kelompok perlu disebut",
            "ja": "どのノートですか。",
            "translation": "Buku catatan yang mana?"
          },
          {
            "label": "Kelompok sudah dipahami",
            "ja": "どれですか。",
            "translation": "Yang mana?"
          }
        ]
      },
      "comparison": {
        "intro": "Saat kedua orang tahu pilihannya adalah buku catatan, kedua pertanyaan bisa mengarah pada benda yang sama.",
        "closingHeading": "Dua cara menunjuk buku catatan pilihan.",
        "closing": "Kamu bisa menyebut ノート dalam jawaban atau memakai これ saat bendanya terlihat jelas.",
        "closingExamples": [
          {
            "ja": "このノートです。",
            "translation": "Buku catatan ini."
          },
          {
            "ja": "これです。",
            "translation": "Yang ini."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G010-Q4",
            "heading": "Penghapus yang mana?"
          },
          {
            "questionId": "G010-Q5",
            "heading": "Apa yang diperjelas dalam pertanyaan?"
          },
          {
            "questionId": "G010-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G010-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G010-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "辞書[じしょ]",
            "translation": "kamus"
          }
        ],
        "rubric": [
          "Pertanyaan menyebut 辞書[じしょ] tepat setelah どの dan berakhir dengan ですか。",
          "Jawaban menunjuk kamus abu-abu di dekat B."
        ],
        "writingHint": "Tulis pertanyaan A dan jawaban B…"
      }
    }
  }
};
