const passage = {
  "id": "N5-U12-P1",
  "title": [
    "Akhir pekan bersama teman",
    "A weekend with friends"
  ],
  "segments": [
    "土曜日[どようび]、駅[えき]で友達[ともだち]に",
    {
      "blank": 1
    },
    "、公園[こうえん]へ行[い]きました。公園[こうえん]で音楽[おんがく]を",
    {
      "blank": 2
    },
    "、サンドイッチを食[た]べました。昼[ひる]ご飯[はん]を食[た]べて",
    {
      "blank": 3
    },
    "、写真[しゃしん]を撮[と]ったり、ボートに乗[の]ったり",
    {
      "blank": 4
    },
    "。"
  ]
};

export default {
  "id": "U12-MR",
  "unitId": "U12",
  "title": [
    "Mini-review Unit 12 · Berkegiatan bersama teman",
    "Unit 12 Mini-review · Activities with friends"
  ],
  "questions": [
    {
      "id": "U12-MR-Q1",
      "objectiveId": "G075",
      "skill": "form",
      "prompt": [
        "Pilih bentuk て yang tepat dari 読[よ]みます untuk menyambungkan dua kegiatan di perpustakaan.",
        "Choose the right て-form of 読[よ]みます to link two actions at the library."
      ],
      "stem": "A：昨日[きのう]、何[なに]をしましたか。\nB：図書館[としょかん]で本[ほん]を＿＿、ノートに書[か]きました。",
      "options": [
        "読[よ]んで",
        "読[よ]んて",
        "読[よ]みて",
        "読[よ]いて"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kata kerja berakhiran む seperti 読[よ]む berubah menjadi 読[よ]んで.",
          "Correct. Verbs ending in む like 読[よ]む change to 読[よ]んで."
        ],
        [
          "Setelah ん pada kata kerja む・ぶ・ぬ, gunakan で (bersuara), bukan て.",
          "After ん in む・ぶ・ぬ verbs, use voiced で rather than て."
        ],
        [
          "読[よ]む termasuk kelompok 1, jadi tidak cukup mengganti ます dengan て.",
          "読[よ]む is a group 1 verb, so you cannot simply replace ます with て."
        ],
        [
          "いて adalah perubahan untuk akhiran く, bukan む.",
          "いて is the change for verbs ending in く, not む."
        ]
      ]
    },
    {
      "id": "U12-MR-Q2",
      "objectiveId": "G076",
      "skill": "context",
      "prompt": [
        "Pilih bentuk kata kerja yang tepat untuk merangkai dua kegiatan pagi secara berurutan.",
        "Choose the right verb form to chain two morning activities in sequence."
      ],
      "stem": "毎朝[まいあさ]、顔[かお]を＿＿、朝[あさ]ご飯[はん]を食[た]べます。",
      "options": [
        "洗[あら]います",
        "洗[あら]って",
        "洗[あら]いて",
        "洗[あら]った"
      ],
      "answer": 1,
      "feedback": [
        [
          "洗[あら]います memutus kalimat; untuk merangkai kegiatan gunakan bentuk て.",
          "洗[あら]います ends a clause; to chain actions use the て-form."
        ],
        [
          "Tepat. 洗[あら]って、朝[あさ]ご飯[はん]を食[た]べます merangkai dua kegiatan secara berurutan.",
          "Correct. 洗[あら]って、朝[あさ]ご飯[はん]を食[た]べます links the two actions in order."
        ],
        [
          "Kata kerja berakhiran う seperti 洗[あら]う berubah menjadi って, bukan いて.",
          "Verbs ending in う like 洗[あら]う change to って, not いて."
        ],
        [
          "洗[あら]った adalah bentuk lampau biasa, bukan penghubung kegiatan berurutan.",
          "洗[あら]った is plain past, not a sequential action connector."
        ]
      ]
    },
    {
      "id": "U12-MR-Q3",
      "objectiveId": "G079",
      "skill": "nuance",
      "prompt": [
        "Kemarin kamu membeli roti di stasiun saat dalam perjalanan pulang sebelum sampai di rumah. Pilih bentuk yang tepat.",
        "Yesterday you bought bread at the station on your way home before arriving. Choose the right form."
      ],
      "stem": "昨日[きのう]、家[いえ]へ＿＿とき、駅[えき]でパンを買[か]いました。",
      "options": [
        "帰[かえ]った",
        "帰[かえ]ります",
        "帰[かえ]る",
        "帰[かえ]って"
      ],
      "answer": 2,
      "feedback": [
        [
          "帰[かえ]ったとき berarti setelah sampai di rumah, tidak cocok dengan membeli roti di stasiun.",
          "帰[かえ]ったとき means after arriving home, which conflicts with buying bread at the station."
        ],
        [
          "Bentuk sopan 帰[かえ]ります tidak dipakai langsung di depan とき.",
          "The polite form 帰[かえ]ります is not used directly before とき."
        ],
        [
          "Tepat. 家[いえ]へ帰[かえ]るとき menyatakan “saat dalam perjalanan pulang (sebelum sampai)”.",
          "Correct. 家[いえ]へ帰[かえ]るとき means “on the way home (before arriving).”"
        ],
        [
          "Bentuk て tidak ditempelkan langsung sebelum とき.",
          "The て-form does not attach directly before とき."
        ]
      ]
    },
    {
      "id": "U12-MR-Q4",
      "objectiveId": "G080",
      "skill": "form",
      "prompt": [
        "Pilih bentuk Vながら yang tepat untuk menyatakan melihat foto sambil minum teh.",
        "Choose the right Vながら form to say you looked at photos while drinking tea."
      ],
      "stem": "友達[ともだち]とお茶[ちゃ]を＿＿、旅行[りょこう]の写真[しゃしん]を見[み]ました。",
      "options": [
        "飲[の]むながら",
        "飲[の]んでながら",
        "飲[の]んだながら",
        "飲[の]みながら"
      ],
      "answer": 3,
      "feedback": [
        [
          "ながら tidak menempel pada bentuk kamus 飲[の]む.",
          "ながら does not attach to the dictionary form 飲[の]む."
        ],
        [
          "ながら menempel pada akar ます, bukan bentuk て 飲[の]んで.",
          "ながら attaches to the ます-stem, not the て-form 飲[の]んで."
        ],
        [
          "Bentuk lampau 飲[の]んだ tidak dipakai di depan ながら.",
          "The past form 飲[の]んだ is not used before ながら."
        ],
        [
          "Tepat. Akar ます 飲[の]み + ながら membentuk 飲[の]みながら.",
          "Correct. The ます-stem 飲[の]み + ながら forms 飲[の]みながら."
        ]
      ]
    },
    {
      "id": "U12-MR-Q5",
      "objectiveId": "G081",
      "skill": "context",
      "prompt": [
        "Ruangan terasa gelap. Kamu ingin menawarkan diri menyalakan lampu. Pilih ucapan yang tepat.",
        "The room feels dark. You want to offer to turn on the light. Choose the right phrase."
      ],
      "stem": "A：部屋[へや]が暗[くら]いですね。\nB：電気[でんき]を＿＿。",
      "options": [
        "つけましょうか",
        "つけますか",
        "つけましたか",
        "つけませんでした"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. つけましょうか menawarkan bantuan dengan sopan (“Mau saya nyalakan?”).",
          "Correct. つけましょうか politely offers help (“Shall I turn it on?”)."
        ],
        [
          "つけますか menanyakan apakah lawan bicara yang akan menyalakan lampu.",
          "つけますか asks whether the listener will turn on the light."
        ],
        [
          "つけましたか menanyakan apakah lampu sudah dinyalakan.",
          "つけましたか asks whether the light was already turned on."
        ],
        [
          "つけませんでした menyatakan kamu tidak menyalakannya, bukan menawarkan bantuan.",
          "つけませんでした states you did not turn it on rather than offering help."
        ]
      ]
    },
    {
      "id": "U12-MR-Q6",
      "objectiveId": "G075",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk merangkai kegiatan menonton film lalu pergi ke kafe.",
        "Arrange the four pieces to link watching a movie and then going to a cafe."
      ],
      "stem": "",
      "starOrder": {
        "before": "昨日[きのう]、",
        "after": "行[い]きました。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "a",
        "c",
        "d"
      ],
      "options": [
        "映画[えいが]を",
        "友達[ともだち]と",
        "見[み]て、",
        "カフェへ"
      ],
      "answer": 2,
      "feedback": [
        [
          "映画[えいが]を adalah objek langsung di slot kedua sebelum 見[み]て、.",
          "映画[えいが]を is the direct object in slot 2 before 見[み]て、."
        ],
        [
          "友達[ともだち]と mengawali kalimat di slot pertama.",
          "友達[ともだち]と starts the sentence in slot 1."
        ],
        [
          "Tepat. Urutannya 昨日[きのう]、友達[ともだち]と映画[えいが]を見[み]て、カフェへ行[い]きました。",
          "Correct. The order is 昨日[きのう]、友達[ともだち]と映画[えいが]を見[み]て、カフェへ行[い]きました。"
        ],
        [
          "カフェへ adalah tujuan di slot keempat sebelum 行[い]きました.",
          "カフェへ is the destination in slot 4 before 行[い]きました."
        ]
      ]
    },
    {
      "id": "U12-MR-Q7",
      "objectiveId": "G078",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menceritakan contoh kegiatan saat liburan musim panas.",
        "Arrange the four pieces to share example activities from summer vacation."
      ],
      "stem": "",
      "starOrder": {
        "before": "夏[なつ]休[やす]みに、",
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
        "泳[およ]いだり、",
        "海[うみ]で",
        "登[のぼ]ったりしました",
        "山[やま]に"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 夏[なつ]休[やす]みに、海[うみ]で泳[およ]いだり、山[やま]に登[のぼ]ったりしました。",
          "Correct. The order is 夏[なつ]休[やす]みに、海[うみ]で泳[およ]いだり、山[やま]に登[のぼ]ったりしました。"
        ],
        [
          "海[うみ]で adalah lokasi berenang di slot pertama.",
          "海[うみ]で is the swimming location in slot 1."
        ],
        [
          "登[のぼ]ったりしました menutup rangkaian contoh lampau di slot keempat.",
          "登[のぼ]ったりしました closes the past example list in slot 4."
        ],
        [
          "山[やま]に mengawali contoh kedua di slot ketiga sebelum 登[のぼ]ったりしました.",
          "山[やま]に starts the second example in slot 3 before 登[のぼ]ったりしました."
        ]
      ]
    },
    {
      "id": "U12-MR-Q8",
      "objectiveId": "G079",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan memberikan oleh-oleh saat bertemu teman Jepang.",
        "Arrange the four pieces to say you handed over a souvenir when you met your Japanese friend."
      ],
      "stem": "",
      "starOrder": {
        "before": "昨日[きのう]、",
        "after": "お土産[みやげ]を渡[わた]しました。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "a",
        "c",
        "d"
      ],
      "options": [
        "友達[ともだち]に",
        "日本[にほん]の",
        "会[あ]った",
        "とき、"
      ],
      "answer": 2,
      "feedback": [
        [
          "友達[ともだち]に berada di slot kedua setelah 日本[にほん]の.",
          "友達[ともだち]に goes in slot 2 after 日本[にほん]の."
        ],
        [
          "日本[にほん]の menerangkan 友達[ともだち] di slot pertama.",
          "日本[にほん]の modifies 友達[ともだち] in slot 1."
        ],
        [
          "Tepat. Urutannya 昨日[きのう]、日本[にほん]の友達[ともだち]に会[あ]ったとき、お土産[みやげ]を渡[わた]しました。",
          "Correct. The order is 昨日[きのう]、日本[にほん]の友達[ともだち]に会[あ]ったとき、お土産[みやげ]を渡[わた]しました。"
        ],
        [
          "とき、 menutup klausa waktu di slot keempat setelah 会[あ]った.",
          "とき、 closes the time clause in slot 4 after 会[あ]った."
        ]
      ]
    },
    {
      "id": "U12-MR-Q9",
      "objectiveId": "G076",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk kata kerja yang tepat untuk mengisi bagian ① agar merangkai dua kegiatan berurutan.",
        "Choose the right verb form for blank ① to chain the two sequential actions."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "会[あ]って",
        "会[あ]いて",
        "会[あ]います",
        "会[あ]った"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 友達[ともだち]に会[あ]って、公園[こうえん]へ行[い]きました merangkai dua kegiatan secara berurutan.",
          "Correct. 友達[ともだち]に会[あ]って、公園[こうえん]へ行[い]きました chains the two actions in order."
        ],
        [
          "Kata kerja berakhiran う seperti 会[あ]う berubah menjadi って, bukan いて.",
          "Verbs ending in う like 会[あ]う change to って, not いて."
        ],
        [
          "会[あ]います tidak menyambungkan dua klausa kegiatan dalam satu kalimat.",
          "会[あ]います does not link two action clauses in one sentence."
        ],
        [
          "会[あ]った adalah bentuk lampau biasa, bukan penghubung Vて、Vます.",
          "会[あ]った is plain past, not the Vて、Vます connector."
        ]
      ]
    },
    {
      "id": "U12-MR-Q10",
      "objectiveId": "G080",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk yang tepat untuk bagian ② (makan sandwich sambil mendengarkan musik).",
        "Choose the right form for blank ② (eating sandwiches while listening to music)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "聞[き]くながら",
        "聞[き]きながら",
        "聞[き]いてながら",
        "聞[き]きますながら"
      ],
      "answer": 1,
      "feedback": [
        [
          "ながら tidak ditempelkan pada bentuk kamus 聞[き]く.",
          "ながら does not attach to the dictionary form 聞[き]く."
        ],
        [
          "Tepat. 音楽[おんがく]を聞[き]きながら menyatakan dua kegiatan bersamaan.",
          "Correct. 音楽[おんがく]を聞[き]きながら expresses two simultaneous actions."
        ],
        [
          "Gunakan akar ます sebelum ながら, bukan bentuk て 聞[き]いて.",
          "Use the ます-stem before ながら, not the て-form 聞[き]いて."
        ],
        [
          "Hilangkan ます sebelum menempelkan ながら.",
          "Drop ます before attaching ながら."
        ]
      ]
    },
    {
      "id": "U12-MR-Q11",
      "objectiveId": "G077",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata penghubung yang tepat untuk bagian ③ agar bermakna “setelah makan siang”.",
        "Choose the right connector for blank ③ to mean “after eating lunch.”"
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "前[まえ]に",
        "ながら",
        "から",
        "とき"
      ],
      "answer": 2,
      "feedback": [
        [
          "前[まえ]に mengikuti bentuk kamus Vる, bukan bentuk て 食[た]べて.",
          "前[まえ]に follows the dictionary form Vる, not the て-form 食[た]べて."
        ],
        [
          "ながら mengikuti akar ます, bukan bentuk て 食[た]べて.",
          "ながら follows the ます-stem, not the て-form 食[た]べて."
        ],
        [
          "Tepat. 食[た]べてから menyatakan kegiatan berikutnya dilakukan setelah makan siang selesai.",
          "Correct. 食[た]べてから shows the next activities happened after finishing lunch."
        ],
        [
          "とき tidak ditempelkan langsung pada bentuk て 食[た]べて.",
          "とき does not attach directly to the て-form 食[た]べて."
        ]
      ]
    },
    {
      "id": "U12-MR-Q12",
      "objectiveId": "G078",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih penutup pola VたりVたり yang tepat untuk bagian ④ (cerita hari Sabtu lalu).",
        "Choose the right ending for the VたりVたり pattern in blank ④ (a story from Saturday)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "します",
        "です",
        "でした",
        "しました"
      ],
      "answer": 3,
      "feedback": [
        [
          "します adalah bentuk non-lampau, tidak selaras dengan cerita lampau 行[い]きました dan 食[た]べました.",
          "します is non-past and does not match the past narrative 行[い]きました and 食[た]べました."
        ],
        [
          "Pola VたりVたり ditutup dengan する/しました, bukan です.",
          "The VたりVたり pattern closes with する/しました, not です."
        ],
        [
          "でした tidak dipakai untuk menutup pola VたりVたり.",
          "でした is not used to close the VたりVたり pattern."
        ],
        [
          "Tepat. 撮[と]ったり、乗[の]ったりしました menutup daftar contoh kegiatan lampau.",
          "Correct. 撮[と]ったり、乗[の]ったりしました closes the past list of example activities."
        ]
      ]
    },
    {
      "id": "U12-MR-Q13",
      "objectiveId": "G077",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi ajakan berikut agar bermakna makan sandwich setelah mencuci tangan.",
        "Complete this invitation to mean eating sandwiches after washing hands."
      ],
      "stem": "",
      "explanation": [
        "Ubah 洗[あら]います menjadi bentuk て 洗[あら]って lalu tambahkan から: 洗[あら]ってから.",
        "Change 洗[あら]います to the て-form 洗[あら]って and add から: 洗[あら]ってから."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "手[て]を",
            "after": "、サンドイッチを食[た]べましょう。"
          }
        ],
        "cues": [
          [
            "setelah mencuci (洗[あら]います)",
            "after washing (洗[あら]います)"
          ]
        ],
        "accepted": [
          [
            "洗[あら]ってから"
          ],
          [
            "あらってから"
          ]
        ],
        "sample": "手[て]を洗[あら]ってから、サンドイッチを食[た]べましょう。",
        "traps": [
          {
            "patterns": [
              "洗[あら]ったから",
              "あらったから"
            ],
            "feedback": [
              "洗[あら]ったから berarti “karena sudah mencuci”. Untuk “setelah”, gunakan 洗[あら]ってから.",
              "洗[あら]ったから means “because I washed.” For “after,” use 洗[あら]ってから."
            ]
          },
          {
            "patterns": [
              "洗[あら]いてから",
              "あらいてから"
            ],
            "feedback": [
              "洗[あら]う berakhiran う, jadi bentuk て-nya 洗[あら]って: 洗[あら]ってから.",
              "洗[あら]う ends in う, so its て-form is 洗[あら]って: 洗[あら]ってから."
            ]
          }
        ]
      }
    },
    {
      "id": "U12-MR-Q14",
      "objectiveId": "G079",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan bahwa kamu bertemu Ken saat turun dari bus kemarin.",
        "Complete this sentence to say you met Ken when you got off the bus yesterday."
      ],
      "stem": "",
      "explanation": [
        "Karena bertemu Ken setelah turun dari bus, gunakan bentuk た dari 降[お]ります + とき: 降[お]りたとき.",
        "Since you met Ken upon getting off the bus, use the た-form of 降[お]ります + とき: 降[お]りたとき."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "昨日[きのう]、バスを",
            "after": "、ケンさんに会[あ]いました。"
          }
        ],
        "cues": [
          [
            "ketika sudah turun (降[お]ります)",
            "when I got off (降[お]ります)"
          ]
        ],
        "accepted": [
          [
            "降[お]りたとき"
          ],
          [
            "おりたとき"
          ],
          [
            "降[お]りたときに"
          ],
          [
            "おりたときに"
          ]
        ],
        "sample": "昨日[きのう]、バスを降[お]りたとき、ケンさんに会[あ]いました。",
        "traps": [
          {
            "patterns": [
              "降[お]りますとき",
              "おりますとき"
            ],
            "feedback": [
              "Di depan とき gunakan bentuk biasa, bukan bentuk ます: 降[お]りたとき.",
              "Before とき use the plain form, not the ます-form: 降[お]りたとき."
            ]
          },
          {
            "patterns": [
              "降[お]りるとき",
              "おりるとき"
            ],
            "feedback": [
              "Untuk saat sudah turun dari bus, gunakan bentuk た: 降[お]りたとき.",
              "For once you have stepped off the bus, use the た-form: 降[お]りたとき."
            ]
          }
        ]
      }
    },
    {
      "id": "U12-MR-Q15",
      "objectiveId": "G081",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu merasa di luar dingin. Tawarkan diri secara sopan untuk menutup jendela.",
        "Your friend remarks that it is cold outside. Politely offer to close the window."
      ],
      "stem": "",
      "explanation": [
        "Gunakan pola Vましょうか dengan 閉[し]めます: 閉[し]めましょうか.",
        "Use Vましょうか with 閉[し]めます: 閉[し]めましょうか."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "あ、外[そと]は寒[さむ]いですね。"
          }
        ],
        "template": [
          {
            "before": "窓[まど]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "menawarkan menutup (閉[し]めます)",
            "offer to close (閉[し]めます)"
          ]
        ],
        "accepted": [
          [
            "閉[し]めましょうか"
          ],
          [
            "しめましょうか"
          ]
        ],
        "sample": "窓[まど]を閉[し]めましょうか。",
        "traps": [
          {
            "patterns": [
              "閉[し]めますか",
              "しめますか"
            ],
            "feedback": [
              "閉[し]めますか menanyakan apakah lawan bicara akan menutupnya. Untuk menawarkan bantuan, gunakan 閉[し]めましょうか.",
              "閉[し]めますか asks whether the listener will close it. To offer help, use 閉[し]めましょうか."
            ]
          },
          {
            "patterns": [
              "閉[し]めましょう",
              "しめましょう"
            ],
            "feedback": [
              "Tambahkan か di akhir agar menjadi tawaran bantuan sopan: 閉[し]めましょうか.",
              "Add か at the end to make it a polite offer of help: 閉[し]めましょうか."
            ]
          }
        ]
      }
    }
  ]
};
