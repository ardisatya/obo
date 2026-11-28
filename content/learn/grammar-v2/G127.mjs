export default {
  "id": "G127",
  "heading": "Bertanya dalam percakapan santai",
  "definition": "Kepada teman dekat, pertanyaan langsung dapat memakai bentuk biasa dengan intonasi tanya tanpa menambahkan か.",
  "indonesianContrast": "Pertanyaan “Besok ke sekolah?” bisa terdengar jelas dari nada bicara. Dalam bahasa Jepang santai, nada tanya juga berperan, dan bentuk predikatnya tetap mengikuti waktu dan maksud pertanyaan.",
  "situation": "Kamu mengirim pesan kepada teman dekat. Kamu ingin tahu apakah besok ia pergi ke sekolah.",
  "meaning": "Dalam percakapan akrab, 行[い]く？ meminta jawaban tentang rencana. Bentuk 行[い]く tetap nonlampau. Pada ucapan, intonasi dan konteks memberi isyarat tanya. Dalam pesan, tanda ？ memperjelas maksud itu.\n\nUntuk pertanyaan langsung positif nonlampau dengan nomina atau kata sifat な, bentuk sederhana biasanya memakai kata itu langsung tanpa だ, misalnya 休[やす]み？ atau 暇[ひま]？.",
  "visual": {
    "kind": "frame",
    "caption": "Baca konteks waktunya, lalu perhatikan akhir pertanyaan.",
    "items": [
      {
        "label": "Waktu",
        "form": "明日[あした]、",
        "description": "Pertanyaan menyangkut rencana besok."
      },
      {
        "label": "Tujuan",
        "form": "学校[がっこう]に",
        "description": "Sekolah menjadi tujuan perjalanan."
      },
      {
        "label": "Predikat dalam pertanyaan",
        "form": "行[い]く？",
        "description": "Verba bentuk biasa dengan tanda tanya meminta jawaban dari teman."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Perhatikan lawan bicara. Bentuk ini cocok untuk pertanyaan langsung kepada teman dekat.",
      "Pilih bentuk predikat sesuai pertanyaan. Misalnya, 食[た]べる menanyakan rencana dan 食[た]べた menanyakan apakah kegiatan sudah dilakukan. Untuk nomina atau kata sifat な pada pertanyaan positif nonlampau yang sederhana, biasanya hilangkan だ.",
      "Dalam ucapan, gunakan intonasi tanya yang biasanya naik di akhir. Dalam pesan, gunakan tanda tanya untuk menandai bahwa kamu menunggu jawaban."
    ],
    "borderline": {
      "situation": "Kamu ingin memastikan jadwal libur besok. Kamu bisa bertanya kepada teman dekat atau langsung kepada guru yang sedang menjelaskan jadwal.",
      "choice": "Kepada teman, tanyakan 明日[あした]、休[やす]み？ Kepada guru dalam situasi itu, gunakan 明日[あした]は休[やす]みですか。",
      "reason": "Kedua pertanyaan meminta informasi jadwal yang sama. Bentuk ですか menjaga ragam sopan saat berbicara kepada guru."
    }
  },
  "comparison": {
    "title": "Pertanyaan santai dan pertanyaan sopan",
    "leftLabel": "Kepada teman dekat",
    "rightLabel": "Dalam percakapan sopan",
    "rows": [
      {
        "aspect": "Pertanyaan",
        "left": "明日[あした]、学校[がっこう]に行[い]く？",
        "right": "明日[あした]、学校[がっこう]に行[い]きますか。"
      },
      {
        "aspect": "Akhir pertanyaan",
        "left": "行[い]く tetap dalam bentuk biasa. Intonasi atau tanda tanya memberi isyarat bahwa kamu bertanya.",
        "right": "行[い]きます memakai bentuk sopan. か menandai pertanyaannya."
      },
      {
        "aspect": "Informasi yang diminta",
        "left": "Apakah lawan bicara akan pergi ke sekolah besok.",
        "right": "Apakah lawan bicara akan pergi ke sekolah besok."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Dua teman sedang membicarakan kegiatan besok. Salah satu ingin tahu apakah temannya akan ikut.",
      "ja": "明日[あした]、参加[さんか]する？",
      "translation": "Besok ikut?",
      "note": "参加[さんか]する berbentuk nonlampau. 明日[あした] menunjukkan bahwa yang ditanyakan adalah rencana besok."
    },
    {
      "kind": "dialogue",
      "context": "Kamu menanyakan apakah teman dekatmu punya waktu luang hari ini.",
      "ja": "A: 今日[きょう]、暇[ひま]？\nB: うん、暇[ひま]だよ。",
      "translation": "A: Hari ini senggang?\nB: Iya, aku senggang.",
      "note": "暇[ひま] adalah kata sifat な. Dalam pertanyaan positif sederhana ini, cukup ucapkan 暇[ひま] dengan intonasi tanya. Jawaban teman memakai だ dalam pernyataan."
    },
    {
      "kind": "reading",
      "context": "Seseorang menerima surel pendek dari teman yang ingin membuat rencana untuk besok.",
      "ja": "友達[ともだち]からメールが来[き]た。「明日[あした]、会[あ]う？」と書[か]いてあった。",
      "translation": "Saya mendapat surel dari teman. Isinya, “Besok ketemu?”",
      "note": "Dalam pesan, tanda ？ membuat 会[あ]う terbaca sebagai pertanyaan tentang rencana bertemu."
    }
  ],
  "mistakes": [
    {
      "wrong": "明日[あした]、学校[がっこう]に行[い]くだ？",
      "right": "明日[あした]、学校[がっこう]に行[い]く？",
      "reason": "行[い]く sudah menjadi predikat verba bentuk biasa. Akhiri dengan intonasi tanya atau tanda tanya tanpa menambahkan だ.",
      "kind": "form"
    }
  ],
  "summary": [
    "Pakai bentuk biasa dengan intonasi tanya saat berbicara akrab. Dalam pesan, gunakan tanda tanya.",
    "Pilih bentuk predikat sesuai waktu dan maksud pertanyaan.",
    "Pada pertanyaan positif nonlampau yang sederhana, nomina atau kata sifat な biasanya langsung diikuti intonasi tanya tanpa だ."
  ],
  "production": {
    "prompt": "Tulis pesan singkat kepada teman dekat untuk menanyakan apakah ia sudah makan hari ini. Pakai ragam santai tanpa partikel akhir tambahan.",
    "given": [
      "今日[きょう] — hari ini",
      "もう — sudah",
      "食[た]べる — makan"
    ],
    "rubric": [
      "Konteks hari ini jelas.",
      "Predikatnya memakai bentuk biasa lampau untuk menanyakan apakah kegiatan sudah terjadi.",
      "Tanda tanya menutup pertanyaan santai tanpa akhiran sopan atau partikel akhir tambahan."
    ],
    "sample": "今日[きょう]、もうご飯[はん]を食[た]べた？",
    "translation": "Hari ini sudah makan?",
    "note": "食[た]べた？ memakai bentuk biasa lampau untuk mengecek apakah teman sudah makan."
  },
  "questions": [
    {
      "prompt": "Kamu mengirim pesan kepada teman dekat untuk menanyakan apakah besok ia akan ikut. Pilih pertanyaan santai tanpa partikel akhir tambahan.",
      "stem": "",
      "options": [
        "明日[あした]、参加[さんか]しますか。",
        "明日[あした]、参加[さんか]する？",
        "明日[あした]、参加[さんか]してください。",
        "明日[あした]、参加[さんか]する。"
      ],
      "answer": 1,
      "feedback": [
        "参加[さんか]しますか adalah pertanyaan sopan. Untuk pesan ini, gunakan bentuk biasa.",
        "Tepat. 参加[さんか]する？ menanyakan rencana dengan bentuk biasa dan tanda tanya.",
        "参加[さんか]してください meminta orang itu ikut. Kamu ingin mengetahui rencananya.",
        "Kalimat tertulis ini menyatakan rencana. Tanda tanya membantu teman membacanya sebagai pertanyaan."
      ]
    },
    {
      "prompt": "Teman dekatmu mengucapkan kalimat ini dengan nada naik di akhir. Apa yang ia ingin ketahui?",
      "stem": "もうご飯[はん]を食[た]べた？",
      "options": [
        "Apakah kamu akan memasak nanti.",
        "Apa makanan yang sedang kamu masak.",
        "Apakah kamu sudah makan.",
        "Dengan siapa kamu akan makan."
      ],
      "answer": 2,
      "feedback": [
        "食[た]べた adalah bentuk lampau dari “makan”. Pertanyaannya mengecek sesuatu yang mungkin sudah dilakukan.",
        "Tidak ada kata tanya untuk jenis makanan. もう dan 食[た]べた menanyakan apakah kegiatan sudah terjadi.",
        "Tepat. もう bersama 食[た]べた menanyakan apakah kamu sudah makan.",
        "Kalimat ini tidak menanyakan teman makan. Yang dicek adalah apakah kamu sudah makan."
      ]
    },
    {
      "prompt": "Kamu ingin menanyakan kepada teman dekat apakah besok hari libur. Perbaiki pertanyaan nominal berikut agar menjadi pertanyaan santai yang sederhana tanpa partikel akhir tambahan.",
      "stem": "明日[あした]、休[やす]みだですか。",
      "options": [
        "明日[あした]、休[やす]みですか。",
        "今日[きょう]、休[やす]み？",
        "明日[あした]、休[やす]みだよ。",
        "明日[あした]、休[やす]み？"
      ],
      "answer": 3,
      "feedback": [
        "休[やす]みですか sesuai untuk pertanyaan sopan. Soal meminta ragam santai.",
        "Bentuk tanya santainya sesuai, tetapi 今日[きょう] berarti hari ini. Pertanyaannya tentang besok.",
        "だよ menjadikannya pemberitahuan bahwa besok libur.",
        "Tepat. Nomina 休[やす]み langsung diikuti tanda tanya dalam pertanyaan santai ini."
      ]
    },
    {
      "prompt": "Teman dekatmu mengirim pesan ini saat kalian mencari waktu untuk bertemu. Ia sedang menanyakan apa?",
      "stem": "明日[あした]、忙[いそが]しい？",
      "options": [
        "Apakah kamu sibuk besok.",
        "Apakah kamu sibuk hari ini.",
        "Apakah besok sekolah libur.",
        "Apakah kamu sudah makan."
      ],
      "answer": 0,
      "feedback": [
        "Tepat. 明日[あした] menunjukkan waktu besok dan 忙[いそが]しい？ menanyakan apakah kamu sibuk.",
        "Untuk hari ini, kata waktunya 今日[きょう]. Pesan memakai 明日[あした].",
        "Pesan memakai kata sifat 忙[いそが]しい untuk menanyakan kesibukanmu, tanpa menyebut jadwal sekolah.",
        "Tidak ada predikat makan dalam pesan. Temanmu ingin tahu apakah kamu sibuk besok."
      ]
    }
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "明日[あした]、学校[がっこう]に行[い]く？",
      "translation": "Besok pergi ke sekolah?"
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Pilih bentuk predikat sebelum bertanya",
      "pattern": "Predikat bentuk biasa + intonasi tanya",
      "rows": [
        {
          "use": "Verba nonlampau",
          "ja": "行[い]く？",
          "translation": "Pergi nanti?"
        },
        {
          "use": "Verba lampau",
          "ja": "行[い]った？",
          "translation": "Sudah pergi?"
        },
        {
          "use": "Verba negatif lampau",
          "ja": "食[た]べなかった？",
          "translation": "Tadi tidak makan?"
        },
        {
          "use": "Kata sifat い",
          "ja": "忙[いそが]しい？",
          "translation": "Sibuk?"
        },
        {
          "use": "Kata sifat な",
          "ja": "暇[ひま]？",
          "translation": "Senggang?"
        },
        {
          "use": "Nomina",
          "ja": "休[やす]み？",
          "translation": "Libur?"
        }
      ],
      "note": "Jawaban kepada teman bisa memakai bentuk biasa juga. Pada dialog ini, ia cukup menjawab dengan うん dan mengulang 行[い]く。"
    },
    "examples": {
      "heading": "Pertanyaan dalam obrolan dan pesan",
      "sentence": {
        "label": "Rencana ikut kegiatan",
        "ja": "明日[あした]、参加[さんか]する？",
        "translation": "Besok ikut?"
      },
      "dialogue": {
        "label": "Mengecek waktu luang",
        "turns": [
          {
            "ja": "A: 今日[きょう]、暇[ひま]？",
            "translation": "A: Hari ini senggang?"
          },
          {
            "ja": "B: うん、暇[ひま]だよ。",
            "translation": "B: Iya, aku senggang."
          }
        ],
        "note": "暇[ひま] adalah kata sifat な. Dalam pertanyaan positif sederhana ini, cukup ucapkan 暇[ひま] dengan intonasi tanya. Jawaban teman memakai だ dalam pernyataan."
      },
      "reading": {
        "label": "Surel dari teman",
        "ja": "友達[ともだち]からメールが来[き]た。「明日[あした]、会[あ]う？」と書[か]いてあった。",
        "translation": "Saya mendapat surel dari teman. Isinya, “Besok ketemu?”"
      }
    },
    "usage": {
      "heading": "Sesuaikan pertanyaan dengan situasi",
      "steps": [
        "Perhatikan lawan bicara. Bentuk ini cocok untuk pertanyaan langsung kepada teman dekat.",
        "Pilih bentuk predikat sesuai pertanyaan. Misalnya, 食[た]べる menanyakan rencana dan 食[た]べた menanyakan apakah kegiatan sudah dilakukan. Untuk nomina atau kata sifat な pada pertanyaan positif nonlampau yang sederhana, biasanya hilangkan だ.",
        "Dalam ucapan, gunakan intonasi tanya yang biasanya naik di akhir. Dalam pesan, gunakan tanda tanya untuk menandai bahwa kamu menunggu jawaban."
      ],
      "borderlineTitle": "Jadwal yang sama, lawan bicara berbeda",
      "borderline": "Kamu ingin memastikan jadwal libur besok. Kamu bisa bertanya kepada teman dekat atau langsung kepada guru yang sedang menjelaskan jadwal. Kepada teman, tanyakan 明日[あした]、休[やす]み？ Kepada guru dalam situasi itu, gunakan 明日[あした]は休[やす]みですか。 Kedua pertanyaan meminta informasi jadwal yang sama. Bentuk ですか menjaga ragam sopan saat berbicara kepada guru."
    },
    "comparison": {
      "heading": "Pertanyaan santai dan pertanyaan sopan",
      "leftLabel": "Kepada teman dekat",
      "rightLabel": "Dalam percakapan sopan",
      "rows": [
        {
          "aspect": "Pertanyaan",
          "left": "明日[あした]、学校[がっこう]に行[い]く？",
          "right": "明日[あした]、学校[がっこう]に行[い]きますか。"
        },
        {
          "aspect": "Akhir pertanyaan",
          "left": "行[い]く tetap dalam bentuk biasa. Intonasi atau tanda tanya memberi isyarat bahwa kamu bertanya.",
          "right": "行[い]きます memakai bentuk sopan. か menandai pertanyaannya."
        },
        {
          "aspect": "Informasi yang diminta",
          "left": "Apakah lawan bicara akan pergi ke sekolah besok.",
          "right": "Apakah lawan bicara akan pergi ke sekolah besok."
        }
      ],
      "mistakesHeading": "Perbaikan akhir predikat",
      "mistakes": [
        {
          "wrong": "明日[あした]、学校[がっこう]に行[い]くだ？",
          "right": "明日[あした]、学校[がっこう]に行[い]く？",
          "reason": "行[い]く sudah menjadi predikat verba bentuk biasa. Akhiri dengan intonasi tanya atau tanda tanya tanpa menambahkan だ.",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan siapa yang diajak bicara, informasi yang diminta, dan bentuk akhir pertanyaan."
    },
    "summary": {
      "heading": "Mengulang pertanyaan santai",
      "points": [
        "Pakai bentuk biasa dengan intonasi tanya saat berbicara akrab. Dalam pesan, gunakan tanda tanya.",
        "Pilih bentuk predikat sesuai waktu dan maksud pertanyaan.",
        "Pada pertanyaan positif nonlampau yang sederhana, nomina atau kata sifat な biasanya langsung diikuti intonasi tanya tanpa だ."
      ],
      "production": {
        "heading": "Tulis pesan untuk teman",
        "prompt": "Tulis pesan singkat kepada teman dekat untuk menanyakan apakah ia sudah makan hari ini. Pakai ragam santai tanpa partikel akhir tambahan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**明日[あした]** memberi waktu, **学校[がっこう]に** memberi tujuan, dan **行[い]く？** menanyakan rencana pergi.",
        "conclusion": "Temanmu bisa menjawab apakah besok ia pergi atau tidak.",
        "note": {
          "heading": "Tanda tanya dalam pesan",
          "body": "行[い]く？ mempertahankan bentuk biasa 行[い]く. Tanda ？ membantu pembaca mengenalinya sebagai pertanyaan tanpa mendengar intonasi."
        }
      },
      "formation": {
        "intro": "Pakai bentuk biasa yang sudah sesuai dengan waktu dan maksud pertanyaan. Tambahkan intonasi tanya saat berbicara atau tanda tanya saat menulis pesan.",
        "parts": [
          {
            "form": "keterangan waktu",
            "label": "Kapan"
          },
          {
            "form": "tempat + に",
            "label": "Ke mana"
          },
          {
            "form": "verba bentuk biasa + ？",
            "label": "Pertanyaan tentang kegiatan"
          }
        ],
        "worked": {
          "parts": [
            "明日[あした]、",
            "学校[がっこう]に",
            "行[い]く？"
          ],
          "translation": "Besok pergi ke sekolah?"
        },
        "rowsHeading": "Bentuk yang sesuai dengan maksud pertanyaan",
        "typeNote": "Pada pertanyaan sederhana positif nonlampau, kata sifat い tetap utuh. Nomina dan kata sifat な biasanya langsung menjadi pertanyaan tanpa だ.",
        "questionHeading": "Menanyakan rencana besok",
        "noteHeading": "Jawaban singkat dari teman",
        "turns": [
          {
            "label": "A",
            "ja": "明日[あした]、学校[がっこう]に行[い]く？",
            "translation": "Besok pergi ke sekolah?"
          },
          {
            "label": "B",
            "ja": "うん、行[い]く。",
            "translation": "Iya, aku pergi."
          }
        ]
      },
      "examples": {
        "intro": "Perhatikan bagaimana waktu, konteks, dan akhir pertanyaan membantu teman memahami maksudnya.",
        "sentenceContext": "Dua teman sedang membicarakan kegiatan besok. Salah satu ingin tahu apakah temannya akan ikut.",
        "dialogueContext": "Kamu menanyakan apakah teman dekatmu punya waktu luang hari ini.",
        "readingContext": "Seseorang menerima surel pendek dari teman yang ingin membuat rencana untuk besok.",
        "sentenceNote": "参加[さんか]する berbentuk nonlampau. 明日[あした] menunjukkan bahwa yang ditanyakan adalah rencana besok.",
        "readingNote": "Dalam pesan, tanda ？ membuat 会[あ]う terbaca sebagai pertanyaan tentang rencana bertemu."
      },
      "usage": {
        "intro": "Mulailah dari hubungan dengan lawan bicara dan informasi yang ingin kamu dapatkan.",
        "titles": [
          "Pilih ragam",
          "Pilih bentuk predikat",
          "Tandai pertanyaan"
        ],
        "examplesHeading": "Contoh pertanyaan",
        "examples": [
          {
            "label": "Menanyakan rencana ke teman",
            "ja": "今晩[こんばん]、映画[えいが]を見[み]る？",
            "translation": "Malam ini mau nonton film?"
          },
          {
            "label": "Menanyakan kesan dengan kata sifat",
            "ja": "そのケーキ、おいしい？",
            "translation": "Kue itu enak?"
          }
        ]
      },
      "comparison": {
        "intro": "Kedua pertanyaan mengecek rencana besok. Hubungan dengan lawan bicara menentukan pilihan ragam."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G127-Q4",
            "heading": "Mengecek rencana teman"
          },
          {
            "questionId": "G127-Q5",
            "heading": "Memahami pertanyaan teman"
          },
          {
            "questionId": "G127-Q6",
            "heading": "Memperbaiki pertanyaan tentang libur"
          },
          {
            "questionId": "G127-Q7",
            "heading": "Membaca pesan singkat"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "今日[きょう]",
            "translation": "hari ini"
          },
          {
            "ja": "もう",
            "translation": "sudah"
          },
          {
            "ja": "食[た]べる",
            "translation": "makan"
          }
        ],
        "rubric": [
          "Konteks hari ini jelas.",
          "Predikatnya memakai bentuk biasa lampau untuk menanyakan apakah kegiatan sudah terjadi.",
          "Tanda tanya menutup pertanyaan santai tanpa akhiran sopan atau partikel akhir tambahan."
        ],
        "writingHint": "Pilih bentuk yang menanyakan kegiatan yang mungkin sudah dilakukan hari ini."
      }
    }
  }
};
