const passage = {
  "id": "N5-U01-P1",
  "title": [
    "Perkenalan di kelas bahasa Jepang",
    "Introductions in Japanese class"
  ],
  "segments": [
    "はじめまして。わたし",
    {
      "blank": 1
    },
    "ディナです。インドネシア人[じん]",
    {
      "blank": 2
    },
    "。さくら大学[だいがく]",
    {
      "blank": 3
    },
    "学生[がくせい]です。リナさん",
    {
      "blank": 4
    },
    "学生[がくせい]です。"
  ]
};

export default {
  "id": "U01-MR",
  "unitId": "U01",
  "title": [
    "Mini-review Unit 01 · Perkenalan dan identitas",
    "Unit 01 Mini-review · Introduction and identity"
  ],
  "questions": [
    {
      "id": "U01-MR-Q1",
      "objectiveId": "G001",
      "skill": "context",
      "prompt": [
        "Saat giliran berkenalan di kelas baru, Hana ingin menyebut namanya secara sopan. Pilih ucapan yang tepat.",
        "When it is her turn to introduce herself in a new class, Hana wants to state her name politely. Choose the right reply."
      ],
      "stem": "A：はじめまして。お名前[なまえ]は？\nB：はじめまして。＿＿。",
      "options": [
        "ハナ",
        "ハナです",
        "ですハナ",
        "ハナですか"
      ],
      "answer": 1,
      "feedback": [
        [
          "ハナ saja belum sopan untuk perkenalan di kelas. Tambahkan です.",
          "ハナ alone is not polite for a class introduction. Add です."
        ],
        [
          "Tepat. ハナです menyebut nama dengan sopan pada pertemuan pertama.",
          "Correct. ハナです politely states her name at a first meeting."
        ],
        [
          "です selalu diletakkan di belakang nomina, bukan di depannya.",
          "です always comes after the noun, never before it."
        ],
        [
          "ハナですか berbentuk pertanyaan, bukan pernyataan nama diri.",
          "ハナですか is a question rather than stating your own name."
        ]
      ]
    },
    {
      "id": "U01-MR-Q2",
      "objectiveId": "G002",
      "skill": "nuance",
      "prompt": [
        "Petugas mengira Ken masih pelajar, padahal ia pegawai perusahaan. Pilih penyangkalan sopan yang paling tepat.",
        "The clerk thinks Ken is still a student, though he is a company employee. Choose the best polite negation."
      ],
      "stem": "A：ケンさんは学生[がくせい]ですか。\nB：いいえ、学生[がくせい]＿＿。",
      "options": [
        "です",
        "ですか",
        "ではありません",
        "もあります"
      ],
      "answer": 2,
      "feedback": [
        [
          "です membenarkan bahwa ia pelajar, bertentangan dengan いいえ.",
          "です confirms he is a student, contradicting いいえ."
        ],
        [
          "ですか membentuk pertanyaan, bukan jawaban penyangkalan.",
          "ですか makes a question, not a negative answer."
        ],
        [
          "Tepat. 学生[がくせい]ではありません menyangkal status secara sopan.",
          "Correct. 学生[がくせい]ではありません politely negates the status."
        ],
        [
          "もあります tidak dipakai untuk menyangkal identitas nomina.",
          "もあります is not used to negate noun identity."
        ]
      ]
    },
    {
      "id": "U01-MR-Q3",
      "objectiveId": "G003",
      "skill": "context",
      "prompt": [
        "Baca percakapan tentang anggota baru klub berikut, lalu pilih partikel yang tepat.",
        "Read this conversation about a new club member and choose the right particle."
      ],
      "stem": "A：あちらの人[ひと]はだれですか。\nB：ユタさん＿＿。ユタさん＿＿会社員[かいしゃいん]です。",
      "options": [
        "です ／ は",
        "は ／ です",
        "の ／ は",
        "です ／ の"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. ユタさんです menyebut nama, lalu ユタさんは menandai Yuta sebagai topik kalimat kedua.",
          "Correct. ユタさんです gives his name, then ユタさんは marks Yuta as the topic of the second sentence."
        ],
        [
          "Urutannya terbalik: kalimat pertama butuh penutup です dan kalimat kedua butuh penanda topik は.",
          "The order is reversed: the first sentence needs です and the second needs topic marker は."
        ],
        [
          "の tidak menutup kalimat pertama sebagai pernyataan sopan.",
          "の cannot close the first sentence as a polite statement."
        ],
        [
          "の pada kalimat kedua berarti “pegawai milik Yuta”, bukan menandai Yuta sebagai topik.",
          "の in the second sentence would mean “Yuta’s employee,” not mark Yuta as the topic."
        ]
      ]
    },
    {
      "id": "U01-MR-Q4",
      "objectiveId": "G004",
      "skill": "context",
      "prompt": [
        "Kamu ingin memastikan dengan sopan apakah Pak Sato seorang dokter. Pilih akhir kalimat yang tepat.",
        "You want to politely confirm whether Mr. Sato is a doctor. Choose the right ending."
      ],
      "stem": "A：すみません、佐藤[さとう]さんは医者[いしゃ]＿＿。\nB：はい、そうです。",
      "options": [
        "です",
        "ですか",
        "ではありません",
        "も"
      ],
      "answer": 1,
      "feedback": [
        [
          "です membuat kalimat pernyataan, padahal B menjawab はい、そうです atas sebuah pertanyaan.",
          "です makes a statement, whereas B answers はい、そうです to a question."
        ],
        [
          "Tepat. 医者[いしゃ]ですか memastikan informasi secara sopan.",
          "Correct. 医者[いしゃ]ですか politely asks for confirmation."
        ],
        [
          "ではありません menyangkal, bukan bertanya.",
          "ではありません negates rather than asks."
        ],
        [
          "も tidak dapat menutup kalimat tanya di akhir.",
          "も cannot close a question at the end of a sentence."
        ]
      ]
    },
    {
      "id": "U01-MR-Q5",
      "objectiveId": "G005",
      "skill": "nuance",
      "prompt": [
        "Pilih susunan yang benar untuk mengatakan “guru bahasa Inggris” dalam percakapan berikut.",
        "Choose the right phrase for “English teacher” in this conversation."
      ],
      "stem": "A：スミスさんは何[なん]の先生[せんせい]ですか。\nB：＿＿です。",
      "options": [
        "先生[せんせい]の英語[えいご]",
        "英語[えいご]の先生[せんせい]",
        "英語[えいご]は先生[せんせい]",
        "英語[えいご]も先生[せんせい]"
      ],
      "answer": 1,
      "feedback": [
        [
          "Urutannya terbalik: bidang 英語[えいご] diletakkan di depan, nomina inti 先生[せんせい] di belakang.",
          "The order is reversed: put the subject 英語[えいご] first and the head noun 先生[せんせい] second."
        ],
        [
          "Tepat. 英語[えいご]の先生[せんせい] berarti “guru bahasa Inggris”.",
          "Correct. 英語[えいご]の先生[せんせい] means “English teacher.”"
        ],
        [
          "は menandai topik kalimat, bukan menggabungkan dua nomina dalam satu frasa.",
          "は marks a sentence topic rather than linking two nouns into one phrase."
        ],
        [
          "も berarti “juga”, tidak membentuk frasa “guru bahasa Inggris”.",
          "も means “also” and does not form “English teacher.”"
        ]
      ]
    },
    {
      "id": "U01-MR-Q6",
      "objectiveId": "G003",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk mengenalkan status Maya.",
        "Arrange the four pieces to introduce Maya’s status."
      ],
      "stem": "",
      "starOrder": {
        "before": "あちらの",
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
        "は",
        "マヤさん",
        "留学生[りゅうがくせい]",
        "インドネシアの"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya あちらのマヤさんはインドネシアの留学生[りゅうがくせい]です。",
          "Correct. The order is あちらのマヤさんはインドネシアの留学生[りゅうがくせい]です。"
        ],
        [
          "マヤさん berada di slot pertama sebagai topik kalimat.",
          "マヤさん goes in slot 1 as the sentence topic."
        ],
        [
          "留学生[りゅうがくせい] menjadi nomina inti tepat sebelum です.",
          "留学生[りゅうがくせい] is the head noun right before です."
        ],
        [
          "インドネシアの menerangkan 留学生[りゅうがくせい] pada slot ketiga.",
          "インドネシアの modifies 留学生[りゅうがくせい] in slot 3."
        ]
      ]
    },
    {
      "id": "U01-MR-Q7",
      "objectiveId": "G002",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut menjadi kalimat penyangkalan sopan tentang pekerjaan Taro.",
        "Arrange the four pieces into a polite negative statement about Taro’s job."
      ],
      "stem": "",
      "starOrder": {
        "before": "たろうさんは",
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
        "では",
        "銀行員[ぎんこういん]",
        "ありません",
        "まだ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya たろうさんはまだ銀行員[ぎんこういん]ではありません。",
          "Correct. The order is たろうさんはまだ銀行員[ぎんこういん]ではありません。"
        ],
        [
          "銀行員[ぎんこういん] adalah nomina pekerjaan di slot kedua setelah まだ.",
          "銀行員[ぎんこういん] is the occupation noun in slot 2 after まだ."
        ],
        [
          "ありません menutup penyangkalan sopan di slot terakhir.",
          "ありません closes the polite negation in the final slot."
        ],
        [
          "まだ (“belum”) mengawali predikat di slot pertama.",
          "まだ (“not yet”) starts the predicate in slot 1."
        ]
      ]
    },
    {
      "id": "U01-MR-Q8",
      "objectiveId": "G006",
      "kind": "star-order",
      "skill": "exam",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan bahwa Andi juga mahasiswa Universitas Sakura.",
        "Arrange the four pieces to say that Andi is also a Sakura University student."
      ],
      "stem": "",
      "starOrder": {
        "before": "わたしも学生[がくせい]です。",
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
        "も",
        "アンディさん",
        "学生[がくせい]",
        "さくら大学[だいがく]の"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya アンディさんもさくら大学[だいがく]の学生[がくせい]です。",
          "Correct. The order is アンディさんもさくら大学[だいがく]の学生[がくせい]です。"
        ],
        [
          "アンディさん menempati slot pertama sebelum も.",
          "アンディさん belongs in slot 1 before も."
        ],
        [
          "学生[がくせい] menutup frasa nomina tepat sebelum です.",
          "学生[がくせい] closes the noun phrase right before です."
        ],
        [
          "さくら大学[だいがく]の menerangkan 学生[がくせい] pada slot ketiga.",
          "さくら大学[だいがく]の modifies 学生[がくせい] in slot 3."
        ]
      ]
    },
    {
      "id": "U01-MR-Q9",
      "objectiveId": "G003",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk mengisi bagian ① dalam teks perkenalan.",
        "Choose the right particle for blank ① in the introduction text."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "は",
        "の",
        "か",
        "を"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. わたしは menandai pembicara sebagai topik perkenalan.",
          "Correct. わたしは marks the speaker as the topic of the introduction."
        ],
        [
          "の menghubungkan dua nomina, bukan menandai topik わたし sebelum nama ディナ.",
          "の links two nouns rather than marking わたし as the topic before ディナ."
        ],
        [
          "か adalah penanda tanya di akhir kalimat, bukan di belakang わたし.",
          "か is a sentence-final question marker, not placed after わたし."
        ],
        [
          "を menandai objek langsung kata kerja, tidak dipakai pada kalimat Nです.",
          "を marks a verb’s direct object and is not used in Nです sentences."
        ]
      ]
    },
    {
      "id": "U01-MR-Q10",
      "objectiveId": "G001",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih penutup sopan yang tepat untuk mengisi bagian ② dalam teks.",
        "Choose the right polite ending for blank ② in the text."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "ですか",
        "ではありません",
        "です",
        "の"
      ],
      "answer": 2,
      "feedback": [
        [
          "ですか membuat kalimat tanya, padahal Dina sedang memperkenalkan kebangsaannya sendiri.",
          "ですか turns it into a question, whereas Dina is stating her own nationality."
        ],
        [
          "ではありません menyangkal, padahal teks perkenalan menyatakan fakta positif.",
          "ではありません negates the statement, whereas the introduction states a positive fact."
        ],
        [
          "Tepat. インドネシア人[じん]です menyatakan kebangsaan secara sopan.",
          "Correct. インドネシア人[じん]です politely states nationality."
        ],
        [
          "の tidak dapat menutup kalimat sopan.",
          "の cannot close a polite sentence."
        ]
      ]
    },
    {
      "id": "U01-MR-Q11",
      "objectiveId": "G005",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk mengisi bagian ③ dalam teks.",
        "Choose the right particle for blank ③ in the text."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "は",
        "も",
        "の",
        "か"
      ],
      "answer": 2,
      "feedback": [
        [
          "は memisahkan topik kalimat, bukan menggabungkan nama kampus dengan 学生[がくせい].",
          "は marks a topic rather than linking the university name to 学生[がくせい]."
        ],
        [
          "も berarti “juga”, tidak menghubungkan lembaga dengan status mahasiswa.",
          "も means “also” and does not link an institution to a student status."
        ],
        [
          "Tepat. さくら大学[だいがく]の学生[がくせい] menghubungkan kampus asal dengan status pelajar.",
          "Correct. さくら大学[だいがく]の学生[がくせい] links the university to the student status."
        ],
        [
          "か tidak dipakai untuk menggabungkan dua nomina afiliasi.",
          "か is not used to join two affiliation nouns."
        ]
      ]
    },
    {
      "id": "U01-MR-Q12",
      "objectiveId": "G006",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih partikel yang tepat untuk mengisi bagian ④ karena Rina punya status yang sama dengan Dina.",
        "Choose the right particle for blank ④ since Rina shares Dina’s status."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "の",
        "も",
        "か",
        "へ"
      ],
      "answer": 1,
      "feedback": [
        [
          "の akan berarti “pelajar milik Rina”, bukan “Rina juga pelajar”.",
          "の would mean “Rina’s student,” not “Rina is also a student.”"
        ],
        [
          "Tepat. リナさんも学生[がくせい]です menyatakan bahwa Rina juga pelajar seperti Dina.",
          "Correct. リナさんも学生[がくせい]です states that Rina is also a student like Dina."
        ],
        [
          "か menandai pertanyaan di akhir kalimat, bukan setelah nama orang.",
          "か marks a sentence-final question, not a person’s name."
        ],
        [
          "へ menandai arah perjalanan, bukan kesamaan status.",
          "へ marks travel direction, not a shared status."
        ]
      ]
    },
    {
      "id": "U01-MR-Q13",
      "objectiveId": "G002",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Jawab pertanyaan berikut dengan menyangkal secara sopan bahwa kamu bukan guru.",
        "Answer this question by politely denying that you are a teacher."
      ],
      "stem": "",
      "explanation": [
        "Gunakan nomina 先生[せんせい] + ではありません (atau じゃありません) untuk menyangkal dengan sopan.",
        "Use 先生[せんせい] + ではありません (or じゃありません) to negate politely."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "すみません、日本語[にほんご]の先生[せんせい]ですか。"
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
            "bukan guru (先生[せんせい]) · sopan",
            "not a teacher (先生[せんせい]) · polite"
          ]
        ],
        "accepted": [
          [
            "先生[せんせい]ではありません"
          ],
          [
            "先生[せんせい]じゃありません"
          ],
          [
            "日本語[にほんご]の先生[せんせい]ではありません"
          ],
          [
            "日本語[にほんご]の先生[せんせい]じゃありません"
          ]
        ],
        "sample": "いいえ、先生[せんせい]ではありません。",
        "traps": [
          {
            "patterns": [
              "先生[せんせい]です"
            ],
            "feedback": [
              "いいえ membutuhkan penyangkalan sopan: 先生[せんせい]ではありません.",
              "いいえ requires a polite negation: 先生[せんせい]ではありません."
            ]
          },
          {
            "patterns": [
              "先生[せんせい]ありません",
              "先生[せんせい]ないです"
            ],
            "feedback": [
              "Gunakan bentuk penyangkalan nomina sopan yang utuh: 先生[せんせい]ではありません.",
              "Use the complete polite noun negative: 先生[せんせい]ではありません."
            ]
          }
        ]
      }
    },
    {
      "id": "U01-MR-Q14",
      "objectiveId": "G004",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Tanyakan dengan sopan apakah lawan bicaramu seorang mahasiswa Universitas Sakura.",
        "Politely ask whether your conversation partner is a student at Sakura University."
      ],
      "stem": "",
      "explanation": [
        "Gabungkan さくら大学[だいがく]の学生[がくせい] dengan ですか untuk bertanya sopan.",
        "Combine さくら大学[だいがく]の学生[がくせい] with ですか to ask politely."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "はじめまして。ユキです。"
          }
        ],
        "template": [
          {
            "before": "ユキさんは",
            "after": "。"
          }
        ],
        "cues": [
          [
            "apakah mahasiswa Universitas Sakura (さくら大学[だいがく] · 学生[がくせい])",
            "whether a student at Sakura University (さくら大学[だいがく] · 学生[がくせい])"
          ]
        ],
        "accepted": [
          [
            "さくら大学[だいがく]の学生[がくせい]ですか"
          ]
        ],
        "sample": "ユキさんはさくら大学[だいがく]の学生[がくせい]ですか。",
        "traps": [
          {
            "patterns": [
              "さくら大学[だいがく]の学生[がくせい]です"
            ],
            "feedback": [
              "Tambahkan か di akhir agar menjadi kalimat tanya: さくら大学[だいがく]の学生[がくせい]ですか.",
              "Add か at the end to make it a question: さくら大学[だいがく]の学生[がくせい]ですか."
            ]
          },
          {
            "patterns": [
              "学生[がくせい]のさくら大学[だいがく]ですか"
            ],
            "feedback": [
              "Urutannya nama kampus dulu lalu の + 学生[がくせい]: さくら大学[だいがく]の学生[がくせい]ですか.",
              "Put the university name first, then の + 学生[がくせい]: さくら大学[だいがく]の学生[がくせい]ですか."
            ]
          }
        ]
      }
    },
    {
      "id": "U01-MR-Q15",
      "objectiveId": "G006",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Temanmu baru saja mengatakan bahwa ia pegawai perusahaan. Balas bahwa kamu juga pegawai perusahaan.",
        "Your friend just said they are a company employee. Reply that you are one too."
      ],
      "stem": "",
      "explanation": [
        "Gunakan わたしも (menggantikan は) diikuti 会社員[かいしゃいん]です.",
        "Use わたしも (replacing は) followed by 会社員[かいしゃいん]です."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "わたしは会社員[かいしゃいん]です。"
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
            "saya (わたし) juga pegawai perusahaan (会社員[かいしゃいん])",
            "I (わたし) am also a company employee (会社員[かいしゃいん])"
          ]
        ],
        "accepted": [
          [
            "わたしも会社員[かいしゃいん]です"
          ],
          [
            "私[わたし]も会社員[かいしゃいん]です"
          ]
        ],
        "sample": "わたしも会社員[かいしゃいん]です。",
        "traps": [
          {
            "patterns": [
              "わたしは会社員[かいしゃいん]です",
              "私[わたし]は会社員[かいしゃいん]です"
            ],
            "feedback": [
              "Ganti は dengan も untuk menyampaikan “juga”: わたしも会社員[かいしゃいん]です.",
              "Replace は with も to convey “also”: わたしも会社員[かいしゃいん]です."
            ]
          },
          {
            "patterns": [
              "わたしはも会社員[かいしゃいん]です",
              "私[わたし]はも会社員[かいしゃいん]です"
            ],
            "feedback": [
              "も menggantikan は secara langsung: わたしも会社員[かいしゃいん]です.",
              "も replaces は directly: わたしも会社員[かいしゃいん]です."
            ]
          }
        ]
      }
    }
  ]
};
