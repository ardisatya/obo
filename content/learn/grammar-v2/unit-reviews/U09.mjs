const passage = {
  "id": "N5-U09-P1",
  "title": [
    "Belanja di toko alat tulis",
    "Shopping at a stationery store"
  ],
  "segments": [
    "きょう、わたしは駅[えき]の近[ちか]くの店[みせ]で買[か]い物[もの]をします。赤[あか]いノートと青[あお]いノートがあります。青[あお]いノートは赤[あか]いノート",
    {
      "blank": 1
    },
    "安[やす]いです。だから、青[あお]いノート",
    {
      "blank": 2
    },
    "好[す]きです。店員[てんいん]に「すみません、この鉛筆[えんぴつ]は",
    {
      "blank": 3
    },
    "ですか」と聞[き]きます。「百円[ひゃくえん]です」と店員[てんいん]が言[い]います。わたしは「じゃあ、鉛筆[えんぴつ]を",
    {
      "blank": 4
    },
    "ください」と言[い]います。"
  ]
};

export default {
  "id": "U09-MR",
  "unitId": "U09",
  "title": [
    "Mini-review Unit 09 · Belanja dan jumlah",
    "Unit 09 Mini-review · Shopping and quantities"
  ],
  "questions": [
    {
      "id": "U09-MR-Q1",
      "objectiveId": "G054",
      "skill": "context",
      "prompt": [
        "Kamu ingin menanyakan harga sebuah kemeja kepada petugas toko. Pilih kata tanya yang tepat.",
        "You want to ask a store clerk the price of a shirt. Choose the right question word."
      ],
      "stem": "A：すみません、このシャツは＿＿ですか。\nB：千五百円[せんごひゃくえん]です。",
      "options": [
        "いくつ",
        "いくら",
        "何枚[なんまい]",
        "どれ"
      ],
      "answer": 1,
      "feedback": [
        [
          "いくつ menanyakan jumlah buah benda, bukan harga dalam yen.",
          "いくつ asks for item quantity, not a price in yen."
        ],
        [
          "Tepat. いくら menanyakan harga dan cocok dengan jawaban 千五百円[せんごひゃくえん]です.",
          "Correct. いくら asks the price and pairs with 千五百円[せんごひゃくえん]です."
        ],
        [
          "何枚[なんまい] menanyakan jumlah lembaran/helai, bukan nominal harga.",
          "何枚[なんまい] asks how many flat items, not the price."
        ],
        [
          "どれ menanyakan pilihan benda (“yang mana”), bukan harga.",
          "どれ asks “which one,” not how much it costs."
        ]
      ]
    },
    {
      "id": "U09-MR-Q2",
      "objectiveId": "G055",
      "skill": "context",
      "prompt": [
        "Kamu menunjuk kue pada baki tepat di dekatmu dan ingin membeli dua buah. Pilih ucapan yang paling tepat.",
        "You point to pastries on a tray right near you and want to buy two. Choose the best request."
      ],
      "stem": "A：いらっしゃいませ。\nB：すみません、＿＿ください。",
      "options": [
        "これを二[に]",
        "この二[ふた]つを",
        "これを二[ふた]つ",
        "これ二[ふた]つを"
      ],
      "answer": 2,
      "feedback": [
        [
          "Angka polos 二[に] tidak dipakai tanpa pencacah; gunakan 二[ふた]つ.",
          "The bare number 二[に] is not used without a counter; use 二[ふた]つ."
        ],
        [
          "この harus diikuti nomina langsung, bukan angka jumlah 二[ふた]つ.",
          "この must directly precede a noun, not the counter 二[ふた]つ."
        ],
        [
          "Tepat. これを二[ふた]つください menunjuk benda di dekatmu sekaligus menyebutkan jumlah dua buah.",
          "Correct. これを二[ふた]つください points to the nearby item and specifies two pieces."
        ],
        [
          "Partikel を harus diletakkan setelah これ, bukan setelah 二[ふた]つ.",
          "The particle を belongs after これ, not after 二[ふた]つ."
        ]
      ]
    },
    {
      "id": "U09-MR-Q3",
      "objectiveId": "G056",
      "skill": "form",
      "prompt": [
        "Kamu ingin membeli tiga lembar prangko di kantor pos. Pilih pencacah yang sesuai.",
        "You want to buy three postage stamps at the post office. Choose the right counter."
      ],
      "stem": "A：切手[きって]は何枚[なんまい]ですか。\nB：＿＿ください。",
      "options": [
        "三枚[さんまい]",
        "三本[さんぼん]",
        "三個[さんこ]",
        "三人[さんにん]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 切手[きって] berbentuk pipih/lembaran sehingga dihitung dengan 三枚[さんまい].",
          "Correct. Stamps (切手[きって]) are flat and thin, so they take 三枚[さんまい]."
        ],
        [
          "本[ほん] dipakai untuk benda panjang seperti pena atau payung, bukan prangko.",
          "本[ほん] is for long items like pens or umbrellas, not stamps."
        ],
        [
          "個[こ] dipakai untuk benda kecil padat, bukan lembaran pipih.",
          "個[こ] is for small compact items, not thin flat sheets."
        ],
        [
          "人[にん] adalah pencacah untuk menghitung orang, bukan prangko.",
          "人[にん] counts people, not stamps."
        ]
      ]
    },
    {
      "id": "U09-MR-Q4",
      "objectiveId": "G058",
      "skill": "form",
      "prompt": [
        "Kamu ingin membeli empat buah jeruk mandarin satuan di toko buah. Pilih bentuk jumlah yang tepat.",
        "You want to buy four loose mandarins at a fruit shop. Choose the right counter form."
      ],
      "stem": "A：みかんを＿＿ください。\nB：はい、ありがとうございます。",
      "options": [
        "四枚[よんまい]",
        "四本[よんほん]",
        "四個[よんこ]",
        "四人[よにん]"
      ],
      "answer": 2,
      "feedback": [
        [
          "枚[まい] khusus untuk benda tipis dan pipih, bukan buah bulat seperti みかん.",
          "枚[まい] is for flat thin objects, not round fruit like みかん."
        ],
        [
          "本[ほん] khusus untuk benda panjang dan silindris, bukan みかん.",
          "本[ほん] is for long cylindrical objects, not みかん."
        ],
        [
          "Tepat. みかん berbentuk bulat kecil sehingga dihitung dengan 四個[よんこ].",
          "Correct. みかん are small round items, so they are counted with 四個[よんこ]."
        ],
        [
          "人[にん] adalah pencacah untuk orang, bukan buah.",
          "人[にん] is the counter for people, not fruit."
        ]
      ]
    },
    {
      "id": "U09-MR-Q5",
      "objectiveId": "G059",
      "skill": "nuance",
      "prompt": [
        "Temanmu bertanya apakah kamu lebih menyukai kopi atau teh. Pilih pola yang tepat untuk menyatakan bahwa kamu lebih suka teh.",
        "Your friend asks whether you prefer coffee or tea. Choose the right pattern to say you like tea better."
      ],
      "stem": "A：コーヒーとお茶[ちゃ]、どちらが好[す]きですか。\nB：お茶[ちゃ]＿＿好[す]きです。",
      "options": [
        "より",
        "のほうが",
        "のほうは",
        "ほうが"
      ],
      "answer": 1,
      "feedback": [
        [
          "お茶[ちゃ]より berarti “daripada teh”, membalik maknanya seolah teh bukan yang lebih disukai.",
          "お茶[ちゃ]より means “than tea,” reversing the meaning so tea is not preferred."
        ],
        [
          "Tepat. お茶[ちゃ]のほうが好[す]きです menyatakan bahwa teh adalah pilihan yang lebih disukai.",
          "Correct. お茶[ちゃ]のほうが好[す]きです states that tea is the preferred choice."
        ],
        [
          "Pola preferensi dari dua pilihan memakai が (のほうが), bukan は.",
          "The two-choice preference pattern uses が (のほうが), not は."
        ],
        [
          "Setelah nomina お茶[ちゃ], wajib ada partikel の sebelum ほうが.",
          "After the noun お茶[ちゃ], you must include の before ほうが."
        ]
      ]
    },
    {
      "id": "U09-MR-Q6",
      "objectiveId": "G055",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menunjuk barang di dekat penjual dan meminta tiga buah.",
        "Arrange the four pieces to point to an item near the clerk and ask for three."
      ],
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "d",
        "a",
        "b"
      ],
      "options": [
        "三[みっ]つ",
        "ください",
        "それ",
        "を"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya すみません、それを三[みっ]つください。",
          "Correct. The order is すみません、それを三[みっ]つください。"
        ],
        [
          "ください menutup permintaan sopan di slot terakhir.",
          "ください closes the polite request in the final slot."
        ],
        [
          "それ menempati slot pertama untuk menunjuk benda di dekat lawan bicara.",
          "それ goes in slot 1 to point to the object near the listener."
        ],
        [
          "を menandai objek それ di slot kedua sebelum 三[みっ]つ.",
          "を marks それ as the object in slot 2 before 三[みっ]つ."
        ]
      ]
    },
    {
      "id": "U09-MR-Q7",
      "objectiveId": "G056",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk meminta dua helai kemeja ini.",
        "Arrange the four pieces to ask for two of these shirts."
      ],
      "stem": "",
      "starOrder": {
        "before": "すみません、この",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "d",
        "a",
        "b"
      ],
      "options": [
        "二枚[にまい]",
        "ください",
        "シャツ",
        "を"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya すみません、このシャツを二枚[にまい]ください。",
          "Correct. The order is すみません、このシャツを二枚[にまい]ください。"
        ],
        [
          "ください menutup kalimat permintaan di slot terakhir.",
          "ください closes the request in the final slot."
        ],
        [
          "シャツ langsung mengikuti この di slot pertama.",
          "シャツ directly follows この in slot 1."
        ],
        [
          "を menandai objek シャツ di slot kedua sebelum 二枚[にまい].",
          "を marks シャツ as the object in slot 2 before 二枚[にまい]."
        ]
      ]
    },
    {
      "id": "U09-MR-Q8",
      "objectiveId": "G060",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk membandingkan bahwa tas ini lebih besar daripada tas itu.",
        "Arrange the four pieces to compare that this bag is bigger than that bag."
      ],
      "stem": "",
      "starOrder": {
        "before": "このかばんは",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        "a",
        "b",
        "d",
        "c"
      ],
      "options": [
        "あのかばん",
        "より",
        "です",
        "大[おお]きい"
      ],
      "answer": 1,
      "feedback": [
        [
          "あのかばん menempati slot pertama sebagai patokan perbandingan.",
          "あのかばん goes in slot 1 as the comparison baseline."
        ],
        [
          "Tepat. Urutannya このかばんはあのかばんより大[おお]きいです。",
          "Correct. The order is このかばんはあのかばんより大[おお]きいです。"
        ],
        [
          "です menutup kalimat sopan di slot terakhir.",
          "です closes the polite sentence in the final slot."
        ],
        [
          "大[おお]きい menyatakan sifat perbandingan di slot ketiga sebelum です.",
          "大[おお]きい states the compared quality in slot 3 before です."
        ]
      ]
    },
    {
      "id": "U09-MR-Q9",
      "objectiveId": "G060",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel perbandingan yang tepat untuk bagian ① guna membandingkan buku biru dengan buku merah.",
        "Choose the right comparison particle for blank ① to compare the blue notebook against the red one."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "より",
        "のほうが",
        "から",
        "まで"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 赤[あか]いノートより menandai buku merah sebagai patokan perbandingan (“daripada buku merah”).",
          "Correct. 赤[あか]いノートより marks the red notebook as the baseline (“than the red notebook”)."
        ],
        [
          "のほうが menandai sisi yang lebih murah, bukan patokan setelah subjek 青[あお]いノートは.",
          "のほうが marks the cheaper item, not the baseline after the topic 青[あお]いノートは."
        ],
        [
          "から menandai titik awal waktu/tempat, bukan patokan perbandingan.",
          "から marks a starting point in time or space, not a comparison baseline."
        ],
        [
          "まで menandai batas akhir, bukan perbandingan harga.",
          "まで marks an endpoint, not a price comparison."
        ]
      ]
    },
    {
      "id": "U09-MR-Q10",
      "objectiveId": "G059",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih bentuk perbandingan yang tepat untuk bagian ② guna menyatakan bahwa pembicara lebih menyukai buku biru.",
        "Choose the right comparison form for blank ② to state that the speaker likes the blue notebook better."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "より",
        "のほうが",
        "のほうに",
        "から"
      ],
      "answer": 1,
      "feedback": [
        [
          "より akan berarti “daripada buku biru”, berlawanan dengan alasan だから (“karena itu”).",
          "より would mean “than the blue notebook,” contradicting だから (“therefore”)."
        ],
        [
          "Tepat. 青[あお]いノートのほうが好[す]きです menyatakan pilihan yang lebih disukai dari keduanya.",
          "Correct. 青[あお]いノートのほうが好[す]きです states the preferred choice between the two."
        ],
        [
          "Pola preferensi dengan 好[す]きです memakai が, bukan に.",
          "The preference pattern with 好[す]きです uses が, not に."
        ],
        [
          "から tidak membentuk pola preferensi “lebih suka”.",
          "から does not form the “like better” preference pattern."
        ]
      ]
    },
    {
      "id": "U09-MR-Q11",
      "objectiveId": "G054",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata tanya yang tepat untuk bagian ③ karena petugas menjawab dengan harga 百円[ひゃくえん]です.",
        "Choose the right question word for blank ③ because the clerk answers with the price 百円[ひゃくえん]です."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "いくつ",
        "何本[なんぼん]",
        "いくら",
        "どれ"
      ],
      "answer": 2,
      "feedback": [
        [
          "いくつ menanyakan jumlah buah, bukan harga seratus yen.",
          "いくつ asks for a count of items, not a price of 100 yen."
        ],
        [
          "何本[なんぼん] menanyakan jumlah batang pensil, bukan harganya.",
          "何本[なんぼん] asks how many pencils, not their price."
        ],
        [
          "Tepat. いくらですか menanyakan harga dan langsung terjawab oleh 百円[ひゃくえん]です.",
          "Correct. いくらですか asks the price and matches 百円[ひゃくえん]です."
        ],
        [
          "どれ menanyakan “yang mana”, bukan harga.",
          "どれ asks “which one,” not the price."
        ]
      ]
    },
    {
      "id": "U09-MR-Q12",
      "objectiveId": "G057",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih jumlah dengan pencacah yang tepat untuk bagian ④ saat membeli dua batang pensil (鉛筆[えんぴつ]).",
        "Choose the right counted quantity for blank ④ when buying two pencils (鉛筆[えんぴつ])."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "二枚[にまい]",
        "二本[にほん]",
        "二個[にこ]",
        "二人[ふたり]"
      ],
      "answer": 1,
      "feedback": [
        [
          "枚[まい] untuk benda pipih seperti kertas, bukan pensil.",
          "枚[まい] is for flat items like paper, not pencils."
        ],
        [
          "Tepat. Pensil berbentuk panjang dan ramping sehingga dihitung memakai 二本[にほん].",
          "Correct. Pencils are long and slender, so they take 二本[にほん]."
        ],
        [
          "個[こ] untuk benda kecil padat, bukan pensil yang panjang.",
          "個[こ] is for small compact objects, not long pencils."
        ],
        [
          "二人[ふたり] khusus untuk menghitung dua orang.",
          "二人[ふたり] is exclusively for counting two people."
        ]
      ]
    },
    {
      "id": "U09-MR-Q13",
      "objectiveId": "G057",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Penjual menanyakan berapa buah payung yang kamu inginkan. Minta dua payung dengan pencacah benda panjang.",
        "The clerk asks how many umbrellas you want. Ask for two umbrellas using the long-object counter."
      ],
      "stem": "",
      "explanation": [
        "Payung dihitung dengan 本[ほん]: 二本[にほん]ください (atau 二本[にほん]です).",
        "Umbrellas are counted with 本[ほん]: 二本[にほん]ください (or 二本[にほん]です)."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "傘[かさ]は何本[なんぼん]ですか。"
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
            "dua buah (二[に] + pencacah benda panjang) · sopan",
            "two items (二[に] + long-object counter) · polite"
          ]
        ],
        "accepted": [
          [
            "二本[にほん]ください"
          ],
          [
            "にほんください"
          ],
          [
            "二本[にほん]です"
          ],
          [
            "にほんです"
          ]
        ],
        "sample": "二本[にほん]ください。",
        "traps": [
          {
            "patterns": [
              "二枚[にまい]ください",
              "二個[にこ]ください",
              "二枚[にまい]です",
              "二個[にこ]です"
            ],
            "feedback": [
              "Payung berbentuk panjang sehingga memakai pencacah 本[ほん]: 二本[にほん]ください.",
              "Umbrellas are long objects, so use the counter 本[ほん]: 二本[にほん]ください."
            ]
          },
          {
            "patterns": [
              "二[に]ください",
              "二[ふた]つください",
              "二[に]です"
            ],
            "feedback": [
              "Karena pertanyaan memakai 何本[なんぼん], jawab dengan pencacah 本[ほん]: 二本[にほん]ください.",
              "Because the question asks 何本[なんぼん], answer with 本[ほん]: 二本[にほん]ください."
            ]
          }
        ]
      }
    },
    {
      "id": "U09-MR-Q14",
      "objectiveId": "G058",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut untuk mengatakan bahwa kamu membeli tiga buah tomat di supermarket.",
        "Complete this sentence to say that you buy three tomatoes at the supermarket."
      ],
      "stem": "",
      "explanation": [
        "Tomat berbentuk bulat kecil sehingga dihitung dengan 個[こ]: 三個[さんこ].",
        "Tomatoes are small round items, so count them with 個[こ]: 三個[さんこ]."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "スーパーでトマトを",
            "after": "買[か]います。"
          }
        ],
        "cues": [
          [
            "tiga buah (三[さん] + pencacah benda kecil)",
            "three pieces (三[さん] + small-object counter)"
          ]
        ],
        "accepted": [
          [
            "三個[さんこ]"
          ],
          [
            "さんこ"
          ]
        ],
        "sample": "スーパーでトマトを三個[さんこ]買[か]います。",
        "traps": [
          {
            "patterns": [
              "三本[さんぼん]",
              "三枚[さんまい]",
              "さんぼん",
              "さんまい"
            ],
            "feedback": [
              "Tomat bukan benda panjang atau tipis; gunakan pencacah benda kecil 個[こ]: 三個[さんこ].",
              "Tomatoes are neither long nor flat; use the small-object counter 個[こ]: 三個[さんこ]."
            ]
          },
          {
            "patterns": [
              "三[さん]",
              "さん"
            ],
            "feedback": [
              "Tambahkan pencacah 個[こ] setelah angka tiga: 三個[さんこ].",
              "Add the counter 個[こ] after three: 三個[さんこ]."
            ]
          }
        ]
      }
    },
    {
      "id": "U09-MR-Q15",
      "objectiveId": "G060",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Penjual menyebut harga dua topi: merah 2.000 yen dan putih 1.000 yen. Nyatakan bahwa topi putih lebih murah daripada topi merah.",
        "The clerk states two hat prices: red is 2,000 yen and white is 1,000 yen. State that the white hat is cheaper than the red one."
      ],
      "stem": "",
      "explanation": [
        "Tandai patokan 赤[あか]い帽子[ぼうし] dengan より lalu ikuti 安[やす]いです: 赤[あか]い帽子[ぼうし]より安[やす]いです.",
        "Mark the baseline 赤[あか]い帽子[ぼうし] with より followed by 安[やす]いです: 赤[あか]い帽子[ぼうし]より安[やす]いです."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "赤[あか]い帽子[ぼうし]は二千円[にせんえん]、白[しろ]い帽子[ぼうし]は千円[せんえん]です。"
          }
        ],
        "template": [
          {
            "before": "白[しろ]い帽子[ぼうし]は",
            "after": "。"
          }
        ],
        "cues": [
          [
            "lebih murah (安[やす]い) daripada topi merah (赤[あか]い帽子[ぼうし])",
            "cheaper (安[やす]い) than the red hat (赤[あか]い帽子[ぼうし])"
          ]
        ],
        "accepted": [
          [
            "赤[あか]い帽子[ぼうし]より安[やす]いです"
          ],
          [
            "あかいぼうしよりやすいです"
          ]
        ],
        "sample": "白[しろ]い帽子[ぼうし]は赤[あか]い帽子[ぼうし]より安[やす]いです。",
        "traps": [
          {
            "patterns": [
              "赤[あか]い帽子[ぼうし]のほうが安[やす]いです",
              "あかいぼうしのほうがやすいです"
            ],
            "feedback": [
              "Topi merah (2.000 yen) lebih mahal daripada topi putih (1.000 yen). Gunakan より pada patokan: 赤[あか]い帽子[ぼうし]より安[やす]いです.",
              "The red hat (2,000 yen) is more expensive than the white hat (1,000 yen). Use より on the baseline: 赤[あか]い帽子[ぼうし]より安[やす]いです."
            ]
          },
          {
            "patterns": [
              "赤[あか]い帽子[ぼうし]より高[たか]いです",
              "あかいぼうしよりたかいです"
            ],
            "feedback": [
              "1.000 yen lebih murah daripada 2.000 yen, jadi gunakan 安[やす]いです: 赤[あか]い帽子[ぼうし]より安[やす]いです.",
              "1,000 yen is cheaper than 2,000 yen, so use 安[やす]いです: 赤[あか]い帽子[ぼうし]より安[やす]いです."
            ]
          }
        ]
      }
    }
  ]
};
