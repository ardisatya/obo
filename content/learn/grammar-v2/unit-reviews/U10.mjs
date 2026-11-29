const passage = {
  "id": "N5-U10-P1",
  "title": [
    "Catatan akhir pekan di Kyoto",
    "Weekend diary in Kyoto"
  ],
  "segments": [
    "先週[せんしゅう]の週末[しゅうまつ]、友達[ともだち]と京都[きょうと]へ",
    {
      "blank": 1
    },
    "。土曜日[どようび]はいい天気[てんき]で、雨[あめ]",
    {
      "blank": 2
    },
    "。お寺[てら]の庭[にわ]はとても",
    {
      "blank": 3
    },
    "。夜[よる]は町[まち]でうどんを食[た]べました。とても",
    {
      "blank": 4
    },
    "。"
  ]
};

export default {
  "id": "U10-MR",
  "unitId": "U10",
  "title": [
    "Mini-review Unit 10 · Pengalaman akhir pekan",
    "Unit 10 Mini-review · Weekend experiences"
  ],
  "questions": [
    {
      "id": "U10-MR-Q1",
      "objectiveId": "G061",
      "skill": "context",
      "prompt": [
        "Baca percakapan tentang kegiatan kemarin siang di perpustakaan, lalu pilih bentuk kata kerja yang tepat.",
        "Read this conversation about yesterday afternoon at the library and choose the right verb form."
      ],
      "stem": "A：昨日[きのう]の午後[ごご]、図書館[としょかん]で何[なに]をしましたか。\nB：日本[にほん]の雑誌[ざっし]を＿＿。",
      "options": [
        "読[よ]みました",
        "読[よ]みます",
        "読[よ]みません",
        "読[よ]みませんでした"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 読[よ]みました melaporkan kegiatan membaca yang sudah selesai kemarin.",
          "Correct. 読[よ]みました reports a reading activity completed yesterday."
        ],
        [
          "読[よ]みます adalah bentuk kini/akan datang, tidak cocok dengan pertanyaan lampau 昨日[きのう].",
          "読[よ]みます is non-past and does not match the past question about 昨日[きのう]."
        ],
        [
          "読[よ]みません menyangkal di waktu kini/akan datang, bukan melaporkan kegiatan yang dilakukan.",
          "読[よ]みません negates in the non-past rather than reporting what was done."
        ],
        [
          "読[よ]みませんでした berarti tidak membaca, kurang tepat untuk menjawab 何[なに]をしましたか.",
          "読[よ]みませんでした means did not read, which does not answer 何[なに]をしましたか naturally."
        ]
      ]
    },
    {
      "id": "U10-MR-Q2",
      "objectiveId": "G062",
      "skill": "context",
      "prompt": [
        "B menjawab tidak membeli sepatu karena harganya mahal. Pilih bentuk lampau negatif yang tepat.",
        "B replies they did not buy the shoes because they were expensive. Choose the right past negative form."
      ],
      "stem": "A：土曜日[どようび]にデパートで靴[くつ]を買[か]いましたか。\nB：いいえ、高[たか]かったですから、＿＿。",
      "options": [
        "買[か]いました",
        "買[か]います",
        "買[か]いませんでした",
        "買[か]いません"
      ],
      "answer": 2,
      "feedback": [
        [
          "買[か]いました berarti jadi membeli, bertentangan dengan いいえ.",
          "買[か]いました means bought, which contradicts いいえ."
        ],
        [
          "買[か]います adalah bentuk positif kini/akan datang.",
          "買[か]います is affirmative non-past."
        ],
        [
          "Tepat. 買[か]いませんでした menyatakan dengan sopan bahwa ia tidak membeli sepatu itu pada hari Sabtu.",
          "Correct. 買[か]いませんでした politely states that they did not buy the shoes on Saturday."
        ],
        [
          "買[か]いません belum menunjukkan waktu lampau untuk kejadian hari Sabtu.",
          "買[か]いません is non-past and does not express past tense for Saturday."
        ]
      ]
    },
    {
      "id": "U10-MR-Q3",
      "objectiveId": "G063",
      "skill": "form",
      "prompt": [
        "Pilih penutup lampau sopan yang tepat untuk nomina 仕事[しごと].",
        "Choose the right polite past ending for the noun 仕事[しごと]."
      ],
      "stem": "A：一昨日[おととい]は仕事[しごと]でしたか。\nB：はい、仕事[しごと]＿＿。",
      "options": [
        "です",
        "でした",
        "かったです",
        "ました"
      ],
      "answer": 1,
      "feedback": [
        [
          "です adalah bentuk kini/akan datang, bukan untuk 一昨日[おととい].",
          "です is non-past, not for 一昨日[おととい]."
        ],
        [
          "Tepat. Nomina 仕事[しごと] menggunakan kopula lampau sopan でした.",
          "Correct. The noun 仕事[しごと] takes the polite past copula でした."
        ],
        [
          "かったです hanya untuk kata sifat-i, bukan nomina 仕事[しごと].",
          "かったです is only for i-adjectives, not the noun 仕事[しごと]."
        ],
        [
          "ました adalah akhiran kata kerja, tidak menempel langsung pada nomina 仕事[しごと].",
          "ました is a verb ending and cannot attach directly to the noun 仕事[しごと]."
        ]
      ]
    },
    {
      "id": "U10-MR-Q4",
      "objectiveId": "G066",
      "skill": "form",
      "prompt": [
        "Pilih bentuk lampau negatif yang benar untuk kata sifat-i 冷[つめ]たい.",
        "Choose the correct polite past negative for the i-adjective 冷[つめ]たい."
      ],
      "stem": "A：昨日[きのう]のプールは冷[つめ]たかったですか。\nB：いいえ、あまり＿＿。",
      "options": [
        "冷[つめ]たくないです",
        "冷[つめ]たかったです",
        "冷[つめ]たくないでした",
        "冷[つめ]たくなかったです"
      ],
      "answer": 3,
      "feedback": [
        [
          "冷[つめ]たくないです adalah bentuk kini, bukan untuk waktu lampau 昨日[きのう].",
          "冷[つめ]たくないです is non-past, not for yesterday (昨日[きのう])."
        ],
        [
          "冷[つめ]たかったです adalah bentuk positif, tidak cocok dengan いいえ、あまり.",
          "冷[つめ]たかったです is affirmative and does not match いいえ、あまり."
        ],
        [
          "Jangan pakai くないでした; ない harus diubah menjadi なかった.",
          "Do not use くないでした; ない must conjugate to なかった."
        ],
        [
          "Tepat. 冷[つめ]たくなかったです adalah bentuk lampau negatif sopan dari 冷[つめ]たい.",
          "Correct. 冷[つめ]たくなかったです is the polite past negative of 冷[つめ]たい."
        ]
      ]
    },
    {
      "id": "U10-MR-Q5",
      "objectiveId": "G067",
      "skill": "nuance",
      "prompt": [
        "きれい adalah kata sifat-na. Pilih bentuk lampau sopan yang tepat untuk mendeskripsikan museum pada hari Minggu.",
        "きれい is a na-adjective. Choose the right polite past form to describe the museum on Sunday."
      ],
      "stem": "A：日曜日[にちようび]の美術館[びじゅつかん]はどうでしたか。\nB：とても＿＿。",
      "options": [
        "きれいかったです",
        "きれいでした",
        "きれいなでした",
        "きれいくなかったです"
      ],
      "answer": 1,
      "feedback": [
        [
          "Meski berakhiran い, きれい adalah kata sifat-na, jadi tidak memakai かったです.",
          "Even though it ends in い, きれい is a na-adjective and does not take かったです."
        ],
        [
          "Tepat. Kata sifat-na きれい memakai akhiran でした untuk bentuk lampau sopan.",
          "Correct. The na-adjective きれい takes でした for the polite past form."
        ],
        [
          "Hilangkan な sebelum でした: きれいでした.",
          "Drop な before でした: きれいでした."
        ],
        [
          "きれい adalah kata sifat-na, jadi tidak memakai bentuk negatif kata sifat-i くなかったです.",
          "きれい is a na-adjective and does not take the i-adjective negative くなかったです."
        ]
      ]
    },
    {
      "id": "U10-MR-Q6",
      "objectiveId": "G061",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menceritakan kegiatan memasak kari pada hari Sabtu lalu.",
        "Arrange the four pieces to describe making curry last Saturday."
      ],
      "stem": "",
      "starOrder": {
        "before": "先週[せんしゅう]の土曜日[どようび]、",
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
        "作[つく]りました",
        "家[いえ]で",
        "カレーを",
        "母[はは]と"
      ],
      "answer": 2,
      "feedback": [
        [
          "作[つく]りました menutup kalimat lampau sopan di slot terakhir.",
          "作[つく]りました closes the polite past sentence in the final slot."
        ],
        [
          "家[いえ]で menyebut tempat memasak di slot kedua.",
          "家[いえ]で marks the place of cooking in slot 2."
        ],
        [
          "Tepat. Urutannya 先週[せんしゅう]の土曜日[どようび]、母[はは]と家[いえ]でカレーを作[つく]りました。",
          "Correct. The order is 先週[せんしゅう]の土曜日[どようび]、母[はは]と家[いえ]でカレーを作[つく]りました。"
        ],
        [
          "母[はは]と menyebut orang yang memasak bersama di slot pertama.",
          "母[はは]と names who you cooked with in slot 1."
        ]
      ]
    },
    {
      "id": "U10-MR-Q7",
      "objectiveId": "G062",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengatakan bahwa kamu tidak menonton TV kemarin karena lelah.",
        "Arrange the four pieces to say that you did not watch TV yesterday because you were tired."
      ],
      "stem": "",
      "starOrder": {
        "before": "昨日[きのう]は疲[つか]れましたから、",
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
        "を",
        "テレビ",
        "ませんでした",
        "見[み]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 昨日[きのう]は疲[つか]れましたから、テレビを見[み]ませんでした。",
          "Correct. The order is 昨日[きのう]は疲[つか]れましたから、テレビを見[み]ませんでした。"
        ],
        [
          "テレビ menjadi objek di slot pertama sebelum を.",
          "テレビ is the direct object in slot 1 before を."
        ],
        [
          "ませんでした menutup bentuk lampau negatif sopan di slot terakhir.",
          "ませんでした closes the polite past negative in the final slot."
        ],
        [
          "見[み] adalah batang bentuk ます di slot ketiga sebelum ませんでした.",
          "見[み] is the ます stem in slot 3 before ませんでした."
        ]
      ]
    },
    {
      "id": "U10-MR-Q8",
      "objectiveId": "G066",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengatakan bahwa toko yang kamu datangi kemarin tidak terlalu jauh dari stasiun.",
        "Arrange the four pieces to say that the shop you visited yesterday was not very far from the station."
      ],
      "stem": "",
      "starOrder": {
        "before": "昨日[きのう]行[い]った",
        "after": "です。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "d",
        "a",
        "b"
      ],
      "options": [
        "あまり",
        "遠[とお]くなかった",
        "店[みせ]は",
        "駅[えき]から"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 昨日[きのう]行[い]った店[みせ]は駅[えき]からあまり遠[とお]くなかったです。",
          "Correct. The order is 昨日[きのう]行[い]った店[みせ]は駅[えき]からあまり遠[とお]くなかったです。"
        ],
        [
          "遠[とお]くなかった menempati slot terakhir tepat sebelum です.",
          "遠[とお]くなかった goes in the final slot right before です."
        ],
        [
          "店[みせ]は melengkapi topik kalimat di slot pertama.",
          "店[みせ]は completes the sentence topic in slot 1."
        ],
        [
          "駅[えき]から menyebut titik jarak di slot kedua.",
          "駅[えき]から states the starting point in slot 2."
        ]
      ]
    },
    {
      "id": "U10-MR-Q9",
      "objectiveId": "G061",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk kata kerja lampau sopan yang tepat untuk bagian ① dalam catatan akhir pekan.",
        "Choose the right polite past verb form for blank ① in the weekend diary."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "行[い]きます",
        "行[い]きました",
        "行[い]きませんでした",
        "行[い]きません"
      ],
      "answer": 1,
      "feedback": [
        [
          "行[い]きます adalah bentuk kini/akan datang, tidak cocok dengan 先週[せんしゅう]の週末[しゅうまつ].",
          "行[い]きます is non-past and does not match 先週[せんしゅう]の週末[しゅうまつ]."
        ],
        [
          "Tepat. 行[い]きました melaporkan perjalanan ke Kyoto akhir pekan lalu.",
          "Correct. 行[い]きました reports the trip to Kyoto last weekend."
        ],
        [
          "行[い]きませんでした berarti tidak pergi, bertentangan dengan kalimat-kalimat selanjutnya tentang Kyoto.",
          "行[い]きませんでした means did not go, contradicting the rest of the diary about Kyoto."
        ],
        [
          "行[い]きません adalah bentuk negatif kini/akan datang.",
          "行[い]きません is non-past negative."
        ]
      ]
    },
    {
      "id": "U10-MR-Q10",
      "objectiveId": "G064",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk penyangkalan nomina lampau yang tepat untuk bagian ② karena cuacanya bagus (いい天気[てんき]で).",
        "Choose the right past noun negation for blank ② because the weather was nice (いい天気[てんき]で)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "でした",
        "じゃありません",
        "じゃありませんでした",
        "くなかったです"
      ],
      "answer": 2,
      "feedback": [
        [
          "雨[あめ]でした berarti hujan, bertentangan dengan いい天気[てんき]で.",
          "雨[あめ]でした means it rained, contradicting いい天気[てんき]で."
        ],
        [
          "じゃありません belum memakai bentuk lampau でした untuk hari Sabtu lalu.",
          "じゃありません is non-past and lacks でした for last Saturday."
        ],
        [
          "Tepat. 雨[あめ]じゃありませんでした menyatakan dengan sopan bahwa hari Sabtu lalu tidak hujan.",
          "Correct. 雨[あめ]じゃありませんでした politely states that it did not rain last Saturday."
        ],
        [
          "くなかったです hanya untuk kata sifat-i, bukan nomina 雨[あめ].",
          "くなかったです is for i-adjectives, not the noun 雨[あめ]."
        ]
      ]
    },
    {
      "id": "U10-MR-Q11",
      "objectiveId": "G067",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk lampau kata sifat-na yang tepat untuk bagian ③ tentang taman kuil.",
        "Choose the right polite past na-adjective form for blank ③ describing the temple garden."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "静[しず]かでした",
        "静[しず]かかったです",
        "静[しず]かなでした",
        "静[しず]かです"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kata sifat-na 静[しず]か diikuti でした untuk bentuk lampau sopan.",
          "Correct. The na-adjective 静[しず]か takes でした in the polite past."
        ],
        [
          "静[しず]か adalah kata sifat-na, jadi tidak memakai かったです.",
          "静[しず]か is a na-adjective and does not take かったです."
        ],
        [
          "Hilangkan な sebelum でした: 静[しず]かでした.",
          "Drop な before でした: 静[しず]かでした."
        ],
        [
          "静[しず]かです adalah bentuk kini, padahal seluruh catatan menceritakan akhir pekan lalu.",
          "静[しず]かです is non-past, whereas the diary recounts last weekend."
        ]
      ]
    },
    {
      "id": "U10-MR-Q12",
      "objectiveId": "G065",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk lampau kata sifat-i yang tepat untuk bagian ④ tentang rasa udon yang dimakan.",
        "Choose the right polite past i-adjective form for blank ④ describing how the udon tasted."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "おいしいでした",
        "おいしいです",
        "おいしくなかったです",
        "おいしかったです"
      ],
      "answer": 3,
      "feedback": [
        [
          "Kata sifat-i tidak memakai いでした. Ubah い menjadi かったです.",
          "i-adjectives never take いでした. Change い to かったです."
        ],
        [
          "おいしいです adalah bentuk kini, belum sesuai dengan konteks lampau 食[た]べました.",
          "おいしいです is non-past and does not match past 食[た]べました."
        ],
        [
          "おいしくなかったです berarti tidak enak dan tidak lazim dipasangkan langsung dengan とても tanpa kontras.",
          "おいしくなかったです means not delicious and does not fit the positive diary tone with とても."
        ],
        [
          "Tepat. おいしかったです adalah bentuk lampau sopan dari kata sifat-i おいしい.",
          "Correct. おいしかったです is the polite past of the i-adjective おいしい."
        ]
      ]
    },
    {
      "id": "U10-MR-Q13",
      "objectiveId": "G063",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi catatan berikut untuk menyatakan dengan sopan bahwa kemarin malam turun salju.",
        "Complete this note politely to say that it was snowy last night."
      ],
      "stem": "",
      "explanation": [
        "Pasangkan nomina 雪[ゆき] dengan kopula lampau sopan でした.",
        "Pair the noun 雪[ゆき] with the polite past copula でした."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "昨日[きのう]の夜[よる]は",
            "after": "。"
          }
        ],
        "cues": [
          [
            "salju (雪[ゆき]) · lampau sopan",
            "snow (雪[ゆき]) · polite past"
          ]
        ],
        "accepted": [
          [
            "雪[ゆき]でした"
          ],
          [
            "ゆきでした"
          ]
        ],
        "sample": "昨日[きのう]の夜[よる]は雪[ゆき]でした。",
        "traps": [
          {
            "patterns": [
              "雪[ゆき]です",
              "ゆきです"
            ],
            "feedback": [
              "Untuk 昨日[きのう]の夜[よる], ubah です menjadi でした: 雪[ゆき]でした.",
              "For 昨日[きのう]の夜[よる], change です to でした: 雪[ゆき]でした."
            ]
          },
          {
            "patterns": [
              "雪[ゆき]かったです",
              "ゆきかったです"
            ],
            "feedback": [
              "雪[ゆき] adalah nomina, jadi gunakan でした bukan かったです: 雪[ゆき]でした.",
              "雪[ゆき] is a noun, so use でした instead of かったです: 雪[ゆき]でした."
            ]
          }
        ]
      }
    },
    {
      "id": "U10-MR-Q14",
      "objectiveId": "G064",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Rekanmu bertanya apakah hari Sabtu lalu hari kerja. Jawab dengan sopan bahwa hari Sabtu bukan hari kerja.",
        "Your coworker asks whether last Saturday was a workday. Reply politely that it was not a workday."
      ],
      "stem": "",
      "explanation": [
        "Sangkal nomina 仕事[しごと] dalam bentuk lampau sopan dengan じゃありませんでした (atau ではありませんでした).",
        "Negate the noun 仕事[しごと] in the polite past with じゃありませんでした (or ではありませんでした)."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "先週[せんしゅう]の土曜日[どようび]は仕事[しごと]でしたか。"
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
            "bukan kerja (仕事[しごと]) · lampau negatif sopan",
            "not work (仕事[しごと]) · polite past negative"
          ]
        ],
        "accepted": [
          [
            "仕事[しごと]じゃありませんでした"
          ],
          [
            "仕事[しごと]ではありませんでした"
          ],
          [
            "しごとじゃありませんでした"
          ],
          [
            "しごとではありませんでした"
          ]
        ],
        "sample": "いいえ、仕事[しごと]じゃありませんでした。",
        "traps": [
          {
            "patterns": [
              "仕事[しごと]じゃありません",
              "仕事[しごと]ではありません",
              "しごとじゃありません"
            ],
            "feedback": [
              "Tambahkan でした untuk waktu lampau hari Sabtu lalu: 仕事[しごと]じゃありませんでした.",
              "Add でした for last Saturday in the past: 仕事[しごと]じゃありませんでした."
            ]
          },
          {
            "patterns": [
              "仕事[しごと]でした",
              "しごとでした"
            ],
            "feedback": [
              "いいえ memerlukan bentuk negatif lampau: 仕事[しごと]じゃありませんでした.",
              "いいえ requires the past negative form: 仕事[しごと]じゃありませんでした."
            ]
          }
        ]
      }
    },
    {
      "id": "U10-MR-Q15",
      "objectiveId": "G065",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya bagaimana konser akhir pekan lalu. Jawab dengan sopan bahwa konsernya sangat menyenangkan.",
        "Your friend asks how last weekend’s concert was. Reply politely that it was very fun."
      ],
      "stem": "",
      "explanation": [
        "Ubah akhiran い pada 楽[たの]しい menjadi かったです: とても楽[たの]しかったです.",
        "Change the final い of 楽[たの]しい to かったです: とても楽[たの]しかったです."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "週末[しゅうまつ]のコンサートはどうでしたか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          [
            "sangat menyenangkan (とても · 楽[たの]しい) · lampau sopan",
            "very fun (とても · 楽[たの]しい) · polite past"
          ]
        ],
        "accepted": [
          [
            "とても楽[たの]しかったです"
          ],
          [
            "楽[たの]しかったです"
          ],
          [
            "とてもたのしかったです"
          ],
          [
            "たのしかったです"
          ]
        ],
        "sample": "とても楽[たの]しかったです。",
        "traps": [
          {
            "patterns": [
              "とても楽[たの]しいでした",
              "楽[たの]しいでした",
              "たのしいでした"
            ],
            "feedback": [
              "Kata sifat-i tidak boleh memakai いでした. Gunakan とても楽[たの]しかったです.",
              "i-adjectives cannot take いでした. Use とても楽[たの]しかったです."
            ]
          },
          {
            "patterns": [
              "とても楽[たの]しいです",
              "楽[たの]しいです",
              "たのしいです"
            ],
            "feedback": [
              "Konser akhir pekan lalu sudah lewat, jadi gunakan bentuk lampau とても楽[たの]しかったです.",
              "Last weekend’s concert is over, so use the past form とても楽[たの]しかったです."
            ]
          }
        ]
      }
    }
  ]
};
