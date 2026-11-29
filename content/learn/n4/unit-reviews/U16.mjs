const passage = {
  "id": "N4-U16-P1",
  "title": [
    "Persiapan piknik akhir pekan",
    "Planning a weekend picnic"
  ],
  "segments": [
    "昨日[きのう]、友達[ともだち]のサキさんは週末[しゅうまつ]に公園[こうえん]へ行[い]こう",
    {
      "blank": 1
    },
    "。天気[てんき]が少[すこ]し心配[しんぱい]ですが、午後[ごご]には晴[は]れる",
    {
      "blank": 2
    },
    "。公園[こうえん]の近[ちか]くに「みどり」",
    {
      "blank": 3
    },
    "パン屋[や]さんがあるそうです。日曜日[にちようび]に開[あ]いている",
    {
      "blank": 4
    },
    "、今[いま]から電話[でんわ]で聞[き]いてみます。"
  ]
};

export default {
  "id": "U16-MR",
  "unitId": "U16",
  "title": [
    "Mini-review Unit 16 · Pendapat dan informasi",
    "Unit 16 Mini-review · Opinions and information"
  ],
  "questions": [
    {
      "id": "U16-MR-Q1",
      "objectiveId": "G106",
      "skill": "form",
      "prompt": [
        "Pilih bentuk biasa yang tepat untuk menyampaikan pendapat pribadi.",
        "Choose the right plain form to express a personal opinion."
      ],
      "stem": "日本語[にほんご]の漢字[かんじ]は少[すこ]し＿＿と思[おも]います。",
      "options": [
        "複雑[ふくざつ]だ",
        "複雑[ふくざつ]",
        "複雑[ふくざつ]です",
        "複雑[ふくざつ]な"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kata sifat な memerlukan だ sebelum と思[おも]います.",
          "Correct. な-adjectives require だ before と思[おも]います."
        ],
        [
          "Jangan hilangkan だ untuk kata sifat な sebelum と思[おも]います.",
          "Do not drop だ for a な-adjective before と思[おも]います."
        ],
        [
          "Gunakan bentuk biasa だ bukan です sebelum と思[おも]います.",
          "Use plain だ instead of です before と思[おも]います."
        ],
        [
          "な dipakai sebelum nomina, bukan sebelum と思[おも]います.",
          "な is used before nouns, not before と思[おも]います."
        ]
      ]
    },
    {
      "id": "U16-MR-Q2",
      "objectiveId": "G107",
      "skill": "context",
      "prompt": [
        "Pilih bentuk yang tepat untuk mengutip salam perpisahan secara langsung.",
        "Choose the right form to quote a farewell greeting directly."
      ],
      "stem": "別[わか]れるとき、「また来週[らいしゅう]」＿＿。",
      "options": [
        "と言[い]いました",
        "と思[おも]いました",
        "と言[い]われました",
        "というのです"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kutipan langsung memakai 「…」と言[い]いました.",
          "Correct. Direct speech uses 「…」と言[い]いました."
        ],
        [
          "と思[おも]いました berarti hanya berpikir di dalam hati.",
          "と思[おも]いました means only thinking silently."
        ],
        [
          "と言[い]われました adalah pasif (dikatakan kepada pembicara).",
          "と言[い]われました is passive (was told)."
        ],
        [
          "というのです bukan bentuk mengutip ucapan saat berpisah.",
          "というのです does not quote someone saying goodbye."
        ]
      ]
    },
    {
      "id": "U16-MR-Q3",
      "objectiveId": "G109",
      "skill": "form",
      "prompt": [
        "Pilih bentuk yang tepat untuk menyematkan pertanyaan ya/tidak dengan kata sifat な.",
        "Choose the right form to embed a yes/no question with a な-adjective."
      ],
      "stem": "明日[あした]、彼[かれ]が＿＿分[わ]かりません。",
      "options": [
        "暇[ひま]かどうか",
        "暇[ひま]だかどうか",
        "暇[ひま]なかどうか",
        "暇[ひま]ですかどうか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kata sifat な membuang だ sebelum かどうか: 暇[ひま]かどうか.",
          "Correct. な-adjectives drop だ before かどうか: 暇[ひま]かどうか."
        ],
        [
          "だ harus dibuang sebelum かどうか.",
          "だ must be dropped before かどうか."
        ],
        [
          "Jangan memakai な sebelum かどうか.",
          "Do not use な before かどうか."
        ],
        [
          "Bentuk sopan です tidak masuk di depan かどうか.",
          "Polite です does not precede かどうか."
        ]
      ]
    },
    {
      "id": "U16-MR-Q4",
      "objectiveId": "G110",
      "skill": "form",
      "prompt": [
        "Pilih bentuk pertanyaan sisipan yang tepat ketika sudah ada kata tanya 誰[だれ].",
        "Choose the right embedded question when a question word 誰[だれ] is present."
      ],
      "stem": "この傘[かさ]は誰[だれ]の＿＿知[し]っていますか。",
      "options": [
        "か",
        "だか",
        "かどうか",
        "ですか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Setelah kata tanya + nomina/の, buang だ dan pakai か: 誰[だれ]のか.",
          "Correct. After a question word + の, drop だ and use か: 誰[だれ]のか."
        ],
        [
          "だ dibuang sebelum か dalam pertanyaan sisipan.",
          "だ is dropped before か in embedded questions."
        ],
        [
          "Jangan memakai かどうか ketika sudah ada kata tanya 誰[だれ].",
          "Do not use かどうか when question word 誰[だれ] is present."
        ],
        [
          "Jangan memakai bentuk sopan です di dalam klausa sisipan.",
          "Do not use polite です inside an embedded clause."
        ]
      ]
    },
    {
      "id": "U16-MR-Q5",
      "objectiveId": "G112",
      "skill": "meaning",
      "prompt": [
        "Pilih pola yang tepat untuk mengemas suatu fakta sebagai objek 知[し]りませんでした.",
        "Choose the right pattern to package a fact as the object of 知[し]りませんでした."
      ],
      "stem": "彼[かれ]が来月[らいげつ]引[ひ]っ越[こ]す＿＿を今[いま]知[し]りました。",
      "options": [
        "ということ",
        "かどうか",
        "と言[い]っていた",
        "と思[おも]う"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. ということ mengubah klausa fakta menjadi frasa nomina sebelum を知[し]りました.",
          "Correct. ということ turns the fact clause into a noun phrase before を知[し]りました."
        ],
        [
          "かどうか berarti “apakah atau tidak”, bukan fakta yang sudah pasti.",
          "かどうか means “whether or not,” not an established fact."
        ],
        [
          "と言[い]っていた tidak diikuti langsung oleh partikel を.",
          "と言[い]っていた cannot be followed directly by を."
        ],
        [
          "と思[おも]う tidak langsung diikuti を知[し]りました.",
          "と思[おも]う cannot directly take を知[し]りました."
        ]
      ]
    },
    {
      "id": "U16-MR-Q6",
      "objectiveId": "G108",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk meneruskan ucapan teman bahwa ramen di sana enak.",
        "Arrange the four pieces to pass on your friend’s remark that the ramen there is tasty."
      ],
      "stem": "",
      "starOrder": {
        "before": "友達[ともだち]は",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "おいしい",
        "と言[い]って",
        "あの店[みせ]のラーメンは",
        "いました"
      ],
      "correctOrder": [
        "c",
        "a",
        "b",
        "d"
      ],
      "answer": 1,
      "feedback": [
        [
          "おいしい adalah predikat biasa di slot kedua.",
          "おいしい is the plain predicate in slot 2."
        ],
        [
          "Tepat. Urutannya 友達[ともだち]はあの店[みせ]のラーメンはおいしいと言[い]っていました。",
          "Correct. The order is 友達[ともだち]はあの店[みせ]のラーメンはおいしいと言[い]っていました。"
        ],
        [
          "あの店[みせ]のラーメンは membuka topik yang dikutip di slot pertama.",
          "あの店[みせ]のラーメンは opens the quoted topic in slot 1."
        ],
        [
          "いました menutup laporan ucapan lampau di slot terakhir.",
          "いました closes the reported speech in the final slot."
        ]
      ]
    },
    {
      "id": "U16-MR-Q7",
      "objectiveId": "G110",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menanyakan berapa lama perjalanan ke bandara.",
        "Arrange the four pieces to ask how long it takes to reach the airport."
      ],
      "stem": "",
      "starOrder": {
        "before": "空港[くうこう]まで",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "かかるか",
        "調[しら]べておきます",
        "どのくらい",
        "時間[じかん]が"
      ],
      "correctOrder": [
        "c",
        "d",
        "a",
        "b"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 空港[くうこう]までどのくらい時間[じかん]がかかるか調[しら]べておきます。",
          "Correct. The order is 空港[くうこう]までどのくらい時間[じかん]がかかるか調[しら]べておきます。"
        ],
        [
          "調[しら]べておきます menutup klausa utama di slot terakhir.",
          "調[しら]べておきます closes the main clause in the final slot."
        ],
        [
          "どのくらい adalah kata tanya durasi di slot pertama.",
          "どのくらい is the duration question word in slot 1."
        ],
        [
          "時間[じかん]が adalah subjek pertanyaan sisipan di slot kedua.",
          "時間[じかん]が is the embedded subject in slot 2."
        ]
      ]
    },
    {
      "id": "U16-MR-Q8",
      "objectiveId": "G111",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk memperkenalkan film berjudul 「星[ほし]の旅[たび]」.",
        "Arrange the four pieces to introduce a movie called 「星[ほし]の旅[たび]」."
      ],
      "stem": "",
      "starOrder": {
        "before": "昨日[きのう]、",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "という",
        "「星[ほし]の旅[たび]」",
        "見[み]ました",
        "映画[えいが]を"
      ],
      "correctOrder": [
        "b",
        "a",
        "d",
        "c"
      ],
      "answer": 3,
      "feedback": [
        [
          "という menghubungkan judul dengan nomina di slot kedua.",
          "という connects the title to the noun in slot 2."
        ],
        [
          "「星[ほし]の旅[たび]」 menyebut judul film di slot pertama.",
          "「星[ほし]の旅[たび]」 names the movie title in slot 1."
        ],
        [
          "見[み]ました menutup kalimat di slot terakhir.",
          "見[み]ました closes the sentence in the final slot."
        ],
        [
          "Tepat. Urutannya 昨日[きのう]、「星[ほし]の旅[たび]」という映画[えいが]を見[み]ました。",
          "Correct. The order is 昨日[きのう]、「星[ほし]の旅[たび]」という映画[えいが]を見[み]ました。"
        ]
      ]
    },
    {
      "id": "U16-MR-Q9",
      "objectiveId": "G108",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) untuk meneruskan ajakan yang diucapkan Saki kemarin.",
        "Choose the best option for blank (1) to report what Saki said yesterday."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "と言[い]っていました",
        "かどうか",
        "という",
        "ということ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 行[い]こうと言[い]っていました meneruskan ucapan Saki kemarin.",
          "Correct. 行[い]こうと言[い]っていました reports what Saki said yesterday."
        ],
        [
          "かどうか untuk pertanyaan ya/tidak, bukan kutipan ucapan.",
          "かどうか embeds a yes/no question, not reported speech."
        ],
        [
          "という perlu diikuti langsung oleh nomina.",
          "という must be followed directly by a noun."
        ],
        [
          "ということ tidak menutup kalimat tanpa predikat.",
          "ということ cannot end the sentence without a predicate."
        ]
      ]
    },
    {
      "id": "U16-MR-Q10",
      "objectiveId": "G106",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) untuk dugaan pribadi penulis bahwa sore akan cerah.",
        "Choose the best option for blank (2) for the writer’s guess that it will clear up in the afternoon."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "と思[おも]います",
        "と言[い]いました",
        "かどうか",
        "という"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 晴[は]れると思[おも]います menyampaikan dugaan pribadi penulis.",
          "Correct. 晴[は]れると思[おも]います gives the writer’s personal guess."
        ],
        [
          "と言[い]いました berarti seseorang mengucapkan hal itu, tanpa penyebutan pembicara.",
          "と言[い]いました implies someone spoke it aloud without a speaker stated."
        ],
        [
          "かどうか tidak menutup kalimat pendapat di sini.",
          "かどうか does not finish an opinion statement here."
        ],
        [
          "という perlu diikuti nomina.",
          "という requires a following noun."
        ]
      ]
    },
    {
      "id": "U16-MR-Q11",
      "objectiveId": "G111",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk memperkenalkan nama toko roti 「みどり」.",
        "Choose the best option for blank (3) introducing the bakery name 「みどり」."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "という",
        "ということ",
        "かどうか",
        "と思[おも]う"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 「みどり」というパン屋[や]さん memperkenalkan nama toko roti.",
          "Correct. 「みどり」というパン屋[や]さん introduces the bakery’s name."
        ],
        [
          "ということ tidak diikuti nomina パン屋[や]さん.",
          "ということ cannot directly modify パン屋[や]さん."
        ],
        [
          "かどうか tidak menyambung nama toko ke nomina.",
          "かどうか does not link a shop name to a noun."
        ],
        [
          "と思[おも]う tidak menerangkan nama toko.",
          "と思[おも]う does not name a shop."
        ]
      ]
    },
    {
      "id": "U16-MR-Q12",
      "objectiveId": "G109",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk menanyakan apakah toko roti buka pada hari Minggu.",
        "Choose the best option for blank (4) asking whether the bakery is open on Sunday."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "かどうか",
        "ということ",
        "と言[い]う",
        "と思[おも]う"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 開[あ]いているかどうか menyematkan pertanyaan ya/tidak sebelum 聞[き]いてみます.",
          "Correct. 開[あ]いているかどうか embeds the yes/no question before 聞[き]いてみます."
        ],
        [
          "ということ mengemas fakta pasti, bukan sesuatu yang mau ditanyakan.",
          "ということ packages a known fact, not a question to ask."
        ],
        [
          "と言[い]う tidak membentuk klausa tanya sebelum 聞[き]いてみます.",
          "と言[い]う does not form a question clause before 聞[き]いてみます."
        ],
        [
          "と思[おも]う tidak cocok sebelum 電話[でんわ]で聞[き]いてみます.",
          "と思[おも]う does not fit before 電話[でんわ]で聞[き]いてみます."
        ]
      ]
    },
    {
      "id": "U16-MR-Q13",
      "objectiveId": "G106",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat pendapat berikut: menurut saya, belajar setiap hari sedikit demi sedikit itu penting.",
        "Complete this opinion sentence: I think studying a little every day is important."
      ],
      "stem": "",
      "explanation": [
        "Kata sifat な memakai だ sebelum と思[おも]います: 大切[たいせつ]だと思[おも]います.",
        "な-adjectives take だ before と思[おも]います: 大切[たいせつ]だと思[おも]います."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "毎日[まいにち]少[すこ]しずつ勉強[べんきょう]するのは",
            "after": "。"
          }
        ],
        "cues": [
          [
            "saya pikir penting (大切[たいせつ] + と思[おも]う) · sopan",
            "think it is important (大切[たいせつ] + と思[おも]う) · polite"
          ]
        ],
        "accepted": [
          [
            "大切[たいせつ]だと思[おも]います"
          ],
          [
            "たいせつだとおもいます"
          ]
        ],
        "sample": "毎日[まいにち]少[すこ]しずつ勉強[べんきょう]するのは大切[たいせつ]だと思[おも]います。",
        "traps": [
          {
            "patterns": [
              "大切[たいせつ]と思[おも]います",
              "たいせつとおもいます"
            ],
            "feedback": [
              "Tambahkan だ untuk kata sifat な sebelum と: 大切[たいせつ]だと思[おも]います.",
              "Add だ for a な-adjective before と: 大切[たいせつ]だと思[おも]います."
            ]
          },
          {
            "patterns": [
              "大切[たいせつ]ですと思[おも]います",
              "たいせつですとおもいます"
            ],
            "feedback": [
              "Pakai bentuk biasa だ bukan です sebelum と思[おも]います.",
              "Use plain だ instead of です before と思[おも]います."
            ]
          }
        ]
      }
    },
    {
      "id": "U16-MR-Q14",
      "objectiveId": "G110",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Temanmu bertanya apakah kamu tahu di mana toko buku berada. Jawab bahwa kamu tidak tahu di mana letaknya.",
        "Your friend asks if you know where the bookstore is. Reply that you do not know where it is."
      ],
      "stem": "",
      "explanation": [
        "Kata tanya どこ + に + ある + か: どこにあるか分[わ]かりません.",
        "Question word どこ + に + ある + か: どこにあるか分[わ]かりません."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "この近[ちか]くの本屋[ほんや]はどこにありますか。"
          }
        ],
        "template": [
          {
            "before": "すみません、",
            "after": "知[し]りません。"
          }
        ],
        "cues": [
          [
            "di mana berada (どこ + ある + か)",
            "where it is (どこ + ある + か)"
          ]
        ],
        "accepted": [
          [
            "どこにあるか"
          ]
        ],
        "sample": "すみません、どこにあるか知[し]りません。",
        "traps": [
          {
            "patterns": [
              "どこにありますか"
            ],
            "feedback": [
              "Gunakan bentuk biasa ある di dalam klausa sisipan: どこにあるか.",
              "Use plain ある inside the embedded clause: どこにあるか."
            ]
          },
          {
            "patterns": [
              "どこにあるかどうか"
            ],
            "feedback": [
              "Karena ada kata tanya どこ, jangan pakai どうか: どこにあるか.",
              "With question word どこ, do not add どうか: どこにあるか."
            ]
          }
        ]
      }
    },
    {
      "id": "U16-MR-Q15",
      "objectiveId": "G112",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat berikut: tanda “禁煙[きんえん]” berarti tidak boleh merokok di sini.",
        "Complete this sentence: the sign “禁煙[きんえん]” means you must not smoke here."
      ],
      "stem": "",
      "explanation": [
        "Mendefinisikan arti tanda memakai Klausa + ということです.",
        "Defining a sign’s meaning uses Clause + ということです."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "「禁煙[きんえん]」は、ここでたばこを吸[す]ってはいけない",
            "after": "。"
          }
        ],
        "cues": [
          [
            "artinya (ということ + です)",
            "means that (ということ + です)"
          ]
        ],
        "accepted": [
          [
            "ということです"
          ]
        ],
        "sample": "「禁煙[きんえん]」は、ここでたばこを吸[す]ってはいけないということです。",
        "traps": [
          {
            "patterns": [
              "と言[い]っています"
            ],
            "feedback": [
              "Untuk menjelaskan definisi istilah/tanda, gunakan ということです.",
              "To define a term or sign, use ということです."
            ]
          },
          {
            "patterns": [
              "かどうかです"
            ],
            "feedback": [
              "Ini pernyataan definisi pasti, bukan pertanyaan ya/tidak: ということです.",
              "This is a clear definition, not a yes/no question: ということです."
            ]
          }
        ]
      }
    }
  ]
};
