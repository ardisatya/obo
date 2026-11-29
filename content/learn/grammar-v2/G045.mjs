export default {
  "id": "G045",
  "title": "Menyatakan ketidaksukaan dengan が嫌[きら]いです",
  "heading": "Menyatakan ketidaksukaan",
  "definition": "Gunakan N + が + 嫌[きら]いです untuk menyebut hal yang tidak disukai secara langsung.",
  "indonesianContrast": "Bahasa Indonesia memakai frasa “tidak suka menyikat gigi”. Dalam pola Jepang ini, 歯磨[はみが]き adalah nomina dan が menandainya sebagai hal yang tidak disukai.",
  "meaning": "Hana membicarakan dirinya dengan 私[わたし]は. 歯磨[はみが]きが menyebut hal yang tidak ia sukai. 歯磨[はみが]き adalah nomina dalam bahasa Jepang dan wajar diterjemahkan sebagai “menyikat gigi”.\n\n嫌[きら]いです menyampaikan ketidaksukaan Hana secara langsung. です menjaga ragam tuturnya tetap sopan. Kalau lawan bicara sudah tahu bahwa Hana membicarakan dirinya, 私[わたし]は dapat dilepas.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti urutan unsur dalam ucapan Hana.",
    "items": [
      {
        "label": "Topik",
        "form": "私[わたし]は",
        "description": "Hana membicarakan dirinya."
      },
      {
        "label": "Hal yang tidak disukai",
        "form": "歯磨[はみが]きが",
        "description": "が mengikuti nomina yang menyebut hal yang tidak Hana sukai."
      },
      {
        "label": "Predikat",
        "form": "嫌[きら]いです。",
        "description": "嫌[きら]いです menyatakan ketidaksukaan langsung dalam ragam sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Cari tahu siapa yang tidak suka. Saat berpindah dari Hana ke Rin, mulai dengan リンさんは agar lawan bicara tahu bahwa sekarang kamu membicarakan Rin.",
      "Sebut hal yang tidak disukai dengan nomina dan tambahkan が. Untuk menyikat gigi, gunakan 歯磨[はみが]きが sebelum predikat.",
      "Lihat apa yang sudah jelas. Jika penanya langsung menanyakan seleramu, nama atau 私[わたし]は bisa tersirat. Jika halnya sudah ditanyakan, nomina itu pun bisa tersirat dalam jawaban.",
      "Pilih ketegasan sesuai situasi. Pakai 嫌[きら]いです saat kamu ingin menyatakan ketidaksukaan dengan jelas. Jika kamu ingin menyampaikannya dengan lebih lunak, sesuaikan pilihan predikat."
    ],
    "borderline": {
      "situation": "Hana memang tidak suka susu. Kepada teman dekat yang sedang membahas selera, ia bisa menyatakannya terus terang.",
      "choice": "Saat tuan rumah baru saja menawarkan susu, Hana bisa menjawab あまり好[す]きじゃありません。 (“Saya tidak terlalu suka.”) jika ingin menyampaikan seleranya dengan lebih lunak.",
      "reason": "Ungkapan lunak itu menyampaikan tingkat ketidaksukaan yang lebih ringan. Susu sudah jelas dari tawaran. Menjawab dengan 嫌[きら]いです dalam situasi itu bisa terdengar tajam meskipun bentuknya sopan."
    }
  },
  "comparison": {
    "title": "Dua cara menyampaikan selera Hana",
    "leftLabel": "Ketidaksukaan langsung",
    "rightLabel": "Ungkapan yang lebih lunak",
    "rows": [
      {
        "aspect": "Ucapan Hana",
        "left": "牛乳[ぎゅうにゅう]が嫌[きら]いです。",
        "right": "牛乳[ぎゅうにゅう]はあまり好[す]きじゃありません。"
      },
      {
        "aspect": "Arti",
        "left": "Saya tidak suka susu.",
        "right": "Saya tidak terlalu suka susu."
      },
      {
        "aspect": "Kapan dipilih",
        "left": "Hana ingin menyatakan ketidaksukaannya dengan jelas.",
        "right": "Hana ingin menyampaikan seleranya dengan lebih halus setelah ditawari susu."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Rin lebih suka berendam. Saat temannya menanyakan kebiasaan mandi, ia bilang terus terang bahwa ia tidak suka mandi dengan pancuran.",
      "ja": "私[わたし]はシャワーが嫌[きら]いです。",
      "translation": "Saya tidak suka mandi dengan pancuran.",
      "note": "私[わたし]は merujuk pada Rin, yang sedang bicara. シャワー adalah nomina di depan が. Dalam konteks rutinitas ini, terjemahannya wajar menyebut kegiatan mandi dengan pancuran."
    },
    {
      "kind": "dialogue",
      "context": "Ani (A) bertanya tentang berita kepada Nao (B) saat mereka memilih acara untuk ditonton bersama. Nao memang tidak suka berita dan memilih menjawab terus terang.",
      "ja": "A: ニュースが好[す]きですか。\nB: いいえ、嫌[きら]いです。",
      "translation": "A: Kamu suka berita?\nB: Tidak, saya tidak suka.",
      "note": "Pertanyaan Ani sudah menyebut ニュース. Nao cukup menjawab 嫌[きら]いです karena giliran bicara menunjukkan bahwa yang tidak suka berita adalah Nao."
    },
    {
      "kind": "reading",
      "context": "Untuk poster perkenalan, Ken mencatat pendapat kedua temannya tentang kereta.",
      "ja": "ミオさんは電車[でんしゃ]が嫌[きら]いです。ユイさんは電車[でんしゃ]が好[す]きです。",
      "translation": "Mio tidak suka kereta. Yui suka kereta.",
      "note": "ミオさんは menetapkan topik kalimat pertama. ユイさんは mengalihkan topik di kalimat kedua. 電車[でんしゃ]が tetap sama, sedangkan kedua predikat menyatakan selera yang berbeda."
    }
  ],
  "production": {
    "prompt": "Profil menyebut bahwa Mei suka menyikat gigi. Ren jelas tidak suka kegiatan itu. Tulis satu kalimat sopan dalam bahasa Jepang tentang ketidaksukaan Ren. Sebut namanya agar jelas bahwa topiknya berganti.",
    "given": [
      "レンさん — Ren",
      "歯磨[はみが]き — kegiatan menyikat gigi"
    ],
    "rubric": [
      "Topik kalimat menunjukkan dengan jelas bahwa orang yang dibicarakan adalah Ren.",
      "Hal yang tidak disukai adalah menyikat gigi, dengan が tepat setelah nominanya.",
      "Predikatnya adalah 嫌[きら]いです.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "レンさんは歯磨[はみが]きが嫌[きら]いです。",
    "translation": "Ren tidak suka menyikat gigi.",
    "note": "レンさんは mengalihkan topik dari Mei ke Ren. 歯磨[はみが]きが menyebut hal yang tidak disukai Ren. 嫌[きら]いです menyatakan ketidaksukaan itu secara langsung dalam ragam sopan."
  },
  "questions": [
    {
      "prompt": "Ken memang tidak suka naik kereta. Kepada temannya, ia ingin menyatakan ketidaksukaannya secara langsung. Pilih ucapannya.",
      "stem": "",
      "options": [
        "電車[でんしゃ]が好[す]きです。",
        "電車[でんしゃ]が嫌[きら]いです。",
        "ニュースが嫌[きら]いです。",
        "電車[でんしゃ]はあまり好[す]きじゃありません。"
      ],
      "answer": 1,
      "feedback": [
        "好[す]きです menyatakan bahwa Ken suka kereta. Itu kebalikan dari selera Ken dalam situasi ini.",
        "Tepat. 電車[でんしゃ]が menyebut kereta dan 嫌[きら]いです menyampaikan ketidaksukaan Ken secara langsung.",
        "嫌[きら]いです sudah menyatakan ketidaksukaan dengan langsung. Yang disebut di sini adalah berita, sedangkan Ken sedang membicarakan kereta.",
        "Kalimat ini cocok jika Ken ingin mengatakan bahwa ia tidak terlalu suka naik kereta. Tugas ini meminta pernyataan yang lebih langsung."
      ]
    },
    {
      "prompt": "Mio (A) bertanya langsung kepada Yui (B) tentang kebiasaan mandi. Berdasarkan jawaban B, siapa yang menyatakan ketidaksukaan dan terhadap apa?",
      "stem": "A: シャワーが好[す]きですか。\nB: いいえ、嫌[きら]いです。",
      "options": [
        "Mio tidak suka mandi dengan pancuran.",
        "Yui tidak suka menyikat gigi.",
        "Yui tidak suka mandi dengan pancuran.",
        "Mio dan Yui tidak suka mandi dengan pancuran."
      ],
      "answer": 2,
      "feedback": [
        "Mio hanya mengajukan pertanyaan. Yui yang menyatakan ketidaksukaannya pada giliran B.",
        "Orangnya tepat. Namun, Mio bertanya tentang シャワー, jadi jawaban Yui merujuk pada mandi dengan pancuran.",
        "Tepat. Yui adalah penjawab, dan hal yang ia tanggapi adalah シャワー yang disebut dalam pertanyaan.",
        "Jawaban B mengungkapkan selera Yui. Pertanyaan Mio belum memberi tahu bagaimana selera Mio sendiri."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa kamu tidak menyukai hujan.",
      "stem": "",
      "starOrder": {
        "before": "わたしは",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        3,
        0,
        2,
        1
      ],
      "options": [
        "が",
        "です",
        "嫌[きら]い",
        "雨[あめ]"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya わたしは雨[あめ]が嫌[きら]いです。",
        "です menutup pernyataan sopan di slot terakhir.",
        "嫌[きら]い menempati slot ketiga sebelum です.",
        "雨[あめ] menjadi hal yang tidak disukai di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan secara sopan bahwa kamu tidak suka ikan.",
      "stem": "",
      "explanation": "Gunakan が setelah 魚[さかな] lalu diikuti 嫌[きら]いです: 魚[さかな]が嫌[きら]いです.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "わたしは",
            "after": "。"
          }
        ],
        "cues": [
          "tidak suka ikan (魚[さかな]) · sopan"
        ],
        "accepted": [
          [
            "魚[さかな]が嫌[きら]いです"
          ],
          [
            "さかながきらいです"
          ]
        ],
        "sample": "わたしは魚[さかな]が嫌[きら]いです。",
        "traps": [
          {
            "patterns": [
              "魚[さかな]を嫌[きら]いです",
              "さかなをきらいです"
            ],
            "feedback": "Seperti 好[す]き, 嫌[きら]い memakai partikel が bukan を: 魚[さかな]が嫌[きら]いです."
          },
          {
            "patterns": [
              "魚[さかな]が嫌[きら]いなです",
              "さかながきらいなです"
            ],
            "feedback": "Jangan sisipkan な sebelum です: 魚[さかな]が嫌[きら]いです."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah kamu suka sayur. Jawab secara jujur dan sopan bahwa kamu tidak suka sayur.",
      "stem": "",
      "explanation": "Gunakan 野菜[やさい]が嫌[きら]いです (atau 嫌[きら]いです) setelah いいえ.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "野菜[やさい]が好[す]きですか。"
          }
        ],
        "template": [
          {
            "before": "いいえ、",
            "after": "。"
          }
        ],
        "cues": [
          "tidak suka sayur (野菜[やさい]) · sopan"
        ],
        "accepted": [
          [
            "野菜[やさい]が嫌[きら]いです"
          ],
          [
            "やさいがきらいです"
          ],
          [
            "嫌[きら]いです"
          ],
          [
            "きらいです"
          ]
        ],
        "sample": "いいえ、野菜[やさい]が嫌[きら]いです。",
        "traps": [
          {
            "patterns": [
              "野菜[やさい]を嫌[きら]いです",
              "やさいをきらいです"
            ],
            "feedback": "Tandai objek yang tidak disukai dengan が, bukan を: 野菜[やさい]が嫌[きら]いです."
          },
          {
            "patterns": [
              "野菜[やさい]が嫌[きら]いなです",
              "やさいがきらいなです"
            ],
            "feedback": "Tutup langsung dengan 嫌[きら]いです tanpa な: 野菜[やさい]が嫌[きら]いです."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan ketidaksukaan secara langsung dengan Nが嫌[きら]いです dan memperjelas siapa yang tidak suka saat diperlukan.",
  "situation": "Hana dan temannya sedang membicarakan rutinitas sebelum tidur. Saat temannya menanyakan soal menyikat gigi, Hana terus terang karena ia memang tidak suka kegiatan itu.",
  "formationPattern": "N + が + 嫌[きら]いです",
  "formation": {
    "steps": [
      {
        "from": "私[わたし]・歯磨[はみが]き・嫌[きら]いです",
        "to": "私[わたし]は歯磨[はみが]きが嫌[きら]いです。",
        "note": "Tambahkan は setelah topik dan が setelah hal yang tidak disukai. Akhiri dengan 嫌[きら]いです."
      }
    ],
    "rows": [
      {
        "base": "歯磨[はみが]き",
        "formed": "歯磨[はみが]きが嫌[きら]いです。",
        "note": "Pada ucapan ini, orangnya sudah dipahami dari situasi."
      },
      {
        "base": "リンさん・シャワー",
        "formed": "リンさんはシャワーが嫌[きら]いです。",
        "note": "Sebut nama Rin untuk memperjelas orang yang dibicarakan."
      }
    ],
    "note": "Dalam pola dasar 好[す]きです dan 嫌[きら]いです, が menandai hal yang disukai atau tidak disukai. いいえ saja menyangkal jawaban “suka”. Hana menambahkan 嫌[きら]いです untuk menyatakan dengan jelas bahwa ia tidak suka."
  },
  "mistakes": [
    {
      "wrong": "私[わたし]は歯磨[はみが]きを嫌[きら]いです。",
      "right": "私[わたし]は歯磨[はみが]きが嫌[きら]いです。",
      "reason": "Hana tetap ingin mengatakan bahwa ia tidak suka menyikat gigi. Dalam pola dasar 嫌[きら]いです, pasangkan 歯磨[はみが]き dengan が.",
      "kind": "form"
    }
  ],
  "summary": [
    "Tandai hal yang tidak disukai dengan が pada pola N + が + 嫌[きら]いです.",
    "Tambahkan です langsung setelah な-adjektiva 嫌[きら]い untuk membentuk predikat sopan.",
    "Sebut topik saat rujukannya bisa rancu. Pakai 嫌[きら]いです saat ingin menyatakan ketidaksukaan secara langsung."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "私[わたし]は歯磨[はみが]きが嫌[きら]いです。",
      "translation": "Saya tidak suka menyikat gigi."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Pasangkan nomina dengan が",
      "pattern": "(topik + は) + (N + が) + 嫌[きら]いです",
      "rows": [
        {
          "use": "Menyikat gigi, saat orangnya jelas",
          "ja": "歯磨[はみが]きが嫌[きら]いです。",
          "translation": "Saya tidak suka menyikat gigi."
        },
        {
          "use": "Mandi dengan pancuran, saat menceritakan Rin",
          "ja": "リンさんはシャワーが嫌[きら]いです。",
          "translation": "Rin tidak suka mandi dengan pancuran."
        },
        {
          "use": "Berita, saat menjawab tentang selera sendiri",
          "ja": "ニュースが嫌[きら]いです。",
          "translation": "Saya tidak suka berita."
        }
      ],
      "note": "Dalam pola dasar 好[す]きです dan 嫌[きら]いです, が menandai hal yang disukai atau tidak disukai. いいえ saja menyangkal jawaban “suka”. Hana menambahkan 嫌[きら]いです untuk menyatakan dengan jelas bahwa ia tidak suka."
    },
    "examples": {
      "heading": "Ketidaksukaan dalam tiga situasi",
      "sentence": {
        "label": "Rin bercerita terus terang",
        "ja": "私[わたし]はシャワーが嫌[きら]いです。",
        "translation": "Saya tidak suka mandi dengan pancuran."
      },
      "dialogue": {
        "label": "Nao menjawab pertanyaan Ani",
        "turns": [
          {
            "ja": "A: ニュースが好[す]きですか。",
            "translation": "A: Kamu suka berita?"
          },
          {
            "ja": "B: いいえ、嫌[きら]いです。",
            "translation": "B: Tidak, saya tidak suka."
          }
        ],
        "note": "Pertanyaan Ani sudah menyebut ニュース. Nao cukup menjawab 嫌[きら]いです karena giliran bicara menunjukkan bahwa yang tidak suka berita adalah Nao."
      },
      "reading": {
        "label": "Dua selera dalam satu poster",
        "ja": "ミオさんは電車[でんしゃ]が嫌[きら]いです。ユイさんは電車[でんしゃ]が好[す]きです。",
        "translation": "Mio tidak suka kereta. Yui suka kereta."
      }
    },
    "usage": {
      "heading": "Pilih ungkapan sesuai situasi",
      "steps": [
        "Cari tahu siapa yang tidak suka. Saat berpindah dari Hana ke Rin, mulai dengan リンさんは agar lawan bicara tahu bahwa sekarang kamu membicarakan Rin.",
        "Sebut hal yang tidak disukai dengan nomina dan tambahkan が. Untuk menyikat gigi, gunakan 歯磨[はみが]きが sebelum predikat.",
        "Lihat apa yang sudah jelas. Jika penanya langsung menanyakan seleramu, nama atau 私[わたし]は bisa tersirat. Jika halnya sudah ditanyakan, nomina itu pun bisa tersirat dalam jawaban.",
        "Pilih ketegasan sesuai situasi. Pakai 嫌[きら]いです saat kamu ingin menyatakan ketidaksukaan dengan jelas. Jika kamu ingin menyampaikannya dengan lebih lunak, sesuaikan pilihan predikat."
      ],
      "borderlineTitle": "Saat seseorang baru saja menawarkan sesuatu",
      "borderline": "Hana memang tidak suka susu. Kepada teman dekat yang sedang membahas selera, ia bisa menyatakannya terus terang. Saat tuan rumah baru saja menawarkan susu, Hana bisa menjawab あまり好[す]きじゃありません。 (“Saya tidak terlalu suka.”) jika ingin menyampaikan seleranya dengan lebih lunak. Ungkapan lunak itu menyampaikan tingkat ketidaksukaan yang lebih ringan. Susu sudah jelas dari tawaran. Menjawab dengan 嫌[きら]いです dalam situasi itu bisa terdengar tajam meskipun bentuknya sopan."
    },
    "comparison": {
      "heading": "Dua cara menyampaikan selera Hana",
      "leftLabel": "Ketidaksukaan langsung",
      "rightLabel": "Ungkapan yang lebih lunak",
      "rows": [
        {
          "aspect": "Ucapan Hana",
          "left": "牛乳[ぎゅうにゅう]が嫌[きら]いです。",
          "right": "牛乳[ぎゅうにゅう]はあまり好[す]きじゃありません。"
        },
        {
          "aspect": "Arti",
          "left": "Saya tidak suka susu.",
          "right": "Saya tidak terlalu suka susu."
        },
        {
          "aspect": "Kapan dipilih",
          "left": "Hana ingin menyatakan ketidaksukaannya dengan jelas.",
          "right": "Hana ingin menyampaikan seleranya dengan lebih halus setelah ditawari susu."
        }
      ],
      "mistakesHeading": "Menyesuaikan ungkapan dan memperbaiki bentuk",
      "mistakes": [
        {
          "wrong": "牛乳[ぎゅうにゅう]が嫌[きら]いです。",
          "right": "牛乳[ぎゅうにゅう]はあまり好[す]きじゃありません。",
          "reason": "Kalimat pertama wajar ketika Hana membicarakan seleranya terus terang. Hana dapat memakai kalimat kedua untuk merespons tawaran dengan menyampaikan seleranya secara lebih lunak.",
          "label": "Sesuaikan ketegasan dengan situasi",
          "context": "Tuan rumah baru saja menawarkan susu kepada Hana.",
          "kind": "alternative"
        },
        {
          "wrong": "私[わたし]は歯磨[はみが]きを嫌[きら]いです。",
          "right": "私[わたし]は歯磨[はみが]きが嫌[きら]いです。",
          "reason": "Hana tetap ingin mengatakan bahwa ia tidak suka menyikat gigi. Dalam pola dasar 嫌[きら]いです, pasangkan 歯磨[はみが]き dengan が.",
          "label": "Tandai hal yang tidak disukai",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan siapa yang dibicarakan, apa yang tidak disukai, dan seberapa langsung penutur ingin mengatakannya."
    },
    "summary": {
      "heading": "Menyatakan apa yang tidak disukai",
      "points": [
        "Tandai hal yang tidak disukai dengan が pada pola N + が + 嫌[きら]いです.",
        "Tambahkan です langsung setelah な-adjektiva 嫌[きら]い untuk membentuk predikat sopan.",
        "Sebut topik saat rujukannya bisa rancu. Pakai 嫌[きら]いです saat ingin menyatakan ketidaksukaan secara langsung."
      ],
      "production": {
        "heading": "Tulis ketidaksukaan Ren",
        "prompt": "Profil menyebut bahwa Mei suka menyikat gigi. Ren jelas tidak suka kegiatan itu. Tulis satu kalimat sopan dalam bahasa Jepang tentang ketidaksukaan Ren. Sebut namanya agar jelas bahwa topiknya berganti."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**私[わたし]は** menunjukkan bahwa Hana membicarakan dirinya. **歯磨[はみが]きが** menyebut hal yang tidak ia sukai. **嫌[きら]いです** adalah predikat yang menyatakan ketidaksukaan secara langsung dalam ragam sopan.",
        "conclusion": "歯磨[はみが]き adalah nomina dalam bahasa Jepang. Terjemahan yang alami di sini adalah “menyikat gigi”. が mengikuti nomina itu karena menyikat gigi adalah hal yang tidak Hana sukai.",
        "note": {
          "heading": "Saat orangnya sudah jelas",
          "body": "Hana bisa mengatakan 歯磨[はみが]きが嫌[きら]いです。 jika temannya sudah tahu bahwa Hana sedang bercerita tentang dirinya. Dalam situasi lain, lihat topik dan giliran bicara untuk mengetahui siapa yang dimaksud."
        }
      },
      "formation": {
        "intro": "N adalah nomina yang menyebut hal yang tidak disukai. Jika perlu menyebut orang yang dibicarakan, letakkan topik + は di depan. Pada tanya–jawab di bawah, teman Hana menanyakan kesukaannya dan Hana memilih menjawab terus terang.",
        "parts": [
          {
            "form": "topik + は",
            "label": "Orang yang dibicarakan"
          },
          {
            "form": "N + が",
            "label": "Hal yang tidak disukai"
          },
          {
            "form": "嫌[きら]いです",
            "label": "Predikat ketidaksukaan"
          }
        ],
        "worked": {
          "parts": [
            "私[わたし]は",
            "歯磨[はみが]きが",
            "嫌[きら]いです。"
          ],
          "translation": "Saya tidak suka menyikat gigi."
        },
        "rowsHeading": "Pakai nomina yang menyebut hal yang tidak disukai",
        "typeNote": "嫌[きら]い adalah な-adjektiva meskipun berakhir dengan い. Untuk predikat sopan yang dipakai di sini, tambahkan です langsung setelah 嫌[きら]い.",
        "questionHeading": "Menjawab pertanyaan tentang kesukaan",
        "turns": [
          {
            "label": "Teman Hana",
            "ja": "A: 歯磨[はみが]きが好[す]きですか。",
            "translation": "A: Kamu suka menyikat gigi?"
          },
          {
            "label": "Hana",
            "ja": "B: いいえ、嫌[きら]いです。",
            "translation": "B: Tidak, saya tidak suka."
          }
        ],
        "noteHeading": "が pada dua pola kesukaan"
      },
      "examples": {
        "intro": "Perhatikan siapa yang sedang dibicarakan pada setiap kalimat.",
        "sentenceContext": "Rin lebih suka berendam. Saat temannya menanyakan kebiasaan mandi, ia bilang terus terang bahwa ia tidak suka mandi dengan pancuran.",
        "dialogueContext": "Ani (A) bertanya tentang berita kepada Nao (B) saat mereka memilih acara untuk ditonton bersama. Nao memang tidak suka berita dan memilih menjawab terus terang.",
        "readingContext": "Untuk poster perkenalan, Ken mencatat pendapat kedua temannya tentang kereta.",
        "sentenceNote": "私[わたし]は merujuk pada Rin, yang sedang bicara. シャワー adalah nomina di depan が. Dalam konteks rutinitas ini, terjemahannya wajar menyebut kegiatan mandi dengan pancuran.",
        "readingNote": "ミオさんは menetapkan topik kalimat pertama. ユイさんは mengalihkan topik di kalimat kedua. 電車[でんしゃ]が tetap sama, sedangkan kedua predikat menyatakan selera yang berbeda."
      },
      "usage": {
        "intro": "Pertimbangkan informasi yang sudah dimiliki lawan bicara dan nada yang sesuai dengan situasinya.",
        "titles": [
          "Tentukan siapa orangnya",
          "Pilih nomina untuk halnya",
          "Cek apa yang sudah diketahui",
          "Tentukan seberapa langsung kamu ingin menjawab"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Makanan yang tidak disukai",
            "ja": "私[わたし]は辛[から]い料理[りょうり]が嫌[きら]いです。",
            "translation": "Saya tidak suka masakan pedas."
          },
          {
            "label": "Suasana yang tidak disukai",
            "ja": "兄[あに]はうるさい場所[ばしょ]が嫌[きら]いです。",
            "translation": "Kakak laki-laki saya tidak suka tempat yang bising."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua kalimat disampaikan oleh Hana tentang 牛乳[ぎゅうにゅう] (susu). Perhatikan seberapa tegas ia menyampaikan seleranya."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G045-Q4",
            "heading": "Ucapan langsung Ken"
          },
          {
            "questionId": "G045-Q5",
            "heading": "Siapa yang tidak suka?"
          },
          {
            "questionId": "G045-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G045-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G045-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "レンさん",
            "translation": "Ren"
          },
          {
            "ja": "歯磨[はみが]き",
            "translation": "kegiatan menyikat gigi"
          }
        ],
        "rubric": [
          "Topik kalimat menunjukkan dengan jelas bahwa orang yang dibicarakan adalah Ren.",
          "Hal yang tidak disukai adalah menyikat gigi, dengan が tepat setelah nominanya.",
          "Predikatnya adalah 嫌[きら]いです.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Pakai nama tokoh dan nomina yang tersedia untuk menulis satu kalimat."
      }
    }
  }
};
