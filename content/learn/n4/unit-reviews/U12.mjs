const passage = {
  "id": "N4-U12-P1",
  "title": [
    "Kabar pembukaan toko roti baru",
    "News of a new bakery opening"
  ],
  "segments": [
    "友達[ともだち]の話[はなし]によると、来週[らいしゅう]駅[えき]の前[まえ]に新[あたら]しいパン屋[や]ができる",
    {
      "blank": 1
    },
    "。昨日[きのう]前[まえ]を通[とお]ったら、中[なか]で店員[てんいん]さんが準備[じゅんび]をしている",
    {
      "blank": 2
    },
    "。外[そと]から見[み]えたパンの写真[しゃしん]はとてもおいし",
    {
      "blank": 3
    },
    "。オープン当日[とうじつ]は",
    {
      "blank": 4
    },
    "混[こ]むでしょうね。"
  ]
};

export default {
  "id": "U12-MR",
  "unitId": "U12",
  "title": [
    "Mini-review Unit 12 · Dugaan dan kabar",
    "Unit 12 Mini-review · Inference and hearsay"
  ],
  "questions": [
    {
      "id": "U12-MR-Q1",
      "objectiveId": "G078",
      "skill": "nuance",
      "prompt": [
        "Pilih bentuk kesan visual 〜そうだ yang tepat saat melihat tas yang tampak berat.",
        "Choose the right visual-impression 〜そうだ form for a bag that looks heavy."
      ],
      "stem": "その荷物[にもつ]、とても＿＿ですね。持[も]ちましょうか。",
      "options": [
        "重[おも]いそう",
        "重[おも]そう",
        "重[おも]くそう",
        "重[おも]らしい"
      ],
      "answer": 1,
      "feedback": [
        [
          "重[おも]いそう bermakna kabar angin (“katanya berat”).",
          "重[おも]いそう means hearsay (“I heard it’s heavy”)."
        ],
        [
          "Tepat. 重[おも]そうです menyatakan kesan langsung dari melihat barang itu.",
          "Correct. 重[おも]そうです states a direct visual impression."
        ],
        [
          "Jangan ubah い menjadi く sebelum そう.",
          "Do not change い to く before そう."
        ],
        [
          "らしい menempel pada bentuk lengkap 重[おも]い, bukan 重[おも].",
          "らしい attaches to full 重[おも]い, not 重[おも]."
        ]
      ]
    },
    {
      "id": "U12-MR-Q2",
      "objectiveId": "G079",
      "skill": "form",
      "prompt": [
        "Pilih bentuk kabar angin 〜そうだ yang tepat untuk kata sifat な 静[しず]か.",
        "Choose the right hearsay 〜そうだ form for the な-adjective 静[しず]か."
      ],
      "stem": "ガイドブックによると、その村[むら]はとても＿＿そうです。",
      "options": [
        "静[しず]か",
        "静[しず]かだ",
        "静[しず]かな",
        "静[しず]かです"
      ],
      "answer": 1,
      "feedback": [
        [
          "静[しず]かそうです tanpa だ bermakna kesan visual (“tampaknya tenang”), bukan kutipan buku panduan.",
          "静[しず]かそうです without だ means visual impression, not a guidebook quote."
        ],
        [
          "Tepat. Kata sifat な memakai だ sebelum そうです (kabar): 静[しず]かだそうです.",
          "Correct. な-adjectives take だ before hearsay そうです: 静[しず]かだそうです."
        ],
        [
          "な dipakai sebelum nomina, bukan そうです.",
          "な is used before nouns, not そうです."
        ],
        [
          "Sebelum そうです gunakan bentuk biasa だ, bukan です.",
          "Before そうです use plain だ, not です."
        ]
      ]
    },
    {
      "id": "U12-MR-Q3",
      "objectiveId": "G080",
      "skill": "form",
      "prompt": [
        "Pilih sambungan nomina yang benar sebelum ようです.",
        "Choose the right noun connection before ようです."
      ],
      "stem": "声[こえ]が聞[き]こえないので、留守[るす]＿＿ようです。",
      "options": [
        "な",
        "だ",
        "の",
        "に"
      ],
      "answer": 2,
      "feedback": [
        [
          "留守[るす] adalah nomina, bukan kata sifat な.",
          "留守[るす] is a noun, not a な-adjective."
        ],
        [
          "だ tidak dipakai sebelum ようです.",
          "だ is not used before ようです."
        ],
        [
          "Tepat. Nomina + のようです: 留守[るす]のようです (“tampaknya sedang tidak ada di rumah”).",
          "Correct. Noun + のようです: 留守[るす]のようです (“seems to be away from home”)."
        ],
        [
          "に tidak menyambung nomina ke ようです.",
          "に does not link a noun to ようです."
        ]
      ]
    },
    {
      "id": "U12-MR-Q4",
      "objectiveId": "G081",
      "skill": "form",
      "prompt": [
        "Pilih bentuk sambung yang tepat sebelum みたいです dalam percakapan.",
        "Choose the right connection before conversational みたいです."
      ],
      "stem": "あのお店[みせ]、今日[きょう]は＿＿みたいだよ。",
      "options": [
        "休[やす]みの",
        "休[やす]み",
        "休[やす]みだ",
        "休[やす]みな"
      ],
      "answer": 1,
      "feedback": [
        [
          "みたいだ tidak memakai の setelah nomina.",
          "みたいだ does not take の after a noun."
        ],
        [
          "Tepat. Nomina langsung diikuti みたいだ: 休[やす]みみたいだよ.",
          "Correct. Nouns attach directly to みたいだ: 休[やす]みみたいだよ."
        ],
        [
          "Jangan sisipkan だ sebelum みたいだ.",
          "Do not insert だ before みたいだ."
        ],
        [
          "Jangan sisipkan な sebelum みたいだ.",
          "Do not insert な before みたいだ."
        ]
      ]
    },
    {
      "id": "U12-MR-Q5",
      "objectiveId": "G083",
      "skill": "nuance",
      "prompt": [
        "Pilih ungkapan kemungkinan yang belum pasti dalam situasi berikut.",
        "Choose the expression of uncertain possibility in this context."
      ],
      "stem": "少[すこ]し寒[さむ]くなってきましたね。夜[よる]は雪[ゆき]になる＿＿。",
      "options": [
        "かもしれません",
        "に違[ちが]いないです",
        "そうですか",
        "ばよかった"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 雪[ゆき]になるかもしれません menyatakan kemungkinan belum pasti.",
          "Correct. 雪[ゆき]になるかもしれません states an uncertain possibility."
        ],
        [
          "に違[ちが]いない menyatakan kepastian tinggi, tidak cocok dengan sekadar mulai dingin.",
          "に違[ちが]いない states strong certainty, too strong here."
        ],
        [
          "そうですか adalah tanggapan “oh begitu”, bukan predikat kemungkinan.",
          "そうですか is “is that so?”, not a possibility predicate."
        ],
        [
          "ばよかった adalah penyesalan lampau.",
          "ばよかった is past regret."
        ]
      ]
    },
    {
      "id": "U12-MR-Q6",
      "objectiveId": "G079",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyampaikan berita bahwa festival musim panas akan ramai.",
        "Arrange the four pieces to report news that the summer festival will be lively."
      ],
      "stem": "",
      "starOrder": {
        "before": "ニュースで聞[き]いたのですが、",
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
        "花火大会[はなびたいかい]は",
        "今年[ことし]の",
        "そうです",
        "にぎやかだ"
      ],
      "answer": 3,
      "feedback": [
        [
          "花火大会[はなびたいかい]は meneruskan topik di slot kedua.",
          "花火大会[はなびたいかい]は continues the topic in slot 2."
        ],
        [
          "今年[ことし]の membuka frasa topik di slot pertama.",
          "今年[ことし]の opens the topic phrase in slot 1."
        ],
        [
          "そうです menutup kabar angin di slot terakhir.",
          "そうです closes the hearsay in the final slot."
        ],
        [
          "Tepat. Urutannya ニュースで聞[き]いたのですが、今年[ことし]の花火大会[はなびたいかい]はにぎやかだそうです。",
          "Correct. The order is ニュースで聞[き]いたのですが、今年[ことし]の花火大会[はなびたいかい]はにぎやかだそうです。"
        ]
      ]
    },
    {
      "id": "U12-MR-Q7",
      "objectiveId": "G082",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk memuji bahwa sikap sopan itu sangat mencerminkan diri Yuki.",
        "Arrange the four pieces to praise that kind behavior is truly typical of Yuki."
      ],
      "stem": "",
      "starOrder": {
        "before": "困[こま]っている人[ひと]をすぐ助[たす]けるなんて、",
        "after": "ね。",
        "starSlot": 2
      },
      "correctOrder": [
        "a",
        "d",
        "c",
        "b"
      ],
      "options": [
        "本当[ほんとう]に",
        "らしいです",
        "ユキさん",
        "優[やさ]しい"
      ],
      "answer": 2,
      "feedback": [
        [
          "本当[ほんとう]に menguatkan pujian di slot pertama.",
          "本当[ほんとう]に emphasizes the praise in slot 1."
        ],
        [
          "らしいです mendahului ね di slot terakhir.",
          "らしいです precedes ね in the final slot."
        ],
        [
          "Tepat. Urutannya 困[こま]っている人[ひと]をすぐ助[たす]けるなんて、本当[ほんとう]に優[やさ]しいユキさんらしいですね。",
          "Correct. The order is 困[こま]っている人[ひと]をすぐ助[たす]けるなんて、本当[ほんとう]に優[やさ]しいユキさんらしいですね。"
        ],
        [
          "優[やさ]しい menerangkan ユキさん di slot kedua.",
          "優[やさ]しい modifies ユキさん in slot 2."
        ]
      ]
    },
    {
      "id": "U12-MR-Q8",
      "objectiveId": "G083",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kacamata mungkin ada di dalam tas.",
        "Arrange the four pieces to say your glasses might be inside your bag."
      ],
      "stem": "",
      "starOrder": {
        "before": "机[つくえ]にないから、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "a",
        "b",
        "d"
      ],
      "options": [
        "中[なか]に",
        "ある",
        "かばんの",
        "かもしれません"
      ],
      "answer": 1,
      "feedback": [
        [
          "中[なか]に melengkapi lokasi di dalam tas di slot kedua.",
          "中[なか]に completes the location inside the bag in slot 2."
        ],
        [
          "Tepat. Urutannya 机[つくえ]にないから、かばんの中[なか]にあるかもしれません。",
          "Correct. The order is 机[つくえ]にないから、かばんの中[なか]にあるかもしれません。"
        ],
        [
          "かばんの membuka frasa lokasi di slot pertama.",
          "かばんの opens the location phrase in slot 1."
        ],
        [
          "かもしれません menutup kemungkinan di slot terakhir.",
          "かもしれません closes the possibility in the final slot."
        ]
      ]
    },
    {
      "id": "U12-MR-Q9",
      "objectiveId": "G079",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) untuk menyampaikan kabar dari teman tentang toko roti baru.",
        "Choose the best option for blank (1) to report the friend’s news about the new bakery."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "そうです",
        "ようです",
        "みたいです",
        "かもしれません"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 友達[ともだち]の話[はなし]によると berpasangan paling alami dengan そうです (kabar angin).",
          "Correct. 友達[ともだち]の話[はなし]によると pairs naturally with hearsay そうです."
        ],
        [
          "ようです dipakai untuk dugaan dari pengamatan langsung, bukan kutipan によると.",
          "ようです is for direct observation, not quoting with によると."
        ],
        [
          "みたいです adalah dugaan percakapan langsung, kurang cocok dengan によると.",
          "みたいです is direct spoken inference, not ideal with によると."
        ],
        [
          "かもしれません hanya menebak lemah, tidak cocok dengan sumber berita によると.",
          "かもしれません is weak speculation, clashing with によると."
        ]
      ]
    },
    {
      "id": "U12-MR-Q10",
      "objectiveId": "G080",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) untuk dugaan dari pengamatan langsung staf yang sedang bersiap.",
        "Choose the best option for blank (2) for direct observation of staff preparing inside."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "ようでした",
        "そうでした",
        "らしいでした",
        "きっとでした"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 準備[じゅんび]をしているようでした menyimpulkan dari pemandangan langsung kemarin.",
          "Correct. 準備[じゅんび]をしているようでした infers from what the writer saw yesterday."
        ],
        [
          "しているそうでした bermakna kabar angin, bukan pengamatan langsung saat lewat di depan toko.",
          "しているそうでした is hearsay rather than direct observation while passing by."
        ],
        [
          "らしいでした bukan bentuk lampau yang benar (seharusnya らしかったです).",
          "らしいでした is not a valid past form (should be らしかったです)."
        ],
        [
          "きっとでした tidak gramatikal.",
          "きっとでした is ungrammatical."
        ]
      ]
    },
    {
      "id": "U12-MR-Q11",
      "objectiveId": "G078",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk kesan tampilan foto roti yang terlihat lezat.",
        "Choose the best option for blank (3) for the bread photos looking delicious."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "そうでした",
        "ようでした",
        "みたいでした",
        "らしいでした"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. おいしそうでした (tanpa い) menyatakan kesan visual langsung dari foto.",
          "Correct. おいしそうでした (dropping い) states direct visual impression from the photos."
        ],
        [
          "ようでした tidak menempel pada batang おいし tanpa い.",
          "ようでした cannot attach to stem おいし without い."
        ],
        [
          "みたいでした tidak menempel pada batang おいし tanpa い.",
          "みたいでした cannot attach to stem おいし without い."
        ],
        [
          "らしいでした bukan konjugasi yang valid.",
          "らしいでした is not a valid conjugation."
        ]
      ]
    },
    {
      "id": "U12-MR-Q12",
      "objectiveId": "G084",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk keyakinan kuat bahwa hari pembukaan pasti ramai.",
        "Choose the best option for blank (4) expressing strong confidence opening day will be crowded."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "きっと",
        "あまり",
        "全然[ぜんぜん]",
        "もし"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. きっと混[こ]むでしょうね menyatakan keyakinan kuat atas prediksi.",
          "Correct. きっと混[こ]むでしょうね expresses strong confidence in the prediction."
        ],
        [
          "あまり dipakai dengan bentuk negatif.",
          "あまり pairs with negatives."
        ],
        [
          "全然[ぜんぜん] dipakai dengan bentuk negatif.",
          "全然[ぜんぜん] pairs with negatives."
        ],
        [
          "もし dipakai untuk pengandaian bersyarat.",
          "もし is used for conditional hypotheses."
        ]
      ]
    },
    {
      "id": "U12-MR-Q13",
      "objectiveId": "G082",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat kabar/dugaan objektif berikut: katanya ujian tahun ini lebih mudah dari tahun lalu.",
        "Complete this external-info sentence: apparently this year’s exam was easier than last year’s."
      ],
      "stem": "",
      "explanation": [
        "Tempelkan らしいです langsung: 簡単[かんたん]らしいです atau 簡単[かんたん]だったらしいです.",
        "Attach らしいです directly: 簡単[かんたん]らしいです or 簡単[かんたん]だったらしいです."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "先輩[せんぱい]によると、今年[ことし]の問題[もんだい]は去年[きょねん]より",
            "after": "。"
          }
        ],
        "cues": [
          [
            "kabarnya mudah (簡単[かんたん] + らしい) · sopan",
            "apparently easy (簡単[かんたん] + らしい) · polite"
          ]
        ],
        "accepted": [
          [
            "簡単[かんたん]らしいです"
          ],
          [
            "かんたんらしいです"
          ],
          [
            "簡単[かんたん]だったらしいです"
          ],
          [
            "かんたんだったらしいです"
          ]
        ],
        "sample": "先輩[せんぱい]によると、今年[ことし]の問題[もんだい]は去年[きょねん]より簡単[かんたん]らしいです。",
        "traps": [
          {
            "patterns": [
              "簡単[かんたん]だらしいです",
              "かんたんだらしいです"
            ],
            "feedback": [
              "Kata sifat な langsung diikuti らしいです tanpa だ: 簡単[かんたん]らしいです.",
              "な-adjectives attach directly to らしいです without だ: 簡単[かんたん]らしいです."
            ]
          },
          {
            "patterns": [
              "簡単[かんたん]ならしいです",
              "かんたんならしいです"
            ],
            "feedback": [
              "Jangan sisipkan な sebelum らしいです: 簡単[かんたん]らしいです.",
              "Do not insert な before らしいです: 簡単[かんたん]らしいです."
            ]
          }
        ]
      }
    },
    {
      "id": "U12-MR-Q14",
      "objectiveId": "G081",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Temanmu bertanya apakah restoran itu enak karena ramai sekali. Jawab dengan みたい: kelihatannya populer sekali.",
        "Your friend asks about a crowded restaurant. Reply with みたい: it seems really popular."
      ],
      "stem": "",
      "explanation": [
        "Nomina 人気[にんき] + みたいです (atau あるみたいです): 人気[にんき]があるみたいです.",
        "Use 人気[にんき] + みたいです (or あるみたいです): 人気[にんき]があるみたいです."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "あの店[みせ]、外[そと]まで並[なら]んでいますね。"
          }
        ],
        "template": [
          {
            "before": "ええ、とても",
            "after": "ね。"
          }
        ],
        "cues": [
          [
            "sepertinya populer (人気[にんき]がある + みたいだ) · sopan",
            "seems popular (人気[にんき]がある + みたいだ) · polite"
          ]
        ],
        "accepted": [
          [
            "人気[にんき]があるみたいです"
          ],
          [
            "にんきがあるみたいです"
          ],
          [
            "人気[にんき]みたいです"
          ],
          [
            "にんきみたいです"
          ]
        ],
        "sample": "ええ、とても人気[にんき]があるみたいですね。",
        "traps": [
          {
            "patterns": [
              "人気[にんき]のみたいです",
              "にんきのみたいです"
            ],
            "feedback": [
              "みたいだ tidak memakai の setelah nomina: 人気[にんき]みたいです atau 人気[にんき]があるみたいです.",
              "みたいだ takes no の after a noun: 人気[にんき]みたいです or 人気[にんき]があるみたいです."
            ]
          },
          {
            "patterns": [
              "人気[にんき]がありますみたいです",
              "にんきがありますみたいです"
            ],
            "feedback": [
              "Sebelum みたいです gunakan bentuk biasa ある: 人気[にんき]があるみたいです.",
              "Before みたいです use plain ある: 人気[にんき]があるみたいです."
            ]
          }
        ]
      }
    },
    {
      "id": "U12-MR-Q15",
      "objectiveId": "G084",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Temanmu cemas apakah ia bisa berkenalan dengan teman baru di Jepang. Semangati bahwa dia pasti akan segera punya teman.",
        "Your friend worries about making friends in Japan. Encourage them that they will surely make friends right away."
      ],
      "stem": "",
      "explanation": [
        "Gunakan きっと + できます untuk dukungan penuh keyakinan.",
        "Use きっと + できます for confident encouragement."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "日本[にほん]で友達[ともだち]ができるか心配[しんぱい]です。"
          }
        ],
        "template": [
          {
            "before": "大丈夫[だいじょうぶ]ですよ。すぐ",
            "after": "よ。"
          }
        ],
        "cues": [
          [
            "pasti bisa/punya (きっと + できる) · sopan",
            "will surely make some (きっと + できる) · polite"
          ]
        ],
        "accepted": [
          [
            "きっとできます"
          ],
          [
            "きっとできるでしょう"
          ]
        ],
        "sample": "大丈夫[だいじょうぶ]ですよ。すぐきっとできますよ。",
        "traps": [
          {
            "patterns": [
              "きっとできるかもしれません"
            ],
            "feedback": [
              "きっと tidak cocok dengan かもしれません: gunakan きっとできます.",
              "きっと clashes with かもしれません: use きっとできます."
            ]
          },
          {
            "patterns": [
              "全然[ぜんぜん]できます"
            ],
            "feedback": [
              "Untuk “pasti bisa”, gunakan きっとできます.",
              "For “surely will,” use きっとできます."
            ]
          }
        ]
      }
    }
  ]
};
