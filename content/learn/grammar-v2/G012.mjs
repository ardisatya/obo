export default {
  "id": "G012",
  "heading": "Menanyakan dan menunjukkan letak",
  "definition": "Saat orientasi sekolah, A menunggu di dekat jendela koridor. B berdiri dekat pintu masuk, di bagian koridor yang berbeda. A belum tahu letak ruang kelas, jadi A bertanya. B menunjuk pintu di ujung koridor, jauh dari mereka berdua.",
  "indonesianContrast": "“Di mana?” meminta letak. “Yang mana?” membantu mengenali satu kandidat. Dalam bahasa Jepang, gunakan どこ untuk letak dan どれ untuk kandidat.",
  "goal": "Menanyakan lokasi dengan どこ dan menunjukkan tempat dari sudut pandang pembicara.",
  "situation": "Saat orientasi sekolah, A menunggu di dekat jendela koridor. B berdiri dekat pintu masuk, di bagian koridor yang berbeda. A belum tahu letak ruang kelas, jadi A bertanya. B menunjuk pintu di ujung koridor, jauh dari mereka berdua.",
  "meaning": "Saat orientasi sekolah, A menunggu di dekat jendela koridor. B berdiri dekat pintu masuk, di bagian koridor yang berbeda. A belum tahu letak ruang kelas, jadi A bertanya. B menunjuk pintu di ujung koridor, jauh dari mereka berdua.\n\nA: 教室[きょうしつ]はどこですか。\nB: あそこです。\nA: Ruang kelasnya di mana?\nB: Di sana.\n\nA menyebut ruang yang dicari. B menunjukkan lokasi ruang kelas lewat pintu yang mengarah ke ruangan itu.\n\nKetika B menjawab, B menjadi pembicara dan A menjadi lawan bicara. Dari posisi B, koridornya dapat dibaca seperti ini.\n\nどこ meminta informasi lokasi. A bisa bertanya meski belum melihat pintu kelas. Dekat dan jauh mengikuti tata letak dan posisi kedua orang. Jika A perlu mengenali satu pintu dari beberapa kandidat, A dapat memakai どれ.",
  "visual": {
    "kind": "position",
    "caption": "B berada dekat pintu masuk, A berada di dekat jendela, dan kelas ada di ujung koridor.",
    "items": [
      {
        "label": "Wilayah pembicara",
        "form": "ここ",
        "description": "Dari posisi B, ini area pintu masuk yang dekat dengannya."
      },
      {
        "label": "Sisi lawan bicara",
        "form": "そこ",
        "description": "Dari posisi B, ini area di sisi A yang berdiri terpisah dekat jendela."
      },
      {
        "label": "Tempat jauh",
        "form": "あそこ",
        "description": "Ini ujung koridor yang jauh dari A dan B. Ruang kelas berada di sana."
      },
      {
        "label": "Pertanyaan lokasi",
        "form": "どこ",
        "description": "Meminta informasi lokasi tanpa menetapkan salah satu wilayah pada diagram tempat."
      }
    ]
  },
  "meaningPage": {
    "layout": "demonstratives",
    "example": {
      "ja": "A: 教室[きょうしつ]はどこですか。\nB: あそこです。",
      "translation": "A: Ruang kelasnya di mana?\nB: Di sana."
    }
  },
  "formationPattern": "N + は + どこ + です + か",
  "formation": {
    "steps": [
      {
        "from": "N",
        "to": "教室[きょうしつ]",
        "note": "Sebut tempat atau hal yang dicari."
      },
      {
        "from": "は",
        "to": "は",
        "note": "Tandai topik."
      },
      {
        "from": "どこ",
        "to": "どこ",
        "note": "Tanyakan letak."
      },
      {
        "from": "です",
        "to": "です",
        "note": "Pakai bentuk sopan dalam pola ini."
      },
      {
        "from": "か",
        "to": "か。",
        "note": "Akhiri pertanyaan."
      }
    ],
    "rows": [
      {
        "base": "Dekat penjawab",
        "formed": "ここです。",
        "note": "Di sini."
      },
      {
        "base": "Di sisi lawan bicara yang terpisah",
        "formed": "そこです。",
        "note": "Di situ."
      },
      {
        "base": "Jauh dari keduanya",
        "formed": "あそこです。",
        "note": "Di sana."
      }
    ],
    "note": "N adalah nama tempat atau hal yang dicari. Slot contohnya 教室[きょうしつ], は, どこ, です, dan か. Kalimat utuhnya 教室[きょうしつ]はどこですか。"
  },
  "mistakes": [
    {
      "wrong": "教室[きょうしつ]はですどこか。",
      "right": "教室[きょうしつ]はどこですか。",
      "reason": "Dalam pertanyaan letak dengan です, letakkan どこ sesudah topik, lalu tutup dengan ですか。",
      "kind": "form"
    }
  ],
  "examples": [
    {
      "kind": "sentence",
      "context": "Saat tur sekolah, petugas dan siswa baru berdiri bersama di dalam sebuah ruangan. Petugas memperkenalkan ruangan tempat mereka berdiri.",
      "ja": "ここは教室[きょうしつ]です。",
      "translation": "Ini ruang kelas.",
      "note": "ここ menunjuk tempat yang sedang mereka tempati. Setelah は, 教室[きょうしつ]です memberi tahu jenis tempat itu. Dalam 教室[きょうしつ]はここです。, ruang kelas sudah diketahui sebagai topik dan ここ memberi letaknya."
    },
    {
      "kind": "dialogue",
      "context": "A berada di ambang kelas dan ingin melihat denah sekolah. B berdiri di samping denah yang ditempel dekat jendela, di sisi lain ruangan. Dari ambang kelas, A belum bisa melihat denah itu. Saat menjawab, B menunjuk tempat denah itu ditempel.",
      "ja": "A: 地図[ちず]はどこですか。\nB: ここです。",
      "translation": "A: Denahnya di mana?\nB: Di sini.",
      "note": "地図[ちず] menyebut benda yang dicari. どこ menanyakan letak benda itu. B memakai ここ karena tempat denah ditempel berada di dekat B."
    },
    {
      "kind": "reading",
      "context": "A memandu B berkeliling sekolah. Saat mereka berhenti di pintu masuk gedung, A menunjukkan tempat mereka berdiri, lalu menunjuk pintu keluar di ujung koridor yang jauh dari keduanya.",
      "ja": "ここは入口[いりぐち]です。出口[でぐち]はあそこです。",
      "translation": "Ini pintu masuknya. Pintu keluarnya di sana.",
      "note": "Pada kalimat pertama, A memperkenalkan tempat mereka berdiri. Pada kalimat kedua, A menyebut pintu keluar sebagai topik dan memakai あそこ untuk memberi letaknya."
    }
  ],
  "decisions": {
    "steps": [
      "Tentukan apa yang dicari. Jika seseorang belum tahu letaknya, gunakan どこ. Jika tempatnya sudah diketahui dan kamu ingin menyebut jenis tempat itu, pola seperti ここは教室[きょうしつ]です。 dapat dipakai untuk memperkenalkannya.",
      "Lihat dari posisi orang yang menjawab. Kalau B yang menjawab, lihat tempat yang ditunjuk dari posisi B dan perhatikan posisi A sebagai lawan bicaranya. Keduanya bisa berada di wilayah dekat yang sama.",
      "Gunakan posisi yang sebenarnya. Tempat dekat pembicara tetap dapat disebut ここ meskipun lawan bicara berdiri di sampingnya."
    ],
    "borderline": {
      "situation": "Sama-sama di ambang kelas",
      "choice": "A dan B berdiri berdampingan di ambang ruang kelas yang dicari. A belum tahu bahwa pintu itu menuju ruang kelasnya. Dari posisi B, tempat itu tepat di hadapan mereka. B wajar menjawab ここです。 Pergantian giliran bicara saja tidak menggeser letak ruang kelas. そこです。 bisa wajar dalam adegan lain, misalnya saat A masih di ambang kelas dan B berbicara dari sisi koridor yang berbeda.",
      "reason": "Gunakan posisi yang sebenarnya. Tempat dekat pembicara tetap dapat disebut ここ meskipun lawan bicara berdiri di sampingnya."
    }
  },
  "comparison": {
    "title": "Mencari letak atau mengenali satu pintu",
    "leftLabel": "教室[きょうしつ]はどこですか。",
    "rightLabel": "教室[きょうしつ]のドアはどれですか。",
    "rows": [
      {
        "aspect": "Yang diketahui",
        "left": "A tahu ruang kelas yang dicari.",
        "right": "A sudah tahu bagian koridornya dan melihat tiga pintu yang menjadi pilihan."
      },
      {
        "aspect": "Pertanyaan",
        "left": "教室[きょうしつ]はどこですか。",
        "right": "教室[きょうしつ]のドアはどれですか。"
      },
      {
        "aspect": "Arti",
        "left": "Ruang kelasnya di mana?",
        "right": "Pintu ruang kelasnya yang mana?"
      },
      {
        "aspect": "Yang diminta",
        "left": "Letak ruang kelas, misalnya di ujung koridor.",
        "right": "Salah satu pintu dari tiga kandidat."
      }
    ]
  },
  "summary": [
    "Pakai どこ untuk menanyakan letak dalam pola Nはどこですか。",
    "Saat menjawab dengan ここ・そこ・あそこ, lihat letak tempat dari posisi orang yang sedang menjawab dan posisi lawan bicaranya.",
    "Contoh pengingat\nA: 教室[きょうしつ]はどこですか。\nB: あそこです。\n\nA: Ruang kelasnya di mana?\nB: Di sana."
  ],
  "production": {
    "prompt": "A berada di aula sekolah dan mencari pintu keluar ke lapangan. A berdiri dekat meja informasi. B berada di seberang aula, tepat di samping pintu abu-abu tanpa tanda. B tahu pintu itu mengarah ke lapangan dan menunjuknya saat menjawab.\n\nTulis satu pertanyaan sopan sebagai A dengan どこ dan satu jawaban sebagai B dengan ここ, そこ, atau あそこ. Gunakan 出口[でぐち] untuk “pintu keluar”.\n\n**Periksa tulisanmu.** Apakah pertanyaan menyebut pintu keluar? Jika kamu berdiri di posisi B, di sisi siapa pintu yang ditunjuk berada?",
    "given": [
      "出口[でぐち] berarti pintu keluar."
    ],
    "rubric": [
      "Pertanyaan meminta lokasi pintu keluar dengan どこ.",
      "Jawaban menunjukkan tempat di sisi B dari sudut pandang B."
    ],
    "sample": "A: 出口[でぐち]はどこですか。\nB: ここです。",
    "translation": "A: Pintu keluarnya di mana?\nB: Di sini.",
    "note": "Pintu keluar ke lapangan berada tepat di samping B, orang yang sedang menjawab."
  },
  "questions": [
    {
      "prompt": "A berdiri di sisi seberang aula dan bertanya di mana meja pendaftaran. B berdiri tepat di samping meja itu dan menunjuk area di depannya. Pilih jawaban B yang menunjukkan letak meja.",
      "stem": "",
      "options": [
        "そこです。",
        "あそこです。",
        "ここです。",
        "どこですか。"
      ],
      "answer": 2,
      "feedback": [
        "Dalam adegan ini, そこ akan mengarahkan perhatian ke sisi A. Meja pendaftaran ada di sisi B.",
        "あそこ menunjuk tempat yang jauh dari kedua orang. Meja itu tepat di samping B.",
        "B sedang menjawab dan meja berada di dekat B. Dari posisi itu, ここ menunjukkan tempat yang dicari.",
        "どこですか。 meminta informasi lokasi. A sudah bertanya dan kini menunggu B menunjukkan letaknya."
      ]
    },
    {
      "prompt": "Awalnya A dan B berdiri berdampingan di ambang ruang kelas. B menyebut letak ruang kelas. Kemudian B pindah ke ujung lain koridor, sementara A tetap di ambang. Dari posisi baru itu, B kembali menunjukkan letak ruang kelas. Pilih jawaban B pada kedua posisi, sesuai urutan kejadian.",
      "stem": "",
      "options": [
        "ここです。 → そこです。",
        "そこです。 → ここです。",
        "ここです。 → あそこです。",
        "そこです。 → そこです。"
      ],
      "answer": 0,
      "feedback": [
        "Awalnya kelas dekat dengan B dan A. Setelah B pindah, kelas berada di sisi A yang kini berdiri terpisah.",
        "Urutannya terbalik. B semula berada tepat di ambang, lalu menjauh sementara A tetap di sana.",
        "Jawaban pertama sesuai. Setelah B pindah, kelas masih dekat dengan A, sehingga lokasinya tidak jauh dari keduanya.",
        "Jawaban kedua sesuai. Pada posisi awal, B juga berdiri di ambang kelas sehingga ここ lebih langsung menunjukkan tempat itu."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan letak perpustakaan.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "どこ",
        "図書館[としょかん]",
        "ですか",
        "は"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、図書館[としょかん]はどこですか。",
        "図書館[としょかん] adalah tempat yang ditanyakan di slot pertama.",
        "ですか menutup pertanyaan sopan di slot terakhir.",
        "は menandai 図書館[としょかん] sebagai topik di slot kedua."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Kamu sedang berdiri di dalam ruang kelas dan mengenalkannya kepada tamu. Lengkapi kalimatnya.",
      "stem": "",
      "explanation": "Tempat tempatmu berada saat berbicara ditunjuk dengan ここ: ここは.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "",
            "after": "日本語[にほんご]の教室[きょうしつ]です。"
          }
        ],
        "cues": [
          "tempat di sini (posisi pembicara)"
        ],
        "accepted": [
          [
            "ここは"
          ]
        ],
        "sample": "ここは日本語[にほんご]の教室[きょうしつ]です。",
        "traps": [
          {
            "patterns": [
              "これは"
            ],
            "feedback": "これ menunjuk benda, bukan tempat/ruangan. Untuk tempat di sini, pakai ここは."
          },
          {
            "patterns": [
              "そこは",
              "あそこは"
            ],
            "feedback": "Kamu sedang berdiri di dalam ruangan itu, jadi gunakan ここは (bukan そこ atau あそこ)."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Seorang pengunjung menanyakan letak toilet. Kamu menunjuk ke ujung lorong yang jauh dari kalian berdua.",
      "stem": "",
      "explanation": "Tempat yang jauh dari kalian berdua memakai あそこ: あそこです.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "すみません、トイレはどこですか。"
          }
        ],
        "template": [
          {
            "before": "トイレは",
            "after": "。"
          }
        ],
        "cues": [
          "di sana (jauh dari kalian berdua) · sopan"
        ],
        "accepted": [
          [
            "あそこです"
          ]
        ],
        "sample": "トイレはあそこです。",
        "traps": [
          {
            "patterns": [
              "あれです"
            ],
            "feedback": "あれ untuk benda, sedangkan toilet sebagai lokasi memakai あそこです."
          },
          {
            "patterns": [
              "ここです",
              "そこです"
            ],
            "feedback": "Karena letaknya jauh di ujung lorong dari kalian berdua, gunakan あそこです."
          }
        ]
      }
    }
  ],
  "demonstrativePages": {
    "formation": {
      "heading": "Tanyakan letaknya, lalu jawab dari posisi pembicara",
      "pattern": "N + は + どこ + です + か",
      "rows": [
        {
          "use": "Dekat penjawab",
          "ja": "ここです。",
          "translation": "Di sini."
        },
        {
          "use": "Di sisi lawan bicara yang terpisah",
          "ja": "そこです。",
          "translation": "Di situ."
        },
        {
          "use": "Jauh dari keduanya",
          "ja": "あそこです。",
          "translation": "Di sana."
        }
      ],
      "explanation": "N adalah nama tempat atau hal yang dicari. Slot contohnya 教室[きょうしつ], は, どこ, です, dan か. Kalimat utuhnya 教室[きょうしつ]はどこですか。",
      "note": "Jawaban cukup menyebut kata tunjuk tempat diikuti です bila topiknya sudah jelas. Jika ingin menyebut ulang tempat yang ditanyakan, letakkan topik dengan は sebelum kata tunjuknya seperti 入口[いりぐち]はそこです。"
    },
    "examples": {
      "heading": "Melihat bentuknya dalam konteks",
      "sentence": {
        "label": "Tur ruang kelas",
        "ja": "ここは教室[きょうしつ]です。",
        "translation": "Ini ruang kelas."
      },
      "dialogue": {
        "label": "Peta dekat jendela",
        "turns": [
          {
            "ja": "A: 地図[ちず]はどこですか。",
            "translation": "Denahnya di mana?"
          },
          {
            "ja": "B: ここです。",
            "translation": "Di sini."
          }
        ],
        "note": "地図[ちず] menyebut benda yang dicari. どこ menanyakan letak benda itu. B memakai ここ karena tempat denah ditempel berada di dekat B."
      },
      "reading": {
        "label": "Pintu masuk dan pintu keluar",
        "ja": "ここは入口[いりぐち]です。出口[でぐち]はあそこです。",
        "translation": "Ini pintu masuknya. Pintu keluarnya di sana."
      }
    },
    "usage": {
      "heading": "Memilih bentuk sesuai situasi",
      "steps": [
        "Jika letaknya belum diketahui, gunakan どこ. Untuk mengenalkan tempat yang sudah diketahui, gunakan pola seperti ここは教室[きょうしつ]です。",
        "Kalau B menjawab, periksa di mana B dan A berdiri terhadap tempat yang ditunjuk.",
        "Tempat dekat pembicara tetap dapat disebut ここ ketika lawan bicara berdiri di sampingnya."
      ],
      "borderlineTitle": "Sama-sama di ambang kelas",
      "borderline": "A dan B berdiri berdampingan di ambang ruang kelas yang dicari. A belum tahu bahwa pintu itu menuju ruang kelasnya. Dari posisi B, tempat itu tepat di hadapan mereka. B wajar menjawab ここです。 Pergantian giliran bicara saja tidak menggeser letak ruang kelas. そこです。 bisa wajar dalam adegan lain, misalnya saat A masih di ambang kelas dan B berbicara dari sisi koridor yang berbeda."
    },
    "comparison": {
      "heading": "Mencari letak atau mengenali satu pintu",
      "leftLabel": "教室[きょうしつ]はどこですか。",
      "rightLabel": "教室[きょうしつ]のドアはどれですか。",
      "rows": [
        {
          "aspect": "Yang diketahui",
          "left": "A tahu ruang kelas yang dicari.",
          "right": "A sudah tahu bagian koridornya dan melihat tiga pintu yang menjadi pilihan."
        },
        {
          "aspect": "Pertanyaan",
          "left": "教室[きょうしつ]はどこですか。",
          "right": "教室[きょうしつ]のドアはどれですか。"
        },
        {
          "aspect": "Arti",
          "left": "Ruang kelasnya di mana?",
          "right": "Pintu ruang kelasnya yang mana?"
        },
        {
          "aspect": "Yang diminta",
          "left": "Letak ruang kelas, misalnya di ujung koridor.",
          "right": "Salah satu pintu dari tiga kandidat."
        }
      ],
      "note": "教室[きょうしつ]はどれですか。 wajar saat A dan B membandingkan ruang pada denah. Di koridor, 教室[きょうしつ]はどこですか。 meminta letak ruang kelas.",
      "mistakesHeading": "Perbaiki susunannya",
      "mistakes": [
        {
          "wrong": "教室[きょうしつ]はですどこか。",
          "right": "教室[きょうしつ]はどこですか。",
          "reason": "Dalam pertanyaan letak dengan です, letakkan どこ sesudah topik, lalu tutup dengan ですか。"
        }
      ]
    },
    "practice": {
      "heading": "Latihan dalam konteks",
      "intro": "Baca situasinya, lalu pilih ucapan atau penjelasan yang sesuai dengan maksud penutur."
    },
    "summary": {
      "heading": "Ringkasan dan latihan menulis",
      "points": [
        "Pakai どこ untuk menanyakan letak dalam pola Nはどこですか。",
        "Saat menjawab dengan ここ・そこ・あそこ, lihat letak tempat dari posisi orang yang sedang menjawab dan posisi lawan bicaranya.",
        "Kalau pembicara dan pendengar berada di tempat yang sama, ここ dapat merujuk pada wilayah dekat mereka berdua."
      ],
      "production": {
        "heading": "Tulis tanya–jawabmu sendiri",
        "prompt": "A berada di aula sekolah dan mencari pintu keluar ke lapangan. A berdiri dekat meja informasi. B berada di seberang aula, tepat di samping pintu abu-abu tanpa tanda. B tahu pintu itu mengarah ke lapangan dan menunjuknya saat menjawab.\n\nTulis satu pertanyaan sopan sebagai A dengan どこ dan satu jawaban sebagai B dengan ここ, そこ, atau あそこ. Gunakan 出口[でぐち] untuk “pintu keluar”.\n\n**Periksa tulisanmu.** Apakah pertanyaan menyebut pintu keluar? Jika kamu berdiri di posisi B, di sisi siapa pintu yang ditunjuk berada?"
      }
    },
    "tutor": {
      "meaning": {
        "example": {
          "ja": "A: 教室[きょうしつ]はどこですか。\nB: あそこです。",
          "translation": "A: Ruang kelasnya di mana?\nB: Di sana."
        },
        "explanation": "A memakai どこ karena belum mengetahui letak ruang kelas yang dicari. B menjawab dengan あそこ karena ruang kelas itu berada jauh dari mereka berdua, lalu mengakhirinya dengan です agar jawabannya sopan.",
        "conclusion": "Setelah letaknya diketahui, pilih kata tunjuk dari posisi orang yang menjawab.",
        "note": {
          "heading": "Mulai dari pembicara.",
          "body": "ここ dekat pembicara, そこ di sisi lawan bicara, dan あそこ jauh dari keduanya saat posisi mereka terpisah."
        },
        "contrast": {
          "heading": "Saat berdiri berdampingan.",
          "body": "Jika kamu dan teman berdiri tepat di depan pintu yang sama, kamu dapat menunjukkan tempat itu dengan ここ."
        }
      },
      "formation": {
        "intro": "Jadikan hal yang dicari sebagai topik. Gunakan どこですか untuk menanyakan letaknya dengan sopan.",
        "parts": [
          {
            "form": "N",
            "label": "Hal yang dicari"
          },
          {
            "form": "は",
            "label": "Penanda topik"
          },
          {
            "form": "どこ",
            "label": "Di mana"
          },
          {
            "form": "ですか",
            "label": "Penutup pertanyaan sopan"
          }
        ],
        "worked": {
          "parts": [
            "教室[きょうしつ]",
            "は",
            "どこ",
            "ですか。"
          ],
          "translation": "Ruang kelasnya di mana?"
        },
        "rowsHeading": "Pilih jawaban berdasarkan letaknya.",
        "questionHeading": "B menunjukkan tempat di sisi A.",
        "questionContext": "A berdiri dekat pintu masuk aula yang belum dikenalnya. B melihat pintu dari seberang koridor.",
        "turns": [
          {
            "label": "A",
            "ja": "入口[いりぐち]はどこですか。",
            "translation": "Pintu masuknya di mana?"
          },
          {
            "label": "B",
            "ja": "そこです。",
            "translation": "Di situ."
          }
        ],
        "noteHeading": "Topik boleh disebut ulang."
      },
      "examples": {
        "intro": "Amati perbedaan antara mengenalkan tempat dan menjawab pertanyaan tentang letak.",
        "sentenceNote": "ここ menunjuk ruangan tempat kedua orang sedang berdiri.",
        "readingNote": "Pintu masuk berada di tempat A berdiri. Pintu keluar jauh dari kedua orang.",
        "sentenceContext": "Saat tur sekolah, petugas dan siswa baru berdiri bersama di dalam sebuah ruangan. Petugas memperkenalkan ruangan tempat mereka berdiri.",
        "dialogueContext": "A berada di ambang kelas dan ingin melihat denah sekolah. B berdiri di samping denah yang ditempel dekat jendela, di sisi lain ruangan. Dari ambang kelas, A belum bisa melihat denah itu. Saat menjawab, B menunjuk tempat denah itu ditempel.",
        "readingContext": "A memandu B berkeliling sekolah. Saat mereka berhenti di pintu masuk gedung, A menunjukkan tempat mereka berdiri, lalu menunjuk pintu keluar di ujung koridor yang jauh dari keduanya."
      },
      "usage": {
        "intro": "Saat memilih bentuk lokasi, periksa tujuan ucapan dan posisi kedua orang.",
        "titles": [
          "Tentukan apa yang ingin diketahui.",
          "Lihat dari sudut pandang penjawab.",
          "Perhatikan wilayah dekat bersama."
        ],
        "examplesHeading": "Pintu kelas tetap di tempat yang sama.",
        "examples": [
          {
            "label": "B berdiri di samping A di ambang kelas",
            "ja": "ここです。",
            "translation": "Di sini."
          },
          {
            "label": "B berbicara dari seberang koridor",
            "ja": "そこです。",
            "translation": "Di situ."
          }
        ]
      },
      "comparison": {
        "intro": "Pertanyaan tentang letak meminta petunjuk posisi. Pertanyaan tentang pilihan meminta satu benda dari beberapa kandidat.",
        "closingHeading": "Sesuaikan pertanyaan dengan situasi.",
        "closing": "Gunakan どこ ketika perlu mencari tempatnya. Setelah melihat beberapa pintu, kamu bisa memakai どれ untuk meminta seseorang menunjukkan pintu yang tepat.",
        "closingExamples": [
          {
            "ja": "教室[きょうしつ]はどこですか。",
            "translation": "Ruang kelasnya di mana?"
          },
          {
            "ja": "教室[きょうしつ]のドアはどれですか。",
            "translation": "Pintu ruang kelasnya yang mana?"
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G012-Q4",
            "heading": "Mejanya berada di sisi siapa?"
          },
          {
            "questionId": "G012-Q5",
            "heading": "Ikuti perpindahan posisi B."
          },
          {
            "questionId": "G012-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G012-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G012-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "出口[でぐち]",
            "translation": "pintu keluar"
          }
        ],
        "rubric": [
          "Pertanyaan menyebut pintu keluar dan meminta letaknya dengan どこ.",
          "Jawaban menunjukkan pintu yang berada di dekat B."
        ],
        "writingHint": "Tulis pertanyaan A dan jawaban B…"
      }
    }
  }
};
