export default {
  "id": "G131",
  "heading": "Menyatakan “tidak ada yang” dan “tidak … apa pun”",
  "definition": "Dalam pola ini, pakai 何[なに]も untuk benda, hal, atau kegiatan, dan 誰[だれ]も untuk orang. Predikat negatif menentukan apa yang tidak ada atau tidak terjadi.",
  "indonesianContrast": "Dalam “tidak membeli apa pun”, kata “apa pun” merujuk pada barang. Dalam “tidak ada siapa pun”, kata “siapa pun” merujuk pada orang. Bahasa Jepang memakai 何[なに]も atau 誰[だれ]も bersama predikat negatif untuk menyampaikan makna itu.",
  "meaning": "**案内所[あんないじょ]には** menjadikan loket informasi sebagai lokasi yang dibicarakan. **誰[だれ]も** mencakup orang dalam konteks itu. **いません** adalah bentuk negatif sopan dari いる, yang menyatakan keberadaan orang.\n\nUcapan Ani berarti loket itu kosong pada saat mereka mencari informasi. 案内所[あんないじょ] berarti “loket informasi”. に menandai lokasi keberadaan dan は menjadikannya topik. Orang di bagian stasiun lain berada di luar cakupan jawaban Ani.",
  "visual": {
    "kind": "frame",
    "caption": "Baca ucapan Ani dari lokasi hingga predikat.",
    "items": [
      {
        "label": "Lokasi yang dibicarakan",
        "form": "案内所[あんないじょ]には",
        "description": "Loket informasi di stasiun itu."
      },
      {
        "label": "Rujukan orang",
        "form": "誰[だれ]も",
        "description": "Siapa pun dalam lingkup lokasi itu pada saat yang dibicarakan."
      },
      {
        "label": "Predikat negatif sopan",
        "form": "いません。",
        "description": "Menyatakan bahwa tidak ada orang di sana."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Lihat apa yang sedang ditanyakan. Pilih 誰[だれ]も jika pertanyaannya tentang orang. Pilih 何[なに]も jika pertanyaannya tentang barang, hal, atau kegiatan.",
      "Tentukan lokasi, waktu, atau peristiwa yang sedang dibicarakan. Dalam cerita Ani, jawabannya berlaku untuk loket saat itu dan pembelian selama kunjungan tadi.",
      "Pilih verba yang menyebut kejadian atau keadaan yang ingin kamu laporkan. Gunakan bentuk negatif yang cocok dengan waktu dan ragam. いません melaporkan ketiadaan orang di tempat yang sedang dilihat, sedangkan 来[き]ませんでした melaporkan kedatangan yang tidak terjadi pada waktu lampau."
    ],
    "borderline": {
      "situation": "Hana membaca catatan pembelian Ani. Ia ingin tahu apakah Ani membeli sesuatu saat mampir ke kios.",
      "choice": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。 menyatakan bahwa Ani tidak membeli apa pun. Barang tetap bisa tersedia untuk dijual.",
      "reason": "Untuk menyatakan keberadaan barang, gunakan ある dalam bentuk negatif. Misalnya, この棚[たな]には何[なに]もありません。 menyatakan bahwa tidak ada barang di rak yang ditunjuk."
    }
  },
  "comparison": {
    "title": "Menyebut sesuatu atau seseorang dan meniadakannya",
    "leftLabel": "何[なに]か / 誰[だれ]か",
    "rightLabel": "何[なに]も / 誰[だれ]も + negatif",
    "rows": [
      {
        "aspect": "Keadaan loket informasi",
        "left": "案内所[あんないじょ]には誰[だれ]かいます。",
        "right": "案内所[あんないじょ]には誰[だれ]もいません。"
      },
      {
        "aspect": "Arti",
        "left": "Ada seseorang di loket informasi.",
        "right": "Tidak ada siapa pun di loket informasi."
      },
      {
        "aspect": "Pembelian saat kunjungan ke kios",
        "left": "駅[えき]の売店[ばいてん]では何[なに]か買[か]いました。",
        "right": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。"
      },
      {
        "aspect": "Arti",
        "left": "Saya membeli sesuatu di kios stasiun.",
        "right": "Saya tidak membeli apa pun di kios stasiun."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Sambil menunggu informasi jadwal, Ani sempat mampir ke kios stasiun. Ia melihat minuman dan makanan ringan yang dijual. Setelah kembali, ia menceritakan kunjungannya kepada Hana.",
      "ja": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。",
      "translation": "Saya tidak membeli apa pun di kios stasiun.",
      "note": "買[か]いませんでした menyatakan bahwa Ani tidak membeli apa pun selama kunjungan itu. Di kios tetap ada barang yang dijual."
    },
    {
      "kind": "dialogue",
      "context": "Yui (A) dan Nao (B) berjanji bertemu teman di lobi hotel. Saat Nao melongok ke dalam lobi dari pintu masuk, Yui menelepon dan menanyakan apakah ada orang di sana.",
      "ja": "A: ホテルのロビーに人[ひと]はいる？\nB: ううん、誰[だれ]もいないよ。",
      "translation": "A: Ada orang di lobi hotel?\nB: Enggak, tidak ada siapa pun.",
      "note": "いない adalah bentuk negatif biasa dari いる. 誰[だれ]もいない menjelaskan bahwa lobi sedang kosong saat Nao melihatnya."
    },
    {
      "kind": "reading",
      "context": "Seorang pemandu mencatat jumlah peserta yang datang untuk dua tur singkat dari stasiun.",
      "ja": "午前[ごぜん]のツアーには誰[だれ]も来[き]ませんでした。午後[ごご]のツアーには三人[さんにん]来[き]ました。",
      "translation": "Tidak ada yang datang ke tur pagi. Tiga orang datang ke tur sore.",
      "note": "来[き]ませんでした menyatakan bahwa tidak seorang pun datang untuk tur pagi. Kalimat berikutnya mencatat kedatangan tiga orang untuk tur sore."
    }
  ],
  "production": {
    "prompt": "Di sebuah klinik, petugas bertanya apakah ruang tunggu sedang terisi. Kamu baru saja melihat bahwa tidak ada siapa pun di dalam. Laporkan keadaan ruang tunggu itu dengan satu kalimat sopan.",
    "given": [
      "待合室[まちあいしつ] — ruang tunggu",
      "いる — ada, untuk orang"
    ],
    "rubric": [
      "Ruang tunggu disebut sebagai lokasi yang dibicarakan.",
      "Rujukannya orang, sehingga pilih 誰[だれ]も.",
      "Predikat menyatakan keberadaan orang dalam bentuk negatif sopan.",
      "Terjemahannya terbatas pada keadaan ruang tunggu saat itu."
    ],
    "sample": "待合室[まちあいしつ]には誰[だれ]もいません。",
    "translation": "Tidak ada siapa pun di ruang tunggu.",
    "note": "待合室[まちあいしつ]には menjadikan ruang tunggu sebagai lokasi yang dibicarakan. 誰[だれ]も bersama いません menyatakan bahwa ruang itu sedang kosong."
  },
  "questions": [
    {
      "prompt": "Saat kereta berhenti di stasiun ini, tidak ada penumpang yang naik. Pilih ungkapan yang mengisi bagian kosong.",
      "stem": "この駅[えき]では、＿＿乗[の]りませんでした。",
      "options": [
        "何[なに]も",
        "誰[だれ]も",
        "誰[だれ]か",
        "何[なに]か"
      ],
      "answer": 1,
      "feedback": [
        "何[なに]も merujuk pada benda, hal, atau kegiatan. Laporan ini membahas penumpang yang naik.",
        "Tepat. 誰[だれ]も merujuk pada orang. Dengan 乗[の]りませんでした, artinya tidak seorang pun naik di stasiun ini.",
        "誰[だれ]か merujuk pada seseorang. Untuk menyatakan bahwa tidak satu pun orang naik, gunakan 誰[だれ]も dengan predikat negatif.",
        "何[なに]か berarti “sesuatu”. Laporan ini meniadakan orang yang naik."
      ]
    },
    {
      "prompt": "Rin sedang melihat peron jalur satu. ホーム berarti “peron”. Pilih informasi yang disampaikan Rin.",
      "stem": "一番線[いちばんせん]のホームには誰[だれ]もいません。",
      "options": [
        "Saat itu tidak ada orang di seluruh stasiun.",
        "Setiap hari peron jalur satu selalu kosong.",
        "Saat itu tidak ada siapa pun di peron jalur satu.",
        "Saat itu tidak ada kereta di jalur satu."
      ],
      "answer": 2,
      "feedback": [
        "一番線[いちばんせん]のホームには membatasi lokasi pada peron jalur satu. Keadaan tempat lain masih perlu diketahui.",
        "いません menyampaikan keadaan saat Rin melihat peron. Kalimat ini tidak menyebut kebiasaan setiap hari.",
        "Tepat. 誰[だれ]もいません menyatakan tidak ada orang di peron yang sedang dibicarakan.",
        "誰[だれ]もいません membahas keberadaan orang. Keberadaan kereta belum disebut."
      ]
    },
    {
      "kind": "star-order",
      "skill": "form",
      "prompt": "Susun empat potongan berikut untuk menyatakan bahwa hari Minggu kamu tidak pergi ke mana pun.",
      "stem": "",
      "starOrder": {
        "before": "日曜日[にちようび]は",
        "after": "。",
        "starSlot": 2
      },
      "correctOrder": [
        3,
        1,
        0,
        2
      ],
      "options": [
        "どこへも",
        "家[いえ]にいて、",
        "行[い]きませんでした",
        "ずっと"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Urutannya 日曜日[にちようび]はずっと家[いえ]にいて、どこへも行[い]きませんでした。",
        "家[いえ]にいて、 menyebut keadaan berada di rumah di slot kedua.",
        "行[い]きませんでした adalah predikat negatif pasangan どこへも di slot terakhir.",
        "ずっと menekankan sepanjang hari di slot pertama."
      ]
    },
    {
      "kind": "production",
      "skill": "correction",
      "prompt": "Lengkapi kalimat berikut untuk menyatakan bahwa di dalam kotak tidak ada apa pun.",
      "stem": "",
      "explanation": "Gunakan 何[なに]も + ありません untuk negasi total “tidak ada apa-apa”.",
      "productionKey": {
        "mode": "cued-completion",
        "template": [
          {
            "before": "箱[はこ]を開[あ]けましたが、中[なか]に",
            "after": "。"
          }
        ],
        "cues": [
          "tidak ada apa-apa (何[なに]も · ある · negatif) · sopan"
        ],
        "accepted": [
          [
            "何[なに]もありませんでした"
          ],
          [
            "なにもありませんでした"
          ],
          [
            "何[なに]もありません"
          ],
          [
            "なにもありません"
          ]
        ],
        "sample": "箱[はこ]を開[あ]けましたが、中[なか]に何[なに]もありませんでした。",
        "traps": [
          {
            "patterns": [
              "何[なに]かありませんでした",
              "なにかありませんでした"
            ],
            "feedback": "Untuk negasi penuh “tidak ada apa-apa”, ganti か menjadi も: 何[なに]もありませんでした."
          },
          {
            "patterns": [
              "何[なに]もがありました",
              "なにもがありました"
            ],
            "feedback": "何[なに]も menggantikan が dan wajib berpasangan dengan bentuk negatif: 何[なに]もありませんでした."
          }
        ]
      }
    },
    {
      "kind": "production",
      "skill": "exam",
      "prompt": "Temanmu bertanya apakah kamu membeli sesuatu di mal kemarin. Jawab bahwa kamu tidak membeli apa-apa.",
      "stem": "",
      "explanation": "Gunakan 何[なに]も + 買[か]いませんでした (tanpa を setelah 何[なに]も).",
      "productionKey": {
        "mode": "dialogue-response",
        "dialogue": [
          {
            "speaker": "A",
            "text": "昨日[きのう]、モールで何[なに]か買[か]いましたか。"
          }
        ],
        "template": [
          {
            "before": "いいえ、",
            "after": "。"
          }
        ],
        "cues": [
          "tidak membeli apa-apa (何[なに]も · 買[か]う · negatif lampau) · sopan"
        ],
        "accepted": [
          [
            "何[なに]も買[か]いませんでした"
          ],
          [
            "なにもかいませんでした"
          ]
        ],
        "sample": "いいえ、何[なに]も買[か]いませんでした。",
        "traps": [
          {
            "patterns": [
              "何[なに]もを買[か]いませんでした",
              "なにもをかいませんでした"
            ],
            "feedback": "Partikel も menggantikan を; jangan tulis を setelah 何[なに]も: 何[なに]も買[か]いませんでした."
          },
          {
            "patterns": [
              "何[なに]か買[か]いませんでした",
              "なにかかいませんでした"
            ],
            "feedback": "Untuk menyangkal seluruhnya (“tidak membeli apa-apa”), pakai 何[なに]も買[か]いませんでした."
          }
        ]
      }
    }
  ],
  "goal": "Memilih 何[なに]も atau 誰[だれ]も dan memakai predikat negatif yang cocok dengan rujukan, situasi, dan waktu.",
  "situation": "Ani dan Hana ingin memastikan jadwal kereta. Mereka mendekati loket informasi di stasiun dan melihat bahwa loket itu sedang kosong.",
  "formationPattern": "何[なに]も / 誰[だれ]も + predikat negatif",
  "formation": {
    "steps": [
      {
        "from": "誰[だれ]がいますか。",
        "to": "誰[だれ]もいません。",
        "note": "Pakai 誰[だれ]も untuk meniadakan orang dan いません untuk meniadakan keberadaannya."
      },
      {
        "from": "何[なに]を買[か]いましたか。",
        "to": "何[なに]も買[か]いませんでした。",
        "note": "Pakai 何[なに]も untuk barang dan 買[か]いませんでした untuk peristiwa lampau."
      }
    ],
    "rows": [
      {
        "base": "買[か]う",
        "formed": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。",
        "note": "Grup 1 · 買[か]う → 買[か]わない → 買[か]いません"
      },
      {
        "base": "いる",
        "formed": "案内所[あんないじょ]には誰[だれ]もいません。",
        "note": "Grup 2 · いる → いない → いません"
      },
      {
        "base": "する",
        "formed": "休[やす]みの日[ひ]は何[なに]もしない。",
        "note": "Grup 3 · する → しない → しません"
      },
      {
        "base": "来[く]る",
        "formed": "この時間[じかん]は誰[だれ]も来[こ]ない。",
        "note": "Grup 3 · 来[く]る → 来[こ]ない → 来[き]ません"
      }
    ],
    "note": "Perhatikan peralihan 何[なに]を → 何[なに]も pada posisi objek dan 誰[だれ]が → 誰[だれ]も pada posisi subjek dalam dua pasangan ini. Jawabannya memakai も langsung setelah kata tanya. Partikel lain mengikuti aturan konstruksinya masing-masing."
  },
  "mistakes": [
    {
      "wrong": "駅[えき]の売店[ばいてん]では何[なに]もを買[か]いませんでした。",
      "right": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。",
      "reason": "Pada pola objek ini, pakai 何[なに]も tanpa を. Pertahankan 買[か]いませんでした agar kalimat tetap negatif, sopan, dan menyatakan waktu lampau.",
      "kind": "form"
    }
  ],
  "summary": [
    "Pakai 何[なに]も untuk benda, hal, atau kegiatan dan 誰[だれ]も untuk orang.",
    "Gunakan keduanya dengan predikat negatif dalam pola ini. Periksa apakah predikat membahas keberadaan atau tindakan.",
    "Pertahankan lokasi, waktu, dan peristiwa yang sedang dibicarakan saat menafsirkan penyangkalan."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "案内所[あんないじょ]には誰[だれ]もいません。",
      "translation": "Tidak ada siapa pun di loket informasi."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Pasangkan 何[なに]も atau 誰[だれ]も dengan predikat negatif",
      "pattern": "lokasi yang dibicarakan + 誰[だれ]も + predikat negatif",
      "rows": [
        {
          "use": "Benda yang dibeli · grup 1 · sopan lampau",
          "ja": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。",
          "translation": "Saya tidak membeli apa pun di kios stasiun."
        },
        {
          "use": "Orang yang ada di suatu tempat · grup 2 · sopan",
          "ja": "案内所[あんないじょ]には誰[だれ]もいません。",
          "translation": "Tidak ada siapa pun di loket informasi."
        },
        {
          "use": "Kegiatan hari libur · grup 3, する · biasa",
          "ja": "休[やす]みの日[ひ]は何[なに]もしない。",
          "translation": "Pada hari libur, aku tidak melakukan kegiatan apa pun."
        },
        {
          "use": "Pengunjung yang datang pada jam tertentu · grup 3, 来[く]る · biasa",
          "ja": "この時間[じかん]は誰[だれ]も来[こ]ない。",
          "translation": "Pada jam seperti ini, tidak ada yang datang."
        }
      ],
      "note": "Perhatikan peralihan 何[なに]を → 何[なに]も pada posisi objek dan 誰[だれ]が → 誰[だれ]も pada posisi subjek dalam dua pasangan ini. Jawabannya memakai も langsung setelah kata tanya. Partikel lain mengikuti aturan konstruksinya masing-masing.",
      "explanation": "何[なに]も / 誰[だれ]も + predikat negatif"
    },
    "examples": {
      "heading": "Kunjungan ke kios, keadaan lobi, dan laporan tur",
      "sentence": {
        "label": "Menceritakan kunjungan ke kios",
        "ja": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。",
        "translation": "Saya tidak membeli apa pun di kios stasiun."
      },
      "dialogue": {
        "label": "Memeriksa keadaan lobi",
        "turns": [
          {
            "ja": "A: ホテルのロビーに人[ひと]はいる？",
            "translation": "A: Ada orang di lobi hotel?"
          },
          {
            "ja": "B: ううん、誰[だれ]もいないよ。",
            "translation": "B: Enggak, tidak ada siapa pun."
          }
        ],
        "note": "いない adalah bentuk negatif biasa dari いる. 誰[だれ]もいない menjelaskan bahwa lobi sedang kosong saat Nao melihatnya."
      },
      "reading": {
        "label": "Membaca catatan peserta tur",
        "ja": "午前[ごぜん]のツアーには誰[だれ]も来[き]ませんでした。午後[ごご]のツアーには三人[さんにん]来[き]ました。",
        "translation": "Tidak ada yang datang ke tur pagi. Tiga orang datang ke tur sore."
      }
    },
    "usage": {
      "heading": "Sesuaikan jawaban dengan rujukan dan situasi",
      "steps": [
        "Lihat apa yang sedang ditanyakan. Pilih 誰[だれ]も jika pertanyaannya tentang orang. Pilih 何[なに]も jika pertanyaannya tentang barang, hal, atau kegiatan.",
        "Tentukan lokasi, waktu, atau peristiwa yang sedang dibicarakan. Dalam cerita Ani, jawabannya berlaku untuk loket saat itu dan pembelian selama kunjungan tadi.",
        "Pilih verba yang menyebut kejadian atau keadaan yang ingin kamu laporkan. Gunakan bentuk negatif yang cocok dengan waktu dan ragam. いません melaporkan ketiadaan orang di tempat yang sedang dilihat, sedangkan 来[き]ませんでした melaporkan kedatangan yang tidak terjadi pada waktu lampau."
      ],
      "borderlineTitle": "Pembelian di kios dan barang yang tersedia",
      "borderline": "Hana membaca catatan pembelian Ani. Ia ingin tahu apakah Ani membeli sesuatu saat mampir ke kios. 駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。 menyatakan bahwa Ani tidak membeli apa pun. Barang tetap bisa tersedia untuk dijual. Untuk menyatakan keberadaan barang, gunakan ある dalam bentuk negatif. Misalnya, この棚[たな]には何[なに]もありません。 menyatakan bahwa tidak ada barang di rak yang ditunjuk."
    },
    "comparison": {
      "heading": "Menyebut sesuatu atau seseorang dan meniadakannya",
      "leftLabel": "何[なに]か / 誰[だれ]か",
      "rightLabel": "何[なに]も / 誰[だれ]も + negatif",
      "rows": [
        {
          "aspect": "Keadaan loket informasi",
          "left": "案内所[あんないじょ]には誰[だれ]かいます。",
          "right": "案内所[あんないじょ]には誰[だれ]もいません。"
        },
        {
          "aspect": "Arti",
          "left": "Ada seseorang di loket informasi.",
          "right": "Tidak ada siapa pun di loket informasi."
        },
        {
          "aspect": "Pembelian saat kunjungan ke kios",
          "left": "駅[えき]の売店[ばいてん]では何[なに]か買[か]いました。",
          "right": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。"
        },
        {
          "aspect": "Arti",
          "left": "Saya membeli sesuatu di kios stasiun.",
          "right": "Saya tidak membeli apa pun di kios stasiun."
        }
      ],
      "mistakesHeading": "Partikel objek pada jawaban negatif",
      "mistakes": [
        {
          "wrong": "駅[えき]の売店[ばいてん]では何[なに]もを買[か]いませんでした。",
          "right": "駅[えき]の売店[ばいてん]では何[なに]も買[か]いませんでした。",
          "reason": "Pada pola objek ini, pakai 何[なに]も tanpa を. Pertahankan 買[か]いませんでした agar kalimat tetap negatif, sopan, dan menyatakan waktu lampau.",
          "label": "Perbaiki susunan objek",
          "context": "Ani ingin menjawab dengan sopan bahwa ia tidak membeli apa pun dalam kunjungan tadi.",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Cari rujukannya dulu. Lalu baca predikat dan tentukan apa yang tidak ada atau tidak terjadi."
    },
    "summary": {
      "heading": "Periksa rujukan dan predikat",
      "points": [
        "Pakai 何[なに]も untuk benda, hal, atau kegiatan dan 誰[だれ]も untuk orang.",
        "Gunakan keduanya dengan predikat negatif dalam pola ini. Periksa apakah predikat membahas keberadaan atau tindakan.",
        "Pertahankan lokasi, waktu, dan peristiwa yang sedang dibicarakan saat menafsirkan penyangkalan."
      ],
      "production": {
        "heading": "Laporkan bahwa ruang tunggu kosong",
        "prompt": "Di sebuah klinik, petugas bertanya apakah ruang tunggu sedang terisi. Kamu baru saja melihat bahwa tidak ada siapa pun di dalam. Laporkan keadaan ruang tunggu itu dengan satu kalimat sopan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**案内所[あんないじょ]には** menjadikan loket informasi sebagai lokasi yang dibicarakan. **誰[だれ]も** mencakup orang dalam konteks itu. **いません** adalah bentuk negatif sopan dari いる, yang menyatakan keberadaan orang.",
        "conclusion": "Ucapan Ani berarti loket itu kosong pada saat mereka mencari informasi.",
        "note": {
          "heading": "Sejauh mana kesimpulannya?",
          "body": "案内所[あんないじょ] berarti “loket informasi”. に menandai lokasi keberadaan dan は menjadikannya topik. Orang di bagian stasiun lain berada di luar cakupan jawaban Ani."
        }
      },
      "formation": {
        "intro": "Ingat kembali urutan bentuk kamus, negatif biasa, lalu negatif sopan.\nGrup 1 · 買[か]う → 買[か]わない → 買[か]いません\nGrup 2 · いる → いない → いません\nGrup 3 · する → しない → しません\nGrup 3 · 来[く]る → 来[こ]ない → 来[き]ません\n\nSaat masih dekat loket, Hana bertanya siapa yang ada di sana. Ani menjawab setelah melihat loketnya. Setelah Ani kembali dari kios, Hana bertanya apa yang ia beli. Ani tadi hanya melihat-lihat. 売店[ばいてん] berarti “kios”.",
        "parts": [
          {
            "form": "lokasi yang dibicarakan",
            "label": "Di mana"
          },
          {
            "form": "誰[だれ]も",
            "label": "Rujukan orang"
          },
          {
            "form": "predikat negatif",
            "label": "Penyangkalan keberadaan"
          }
        ],
        "worked": {
          "parts": [
            "案内所[あんないじょ]には",
            "誰[だれ]も",
            "いません。"
          ],
          "translation": "Tidak ada siapa pun di loket informasi."
        },
        "rowsHeading": "Bentuk untuk benda, kegiatan, dan orang",
        "typeNote": "何[なに]も mencakup benda, hal, atau kegiatan. 誰[だれ]も mencakup orang. Gunakan predikat negatif yang sesuai. Pada contoh kios, 〜ませんでした melaporkan bahwa pembelian tidak terjadi dalam kunjungan yang sudah selesai.",
        "questionHeading": "Menjawab pertanyaan tentang loket dan kios",
        "turns": [
          {
            "label": "Hana",
            "ja": "A: 誰[だれ]がいますか。",
            "translation": "A: Siapa yang ada di sana?"
          },
          {
            "label": "Ani",
            "ja": "B: 誰[だれ]もいません。",
            "translation": "B: Tidak ada siapa pun."
          },
          {
            "label": "Hana",
            "ja": "A: 何[なに]を買[か]いましたか。",
            "translation": "A: Kamu membeli apa?"
          },
          {
            "label": "Ani",
            "ja": "B: 何[なに]も買[か]いませんでした。",
            "translation": "B: Saya tidak membeli apa pun."
          }
        ],
        "noteHeading": "Dari が atau を ke も"
      },
      "examples": {
        "intro": "Cocokkan 何[なに]も atau 誰[だれ]も dengan predikat yang muncul.",
        "sentenceContext": "Sambil menunggu informasi jadwal, Ani sempat mampir ke kios stasiun. Ia melihat minuman dan makanan ringan yang dijual. Setelah kembali, ia menceritakan kunjungannya kepada Hana.",
        "dialogueContext": "Yui (A) dan Nao (B) berjanji bertemu teman di lobi hotel. Saat Nao melongok ke dalam lobi dari pintu masuk, Yui menelepon dan menanyakan apakah ada orang di sana.",
        "readingContext": "Seorang pemandu mencatat jumlah peserta yang datang untuk dua tur singkat dari stasiun.",
        "sentenceNote": "買[か]いませんでした menyatakan bahwa Ani tidak membeli apa pun selama kunjungan itu. Di kios tetap ada barang yang dijual.",
        "readingNote": "来[き]ませんでした menyatakan bahwa tidak seorang pun datang untuk tur pagi. Kalimat berikutnya mencatat kedatangan tiga orang untuk tur sore."
      },
      "usage": {
        "intro": "Mulai dari hal yang ingin diketahui lawan bicara.",
        "titles": [
          "Kenali rujukannya",
          "Tetapkan cakupannya",
          "Pilih predikat negatif"
        ],
        "examplesHeading": "Contoh keberadaan barang",
        "examples": [
          {
            "label": "Rak yang sedang ditunjuk",
            "ja": "この棚[たな]には何[なに]もありません。",
            "translation": "Tidak ada barang apa pun di rak ini."
          },
          {
            "label": "Ruang kelas yang kosong",
            "ja": "教室[きょうしつ]には誰[だれ]もいませんでした。",
            "translation": "Tidak ada siapa pun di ruang kelas."
          }
        ]
      },
      "comparison": {
        "intro": "Pada setiap pasangan, tempat dan waktunya sama. Kolom pertama menyatakan ada seseorang atau ada barang yang dibeli, dengan identitas orang atau barang yang belum disebut. Kolom kedua menyatakan bahwa tidak satu pun orang ada di loket atau tidak satu pun barang dibeli.",
        "closingHeading": "Dua fungsi か dalam pertanyaan",
        "closing": "Pada 誰[だれ]かいますか。, か pertama membentuk 誰[だれ]か, yang berarti “seseorang”. か terakhir menandai pertanyaan sopan. Jika loket ternyata kosong, jawab 誰[だれ]もいません。",
        "closingExamples": [
          {
            "ja": "誰[だれ]かいますか。",
            "translation": "Apakah ada orang?"
          },
          {
            "ja": "誰[だれ]もいません。",
            "translation": "Tidak ada siapa pun."
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G131-Q4",
            "heading": "Pilih rujukan yang sesuai"
          },
          {
            "questionId": "G131-Q5",
            "heading": "Baca batas lokasinya"
          },
          {
            "questionId": "G131-Q6",
            "heading": "Susun urutan kalimat dengan ★"
          },
          {
            "questionId": "G131-Q7",
            "heading": "Lengkapi kalimat sesuai konteks"
          },
          {
            "questionId": "G131-Q8",
            "heading": "Jawab dialog secara alami"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "待合室[まちあいしつ]",
            "translation": "ruang tunggu"
          },
          {
            "ja": "いる",
            "translation": "ada, untuk orang"
          }
        ],
        "rubric": [
          "Ruang tunggu disebut sebagai lokasi yang dibicarakan.",
          "Rujukannya orang, sehingga pilih 誰[だれ]も.",
          "Predikat menyatakan keberadaan orang dalam bentuk negatif sopan.",
          "Terjemahannya terbatas pada keadaan ruang tunggu saat itu."
        ],
        "writingHint": "Sebutkan lokasinya. Pilih ungkapan yang merujuk pada orang, lalu ubah いる menjadi bentuk negatif sopan."
      }
    }
  }
};
