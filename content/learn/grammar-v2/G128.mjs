export default {
  "id": "G128",
  "heading": "Menyebut frekuensi atau tingkat yang rendah dengan あまり",
  "definition": "Gunakan あまり sebelum predikat negatif. Saat membahas kebiasaan, pola ini bisa berarti “jarang”. Saat menilai sifat, pola ini bisa berarti “tidak begitu”.",
  "indonesianContrast": "Bahasa Indonesia bisa memakai “jarang” untuk kebiasaan dan “tidak begitu” untuk tingkat sifat. Dalam pola Jepang ini, あまり bersama predikat negatif menyampaikan kadar rendah sesuai yang sedang dibicarakan.",
  "meaning": "週末[しゅうまつ]は menetapkan akhir pekan sebagai waktu kebiasaan. あまり bersama predikat negatif menunjukkan frekuensi yang rendah. 出[で]かけません adalah bentuk negatif sopan dari 出[で]かける.\n\nDalam cerita, Ani memang sesekali pergi keluar. Kalimatnya sendiri menilai frekuensinya rendah. Untuk tahu apakah Ani pernah pergi keluar atau berapa kali, Hana perlu informasi tambahan.",
  "visual": {
    "kind": "frame",
    "caption": "Baca jawaban Ani dari waktu kebiasaan sampai predikatnya.",
    "items": [
      {
        "label": "Waktu kebiasaan",
        "form": "週末[しゅうまつ]は",
        "description": "Akhir pekan menjadi waktu yang dibicarakan."
      },
      {
        "label": "Petunjuk frekuensi rendah",
        "form": "あまり",
        "description": "あまり menyatakan frekuensi rendah bersama predikat negatif."
      },
      {
        "label": "Predikat negatif sopan",
        "form": "出[で]かけません。",
        "description": "出[で]かけません adalah bentuk negatif sopan dari 出[で]かける."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan ukuran yang dibicarakan. Pertanyaan tentang kebiasaan biasanya meminta frekuensi. Pertanyaan tentang sifat meminta tingkat sifat. Dalam konteks lain, verba juga bisa muncul saat yang dibicarakan adalah jumlah atau kadar.",
      "Pilih predikat yang menyebut kegiatan atau sifat, lalu sesuaikan ragamnya. Ani memakai bentuk sopan 〜ません kepada kenalannya.",
      "Letakkan あまり sebelum predikat negatif. Periksa sekali lagi apakah kegiatan atau sifatnya masih sama dengan yang ingin kamu sampaikan."
    ],
    "borderline": {
      "situation": "Hana tahu bahwa Ani jarang pergi keluar pada akhir pekan. Ia ingin tahu apakah Ani bisa ikut jalan-jalan Sabtu ini.",
      "choice": "Untuk mengetahui rencana itu, Hana bisa menanyakan Sabtu ini secara khusus. 今週[こんしゅう]の土曜日[どようび]は出[で]かけますか。",
      "reason": "週末[しゅうまつ]は pada ucapan Ani membicarakan kebiasaan. 今週[こんしゅう]の土曜日[どようび]は mengarahkan pertanyaan ke satu hari tertentu. Rencana Sabtu ini perlu ditanyakan secara terpisah."
    }
  },
  "comparison": {
    "title": "Kebiasaan negatif dan frekuensi rendah",
    "leftLabel": "Negatif tanpa あまり",
    "rightLabel": "Negatif dengan あまり",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "週末[しゅうまつ]は出[で]かけません。",
        "right": "週末[しゅうまつ]はあまり出[で]かけません。"
      },
      {
        "aspect": "Arti",
        "left": "Pada akhir pekan, saya tidak pergi keluar.",
        "right": "Pada akhir pekan, saya jarang pergi keluar."
      },
      {
        "aspect": "Fokus ucapan",
        "left": "Menyampaikan kebiasaan dalam bentuk negatif.",
        "right": "Secara khusus menyatakan bahwa pergi keluar jarang terjadi pada akhir pekan."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Miki tinggal di Jepang dan biasanya bepergian dengan sepeda saat hari libur. Ketika kenalannya bertanya tentang kebiasaan naik kereta pada hari libur, Miki menjawab dengan sopan.",
      "ja": "休[やす]みの日[ひ]は電車[でんしゃ]にあまり乗[の]りません。",
      "translation": "Pada hari libur, saya jarang naik kereta.",
      "note": "あまり bersama 乗[の]りません menyatakan rendahnya frekuensi naik kereta. 休[やす]みの日[ひ]は membatasi kebiasaan itu pada hari libur."
    },
    {
      "kind": "dialogue",
      "context": "Yui (A) dan Nao (B) adalah teman dekat yang sedang mencari tempat untuk mengobrol. Mereka mendengar beberapa pelanggan berbincang di toko itu dan memakai ragam biasa.",
      "ja": "A: この店[みせ]は静[しず]か？\nB: ううん、あまり静[しず]かじゃない。",
      "translation": "A: Toko ini tenang?\nB: Enggak, tidak begitu tenang.",
      "note": "静[しず]かじゃない adalah bentuk negatif biasa dari 静[しず]か. あまり menyatakan tingkat ketenangan yang tidak tinggi."
    },
    {
      "kind": "reading",
      "context": "Mei menulis catatan untuk temannya tentang jalan kecil dekat stasiun. Ia menyebut lebar jalan dan bagaimana mobil lewat di sana.",
      "ja": "駅[えき]の近[ちか]くに道[みち]があります。その道[みち]はあまり広[ひろ]くないです。車[くるま]がゆっくり通[とお]ります。",
      "translation": "Ada jalan di dekat stasiun. Jalan itu tidak begitu lebar. Mobil lewat dengan pelan.",
      "note": "あまり広[ひろ]くないです menilai tingkat lebar jalan. Kalimat berikutnya memberi pengamatan terpisah tentang mobil yang lewat."
    }
  ],
  "production": {
    "prompt": "Seorang kenalan bertanya tentang kebiasaan hari Minggu. Kamu biasanya di rumah dan hanya sesekali pergi ke bioskop pada hari itu. Tulis satu kalimat sopan dengan あまり untuk menjelaskan kebiasaanmu.",
    "given": [
      "日曜日[にちようび] — hari Minggu",
      "映画館[えいがかん] — bioskop",
      "行[い]く — pergi"
    ],
    "rubric": [
      "Kalimat menyebut hari Minggu dan kebiasaan jarang pergi ke bioskop.",
      "あまり muncul sebelum predikat.",
      "行[い]く dipakai dalam bentuk negatif sopan 〜ません.",
      "Kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "日曜日[にちようび]は映画館[えいがかん]にあまり行[い]きません。",
    "translation": "Pada hari Minggu, saya jarang pergi ke bioskop.",
    "note": "日曜日[にちようび]は menetapkan hari kebiasaan. 映画館[えいがかん]に menyebut tujuan. あまり行[い]きません menyatakan frekuensi rendah dalam ragam sopan."
  },
  "questions": [
    {
      "prompt": "Pada pagi hari, Nao biasanya minum teh. Sesekali ia minum kopi. Pilih kalimat sopan yang menyatakan bahwa Nao jarang minum kopi pada pagi hari.",
      "stem": "",
      "options": [
        "朝[あさ]はコーヒーをよく飲[の]みます。",
        "朝[あさ]はコーヒーをあまり飲[の]みません。",
        "夜[よる]はコーヒーをあまり飲[の]みません。",
        "朝[あさ]はお茶[ちゃ]をあまり飲[の]みません。"
      ],
      "answer": 1,
      "feedback": [
        "よく飲[の]みます menyatakan bahwa Nao sering minum kopi. Faktanya, ia hanya sesekali minum kopi.",
        "Tepat. 朝[あさ] menetapkan waktunya dan あまり飲[の]みません menyatakan frekuensi minum kopi yang rendah.",
        "Pola frekuensinya tepat. 夜[よる] mengubah waktunya menjadi malam.",
        "Waktu dan pola frekuensinya tepat. お茶[ちゃ] mengubah minumannya menjadi teh."
      ]
    },
    {
      "prompt": "Mio menulis kalimat berikut setelah melihat ukuran taman. Pilih arti yang menjaga tingkat sifat yang dinyatakan.",
      "stem": "この公園[こうえん]はあまり広[ひろ]くないです。",
      "options": [
        "Taman ini sangat luas.",
        "Taman ini jarang dikunjungi.",
        "Taman ini tidak begitu luas.",
        "Taman ini tidak begitu tenang."
      ],
      "answer": 2,
      "feedback": [
        "広[ひろ]くないです bersama あまり menyatakan bahwa tingkat luasnya tidak tinggi.",
        "Kalimat memakai kata sifat 広[ひろ]い untuk menilai luas. Jumlah atau frekuensi kunjungan belum disebut.",
        "Tepat. あまり広[ひろ]くないです berarti tingkat luasnya tidak begitu tinggi.",
        "広[ひろ]い menyebut luas tempat. Untuk tingkat ketenangan, sifat yang dipakai adalah 静[しず]か."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk mengatakan bahwa akhir-akhir ini kamu tidak terlalu sering menonton TV.",
      "stem": "",
      "starOrder": {
        "before": "最近[さいきん]、",
        "after": "。",
        "starSlot": 1
      },
      "correctOrder": [
        3,
        1,
        0,
        2
      ],
      "options": [
        "テレビを",
        "あまり",
        "見[み]ません",
        "忙[いそが]しくて"
      ],
      "answer": 1,
      "feedback": [
        "テレビを adalah objek di slot ketiga.",
        "Tepat. Urutannya 最近[さいきん]、忙[いそが]しくてあまりテレビを見[み]ません。",
        "見[み]ません adalah predikat negatif pasangan あまり di slot terakhir.",
        "忙[いそが]しくて memberi alasan di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa restoran itu tidak terlalu mahal.",
      "stem": "",
      "explanation": "あまり berpasangan dengan bentuk negatif kata sifat い: あまり高[たか]くないです.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "あのレストランは",
            "after": "。"
          }
        ],
        "cues": [
          "tidak terlalu mahal (高[たか]い) · sopan"
        ],
        "accepted": [
          [
            "あまり高[たか]くないです"
          ],
          [
            "あまりたかくないです"
          ],
          [
            "あまり高[たか]くありません"
          ],
          [
            "あまりたかくありません"
          ]
        ],
        "sample": "あのレストランはあまり高[たか]くないです。",
        "traps": [
          {
            "patterns": [
              "あまり高[たか]いです",
              "あまりたかいです"
            ],
            "feedback": "あまり wajib berpasangan dengan bentuk negatif: あまり高[たか]くないです."
          },
          {
            "patterns": [
              "全然[ぜんぜん]高[たか]くないです",
              "ぜんぜんたかくないです"
            ],
            "feedback": "全然[ぜんぜん] berarti “sama sekali tidak”. Untuk “tidak terlalu”, pakai あまり高[たか]くないです."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah hari ini cuaca panas. Jawab bahwa hari ini tidak terlalu panas.",
      "stem": "",
      "explanation": "Gunakan あまり + 暑[あつ]くないです untuk menyangkal secara lunak.",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "今日[きょう]は暑[あつ]いですか。"
          }
        ],
        "template": [
          {
            "before": "いいえ、今日[きょう]は",
            "after": "。"
          }
        ],
        "cues": [
          "tidak terlalu panas (暑[あつ]い) · sopan"
        ],
        "accepted": [
          [
            "あまり暑[あつ]くないです"
          ],
          [
            "あまりあつくないです"
          ],
          [
            "あまり暑[あつ]くありません"
          ],
          [
            "あまりあつくありません"
          ]
        ],
        "sample": "いいえ、今日[きょう]はあまり暑[あつ]くないです。",
        "traps": [
          {
            "patterns": [
              "あまり暑[あつ]いです",
              "あまりあついです"
            ],
            "feedback": "Pasangan あまり harus bentuk negatif: あまり暑[あつ]くないです."
          },
          {
            "patterns": [
              "あまり寒[さむ]くないです",
              "あまりさむくないです"
            ],
            "feedback": "Pertanyaan menanyakan panas (暑[あつ]い), jadi jawab あまり暑[あつ]くないです."
          }
        ]
      }
    }
  ],
  "goal": "Menyatakan frekuensi rendah atau tingkat sifat yang tidak tinggi dengan あまり dan predikat negatif.",
  "situation": "Ani sedang mengobrol dengan Hana, seorang kenalan di Jepang. Hana bertanya apakah Ani sering pergi keluar pada akhir pekan. Ani biasanya menghabiskan waktu di rumah dan sesekali pergi keluar.",
  "formationPattern": "waktu kebiasaan + あまり + predikat negatif",
  "formation": {
    "steps": [
      {
        "from": "出[で]かける",
        "to": "週末[しゅうまつ]はあまり出[で]かけません。",
        "note": "Tetapkan waktu kebiasaan, gunakan あまり, lalu ubah verba menjadi bentuk negatif sopan."
      }
    ],
    "rows": [
      {
        "base": "行[い]く",
        "formed": "平日[へいじつ]は公園[こうえん]にあまり行[い]きません。",
        "note": "行[い]く → 行[い]かない → 行[い]きません"
      },
      {
        "base": "出[で]かける",
        "formed": "週末[しゅうまつ]はあまり出[で]かけません。",
        "note": "出[で]かける → 出[で]かけない → 出[で]かけません"
      },
      {
        "base": "散歩[さんぽ]する",
        "formed": "日曜日[にちようび]はあまり散歩[さんぽ]しない。",
        "note": "散歩[さんぽ]する → 散歩[さんぽ]しない → 散歩[さんぽ]しません"
      },
      {
        "base": "来[く]る",
        "formed": "この時間[じかん]はバスがあまり来[き]ません。",
        "note": "来[く]る → 来[こ]ない → 来[き]ません"
      },
      {
        "base": "広[ひろ]い",
        "formed": "道[みち]はあまり広[ひろ]くないです。",
        "note": "Bentuk biasa untuk sifat い ini adalah 広[ひろ]くない."
      },
      {
        "base": "静[しず]か",
        "formed": "この店[みせ]はあまり静[しず]かではありません。",
        "note": "Bentuk biasa untuk sifat な ini dapat berupa 静[しず]かじゃない."
      }
    ],
    "note": "Ken menanyakan kebiasaan Mei, lalu Mei menjawab dalam ragam sopan dengan あまり dan 散歩[さんぽ]しません. Jika memakai ragam biasa, contoh negatif kata sifatnya adalah 広[ひろ]くない dan 静[しず]かじゃない."
  },
  "mistakes": [
    {
      "wrong": "週末[しゅうまつ]はあまり出[で]かけます。",
      "right": "週末[しゅうまつ]はあまり出[で]かけません。",
      "reason": "Ani ingin menyatakan bahwa ia tidak begitu sering pergi keluar. Dalam pola ini, gunakan predikat negatif sopan 出[で]かけません setelah あまり.",
      "kind": "form"
    }
  ],
  "summary": [
    "Gunakan あまり sebelum predikat negatif. Bentuk negatif bisa biasa atau sopan sesuai situasi.",
    "Dalam kebiasaan, maknanya bisa “jarang”. Dengan kata sifat, maknanya “tidak begitu”.",
    "Perhatikan kegiatan atau sifat yang disebut serta rentang waktu yang berlaku."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "週末[しゅうまつ]はあまり出[で]かけません。",
      "translation": "Pada akhir pekan, saya jarang pergi keluar."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Susun あまり dengan predikat negatif",
      "pattern": "waktu kebiasaan + あまり + predikat negatif",
      "rows": [
        {
          "use": "Frekuensi · verba grup 1 · sopan",
          "ja": "平日[へいじつ]は公園[こうえん]にあまり行[い]きません。",
          "translation": "Pada hari kerja, saya jarang pergi ke taman."
        },
        {
          "use": "Frekuensi · verba grup 2 · sopan",
          "ja": "週末[しゅうまつ]はあまり出[で]かけません。",
          "translation": "Pada akhir pekan, saya jarang pergi keluar."
        },
        {
          "use": "Frekuensi · verba grup 3, する · biasa",
          "ja": "日曜日[にちようび]はあまり散歩[さんぽ]しない。",
          "translation": "Pada hari Minggu, saya jarang berjalan-jalan."
        },
        {
          "use": "Frekuensi · verba grup 3, 来[く]る · sopan",
          "ja": "この時間[じかん]はバスがあまり来[き]ません。",
          "translation": "Pada jam seperti ini, bus jarang datang."
        },
        {
          "use": "Tingkat sifat · kata sifat い · sopan",
          "ja": "道[みち]はあまり広[ひろ]くないです。",
          "translation": "Jalannya tidak begitu lebar."
        },
        {
          "use": "Tingkat sifat · kata sifat な · sopan",
          "ja": "この店[みせ]はあまり静[しず]かではありません。",
          "translation": "Toko ini tidak begitu tenang."
        }
      ],
      "note": "Ken menanyakan kebiasaan Mei, lalu Mei menjawab dalam ragam sopan dengan あまり dan 散歩[さんぽ]しません. Jika memakai ragam biasa, contoh negatif kata sifatnya adalah 広[ひろ]くない dan 静[しず]かじゃない."
    },
    "examples": {
      "heading": "Frekuensi dan tingkat sifat",
      "sentence": {
        "label": "Kebiasaan naik kereta saat libur",
        "ja": "休[やす]みの日[ひ]は電車[でんしゃ]にあまり乗[の]りません。",
        "translation": "Pada hari libur, saya jarang naik kereta."
      },
      "dialogue": {
        "label": "Menilai ketenangan toko",
        "turns": [
          {
            "ja": "A: この店[みせ]は静[しず]か？",
            "translation": "A: Toko ini tenang?"
          },
          {
            "ja": "B: ううん、あまり静[しず]かじゃない。",
            "translation": "B: Enggak, tidak begitu tenang."
          }
        ],
        "note": "静[しず]かじゃない adalah bentuk negatif biasa dari 静[しず]か. あまり menyatakan tingkat ketenangan yang tidak tinggi."
      },
      "reading": {
        "label": "Membaca catatan tentang jalan",
        "ja": "駅[えき]の近[ちか]くに道[みち]があります。その道[みち]はあまり広[ひろ]くないです。車[くるま]がゆっくり通[とお]ります。",
        "translation": "Ada jalan di dekat stasiun. Jalan itu tidak begitu lebar. Mobil lewat dengan pelan."
      }
    },
    "usage": {
      "heading": "Cocokkan bentuk dengan maksud",
      "steps": [
        "Tentukan ukuran yang dibicarakan. Pertanyaan tentang kebiasaan biasanya meminta frekuensi. Pertanyaan tentang sifat meminta tingkat sifat. Dalam konteks lain, verba juga bisa muncul saat yang dibicarakan adalah jumlah atau kadar.",
        "Pilih predikat yang menyebut kegiatan atau sifat, lalu sesuaikan ragamnya. Ani memakai bentuk sopan 〜ません kepada kenalannya.",
        "Letakkan あまり sebelum predikat negatif. Periksa sekali lagi apakah kegiatan atau sifatnya masih sama dengan yang ingin kamu sampaikan."
      ],
      "borderlineTitle": "Kebiasaan akhir pekan dan rencana Sabtu ini",
      "borderline": "Hana tahu bahwa Ani jarang pergi keluar pada akhir pekan. Ia ingin tahu apakah Ani bisa ikut jalan-jalan Sabtu ini. Untuk mengetahui rencana itu, Hana bisa menanyakan Sabtu ini secara khusus. 今週[こんしゅう]の土曜日[どようび]は出[で]かけますか。 週末[しゅうまつ]は pada ucapan Ani membicarakan kebiasaan. 今週[こんしゅう]の土曜日[どようび]は mengarahkan pertanyaan ke satu hari tertentu. Rencana Sabtu ini perlu ditanyakan secara terpisah."
    },
    "comparison": {
      "heading": "Kebiasaan negatif dan frekuensi rendah",
      "leftLabel": "Negatif tanpa あまり",
      "rightLabel": "Negatif dengan あまり",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "週末[しゅうまつ]は出[で]かけません。",
          "right": "週末[しゅうまつ]はあまり出[で]かけません。"
        },
        {
          "aspect": "Arti",
          "left": "Pada akhir pekan, saya tidak pergi keluar.",
          "right": "Pada akhir pekan, saya jarang pergi keluar."
        },
        {
          "aspect": "Fokus ucapan",
          "left": "Menyampaikan kebiasaan dalam bentuk negatif.",
          "right": "Secara khusus menyatakan bahwa pergi keluar jarang terjadi pada akhir pekan."
        }
      ],
      "mistakesHeading": "Sesuaikan makna dan bentuk",
      "mistakes": [
        {
          "wrong": "週末[しゅうまつ]は出[で]かけません。",
          "right": "週末[しゅうまつ]はあまり出[で]かけません。",
          "reason": "Kalimat pertama gramatikal untuk menggambarkan kebiasaan dalam bentuk negatif. Jika Ani ingin menjawab seberapa sering ia pergi keluar, kalimat kedua menyatakan frekuensi rendah secara eksplisit.",
          "label": "Tegaskan seberapa sering",
          "context": "Hana ingin tahu seberapa sering Ani keluar pada akhir pekan.",
          "kind": "alternative"
        },
        {
          "wrong": "週末[しゅうまつ]はあまり出[で]かけます。",
          "right": "週末[しゅうまつ]はあまり出[で]かけません。",
          "reason": "Ani ingin menyatakan bahwa ia tidak begitu sering pergi keluar. Dalam pola ini, gunakan predikat negatif sopan 出[で]かけません setelah あまり.",
          "label": "Pakai bentuk negatif untuk frekuensi rendah",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan waktu, hal yang dibicarakan, dan bentuk predikat setelah あまり."
    },
    "summary": {
      "heading": "Sebutkan kebiasaan yang jarang",
      "points": [
        "Gunakan あまり sebelum predikat negatif. Bentuk negatif bisa biasa atau sopan sesuai situasi.",
        "Dalam kebiasaan, maknanya bisa “jarang”. Dengan kata sifat, maknanya “tidak begitu”.",
        "Perhatikan kegiatan atau sifat yang disebut serta rentang waktu yang berlaku."
      ],
      "production": {
        "heading": "Tulis kebiasaan hari Minggu",
        "prompt": "Seorang kenalan bertanya tentang kebiasaan hari Minggu. Kamu biasanya di rumah dan hanya sesekali pergi ke bioskop pada hari itu. Tulis satu kalimat sopan dengan あまり untuk menjelaskan kebiasaanmu."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**週末[しゅうまつ]は** menetapkan akhir pekan sebagai waktu kebiasaan. **あまり** bekerja bersama bentuk negatif **出[で]かけません** untuk menyatakan bahwa Ani jarang pergi keluar.",
        "conclusion": "Ani sedang menggambarkan kebiasaan akhir pekannya kepada Hana.",
        "note": {
          "heading": "Informasi dari kalimat dan cerita",
          "body": "Kalimat menyampaikan bahwa frekuensinya rendah. Dari cerita, kita tahu Ani sesekali keluar. Jumlah kejadian dan apakah kegiatan itu pernah terjadi perlu diketahui dari konteks."
        }
      },
      "formation": {
        "intro": "Pilih bentuk negatif yang sesuai dengan predikat dan ragam. Berikut urutan bentuk kamus, negatif biasa, dan negatif sopan untuk verba pada tabel.\n行[い]く → 行[い]かない → 行[い]きません\n出[で]かける → 出[で]かけない → 出[で]かけません\n散歩[さんぽ]する → 散歩[さんぽ]しない → 散歩[さんぽ]しません\n来[く]る → 来[こ]ない → 来[き]ません",
        "parts": [
          {
            "form": "waktu kebiasaan",
            "label": "Kapan kebiasaan dibicarakan"
          },
          {
            "form": "あまり",
            "label": "Petunjuk frekuensi rendah"
          },
          {
            "form": "predikat negatif",
            "label": "Kegiatan dalam bentuk negatif"
          }
        ],
        "worked": {
          "parts": [
            "週末[しゅうまつ]は",
            "あまり",
            "出[で]かけません。"
          ],
          "translation": "Pada akhir pekan, saya jarang pergi keluar."
        },
        "rowsHeading": "Bentuk negatif menurut jenis predikat",
        "typeNote": "Pada verba, 〜ない dan 〜ません sama-sama bentuk negatif. Ani memilih 〜ません karena berbicara sopan. Untuk kata sifat, pilih bentuk negatif sesuai jenisnya, misalnya 広[ひろ]くないです atau 静[しず]かではありません.",
        "questionHeading": "Ken bertanya tentang kebiasaan pagi",
        "turns": [
          {
            "label": "Ken",
            "ja": "A: 朝[あさ]はよく散歩[さんぽ]しますか。",
            "translation": "A: Apakah kamu sering berjalan-jalan pada pagi hari?"
          },
          {
            "label": "Mei",
            "ja": "B: 朝[あさ]はあまり散歩[さんぽ]しません。",
            "translation": "B: Pada pagi hari, saya jarang berjalan-jalan."
          }
        ],
        "noteHeading": "Ragam biasa dan ragam sopan"
      },
      "examples": {
        "intro": "Lihat predikatnya untuk menentukan apakah yang dinilai adalah kebiasaan atau tingkat sifat.",
        "sentenceContext": "Miki tinggal di Jepang dan biasanya bepergian dengan sepeda saat hari libur. Ketika kenalannya bertanya tentang kebiasaan naik kereta pada hari libur, Miki menjawab dengan sopan.",
        "dialogueContext": "Yui (A) dan Nao (B) adalah teman dekat yang sedang mencari tempat untuk mengobrol. Mereka mendengar beberapa pelanggan berbincang di toko itu dan memakai ragam biasa.",
        "readingContext": "Mei menulis catatan untuk temannya tentang jalan kecil dekat stasiun. Ia menyebut lebar jalan dan bagaimana mobil lewat di sana.",
        "sentenceNote": "あまり bersama 乗[の]りません menyatakan rendahnya frekuensi naik kereta. 休[やす]みの日[ひ]は membatasi kebiasaan itu pada hari libur.",
        "readingNote": "あまり広[ひろ]くないです menilai tingkat lebar jalan. Kalimat berikutnya memberi pengamatan terpisah tentang mobil yang lewat."
      },
      "usage": {
        "intro": "Mulailah dari maksud yang ingin kamu sampaikan kepada lawan bicara.",
        "titles": [
          "Kenali ukuran yang dibicarakan",
          "Pilih predikat dan ragam",
          "Pasangkan あまり dengan bentuk negatif"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Kebiasaan yang jarang dilakukan",
            "ja": "夜[よる]はあまりテレビを見[み]ません。",
            "translation": "Malam hari saya tidak terlalu sering menonton televisi."
          },
          {
            "label": "Penilaian tidak terlalu mahal",
            "ja": "この店[みせ]はあまり高[たか]くないです。",
            "translation": "Toko ini tidak terlalu mahal."
          }
        ]
      },
      "comparison": {
        "intro": "Kedua ucapan membahas kegiatan Ani pada akhir pekan. Bentuk negatif tanpa あまり menyampaikan gambaran umum kebiasaan pada rentang waktu itu. Dengan あまり, Ani memberi penilaian yang lebih spesifik tentang frekuensinya."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G128-Q4",
            "heading": "Sebut kebiasaan yang jarang"
          },
          {
            "questionId": "G128-Q5",
            "heading": "Tafsirkan ukuran suatu tempat"
          },
          {
            "questionId": "G128-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G128-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G128-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "日曜日[にちようび]",
            "translation": "hari Minggu"
          },
          {
            "ja": "映画館[えいがかん]",
            "translation": "bioskop"
          },
          {
            "ja": "行[い]く",
            "translation": "pergi"
          }
        ],
        "rubric": [
          "Kalimat menyebut hari Minggu dan kebiasaan jarang pergi ke bioskop.",
          "あまり muncul sebelum predikat.",
          "行[い]く dipakai dalam bentuk negatif sopan 〜ません.",
          "Kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Sebut hari dan tempatnya. Pilih bentuk negatif sopan dari verba yang diberikan."
      }
    }
  }
};
