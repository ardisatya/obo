const passage = {
  "id": "N5-U13-P1",
  "title": [
    "Aturan berkunjung ke museum seni",
    "Rules for visiting the art museum"
  ],
  "segments": [
    "これから美術館[びじゅつかん]へ入[はい]ります。中[なか]では静[しず]かに歩[ある]いて",
    {
      "blank": 1
    },
    "。絵[え]の前[まえ]で写真[しゃしん]を撮[と]って",
    {
      "blank": 2
    },
    "。でも、入口[いりぐち]のロビーでは水[みず]を飲[の]んで",
    {
      "blank": 3
    },
    "。学生証[がくせいしょう]は持[も]っていますか。受付[うけつけ]で見[み]せ",
    {
      "blank": 4
    },
    "。"
  ]
};

export default {
  "id": "U13-MR",
  "unitId": "U13",
  "title": [
    "Mini-review Unit 13 · Izin dan aturan",
    "Unit 13 Mini-review · Permissions and rules"
  ],
  "questions": [
    {
      "id": "U13-MR-Q1",
      "objectiveId": "G082",
      "skill": "context",
      "prompt": [
        "Petugas resepsionis meminta pengunjung menulis nomor telepon dengan sopan. Pilih bentuk yang tepat.",
        "The receptionist politely asks a visitor to write their phone number. Choose the right form."
      ],
      "stem": "A：すみません、ここに電話番号[でんわばんごう]を＿＿。\nB：はい、わかりました。",
      "options": [
        "書[か]いてください",
        "書[か]くください",
        "書[か]きください",
        "書[か]いたください"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 書[か]いてください meminta secara sopan dengan bentuk て + ください.",
          "Correct. 書[か]いてください makes a polite request using て-form + ください."
        ],
        [
          "ください tidak dapat langsung mengikuti bentuk kamus 書[か]く.",
          "ください cannot directly follow the dictionary form 書[か]く."
        ],
        [
          "ください tidak mengikuti pangkal ます 書[か]き, melainkan bentuk て.",
          "ください does not attach to the ます-stem 書[か]き, but to the て-form."
        ],
        [
          "書[か]いた adalah bentuk lampau た, bukan bentuk て.",
          "書[か]いた is the past た-form, not the て-form."
        ]
      ]
    },
    {
      "id": "U13-MR-Q2",
      "objectiveId": "G083",
      "skill": "nuance",
      "prompt": [
        "Di ruang baca, petugas meminta pengunjung secara sopan agar tidak makan camilan. Pilih ungkapan yang sesuai.",
        "In the reading room, the attendant politely asks a visitor not to eat snacks. Choose the right expression."
      ],
      "stem": "A：ここは読書室[どくしょしつ]ですから、お菓子[かし]を＿＿。\nB：あ、すみません。",
      "options": [
        "食[た]べてください",
        "食[た]べないでください",
        "食[た]べてもいいです",
        "食[た]べなくてもいいです"
      ],
      "answer": 1,
      "feedback": [
        [
          "食[た]べてください berarti meminta makan, bertolak belakang dengan maksud petugas.",
          "食[た]べてください asks them to eat, the opposite of the attendant’s intent."
        ],
        [
          "Tepat. 食[た]べないでください meminta dengan sopan agar tidak makan di ruang baca.",
          "Correct. 食[た]べないでください politely asks the visitor not to eat in the reading room."
        ],
        [
          "食[た]べてもいいです memberi izin makan, bukan meminta agar tidak makan.",
          "食[た]べてもいいです gives permission to eat rather than asking not to."
        ],
        [
          "食[た]べなくてもいいです berarti “tidak perlu makan”, bukan permintaan untuk tidak makan.",
          "食[た]べなくてもいいです means “you do not have to eat,” not “please do not eat.”"
        ]
      ]
    },
    {
      "id": "U13-MR-Q3",
      "objectiveId": "G085",
      "skill": "context",
      "prompt": [
        "Pengunjung ingin meminta izin untuk melihat brosur di meja staf. Pilih penutup kalimat yang tepat.",
        "A visitor wants to ask permission to look at a brochure on the staff desk. Choose the right ending."
      ],
      "stem": "A：すみません、このパンフレットを見[み]て＿＿。\nB：はい、どうぞ。",
      "options": [
        "ください",
        "はいけません",
        "もいいですか",
        "もいいです"
      ],
      "answer": 2,
      "feedback": [
        [
          "見[み]てください meminta staf yang melihat brosur, bukan meminta izin untuk melihatnya sendiri.",
          "見[み]てください asks the staff to look at it rather than asking permission yourself."
        ],
        [
          "見[み]てはいけません menyatakan larangan, bukan pertanyaan izin.",
          "見[み]てはいけません states a prohibition, not a request for permission."
        ],
        [
          "Tepat. 見[み]てもいいですか meminta izin dengan sopan dan dijawab はい、どうぞ.",
          "Correct. 見[み]てもいいですか politely asks permission and pairs with はい、どうぞ."
        ],
        [
          "見[み]てもいいです memberi izin, bukan meminta izin kepada orang lain.",
          "見[み]てもいいです grants permission instead of asking for it."
        ]
      ]
    },
    {
      "id": "U13-MR-Q4",
      "objectiveId": "G087",
      "skill": "nuance",
      "prompt": [
        "Peserta bertanya apakah harus membawa kamus. Panitia menjelaskan bahwa tidak perlu karena sudah tersedia di kelas.",
        "A participant asks if they must bring a dictionary. Staff explain it is unnecessary since dictionaries are already in the classroom."
      ],
      "stem": "A：辞書[じしょ]を持[も]って行[い]かなければなりませんか。\nB：いいえ、教室[きょうしつ]にありますから、持[も]って行[い]か＿＿。",
      "options": [
        "なければなりません",
        "てはいけません",
        "ないでください",
        "なくてもいいです"
      ],
      "answer": 3,
      "feedback": [
        [
          "なければなりません berarti “harus”, bertentangan dengan いいえ.",
          "なければなりません means “must,” contradicting いいえ."
        ],
        [
          "てはいけません melarang membawa kamus dan tidak disambung dari pangkal 行[い]か.",
          "てはいけません prohibits bringing one and does not attach to the stem 行[い]か."
        ],
        [
          "ないでください berarti meminta agar tidak membawa, bukan menyatakan “tidak perlu”.",
          "ないでください asks them not to bring one rather than saying “no need to.”"
        ],
        [
          "Tepat. 持[も]って行[い]かなくてもいいです menyatakan bahwa membawa kamus tidak wajib.",
          "Correct. 持[も]って行[い]かなくてもいいです states that bringing a dictionary is not required."
        ]
      ]
    },
    {
      "id": "U13-MR-Q5",
      "objectiveId": "G086",
      "skill": "form",
      "prompt": [
        "Papan aturan di depan pameran melarang pengunjung menyentuh karya (触[さわ]る). Pilih bentuk larangan yang benar.",
        "A sign in front of an exhibit forbids visitors from touching the artwork (触[さわ]る). Choose the correct prohibition form."
      ],
      "stem": "作品[さくひん]に＿＿。",
      "options": [
        "触[さわ]ってはいけません",
        "触[さわ]るはいけません",
        "触[さわ]ってもいけません",
        "触[さわ]りてはいけません"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 触[さわ]る berubah ke bentuk て menjadi 触[さわ]って lalu diikuti はいけません.",
          "Correct. 触[さわ]る changes to the て-form 触[さわ]って, followed by はいけません."
        ],
        [
          "はいけません tidak boleh langsung disambung dari bentuk kamus 触[さわ]る.",
          "はいけません cannot attach directly to the dictionary form 触[さわ]る."
        ],
        [
          "Pola larangan memakai はいけません, bukan もいけません.",
          "The prohibition pattern uses はいけません, not もいけません."
        ],
        [
          "触[さわ]る adalah kata kerja kelompok 1 sehingga bentuk て adalah 触[さわ]って, bukan 触[さわ]りて.",
          "触[さわ]る is a group 1 verb, so its て-form is 触[さわ]って, not 触[さわ]りて."
        ]
      ]
    },
    {
      "id": "U13-MR-Q6",
      "objectiveId": "G083",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut menjadi permintaan sopan agar tidak berlari di tangga ini.",
        "Arrange the four pieces into a polite request not to run on these stairs."
      ],
      "stem": "",
      "starOrder": {
        "before": "あぶないですから、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "a",
        "c",
        "b",
        "d"
      ],
      "options": [
        "この階段[かいだん]",
        "走[はし]らないで",
        "で",
        "ください"
      ],
      "answer": 1,
      "feedback": [
        [
          "この階段[かいだん] menempati slot pertama sebelum partikel で.",
          "この階段[かいだん] goes in slot 1 before the particle で."
        ],
        [
          "Tepat. Urutannya あぶないですから、この階段[かいだん]で走[はし]らないでください。",
          "Correct. The order is あぶないですから、この階段[かいだん]で走[はし]らないでください。"
        ],
        [
          "で menandai tempat tindakan di slot kedua setelah この階段[かいだん].",
          "で marks the place of action in slot 2 after この階段[かいだん]."
        ],
        [
          "ください menutup permintaan sopan di slot terakhir.",
          "ください closes the polite request in the final slot."
        ]
      ]
    },
    {
      "id": "U13-MR-Q7",
      "objectiveId": "G085",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk meminta izin menyalakan pendingin ruangan.",
        "Arrange the four pieces to ask permission to turn on the air conditioner."
      ],
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        "b",
        "a",
        "d",
        "c"
      ],
      "options": [
        "つけて",
        "エアコンを",
        "いいですか",
        "も"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya すみません、エアコンをつけてもいいですか。",
          "Correct. The order is すみません、エアコンをつけてもいいですか。"
        ],
        [
          "エアコンを menjadi objek kata kerja di slot pertama.",
          "エアコンを is the verb object in slot 1."
        ],
        [
          "いいですか menutup pertanyaan izin di slot terakhir.",
          "いいですか closes the permission question in the final slot."
        ],
        [
          "も menghubungkan つけて dengan いいですか di slot ketiga.",
          "も links つけて to いいですか in slot 3."
        ]
      ]
    },
    {
      "id": "U13-MR-Q8",
      "objectiveId": "G087",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa emailnya tidak perlu ditulis hari ini.",
        "Arrange the four pieces to say that you do not need to write the email today."
      ],
      "stem": "",
      "starOrder": {
        "before": "急[いそ]ぎませんから、メールは",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "d",
        "a",
        "c"
      ],
      "options": [
        "も",
        "今日[きょう]",
        "いいです",
        "書[か]かなくて"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 急[いそ]ぎませんから、メールは今日[きょう]書[か]かなくてもいいです。",
          "Correct. The order is 急[いそ]ぎませんから、メールは今日[きょう]書[か]かなくてもいいです。"
        ],
        [
          "今日[きょう] menyebut keterangan waktu di slot pertama.",
          "今日[きょう] states the time in slot 1."
        ],
        [
          "いいです menutup kalimat di slot terakhir setelah も.",
          "いいです closes the sentence in the final slot after も."
        ],
        [
          "書[か]かなくて berada di slot kedua sebelum も.",
          "書[か]かなくて belongs in slot 2 before も."
        ]
      ]
    },
    {
      "id": "U13-MR-Q9",
      "objectiveId": "G082",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pelengkap yang tepat untuk bagian ① agar pemandu meminta pengunjung berjalan dengan tenang.",
        "Choose the right ending for blank ① so the guide politely asks visitors to walk quietly."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "ください",
        "はいけません",
        "もいいですか",
        "なくてもいいです"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 歩[ある]いてください meminta pengunjung berjalan tenang dengan sopan.",
          "Correct. 歩[ある]いてください politely asks visitors to walk quietly."
        ],
        [
          "歩[ある]いてはいけません justru melarang berjalan dengan tenang.",
          "歩[ある]いてはいけません would forbid walking quietly."
        ],
        [
          "歩[ある]いてもいいですか berbentuk pertanyaan meminta izin, bukan arahan pemandu.",
          "歩[ある]いてもいいですか asks for permission rather than giving guidance."
        ],
        [
          "なくてもいいです tidak disambung dari bentuk て 歩[ある]いて.",
          "なくてもいいです does not attach to the て-form 歩[ある]いて."
        ]
      ]
    },
    {
      "id": "U13-MR-Q10",
      "objectiveId": "G086",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pelengkap yang tepat untuk bagian ② guna menyatakan larangan memotret di depan lukisan.",
        "Choose the right ending for blank ② to express the prohibition against taking photos in front of paintings."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "ください",
        "はいけません",
        "もいいです",
        "もいいですか"
      ],
      "answer": 1,
      "feedback": [
        [
          "撮[と]ってください justru meminta pengunjung memotret lukisan.",
          "撮[と]ってください asks visitors to take photos instead."
        ],
        [
          "Tepat. 撮[と]ってはいけません menyatakan larangan memotret di depan lukisan.",
          "Correct. 撮[と]ってはいけません states that taking photos in front of paintings is prohibited."
        ],
        [
          "撮[と]ってもいいです memberi izin, bertentangan dengan kata でも di kalimat berikutnya.",
          "撮[と]ってもいいです gives permission, clashing with でも in the next sentence."
        ],
        [
          "撮[と]ってもいいですか berbentuk pertanyaan izin, bukan aturan museum.",
          "撮[と]ってもいいですか is a permission question, not a museum rule."
        ]
      ]
    },
    {
      "id": "U13-MR-Q11",
      "objectiveId": "G084",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pelengkap yang tepat untuk bagian ③ karena minum air diperbolehkan di lobi pintu masuk.",
        "Choose the right ending for blank ③ because drinking water is allowed in the entrance lobby."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "はいけません",
        "ください",
        "もいいです",
        "なければなりません"
      ],
      "answer": 2,
      "feedback": [
        [
          "はいけません menyatakan larangan, bertentangan dengan kontras でも (“tetapi”).",
          "はいけません states a prohibition, contradicting the contrast でも (“however”)."
        ],
        [
          "飲[の]んでください meminta pengunjung minum air, bukan sekadar mengizinkan.",
          "飲[の]んでください asks visitors to drink water rather than permitting it."
        ],
        [
          "Tepat. 飲[の]んでもいいです menyatakan izin minum air di area lobi.",
          "Correct. 飲[の]んでもいいです grants permission to drink water in the lobby."
        ],
        [
          "なければなりません tidak disambung dari bentuk て 飲[の]んで.",
          "なければなりません cannot attach to the て-form 飲[の]んで."
        ]
      ]
    },
    {
      "id": "U13-MR-Q12",
      "objectiveId": "G088",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pelengkap yang tepat untuk bagian ④ karena pengunjung wajib menunjukkan kartu pelajar di meja resepsionis.",
        "Choose the right ending for blank ④ because visitors must show their student ID at reception."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "ないでください",
        "なくてもいいです",
        "てもいいですか",
        "なければなりません"
      ],
      "answer": 3,
      "feedback": [
        [
          "見[み]せないでください meminta agar tidak menunjukkan kartu, tidak sesuai dengan pertanyaan sebelumnya.",
          "見[み]せないでください asks not to show the card, clashing with the previous question."
        ],
        [
          "見[み]せなくてもいいです berarti tidak perlu menunjukkan kartu, padahal kalimat ini menyatakan aturan wajib.",
          "見[み]せなくてもいいです means you do not have to show it, whereas this states a requirement."
        ],
        [
          "見[み]せてもいいですか berbentuk pertanyaan izin, bukan instruksi kewajiban.",
          "見[み]せてもいいですか asks for permission rather than stating a requirement."
        ],
        [
          "Tepat. 見[み]せなければなりません menyatakan kewajiban menunjukkan kartu pelajar di resepsionis.",
          "Correct. 見[み]せなければなりません states the obligation to show the student ID at reception."
        ]
      ]
    },
    {
      "id": "U13-MR-Q13",
      "objectiveId": "G084",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Pengunjung bertanya apakah ia boleh memakai komputer di sini. Jawab dengan memberi izin secara sopan.",
        "A visitor asks if they may use the computer here. Reply by politely granting permission."
      ],
      "stem": "",
      "explanation": [
        "Ubah 使[つか]う ke bentuk て menjadi 使[つか]って lalu tambahkan もいいです.",
        "Change 使[つか]う to its て-form 使[つか]って and add もいいです."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "すみません、ここのパソコンを使[つか]ってもいいですか。"
          }
        ],
        "template": [
          {
            "before": "はい、どうぞ。",
            "after": "。"
          }
        ],
        "cues": [
          [
            "memberi izin memakai (使[つか]う)",
            "give permission to use (使[つか]う)"
          ]
        ],
        "accepted": [
          [
            "使[つか]ってもいいです"
          ],
          [
            "つかってもいいです"
          ],
          [
            "使[つか]ってもいいですよ"
          ],
          [
            "つかってもいいですよ"
          ]
        ],
        "sample": "はい、どうぞ。使[つか]ってもいいです。",
        "traps": [
          {
            "patterns": [
              "使[つか]うてもいいです",
              "つかうてもいいです"
            ],
            "feedback": [
              "Ubah 使[つか]う menjadi bentuk て dulu: 使[つか]ってもいいです.",
              "Change 使[つか]う to its て-form first: 使[つか]ってもいいです."
            ]
          },
          {
            "patterns": [
              "使[つか]ってもいいですか",
              "つかってもいいですか"
            ],
            "feedback": [
              "Hapus か karena kamu sedang memberi izin, bukan bertanya: 使[つか]ってもいいです.",
              "Drop か since you are granting permission, not asking: 使[つか]ってもいいです."
            ]
          }
        ]
      }
    },
    {
      "id": "U13-MR-Q14",
      "objectiveId": "G088",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan bahwa kamu harus minum obat setiap malam setelah makan.",
        "Complete this sentence to say that you must take medicine every night after dinner."
      ],
      "stem": "",
      "explanation": [
        "Ubah 飲[の]む ke pangkal ない menjadi 飲[の]ま lalu tambahkan なければなりません.",
        "Change 飲[の]む to its ない-stem 飲[の]ま and add なければなりません."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "毎晩[まいばん]、ご飯[はん]の後[あと]で薬[くすり]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "harus minum (飲[の]む)",
            "must take/drink (飲[の]む)"
          ]
        ],
        "accepted": [
          [
            "飲[の]まなければなりません"
          ],
          [
            "のまなければなりません"
          ]
        ],
        "sample": "毎晩[まいばん]、ご飯[はん]の後[あと]で薬[くすり]を飲[の]まなければなりません。",
        "traps": [
          {
            "patterns": [
              "飲[の]みなければなりません",
              "のみなければなりません"
            ],
            "feedback": [
              "Gunakan pangkal ない yaitu 飲[の]ま, bukan pangkal ます 飲[の]み: 飲[の]まなければなりません.",
              "Use the ない-stem 飲[の]ま, not the ます-stem 飲[の]み: 飲[の]まなければなりません."
            ]
          },
          {
            "patterns": [
              "飲[の]まなくてもいいです",
              "のまなくてもいいです"
            ],
            "feedback": [
              "飲[の]まなくてもいいです berarti “tidak perlu minum”. Untuk “harus”, gunakan 飲[の]まなければなりません.",
              "飲[の]まなくてもいいです means “do not have to take.” For “must,” use 飲[の]まなければなりません."
            ]
          }
        ]
      }
    },
    {
      "id": "U13-MR-Q15",
      "objectiveId": "G085",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Ruangan terasa agak panas. Minta izin dengan sopan kepada tuan rumah untuk membuka jendela.",
        "The room feels a bit warm. Politely ask your host for permission to open the window."
      ],
      "stem": "",
      "explanation": [
        "Gabungkan 窓[まど]を開[あ]けて dengan もいいですか untuk meminta izin.",
        "Combine 窓[まど]を開[あ]けて with もいいですか to ask permission."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ちょっと暑[あつ]いですね。"
          }
        ],
        "template": [
          {
            "before": "すみません、",
            "after": "。"
          }
        ],
        "cues": [
          [
            "meminta izin membuka jendela (窓[まど] · 開[あ]ける)",
            "ask permission to open the window (窓[まど] · 開[あ]ける)"
          ]
        ],
        "accepted": [
          [
            "窓[まど]を開[あ]けてもいいですか"
          ],
          [
            "まどをあけてもいいですか"
          ]
        ],
        "sample": "すみません、窓[まど]を開[あ]けてもいいですか。",
        "traps": [
          {
            "patterns": [
              "窓[まど]を開[あ]けてください",
              "まどをあけてください"
            ],
            "feedback": [
              "開[あ]けてください meminta lawan bicara membukanya. Untuk meminta izin membuka sendiri, gunakan 窓[まど]を開[あ]けてもいいですか.",
              "開[あ]けてください asks the other person to open it. To ask permission to open it yourself, use 窓[まど]を開[あ]けてもいいですか."
            ]
          },
          {
            "patterns": [
              "窓[まど]を開[あ]けてもいいです",
              "まどをあけてもいいです"
            ],
            "feedback": [
              "Tambahkan か di akhir agar menjadi kalimat tanya izin: 窓[まど]を開[あ]けてもいいですか.",
              "Add か at the end to make it a permission question: 窓[まど]を開[あ]けてもいいですか."
            ]
          }
        ]
      }
    }
  ]
};
