export default {
  "id": "G058",
  "title": "Menghitung benda kecil dengan 個[こ]",
  "heading": "Menghitung benda satuan dengan 個[こ]",
  "definition": "Gabungkan angka dengan 個[こ] untuk menghitung apel, telur, tomat, atau penghapus sebagai unit tersendiri.",
  "indonesianContrast": "三個[さんこ] dapat diterjemahkan sebagai “tiga buah” untuk apel atau “tiga butir” untuk telur. Bendanya menentukan pilihan kata yang alami dalam bahasa Indonesia.",
  "meaning": "Ani memilih apel yang dijual lepas. りんごを menyebut apel sebagai barang yang diminta. Dalam 三個[さんこ], 三[さん] berarti tiga dan 個[こ] menghitung apel sebagai buah yang terpisah.\n\nPenjual memahami bahwa permintaan itu untuk tiga apel dari jenis yang ditunjuk Ani. ください menutup ucapan sebagai permintaan sopan.",
  "visual": {
    "kind": "frame",
    "caption": "Baca pesanan Ani dari barang sampai penutup permintaan.",
    "items": [
      {
        "label": "Barang yang diminta",
        "form": "りんごを",
        "description": "りんごを merujuk pada apel yang dipilih Ani."
      },
      {
        "label": "Jumlah dan pencacah",
        "form": "三個[さんこ]",
        "description": "三個[さんこ] menyatakan tiga apel sebagai unit terpisah."
      },
      {
        "label": "Permintaan sopan",
        "form": "ください。",
        "description": "ください menutup permintaan Ani."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Tentukan apa yang dianggap satu unit. Pada pesanan Ani, unitnya satu apel. Pada stok alat tulis, unitnya satu penghapus.",
      "Jika jumlah belum diketahui, pakai 何個[なんこ] untuk menanyakannya. Jika sudah diketahui, pilih angka yang sesuai dengan barang yang dihitung.",
      "Rangkai angka dan pencacah. 個[こ] lazim untuk benda satuan seperti apel, telur, tomat, dan penghapus. Pertimbangkan bentuk serta jenis bendanya. Pensil memang kecil, tetapi lazim dihitung dengan 本[ほん] dari materi G057."
    ],
    "borderline": {
      "situation": "Di lapak ada telur yang dijual lepas. Ada juga satu pak berisi empat telur. パック berarti pak atau kemasan.",
      "choice": "Jika yang dihitung adalah telur dalam pak, 卵[たまご]が四個[よんこ]あります。 berarti ada empat butir telur. Jika yang dihitung adalah kemasan, jumlahnya satu pak.",
      "reason": "Benda yang dilihat tetap sama. Pilihan satuan menentukan apakah angka itu merujuk pada telur atau pada wadahnya."
    }
  },
  "comparison": {
    "title": "Tiga apel dengan 個[こ] atau 〜つ",
    "leftLabel": "Pencacah 個[こ]",
    "rightLabel": "Pencacah umum 〜つ",
    "rows": [
      {
        "aspect": "Ucapan Ani",
        "left": "りんごを三個[さんこ]ください。",
        "right": "りんごを三[みっ]つください。"
      },
      {
        "aspect": "Arti",
        "left": "Tolong beri saya tiga apel.",
        "right": "Tolong beri saya tiga apel."
      },
      {
        "aspect": "Cara menyatakan jumlah",
        "left": "三個[さんこ] menyebut tiga unit dengan pencacah yang lazim untuk apel.",
        "right": "三[みっ]つ menyebut tiga barang secara umum. りんご memastikan barang yang dimaksud adalah apel."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Di lapak sayur, Hana memilih tomat yang dijual satuan. Ia hanya perlu dua tomat untuk masak dan menyebut jumlahnya kepada penjual.",
      "ja": "トマトを二個[にこ]ください。",
      "translation": "Tolong beri saya dua tomat.",
      "note": "トマトを menyebut barangnya. 二個[にこ] menghitung dua tomat satuan sebelum ください menutup permintaan Hana."
    },
    {
      "kind": "dialogue",
      "context": "Ken (A) membantu menyiapkan alat tulis di kelas. Ia bertanya kepada Yui (B) tentang penghapus. Yui sudah menghitung enam penghapus lepas.",
      "ja": "A: 消[け]しゴムは何個[なんこ]ありますか。\nB: 六個[ろっこ]あります。",
      "translation": "A: Ada berapa penghapus?\nB: Ada enam.",
      "note": "何個[なんこ] meminta jumlah penghapus. Yui menjawab 六個[ろっこ]あります。 Karena penghapus sudah disebut, ia cukup menyampaikan jumlahnya."
    },
    {
      "kind": "reading",
      "context": "Mei menulis catatan untuk dirinya sendiri. Ia sudah menaruh empat telur rebus dalam satu kotak bekal dan berencana makan dua butir.",
      "ja": "卵[たまご]が四個[よんこ]あります。二個[にこ]食[た]べます。",
      "translation": "Ada empat butir telur. Saya akan makan dua butir.",
      "note": "四個[よんこ] menyebut seluruh telur yang ada. 二個[にこ] menyebut jumlah telur yang akan Mei makan. Keduanya menghitung telur di dalam kotak."
    }
  ],
  "production": {
    "prompt": "Di lapak, penjual menjual telur lepas. Kamu ingin membeli dua butir. Tulis satu permintaan sopan dalam bahasa Jepang yang menyebut telur dan menggunakan 個[こ].",
    "given": [
      "卵[たまご] — telur",
      "二[に] — dua"
    ],
    "rubric": [
      "Barang yang diminta adalah dua butir telur lepas.",
      "Frasa jumlah memakai pencacah 個[こ] dengan bacaan にこ.",
      "Frasa jumlah berada setelah barang + を dan sebelum ください.",
      "Tulisan kana diterima untuk kanji yang belum dipelajari."
    ],
    "sample": "卵[たまご]を二個[にこ]ください。",
    "translation": "Tolong beri saya dua butir telur.",
    "note": "卵[たまご]を menyebut telur yang diminta. 二個[にこ] berada sebelum ください dan menyatakan dua butir telur sebagai unit terpisah."
  },
  "questions": [
    {
      "prompt": "Sora meminta tiga penghapus satuan di toko alat tulis. Pilih ucapan sopan yang menggunakan 個[こ] untuk barang dan jumlah itu.",
      "stem": "",
      "options": [
        "消[け]しゴムを二個[にこ]ください。",
        "消[け]しゴムを三個[さんこ]ください。",
        "卵[たまご]を三個[さんこ]ください。",
        "消[け]しゴムを六個[ろっこ]ください。"
      ],
      "answer": 1,
      "feedback": [
        "Barangnya memang penghapus. 二個[にこ] meminta dua, sedangkan Sora membutuhkan tiga.",
        "Tepat. 消[け]しゴム adalah penghapus. 三個[さんこ] menyatakan tiga unit penghapus.",
        "三個[さんこ] sudah tepat untuk tiga. 卵[たまご] berarti telur, sedangkan Sora meminta penghapus.",
        "Ucapan ini memakai 個[こ] untuk penghapus, tetapi 六個[ろっこ] berarti enam."
      ]
    },
    {
      "prompt": "Pada meja penjual ada satu pak berisi empat telur dan ada pula telur lepas. Penjual menunjuk satu pak itu lalu mengatakan kalimat berikut. Apa yang dihitung oleh 四個[よんこ]?",
      "stem": "卵[たまご]が四個[よんこ]あります。",
      "options": [
        "Empat pak telur.",
        "Empat telur lepas di luar pak.",
        "Empat butir telur di dalam pak.",
        "Satu pak yang ditunjuk penjual."
      ],
      "answer": 2,
      "feedback": [
        "卵[たまご] menyebut telur sebagai benda yang dihitung. Jumlah pak yang ditunjuk hanya satu.",
        "四個[よんこ] memang menghitung butir telur. Gerak menunjuk penjual memperjelas bahwa ia membicarakan isi pak.",
        "Tepat. Ada empat butir telur di dalam satu pak yang ditunjuk.",
        "Ada satu pak, tetapi angka dalam 四個[よんこ] adalah empat dan merujuk pada telur di dalamnya."
      ]
    },
    {
      "prompt": "Rin meminta enam apel. Ia keliru membaca frasa jumlahnya sebagai ろくこ. Pilih bacaan kana yang benar untuk enam dengan pencacah unit yang sedang dilatih.",
      "stem": "",
      "options": [
        "ろくこ",
        "ろっご",
        "むっこ",
        "ろっこ"
      ],
      "answer": 3,
      "feedback": [
        "ろく adalah bacaan angka enam sendiri. Saat digabungkan dengan こ, bunyi akhir bagian angka berubah menjadi っ kecil.",
        "っ sudah pada tempatnya. Pencacah tetap berbunyi こ. Tanda tambahan pada ご mengubah bunyinya.",
        "むっ muncul pada pencacah umum むっつ. Untuk enam dengan pencacah ini, bagian sebelum こ berbunyi ろっ.",
        "Tepat. ろっ diikuti こ. Tanda っ kecil membedakan bacaan ini dari ろくこ."
      ]
    },
    {
      "prompt": "Di kios masih ada empat apel dan sepuluh tomat lepas. Nao bertanya tentang stok tomat. Pilih jawaban sopan yang memberi jumlah tomat dengan pencacah 個[こ].",
      "stem": "トマトは何個[なんこ]ありますか。",
      "options": [
        "十個[じゅっこ]あります。",
        "四個[よんこ]あります。",
        "六個[ろっこ]あります。",
        "一個[いっこ]あります。"
      ],
      "answer": 0,
      "feedback": [
        "Tepat. Pertanyaan menyebut tomat. 十個[じゅっこ] adalah sepuluh unit yang tersedia.",
        "四個[よんこ] adalah jumlah apel di kios. Nao menanyakan tomat.",
        "六個[ろっこ] berarti enam. Stok tomat yang diberikan adalah sepuluh.",
        "一個[いっこ] berarti satu. Jumlah tomat lepas di kios adalah sepuluh."
      ]
    }
  ],
  "goal": "Menyebut jumlah benda satuan dengan 個[こ] dan bertanya tentang stok dengan 何個[なんこ].",
  "situation": "Di toko buah, Ani menunjuk apel yang dijual lepas. Penjual sudah tahu jenis apel yang ia pilih. Ani perlu menyebut jumlahnya. Ia ingin membeli tiga apel.",
  "formationPattern": "N + を + jumlah dengan 個[こ] + ください",
  "formation": {
    "steps": [
      {
        "from": "りんご・三[さん]・個[こ]",
        "to": "りんごを三個[さんこ]ください。",
        "note": "Sebut barang dan を, letakkan 三個[さんこ] setelahnya, lalu akhiri dengan ください."
      }
    ],
    "rows": [
      {
        "base": "一[いち]・個[こ]",
        "formed": "一個[いっこ]",
        "note": "Baca いっこ dengan っ kecil."
      },
      {
        "base": "六[ろく]・個[こ]",
        "formed": "六個[ろっこ]",
        "note": "Baca ろっこ dengan っ kecil."
      },
      {
        "base": "十[じゅう]・個[こ]",
        "formed": "十個[じゅっこ]",
        "note": "Bacaan model pelajaran ini adalah じゅっこ."
      }
    ],
    "note": "Pada pola permintaan, frasa jumlah muncul setelah barang + を dan sebelum ください. Pada bentuk stok di atas, 何個[なんこ] dan 四個[よんこ] berada sebelum あります. Penjual cukup menyebut jumlah karena apel sudah jelas dari pertanyaan."
  },
  "mistakes": [
    {
      "wrong": "卵[たまご]をろくこください。",
      "right": "卵[たまご]を六個[ろっこ]ください。",
      "reason": "Telurnya tetap enam butir. Saat angka enam digabungkan dengan 個[こ], baca ろっこ dengan っ kecil sebelum こ.",
      "kind": "form"
    }
  ],
  "summary": [
    "Gunakan angka + 個[こ] untuk benda yang lazim dihitung sebagai unit tersendiri, seperti apel dan telur. Pakai 何個[なんこ] untuk bertanya jumlahnya.",
    "Perhatikan っ kecil pada 一個[いっこ], 六個[ろっこ], dan 十個[じゅっこ]. Pencacahnya tetap berbunyi こ.",
    "Dalam pola permintaan, tempatkan frasa jumlah setelah barang + を dan sebelum ください."
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "りんごを三個[さんこ]ください。",
      "translation": "Tolong beri saya tiga apel."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Gabungkan angka dan 個[こ]",
      "pattern": "N + を + jumlah dengan 個[こ] + ください",
      "rows": [
        {
          "use": "1",
          "ja": "一個[いっこ]",
          "translation": "Satu buah atau satu butir."
        },
        {
          "use": "2",
          "ja": "二個[にこ]",
          "translation": "Dua buah atau dua butir."
        },
        {
          "use": "3",
          "ja": "三個[さんこ]",
          "translation": "Tiga buah atau tiga butir."
        },
        {
          "use": "4",
          "ja": "四個[よんこ]",
          "translation": "Empat buah atau empat butir."
        },
        {
          "use": "6",
          "ja": "六個[ろっこ]",
          "translation": "Enam buah atau enam butir."
        },
        {
          "use": "10",
          "ja": "十個[じゅっこ]",
          "translation": "Sepuluh buah atau sepuluh butir."
        },
        {
          "use": "Menanyakan jumlah",
          "ja": "何個[なんこ]",
          "translation": "Berapa buah atau berapa butir?"
        }
      ],
      "note": "Pada pola permintaan, frasa jumlah muncul setelah barang + を dan sebelum ください. Pada bentuk stok di atas, 何個[なんこ] dan 四個[よんこ] berada sebelum あります. Penjual cukup menyebut jumlah karena apel sudah jelas dari pertanyaan."
    },
    "examples": {
      "heading": "Pesanan, stok, dan jumlah isi",
      "sentence": {
        "label": "Memesan dua tomat",
        "ja": "トマトを二個[にこ]ください。",
        "translation": "Tolong beri saya dua tomat."
      },
      "dialogue": {
        "label": "Stok penghapus di kelas",
        "turns": [
          {
            "ja": "A: 消[け]しゴムは何個[なんこ]ありますか。",
            "translation": "A: Ada berapa penghapus?"
          },
          {
            "ja": "B: 六個[ろっこ]あります。",
            "translation": "B: Ada enam."
          }
        ],
        "note": "何個[なんこ] meminta jumlah penghapus. Yui menjawab 六個[ろっこ]あります。 Karena penghapus sudah disebut, ia cukup menyampaikan jumlahnya."
      },
      "reading": {
        "label": "Catatan telur untuk bekal",
        "ja": "卵[たまご]が四個[よんこ]あります。二個[にこ]食[た]べます。",
        "translation": "Ada empat butir telur. Saya akan makan dua butir."
      }
    },
    "usage": {
      "heading": "Tentukan satuan yang sedang dihitung",
      "steps": [
        "Tentukan apa yang dianggap satu unit. Pada pesanan Ani, unitnya satu apel. Pada stok alat tulis, unitnya satu penghapus.",
        "Jika jumlah belum diketahui, pakai 何個[なんこ] untuk menanyakannya. Jika sudah diketahui, pilih angka yang sesuai dengan barang yang dihitung.",
        "Rangkai angka dan pencacah. 個[こ] lazim untuk benda satuan seperti apel, telur, tomat, dan penghapus. Pertimbangkan bentuk serta jenis bendanya. Pensil memang kecil, tetapi lazim dihitung dengan 本[ほん] dari materi G057."
      ],
      "borderlineTitle": "Empat telur dalam satu pak",
      "borderline": "Di lapak ada telur yang dijual lepas. Ada juga satu pak berisi empat telur. パック berarti pak atau kemasan. Jika yang dihitung adalah telur dalam pak, 卵[たまご]が四個[よんこ]あります。 berarti ada empat butir telur. Jika yang dihitung adalah kemasan, jumlahnya satu pak. Benda yang dilihat tetap sama. Pilihan satuan menentukan apakah angka itu merujuk pada telur atau pada wadahnya."
    },
    "comparison": {
      "heading": "Tiga apel dengan 個[こ] atau 〜つ",
      "leftLabel": "Pencacah 個[こ]",
      "rightLabel": "Pencacah umum 〜つ",
      "rows": [
        {
          "aspect": "Ucapan Ani",
          "left": "りんごを三個[さんこ]ください。",
          "right": "りんごを三[みっ]つください。"
        },
        {
          "aspect": "Arti",
          "left": "Tolong beri saya tiga apel.",
          "right": "Tolong beri saya tiga apel."
        },
        {
          "aspect": "Cara menyatakan jumlah",
          "left": "三個[さんこ] menyebut tiga unit dengan pencacah yang lazim untuk apel.",
          "right": "三[みっ]つ menyebut tiga barang secara umum. りんご memastikan barang yang dimaksud adalah apel."
        }
      ],
      "mistakesHeading": "Pilih pencacah dan periksa bacaannya",
      "mistakes": [
        {
          "wrong": "りんごを三[みっ]つください。",
          "right": "りんごを三個[さんこ]ください。",
          "reason": "Bentuk pertama wajar untuk meminta tiga apel. Saat latihan meminta 個[こ], bentuk kedua menyebut jumlah yang sama dengan pencacah yang sedang dipelajari.",
          "label": "Nyatakan jumlah yang sama dengan 個[こ]",
          "context": "Ani sudah bisa memakai pencacah umum 〜つ. Pada latihan ini ia diminta memakai 個[こ].",
          "kind": "alternative"
        },
        {
          "wrong": "卵[たまご]をろくこください。",
          "right": "卵[たまご]を六個[ろっこ]ください。",
          "reason": "Telurnya tetap enam butir. Saat angka enam digabungkan dengan 個[こ], baca ろっこ dengan っ kecil sebelum こ.",
          "label": "Perbaiki bacaan untuk enam unit",
          "kind": "form"
        }
      ]
    },
    "practice": {
      "heading": "Latihan",
      "intro": "Perhatikan benda yang dihitung, jumlahnya, dan pencacah yang diminta oleh tugas."
    },
    "summary": {
      "heading": "Hitung dan minta barang satuan",
      "points": [
        "Gunakan angka + 個[こ] untuk benda yang lazim dihitung sebagai unit tersendiri, seperti apel dan telur. Pakai 何個[なんこ] untuk bertanya jumlahnya.",
        "Perhatikan っ kecil pada 一個[いっこ], 六個[ろっこ], dan 十個[じゅっこ]. Pencacahnya tetap berbunyi こ.",
        "Dalam pola permintaan, tempatkan frasa jumlah setelah barang + を dan sebelum ください."
      ],
      "production": {
        "heading": "Minta dua butir telur",
        "prompt": "Di lapak, penjual menjual telur lepas. Kamu ingin membeli dua butir. Tulis satu permintaan sopan dalam bahasa Jepang yang menyebut telur dan menggunakan 個[こ]."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "**りんごを** menyebut apel sebagai barang yang diminta. **三個[さんこ]** memberi tahu penjual bahwa Ani meminta tiga buah. **ください** menyampaikan permintaan dengan sopan.",
        "conclusion": "Tiga adalah angkanya. 個[こ] menandai satuannya. Karena barangnya りんご, penjual memahami 三個[さんこ] sebagai tiga apel.",
        "note": {
          "heading": "Perhatikan satu unitnya",
          "body": "Satu unit pada pesanan Ani adalah satu apel lepas. Dalam terjemahan, “tiga apel” dan “tiga buah apel” sama-sama menyampaikan jumlah yang diminta."
        }
      },
      "formation": {
        "intro": "N adalah nama barang. Gabungkan angka dengan 個[こ], lalu tempatkan gabungan itu dalam permintaan. Pada dialog stok di bawah, pembeli menanyakan jumlah apel yang tersedia. Penjual sudah memeriksa stok dan tahu bahwa ada empat apel.",
        "parts": [
          {
            "form": "barang + を",
            "label": "Barang yang diminta"
          },
          {
            "form": "jumlah dengan pencacah",
            "label": "Banyaknya barang"
          },
          {
            "form": "ください",
            "label": "Penutup sopan"
          }
        ],
        "worked": {
          "parts": [
            "りんごを",
            "三個[さんこ]",
            "ください。"
          ],
          "translation": "Tolong beri saya tiga apel."
        },
        "rowsHeading": "Bacaan inti angka dan 個[こ]",
        "typeNote": "Pada bentuk di tabel, pencacah tetap dibaca こ. Pada 一個[いっこ] dan 六個[ろっこ], tanda っ kecil menunjukkan jeda singkat sebelum こ. Pelajaran ini memakai bacaan じゅっこ untuk 十個[じゅっこ]. Pakai 何個[なんこ] jika jumlahnya belum diketahui.",
        "questionHeading": "Tanya dan jawab tentang stok apel",
        "turns": [
          {
            "label": "Pembeli",
            "ja": "A: りんごは何個[なんこ]ありますか。",
            "translation": "A: Ada berapa apel?"
          },
          {
            "label": "Penjual",
            "ja": "B: 四個[よんこ]あります。",
            "translation": "B: Ada empat buah."
          }
        ],
        "noteHeading": "Letak frasa jumlah dalam dua pola"
      },
      "examples": {
        "intro": "Perhatikan apa yang dihitung dan untuk apa jumlahnya disebut.",
        "sentenceContext": "Di lapak sayur, Hana memilih tomat yang dijual satuan. Ia hanya perlu dua tomat untuk masak dan menyebut jumlahnya kepada penjual.",
        "dialogueContext": "Ken (A) membantu menyiapkan alat tulis di kelas. Ia bertanya kepada Yui (B) tentang penghapus. Yui sudah menghitung enam penghapus lepas.",
        "readingContext": "Mei menulis catatan untuk dirinya sendiri. Ia sudah menaruh empat telur rebus dalam satu kotak bekal dan berencana makan dua butir.",
        "sentenceNote": "トマトを menyebut barangnya. 二個[にこ] menghitung dua tomat satuan sebelum ください menutup permintaan Hana.",
        "readingNote": "四個[よんこ] menyebut seluruh telur yang ada. 二個[にこ] menyebut jumlah telur yang akan Mei makan. Keduanya menghitung telur di dalam kotak."
      },
      "usage": {
        "intro": "Tentukan benda dan satu unitnya sebelum menyebutkan jumlah.",
        "titles": [
          "Kenali benda dan satuannya",
          "Pastikan jumlahnya",
          "Pilih pencacah dan bacaan gabungannya"
        ],
        "examplesHeading": "Contoh penggunaan",
        "examples": [
          {
            "label": "Menghitung telur dengan perubahan bunyi",
            "ja": "卵[たまご]を六個[ろっこ]買[か]いました。",
            "translation": "Saya membeli enam butir telur."
          },
          {
            "label": "Menghitung kue kecil",
            "ja": "箱[はこ]の中[なか]にお菓子[かし]が一個[いっこ]あります。",
            "translation": "Di dalam kotak ada satu buah kue."
          }
        ]
      },
      "comparison": {
        "intro": "Ani meminta tiga apel lepas dari jenis yang sama. Penjual memahami kedua ucapan ini. Pencacah yang dipilih tidak mengubah jenis atau jumlah barang."
      },
      "practice": {
        "headings": [
          {
            "questionId": "G058-Q4",
            "heading": "Pesan tiga penghapus"
          },
          {
            "questionId": "G058-Q5",
            "heading": "Hitung telur atau pak?"
          },
          {
            "questionId": "G058-Q6",
            "heading": "Perbaiki bacaan jumlah"
          },
          {
            "questionId": "G058-Q7",
            "heading": "Jawab pertanyaan stok tomat"
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "卵[たまご]",
            "translation": "telur"
          },
          {
            "ja": "二[に]",
            "translation": "dua"
          }
        ],
        "rubric": [
          "Barang yang diminta adalah dua butir telur lepas.",
          "Frasa jumlah memakai pencacah 個[こ] dengan bacaan にこ.",
          "Frasa jumlah berada setelah barang + を dan sebelum ください.",
          "Tulisan kana diterima untuk kanji yang belum dipelajari."
        ],
        "writingHint": "Rangkai angka dan pencacah, lalu letakkan frasa itu sebelum penutup permintaan."
      }
    }
  }
};
