export default {
  "id": "G052",
  "heading": "Berbagi kesan dan mengecek informasi dengan ね",
  "definition": "Tambahkan ね di akhir pernyataan sopan untuk mengajak lawan bicara berbagi kesan atau memastikan informasi bersama.",
  "indonesianContrast": "Dalam adegan ini, “ya” pada “Supnya enak, ya” membantu menyampaikan ajakan Ani untuk berbagi kesan. Terjemahan ね menyesuaikan nada percakapan dan kadang cukup tersirat.",
  "meaning": "Ani dan Rin sama-sama sudah mencicipi supnya. Ani menjadikan sup itu topik dengan このスープは, lalu menyampaikan penilaian 美味[おい]しいです. Dengan ね, Ani mengajak Rin menanggapi kesan itu.\n\nRin menjawab はい、本当[ほんとう]に美味[おい]しいです。 Jawaban itulah yang menunjukkan bahwa Rin setuju. Partikel ね menyampaikan ajakan untuk berbagi kesan, sementara tanggapan Rin bisa saja berbeda.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti ucapan Ani dari hal yang dinilai sampai ajakan berbagi kesan.",
    "items": [
      {
        "label": "Topik",
        "form": "このスープは",
        "description": "Ani membicarakan sup yang sudah mereka cicipi."
      },
      {
        "label": "Predikat sopan",
        "form": "美味[おい]しいです",
        "description": "Ani menilai bahwa supnya enak."
      },
      {
        "label": "Ajakan berbagi kesan",
        "form": "ね。",
        "description": "ね mengajak Rin menanggapi penilaian Ani."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Lihat apa yang bisa diketahui kedua orang. Mereka mungkin sudah mencoba hidangan yang sama atau sedang membaca catatan reservasi yang sama.",
      "Tentukan tujuanmu. Untuk berbagi kesan, sebut penilaianmu. Untuk mengecek informasi bersama, sebut fakta yang ingin dipastikan, misalnya jam reservasi.",
      "Gunakan predikat sopan, lalu tambahkan ね. Perhatikan tanggapan teman untuk tahu apakah ia setuju, mengonfirmasi, atau punya penilaian berbeda."
    ],
    "borderline": {
      "situation": "Ani sudah mencicipi sup, tetapi Rin belum. Ketika Ani menyebut rasanya, Rin belum bisa menilai sup dari pengalamannya sendiri.",
      "choice": "Ani bisa menyampaikan kesannya dengan このスープは美味[おい]しいです。 Jika ia memakai bentuk dengan ね, kalimatnya tetap gramatikal.",
      "reason": "Dalam situasi itu, Rin belum bisa menyetujui penilaian berdasarkan rasa yang ia alami sendiri. Setelah mencicipinya, Rin punya dasar untuk menanggapi kesan Ani."
    }
  },
  "comparison": {
    "title": "Penilaian yang sama, tujuan yang berbeda",
    "leftLabel": "Menyampaikan penilaian",
    "rightLabel": "Mengajak berbagi kesan",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "このスープは美味[おい]しいです。",
        "right": "このスープは美味[おい]しいですね。"
      },
      {
        "aspect": "Arti",
        "left": "Supnya enak.",
        "right": "Supnya enak, ya."
      },
      {
        "aspect": "Tujuan Ani",
        "left": "Mengatakan bahwa ia merasa supnya enak.",
        "right": "Mengatakan bahwa supnya enak sambil mengajak Rin menanggapi kesan itu."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Mio dan Sora baru selesai mencicipi ramen di kedai yang sama. Mio menyukai rasanya dan menyampaikan kesannya kepada Sora.",
      "ja": "ここのラーメンは美味[おい]しいですね。",
      "translation": "Ramen di sini enak, ya.",
      "note": "ここのラーメン menunjuk ramen di kedai itu. Mio menambahkan ね karena Sora juga sudah mencicipinya dan bisa memberi tanggapan sendiri."
    },
    {
      "kind": "dialogue",
      "context": "Yui (A) dan Nao (B) duduk di restoran yang sama. Suasananya tenang. Yui mengomentari suasananya, lalu Nao menanggapi.",
      "ja": "A: このレストランは静[しず]かですね。\nB: そうですね。",
      "translation": "A: Restoran ini tenang, ya.\nB: Iya, betul.",
      "note": "ね pada 静[しず]かですね mengajak Nao berbagi kesan tentang suasananya. Pada giliran Nao, そう merujuk pada kesan Yui. そうですね。 menjadi tanggapan setuju dalam percakapan ini."
    },
    {
      "kind": "reading",
      "context": "Ken dan Mei membaca konfirmasi reservasi restoran yang sama. Di lembar konfirmasi, tertulis bahwa reservasi mereka untuk besok pukul tujuh. Ken membacakan harinya lalu mengecek jamnya bersama Mei.",
      "ja": "予約[よやく]は明日[あした]です。七時[しちじ]ですね。",
      "translation": "Reservasinya besok. Pukul tujuh, ya.",
      "note": "Ken menyebut hari reservasi pada kalimat pertama. Pada 七時[しちじ]ですね, ia memakai ね untuk memastikan jam reservasi yang sama-sama bisa mereka baca."
    }
  ],
  "production": {
    "prompt": "Kamu dan Mei sudah mencicipi roti yang sama. Menurutmu rotinya enak. Tulis satu ucapan sopan dalam bahasa Jepang untuk mengajak Mei berbagi kesan itu.",
    "given": [
      "パン — roti",
      "美味[おい]しい — enak"
    ],
    "rubric": [
      "Penilaian tentang roti memakai predikat sopan yang menyatakan “enak”.",
      "ね ditulis setelah predikat yang sudah lengkap.",
      "Ucapan sesuai dengan situasi ketika kamu dan Mei sudah sama-sama mencicipi roti.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "このパンは美味[おい]しいですね。",
    "translation": "Roti ini enak, ya.",
    "note": "このパンは menunjukkan roti yang sama-sama dicicipi. 美味[おい]しいです menyatakan penilaian dengan sopan. ね mengajak Mei menanggapi kesan itu."
  },
  "questions": [
    {
      "prompt": "Hana dan Nao baru mencicipi kari yang sama. Hana merasa karinya enak. Ia ingin secara jelas mengajak Nao berbagi kesan dengan satu ucapan sopan. Kalimat mana yang sesuai?",
      "stem": "",
      "options": [
        "このカレーは美味[おい]しいです。",
        "このカレーは美味[おい]しいですね。",
        "このカレーは美味[おい]しいですか。",
        "このスープは美味[おい]しいですね。"
      ],
      "answer": 1,
      "feedback": [
        "Kalimat ini wajar untuk menyampaikan penilaian Hana. Tujuan tugasnya juga mengajak Nao berbagi kesan, yang ditunjukkan dengan ね.",
        "Tepat. 美味[おい]しいです menyatakan karinya enak. ね mengajak Nao ikut menanggapi kesan Hana.",
        "ですか membentuk pertanyaan langsung tentang rasa kari. Hana sudah punya penilaian dan ingin membagikannya.",
        "ね sudah menunjukkan ajakan berbagi kesan. Namun, このスープ berarti sup ini, sedangkan Hana membicarakan kari."
      ]
    },
    {
      "prompt": "Nao dan Aya sudah mencicipi salad. Nao mengatakan kalimat berikut. Aya belum menanggapi. Apa yang dapat dipahami dari ね?",
      "stem": "このサラダは美味[おい]しいですね。",
      "options": [
        "Aya sudah menyatakan bahwa saladnya enak.",
        "Nao belum menilai rasa salad.",
        "Nao mengajak Aya berbagi kesan tentang rasa salad.",
        "Aya wajib menjawab dengan “ya” atau “tidak”."
      ],
      "answer": 2,
      "feedback": [
        "Aya belum menjawab. Persetujuannya baru bisa diketahui dari tanggapannya.",
        "Nao sudah memberi penilaian dengan 美味[おい]しいです. ね mengarahkan penilaian itu kepada Aya.",
        "Tepat. Nao mengajak Aya menanggapi kesannya karena Aya juga sudah mencicipi salad.",
        "ね membuka ruang bagi tanggapan. Aya bisa menyampaikan kesannya sendiri tanpa harus memilih jawaban “ya” atau “tidak”."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk berbagi kesan dengan teman bahwa kari di kedai ini sangat enak.",
      "stem": "",
      "starOrder": {
        "before": "この店[みせ]のカレーは",
        "after": "。",
        "starSlot": 3
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "です",
        "本当[ほんとう]に",
        "ね",
        "美味[おい]しい"
      ],
      "answer": 2,
      "feedback": [
        "です menempati slot ketiga sebelum partikel akhir ね.",
        "本当[ほんとう]に (“sungguh”) mengawali predikat di slot pertama.",
        "Tepat. Urutannya この店[みせ]のカレーは本当[ほんとう]に美味[おい]しいですね。",
        "美味[おい]しい mengikuti 本当[ほんとう]に di slot kedua."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Kamu dan temanmu sedang duduk di restoran yang sama. Ajak dia menyetujui bahwa restoran ini tenang.",
      "stem": "",
      "explanation": "Tambahkan partikel akhir ね setelah 静[しず]かです untuk mencari kesepahaman: 静[しず]かですね.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "このレストランは",
            "after": "。"
          }
        ],
        "cues": [
          "tenang (静[しず]か) · mengajak teman setuju"
        ],
        "accepted": [
          [
            "静[しず]かですね"
          ],
          [
            "しずかですね"
          ]
        ],
        "sample": "このレストランは静[しず]かですね。",
        "traps": [
          {
            "patterns": [
              "静[しず]かですよ",
              "しずかですよ"
            ],
            "feedback": "よ dipakai untuk memberi tahu informasi baru. Karena kalian sama-sama merasakan suasananya, gunakan ね: 静[しず]かですね."
          },
          {
            "patterns": [
              "静[しず]かですか",
              "しずかですか"
            ],
            "feedback": "か membentuk pertanyaan. Untuk berbagi kesan bersama, gunakan ね: 静[しず]かですね."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Kamu dan temanmu sama-sama mencicipi kue yang sama, lalu temanmu memujinya. Balas dengan menyetujui rasanya.",
      "stem": "",
      "explanation": "Gunakan 美味[おい]しいですね untuk berbagi kesan yang sama dengan lawan bicara.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "わあ、おいしい！"
          }
        ],
        "template": [
          {
            "before": "はい、このケーキは本当[ほんとう]に",
            "after": "。"
          }
        ],
        "cues": [
          "enak (美味[おい]しい) · berbagi kesan yang sama"
        ],
        "accepted": [
          [
            "美味[おい]しいですね"
          ],
          [
            "おいしいですね"
          ]
        ],
        "sample": "はい、このケーキは本当[ほんとう]に美味[おい]しいですね。",
        "traps": [
          {
            "patterns": [
              "美味[おい]しいですよ",
              "おいしいですよ"
            ],
            "feedback": "Temanmu sudah mencicipi kuenya sendiri. Gunakan ね untuk menyetujui kesan bersama: 美味[おい]しいですね."
          },
          {
            "patterns": [
              "美味[おい]しいですか",
              "おいしいですか"
            ],
            "feedback": "か menanyakan rasa seolah kamu belum tahu. Gunakan ね untuk menyetujui: 美味[おい]しいですね."
          }
        ]
      }
    }
  ],
  "goal": "Memakai ね setelah predikat sopan untuk berbagi kesan atau mengecek informasi bersama.",
  "situation": "Ani dan Rin makan di restoran. Mereka sudah mencicipi sup yang mereka pesan. Ani merasa supnya enak dan ingin mendengar apakah Rin merasakan hal yang sama.",
  "formationPattern": "topik + は + predikat sopan + ね",
  "formation": {
    "steps": [
      {
        "from": "このスープは美味[おい]しいです",
        "to": "このスープは美味[おい]しいですね。",
        "note": "Pertahankan kata sifat dan です. Tambahkan ね setelah です untuk mengajak Rin berbagi kesan."
      }
    ],
    "rows": [
      {
        "base": "美味[おい]しいです",
        "formed": "美味[おい]しいですね。",
        "note": "ね mengajak berbagi kesan tentang rasa."
      },
      {
        "base": "静[しず]かです",
        "formed": "静[しず]かですね。",
        "note": "ね mengajak berbagi kesan tentang suasana."
      },
      {
        "base": "七時[しちじ]です",
        "formed": "七時[しちじ]ですね。",
        "note": "ね mengajak memastikan waktu dari catatan yang sama."
      }
    ],
    "note": "Letakkan ね langsung setelah predikat yang sudah lengkap, sebelum tanda akhir kalimat. Pertahankan です pada bentuk sopan yang sedang dilatih."
  },
  "mistakes": [
    {
      "wrong": "このスープは美味[おい]しいねです。",
      "right": "このスープは美味[おい]しいですね。",
      "reason": "Ani tetap ingin mengatakan bahwa supnya enak sambil mengajak Rin berbagi kesan. Lengkapi dulu 美味[おい]しいです, lalu letakkan ね di akhir.",
      "kind": "form"
    }
  ],
  "summary": [
    "Tambahkan ね setelah predikat sopan yang sudah lengkap.",
    "Gunakan ね untuk mengajak lawan bicara berbagi kesan atau untuk memastikan informasi yang sama-sama bisa diketahui.",
    "Perhatikan tanggapan lawan bicara untuk tahu apakah ia benar-benar setuju."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "このスープは美味[おい]しいですね。",
      "translation": "Supnya enak, ya."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Tambahkan ね setelah predikat sopan",
      "pattern": "topik + は + predikat sopan + ね",
      "rows": [
        {
          "use": "い-adjektiva + ですね · berbagi kesan tentang rasa sup",
          "ja": "このスープは美味[おい]しいですね。",
          "translation": "Supnya enak, ya."
        },
        {
          "use": "な-adjektiva + ですね · berbagi kesan tentang suasana restoran",
          "ja": "このレストランは静[しず]かですね。",
          "translation": "Restoran ini tenang, ya."
        },
        {
          "use": "Nomina + ですね · memastikan jam reservasi",
          "ja": "七時[しちじ]ですね。",
          "translation": "Pukul tujuh, ya."
        }
      ],
      "note": "Letakkan ね langsung setelah predikat yang sudah lengkap, sebelum tanda akhir kalimat. Pertahankan です pada bentuk sopan yang sedang dilatih."
    },
    "examples": {
      "heading": "Kesan dan informasi bersama",
      "sentence": {
        "label": "Kesan tentang ramen",
        "ja": "ここのラーメンは美味[おい]しいですね。",
        "translation": "Ramen di sini enak, ya."
      },
      "dialogue": {
        "label": "Tanggapan tentang suasana",
        "turns": [
          {
            "ja": "A: このレストランは静[しず]かですね。",
            "translation": "A: Restoran ini tenang, ya."
          },
          {
            "ja": "B: そうですね。",
            "translation": "B: Iya, betul."
          }
        ],
        "note": "ね pada 静[しず]かですね mengajak Nao berbagi kesan tentang suasananya. Pada giliran Nao, そう merujuk pada kesan Yui. そうですね。 menjadi tanggapan setuju dalam percakapan ini."
      },
      "reading": {
        "label": "Cek catatan reservasi",
        "ja": "予約[よやく]は明日[あした]です。七時[しちじ]ですね。",
        "translation": "Reservasinya besok. Pukul tujuh, ya."
      }
    },
    "usage": {
      "heading": "Periksa apa yang sama-sama diketahui",
      "steps": [
        "Lihat apa yang bisa diketahui kedua orang. Mereka mungkin sudah mencoba hidangan yang sama atau sedang membaca catatan reservasi yang sama.",
        "Tentukan tujuanmu. Untuk berbagi kesan, sebut penilaianmu. Untuk mengecek informasi bersama, sebut fakta yang ingin dipastikan, misalnya jam reservasi.",
        "Gunakan predikat sopan, lalu tambahkan ね. Perhatikan tanggapan teman untuk tahu apakah ia setuju, mengonfirmasi, atau punya penilaian berbeda."
      ],
      "borderlineTitle": "Jika teman belum mencicipi sup",
      "borderline": "Ani sudah mencicipi sup, tetapi Rin belum. Ketika Ani menyebut rasanya, Rin belum bisa menilai sup dari pengalamannya sendiri. Ani bisa menyampaikan kesannya dengan このスープは美味[おい]しいです。 Jika ia memakai bentuk dengan ね, kalimatnya tetap gramatikal. Dalam situasi itu, Rin belum bisa menyetujui penilaian berdasarkan rasa yang ia alami sendiri. Setelah mencicipinya, Rin punya dasar untuk menanggapi kesan Ani."
    },
    "comparison": {
      "heading": "Penilaian yang sama, tujuan yang berbeda",
      "leftLabel": "Menyampaikan penilaian",
      "rightLabel": "Mengajak berbagi kesan",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "このスープは美味[おい]しいです。",
          "right": "このスープは美味[おい]しいですね。"
        },
        {
          "aspect": "Arti",
          "left": "Supnya enak.",
          "right": "Supnya enak, ya."
        },
        {
          "aspect": "Tujuan Ani",
          "left": "Mengatakan bahwa ia merasa supnya enak.",
          "right": "Mengatakan bahwa supnya enak sambil mengajak Rin menanggapi kesan itu."
        }
      ],
      "mistakesHeading": "Sesuaikan tujuan dan urutan kata",
      "mistakes": [
        {
          "wrong": "このスープは美味[おい]しいです。",
          "right": "このスープは美味[おい]しいですね。",
          "reason": "Ucapan pertama wajar untuk menyampaikan penilaian. Jika Ani juga ingin mengajak Rin berbagi kesan, ia dapat menambahkan ね setelah です.",
          "label": "Ajak Rin menanggapi",
          "context": "Ani sudah menyampaikan pendapatnya tentang sup. Ia ingin membuka percakapan tentang rasa sup dengan Rin, yang juga sudah mencicipinya.",
          "kind": "alternative"
        },
        {
          "wrong": "このスープは美味[おい]しいねです。",
          "right": "このスープは美味[おい]しいですね。",
          "reason": "Ani tetap ingin mengatakan bahwa supnya enak sambil mengajak Rin berbagi kesan. Lengkapi dulu 美味[おい]しいです, lalu letakkan ね di akhir.",
          "label": "Perbaiki letak ね",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan apa yang sudah dialami atau diketahui bersama dan untuk apa penutur memakai ね."
    },
    "summary": {
      "heading": "Berbagi kesan dengan ね",
      "points": [
        "Tambahkan ね setelah predikat sopan yang sudah lengkap.",
        "Gunakan ね untuk mengajak lawan bicara berbagi kesan atau untuk memastikan informasi yang sama-sama bisa diketahui.",
        "Perhatikan tanggapan lawan bicara untuk tahu apakah ia benar-benar setuju."
      ],
      "production": {
        "heading": "Bagikan kesanmu kepada Mei",
        "prompt": "Kamu dan Mei sudah mencicipi roti yang sama. Menurutmu rotinya enak. Tulis satu ucapan sopan dalam bahasa Jepang untuk mengajak Mei berbagi kesan itu."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**このスープは** menetapkan sup sebagai topik. **美味[おい]しいです** menyampaikan penilaian Ani bahwa supnya enak. **ね** mengajak Rin menanggapi kesan itu.",
        "conclusion": "Rin juga sudah mencicipi supnya. Ia menjawab はい、本当[ほんとう]に美味[おい]しいです。 Dalam percakapan ini, jawaban Rin menunjukkan bahwa ia setuju.",
        "note": {
          "heading": "Dari mana kita tahu Rin setuju?",
          "body": "Sebelum Rin menjawab, kita hanya tahu bahwa Ani mengajaknya berbagi kesan. Setelah mendengar jawaban Rin, kita tahu bahwa ia juga merasa supnya enak."
        }
      },
      "formation": {
        "intro": "Mulailah dengan pernyataan sopan. Ani memakai topik このスープは dan predikat 美味[おい]しいです. Dalam percakapan di bawah, ia menambahkan ね karena Rin sudah mencicipi sup yang sama.",
        "parts": [
          {
            "form": "topik + は",
            "label": "Hal yang dibicarakan"
          },
          {
            "form": "predikat sopan",
            "label": "Penilaian atau informasi"
          },
          {
            "form": "ね",
            "label": "Ajakan menanggapi"
          }
        ],
        "worked": {
          "parts": [
            "このスープは",
            "美味[おい]しいです",
            "ね。"
          ],
          "translation": "Supnya enak, ya."
        },
        "rowsHeading": "Pakai ね dengan predikat yang sudah dipelajari",
        "typeNote": "美味[おい]しいです sudah menjadi predikat sopan. Setelah ditambah ね, bentuknya menjadi 美味[おい]しいですね. Pada predikat nomina 七時[しちじ]です, letaknya sama: 七時[しちじ]ですね.",
        "questionHeading": "Perhatikan tanggapan Rin",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: このスープは美味[おい]しいですね。",
            "translation": "A: Supnya enak, ya."
          },
          {
            "label": "Rin",
            "ja": "B: はい、本当[ほんとう]に美味[おい]しいです。",
            "translation": "B: Iya, enak sekali."
          }
        ],
        "noteHeading": "Tempatkan ね di akhir"
      },
      "examples": {
        "intro": "Perhatikan apakah ね mengajak lawan bicara berbagi kesan atau memastikan informasi.",
        "sentenceContext": "Mio dan Sora baru selesai mencicipi ramen di kedai yang sama. Mio menyukai rasanya dan menyampaikan kesannya kepada Sora.",
        "dialogueContext": "Yui (A) dan Nao (B) duduk di restoran yang sama. Suasananya tenang. Yui mengomentari suasananya, lalu Nao menanggapi.",
        "readingContext": "Ken dan Mei membaca konfirmasi reservasi restoran yang sama. Di lembar konfirmasi, tertulis bahwa reservasi mereka untuk besok pukul tujuh. Ken membacakan harinya lalu mengecek jamnya bersama Mei.",
        "sentenceNote": "ここのラーメン menunjuk ramen di kedai itu. Mio menambahkan ね karena Sora juga sudah mencicipinya dan bisa memberi tanggapan sendiri.",
        "readingNote": "Ken menyebut hari reservasi pada kalimat pertama. Pada 七時[しちじ]ですね, ia memakai ね untuk memastikan jam reservasi yang sama-sama bisa mereka baca."
      },
      "usage": {
        "intro": "Pertimbangkan apa yang sudah dialami atau bisa diperiksa oleh lawan bicara.",
        "titles": [
          "Periksa pengalaman atau informasi bersama",
          "Pilih kesan atau fakta yang ingin dibicarakan",
          "Tambahkan ね dan perhatikan tanggapan"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Mengomentari cuaca bersama",
            "ja": "今日[きょう]は暖[あたた]かいですね。",
            "translation": "Hari ini hangat ya."
          },
          {
            "label": "Menyepakati suasana tempat",
            "ja": "この喫茶店[きっさてん]は静[しず]かですね。",
            "translation": "Kedai kopi ini tenang ya."
          }
        ]
      },
      "comparison": {
        "intro": "Ani dan Rin sudah sama-sama mencicipi sup. Pada kedua ucapan, Ani tetap menilai supnya enak. Dengan ね, ajakannya agar Rin ikut menanggapi menjadi lebih jelas.",
        "closingHeading": "Terjemahkan sesuai percakapan",
        "closing": "Dalam percakapan ini, “ya” membantu menyampaikan ajakan Ani. Pada situasi lain, “kan” juga bisa cocok. Pilih terjemahan berdasarkan nada dan hubungan penutur. Kadang ajakannya sudah terasa tanpa kata tambahan."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G052-Q4",
            "heading": "Berbagi kesan tentang kari"
          },
          {
            "questionId": "G052-Q5",
            "heading": "Apa yang ditunjukkan oleh ね?"
          },
          {
            "questionId": "G052-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G052-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G052-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "パン",
            "translation": "roti"
          },
          {
            "ja": "美味[おい]しい",
            "translation": "enak"
          }
        ],
        "rubric": [
          "Penilaian tentang roti memakai predikat sopan yang menyatakan “enak”.",
          "ね ditulis setelah predikat yang sudah lengkap.",
          "Ucapan sesuai dengan situasi ketika kamu dan Mei sudah sama-sama mencicipi roti.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Susun dulu penilaian dalam bentuk sopan, lalu tambahkan partikel yang mengajak Mei ikut menanggapi."
      }
    }
  }
};
