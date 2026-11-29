export default {
  "id": "G063",
  "heading": "Menyatakan keadaan lampau dengan でした",
  "definition": "Gunakan N + でした untuk menyampaikan identitas atau keadaan pada masa lalu dengan predikat nomina dalam bentuk sopan afirmatif.",
  "indonesianContrast": "Dalam “Kemarin saya libur”, kata “kemarin” menunjukkan waktu. Dalam kalimat Jepang Ani, 昨日[きのう] menyebut harinya dan でした menandai bahwa status libur itu berlaku pada masa lampau.",
  "meaning": "Ani dan Rin sedang membicarakan kemarin. 昨日[きのう]は menjadikan hari itu topik. 休[やす]み adalah nomina yang menyatakan status hari itu sebagai hari libur, dan でした menempatkan status itu di masa lampau dengan sopan.\n\nKata “saya” pada terjemahan dipahami dari situasi: Ani menjawab pertanyaan Rin tentang jadwal Ani sendiri. Ucapan itu menetapkan keadaan kemarin. Untuk mengetahui jadwal hari ini, kita perlu informasi tambahan.",
  "visual": {
    "kind": "frame",
    "caption": "Baca jawaban Ani dari hari yang dibicarakan sampai bentuk lampau.",
    "items": [
      {
        "label": "Waktu yang dibicarakan",
        "form": "昨日[きのう]は",
        "description": "昨日[きのう]は menunjuk kemarin sebagai topik."
      },
      {
        "label": "Status sebagai nomina",
        "form": "休[やす]み",
        "description": "休[やす]み menyebut status hari itu sebagai hari libur."
      },
      {
        "label": "Bentuk sopan lampau",
        "form": "でした。",
        "description": "でした menempatkan status tersebut pada masa lalu."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan informasi yang ingin kamu sampaikan. Gunakan nomina untuk menyebut status seperti 休[やす]み atau identitas seperti 学生[がくせい].",
      "Tentukan kapan informasi itu berlaku. Sebut waktunya jika perlu, misalnya 昨日[きのう]は atau 去年[きょねん]は. Jika lawan bicara sudah tahu waktunya, kamu bisa langsung menyebut statusnya.",
      "Letakkan でした tepat setelah nomina untuk menyatakan keadaan itu pada masa lampau. Pertahankan nominanya."
    ],
    "borderline": {
      "situation": "Menurut jadwal Ani, ia libur hari Minggu dan Senin. Saat bercakap pada Senin, ia bisa membicarakan salah satu dari dua hari itu.",
      "choice": "Tentang kemarin, Ani berkata 昨日[きのう]は休[やす]みでした。 Tentang hari ini, ia berkata 今日[きょう]は休[やす]みです。",
      "reason": "でした tetap tepat meski Ani masih libur hari ini. Bentuknya mengikuti waktu yang sedang dibicarakan, dan status libur pada kedua hari itu diketahui dari jadwal."
    }
  },
  "comparison": {
    "title": "Status yang sama pada dua waktu",
    "leftLabel": "Jadwal hari ini",
    "rightLabel": "Jadwal kemarin",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "今日[きょう]は休[やす]みです。",
        "right": "昨日[きのう]は休[やす]みでした。"
      },
      {
        "aspect": "Arti",
        "left": "Hari ini saya libur.",
        "right": "Kemarin saya libur."
      },
      {
        "aspect": "Kapan statusnya berlaku?",
        "left": "Ani membicarakan Senin yang sedang berlangsung.",
        "right": "Ani menceritakan hari Minggu yang sudah lewat."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Nao membuka jadwal kerjanya untuk menceritakan akhir pekan kepada Hana. Jadwal itu menunjukkan bahwa Sabtu minggu lalu ia libur.",
      "ja": "先週[せんしゅう]の土曜日[どようび]は休[やす]みでした。",
      "translation": "Sabtu minggu lalu saya libur.",
      "note": "先週[せんしゅう]の土曜日[どようび]は menetapkan Sabtu minggu lalu sebagai topik. 休[やす]みでした memberi tahu status Nao pada hari itu."
    },
    {
      "kind": "dialogue",
      "context": "Kemarin Ken (A) melewati sebuah toko dan melihat pintunya tertutup. Ia bertanya kepada Mei (B), yang sudah membaca jadwal toko dan tahu bahwa toko itu libur kemarin.",
      "ja": "A: 昨日[きのう]、店[みせ]は休[やす]みでしたか。\nB: はい、休[やす]みでした。",
      "translation": "A: Kemarin tokonya tutup?\nB: Iya, tokonya tutup.",
      "note": "店[みせ]は menunjukkan bahwa Ken membicarakan toko. Dalam jawaban Mei, toko dan hari sudah jelas dari pertanyaan. 休[やす]みでした mengonfirmasi bahwa toko itu libur kemarin."
    },
    {
      "kind": "reading",
      "context": "Mio menunjukkan foto kelas yang diambil tahun lalu. Ia menceritakan statusnya dan status Yui saat itu. Ia belum membahas apa yang mereka lakukan sekarang.",
      "ja": "去年[きょねん]は学生[がくせい]でした。ユイさんも学生[がくせい]でした。",
      "translation": "Tahun lalu saya seorang pelajar. Yui juga pelajar saat itu.",
      "note": "学生[がくせい] adalah nomina yang menyebut status Mio dan Yui. 去年[きょねん] pada kalimat pertama memberi kerangka waktu bagi dua kalimat itu. Status mereka sekarang belum diketahui."
    }
  ],
  "production": {
    "prompt": "Tahun lalu Yui bekerja sebagai pegawai toko. Tulis satu kalimat sopan dalam bahasa Jepang yang menyebut Yui dan menyatakan statusnya pada tahun lalu dengan predikat nomina.",
    "given": [
      "ユイさん — Yui",
      "去年[きょねん] — tahun lalu",
      "店員[てんいん] — pegawai toko"
    ],
    "rubric": [
      "Kalimat menyebut Yui dan menetapkan tahun lalu sebagai waktunya.",
      "Statusnya disebut dengan nomina 店員[てんいん].",
      "でした muncul langsung setelah nomina dalam pernyataan sopan afirmatif.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "ユイさんは去年[きょねん]、店員[てんいん]でした。",
    "translation": "Tahun lalu Yui adalah pegawai toko.",
    "note": "ユイさんは menetapkan Yui sebagai topik. 去年[きょねん] menyebut waktunya, 店員[てんいん] menyebut statusnya, dan でした membuat predikatnya sopan dan lampau."
  },
  "questions": [
    {
      "prompt": "Hana sedang menceritakan statusnya sendiri. Tahun lalu ia adalah karyawan perusahaan. Pilih ucapan sopan Hana yang menyatakan statusnya pada waktu itu.",
      "stem": "",
      "options": [
        "今[いま]は会社員[かいしゃいん]です。",
        "去年[きょねん]は会社員[かいしゃいん]でした。",
        "去年[きょねん]は学生[がくせい]でした。",
        "去年[きょねん]は会社員[かいしゃいん]でしたか。"
      ],
      "answer": 1,
      "feedback": [
        "会社員[かいしゃいん] sudah tepat, tetapi 今[いま]は mengarahkan kalimat ke status sekarang. Tugas meminta status tahun lalu.",
        "Tepat. 去年[きょねん] menetapkan waktunya. 会社員[かいしゃいん]でした menyatakan status Hana pada waktu itu.",
        "去年[きょねん] dan でした sudah menunjukkan masa lampau. Nomina 学生[がくせい] menyatakan status pelajar, sedangkan Hana adalah karyawan perusahaan.",
        "か mengubah ucapan menjadi pertanyaan. Tugas meminta pernyataan sopan tentang status yang sudah diketahui."
      ]
    },
    {
      "prompt": "Sora menceritakan statusnya sendiri kepada Nao. Ia hanya mengucapkan kalimat di bawah. Apa yang bisa disimpulkan?",
      "stem": "去年[きょねん]は学生[がくせい]でした。",
      "options": [
        "Sora sudah pasti bukan pelajar sekarang.",
        "Sora sudah pasti masih pelajar sekarang.",
        "Sora pelajar tahun lalu. Statusnya sekarang belum diketahui.",
        "Nao pelajar tahun lalu. Status Sora belum diketahui."
      ],
      "answer": 2,
      "feedback": [
        "でした menyatakan keadaan pada masa lampau. Kalimat Sora belum memberi bukti bahwa statusnya berubah.",
        "Kalimat ini menetapkan status Sora tahun lalu. Untuk mengetahui apakah ia masih pelajar, kita memerlukan informasi tentang sekarang.",
        "Tepat. 去年[きょねん] membatasi fakta itu pada tahun lalu. Ucapan Sora belum menyebut statusnya sekarang.",
        "Sora menceritakan statusnya sendiri. Nao hanya mendengarkan."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menjelaskan cuaca pada hari Sabtu yang lalu.",
      "stem": "",
      "starOrder": {
        "before": "先週[せんしゅう]の",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        0,
        3,
        2
      ],
      "options": [
        "いい",
        "土曜日[どようび]は",
        "でした",
        "天気[てんき]"
      ],
      "answer": 3,
      "feedback": [
        "いい menerangkan 天気[てんき] pada slot kedua.",
        "土曜日[どようび]は menjadi topik waktu di slot pertama.",
        "でした menutup pernyataan nomina lampau sopan di slot terakhir.",
        "Tepat. Urutannya 先週[せんしゅう]の土曜日[どようび]はいい天気[てんき]でした。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa kemarin adalah hari libur sekolah.",
      "stem": "",
      "explanation": "Pasangkan nomina 休[やす]み dengan kopula lampau sopan でした.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "昨日[きのう]は学校[がっこう]の",
            "after": "。"
          }
        ],
        "cues": [
          "hari libur (休[やす]み) · lampau sopan"
        ],
        "accepted": [
          [
            "休[やす]みでした"
          ],
          [
            "やすみでした"
          ]
        ],
        "sample": "昨日[きのう]は学校[がっこう]の休[やす]みでした。",
        "traps": [
          {
            "patterns": [
              "休[やす]みです",
              "やすみです"
            ],
            "feedback": "昨日[きのう] merujuk pada masa lalu, jadi ubah です menjadi でした: 休[やす]みでした."
          },
          {
            "patterns": [
              "休[やす]みかったです",
              "やすみかったです"
            ],
            "feedback": "休[やす]み adalah nomina, bukan kata sifat-i. Gunakan でした: 休[やす]みでした."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya bagaimana cuaca saat piknik kemarin. Jawab dengan sopan bahwa cuaca cerah.",
      "stem": "",
      "explanation": "Pasangkan nomina cuaca 晴[は]れ dengan kopula lampau sopan でした.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "昨日[きのう]のピクニック、天気[てんき]はどうでしたか。"
          }
        ],
        "template": [
          {
            "before": "",
            "after": "。"
          }
        ],
        "cues": [
          "cerah (晴[は]れ) · lampau sopan"
        ],
        "accepted": [
          [
            "晴[は]れでした"
          ],
          [
            "はれでした"
          ],
          [
            "いい天気[てんき]でした"
          ],
          [
            "いいてんきでした"
          ]
        ],
        "sample": "晴[は]れでした。",
        "traps": [
          {
            "patterns": [
              "晴[は]れです",
              "はれです"
            ],
            "feedback": "Untuk menceritakan cuaca kemarin, pakai bentuk lampau 晴[は]れでした."
          },
          {
            "patterns": [
              "晴[は]れかったです",
              "はれかったです"
            ],
            "feedback": "晴[は]れ adalah nomina sehingga langsung diikuti でした: 晴[は]れでした."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan identitas atau status pada waktu lampau dengan predikat nomina afirmatif sopan.",
  "situation": "Pada Senin pagi, Ani dan Rin membicarakan akhir pekan. Mereka sedang membahas hari Minggu, yaitu kemarin. Rin ingin memastikan apakah kemarin Ani libur.",
  "formationPattern": "waktu + は + N + でした",
  "formation": {
    "steps": [
      {
        "from": "休[やす]みです",
        "to": "休[やす]みでした。",
        "note": "Pertahankan 休[やす]み dan ganti です dengan でした."
      }
    ],
    "rows": [
      {
        "base": "休[やす]みです",
        "formed": "休[やす]みでした。",
        "note": "Nomina 休[やす]み menyebut status libur."
      },
      {
        "base": "学生[がくせい]です",
        "formed": "学生[がくせい]でした。",
        "note": "Nomina 学生[がくせい] menyebut status pelajar."
      }
    ],
    "note": "Untuk bertanya, letakkan か setelah predikat lengkap 休[やす]みでした. Dalam jawaban, Ani cukup mengatakan はい、休[やす]みでした。 karena Rin sudah menyebut 昨日[きのう] dalam pertanyaannya."
  },
  "mistakes": [
    {
      "wrong": "昨日[きのう]は休[やす]みです。",
      "right": "昨日[きのう]は休[やす]みでした。",
      "reason": "Ani sedang menceritakan hari liburnya yang sudah lewat. Pertahankan 昨日[きのう]は dan 休[やす]み, lalu ganti です dengan でした.",
      "kind": "context"
    }
  ],
  "summary": [
    "Untuk predikat nomina afirmatif sopan, ganti です dengan でした saat menyatakan keadaan lampau.",
    "Pertahankan nomina yang menyebut status atau identitas. Sebut waktunya jika konteks belum jelas.",
    "Bentuk lampau menyatakan fakta pada waktu yang dibicarakan. Status sekarang perlu diketahui dari konteks atau informasi tambahan."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "昨日[きのう]は休[やす]みでした。",
      "translation": "Kemarin saya libur."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Dari です ke でした",
      "pattern": "waktu + は + N + でした",
      "rows": [
        {
          "use": "Nonlampau. Ani menyebut jadwal hari ini.",
          "ja": "今日[きょう]は休[やす]みです。",
          "translation": "Hari ini saya libur."
        },
        {
          "use": "Lampau. Ani menceritakan jadwal kemarin.",
          "ja": "昨日[きのう]は休[やす]みでした。",
          "translation": "Kemarin saya libur."
        }
      ],
      "note": "Untuk bertanya, letakkan か setelah predikat lengkap 休[やす]みでした. Dalam jawaban, Ani cukup mengatakan はい、休[やす]みでした。 karena Rin sudah menyebut 昨日[きのう] dalam pertanyaannya."
    },
    "examples": {
      "heading": "Status pada waktu lampau",
      "sentence": {
        "label": "Jadwal Sabtu minggu lalu",
        "ja": "先週[せんしゅう]の土曜日[どようび]は休[やす]みでした。",
        "translation": "Sabtu minggu lalu saya libur."
      },
      "dialogue": {
        "label": "Mengonfirmasi jadwal toko",
        "turns": [
          {
            "ja": "A: 昨日[きのう]、店[みせ]は休[やす]みでしたか。",
            "translation": "A: Kemarin tokonya tutup?"
          },
          {
            "ja": "B: はい、休[やす]みでした。",
            "translation": "B: Iya, tokonya tutup."
          }
        ],
        "note": "店[みせ]は menunjukkan bahwa Ken membicarakan toko. Dalam jawaban Mei, toko dan hari sudah jelas dari pertanyaan. 休[やす]みでした mengonfirmasi bahwa toko itu libur kemarin."
      },
      "reading": {
        "label": "Foto kelas dari tahun lalu",
        "ja": "去年[きょねん]は学生[がくせい]でした。ユイさんも学生[がくせい]でした。",
        "translation": "Tahun lalu saya seorang pelajar. Yui juga pelajar saat itu."
      }
    },
    "usage": {
      "heading": "Pilih bentuk sesuai waktunya",
      "steps": [
        "Tentukan informasi yang ingin kamu sampaikan. Gunakan nomina untuk menyebut status seperti 休[やす]み atau identitas seperti 学生[がくせい].",
        "Tentukan kapan informasi itu berlaku. Sebut waktunya jika perlu, misalnya 昨日[きのう]は atau 去年[きょねん]は. Jika lawan bicara sudah tahu waktunya, kamu bisa langsung menyebut statusnya.",
        "Letakkan でした tepat setelah nomina untuk menyatakan keadaan itu pada masa lampau. Pertahankan nominanya."
      ],
      "borderlineTitle": "Saat statusnya tetap sama hari ini",
      "borderline": "Menurut jadwal Ani, ia libur hari Minggu dan Senin. Saat bercakap pada Senin, ia bisa membicarakan salah satu dari dua hari itu. Tentang kemarin, Ani berkata 昨日[きのう]は休[やす]みでした。 Tentang hari ini, ia berkata 今日[きょう]は休[やす]みです。 でした tetap tepat meski Ani masih libur hari ini. Bentuknya mengikuti waktu yang sedang dibicarakan, dan status libur pada kedua hari itu diketahui dari jadwal."
    },
    "comparison": {
      "heading": "Status yang sama pada dua waktu",
      "leftLabel": "Jadwal hari ini",
      "rightLabel": "Jadwal kemarin",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "今日[きょう]は休[やす]みです。",
          "right": "昨日[きのう]は休[やす]みでした。"
        },
        {
          "aspect": "Arti",
          "left": "Hari ini saya libur.",
          "right": "Kemarin saya libur."
        },
        {
          "aspect": "Kapan statusnya berlaku?",
          "left": "Ani membicarakan Senin yang sedang berlangsung.",
          "right": "Ani menceritakan hari Minggu yang sudah lewat."
        }
      ],
      "mistakesHeading": "Sesuaikan bentuk dengan waktu",
      "mistakes": [
        {
          "wrong": "今日[きょう]は休[やす]みです。",
          "right": "昨日[きのう]は休[やす]みでした。",
          "reason": "Kalimat pertama sesuai untuk jadwal hari ini. Ketika waktu yang dimaksud beralih ke kemarin, sebut 昨日[きのう]は dan gunakan でした setelah 休[やす]み.",
          "label": "Alihkan waktu yang dibicarakan",
          "context": "Rin awalnya menanyakan jadwal hari ini. Setelah itu, ia ingin tahu tentang kemarin.",
          "kind": "alternative"
        },
        {
          "wrong": "昨日[きのう]は休[やす]みです。",
          "right": "昨日[きのう]は休[やす]みでした。",
          "reason": "Ani sedang menceritakan hari liburnya yang sudah lewat. Pertahankan 昨日[きのう]は dan 休[やす]み, lalu ganti です dengan でした.",
          "label": "Cocokkan bentuk dengan waktu lampau",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan siapa yang dibicarakan, kapan keadaannya berlaku, dan nomina yang menyebut keadaan itu."
    },
    "summary": {
      "heading": "Sampaikan status lampau dengan sopan",
      "points": [
        "Untuk predikat nomina afirmatif sopan, ganti です dengan でした saat menyatakan keadaan lampau.",
        "Pertahankan nomina yang menyebut status atau identitas. Sebut waktunya jika konteks belum jelas.",
        "Bentuk lampau menyatakan fakta pada waktu yang dibicarakan. Status sekarang perlu diketahui dari konteks atau informasi tambahan."
      ],
      "production": {
        "heading": "Tulis status Yui tahun lalu",
        "prompt": "Tahun lalu Yui bekerja sebagai pegawai toko. Tulis satu kalimat sopan dalam bahasa Jepang yang menyebut Yui dan menyatakan statusnya pada tahun lalu dengan predikat nomina."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**昨日[きのう]は** menjadikan kemarin hari yang dibicarakan. **休[やす]み** adalah nomina yang menyatakan status hari itu sebagai hari libur. **でした** menempatkan status tersebut pada masa lampau dalam ragam sopan.",
        "conclusion": "Ani sedang menjawab pertanyaan tentang jadwalnya sendiri, jadi “Kemarin saya libur” adalah terjemahan yang alami.",
        "note": {
          "heading": "Waktu dan status dalam satu ucapan",
          "body": "昨日[きのう] menetapkan hari yang dimaksud. 休[やす]みでした menyatakan bahwa Ani libur pada hari itu."
        }
      },
      "formation": {
        "intro": "N adalah nomina. Pada contoh Ani, N diisi 休[やす]み. Jadwal Ani menunjukkan ia libur kemarin dan hari ini. Pada dialog di bawah, Rin hanya memastikan jadwal kemarin.",
        "parts": [
          {
            "form": "waktu + は",
            "label": "Hari yang dibicarakan"
          },
          {
            "form": "N",
            "label": "Status sebagai nomina"
          },
          {
            "form": "でした",
            "label": "Penutup sopan lampau"
          }
        ],
        "worked": {
          "parts": [
            "昨日[きのう]は",
            "休[やす]み",
            "でした。"
          ],
          "translation": "Kemarin saya libur."
        },
        "rowsHeading": "Nomina yang sama pada dua waktu",
        "typeNote": "Untuk menyatakan keadaan lampau dengan predikat nomina, ganti です menjadi でした. Nomina 休[やす]み tetap sama. でした menunjukkan bahwa status libur itu berlaku pada waktu lampau yang sedang dibicarakan.",
        "questionHeading": "Rin memastikan jadwal kemarin",
        "turns": [
          {
            "label": "Rin",
            "ja": "A: 昨日[きのう]は休[やす]みでしたか。",
            "translation": "A: Kemarin kamu libur?"
          },
          {
            "label": "Ani",
            "ja": "B: はい、休[やす]みでした。",
            "translation": "B: Iya, saya libur."
          }
        ],
        "noteHeading": "Letak か dan waktu yang sudah jelas"
      },
      "examples": {
        "intro": "Tentukan waktu dan siapa atau apa yang sedang dibicarakan.",
        "sentenceContext": "Nao membuka jadwal kerjanya untuk menceritakan akhir pekan kepada Hana. Jadwal itu menunjukkan bahwa Sabtu minggu lalu ia libur.",
        "dialogueContext": "Kemarin Ken (A) melewati sebuah toko dan melihat pintunya tertutup. Ia bertanya kepada Mei (B), yang sudah membaca jadwal toko dan tahu bahwa toko itu libur kemarin.",
        "readingContext": "Mio menunjukkan foto kelas yang diambil tahun lalu. Ia menceritakan statusnya dan status Yui saat itu. Ia belum membahas apa yang mereka lakukan sekarang.",
        "sentenceNote": "先週[せんしゅう]の土曜日[どようび]は menetapkan Sabtu minggu lalu sebagai topik. 休[やす]みでした memberi tahu status Nao pada hari itu.",
        "readingNote": "学生[がくせい] adalah nomina yang menyebut status Mio dan Yui. 去年[きょねん] pada kalimat pertama memberi kerangka waktu bagi dua kalimat itu. Status mereka sekarang belum diketahui."
      },
      "usage": {
        "intro": "Lihat waktu yang ingin diceritakan dalam ucapan itu.",
        "titles": [
          "Pilih nomina yang sesuai",
          "Tentukan waktunya",
          "Gunakan bentuk lampau sopan"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Cuaca kemarin",
            "ja": "昨日[きのう]は雨[あめ]でした。",
            "translation": "Kemarin hujan."
          },
          {
            "label": "Hari acara minggu lalu",
            "ja": "会議[かいぎ]は先週[せんしゅう]の水曜日[すいようび]でした。",
            "translation": "Rapatnya hari Rabu minggu lalu."
          }
        ]
      },
      "comparison": {
        "intro": "Ani memang libur pada kedua hari. Nomina 休[やす]み tetap sama. Yang berubah adalah hari yang dibicarakan dan bentuk setelah nomina."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G063-Q4",
            "heading": "Sebut status tahun lalu"
          },
          {
            "questionId": "G063-Q5",
            "heading": "Apa yang diketahui tentang sekarang?"
          },
          {
            "questionId": "G063-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G063-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G063-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "ユイさん",
            "translation": "Yui"
          },
          {
            "ja": "去年[きょねん]",
            "translation": "tahun lalu"
          },
          {
            "ja": "店員[てんいん]",
            "translation": "pegawai toko"
          }
        ],
        "rubric": [
          "Kalimat menyebut Yui dan menetapkan tahun lalu sebagai waktunya.",
          "Statusnya disebut dengan nomina 店員[てんいん].",
          "でした muncul langsung setelah nomina dalam pernyataan sopan afirmatif.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Gunakan nama tokoh dan waktu dari situasi. Akhiri predikat nomina dengan bentuk sopan lampau."
      }
    }
  }
};
