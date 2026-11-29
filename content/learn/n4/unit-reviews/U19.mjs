const passage = {
  "id": "N4-U19-P1",
  "title": [
    "Menyambut tamu di kantor",
    "Welcoming a visitor at the office"
  ],
  "segments": [
    "受付[うけつけ]で「山田[やまだ]商事[しょうじ]の佐藤[さとう]と",
    {
      "blank": 1
    },
    "」とお客様[きゃくさま]が来[き]ました。私[わたし]は「こちらでお待[ま]ちください。すぐ部長[ぶちょう]を",
    {
      "blank": 2
    },
    "」と答[こた]えました。やがて部長[ぶちょう]が来[き]て、「遠[とお]いところをようこそ",
    {
      "blank": 3
    },
    "。どうぞ、こちらの席[せき]へおかけください。お茶[ちゃ]のご用意[ようい]が",
    {
      "blank": 4
    },
    "」と案内[あんない]しました。"
  ]
};

export default {
  "id": "U19-MR",
  "unitId": "U19",
  "title": [
    "Mini-review Unit 19 · Ragam hormat dan percakapan sopan",
    "Unit 19 Mini-review · Honorifics and polite speech"
  ],
  "questions": [
    {
      "id": "U19-MR-Q1",
      "objectiveId": "G127",
      "skill": "form",
      "prompt": [
        "Pilih bentuk hormat 〜(ら)れる yang benar untuk tindakan guru.",
        "Choose the right respectful 〜(ら)れる form for the teacher’s action."
      ],
      "stem": "先生[せんせい]は来週[らいしゅう]の学会[がっかい]で発表[はっぴょう]＿＿。",
      "options": [
        "されます",
        "させます",
        "しられます",
        "いたします"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Bentuk hormat 〜(ら)れる dari する adalah されます.",
          "Correct. The respectful 〜(ら)れる form of する is されます."
        ],
        [
          "させます adalah kausatif (“menyuruh presentasi”).",
          "させます is causative (“make someone present”)."
        ],
        [
          "しられます bukan konjugasi yang valid dari する.",
          "しられます is not a valid form of する."
        ],
        [
          "いたします adalah bahasa rendah hati untuk diri sendiri.",
          "いたします is humble for your own action."
        ]
      ]
    },
    {
      "id": "U19-MR-Q2",
      "objectiveId": "G128",
      "skill": "form",
      "prompt": [
        "Pilih bentuk hormat お〜になる yang tepat untuk menghormati tindakan direktur.",
        "Choose the right respectful お〜になる form to honor the president’s action."
      ],
      "stem": "社長[しゃちょう]はもう資料[しりょう]を＿＿か。",
      "options": [
        "お読[よ]みになりました",
        "お読[よ]みしました",
        "お読[よ]んでになりました",
        "お読[よ]みください"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. お + akar ます 読[よ]み + になりました adalah bentuk hormat yang benar.",
          "Correct. お + ます-stem 読[よ]み + になりました is the proper respectful form."
        ],
        [
          "お読[よ]みしました adalah bahasa rendah hati untuk tindakan pembicara.",
          "お読[よ]みしました is humble for the speaker’s action."
        ],
        [
          "Bentuk て tidak boleh mengikuti お.",
          "The て-form cannot follow お."
        ],
        [
          "お読[よ]みください adalah kalimat perintah sopan, tidak cocok dengan か.",
          "お読[よ]みください is a polite imperative and clashes with か."
        ]
      ]
    },
    {
      "id": "U19-MR-Q3",
      "objectiveId": "G129",
      "skill": "form",
      "prompt": [
        "Pilih awalan dan bentuk yang tepat untuk permintaan hormat dengan kata serapan 確認[かくにん].",
        "Choose the right prefix and form for a respectful request using 確認[かくにん]."
      ],
      "stem": "内容[ないよう]をよく＿＿。",
      "options": [
        "ご確認[かくにん]ください",
        "お確認[かくにん]ください",
        "ご確認[かくにん]してください",
        "ご確認[かくにん]します"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kata kango 確認[かくにん] memakai ご〜ください: ご確認[かくにん]ください.",
          "Correct. Sino-Japanese 確認[かくにん] takes ご〜ください: ご確認[かくにん]ください."
        ],
        [
          "確認[かくにん] memakai awalan ご, bukan お.",
          "確認[かくにん] takes prefix ご, not お."
        ],
        [
          "Jangan sisipkan して sebelum ください pada pola ご〜ください.",
          "Do not insert して before ください in ご〜ください."
        ],
        [
          "ご確認[かくにん]します adalah rendah hati untuk pembicara sendiri.",
          "ご確認[かくにん]します is humble for the speaker."
        ]
      ]
    },
    {
      "id": "U19-MR-Q4",
      "objectiveId": "G130",
      "skill": "meaning",
      "prompt": [
        "Pilih verba hormat khusus yang tepat untuk menggantikan 言[い]いました pada tindakan profesor.",
        "Choose the right special respectful verb replacing 言[い]いました for the professor."
      ],
      "stem": "教授[きょうじゅ]はその本[ほん]がおすすめだと＿＿。",
      "options": [
        "おっしゃいました",
        "申[もう]しました",
        "伺[うかが]いました",
        "いたしました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. おっしゃいました adalah verba hormat khusus untuk 言[い]う.",
          "Correct. おっしゃいました is the special respectful verb for 言[い]う."
        ],
        [
          "申[もう]しました adalah verba rendah hati untuk diri sendiri.",
          "申[もう]しました is humble for yourself."
        ],
        [
          "伺[うかが]いました berarti berkunjung/bertanya (rendah hati).",
          "伺[うかが]いました means visit/ask (humble)."
        ],
        [
          "いたしました adalah rendah hati untuk する.",
          "いたしました is humble for する."
        ]
      ]
    },
    {
      "id": "U19-MR-Q5",
      "objectiveId": "G132",
      "skill": "meaning",
      "prompt": [
        "Pilih verba rendah hati khusus yang tepat untuk menggantikan 見[み]ました.",
        "Choose the right special humble verb replacing 見[み]ました."
      ],
      "stem": "先生[せんせい]の新[あたら]しい本[ほん]、さっそく＿＿。",
      "options": [
        "拝見[はいけん]しました",
        "ご覧[らん]になりました",
        "おっしゃいました",
        "召[め]し上[あ]がりました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 拝見[はいけん]しました adalah bentuk rendah hati khusus untuk 見[み]る.",
          "Correct. 拝見[はいけん]しました is the special humble verb for 見[み]る."
        ],
        [
          "ご覧[らん]になりました adalah bentuk hormat untuk orang lain.",
          "ご覧[らん]になりました is respectful for others."
        ],
        [
          "おっしゃいました berarti berkata (hormat).",
          "おっしゃいました means said (respectful)."
        ],
        [
          "召[め]し上[あ]がりました berarti makan/minum (hormat).",
          "召[め]し上[あ]がりました means ate/drank (respectful)."
        ]
      ]
    },
    {
      "id": "U19-MR-Q6",
      "objectiveId": "G128",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menanyakan dengan hormat kapan direktur pulang.",
        "Arrange the four pieces to respectfully ask when the president will return."
      ],
      "stem": "",
      "starOrder": {
        "before": "社長[しゃちょう]は",
        "after": "か。",
        "starSlot": 2
      },
      "options": [
        "何時[なんじ]ごろ",
        "お戻[もど]り",
        "になります",
        "今日[きょう]"
      ],
      "correctOrder": [
        "d",
        "a",
        "b",
        "c"
      ],
      "answer": 1,
      "feedback": [
        [
          "何時[なんじ]ごろ menanyakan perkiraan jam di slot kedua.",
          "何時[なんじ]ごろ asks about what time in slot 2."
        ],
        [
          "Tepat. Urutannya 社長[しゃちょう]は今日[きょう]何時[なんじ]ごろお戻[もど]りになりますか。",
          "Correct. The order is 社長[しゃちょう]は今日[きょう]何時[なんじ]ごろお戻[もど]りになりますか。"
        ],
        [
          "になります menutup bentuk hormat お〜になる di slot terakhir.",
          "になります closes the respectful お〜になる form in the final slot."
        ],
        [
          "今日[きょう] menyebut hari ini di slot pertama.",
          "今日[きょう] states today in slot 1."
        ]
      ]
    },
    {
      "id": "U19-MR-Q7",
      "objectiveId": "G131",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan dengan rendah hati bahwa kamu akan menghubungi besok pagi.",
        "Arrange the four pieces to humbly say you will contact them tomorrow morning."
      ],
      "stem": "",
      "starOrder": {
        "before": "明日[あした]の朝[あさ]、",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "お電話[でんわ]",
        "私[わたし]から",
        "します",
        "改[あらた]めて"
      ],
      "correctOrder": [
        "b",
        "d",
        "a",
        "c"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 明日[あした]の朝[あさ]、私[わたし]から改[あらた]めてお電話[でんわ]します。",
          "Correct. The order is 明日[あした]の朝[あさ]、私[わたし]から改[あらた]めてお電話[でんわ]します。"
        ],
        [
          "私[わたし]から menyebut pengirim telepon di slot pertama.",
          "私[わたし]から names who will call in slot 1."
        ],
        [
          "します menutup pola rendah hati お〜する di slot terakhir.",
          "します closes the humble お〜する form in the final slot."
        ],
        [
          "改[あらた]めて berarti sekali lagi/kembali di slot kedua.",
          "改[あらた]めて means once again in slot 2."
        ]
      ]
    },
    {
      "id": "U19-MR-Q8",
      "objectiveId": "G133",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menginformasikan dengan sopan resmi bahwa toko buka hingga pukul delapan.",
        "Arrange the four pieces to formally inform that the shop is open until eight."
      ],
      "stem": "",
      "starOrder": {
        "before": "当店[とうてん]は",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "営業[えいぎょう]して",
        "おります",
        "夜[よる]八時[はちじ]",
        "まで"
      ],
      "correctOrder": [
        "c",
        "d",
        "a",
        "b"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 当店[とうてん]は夜[よる]八時[はちじ]まで営業[えいぎょう]しております。",
          "Correct. The order is 当店[とうてん]は夜[よる]八時[はちじ]まで営業[えいぎょう]しております。"
        ],
        [
          "おります menutup ragam rendah hati resmi di slot terakhir.",
          "おります closes the formal humble polite ending in the final slot."
        ],
        [
          "夜[よる]八時[はちじ] menyebut jam tutup di slot pertama.",
          "夜[よる]八時[はちじ] states 8 p.m. in slot 1."
        ],
        [
          "まで menandai batas waktu hingga jam delapan di slot kedua.",
          "まで marks “until” in slot 2."
        ]
      ]
    },
    {
      "id": "U19-MR-Q9",
      "objectiveId": "G132",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) saat tamu memperkenalkan namanya sendiri dengan rendah hati.",
        "Choose the best option for blank (1) as the guest humbly states their own name."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "申[もう]します",
        "おっしゃいます",
        "いらっしゃいます",
        "ご覧[らん]になります"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 佐藤[さとう]と申[もう]します adalah perkenalan rendah hati standar.",
          "Correct. 佐藤[さとう]と申[もう]します is the standard humble self-introduction."
        ],
        [
          "おっしゃいます adalah bahasa hormat untuk orang lain, tidak dipakai untuk diri sendiri.",
          "おっしゃいます is respectful for others, never for yourself."
        ],
        [
          "いらっしゃいます berarti datang/berada (hormat).",
          "いらっしゃいます means come/be (respectful)."
        ],
        [
          "ご覧[らん]になります berarti melihat (hormat).",
          "ご覧[らん]になります means look (respectful)."
        ]
      ]
    },
    {
      "id": "U19-MR-Q10",
      "objectiveId": "G131",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) saat staf menawarkan dengan rendah hati untuk memanggil kepala bagian.",
        "Choose the best option for blank (2) when staff humbly offer to call the manager."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "お呼[よ]びします",
        "お呼[よ]びになります",
        "お呼[よ]びください",
        "呼[よ]ばれました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. お呼[よ]びします merendahkan tindakan staf yang memanggil kepala bagian.",
          "Correct. お呼[よ]びします humbly expresses the staff member calling the manager."
        ],
        [
          "お呼[よ]びになります meninggikan tindakan orang lain, salah arah.",
          "お呼[よ]びになります elevates someone else’s action, wrong direction."
        ],
        [
          "お呼[よ]びください menyuruh tamu yang memanggil.",
          "お呼[よ]びください asks the guest to call."
        ],
        [
          "呼[よ]ばれました adalah pasif lampau.",
          "呼[よ]ばれました is past passive."
        ]
      ]
    },
    {
      "id": "U19-MR-Q11",
      "objectiveId": "G130",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk menyambut kedatangan tamu dengan verba hormat khusus.",
        "Choose the best option for blank (3) welcoming the guest’s arrival with a special respectful verb."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "いらっしゃいました",
        "参[まい]りました",
        "申[もう]しました",
        "おりました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. ようこそいらっしゃいました menyambut tamu yang datang dari jauh dengan hormat.",
          "Correct. ようこそいらっしゃいました respectfully welcomes the arriving guest."
        ],
        [
          "参[まい]りました adalah bentuk rendah hati untuk kedatangan sendiri.",
          "参[まい]りました is humble for your own coming."
        ],
        [
          "申[もう]しました berarti berkata (rendah hati).",
          "申[もう]しました means said (humble)."
        ],
        [
          "おりました adalah bentuk rendah hati untuk berada.",
          "おりました is humble for being present."
        ]
      ]
    },
    {
      "id": "U19-MR-Q12",
      "objectiveId": "G133",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk memberi tahu tamu dengan sopan resmi bahwa teh sudah tersedia.",
        "Choose the best option for blank (4) formally informing the guest that tea is ready."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "ございます",
        "でございます",
        "おります",
        "いらっしゃいます"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. お茶[ちゃ]のご用意[ようい]がございます menggantikan あります secara resmi.",
          "Correct. お茶[ちゃ]のご用意[ようい]がございます formally replaces あります."
        ],
        [
          "でございます menggantikan です, tidak cocok setelah が.",
          "でございます replaces です and does not follow が."
        ],
        [
          "おります dipakai untuk orang/makhluk hidup, bukan teh.",
          "おります is for people, not tea."
        ],
        [
          "いらっしゃいます dipakai untuk orang yang dihormati, bukan teh.",
          "いらっしゃいます is for honored people, not tea."
        ]
      ]
    },
    {
      "id": "U19-MR-Q13",
      "objectiveId": "G129",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi permintaan hormat berikut: silakan tanda tangani di sini (書[か]く).",
        "Complete this respectful request: please write your name here (書[か]く)."
      ],
      "stem": "",
      "explanation": [
        "お + akar ます 書[か]き + ください: お書[か]きください.",
        "お + ます-stem 書[か]き + ください: お書[か]きください."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "こちらにお名前[なまえ]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "silakan tulis (書[か]く · お〜ください)",
            "please write (書[か]く · お〜ください)"
          ]
        ],
        "accepted": [
          [
            "お書[か]きください"
          ],
          [
            "おかきください"
          ]
        ],
        "sample": "こちらにお名前[なまえ]をお書[か]きください。",
        "traps": [
          {
            "patterns": [
              "お書[か]いてください",
              "おかいてください"
            ],
            "feedback": [
              "Setelah お pakai akar ます 書[か]き, bukan bentuk て: お書[か]きください.",
              "After お use ます-stem 書[か]き, not て-form: お書[か]きください."
            ]
          },
          {
            "patterns": [
              "ご書[か]きください",
              "ごかきください"
            ],
            "feedback": [
              "書[か]く adalah verba asli Jepang, jadi pakai お: お書[か]きください.",
              "書[か]く is a native verb, so use お: お書[か]きください."
            ]
          }
        ]
      }
    },
    {
      "id": "U19-MR-Q14",
      "objectiveId": "G131",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Tamu mencari katalog terbaru. Jawab dengan rendah hati bahwa kamu akan segera membawakannya (持[も]つ · お〜する).",
        "A visitor asks for the latest catalog. Humbly reply that you will bring it right away (持[も]つ · お〜する)."
      ],
      "stem": "",
      "explanation": [
        "お + akar ます 持[も]ち + します: お持[も]ちします.",
        "お + ます-stem 持[も]ち + します: お持[も]ちします."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "新[あたら]しいカタログを見[み]たいのですが。"
          }
        ],
        "template": [
          {
            "before": "かしこまりました。すぐ",
            "after": "。"
          }
        ],
        "cues": [
          [
            "akan membawakan (持[も]つ · お〜する) · sopan",
            "will bring it (持[も]つ · お〜する) · polite"
          ]
        ],
        "accepted": [
          [
            "お持[も]ちします"
          ],
          [
            "おもちします"
          ],
          [
            "お持[も]ちいたします"
          ],
          [
            "おもちいたします"
          ]
        ],
        "sample": "かしこまりました。すぐお持[も]ちします。",
        "traps": [
          {
            "patterns": [
              "お持[も]ちになります",
              "おもちになります"
            ],
            "feedback": [
              "お〜になる meninggikan tindakan orang lain; kamu yang membawakan jadi pakai お持[も]ちします.",
              "お〜になる honors another’s action; you are bringing it, so use humble お持[も]ちします."
            ]
          },
          {
            "patterns": [
              "お持[も]ってします",
              "おもってします"
            ],
            "feedback": [
              "Pakai akar ます 持[も]ち bukan bentuk て: お持[も]ちします.",
              "Use ます-stem 持[も]ち not て-form: お持[も]ちします."
            ]
          }
        ]
      }
    },
    {
      "id": "U19-MR-Q15",
      "objectiveId": "G133",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi jawaban telepon formal berikut: ya, ini Bagian Urusan Umum (総務部[そうむぶ]).",
        "Complete this formal phone greeting: yes, this is the General Affairs Department (総務部[そうむぶ])."
      ],
      "stem": "",
      "explanation": [
        "Pengganti sopan resmi untuk です adalah でございます.",
        "The formal polite replacement for です is でございます."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "お電話[でんわ]ありがとうございます。総務部[そうむぶ]",
            "after": "。"
          }
        ],
        "cues": [
          [
            "adalah (です · sopan resmi)",
            "is (です · formal polite)"
          ]
        ],
        "accepted": [
          [
            "でございます"
          ]
        ],
        "sample": "お電話[でんわ]ありがとうございます。総務部[そうむぶ]でございます。",
        "traps": [
          {
            "patterns": [
              "がございます"
            ],
            "feedback": [
              "Untuk identitas/pengganti です, gunakan でございます.",
              "For identity/replacing です, use でございます."
            ]
          },
          {
            "patterns": [
              "おります"
            ],
            "feedback": [
              "Pengganti resmi です adalah でございます.",
              "The formal replacement for です is でございます."
            ]
          }
        ]
      }
    }
  ]
};
