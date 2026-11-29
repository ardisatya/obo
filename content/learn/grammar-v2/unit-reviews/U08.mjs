const passage = {
  "id": "N5-U08-P1",
  "title": [
    "Makan siang di restoran",
    "Lunch at a restaurant"
  ],
  "segments": [
    "きょう、わたしは友[とも]だちとレストランへ行[い]きます。セットの飲[の]み物[もの]は一[ひと]つです。コーヒー",
    {
      "blank": 1
    },
    "お茶[ちゃ]です。わたしは店員[てんいん]に「すみません、カレー",
    {
      "blank": 2
    },
    "サラダをください」と言[い]います。いっしょにカレーを食[た]べます。「本当[ほんとう]に美味[おい]しいです",
    {
      "blank": 3
    },
    "」とわたしが言[い]います。友[とも]だちはメニューを見[み]ます。「あ、ここにケーキもあります",
    {
      "blank": 4
    },
    "」と教[おし]えます。"
  ]
};

export default {
  "id": "U08-MR",
  "unitId": "U08",
  "title": [
    "Mini-review Unit 08 · Di restoran",
    "Unit 08 Mini-review · At the restaurant"
  ],
  "questions": [
    {
      "id": "U08-MR-Q1",
      "objectiveId": "G047",
      "skill": "context",
      "prompt": [
        "Pelayan menanyakan pesanan minumanmu. Pilih cara memesan jus jeruk yang paling sopan.",
        "The server asks for your drink order. Choose the most polite way to order orange juice."
      ],
      "stem": "A：ご注文[ちゅうもん]は？\nB：オレンジジュース＿＿。",
      "options": [
        "がください",
        "をください",
        "にください",
        "でください"
      ],
      "answer": 1,
      "feedback": [
        [
          "が tidak dipakai sebelum ください untuk menandai barang yang dipesan.",
          "が is not used before ください to mark an ordered item."
        ],
        [
          "Tepat. Pola Nをください menyampaikan pesanan secara sopan dan jelas.",
          "Correct. The pattern Nをください politely and clearly places an order."
        ],
        [
          "に menandai tujuan atau waktu, bukan objek pesanan sebelum ください.",
          "に marks a target or time, not the ordered item before ください."
        ],
        [
          "で menandai lokasi atau alat, bukan objek pesanan.",
          "で marks a place or means, not an ordered item."
        ]
      ]
    },
    {
      "id": "U08-MR-Q2",
      "objectiveId": "G048",
      "skill": "nuance",
      "prompt": [
        "Temanmu mengingatkan bahwa jam makan siang sudah tiba. Pilih bentuk verba yang tepat untuk mengajak makan bersama.",
        "Your friend points out it is lunchtime. Choose the right verb form to suggest eating together."
      ],
      "stem": "A：もう十二時[じゅうにじ]ですよ。\nB：そうですね。いっしょに昼[ひる]ご飯[はん]を＿＿。",
      "options": [
        "食[た]べます",
        "食[た]べません",
        "食[た]べましょう",
        "食[た]べました"
      ],
      "answer": 2,
      "feedback": [
        [
          "食[た]べます hanya menyatakan tindakan, tidak membawa ajakan “ayo makan bersama”.",
          "食[た]べます only states an action and does not convey “let’s eat together.”"
        ],
        [
          "食[た]べません menyangkal (“tidak makan”), tidak cocok dengan tanggapan setuju そうですね.",
          "食[た]べません negates (“will not eat”), which clashes with agreeing そうですね."
        ],
        [
          "Tepat. 食[た]べましょう mengajak lawan bicara melakukan kegiatan bersama.",
          "Correct. 食[た]べましょう suggests doing the activity together."
        ],
        [
          "食[た]べました adalah bentuk lampau (“sudah makan”), tidak sesuai untuk ajakan sekarang.",
          "食[た]べました is past tense (“ate”), which does not fit a current suggestion."
        ]
      ]
    },
    {
      "id": "U08-MR-Q3",
      "objectiveId": "G049",
      "skill": "context",
      "prompt": [
        "Kamu ingin mengajak rekanmu pergi ke restoran baru pada hari Jumat secara sopan. Pilih akhiran verba yang tepat.",
        "You want to politely invite your colleague to go to a new restaurant on Friday. Choose the right verb ending."
      ],
      "stem": "A：金曜日[きんようび]、新[あたら]しいレストランへ＿＿。\nB：いいですね。行[い]きましょう。",
      "options": [
        "行[い]きませんか",
        "行[い]きません",
        "行[い]きますか",
        "行[い]きましたか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 行[い]きませんか mengajak secara halus sambil menanyakan kesediaan lawan bicara.",
          "Correct. 行[い]きませんか extends a polite invitation asking the listener’s willingness."
        ],
        [
          "行[い]きません tanpa か adalah pernyataan negatif (“tidak pergi”), bukan ajakan.",
          "行[い]きません without か is a negative statement (“will not go”), not an invitation."
        ],
        [
          "行[い]きますか menanyakan rencana lawan bicara, bukan mengajaknya pergi bersama.",
          "行[い]きますか asks about the listener’s plan rather than inviting them along."
        ],
        [
          "行[い]きましたか menanyakan kejadian lampau, padahal rencana untuk hari Jumat yang akan datang.",
          "行[い]きましたか asks about the past, whereas they are planning for upcoming Friday."
        ]
      ]
    },
    {
      "id": "U08-MR-Q4",
      "objectiveId": "G052",
      "skill": "nuance",
      "prompt": [
        "Kamu dan temanmu sedang mencicipi roti yang sama. Pilih partikel akhir untuk mengajak temanmu berbagi kesan yang sama.",
        "You and your friend are tasting the same bread. Choose the final particle to seek shared agreement."
      ],
      "stem": "A：このパン、美味[おい]しいです＿＿。\nB：ええ、本当[ほんとう]に美味[おい]しいですね。",
      "options": [
        "よ",
        "ね",
        "か",
        "と"
      ],
      "answer": 1,
      "feedback": [
        [
          "よ menyampaikan info baru kepada orang yang belum tahu, padahal B sedang ikut memakannya.",
          "よ delivers new information, whereas B is eating the same bread too."
        ],
        [
          "Tepat. ね mengajak lawan bicara berbagi kesan dan persetujuan bersama.",
          "Correct. ね invites the listener to share the same impression and agreement."
        ],
        [
          "か menanyakan informasi seolah A belum mencicipi rotinya.",
          "か asks a question as if A has not tasted the bread."
        ],
        [
          "と menghubungkan nomina atau kutipan, tidak menjadi partikel persetujuan di akhir kalimat.",
          "と connects nouns or quotes and cannot serve as a sentence-final agreement particle."
        ]
      ]
    },
    {
      "id": "U08-MR-Q5",
      "objectiveId": "G053",
      "skill": "nuance",
      "prompt": [
        "Temanmu berencana ke kafe besok, tetapi ia belum tahu kafe itu tutup hari Senin. Pilih partikel akhir yang tepat untuk memberi tahu.",
        "Your friend plans to visit a cafe tomorrow, unaware it is closed on Mondays. Choose the right final particle to inform them."
      ],
      "stem": "A：あした、あのカフェへ行[い]きます。\nB：あしたは月曜日[げつようび]です。あのカフェは休[やす]みです＿＿。",
      "options": [
        "ね",
        "か",
        "よ",
        "を"
      ],
      "answer": 2,
      "feedback": [
        [
          "ね menganggap A sudah tahu kafe itu tutup, padahal A baru saja berencana pergi ke sana.",
          "ね assumes A already knows it is closed, whereas A just said they plan to go."
        ],
        [
          "か mengubah pernyataan B menjadi pertanyaan.",
          "か turns B’s statement into a question."
        ],
        [
          "Tepat. よ menyampaikan informasi baru yang belum diketahui lawan bicara.",
          "Correct. よ delivers new information that the listener did not know."
        ],
        [
          "を adalah partikel objek langsung, bukan partikel penutup kalimat.",
          "を is a direct object particle, not a sentence-ending particle."
        ]
      ]
    },
    {
      "id": "U08-MR-Q6",
      "objectiveId": "G047",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk memesan air dingin secara sopan.",
        "Arrange the four pieces to politely order cold water."
      ],
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "d",
        "c",
        "a",
        "b"
      ],
      "options": [
        "を",
        "ください",
        "お水[みず]",
        "冷[つめ]たい"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya すみません、冷[つめ]たいお水[みず]をください。",
          "Correct. The order is すみません、冷[つめ]たいお水[みず]をください。"
        ],
        [
          "ください menutup kalimat pesanan sopan di slot terakhir.",
          "ください closes the polite order in the final slot."
        ],
        [
          "お水[みず] berada di slot kedua setelah kata sifat 冷[つめ]たい.",
          "お水[みず] goes in slot 2 after the adjective 冷[つめ]たい."
        ],
        [
          "冷[つめ]たい menerangkan お水[みず] pada slot pertama.",
          "冷[つめ]たい modifies お水[みず] in slot 1."
        ]
      ]
    },
    {
      "id": "U08-MR-Q7",
      "objectiveId": "G048",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengajak teman makan udon di kantin.",
        "Arrange the four pieces to suggest eating udon together in the cafeteria."
      ],
      "stem": "",
      "starOrder": {
        "before": "あ、もう一時[いちじ]です。",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "c",
        "b",
        "d",
        "a"
      ],
      "options": [
        "食[た]べましょう",
        "で",
        "食堂[しょくどう]",
        "うどんを"
      ],
      "answer": 3,
      "feedback": [
        [
          "食[た]べましょう menutup kalimat ajakan di slot terakhir.",
          "食[た]べましょう closes the suggestion in the final slot."
        ],
        [
          "で menandai lokasi kegiatan setelah 食堂[しょくどう] di slot kedua.",
          "で marks the activity location after 食堂[しょくどう] in slot 2."
        ],
        [
          "食堂[しょくどう] mengawali frasa tempat di slot pertama.",
          "食堂[しょくどう] starts the place phrase in slot 1."
        ],
        [
          "Tepat. Urutannya あ、もう一時[いちじ]です。食堂[しょくどう]でうどんを食[た]べましょう。",
          "Correct. The order is あ、もう一時[いちじ]です。食堂[しょくどう]でうどんを食[た]べましょう。"
        ]
      ]
    },
    {
      "id": "U08-MR-Q8",
      "objectiveId": "G049",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengajak teman minum kopi bersama pada hari Minggu secara sopan.",
        "Arrange the four pieces to politely invite a friend to drink coffee together on Sunday."
      ],
      "stem": "",
      "starOrder": {
        "before": "あのう、日曜日[にちようび]に",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        "c",
        "b",
        "d",
        "a"
      ],
      "options": [
        "飲[の]みませんか",
        "コーヒー",
        "いっしょに",
        "を"
      ],
      "answer": 1,
      "feedback": [
        [
          "飲[の]みませんか menutup ajakan halus di slot terakhir.",
          "飲[の]みませんか closes the polite invitation in the final slot."
        ],
        [
          "Tepat. Urutannya あのう、日曜日[にちようび]にいっしょにコーヒーを飲[の]みませんか。",
          "Correct. The order is あのう、日曜日[にちようび]にいっしょにコーヒーを飲[の]みませんか。"
        ],
        [
          "いっしょに menempati slot pertama sebelum objek コーヒー.",
          "いっしょに belongs in slot 1 before the object コーヒー."
        ],
        [
          "を menandai objek コーヒー di slot ketiga sebelum 飲[の]みませんか.",
          "を marks コーヒー as the object in slot 3 before 飲[の]みませんか."
        ]
      ]
    },
    {
      "id": "U08-MR-Q9",
      "objectiveId": "G051",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk mengisi bagian ① karena paket makan hanya mencakup satu pilihan minuman (kopi atau teh).",
        "Choose the right particle for blank ① since the meal set includes only one drink choice (coffee or tea)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "と",
        "か",
        "ね",
        "を"
      ],
      "answer": 1,
      "feedback": [
        [
          "と berarti keduanya sekaligus (“dan”), bertentangan dengan keterangan 一[ひと]つです.",
          "と means both together (“and”), contradicting 一[ひと]つです (“one”)."
        ],
        [
          "Tepat. コーヒーかお茶[ちゃ] menyatakan pilihan salah satu dari dua minuman.",
          "Correct. コーヒーかお茶[ちゃ] expresses choosing one of the two drinks."
        ],
        [
          "ね adalah partikel akhir persetujuan, bukan penghubung pilihan nomina.",
          "ね is a sentence-final agreement particle, not a choice connector between nouns."
        ],
        [
          "を menandai objek kata kerja, tidak menghubungkan dua nomina pilihan.",
          "を marks a verb object and does not connect two noun alternatives."
        ]
      ]
    },
    {
      "id": "U08-MR-Q10",
      "objectiveId": "G050",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk mengisi bagian ② karena pembicara memesan kari dan salad sekaligus.",
        "Choose the right particle for blank ② because the speaker orders both curry and salad together."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "か",
        "や",
        "と",
        "よ"
      ],
      "answer": 2,
      "feedback": [
        [
          "か berarti pilihan “atau”, bukan memesan kedua hidangan sekaligus.",
          "か means “or,” not ordering both dishes together."
        ],
        [
          "や memberi contoh terbuka, sedangkan di sini pembicara memesan dua item pasti.",
          "や lists open examples, whereas here the speaker orders two specific dishes."
        ],
        [
          "Tepat. カレーとサラダ menyebutkan kedua item pesanan secara lengkap.",
          "Correct. カレーとサラダ lists both ordered items completely."
        ],
        [
          "よ adalah partikel penutup kalimat, bukan penghubung dua nomina.",
          "よ is a sentence-final particle, not a connector between two nouns."
        ]
      ]
    },
    {
      "id": "U08-MR-Q11",
      "objectiveId": "G052",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel akhir yang tepat untuk bagian ③ karena pembicara dan temannya sedang makan kari bersama.",
        "Choose the right final particle for blank ③ since the speaker and friend are eating the curry together."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "ね",
        "よ",
        "か",
        "を"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. ね mengajak teman menyetujui kesan yang mereka rasakan bersama.",
          "Correct. ね invites the friend to share the mutual impression."
        ],
        [
          "よ dipakai untuk memberi tahu orang yang belum mencicipi, padahal temannya sedang ikut makan.",
          "よ informs someone who has not tried it, whereas the friend is eating it too."
        ],
        [
          "か membuat kalimat tanya seolah pembicara tidak tahu rasanya.",
          "か makes a question as if the speaker did not know the taste."
        ],
        [
          "を tidak pernah ditempatkan di akhir kalimat setelah です.",
          "を is never placed at the end of a sentence after です."
        ]
      ]
    },
    {
      "id": "U08-MR-Q12",
      "objectiveId": "G053",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel akhir yang tepat untuk bagian ④ karena teman memberi tahu informasi baru dari menu (教[おし]えます).",
        "Choose the right final particle for blank ④ because the friend shares new info from the menu (教[おし]えます)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "ね",
        "か",
        "と",
        "よ"
      ],
      "answer": 3,
      "feedback": [
        [
          "ね mengasumsikan pembicara sudah tahu ada kue di menu.",
          "ね assumes the speaker already knew cake was on the menu."
        ],
        [
          "か membentuk pertanyaan, bertentangan dengan kata 教[おし]えます (“memberi tahu”).",
          "か forms a question, contradicting 教[おし]えます (“tells/informs”)."
        ],
        [
          "と tidak berfungsi sebagai partikel pemberi informasi di dalam ucapan langsung.",
          "と does not act as an informing particle inside the quoted speech."
        ],
        [
          "Tepat. よ menandai informasi baru yang ditunjukkan teman kepada pembicara.",
          "Correct. よ marks the new information the friend points out to the speaker."
        ]
      ]
    },
    {
      "id": "U08-MR-Q13",
      "objectiveId": "G047",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Pelayan menanyakan pesanan minumanmu. Pesanlah teh dengan sopan.",
        "The server asks what drink you would like. Politely order tea."
      ],
      "stem": "",
      "explanation": [
        "Gunakan pola Nをください dengan nomina お茶[ちゃ]: お茶[ちゃ]をください.",
        "Use the pattern Nをください with お茶[ちゃ]: お茶[ちゃ]をください."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "お飲[の]み物[もの]は何[なに]がいいですか。"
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
            "memesan teh (お茶[ちゃ]) dengan sopan",
            "order tea (お茶[ちゃ]) politely"
          ]
        ],
        "accepted": [
          [
            "お茶[ちゃ]をください"
          ],
          [
            "おちゃをください"
          ],
          [
            "お茶[ちゃ]を下[くだ]さい"
          ]
        ],
        "sample": "お茶[ちゃ]をください。",
        "traps": [
          {
            "patterns": [
              "お茶[ちゃ]がください",
              "おちゃがください"
            ],
            "feedback": [
              "Gunakan partikel を sebelum ください, bukan が: お茶[ちゃ]をください.",
              "Use を before ください rather than が: お茶[ちゃ]をください."
            ]
          },
          {
            "patterns": [
              "お茶[ちゃ]です",
              "おちゃです",
              "お茶[ちゃ]ください"
            ],
            "feedback": [
              "Gunakan bentuk pesanan sopan yang utuh: お茶[ちゃ]をください.",
              "Use the complete polite ordering form: お茶[ちゃ]をください."
            ]
          }
        ]
      }
    },
    {
      "id": "U08-MR-Q14",
      "objectiveId": "G050",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Kamu ingin memesan udon dan salad sekaligus. Lengkapi daftar kedua hidangan itu.",
        "You want to order both udon and salad together. Complete the pair of dishes."
      ],
      "stem": "",
      "explanation": [
        "Hubungkan うどん dan サラダ dengan partikel と: うどんとサラダ.",
        "Link うどん and サラダ with the particle と: うどんとサラダ."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "すみません、",
            "after": "をください。"
          }
        ],
        "cues": [
          [
            "udon (うどん) dan salad (サラダ) · keduanya",
            "udon (うどん) and salad (サラダ) · both"
          ]
        ],
        "accepted": [
          [
            "うどんとサラダ"
          ],
          [
            "サラダとうどん"
          ]
        ],
        "sample": "すみません、うどんとサラダをください。",
        "traps": [
          {
            "patterns": [
              "うどんかサラダ",
              "サラダかうどん"
            ],
            "feedback": [
              "か berarti “atau” (salah satu). Untuk memesan keduanya, gunakan と: うどんとサラダ.",
              "か means “or” (one choice). To order both, use と: うどんとサラダ."
            ]
          },
          {
            "patterns": [
              "うどんやサラダ",
              "サラダやうどん"
            ],
            "feedback": [
              "Untuk daftar lengkap dua menu pesanan, gunakan と bukan や: うどんとサラダ.",
              "For a complete pair of ordered dishes, use と instead of や: うどんとサラダ."
            ]
          }
        ]
      }
    },
    {
      "id": "U08-MR-Q15",
      "objectiveId": "G051",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya apa yang kamu minum setiap pagi. Jawab bahwa kamu minum kopi atau air (salah satu).",
        "Your friend asks what you drink every morning. Reply that you drink coffee or water (one or the other)."
      ],
      "stem": "",
      "explanation": [
        "Hubungkan dua pilihan コーヒー dan 水[みず] dengan か: コーヒーか水[みず].",
        "Connect the two choices コーヒー and 水[みず] with か: コーヒーか水[みず]."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "毎朝[まいあさ]、何[なに]を飲[の]みますか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "を飲[の]みます。"
          }
        ],
        "cues": [
          [
            "kopi (コーヒー) atau air (水[みず]) · salah satu",
            "coffee (コーヒー) or water (水[みず]) · one or the other"
          ]
        ],
        "accepted": [
          [
            "コーヒーか水[みず]"
          ],
          [
            "コーヒーかみず"
          ],
          [
            "水[みず]かコーヒー"
          ],
          [
            "みずかコーヒー"
          ],
          [
            "コーヒーかお水[みず]"
          ],
          [
            "お水[みず]かコーヒー"
          ]
        ],
        "sample": "コーヒーか水[みず]を飲[の]みます。",
        "traps": [
          {
            "patterns": [
              "コーヒーと水[みず]",
              "コーヒーとみず",
              "水[みず]とコーヒー"
            ],
            "feedback": [
              "と berarti meminum keduanya sekaligus. Untuk pilihan “atau”, gunakan か: コーヒーか水[みず].",
              "と means drinking both together. For “or,” use か: コーヒーか水[みず]."
            ]
          },
          {
            "patterns": [
              "コーヒーや水[みず]",
              "コーヒーやみず",
              "水[みず]やコーヒー"
            ],
            "feedback": [
              "や menyatakan contoh terbuka, bukan pilihan salah satu. Gunakan か: コーヒーか水[みず].",
              "や gives open examples rather than an either-or choice. Use か: コーヒーか水[みず]."
            ]
          }
        ]
      }
    }
  ]
};
