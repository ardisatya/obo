export default {
  "id": "G030",
  "title": "Menyebut tempat asal dengan ～から",
  "heading": "から menunjukkan dari mana perjalanan dimulai.",
  "definition": "Seorang penumpang menuju bandara melihat beberapa lokasi pemberhentian di peta. Ia bertanya kepada petugas dari mana busnya berangkat. Petugas menunjuk stasiun dan menjawab.",
  "meaningPage": {
    "layout": "particles",
    "examples": [
      {
        "label": "Menyebut tempat berangkat bus",
        "description": "Petugas memberi tahu penumpang bahwa bus berangkat dari stasiun.",
        "ja": "バスは駅[えき]から出発[しゅっぱつ]します。",
        "translation": "Bus berangkat dari stasiun."
      }
    ],
    "note": "駅[えき]から menjawab pertanyaan “Dari mana bus berangkat?”."
  },
  "particlePages": {
    "formation": {
      "heading": "Letakkan から setelah frasa tempat asal.",
      "pattern": "[topik dengan は] ＋ [tempat asal] ＋ から ＋ [verba pergerakan]",
      "explanation": "Pola intinya adalah (tempat asal) ＋ から ＋ (verba pergerakan). Topik dapat disebut dengan は jika perlu. Tempat asal dapat berupa satu kata, seperti 駅[えき], atau frasa lengkap, seperti 町[まち]の駅[えき] (“stasiun di kota”).",
      "rows": [
        {
          "use": "Tempat asal dan tindakan bus",
          "ja": "バスは駅[えき]から出発[しゅっぱつ]します。",
          "translation": "Bus berangkat dari stasiun."
        },
        {
          "use": "Topik sudah diketahui",
          "ja": "駅[えき]から出発[しゅっぱつ]します。",
          "translation": "Berangkat dari stasiun."
        },
        {
          "use": "Asal berupa frasa tempat lengkap",
          "ja": "電車[でんしゃ]は町[まち]の駅[えき]から出発[しゅっぱつ]します。",
          "translation": "Kereta berangkat dari stasiun di kota."
        }
      ],
      "note": "Letakkan から setelah seluruh frasa tempat, seperti pada 町[まち]の駅[えき]から. Tempat dan tindakan bisa berubah mengikuti rute yang dibicarakan."
    },
    "examples": {
      "heading": "Temukan tempat asal di tiap situasi.",
      "sentence": {
        "label": "Menyebut asal perjalanan ke taman",
        "ja": "学校[がっこう]から公園[こうえん]へ行[い]きます。",
        "translation": "Saya pergi dari sekolah ke taman."
      },
      "dialogue": {
        "label": "Menanyakan tempat asal setelah tiba",
        "turns": [
          {
            "ja": "A: どこから来[き]ましたか。",
            "translation": "A: Kamu datang dari mana?"
          },
          {
            "ja": "B: 家[いえ]から来[き]ました。",
            "translation": "B: Saya datang dari rumah."
          }
        ],
        "note": "A menanyakan titik asal dengan どこから. B mengisinya dengan 家[いえ]から. 来[き]ました berarti “datang” dalam dialog ini. Keduanya sedang berada di sekolah, tempat B tiba."
      },
      "reading": {
        "label": "Membaca rute dengan dua bagian",
        "ja": "家[いえ]から駅[えき]へ行[い]きます。駅[えき]から電車[でんしゃ]で町[まち]へ行[い]きます。",
        "translation": "Saya pergi dari rumah ke stasiun. Dari stasiun, saya naik kereta ke kota."
      }
    },
    "usage": {
      "heading": "Tentukan perjalanan yang sedang dibahas.",
      "steps": [
        "Temukan perjalanan yang sedang dibicarakan. Jika pertanyaan menyebut kendaraan tertentu, perhatikan tempat seseorang mulai naik kendaraan itu.",
        "Mulai dari verba pergerakan dan tanyakan “Dari mana?”. Letakkan から setelah seluruh frasa yang menjawab pertanyaan tersebut."
      ],
      "borderlineTitle": "Saat tempat asal bergantung pada bagian perjalanan",
      "cases": [
        {
          "ja": "駅[えき]からバスで空港[くうこう]へ行[い]きます。",
          "description": "Rina memulai bagian perjalanan naik bus di stasiun."
        },
        {
          "ja": "家[いえ]から駅[えき]へ行[い]きます。",
          "description": "Rina berangkat dari rumah menuju stasiun."
        }
      ],
      "note": "駅[えき]から menjawab pertanyaan tentang bagian perjalanan naik bus. バスで menyebut kendaraannya. 家[いえ]から pada kalimat kedua menyebut asal ketika Rina membicarakan bagian dari rumah ke stasiun. Rumah juga merupakan titik awal perjalanan Rina secara keseluruhan."
    },
    "comparison": {
      "heading": "Tempat asal dan tujuan dalam satu rute.",
      "leftLabel": "から untuk tempat asal",
      "rightLabel": "へ untuk tujuan",
      "rows": [
        {
          "aspect": "Frasa pada rute ini",
          "left": "駅[えき]から",
          "right": "空港[くうこう]へ"
        },
        {
          "aspect": "Pertanyaan yang dijawab",
          "left": "Dari mana bus berangkat?",
          "right": "Ke mana bus pergi?"
        },
        {
          "aspect": "Peran tempat",
          "left": "Stasiun adalah titik awal.",
          "right": "Bandara adalah tempat yang dituju."
        }
      ],
      "mistakesHeading": "Cocokkan arah dengan jadwal.",
      "mistakes": [
        {
          "label": "Menyesuaikan arah rute",
          "context": "Jadwal menunjukkan bahwa bus berangkat dari stasiun menuju bandara.",
          "wrong": "バスは空港[くうこう]から駅[えき]へ行[い]きます。",
          "right": "バスは駅[えき]から空港[くうこう]へ行[い]きます。",
          "reason": "Kalimat awal gramatikal untuk perjalanan dari bandara ke stasiun. Pada jadwal ini, stasiun adalah asal dan bandara adalah tujuan. Pilih 駅[えき]から untuk tempat asal dan 空港[くうこう]へ untuk tujuan.",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Cek pemahamanmu.",
      "intro": "Baca situasinya, lalu tentukan tempat berangkat dan tujuan untuk perjalanan yang sedang dibicarakan."
    },
    "summary": {
      "heading": "Yang perlu diingat.",
      "points": [
        "Letakkan から setelah seluruh frasa tempat yang menjadi titik awal pergerakan.",
        "Dalam perjalanan bertahap, cari titik awal bagian yang sedang ditanyakan.",
        "Ketika asal dan tujuan disebut bersama, baca [tempat asal]＋から untuk “Dari mana?” dan [tujuan]＋へ untuk “Ke mana?”."
      ],
      "production": {
        "heading": "Ceritakan rute perjalananmu.",
        "prompt": "Seorang teman ingin tahu rute yang akan kamu tempuh setelah mengembalikan buku. Kamu pergi dari perpustakaan ke taman. Tulis satu kalimat sopan yang menyebut asal dengan から dan menyampaikan tujuan."
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "バスは駅[えき]から出発[しゅっぱつ]します。",
          "translation": "Bus berangkat dari stasiun."
        },
        "explanation": "バスは menyebut bus yang sedang dibahas. 駅[えき]から menandai stasiun sebagai titik awal bagi tindakan 出発[しゅっぱつ]します, “berangkat”.",
        "conclusion": "Kini penumpang tahu di mana harus menunggu bus. Untuk mengetahui tujuan bus, ia perlu informasi lain, misalnya nama tujuan pada papan rute.",
        "note": {
          "heading": "Mulai dari tindakan yang disebut.",
          "body": "Dari 出発[しゅっぱつ]します, tanyakan “Dari mana bus berangkat?”. Frasa 駅[えき]から memberi lokasinya."
        },
        "contrast": {
          "heading": "Titik awal dan arah perjalanan",
          "body": "Jika petugas juga ingin menyebut tujuan, 空港[くうこう]へ berarti “ke bandara”. Frasa itu memberi informasi tujuan, sementara 駅[えき]から menyebut titik awal."
        }
      },
      "formation": {
        "intro": "Pola intinya adalah (tempat asal) ＋ から ＋ (verba pergerakan). Topik dapat disebut dengan は jika perlu. Tempat asal dapat berupa satu kata, seperti 駅[えき], atau frasa lengkap, seperti 町[まち]の駅[えき] (“stasiun di kota”).",
        "parts": [
          {
            "form": "[topik dengan は]",
            "label": "Hal yang sedang dibicarakan"
          },
          {
            "form": "[tempat asal]",
            "label": "Tempat pergerakan dimulai"
          },
          {
            "form": "から",
            "label": "Penanda tempat asal"
          },
          {
            "form": "[verba pergerakan]",
            "label": "Tindakan dalam bentuk sopan"
          }
        ],
        "worked": {
          "parts": [
            "バスは",
            "駅[えき]",
            "から",
            "出発[しゅっぱつ]します。"
          ],
          "translation": "Bus berangkat dari stasiun."
        },
        "rowsHeading": "Susun kalimat sesuai tempat asal.",
        "headers": {
          "type": "Informasi yang disampaikan",
          "example": "Tempat asal dan tindakan",
          "translation": "Arti"
        },
        "typeNote": "出発[しゅっぱつ]します berarti “berangkat”. 電車[でんしゃ] berarti “kereta”.",
        "questionHeading": "Menanyakan tempat keberangkatan.",
        "questionContext": "Penumpang dan petugas sudah sama-sama tahu bus mana yang sedang dibicarakan.",
        "turns": [
          {
            "label": "A",
            "ja": "バスはどこから出発[しゅっぱつ]しますか。",
            "translation": "Bus berangkat dari mana?"
          },
          {
            "label": "B",
            "ja": "駅[えき]から出発[しゅっぱつ]します。",
            "translation": "Berangkat dari stasiun."
          }
        ],
        "answerNote": "どこから menanyakan tempat asal. B memberi informasi itu dengan 駅[えき]から dan menyebut tindakan berangkat. Frasa バスは boleh dihilangkan dari jawaban karena A sudah menyebut busnya.",
        "noteHeading": "Satu frasa tempat di depan から."
      },
      "examples": {
        "intro": "Perhatikan bagaimana tempat asal disebut sebelum berangkat, setelah tiba, dan ketika perjalanan berganti bagian.",
        "sentenceContext": "Nao akan berangkat dari sekolah menuju taman. Saat seorang teman menanyakan rutenya, Nao menyebut tempat berangkat sekaligus tujuan. 公園[こうえん] berarti “taman”.",
        "dialogueContext": "Dua murid bertemu di sekolah. A sedang mencatat dari mana teman-temannya berangkat pagi ini. B baru tiba.",
        "readingContext": "Emi menulis rencana pergi ke kota. Catatan ini menyebut tempat ia berangkat dan tempat ia naik kereta.",
        "sentenceNote": "学校[がっこう]から menunjukkan tempat Nao memulai perjalanan. 公園[こうえん]へ memberi tahu ke mana Nao pergi.",
        "readingNote": "Stasiun punya dua peran. Pada kalimat pertama, 駅[えき]へ menandai tujuan dari rumah. Pada kalimat kedua, 駅[えき]から menandai titik awal bagian perjalanan naik kereta. 電車[でんしゃ]で menyebut kendaraan untuk bagian kedua."
      },
      "usage": {
        "intro": "Satu perjalanan dapat terdiri dari beberapa bagian. Pilih titik awal sesuai bagian yang ditanyakan.",
        "titles": [
          "Bagian perjalanan mana yang dimaksud?",
          "Di mana pergerakan itu dimulai?"
        ],
        "examplesHeading": "Dua titik awal dalam perjalanan Rina.",
        "context": "Rina berjalan dari rumah ke stasiun, lalu naik bus ke bandara. Temannya sudah tahu bahwa Rina berangkat dari rumah. Ia ingin tahu tempat Rina mulai naik bus.",
        "examples": [
          {
            "label": "Bagian perjalanan dengan bus",
            "ja": "駅[えき]からバスで空港[くうこう]へ行[い]きます。",
            "translation": "Dari stasiun, saya naik bus ke bandara."
          },
          {
            "label": "Bagian perjalanan menuju stasiun",
            "ja": "家[いえ]から駅[えき]へ行[い]きます。",
            "translation": "Saya pergi dari rumah ke stasiun."
          }
        ]
      },
      "comparison": {
        "intro": "Pada jadwal ini, bus bergerak dari stasiun menuju bandara. Baca tiap tempat bersama partikel yang mengikutinya untuk memahami arah rute.",
        "context": "バスは駅[えき]から空港[くうこう]へ行[い]きます。 (“Bus pergi dari stasiun ke bandara.”)"
      },
      "practice": {
        "headings": [
          {
            "questionId": "G030-Q4",
            "heading": "Membedakan asal keberangkatan dan tujuan"
          },
          {
            "questionId": "G030-Q5",
            "heading": "Membaca titik awal dalam percakapan asal"
          },
          {
            "questionId": "G030-Q6",
            "heading": "Susun kalimat titik keberangkatan dengan ★"
          },
          {
            "questionId": "G030-Q7",
            "heading": "Tulis keterangan naik bus dari stasiun"
          },
          {
            "questionId": "G030-Q8",
            "heading": "Jawab pertanyaan tentang tempat berangkat bus"
          }
        ]
      },
      "summary": {
        "reminder": {
          "ja": "バスは駅[えき]から出発[しゅっぱつ]します。",
          "translation": "Bus berangkat dari stasiun."
        },
        "given": [
          {
            "ja": "図書館[としょかん]",
            "translation": "perpustakaan"
          },
          {
            "ja": "公園[こうえん]",
            "translation": "taman"
          },
          {
            "ja": "行[い]きます",
            "translation": "pergi"
          }
        ],
        "rubric": [
          "Tempat asalnya perpustakaan dan から muncul setelah seluruh frasa tempat asal.",
          "Tujuannya taman, ditandai dengan へ atau に.",
          "Tindakan pergi dinyatakan dengan 行[い]きます dalam bentuk sopan."
        ],
        "writingHint": "Sebutkan tempat berangkat dan tujuan dalam satu kalimat."
      }
    }
  },
  "indonesianContrast": "Dalam “dari stasiun”, kata “dari” mendahului tempatnya. Dalam 駅[えき]から, から mengikuti frasa tempat. Kedua ungkapan menunjuk tempat awal perjalanan dalam contoh bus.",
  "meaning": "Seorang penumpang menuju bandara melihat beberapa lokasi pemberhentian di peta. Ia bertanya kepada petugas dari mana busnya berangkat. Petugas menunjuk stasiun dan menjawab.\n\nバスは menyebut bus yang sedang dibahas. 駅[えき]から menandai stasiun sebagai titik awal bagi tindakan 出発[しゅっぱつ]します, “berangkat”. Kini penumpang tahu di mana harus menunggu bus. Untuk mengetahui tujuan bus, ia perlu informasi lain, misalnya nama tujuan pada papan rute.",
  "visual": {
    "kind": "focus",
    "caption": "Temukan bagian yang menyebut titik awal perjalanan bus.",
    "items": [
      {
        "label": "Topik",
        "form": "バスは",
        "description": "Bus yang sedang ditanyakan penumpang."
      },
      {
        "label": "Tempat asal",
        "form": "駅[えき]",
        "description": "Stasiun, tempat bus memulai perjalanan."
      },
      {
        "label": "Penanda asal",
        "form": "から",
        "description": "Menghubungkan tempat asal dengan keberangkatan bus."
      },
      {
        "label": "Pergerakan",
        "form": "出発[しゅっぱつ]します。",
        "description": "Berangkat, dalam bentuk sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Temukan perjalanan yang sedang dibicarakan. Jika pertanyaan menyebut kendaraan tertentu, perhatikan tempat seseorang mulai naik kendaraan itu.",
      "Mulai dari verba pergerakan dan tanyakan “Dari mana?”. Letakkan から setelah seluruh frasa yang menjawab pertanyaan tersebut."
    ],
    "borderline": {
      "situation": "Rina berjalan dari rumah ke stasiun, lalu naik bus ke bandara. Temannya sudah tahu bahwa Rina berangkat dari rumah. Ia ingin tahu tempat Rina mulai naik bus.",
      "choice": "駅[えき]からバスで空港[くうこう]へ行[い]きます。",
      "reason": "駅[えき]から menjawab pertanyaan tentang bagian perjalanan naik bus. バスで menyebut kendaraannya. 家[いえ]から pada kalimat kedua menyebut asal ketika Rina membicarakan bagian dari rumah ke stasiun. Rumah juga merupakan titik awal perjalanan Rina secara keseluruhan."
    }
  },
  "comparison": {
    "title": "Tempat asal dan tujuan dalam satu rute.",
    "leftLabel": "から untuk tempat asal",
    "rightLabel": "へ untuk tujuan",
    "rows": [
      {
        "aspect": "Frasa pada rute ini",
        "left": "駅[えき]から",
        "right": "空港[くうこう]へ"
      },
      {
        "aspect": "Pertanyaan yang dijawab",
        "left": "Dari mana bus berangkat?",
        "right": "Ke mana bus pergi?"
      },
      {
        "aspect": "Peran tempat",
        "left": "Stasiun adalah titik awal.",
        "right": "Bandara adalah tempat yang dituju."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Nao akan berangkat dari sekolah menuju taman. Saat seorang teman menanyakan rutenya, Nao menyebut tempat berangkat sekaligus tujuan. 公園[こうえん] berarti “taman”.",
      "ja": "学校[がっこう]から公園[こうえん]へ行[い]きます。",
      "translation": "Saya pergi dari sekolah ke taman.",
      "note": "学校[がっこう]から menunjukkan tempat Nao memulai perjalanan. 公園[こうえん]へ memberi tahu ke mana Nao pergi."
    },
    {
      "kind": "dialogue",
      "context": "Dua murid bertemu di sekolah. A sedang mencatat dari mana teman-temannya berangkat pagi ini. B baru tiba.",
      "ja": "A: どこから来[き]ましたか。\nB: 家[いえ]から来[き]ました。",
      "translation": "A: Kamu datang dari mana?\nB: Saya datang dari rumah.",
      "note": "A menanyakan titik asal dengan どこから. B mengisinya dengan 家[いえ]から. 来[き]ました berarti “datang” dalam dialog ini. Keduanya sedang berada di sekolah, tempat B tiba."
    },
    {
      "kind": "reading",
      "context": "Emi menulis rencana pergi ke kota. Catatan ini menyebut tempat ia berangkat dan tempat ia naik kereta.",
      "ja": "家[いえ]から駅[えき]へ行[い]きます。駅[えき]から電車[でんしゃ]で町[まち]へ行[い]きます。",
      "translation": "Saya pergi dari rumah ke stasiun. Dari stasiun, saya naik kereta ke kota.",
      "note": "Stasiun punya dua peran. Pada kalimat pertama, 駅[えき]へ menandai tujuan dari rumah. Pada kalimat kedua, 駅[えき]から menandai titik awal bagian perjalanan naik kereta. 電車[でんしゃ]で menyebut kendaraan untuk bagian kedua."
    }
  ],
  "production": {
    "prompt": "Seorang teman ingin tahu rute yang akan kamu tempuh setelah mengembalikan buku. Kamu pergi dari perpustakaan ke taman. Tulis satu kalimat sopan yang menyebut asal dengan から dan menyampaikan tujuan.",
    "given": [
      "図書館[としょかん] — perpustakaan",
      "公園[こうえん] — taman",
      "行[い]きます — pergi"
    ],
    "rubric": [
      "Tempat asalnya perpustakaan dan から muncul setelah seluruh frasa tempat asal.",
      "Tujuannya taman, ditandai dengan へ atau に.",
      "Tindakan pergi dinyatakan dengan 行[い]きます dalam bentuk sopan."
    ],
    "sample": "図書館[としょかん]から公園[こうえん]へ行[い]きます。",
    "translation": "Saya pergi dari perpustakaan ke taman.",
    "note": "図書館[としょかん]から menyebut asal dan 公園[こうえん]へ menyebut tujuan. 公園[こうえん]に juga dapat menyebut tujuan dengan 行[い]きます dalam situasi ini."
  },
  "questions": [
    {
      "skill": "context",
      "prompt": "Baca percakapan tentang rute bus berikut dan pilih partikel yang tepat.",
      "stem": "A：このバスはどこ＿＿出[で]ますか。\nB：ホテルの前[まえ]から出[で]ます。",
      "options": [
        "まで",
        "から",
        "で",
        "と"
      ],
      "answer": 1,
      "feedback": [
        "まで menandai titik akhir, sedangkan jawaban B memakai ホテルの前[まえ]から (titik berangkat).",
        "Tepat. どこから menanyakan titik keberangkatan dan dijawab dengan ホテルの前[まえ]から.",
        "で tidak dipakai dengan 出[で]ます untuk menanyakan titik asal keberangkatan bus.",
        "と menandai pendamping, bukan lokasi keberangkatan."
      ]
    },
    {
      "skill": "nuance",
      "prompt": "Baca percakapan perkenalan berikut dan pilih partikel yang paling tepat.",
      "stem": "A：リナさんはどの国[くに]＿＿来[き]ましたか。\nB：インドネシア＿＿来[き]ました。",
      "options": [
        "まで",
        "から",
        "で",
        "へ"
      ],
      "answer": 1,
      "feedback": [
        "まで menandai batas tujuan akhir, bukan negara asal kedatangan.",
        "Tepat. 国[くに]から来[き]ました menandai negara asal tempat keberangkatan.",
        "で menandai sarana atau tempat kegiatan, bukan asal kedatangan.",
        "へ menandai tujuan yang dituju, bukan tempat asal."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut menjadi kalimat tentang rute berangkat ke kantor.",
      "stem": "",
      "starOrder": {
        "before": "わたしは",
        "after": "行[い]きます。",
        "starSlot": 1
      },
      "correctOrder": [
        2,
        0,
        3,
        1
      ],
      "options": [
        "から",
        "会社[かいしゃ]へ",
        "うち",
        "自転車[じてんしゃ]で"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya わたしはうちから自転車[じてんしゃ]で会社[かいしゃ]へ行[い]きます。",
        "会社[かいしゃ]へ adalah tujuan di slot terakhir sebelum 行[い]きます.",
        "うち berada di slot pertama sebagai titik asal sebelum から.",
        "自転車[じてんしゃ]で menyebut kendaraan di slot ketiga sebelum tujuan."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut mengenai tempat kamu naik bus setiap pagi.",
      "stem": "",
      "explanation": "Gabungkan titik berangkat + から + バスに乗[の]ります: 駅[えき]からバスに乗[の]ります.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "毎朝[まいあさ]、",
            "after": "。"
          }
        ],
        "cues": [
          "naik bus (バスに乗[の]る) berangkat dari stasiun (駅[えき])"
        ],
        "accepted": [
          [
            "駅[えき]からバスに乗[の]ります"
          ]
        ],
        "sample": "毎朝[まいあさ]、駅[えき]からバスに乗[の]ります。",
        "traps": [
          {
            "patterns": [
              "駅[えき]までバスに乗[の]ります"
            ],
            "feedback": "まで berarti “sampai stasiun”, sedangkan di sini stasiun adalah titik awal naik bus. Gunakan 駅[えき]からバスに乗[の]ります."
          },
          {
            "patterns": [
              "から駅[えき]バスに乗[の]ります"
            ],
            "feedback": "Partikel から selalu berada sesudah kata tempat: 駅[えき]からバスに乗[の]ります."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Jawab pertanyaan pengunjung mengenai asal keberangkatan bus bandara.",
      "stem": "",
      "explanation": "Sebut tempat asal + から + 出[で]ます: ホテルから出[で]ます.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "空港[くうこう]のバスは、どこから出[で]ますか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "berangkat dari hotel (ホテル)"
        ],
        "accepted": [
          [
            "ホテルから出[で]ます"
          ],
          [
            "ホテルの前[まえ]から出[で]ます"
          ]
        ],
        "sample": "ホテルから出[で]ます。",
        "traps": [
          {
            "patterns": [
              "ホテルまで出[で]ます",
              "ホテルへ出[で]ます"
            ],
            "feedback": "Titik keberangkatan memakai から, bukan まで atau へ: ホテルから出[で]ます."
          }
        ]
      }
    }
  ],
  "summary": [
    "Letakkan から setelah seluruh frasa tempat yang menjadi titik awal pergerakan.",
    "Dalam perjalanan bertahap, cari titik awal bagian yang sedang ditanyakan.",
    "Ketika asal dan tujuan disebut bersama, baca [tempat asal]＋から untuk “Dari mana?” dan [tujuan]＋へ untuk “Ke mana?”."
  ]
};
