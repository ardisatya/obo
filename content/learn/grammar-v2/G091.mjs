export default {
  "id": "G091",
  "heading": "Menjelaskan letak benda di sebelah kanan atau kiri",
  "definition": "Gunakan Nの右[みぎ] atau Nの左[ひだり] untuk menyebut posisi di sebelah kanan atau kiri suatu benda. N adalah benda acuan yang dipakai untuk menentukan posisinya.",
  "indonesianContrast": "Dalam bahasa Indonesia, kita menyebut “kanan meja”, dengan sisi lebih dulu. Dalam 机[つくえ]の右[みぎ], benda acuannya muncul lebih dulu, lalu の dan sisinya.",
  "meaning": "**本棚[ほんだな]は** menyebut benda yang dicari. **机[つくえ]の右[みぎ]に** memberi tahu lokasinya di sebelah kanan meja. **あります** menyatakan bahwa rak buku ada di lokasi itu.\n\nRina bisa menemukan rak buku dengan melihat ke kanan dari meja pada foto. Ani dan Rina melihat foto dengan orientasi yang sama. Dalam jawaban Ani, “kanan” mengikuti sisi kanan pada foto. Kalimatnya memberi tahu sisi, sementara jarak persisnya belum diketahui.",
  "visual": {
    "kind": "frame",
    "caption": "Tiga bagian dalam jawaban Ani.",
    "items": [
      {
        "label": "Benda yang dicari",
        "form": "本棚[ほんだな]は",
        "description": "Rak buku adalah benda yang letaknya ditanyakan Rina."
      },
      {
        "label": "Posisi relatif",
        "form": "机[つくえ]の右[みぎ]に",
        "description": "Di sebelah kanan meja pada foto."
      },
      {
        "label": "Predikat keberadaan",
        "form": "あります。",
        "description": "Rak buku berada di posisi itu."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Mulai dari benda yang letaknya ingin diketahui. Saat Rina mencari rak buku, jawaban Ani dimulai dengan 本棚[ほんだな]は.",
      "Pilih patokan yang mudah ditemukan bersama. Pada foto kamar Ani, meja menjadi acuan, sehingga frasa lokasinya dimulai dengan 机[つくえ]の.",
      "Gunakan sisi kiri dan kanan pada foto atau denah yang sama. Jika melihat kamar langsung, tentukan dari sisi mana kalian melihatnya.",
      "Dari acuan itu, lihat sisi benda yang dicari. Pilih 右[みぎ] atau 左[ひだり], lalu tandai lokasi dengan に sebelum あります."
    ],
    "borderline": {
      "situation": "Ani dan Rina berdiri berhadapan. Sebuah kursi berada di sisi kanan tubuh Ani dan di sisi kiri tubuh Rina.",
      "choice": "Mereka menyepakati satu foto yang diambil dari posisi Ani dengan kamera menghadap Rina. Pada foto itu, susunannya dari kiri ke kanan adalah meja, lalu kursi.",
      "reason": "Dengan membaca sisi pada foto, keduanya dapat menyepakati bahwa kursi ada di sebelah kanan meja. Jika masing-masing memakai sisi tubuh sendiri, arah yang disebut bisa berbeda."
    }
  },
  "comparison": {
    "title": "Satu foto, dua cara menjelaskan posisinya",
    "leftLabel": "Letak rak buku",
    "rightLabel": "Letak meja",
    "rows": [
      {
        "aspect": "Kalimat",
        "left": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
        "right": "机[つくえ]は本棚[ほんだな]の左[ひだり]にあります。"
      },
      {
        "aspect": "Arti",
        "left": "Rak buku ada di sebelah kanan meja.",
        "right": "Meja ada di sebelah kiri rak buku."
      },
      {
        "aspect": "Benda acuan",
        "left": "Meja",
        "right": "Rak buku"
      },
      {
        "aspect": "Sisi pada foto",
        "left": "Kanan dari meja",
        "right": "Kiri dari rak buku"
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Mio dan Rina melihat foto kamar hotel yang diambil dari pintu. Dari kiri ke kanan pada foto tampak lampu dan meja kecil. Mio menjelaskan letak lampunya.",
      "ja": "ランプは小[ちい]さいテーブルの左[ひだり]にあります。",
      "translation": "Lampu ada di sebelah kiri meja kecil.",
      "note": "ランプ adalah benda yang dicari dan 小[ちい]さいテーブル menjadi acuannya. 左[ひだり] menunjuk sisi kiri meja kecil sesuai orientasi foto dari pintu."
    },
    {
      "kind": "dialogue",
      "context": "Nao (A) dan Ren (B) menghadap meja dari sisi yang sama. Dari kiri ke kanan tampak kotak dan gelas. Nao meminta Ren menunjukkan gelasnya.",
      "ja": "A: コップはどこにありますか。\nB: 箱[はこ]の右[みぎ]にあります。",
      "translation": "A: Gelasnya ada di mana?\nB: Ada di sebelah kanan kotak.",
      "note": "Ren menyebut 箱[はこ] sebagai acuan dan 右[みぎ] sebagai sisi gelas. Karena pertanyaannya sudah menyebut コップ, Ren cukup menyampaikan lokasinya."
    },
    {
      "kind": "reading",
      "context": "Pada denah kamar tamu, arah kiri dan kanan mengikuti sisi halaman yang sedang dilihat. Catatan berikut memakai ranjang sebagai patokan.",
      "ja": "かごはベッドの左[ひだり]にあります。椅子[いす]はベッドの右[みぎ]にあります。",
      "translation": "Keranjang ada di sebelah kiri ranjang. Kursi ada di sebelah kanan ranjang.",
      "note": "ベッド menjadi acuan pada kedua kalimat. 左[ひだり] menempatkan keranjang di kiri dan 右[みぎ] menempatkan kursi di kanan. Urutan pada denah dari kiri ke kanan adalah keranjang, ranjang, lalu kursi."
    }
  ],
  "production": {
    "prompt": "Lihat foto kamar dari arah pintu. Dari kiri ke kanan tampak koper, ranjang, lalu meja. Dengan kiri dan kanan pada foto itu, tulis satu kalimat sopan yang menjelaskan letak koper dengan ranjang sebagai acuan.",
    "given": [
      "スーツケース — koper",
      "ベッド — ranjang",
      "テーブル — meja"
    ],
    "rubric": [
      "Kalimat menjelaskan letak koper dengan ranjang sebagai acuan.",
      "Sisi yang dipilih cocok dengan urutan benda pada foto.",
      "Frasa posisi diikuti に dan kalimat berakhir dengan あります。"
    ],
    "sample": "スーツケースはベッドの左[ひだり]にあります。",
    "translation": "Koper ada di sebelah kiri ranjang.",
    "note": "スーツケースは menunjukkan bahwa yang dicari adalah koper. Foto meletakkan koper di kiri ranjang, jadi gunakan ベッドの左[ひだり]に sebagai lokasi."
  },
  "questions": [
    {
      "prompt": "Gunakan sisi kiri dan kanan pada foto kamar Mio. Dari kiri ke kanan tampak lampu, kotak, lalu jam. Pilih kalimat yang menjawab letak jam dengan kotak sebagai acuan.",
      "stem": "",
      "options": [
        "時計[とけい]は箱[はこ]の左[ひだり]にあります。",
        "時計[とけい]は箱[はこ]の右[みぎ]にあります。",
        "箱[はこ]は時計[とけい]の右[みぎ]にあります。",
        "ランプは箱[はこ]の左[ひだり]にあります。"
      ],
      "answer": 1,
      "feedback": [
        "時計[とけい] dan 箱[はこ] sudah berperan tepat. Pada foto, jam berada di kanan kotak.",
        "Tepat. Kotak menjadi acuan sebelum の. Jam berada di sebelah kanannya pada foto.",
        "Kalimat ini membahas letak kotak dengan jam sebagai acuan. Pada foto, kotak berada di kiri jam.",
        "Posisi lampu sesuai foto. Yang ditanyakan pada soal ini adalah letak jam."
      ]
    },
    {
      "prompt": "Pada denah kamar, urutan dari kiri ke kanan adalah kursi, tas, lalu rak. Baca kalimat berikut. Sekarang jelaskan letak kursi dengan tas sebagai acuan sambil mempertahankan kiri dan kanan pada denah itu.",
      "stem": "かばんは椅子[いす]の右[みぎ]にあります。",
      "options": [
        "椅子[いす]はかばんの右[みぎ]にあります。",
        "かばんは椅子[いす]の左[ひだり]にあります。",
        "椅子[いす]はかばんの左[ひだり]にあります。",
        "椅子[いす]は棚[たな]の左[ひだり]にあります。"
      ],
      "answer": 2,
      "feedback": [
        "Kursi dan tas sudah bertukar peran. Sisinya juga perlu berbalik karena pada denah kursi berada di kiri tas.",
        "Kalimat ini masih menjelaskan letak tas. Arah yang disebut juga tidak cocok dengan posisi tas pada denah.",
        "Tepat. Setelah tas menjadi acuan, kursi berada di sebelah kirinya. Susunan bendanya tetap sama.",
        "Kursi memang berada di kiri rak. Soal meminta lokasi relatif terhadap tas."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa vas bunga ada di sebelah kiri televisi.",
      "stem": "",
      "starOrder": {
        "before": "花瓶[かびん]は",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        0,
        3,
        2,
        1
      ],
      "options": [
        "テレビ",
        "にあります",
        "左[ひだり]",
        "の"
      ],
      "answer": 2,
      "feedback": [
        "テレビ menjadi benda acuan di slot pertama sebelum の.",
        "にあります menutup kalimat letak benda di slot terakhir.",
        "Tepat. Urutannya 花瓶[かびん]はテレビの左[ひだり]にあります。",
        "の menghubungkan テレビ dengan 左[ひだり] di slot kedua."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Jelaskan bahwa lampu meja berada di sebelah kanan komputer.",
      "stem": "",
      "explanation": "Susun benda acuan パソコン diikuti の + 右[みぎ].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "ランプは",
            "after": "にあります。"
          }
        ],
        "cues": [
          "di sebelah kanan komputer (パソコン)"
        ],
        "accepted": [
          [
            "パソコンの右[みぎ]"
          ],
          [
            "パソコンのみぎ"
          ]
        ],
        "sample": "ランプはパソコンの右[みぎ]にあります。",
        "traps": [
          {
            "patterns": [
              "パソコン右[みぎ]",
              "パソコンみぎ"
            ],
            "feedback": "Sisipkan partikel の di antara パソコン dan 右[みぎ]: パソコンの右[みぎ]."
          },
          {
            "patterns": [
              "パソコンの左[ひだり]",
              "パソコンのひだり"
            ],
            "feedback": "左[ひだり] berarti “kiri”. Untuk “kanan”, gunakan 右[みぎ]: パソコンの右[みぎ]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah jam ada di kanan atau kiri rak buku. Jawab bahwa jam ada di sebelah kiri rak buku.",
      "stem": "",
      "explanation": "Pasangkan の + 左[ひだり] setelah 本棚[ほんだな].",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "時計[とけい]は本棚[ほんだな]の右[みぎ]ですか、左[ひだり]ですか。"
          }
        ],
        "template": [
          {
            "before": "本棚[ほんだな]",
            "after": "にあります。"
          }
        ],
        "cues": [
          "di sebelah kiri (rak buku)"
        ],
        "accepted": [
          [
            "の左[ひだり]"
          ],
          [
            "のひだり"
          ]
        ],
        "sample": "本棚[ほんだな]の左[ひだり]にあります。",
        "traps": [
          {
            "patterns": [
              "左[ひだり]",
              "ひだり"
            ],
            "feedback": "Jangan lupa partikel の setelah 本棚[ほんだな]: の左[ひだり]."
          },
          {
            "patterns": [
              "の右[みぎ]",
              "のみぎ"
            ],
            "feedback": "右[みぎ] berarti “kanan”. Untuk “kiri”, gunakan の左[ひだり]."
          }
        ]
      }
    }
  ],
  "goal": "Menjelaskan posisi benda di kanan atau kiri suatu acuan dari sudut pandang yang disepakati.",
  "situation": "Ani menunjukkan foto kamarnya kepada Rina. Mereka memakai kiri dan kanan pada foto yang sama. Dari kiri ke kanan tampak ranjang, meja, lalu rak buku. Rina bertanya letak rak bukunya.",
  "formationPattern": "XはNの右[みぎ]／左[ひだり]にあります。",
  "formation": {
    "steps": [
      {
        "from": "机[つくえ]",
        "to": "机[つくえ]の右[みぎ]に",
        "note": "Sebut acuan sebelum の, pilih sisinya pada foto, lalu tambahkan に untuk menandai lokasi."
      }
    ],
    "rows": [
      {
        "base": "机[つくえ]の右[みぎ]",
        "formed": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
        "note": "Pada foto, rak buku berada di kanan meja."
      },
      {
        "base": "机[つくえ]の左[ひだり]",
        "formed": "ベッドは机[つくえ]の左[ひだり]にあります。",
        "note": "Pada foto, ranjang berada di kiri meja."
      }
    ],
    "note": "Saat yang ditanyakan letak ranjang, jawaban dimulai dengan ベッドは. Saat yang ditanyakan isi area kanan meja, jawaban dimulai dengan posisi. 本棚[ほんだな]が kemudian menyebut benda yang ada di sana."
  },
  "mistakes": [
    {
      "wrong": "机[つくえ]は本棚[ほんだな]の右[みぎ]にあります。",
      "right": "机[つくえ]は本棚[ほんだな]の左[ひだり]にあります。",
      "reason": "Acuannya sudah tepat, yaitu rak buku. Pada foto, meja berada di kiri rak buku, sehingga ganti 右[みぎ] dengan 左[ひだり].",
      "kind": "context"
    },
    {
      "wrong": "本棚[ほんだな]は机[つくえ]の右[みぎ]をあります。",
      "right": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
      "reason": "Pada kalimat keberadaan ini, に mengikuti frasa lokasi 机[つくえ]の右[みぎ]. Arah dan kedua bendanya sudah sesuai dengan foto.",
      "kind": "form"
    }
  ],
  "summary": [
    "X adalah benda yang dicari. N sebelum の adalah acuannya.",
    "Pilih 右[みぎ] atau 左[ひだり] dari sudut pandang yang disepakati.",
    "Tandai frasa lokasi dengan に sebelum あります."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
      "translation": "Rak buku ada di sebelah kanan meja."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Rangkai benda, posisi, dan あります",
      "pattern": "benda yang dicari + は ／ acuan + の + sisi + に ／ あります",
      "rows": [
        {
          "use": "Kanan meja pada foto kamar Ani",
          "ja": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
          "translation": "Rak buku ada di sebelah kanan meja."
        },
        {
          "use": "Kiri meja pada foto kamar Ani",
          "ja": "ベッドは机[つくえ]の左[ひだり]にあります。",
          "translation": "Ranjang ada di sebelah kiri meja."
        }
      ],
      "note": "Saat yang ditanyakan letak ranjang, jawaban dimulai dengan ベッドは. Saat yang ditanyakan isi area kanan meja, jawaban dimulai dengan posisi. 本棚[ほんだな]が kemudian menyebut benda yang ada di sana.",
      "explanation": "XはNの右[みぎ]／左[ひだり]にあります。"
    },
    "examples": {
      "heading": "Menerangkan letak benda di kamar",
      "sentence": {
        "label": "Lampu pada foto dari pintu",
        "ja": "ランプは小[ちい]さいテーブルの左[ひだり]にあります。",
        "translation": "Lampu ada di sebelah kiri meja kecil."
      },
      "dialogue": {
        "label": "Menemukan gelas di atas meja",
        "turns": [
          {
            "ja": "A: コップはどこにありますか。",
            "translation": "A: Gelasnya ada di mana?"
          },
          {
            "ja": "B: 箱[はこ]の右[みぎ]にあります。",
            "translation": "B: Ada di sebelah kanan kotak."
          }
        ],
        "note": "Ren menyebut 箱[はこ] sebagai acuan dan 右[みぎ] sebagai sisi gelas. Karena pertanyaannya sudah menyebut コップ, Ren cukup menyampaikan lokasinya."
      },
      "reading": {
        "label": "Membaca catatan denah",
        "ja": "かごはベッドの左[ひだり]にあります。椅子[いす]はベッドの右[みぎ]にあります。",
        "translation": "Keranjang ada di sebelah kiri ranjang. Kursi ada di sebelah kanan ranjang."
      }
    },
    "usage": {
      "heading": "Gunakan acuan dan arah pandang yang sama",
      "steps": [
        "Mulai dari benda yang letaknya ingin diketahui. Saat Rina mencari rak buku, jawaban Ani dimulai dengan 本棚[ほんだな]は.",
        "Pilih patokan yang mudah ditemukan bersama. Pada foto kamar Ani, meja menjadi acuan, sehingga frasa lokasinya dimulai dengan 机[つくえ]の.",
        "Gunakan sisi kiri dan kanan pada foto atau denah yang sama. Jika melihat kamar langsung, tentukan dari sisi mana kalian melihatnya.",
        "Dari acuan itu, lihat sisi benda yang dicari. Pilih 右[みぎ] atau 左[ひだり], lalu tandai lokasi dengan に sebelum あります."
      ],
      "borderlineTitle": "Saat dua orang berhadapan",
      "borderline": "Ani dan Rina berdiri berhadapan. Sebuah kursi berada di sisi kanan tubuh Ani dan di sisi kiri tubuh Rina. Mereka menyepakati satu foto yang diambil dari posisi Ani dengan kamera menghadap Rina. Pada foto itu, susunannya dari kiri ke kanan adalah meja, lalu kursi. Dengan membaca sisi pada foto, keduanya dapat menyepakati bahwa kursi ada di sebelah kanan meja. Jika masing-masing memakai sisi tubuh sendiri, arah yang disebut bisa berbeda."
    },
    "comparison": {
      "heading": "Satu foto, dua cara menjelaskan posisinya",
      "leftLabel": "Letak rak buku",
      "rightLabel": "Letak meja",
      "rows": [
        {
          "aspect": "Kalimat",
          "left": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
          "right": "机[つくえ]は本棚[ほんだな]の左[ひだり]にあります。"
        },
        {
          "aspect": "Arti",
          "left": "Rak buku ada di sebelah kanan meja.",
          "right": "Meja ada di sebelah kiri rak buku."
        },
        {
          "aspect": "Benda acuan",
          "left": "Meja",
          "right": "Rak buku"
        },
        {
          "aspect": "Sisi pada foto",
          "left": "Kanan dari meja",
          "right": "Kiri dari rak buku"
        }
      ],
      "mistakesHeading": "Arah dan partikel lokasi",
      "mistakes": [
        {
          "wrong": "机[つくえ]は本棚[ほんだな]の右[みぎ]にあります。",
          "right": "机[つくえ]は本棚[ほんだな]の左[ひだり]にあります。",
          "reason": "Acuannya sudah tepat, yaitu rak buku. Pada foto, meja berada di kiri rak buku, sehingga ganti 右[みぎ] dengan 左[ひだり].",
          "label": "Periksa sisi setelah acuannya berubah",
          "context": "Rina ingin menyebut letak meja dengan rak buku sebagai acuan. Ia tetap membaca foto kamar Ani dari arah yang sama.",
          "kind": "context"
        },
        {
          "wrong": "本棚[ほんだな]は机[つくえ]の右[みぎ]をあります。",
          "right": "本棚[ほんだな]は机[つくえ]の右[みぎ]にあります。",
          "reason": "Pada kalimat keberadaan ini, に mengikuti frasa lokasi 机[つくえ]の右[みぎ]. Arah dan kedua bendanya sudah sesuai dengan foto.",
          "label": "Tandai lokasi dengan に",
          "context": "Rak buku tetap berada di kanan meja pada foto Ani.",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Periksa benda yang dicari, acuannya, dan arah pandang sebelum memilih jawaban."
    },
    "summary": {
      "heading": "Sebut benda, acuan, dan sisi",
      "points": [
        "X adalah benda yang dicari. N sebelum の adalah acuannya.",
        "Pilih 右[みぎ] atau 左[ひだり] dari sudut pandang yang disepakati.",
        "Tandai frasa lokasi dengan に sebelum あります."
      ],
      "production": {
        "heading": "Jelaskan letak koper",
        "prompt": "Lihat foto kamar dari arah pintu. Dari kiri ke kanan tampak koper, ranjang, lalu meja. Dengan kiri dan kanan pada foto itu, tulis satu kalimat sopan yang menjelaskan letak koper dengan ranjang sebagai acuan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**本棚[ほんだな]は** menyebut benda yang dicari. **机[つくえ]の右[みぎ]に** memberi tahu lokasinya di sebelah kanan meja. **あります** menyatakan bahwa rak buku ada di lokasi itu.",
        "conclusion": "Rina bisa menemukan rak buku dengan melihat ke kanan dari meja pada foto.",
        "note": {
          "heading": "Sisi pada foto",
          "body": "Ani dan Rina melihat foto dengan orientasi yang sama. Dalam jawaban Ani, “kanan” mengikuti sisi kanan pada foto. Kalimatnya memberi tahu sisi, sementara jarak persisnya belum diketahui."
        }
      },
      "formation": {
        "intro": "X adalah benda yang letaknya ingin diketahui. N adalah benda yang dipakai sebagai acuan. Seperti pada G089 dan G090, frasa posisi dibentuk dari benda acuan, の, lalu kata posisi.\n\nRina masih melihat foto kamar Ani. Kali ini ia menanyakan letak ranjang, yang tampak di kiri meja pada foto. Sesudahnya, Rina memastikan benda yang ada di kanan meja pada foto itu.",
        "parts": [
          {
            "form": "Xは",
            "label": "Benda yang dicari"
          },
          {
            "form": "Nの右[みぎ]／左[ひだり]に",
            "label": "Lokasi relatif"
          },
          {
            "form": "あります",
            "label": "Predikat keberadaan"
          }
        ],
        "worked": {
          "parts": [
            "本棚[ほんだな]は",
            "机[つくえ]の右[みぎ]に",
            "あります。"
          ],
          "translation": "Rak buku ada di sebelah kanan meja."
        },
        "rowsHeading": "Dua sisi dengan acuan yang sama",
        "typeNote": "Benda acuan muncul tepat sebelum の. の mengaitkan sisi dengan acuan, seperti dalam 机[つくえ]の右[みぎ]. に menandai seluruh frasa itu sebagai lokasi benda yang disebut dengan あります.",
        "questionHeading": "Menanyakan letak dan menyebut benda",
        "turns": [
          {
            "label": "Rina",
            "ja": "A: ベッドはどこにありますか。",
            "translation": "A: Ranjangnya ada di mana?"
          },
          {
            "label": "Ani",
            "ja": "B: ベッドは机[つくえ]の左[ひだり]にあります。",
            "translation": "B: Ranjang ada di sebelah kiri meja."
          },
          {
            "label": "Rina",
            "ja": "A: 机[つくえ]の右[みぎ]に何[なに]がありますか。",
            "translation": "A: Ada apa di sebelah kanan meja?"
          },
          {
            "label": "Ani",
            "ja": "B: 机[つくえ]の右[みぎ]に本棚[ほんだな]があります。",
            "translation": "B: Di sebelah kanan meja ada rak buku."
          }
        ],
        "noteHeading": "Saat yang ditanyakan adalah bendanya"
      },
      "examples": {
        "intro": "Pada setiap contoh, perhatikan benda yang dicari dan acuan yang dipakai.",
        "sentenceContext": "Mio dan Rina melihat foto kamar hotel yang diambil dari pintu. Dari kiri ke kanan pada foto tampak lampu dan meja kecil. Mio menjelaskan letak lampunya.",
        "dialogueContext": "Nao (A) dan Ren (B) menghadap meja dari sisi yang sama. Dari kiri ke kanan tampak kotak dan gelas. Nao meminta Ren menunjukkan gelasnya.",
        "readingContext": "Pada denah kamar tamu, arah kiri dan kanan mengikuti sisi halaman yang sedang dilihat. Catatan berikut memakai ranjang sebagai patokan.",
        "sentenceNote": "ランプ adalah benda yang dicari dan 小[ちい]さいテーブル menjadi acuannya. 左[ひだり] menunjuk sisi kiri meja kecil sesuai orientasi foto dari pintu.",
        "readingNote": "ベッド menjadi acuan pada kedua kalimat. 左[ひだり] menempatkan keranjang di kiri dan 右[みぎ] menempatkan kursi di kanan. Urutan pada denah dari kiri ke kanan adalah keranjang, ranjang, lalu kursi."
      },
      "usage": {
        "intro": "Baca susunan dari sudut pandang yang disepakati.",
        "titles": [
          "Tentukan benda yang dicari",
          "Pilih satu benda acuan",
          "Sepakati arah pandang",
          "Tentukan sisi dari acuan"
        ],
        "examplesHeading": "Contoh posisi",
        "examples": [
          {
            "label": "Posisi di kanan pintu masuk",
            "ja": "入[い]り口[ぐち]の右[みぎ]に案内所[あんないじょ]があります。",
            "translation": "Di sebelah kanan pintu masuk ada meja informasi."
          },
          {
            "label": "Posisi di kiri rumah sakit",
            "ja": "病院[びょういん]の左[ひだり]に薬局[やっきょく]があります。",
            "translation": "Di sebelah kiri rumah sakit ada apotek."
          }
        ]
      },
      "comparison": {
        "intro": "Tetap lihat foto kamar Ani. Urutannya dari kiri ke kanan adalah ranjang, meja, lalu rak buku. Kedua kalimat cocok untuk susunan itu. Saat benda yang dicari dan acuannya bertukar, sisi juga berbalik."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G091-Q4",
            "heading": "Cocokkan kalimat dengan foto"
          },
          {
            "questionId": "G091-Q5",
            "heading": "Tukar benda yang dicari dan acuannya"
          },
          {
            "questionId": "G091-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G091-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G091-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "スーツケース",
            "translation": "koper"
          },
          {
            "ja": "ベッド",
            "translation": "ranjang"
          },
          {
            "ja": "テーブル",
            "translation": "meja"
          }
        ],
        "rubric": [
          "Kalimat menjelaskan letak koper dengan ranjang sebagai acuan.",
          "Sisi yang dipilih cocok dengan urutan benda pada foto.",
          "Frasa posisi diikuti に dan kalimat berakhir dengan あります。"
        ],
        "writingHint": "Mulai dari benda yang dicari. Tulis acuan dan sisi yang terlihat pada foto, lalu tambahkan predikat keberadaan."
      }
    }
  }
};
