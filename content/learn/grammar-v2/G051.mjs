export default {
  "id": "G051",
  "heading": "Menyebut dua alternatif dengan か",
  "definition": "Letakkan か di antara dua nomina untuk menyajikannya sebagai alternatif.",
  "indonesianContrast": "Seperti “atau” dalam “teh atau kopi”, か berada di antara dua pilihan. Dalam ucapan pelayan, お茶[ちゃ]かコーヒー menjadi satu frasa sebelum です。",
  "meaning": "Pelayan membicarakan minuman dalam paket. Frasa お茶[ちゃ]かコーヒー menyajikan teh dan kopi sebagai dua alternatif. Setelah frasa itu, です menutup pernyataan dengan sopan.\n\nAni memilih teh dan berkata お茶[ちゃ]をください。 Aturan paketlah yang menentukan bahwa Ani mendapat satu minuman. か hanya menghubungkan kedua alternatif yang disebut pelayan.",
  "visual": {
    "kind": "frame",
    "caption": "Ikuti urutan ucapan pelayan saat menjelaskan minuman.",
    "items": [
      {
        "label": "Topik",
        "form": "飲[の]み物[もの]は",
        "description": "Pelayan menjelaskan pilihan minuman."
      },
      {
        "label": "Frasa dua alternatif",
        "form": "お茶[ちゃ]かコーヒー",
        "description": "か menghubungkan teh dan kopi sebagai dua pilihan."
      },
      {
        "label": "Penutup pernyataan",
        "form": "です。",
        "description": "です menutup predikat dengan sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Baca aturan paket terlebih dahulu. Jika satu minuman termasuk, kenali barang apa saja yang bisa dipilih untuk minuman itu.",
      "Hubungkan kedua nama dengan か ketika menyajikan alternatif. Pelayan mengatakan お茶[ちゃ]かコーヒー karena teh dan kopi adalah dua pilihan minuman.",
      "Tentukan tujuan kalimatmu. Untuk memberi tahu pelanggan pilihan yang tersedia, letakkan です setelah frasa alternatif. Pelanggan kemudian dapat menyebut pilihannya dengan をください."
    ],
    "borderline": {
      "situation": "Dua paket makan siang sama-sama mencantumkan sup dan salad. Paket pertama meminta pelanggan memilih satu. Paket kedua sudah mencakup keduanya.",
      "choice": "Untuk paket pertama, gunakan スープかサラダ (“sup atau salad”). Untuk paket kedua, gunakan スープとサラダ (“sup dan salad”).",
      "reason": "Periksa apa yang akan disajikan menurut aturan paket. Gunakan か jika kedua hidangan disebut sebagai alternatif, dan と jika keduanya termasuk."
    }
  },
  "comparison": {
    "title": "Dua pilihan atau dua minuman",
    "leftLabel": "Teh atau kopi",
    "rightLabel": "Teh dan kopi",
    "rows": [
      {
        "aspect": "Aturan paket",
        "left": "Pelanggan boleh memilih satu minuman.",
        "right": "Pelanggan mendapat kedua minuman."
      },
      {
        "aspect": "Ucapan pelayan",
        "left": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
        "right": "飲[の]み物[もの]はお茶[ちゃ]とコーヒーです。"
      },
      {
        "aspect": "Arti",
        "left": "Pilihan minumannya teh atau kopi.",
        "right": "Minumannya teh dan kopi."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Kantin menyediakan dua menu makan siang hari ini. Petugas menjelaskan menunya kepada pelanggan.",
      "ja": "今日[きょう]のランチはカレーかラーメンです。",
      "translation": "Pilihan makan siang hari ini kari atau ramen.",
      "note": "今日[きょう]のランチ menetapkan makan siang hari ini sebagai topik. カレーかラーメン menyebut dua menu yang bisa dipilih. です mengakhiri pernyataan itu."
    },
    {
      "kind": "dialogue",
      "context": "Pelayan (A) menjelaskan pilihan minuman yang sudah termasuk dalam paket. Paketnya mencakup satu minuman. Yui (B) memilih jus.",
      "ja": "A: 飲[の]み物[もの]は水[みず]かジュースです。\nB: ジュースをください。",
      "translation": "A: Pilihan minumannya air atau jus.\nB: Jus, ya.",
      "note": "水[みず]かジュース menyebut dua pilihan. Yui mengucapkan ジュースをください。 sehingga pelayan tahu minuman mana yang ia pesan."
    },
    {
      "kind": "reading",
      "context": "Sora membaca catatan singkat tentang paket sarapan. Catatan itu menyebut makanan yang disajikan dan pilihan minuman. Restoran menyediakan satu minuman per paket.",
      "ja": "食[た]べ物[もの]はパンとサラダです。飲[の]み物[もの]はコーヒーか水[みず]です。",
      "translation": "Makanannya roti dan salad. Pilihan minumannya kopi atau air.",
      "note": "パンとサラダ mencantumkan dua makanan yang sama-sama disajikan. コーヒーか水[みず] menyampaikan dua alternatif untuk satu minuman yang termasuk dalam paket."
    }
  ],
  "production": {
    "prompt": "Kamu menjelaskan paket sarapan kepada pelanggan. Mereka boleh memilih satu minuman, jus atau kopi. Tulis satu pernyataan sopan dalam bahasa Jepang yang menyebut kedua alternatif itu.",
    "given": [
      "飲[の]み物[もの] — minuman",
      "ジュース — jus",
      "コーヒー — kopi"
    ],
    "rubric": [
      "Kedua alternatif disebut, yaitu jus dan kopi.",
      "か berada di antara kedua nama minuman.",
      "Kalimat menyampaikan pilihan sebagai pernyataan sopan dengan です。",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "飲[の]み物[もの]はジュースかコーヒーです。",
    "translation": "Pilihan minumannya jus atau kopi.",
    "note": "ジュースかコーヒー menghubungkan kedua minuman sebagai alternatif. です menjadikannya pernyataan sopan tentang minuman, dan aturan paket menentukan bahwa pelanggan memilih satu."
  },
  "questions": [
    {
      "prompt": "Paket makan Nao mencakup satu minuman, dengan pilihan teh atau air. Pelayan ingin menjelaskan kedua alternatif dalam satu pernyataan sopan. Ucapan mana yang sesuai?",
      "stem": "",
      "options": [
        "飲[の]み物[もの]はお茶[ちゃ]と水[みず]です。",
        "飲[の]み物[もの]はお茶[ちゃ]か水[みず]です。",
        "お茶[ちゃ]ですか、水[みず]ですか。",
        "飲[の]み物[もの]はお茶[ちゃ]です。"
      ],
      "answer": 1,
      "feedback": [
        "と menyebut teh dan air sebagai dua minuman yang sama-sama disajikan. Paket ini meminta Nao memilih satu.",
        "Tepat. か menghubungkan teh dan air sebagai alternatif, lalu です mengakhiri pernyataan.",
        "Kedua pilihan disebut, tetapi ですか pada masing-masing bagian meminta jawaban dari Nao. Tugasnya meminta satu pernyataan.",
        "Kalimat ini hanya menyebut teh. Pelayan perlu menyebut air juga sebagai pilihan."
      ]
    },
    {
      "prompt": "Di kedai, Ken melihat keterangan makanan pada satu paket. Apa isi paket yang disebut di keterangan itu?",
      "stem": "食[た]べ物[もの]はパンとスープです。",
      "options": [
        "Pembeli memilih roti atau sup.",
        "Pembeli hanya mendapat roti.",
        "Pembeli mendapat roti dan sup.",
        "Penjual bertanya apakah pembeli mau sup."
      ],
      "answer": 2,
      "feedback": [
        "と menghubungkan roti dan sup sebagai dua makanan yang sama-sama disajikan. Alternatif memakai か.",
        "パン memang disebut. スープ juga tercantum setelah と, sehingga keduanya termasuk.",
        "Tepat. パンとスープ menyebut roti dan sup bersama sebagai isi paket.",
        "です menutup keterangan isi paket. Kalimat itu tidak meminta pembeli menjawab."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa setiap pagi kamu makan roti atau nasi.",
      "stem": "",
      "starOrder": {
        "before": "朝[あさ]はいつもパン",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        0,
        1,
        3,
        2
      ],
      "options": [
        "か",
        "ご飯[はん]",
        "食[た]べます",
        "を"
      ],
      "answer": 1,
      "feedback": [
        "か mengikuti パン di slot pertama untuk menandai pilihan “atau”.",
        "Tepat. Urutannya 朝[あさ]はいつもパンかご飯[はん]を食[た]べます。",
        "食[た]べます menutup kalimat di slot terakhir.",
        "を menandai objek makanan di slot ketiga sebelum 食[た]べます."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi keterangan menu berikut: minuman paketnya adalah jus atau teh (pilih salah satu).",
      "stem": "",
      "explanation": "Hubungkan dua pilihan ジュース dan お茶[ちゃ] dengan か: ジュースかお茶[ちゃ].",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "セットの飲[の]み物[もの]は",
            "after": "です。"
          }
        ],
        "cues": [
          "jus (ジュース) atau teh (お茶[ちゃ]) · salah satu"
        ],
        "accepted": [
          [
            "ジュースかお茶[ちゃ]"
          ],
          [
            "ジュースかおちゃ"
          ],
          [
            "お茶[ちゃ]かジュース"
          ],
          [
            "おちゃかジュース"
          ]
        ],
        "sample": "セットの飲[の]み物[もの]はジュースかお茶[ちゃ]です。",
        "traps": [
          {
            "patterns": [
              "ジュースとお茶[ちゃ]",
              "ジュースとおちゃ",
              "お茶[ちゃ]とジュース"
            ],
            "feedback": "と berarti keduanya sekaligus (“dan”). Untuk pilihan salah satu, gunakan か: ジュースかお茶[ちゃ]."
          },
          {
            "patterns": [
              "ジュースやお茶[ちゃ]",
              "ジュースやおちゃ",
              "お茶[ちゃ]やジュース"
            ],
            "feedback": "や dipakai untuk daftar contoh terbuka, bukan pilihan salah satu. Gunakan か: ジュースかお茶[ちゃ]."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apa yang akan kamu makan siang ini. Jawab bahwa kamu akan makan udon atau ramen.",
      "stem": "",
      "explanation": "Hubungkan kedua pilihan makanan dengan partikel か: うどんかラーメン.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "昼[ひる]ご飯[はん]は何[なに]を食[た]べますか。"
          }
        ],
        "template": [
          {
            "before": "うーん、",
            "after": "を食[た]べます。"
          }
        ],
        "cues": [
          "udon (うどん) atau ramen (ラーメン) · salah satu"
        ],
        "accepted": [
          [
            "うどんかラーメン"
          ],
          [
            "ラーメンかうどん"
          ]
        ],
        "sample": "うーん、うどんかラーメンを食[た]べます。",
        "traps": [
          {
            "patterns": [
              "うどんとラーメン",
              "ラーメンとうどん"
            ],
            "feedback": "と berarti kamu akan makan keduanya. Untuk menyatakan pilihan “atau”, gunakan か: うどんかラーメン."
          },
          {
            "patterns": [
              "うどんやラーメン",
              "ラーメンやうどん"
            ],
            "feedback": "や hanya menyebut contoh. Untuk pilihan antara dua menu, gunakan か: うどんかラーメン."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan dua alternatif dengan か di antara nomina dan membedakannya dari daftar dengan と serta か di akhir pertanyaan.",
  "situation": "Ani memesan paket makan siang di restoran. Paket itu mencakup satu minuman per pelanggan. Sebelum memilih, Ani mendengarkan pelayan menjelaskan minuman yang tersedia.",
  "formationPattern": "topik + は + (N1 + か + N2) + です",
  "formation": {
    "steps": [
      {
        "from": "飲[の]み物[もの]・お茶[ちゃ]・コーヒー",
        "to": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
        "note": "Tandai topik dengan は. Letakkan か di antara nama minuman, lalu tambahkan です setelah seluruh frasa."
      }
    ],
    "rows": [
      {
        "base": "お茶[ちゃ]・コーヒー",
        "formed": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
        "note": "Kedua minuman disebut sebagai pilihan."
      },
      {
        "base": "カレー・ラーメン",
        "formed": "食[た]べ物[もの]はカレーかラーメンです。",
        "note": "Kedua makanan disebut sebagai pilihan."
      }
    ],
    "note": "Pada pernyataan pelayan, です datang setelah seluruh frasa お茶[ちゃ]かコーヒー. Setelah memilih, Ani menyebut barang yang ia pesan dengan pola お茶[ちゃ]をください。"
  },
  "mistakes": [
    {
      "wrong": "飲[の]み物[もの]はお茶[ちゃ]コーヒーですか。",
      "right": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
      "reason": "Pelayan ingin memberi tahu bahwa pilihannya teh atau kopi. Letakkan か di antara kedua nama minuman dan akhiri pernyataan dengan です。",
      "kind": "form"
    }
  ],
  "summary": [
    "Letakkan か di antara dua nomina untuk menyebut alternatif.",
    "Tambahkan です setelah frasa pilihan untuk menyampaikan satu pernyataan sopan.",
    "Periksa aturan paket untuk mengetahui berapa barang yang bisa dipilih. Gunakan と untuk menyebut barang yang sama-sama termasuk."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
      "translation": "Pilihan minumannya teh atau kopi."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Sisipkan か di antara dua nomina",
      "pattern": "topik + は + (N1 + か + N2) + です",
      "rows": [
        {
          "use": "Menyebut pilihan teh dan kopi",
          "ja": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
          "translation": "Pilihan minumannya teh atau kopi."
        },
        {
          "use": "Menyebut pilihan makanan",
          "ja": "食[た]べ物[もの]はカレーかラーメンです。",
          "translation": "Pilihan makanannya kari atau ramen."
        },
        {
          "use": "Menyebut pilihan air dan jus",
          "ja": "飲[の]み物[もの]は水[みず]かジュースです。",
          "translation": "Pilihan minumannya air atau jus."
        }
      ],
      "note": "Pada pernyataan pelayan, です datang setelah seluruh frasa お茶[ちゃ]かコーヒー. Setelah memilih, Ani menyebut barang yang ia pesan dengan pola お茶[ちゃ]をください。"
    },
    "examples": {
      "heading": "Pilihan makanan dan minuman",
      "sentence": {
        "label": "Dua menu di kantin",
        "ja": "今日[きょう]のランチはカレーかラーメンです。",
        "translation": "Pilihan makan siang hari ini kari atau ramen."
      },
      "dialogue": {
        "label": "Yui memilih jus",
        "turns": [
          {
            "ja": "A: 飲[の]み物[もの]は水[みず]かジュースです。",
            "translation": "A: Pilihan minumannya air atau jus."
          },
          {
            "ja": "B: ジュースをください。",
            "translation": "B: Jus, ya."
          }
        ],
        "note": "水[みず]かジュース menyebut dua pilihan. Yui mengucapkan ジュースをください。 sehingga pelayan tahu minuman mana yang ia pesan."
      },
      "reading": {
        "label": "Catatan paket sarapan",
        "ja": "食[た]べ物[もの]はパンとサラダです。飲[の]み物[もの]はコーヒーか水[みず]です。",
        "translation": "Makanannya roti dan salad. Pilihan minumannya kopi atau air."
      }
    },
    "usage": {
      "heading": "Jelaskan pilihan sesuai aturan menu",
      "steps": [
        "Baca aturan paket terlebih dahulu. Jika satu minuman termasuk, kenali barang apa saja yang bisa dipilih untuk minuman itu.",
        "Hubungkan kedua nama dengan か ketika menyajikan alternatif. Pelayan mengatakan お茶[ちゃ]かコーヒー karena teh dan kopi adalah dua pilihan minuman.",
        "Tentukan tujuan kalimatmu. Untuk memberi tahu pelanggan pilihan yang tersedia, letakkan です setelah frasa alternatif. Pelanggan kemudian dapat menyebut pilihannya dengan をください."
      ],
      "borderlineTitle": "Sup atau salad dalam dua paket",
      "borderline": "Dua paket makan siang sama-sama mencantumkan sup dan salad. Paket pertama meminta pelanggan memilih satu. Paket kedua sudah mencakup keduanya. Untuk paket pertama, gunakan スープかサラダ (“sup atau salad”). Untuk paket kedua, gunakan スープとサラダ (“sup dan salad”). Periksa apa yang akan disajikan menurut aturan paket. Gunakan か jika kedua hidangan disebut sebagai alternatif, dan と jika keduanya termasuk."
    },
    "comparison": {
      "heading": "Dua pilihan atau dua minuman",
      "leftLabel": "Teh atau kopi",
      "rightLabel": "Teh dan kopi",
      "rows": [
        {
          "aspect": "Aturan paket",
          "left": "Pelanggan boleh memilih satu minuman.",
          "right": "Pelanggan mendapat kedua minuman."
        },
        {
          "aspect": "Ucapan pelayan",
          "left": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
          "right": "飲[の]み物[もの]はお茶[ちゃ]とコーヒーです。"
        },
        {
          "aspect": "Arti",
          "left": "Pilihan minumannya teh atau kopi.",
          "right": "Minumannya teh dan kopi."
        }
      ],
      "mistakesHeading": "Sesuaikan aturan dan periksa letak か",
      "mistakes": [
        {
          "wrong": "飲[の]み物[もの]はお茶[ちゃ]とコーヒーです。",
          "right": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
          "reason": "Kalimat dengan と sesuai saat kedua minuman disajikan. Jika pelanggan harus memilih satu dari dua minuman, gunakan か untuk menyajikan teh dan kopi sebagai alternatif.",
          "label": "Sesuaikan ucapan dengan paketnya",
          "context": "Pelayan berpindah dari paket yang menyediakan dua minuman ke paket yang meminta pelanggan memilih satu.",
          "kind": "alternative"
        },
        {
          "wrong": "飲[の]み物[もの]はお茶[ちゃ]コーヒーですか。",
          "right": "飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
          "reason": "Pelayan ingin memberi tahu bahwa pilihannya teh atau kopi. Letakkan か di antara kedua nama minuman dan akhiri pernyataan dengan です。",
          "label": "Taruh か di antara nama barang",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Periksa pilihan yang tersedia dan apa yang ingin disampaikan penutur. Perhatikan juga posisi か dalam kalimat."
    },
    "summary": {
      "heading": "Menyebut pilihan dengan か",
      "points": [
        "Letakkan か di antara dua nomina untuk menyebut alternatif.",
        "Tambahkan です setelah frasa pilihan untuk menyampaikan satu pernyataan sopan.",
        "Periksa aturan paket untuk mengetahui berapa barang yang bisa dipilih. Gunakan と untuk menyebut barang yang sama-sama termasuk."
      ],
      "production": {
        "heading": "Jelaskan pilihan minuman",
        "prompt": "Kamu menjelaskan paket sarapan kepada pelanggan. Mereka boleh memilih satu minuman, jus atau kopi. Tulis satu pernyataan sopan dalam bahasa Jepang yang menyebut kedua alternatif itu."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**飲[の]み物[もの]は** menetapkan minuman sebagai topik. Dalam **お茶[ちゃ]かコーヒー**, か menghubungkan teh dan kopi sebagai alternatif. **です** menutup pernyataan pelayan dengan sopan.",
        "conclusion": "Pelayan memberi tahu Ani pilihan yang tersedia. Ani memilih teh dengan mengatakan お茶[ちゃ]をください。",
        "note": {
          "heading": "Dari mana kita tahu pilihannya satu?",
          "body": "Batas satu minuman berasal dari aturan paket makan siang. か menyampaikan hubungan “atau” antara teh dan kopi. Untuk mengetahui jumlah yang boleh dipesan, perhatikan aturan paketnya."
        }
      },
      "formation": {
        "intro": "N1 dan N2 adalah dua nomina. Susun keduanya sebagai N1 + か + N2, lalu gunakan frasa itu untuk menjelaskan pilihan tentang topik. Dalam dialog di bawah, pelayan menyebut pilihan dan Ani memesan salah satunya.",
        "parts": [
          {
            "form": "topik + は",
            "label": "Hal yang dibicarakan"
          },
          {
            "form": "N1 + か + N2",
            "label": "Frasa dua alternatif"
          },
          {
            "form": "です",
            "label": "Penutup pernyataan sopan"
          }
        ],
        "worked": {
          "parts": [
            "飲[の]み物[もの]は",
            "お茶[ちゃ]かコーヒー",
            "です。"
          ],
          "translation": "Pilihan minumannya teh atau kopi."
        },
        "rowsHeading": "Gunakan frasa pilihan dalam pernyataan",
        "typeNote": "Pada お茶[ちゃ]かコーヒー, kedua nama minuman dihubungkan oleh satu か. Letakkan です setelah コーヒー jika kamu sedang menyampaikan pilihan sebagai pernyataan.",
        "questionHeading": "Pelayan menyebut pilihan, Ani memesan",
        "turns": [
          {
            "label": "Pelayan",
            "ja": "A: 飲[の]み物[もの]はお茶[ちゃ]かコーヒーです。",
            "translation": "A: Pilihan minumannya teh atau kopi."
          },
          {
            "label": "Ani",
            "ja": "B: お茶[ちゃ]をください。",
            "translation": "B: Teh, ya."
          }
        ],
        "noteHeading": "Bedakan menyebut pilihan dan memesan"
      },
      "examples": {
        "intro": "Perhatikan barang yang dihubungkan dan cara pelanggan menyebut pilihannya.",
        "sentenceContext": "Kantin menyediakan dua menu makan siang hari ini. Petugas menjelaskan menunya kepada pelanggan.",
        "dialogueContext": "Pelayan (A) menjelaskan pilihan minuman yang sudah termasuk dalam paket. Paketnya mencakup satu minuman. Yui (B) memilih jus.",
        "readingContext": "Sora membaca catatan singkat tentang paket sarapan. Catatan itu menyebut makanan yang disajikan dan pilihan minuman. Restoran menyediakan satu minuman per paket.",
        "sentenceNote": "今日[きょう]のランチ menetapkan makan siang hari ini sebagai topik. カレーかラーメン menyebut dua menu yang bisa dipilih. です mengakhiri pernyataan itu.",
        "readingNote": "パンとサラダ mencantumkan dua makanan yang sama-sama disajikan. コーヒーか水[みず] menyampaikan dua alternatif untuk satu minuman yang termasuk dalam paket."
      },
      "usage": {
        "intro": "Cari tahu apakah penutur menyajikan alternatif atau menyebut beberapa barang yang termasuk.",
        "titles": [
          "Kenali aturan dan barangnya",
          "Susun dua alternatif",
          "Tentukan fungsi ucapan"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Pilihan hari pertemuan",
            "ja": "会議[かいぎ]は木曜日[もくようび]か金曜日[きんようび]です。",
            "translation": "Rapatnya hari Kamis atau hari Jumat."
          },
          {
            "label": "Pilihan transportasi",
            "ja": "バスか電車[でんしゃ]で行[い]きます。",
            "translation": "Saya akan pergi naik bus atau kereta."
          }
        ]
      },
      "comparison": {
        "intro": "Dua paket mencantumkan teh dan kopi. Perhatikan penghubungnya untuk tahu apakah pelayan sedang menyebut alternatif atau menyebut dua minuman yang sama-sama disajikan.",
        "closingHeading": "Saat か muncul di akhir pertanyaan",
        "closing": "Pelayan menggunakan お茶[ちゃ]ですか。 untuk mengonfirmasi bahwa pesanannya teh. Di sini か mengikuti です. Pelayan juga bisa mengajukan satu pertanyaan alternatif dengan dua bagian, seperti お茶[ちゃ]ですか、コーヒーですか。 Pada お茶[ちゃ]かコーヒー, satu か langsung menghubungkan dua nomina.",
        "closingExamples": [
          {
            "ja": "お茶[ちゃ]ですか。",
            "translation": "Apakah minumannya teh?"
          },
          {
            "ja": "お茶[ちゃ]ですか、コーヒーですか。",
            "translation": "Mau teh atau kopi?"
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G051-Q4",
            "heading": "Umumkan pilihan minuman"
          },
          {
            "questionId": "G051-Q5",
            "heading": "Baca isi paket roti dan sup"
          },
          {
            "questionId": "G051-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G051-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G051-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "飲[の]み物[もの]",
            "translation": "minuman"
          },
          {
            "ja": "ジュース",
            "translation": "jus"
          },
          {
            "ja": "コーヒー",
            "translation": "kopi"
          }
        ],
        "rubric": [
          "Kedua alternatif disebut, yaitu jus dan kopi.",
          "か berada di antara kedua nama minuman.",
          "Kalimat menyampaikan pilihan sebagai pernyataan sopan dengan です。",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Pakai kedua nama minuman dan akhiri ucapan sebagai pernyataan."
      }
    }
  }
};
