export default {
  "id": "G120",
  "heading": "Mengenali perkiraan dengan でしょう",
  "definition": "Gunakan でしょう di akhir kalimat berita untuk menyampaikan perkiraan tentang suatu kejadian atau keadaan.",
  "indonesianContrast": "Dalam bahasa Indonesia, “diperkirakan” bisa muncul sebelum kondisi cuaca. Pada contoh Jepang, でしょう muncul di akhir. Penanda waktu memberi tahu kapan kondisi itu diperkirakan terjadi.",
  "meaning": "明日[あした]の朝[あさ]は menetapkan besok pagi sebagai waktu yang dibicarakan. 雨[あめ]が降[ふ]る menyebut kejadian yang diprakirakan. でしょう membingkai kejadian itu sebagai perkiraan penyiar.\n\nAni memakai prakiraan ini untuk memutuskan apakah akan membawa payung. Kalimat yang ia dengar memberi informasi tentang cuaca, sedangkan membawa payung adalah keputusan yang ia pertimbangkan sendiri.",
  "visual": {
    "kind": "frame",
    "caption": "Baca prakiraan dari waktu kejadian sampai penanda perkiraannya.",
    "items": [
      {
        "label": "Waktu yang dibicarakan",
        "form": "明日[あした]の朝[あさ]は",
        "description": "Besok pagi menjadi waktu yang dibicarakan."
      },
      {
        "label": "Kejadian yang diperkirakan",
        "form": "雨[あめ]が降[ふ]る",
        "description": "Hujan turun. 降[ふ]る adalah bentuk kamus."
      },
      {
        "label": "Penanda perkiraan",
        "form": "でしょう。",
        "description": "でしょう di akhir kalimat menyajikan kejadian sebagai perkiraan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Perhatikan apakah penutur sedang menyampaikan perkiraan. Dalam siaran cuaca, でしょう sering membantu pendengar mengenali bagian yang diprakirakan.",
      "Tentukan waktu dan kondisi yang dimaksud. Pada contoh Ani, waktunya besok pagi dan kejadiannya hujan turun.",
      "Kenali jenis predikat. Pakai bentuk kamus untuk verba, pertahankan い pada kata sifat い, dan pakai bentuk dasar untuk kata sifat な atau nomina. Lalu tambahkan でしょう."
    ],
    "borderline": {
      "situation": "Pada pukul sembilan pagi, penyiar memperkirakan akan turun hujan sore ini.",
      "choice": "Penyiar berkata 今日[きょう]の午後[ごご]は雨[あめ]が降[ふ]るでしょう。",
      "reason": "今日[きょう] menetapkan harinya, dan 午後[ごご] menetapkan waktunya setelah tengah hari. Pada saat penyiar berbicara, waktu itu masih akan datang. でしょう menandai perkiraan."
    }
  },
  "comparison": {
    "title": "Isi yang sama dalam dua cara penyampaian",
    "leftLabel": "Laporan isi prakiraan",
    "rightLabel": "Perkiraan yang ditandai",
    "rows": [
      {
        "aspect": "Kalimat Jepang",
        "left": "明日[あした]の朝[あさ]は雨[あめ]です。",
        "right": "明日[あした]の朝[あさ]は雨[あめ]でしょう。"
      },
      {
        "aspect": "Arti",
        "left": "Besok pagi hujan.",
        "right": "Besok pagi diperkirakan hujan."
      },
      {
        "aspect": "Cara menyampaikan",
        "left": "Rina meneruskan isi prakiraan sebagai informasi bagi Ani.",
        "right": "Penyiar menandai isi kalimat sebagai perkiraan dengan でしょう."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Buletin cuaca sore menyampaikan kemungkinan salju malam ini. Saat buletin dibacakan, salju belum turun.",
      "ja": "今夜[こんや]は雪[ゆき]が降[ふ]るでしょう。",
      "translation": "Malam ini diperkirakan akan turun salju.",
      "note": "今夜[こんや] menetapkan malam ini sebagai waktu kejadian. 雪[ゆき]が降[ふ]る menyebut salju yang diperkirakan turun."
    },
    {
      "kind": "dialogue",
      "context": "Ken (A) akan bepergian besok. Ia bertanya kepada Nao (B) yang baru mendengar siaran cuaca. Nao meneruskan dua bagian prakiraan untuk besok.",
      "ja": "A: 明日[あした]の天気[てんき]はどうですか。\nB: 午前[ごぜん]は雨[あめ]でしょう。午後[ごご]は晴[は]れるでしょう。",
      "translation": "A: Bagaimana cuaca besok?\nB: Besok pagi diperkirakan hujan. Sesudah tengah hari, cuaca diperkirakan akan cerah.",
      "note": "Nao menyambungkan nomina 雨[あめ] langsung ke でしょう untuk prakiraan pagi. Untuk prakiraan setelah tengah hari, ia memakai bentuk kamus 晴[は]れる + でしょう. Waktu besok sudah ditetapkan oleh pertanyaan Ken."
    },
    {
      "kind": "reading",
      "context": "Sora membaca catatan prakiraan untuk besok. Catatan itu mengurutkan kondisi dari pagi sampai malam.",
      "ja": "明日[あした]の朝[あさ]は曇[くも]りでしょう。昼[ひる]は暖[あたた]かいでしょう。夜[よる]は風[かぜ]が強[つよ]いでしょう。",
      "translation": "Besok pagi diperkirakan berawan. Siangnya diperkirakan hangat. Malamnya angin diperkirakan kencang.",
      "note": "朝[あさ], 昼[ひる], dan 夜[よる] menjaga urutan waktu. Pada kalimat terakhir, 強[つよ]い tetap berakhiran い sebelum でしょう."
    }
  ],
  "production": {
    "prompt": "Kamu menulis buletin singkat. Data menunjukkan kemungkinan cuaca berawan besok malam. Tulis satu kalimat prakiraan dengan でしょう.",
    "given": [
      "明日[あした]の夜[よる] — besok malam",
      "曇[くも]り — cuaca berawan"
    ],
    "rubric": [
      "Waktunya adalah besok malam.",
      "Kondisi yang diprakirakan adalah berawan.",
      "Nomina kondisi langsung diikuti でしょう.",
      "Akhir kalimat menunjukkan perkiraan. Kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "明日[あした]の夜[よる]は曇[くも]りでしょう。",
    "translation": "Besok malam diperkirakan berawan.",
    "note": "明日[あした]の夜[よる]は menetapkan waktu. 曇[くも]り adalah nomina, sehingga langsung diikuti でしょう untuk menyampaikan perkiraan."
  },
  "questions": [
    {
      "prompt": "Penyiar ingin memperkirakan angin kencang malam ini. Pilih kalimat yang mempertahankan waktu dan kondisi serta secara eksplisit memakai でしょう.",
      "stem": "",
      "options": [
        "今夜[こんや]は風[かぜ]が強[つよ]いです。",
        "今夜[こんや]は風[かぜ]が強[つよ]いでしょう。",
        "明日[あした]の朝[あさ]は風[かぜ]が強[つよ]いでしょう。",
        "今夜[こんや]は雨[あめ]が降[ふ]るでしょう。"
      ],
      "answer": 1,
      "feedback": [
        "Kalimat ini wajar sebagai laporan informasi. Tugas meminta penanda perkiraan でしょう di akhir.",
        "Tepat. 今夜[こんや] berarti malam ini, dan 風[かぜ]が強[つよ]いでしょう menyatakan perkiraan angin kencang.",
        "Kondisi angin dan penanda perkiraannya sesuai. 明日[あした]の朝[あさ] menyebut besok pagi.",
        "Waktu dan bentuk perkiraannya sesuai. 雨[あめ]が降[ふ]る menyebut hujan turun, sedangkan kondisi yang diminta adalah angin kencang."
      ]
    },
    {
      "prompt": "Pagi ini Hana mendengar kalimat berikut dalam siaran cuaca. Pilih tafsir yang sesuai dengan waktu dan cara informasi itu disampaikan.",
      "stem": "明日[あした]の夕方[ゆうがた]は曇[くも]りでしょう。",
      "options": [
        "Besok menjelang petang sudah dipastikan berawan.",
        "Sore ini diperkirakan berawan.",
        "Besok menjelang petang diperkirakan berawan.",
        "Besok menjelang petang diperkirakan turun salju."
      ],
      "answer": 2,
      "feedback": [
        "Waktu dan kondisi sudah sesuai, tetapi でしょう membingkainya sebagai perkiraan. Kalimat tidak mengatakan hasilnya sudah pasti.",
        "夕方[ゆうがた] menyebut waktu menjelang petang. 明日[あした] menetapkan bahwa waktunya besok.",
        "Tepat. 明日[あした]の夕方[ゆうがた] memberi waktu, 曇[くも]り memberi kondisi, dan でしょう menandai perkiraan.",
        "Waktunya tepat, tetapi 曇[くも]り berarti berawan. 雪[ゆき] menyebut salju."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk memperkirakan bahwa besok akan turun salju.",
      "stem": "",
      "starOrder": {
        "before": "天気予報[てんきよほう]によると、",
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
        "雪[ゆき]が",
        "明日[あした]は",
        "でしょう",
        "降[ふ]る"
      ],
      "answer": 3,
      "feedback": [
        "雪[ゆき]が adalah subjek hujan salju di slot kedua.",
        "明日[あした]は membuka topik waktu di slot pertama.",
        "でしょう menutup perkiraan sopan di slot terakhir.",
        "Tepat. Urutannya 天気予報[てんきよほう]によると、明日[あした]は雪[ゆき]が降[ふ]るでしょう。"
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi perkiraan cuaca berikut: besok kemungkinan cerah.",
      "stem": "",
      "explanation": "Nomina langsung diikuti でしょう tanpa だ: 晴[は]れでしょう.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "明日[あした]の午前[ごぜん]は",
            "after": "。"
          }
        ],
        "cues": [
          "kemungkinan cerah (晴[は]れ · でしょう)"
        ],
        "accepted": [
          [
            "晴[は]れでしょう"
          ],
          [
            "はれでしょう"
          ]
        ],
        "sample": "明日[あした]の午前[ごぜん]は晴[は]れでしょう。",
        "traps": [
          {
            "patterns": [
              "晴[は]れだでしょう",
              "はれだでしょう"
            ],
            "feedback": "Jangan sisipkan だ antara nomina dan でしょう: 晴[は]れでしょう."
          },
          {
            "patterns": [
              "晴[は]れです"
            ],
            "feedback": "です menyatakan kepastian, bukan perkiraan. Gunakan 晴[は]れでしょう."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah akhir pekan ini akan dingin. Jawab bahwa mungkin akan dingin.",
      "stem": "",
      "explanation": "Kata sifat い langsung diikuti でしょう: 寒[さむ]いでしょう.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "今度[こんど]の週末[しゅうまつ]は寒[さむ]くなりますか。"
          }
        ],
        "template": [
          {
            "before": "そうですね、たぶん",
            "after": "。"
          }
        ],
        "cues": [
          "kemungkinan dingin (寒[さむ]い · でしょう)"
        ],
        "accepted": [
          [
            "寒[さむ]いでしょう"
          ],
          [
            "さむいでしょう"
          ]
        ],
        "sample": "そうですね、たぶん寒[さむ]いでしょう。",
        "traps": [
          {
            "patterns": [
              "寒[さむ]いですでしょう",
              "さむいですでしょう"
            ],
            "feedback": "でしょう langsung menggantikan です pada kata sifat い: 寒[さむ]いでしょう."
          },
          {
            "patterns": [
              "寒[さむ]かったです",
              "さむかったです"
            ],
            "feedback": "Pertanyaan menanyakan akhir pekan yang akan datang, bukan masa lalu. Pakai 寒[さむ]いでしょう."
          }
        ]
      }
    }
  ],
  "goal": "Mengenali dan menyatakan perkiraan sederhana dengan predikat afirmatif nonlampau diikuti でしょう.",
  "situation": "Hari ini Ani mendengar prakiraan cuaca di radio. Penyiar memperkirakan hujan besok pagi. Ani akan berangkat sekolah pada waktu itu dan mempertimbangkan untuk membawa payung.",
  "formationPattern": "waktu yang dibicarakan + isi perkiraan + でしょう",
  "formation": {
    "steps": [
      {
        "from": "雨[あめ]が降[ふ]る",
        "to": "明日[あした]の朝[あさ]は雨[あめ]が降[ふ]るでしょう。",
        "note": "Sebut waktunya dan tambahkan でしょう setelah isi perkiraan."
      }
    ],
    "rows": [
      {
        "base": "降[ふ]る",
        "formed": "明日[あした]の朝[あさ]は雨[あめ]が降[ふ]るでしょう。",
        "note": "降[ふ]る termasuk grup 1 meskipun berakhiran る."
      },
      {
        "base": "晴[は]れる",
        "formed": "夕方[ゆうがた]は晴[は]れるでしょう。",
        "note": "晴[は]れる berarti “cuaca menjadi cerah”. Verba ini termasuk grup 2."
      },
      {
        "base": "混雑[こんざつ]する",
        "formed": "祭[まつ]りの後[あと]、駅[えき]は混雑[こんざつ]するでしょう。",
        "note": "混雑[こんざつ]する berarti “menjadi padat”. Arus orang setelah festival memberi dasar untuk perkiraan ini."
      },
      {
        "base": "来[く]る",
        "formed": "バスはもうすぐ来[く]るでしょう。",
        "note": "Perkiraan kedatangan bus didasarkan pada papan informasi di halte."
      },
      {
        "base": "寒[さむ]い",
        "formed": "今夜[こんや]は寒[さむ]いでしょう。",
        "note": "Pertahankan い pada 寒[さむ]い."
      },
      {
        "base": "静[しず]か",
        "formed": "明日[あした]の朝[あさ]、公園[こうえん]は静[しず]かでしょう。",
        "note": "Perkiraan ini cocok jika taman biasanya sepi pada waktu itu."
      },
      {
        "base": "曇[くも]り",
        "formed": "明日[あした]の昼[ひる]は曇[くも]りでしょう。",
        "note": "曇[くも]り berarti “cuaca berawan”. Nomina ini langsung diikuti でしょう."
      }
    ],
    "note": "Rina menjawab berdasarkan prakiraan radio. Dalam bentuk afirmatif nonlampau, kata sifat な dan nomina langsung diikuti でしょう. Pada pola ini, だ, な, dan です tidak diletakkan tepat sebelum でしょう."
  },
  "mistakes": [
    {
      "wrong": "明日[あした]の朝[あさ]は雨[あめ]だでしょう。",
      "right": "明日[あした]の朝[あさ]は雨[あめ]でしょう。",
      "reason": "雨[あめ] adalah nomina. Dalam pola afirmatif nonlampau ini, letakkan でしょう langsung setelah 雨[あめ]. Waktu dan kondisi prakiraannya tetap sama.",
      "kind": "form"
    }
  ],
  "summary": [
    "でしょう di akhir kalimat berita menyajikan kejadian atau keadaan sebagai perkiraan.",
    "Keterangan waktu memberi tahu kapan kondisi diperkirakan terjadi.",
    "Sambungkan でしょう ke bentuk kamus verba, kata sifat い berakhiran い, bentuk dasar kata sifat な, atau nomina."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "明日[あした]の朝[あさ]は雨[あめ]が降[ふ]るでしょう。",
      "translation": "Besok pagi diperkirakan akan turun hujan."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun perkiraan dalam bentuk berita",
      "pattern": "waktu yang dibicarakan + isi perkiraan + でしょう",
      "rows": [
        {
          "use": "Verba grup 1. 降[ふ]る + でしょう",
          "ja": "明日[あした]の朝[あさ]は雨[あめ]が降[ふ]るでしょう。",
          "translation": "Besok pagi diperkirakan akan turun hujan."
        },
        {
          "use": "Verba grup 2. 晴[は]れる + でしょう",
          "ja": "夕方[ゆうがた]は晴[は]れるでしょう。",
          "translation": "Menjelang petang, cuaca diperkirakan akan cerah."
        },
        {
          "use": "Verba grup 3. 混雑[こんざつ]する + でしょう",
          "ja": "祭[まつ]りの後[あと]、駅[えき]は混雑[こんざつ]するでしょう。",
          "translation": "Setelah festival, stasiun diperkirakan akan padat."
        },
        {
          "use": "Verba grup 3. 来[く]る + でしょう. Papan informasi menunjukkan bus sudah dekat.",
          "ja": "バスはもうすぐ来[く]るでしょう。",
          "translation": "Bus kemungkinan akan segera datang."
        },
        {
          "use": "Kata sifat い. 寒[さむ]い + でしょう",
          "ja": "今夜[こんや]は寒[さむ]いでしょう。",
          "translation": "Malam ini diperkirakan akan dingin."
        },
        {
          "use": "Kata sifat な. 静[しず]か + でしょう",
          "ja": "明日[あした]の朝[あさ]、公園[こうえん]は静[しず]かでしょう。",
          "translation": "Besok pagi, taman kemungkinan akan tenang."
        },
        {
          "use": "Nomina. 曇[くも]り + でしょう",
          "ja": "明日[あした]の昼[ひる]は曇[くも]りでしょう。",
          "translation": "Besok siang diperkirakan berawan."
        }
      ],
      "note": "Rina menjawab berdasarkan prakiraan radio. Dalam bentuk afirmatif nonlampau, kata sifat な dan nomina langsung diikuti でしょう. Pada pola ini, だ, な, dan です tidak diletakkan tepat sebelum でしょう."
    },
    "examples": {
      "heading": "Perkiraan dalam tiga situasi",
      "sentence": {
        "label": "Mendengar prakiraan salju",
        "ja": "今夜[こんや]は雪[ゆき]が降[ふ]るでしょう。",
        "translation": "Malam ini diperkirakan akan turun salju."
      },
      "dialogue": {
        "label": "Meneruskan isi siaran",
        "turns": [
          {
            "ja": "A: 明日[あした]の天気[てんき]はどうですか。",
            "translation": "A: Bagaimana cuaca besok?"
          },
          {
            "ja": "B: 午前[ごぜん]は雨[あめ]でしょう。午後[ごご]は晴[は]れるでしょう。",
            "translation": "B: Besok pagi diperkirakan hujan. Sesudah tengah hari, cuaca diperkirakan akan cerah."
          }
        ],
        "note": "Nao menyambungkan nomina 雨[あめ] langsung ke でしょう untuk prakiraan pagi. Untuk prakiraan setelah tengah hari, ia memakai bentuk kamus 晴[は]れる + でしょう. Waktu besok sudah ditetapkan oleh pertanyaan Ken."
      },
      "reading": {
        "label": "Membaca prakiraan dari pagi sampai malam",
        "ja": "明日[あした]の朝[あさ]は曇[くも]りでしょう。昼[ひる]は暖[あたた]かいでしょう。夜[よる]は風[かぜ]が強[つよ]いでしょう。",
        "translation": "Besok pagi diperkirakan berawan. Siangnya diperkirakan hangat. Malamnya angin diperkirakan kencang."
      }
    },
    "usage": {
      "heading": "Baca waktu dan kenali perkiraan",
      "steps": [
        "Perhatikan apakah penutur sedang menyampaikan perkiraan. Dalam siaran cuaca, でしょう sering membantu pendengar mengenali bagian yang diprakirakan.",
        "Tentukan waktu dan kondisi yang dimaksud. Pada contoh Ani, waktunya besok pagi dan kejadiannya hujan turun.",
        "Kenali jenis predikat. Pakai bentuk kamus untuk verba, pertahankan い pada kata sifat い, dan pakai bentuk dasar untuk kata sifat な atau nomina. Lalu tambahkan でしょう."
      ],
      "borderlineTitle": "Prakiraan untuk sore ini",
      "borderline": "Pada pukul sembilan pagi, penyiar memperkirakan akan turun hujan sore ini. Penyiar berkata 今日[きょう]の午後[ごご]は雨[あめ]が降[ふ]るでしょう。 今日[きょう] menetapkan harinya, dan 午後[ごご] menetapkan waktunya setelah tengah hari. Pada saat penyiar berbicara, waktu itu masih akan datang. でしょう menandai perkiraan."
    },
    "comparison": {
      "heading": "Isi yang sama dalam dua cara penyampaian",
      "leftLabel": "Laporan isi prakiraan",
      "rightLabel": "Perkiraan yang ditandai",
      "rows": [
        {
          "aspect": "Kalimat Jepang",
          "left": "明日[あした]の朝[あさ]は雨[あめ]です。",
          "right": "明日[あした]の朝[あさ]は雨[あめ]でしょう。"
        },
        {
          "aspect": "Arti",
          "left": "Besok pagi hujan.",
          "right": "Besok pagi diperkirakan hujan."
        },
        {
          "aspect": "Cara menyampaikan",
          "left": "Rina meneruskan isi prakiraan sebagai informasi bagi Ani.",
          "right": "Penyiar menandai isi kalimat sebagai perkiraan dengan でしょう."
        }
      ],
      "mistakesHeading": "Sesuaikan fungsi dan sambungan",
      "mistakes": [
        {
          "wrong": "明日[あした]の朝[あさ]は雨[あめ]です。",
          "right": "明日[あした]の朝[あさ]は雨[あめ]でしょう。",
          "reason": "Kalimat pertama wajar sebagai laporan isi prakiraan. Gunakan bentuk kedua untuk menunjukkan secara eksplisit bahwa informasi untuk besok pagi adalah perkiraan.",
          "label": "Tandai perkiraan di akhir kalimat",
          "context": "Cuaca dan waktunya sama. Yang berubah adalah cara penutur menyajikan informasi.",
          "kind": "alternative"
        },
        {
          "wrong": "明日[あした]の朝[あさ]は雨[あめ]だでしょう。",
          "right": "明日[あした]の朝[あさ]は雨[あめ]でしょう。",
          "reason": "雨[あめ] adalah nomina. Dalam pola afirmatif nonlampau ini, letakkan でしょう langsung setelah 雨[あめ]. Waktu dan kondisi prakiraannya tetap sama.",
          "label": "Sambungkan nomina langsung ke でしょう",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan kapan kondisi diperkirakan terjadi, apa yang diprakirakan, dan bagaimana kalimatnya diakhiri."
    },
    "summary": {
      "heading": "Baca dan tulis satu prakiraan",
      "points": [
        "でしょう di akhir kalimat berita menyajikan kejadian atau keadaan sebagai perkiraan.",
        "Keterangan waktu memberi tahu kapan kondisi diperkirakan terjadi.",
        "Sambungkan でしょう ke bentuk kamus verba, kata sifat い berakhiran い, bentuk dasar kata sifat な, atau nomina."
      ],
      "production": {
        "heading": "Tulis prakiraan untuk besok malam",
        "prompt": "Kamu menulis buletin singkat. Data menunjukkan kemungkinan cuaca berawan besok malam. Tulis satu kalimat prakiraan dengan でしょう."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**明日[あした]の朝[あさ]は** menyebut waktu yang dibicarakan. **雨[あめ]が降[ふ]る** menyebut kejadian, yaitu turunnya hujan. **でしょう** menunjukkan bahwa penyiar sedang menyampaikan perkiraan.",
        "conclusion": "Mendengar prakiraan itu, Ani mempertimbangkan membawa payung saat berangkat besok pagi.",
        "note": {
          "heading": "Waktu dan perkiraan punya peran berbeda",
          "body": "Keterangan 明日[あした]の朝[あさ] menunjukkan kapan hujan diperkirakan turun. でしょう menunjukkan cara penyiar menyampaikan informasi itu sebagai perkiraan."
        }
      },
      "formation": {
        "intro": "Pada contoh ini, waktu disebut di awal dan でしょう muncul di akhir. Dalam dialog, Ani menanyakan cuaca besok pagi kepada Rina, yang mendengar siaran yang sama. 混雑[こんざつ]する pada tabel berarti “menjadi padat”.",
        "parts": [
          {
            "form": "waktu yang dibicarakan",
            "label": "Kapan"
          },
          {
            "form": "isi perkiraan",
            "label": "Kejadian atau keadaan"
          },
          {
            "form": "でしょう",
            "label": "Penanda perkiraan"
          }
        ],
        "worked": {
          "parts": [
            "明日[あした]の朝[あさ]は",
            "雨[あめ]が降[ふ]る",
            "でしょう。"
          ],
          "translation": "Besok pagi diperkirakan akan turun hujan."
        },
        "rowsHeading": "Sambungkan empat jenis predikat",
        "typeNote": "Verba tetap dalam bentuk kamus pada ketiga grup. 降[ふ]る dan 晴[は]れる sama-sama berakhir dengan る tetapi termasuk grup berbeda. Untuk kata sifat い, pertahankan い. Untuk kata sifat な dan nomina, bentuk dasarnya langsung diikuti でしょう.",
        "questionHeading": "Ani memastikan isi prakiraan",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: 明日[あした]の朝[あさ]の天気[てんき]はどうですか。",
            "translation": "A: Bagaimana cuaca besok pagi?"
          },
          {
            "label": "Rina",
            "ja": "B: 明日[あした]の朝[あさ]は雨[あめ]が降[ふ]るでしょう。",
            "translation": "B: Besok pagi diperkirakan akan turun hujan."
          }
        ],
        "noteHeading": "Sambungan bentuk afirmatif nonlampau"
      },
      "examples": {
        "intro": "Cari penanda waktu dan cocokkan dengan kondisi yang diprakirakan.",
        "sentenceContext": "Buletin cuaca sore menyampaikan kemungkinan salju malam ini. Saat buletin dibacakan, salju belum turun.",
        "dialogueContext": "Ken (A) akan bepergian besok. Ia bertanya kepada Nao (B) yang baru mendengar siaran cuaca. Nao meneruskan dua bagian prakiraan untuk besok.",
        "readingContext": "Sora membaca catatan prakiraan untuk besok. Catatan itu mengurutkan kondisi dari pagi sampai malam.",
        "sentenceNote": "今夜[こんや] menetapkan malam ini sebagai waktu kejadian. 雪[ゆき]が降[ふ]る menyebut salju yang diperkirakan turun.",
        "readingNote": "朝[あさ], 昼[ひる], dan 夜[よる] menjaga urutan waktu. Pada kalimat terakhir, 強[つよ]い tetap berakhiran い sebelum でしょう."
      },
      "usage": {
        "intro": "Saat mendengar でしょう, perhatikan kejadian atau keadaan yang disebut sebelum penanda itu.",
        "titles": [
          "Kenali konteks perkiraan",
          "Tentukan waktu dan isinya",
          "Sambungkan predikat ke でしょう"
        ],
        "examplesHeading": "Contoh perkiraan",
        "examples": [
          {
            "label": "Perkiraan dengan kata sifat い",
            "ja": "午後[ごご]は少[すこ]し寒[さむ]いでしょう。",
            "translation": "Siang nanti mungkin akan agak dingin."
          },
          {
            "label": "Perkiraan dengan nomina",
            "ja": "明日[あした]は晴[は]れでしょう。",
            "translation": "Besok kemungkinan besar cerah."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua kalimat membahas hujan besok pagi. Dalam percakapan, です bisa dipakai untuk meneruskan isi prakiraan. でしょう membuat sifat perkiraannya terdengar langsung dari akhir kalimat.",
        "closingHeading": "Saat kondisi sudah terlihat",
        "closing": "Kalimat ini wajar ketika Rina melihat hujan di luar. Waktu 今[いま] dan pengamatan langsung membangun makna laporan kondisi saat ini. Bentuk です juga muncul dalam laporan prakiraan besok pagi. Dasar informasi dipahami dari konteks.",
        "closingExamples": [
          {
            "ja": "今[いま]は雨[あめ]です。",
            "translation": "Sekarang sedang hujan."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G120-Q4",
            "heading": "Sampaikan perkiraan angin"
          },
          {
            "questionId": "G120-Q5",
            "heading": "Tafsirkan waktu dan kepastian"
          },
          {
            "questionId": "G120-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G120-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G120-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "明日[あした]の夜[よる]",
            "translation": "besok malam"
          },
          {
            "ja": "曇[くも]り",
            "translation": "cuaca berawan"
          }
        ],
        "rubric": [
          "Waktunya adalah besok malam.",
          "Kondisi yang diprakirakan adalah berawan.",
          "Nomina kondisi langsung diikuti でしょう.",
          "Akhir kalimat menunjukkan perkiraan. Kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Mulai dari waktu kejadian, lalu sambungkan kondisi cuaca ke penanda perkiraan."
      }
    }
  }
};
