const passage = {
  "id": "N5-U06-P1",
  "title": [
    "Rumah keluarga Hana",
    "Hana’s family home"
  ],
  "segments": [
    "ハナさんの家族[かぞく]は四人[よにん]です。家[いえ]の庭[にわ]",
    {
      "blank": 1
    },
    "犬[いぬ]が",
    {
      "blank": 2
    },
    "。部屋[へや]の中[なか]にはテーブル",
    {
      "blank": 3
    },
    "テレビなどがあります。今[いま]、家[いえ]には両親[りょうしん]が",
    {
      "blank": 4
    },
    "います。"
  ]
};

export default {
  "id": "U06-MR",
  "unitId": "U06",
  "title": [
    "Mini-review Unit 06 · Keluarga dan orang",
    "Unit 06 Mini-review · Family and people"
  ],
  "questions": [
    {
      "id": "U06-MR-Q1",
      "objectiveId": "G033",
      "skill": "context",
      "prompt": [
        "Baca percakapan tentang tugas memasak makan malam berikut, lalu pilih partikel yang tepat.",
        "Read this conversation about cooking dinner and choose the right particle."
      ],
      "stem": "A：今日[きょう]、誰[だれ]＿＿晩[ばん]ご飯[はん]を作[つく]りますか。\nB：父[ちち]が作[つく]ります。",
      "options": [
        "は",
        "が",
        "を",
        "に"
      ],
      "answer": 1,
      "feedback": [
        [
          "Kata tanya subjek 誰[だれ] tidak dipasangkan dengan は.",
          "The subject question word 誰[だれ] does not pair with は."
        ],
        [
          "Tepat. 誰[だれ]が menanyakan siapa pelaku yang memasak, dan dijawab 父[ちち]が.",
          "Correct. 誰[だれ]が asks who is doing the cooking and pairs with 父[ちち]が."
        ],
        [
          "を menandai objek langsung, bukan pelaku yang memasak.",
          "を marks a direct object, not the person cooking."
        ],
        [
          "に tidak menandai subjek pelaku tindakan di sini.",
          "に does not mark the subject performing the action here."
        ]
      ]
    },
    {
      "id": "U06-MR-Q2",
      "objectiveId": "G034",
      "skill": "form",
      "prompt": [
        "Ken ingin memberi tahu bahwa ia memelihara seekor kucing kecil. Pilih pelengkap yang tepat.",
        "Ken wants to say that he has a small cat. Choose the right completion."
      ],
      "stem": "A：ケンさんはペットがいますか。\nB：はい、小[ちい]さい猫[ねこ]＿＿。",
      "options": [
        "があります",
        "がいます",
        "をいます",
        "にあります"
      ],
      "answer": 1,
      "feedback": [
        [
          "があります dipakai untuk benda mati, bukan hewan peliharaan seperti 猫[ねこ].",
          "があります is used for inanimate objects, not pets like 猫[ねこ]."
        ],
        [
          "Tepat. 猫[ねこ] adalah makhluk hidup sehingga memakai がいます.",
          "Correct. 猫[ねこ] is a living being, so it takes がいます."
        ],
        [
          "Verba keberadaan います memakai が, bukan を.",
          "The existence verb います takes が, not を."
        ],
        [
          "に menandai lokasi dan あります untuk benda mati, tidak cocok untuk 猫[ねこ].",
          "に marks a place and あります is for inanimate things, which does not fit 猫[ねこ]."
        ]
      ]
    },
    {
      "id": "U06-MR-Q3",
      "objectiveId": "G035",
      "skill": "form",
      "prompt": [
        "Seseorang menanyakan apakah ada kunci. Pilih cara yang benar untuk mengonfirmasi keberadaan kunci.",
        "Someone asks whether there is a key. Choose the right way to confirm the key is there."
      ],
      "stem": "A：すみません、かぎはありますか。\nB：はい、ポケットの中[なか]にかぎ＿＿。",
      "options": [
        "がいます",
        "があります",
        "をあります",
        "にいます"
      ],
      "answer": 1,
      "feedback": [
        [
          "がいます dipakai untuk orang dan hewan, bukan benda mati seperti かぎ.",
          "がいます is for people and animals, not inanimate items like かぎ."
        ],
        [
          "Tepat. かぎ adalah benda mati sehingga keberadaannya dinyatakan dengan があります.",
          "Correct. かぎ is an inanimate object, so its existence uses があります."
        ],
        [
          "あります berpasangan dengan が, bukan を.",
          "あります pairs with が, not を."
        ],
        [
          "にいます tidak tepat karena かぎ bukan tempat maupun makhluk hidup.",
          "にいます is wrong because かぎ is neither a location nor a living being."
        ]
      ]
    },
    {
      "id": "U06-MR-Q4",
      "objectiveId": "G037",
      "skill": "context",
      "prompt": [
        "Kamu menunjukkan letak kantor pos di sebelah stasiun. Pilih partikel lokasi yang tepat.",
        "You point out that the post office is next to the station. Choose the right location particle."
      ],
      "stem": "A：郵便局[ゆうびんきょく]はどこですか。\nB：駅[えき]の隣[となり]＿＿郵便局[ゆうびんきょく]があります。",
      "options": [
        "で",
        "を",
        "に",
        "へ"
      ],
      "answer": 2,
      "feedback": [
        [
          "で menandai tempat kegiatan, bukan posisi diam dengan あります.",
          "で marks where an action takes place, not static existence with あります."
        ],
        [
          "を menandai objek langsung kata kerja, bukan lokasi bangunan.",
          "を marks a direct object, not a building’s location."
        ],
        [
          "Tepat. Pola tempat に + benda があります memakai partikel に.",
          "Correct. The pattern place に + object があります uses the particle に."
        ],
        [
          "へ menandai arah gerak menuju suatu tempat, bukan keberadaan statis.",
          "へ marks direction of movement rather than static existence."
        ]
      ]
    },
    {
      "id": "U06-MR-Q5",
      "objectiveId": "G039",
      "skill": "form",
      "prompt": [
        "Di ruang kelas ada tepat satu orang guru. Pilih bacaan pencacah orang yang benar.",
        "There is exactly one teacher in the classroom. Choose the right people-counter reading."
      ],
      "stem": "A：教室[きょうしつ]に先生[せんせい]は何人[なんにん]いますか。\nB：＿＿います。",
      "options": [
        "いちにん",
        "ひとり",
        "ふたり",
        "さんにん"
      ],
      "answer": 1,
      "feedback": [
        [
          "Satu orang memiliki bacaan khusus ひとり, bukan いちにん.",
          "One person has the special reading ひとり, not いちにん."
        ],
        [
          "Tepat. ひとり (一人[ひとり]) adalah bacaan yang benar untuk satu orang.",
          "Correct. ひとり (一人[ひとり]) is the right reading for one person."
        ],
        [
          "ふたり berarti dua orang, bukan satu orang.",
          "ふたり means two people, not one person."
        ],
        [
          "さんにん berarti tiga orang, bukan satu orang.",
          "さんにん means three people, not one person."
        ]
      ]
    },
    {
      "id": "U06-MR-Q6",
      "objectiveId": "G033",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menanyakan siapa yang membersihkan besok pagi.",
        "Arrange the four pieces to ask who is cleaning tomorrow morning."
      ],
      "stem": "",
      "starOrder": {
        "before": "あしたの朝[あさ]、",
        "after": "か。",
        "starSlot": 1
      },
      "correctOrder": [
        "c",
        "a",
        "b",
        "d"
      ],
      "options": [
        "が",
        "掃除[そうじ]を",
        "誰[だれ]",
        "します"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya あしたの朝[あさ]、誰[だれ]が掃除[そうじ]をしますか。",
          "Correct. The order is あしたの朝[あさ]、誰[だれ]が掃除[そうじ]をしますか。"
        ],
        [
          "掃除[そうじ]を menjadi objek di slot ketiga sebelum します.",
          "掃除[そうじ]を is the object in slot 3 before します."
        ],
        [
          "誰[だれ] menempati slot pertama sebagai kata tanya subjek.",
          "誰[だれ] goes in slot 1 as the subject question word."
        ],
        [
          "します berada di slot terakhir tepat sebelum か.",
          "します belongs in the final slot right before か."
        ]
      ]
    },
    {
      "id": "U06-MR-Q7",
      "objectiveId": "G036",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa adik perempuanmu sedang ada di taman.",
        "Arrange the four pieces to say that your younger sister is at the park right now."
      ],
      "stem": "",
      "starOrder": {
        "before": "今[いま]、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "c",
        "d",
        "a"
      ],
      "options": [
        "います",
        "公園[こうえん]に",
        "妹[いもうと]",
        "が"
      ],
      "answer": 3,
      "feedback": [
        [
          "います menutup pernyataan keberadaan orang di slot terakhir.",
          "います closes the animate existence statement in the final slot."
        ],
        [
          "公園[こうえん]に menyebut lokasi keberadaan di slot pertama.",
          "公園[こうえん]に names the location in slot 1."
        ],
        [
          "妹[いもうと] berada di slot kedua sebagai orang yang ada di taman.",
          "妹[いもうと] goes in slot 2 as the person at the park."
        ],
        [
          "Tepat. Urutannya 今[いま]、公園[こうえん]に妹[いもうと]がいます。",
          "Correct. The order is 今[いま]、公園[こうえん]に妹[いもうと]がいます。"
        ]
      ]
    },
    {
      "id": "U06-MR-Q8",
      "objectiveId": "G038",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyebut beberapa contoh benda di atas meja.",
        "Arrange the four pieces to give a few examples of things on the table."
      ],
      "stem": "",
      "starOrder": {
        "before": "テーブルの上[うえ]に",
        "after": "があります。",
        "starSlot": 1
      },
      "correctOrder": [
        "b",
        "a",
        "d",
        "c"
      ],
      "options": [
        "や",
        "カップ",
        "など",
        "お皿[さら]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya テーブルの上[うえ]にカップやお皿[さら]などがあります。",
          "Correct. The order is テーブルの上[うえ]にカップやお皿[さら]などがあります。"
        ],
        [
          "カップ menjadi contoh benda pertama di slot pertama.",
          "カップ is the first example item in slot 1."
        ],
        [
          "など menutup daftar terbuka di slot terakhir sebelum があります.",
          "など closes the open-ended list in the final slot before があります."
        ],
        [
          "お皿[さら] menjadi contoh kedua di slot ketiga setelah や.",
          "お皿[さら] is the second example in slot 3 after や."
        ]
      ]
    },
    {
      "id": "U06-MR-Q9",
      "objectiveId": "G036",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ① guna menandai halaman sebagai lokasi keberadaan anjing.",
        "Choose the right particle for blank ① to mark the yard as where the dog is located."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "に",
        "で",
        "を",
        "へ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 家[いえ]の庭[にわ]に menandai tempat keberadaan dengan います.",
          "Correct. 家[いえ]の庭[にわ]に marks the location of existence with います."
        ],
        [
          "で dipakai untuk lokasi tindakan, bukan lokasi keberadaan statis.",
          "で marks where an activity occurs, not static existence."
        ],
        [
          "を menandai objek langsung kata kerja, bukan tempat.",
          "を marks a direct object, not a location."
        ],
        [
          "へ menandai arah perjalanan, bukan keberadaan di halaman.",
          "へ marks direction of movement, not being in the yard."
        ]
      ]
    },
    {
      "id": "U06-MR-Q10",
      "objectiveId": "G034",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih verba yang tepat untuk bagian ② karena yang berada di halaman adalah seekor anjing (犬[いぬ]).",
        "Choose the right verb for blank ② because the one in the yard is a dog (犬[いぬ])."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "あります",
        "います",
        "です",
        "します"
      ],
      "answer": 1,
      "feedback": [
        [
          "あります dipakai untuk benda mati, bukan hewan seperti 犬[いぬ].",
          "あります is for inanimate things, not animals like 犬[いぬ]."
        ],
        [
          "Tepat. 犬[いぬ] adalah makhluk hidup sehingga memakai います.",
          "Correct. 犬[いぬ] is a living being, so it takes います."
        ],
        [
          "です tidak membentuk kalimat keberadaan lokasi に〜が.",
          "です does not complete the location-existence pattern に〜が."
        ],
        [
          "します berarti melakukan sesuatu, bukan menyatakan keberadaan.",
          "します means to do something, not to exist."
        ]
      ]
    },
    {
      "id": "U06-MR-Q11",
      "objectiveId": "G038",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ③ agar cocok dengan など sebagai daftar contoh terbuka.",
        "Choose the right particle for blank ③ to pair with など as an open-ended list of examples."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "と",
        "の",
        "や",
        "か"
      ],
      "answer": 2,
      "feedback": [
        [
          "と menandai daftar lengkap sehingga tidak dipasangkan dengan など.",
          "と marks an exhaustive list and does not pair naturally with など."
        ],
        [
          "の menghubungkan kepemilikan/keterangan nomina, bukan daftar contoh.",
          "の links noun modification or possession, not a list of examples."
        ],
        [
          "Tepat. テーブルやテレビなど memberi contoh sebagian isi kamar.",
          "Correct. テーブルやテレビなど gives partial examples of items in the room."
        ],
        [
          "か berarti “atau”, bukan daftar contoh benda yang sama-sama ada.",
          "か means “or,” not examples of items present together."
        ]
      ]
    },
    {
      "id": "U06-MR-Q12",
      "objectiveId": "G039",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih jumlah orang yang tepat untuk bagian ④ karena 両親[りょうしん] berarti kedua orang tua.",
        "Choose the right people count for blank ④ because 両親[りょうしん] means both parents."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "一人[ひとり]",
        "二人[ふたり]",
        "三人[さんにん]",
        "何人[なんにん]"
      ],
      "answer": 1,
      "feedback": [
        [
          "一人[ひとり] berarti satu orang, tidak cocok dengan 両親[りょうしん] (kedua orang tua).",
          "一人[ひとり] means one person, which does not match 両親[りょうしん] (both parents)."
        ],
        [
          "Tepat. 二人[ふたり] cocok dengan 両親[りょうしん] yang berjumlah dua orang.",
          "Correct. 二人[ふたり] matches 両親[りょうしん], which is two people."
        ],
        [
          "三人[さんにん] berarti tiga orang, melebihi jumlah 両親[りょうしん].",
          "三人[さんにん] means three people, more than 両親[りょうしん]."
        ],
        [
          "何人[なんにん] adalah kata tanya, padahal kalimat ini berupa pernyataan.",
          "何人[なんにん] is a question word, whereas this sentence is a statement."
        ]
      ]
    },
    {
      "id": "U06-MR-Q13",
      "objectiveId": "G035",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk menyatakan secara sopan bahwa kamu memiliki kamera.",
        "Complete the sentence to say politely that you have a camera."
      ],
      "stem": "",
      "explanation": [
        "Kamera adalah benda mati, jadi pasangkan カメラ dengan があります: カメラがあります.",
        "A camera is an inanimate object, so pair カメラ with があります: カメラがあります."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "わたしは",
            "after": "。"
          }
        ],
        "cues": [
          [
            "punya kamera (カメラ) · benda mati · sopan",
            "have a camera (カメラ) · inanimate object · polite"
          ]
        ],
        "accepted": [
          [
            "カメラがあります"
          ]
        ],
        "sample": "わたしはカメラがあります。",
        "traps": [
          {
            "patterns": [
              "カメラがいます"
            ],
            "feedback": [
              "カメラ adalah benda mati, jadi pakai あります bukan います: カメラがあります.",
              "カメラ is an inanimate object, so use あります instead of います: カメラがあります."
            ]
          },
          {
            "patterns": [
              "カメラをあります"
            ],
            "feedback": [
              "Gunakan partikel が sebelum あります, bukan を: カメラがあります.",
              "Use the particle が before あります, not を: カメラがあります."
            ]
          }
        ]
      }
    },
    {
      "id": "U06-MR-Q14",
      "objectiveId": "G037",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Seseorang menanyakan letak toko buku. Jawab bahwa di depan stasiun ada toko buku.",
        "Someone asks where the bookstore is. Reply that there is a bookstore in front of the station."
      ],
      "stem": "",
      "explanation": [
        "Gunakan pola tempat に + bangunan があります: 駅[えき]の前[まえ]に本屋[ほんや]があります.",
        "Use the pattern place に + building があります: 駅[えき]の前[まえ]に本屋[ほんや]があります."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "すみません、本屋[ほんや]はどこにありますか。"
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
            "di depan stasiun (駅[えき]の前[まえ]) ada toko buku (本屋[ほんや])",
            "in front of the station (駅[えき]の前[まえ]) there is a bookstore (本屋[ほんや])"
          ]
        ],
        "accepted": [
          [
            "駅[えき]の前[まえ]に本屋[ほんや]があります"
          ],
          [
            "えきのまえにほんやがあります"
          ],
          [
            "駅[えき]の前[まえ]にあります"
          ],
          [
            "えきのまえにあります"
          ]
        ],
        "sample": "駅[えき]の前[まえ]に本屋[ほんや]があります。",
        "traps": [
          {
            "patterns": [
              "駅[えき]の前[まえ]で本屋[ほんや]があります",
              "えきのまえでほんやがあります",
              "駅[えき]の前[まえ]であります",
              "えきのまえであります"
            ],
            "feedback": [
              "Lokasi keberadaan dengan あります memakai に, bukan で: 駅[えき]の前[まえ]に本屋[ほんや]があります.",
              "Location of existence with あります takes に, not で: 駅[えき]の前[まえ]に本屋[ほんや]があります."
            ]
          },
          {
            "patterns": [
              "駅[えき]の前[まえ]に本屋[ほんや]がいます",
              "えきのまえにほんやがいます"
            ],
            "feedback": [
              "Toko buku adalah bangunan (benda mati), jadi pakai あります bukan います: 駅[えき]の前[まえ]に本屋[ほんや]があります.",
              "A bookstore is a building (inanimate), so use あります instead of います: 駅[えき]の前[まえ]に本屋[ほんや]があります."
            ]
          }
        ]
      }
    },
    {
      "id": "U06-MR-Q15",
      "objectiveId": "G039",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya ada berapa mahasiswa asing di kelasmu. Jawab secara sopan bahwa ada empat orang.",
        "Your friend asks how many international students are in your class. Reply politely that there are four people."
      ],
      "stem": "",
      "explanation": [
        "Empat orang dibaca 四人[よにん], diikuti います untuk orang: 四人[よにん]います.",
        "Four people is read 四人[よにん], followed by います for people: 四人[よにん]います."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "クラスに留学生[りゅうがくせい]は何人[なんにん]いますか。"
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
            "ada empat orang (四人[よにん]) · sopan",
            "there are four people (四人[よにん]) · polite"
          ]
        ],
        "accepted": [
          [
            "四人[よにん]います"
          ],
          [
            "よにんいます"
          ],
          [
            "留学生[りゅうがくせい]が四人[よにん]います"
          ],
          [
            "りゅうがくせいがよにんいます"
          ]
        ],
        "sample": "四人[よにん]います。",
        "traps": [
          {
            "patterns": [
              "よんにんいます",
              "しにんいます"
            ],
            "feedback": [
              "Empat orang dibaca よにん, bukan よんにん atau しにん: 四人[よにん]います.",
              "Four people is read よにん, not よんにん or しにん: 四人[よにん]います."
            ]
          },
          {
            "patterns": [
              "四人[よにん]あります",
              "よにんあります"
            ],
            "feedback": [
              "Orang memakai います, bukan あります: 四人[よにん]います.",
              "People take います rather than あります: 四人[よにん]います."
            ]
          }
        ]
      }
    }
  ]
};
