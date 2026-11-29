export default {
  "id": "G115",
  "heading": "Membandingkan dua hal dengan より",
  "definition": "Gunakan A + は + B + より + predikat sifat untuk membandingkan A dengan B. B menjadi patokan, dan predikat menunjukkan sifat yang dibandingkan.",
  "indonesianContrast": "Bahasa Indonesia mengatakan “lebih panas daripada kemarin”. Pada ucapan Ani, 昨日[きのう]より menyebut patokan sebelum 暑[あつ]いです. Makna “lebih” muncul ketika sifat itu dibandingkan dengan patokannya.",
  "meaning": "今日[きょう]は menetapkan hari ini sebagai topik. 昨日[きのう]より menjadikan kemarin sebagai patokan pembanding. 暑[あつ]いです menunjukkan bahwa dibandingkan dengan patokan itu, hari ini lebih panas.\n\nCatatan menunjukkan hasil pengukuran 30 °C pada hari ini dan 24 °C pada kemarin. Ucapan Ani menyampaikan arah perbandingan. Jumlah selisih dan keadaan sepanjang hari memerlukan informasi tambahan.",
  "visual": {
    "kind": "frame",
    "caption": "Baca ucapan Ani dari topik ke patokan, lalu ke sifat.",
    "items": [
      {
        "label": "Topik",
        "form": "今日[きょう]は",
        "description": "A adalah hari ini. Suhu siangnya 30 °C."
      },
      {
        "label": "Patokan",
        "form": "昨日[きのう]より",
        "description": "B adalah kemarin. Suhu siangnya 24 °C."
      },
      {
        "label": "Sifat yang dibandingkan",
        "form": "暑[あつ]いです。",
        "description": "暑[あつ]いです membandingkan seberapa panas kedua hari pada waktu pengukuran."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pilih hal yang sedang kamu bicarakan dan letakkan sebelum は. Jika kamu membahas perubahan suhu hari ini, jadikan hari ini topiknya.",
      "Pilih patokan yang relevan dan letakkan sebelum より. Untuk membandingkan suhu siang hari ini dengan kemarin, gunakan bacaan dari tempat dan jam yang sama.",
      "Tentukan sifat yang bisa dibandingkan pada keduanya. Pilih predikat yang sesuai dengan data dan periksa lagi arah perbandingannya."
    ],
    "borderline": {
      "situation": "Besok, Ani kembali membandingkan catatan suhu. Dua bacaan pukul dua belas siang dari tempat yang sama sama-sama menunjukkan 27 °C.",
      "choice": "Untuk dua pengukuran itu, Ani dapat mengatakan bahwa suhunya sama.",
      "reason": "Data yang sama tinggi belum mendukung klaim bahwa salah satu hari lebih panas. Kesimpulan hanya berlaku pada waktu pengukuran yang dicatat."
    }
  },
  "comparison": {
    "title": "Arah sama, fokus berbeda",
    "leftLabel": "A + は + B + より",
    "rightLabel": "B + より + A + のほうが",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
        "right": "昨日[きのう]より今日[きょう]のほうが暑[あつ]いです。"
      },
      {
        "aspect": "Arti",
        "left": "Hari ini lebih panas daripada kemarin.",
        "right": "Hari ini lebih panas daripada kemarin."
      },
      {
        "aspect": "Cara menyajikan perbandingan",
        "left": "今日[きょう]は membuka kalimat dengan hari ini sebagai topik.",
        "right": "昨日[きのう]より menyebut patokan lebih dulu. 今日[きょう]のほうが menonjolkan hari ini sebagai sisi yang lebih panas."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Dalam laporan cuaca sekolah, Mei mencatat suhu pukul tujuh pagi pada dua hari. Pagi ini suhunya 16 °C. Kemarin pagi suhunya 21 °C pada jam dan tempat yang sama.",
      "ja": "今朝[けさ]は昨日[きのう]の朝[あさ]より寒[さむ]いです。",
      "translation": "Pagi ini lebih dingin daripada kemarin pagi.",
      "note": "今朝[けさ]は adalah topik. Patokannya seluruh frasa 昨日[きのう]の朝[あさ] sebelum より. 寒[さむ]いです sesuai dengan hasil pengukuran pagi ini yang lebih rendah."
    },
    {
      "kind": "dialogue",
      "context": "Ken (A) dan Hana (B) memilih ruang belajar. Cahaya dari jendela besar menerangi ruangan tempat mereka berdiri. Ruangan yang mereka tunjuk di seberang lorong tampak lebih redup pada saat yang sama.",
      "ja": "A: この部屋[へや]はあの部屋[へや]より明[あか]るいですか。\nB: はい、明[あか]るいです。",
      "translation": "A: Apakah ruangan ini lebih terang daripada ruangan itu?\nB: Ya, ruangan ini lebih terang.",
      "note": "この部屋[へや] adalah ruangan tempat mereka berdiri. あの部屋[へや] menjadi patokannya. Hana cukup menjawab dengan sifat 明[あか]るいです karena kedua ruangan sudah disebut dalam pertanyaan."
    },
    {
      "kind": "reading",
      "context": "Sora membuat catatan untuk teman yang sedang mencari tempat membaca. Ia mendengar murid-murid berbicara di lorong, sementara di kelas orang-orang membaca dalam diam.",
      "ja": "教室[きょうしつ]は廊下[ろうか]より静[しず]かです。今[いま]、みんな本[ほん]を読[よ]んでいます。",
      "translation": "Ruang kelas lebih tenang daripada lorong. Sekarang semua orang di kelas sedang membaca buku.",
      "note": "廊下[ろうか] berarti “lorong” dan menjadi patokan. 静[しず]かです membandingkan ketenangan pada saat Sora mengamati kedua tempat. Kalimat berikutnya menjelaskan kegiatan orang-orang di kelas."
    }
  ],
  "production": {
    "prompt": "Kamu mencatat luas dua ruang di sekolah. Ruang kelas luasnya 48 meter persegi dan perpustakaan kecil luasnya 32 meter persegi. Tulis satu kalimat sopan yang menjadikan ruang kelas topik dan membandingkan luasnya dengan perpustakaan.",
    "given": [
      "教室[きょうしつ] — ruang kelas",
      "図書館[としょかん] — perpustakaan",
      "広[ひろ]い — luas"
    ],
    "rubric": [
      "Ruang kelas menjadi topik yang diikuti は.",
      "Perpustakaan berada tepat sebelum より sebagai patokan.",
      "Predikat menyatakan bahwa ruang kelas lebih luas, sesuai dengan data.",
      "広[ひろ]い diikuti です. Kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "教室[きょうしつ]は図書館[としょかん]より広[ひろ]いです。",
    "translation": "Ruang kelas lebih luas daripada perpustakaan.",
    "note": "教室[きょうしつ]は menetapkan ruang kelas sebagai topik. 図書館[としょかん]より menyebut patokan. 広[ひろ]いです sesuai dengan luas 48 meter persegi dibandingkan 32 meter persegi."
  },
  "questions": [
    {
      "prompt": "Di toko, buku catatan harganya 300 yen dan pena 150 yen. Pilih kalimat yang menyebut buku catatan sebagai topik dan membandingkan harganya dengan pena.",
      "stem": "",
      "options": [
        "ノートはペンより安[やす]いです。",
        "ノートはペンより高[たか]いです。",
        "ペンはノートより高[たか]いです。",
        "ノートはペンより重[おも]いです。"
      ],
      "answer": 1,
      "feedback": [
        "安[やす]いです berarti lebih murah dalam pola ini. Buku catatan berharga 300 yen, lebih tinggi daripada harga pena.",
        "Tepat. ノートは menyebut buku catatan sebagai topik, ペンより memberi patokan, dan 高[たか]いです menyatakan harga lebih tinggi.",
        "Kalimat ini menjadikan pena topik dan menyatakan bahwa pena lebih mahal. Data menunjukkan buku catatan lebih mahal.",
        "重[おも]いです membandingkan berat. Data di toko hanya menyebut harga kedua barang."
      ]
    },
    {
      "prompt": "Hana mencatat kalimat berikut setelah membandingkan dua tas. Berdasarkan kalimat itu saja, kesimpulan mana yang tepat?",
      "stem": "このかばんはあのかばんより軽[かる]いです。",
      "options": [
        "Tas yang itu lebih ringan daripada tas ini.",
        "Tas ini dan tas itu sama ringan.",
        "Tas ini lebih ringan daripada tas yang itu.",
        "Tas ini lebih murah daripada tas yang itu."
      ],
      "answer": 2,
      "feedback": [
        "あのかばん sebelum より menjadi patokan. Tas yang dinyatakan lebih ringan adalah このかばん.",
        "軽[かる]いです bersama より menunjukkan bahwa tas ini lebih ringan daripada patokannya. Kalimat menyatakan perbedaan.",
        "Tepat. このかばん adalah topik, あのかばん adalah patokan, dan 軽[かる]いです menyebut perbandingan berat.",
        "軽[かる]いです berarti ringan. Kalimat memberi informasi tentang berat kedua tas."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa kereta lebih cepat daripada bus.",
      "stem": "",
      "starOrder": {
        "before": "空港[くうこう]まで",
        "after": "です。",
        "starSlot": 1
      },
      "correctOrder": [
        1,
        0,
        3,
        2
      ],
      "options": [
        "バスより",
        "電車[でんしゃ]は",
        "速[はや]い",
        "ずっと"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya 空港[くうこう]まで電車[でんしゃ]はバスよりずっと速[はや]いです。",
        "電車[でんしゃ]は menyebut topik utama yang dibandingkan di slot pertama.",
        "速[はや]い menyebut sifat perbandingan tepat sebelum です.",
        "ずっと menegaskan selisih yang jauh di slot ketiga."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa musim panas lebih panas daripada musim semi.",
      "stem": "",
      "explanation": "Letakkan pembanding diikuti より sebelum kata sifat: 春[はる]より暑[あつ]いです.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "夏[なつ]は",
            "after": "。"
          }
        ],
        "cues": [
          "lebih panas (暑[あつ]い) daripada musim semi (春[はる]) · sopan"
        ],
        "accepted": [
          [
            "春[はる]より暑[あつ]いです"
          ],
          [
            "はるよりあついです"
          ]
        ],
        "sample": "夏[なつ]は春[はる]より暑[あつ]いです。",
        "traps": [
          {
            "patterns": [
              "春[はる]から暑[あつ]いです",
              "はるからあついです"
            ],
            "feedback": "Pembanding memakai より, bukan から: 春[はる]より暑[あつ]いです."
          },
          {
            "patterns": [
              "春[はる]のほう暑[あつ]いです",
              "はるのほうあついです"
            ],
            "feedback": "Untuk “daripada B”, gunakan Bより: 春[はる]より暑[あつ]いです."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah hari ini lebih dingin daripada kemarin. Jawab bahwa hari ini lebih hangat daripada kemarin.",
      "stem": "",
      "explanation": "Gunakan pola AはBより + kata sifat: 昨日[きのう]より暖[あたた]かいです.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "今日[きょう]は昨日[きのう]より寒[さむ]いですか。"
          }
        ],
        "template": [
          {
            "before": "いいえ、今日[きょう]は",
            "after": "。"
          }
        ],
        "cues": [
          "lebih hangat (暖[あたた]かい) daripada kemarin (昨日[きのう]) · sopan"
        ],
        "accepted": [
          [
            "昨日[きのう]より暖[あたた]かいです"
          ],
          [
            "きのうよりあたたかいです"
          ]
        ],
        "sample": "いいえ、今日[きょう]は昨日[きのう]より暖[あたた]かいです。",
        "traps": [
          {
            "patterns": [
              "昨日[きのう]が暖[あたた]かいです",
              "きのうがあたたかいです"
            ],
            "feedback": "Untuk membandingkan dengan kemarin, pakai より: 昨日[きのう]より暖[あたた]かいです."
          },
          {
            "patterns": [
              "昨日[きのう]より寒[さむ]いです",
              "きのうよりさむいです"
            ],
            "feedback": "Karena diawali いいえ, nyatakan lebih hangat: 昨日[きのう]より暖[あたた]かいです."
          }
        ]
      }
    }
  ],
  "goal": "Membandingkan dua hal dengan menetapkan topik, patokan dengan より, dan predikat sifat yang sesuai dengan fakta.",
  "situation": "Ani dan Rina melihat catatan suhu siang dari alat ukur di tempat yang sama. Suhu hari ini tercatat 30 °C. Kemarin, pada jam pengukuran yang sama, suhunya 24 °C. Ani menyampaikan hasil perbandingannya kepada Rina.",
  "formationPattern": "A + は + B + より + predikat sifat sopan",
  "formation": {
    "steps": [
      {
        "from": "昨日[きのう]",
        "to": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
        "note": "Beri より setelah patokan. Sebut topik dengan は dan akhiri dengan predikat sifat sopan."
      }
    ],
    "rows": [
      {
        "base": "暑[あつ]い",
        "formed": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
        "note": "Pertahankan い sebelum です."
      },
      {
        "base": "静[しず]か",
        "formed": "図書館[としょかん]は教室[きょうしつ]より静[しず]かです。",
        "note": "Tambahkan です langsung setelah 静[しず]か."
      }
    ],
    "note": "Rina menambahkan か setelah predikat sopan untuk memastikan hasil perbandingan. Ani membenarkan arah perbandingannya berdasarkan dua bacaan suhu siang."
  },
  "mistakes": [
    {
      "wrong": "昨日[きのう]は今日[きょう]より暑[あつ]いです。",
      "right": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
      "reason": "Susunan kalimat pertama gramatikal, tetapi maknanya “Kemarin lebih panas daripada hari ini.” Untuk data 30 °C hari ini dan 24 °C kemarin, gunakan 今日[きょう]は sebagai topik dan 昨日[きのう]より sebagai patokan.",
      "kind": "context"
    }
  ],
  "summary": [
    "A sebelum は menjadi topik. B sebelum より menjadi patokan pembanding.",
    "Predikat menunjukkan aspek yang dibandingkan. Untuk bentuk sopan, sertakan い pada kata sifat い sebelum です. Pada kata sifat な, tambahkan です langsung setelah bentuk dasarnya.",
    "Cocokkan arah perbandingan dengan data yang tersedia. Kalimat membandingkan sifat terhadap patokan yang ditandai より."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
      "translation": "Hari ini lebih panas daripada kemarin."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun perbandingan",
      "pattern": "A + は + B + より + predikat sifat sopan",
      "rows": [
        {
          "use": "Kata sifat い. Siang ini 30 °C, kemarin 24 °C.",
          "ja": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
          "translation": "Hari ini lebih panas daripada kemarin."
        },
        {
          "use": "Kata sifat な. Ruang baca lengang, kelas sebelah sedang ramai.",
          "ja": "図書館[としょかん]は教室[きょうしつ]より静[しず]かです。",
          "translation": "Perpustakaan lebih tenang daripada ruang kelas."
        }
      ],
      "note": "Rina menambahkan か setelah predikat sopan untuk memastikan hasil perbandingan. Ani membenarkan arah perbandingannya berdasarkan dua bacaan suhu siang."
    },
    "examples": {
      "heading": "Perbandingan dalam tiga situasi",
      "sentence": {
        "label": "Melaporkan suhu pagi",
        "ja": "今朝[けさ]は昨日[きのう]の朝[あさ]より寒[さむ]いです。",
        "translation": "Pagi ini lebih dingin daripada kemarin pagi."
      },
      "dialogue": {
        "label": "Memastikan ruang yang lebih terang",
        "turns": [
          {
            "ja": "A: この部屋[へや]はあの部屋[へや]より明[あか]るいですか。",
            "translation": "A: Apakah ruangan ini lebih terang daripada ruangan itu?"
          },
          {
            "ja": "B: はい、明[あか]るいです。",
            "translation": "B: Ya, ruangan ini lebih terang."
          }
        ],
        "note": "この部屋[へや] adalah ruangan tempat mereka berdiri. あの部屋[へや] menjadi patokannya. Hana cukup menjawab dengan sifat 明[あか]るいです karena kedua ruangan sudah disebut dalam pertanyaan."
      },
      "reading": {
        "label": "Membaca catatan tentang ruang kelas",
        "ja": "教室[きょうしつ]は廊下[ろうか]より静[しず]かです。今[いま]、みんな本[ほん]を読[よ]んでいます。",
        "translation": "Ruang kelas lebih tenang daripada lorong. Sekarang semua orang di kelas sedang membaca buku."
      }
    },
    "usage": {
      "heading": "Cocokkan kalimat dengan data",
      "steps": [
        "Pilih hal yang sedang kamu bicarakan dan letakkan sebelum は. Jika kamu membahas perubahan suhu hari ini, jadikan hari ini topiknya.",
        "Pilih patokan yang relevan dan letakkan sebelum より. Untuk membandingkan suhu siang hari ini dengan kemarin, gunakan bacaan dari tempat dan jam yang sama.",
        "Tentukan sifat yang bisa dibandingkan pada keduanya. Pilih predikat yang sesuai dengan data dan periksa lagi arah perbandingannya."
      ],
      "borderlineTitle": "Jika hasil pengukurannya sama",
      "borderline": "Besok, Ani kembali membandingkan catatan suhu. Dua bacaan pukul dua belas siang dari tempat yang sama sama-sama menunjukkan 27 °C. Untuk dua pengukuran itu, Ani dapat mengatakan bahwa suhunya sama. Data yang sama tinggi belum mendukung klaim bahwa salah satu hari lebih panas. Kesimpulan hanya berlaku pada waktu pengukuran yang dicatat."
    },
    "comparison": {
      "heading": "Arah sama, fokus berbeda",
      "leftLabel": "A + は + B + より",
      "rightLabel": "B + より + A + のほうが",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
          "right": "昨日[きのう]より今日[きょう]のほうが暑[あつ]いです。"
        },
        {
          "aspect": "Arti",
          "left": "Hari ini lebih panas daripada kemarin.",
          "right": "Hari ini lebih panas daripada kemarin."
        },
        {
          "aspect": "Cara menyajikan perbandingan",
          "left": "今日[きょう]は membuka kalimat dengan hari ini sebagai topik.",
          "right": "昨日[きのう]より menyebut patokan lebih dulu. 今日[きょう]のほうが menonjolkan hari ini sebagai sisi yang lebih panas."
        }
      ],
      "mistakesHeading": "Sesuaikan fokus dan periksa arah",
      "mistakes": [
        {
          "wrong": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
          "right": "昨日[きのう]より今日[きょう]のほうが暑[あつ]いです。",
          "reason": "Kalimat pertama wajar ketika Ani membahas hari ini sebagai topik. Bentuk dengan のほうが sesuai ketika ia ingin menonjolkan hari ini dari dua hari yang dibandingkan.",
          "label": "Menonjolkan sisi yang lebih panas",
          "context": "Ani menyajikan kembali hasil pengukuran yang sama, kali ini dengan fokus pada sisi yang lebih panas.",
          "kind": "alternative"
        },
        {
          "wrong": "昨日[きのう]は今日[きょう]より暑[あつ]いです。",
          "right": "今日[きょう]は昨日[きのう]より暑[あつ]いです。",
          "reason": "Susunan kalimat pertama gramatikal, tetapi maknanya “Kemarin lebih panas daripada hari ini.” Untuk data 30 °C hari ini dan 24 °C kemarin, gunakan 今日[きょう]は sebagai topik dan 昨日[きのう]より sebagai patokan.",
          "label": "Periksa arah terhadap data",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Tentukan topik, patokan, dan aspek sebelum memeriksa apakah kalimat sesuai dengan data."
    },
    "summary": {
      "heading": "Bandingkan dua hal dengan tepat",
      "points": [
        "A sebelum は menjadi topik. B sebelum より menjadi patokan pembanding.",
        "Predikat menunjukkan aspek yang dibandingkan. Untuk bentuk sopan, sertakan い pada kata sifat い sebelum です. Pada kata sifat な, tambahkan です langsung setelah bentuk dasarnya.",
        "Cocokkan arah perbandingan dengan data yang tersedia. Kalimat membandingkan sifat terhadap patokan yang ditandai より."
      ],
      "production": {
        "heading": "Bandingkan luas dua ruang",
        "prompt": "Kamu mencatat luas dua ruang di sekolah. Ruang kelas luasnya 48 meter persegi dan perpustakaan kecil luasnya 32 meter persegi. Tulis satu kalimat sopan yang menjadikan ruang kelas topik dan membandingkan luasnya dengan perpustakaan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**今日[きょう]は** menunjukkan topik yang dibahas, hari ini. **昨日[きのう]より** menjadikan kemarin sebagai patokan. **暑[あつ]いです** menyebut aspek panas yang dibandingkan.",
        "conclusion": "Suhu siang hari ini 30 °C dan kemarin 24 °C. Karena bacaan hari ini lebih tinggi, Ani mengatakan bahwa hari ini lebih panas daripada kemarin.",
        "note": {
          "heading": "Apa yang dinyatakan kalimatnya?",
          "body": "Kalimat Jepang menunjukkan arah perbandingan. Angka 30 °C dan 24 °C berasal dari catatan suhu. Untuk mengetahui keadaan sepanjang hari, Ani memerlukan pengukuran lain."
        }
      },
      "formation": {
        "intro": "Pada dialog di bawah, Rina ingin memastikan apa yang ditunjukkan dua bacaan suhu. Ani membahas hari ini dan memakai kemarin sebagai patokan.",
        "parts": [
          {
            "form": "A + は",
            "label": "Hal yang dibicarakan"
          },
          {
            "form": "B + より",
            "label": "Patokan pembanding"
          },
          {
            "form": "predikat sifat sopan",
            "label": "Aspek perbandingan"
          }
        ],
        "worked": {
          "parts": [
            "今日[きょう]は",
            "昨日[きのう]より",
            "暑[あつ]いです。"
          ],
          "translation": "Hari ini lebih panas daripada kemarin."
        },
        "rowsHeading": "Pakai kata sifat い atau な",
        "typeNote": "Letakkan より tepat setelah B, yaitu 昨日[きのう]. Pada predikat sopan, kata sifat い seperti 暑[あつ]い mempertahankan い sebelum です. Kata sifat な seperti 静[しず]か langsung diikuti です, sehingga bentuknya 静[しず]かです.",
        "questionHeading": "Rina memastikan arah perbandingan",
        "turns": [
          {
            "label": "Rina",
            "ja": "A: 今日[きょう]は昨日[きのう]より暑[あつ]いですか。",
            "translation": "A: Apakah hari ini lebih panas daripada kemarin?"
          },
          {
            "label": "Ani",
            "ja": "B: はい。今日[きょう]は昨日[きのう]より暑[あつ]いです。",
            "translation": "B: Ya. Hari ini lebih panas daripada kemarin."
          }
        ],
        "noteHeading": "Mengubah pernyataan menjadi pertanyaan"
      },
      "examples": {
        "intro": "Temukan topik, patokan, dan fakta yang mendukung arah perbandingan di tiap situasi.",
        "sentenceContext": "Dalam laporan cuaca sekolah, Mei mencatat suhu pukul tujuh pagi pada dua hari. Pagi ini suhunya 16 °C. Kemarin pagi suhunya 21 °C pada jam dan tempat yang sama.",
        "dialogueContext": "Ken (A) dan Hana (B) memilih ruang belajar. Cahaya dari jendela besar menerangi ruangan tempat mereka berdiri. Ruangan yang mereka tunjuk di seberang lorong tampak lebih redup pada saat yang sama.",
        "readingContext": "Sora membuat catatan untuk teman yang sedang mencari tempat membaca. Ia mendengar murid-murid berbicara di lorong, sementara di kelas orang-orang membaca dalam diam.",
        "sentenceNote": "今朝[けさ]は adalah topik. Patokannya seluruh frasa 昨日[きのう]の朝[あさ] sebelum より. 寒[さむ]いです sesuai dengan hasil pengukuran pagi ini yang lebih rendah.",
        "readingNote": "廊下[ろうか] berarti “lorong” dan menjadi patokan. 静[しず]かです membandingkan ketenangan pada saat Sora mengamati kedua tempat. Kalimat berikutnya menjelaskan kegiatan orang-orang di kelas."
      },
      "usage": {
        "intro": "Pikirkan hal yang ingin kamu laporkan dan patokan yang cocok untuk membandingkannya.",
        "titles": [
          "Tentukan topik A",
          "Tentukan patokan B",
          "Cocokkan sifat dengan data"
        ],
        "examplesHeading": "Topik dan patokan",
        "examples": [
          {
            "label": "Membandingkan kecepatan transportasi",
            "ja": "電車[でんしゃ]はバスより速[はや]いです。",
            "translation": "Kereta lebih cepat daripada bus."
          },
          {
            "label": "Membandingkan jarak lokasi",
            "ja": "図書館[としょかん]は郵便局[ゆうびんきょく]より近[ちか]いです。",
            "translation": "Perpustakaan lebih dekat daripada kantor pos."
          }
        ]
      },
      "comparison": {
        "intro": "Data tetap sama. Siang hari ini 30 °C dan kemarin 24 °C. Kedua ucapan menyampaikan arah perbandingan yang sama dalam ragam sopan."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G115-Q4",
            "heading": "Bandingkan dua harga"
          },
          {
            "questionId": "G115-Q5",
            "heading": "Kenali patokan dan arah"
          },
          {
            "questionId": "G115-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G115-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G115-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "教室[きょうしつ]",
            "translation": "ruang kelas"
          },
          {
            "ja": "図書館[としょかん]",
            "translation": "perpustakaan"
          },
          {
            "ja": "広[ひろ]い",
            "translation": "luas"
          }
        ],
        "rubric": [
          "Ruang kelas menjadi topik yang diikuti は.",
          "Perpustakaan berada tepat sebelum より sebagai patokan.",
          "Predikat menyatakan bahwa ruang kelas lebih luas, sesuai dengan data.",
          "広[ひろ]い diikuti です. Kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Gunakan nama ruang yang diminta sebagai topik. Cocokkan sifat dan arah dengan kedua angka."
      }
    }
  }
};
