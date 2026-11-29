export default {
  "id": "G116",
  "heading": "Menanyakan hasil perbandingan dengan どちらが",
  "definition": "Gunakan A + と + B + と + どちらが untuk menanyakan mana di antara dua hal yang lebih menonjol dalam satu aspek.",
  "indonesianContrast": "Dalam bahasa Indonesia, kita bisa mengatakan “Mana yang lebih panas, hari ini atau kemarin?” Pada model Jepang, kedua hal disebut di awal, lalu どちらが menanyakan mana di antara keduanya.",
  "meaning": "Ani menyebut hari ini dan kemarin sebagai dua pilihan. どちらが meminta hasil perbandingan. 暑[あつ]いですか menetapkan aspek panas dan か menutup pertanyaan.\n\nPertanyaan Ani masih terbuka. Rina menyebut hari ini dalam jawabannya karena catatan menunjukkan suhu hari ini 30 °C dan kemarin 24 °C pada jam dan tempat pengukuran yang sama.",
  "visual": {
    "kind": "frame",
    "caption": "Baca pertanyaan dari pasangan yang dibandingkan sampai aspek dan penutupnya.",
    "items": [
      {
        "label": "Dua hal yang dibandingkan",
        "form": "今日[きょう]と昨日[きのう]と、",
        "description": "Hari ini dan kemarin masing-masing diikuti と pada pola ini."
      },
      {
        "label": "Mana di antara keduanya?",
        "form": "どちらが",
        "description": "が menghubungkan どちら dengan sifat yang ditanyakan."
      },
      {
        "label": "Aspek dan penutup pertanyaan",
        "form": "暑[あつ]いですか。",
        "description": "暑[あつ]い menetapkan aspek panas. か muncul setelah predikat sopan."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pilih dua hal yang ingin dibandingkan. Susun A + と + B + と agar pasangan yang dimaksud jelas.",
      "Tentukan satu aspek yang bisa dinilai pada keduanya. Misalnya, pilih aspek panas jika kedua catatan mengukur suhu pada kondisi yang sebanding.",
      "Gunakan どちらが sebelum predikat sifat sopan dan tutup dengan か. Saat menjawab, pakai aspek yang sama dan tentukan hasil berdasarkan informasi yang tersedia."
    ],
    "borderline": {
      "situation": "Pada kesempatan lain, dua catatan suhu siang dari tempat dan jam yang sama menunjukkan 27 °C untuk masing-masing hari.",
      "choice": "Untuk pertanyaan Ani, Rina bisa menjawab 同[おな]じです。 (“Sama.”).",
      "reason": "どちらが membuka perbandingan. Jika dua bacaan sama, jawaban yang sesuai adalah bahwa suhunya sama pada pengukuran itu."
    }
  },
  "comparison": {
    "title": "Meminta hasil atau mengonfirmasi dugaan",
    "leftLabel": "Pertanyaan pilihan",
    "rightLabel": "Pertanyaan konfirmasi",
    "rows": [
      {
        "aspect": "Pertanyaan Ani",
        "left": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
        "right": "今日[きょう]は昨日[きのう]より暑[あつ]いですか。"
      },
      {
        "aspect": "Arti",
        "left": "Mana yang lebih panas, hari ini atau kemarin?",
        "right": "Apakah hari ini lebih panas daripada kemarin?"
      },
      {
        "aspect": "Apa yang diminta?",
        "left": "Hari mana yang lebih panas, atau apakah keduanya sama.",
        "right": "Konfirmasi apakah hari ini lebih panas daripada kemarin."
      },
      {
        "aspect": "Jawaban Rina dengan data tadi",
        "left": "今日[きょう]のほうが暑[あつ]いです。",
        "right": "はい、暑[あつ]いです。"
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Untuk poster cuaca sekolah, Mei membandingkan satu bacaan suhu pagi dan satu bacaan malam di lokasi yang sama. Ken memegang catatannya. Pagi tercatat 21 °C dan malam 26 °C. Mei ingin mengetahui hasilnya.",
      "ja": "朝[あさ]と夜[よる]と、どちらが涼[すず]しいですか。",
      "translation": "Mana yang lebih sejuk, pagi atau malam?",
      "note": "朝[あさ] dan 夜[よる] adalah dua waktu yang dibandingkan. 涼[すず]しい menetapkan aspek sejuk. Ken bisa menjawab “pagi” berdasarkan bacaan yang lebih rendah."
    },
    {
      "kind": "dialogue",
      "context": "Nao (A) dan Hana (B) mencari ruang untuk latihan klub. Mereka berdiri di ruangan seluas 20 meter persegi dan menunjuk ke ruangan lain. Hana membaca bahwa ruangan yang ditunjuk luasnya 32 meter persegi.",
      "ja": "A: この部屋[へや]とあの部屋[へや]と、どちらが広[ひろ]いですか。\nB: あの部屋[へや]のほうが広[ひろ]いです。",
      "translation": "A: Mana yang lebih luas, ruangan ini atau ruangan itu?\nB: Ruangan itu lebih luas.",
      "note": "Nao memakai 広[ひろ]い untuk menanyakan luas. Hana menyebut あの部屋[へや] karena ruangan yang ditunjuk berukuran 32 meter persegi, lebih luas daripada ruangan tempat mereka berdiri."
    },
    {
      "kind": "reading",
      "context": "Yui menulis pertanyaan dan hasil timbang di kartu pengamatan kelas. Kotak biru berbobot 3 kg dan kotak putih 1 kg.",
      "ja": "青[あお]い箱[はこ]と白[しろ]い箱[はこ]と、どちらが軽[かる]いですか。白[しろ]い箱[はこ]のほうが軽[かる]いです。",
      "translation": "Mana yang lebih ringan, kotak biru atau kotak putih? Kotak putih lebih ringan.",
      "note": "軽[かる]い membandingkan berat dari sisi “lebih ringan”. 白[しろ]い箱[はこ]のほうが memberi hasil berdasarkan angka timbangan. Kotak putih disebut kedua dalam pertanyaan dan tetap bisa menjadi jawabannya."
    }
  ],
  "production": {
    "prompt": "Kamu membandingkan air di dua gelas. Air di gelas dekatmu bersuhu 9 °C. Air di gelas yang lebih jauh dan kamu tunjuk bersuhu 16 °C. Tulis satu pertanyaan sopan dengan どちらが dan dua と untuk menanyakan air mana yang lebih dingin. Tulis juga satu jawaban lengkap dengan のほうが dan sifat yang sama.",
    "given": [
      "この水[みず] — air ini",
      "あの水[みず] — air itu",
      "冷[つめ]たい — dingin untuk benda atau minuman"
    ],
    "rubric": [
      "Pertanyaan menyebut kedua pilihan dan と setelah masing-masing.",
      "どちらが muncul sebelum predikat sifat. Predikat sopan menanyakan mana yang lebih dingin dan berakhir dengan か.",
      "Jawaban memakai のほうが, mempertahankan aspek dingin, dan memilih air di gelas dekatmu yang bersuhu 9 °C.",
      "Kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "A: この水[みず]とあの水[みず]と、どちらが冷[つめ]たいですか。\nB: この水[みず]のほうが冷[つめ]たいです。",
    "translation": "A: Mana yang lebih dingin, air ini atau air itu?\nB: Air ini lebih dingin.",
    "note": "Pertanyaan menyebut kedua gelas, lalu menetapkan aspek dingin. Jawaban mempertahankan aspek itu dan memilih この水[みず] karena suhunya 9 °C, lebih rendah daripada 16 °C."
  },
  "questions": [
    {
      "prompt": "Sora mencari tempat yang lebih tenang untuk membaca. Ia sudah tahu pilihannya adalah perpustakaan dan taman. Ia ingin menanyakan mana yang lebih tenang saat ini. Pilih pertanyaan yang sesuai.",
      "stem": "",
      "options": [
        "図書館[としょかん]は公園[こうえん]より静[しず]かですか。",
        "図書館[としょかん]と公園[こうえん]と、どちらが静[しず]かですか。",
        "図書館[としょかん]と公園[こうえん]と、どちらが広[ひろ]いですか。",
        "公園[こうえん]はどこですか。"
      ],
      "answer": 1,
      "feedback": [
        "Kalimat ini cocok untuk memastikan dugaan bahwa perpustakaan lebih tenang. Sora ingin meminta hasil perbandingan yang masih terbuka.",
        "Tepat. Kedua tempat disebut, どちら meminta hasil di antara keduanya, dan 静[しず]かですか menetapkan aspek ketenangan.",
        "Pola pertanyaan pilihan sudah sesuai. 広[ひろ]いですか menanyakan luas, sedangkan Sora mempertimbangkan ketenangan.",
        "どこですか menanyakan letak taman. Sora sudah tahu dua tempatnya dan ingin membandingkan ketenangan."
      ]
    },
    {
      "prompt": "Di toko, Hana menanyakan hal berikut kepada penjual tentang dua tas. Informasi apa yang diminta Hana?",
      "stem": "このかばんとあのかばんと、どちらが安[やす]いですか。",
      "options": [
        "Apakah tas ini lebih murah daripada tas itu.",
        "Mana di antara kedua tas yang lebih ringan.",
        "Mana di antara kedua tas yang lebih murah.",
        "Berapa harga kedua tas jika dibeli bersama."
      ],
      "answer": 2,
      "feedback": [
        "どちらが meminta hasil di antara dua tas. Pertanyaan ini belum menetapkan tas mana yang lebih murah.",
        "安[やす]い menanyakan harga yang lebih murah. Jika membandingkan berat dari sisi ringan, gunakan 軽[かる]い.",
        "Tepat. Pasangannya adalah tas ini dan tas itu. 安[やす]いですか menentukan bahwa yang dibandingkan adalah harga.",
        "Kalimat ini meminta hasil perbandingan harga. Jumlah harga kedua tas perlu ditanyakan secara terpisah."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menanyakan antara teh dan kopi, mana yang lebih kamu sukai.",
      "stem": "",
      "starOrder": {
        "before": "すみません、",
        "after": "ですか。",
        "starSlot": 2
      },
      "correctOrder": [
        1,
        3,
        0,
        2
      ],
      "options": [
        "どちらが",
        "お茶[ちゃ]と",
        "好[す]き",
        "コーヒーと"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya すみません、お茶[ちゃ]とコーヒーとどちらが好[す]きですか。",
        "お茶[ちゃ]と membuka pilihan pertama di slot pertama.",
        "好[す]き mendahului ですか di slot keempat.",
        "コーヒーと menyebut pilihan kedua sebelum どちらが."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi pertanyaan berikut untuk menanyakan antara bus dan kereta, mana yang lebih dekat.",
      "stem": "",
      "explanation": "Gunakan pola AとBとどちらが + kata sifat: どちらが近[ちか]いですか.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "駅[えき]とバス停[てい]と、",
            "after": "。"
          }
        ],
        "cues": [
          "yang mana yang lebih dekat (近[ちか]い) · sopan"
        ],
        "accepted": [
          [
            "どちらが近[ちか]いですか"
          ],
          [
            "どちらがちかいですか"
          ]
        ],
        "sample": "駅[えき]とバス停[てい]と、どちらが近[ちか]いですか。",
        "traps": [
          {
            "patterns": [
              "どれが近[ちか]いですか",
              "どれがちかいですか"
            ],
            "feedback": "Untuk memilih dari DUA pilihan, pakai どちらが bukan どれが: どちらが近[ちか]いですか."
          },
          {
            "patterns": [
              "どちらは近[ちか]いですか",
              "どちらはちかいですか"
            ],
            "feedback": "Kata tanya どちら memakai partikel が, bukan は: どちらが近[ちか]いですか."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu menceritakan bahwa ia suka gunung dan laut. Tanyakan di antara laut dan gunung, mana yang lebih ia sukai.",
      "stem": "",
      "explanation": "Gunakan AとBとどちらが好[す]きですか: 海[うみ]と山[やま]とどちらが好[す]きですか.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "休[やす]みの日[ひ]はよく海[うみ]や山[やま]へ行[い]きます。"
          }
        ],
        "template": [
          {
            "before": "そうですか。",
            "after": "。"
          }
        ],
        "cues": [
          "antara laut (海[うみ]) dan gunung (山[やま]), mana yang lebih disukai (好[す]き)"
        ],
        "accepted": [
          [
            "海[うみ]と山[やま]とどちらが好[す]きですか"
          ],
          [
            "うみとやまとどちらがすきですか"
          ],
          [
            "山[やま]と海[うみ]とどちらが好[す]きですか"
          ],
          [
            "やまとうみとどちらがすきですか"
          ]
        ],
        "sample": "そうですか。海[うみ]と山[やま]とどちらが好[す]きですか。",
        "traps": [
          {
            "patterns": [
              "海[うみ]と山[やま]とどれが好[す]きですか",
              "うみとやまとどれがすきですか"
            ],
            "feedback": "Karena membandingkan dua pilihan, gunakan どちらが bukan どれが."
          },
          {
            "patterns": [
              "海[うみ]か山[やま]かどちらが好[す]きですか",
              "うみかやまかどちらがすきですか"
            ],
            "feedback": "Penghubung dua opsi sebelum どちらが adalah と…と: 海[うみ]と山[やま]とどちらが好[す]きですか."
          }
        ]
      }
    }
  ],
  "goal": "Menanyakan hasil perbandingan antara dua hal dan menjawab sesuai data dengan mempertahankan aspeknya.",
  "situation": "Ani ingin membandingkan suhu siang hari ini dan kemarin di tempat yang sama. Rina memegang catatannya. Pada jam pengukuran yang sama, suhu hari ini tercatat 30 °C dan suhu kemarin 24 °C. Ani belum tahu hasil perbandingannya.",
  "formationPattern": "A + と + B + と + どちら + が + predikat sifat sopan + か",
  "formation": {
    "steps": [
      {
        "from": "今日[きょう]と昨日[きのう]と",
        "to": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
        "note": "Sebut kedua hari, gunakan どちらが dan predikat sopan, lalu tambahkan か."
      }
    ],
    "rows": [
      {
        "base": "暑[あつ]い",
        "formed": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
        "note": "Pertahankan い pada 暑[あつ]い sebelum ですか."
      },
      {
        "base": "静[しず]か",
        "formed": "図書館[としょかん]と教室[きょうしつ]と、どちらが静[しず]かですか。",
        "note": "静[しず]か langsung diikuti ですか."
      }
    ],
    "note": "Untuk jawaban lengkap, gunakan pilihan + のほうが + predikat sifat sopan. Rina memilih 今日[きょう] dan mempertahankan aspek panas dengan 暑[あつ]いです. Ketika aspeknya sudah jelas, 今日[きょう]です。 (“Hari ini.”) juga cukup sebagai jawaban singkat."
  },
  "mistakes": [
    {
      "wrong": "昨日[きのう]のほうが暑[あつ]いです。",
      "right": "今日[きょう]のほうが暑[あつ]いです。",
      "reason": "Kedua jawaban tersusun dengan pola yang sama. Pada data ini, hari ini tercatat 30 °C dan kemarin 24 °C. Pilihan yang sesuai sebelum のほうが adalah 今日[きょう].",
      "kind": "context"
    }
  ],
  "summary": [
    "Pada model ini, letakkan と setelah masing-masing dari dua hal yang dibandingkan, lalu gunakan どちらが.",
    "Sebut aspek dengan predikat sifat sopan berakhiran か.",
    "Gunakan pilihan + のほうが + predikat sifat sopan untuk memberi jawaban lengkap. Jika datanya sama, kamu bisa menjawab 同[おな]じです。"
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
      "translation": "Mana yang lebih panas, hari ini atau kemarin?"
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun pertanyaan pilihan",
      "pattern": "A + と + B + と + どちら + が + predikat sifat sopan + か",
      "rows": [
        {
          "use": "Kata sifat い. Membandingkan dua bacaan suhu siang.",
          "ja": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
          "translation": "Mana yang lebih panas, hari ini atau kemarin?"
        },
        {
          "use": "Kata sifat な. Mencari tempat belajar yang lebih tenang.",
          "ja": "図書館[としょかん]と教室[きょうしつ]と、どちらが静[しず]かですか。",
          "translation": "Mana yang lebih tenang, perpustakaan atau ruang kelas?"
        }
      ],
      "note": "Untuk jawaban lengkap, gunakan pilihan + のほうが + predikat sifat sopan. Rina memilih 今日[きょう] dan mempertahankan aspek panas dengan 暑[あつ]いです. Ketika aspeknya sudah jelas, 今日[きょう]です。 (“Hari ini.”) juga cukup sebagai jawaban singkat."
    },
    "examples": {
      "heading": "Perbandingan dalam tiga situasi",
      "sentence": {
        "label": "Menanyakan suhu pagi dan malam",
        "ja": "朝[あさ]と夜[よる]と、どちらが涼[すず]しいですか。",
        "translation": "Mana yang lebih sejuk, pagi atau malam?"
      },
      "dialogue": {
        "label": "Mencari ruang yang lebih luas",
        "turns": [
          {
            "ja": "A: この部屋[へや]とあの部屋[へや]と、どちらが広[ひろ]いですか。",
            "translation": "A: Mana yang lebih luas, ruangan ini atau ruangan itu?"
          },
          {
            "ja": "B: あの部屋[へや]のほうが広[ひろ]いです。",
            "translation": "B: Ruangan itu lebih luas."
          }
        ],
        "note": "Nao memakai 広[ひろ]い untuk menanyakan luas. Hana menyebut あの部屋[へや] karena ruangan yang ditunjuk berukuran 32 meter persegi, lebih luas daripada ruangan tempat mereka berdiri."
      },
      "reading": {
        "label": "Membaca catatan timbangan",
        "ja": "青[あお]い箱[はこ]と白[しろ]い箱[はこ]と、どちらが軽[かる]いですか。白[しろ]い箱[はこ]のほうが軽[かる]いです。",
        "translation": "Mana yang lebih ringan, kotak biru atau kotak putih? Kotak putih lebih ringan."
      }
    },
    "usage": {
      "heading": "Ajukan perbandingan yang jelas",
      "steps": [
        "Pilih dua hal yang ingin dibandingkan. Susun A + と + B + と agar pasangan yang dimaksud jelas.",
        "Tentukan satu aspek yang bisa dinilai pada keduanya. Misalnya, pilih aspek panas jika kedua catatan mengukur suhu pada kondisi yang sebanding.",
        "Gunakan どちらが sebelum predikat sifat sopan dan tutup dengan か. Saat menjawab, pakai aspek yang sama dan tentukan hasil berdasarkan informasi yang tersedia."
      ],
      "borderlineTitle": "Saat kedua bacaan suhu sama",
      "borderline": "Pada kesempatan lain, dua catatan suhu siang dari tempat dan jam yang sama menunjukkan 27 °C untuk masing-masing hari. Untuk pertanyaan Ani, Rina bisa menjawab 同[おな]じです。 (“Sama.”). どちらが membuka perbandingan. Jika dua bacaan sama, jawaban yang sesuai adalah bahwa suhunya sama pada pengukuran itu."
    },
    "comparison": {
      "heading": "Meminta hasil atau mengonfirmasi dugaan",
      "leftLabel": "Pertanyaan pilihan",
      "rightLabel": "Pertanyaan konfirmasi",
      "rows": [
        {
          "aspect": "Pertanyaan Ani",
          "left": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
          "right": "今日[きょう]は昨日[きのう]より暑[あつ]いですか。"
        },
        {
          "aspect": "Arti",
          "left": "Mana yang lebih panas, hari ini atau kemarin?",
          "right": "Apakah hari ini lebih panas daripada kemarin?"
        },
        {
          "aspect": "Apa yang diminta?",
          "left": "Hari mana yang lebih panas, atau apakah keduanya sama.",
          "right": "Konfirmasi apakah hari ini lebih panas daripada kemarin."
        },
        {
          "aspect": "Jawaban Rina dengan data tadi",
          "left": "今日[きょう]のほうが暑[あつ]いです。",
          "right": "はい、暑[あつ]いです。"
        }
      ],
      "mistakesHeading": "Sesuaikan tujuan dan periksa jawabannya",
      "mistakes": [
        {
          "wrong": "今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
          "right": "今日[きょう]は昨日[きのう]より暑[あつ]いですか。",
          "reason": "Pertanyaan pertama wajar ketika Ani belum punya dugaan. Jika Ani sudah menduga bahwa hari ini lebih panas, pertanyaan kedua dapat dipakai untuk meminta konfirmasi.",
          "label": "Saat Ani ingin memastikan dugaannya",
          "context": "Ani mulai menduga bahwa suhu siang ini lebih tinggi, lalu meminta Rina memeriksa catatan.",
          "kind": "alternative"
        },
        {
          "wrong": "昨日[きのう]のほうが暑[あつ]いです。",
          "right": "今日[きょう]のほうが暑[あつ]いです。",
          "reason": "Kedua jawaban tersusun dengan pola yang sama. Pada data ini, hari ini tercatat 30 °C dan kemarin 24 °C. Pilihan yang sesuai sebelum のほうが adalah 今日[きょう].",
          "label": "Pilih jawaban yang sesuai dengan catatan",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Cocokkan dua hal yang dibandingkan, aspek yang ditanyakan, dan informasi yang diperlukan untuk menjawab."
    },
    "summary": {
      "heading": "Tanyakan mana dan beri hasilnya",
      "points": [
        "Pada model ini, letakkan と setelah masing-masing dari dua hal yang dibandingkan, lalu gunakan どちらが.",
        "Sebut aspek dengan predikat sifat sopan berakhiran か.",
        "Gunakan pilihan + のほうが + predikat sifat sopan untuk memberi jawaban lengkap. Jika datanya sama, kamu bisa menjawab 同[おな]じです。"
      ],
      "production": {
        "heading": "Tanyakan suhu air dan jawab",
        "prompt": "Kamu membandingkan air di dua gelas. Air di gelas dekatmu bersuhu 9 °C. Air di gelas yang lebih jauh dan kamu tunjuk bersuhu 16 °C. Tulis satu pertanyaan sopan dengan どちらが dan dua と untuk menanyakan air mana yang lebih dingin. Tulis juga satu jawaban lengkap dengan のほうが dan sifat yang sama."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**今日[きょう]と昨日[きのう]と、** menyebut dua hari yang dibandingkan. **どちらが** menanyakan mana di antara keduanya. **暑[あつ]いですか** menetapkan aspek panas dan menutup pertanyaan dengan か.",
        "conclusion": "Ani belum tahu hari mana yang lebih panas. Rina memakai dua bacaan suhu untuk memberi hasil perbandingan.",
        "note": {
          "heading": "Bagaimana Rina mendapat jawabannya?",
          "body": "Rina melihat 30 °C untuk hari ini dan 24 °C untuk kemarin. Ia menjawab 今日[きょう]のほうが暑[あつ]いです。 (“Hari ini lebih panas.”). のほうが menandai hari ini sebagai sisi yang lebih panas."
        }
      },
      "formation": {
        "intro": "A dan B adalah dua hal yang kamu bandingkan. Dalam dialog, Ani sudah tahu hari yang dibandingkan, dan Rina melihat angka untuk kedua hari itu.",
        "parts": [
          {
            "form": "A + と + B + と",
            "label": "Dua hal yang dibandingkan"
          },
          {
            "form": "どちら + が",
            "label": "Kata tanya pilihan"
          },
          {
            "form": "predikat sifat sopan + か",
            "label": "Aspek dan penutup pertanyaan"
          }
        ],
        "worked": {
          "parts": [
            "今日[きょう]と昨日[きのう]と、",
            "どちらが",
            "暑[あつ]いですか。"
          ],
          "translation": "Mana yang lebih panas, hari ini atau kemarin?"
        },
        "rowsHeading": "Tanyakan satu aspek dengan kata sifat い atau な",
        "typeNote": "Pada model ini, tulis と setelah A dan B. どちら meminta hasil di antara kedua pilihan, lalu が menghubungkannya dengan sifat yang ditanyakan. Tambahkan か setelah predikat sopan. 暑[あつ]い mempertahankan い sebelum ですか. 静[しず]か langsung diikuti ですか.",
        "questionHeading": "Ani bertanya dan Rina membaca catatan suhu",
        "turns": [
          {
            "label": "Ani",
            "ja": "A: 今日[きょう]と昨日[きのう]と、どちらが暑[あつ]いですか。",
            "translation": "A: Mana yang lebih panas, hari ini atau kemarin?"
          },
          {
            "label": "Rina",
            "ja": "B: 今日[きょう]のほうが暑[あつ]いです。",
            "translation": "B: Hari ini lebih panas."
          }
        ],
        "noteHeading": "Jawaban lengkap dan jawaban singkat"
      },
      "examples": {
        "intro": "Perhatikan pasangan yang dibandingkan, sifat yang ditanyakan, dan data yang tersedia.",
        "sentenceContext": "Untuk poster cuaca sekolah, Mei membandingkan satu bacaan suhu pagi dan satu bacaan malam di lokasi yang sama. Ken memegang catatannya. Pagi tercatat 21 °C dan malam 26 °C. Mei ingin mengetahui hasilnya.",
        "dialogueContext": "Nao (A) dan Hana (B) mencari ruang untuk latihan klub. Mereka berdiri di ruangan seluas 20 meter persegi dan menunjuk ke ruangan lain. Hana membaca bahwa ruangan yang ditunjuk luasnya 32 meter persegi.",
        "readingContext": "Yui menulis pertanyaan dan hasil timbang di kartu pengamatan kelas. Kotak biru berbobot 3 kg dan kotak putih 1 kg.",
        "sentenceNote": "朝[あさ] dan 夜[よる] adalah dua waktu yang dibandingkan. 涼[すず]しい menetapkan aspek sejuk. Ken bisa menjawab “pagi” berdasarkan bacaan yang lebih rendah.",
        "readingNote": "軽[かる]い membandingkan berat dari sisi “lebih ringan”. 白[しろ]い箱[はこ]のほうが memberi hasil berdasarkan angka timbangan. Kotak putih disebut kedua dalam pertanyaan dan tetap bisa menjadi jawabannya."
      },
      "usage": {
        "intro": "Mulai dari dua hal yang bisa dinilai berdasarkan aspek yang sama.",
        "titles": [
          "Sebut dua hal yang dibandingkan",
          "Pilih satu aspek",
          "Tanyakan hasil perbandingan"
        ],
        "examplesHeading": "Hasil perbandingan",
        "examples": [
          {
            "label": "Membandingkan dua minuman",
            "ja": "コーヒーとお茶[ちゃ]と、どちらが好[す]きですか。",
            "translation": "Antara kopi dan teh, mana yang lebih kamu suka?"
          },
          {
            "label": "Membandingkan dua musim",
            "ja": "春[はる]と秋[あき]と、どちらが過[す]ごしやすいですか。",
            "translation": "Antara musim semi dan musim gugur, mana yang lebih nyaman?"
          }
        ]
      },
      "comparison": {
        "intro": "Kedua pertanyaan memakai dua hari dan aspek yang sama. Rina membaca 30 °C untuk hari ini dan 24 °C untuk kemarin. Yang berubah adalah informasi yang Ani minta.",
        "closing": "Pada pertanyaan dengan どちらが, はい atau いいえ saja belum memberi hasil perbandingan. Untuk pertanyaan konfirmasi, Rina bisa menjawab はい pada data ini. Jika dugaannya keliru, いいえ dapat digunakan."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G116-Q4",
            "heading": "Tanyakan tempat yang lebih tenang"
          },
          {
            "questionId": "G116-Q5",
            "heading": "Baca jenis pertanyaannya"
          },
          {
            "questionId": "G116-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G116-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G116-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "この水[みず]",
            "translation": "air ini"
          },
          {
            "ja": "あの水[みず]",
            "translation": "air itu"
          },
          {
            "ja": "冷[つめ]たい",
            "translation": "dingin untuk benda atau minuman"
          }
        ],
        "rubric": [
          "Pertanyaan menyebut kedua pilihan dan と setelah masing-masing.",
          "どちらが muncul sebelum predikat sifat. Predikat sopan menanyakan mana yang lebih dingin dan berakhir dengan か.",
          "Jawaban memakai のほうが, mempertahankan aspek dingin, dan memilih air di gelas dekatmu yang bersuhu 9 °C.",
          "Kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Tulis pertanyaannya dulu. Gunakan angka yang tersedia untuk menentukan jawaban dengan sifat yang sama."
      }
    }
  }
};
