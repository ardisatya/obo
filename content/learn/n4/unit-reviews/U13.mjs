const passage = {
  "id": "N4-U13-P1",
  "title": [
    "Kenangan perjalanan ke Kyoto",
    "Memories of a trip to Kyoto"
  ],
  "segments": [
    "先週[せんしゅう]、初[はじ]めて京都[きょうと]へ行[い]きました。古[ふる]いお寺[てら]を見学[けんがく]し",
    {
      "blank": 1
    },
    "、抹茶[まっちゃ]を飲[の]んだりしました。雨[あめ]が降[ふ]りそうでしたが、傘[かさ]を持[も]って行[い]っ",
    {
      "blank": 2
    },
    "です。まだ帰[かえ]ってき",
    {
      "blank": 3
    },
    "ですが、もう次[つぎ]の旅行[りょこう]を考[かんが]えています。スーツケースはまだ開[あ]けた",
    {
      "blank": 4
    },
    "になっています。"
  ]
};

export default {
  "id": "U13-MR",
  "unitId": "U13",
  "title": [
    "Mini-review Unit 13 · Pengalaman dan kenangan",
    "Unit 13 Mini-review · Experiences and memories"
  ],
  "questions": [
    {
      "id": "U13-MR-Q1",
      "objectiveId": "G085",
      "skill": "nuance",
      "prompt": [
        "Pilih kalimat yang tepat untuk pengalaman “pernah makan” (bukan kebiasaan).",
        "Choose the right form for life experience “have eaten before.”"
      ],
      "stem": "私[わたし]は北海道[ほっかいどう]のラーメンを＿＿ことがあります。",
      "options": [
        "食[た]べる",
        "食[た]べた",
        "食[た]べて",
        "食[た]べます"
      ],
      "answer": 1,
      "feedback": [
        [
          "食[た]べることがあります berarti “kadang-kadang makan”.",
          "食[た]べることがあります means “sometimes eat.”"
        ],
        [
          "Tepat. 食[た]べたことがあります menyatakan pengalaman hidup pernah makan.",
          "Correct. 食[た]べたことがあります expresses the life experience of having eaten it."
        ],
        [
          "Bentuk て tidak dipakai sebelum ことがあります.",
          "The て-form is not used before ことがあります."
        ],
        [
          "Bentuk ます tidak dipakai sebelum ことがあります.",
          "The ます-form is not used before ことがあります."
        ]
      ]
    },
    {
      "id": "U13-MR-Q2",
      "objectiveId": "G086",
      "skill": "nuance",
      "prompt": [
        "Pilih bentuk yang tepat untuk menyatakan kejadian yang kadang-kadang terjadi.",
        "Choose the right form to express something that happens occasionally."
      ],
      "stem": "たまに朝[あさ]ごはんを＿＿ことがあります。",
      "options": [
        "抜[ぬ]いた",
        "抜[ぬ]く",
        "抜[ぬ]いて",
        "抜[ぬ]きます"
      ],
      "answer": 1,
      "feedback": [
        [
          "抜[ぬ]いたことがあります berarti “pernah melewatkan”, tidak cocok dengan たまに (kadang-kadang).",
          "抜[ぬ]いたことがあります means “have skipped once,” clashing with たまに (occasionally)."
        ],
        [
          "Tepat. たまに + bentuk kamus + ことがあります menyatakan frekuensi kadang-kadang.",
          "Correct. たまに + dictionary form + ことがあります expresses occasional occurrence."
        ],
        [
          "Bentuk て tidak menempel pada ことがあります.",
          "The て-form does not attach to ことがあります."
        ],
        [
          "Bentuk ます tidak dipakai sebelum ことがあります.",
          "The ます-form is not used before ことがあります."
        ]
      ]
    },
    {
      "id": "U13-MR-Q3",
      "objectiveId": "G088",
      "skill": "nuance",
      "prompt": [
        "Pilih pola yang tepat untuk kelulusan yang terjadi tiga bulan lalu namun masih terasa baru.",
        "Choose the right pattern for graduating three months ago that still feels recent."
      ],
      "stem": "今年[ことし]の三月[さんがつ]に大学[だいがく]を卒業[そつぎょう]した＿＿です。",
      "options": [
        "ところ",
        "ばかり",
        "まま",
        "ながら"
      ],
      "answer": 1,
      "feedback": [
        [
          "たところ hanya untuk kejadian yang baru selesai beberapa detik/menit lalu.",
          "たところ is only for moments/minutes ago."
        ],
        [
          "Tepat. たばかり cocok untuk rentang berbulan-bulan yang terasa masih baru.",
          "Correct. たばかり fits months ago that still feel recent to the speaker."
        ],
        [
          "まま menyatakan keadaan yang dibiarkan tidak berubah.",
          "まま expresses a state left unchanged."
        ],
        [
          "ながら menempel pada akar ます untuk dua aksi bersamaan.",
          "ながら attaches to ます-stem for simultaneous actions."
        ]
      ]
    },
    {
      "id": "U13-MR-Q4",
      "objectiveId": "G089",
      "skill": "context",
      "prompt": [
        "Pilih pola yang paling tepat untuk kejadian yang baru saja selesai beberapa detik lalu.",
        "Choose the best pattern for an action finished just seconds ago."
      ],
      "stem": "たった今[いま]、空港[くうこう]に着[つ]いた＿＿です。",
      "options": [
        "ところ",
        "まま",
        "ことがある",
        "たり"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. たった今[いま] + たところです sangat alami untuk kejadian tepat baru selesai.",
          "Correct. たった今[いま] + たところです is ideal for something literally just finished."
        ],
        [
          "まま menyatakan keadaan yang tidak berubah.",
          "まま states an unchanged condition."
        ],
        [
          "ことがある tidak cocok dengan たった今[いま].",
          "ことがある clashes with たった今[いま]."
        ],
        [
          "たり tidak menutup kalimat sebelum です.",
          "たり cannot close a sentence before です."
        ]
      ]
    },
    {
      "id": "U13-MR-Q5",
      "objectiveId": "G091",
      "skill": "form",
      "prompt": [
        "Pilih bentuk yang tepat sebelum まま untuk membiarkan TV tetap menyala.",
        "Choose the right form before まま for leaving the TV turned on."
      ],
      "stem": "テレビを＿＿まま寝[ね]てしまいました。",
      "options": [
        "つける",
        "つけた",
        "つけて",
        "つけます"
      ],
      "answer": 1,
      "feedback": [
        [
          "Sebelum まま tidak memakai bentuk kamus.",
          "Do not use dictionary form before まま."
        ],
        [
          "Tepat. テレビをつけたまま berarti membiarkan TV dalam keadaan menyala.",
          "Correct. テレビをつけたまま means leaving the TV turned on."
        ],
        [
          "Bentuk て tidak dipakai sebelum まま.",
          "The て-form is not used before まま."
        ],
        [
          "Bentuk ます tidak dipakai sebelum まま.",
          "The ます-form is not used before まま."
        ]
      ]
    },
    {
      "id": "U13-MR-Q6",
      "objectiveId": "G087",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menceritakan kegiatan akhir pekan bersama teman.",
        "Arrange the four pieces to describe weekend activities with friends."
      ],
      "stem": "",
      "starOrder": {
        "before": "昨日[きのう]は",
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
        "歌[うた]ったり",
        "カラオケで",
        "しました",
        "話[はな]したり"
      ],
      "answer": 3,
      "feedback": [
        [
          "歌[うた]ったり menyebut kegiatan pertama di slot kedua.",
          "歌[うた]ったり gives the first activity in slot 2."
        ],
        [
          "カラオケで membuka lokasi kegiatan di slot pertama.",
          "カラオケで opens the location in slot 1."
        ],
        [
          "しました menutup pola 〜たり〜たりしました di slot terakhir.",
          "しました closes the 〜たり〜たりしました pattern in the final slot."
        ],
        [
          "Tepat. Urutannya 昨日[きのう]はカラオケで歌[うた]ったり話[はな]したりしました。",
          "Correct. The order is 昨日[きのう]はカラオケで歌[うた]ったり話[はな]したりしました。"
        ]
      ]
    },
    {
      "id": "U13-MR-Q7",
      "objectiveId": "G090",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan rasa syukur karena sempat memesan hotel lebih awal.",
        "Arrange the four pieces to express relief that you booked the hotel early."
      ],
      "stem": "",
      "starOrder": {
        "before": "満室[まんしつ]だったから、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "d",
        "b",
        "a",
        "c"
      ],
      "options": [
        "予約[よやく]して",
        "ホテルを",
        "よかった",
        "早[はや]めに"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 満室[まんしつ]だったから、早[はや]めにホテルを予約[よやく]してよかった。",
          "Correct. The order is 満室[まんしつ]だったから、早[はや]めにホテルを予約[よやく]してよかった。"
        ],
        [
          "ホテルを adalah objek langsung di slot kedua.",
          "ホテルを is the direct object in slot 2."
        ],
        [
          "よかった menutup rasa lega di slot terakhir.",
          "よかった closes the relief in the final slot."
        ],
        [
          "早[はや]めに menyebut waktu lebih awal di slot pertama.",
          "早[はや]めに states doing it early in slot 1."
        ]
      ]
    },
    {
      "id": "U13-MR-Q8",
      "objectiveId": "G091",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa kamu keluar kamar tanpa mematikan AC.",
        "Arrange the four pieces to say you went out leaving the AC on."
      ],
      "stem": "",
      "starOrder": {
        "before": "うっかり",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        "b",
        "d",
        "a",
        "c"
      ],
      "options": [
        "まま",
        "エアコンを",
        "出[で]かけてしまいました",
        "つけた"
      ],
      "answer": 3,
      "feedback": [
        [
          "まま mempertahankan keadaan AC menyala di slot ketiga.",
          "まま preserves the AC-on state in slot 3."
        ],
        [
          "エアコンを adalah objek di slot pertama.",
          "エアコンを is the object in slot 1."
        ],
        [
          "出[で]かけてしまいました menutup kalimat di slot terakhir.",
          "出[で]かけてしまいました closes the sentence in the final slot."
        ],
        [
          "Tepat. Urutannya うっかりエアコンをつけたまま出[で]かけてしまいました。",
          "Correct. The order is うっかりエアコンをつけたまま出[で]かけてしまいました。"
        ]
      ]
    },
    {
      "id": "U13-MR-Q9",
      "objectiveId": "G087",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) untuk deretan contoh kegiatan wisata di Kyoto.",
        "Choose the best option for blank (1) listing sample sightseeing activities in Kyoto."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "たり",
        "たら",
        "ては",
        "ながら"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 見学[けんがく]したり、抹茶[まっちゃ]を飲[の]んだりしました adalah pasangan 〜たり〜たりしました.",
          "Correct. 見学[けんがく]したり、抹茶[まっちゃ]を飲[の]んだりしました forms the 〜たり〜たりしました pair."
        ],
        [
          "たら adalah syarat, tidak berpasangan dengan 飲[の]んだりしました.",
          "たら is a conditional and does not pair with 飲[の]んだりしました."
        ],
        [
          "ては menandai syarat negatif/larangan.",
          "ては marks a negative condition/prohibition."
        ],
        [
          "ながら tidak berpasangan dengan 飲[の]んだりしました di sini.",
          "ながら does not pair with 飲[の]んだりしました here."
        ]
      ]
    },
    {
      "id": "U13-MR-Q10",
      "objectiveId": "G090",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) untuk rasa lega karena sudah membawa payung.",
        "Choose the best option for blank (2) expressing relief at having brought an umbrella."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "てよかった",
        "ばよかった",
        "たばかり",
        "たまま"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 傘[かさ]を持[も]って行[い]ってよかったです menyatakan lega karena benar-benar membawa payung.",
          "Correct. 傘[かさ]を持[も]って行[い]ってよかったです states relief at actually bringing one."
        ],
        [
          "行[い]っばよかった tidak gramatikal dan ばよかった bermakna penyesalan.",
          "行[い]っばよかった is ungrammatical and ばよかった expresses regret."
        ],
        [
          "たばかり berarti baru saja pergi, tidak cocok dengan konteks payung.",
          "たばかり means just went, which does not fit the umbrella relief."
        ],
        [
          "たまま tidak cocok di akhir kalimat rasa syukur.",
          "たまま does not fit this relief sentence."
        ]
      ]
    },
    {
      "id": "U13-MR-Q11",
      "objectiveId": "G088",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk menyatakan baru saja pulang dari perjalanan.",
        "Choose the best option for blank (3) saying the writer just returned from the trip."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "たばかり",
        "るところ",
        "てよかった",
        "たことがある"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. まだ帰[かえ]ってきたばかりですが menyatakan kepulangan masih terasa baru.",
          "Correct. まだ帰[かえ]ってきたばかりですが states returning still feels recent."
        ],
        [
          "帰[かえ]ってきるところ bukan konjugasi yang benar.",
          "帰[かえ]ってきるところ is not a valid conjugation."
        ],
        [
          "てよかった tidak cocok dengan まだ…ですが.",
          "てよかった does not fit まだ…ですが."
        ],
        [
          "たことがある berarti pernah pulang, tidak cocok dengan まだ.",
          "たことがある means have returned before, clashing with まだ."
        ]
      ]
    },
    {
      "id": "U13-MR-Q12",
      "objectiveId": "G091",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk koper yang masih dibiarkan terbuka.",
        "Choose the best option for blank (4) for the suitcase still left open."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "まま",
        "ばかり",
        "ところ",
        "こと"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 開[あ]けたままになっています berarti masih dibiarkan dalam keadaan terbuka.",
          "Correct. 開[あ]けたままになっています means it is still left open."
        ],
        [
          "ばかり berarti baru saja dibuka, tidak diikuti になっています.",
          "ばかり means just opened and does not take になっています."
        ],
        [
          "ところ tidak diikuti になっています.",
          "ところ does not take になっています."
        ],
        [
          "こと tidak membentuk makna “dibiarkan terbuka”.",
          "こと does not mean “left open.”"
        ]
      ]
    },
    {
      "id": "U13-MR-Q13",
      "objectiveId": "G085",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Temanmu bertanya apakah kamu pernah memakai kimono. Jawab bahwa kamu pernah memakainya sekali.",
        "Your friend asks if you have ever worn a kimono. Reply that you have worn one once."
      ],
      "stem": "",
      "explanation": [
        "Bentuk た 着[き]た + ことがあります: 着[き]たことがあります.",
        "た-form 着[き]た + ことがあります: 着[き]たことがあります."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "着物[きもの]を着[き]たことがありますか。"
          }
        ],
        "template": [
          {
            "before": "はい、一度[いちど]",
            "after": "。"
          }
        ],
        "cues": [
          [
            "pernah memakai (着[き]る + たことがある) · sopan",
            "have worn (着[き]る + たことがある) · polite"
          ]
        ],
        "accepted": [
          [
            "着[き]たことがあります"
          ],
          [
            "きたことがあります"
          ]
        ],
        "sample": "はい、一度[いちど]着[き]たことがあります。",
        "traps": [
          {
            "patterns": [
              "着[き]ることがあります",
              "きることがあります"
            ],
            "feedback": [
              "Untuk pengalaman “pernah”, gunakan bentuk た: 着[き]たことがあります.",
              "For life experience “have worn,” use た-form: 着[き]たことがあります."
            ]
          },
          {
            "patterns": [
              "着[き]ましたことがあります",
              "きましたことがあります"
            ],
            "feedback": [
              "Sebelum ことがあります pakai bentuk biasa た: 着[き]たことがあります.",
              "Before ことがあります use plain た-form: 着[き]たことがあります."
            ]
          }
        ]
      }
    },
    {
      "id": "U13-MR-Q14",
      "objectiveId": "G089",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Temanmu menelepon menanyakan apakah kamu sudah selesai mandi. Jawab bahwa kamu baru saja selesai keluar dari kamar mandi.",
        "Your friend asks if you finished eating. Reply that you literally just finished eating."
      ],
      "stem": "",
      "explanation": [
        "Bentuk た 食[た]べ終[お]わった／食[た]べた + ところです.",
        "た-form 食[た]べ終[お]わった / 食[た]べた + ところです."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "晩[ばん]ごはんはもう食[た]べましたか。"
          }
        ],
        "template": [
          {
            "before": "ええ、たった今[いま]",
            "after": "。"
          }
        ],
        "cues": [
          [
            "baru saja selesai makan (食[た]べる + たところ) · sopan",
            "just finished eating (食[た]べる + たところ) · polite"
          ]
        ],
        "accepted": [
          [
            "食[た]べたところです"
          ],
          [
            "たべたところです"
          ],
          [
            "食[た]べ終[お]わったところです"
          ],
          [
            "たべおわったところです"
          ]
        ],
        "sample": "ええ、たった今[いま]食[た]べたところです。",
        "traps": [
          {
            "patterns": [
              "食[た]べるところです",
              "たべるところです"
            ],
            "feedback": [
              "ええ dan たった今[いま] berarti sudah selesai makan, bukan hendak makan: 食[た]べたところです.",
              "ええ and たった今[いま] mean you just finished, not about to start: 食[た]べたところです."
            ]
          },
          {
            "patterns": [
              "食[た]べましたところです",
              "たべましたところです"
            ],
            "feedback": [
              "Pakai bentuk biasa た sebelum ところです: 食[た]べたところです.",
              "Use plain た-form before ところです: 食[た]べたところです."
            ]
          }
        ]
      }
    },
    {
      "id": "U13-MR-Q15",
      "objectiveId": "G090",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat syukur berikut: syukurlah saya belajar bahasa Jepang.",
        "Complete this sentence of gladness: I am glad I studied Japanese."
      ],
      "stem": "",
      "explanation": [
        "Bentuk て 勉強[べんきょう]して + よかったです.",
        "Take て-form 勉強[べんきょう]して + よかったです."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "たくさんの友達[ともだち]ができました。日本語[にほんご]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "syukurlah belajar (勉強[べんきょう]する + てよかった) · sopan",
            "glad I studied (勉強[べんきょう]する + てよかった) · polite"
          ]
        ],
        "accepted": [
          [
            "勉強[べんきょう]してよかったです"
          ],
          [
            "べんきょうしてよかったです"
          ]
        ],
        "sample": "たくさんの友達[ともだち]ができました。日本語[にほんご]を勉強[べんきょう]してよかったです。",
        "traps": [
          {
            "patterns": [
              "勉強[べんきょう]すればよかったです",
              "べんきょうすればよかったです"
            ],
            "feedback": [
              "ばよかった berarti menyesal tidak belajar; di sini kamu bersyukur sudah belajar: 勉強[べんきょう]してよかったです.",
              "ばよかった means regretting not studying; here you are glad you did: 勉強[べんきょう]してよかったです."
            ]
          },
          {
            "patterns": [
              "勉強[べんきょう]したよかったです",
              "べんきょうしたよかったです"
            ],
            "feedback": [
              "Gunakan bentuk て sebelum よかったです: 勉強[べんきょう]してよかったです.",
              "Use て-form before よかったです: 勉強[べんきょう]してよかったです."
            ]
          }
        ]
      }
    }
  ]
};
