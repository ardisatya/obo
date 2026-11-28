export default {
  "id": "G031",
  "title": "Menyebut titik akhir perjalanan dengan ～まで",
  "heading": "まで menunjukkan sampai di mana perjalanan berlangsung.",
  "definition": "Emi dan Nao membahas rencana perjalanan. Emi akan berjalan kaki ke stasiun, lalu naik kereta. Nao ingin tahu sampai di mana Emi akan berjalan kaki. Emi menjawab.",
  "meaningPage": {
    "layout": "particles",
    "examples": [
      {
        "label": "Menyebut batas berjalan kaki",
        "description": "Emi menyebut stasiun sebagai tempat ia berhenti berjalan kaki sebelum naik kereta.",
        "ja": "駅[えき]まで歩[ある]きます。",
        "translation": "Saya akan berjalan kaki sampai stasiun."
      }
    ],
    "note": "駅[えき]まで menjawab pertanyaan “Sampai di mana Emi berjalan kaki?”."
  },
  "particlePages": {
    "formation": {
      "heading": "Letakkan まで setelah frasa titik akhir.",
      "pattern": "[titik akhir] ＋ まで ＋ [verba pergerakan]",
      "explanation": "Sebut tempat yang menjadi batas, lalu tambahkan まで. Verba menunjukkan kegiatan yang dilakukan sampai tempat itu. Misalnya, 歩[ある]きます berarti “berjalan kaki”.",
      "rows": [
        {
          "use": "Batas berjalan kaki",
          "ja": "駅[えき]まで歩[ある]きます。",
          "translation": "Saya akan berjalan kaki sampai stasiun."
        },
        {
          "use": "Batas perjalanan dengan bus",
          "ja": "空港[くうこう]までバスで行[い]きます。",
          "translation": "Saya akan naik bus sampai bandara."
        },
        {
          "use": "Batas berupa frasa tempat lengkap",
          "ja": "公園[こうえん]の入口[いりぐち]まで歩[ある]きます。",
          "translation": "Saya akan berjalan kaki sampai pintu masuk taman."
        }
      ],
      "note": "Tempat dan tindakannya bisa berubah sesuai rute. Pada 公園[こうえん]の入口[いりぐち]まで, まで mengikuti seluruh frasa “pintu masuk taman”. Jika kendaraan disebut, バスで menunjukkan sarana dan 空港[くうこう]まで menunjukkan batas perjalanannya."
    },
    "examples": {
      "heading": "Temukan titik akhir di tiap situasi.",
      "sentence": {
        "label": "Menetapkan batas berjalan kaki",
        "ja": "公園[こうえん]まで歩[ある]きます。",
        "translation": "Kami akan berjalan kaki sampai taman."
      },
      "dialogue": {
        "label": "Menanyakan batas rute bus",
        "turns": [
          {
            "ja": "A: このバスはどこまで行[い]きますか。",
            "translation": "A: Bus ini sampai di mana?"
          },
          {
            "ja": "B: 空港[くうこう]まで行[い]きます。",
            "translation": "B: Sampai bandara."
          }
        ],
        "note": "A ingin tahu sejauh mana bus ini melaju. B menjawab dengan 空港[くうこう]まで karena bandara adalah pemberhentian terakhir bus itu. Busnya sudah jelas dari pertanyaan, jadi B dapat langsung menyebut batas rute."
      },
      "reading": {
        "label": "Mengenali batas saat berganti kendaraan",
        "ja": "駅[えき]までバスで行[い]きます。学校[がっこう]の近[ちか]くまで電車[でんしゃ]で行[い]きます。",
        "translation": "Saya akan naik bus sampai stasiun. Saya akan naik kereta sampai dekat sekolah."
      }
    },
    "usage": {
      "heading": "Tentukan batas bagian perjalanan yang dibahas.",
      "steps": [
        "Cari tindakan atau kendaraan yang sedang dibicarakan. Dalam satu rute, bagian berjalan kaki dan bagian naik kereta bisa berakhir di tempat yang berbeda.",
        "Tanyakan “Sampai di mana kegiatan itu berlangsung?”. Letakkan まで setelah seluruh frasa yang menyebut tempat tersebut."
      ],
      "borderlineTitle": "Saat titik akhir juga bisa disebut sebagai tujuan",
      "cases": [
        {
          "ja": "駅[えき]まで行[い]きます。",
          "description": "Stasiun adalah batas bagian perjalanan yang ditempuh bersama."
        },
        {
          "ja": "駅[えき]に行[い]きます。",
          "description": "Stasiun adalah tempat yang dituju."
        },
        {
          "ja": "駅[えき]へ行[い]きます。",
          "description": "Stasiun adalah tempat yang dituju."
        }
      ],
      "note": "Ketiga kalimat wajar. に dan へ dapat menyebut stasiun sebagai tempat yang dituju. まで menyajikan stasiun sebagai batas perjalanan bersama yang sedang dibicarakan. Apa yang Emi lakukan setelah tiba perlu diketahui dari konteks atau kalimat berikutnya."
    },
    "comparison": {
      "heading": "Titik awal dan titik akhir dalam satu rute.",
      "leftLabel": "から untuk titik awal",
      "rightLabel": "まで untuk titik akhir",
      "rows": [
        {
          "aspect": "Frasa pada rute ini",
          "left": "家[いえ]から",
          "right": "駅[えき]まで"
        },
        {
          "aspect": "Pertanyaan yang dijawab",
          "left": "Dari mana mulai berjalan?",
          "right": "Sampai di mana berjalan?"
        },
        {
          "aspect": "Peran dalam 歩[ある]きます",
          "left": "Perjalanan dengan berjalan kaki dimulai di rumah.",
          "right": "Bagian berjalan kaki berakhir di stasiun."
        }
      ],
      "mistakesHeading": "Periksa batas rute.",
      "mistakes": [
        {
          "label": "Arah rute terbalik",
          "kind": "context",
          "wrong": "駅[えき]から歩[ある]きます。",
          "right": "駅[えき]まで歩[ある]きます。",
          "reason": "Jika maksudnya berjalan kaki hingga tiba di stasiun, から keliru arah karena menjadikan stasiun titik berangkat. Gunakan まで untuk menandai titik akhir perjalanan."
        },
        {
          "label": "Sarana dan tujuan akhir",
          "kind": "alternative",
          "wrong": "空港[くうこう]バスで行[い]きます。",
          "right": "空港[くうこう]までバスで行[い]きます。",
          "reason": "空港[くうこう]バスで menyebut sarana, yaitu bus bandara. Untuk menyebut bandara sebagai batas perjalanan dan bus sebagai sarana, gunakan 空港[くうこう]まで dan バスで."
        }
      ]
    },
    "practice": {
      "heading": "Cek pemahamanmu.",
      "intro": "Baca situasinya, lalu tentukan bagian perjalanan dan batas yang dimaksud."
    },
    "summary": {
      "heading": "Yang perlu diingat.",
      "points": [
        "Gunakan まで setelah seluruh frasa tempat yang menjadi batas pergerakan.",
        "Dalam rute bertahap, cari batas untuk tindakan atau kendaraan yang ditanyakan.",
        "Pada pola [asal]＋から ＋ [titik akhir]＋まで, から memberi titik awal dan まで memberi titik akhir."
      ],
      "production": {
        "heading": "Jelaskan sampai di mana kamu berjalan kaki.",
        "prompt": "Kamu akan berjalan kaki sampai perpustakaan. Di sana kamu akan dijemput teman untuk melanjutkan perjalanan. Tulis satu kalimat sopan dengan まで yang menyebut batas bagian berjalan kaki."
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "駅[えき]まで歩[ある]きます。",
          "translation": "Saya akan berjalan kaki sampai stasiun."
        },
        "explanation": "駅[えき]まで menunjukkan seberapa jauh Emi akan berjalan kaki. Tindakan 歩[ある]きます berlangsung sampai Emi mencapai stasiun.",
        "conclusion": "Dari pembicaraan sebelumnya, Nao sudah tahu bahwa Emi akan naik kereta setelah sampai di stasiun.",
        "note": {
          "heading": "Cari batas untuk tindakan yang disebut.",
          "body": "Mulai dari 歩[ある]きます, “berjalan kaki”, lalu tanyakan “Sampai di mana Emi berjalan kaki?”. Jawabannya adalah 駅[えき]まで, “sampai stasiun”."
        },
        "contrast": {
          "heading": "Awal dan akhir rute",
          "body": "Jika Emi juga menyebut 家[いえ]から, frasa itu menjawab “Mulai dari mana?”. 駅[えき]まで tetap menjawab “Sampai di mana?”."
        }
      },
      "formation": {
        "intro": "Sebut tempat yang menjadi batas, lalu tambahkan まで. Verba menunjukkan kegiatan yang dilakukan sampai tempat itu. Misalnya, 歩[ある]きます berarti “berjalan kaki”.",
        "parts": [
          {
            "form": "[titik akhir]",
            "label": "Tempat yang menjadi batas kegiatan"
          },
          {
            "form": "まで",
            "label": "Penanda batas tempat"
          },
          {
            "form": "[verba pergerakan]",
            "label": "Kegiatan yang dilakukan sampai tempat itu"
          }
        ],
        "worked": {
          "parts": [
            "駅[えき]",
            "まで",
            "歩[ある]きます。"
          ],
          "translation": "Saya akan berjalan kaki sampai stasiun."
        },
        "rowsHeading": "Hubungkan kegiatan dengan titik akhirnya.",
        "headers": {
          "type": "Situasi",
          "example": "Titik akhir dan tindakan",
          "translation": "Arti"
        },
        "typeNote": "空港[くうこう] berarti “bandara”. 公園[こうえん]の入口[いりぐち] berarti “pintu masuk taman”.",
        "questionHeading": "Menanyakan batas berjalan kaki.",
        "questionContext": "Nao sudah tahu Emi akan berjalan kaki sebelum naik kereta. Ia ingin tahu di mana bagian berjalan kaki berakhir.",
        "turns": [
          {
            "label": "A",
            "ja": "どこまで歩[ある]きますか。",
            "translation": "Kamu akan berjalan kaki sampai di mana?"
          },
          {
            "label": "B",
            "ja": "駅[えき]まで歩[ある]きます。",
            "translation": "Saya akan berjalan kaki sampai stasiun."
          }
        ],
        "answerNote": "どこまで meminta batas tempat. Emi mengisi bagian yang ditanyakan dengan 駅[えき]まで.",
        "noteHeading": "Satu frasa tempat di depan まで."
      },
      "examples": {
        "intro": "Mulai dari tindakan yang disebut. Temukan tempat berakhirnya kegiatan itu pada setiap contoh.",
        "sentenceContext": "Sebelum berolahraga, Rina dan temannya sepakat berjalan kaki sampai taman. Di sana mereka akan beristirahat.",
        "dialogueContext": "Seorang penumpang sedang memilih bus. Ia ingin tahu seberapa jauh bus di depannya melaju. Pengemudi menjelaskan bahwa pemberhentian terakhir bus itu adalah bandara.",
        "readingContext": "Ken mencatat rute berangkat sekolah. Ia akan turun dari bus di stasiun, lalu naik kereta sampai pemberhentian yang paling dekat dengan sekolahnya.",
        "sentenceNote": "公園[こうえん]まで menentukan batas bagian berjalan kaki. Dari konteks, taman juga merupakan tempat mereka beristirahat.",
        "readingNote": "駅[えき]まで menjadi batas perjalanan dengan bus. 学校[がっこう]の近[ちか]くまで berarti “sampai dekat sekolah” dan menjadi batas perjalanan dengan kereta. バスで dan 電車[でんしゃ]で menunjukkan kendaraan masing-masing."
      },
      "usage": {
        "intro": "Pilih frasa berdasarkan informasi yang sedang dibutuhkan. Tempat yang sama bisa disebut sebagai tujuan atau sebagai batas suatu bagian perjalanan.",
        "titles": [
          "Bagian perjalanan mana yang dibicarakan?",
          "Di mana bagian itu berakhir?"
        ],
        "examplesHeading": "Tiga cara menyebut stasiun.",
        "context": "Emi dan Nao berjalan bersama sampai stasiun. Di sana mereka akan berpisah. Nao akan naik kereta. Saat menjelaskan sampai di mana ia akan ikut berjalan bersama Nao, Emi menyebut stasiun dengan まで.",
        "examples": [
          {
            "label": "Stasiun sebagai batas bagian perjalanan bersama",
            "ja": "駅[えき]まで行[い]きます。",
            "translation": "Saya akan pergi sampai stasiun."
          },
          {
            "label": "Stasiun sebagai tujuan dengan に",
            "ja": "駅[えき]に行[い]きます。",
            "translation": "Saya akan pergi ke stasiun."
          },
          {
            "label": "Stasiun sebagai tujuan dengan へ",
            "ja": "駅[えき]へ行[い]きます。",
            "translation": "Saya akan pergi ke stasiun."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua frasa menjelaskan tindakan 歩[ある]きます. Jika temanmu hanya bertanya sejauh mana kamu akan berjalan, 駅[えき]まで歩[ある]きます。 sudah menjawab pertanyaannya.",
        "context": "家[いえ]から駅[えき]まで歩[ある]きます。 (“Saya akan berjalan kaki dari rumah sampai stasiun.”)"
      },
      "practice": {
        "headings": [
          {
            "questionId": "G031-Q4",
            "heading": "Memilih penanda batas tujuan dalam percakapan"
          },
          {
            "questionId": "G031-Q5",
            "heading": "Menentukan pasangan batas awal dan akhir"
          },
          {
            "questionId": "G031-Q6",
            "heading": "Susun kalimat rentang perjalanan dengan ★"
          },
          {
            "questionId": "G031-Q7",
            "heading": "Tulis rentang rute dari stasiun sampai kampus"
          },
          {
            "questionId": "G031-Q8",
            "heading": "Jawab pertanyaan tentang stasiun tujuan akhir"
          }
        ]
      },
      "summary": {
        "reminder": {
          "ja": "駅[えき]まで歩[ある]きます。",
          "translation": "Saya akan berjalan kaki sampai stasiun."
        },
        "given": [
          {
            "ja": "図書館[としょかん]",
            "translation": "perpustakaan"
          },
          {
            "ja": "歩[ある]きます",
            "translation": "berjalan kaki"
          }
        ],
        "rubric": [
          "Perpustakaan disebut sebagai batas bagian berjalan kaki.",
          "まで muncul setelah seluruh frasa yang menyebut tempat itu.",
          "Tindakan berjalan kaki dinyatakan dengan 歩[ある]きます dalam bentuk sopan."
        ],
        "writingHint": "Sebutkan batas berjalan kaki dalam satu kalimat."
      }
    }
  },
  "indonesianContrast": "Dalam “sampai stasiun”, kata “sampai” mendahului tempatnya. Dalam 駅[えき]まで, まで mengikuti frasa tempat dan menunjukkan di mana bagian berjalan kaki berakhir.",
  "meaning": "Emi dan Nao membahas rencana perjalanan. Emi akan berjalan kaki ke stasiun, lalu naik kereta. Nao ingin tahu sampai di mana Emi akan berjalan kaki. Emi menjawab.\n\n駅[えき]まで menunjukkan seberapa jauh Emi akan berjalan kaki. Tindakan 歩[ある]きます berlangsung sampai Emi mencapai stasiun. Dari pembicaraan sebelumnya, Nao sudah tahu bahwa Emi akan naik kereta setelah sampai di stasiun.",
  "visual": {
    "kind": "focus",
    "caption": "Temukan batas bagian perjalanan yang ditempuh Emi dengan berjalan kaki.",
    "items": [
      {
        "label": "Titik akhir",
        "form": "駅[えき]",
        "description": "Stasiun, tempat bagian perjalanan dengan berjalan kaki berakhir."
      },
      {
        "label": "Penanda batas tempat",
        "form": "まで",
        "description": "Menandai batas tempat untuk tindakan yang disebut."
      },
      {
        "label": "Pergerakan",
        "form": "歩[ある]きます。",
        "description": "Berjalan kaki, dalam bentuk sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Cari tindakan atau kendaraan yang sedang dibicarakan. Dalam satu rute, bagian berjalan kaki dan bagian naik kereta bisa berakhir di tempat yang berbeda.",
      "Tanyakan “Sampai di mana kegiatan itu berlangsung?”. Letakkan まで setelah seluruh frasa yang menyebut tempat tersebut."
    ],
    "borderline": {
      "situation": "Emi dan Nao berjalan bersama sampai stasiun. Di sana mereka akan berpisah. Nao akan naik kereta. Saat menjelaskan sampai di mana ia akan ikut berjalan bersama Nao, Emi menyebut stasiun dengan まで.",
      "choice": "駅[えき]まで行[い]きます。",
      "reason": "Ketiga kalimat wajar. に dan へ dapat menyebut stasiun sebagai tempat yang dituju. まで menyajikan stasiun sebagai batas perjalanan bersama yang sedang dibicarakan. Apa yang Emi lakukan setelah tiba perlu diketahui dari konteks atau kalimat berikutnya."
    }
  },
  "comparison": {
    "title": "Titik awal dan titik akhir dalam satu rute.",
    "leftLabel": "から untuk titik awal",
    "rightLabel": "まで untuk titik akhir",
    "rows": [
      {
        "aspect": "Frasa pada rute ini",
        "left": "家[いえ]から",
        "right": "駅[えき]まで"
      },
      {
        "aspect": "Pertanyaan yang dijawab",
        "left": "Dari mana mulai berjalan?",
        "right": "Sampai di mana berjalan?"
      },
      {
        "aspect": "Peran dalam 歩[ある]きます",
        "left": "Perjalanan dengan berjalan kaki dimulai di rumah.",
        "right": "Bagian berjalan kaki berakhir di stasiun."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Sebelum berolahraga, Rina dan temannya sepakat berjalan kaki sampai taman. Di sana mereka akan beristirahat.",
      "ja": "公園[こうえん]まで歩[ある]きます。",
      "translation": "Kami akan berjalan kaki sampai taman.",
      "note": "公園[こうえん]まで menentukan batas bagian berjalan kaki. Dari konteks, taman juga merupakan tempat mereka beristirahat."
    },
    {
      "kind": "dialogue",
      "context": "Seorang penumpang sedang memilih bus. Ia ingin tahu seberapa jauh bus di depannya melaju. Pengemudi menjelaskan bahwa pemberhentian terakhir bus itu adalah bandara.",
      "ja": "A: このバスはどこまで行[い]きますか。\nB: 空港[くうこう]まで行[い]きます。",
      "translation": "A: Bus ini sampai di mana?\nB: Sampai bandara.",
      "note": "A ingin tahu sejauh mana bus ini melaju. B menjawab dengan 空港[くうこう]まで karena bandara adalah pemberhentian terakhir bus itu. Busnya sudah jelas dari pertanyaan, jadi B dapat langsung menyebut batas rute."
    },
    {
      "kind": "reading",
      "context": "Ken mencatat rute berangkat sekolah. Ia akan turun dari bus di stasiun, lalu naik kereta sampai pemberhentian yang paling dekat dengan sekolahnya.",
      "ja": "駅[えき]までバスで行[い]きます。学校[がっこう]の近[ちか]くまで電車[でんしゃ]で行[い]きます。",
      "translation": "Saya akan naik bus sampai stasiun. Saya akan naik kereta sampai dekat sekolah.",
      "note": "駅[えき]まで menjadi batas perjalanan dengan bus. 学校[がっこう]の近[ちか]くまで berarti “sampai dekat sekolah” dan menjadi batas perjalanan dengan kereta. バスで dan 電車[でんしゃ]で menunjukkan kendaraan masing-masing."
    }
  ],
  "production": {
    "prompt": "Kamu akan berjalan kaki sampai perpustakaan. Di sana kamu akan dijemput teman untuk melanjutkan perjalanan. Tulis satu kalimat sopan dengan まで yang menyebut batas bagian berjalan kaki.",
    "given": [
      "図書館[としょかん] — perpustakaan",
      "歩[ある]きます — berjalan kaki"
    ],
    "rubric": [
      "Perpustakaan disebut sebagai batas bagian berjalan kaki.",
      "まで muncul setelah seluruh frasa yang menyebut tempat itu.",
      "Tindakan berjalan kaki dinyatakan dengan 歩[ある]きます dalam bentuk sopan."
    ],
    "sample": "図書館[としょかん]まで歩[ある]きます。",
    "translation": "Saya akan berjalan kaki sampai perpustakaan.",
    "note": "図書館[としょかん]まで menunjukkan di mana bagian berjalan kaki berakhir. Informasi tentang penjemputan berasal dari situasinya."
  },
  "questions": [
    {
      "skill": "context",
      "prompt": "Baca percakapan tentang lama perjalanan berikut, lalu pilih partikel yang tepat.",
      "stem": "A：うちから駅[えき]＿＿歩[ある]いて十分[じゅっぷん]です。\nB：近[ちか]いですね。",
      "options": [
        "から",
        "まで",
        "で",
        "と"
      ],
      "answer": 1,
      "feedback": [
        "から sudah dipakai pada うちから sebagai titik awal; bagian setelah 駅[えき] memerlukan penanda batas akhir.",
        "Tepat. うちから駅[えき]まで menyatakan rentang dari rumah sampai stasiun.",
        "で menandai sarana atau tempat kegiatan, bukan batas akhir jarak.",
        "と menandai pendamping orang, bukan batas tempat."
      ]
    },
    {
      "skill": "nuance",
      "prompt": "Baca percakapan di stasiun berikut dan pilih kata tanya yang tepat untuk ucapan A.",
      "stem": "A：この電車[でんしゃ]は、＿＿行[い]きますか。\nB：大阪[おおさか]まで行[い]きます。",
      "options": [
        "どこから",
        "どこまで",
        "だれと",
        "なんで"
      ],
      "answer": 1,
      "feedback": [
        "どこから menanyakan titik awal, sedangkan jawaban B menyebut batas akhir 大阪[おおさか]まで.",
        "Tepat. どこまで menanyakan batas akhir tujuan, sesuai dengan jawaban 大阪[おおさか]まで.",
        "だれと menanyakan pendamping orang, bukan batas rute kereta.",
        "なんで menanyakan alat transportasi, padahal kereta sudah disebut sebagai subjeknya."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut menjadi kalimat tentang rute sampai bandara.",
      "stem": "",
      "starOrder": {
        "before": "駅[えき]から",
        "after": "行[い]きます。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "バス",
        "空港[くうこう]",
        "で",
        "まで"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya 駅[えき]から空港[くうこう]までバスで行[い]きます。",
        "空港[くうこう] berada di slot pertama setelah 駅[えき]から untuk membentuk batas tujuan.",
        "で mengikuti バス di slot terakhir tepat sebelum 行[い]きます.",
        "まで langsung mengikuti 空港[くうこう] pada slot kedua."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut mengenai rentang perjalanan dengan bus.",
      "stem": "",
      "explanation": "Pasangkan titik awal から dan batas akhir まで: 駅[えき]から大学[だいがく]まで.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "",
            "after": "バスで行[い]きます。"
          }
        ],
        "cues": [
          "dari stasiun (駅[えき]) sampai universitas (大学[だいがく])"
        ],
        "accepted": [
          [
            "駅[えき]から大学[だいがく]まで"
          ]
        ],
        "sample": "駅[えき]から大学[だいがく]までバスで行[い]きます。",
        "traps": [
          {
            "patterns": [
              "駅[えき]まで大学[だいがく]から"
            ],
            "feedback": "Urutannya titik awal diikuti から, lalu batas akhir diikuti まで: 駅[えき]から大学[だいがく]まで."
          },
          {
            "patterns": [
              "駅[えき]から大学[だいがく]に",
              "駅[えき]から大学[だいがく]へ"
            ],
            "feedback": "Untuk menyatakan rentang “dari … sampai …”, pasangkan から dan まで: 駅[えき]から大学[だいがく]まで."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Jawab pertanyaan penumpang mengenai stasiun akhir kereta ini.",
      "stem": "",
      "explanation": "Gunakan tujuan akhir + まで + 行[い]きます: 京都[きょうと]まで行[い]きます.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "この電車[でんしゃ]は、どこまで行[い]きますか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "sampai Kyoto (京都[きょうと])"
        ],
        "accepted": [
          [
            "京都[きょうと]まで行[い]きます"
          ],
          [
            "京都[きょうと]までです"
          ]
        ],
        "sample": "京都[きょうと]まで行[い]きます。",
        "traps": [
          {
            "patterns": [
              "京都[きょうと]から行[い]きます"
            ],
            "feedback": "から berarti “dari Kyoto”, sedangkan pertanyaan どこまで menanyakan batas akhir. Tulis 京都[きょうと]まで行[い]きます."
          }
        ]
      }
    }
  ],
  "summary": [
    "Gunakan まで setelah seluruh frasa tempat yang menjadi batas pergerakan.",
    "Dalam rute bertahap, cari batas untuk tindakan atau kendaraan yang ditanyakan.",
    "Pada pola [asal]＋から ＋ [titik akhir]＋まで, から memberi titik awal dan まで memberi titik akhir."
  ]
};
