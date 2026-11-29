const passage = {
  "id": "N4-U20-P1",
  "title": [
    "Pemberitahuan seminar akhir pekan",
    "Weekend seminar announcement"
  ],
  "segments": [
    "市民[しみん]センターのお知[し]らせ",
    {
      "blank": 1
    },
    "、今週[こんしゅう]の日曜日[にちようび]に防災[ぼうさい]",
    {
      "blank": 2
    },
    "の講演会[こうえんかい]が開[ひら]かれるそうです。参加[さんか]を希望[きぼう]する",
    {
      "blank": 3
    },
    "、前日[ぜんじつ]までに申込書[もうしこみしょ]を提出[ていしゅつ]してください。定員[ていいん]は百名[ひゃくめい]なので、まだ席[せき]が空[あ]いている",
    {
      "blank": 4
    },
    "。詳[くわ]しい案内[あんない]が必要[ひつよう]な方[かた]は、受付[うけつけ]までお声[こえ]をかけください。"
  ]
};

export default {
  "id": "U20-MR",
  "unitId": "U20",
  "title": [
    "Mini-review Unit 20 · Pengumuman dan bahasa Jepang praktis",
    "Unit 20 Mini-review · Announcements and practical Japanese"
  ],
  "questions": [
    {
      "id": "U20-MR-Q1",
      "objectiveId": "G134",
      "skill": "form",
      "prompt": [
        "Pilih penghubung yang tepat sebelum はずです untuk nomina 休[やす]み.",
        "Choose the right connector before はずです for the noun 休[やす]み."
      ],
      "stem": "今日[きょう]は祝日[しゅくじつ]だから、市役所[しやくしょ]は＿＿はずです。",
      "options": [
        "休[やす]みの",
        "休[やす]みな",
        "休[やす]み",
        "休[やす]みだ"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Nomina memakai の sebelum はずです: 休[やす]みのはずです.",
          "Correct. Nouns take の before はずです: 休[やす]みのはずです."
        ],
        [
          "休[やす]み adalah nomina, bukan kata sifat な.",
          "休[やす]み is a noun, not a な-adjective."
        ],
        [
          "Jangan hilangkan の antara nomina dan はずです.",
          "Do not omit の between a noun and はずです."
        ],
        [
          "だ tidak dipakai sebelum はずです.",
          "だ is not used before はずです."
        ]
      ]
    },
    {
      "id": "U20-MR-Q2",
      "objectiveId": "G135",
      "skill": "nuance",
      "prompt": [
        "Pilih akhir kalimat yang paling tepat untuk menolak kemungkinan secara tegas berdasarkan fakta.",
        "Choose the best ending to firmly reject a possibility based on facts."
      ],
      "stem": "彼[かれ]は昨日[きのう]ずっと大阪[おおさか]にいたので、東京[とうきょう]の店[みせ]にいた＿＿。",
      "options": [
        "はずがありません",
        "はずです",
        "場合[ばあい]は",
        "によると"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. はずがありません menolak kemungkinan bahwa dia ada di Tokyo kemarin.",
          "Correct. はずがありません firmly rejects the possibility that he was in Tokyo yesterday."
        ],
        [
          "はずです berarti “seharusnya ada di sana”, bertentangan dengan fakta Osaka.",
          "はずです means “should have been there,” contradicting the Osaka fact."
        ],
        [
          "場合[ばあい]は menetapkan syarat kasus, tidak menutup kalimat.",
          "場合[ばあい]は sets a condition and does not close the sentence."
        ],
        [
          "によると mengutip sumber berita, tidak menutup kalimat.",
          "によると cites a source and does not close the sentence."
        ]
      ]
    },
    {
      "id": "U20-MR-Q3",
      "objectiveId": "G136",
      "skill": "form",
      "prompt": [
        "Pilih penghubung yang tepat sebelum 場合[ばあい]は untuk kata sifat な 必要[ひつよう].",
        "Choose the right connector before 場合[ばあい]は for な-adjective 必要[ひつよう]."
      ],
      "stem": "領収書[りょうしゅうしょ]が＿＿場合[ばあい]は、受付[うけつけ]でお申[もう]し出[で]ください。",
      "options": [
        "必要[ひつよう]な",
        "必要[ひつよう]の",
        "必要[ひつよう]だ",
        "必要[ひつよう]"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Kata sifat な memakai な sebelum 場合[ばあい]は: 必要[ひつよう]な場合[ばあい]は.",
          "Correct. な-adjectives take な before 場合[ばあい]は: 必要[ひつよう]な場合[ばあい]は."
        ],
        [
          "の dipakai untuk nomina, sedangkan 必要[ひつよう] adalah kata sifat な.",
          "の is for nouns, whereas 必要[ひつよう] is a な-adjective."
        ],
        [
          "だ tidak dipakai sebelum 場合[ばあい]は.",
          "だ is not used before 場合[ばあい]は."
        ],
        [
          "Kata sifat な memerlukan な sebelum nomina 場合[ばあい].",
          "な-adjectives require な before the noun 場合[ばあい]."
        ]
      ]
    },
    {
      "id": "U20-MR-Q4",
      "objectiveId": "G139",
      "skill": "form",
      "prompt": [
        "Pilih bentuk verba yang tepat sebelum いただけませんか untuk permintaan sopan.",
        "Choose the right verb form before いただけませんか for a polite request."
      ],
      "stem": "すみません、こちらの書類[しょるい]を＿＿いただけませんか。",
      "options": [
        "確認[かくにん]して",
        "確認[かくにん]し",
        "確認[かくにん]する",
        "確認[かくにん]します"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Selalu gunakan bentuk て sebelum いただけませんか: 確認[かくにん]していただけませんか.",
          "Correct. Always use the て-form before いただけませんか: 確認[かくにん]していただけませんか."
        ],
        [
          "Akar ます dipakai pada ご確認[かくにん]ください, bukan sebelum いただけませんか.",
          "The ます-stem is for ご確認[かくにん]ください, not before いただけませんか."
        ],
        [
          "Bentuk kamus tidak dapat langsung diikuti いただけませんか.",
          "The dictionary form cannot attach directly to いただけませんか."
        ],
        [
          "Bentuk ます tidak dipakai sebelum いただけませんか.",
          "The ます-form cannot precede いただけませんか."
        ]
      ]
    },
    {
      "id": "U20-MR-Q5",
      "objectiveId": "G140",
      "skill": "context",
      "prompt": [
        "Pilih bentuk permintaan hormat yang lengkap dan tepat kepada petugas.",
        "Choose the complete, accurate respectful request to a clerk."
      ],
      "stem": "すみません、駅[えき]までの行[い]き方[かた]を＿＿。",
      "options": [
        "教[おし]えてくださいませんか",
        "教[おし]えてくださいません",
        "教[おし]えくださいませんか",
        "教[おし]えてあげませんか"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Bentuk て + くださいませんか (dengan か) adalah permintaan hormat yang benar.",
          "Correct. て-form + くださいませんか (with か) is the proper respectful request."
        ],
        [
          "Tanpa か, kalimat berubah menjadi pernyataan negatif bukan permintaan.",
          "Without か, it becomes a negative statement instead of a request."
        ],
        [
          "Sebelum くださいませんか wajib bentuk て 教[おし]えて.",
          "Before くださいませんか you must use て-form 教[おし]えて."
        ],
        [
          "あげませんか berarti menawarkan bantuan, salah arah.",
          "あげませんか offers help instead of requesting it."
        ]
      ]
    },
    {
      "id": "U20-MR-Q6",
      "objectiveId": "G135",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menolak kemungkinan bahwa surat penting itu dibuang.",
        "Arrange the four pieces to reject the possibility that the important letter was thrown away."
      ],
      "stem": "",
      "starOrder": {
        "before": "大切[たいせつ]な手紙[てがみ]だから、",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "捨[す]てた",
        "母[はは]が",
        "はずが",
        "ありません"
      ],
      "correctOrder": [
        "b",
        "a",
        "c",
        "d"
      ],
      "answer": 2,
      "feedback": [
        [
          "捨[す]てた adalah bentuk biasa lampau di slot kedua.",
          "捨[す]てた is the plain past verb in slot 2."
        ],
        [
          "母[はは]が adalah subjek di slot pertama.",
          "母[はは]が is the subject in slot 1."
        ],
        [
          "Tepat. Urutannya 大切[たいせつ]な手紙[てがみ]だから、母[はは]が捨[す]てたはずがありません。",
          "Correct. The order is 大切[たいせつ]な手紙[てがみ]だから、母[はは]が捨[す]てたはずがありません。"
        ],
        [
          "ありません menutup penolakan tegas di slot terakhir.",
          "ありません closes the strong denial in the final slot."
        ]
      ]
    },
    {
      "id": "U20-MR-Q7",
      "objectiveId": "G137",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk menyatakan kamu ingin berdiskusi tentang rencana perjalanan.",
        "Arrange the four pieces to say you want to discuss the trip schedule."
      ],
      "stem": "",
      "starOrder": {
        "before": "みんなで",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "について",
        "話[はな]し合[あ]いましょう",
        "旅行[りょこう]の",
        "予定[よてい]"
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
          "Tepat. Urutannya みんなで旅行[りょこう]の予定[よてい]について話[はな]し合[あ]いましょう。",
          "Correct. The order is みんなで旅行[りょこう]の予定[よてい]について話[はな]し合[あ]いましょう。"
        ],
        [
          "話[はな]し合[あ]いましょう menutup ajakan diskusi di slot terakhir.",
          "話[はな]し合[あ]いましょう closes the discussion in the final slot."
        ],
        [
          "旅行[りょこう]の menerangkan jadwal di slot pertama.",
          "旅行[りょこう]の modifies schedule in slot 1."
        ],
        [
          "予定[よてい] menyebut topik rencana di slot kedua.",
          "予定[よてい] names the schedule in slot 2."
        ]
      ]
    },
    {
      "id": "U20-MR-Q8",
      "objectiveId": "G138",
      "kind": "star-order",
      "skill": "form",
      "prompt": [
        "Susun empat potongan berikut untuk mengutip koran bahwa jembatan baru akan selesai tahun depan.",
        "Arrange the four pieces to cite the newspaper saying a new bridge will be completed next year."
      ],
      "stem": "",
      "starOrder": {
        "before": "今朝[けさ]の",
        "after": "。",
        "starSlot": 2
      },
      "options": [
        "新[あたら]しい橋[はし]が",
        "によると、",
        "できるそうです",
        "新聞[しんぶん]"
      ],
      "correctOrder": [
        "d",
        "b",
        "a",
        "c"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. Urutannya 今朝[けさ]の新聞[しんぶん]によると、新[あたら]しい橋[はし]ができるそうです。",
          "Correct. The order is 今朝[けさ]の新聞[しんぶん]によると、新[あたら]しい橋[はし]ができるそうです。"
        ],
        [
          "によると、 menandai sumber berita di slot kedua.",
          "によると、 marks the news source in slot 2."
        ],
        [
          "できるそうです menutup laporan kabar di slot terakhir.",
          "できるそうです closes the hearsay report in the final slot."
        ],
        [
          "新聞[しんぶん] menyebut sumber koran di slot pertama.",
          "新聞[しんぶん] names the newspaper in slot 1."
        ]
      ]
    },
    {
      "id": "U20-MR-Q9",
      "objectiveId": "G138",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (1) untuk mengutip pengumuman pusat warga sebagai sumber informasi.",
        "Choose the best option for blank (1) citing the civic center’s notice as the source."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 1
      },
      "options": [
        "によると",
        "について",
        "によって",
        "の場合[ばあい]は"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. お知[し]らせによると berpasangan dengan 開[ひら]かれるそうです di akhir kalimat.",
          "Correct. お知[し]らせによると pairs with 開[ひら]かれるそうです at the end."
        ],
        [
          "について berarti “tentang”, tidak mengutip sumber.",
          "について means “about,” not citing a source."
        ],
        [
          "によって berarti “oleh/tergantung”, tidak cocok dengan そうです.",
          "によって means “by/depending on,” not pairing with そうです."
        ],
        [
          "の場合[ばあい]は berarti “apabila kasus…”.",
          "の場合[ばあい]は means “in the case of…”."
        ]
      ]
    },
    {
      "id": "U20-MR-Q10",
      "objectiveId": "G137",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (2) untuk menyebut topik seminar tentang penanggulangan bencana.",
        "Choose the best option for blank (2) naming the seminar topic of disaster preparedness."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 2
      },
      "options": [
        "について",
        "によると",
        "によって",
        "はず"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 防災[ぼうさい]についての講演会[こうえんかい] berarti seminar tentang penanggulangan bencana.",
          "Correct. 防災[ぼうさい]についての講演会[こうえんかい] means a lecture about disaster preparedness."
        ],
        [
          "によると tidak diikuti の講演会[こうえんかい].",
          "によると cannot precede の講演会[こうえんかい]."
        ],
        [
          "によって tidak menyatakan topik pembahasan seminar.",
          "によって does not introduce a lecture topic."
        ],
        [
          "はず tidak menyambung topik ke nomina.",
          "はず does not link a topic to a noun."
        ]
      ]
    },
    {
      "id": "U20-MR-Q11",
      "objectiveId": "G136",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (3) untuk menetapkan aturan bagi pihak yang ingin ikut serta.",
        "Choose the best option for blank (3) setting the rule for those who wish to attend."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 3
      },
      "options": [
        "場合[ばあい]は",
        "場所[ばしょ]は",
        "はずは",
        "によると"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 参加[さんか]を希望[きぼう]する場合[ばあい]は menetapkan prosedur bagi pendaftar.",
          "Correct. 参加[さんか]を希望[きぼう]する場合[ばあい]は states the procedure for applicants."
        ],
        [
          "場所[ばしょ]は berarti “tempat”, bukan “apabila ingin ikut”.",
          "場所[ばしょ]は means “place,” not “in case you wish to attend.”"
        ],
        [
          "はずは tidak menetapkan prosedur pengumuman.",
          "はずは does not set an announcement rule."
        ],
        [
          "によると menandai sumber berita, bukan syarat pendaftaran.",
          "によると cites a source, not a registration condition."
        ]
      ]
    },
    {
      "id": "U20-MR-Q12",
      "objectiveId": "G134",
      "kind": "cloze",
      "skill": "context",
      "prompt": [
        "Pilih pengisi rumpang (4) untuk perkiraan logis berdasarkan kapasitas 100 orang.",
        "Choose the best option for blank (4) expressing a logical expectation based on the 100-seat capacity."
      ],
      "stem": "",
      "cloze": {
        passage,
        "blank": 4
      },
      "options": [
        "はずです",
        "はずがありません",
        "場合[ばあい]は",
        "について"
      ],
      "answer": 0,
      "feedback": [
        [
          "Tepat. 定員[ていいん]は百名[ひゃくめい]なので、まだ席[せき]が空[あ]いているはずです adalah perkiraan logis.",
          "Correct. 定員[ていいん]は百名[ひゃくめい]なので、まだ席[せき]が空[あ]いているはずです is a logical expectation."
        ],
        [
          "はずがありません justru berarti mustahil masih ada kursi kosong.",
          "はずがありません means there cannot be any open seats."
        ],
        [
          "場合[ばあい]は tidak dapat menutup kalimat di sini.",
          "場合[ばあい]は cannot end the sentence here."
        ],
        [
          "について tidak dapat menutup kalimat di sini.",
          "について cannot end the sentence here."
        ]
      ]
    },
    {
      "id": "U20-MR-Q13",
      "objectiveId": "G136",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi pengumuman resmi berikut: apabila hujan (雨[あめ]), acara akan dibatalkan.",
        "Complete this official notice: in case of rain (雨[あめ]), the event will be canceled."
      ],
      "stem": "",
      "explanation": [
        "Nomina memakai の sebelum 場合[ばあい]は: 雨[あめ]の場合[ばあい]は.",
        "Nouns take の before 場合[ばあい]は: 雨[あめ]の場合[ばあい]は."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "",
            "after": "、運動会[うんどうかい]は中止[ちゅうし]になります。"
          }
        ],
        "cues": [
          [
            "apabila hujan (雨[あめ] + 場合[ばあい]は)",
            "in case of rain (雨[あめ] + 場合[ばあい]は)"
          ]
        ],
        "accepted": [
          [
            "雨[あめ]の場合[ばあい]は"
          ],
          [
            "あめのばあいは"
          ]
        ],
        "sample": "雨[あめ]の場合[ばあい]は、運動会[うんどうかい]は中止[ちゅうし]になります。",
        "traps": [
          {
            "patterns": [
              "雨[あめ]場合[ばあい]は",
              "あめばあいは"
            ],
            "feedback": [
              "Nomina 雨[あめ] memerlukan の sebelum 場合[ばあい]は: 雨[あめ]の場合[ばあい]は.",
              "Noun 雨[あめ] requires の before 場合[ばあい]は: 雨[あめ]の場合[ばあい]は."
            ]
          },
          {
            "patterns": [
              "雨[あめ]の場所[ばしょ]は",
              "あめのばしょは"
            ],
            "feedback": [
              "Pakai 場合[ばあい]は (kasus/keadaan), bukan 場所[ばしょ]は (tempat).",
              "Use 場合[ばあい]は (case), not 場所[ばしょ]は (place)."
            ]
          }
        ]
      }
    },
    {
      "id": "U20-MR-Q14",
      "objectiveId": "G139",
      "kind": "production",
      "skill": "exam",
      "prompt": [
        "Kamu mengirim pesan sopan kepada panitia agar mereka mengirim denah lokasi lewat email (送[おく]る + ていただけませんか).",
        "You message the organizers to politely ask them to email the venue map (送[おく]る + ていただけませんか)."
      ],
      "stem": "",
      "explanation": [
        "Golongan 1 送[おく]る → 送[おく]っていただけませんか.",
        "Group 1 送[おく]る → 送[おく]っていただけませんか."
      ],
      "production": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "会場[かいじょう]の地図[ちず]がご必要[ひつよう]でしたらお知[し]らせください。"
          }
        ],
        "template": [
          {
            "before": "すみません、メールで地図[ちず]を",
            "after": "。"
          }
        ],
        "cues": [
          [
            "bisakah Anda mengirimkan (送[おく]る + ていただけませんか)",
            "could you please send (送[おく]る + ていただけませんか)"
          ]
        ],
        "accepted": [
          [
            "送[おく]っていただけませんか"
          ],
          [
            "おくっていただけませんか"
          ]
        ],
        "sample": "すみません、メールで地図[ちず]を送[おく]っていただけませんか。",
        "traps": [
          {
            "patterns": [
              "送[おく]るいただけませんか",
              "おくるいただけませんか"
            ],
            "feedback": [
              "Ubah 送[おく]る ke bentuk て 送[おく]って sebelum いただけませんか.",
              "Change 送[おく]る to て-form 送[おく]って before いただけませんか."
            ]
          },
          {
            "patterns": [
              "送[おく]っていただけません",
              "おくっていただけません"
            ],
            "feedback": [
              "Tambahkan partikel tanya か di akhir permintaan: 送[おく]っていただけませんか.",
              "Add question particle か at the end: 送[おく]っていただけませんか."
            ]
          }
        ]
      }
    },
    {
      "id": "U20-MR-Q15",
      "objectiveId": "G140",
      "kind": "production",
      "skill": "application",
      "prompt": [
        "Lengkapi permintaan hormat kepada guru: bersediakah Anda memeriksa esai ini (見[み]る + てくださいませんか)?",
        "Complete this respectful request to a teacher: would you kindly look over this essay (見[み]る + てくださいませんか)?"
      ],
      "stem": "",
      "explanation": [
        "Golongan 2 見[み]る → 見[み]てくださいませんか.",
        "Group 2 見[み]る → 見[み]てくださいませんか."
      ],
      "production": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "先生[せんせい]、こちらの作文[さくぶん]を少[すこ]し",
            "after": "。"
          }
        ],
        "cues": [
          [
            "bersediakah Anda melihat (見[み]る + てくださいませんか)",
            "would you kindly look at (見[み]る + てくださいませんか)"
          ]
        ],
        "accepted": [
          [
            "見[み]てくださいませんか"
          ],
          [
            "みてくださいませんか"
          ]
        ],
        "sample": "先生[せんせい]、こちらの作文[さくぶん]を少[すこ]し見[み]てくださいませんか。",
        "traps": [
          {
            "patterns": [
              "見[み]るくださいませんか",
              "みるくださいませんか"
            ],
            "feedback": [
              "Ubah 見[み]る ke bentuk て 見[み]て sebelum くださいませんか.",
              "Change 見[み]る to て-form 見[み]て before くださいませんか."
            ]
          },
          {
            "patterns": [
              "見[み]てくださいません",
              "みてくださいません"
            ],
            "feedback": [
              "Tambahkan か di akhir agar menjadi permintaan: 見[み]てくださいませんか.",
              "Add か at the end to make it a request: 見[み]てくださいませんか."
            ]
          }
        ]
      }
    }
  ]
};
