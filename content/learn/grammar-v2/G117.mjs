export default {
  "id": "G117",
  "heading": "Menyatakan yang paling menonjol dengan 一番[いちばん]",
  "definition": "Gunakan pilihan + が + 一番[いちばん] + predikat untuk menyatakan mana yang menempati tingkat tertinggi dalam aspek tertentu di kelompok yang dimaksud.",
  "indonesianContrast": "Dalam “Sakura paling panas”, kata “paling” mendahului sifat. Pada ucapan Ani, 一番[いちばん] juga muncul sebelum sifat, dan frasa dengan の中[なか]で menyebut kelompok yang membatasi klaim.",
  "meaning": "Ani membatasi perbandingan pada tiga kota dengan この三[みっ]つの町[まち]の中[なか]で. さくら町[まち]が menyebut Sakura sebagai hasil perbandingan. 一番[いちばん]暑[あつ]いです menyatakan bahwa Sakura menempati tingkat tertinggi dalam aspek panas.\n\nBacaan 31 °C di Sakura lebih tinggi daripada dua bacaan lainnya, 28 °C dan 26 °C. Angka-angka itu berasal dari catatan cuaca. Ucapan Ani menyatakan hasil perbandingan tanpa menyebut jumlah derajat.",
  "visual": {
    "kind": "frame",
    "caption": "Baca ucapan Ani dari kelompok sampai hasil perbandingan.",
    "items": [
      {
        "label": "Kelompok pembanding",
        "form": "この三[みっ]つの町[まち]の中[なか]で、",
        "description": "Ketiga kota pada catatan menjadi lingkup perbandingan."
      },
      {
        "label": "Anggota yang dinilai",
        "form": "さくら町[まち]が",
        "description": "Sakura menempati tingkat tertinggi menurut aspek yang disebut."
      },
      {
        "label": "Sifat pada tingkat tertinggi",
        "form": "一番[いちばん]暑[あつ]いです。",
        "description": "一番[いちばん] diletakkan sebelum 暑[あつ]いです untuk menyatakan “paling panas”."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan anggota kelompok sebelum menarik kesimpulan. Pada catatan Ani, Sakura, Aoi, dan Hikari sama-sama ikut dibandingkan.",
      "Pilih satu aspek yang sesuai dengan informasi. 暑[あつ]い dan 涼[すず]しい mengarahkan perbandingan suhu ke sisi yang berbeda. Untuk 好[す]き, pakai kesukaan yang dinyatakan tokoh.",
      "Periksa semua anggota untuk aspek itu. Sakura 31 °C mengungguli Aoi 28 °C. Bacaan Hikari 26 °C juga perlu diperiksa. Jika Hikari tercatat 33 °C, Sakura tetap lebih panas daripada Aoi, tetapi Hikari yang paling panas."
    ],
    "borderline": {
      "situation": "Pada catatan lain dengan pengukuran siang yang sebanding, Sakura dan Aoi masing-masing tercatat 31 °C. Hikari tetap 26 °C.",
      "choice": "Sebut bahwa Sakura dan Aoi sama-sama berada pada suhu tertinggi di antara tiga kota.",
      "reason": "Kedua angka 31 °C berada di atas 26 °C. Data seri ini belum memberikan dasar untuk menunjuk satu kota sebagai satu-satunya yang paling panas."
    }
  },
  "comparison": {
    "title": "Lebih panas daripada satu kota atau paling panas di kelompok",
    "leftLabel": "Membandingkan dengan より",
    "rightLabel": "Menyatakan hasil dengan 一番[いちばん]",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "さくら町[まち]はあおい町[まち]より暑[あつ]いです。",
        "right": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。"
      },
      {
        "aspect": "Arti",
        "left": "Sakura lebih panas daripada Aoi.",
        "right": "Di antara ketiga kota ini, Sakura paling panas."
      },
      {
        "aspect": "Data yang mendukung",
        "left": "Sakura 31 °C dibandingkan dengan Aoi 28 °C.",
        "right": "Sakura 31 °C berada di atas Aoi 28 °C dan Hikari 26 °C."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Mei membaca tiga catatan cuaca yang sama. Ia ingin mencari kondisi yang paling sejuk. Untuk pengamatan ini, ia memakai bacaan suhu siang yang sebanding, yaitu Sakura 31 °C, Aoi 28 °C, dan Hikari 26 °C.",
      "ja": "ひかり町[まち]が一番[いちばん]涼[すず]しいです。",
      "translation": "Hikari paling sejuk.",
      "note": "涼[すず]しい mengarahkan perhatian pada udara yang lebih sejuk. Dalam perbandingan suhu ini, Hikari dipilih karena bacaannya paling rendah. Tiga kota sudah jelas dari catatan."
    },
    {
      "kind": "dialogue",
      "context": "Nao (A) mencari tempat untuk membaca. Hana (B) baru memeriksa tiga tempat. Ruang kelas kosong dan sunyi. Di taman ada orang berbincang, dan kantin sedang ramai.",
      "ja": "A: 教室[きょうしつ]と公園[こうえん]と食堂[しょくどう]の中[なか]で、どこが一番[いちばん]静[しず]かですか。\nB: 教室[きょうしつ]が一番[いちばん]静[しず]かです。",
      "translation": "A: Di antara ruang kelas, taman, dan kantin, mana yang paling tenang?\nB: Ruang kelas paling tenang.",
      "note": "Nao menyebut tiga tempat yang masuk kelompok. 静[しず]か menentukan aspek ketenangan. Hana memilih ruang kelas dari pengamatannya saat itu."
    },
    {
      "kind": "reading",
      "context": "Untuk majalah dinding sekolah, Yui menulis tentang empat musim, yaitu semi, panas, gugur, dan dingin. Ia sendiri menyatakan bahwa musim panas adalah favoritnya.",
      "ja": "夏[なつ]が一番[いちばん]好[す]きです。夏[なつ]はよく海[うみ]で泳[およ]ぎます。",
      "translation": "Saya paling suka musim panas. Pada musim panas saya sering berenang di laut.",
      "note": "好[す]きです menunjukkan bahwa 一番[いちばん] membandingkan kesukaan Yui di antara musim yang dibahas. Kalimat kedua menambahkan kegiatan Yui pada musim favoritnya."
    }
  ],
  "production": {
    "prompt": "Kamu menimbang tiga tas. Tas merah berbobot 1,4 kg, tas biru 0,8 kg, dan tas hitam 1,1 kg. Tulis satu kalimat sopan yang menyebut kelompok ketiga tas dan menyatakan tas mana yang paling ringan.",
    "given": [
      "この三[みっ]つのかばん — ketiga tas ini",
      "青[あお]いかばん — tas biru",
      "軽[かる]い — ringan"
    ],
    "rubric": [
      "Kelompok mencakup ketiga tas dan disebut dengan の中[なか]で.",
      "Tas biru dipilih berdasarkan data berat, lalu diikuti が.",
      "一番[いちばん] muncul sebelum 軽[かる]いです.",
      "Kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "この三[みっ]つのかばんの中[なか]で、青[あお]いかばんが一番[いちばん]軽[かる]いです。",
    "translation": "Di antara ketiga tas ini, tas biru paling ringan.",
    "note": "Frasa awal membatasi kelompok pada tiga tas. 青[あお]いかばんが menyebut tas biru. Bobot 0,8 kg adalah yang terendah, sehingga 一番[いちばん]軽[かる]いです sesuai dengan data."
  },
  "questions": [
    {
      "prompt": "Di kantin ada tiga minuman. Air putih harganya 100 yen, teh hitam 180 yen, dan jus 150 yen. Pilih pernyataan yang menyebut minuman paling murah di antara ketiganya.",
      "stem": "",
      "options": [
        "水[みず]は紅茶[こうちゃ]より安[やす]いです。",
        "水[みず]が一番[いちばん]安[やす]いです。",
        "ジュースが一番[いちばん]安[やす]いです。",
        "水[みず]が一番[いちばん]高[たか]いです。"
      ],
      "answer": 1,
      "feedback": [
        "Kalimat ini benar untuk air putih dan teh hitam. Soal meminta kesimpulan harga dalam kelompok tiga minuman.",
        "Tepat. Harga air putih 100 yen berada di bawah harga teh dan jus. 一番[いちばん]安[やす]いです menyatakan harga paling rendah dalam kelompok itu.",
        "Susunannya tepat, tetapi jus 150 yen lebih mahal daripada air putih 100 yen.",
        "水[みず] adalah pilihan yang benar jika mencari harga terendah. 高[たか]いです menyatakan harga tinggi, sedangkan yang ditanyakan adalah paling murah."
      ]
    },
    {
      "prompt": "Hana membaca catatan siang untuk tiga kota rekaan dalam brosur. Ketiganya berada di Jepang dalam adegan ini. Berdasarkan kalimat berikut, sejauh mana klaimnya berlaku?",
      "stem": "この三[みっ]つの町[まち]の中[なか]で、ひかり町[まち]が一番[いちばん]涼[すず]しいです。",
      "options": [
        "Hikari paling sejuk di seluruh Jepang.",
        "Hikari dibandingkan dengan satu kota saja.",
        "Hikari paling sejuk di antara tiga kota yang disebut.",
        "Ketiga kota sama sejuknya."
      ],
      "answer": 2,
      "feedback": [
        "この三[みっ]つの町[まち]の中[なか]で membatasi klaim pada tiga kota dalam catatan. Cakupan seluruh Jepang memerlukan perbandingan yang lebih luas.",
        "Kelompok yang disebut terdiri dari tiga kota. 一番[いちばん] menyatakan hasil di dalam kelompok itu.",
        "Tepat. Frasa kelompok membatasi perbandingan pada tiga kota, dan ひかり町[まち]が menyebut Hikari sebagai hasilnya.",
        "Kalimat menyoroti Hikari dengan 一番[いちばん]涼[すず]しいです. Kesimpulan bahwa ketiganya setara tidak didukung kalimat."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa musim gugur paling disukai dalam setahun.",
      "stem": "",
      "starOrder": {
        "before": "一年[いちねん]で",
        "after": "です。",
        "starSlot": 1
      },
      "correctOrder": [
        3,
        1,
        0,
        2
      ],
      "options": [
        "一番[いちばん]",
        "秋[あき]が",
        "好[す]き",
        "私[わたし]は"
      ],
      "answer": 1,
      "feedback": [
        "一番[いちばん] menandai superlatif di slot ketiga.",
        "Tepat. Urutannya 一年[いちねん]で私[わたし]は秋[あき]が一番[いちばん]好[す]きです。",
        "好[す]き mendahului です di slot terakhir.",
        "私[わたし]は menyebut topik pembicara di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa di antara buah-buahan, apel paling lezat.",
      "stem": "",
      "explanation": "Tandai item teratas dengan が lalu tambahkan 一番[いちばん]: りんごが一番[いちばん]おいしいです.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "果物[くだもの]の中[なか]で、",
            "after": "。"
          }
        ],
        "cues": [
          "apel (りんご) paling enak (おいしい) · sopan"
        ],
        "accepted": [
          [
            "りんごが一番[いちばん]おいしいです"
          ],
          [
            "りんごがいちばんおいしいです"
          ]
        ],
        "sample": "果物[くだもの]の中[なか]で、りんごが一番[いちばん]おいしいです。",
        "traps": [
          {
            "patterns": [
              "りんごよりおいしいです"
            ],
            "feedback": "より hanya membandingkan dua hal. Untuk “paling”, pakai 一番[いちばん]: りんごが一番[いちばん]おいしいです."
          },
          {
            "patterns": [
              "りんごは一番[いちばん]のようです"
            ],
            "feedback": "Gunakan pola Nが一番[いちばん] + kata sifat: りんごが一番[いちばん]おいしいです."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya pelajaran mana yang paling sulit bagimu. Jawab bahwa kanji yang paling sulit.",
      "stem": "",
      "explanation": "Gunakan pola N + が一番[いちばん] + kata sifat: 漢字[かんじ]が一番[いちばん]難[むずか]しいです.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "日本語[にほんご]の勉強[べんきょう]で何[なに]が一番[いちばん]難[むずか]しいですか。"
          }
        ],
        "template": [
          {
            "before": "私[わたし]は",
            "after": "。"
          }
        ],
        "cues": [
          "kanji (漢字[かんじ]) paling sulit (難[むずか]しい) · sopan"
        ],
        "accepted": [
          [
            "漢字[かんじ]が一番[いちばん]難[むずか]しいです"
          ],
          [
            "かんじがいちばんむずかしいです"
          ]
        ],
        "sample": "私[わたし]は漢字[かんじ]が一番[いちばん]難[むずか]しいです。",
        "traps": [
          {
            "patterns": [
              "漢字[かんじ]を一番[いちばん]難[むずか]しいです",
              "かんじをいちばんむずかしいです"
            ],
            "feedback": "Subjek dari kata sifat memakai が, bukan を: 漢字[かんじ]が一番[いちばん]難[むずか]しいです."
          },
          {
            "patterns": [
              "漢字[かんじ]のほうが難[むずか]しいです",
              "かんじのほうがむずかしいです"
            ],
            "feedback": "のほうが untuk dua pilihan; untuk menjawab 何[なに]が一番[いちばん], pakai 漢字[かんじ]が一番[いちばん]難[むずか]しいです."
          }
        ]
      }
    }
  ],
  "goal": "Menentukan kelompok, memilih satu aspek, dan menyatakan anggota dengan tingkat tertinggi menurut aspek tersebut.",
  "situation": "Ani dan Rina sedang memilih tempat untuk perjalanan. Mereka membaca catatan cuaca ilustratif dari tiga kota rekaan. Suhu siang pada hari yang sama tercatat 31 °C di Sakura, 28 °C di Aoi, dan 26 °C di Hikari. Ani memberi tahu Rina kota yang paling panas dalam kelompok itu.",
  "formationPattern": "kelompok + の中[なか]で + pilihan + が + 一番[いちばん] + predikat sifat sopan",
  "formation": {
    "steps": [
      {
        "from": "さくら町[まち]が暑[あつ]いです。",
        "to": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
        "note": "Sebut kelompok dengan の中[なか]で, lalu letakkan 一番[いちばん] tepat sebelum predikat."
      }
    ],
    "rows": [
      {
        "base": "暑[あつ]い",
        "formed": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
        "note": "Pertahankan い pada 暑[あつ]い sebelum です."
      },
      {
        "base": "静[しず]か",
        "formed": "図書館[としょかん]が一番[いちばん]静[しず]かです。",
        "note": "静[しず]か langsung diikuti です."
      }
    ],
    "note": "Dalam pertanyaan, どの町[まち] menempati posisi nama kota yang dicari. Ani mengisinya dengan さくら町[まち] berdasarkan angka tertinggi. Ketiga kota sudah disebut dalam percakapan, sehingga nama kelompok dapat dilesapkan dari pertanyaan dan jawaban."
  },
  "mistakes": [
    {
      "wrong": "この三[みっ]つの町[まち]の中[なか]で、あおい町[まち]が一番[いちばん]暑[あつ]いです。",
      "right": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
      "reason": "Susunan kalimat pertama gramatikal. Namun, Aoi tercatat 28 °C, sedangkan Sakura 31 °C. Pada kelompok dan aspek yang sama, gunakan さくら町[まち]が.",
      "kind": "context"
    }
  ],
  "summary": [
    "Tentukan kelompok. Gunakan の中[なか]で untuk menyebut cakupan bila diperlukan.",
    "Letakkan が setelah anggota yang dinilai, lalu 一番[いちばん] sebelum predikat sifat sopan.",
    "Periksa seluruh anggota berdasarkan aspek yang sama. Jika nilai tertingginya seri, hasilnya berlaku untuk lebih dari satu anggota."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
      "translation": "Di antara ketiga kota ini, Sakura paling panas."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun pernyataan “paling”",
      "pattern": "kelompok + の中[なか]で + pilihan + が + 一番[いちばん] + predikat sifat sopan",
      "rows": [
        {
          "use": "Kata sifat い. Sakura memiliki suhu tertinggi di antara tiga kota pada catatan.",
          "ja": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
          "translation": "Di antara ketiga kota ini, Sakura paling panas."
        },
        {
          "use": "Kata sifat な. Di antara tiga tempat belajar yang sudah dibahas, perpustakaan lengang, kelas ramai, dan kantin penuh.",
          "ja": "図書館[としょかん]が一番[いちばん]静[しず]かです。",
          "translation": "Perpustakaan paling tenang."
        }
      ],
      "note": "Dalam pertanyaan, どの町[まち] menempati posisi nama kota yang dicari. Ani mengisinya dengan さくら町[まち] berdasarkan angka tertinggi. Ketiga kota sudah disebut dalam percakapan, sehingga nama kelompok dapat dilesapkan dari pertanyaan dan jawaban."
    },
    "examples": {
      "heading": "Satu aspek dalam satu kelompok",
      "sentence": {
        "label": "Melaporkan kota paling sejuk",
        "ja": "ひかり町[まち]が一番[いちばん]涼[すず]しいです。",
        "translation": "Hikari paling sejuk."
      },
      "dialogue": {
        "label": "Mencari tempat paling tenang",
        "turns": [
          {
            "ja": "A: 教室[きょうしつ]と公園[こうえん]と食堂[しょくどう]の中[なか]で、どこが一番[いちばん]静[しず]かですか。",
            "translation": "A: Di antara ruang kelas, taman, dan kantin, mana yang paling tenang?"
          },
          {
            "ja": "B: 教室[きょうしつ]が一番[いちばん]静[しず]かです。",
            "translation": "B: Ruang kelas paling tenang."
          }
        ],
        "note": "Nao menyebut tiga tempat yang masuk kelompok. 静[しず]か menentukan aspek ketenangan. Hana memilih ruang kelas dari pengamatannya saat itu."
      },
      "reading": {
        "label": "Membaca catatan musim favorit",
        "ja": "夏[なつ]が一番[いちばん]好[す]きです。夏[なつ]はよく海[うみ]で泳[およ]ぎます。",
        "translation": "Saya paling suka musim panas. Pada musim panas saya sering berenang di laut."
      }
    },
    "usage": {
      "heading": "Periksa cakupan dan hasil",
      "steps": [
        "Tentukan anggota kelompok sebelum menarik kesimpulan. Pada catatan Ani, Sakura, Aoi, dan Hikari sama-sama ikut dibandingkan.",
        "Pilih satu aspek yang sesuai dengan informasi. 暑[あつ]い dan 涼[すず]しい mengarahkan perbandingan suhu ke sisi yang berbeda. Untuk 好[す]き, pakai kesukaan yang dinyatakan tokoh.",
        "Periksa semua anggota untuk aspek itu. Sakura 31 °C mengungguli Aoi 28 °C. Bacaan Hikari 26 °C juga perlu diperiksa. Jika Hikari tercatat 33 °C, Sakura tetap lebih panas daripada Aoi, tetapi Hikari yang paling panas."
      ],
      "borderlineTitle": "Saat dua kota berbagi suhu tertinggi",
      "borderline": "Pada catatan lain dengan pengukuran siang yang sebanding, Sakura dan Aoi masing-masing tercatat 31 °C. Hikari tetap 26 °C. Sebut bahwa Sakura dan Aoi sama-sama berada pada suhu tertinggi di antara tiga kota. Kedua angka 31 °C berada di atas 26 °C. Data seri ini belum memberikan dasar untuk menunjuk satu kota sebagai satu-satunya yang paling panas."
    },
    "comparison": {
      "heading": "Lebih panas daripada satu kota atau paling panas di kelompok",
      "leftLabel": "Membandingkan dengan より",
      "rightLabel": "Menyatakan hasil dengan 一番[いちばん]",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "さくら町[まち]はあおい町[まち]より暑[あつ]いです。",
          "right": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。"
        },
        {
          "aspect": "Arti",
          "left": "Sakura lebih panas daripada Aoi.",
          "right": "Di antara ketiga kota ini, Sakura paling panas."
        },
        {
          "aspect": "Data yang mendukung",
          "left": "Sakura 31 °C dibandingkan dengan Aoi 28 °C.",
          "right": "Sakura 31 °C berada di atas Aoi 28 °C dan Hikari 26 °C."
        }
      ],
      "mistakesHeading": "Periksa cakupan dan pilihan",
      "mistakes": [
        {
          "wrong": "さくら町[まち]はあおい町[まち]より暑[あつ]いです。",
          "right": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
          "reason": "Klaim pertama sesuai dengan angka Sakura dan Aoi. Setelah Ani juga memeriksa Hikari, klaim kedua menyatakan hasil dari seluruh kelompok.",
          "label": "Perluas cakupan setelah memeriksa kota ketiga",
          "context": "Ani mula-mula membandingkan Sakura dan Aoi, lalu mengecek bacaan Hikari pada catatan yang sama.",
          "kind": "alternative"
        },
        {
          "wrong": "この三[みっ]つの町[まち]の中[なか]で、あおい町[まち]が一番[いちばん]暑[あつ]いです。",
          "right": "この三[みっ]つの町[まち]の中[なか]で、さくら町[まち]が一番[いちばん]暑[あつ]いです。",
          "reason": "Susunan kalimat pertama gramatikal. Namun, Aoi tercatat 28 °C, sedangkan Sakura 31 °C. Pada kelompok dan aspek yang sama, gunakan さくら町[まち]が.",
          "label": "Cocokkan pilihan dengan data",
          "kind": "context"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Periksa kelompoknya, sifat yang dibandingkan, dan informasi yang mendukung hasilnya."
    },
    "summary": {
      "heading": "Sebut hasil untuk seluruh kelompok",
      "points": [
        "Tentukan kelompok. Gunakan の中[なか]で untuk menyebut cakupan bila diperlukan.",
        "Letakkan が setelah anggota yang dinilai, lalu 一番[いちばん] sebelum predikat sifat sopan.",
        "Periksa seluruh anggota berdasarkan aspek yang sama. Jika nilai tertingginya seri, hasilnya berlaku untuk lebih dari satu anggota."
      ],
      "production": {
        "heading": "Tulis hasil perbandingan tiga tas",
        "prompt": "Kamu menimbang tiga tas. Tas merah berbobot 1,4 kg, tas biru 0,8 kg, dan tas hitam 1,1 kg. Tulis satu kalimat sopan yang menyebut kelompok ketiga tas dan menyatakan tas mana yang paling ringan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**この三[みっ]つの町[まち]の中[なか]で** membatasi perbandingan pada Sakura, Aoi, dan Hikari. **さくら町[まち]が** menyebut kota yang dinilai. **一番[いちばん]暑[あつ]いです** menyatakan bahwa Sakura paling panas dalam kelompok itu.",
        "conclusion": "Sakura tercatat 31 °C, lebih tinggi daripada 28 °C di Aoi dan 26 °C di Hikari.",
        "note": {
          "heading": "Cakupan ucapan Ani",
          "body": "Ani menyampaikan hasil perbandingan tiga bacaan siang. Jumlah derajat berasal dari catatan, sedangkan kalimat Jepang menyebut kota yang paling panas."
        }
      },
      "formation": {
        "intro": "Sebut kelompok dengan の中[なか]で bila perlu memperjelas batas perbandingan. Pada dialog di bawah, Rina dan Ani sudah membahas catatan tiga kota yang sama.",
        "parts": [
          {
            "form": "kelompok + の中[なか]で",
            "label": "Kelompok pembanding"
          },
          {
            "form": "pilihan + が",
            "label": "Anggota yang dinilai"
          },
          {
            "form": "一番[いちばん] + predikat sifat sopan",
            "label": "Aspek pada tingkat tertinggi"
          }
        ],
        "worked": {
          "parts": [
            "この三[みっ]つの町[まち]の中[なか]で、",
            "さくら町[まち]が",
            "一番[いちばん]暑[あつ]いです。"
          ],
          "translation": "Di antara ketiga kota ini, Sakura paling panas."
        },
        "rowsHeading": "Pakai predikat sifat い atau な",
        "typeNote": "Jika disebut, frasa kelompok dengan の中[なか]で menerangkan cakupan. Letakkan が setelah anggota yang dinilai dan 一番[いちばん] tepat sebelum predikat. Kata sifat い seperti 暑[あつ]い mempertahankan い sebelum です. Kata sifat な seperti 静[しず]か langsung diikuti です.",
        "questionHeading": "Rina menanyakan hasil dari tiga catatan",
        "turns": [
          {
            "label": "Rina",
            "ja": "A: どの町[まち]が一番[いちばん]暑[あつ]いですか。",
            "translation": "A: Kota mana yang paling panas?"
          },
          {
            "label": "Ani",
            "ja": "B: さくら町[まち]が一番[いちばん]暑[あつ]いです。",
            "translation": "B: Sakura paling panas."
          }
        ],
        "noteHeading": "Saat kelompok sudah jelas"
      },
      "examples": {
        "intro": "Cari kelompok dan aspek yang dipakai untuk menentukan hasil di setiap situasi.",
        "sentenceContext": "Mei membaca tiga catatan cuaca yang sama. Ia ingin mencari kondisi yang paling sejuk. Untuk pengamatan ini, ia memakai bacaan suhu siang yang sebanding, yaitu Sakura 31 °C, Aoi 28 °C, dan Hikari 26 °C.",
        "dialogueContext": "Nao (A) mencari tempat untuk membaca. Hana (B) baru memeriksa tiga tempat. Ruang kelas kosong dan sunyi. Di taman ada orang berbincang, dan kantin sedang ramai.",
        "readingContext": "Untuk majalah dinding sekolah, Yui menulis tentang empat musim, yaitu semi, panas, gugur, dan dingin. Ia sendiri menyatakan bahwa musim panas adalah favoritnya.",
        "sentenceNote": "涼[すず]しい mengarahkan perhatian pada udara yang lebih sejuk. Dalam perbandingan suhu ini, Hikari dipilih karena bacaannya paling rendah. Tiga kota sudah jelas dari catatan.",
        "readingNote": "好[す]きです menunjukkan bahwa 一番[いちばん] membandingkan kesukaan Yui di antara musim yang dibahas. Kalimat kedua menambahkan kegiatan Yui pada musim favoritnya."
      },
      "usage": {
        "intro": "Tentukan siapa atau apa yang ikut dibandingkan sebelum menyatakan “paling”.",
        "titles": [
          "Tentukan kelompok",
          "Tetapkan satu aspek",
          "Periksa seluruh anggota"
        ],
        "examplesHeading": "Cakupan kelompok",
        "examples": [
          {
            "label": "Yang paling disukai dalam kategori",
            "ja": "果物[くだもの]の中[なか]で、りんごが一番[いちばん]好[す]きです。",
            "translation": "Di antara buah-buahan, saya paling suka apel."
          },
          {
            "label": "Musim paling sibuk dalam setahun",
            "ja": "一年[いちねん]で十二月[じゅうにがつ]が一番[いちばん]忙[いそが]しいです。",
            "translation": "Dalam setahun, bulan Desember yang paling sibuk."
          }
        ]
      },
      "comparison": {
        "intro": "Ani memakai catatan tiga kota yang sama. Klaim dengan より menyebut satu patokan. Klaim dengan 一番[いちばん] berlaku untuk kelompok yang ditetapkan.",
        "closingHeading": "Saat pertanyaan mencakup seluruh kelompok",
        "closing": "どちらが menanyakan hasil antara dua pilihan yang sedang dibahas, seperti Sakura dan Aoi. Setelah seluruh kelompok tiga kota dikenalkan, どの町[まち]が一番[いちばん]暑[あつ]いですか。 meminta kota yang paling panas dalam kelompok itu."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G117-Q4",
            "heading": "Cari harga terendah"
          },
          {
            "questionId": "G117-Q5",
            "heading": "Periksa cakupan “paling”"
          },
          {
            "questionId": "G117-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G117-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G117-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "この三[みっ]つのかばん",
            "translation": "ketiga tas ini"
          },
          {
            "ja": "青[あお]いかばん",
            "translation": "tas biru"
          },
          {
            "ja": "軽[かる]い",
            "translation": "ringan"
          }
        ],
        "rubric": [
          "Kelompok mencakup ketiga tas dan disebut dengan の中[なか]で.",
          "Tas biru dipilih berdasarkan data berat, lalu diikuti が.",
          "一番[いちばん] muncul sebelum 軽[かる]いです.",
          "Kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Sebut kelompoknya, lalu pilih tas berdasarkan angka yang paling kecil untuk aspek ringan."
      }
    }
  }
};
