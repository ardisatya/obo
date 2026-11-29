const passage = {
  "id": "N5-U03-P1",
  "title": [
    "Jadwal hari Selasa di kampus",
    "Tuesday schedule on campus"
  ],
  "segments": [
    "わたしは火曜日[かようび]、七時[しちじ]",
    {
      "blank": 1
    },
    "起[お]きます。授業[じゅぎょう]は九時[くじ]",
    {
      "blank": 2
    },
    "十二時[じゅうにじ]",
    {
      "blank": 3
    },
    "です。午後[ごご]は図書館[としょかん]で二時間[にじかん]",
    {
      "blank": 4
    },
    "勉強[べんきょう]します。"
  ]
};

export default {
  "id": "U03-MR",
  "unitId": "U03",
  "title": [
    "Mini-review Unit 03 · Angka, waktu, dan kalender",
    "Unit 03 Mini-review · Numbers, time, and calendar"
  ],
  "questions": [
    {
      "id": "U03-MR-Q1",
      "objectiveId": "G013",
      "skill": "form",
      "prompt": [
        "Baca percakapan tentang jadwal kereta berikut, lalu pilih bacaan jam yang tepat.",
        "Read this conversation about the train time and choose the right time reading."
      ],
      "stem": "A：次[つぎ]の電車[でんしゃ]は何時[なんじ]ですか。\nB：午後[ごご]＿＿（4:30）です。",
      "options": [
        "よんじはん",
        "よじはん",
        "しじはん",
        "よじじゅっぷん"
      ],
      "answer": 1,
      "feedback": [
        [
          "Pukul 4 tidak dibaca よんじ, melainkan よじ.",
          "4 o’clock is not read よんじ, but よじ."
        ],
        [
          "Tepat. Pukul 4:30 dibaca よじはん (四時[よじ]半[はん]).",
          "Correct. 4:30 is read よじはん (四時[よじ]半[はん])."
        ],
        [
          "しじ tidak dipakai untuk menyebut pukul 4.",
          "しじ is not used for 4 o’clock."
        ],
        [
          "よじじゅっぷん berarti 4:10, bukan 4:30.",
          "よじじゅっぷん means 4:10, not 4:30."
        ]
      ]
    },
    {
      "id": "U03-MR-Q2",
      "objectiveId": "G014",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk menandai jam keberangkatan bus dalam percakapan berikut.",
        "Choose the right particle to mark the bus departure time in this conversation."
      ],
      "stem": "A：バスは何時[なんじ]に出[で]ますか。\nB：八時[はちじ]十五分[じゅうごふん]＿＿出[で]ます。",
      "options": [
        "で",
        "を",
        "に",
        "の"
      ],
      "answer": 2,
      "feedback": [
        [
          "で dipakai untuk sarana atau tempat kegiatan, bukan titik jam spesifik.",
          "で marks transport or activity places, not a specific clock time."
        ],
        [
          "を menandai objek langsung, bukan titik waktu.",
          "を marks a direct object, not a point in time."
        ],
        [
          "Tepat. 八時[はちじ]十五分[じゅうごふん]に menandai titik jam tepat bus berangkat.",
          "Correct. 八時[はちじ]十五分[じゅうごふん]に marks the exact departure time."
        ],
        [
          "の menghubungkan dua nomina, bukan menandai waktu sebelum verba 出[で]ます.",
          "の links two nouns rather than marking time before 出[で]ます."
        ]
      ]
    },
    {
      "id": "U03-MR-Q3",
      "objectiveId": "G015",
      "skill": "context",
      "prompt": [
        "Baca percakapan tentang jam buka museum berikut dan pilih partikel yang tepat.",
        "Read this dialogue about museum opening time and choose the right particle."
      ],
      "stem": "A：美術館[びじゅつかん]は何時[なんじ]＿＿ですか。\nB：午前[ごぜん]九時半[くじはん]からです。",
      "options": [
        "から",
        "まで",
        "に",
        "ごろ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 何時[なんじ]から menanyakan jam mulai dan dijawab dengan 九時半[くじはん]から.",
          "Correct. 何時[なんじ]から asks the opening time and pairs with 九時半[くじはん]から."
        ],
        [
          "まで menanyakan jam tutup, sedangkan B menjawab jam buka dengan から.",
          "まで asks closing time, while B answers opening time with から."
        ],
        [
          "に tidak ditempelkan langsung sebelum ですか.",
          "に does not attach directly before ですか."
        ],
        [
          "ごろ menanyakan perkiraan, bukan jam buka resmi yang dijawab dengan から.",
          "ごろ asks for an estimate rather than the official opening time answered with から."
        ]
      ]
    },
    {
      "id": "U03-MR-Q4",
      "objectiveId": "G016",
      "skill": "nuance",
      "prompt": [
        "Baca percakapan tentang batas waktu pendaftaran berikut dan pilih kata yang sesuai.",
        "Read this dialogue about the registration deadline and choose the right word."
      ],
      "stem": "A：テストの申[もう]し込[こ]みはいつ＿＿ですか。\nB：金曜日[きんようび]までですよ。",
      "options": [
        "から",
        "まで",
        "ぐらい",
        "に"
      ],
      "answer": 1,
      "feedback": [
        [
          "から menanyakan waktu mulai, sedangkan B menyebut batas akhir dengan まで.",
          "から asks for the start time, whereas B gives the deadline with まで."
        ],
        [
          "Tepat. いつまで menanyakan batas akhir (“sampai kapan”) dan cocok dengan 金曜日[きんようび]まで.",
          "Correct. いつまで asks “until when” and matches 金曜日[きんようび]まで."
        ],
        [
          "ぐらい menyatakan perkiraan jumlah/durasi, bukan batas akhir.",
          "ぐらい expresses approximate amount/duration, not a deadline."
        ],
        [
          "いつ tidak pernah diikuti partikel に.",
          "いつ never takes the particle に."
        ]
      ]
    },
    {
      "id": "U03-MR-Q5",
      "objectiveId": "G018",
      "skill": "nuance",
      "prompt": [
        "Pilih kata perkiraan yang tepat untuk membedakan titik jam dan lama perjalanan berikut.",
        "Choose the right approximation word to distinguish a clock point from travel duration."
      ],
      "stem": "A：駅[えき]までどのぐらいかかりますか。\nB：歩[ある]いて十五分[じゅうごふん]＿＿です。",
      "options": [
        "ごろ",
        "ぐらい",
        "から",
        "に"
      ],
      "answer": 1,
      "feedback": [
        [
          "ごろ dipakai untuk titik jam (mis. 八時[はちじ]ごろ), bukan lama perjalanan 15 menit.",
          "ごろ is for clock points (e.g., 八時[はちじ]ごろ), not a 15-minute duration."
        ],
        [
          "Tepat. 十五分[じゅうごふん]ぐらい menyatakan perkiraan durasi (“sekitar 15 menit”).",
          "Correct. 十五分[じゅうごふん]ぐらい expresses an approximate duration (“about 15 minutes”)."
        ],
        [
          "から berarti “mulai dari 15 menit”, tidak menjawab pertanyaan durasi.",
          "から means “from 15 minutes” and does not answer a duration question."
        ],
        [
          "に tidak dipakai untuk menyatakan perkiraan durasi sebelum です.",
          "に is not used to express approximate duration before です."
        ]
      ]
    },
    {
      "id": "U03-MR-Q6",
      "objectiveId": "G017",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyebut jam buka kantor pos.",
        "Arrange the four pieces to state the post office hours."
      ],
      "stem": "",
      "starOrder": {
        "before": "郵便局[ゆうびんきょく]は",
        "after": "です。",
        "starSlot": 1
      },
      "correctOrder": [
        "b",
        "a",
        "d",
        "c"
      ],
      "options": [
        "から",
        "九時[くじ]",
        "まで",
        "五時[ごじ]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 郵便局[ゆうびんきょく]は九時[くじ]から五時[ごじ]までです。",
          "Correct. The order is 郵便局[ゆうびんきょく]は九時[くじ]から五時[ごじ]までです。"
        ],
        [
          "九時[くじ] adalah jam buka di slot pertama sebelum から.",
          "九時[くじ] is the opening hour in slot 1 before から."
        ],
        [
          "まで menutup rentang jam layanan di slot terakhir.",
          "まで closes the service hours in the final slot."
        ],
        [
          "五時[ごじ] adalah jam tutup di slot ketiga sebelum まで.",
          "五時[ごじ] is the closing hour in slot 3 before まで."
        ]
      ]
    },
    {
      "id": "U03-MR-Q7",
      "objectiveId": "G014",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyebut jadwal kelas hari Rabu.",
        "Arrange the four pieces to state Wednesday’s class schedule."
      ],
      "stem": "",
      "starOrder": {
        "before": "水曜日[すいようび]の",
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
        "に",
        "クラスは",
        "始[はじ]まります",
        "十時[じゅうじ]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 水曜日[すいようび]のクラスは十時[じゅうじ]に始[はじ]まります。",
          "Correct. The order is 水曜日[すいようび]のクラスは十時[じゅうじ]に始[はじ]まります。"
        ],
        [
          "クラスは menjadi topik kalimat di slot pertama.",
          "クラスは is the sentence topic in slot 1."
        ],
        [
          "始[はじ]まります menutup kalimat di slot terakhir.",
          "始[はじ]まります closes the sentence in the final slot."
        ],
        [
          "十時[じゅうじ] adalah titik jam di slot kedua sebelum に.",
          "十時[じゅうじ] is the clock time in slot 2 before に."
        ]
      ]
    },
    {
      "id": "U03-MR-Q8",
      "objectiveId": "G018",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyebut perkiraan jam pulang setiap hari.",
        "Arrange the four pieces to state roughly what time you return home each day."
      ],
      "stem": "",
      "starOrder": {
        "before": "父[ちち]は",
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
        "ごろ",
        "毎日[まいにち]",
        "帰[かえ]ります",
        "七時[しちじ]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 父[ちち]は毎日[まいにち]七時[しちじ]ごろ帰[かえ]ります。",
          "Correct. The order is 父[ちち]は毎日[まいにち]七時[しちじ]ごろ帰[かえ]ります。"
        ],
        [
          "毎日[まいにち] mengawali keterangan waktu di slot pertama.",
          "毎日[まいにち] opens the time context in slot 1."
        ],
        [
          "帰[かえ]ります menutup kalimat di slot terakhir.",
          "帰[かえ]ります closes the sentence in the final slot."
        ],
        [
          "七時[しちじ] adalah titik jam di slot kedua sebelum ごろ.",
          "七時[しちじ] is the clock hour in slot 2 before ごろ."
        ]
      ]
    },
    {
      "id": "U03-MR-Q9",
      "objectiveId": "G014",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ① (titik jam bangun tidur).",
        "Choose the right particle for blank ① (waking-up clock time)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "に",
        "で",
        "から",
        "を"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 七時[しちじ]に起[お]きます menandai titik waktu tepat saat bangun tidur.",
          "Correct. 七時[しちじ]に起[お]きます marks the exact clock time of waking up."
        ],
        [
          "で tidak menandai titik jam kegiatan 起[お]きます.",
          "で does not mark the clock time of 起[お]きます."
        ],
        [
          "から berarti “mulai dari jam 7”, kurang wajar untuk tindakan sesaat 起[お]きます.",
          "から means “from 7 o’clock,” unnatural for the instant action 起[お]きます."
        ],
        [
          "を menandai objek langsung, bukan titik waktu.",
          "を marks a direct object, not a point in time."
        ]
      ]
    },
    {
      "id": "U03-MR-Q10",
      "objectiveId": "G015",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ② (jam mulai pelajaran).",
        "Choose the right particle for blank ② (class start time)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "まで",
        "から",
        "ぐらい",
        "に"
      ],
      "answer": 1,
      "feedback": [
        [
          "まで menandai batas akhir, bukan jam mulai pukul 9.",
          "まで marks an endpoint, not the 9 o’clock start."
        ],
        [
          "Tepat. 九時[くじ]から menandai jam dimulainya rentang pelajaran.",
          "Correct. 九時[くじ]から marks the start of the class span."
        ],
        [
          "ぐらい menyatakan perkiraan durasi, bukan titik awal rentang.",
          "ぐらい expresses approximate duration, not the start of a span."
        ],
        [
          "に tidak berpasangan dengan まで untuk rentang waktu 〜から〜まで.",
          "に does not pair with まで for a 〜から〜まで time span."
        ]
      ]
    },
    {
      "id": "U03-MR-Q11",
      "objectiveId": "G016",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk bagian ③ (jam selesai pelajaran).",
        "Choose the right particle for blank ③ (class end time)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "から",
        "に",
        "まで",
        "ごろ"
      ],
      "answer": 2,
      "feedback": [
        [
          "から sudah dipakai untuk titik mulai 九時[くじ]から.",
          "から was already used for the start time 九時[くじ]から."
        ],
        [
          "に tidak menutup rentang waktu di depan です.",
          "に cannot close a time span before です."
        ],
        [
          "Tepat. 十二時[じゅうにじ]まで menutup rentang waktu pelajaran yang dimulai pukul 9.",
          "Correct. 十二時[じゅうにじ]まで closes the class span that started at 9."
        ],
        [
          "ごろ menyatakan perkiraan titik jam, bukan batas akhir rentang 〜から〜まで.",
          "ごろ gives an approximate point rather than the end of a 〜から〜まで span."
        ]
      ]
    },
    {
      "id": "U03-MR-Q12",
      "objectiveId": "G018",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih kata perkiraan yang tepat untuk bagian ④ (durasi belajar 2 jam).",
        "Choose the right approximation word for blank ④ (2-hour study duration)."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "ごろ",
        "から",
        "まで",
        "ぐらい"
      ],
      "answer": 3,
      "feedback": [
        [
          "ごろ dipakai untuk titik jam, bukan durasi 二時間[にじかん].",
          "ごろ is used for clock points, not the duration 二時間[にじかん]."
        ],
        [
          "から berarti “mulai dari 2 jam”, tidak sesuai dengan makna perkiraan durasi.",
          "から means “from 2 hours,” which does not express approximate duration."
        ],
        [
          "まで menandai batas akhir, bukan perkiraan “sekitar 2 jam”.",
          "まで marks a limit, not “about 2 hours.”"
        ],
        [
          "Tepat. 二時間[にじかん]ぐらい menyatakan perkiraan durasi belajar sekitar dua jam.",
          "Correct. 二時間[にじかん]ぐらい expresses studying for about two hours."
        ]
      ]
    },
    {
      "id": "U03-MR-Q13",
      "objectiveId": "G017",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Jawab pertanyaan staf tentang jam buka kafe: dari pukul 10 sampai pukul 8.",
        "Answer about the cafe’s opening hours: from 10 o’clock to 8 o’clock."
      ],
      "stem": "",
      "explanation": [
        "Pasangkan 十時[じゅうじ]から dengan 八時[はちじ]まで lalu tutup dengan です.",
        "Pair 十時[じゅうじ]から with 八時[はちじ]まで and close with です."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "このカフェは何時[なんじ]から何時[なんじ]までですか。"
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
            "dari pukul 10 (十時[じゅうじ]) sampai pukul 8 (八時[はちじ]) · sopan",
            "from 10 o’clock (十時[じゅうじ]) to 8 o’clock (八時[はちじ]) · polite"
          ]
        ],
        "accepted": [
          [
            "十時[じゅうじ]から八時[はちじ]までです"
          ],
          [
            "10時[じゅうじ]から8時[はちじ]までです"
          ]
        ],
        "sample": "十時[じゅうじ]から八時[はちじ]までです。",
        "traps": [
          {
            "patterns": [
              "十時[じゅうじ]まで八時[はちじ]からです"
            ],
            "feedback": [
              "Urutannya titik awal memakai から dan titik akhir memakai まで: 十時[じゅうじ]から八時[はちじ]までです.",
              "Use から for the start and まで for the end: 十時[じゅうじ]から八時[はちじ]までです."
            ]
          },
          {
            "patterns": [
              "十時[じゅうじ]に八時[はちじ]までです"
            ],
            "feedback": [
              "Untuk rentang waktu, pakai から di jam buka: 十時[じゅうじ]から八時[はちじ]までです.",
              "For a time span, use から after the opening hour: 十時[じゅうじ]から八時[はちじ]までです."
            ]
          }
        ]
      }
    },
    {
      "id": "U03-MR-Q14",
      "objectiveId": "G018",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi jawaban tentang perkiraan waktu tidurmu: sekitar pukul 11 malam.",
        "Complete the reply about roughly when you go to sleep: around 11 PM."
      ],
      "stem": "",
      "explanation": [
        "Karena 十一時[じゅういちじ] adalah titik jam, gunakan ごろ: 十一時[じゅういちじ]ごろ寝[ね]ます.",
        "Because 十一時[じゅういちじ] is a clock point, use ごろ: 十一時[じゅういちじ]ごろ寝[ね]ます."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "毎晩[まいばん]、何時[なんじ]ごろ寝[ね]ますか。"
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
            "tidur (寝[ね]ます) sekitar pukul 11 (十一時[じゅういちじ] · titik jam)",
            "sleep (寝[ね]ます) around 11 o’clock (十一時[じゅういちじ] · clock point)"
          ]
        ],
        "accepted": [
          [
            "十一時[じゅういちじ]ごろ寝[ね]ます"
          ],
          [
            "十一時[じゅういちじ]ごろです"
          ],
          [
            "11時[じゅういちじ]ごろ寝[ね]ます"
          ],
          [
            "11時[じゅういちじ]ごろです"
          ]
        ],
        "sample": "十一時[じゅういちじ]ごろ寝[ね]ます。",
        "traps": [
          {
            "patterns": [
              "十一時[じゅういちじ]ぐらい寝[ね]ます",
              "十一時[じゅういちじ]ぐらいです"
            ],
            "feedback": [
              "Untuk perkiraan titik jam, gunakan ごろ bukan ぐらい: 十一時[じゅういちじ]ごろ寝[ね]ます.",
              "For an approximate clock point, use ごろ instead of ぐらい: 十一時[じゅういちじ]ごろ寝[ね]ます."
            ]
          },
          {
            "patterns": [
              "十一時間[じゅういちじかん]ごろ寝[ね]ます"
            ],
            "feedback": [
              "十一時間[じゅういちじかん] berarti durasi 11 jam. Untuk pukul 11, pakai 十一時[じゅういちじ]ごろ寝[ね]ます.",
              "十一時間[じゅういちじかん] means an 11-hour duration. For 11 o’clock, use 十一時[じゅういちじ]ごろ寝[ね]ます."
            ]
          }
        ]
      }
    },
    {
      "id": "U03-MR-Q15",
      "objectiveId": "G014",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi kalimat tentang jadwal latihan klub: dimulai pada pukul 4 sore.",
        "Complete this sentence about club practice: it starts at 4 o’clock."
      ],
      "stem": "",
      "explanation": [
        "Tandai titik jam 四時[よじ] dengan に sebelum 始[はじ]まります: 四時[よじ]に始[はじ]まります.",
        "Mark the clock time 四時[よじ] with に before 始[はじ]まります: 四時[よじ]に始[はじ]まります."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "サッカーの練習[れんしゅう]は",
            "after": "。"
          }
        ],
        "cues": [
          [
            "mulai (始[はじ]まります) pada pukul 4 (四時[よじ])",
            "starts (始[はじ]まります) at 4 o’clock (四時[よじ])"
          ]
        ],
        "accepted": [
          [
            "四時[よじ]に始[はじ]まります"
          ],
          [
            "4時[よじ]に始[はじ]まります"
          ],
          [
            "午後[ごご]四時[よじ]に始[はじ]まります"
          ]
        ],
        "sample": "サッカーの練習[れんしゅう]は四時[よじ]に始[はじ]まります。",
        "traps": [
          {
            "patterns": [
              "よんじに始[はじ]まります"
            ],
            "feedback": [
              "Pukul 4 dibaca よじ (bukan よんじ): 四時[よじ]に始[はじ]まります.",
              "4 o’clock is read よじ (not よんじ): 四時[よじ]に始[はじ]まります."
            ]
          },
          {
            "patterns": [
              "四時[よじ]で始[はじ]まります"
            ],
            "feedback": [
              "Titik waktu dimulainya kegiatan memakai に bukan で: 四時[よじ]に始[はじ]まります.",
              "The clock time an event begins takes に rather than で: 四時[よじ]に始[はじ]まります."
            ]
          }
        ]
      }
    }
  ]
};
