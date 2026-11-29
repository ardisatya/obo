const passage = {
  "id": "N5-U04-P1",
  "title": [
    "Rutinitas harian Ken",
    "Ken’s daily routine"
  ],
  "segments": [
    "ケンさんは毎日[まいにち]、図書館[としょかん]",
    {
      "blank": 1
    },
    "日本語[にほんご]",
    {
      "blank": 2
    },
    "勉強[べんきょう]します。一週間[いっしゅうかん]",
    {
      "blank": 3
    },
    "二回[にかい]、日本[にほん]の友[とも]だち",
    {
      "blank": 4
    },
    "メールを送[おく]ります。"
  ]
};

export default {
  "id": "U04-MR",
  "unitId": "U04",
  "title": [
    "Mini-review Unit 04 · Rutinitas sehari-hari",
    "Unit 04 Mini-review · Daily routines"
  ],
  "questions": [
    {
      "id": "U04-MR-Q1",
      "objectiveId": "G019",
      "skill": "form",
      "prompt": [
        "Baca percakapan tentang kegiatan pagi berikut dan pilih bentuk sopan yang tepat.",
        "Read this morning routine conversation and choose the right polite verb form."
      ],
      "stem": "A：毎朝[まいあさ]、新聞[しんぶん]を読[よ]みますか。\nB：はい、コーヒーを飲[の]んでから、新聞[しんぶん]を＿＿。",
      "options": [
        "読[よ]むです",
        "読[よ]みます",
        "読[よ]ます",
        "読[よ]みません"
      ],
      "answer": 1,
      "feedback": [
        [
          "です tidak ditempelkan pada bentuk kamus verba 読[よ]む.",
          "です is not attached to the dictionary-form verb 読[よ]む."
        ],
        [
          "Tepat. 読[よ]みます adalah bentuk sopan positif yang selaras dengan はい.",
          "Correct. 読[よ]みます is the polite affirmative form matching はい."
        ],
        [
          "読[よ]む adalah verba golongan I sehingga berubah menjadi 読[よ]みます (bukan 読[よ]ます).",
          "読[よ]む is a Group 1 verb, so it conjugates to 読[よ]みます (not 読[よ]ます)."
        ],
        [
          "読[よ]みません berbentuk negatif, bertentangan dengan jawaban はい.",
          "読[よ]みません is negative, contradicting はい."
        ]
      ]
    },
    {
      "id": "U04-MR-Q2",
      "objectiveId": "G020",
      "skill": "context",
      "prompt": [
        "Baca percakapan berikut dan pilih bentuk negatif sopan yang sesuai dengan あまり.",
        "Read this conversation and choose the polite negative form that fits あまり."
      ],
      "stem": "A：よくテレビを見[み]ますか。\nB：いいえ、あまり＿＿。",
      "options": [
        "見[み]ます",
        "見[み]ません",
        "見[み]ますではありません",
        "見[み]るません"
      ],
      "answer": 1,
      "feedback": [
        [
          "あまり menuntut predikat negatif, bukan positif 見[み]ます.",
          "あまり requires a negative predicate, not affirmative 見[み]ます."
        ],
        [
          "Tepat. あまり見[み]ません berarti “tidak terlalu sering menonton”.",
          "Correct. あまり見[み]ません means “do not watch very often.”"
        ],
        [
          "Negatif verba 〜ます adalah 〜ません, bukan 〜ますではありません.",
          "The negative of 〜ます verbs is 〜ません, not 〜ますではありません."
        ],
        [
          "Lepas る dulu dari 見[み]る sebelum menambahkan ません: 見[み]ません.",
          "Drop る from 見[み]る before adding ません: 見[み]ません."
        ]
      ]
    },
    {
      "id": "U04-MR-Q3",
      "objectiveId": "G022",
      "skill": "context",
      "prompt": [
        "Baca percakapan tentang lokasi belanja berikut dan pilih partikel yang tepat.",
        "Read this shopping conversation and choose the right particle."
      ],
      "stem": "A：いつもどこ＿＿野菜[やさい]を買[か]いますか。\nB：駅[えき]の前[まえ]のスーパーで買[か]います。",
      "options": [
        "に",
        "を",
        "で",
        "へ"
      ],
      "answer": 2,
      "feedback": [
        [
          "に tidak menandai tempat berlangsungnya aktivitas 買[か]います.",
          "に does not mark the location where the action 買[か]います takes place."
        ],
        [
          "を sudah menandai objek 野菜[やさい]を, bukan lokasi membeli.",
          "を already marks the object 野菜[やさい]を, not the shopping place."
        ],
        [
          "Tepat. どこで買[か]いますか menanyakan tempat kegiatan dan dijawab dengan スーパーで.",
          "Correct. どこで買[か]いますか asks the action location and pairs with スーパーで."
        ],
        [
          "へ menandai arah perjalanan, bukan tempat berlangsungnya transaksi membeli.",
          "へ marks travel direction, not where the shopping occurs."
        ]
      ]
    },
    {
      "id": "U04-MR-Q4",
      "objectiveId": "G023",
      "skill": "nuance",
      "prompt": [
        "Baca percakapan tentang memberi hadiah berikut dan pilih partikel penerima yang tepat.",
        "Read this conversation about giving a present and choose the right recipient particle."
      ],
      "stem": "A：その本[ほん]、だれ＿＿あげますか。\nB：弟[おとうと]にあげます。",
      "options": [
        "を",
        "で",
        "に",
        "から"
      ],
      "answer": 2,
      "feedback": [
        [
          "を menandai benda yang diberikan (本[ほん]), bukan orang penerima.",
          "を marks the item given (本[ほん]), not the recipient."
        ],
        [
          "で tidak menandai penerima hadiah.",
          "で does not mark the recipient of a gift."
        ],
        [
          "Tepat. だれにあげますか menanyakan penerima dan cocok dengan 弟[おとうと]に.",
          "Correct. だれにあげますか asks the recipient and matches 弟[おとうと]に."
        ],
        [
          "から menandai sumber (“dari siapa”), sedangkan あげます berarti memberi kepada seseorang.",
          "から marks a source (“from whom”), while あげます means giving to someone."
        ]
      ]
    },
    {
      "id": "U04-MR-Q5",
      "objectiveId": "G025",
      "skill": "nuance",
      "prompt": [
        "Pilih kata tanya waktu yang paling tepat berdasarkan jawaban B berikut.",
        "Choose the best time question word based on B’s answer."
      ],
      "stem": "A：＿＿日本[にほん]へ行[い]きますか。\nB：来月[らいげつ]の十日[とおか]に行[い]きます。",
      "options": [
        "何時[なんじ]に",
        "いつ",
        "いつに",
        "何回[なんかい]"
      ],
      "answer": 1,
      "feedback": [
        [
          "何時[なんじ]に menanyakan jam spesifik, sedangkan B menjawab tanggal bulan depan.",
          "何時[なんじ]に asks for a specific clock hour, while B answers with a date next month."
        ],
        [
          "Tepat. いつ menanyakan waktu secara umum tanpa partikel に.",
          "Correct. いつ asks “when” in general without the particle に."
        ],
        [
          "いつ tidak boleh diikuti partikel に.",
          "いつ cannot be followed by the particle に."
        ],
        [
          "何回[なんかい] menanyakan frekuensi (“berapa kali”), bukan waktu keberangkatan.",
          "何回[なんかい] asks frequency (“how many times”), not departure time."
        ]
      ]
    },
    {
      "id": "U04-MR-Q6",
      "objectiveId": "G022",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyebut kebiasaan makan siang di kafe.",
        "Arrange the four pieces to describe eating lunch at a cafe."
      ],
      "stem": "",
      "starOrder": {
        "before": "リナさんは",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "d",
        "a",
        "c"
      ],
      "options": [
        "を",
        "カフェで",
        "食[た]べます",
        "サンドイッチ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya リナさんはカフェでサンドイッチを食[た]べます。",
          "Correct. The order is リナさんはカフェでサンドイッチを食[た]べます。"
        ],
        [
          "カフェで menyebut tempat makan di slot pertama.",
          "カフェで names the eating location in slot 1."
        ],
        [
          "食[た]べます menutup kalimat di slot terakhir.",
          "食[た]べます closes the sentence in the final slot."
        ],
        [
          "サンドイッチ adalah objek di slot kedua sebelum を.",
          "サンドイッチ is the object in slot 2 before を."
        ]
      ]
    },
    {
      "id": "U04-MR-Q7",
      "objectiveId": "G024",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyebut seberapa sering kamu pergi ke perpustakaan.",
        "Arrange the four pieces to state how often you go to the library."
      ],
      "stem": "",
      "starOrder": {
        "before": "わたしは",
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
        "に",
        "一週間[いっしゅうかん]",
        "行[い]きます",
        "二回[にかい]図書館[としょかん]へ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya わたしは一週間[いっしゅうかん]に二回[にかい]図書館[としょかん]へ行[い]きます。",
          "Correct. The order is わたしは一週間[いっしゅうかん]に二回[にかい]図書館[としょかん]へ行[い]きます。"
        ],
        [
          "一週間[いっしゅうかん] adalah periode acuan di slot pertama sebelum に.",
          "一週間[いっしゅうかん] is the period in slot 1 before に."
        ],
        [
          "行[い]きます menutup kalimat di slot terakhir.",
          "行[い]きます closes the sentence in the final slot."
        ],
        [
          "二回[にかい]図書館[としょかん]へ menyebut jumlah kali dan tujuan di slot ketiga.",
          "二回[にかい]図書館[としょかん]へ states the count and destination in slot 3."
        ]
      ]
    },
    {
      "id": "U04-MR-Q8",
      "objectiveId": "G023",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengatakan bahwa guru mengajari kami kanji.",
        "Arrange the four pieces to say the teacher teaches us kanji."
      ],
      "stem": "",
      "starOrder": {
        "before": "田中[たなか]先生[せんせい]は",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        "b",
        "d",
        "a",
        "c"
      ],
      "options": [
        "を",
        "わたしたちに",
        "教[おし]えます",
        "漢字[かんじ]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 田中[たなか]先生[せんせい]はわたしたちに漢字[かんじ]を教[おし]えます。",
          "Correct. The order is 田中[たなか]先生[せんせい]はわたしたちに漢字[かんじ]を教[おし]えます。"
        ],
        [
          "わたしたちに menandai penerima ajaran di slot pertama.",
          "わたしたちに marks the recipients in slot 1."
        ],
        [
          "教[おし]えます menutup kalimat di slot terakhir.",
          "教[おし]えます closes the sentence in the final slot."
        ],
        [
          "漢字[かんじ] adalah objek pelajaran di slot kedua sebelum を.",
          "漢字[かんじ] is the subject taught in slot 2 before を."
        ]
      ]
    },
    {
      "id": "U04-MR-Q9",
      "objectiveId": "G022",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ① (tempat belajar di perpustakaan).",
        "Choose the right particle for blank ① (studying at the library)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "で",
        "に",
        "を",
        "から"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 図書館[としょかん]で menandai tempat berlangsungnya kegiatan 勉強[べんきょう]します.",
          "Correct. 図書館[としょかん]で marks the location where 勉強[べんきょう]します happens."
        ],
        [
          "に tidak dipakai untuk tempat berlangsungnya kegiatan belajar.",
          "に is not used for the place where studying takes place."
        ],
        [
          "を menandai objek langsung, bukan tempat belajar.",
          "を marks a direct object, not a study location."
        ],
        [
          "から menandai titik awal, bukan lokasi kegiatan di perpustakaan.",
          "から marks a starting point, not the activity place."
        ]
      ]
    },
    {
      "id": "U04-MR-Q10",
      "objectiveId": "G021",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ② (objek yang dipelajari: 日本語[にほんご]).",
        "Choose the right particle for blank ② (object studied: 日本語[にほんご])."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "で",
        "を",
        "に",
        "へ"
      ],
      "answer": 1,
      "feedback": [
        [
          "で sudah dipakai untuk tempat; 日本語[にほんご] adalah objek yang dipelajari.",
          "で marks places/means; 日本語[にほんご] is the object being studied."
        ],
        [
          "Tepat. 日本語[にほんご]を勉強[べんきょう]します menandai bahasa Jepang sebagai objek langsung.",
          "Correct. 日本語[にほんご]を勉強[べんきょう]します marks Japanese as the direct object."
        ],
        [
          "に tidak menandai objek langsung dari 勉強[べんきょう]します.",
          "に does not mark the direct object of 勉強[べんきょう]します."
        ],
        [
          "へ menandai arah tujuan, bukan objek belajar.",
          "へ marks direction, not the object studied."
        ]
      ]
    },
    {
      "id": "U04-MR-Q11",
      "objectiveId": "G024",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ③ (frekuensi 2 kali dalam seminggu).",
        "Choose the right particle for blank ③ (frequency: twice per week)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "で",
        "を",
        "に",
        "から"
      ],
      "answer": 2,
      "feedback": [
        [
          "Frekuensi per periode memakai に, bukan で.",
          "Frequency per period uses に, not で."
        ],
        [
          "を menandai objek langsung, bukan periode frekuensi.",
          "を marks a direct object, not a frequency period."
        ],
        [
          "Tepat. 一週間[いっしゅうかん]に二回[にかい] berarti “dua kali dalam seminggu”.",
          "Correct. 一週間[いっしゅうかん]に二回[にかい] means “twice a week.”"
        ],
        [
          "から menandai waktu mulai, bukan frekuensi per minggu.",
          "から marks a starting time, not weekly frequency."
        ]
      ]
    },
    {
      "id": "U04-MR-Q12",
      "objectiveId": "G023",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ④ (penerima email: teman di Jepang).",
        "Choose the right particle for blank ④ (email recipient: Japanese friend)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "を",
        "で",
        "の",
        "に"
      ],
      "answer": 3,
      "feedback": [
        [
          "を sudah menandai objek メールを; penerima email memakai に.",
          "を already marks メールを; the email recipient takes に."
        ],
        [
          "で tidak menandai orang penerima pesan.",
          "で does not mark the recipient of a message."
        ],
        [
          "の berarti “email milik teman”, bukan mengirim kepada teman.",
          "の would mean “a friend’s email” rather than sending to a friend."
        ],
        [
          "Tepat. 友[とも]だちにメールを送[おく]ります menandai teman sebagai penerima email.",
          "Correct. 友[とも]だちにメールを送[おく]ります marks the friend as the email recipient."
        ]
      ]
    },
    {
      "id": "U04-MR-Q13",
      "objectiveId": "G020",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu bertanya apakah kamu minum alkohol. Jawab sopan bahwa kamu tidak minum alkohol (お酒[さけ]).",
        "Your friend asks if you drink alcohol. Reply politely that you do not drink alcohol (お酒[さけ])."
      ],
      "stem": "",
      "explanation": [
        "Ubah 飲[の]みます menjadi bentuk negatif sopan 飲[の]みません: お酒[さけ]を飲[の]みません.",
        "Change 飲[の]みます to the polite negative 飲[の]みません: お酒[さけ]を飲[の]みません."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "お酒[さけ]を飲[の]みますか。"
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
            "tidak minum (飲[の]む · negatif sopan)",
            "do not drink (飲[の]む · polite negative)"
          ]
        ],
        "accepted": [
          [
            "飲[の]みません"
          ],
          [
            "お酒[さけ]を飲[の]みません"
          ]
        ],
        "sample": "いいえ、お酒[さけ]を飲[の]みません。",
        "traps": [
          {
            "patterns": [
              "飲[の]みます",
              "お酒[さけ]を飲[の]みます"
            ],
            "feedback": [
              "いいえ membutuhkan bentuk negatif sopan: 飲[の]みません.",
              "いいえ requires the polite negative form: 飲[の]みません."
            ]
          },
          {
            "patterns": [
              "飲[の]みではありません",
              "飲[の]みますではありません"
            ],
            "feedback": [
              "Negatif sopan dari 飲[の]みます adalah 飲[の]みません.",
              "The polite negative of 飲[の]みます is 飲[の]みません."
            ]
          }
        ]
      }
    },
    {
      "id": "U04-MR-Q14",
      "objectiveId": "G024",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Jawab pertanyaan temanmu tentang seberapa sering kamu menelepon keluarga: sekali seminggu.",
        "Answer your friend about how often you call your family: once a week."
      ],
      "stem": "",
      "explanation": [
        "Susun periode 一週間[いっしゅうかん] + に + 一回[いっかい] (+ 電話[でんわ]をかけます / です).",
        "Form period 一週間[いっしゅうかん] + に + 一回[いっかい] (+ 電話[でんわ]をかけます / です)."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "家族[かぞく]にどのぐらい電話[でんわ]をかけますか。"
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
            "1 kali (一回[いっかい]) dalam 1 minggu (一週間[いっしゅうかん])",
            "once (一回[いっかい]) a week (一週間[いっしゅうかん])"
          ]
        ],
        "accepted": [
          [
            "一週間[いっしゅうかん]に一回[いっかい]電話[でんわ]をかけます"
          ],
          [
            "一週間[いっしゅうかん]に一回[いっかい]かけます"
          ],
          [
            "一週間[いっしゅうかん]に一回[いっかい]です"
          ]
        ],
        "sample": "一週間[いっしゅうかん]に一回[いっかい]電話[でんわ]をかけます。",
        "traps": [
          {
            "patterns": [
              "一週間[いっしゅうかん]で一回[いっかい]です",
              "一週間[いっしゅうかん]で一回[いっかい]かけます"
            ],
            "feedback": [
              "Untuk frekuensi per minggu, gunakan partikel に bukan で: 一週間[いっしゅうかん]に一回[いっかい]電話[でんわ]をかけます.",
              "For weekly frequency, use に instead of で: 一週間[いっしゅうかん]に一回[いっかい]電話[でんわ]をかけます."
            ]
          },
          {
            "patterns": [
              "一回[いっかい]に一週間[いっしゅうかん]です"
            ],
            "feedback": [
              "Periode 一週間[いっしゅうかん] diletakkan di depan に, lalu 一回[いっかい]: 一週間[いっしゅうかん]に一回[いっかい]です.",
              "Put the period 一週間[いっしゅうかん] before に, then 一回[いっかい]: 一週間[いっしゅうかん]に一回[いっかい]です."
            ]
          }
        ]
      }
    },
    {
      "id": "U04-MR-Q15",
      "objectiveId": "G025",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Kamu ingin menanyakan pukul berapa temanmu makan malam setiap hari. Lengkapi pertanyaanmu.",
        "You want to ask what time your friend eats dinner every day. Complete your question."
      ],
      "stem": "",
      "explanation": [
        "Gunakan 何時[なんじ]に untuk jam spesifik diikuti 晩[ばん]ごはんを食[た]べますか.",
        "Use 何時[なんじ]に for the specific clock hour followed by 晩[ばん]ごはんを食[た]べますか."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "毎晩[まいばん]、家[いえ]で晩[ばん]ごはんを食[た]べます。"
          }
        ],
        "template": [
          {
            "before": "いつも",
            "after": "。"
          }
        ],
        "cues": [
          [
            "makan malam (晩[ばん]ごはんを食[た]べます) jam berapa (jam spesifik)",
            "eat dinner (晩[ばん]ごはんを食[た]べます) at what time (specific hour)"
          ]
        ],
        "accepted": [
          [
            "何時[なんじ]に晩[ばん]ごはんを食[た]べますか"
          ],
          [
            "何時[なんじ]に食[た]べますか"
          ]
        ],
        "sample": "いつも何時[なんじ]に晩[ばん]ごはんを食[た]べますか。",
        "traps": [
          {
            "patterns": [
              "いつに晩[ばん]ごはんを食[た]べますか",
              "いつに食[た]べますか"
            ],
            "feedback": [
              "いつ tidak pernah memakai に, dan untuk jam spesifik gunakan 何時[なんじ]に: 何時[なんじ]に晩[ばん]ごはんを食[た]べますか.",
              "いつ never takes に, and for a specific hour use 何時[なんじ]に: 何時[なんじ]に晩[ばん]ごはんを食[た]べますか."
            ]
          },
          {
            "patterns": [
              "何時[なんじ]晩[ばん]ごはんを食[た]べますか",
              "何時[なんじ]食[た]べますか"
            ],
            "feedback": [
              "Tambahkan partikel に setelah 何時[なんじ]: 何時[なんじ]に晩[ばん]ごはんを食[た]べますか.",
              "Add に after 何時[なんじ]: 何時[なんじ]に晩[ばん]ごはんを食[た]べますか."
            ]
          }
        ]
      }
    }
  ]
};
