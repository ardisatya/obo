const passage = {
  "id": "N5-U07-P1",
  "title": [
    "Kafe favorit di dekat kampus",
    "A favorite café near campus"
  ],
  "segments": [
    "大学[だいがく]の近[ちか]くにカフェがあります。そのカフェはとても",
    {
      "blank": 1
    },
    "です。コーヒーはあまり",
    {
      "blank": 2
    },
    "。わたしはそのカフェのケーキ",
    {
      "blank": 3
    },
    "好[す]きです。友[とも]だちは",
    {
      "blank": 4
    },
    "飲[の]み物[もの]が好[す]きですか。"
  ]
};

export default {
  "id": "U07-MR",
  "unitId": "U07",
  "title": [
    "Mini-review Unit 07 · Kesukaan dan deskripsi",
    "Unit 07 Mini-review · Likes and descriptions"
  ],
  "questions": [
    {
      "id": "U07-MR-Q1",
      "objectiveId": "G040",
      "skill": "form",
      "prompt": [
        "Kamu ingin mengatakan bahwa ramen di restoran ini sangat murah. Pilih bentuk adjektiva sopan yang benar.",
        "You want to say that the ramen at this restaurant is very cheap. Choose the right polite adjective form."
      ],
      "stem": "A：このレストランのラーメンはどうですか。\nB：とても＿＿。",
      "options": [
        "安[やす]です",
        "安[やす]いです",
        "安[やす]いなです",
        "安[やす]なです"
      ],
      "answer": 1,
      "feedback": [
        [
          "Akhiran い pada adjektiva-い tidak boleh dihilangkan sebelum です.",
          "The final い on an い-adjective cannot be dropped before です."
        ],
        [
          "Tepat. 安[やす]いです adalah bentuk sopan positif yang benar untuk adjektiva-い.",
          "Correct. 安[やす]いです is the right polite affirmative form of this い-adjective."
        ],
        [
          "Adjektiva-い tidak memakai な sebelum です.",
          "い-adjectives never take な before です."
        ],
        [
          "安[やす]い bukan adjektiva-な dan tidak memakai なです.",
          "安[やす]い is not a な-adjective and never takes なです."
        ]
      ]
    },
    {
      "id": "U07-MR-Q2",
      "objectiveId": "G041",
      "skill": "form",
      "prompt": [
        "Hari ini cuacanya sejuk dan tidak terlalu panas. Pilih jawaban negatif sopan yang tepat.",
        "Today is cool and not very hot. Choose the right polite negative reply."
      ],
      "stem": "A：今日[きょう]は暑[あつ]いですか。\nB：いいえ、あまり＿＿。",
      "options": [
        "暑[あつ]いです",
        "暑[あつ]いじゃありません",
        "暑[あつ]くないです",
        "暑[あつ]いくないです"
      ],
      "answer": 2,
      "feedback": [
        [
          "暑[あつ]いです adalah bentuk positif, bertentangan dengan いいえ dan あまり.",
          "暑[あつ]いです is affirmative, contradicting いいえ and あまり."
        ],
        [
          "Adjektiva-い tidak disangkal dengan じゃありません.",
          "い-adjectives are not negated with じゃありません."
        ],
        [
          "Tepat. Ganti い terakhir menjadi くないです untuk menyangkal adjektiva-い secara sopan.",
          "Correct. Replace the final い with くないです to negate an い-adjective politely."
        ],
        [
          "Huruf い terakhir harus dihapus sebelum menambahkan くないです.",
          "The final い must be dropped before adding くないです."
        ]
      ]
    },
    {
      "id": "U07-MR-Q3",
      "objectiveId": "G042",
      "skill": "form",
      "prompt": [
        "Kamu ingin membenarkan bahwa stasiun itu sangat praktis. Pilih bentuk adjektiva-な sopan yang benar.",
        "You want to confirm that the station is very convenient. Choose the right polite な-adjective form."
      ],
      "stem": "A：あの駅[えき]は便利[べんり]ですか。\nB：はい、とても＿＿。",
      "options": [
        "便利[べんり]です",
        "便利[べんり]なです",
        "便利[べんり]いです",
        "便利[べんり]くです"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Adjektiva-な 便利[べんり] langsung diikuti です tanpa な.",
          "Correct. The な-adjective 便利[べんり] takes です directly without な."
        ],
        [
          "な tidak dipakai di depan です.",
          "な is not used before です."
        ],
        [
          "便利[べんり] adalah adjektiva-な, bukan adjektiva-い.",
          "便利[べんり] is a な-adjective, not an い-adjective."
        ],
        [
          "くです bukan bentuk yang benar untuk adjektiva-な.",
          "くです is not a valid form for a な-adjective."
        ]
      ]
    },
    {
      "id": "U07-MR-Q4",
      "objectiveId": "G043",
      "skill": "form",
      "prompt": [
        "Ruangan ini sepi, tidak ramai. Pilih bentuk penyangkalan sopan yang tepat untuk にぎやか.",
        "This room is quiet, not lively. Choose the right polite negative form for にぎやか."
      ],
      "stem": "A：この部屋[へや]はにぎやかですか。\nB：いいえ、＿＿。",
      "options": [
        "にぎやかくないです",
        "にぎやかじゃありません",
        "にぎやかなじゃありません",
        "にぎやかいです"
      ],
      "answer": 1,
      "feedback": [
        [
          "くないです hanya untuk adjektiva-い, bukan adjektiva-な seperti にぎやか.",
          "くないです is only for い-adjectives, not な-adjectives like にぎやか."
        ],
        [
          "Tepat. Adjektiva-な disangkal dengan じゃありません langsung setelah akarnya.",
          "Correct. な-adjectives negate with じゃありません directly after the stem."
        ],
        [
          "Jangan sisipkan な sebelum じゃありません.",
          "Do not insert な before じゃありません."
        ],
        [
          "にぎやか bukan adjektiva-い dan bentuk ini tidak menyatakan penyangkalan.",
          "にぎやか is not an い-adjective, and this form does not negate it."
        ]
      ]
    },
    {
      "id": "U07-MR-Q5",
      "objectiveId": "G045",
      "skill": "context",
      "prompt": [
        "Taro tidak suka tomat dan ingin menyatakannya secara langsung. Pilih jawaban yang tepat.",
        "Taro dislikes tomatoes and wants to state it directly. Choose the right reply."
      ],
      "stem": "A：たろうさんはトマトが好[す]きですか。\nB：いいえ、トマト＿＿。",
      "options": [
        "を嫌[きら]いです",
        "が嫌[きら]いです",
        "が嫌[きら]いなです",
        "に嫌[きら]いです"
      ],
      "answer": 1,
      "feedback": [
        [
          "嫌[きら]いです memakai partikel が, bukan を.",
          "嫌[きら]いです takes the particle が, not を."
        ],
        [
          "Tepat. トマトが嫌[きら]いです menyatakan ketidaksukaan terhadap tomat secara sopan.",
          "Correct. トマトが嫌[きら]いです politely states dislike for tomatoes."
        ],
        [
          "Jangan tambahkan な sebelum です pada 嫌[きら]いです.",
          "Do not add な before です on 嫌[きら]いです."
        ],
        [
          "に tidak menandai hal yang tidak disukai pada pola 嫌[きら]いです.",
          "に does not mark the disliked item with 嫌[きら]いです."
        ]
      ]
    },
    {
      "id": "U07-MR-Q6",
      "objectiveId": "G040",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengatakan bahwa kamera ini sangat baru.",
        "Arrange the four pieces to say that this camera is very new."
      ],
      "stem": "",
      "starOrder": {
        "before": "",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "d",
        "b",
        "c",
        "a"
      ],
      "options": [
        "です",
        "とても",
        "新[あたら]しい",
        "このカメラは"
      ],
      "answer": 2,
      "feedback": [
        [
          "です menutup kalimat sopan di slot terakhir.",
          "です closes the polite sentence in the final slot."
        ],
        [
          "とても menguatkan adjektiva di slot kedua.",
          "とても intensifies the adjective in slot 2."
        ],
        [
          "Tepat. Urutannya このカメラはとても新[あたら]しいです。",
          "Correct. The order is このカメラはとても新[あたら]しいです。"
        ],
        [
          "このカメラは menjadi topik kalimat di slot pertama.",
          "このカメラは is the sentence topic in slot 1."
        ]
      ]
    },
    {
      "id": "U07-MR-Q7",
      "objectiveId": "G044",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa adik perempuanmu menyukai anime Jepang.",
        "Arrange the four pieces to say that your younger sister likes Japanese anime."
      ],
      "stem": "",
      "starOrder": {
        "before": "妹[いもうと]は",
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
        "が",
        "日本[にほん]のアニメ",
        "です",
        "好[す]き"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 妹[いもうと]は日本[にほん]のアニメが好[す]きです。",
          "Correct. The order is 妹[いもうと]は日本[にほん]のアニメが好[す]きです。"
        ],
        [
          "日本[にほん]のアニメ menempati slot pertama sebagai hal yang disukai.",
          "日本[にほん]のアニメ belongs in slot 1 as the thing liked."
        ],
        [
          "です menutup pernyataan sopan di slot terakhir.",
          "です closes the polite statement in the final slot."
        ],
        [
          "好[す]き menempati slot ketiga tepat sebelum です.",
          "好[す]き goes in slot 3 right before です."
        ]
      ]
    },
    {
      "id": "U07-MR-Q8",
      "objectiveId": "G046",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menanyakan jenis film apa yang disukai Mika.",
        "Arrange the four pieces to ask what kind of movies Mika likes."
      ],
      "stem": "",
      "starOrder": {
        "before": "ミカさんは",
        "after": "か。",
        "starSlot": 1
      },
      "correctOrder": [
        "d",
        "c",
        "b",
        "a"
      ],
      "options": [
        "好[す]きです",
        "が",
        "映画[えいが]",
        "どんな"
      ],
      "answer": 2,
      "feedback": [
        [
          "好[す]きです menempati slot terakhir sebelum か.",
          "好[す]きです belongs in the final slot before か."
        ],
        [
          "が menandai どんな映画[えいが] di slot ketiga sebelum 好[す]きです.",
          "が marks どんな映画[えいが] in slot 3 before 好[す]きです."
        ],
        [
          "Tepat. Urutannya ミカさんはどんな映画[えいが]が好[す]きですか。",
          "Correct. The order is ミカさんはどんな映画[えいが]が好[す]きですか。"
        ],
        [
          "どんな mengawali frasa tanya di slot pertama sebelum 映画[えいが].",
          "どんな starts the question phrase in slot 1 before 映画[えいが]."
        ]
      ]
    },
    {
      "id": "U07-MR-Q9",
      "objectiveId": "G042",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk adjektiva-な yang tepat untuk bagian ① tepat sebelum です.",
        "Choose the right な-adjective form for blank ① right before です."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "静[しず]か",
        "静[しず]かな",
        "静[しず]かい",
        "静[しず]かに"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 静[しず]か langsung bertemu です tanpa tambahan な.",
          "Correct. 静[しず]か connects directly to です without な."
        ],
        [
          "静[しず]かな dipakai di depan nomina, bukan sebelum です.",
          "静[しず]かな is used before a noun, not before です."
        ],
        [
          "静[しず]か adalah adjektiva-な sehingga tidak memakai akhiran い.",
          "静[しず]か is a な-adjective and does not take い."
        ],
        [
          "静[しず]かに berbentuk keterangan cara, tidak cocok sebelum です di sini.",
          "静[しず]かに is an adverbial form and does not fit before です here."
        ]
      ]
    },
    {
      "id": "U07-MR-Q10",
      "objectiveId": "G041",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk adjektiva-い yang cocok untuk bagian ② setelah kata あまり (“tidak terlalu”).",
        "Choose the right い-adjective form for blank ② after あまり (“not very”)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "高[たか]いです",
        "高[たか]くないです",
        "高[たか]いじゃありません",
        "高[たか]いくないです"
      ],
      "answer": 1,
      "feedback": [
        [
          "あまり menuntut predikat negatif, bukan bentuk positif 高[たか]いです.",
          "あまり requires a negative predicate, not the affirmative 高[たか]いです."
        ],
        [
          "Tepat. あまり高[たか]くないです berarti “tidak terlalu mahal”.",
          "Correct. あまり高[たか]くないです means “not very expensive.”"
        ],
        [
          "Adjektiva-い 高[たか]い tidak disangkal dengan じゃありません.",
          "The い-adjective 高[たか]い is not negated with じゃありません."
        ],
        [
          "Akhiran い harus dilepas sebelum menambahkan くないです.",
          "The final い must be dropped before adding くないです."
        ]
      ]
    },
    {
      "id": "U07-MR-Q11",
      "objectiveId": "G044",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ③ sebelum 好[す]きです.",
        "Choose the right particle for blank ③ before 好[す]きです."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "を",
        "が",
        "に",
        "で"
      ],
      "answer": 1,
      "feedback": [
        [
          "好[す]きです memakai が, bukan を.",
          "好[す]きです takes が, not を."
        ],
        [
          "Tepat. ケーキが好[す]きです menandai kue sebagai hal yang disukai.",
          "Correct. ケーキが好[す]きです marks cake as the thing liked."
        ],
        [
          "に tidak menandai objek kesukaan sebelum 好[す]きです.",
          "に does not mark the liked item before 好[す]きです."
        ],
        [
          "で menandai tempat kegiatan atau alat, bukan hal yang disukai.",
          "で marks an activity place or means, not the liked item."
        ]
      ]
    },
    {
      "id": "U07-MR-Q12",
      "objectiveId": "G046",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata tanya yang tepat untuk bagian ④ guna menanyakan jenis minuman apa yang disukai.",
        "Choose the right question word for blank ④ to ask what kind of drink they like."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "どれ",
        "どこ",
        "どんな",
        "どう"
      ],
      "answer": 2,
      "feedback": [
        [
          "どれ tidak bisa diletakkan langsung di depan nomina 飲[の]み物[もの].",
          "どれ cannot be placed directly before the noun 飲[の]み物[もの]."
        ],
        [
          "どこ menanyakan tempat (“di mana”), bukan jenis minuman.",
          "どこ asks for a location (“where”), not a kind of drink."
        ],
        [
          "Tepat. どんな飲[の]み物[もの] menanyakan “minuman seperti apa”.",
          "Correct. どんな飲[の]み物[もの] asks “what kind of drink.”"
        ],
        [
          "どう tidak dapat menerangkan nomina 飲[の]み物[もの] secara langsung.",
          "どう cannot modify the noun 飲[の]み物[もの] directly."
        ]
      ]
    },
    {
      "id": "U07-MR-Q13",
      "objectiveId": "G043",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Kamar ini berantakan dan kotor. Lengkapi kalimat untuk mengatakan secara sopan bahwa kamar ini tidak bersih.",
        "This room is messy and dirty. Complete the sentence to say politely that this room is not clean."
      ],
      "stem": "",
      "explanation": [
        "きれい adalah adjektiva-な (meski berakhiran bunyi い), jadi sangkal dengan じゃありません: きれいじゃありません.",
        "きれい is a な-adjective (despite ending in the sound い), so negate it with じゃありません: きれいじゃありません."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "この部屋[へや]は",
            "after": "。"
          }
        ],
        "cues": [
          [
            "tidak bersih / tidak rapi (きれい) · sopan",
            "not clean / not tidy (きれい) · polite"
          ]
        ],
        "accepted": [
          [
            "きれいじゃありません"
          ],
          [
            "きれいではありません"
          ],
          [
            "綺麗[きれい]じゃありません"
          ],
          [
            "綺麗[きれい]ではありません"
          ]
        ],
        "sample": "この部屋[へや]はきれいじゃありません。",
        "traps": [
          {
            "patterns": [
              "きれいくないです",
              "綺麗[きれい]くないです",
              "きれくないです"
            ],
            "feedback": [
              "きれい adalah adjektiva-な, bukan adjektiva-い; sangkal dengan じゃありません: きれいじゃありません.",
              "きれい is a な-adjective, not an い-adjective; negate it with じゃありません: きれいじゃありません."
            ]
          },
          {
            "patterns": [
              "きれいなじゃありません",
              "綺麗[きれい]なじゃありません"
            ],
            "feedback": [
              "Jangan sisipkan な sebelum じゃありません: きれいじゃありません.",
              "Do not insert な before じゃありません: きれいじゃありません."
            ]
          }
        ]
      }
    },
    {
      "id": "U07-MR-Q14",
      "objectiveId": "G045",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya apakah kamu suka anjing. Jawab secara jujur dan sopan bahwa kamu tidak suka anjing.",
        "Your friend asks whether you like dogs. Reply honestly and politely that you dislike dogs."
      ],
      "stem": "",
      "explanation": [
        "Gunakan pola 犬[いぬ]が嫌[きら]いです (atau 嫌[きら]いです) setelah いいえ.",
        "Use the pattern 犬[いぬ]が嫌[きら]いです (or 嫌[きら]いです) after いいえ."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "ケンさんは犬[いぬ]が好[す]きですか。"
          }
        ],
        "template": [
          {
            "before": "いいえ、",
            "after": "。"
          }
        ],
        "cues": [
          [
            "tidak suka anjing (犬[いぬ]) · sopan",
            "dislike dogs (犬[いぬ]) · polite"
          ]
        ],
        "accepted": [
          [
            "犬[いぬ]が嫌[きら]いです"
          ],
          [
            "いぬがきらいです"
          ],
          [
            "嫌[きら]いです"
          ],
          [
            "きらいです"
          ]
        ],
        "sample": "いいえ、犬[いぬ]が嫌[きら]いです。",
        "traps": [
          {
            "patterns": [
              "犬[いぬ]を嫌[きら]いです",
              "いぬをきらいです"
            ],
            "feedback": [
              "嫌[きら]いです memakai partikel が, bukan を: 犬[いぬ]が嫌[きら]いです.",
              "嫌[きら]いです takes the particle が, not を: 犬[いぬ]が嫌[きら]いです."
            ]
          },
          {
            "patterns": [
              "犬[いぬ]が嫌[きら]いなです",
              "いぬがきらいなです"
            ],
            "feedback": [
              "Jangan tambahkan な sebelum です: 犬[いぬ]が嫌[きら]いです.",
              "Do not add な before です: 犬[いぬ]が嫌[きら]いです."
            ]
          }
        ]
      }
    },
    {
      "id": "U07-MR-Q15",
      "objectiveId": "G046",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu baru saja mengatakan bahwa ia suka masakan. Tanyakan jenis masakan seperti apa yang ia sukai.",
        "Your friend just said they like food. Ask what kind of food they like."
      ],
      "stem": "",
      "explanation": [
        "Gunakan どんな料理[りょうり] diikuti が好[す]き sebelum ですか: どんな料理[りょうり]が好[す]き.",
        "Use どんな料理[りょうり] followed by が好[す]き before ですか: どんな料理[りょうり]が好[す]き."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "わたしは料理[りょうり]が好[す]きです。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "ですか。"
          }
        ],
        "cues": [
          [
            "masakan (料理[りょうり]) seperti apa yang disukai (好[す]き)",
            "what kind of food (料理[りょうり]) they like (好[す]き)"
          ]
        ],
        "accepted": [
          [
            "どんな料理[りょうり]が好[す]き"
          ],
          [
            "どんなりょうりがすき"
          ]
        ],
        "sample": "どんな料理[りょうり]が好[す]きですか。",
        "traps": [
          {
            "patterns": [
              "どの料理[りょうり]が好[す]き",
              "どのりょうりがすき"
            ],
            "feedback": [
              "Untuk menanyakan jenis masakan secara umum, pakai どんな bukan どの: どんな料理[りょうり]が好[す]き.",
              "To ask what kind of food in general, use どんな instead of どの: どんな料理[りょうり]が好[す]き."
            ]
          },
          {
            "patterns": [
              "どんな料理[りょうり]を好[す]き",
              "どんなりょうりをすき"
            ],
            "feedback": [
              "好[す]き memakai partikel が, bukan を: どんな料理[りょうり]が好[す]き.",
              "好[す]き takes the particle が, not を: どんな料理[りょうり]が好[す]き."
            ]
          }
        ]
      }
    }
  ]
};
