const passage = {
  "id": "N4-U18-P1",
  "title": [
    "Hari pertama magang di perusahaan",
    "First day of a company internship"
  ],
  "segments": [
    "今日[きょう]から会社[かいしゃ]のインターンが始[はじ]まりました。午前中[ごぜんちゅう]、部長[ぶちょう]は私[わたし]に簡単[かんたん]な資料[しりょう]を",
    {
      "blank": 1
    },
    "。緊張[きんちょう]しましたが、社員[しゃいん]のみなさんが会議[かいぎ]を見学[けんがく]",
    {
      "blank": 2
    },
    "ので、とても勉強[べんきょう]になりました。発表[はっぴょう]のあと、少[すこ]し質問[しつもん]を",
    {
      "blank": 3
    },
    "と言[い]うと、丁寧[ていねい]に答[こた]えてくれました。帰[かえ]る前[まえ]に、先輩[せんぱい]に長[なが]い報告書[ほうこくしょ]を書[か]か",
    {
      "blank": 4
    },
    "が、いい経験[けいけん]でした。"
  ]
};

export default {
  "id": "U18-MR",
  "unitId": "U18",
  "title": [
    "Mini-review Unit 18 · Bentuk kausatif dan instruksi",
    "Unit 18 Mini-review · Causative voice and permissions"
  ],
  "questions": [
    {
      "id": "U18-MR-Q1",
      "objectiveId": "G120",
      "skill": "form",
      "prompt": [
        "Pilih bentuk kausatif yang tepat dari verba Golongan 1 読[よ]む.",
        "Choose the right causative form of Group 1 verb 読[よ]む."
      ],
      "stem": "先生[せんせい]は学生[がくせい]に新[あたら]しい単語[たんご]を＿＿。",
      "options": [
        "読[よ]ませました",
        "読[よ]みさせました",
        "読[よ]まれました",
        "読[よ]めました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Golongan 1 読[よ]む mengubah む → ませる: 読[よ]ませました.",
          "Correct. Group 1 読[よ]む shifts む → ませる: 読[よ]ませました."
        ],
        [
          "Jangan pakai akar ます 読[よ]み sebelum させる.",
          "Do not use ます-stem 読[よ]み before させる."
        ],
        [
          "読[よ]まれました adalah bentuk pasif atau hormat, bukan menyuruh siswa membaca.",
          "読[よ]まれました is passive/respectful, not having students read."
        ],
        [
          "読[よ]めました adalah bentuk potensial.",
          "読[よ]めました is potential."
        ]
      ]
    },
    {
      "id": "U18-MR-Q2",
      "objectiveId": "G121",
      "skill": "nuance",
      "prompt": [
        "Pilih bentuk kausatif izin yang tepat ketika orang tua membiarkan anak memilih sendiri.",
        "Choose the right permissive causative when parents let a child choose freely."
      ],
      "stem": "父[ちち]は私[わたし]の好[す]きなクラブに入[はい]るのを許[ゆる]し、自由[じゆう]に活動[かつどう]＿＿。",
      "options": [
        "させました",
        "されました",
        "させられました",
        "しました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 活動[かつどう]させました menyatakan orang tua membiarkan/mengizinkan anak beraktivitas.",
          "Correct. 活動[かつどう]させました states the father let the speaker participate freely."
        ],
        [
          "されました adalah pasif/hormat.",
          "されました is passive/respectful."
        ],
        [
          "させられました adalah pasif-kausatif (“dipaksa”).",
          "させられました is causative-passive (“was forced”)."
        ],
        [
          "しました berarti ayah sendiri yang beraktivitas.",
          "しました means the father himself participated."
        ]
      ]
    },
    {
      "id": "U18-MR-Q3",
      "objectiveId": "G123",
      "skill": "context",
      "prompt": [
        "Pilih bentuk yang tepat untuk meminta izin melakukan tugas itu sendiri.",
        "Choose the right form to ask permission to do the task yourself."
      ],
      "stem": "その仕事[しごと]、ぜひ私[わたし]に＿＿。",
      "options": [
        "やらせてください",
        "やってください",
        "やられました",
        "やらせられました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. やらせてください meminta izin agar pembicara yang mengerjakannya.",
          "Correct. やらせてください asks permission for the speaker to do it."
        ],
        [
          "やってください menyuruh lawan bicara mengerjakannya.",
          "やってください asks the listener to do it."
        ],
        [
          "やられました adalah bentuk pasif lampau.",
          "やられました is past passive."
        ],
        [
          "やらせられました berarti terpaksa disuruh mengerjakan.",
          "やらせられました means was forced to do it."
        ]
      ]
    },
    {
      "id": "U18-MR-Q4",
      "objectiveId": "G125",
      "skill": "nuance",
      "prompt": [
        "Pilih ungkapan paling formal untuk mengabarkan bahwa kamu akan menghubungi klien besok.",
        "Choose the most formal humble phrase to say you will contact a client tomorrow."
      ],
      "stem": "詳[くわ]しい予定[よてい]は、明日[あした]改[あらた]めてご案内[あんない]＿＿。",
      "options": [
        "させていただきます",
        "していただきます",
        "させてください",
        "させられました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. ご案内[あんない]させていただきます adalah bentuk formal rendah hati untuk tindakan pembicara.",
          "Correct. ご案内[あんない]させていただきます is the formal humble phrasing for the speaker’s action."
        ],
        [
          "していただきます berarti pihak klien yang memandu.",
          "していただきます implies the client is guiding you."
        ],
        [
          "させてください terlalu langsung untuk email bisnis formal.",
          "させてください is too direct for a formal business email."
        ],
        [
          "させられました berarti terpaksa disuruh.",
          "させられました means was forced to do it."
        ]
      ]
    },
    {
      "id": "U18-MR-Q5",
      "objectiveId": "G126",
      "skill": "form",
      "prompt": [
        "Pilih bentuk pasif-kausatif yang tepat untuk menyatakan terpaksa berdiri di kereta.",
        "Choose the right causative-passive form to say you were forced to stand."
      ],
      "stem": "席[せき]がなかったので、一時間[いちじかん]も＿＿。",
      "options": [
        "立[た]たされました",
        "立[た]たせました",
        "立[た]たれました",
        "立[た]ちました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 立[た]たされました (Golongan 1 立[た]つ) menyatakan terpaksa berdiri lama.",
          "Correct. 立[た]たされました (Group 1 立[た]つ) expresses being made to stand for an hour."
        ],
        [
          "立[た]たせました adalah kausatif aktif (“menyuruh berdiri”).",
          "立[た]たせました is active causative (“made someone stand”)."
        ],
        [
          "立[た]たれました adalah pasif biasa, bukan pasif-kausatif.",
          "立[た]たれました is plain passive, not causative-passive."
        ],
        [
          "立[た]ちました sekadar berdiri tanpa nuansa terpaksa.",
          "立[た]ちました simply means stood without feeling forced."
        ]
      ]
    },
    {
      "id": "U18-MR-Q6",
      "objectiveId": "G122",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa guru menyuruh siswa menulis kanji lima kali.",
        "Arrange the four pieces to say the teacher had the students write the kanji five times."
      ],
      "stem": "",
      "starOrder": {
        "before": "先生[せんせい]は",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "書[か]かせました",
        "五回[ごかい]ずつ",
        "学生[がくせい]に",
        "漢字[かんじ]を"
      ],
      "correctOrder": [
        "c",
        "d",
        "b",
        "a"
      ],
      "answer": 1,
      "feedback": [
        [
          "書[か]かせました menutup verba kausatif di slot terakhir.",
          "書[か]かせました closes the causative verb in the final slot."
        ],
        [
          "Tepat. Urutannya 先生[せんせい]は学生[がくせい]に漢字[かんじ]を五回[ごかい]ずつ書[か]かせました。",
          "Correct. The order is 先生[せんせい]は学生[がくせい]に漢字[かんじ]を五回[ごかい]ずつ書[か]かせました。"
        ],
        [
          "学生[がくせい]に menandai pihak yang disuruh di slot pertama.",
          "学生[がくせい]に marks the students in slot 1."
        ],
        [
          "漢字[かんじ]を adalah objek langsung di slot kedua.",
          "漢字[かんじ]を is the direct object in slot 2."
        ]
      ]
    },
    {
      "id": "U18-MR-Q7",
      "objectiveId": "G124",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kamu diizinkan memakai dapur oleh ibu angkat.",
        "Arrange the four pieces to say your host mother let you use the kitchen."
      ],
      "stem": "",
      "starOrder": {
        "before": "ホストマザーに",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "もらいました",
        "台所[だいどころ]を",
        "使[つか]わせて",
        "自由[じゆう]に"
      ],
      "correctOrder": [
        "b",
        "d",
        "c",
        "a"
      ],
      "answer": 2,
      "feedback": [
        [
          "もらいました menutup penerimaan izin di slot terakhir.",
          "もらいました closes receiving permission in the final slot."
        ],
        [
          "台所[だいどころ]を adalah objek langsung di slot pertama.",
          "台所[だいどころ]を is the direct object in slot 1."
        ],
        [
          "Tepat. Urutannya ホストマザーに台所[だいどころ]を自由[じゆう]に使[つか]わせてもらいました。",
          "Correct. The order is ホストマザーに台所[だいどころ]を自由[じゆう]に使[つか]わせてもらいました。"
        ],
        [
          "自由[じゆう]に menerangkan cara memakai di slot kedua.",
          "自由[じゆう]に describes freely in slot 2."
        ]
      ]
    },
    {
      "id": "U18-MR-Q8",
      "objectiveId": "G126",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kamu dipaksa menyanyi di depan kelas.",
        "Arrange the four pieces to say you were made to sing in front of the class."
      ],
      "stem": "",
      "starOrder": {
        "before": "授業[じゅぎょう]で",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "歌[うた]わされ",
        "みんなの前[まえ]で",
        "先生[せんせい]に",
        "ました"
      ],
      "correctOrder": [
        "c",
        "b",
        "a",
        "d"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 授業[じゅぎょう]で先生[せんせい]にみんなの前[まえ]で歌[うた]わされました。",
          "Correct. The order is 授業[じゅぎょう]で先生[せんせい]にみんなの前[まえ]で歌[うた]わされました。"
        ],
        [
          "みんなの前[まえ]で menyebut tempat di slot kedua.",
          "みんなの前[まえ]で gives the place in slot 2."
        ],
        [
          "先生[せんせい]に menandai pelaku penyuruh di slot pertama.",
          "先生[せんせい]に marks the person who made you sing in slot 1."
        ],
        [
          "ました menutup pasif-kausatif lampau di slot terakhir.",
          "ました closes the past causative-passive in the final slot."
        ]
      ]
    },
    {
      "id": "U18-MR-Q9",
      "objectiveId": "G122",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) untuk menyatakan kepala bagian menugaskan penulis membuat bahan ringkas.",
        "Choose the best option for blank (1) saying the manager had the writer make a simple handout."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "作[つく]らせました",
        "作[つく]られました",
        "作[つく]らせられました",
        "作[つく]りました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 部長[ぶちょう]は私[わたし]に資料[しりょう]を作[つく]らせました adalah kausatif penugasan.",
          "Correct. 部長[ぶちょう]は私[わたし]に資料[しりょう]を作[つく]らせました is the causative assignment."
        ],
        [
          "作[つく]られました berarti kepala bagian mengalami pembuatan, salah subjek.",
          "作[つく]られました reverses the subject role."
        ],
        [
          "作[つく]らせられました berarti kepala bagian yang dipaksa membuat.",
          "作[つく]らせられました means the manager was forced to make it."
        ],
        [
          "作[つく]りました tidak cocok dengan 私[わたし]に.",
          "作[つく]りました clashes with 私[わたし]に."
        ]
      ]
    },
    {
      "id": "U18-MR-Q10",
      "objectiveId": "G124",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) untuk menyatakan para karyawan mengizinkan penulis mengamati rapat.",
        "Choose the best option for blank (2) saying the staff kindly let the writer observe the meeting."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "させてくれた",
        "させられた",
        "してくれた",
        "させたかった"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 社員[しゃいん]のみなさんが見学[けんがく]させてくれたので berarti para karyawan bermurah hati mengizinkan penulis mengamati.",
          "Correct. 社員[しゃいん]のみなさんが見学[けんがく]させてくれたので means the staff kindly let the writer observe."
        ],
        [
          "させられた berarti para karyawan yang dipaksa mengamati.",
          "させられた means the staff were forced to observe."
        ],
        [
          "してくれた berarti para karyawan yang mengamati demi penulis.",
          "してくれた means the staff observed on the writer’s behalf."
        ],
        [
          "させたかった hanya keinginan, bukan izin yang benar terjadi.",
          "させたかった only states desire, not actual permission."
        ]
      ]
    },
    {
      "id": "U18-MR-Q11",
      "objectiveId": "G125",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk permintaan izin sopan mengajukan pertanyaan.",
        "Choose the best option for blank (3) politely asking permission to ask a question."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "させていただけますか",
        "していただけますか",
        "させられましたか",
        "させますか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 質問[しつもん]をさせていただけますか adalah cara sopan formal meminta izin bertanya.",
          "Correct. 質問[しつもん]をさせていただけますか formally asks permission to ask a question."
        ],
        [
          "していただけますか meminta lawan bicara yang bertanya.",
          "していただけますか asks the listener to ask a question."
        ],
        [
          "させられましたか menanyakan apakah kamu dipaksa bertanya.",
          "させられましたか asks whether you were forced to ask."
        ],
        [
          "させますか terdengar kasar karena menyuruh/mengizinkan lawan bicara.",
          "させますか sounds unnatural as a permission request."
        ]
      ]
    },
    {
      "id": "U18-MR-Q12",
      "objectiveId": "G126",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk menyatakan disuruh menulis laporan panjang oleh senior.",
        "Choose the best option for blank (4) saying the writer was made to write a long report by a senior."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "されました",
        "せました",
        "れました",
        "せてもらいました"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 書[か]かされました adalah pasif-kausatif yang menyatu dengan kontras が、いい経験[けいけん]でした.",
          "Correct. 書[か]かされました is causative-passive matching the contrast が、いい経験[けいけん]でした."
        ],
        [
          "書[か]かせました berarti penulis yang menyuruh senior.",
          "書[か]かせました means the writer made the senior write it."
        ],
        [
          "書[か]かれました adalah pasif biasa dan tidak cocok dengan struktur ini.",
          "書[か]かれました is plain passive and clashes with this structure."
        ],
        [
          "書[か]かせてもらいました bernuansa senang diberi izin, kurang cocok dengan kontras が.",
          "書[か]かせてもらいました expresses glad permission, clashing with が."
        ]
      ]
    },
    {
      "id": "U18-MR-Q13",
      "objectiveId": "G123",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi permintaan izin berikut: karena dingin, tolong izinkan saya menutup jendela.",
        "Complete this permission request: since it is cold, please let me close the window."
      ],
      "stem": "",
      "explanation": [
        "Golongan 2 閉[し]める → 閉[し]めさせてください.",
        "Group 2 閉[し]める → 閉[し]めさせてください."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "少[すこ]し寒[さむ]いので、窓[まど]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "izinkan saya menutup (閉[し]める + させてください)",
            "please let me close (閉[し]める + させてください)"
          ]
        ],
        "accepted": [
          [
            "閉[し]めさせてください"
          ],
          [
            "しめさせてください"
          ]
        ],
        "sample": "少[すこ]し寒[さむ]いので、窓[まど]を閉[し]めさせてください。",
        "traps": [
          {
            "patterns": [
              "閉[し]めてください",
              "しめてください"
            ],
            "feedback": [
              "閉[し]めてください menyuruh lawan bicara menutup; minta izin menutup sendiri memakai 閉[し]めさせてください.",
              "閉[し]めてください asks the listener to close it; asking to do it yourself uses 閉[し]めさせてください."
            ]
          },
          {
            "patterns": [
              "閉[し]めせてください",
              "しめせてください"
            ],
            "feedback": [
              "Golongan 2 閉[し]める memakai させて: 閉[し]めさせてください.",
              "Group 2 閉[し]める takes させて: 閉[し]めさせてください."
            ]
          }
        ]
      }
    },
    {
      "id": "U18-MR-Q14",
      "objectiveId": "G125",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Klien bertanya apakah kamu sudah siap memulai presentasi. Jawab dengan rendah hati formal bahwa kamu akan memulainya sekarang (始[はじ]める).",
        "A client asks if you are ready to start the presentation. Formally reply that you will begin now (始[はじ]める)."
      ],
      "stem": "",
      "explanation": [
        "Golongan 2 始[はじ]める → 始[はじ]めさせていただきます.",
        "Group 2 始[はじ]める → 始[はじ]めさせていただきます."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "そろそろ発表[はっぴょう]の準備[じゅんび]はよろしいでしょうか。"
          }
        ],
        "template": [
          {
            "before": "はい、ただいまから",
            "after": "。"
          }
        ],
        "cues": [
          [
            "izinkan saya memulai (始[はじ]める + させていただく) · sopan",
            "allow me to start (始[はじ]める + させていただく) · polite"
          ]
        ],
        "accepted": [
          [
            "始[はじ]めさせていただきます"
          ],
          [
            "はじめさせていただきます"
          ]
        ],
        "sample": "はい、ただいまから始[はじ]めさせていただきます。",
        "traps": [
          {
            "patterns": [
              "始[はじ]めていただきます",
              "はじめていただきます"
            ],
            "feedback": [
              "始[はじ]めていただきます meminta klien yang memulai; kamu yang memulai jadi pakai 始[はじ]めさせていただきます.",
              "始[はじ]めていただきます asks the client to start; when you start, use 始[はじ]めさせていただきます."
            ]
          },
          {
            "patterns": [
              "始[はじ]めせていただきます",
              "はじめせていただきます"
            ],
            "feedback": [
              "Golongan 2 始[はじ]める memakai させて: 始[はじ]めさせていただきます.",
              "Group 2 始[はじ]める takes させて: 始[はじ]めさせていただきます."
            ]
          }
        ]
      }
    },
    {
      "id": "U18-MR-Q15",
      "objectiveId": "G120",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat kausatif berikut: ibu menyuruh anak-anak menggosok gigi sebelum tidur.",
        "Complete this causative sentence: Mom had the children brush their teeth before bed."
      ],
      "stem": "",
      "explanation": [
        "Golongan 1 磨[みが]く → 磨[みが]かせました.",
        "Group 1 磨[みが]く → 磨[みが]かせました."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "寝[ね]る前[まえ]に、母[はは]は子[こ]どもに歯[は]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "menyuruh menggosok (磨[みが]く · kausatif lampau) · sopan",
            "made them brush (磨[みが]く · past causative) · polite"
          ]
        ],
        "accepted": [
          [
            "磨[みが]かせました"
          ],
          [
            "みがかせました"
          ]
        ],
        "sample": "寝[ね]る前[まえ]に、母[はは]は子[こ]どもに歯[は]を磨[みが]かせました。",
        "traps": [
          {
            "patterns": [
              "磨[みが]きさせました",
              "みがきさせました"
            ],
            "feedback": [
              "Golongan 1 磨[みが]く berubah く → かせる: 磨[みが]かせました.",
              "Group 1 磨[みが]く shifts く → かせる: 磨[みが]かせました."
            ]
          },
          {
            "patterns": [
              "磨[みが]かれました",
              "みがかれました"
            ],
            "feedback": [
              "磨[みが]かれました adalah pasif; ibu yang menyuruh anak memakai 磨[みが]かせました.",
              "磨[みが]かれました is passive; Mom having the child brush uses 磨[みが]かせました."
            ]
          }
        ]
      }
    }
  ]
};
