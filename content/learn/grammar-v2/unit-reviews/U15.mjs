const passage = {
  "id": "N5-U15-P1",
  "title": [
    "Hari Minggu di rumah Ken",
    "Sunday at Ken’s house"
  ],
  "segments": [
    "今日[きょう]は日曜日[にちようび]です。ケンさんは今[いま]、部屋[へや]で音楽[おんがく]を",
    {
      "blank": 1
    },
    "。ケンさんは毎朝[まいあさ]公園[こうえん]で走[はし]っています。とても元気[げんき]です。妹[いもうと]のユキさんはケーキを作[つく]る",
    {
      "blank": 2
    },
    "好[す]きです。今[いま]、台所[だいどころ]でケーキを作[つく]っています。もう十二時[じゅうにじ]ですが、二人[ふたり]は昼[ひる]ごはんを",
    {
      "blank": 3
    },
    "食[た]べていません。お父[とう]さんは",
    {
      "blank": 4
    },
    "スーパーから帰[かえ]りました。"
  ]
};

export default {
  "id": "U15-MR",
  "unitId": "U15",
  "title": [
    "Mini-review Unit 15 · Kegiatan yang sedang berlangsung",
    "Unit 15 Mini-review · Ongoing actions and states"
  ],
  "questions": [
    {
      "id": "U15-MR-Q1",
      "objectiveId": "G096",
      "skill": "context",
      "prompt": [
        "Rekan kerjamu bertanya apa yang sedang dilakukan Pak Tanaka sekarang. Pilih jawaban yang tepat.",
        "Your coworker asks what Mr. Tanaka is doing right now. Choose the right reply."
      ],
      "stem": "A：田中[たなか]さんは今[いま]、何[なに]をしていますか。\nB：会議室[かいぎしつ]でメールを＿＿。",
      "options": [
        "書[か]きます",
        "書[か]いています",
        "書[か]きました",
        "書[か]きません"
      ],
      "answer": 1,
      "feedback": [
        [
          "書[か]きます menyatakan rencana atau kebiasaan, bukan kegiatan yang sedang berlangsung sekarang.",
          "書[か]きます expresses a plan or habit rather than an action in progress right now."
        ],
        [
          "Tepat. 書[か]いています menyatakan tindakan menulis yang sedang berlangsung saat ini (今[いま]).",
          "Correct. 書[か]いています describes the action of writing currently in progress (今[いま])."
        ],
        [
          "書[か]きました menyatakan kegiatan yang sudah selesai di masa lalu.",
          "書[か]きました describes an action already finished in the past."
        ],
        [
          "書[か]きません menyatakan tidak akan menulis, tidak cocok untuk menjawab kegiatan yang sedang dilakukan.",
          "書[か]きません means will not write and does not answer what he is doing right now."
        ]
      ]
    },
    {
      "id": "U15-MR-Q2",
      "objectiveId": "G097",
      "skill": "nuance",
      "prompt": [
        "Maya menjelaskan kegiatan rutinnya setiap hari Sabtu. Pilih bentuk kata kerja yang paling sesuai.",
        "Maya explains her regular routine every Saturday. Choose the best verb form."
      ],
      "stem": "A：マヤさんは週末[しゅうまつ]、いつも何[なに]をしていますか。\nB：毎週[まいしゅう]土曜日[どようび]にテニスを＿＿。",
      "options": [
        "しました",
        "しています",
        "しませんでした",
        "して"
      ],
      "answer": 1,
      "feedback": [
        [
          "しました hanya merujuk pada satu kejadian di masa lalu, bukan rutinitas mingguan.",
          "しました only refers to a past event, not a weekly routine."
        ],
        [
          "Tepat. しています dipakai bersama 毎週[まいしゅう]土曜日[どようび] untuk menyatakan kebiasaan rutin.",
          "Correct. しています pairs with 毎週[まいしゅう]土曜日[どようび] to express a regular habit."
        ],
        [
          "しませんでした menyatakan hal yang tidak dilakukan di masa lalu.",
          "しませんでした states something not done in the past."
        ],
        [
          "して belum menutup kalimat sebagai predikat sopan yang utuh.",
          "して does not close the sentence as a complete polite predicate."
        ]
      ]
    },
    {
      "id": "U15-MR-Q3",
      "objectiveId": "G098",
      "skill": "context",
      "prompt": [
        "Kamu melihat jendela ruang kelas sekarang dalam keadaan terbuka. Pilih bentuk yang menyatakan keadaan tersebut.",
        "You see that the classroom window is currently open. Choose the form that describes that state."
      ],
      "stem": "教室[きょうしつ]の窓[まど]が＿＿。",
      "options": [
        "開[あ]きます",
        "開[あ]いています",
        "開[あ]きません",
        "開[あ]けました"
      ],
      "answer": 1,
      "feedback": [
        [
          "開[あ]きます berarti “akan terbuka”, bukan keadaan terbuka saat ini.",
          "開[あ]きます means “will open,” not the current state of being open."
        ],
        [
          "Tepat. 窓[まど]が開[あ]いています menyatakan keadaan hasil bahwa jendela sedang terbuka.",
          "Correct. 窓[まど]が開[あ]いています describes the resultant state that the window is open."
        ],
        [
          "開[あ]きません berarti tidak terbuka atau tidak akan terbuka.",
          "開[あ]きません means it does not or will not open."
        ],
        [
          "開[あ]けました adalah kata kerja transitif yang memakai partikel を, bukan が, dan menyatakan tindakan lampau.",
          "開[あ]けました is transitive and takes particle を rather than が, and reports a past action."
        ]
      ]
    },
    {
      "id": "U15-MR-Q4",
      "objectiveId": "G099",
      "skill": "form",
      "prompt": [
        "Temanmu bertanya apakah sekarang sedang turun salju, padahal di luar cerah. Pilih jawaban negatif yang tepat.",
        "Your friend asks whether it is snowing right now, though it is clear outside. Choose the right negative reply."
      ],
      "stem": "A：外[そと]は雪[ゆき]が降[ふ]っていますか。\nB：いいえ、今[いま]は＿＿。",
      "options": [
        "降[ふ]っています",
        "降[ふ]りません",
        "降[ふ]っていません",
        "降[ふ]りました"
      ],
      "answer": 2,
      "feedback": [
        [
          "降[ふ]っています bersifat positif dan bertentangan dengan いいえ.",
          "降[ふ]っています is affirmative and contradicts いいえ."
        ],
        [
          "降[ふ]りません berarti tidak akan turun salju. Untuk menyangkal kejadian saat ini (今[いま]), gunakan Vていません.",
          "降[ふ]りません means it will not snow. To negate an event happening right now (今[いま]), use Vていません."
        ],
        [
          "Tepat. 降[ふ]っていません menyangkal bahwa salju sedang turun sekarang.",
          "Correct. 降[ふ]っていません negates that it is snowing right now."
        ],
        [
          "降[ふ]りました menyatakan kejadian lampau yang positif.",
          "降[ふ]りました states a positive past event."
        ]
      ]
    },
    {
      "id": "U15-MR-Q5",
      "objectiveId": "G101",
      "skill": "nuance",
      "prompt": [
        "Temanmu bertanya apakah kamu sudah menulis laporan, tetapi kamu belum menyelesaikannya. Pilih jawaban yang paling tepat.",
        "Your friend asks whether you have written the report, but you have not done it yet. Choose the best reply."
      ],
      "stem": "A：レポートはもう書[か]きましたか。\nB：いいえ、＿＿。",
      "options": [
        "もう書[か]きました",
        "まだ書[か]きませんでした",
        "まだ書[か]いていません",
        "もう書[か]いていません"
      ],
      "answer": 2,
      "feedback": [
        [
          "もう書[か]きました berarti sudah menulis, bertentangan dengan いいえ.",
          "もう書[か]きました means you already wrote it, contradicting いいえ."
        ],
        [
          "Untuk makna “belum”, まだ tidak dipasangkan dengan Vませんでした, melainkan dengan Vていません.",
          "For “not yet,” まだ does not pair with Vませんでした, but with Vていません."
        ],
        [
          "Tepat. まだ書[か]いていません menyatakan bahwa laporan belum ditulis sampai sekarang.",
          "Correct. まだ書[か]いていません states that the report has not been written yet."
        ],
        [
          "もう berarti “sudah”, tidak cocok untuk menyatakan “belum” bersama 書[か]いていません.",
          "もう means “already” and does not express “not yet” with 書[か]いていません."
        ]
      ]
    },
    {
      "id": "U15-MR-Q6",
      "objectiveId": "G100",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa Yuta suka mendengarkan musik.",
        "Arrange the four pieces to say that Yuta likes listening to music."
      ],
      "stem": "",
      "starOrder": {
        "before": "ユタさんは",
        "after": "です。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "d",
        "c",
        "a"
      ],
      "options": [
        "好[す]き",
        "音楽[おんがく]を",
        "のが",
        "聞[き]く"
      ],
      "answer": 2,
      "feedback": [
        [
          "好[す]き berada di slot terakhir tepat sebelum です.",
          "好[す]き goes in the final slot right before です."
        ],
        [
          "音楽[おんがく]を menempati slot pertama sebagai objek dari 聞[き]く.",
          "音楽[おんがく]を belongs in slot 1 as the object of 聞[き]く."
        ],
        [
          "Tepat. Urutannya ユタさんは音楽[おんがく]を聞[き]くのが好[す]きです。",
          "Correct. The order is ユタさんは音楽[おんがく]を聞[き]くのが好[す]きです。"
        ],
        [
          "聞[き]く dalam bentuk kamus menempati slot kedua tepat sebelum のが.",
          "聞[き]く in dictionary form goes in slot 2 right before のが."
        ]
      ]
    },
    {
      "id": "U15-MR-Q7",
      "objectiveId": "G098",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa Pak Sato memakai kacamata.",
        "Arrange the four pieces to say that Mr. Sato wears glasses."
      ],
      "stem": "",
      "starOrder": {
        "before": "佐藤[さとう]さんは",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "b",
        "a",
        "d"
      ],
      "options": [
        "かけて",
        "を",
        "メガネ",
        "います"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 佐藤[さとう]さんはメガネをかけています。",
          "Correct. The order is 佐藤[さとう]さんはメガネをかけています。"
        ],
        [
          "を menandai objek メガネ pada slot kedua.",
          "を marks the object メガネ in slot 2."
        ],
        [
          "メガネ menempati slot pertama sebelum partikel を.",
          "メガネ goes in slot 1 before particle を."
        ],
        [
          "います menutup pola keadaan hasil Vています di slot terakhir.",
          "います closes the resultant-state Vています pattern in the final slot."
        ]
      ]
    },
    {
      "id": "U15-MR-Q8",
      "objectiveId": "G102",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menanyakan apakah kereta sudah berangkat.",
        "Arrange the four pieces to ask whether the train has already departed."
      ],
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "か。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "d",
        "a",
        "b"
      ],
      "options": [
        "もう",
        "出[で]ました",
        "電車[でんしゃ]",
        "は"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya すみません、電車[でんしゃ]はもう出[で]ましたか。",
          "Correct. The order is すみません、電車[でんしゃ]はもう出[で]ましたか。"
        ],
        [
          "出[で]ました menempati slot terakhir tepat sebelum か.",
          "出[で]ました goes in the final slot right before か."
        ],
        [
          "電車[でんしゃ] menempati slot pertama sebagai topik sebelum は.",
          "電車[でんしゃ] belongs in slot 1 as the topic before は."
        ],
        [
          "は menandai topik 電車[でんしゃ] di slot kedua.",
          "は marks the topic 電車[でんしゃ] in slot 2."
        ]
      ]
    },
    {
      "id": "U15-MR-Q9",
      "objectiveId": "G096",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk kata kerja yang tepat untuk bagian ① sesuai petunjuk waktu 今[いま].",
        "Choose the right verb form for blank ① matching the time clue 今[いま]."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "聞[き]きます",
        "聞[き]いています",
        "聞[き]く",
        "聞[き]いて"
      ],
      "answer": 1,
      "feedback": [
        [
          "聞[き]きます menyatakan rencana atau kebiasaan, bukan kegiatan yang sedang terjadi 今[いま].",
          "聞[き]きます expresses a plan or habit rather than what is happening 今[いま]."
        ],
        [
          "Tepat. 聞[き]いています menyatakan bahwa Ken sekarang sedang mendengarkan musik.",
          "Correct. 聞[き]いています states that Ken is listening to music right now."
        ],
        [
          "聞[き]く adalah bentuk kamus ragam biasa, tidak selaras dengan teks sopan です・ます.",
          "聞[き]く is a plain dictionary form and does not match the polite です・ます passage."
        ],
        [
          "聞[き]いて belum selesai sebagai predikat akhir kalimat.",
          "聞[き]いて is incomplete as a sentence-final predicate."
        ]
      ]
    },
    {
      "id": "U15-MR-Q10",
      "objectiveId": "G100",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih penghubung yang tepat untuk bagian ② setelah bentuk kamus 作[つく]る sebelum 好[す]きです.",
        "Choose the right connector for blank ② after dictionary form 作[つく]る before 好[す]きです."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "が",
        "のを",
        "のが",
        "に"
      ],
      "answer": 2,
      "feedback": [
        [
          "が saja tidak cukup; kata kerja 作[つく]る perlu diubah menjadi nomina dengan の lebih dulu.",
          "が alone is not enough; the verb 作[つく]る must be nominalized with の first."
        ],
        [
          "好[す]きです berpasangan dengan が, bukan を.",
          "好[す]きです pairs with が, not を."
        ],
        [
          "Tepat. 作[つく]るのが好[す]きです berarti “suka membuat (kue)”.",
          "Correct. 作[つく]るのが好[す]きです means “likes making (cake).”"
        ],
        [
          "に tidak menghubungkan kata kerja dengan 好[す]きです.",
          "に does not link a verb to 好[す]きです."
        ]
      ]
    },
    {
      "id": "U15-MR-Q11",
      "objectiveId": "G101",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata keterangan yang tepat untuk bagian ③ karena mereka belum makan siang meski sudah jam 12.",
        "Choose the right adverb for blank ③ since they have not eaten lunch yet even though it is already 12 o’clock."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "もう",
        "まだ",
        "これから",
        "さっき"
      ],
      "answer": 1,
      "feedback": [
        [
          "もう berarti “sudah” dan tidak dipakai dengan 食[た]べていません untuk makna “belum”.",
          "もう means “already” and is not used with 食[た]べていません to mean “not yet.”"
        ],
        [
          "Tepat. まだ berpasangan dengan 食[た]べていません untuk menyatakan “belum makan”.",
          "Correct. まだ pairs with 食[た]べていません to express “have not eaten yet.”"
        ],
        [
          "これから berarti “mulai sekarang”, tidak cocok dengan bentuk negatif 食[た]べていません di sini.",
          "これから means “from now on” and does not fit the negative 食[た]べていません here."
        ],
        [
          "さっき berarti “tadi” dan merujuk ke waktu lampau yang baru lewat, bukan “belum”.",
          "さっき means “a moment ago” and refers to the recent past rather than “not yet.”"
        ]
      ]
    },
    {
      "id": "U15-MR-Q12",
      "objectiveId": "G102",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata keterangan yang tepat untuk bagian ④ bersama predikat lampau 帰[かえ]りました.",
        "Choose the right adverb for blank ④ together with the past predicate 帰[かえ]りました."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "まだ",
        "もう",
        "ぜんぜん",
        "あまり"
      ],
      "answer": 1,
      "feedback": [
        [
          "まだ tidak berpasangan dengan kata kerja lampau positif 帰[かえ]りました untuk makna “sudah pulang”.",
          "まだ does not pair with positive past 帰[かえ]りました to mean “already returned.”"
        ],
        [
          "Tepat. もう帰[かえ]りました menyatakan bahwa ayah sudah pulang dari supermarket.",
          "Correct. もう帰[かえ]りました states that Dad has already returned from the supermarket."
        ],
        [
          "ぜんぜん harus berpasangan dengan bentuk negatif, bukan 帰[かえ]りました.",
          "ぜんぜん requires a negative form, not affirmative 帰[かえ]りました."
        ],
        [
          "あまり juga menuntut predikat negatif.",
          "あまり also requires a negative predicate."
        ]
      ]
    },
    {
      "id": "U15-MR-Q13",
      "objectiveId": "G097",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan bahwa kamu rutin minum teh setiap pagi.",
        "Complete this sentence to state that you regularly drink tea every morning."
      ],
      "stem": "",
      "explanation": [
        "Gunakan bentuk て dari 飲[の]む (飲[の]んで) diikuti います untuk kebiasaan rutin setiap pagi: 飲[の]んでいます.",
        "Use the て-form of 飲[の]む (飲[の]んで) followed by います for a regular morning habit: 飲[の]んでいます."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "わたしは毎朝[まいあさ]、お茶[ちゃ]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "rutin minum (飲[の]む) setiap pagi · sopan",
            "regularly drink (飲[の]む) every morning · polite"
          ]
        ],
        "accepted": [
          [
            "飲[の]んでいます"
          ],
          [
            "のんでいます"
          ]
        ],
        "sample": "わたしは毎朝[まいあさ]、お茶[ちゃ]を飲[の]んでいます。",
        "traps": [
          {
            "patterns": [
              "飲[の]みました",
              "のみました"
            ],
            "feedback": [
              "飲[の]みました menyatakan masa lalu. Untuk kebiasaan rutin 毎朝[まいあさ], gunakan 飲[の]んでいます.",
              "飲[の]みました refers to the past. For a 毎朝[まいあさ] daily habit, use 飲[の]んでいます."
            ]
          },
          {
            "patterns": [
              "飲[の]ています",
              "のています",
              "飲[の]みっています",
              "のみっています"
            ],
            "feedback": [
              "Bentuk て dari 飲[の]む adalah 飲[の]んで, sehingga menjadi 飲[の]んでいます.",
              "The て-form of 飲[の]む is 飲[の]んで, giving 飲[の]んでいます."
            ]
          }
        ]
      }
    },
    {
      "id": "U15-MR-Q14",
      "objectiveId": "G099",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya apakah ia boleh menelepon adikmu sekarang. Jawab bahwa sekarang ia tidak sedang tidur.",
        "Your friend asks whether they can call your younger brother now. Reply that he is not sleeping right now."
      ],
      "stem": "",
      "explanation": [
        "Ubah kata kerja kelompok 2 寝[ね]る menjadi bentuk negatif Vていません: 寝[ね]ていません.",
        "Change the group 2 verb 寝[ね]る into the negative Vていません form: 寝[ね]ていません."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "今[いま]、弟[おとうと]に電話[でんわ]してもいいですか。"
          }
        ],
        "template": [
          {
            "before": "はい、今[いま]は",
            "after": "。"
          }
        ],
        "cues": [
          [
            "tidak sedang tidur (寝[ね]る) · negatif sopan",
            "is not sleeping (寝[ね]る) · polite negative"
          ]
        ],
        "accepted": [
          [
            "寝[ね]ていません"
          ],
          [
            "ねていません"
          ]
        ],
        "sample": "はい、今[いま]は寝[ね]ていません。",
        "traps": [
          {
            "patterns": [
              "寝[ね]ません",
              "ねません"
            ],
            "feedback": [
              "寝[ね]ません berarti tidak akan tidur. Untuk “tidak sedang tidur sekarang”, gunakan 寝[ね]ていません.",
              "寝[ね]ません means “will not sleep.” For “is not sleeping right now,” use 寝[ね]ていません."
            ]
          },
          {
            "patterns": [
              "寝[ね]っています",
              "ねっています",
              "寝[ね]っていません",
              "ねっていません"
            ],
            "feedback": [
              "寝[ね]る adalah kata kerja kelompok 2, sehingga bentuk て-nya 寝[ね]て (bukan 寝[ね]って): 寝[ね]ていません.",
              "寝[ね]る is a group 2 verb, so its て-form is 寝[ね]て (not 寝[ね]って): 寝[ね]ていません."
            ]
          },
          {
            "patterns": [
              "寝[ね]ています",
              "ねています"
            ],
            "feedback": [
              "寝[ね]ています berarti sedang tidur. Untuk menyangkal, gunakan 寝[ね]ていません.",
              "寝[ね]ています means he is sleeping. To negate it, use 寝[ね]ていません."
            ]
          }
        ]
      }
    },
    {
      "id": "U15-MR-Q15",
      "objectiveId": "G102",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya apakah kamu sudah minum obat. Jawab dengan sopan bahwa kamu sudah meminumnya.",
        "Your friend asks whether you have taken your medicine. Politely reply that you already took it."
      ],
      "stem": "",
      "explanation": [
        "Pasangkan もう (“sudah”) dengan bentuk lampau sopan 飲[の]みました: もう飲[の]みました.",
        "Pair もう (“already”) with polite past 飲[の]みました: もう飲[の]みました."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "薬[くすり]は飲[の]みましたか。"
          }
        ],
        "template": [
          {
            "before": "はい、",
            "after": "。"
          }
        ],
        "cues": [
          [
            "sudah minum (飲[の]む) · sopan",
            "already took (飲[の]む) · polite"
          ]
        ],
        "accepted": [
          [
            "もう飲[の]みました"
          ],
          [
            "もうのみました"
          ]
        ],
        "sample": "はい、もう飲[の]みました。",
        "traps": [
          {
            "patterns": [
              "まだ飲[の]みました",
              "まだのみました"
            ],
            "feedback": [
              "Gunakan もう (“sudah”), bukan まだ, di depan 飲[の]みました.",
              "Use もう (“already”), not まだ, before 飲[の]みました."
            ]
          },
          {
            "patterns": [
              "もう飲[の]みます",
              "もうのみます"
            ],
            "feedback": [
              "Tindakan yang sudah selesai memakai bentuk lampau 飲[の]みました: もう飲[の]みました.",
              "An already completed action uses the past form 飲[の]みました: もう飲[の]みました."
            ]
          },
          {
            "patterns": [
              "もう飲[の]んでいます",
              "もうのんでいます"
            ],
            "feedback": [
              "Untuk menyatakan obat sudah selesai diminum, gunakan もう飲[の]みました.",
              "To report that you already took the medicine, use もう飲[の]みました."
            ]
          }
        ]
      }
    }
  ]
};
