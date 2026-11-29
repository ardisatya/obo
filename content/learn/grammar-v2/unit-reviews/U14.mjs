const passage = {
  "id": "N5-U14-P1",
  "title": [
    "Kamar baru milik Hana",
    "Hana’s new room"
  ],
  "segments": [
    "これはわたしの新[あたら]しい部屋[へや]です。窓[まど]",
    {
      "blank": 1
    },
    "に大[おお]きい机[つくえ]があります。本棚[ほんだな]は机[つくえ]の左[ひだり]に",
    {
      "blank": 2
    },
    "。時計[とけい]は本棚[ほんだな]の",
    {
      "blank": 3
    },
    "にあります。そして、白[しろ]い猫[ねこ]がいつもベッドの上[うえ]に",
    {
      "blank": 4
    },
    "。"
  ]
};

export default {
  "id": "U14-MR",
  "unitId": "U14",
  "title": [
    "Mini-review Unit 14 · Rumah dan letak benda",
    "Unit 14 Mini-review · Home and object locations"
  ],
  "questions": [
    {
      "id": "U14-MR-Q1",
      "objectiveId": "G089",
      "skill": "context",
      "prompt": [
        "Kamu merogoh saku dan menemukan tiket kereta di dalamnya. Pilih frasa letak yang tepat.",
        "You reach into your pocket and find your train ticket inside. Choose the right location phrase."
      ],
      "stem": "切符[きっぷ]はポケット＿＿にあります。",
      "options": [
        "の中[なか]",
        "の上[うえ]",
        "の下[した]",
        "の前[まえ]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. ポケットの中[なか] menyatakan bahwa tiket ada di dalam saku.",
          "Correct. ポケットの中[なか] states that the ticket is inside the pocket."
        ],
        [
          "の上[うえ] berarti “di atas”, bukan “di dalam” saku.",
          "の上[うえ] means “on top of,” not “inside” the pocket."
        ],
        [
          "の下[した] berarti “di bawah”, tidak sesuai dengan situasi di dalam saku.",
          "の下[した] means “under,” which does not fit being inside a pocket."
        ],
        [
          "の前[まえ] berarti “di depan”, bukan “di dalam”.",
          "の前[まえ] means “in front of,” not “inside.”"
        ]
      ]
    },
    {
      "id": "U14-MR-Q2",
      "objectiveId": "G091",
      "skill": "context",
      "prompt": [
        "Di meja, dari kiri ke kanan tersusun lampu, komputer, lalu gelas. Pilih letak gelas dengan komputer sebagai acuan.",
        "On the desk from left to right are a lamp, a computer, and a cup. Choose the cup’s position relative to the computer."
      ],
      "stem": "コップはパソコン＿＿にあります。",
      "options": [
        "の左[ひだり]",
        "の右[みぎ]",
        "の後[うし]ろ",
        "の下[した]"
      ],
      "answer": 1,
      "feedback": [
        [
          "の左[ひだり] adalah posisi lampu, bukan gelas.",
          "の左[ひだり] is the lamp’s position, not the cup’s."
        ],
        [
          "Tepat. コップ berada di sebelah kanan パソコン sehingga memakai の右[みぎ].",
          "Correct. コップ is to the right of パソコン, so use の右[みぎ]."
        ],
        [
          "の後[うし]ろ berarti “di belakang”, padahal gelas sejajar di sisi kanan.",
          "の後[うし]ろ means “behind,” whereas the cup sits to the right."
        ],
        [
          "の下[した] berarti “di bawah”, bukan di sebelah kanan.",
          "の下[した] means “under,” not to the right."
        ]
      ]
    },
    {
      "id": "U14-MR-Q3",
      "objectiveId": "G092",
      "skill": "nuance",
      "prompt": [
        "Toko roti dan toko buku berdiri persis berdampingan tanpa bangunan lain di antaranya. Pilih kata posisi yang paling tepat.",
        "The bakery and the bookstore stand directly side by side with no building between them. Choose the best position word."
      ],
      "stem": "パン屋[や]は本屋[ほんや]の＿＿にあります。",
      "options": [
        "上[うえ]",
        "中[なか]",
        "隣[となり]",
        "下[した]"
      ],
      "answer": 2,
      "feedback": [
        [
          "上[うえ] berarti “di atas”, bukan bangunan yang berdampingan.",
          "上[うえ] means “above,” not standing side by side."
        ],
        [
          "中[なか] berarti “di dalam”, bukan di sebelah.",
          "中[なか] means “inside,” not next door."
        ],
        [
          "Tepat. 隣[となり] secara khusus menyatakan posisi tepat di sebelah.",
          "Correct. 隣[となり] specifically expresses being right next door."
        ],
        [
          "下[した] berarti “di bawah”, bukan berdampingan.",
          "下[した] means “below,” not side by side."
        ]
      ]
    },
    {
      "id": "U14-MR-Q4",
      "objectiveId": "G093",
      "skill": "form",
      "prompt": [
        "Saat bertamu ke rumah teman, kamu ingin menanyakan di mana letak toilet. Pilih pertanyaan yang benar.",
        "While visiting a friend’s home, you want to ask where the restroom is. Choose the correct question."
      ],
      "stem": "A：すみません、トイレは＿＿。\nB：あのドアの右[みぎ]にあります。",
      "options": [
        "どこにいますか",
        "どこでありますか",
        "どれにありますか",
        "どこにありますか"
      ],
      "answer": 3,
      "feedback": [
        [
          "います dipakai untuk makhluk hidup, bukan ruangan seperti トイレ.",
          "います is used for living beings, not rooms like トイレ."
        ],
        [
          "Lokasi keberadaan bersama あります memakai partikel に, bukan で.",
          "Existence location with あります takes に, not で."
        ],
        [
          "どれ menanyakan pilihan benda (“yang mana”), bukan lokasi (“di mana”).",
          "どれ asks “which one,” not a location (“where”)."
        ],
        [
          "Tepat. どこにありますか menanyakan lokasi ruangan atau benda dengan tepat.",
          "Correct. どこにありますか properly asks where a room or object is located."
        ]
      ]
    },
    {
      "id": "U14-MR-Q5",
      "objectiveId": "G095",
      "skill": "nuance",
      "prompt": [
        "Temanmu bertanya di mana anjingmu berada. Kamu melihatnya di bawah meja. Pilih kata kerja yang tepat.",
        "Your friend asks where your dog is. You see it under the table. Choose the right verb."
      ],
      "stem": "A：犬[いぬ]はどこにいますか。\nB：テーブルの下[した]に＿＿。",
      "options": [
        "います",
        "あります",
        "です",
        "します"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 犬[いぬ] adalah hewan (makhluk hidup), sehingga keberadaannya memakai います.",
          "Correct. 犬[いぬ] is an animal (living being), so its existence takes います."
        ],
        [
          "あります dipakai untuk benda mati, bukan untuk 犬[いぬ].",
          "あります is for inanimate objects, not for 犬[いぬ]."
        ],
        [
          "Partikel に tidak langsung diikuti です tanpa kata kerja keberadaan います.",
          "The particle に does not take です directly without the existence verb います."
        ],
        [
          "します berarti “melakukan”, bukan menyatakan keberadaan di suatu tempat.",
          "します means “to do,” not existing at a location."
        ]
      ]
    },
    {
      "id": "U14-MR-Q6",
      "objectiveId": "G090",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa sepeda berada di belakang rumah.",
        "Arrange the four pieces to say that the bicycle is behind the house."
      ],
      "stem": "",
      "starOrder": {
        "before": "自転車[じてんしゃ]は",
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
        "の",
        "家[いえ]",
        "にあります",
        "後[うし]ろ"
      ],
      "answer": 3,
      "feedback": [
        [
          "の menghubungkan 家[いえ] dengan 後[うし]ろ di slot kedua.",
          "の links 家[いえ] to 後[うし]ろ in slot 2."
        ],
        [
          "家[いえ] menjadi bangunan acuan di slot pertama sebelum の.",
          "家[いえ] is the reference building in slot 1 before の."
        ],
        [
          "にあります menutup kalimat lokasi benda di slot terakhir.",
          "にあります closes the object location sentence in the final slot."
        ],
        [
          "Tepat. Urutannya 自転車[じてんしゃ]は家[いえ]の後[うし]ろにあります。",
          "Correct. The order is 自転車[じてんしゃ]は家[いえ]の後[うし]ろにあります。"
        ]
      ]
    },
    {
      "id": "U14-MR-Q7",
      "objectiveId": "G092",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa supermarket berada di dekat stasiun.",
        "Arrange the four pieces to say that the supermarket is near the station."
      ],
      "stem": "",
      "starOrder": {
        "before": "スーパーは",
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
        "の",
        "駅[えき]",
        "にあります",
        "近[ちか]く"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya スーパーは駅[えき]の近[ちか]くにあります。",
          "Correct. The order is スーパーは駅[えき]の近[ちか]くにあります。"
        ],
        [
          "駅[えき] menjadi tempat acuan di slot pertama sebelum の.",
          "駅[えき] is the reference place in slot 1 before の."
        ],
        [
          "にあります menutup kalimat lokasi di slot terakhir.",
          "にあります closes the location sentence in the final slot."
        ],
        [
          "近[ちか]く menyebut posisi “di dekat” pada slot ketiga.",
          "近[ちか]く states the “near” position in slot 3."
        ]
      ]
    },
    {
      "id": "U14-MR-Q8",
      "objectiveId": "G094",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kamus ada di atas meja.",
        "Arrange the four pieces to say that the dictionary is on top of the desk."
      ],
      "stem": "",
      "starOrder": {
        "before": "",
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
        "机[つくえ]の",
        "上[うえ]に",
        "辞書[じしょ]は",
        "あります"
      ],
      "answer": 1,
      "feedback": [
        [
          "机[つくえ]の menjadi benda acuan di slot kedua sebelum 上[うえ]に.",
          "机[つくえ]の is the reference object in slot 2 before 上[うえ]に."
        ],
        [
          "Tepat. Urutannya 辞書[じしょ]は机[つくえ]の上[うえ]にあります。",
          "Correct. The order is 辞書[じしょ]は机[つくえ]の上[うえ]にあります。"
        ],
        [
          "辞書[じしょ]は menjadi topik benda di slot pertama.",
          "辞書[じしょ]は is the object topic in slot 1."
        ],
        [
          "あります menutup pernyataan keberadaan benda di slot terakhir.",
          "あります closes the inanimate existence statement in the final slot."
        ]
      ]
    },
    {
      "id": "U14-MR-Q9",
      "objectiveId": "G090",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk yang tepat untuk bagian ① guna menyatakan bahwa meja besar terletak di depan jendela.",
        "Choose the right form for blank ① to state that a large desk is in front of the window."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "の前[まえ]",
        "前[まえ]",
        "は前[まえ]",
        "で前[まえ]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 窓[まど]の前[まえ] menghubungkan 窓[まど] dan 前[まえ] dengan partikel の.",
          "Correct. 窓[まど]の前[まえ] connects 窓[まど] and 前[まえ] with the particle の."
        ],
        [
          "Partikel の wajib hadir antara nomina 窓[まど] dan kata posisi 前[まえ].",
          "The particle の is required between 窓[まど] and the position word 前[まえ]."
        ],
        [
          "は menandai topik kalimat, bukan menggabungkan 窓[まど] dengan 前[まえ].",
          "は marks a topic rather than linking 窓[まど] to 前[まえ]."
        ],
        [
          "で tidak menghubungkan dua nomina posisi seperti 窓[まど] dan 前[まえ].",
          "で does not link two location nouns like 窓[まど] and 前[まえ]."
        ]
      ]
    },
    {
      "id": "U14-MR-Q10",
      "objectiveId": "G094",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata kerja yang tepat untuk bagian ② guna menyatakan keberadaan rak buku.",
        "Choose the right verb for blank ② to state where the bookshelf is located."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "います",
        "あります",
        "します",
        "いきます"
      ],
      "answer": 1,
      "feedback": [
        [
          "います dipakai untuk orang atau hewan, sedangkan 本棚[ほんだな] adalah benda mati.",
          "います is for people or animals, whereas 本棚[ほんだな] is inanimate."
        ],
        [
          "Tepat. 本棚[ほんだな] adalah benda mati sehingga memakai あります.",
          "Correct. 本棚[ほんだな] is inanimate and takes あります."
        ],
        [
          "します berarti “melakukan”, bukan menyatakan keberadaan rak buku.",
          "します means “to do,” not the bookshelf’s location."
        ],
        [
          "いきます berarti “pergi”, tidak menyatakan letak benda.",
          "いきます means “to go,” not where an object is."
        ]
      ]
    },
    {
      "id": "U14-MR-Q11",
      "objectiveId": "G089",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Jam diletakkan di bagian atas rak buku. Pilih kata posisi yang tepat untuk bagian ③.",
        "The clock is placed on top of the bookshelf. Choose the right position word for blank ③."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "下[した]",
        "中[なか]",
        "上[うえ]",
        "隣[となり]"
      ],
      "answer": 2,
      "feedback": [
        [
          "下[した] berarti “di bawah”, bukan di atas rak buku.",
          "下[した] means “under,” not on top of the bookshelf."
        ],
        [
          "中[なか] berarti “di dalam”, bukan di permukaan atas.",
          "中[なか] means “inside,” not on top."
        ],
        [
          "Tepat. 本棚[ほんだな]の上[うえ] menyatakan bahwa jam berada di atas rak buku.",
          "Correct. 本棚[ほんだな]の上[うえ] states that the clock is on top of the bookshelf."
        ],
        [
          "隣[となり] berarti “di sebelah”, bukan di atas.",
          "隣[となり] means “next to,” not on top."
        ]
      ]
    },
    {
      "id": "U14-MR-Q12",
      "objectiveId": "G095",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata kerja keberadaan yang tepat untuk bagian ④ karena subjeknya adalah seekor kucing putih.",
        "Choose the right existence verb for blank ④ because the subject is a white cat."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "あります",
        "です",
        "します",
        "います"
      ],
      "answer": 3,
      "feedback": [
        [
          "あります dipakai untuk benda mati, bukan untuk 白[しろ]い猫[ねこ].",
          "あります is for inanimate objects, not for 白[しろ]い猫[ねこ]."
        ],
        [
          "です tidak menggantikan kata kerja keberadaan setelah partikel に.",
          "です cannot replace the existence verb after the particle に."
        ],
        [
          "します berarti “melakukan”, bukan keberadaan di atas tempat tidur.",
          "します means “to do,” not being on the bed."
        ],
        [
          "Tepat. 白[しろ]い猫[ねこ] adalah makhluk hidup sehingga memakai います.",
          "Correct. 白[しろ]い猫[ねこ] is a living creature and takes います."
        ]
      ]
    },
    {
      "id": "U14-MR-Q13",
      "objectiveId": "G091",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan bahwa kursi berada di sebelah kiri meja.",
        "Complete this sentence to say that the chair is to the left of the desk."
      ],
      "stem": "",
      "explanation": [
        "Gabungkan nomina acuan 机[つくえ] dengan の + 左[ひだり].",
        "Combine the reference noun 机[つくえ] with の + 左[ひだり]."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "椅子[いす]は",
            "after": "にあります。"
          }
        ],
        "cues": [
          [
            "di sebelah kiri meja (机[つくえ])",
            "to the left of the desk (机[つくえ])"
          ]
        ],
        "accepted": [
          [
            "机[つくえ]の左[ひだり]"
          ],
          [
            "つくえのひだり"
          ]
        ],
        "sample": "椅子[いす]は机[つくえ]の左[ひだり]にあります。",
        "traps": [
          {
            "patterns": [
              "机[つくえ]左[ひだり]",
              "つくえひだり"
            ],
            "feedback": [
              "Sisipkan partikel の di antara 机[つくえ] dan 左[ひだり]: 机[つくえ]の左[ひだり].",
              "Insert の between 机[つくえ] and 左[ひだり]: 机[つくえ]の左[ひだり]."
            ]
          },
          {
            "patterns": [
              "机[つくえ]の右[みぎ]",
              "つくえのみぎ"
            ],
            "feedback": [
              "右[みぎ] berarti “kanan”. Untuk “kiri”, gunakan 机[つくえ]の左[ひだり].",
              "右[みぎ] means “right.” For “left,” use 机[つくえ]の左[ひだり]."
            ]
          }
        ]
      }
    },
    {
      "id": "U14-MR-Q14",
      "objectiveId": "G093",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Kalian hendak keluar rumah, tetapi kamu tidak menemukan kunci. Tanyakan di mana kunci berada.",
        "You are about to head out, but you cannot find the key. Ask where the key is."
      ],
      "stem": "",
      "explanation": [
        "Gunakan pola 鍵[かぎ]はどこにありますか untuk menanyakan letak benda.",
        "Use 鍵[かぎ]はどこにありますか to ask where an object is."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "そろそろ出[で]かけましょう。"
          }
        ],
        "template": [
          {
            "before": "あ、ちょっと待[ま]ってください。",
            "after": "。"
          }
        ],
        "cues": [
          [
            "menanyakan letak kunci (鍵[かぎ])",
            "ask where the key (鍵[かぎ]) is"
          ]
        ],
        "accepted": [
          [
            "鍵[かぎ]はどこにありますか"
          ],
          [
            "かぎはどこにありますか"
          ]
        ],
        "sample": "あ、ちょっと待[ま]ってください。鍵[かぎ]はどこにありますか。",
        "traps": [
          {
            "patterns": [
              "鍵[かぎ]はどこにいますか",
              "かぎはどこにいますか"
            ],
            "feedback": [
              "鍵[かぎ] adalah benda mati sehingga memakai ありますか: 鍵[かぎ]はどこにありますか.",
              "鍵[かぎ] is an inanimate object and takes ありますか: 鍵[かぎ]はどこにありますか."
            ]
          },
          {
            "patterns": [
              "鍵[かぎ]はどこでありますか",
              "かぎはどこでありますか"
            ],
            "feedback": [
              "Gunakan partikel に bersama あります, bukan で: 鍵[かぎ]はどこにありますか.",
              "Use に with あります, not で: 鍵[かぎ]はどこにありますか."
            ]
          }
        ]
      }
    },
    {
      "id": "U14-MR-Q15",
      "objectiveId": "G095",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Seseorang menanyakan di mana adik perempuanmu berada. Jawab bahwa ia berada di ruang keluarga.",
        "Someone asks where your younger sister is. Reply that she is in the living room."
      ],
      "stem": "",
      "explanation": [
        "Sebut ruangan 居間[いま] diikuti にいます untuk menyatakan keberadaan orang.",
        "Name the room 居間[いま] followed by にいます to state where a person is."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "妹[いもうと]さんはどこにいますか。"
          }
        ],
        "template": [
          {
            "before": "妹[いもうと]は",
            "after": "。"
          }
        ],
        "cues": [
          [
            "berada di ruang keluarga (居間[いま])",
            "is in the living room (居間[いま])"
          ]
        ],
        "accepted": [
          [
            "居間[いま]にいます"
          ],
          [
            "いまにいます"
          ]
        ],
        "sample": "妹[いもうと]は居間[いま]にいます。",
        "traps": [
          {
            "patterns": [
              "居間[いま]にあります",
              "いまにあります"
            ],
            "feedback": [
              "妹[いもうと] adalah manusia sehingga memakai います, bukan あります: 居間[いま]にいます.",
              "妹[いもうと] is a person and uses います, not あります: 居間[いま]にいます."
            ]
          },
          {
            "patterns": [
              "居間[いま]でいます",
              "いまでいます"
            ],
            "feedback": [
              "Lokasi keberadaan bersama います memakai partikel に, bukan で: 居間[いま]にいます.",
              "Existence location with います uses に, not で: 居間[いま]にいます."
            ]
          }
        ]
      }
    }
  ]
};
