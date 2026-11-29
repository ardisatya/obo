const passage = {
  "id": "N5-U20-P1",
  "title": [
    "Jalan-jalan di kota kecil",
    "Strolling through a small town"
  ],
  "segments": [
    "休[やす]みの日[ひ]に「みどり」",
    {
      "blank": 1
    },
    "喫茶店[きっさてん]へ行[い]きました。駅[えき]から遠[とお]いので、お客[きゃく]さんは",
    {
      "blank": 2
    },
    "いませんでした。店員[てんいん]さんに「",
    {
      "blank": 3
    },
    "飲[の]みますか」と聞[き]かれました。おなかは",
    {
      "blank": 4
    },
    "すいていませんでしたが、紅茶[こうちゃ]を頼[たの]みました。"
  ]
};

export default {
  "id": "U20-MR",
  "unitId": "U20",
  "title": [
    "Mini-review Unit 20 · Sehari di Jepang",
    "Unit 20 Mini-review · A day in Japan"
  ],
  "questions": [
    {
      "id": "U20-MR-Q1",
      "objectiveId": "G127",
      "skill": "form",
      "prompt": [
        "Pilih pertanyaan bentuk biasa yang tepat untuk teman dekat.",
        "Choose the right plain-form question for a close friend."
      ],
      "stem": "ねえ、明日[あした]のパーティーに＿＿？",
      "options": [
        "来[く]る",
        "来[き]ますか",
        "来[く]るだ",
        "来[く]るですか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Bentuk biasa kamus 来[く]る？ dipakai dalam pertanyaan santai.",
          "Correct. Plain dictionary-form 来[く]る？ is used for casual questions."
        ],
        [
          "来[き]ますか adalah bentuk sopan, bukan gaya santai dengan ねえ.",
          "来[き]ますか is polite, not casual style with ねえ."
        ],
        [
          "Verba tidak pernah diikuti だ.",
          "Verbs never take だ."
        ],
        [
          "Bentuk biasa verba tidak digabung dengan ですか.",
          "Plain verbs do not combine with ですか."
        ]
      ]
    },
    {
      "id": "U20-MR-Q2",
      "objectiveId": "G128",
      "skill": "form",
      "prompt": [
        "Pilih predikat yang tepat sebagai pasangan kata あまり.",
        "Choose the right predicate to pair with あまり."
      ],
      "stem": "この辺[あた]りは夜[よる]あまり＿＿。",
      "options": [
        "にぎやかです",
        "にぎやかじゃありません",
        "にぎやかでした",
        "にぎやかなです"
      ],
      "answer": 1,
      "feedback": [
        [
          "あまり tidak berpasangan dengan bentuk afirmatif.",
          "あまり does not pair with an affirmative predicate."
        ],
        [
          "Tepat. あまり berpasangan dengan bentuk negatif にぎやかじゃありません.",
          "Correct. あまり pairs with the negative にぎやかじゃありません."
        ],
        [
          "にぎやかでした adalah afirmatif lampau.",
          "にぎやかでした is affirmative past."
        ],
        [
          "Kata sifat な tidak memakai な sebelum です.",
          "な-adjectives do not take な before です."
        ]
      ]
    },
    {
      "id": "U20-MR-Q3",
      "objectiveId": "G129",
      "skill": "nuance",
      "prompt": [
        "Pilih kata keterangan yang tepat untuk menyatakan negasi total “sama sekali tidak”.",
        "Choose the right adverb for total negation “not at all.”"
      ],
      "stem": "この問題[もんだい]は難[むずか]しくて、＿＿分[わ]かりませんでした。",
      "options": [
        "とても",
        "少[すこ]し",
        "全然[ぜんぜん]",
        "よく"
      ],
      "answer": 2,
      "feedback": [
        [
          "とても tidak dipakai untuk menekankan negasi penuh pada 分[わ]かりませんでした.",
          "とても is not used for total negation with 分[わ]かりませんでした."
        ],
        [
          "少[すこ]し berpasangan dengan bentuk afirmatif (“sedikit mengerti”).",
          "少[すこ]し pairs with affirmative (“understand a little”)."
        ],
        [
          "Tepat. 全然[ぜんぜん] + bentuk negatif menyatakan “sama sekali tidak”.",
          "Correct. 全然[ぜんぜん] + negative means “not at all.”"
        ],
        [
          "よく berarti “dengan baik/sering”, tidak menyangkal total.",
          "よく means “well/often,” not total negation."
        ]
      ]
    },
    {
      "id": "U20-MR-Q4",
      "objectiveId": "G130",
      "skill": "context",
      "prompt": [
        "Pilih kata yang tepat untuk menanyakan apakah temanmu ingin pergi ke suatu tempat.",
        "Choose the right word to ask if your friend wants to go somewhere."
      ],
      "stem": "夏休[なつやす]みに＿＿へ行[い]きたいですか。",
      "options": [
        "どこか",
        "どこも",
        "何[なに]も",
        "誰[だれ]も"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. どこか berarti “ke suatu tempat” dalam kalimat tanya/afirmatif.",
          "Correct. どこか means “somewhere” in questions and affirmative sentences."
        ],
        [
          "どこも hanya berpasangan dengan bentuk negatif.",
          "どこも only pairs with negatives."
        ],
        [
          "何[なに]も berarti “tidak apa-apa” dan dipakai dengan negatif.",
          "何[なに]も means “nothing” and pairs with negatives."
        ],
        [
          "誰[だれ]も berarti “tidak seorang pun” dan dipakai dengan negatif.",
          "誰[だれ]も means “nobody” and pairs with negatives."
        ]
      ]
    },
    {
      "id": "U20-MR-Q5",
      "objectiveId": "G131",
      "skill": "form",
      "prompt": [
        "Pilih ungkapan negasi penuh yang tepat untuk kalimat berikut.",
        "Choose the right total-negation phrase for this sentence."
      ],
      "stem": "休[やす]みの日[ひ]でしたから、会社[かいしゃ]には＿＿いませんでした。",
      "options": [
        "誰[だれ]か",
        "誰[だれ]も",
        "何[なに]か",
        "どこか"
      ],
      "answer": 1,
      "feedback": [
        [
          "誰[だれ]か berarti “seseorang”, tidak cocok untuk menyatakan kosong tak berpenghuni.",
          "誰[だれ]か means “someone,” not “no one.”"
        ],
        [
          "Tepat. 誰[だれ]もいませんでした berarti “tidak ada seorang pun”.",
          "Correct. 誰[だれ]もいませんでした means “there was nobody.”"
        ],
        [
          "何[なに]か merujuk benda, bukan orang.",
          "何[なに]か refers to a thing, not people."
        ],
        [
          "どこか merujuk tempat, bukan orang.",
          "どこか refers to a place, not people."
        ]
      ]
    },
    {
      "id": "U20-MR-Q6",
      "objectiveId": "G132",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk memperkenalkan taman bernama “Hikari”.",
        "Arrange the four pieces to introduce a park named “Hikari”."
      ],
      "stem": "",
      "starOrder": {
        "before": "この近[ちか]くに",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        "c",
        "a",
        "d",
        "b"
      ],
      "options": [
        "という",
        "あります",
        "「ひかり」",
        "公園[こうえん]が"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya この近[ちか]くに「ひかり」という公園[こうえん]があります。",
          "Correct. The order is この近[ちか]くに「ひかり」という公園[こうえん]があります。"
        ],
        [
          "あります menutup kalimat di slot keempat.",
          "あります closes the sentence in slot 4."
        ],
        [
          "「ひかり」 adalah nama taman di slot pertama.",
          "「ひかり」 is the park name in slot 1."
        ],
        [
          "公園[こうえん]が adalah nomina kategori di slot ketiga.",
          "公園[こうえん]が is the category noun in slot 3."
        ]
      ]
    },
    {
      "id": "U20-MR-Q7",
      "objectiveId": "G128",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kamu tidak terlalu suka makanan pedas.",
        "Arrange the four pieces to say you do not like spicy food very much."
      ],
      "stem": "",
      "starOrder": {
        "before": "私[わたし]は",
        "after": "ありません。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "d",
        "c",
        "a"
      ],
      "options": [
        "好[す]きじゃ",
        "辛[から]い",
        "あまり",
        "料理[りょうり]が"
      ],
      "answer": 2,
      "feedback": [
        [
          "好[す]きじゃ menutup bagian awal predikat negatif di slot keempat.",
          "好[す]きじゃ starts the negative predicate in slot 4."
        ],
        [
          "辛[から]い menerangkan 料理[りょうり] di slot pertama.",
          "辛[から]い modifies 料理[りょうり] in slot 1."
        ],
        [
          "Tepat. Urutannya 私[わたし]は辛[から]い料理[りょうり]があまり好[す]きじゃありません。",
          "Correct. The order is 私[わたし]は辛[から]い料理[りょうり]があまり好[す]きじゃありません。"
        ],
        [
          "料理[りょうり]が menandai objek yang dibahas di slot kedua.",
          "料理[りょうり]が marks the topic item in slot 2."
        ]
      ]
    },
    {
      "id": "U20-MR-Q8",
      "objectiveId": "G131",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa pagi ini kamu tidak makan apa pun.",
        "Arrange the four pieces to say you ate nothing this morning."
      ],
      "stem": "",
      "starOrder": {
        "before": "時間[じかん]がなくて、",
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
        "何[なに]も",
        "今朝[けさ]は",
        "家[いえ]を出[で]ました",
        "食[た]べないで"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 時間[じかん]がなくて、今朝[けさ]は何[なに]も食[た]べないで家[いえ]を出[で]ました。",
          "Correct. The order is 時間[じかん]がなくて、今朝[けさ]は何[なに]も食[た]べないで家[いえ]を出[で]ました。"
        ],
        [
          "今朝[けさ]は membuka waktu kejadian di slot pertama.",
          "今朝[けさ]は opens the time topic in slot 1."
        ],
        [
          "家[いえ]を出[で]ました menutup kalimat di slot keempat.",
          "家[いえ]を出[で]ました closes the sentence in slot 4."
        ],
        [
          "食[た]べないで menyambungkan negasi “tanpa makan” di slot ketiga.",
          "食[た]べないで links “without eating” in slot 3."
        ]
      ]
    },
    {
      "id": "U20-MR-Q9",
      "objectiveId": "G132",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) untuk menyebut kedai kopi bernama “Midori”.",
        "Choose the best option for blank (1) to name the cafe “Midori.”"
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "という",
        "といる",
        "のいう",
        "にいう"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 「みどり」という喫茶店[きっさてん] berarti “kedai kopi bernama Midori”.",
          "Correct. 「みどり」という喫茶店[きっさてん] means “a cafe called Midori.”"
        ],
        [
          "Bentuk pola nama adalah という, bukan といる.",
          "The naming pattern is という, not といる."
        ],
        [
          "Gunakan partikel kutip と, bukan の.",
          "Use quotative と, not の."
        ],
        [
          "Gunakan という, bukan にいう.",
          "Use という, not にいう."
        ]
      ]
    },
    {
      "id": "U20-MR-Q10",
      "objectiveId": "G131",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) untuk menyatakan tidak ada satu pun pelanggan lain.",
        "Choose the best option for blank (2) to say there were no other customers."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "誰[だれ]か",
        "誰[だれ]も",
        "何[なに]も",
        "どこか"
      ],
      "answer": 1,
      "feedback": [
        [
          "誰[だれ]か dipakai pada kalimat afirmatif/tanya, bukan negasi penuh.",
          "誰[だれ]か is for affirmative/questions, not total negation."
        ],
        [
          "Tepat. お客[きゃく]さんは誰[だれ]もいませんでした berarti tidak ada seorang pun pelanggan.",
          "Correct. お客[きゃく]さんは誰[だれ]もいませんでした means there were no customers at all."
        ],
        [
          "何[なに]も untuk benda, bukan orang (お客[きゃく]さん).",
          "何[なに]も is for things, not people (お客[きゃく]さん)."
        ],
        [
          "どこか untuk tempat, bukan orang.",
          "どこか is for places, not people."
        ]
      ]
    },
    {
      "id": "U20-MR-Q11",
      "objectiveId": "G130",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk pertanyaan pelayan “Apakah mau minum sesuatu?”.",
        "Choose the best option for blank (3) for “Would you like to drink something?”"
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "何[なに]か",
        "何[なに]も",
        "誰[だれ]か",
        "どこか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 何[なに]か飲[の]みますか berarti “Apakah ingin minum sesuatu?”.",
          "Correct. 何[なに]か飲[の]みますか means “Would you like something to drink?”"
        ],
        [
          "何[なに]も hanya dipakai dengan bentuk negatif.",
          "何[なに]も only pairs with negatives."
        ],
        [
          "誰[だれ]か merujuk orang, bukan minuman.",
          "誰[だれ]か refers to a person, not a drink."
        ],
        [
          "どこか merujuk tempat, bukan minuman.",
          "どこか refers to a place, not a drink."
        ]
      ]
    },
    {
      "id": "U20-MR-Q12",
      "objectiveId": "G128",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk menyatakan bahwa perut tidak terlalu lapar.",
        "Choose the best option for blank (4) to say the writer was not very hungry."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "とても",
        "あまり",
        "よく",
        "いつも"
      ],
      "answer": 1,
      "feedback": [
        [
          "とても tidak berpasangan dengan bentuk negatif すいていませんでした.",
          "とても does not pair with negative すいていませんでした."
        ],
        [
          "Tepat. あまりすいていませんでした berarti “tidak terlalu lapar”.",
          "Correct. あまりすいていませんでした means “was not very hungry.”"
        ],
        [
          "よく tidak membentuk makna “tidak terlalu lapar”.",
          "よく does not form “not very hungry.”"
        ],
        [
          "いつも berarti “selalu”, tidak cocok dengan konteks.",
          "いつも means “always” and does not fit here."
        ]
      ]
    },
    {
      "id": "U20-MR-Q13",
      "objectiveId": "G127",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Teman dekatmu bertanya apakah kamu suka ramen. Balik bertanya kepadanya dengan gaya santai: “Kamu sendiri suka?”",
        "Your close friend asks if you like ramen. Casually ask back: “Do you like it?”"
      ],
      "stem": "",
      "explanation": [
        "Untuk kata sifat な dalam pertanyaan santai, hilangkan だ: 好[す]き？",
        "For a な-adjective in a casual question, omit だ: 好[す]き？"
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ラーメンっておいしいよね。"
          }
        ],
        "template": [
          {
            "before": "うん、大好[だいす]き。キミも",
            "after": "？"
          }
        ],
        "cues": [
          [
            "suka? (好[す]き · gaya biasa santai)",
            "like it? (好[す]き · plain casual)"
          ]
        ],
        "accepted": [
          [
            "好[す]き"
          ],
          [
            "すき"
          ]
        ],
        "sample": "うん、大好[だいす]き。キミも好[す]き？",
        "traps": [
          {
            "patterns": [
              "好[す]きだ",
              "すきだ"
            ],
            "feedback": [
              "Pada pertanyaan santai kata sifat な, hilangkan だ: cukup 好[す]き.",
              "In casual な-adjective questions, drop だ: just 好[す]き."
            ]
          },
          {
            "patterns": [
              "好[す]きですか",
              "すきですか"
            ],
            "feedback": [
              "Gunakan bentuk biasa santai untuk teman akrab: 好[す]き.",
              "Use the plain casual form with a close friend: 好[す]き."
            ]
          }
        ]
      }
    },
    {
      "id": "U20-MR-Q14",
      "objectiveId": "G129",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan bahwa kamu sama sekali tidak ingat jalan itu.",
        "Complete this sentence to say you do not remember that road at all."
      ],
      "stem": "",
      "explanation": [
        "Gunakan 全然[ぜんぜん] + 覚[おぼ]えていません untuk negasi total.",
        "Use 全然[ぜんぜん] + 覚[おぼ]えていません for total negation."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "昔[むかし]一度[いちど]行[い]きましたが、道[みち]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "sama sekali tidak ingat (覚[おぼ]えている · negatif) · sopan",
            "do not remember at all (覚[おぼ]えている · negative) · polite"
          ]
        ],
        "accepted": [
          [
            "全然[ぜんぜん]覚[おぼ]えていません"
          ],
          [
            "ぜんぜんおぼえていません"
          ]
        ],
        "sample": "昔[むかし]一度[いちど]行[い]きましたが、道[みち]を全然[ぜんぜん]覚[おぼ]えていません。",
        "traps": [
          {
            "patterns": [
              "全然[ぜんぜん]覚[おぼ]えています",
              "ぜんぜんおぼえています"
            ],
            "feedback": [
              "全然[ぜんぜん] wajib berpasangan dengan bentuk negatif: 全然[ぜんぜん]覚[おぼ]えていません.",
              "全然[ぜんぜん] must pair with a negative verb: 全然[ぜんぜん]覚[おぼ]えていません."
            ]
          },
          {
            "patterns": [
              "あまり覚[おぼ]えていません",
              "あまりおぼえていません"
            ],
            "feedback": [
              "Untuk “sama sekali tidak ingat”, gunakan 全然[ぜんぜん]覚[おぼ]えていません.",
              "For “do not remember at all,” use 全然[ぜんぜん]覚[おぼ]えていません."
            ]
          }
        ]
      }
    },
    {
      "id": "U20-MR-Q15",
      "objectiveId": "G132",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk memperkenalkan toko roti bernama “Hana”.",
        "Complete this sentence to introduce a bakery called “Hana”."
      ],
      "stem": "",
      "explanation": [
        "Sambungkan nama dan jenis toko dengan という: 「はな」というパン屋[や].",
        "Link the name and shop type with という: 「はな」というパン屋[や]."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "学校[がっこう]の前[まえ]に",
            "after": "がオープンしました。"
          }
        ],
        "cues": [
          [
            "toko roti (パン屋[や]) bernama “Hana” (はな)",
            "a bakery (パン屋[や]) called “Hana” (はな)"
          ]
        ],
        "accepted": [
          [
            "はなというパン屋[や]"
          ],
          [
            "「はな」というパン屋[や]"
          ],
          [
            "はなというパンや"
          ],
          [
            "「はな」というパンや"
          ]
        ],
        "sample": "学校[がっこう]の前[まえ]に「はな」というパン屋[や]がオープンしました。",
        "traps": [
          {
            "patterns": [
              "はなのパン屋[や]",
              "はなのパンや"
            ],
            "feedback": [
              "Untuk memperkenalkan nama tempat, gunakan pola という: 「はな」というパン屋[や].",
              "To introduce a place name, use という: 「はな」というパン屋[や]."
            ]
          },
          {
            "patterns": [
              "はなというのパン屋[や]",
              "はなというのパンや"
            ],
            "feedback": [
              "Jangan sisipkan の setelah という: 「はな」というパン屋[や].",
              "Do not insert の after という: 「はな」というパン屋[や]."
            ]
          }
        ]
      }
    }
  ]
};
