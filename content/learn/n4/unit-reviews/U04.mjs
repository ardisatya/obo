const passage = {
  "id": "N4-U04-P1",
  "title": [
    "Pindah apartemen bersama teman",
    "Moving apartments with friends"
  ],
  "segments": [
    "先週[せんしゅう]の日曜日[にちようび]、引[ひ]っ越[こ]しをしました。荷物[にもつ]が多[おお]かったので、友達[ともだち]のケンさんに手伝[てつだ]って",
    {
      "blank": 1
    },
    "。ケンさんは重[おも]い本棚[ほんだな]もトラックまで運[はこ]んで",
    {
      "blank": 2
    },
    "。終[お]わった後[あと]で、私[わたし]はケンさんにお礼[れい]のカレーを作[つく]って",
    {
      "blank": 3
    },
    "。「今日[きょう]は一日[いちにち]手伝[てつだ]って",
    {
      "blank": 4
    },
    "」と言[い]いました。"
  ]
};

export default {
  "id": "U04-MR",
  "unitId": "U04",
  "title": [
    "Mini-review Unit 4 · Saling membantu",
    "Unit 4 Mini-review · Helping one another"
  ],
  "questions": [
    {
      "id": "U04-MR-Q1",
      "objectiveId": "G021",
      "skill": "nuance",
      "prompt": [
        "Pilih pola yang tepat saat kamu membantu adik perempuanmu mengerjakan PR.",
        "Choose the right pattern when you help your younger sister with her homework."
      ],
      "stem": "私[わたし]は妹[いもうと]の宿題[しゅくだい]を手伝[てつだ]って＿＿。",
      "options": [
        "あげました",
        "くれました",
        "もらいました",
        "もらえました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Subjek 私[わたし]は memberi bantuan kepada 妹[いもうと] memakai てあげました.",
          "Correct. Subject 私[わたし]は helping 妹[いもうと] uses てあげました."
        ],
        [
          "てくれました dipakai bila orang lain membantu kita.",
          "てくれました is used when someone else helps us."
        ],
        [
          "てもらいました berarti kita yang menerima bantuan.",
          "てもらいました means we received help."
        ],
        [
          "てもらえました berarti berhasil menerima bantuan.",
          "てもらえました means managed to receive help."
        ]
      ]
    },
    {
      "id": "U04-MR-Q2",
      "objectiveId": "G022",
      "skill": "form",
      "prompt": [
        "Pilih predikat yang sesuai dengan subjek pemberi bantuan 母[はは]が.",
        "Choose the predicate matching helper subject 母[はは]が."
      ],
      "stem": "朝[あさ]、母[はは]がお弁当[べんとう]を作[つく]って＿＿。",
      "options": [
        "あげました",
        "くれました",
        "もらいました",
        "あげたいです"
      ],
      "answer": 1,
      "feedback": [
        [
          "Ibu membantu kita, jadi tidak boleh memakai てあげました.",
          "Mom helped you, so never use てあげました."
        ],
        [
          "Tepat. Subjek pemberi bantuan 母[はは]が berpasangan dengan てくれました.",
          "Correct. Helper subject 母[はは]が pairs with てくれました."
        ],
        [
          "てもらいました menuntut penerima bantuan (私[わたし]は) sebagai subjek dan 母[はは]に.",
          "てもらいました requires the receiver (私[わたし]は) as subject and 母[はは]に."
        ],
        [
          "てあげたいです tidak cocok untuk ibu yang membuatkan bekal buat kita.",
          "てあげたいです does not fit Mom making lunch for you."
        ]
      ]
    },
    {
      "id": "U04-MR-Q3",
      "objectiveId": "G023",
      "skill": "form",
      "prompt": [
        "Pilih partikel yang tepat untuk pemberi bantuan pada pola 〜てもらいました.",
        "Choose the right particle for the helper in 〜てもらいました."
      ],
      "stem": "私[わたし]は先生[せんせい]＿＿発音[はつおん]を直[なお]してもらいました。",
      "options": [
        "が",
        "を",
        "に",
        "で"
      ],
      "answer": 2,
      "feedback": [
        [
          "が menandai pemberi bantuan pada てくれる, bukan てもらう.",
          "が marks the helper with てくれる, not てもらう."
        ],
        [
          "を menandai objek langsung (発音[はつおん]), bukan pemberi bantuan.",
          "を marks the direct object (発音[はつおん]), not the helper."
        ],
        [
          "Tepat. Pada pola てもらう, pemberi bantuan ditandai partikel に (atau から).",
          "Correct. In てもらう, the helper is marked by に (or から)."
        ],
        [
          "で menandai tempat/alat, bukan pemberi bantuan.",
          "で marks location/means, not the helper."
        ]
      ]
    },
    {
      "id": "U04-MR-Q4",
      "objectiveId": "G024",
      "skill": "context",
      "prompt": [
        "Pilih kalimat permintaan bantuan paling halus di toko buku.",
        "Choose the politest way to ask for help at a bookstore."
      ],
      "stem": "すみません、上[うえ]の棚[たな]の本[ほん]を取[と]って＿＿か。",
      "options": [
        "あげます",
        "もらえます",
        "もらいます",
        "くれます"
      ],
      "answer": 1,
      "feedback": [
        [
          "あげますか berarti menawarkan diri untuk mengambilkan, bukan meminta bantuan.",
          "あげますか offers to get it yourself rather than asking for help."
        ],
        [
          "Tepat. 取[と]ってもらえますか adalah permintaan bantuan yang sopan dan halus.",
          "Correct. 取[と]ってもらえますか is a polite, soft request for help."
        ],
        [
          "もらいますか tidak digunakan untuk meminta bantuan.",
          "もらいますか is not used to request a favor."
        ],
        [
          "くれますか terasa lebih langsung; dalam bentuk potensial lebih sopan もらえますか.",
          "くれますか sounds more direct; potential もらえますか is softer and politer."
        ]
      ]
    },
    {
      "id": "U04-MR-Q5",
      "objectiveId": "G025",
      "skill": "nuance",
      "prompt": [
        "Pilih ungkapan yang tepat untuk menyatakan keinginan agar teman membaca ceritamu.",
        "Choose the right expression to say you want your friend to read your story."
      ],
      "stem": "私[わたし]が書[か]いた短[みじか]い話[はなし]を、みんなに読[よ]んで＿＿です。",
      "options": [
        "あげたい",
        "もらいたい",
        "みたい",
        "いたい"
      ],
      "answer": 1,
      "feedback": [
        [
          "読[よ]んであげたい berarti kamu yang ingin membacakan untuk mereka.",
          "読[よ]んであげたい means you want to read it aloud to them."
        ],
        [
          "Tepat. 読[よ]んでもらいたいです menyatakan keinginan agar mereka membacanya.",
          "Correct. 読[よ]んでもらいたいです says you want everyone to read it."
        ],
        [
          "読[よ]んでみたい berarti kamu sendiri yang ingin mencoba membaca.",
          "読[よ]んでみたい means you yourself want to try reading it."
        ],
        [
          "読[よ]んでいたい berarti kamu ingin terus membaca.",
          "読[よ]んでいたい means you want to keep reading."
        ]
      ]
    },
    {
      "id": "U04-MR-Q6",
      "objectiveId": "G022",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa tetangga memberimu banyak jeruk.",
        "Arrange the four pieces to say your neighbor gave you many oranges."
      ],
      "stem": "",
      "starOrder": {
        "before": "今朝[けさ]、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "a",
        "c",
        "d"
      ],
      "options": [
        "みかんを",
        "近所[きんじょ]の人[ひと]が",
        "たくさん",
        "分[わ]けてくれました"
      ],
      "answer": 2,
      "feedback": [
        [
          "みかんを adalah objek di slot kedua.",
          "みかんを is the object in slot 2."
        ],
        [
          "近所[きんじょ]の人[ひと]が adalah subjek pemberi di slot pertama.",
          "近所[きんじょ]の人[ひと]が is the giver subject in slot 1."
        ],
        [
          "Tepat. Urutannya 今朝[けさ]、近所[きんじょ]の人[ひと]がみかんをたくさん分[わ]けてくれました。",
          "Correct. The order is 今朝[けさ]、近所[きんじょ]の人[ひと]がみかんをたくさん分[わ]けてくれました。"
        ],
        [
          "分[わ]けてくれました menutup kalimat di slot terakhir.",
          "分[わ]けてくれました closes the sentence in the last slot."
        ]
      ]
    },
    {
      "id": "U04-MR-Q7",
      "objectiveId": "G023",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kamu meminta teman memotongkan rambut atau memotretkanmu.",
        "Arrange the four pieces to say you had your friend check the address for you."
      ],
      "stem": "",
      "starOrder": {
        "before": "私[わたし]は",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        "b",
        "d",
        "c",
        "a"
      ],
      "options": [
        "調[しら]べてもらいました",
        "友達[ともだち]に",
        "住所[じゅうしょ]を",
        "ホテルの"
      ],
      "answer": 3,
      "feedback": [
        [
          "調[しら]べてもらいました menutup kalimat di slot terakhir.",
          "調[しら]べてもらいました closes the sentence in the final slot."
        ],
        [
          "友達[ともだち]に menyebut pemberi bantuan di slot pertama.",
          "友達[ともだち]に names the helper in slot 1."
        ],
        [
          "住所[じゅうしょ]を adalah objek langsung di slot ketiga.",
          "住所[じゅうしょ]を is the direct object in slot 3."
        ],
        [
          "Tepat. Urutannya 私[わたし]は友達[ともだち]にホテルの住所[じゅうしょ]を調[しら]べてもらいました。",
          "Correct. The order is 私[わたし]は友達[ともだち]にホテルの住所[じゅうしょ]を調[しら]べてもらいました。"
        ]
      ]
    },
    {
      "id": "U04-MR-Q8",
      "objectiveId": "G026",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk berterima kasih karena teman telah mengajari bahasa Jepang.",
        "Arrange the four pieces to thank your friend for teaching you Japanese."
      ],
      "stem": "",
      "starOrder": {
        "before": "いつも",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "a",
        "d",
        "c"
      ],
      "options": [
        "日本語[にほんご]を",
        "ていねいに",
        "ありがとう",
        "教[おし]えてくれて"
      ],
      "answer": 3,
      "feedback": [
        [
          "日本語[にほんご]を adalah objek langsung di slot kedua.",
          "日本語[にほんご]を is the direct object in slot 2."
        ],
        [
          "ていねいに menerangkan cara mengajar di slot pertama.",
          "ていねいに describes how they taught in slot 1."
        ],
        [
          "ありがとう menutup ucapan terima kasih di slot terakhir.",
          "ありがとう closes the thanks in the last slot."
        ],
        [
          "Tepat. Urutannya いつもていねいに日本語[にほんご]を教[おし]えてくれてありがとう。",
          "Correct. The order is いつもていねいに日本語[にほんご]を教[おし]えてくれてありがとう。"
        ]
      ]
    },
    {
      "id": "U04-MR-Q9",
      "objectiveId": "G023",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) sesuai penanda pemberi bantuan ケンさんに.",
        "Choose the best option for blank (1) matching the helper marker ケンさんに."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "もらいました",
        "くれました",
        "あげました",
        "くださいました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Karena ケンさん ditandai に (pemberi bantuan), pasangan predikatnya adalah 手伝[てつだ]ってもらいました.",
          "Correct. Because ケンさん is marked with に, the matching predicate is 手伝[てつだ]ってもらいました."
        ],
        [
          "くれました memerlukan subjek pemberi bantuan dengan が／は.",
          "くれました requires the helper as subject with が / は."
        ],
        [
          "あげました berarti kamu yang membantu Ken, terbalik dari cerita.",
          "あげました means you helped Ken, opposite to the story."
        ],
        [
          "くださいました juga menuntut pemberi bantuan sebagai subjek.",
          "くださいました also requires the helper as subject."
        ]
      ]
    },
    {
      "id": "U04-MR-Q10",
      "objectiveId": "G022",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) sesuai subjek pemberi bantuan ケンさんは.",
        "Choose the best option for blank (2) matching helper subject ケンさんは."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "あげました",
        "くれました",
        "もらいました",
        "もらいたいです"
      ],
      "answer": 1,
      "feedback": [
        [
          "Ken membantu penulis, jadi tidak bisa memakai あげました.",
          "Ken helped the writer, so あげました cannot be used."
        ],
        [
          "Tepat. Subjek ケンさんは membawakan rak buku untuk penulis memakai 運[はこ]んでくれました.",
          "Correct. Subject ケンさんは carrying the shelf for the writer uses 運[はこ]んでくれました."
        ],
        [
          "もらいました menuntut penerima bantuan sebagai subjek.",
          "もらいました requires the receiver as subject."
        ],
        [
          "もらいたいです menyatakan keinginan, bukan peristiwa pindah minggu lalu.",
          "もらいたいです states a wish, not last Sunday’s move."
        ]
      ]
    },
    {
      "id": "U04-MR-Q11",
      "objectiveId": "G021",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) saat penulis memasakkan kari ucapan terima kasih untuk Ken.",
        "Choose the best option for blank (3) when the writer cooked thank-you curry for Ken."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "あげました",
        "くれました",
        "もらいました",
        "もらえました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 私[わたし]はケンさんに作[つく]ってあげました menyatakan penulis memasakkan kari untuk Ken.",
          "Correct. 私[わたし]はケンさんに作[つく]ってあげました says the writer cooked curry for Ken."
        ],
        [
          "くれました dipakai bila Ken yang memasakkan untuk penulis.",
          "くれました would mean Ken cooked for the writer."
        ],
        [
          "もらいました berarti penulis yang dimasakkan kari.",
          "もらいました would mean the writer had curry cooked for them."
        ],
        [
          "もらえました berarti berhasil dimasakkan kari.",
          "もらえました means managed to have curry cooked."
        ]
      ]
    },
    {
      "id": "U04-MR-Q12",
      "objectiveId": "G026",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk ucapan terima kasih penulis kepada Ken.",
        "Choose the best option for blank (4) for the writer’s thanks to Ken."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "くれてありがとう",
        "あげてありがとう",
        "もらってありがとう",
        "くれてください"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 手伝[てつだ]ってくれてありがとう adalah ucapan terima kasih alami atas bantuan spesifik.",
          "Correct. 手伝[てつだ]ってくれてありがとう is the natural thank-you for specific help."
        ],
        [
          "あげてありがとう tidak benar karena Ken yang membantumu.",
          "あげてありがとう is wrong because Ken helped you."
        ],
        [
          "Ucapan terima kasih langsung kepada penolong memakai てくれてありがとう.",
          "Direct thanks to the helper use てくれてありがとう."
        ],
        [
          "くれてください tidak gramatikal.",
          "くれてください is ungrammatical."
        ]
      ]
    },
    {
      "id": "U04-MR-Q13",
      "objectiveId": "G024",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Kamu tidak mengerti satu kata di formulir. Minta petugas dengan halus untuk menjelaskan artinya.",
        "You do not understand a word on a form. Politely ask the staff member to explain its meaning."
      ],
      "stem": "",
      "explanation": [
        "Gunakan 教[おし]えてもらえますか atau 説明[せつめい]してもらえますか (atau もらえませんか).",
        "Use 教[おし]えてもらえますか or 説明[せつめい]してもらえますか (or もらえませんか)."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "何[なに]か分[わ]からないことはありますか。"
          }
        ],
        "template": [
          {
            "before": "すみません、この言葉[ことば]の意味[いみ]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "bisakah menjelaskan/memberi tahu (教[おし]える／説明[せつめい]する + てもらえる · tanya) · sopan",
            "could you tell/explain (教[おし]える / 説明[せつめい]する + てもらえる · question) · polite"
          ]
        ],
        "accepted": [
          [
            "教[おし]えてもらえますか"
          ],
          [
            "おしえてもらえますか"
          ],
          [
            "教[おし]えてもらえませんか"
          ],
          [
            "おしえてもらえませんか"
          ],
          [
            "説明[せつめい]してもらえますか"
          ],
          [
            "せつめいしてもらえますか"
          ],
          [
            "説明[せつめい]してもらえませんか"
          ],
          [
            "せつめいしてもらえませんか"
          ]
        ],
        "sample": "すみません、この言葉[ことば]の意味[いみ]を教[おし]えてもらえますか。",
        "traps": [
          {
            "patterns": [
              "教[おし]えてあげますか",
              "おしえてあげますか"
            ],
            "feedback": [
              "Kamu yang meminta penjelasan, jadi pakai 教[おし]えてもらえますか.",
              "You are asking for an explanation, so use 教[おし]えてもらえますか."
            ]
          },
          {
            "patterns": [
              "教[おし]えるもらえますか",
              "おしえるもらえますか"
            ],
            "feedback": [
              "Gunakan bentuk て 教[おし]えて sebelum もらえますか.",
              "Use て-form 教[おし]えて before もらえますか."
            ]
          }
        ]
      }
    },
    {
      "id": "U04-MR-Q14",
      "objectiveId": "G025",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan bahwa kamu ingin temanmu melihat foto perjalananmu.",
        "Complete this sentence to say you want your friend to look at your travel photos."
      ],
      "stem": "",
      "explanation": [
        "Gunakan bentuk て 見[み]て + もらいたいです: 見[み]てもらいたいです.",
        "Use て-form 見[み]て + もらいたいです: 見[み]てもらいたいです."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "京都[きょうと]で撮[と]った写真[しゃしん]を、ぜひ友達[ともだち]に",
            "after": "。"
          }
        ],
        "cues": [
          [
            "ingin dilihat (見[み]る + てもらいたい) · sopan",
            "want them to see (見[み]る + てもらいたい) · polite"
          ]
        ],
        "accepted": [
          [
            "見[み]てもらいたいです"
          ],
          [
            "みてもらいたいです"
          ]
        ],
        "sample": "京都[きょうと]で撮[と]った写真[しゃしん]を、ぜひ友達[ともだち]に見[み]てもらいたいです。",
        "traps": [
          {
            "patterns": [
              "見[み]たいです",
              "みたいです"
            ],
            "feedback": [
              "見[み]たいです berarti kamu sendiri yang ingin melihat. Untuk ingin teman melihat, pakai 見[み]てもらいたいです.",
              "見[み]たいです means you want to look. To want your friend to look, use 見[み]てもらいたいです."
            ]
          },
          {
            "patterns": [
              "見[み]てあげたいです",
              "みてあげたいです"
            ],
            "feedback": [
              "Di sini kamu ingin temanmu yang melihat fotomu, jadi pakai 見[み]てもらいたいです.",
              "Here you want your friend to view the photos, so use 見[み]てもらいたいです."
            ]
          }
        ]
      }
    },
    {
      "id": "U04-MR-Q15",
      "objectiveId": "G026",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Temanmu baru saja meminjamkan payung saat hujan. Ucapkan terima kasih karena sudah meminjamkan payung.",
        "Your friend just lent you an umbrella in the rain. Thank them for lending it."
      ],
      "stem": "",
      "explanation": [
        "Gunakan 貸[か]してくれてありがとう(ございます).",
        "Use 貸[か]してくれてありがとう(ございます)."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "はい、この傘[かさ]、使[つか]ってください。"
          }
        ],
        "template": [
          {
            "before": "わあ、助[たす]かります。",
            "after": "。"
          }
        ],
        "cues": [
          [
            "terima kasih sudah meminjamkan (貸[か]す + てくれてありがとう)",
            "thank you for lending (貸[か]す + てくれてありがとう)"
          ]
        ],
        "accepted": [
          [
            "貸[か]してくれてありがとうございます"
          ],
          [
            "かしてくれてありがとうございます"
          ],
          [
            "貸[か]してくれてありがとう"
          ],
          [
            "かしてくれてありがとう"
          ]
        ],
        "sample": "わあ、助[たす]かります。貸[か]してくれてありがとうございます。",
        "traps": [
          {
            "patterns": [
              "貸[か]してあげてありがとうございます",
              "かしてあげてありがとうございます"
            ],
            "feedback": [
              "Teman yang meminjamkan padamu, jadi pakai 貸[か]してくれてありがとうございます.",
              "Your friend lent it to you, so use 貸[か]してくれてありがとうございます."
            ]
          },
          {
            "patterns": [
              "貸[か]すくれてありがとうございます",
              "かすくれてありがとうございます"
            ],
            "feedback": [
              "Ubah 貸[か]す ke bentuk て 貸[か]して sebelum くれて.",
              "Change 貸[か]す to て-form 貸[か]して before くれて."
            ]
          }
        ]
      }
    }
  ]
};
