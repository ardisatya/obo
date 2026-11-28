export default {
  "goal": "Menjelaskan bahwa suatu tindakan terjadi sebelum acara tertentu.",
  "summary": [
    "Sebut nama acara sebagai patokan untuk menerangkan kapan tindakan terjadi.",
    "Gunakan Nの前に untuk menyatakan waktu sebelum acara yang disebut dengan kata benda.",
    "Nの前に memakai kata benda; Vる前に memakai kegiatan."
  ],
  "id": "G072",
  "title": "Sebelum acara dengan の前[まえ]に",
  "heading": "Acara sebagai batas waktu",
  "definition": "Sebut tindakan yang berlangsung lebih dulu dengan menempatkan nama acara sebelum の前[まえ]に.",
  "indonesianContrast": "“Sebelum makan” bisa memakai nama kegiatan atau verba. Jepang membedakan 食事[しょくじ]の前[まえ]に dan 食[た]べる前[まえ]に.",
  "meaning": "授業[じゅぎょう]の前[まえ]に berarti sebelum pelajaran dimulai. 授業[じゅぎょう] adalah kata benda sehingga memakai の untuk menghubungkannya dengan 前[まえ]. Tindakan utama dilakukan lebih dahulu daripada acara itu.\n\nJangan menentukan makna 前[まえ] hanya dari terjemahan “depan”. Acara seperti rapat memberi acuan waktu, sedangkan benda atau tempat dapat memberi acuan lokasi dalam pola lain. Dalam pelajaran ini latih waktu sebelum acara dengan kata benda yang jelas.",
  "visual": {
    "kind": "frame",
    "caption": "Pilih acara patokan, lalu sebut tindakan yang dilakukan sebelumnya.",
    "items": [
      {
        "form": "試験[しけん]",
        "label": "Acara patokan",
        "description": "試験[しけん] adalah nama acara yang menjadi patokan waktu."
      },
      {
        "form": "の前[まえ]に",
        "label": "Sebelum acara",
        "description": "の menghubungkan nama acara dengan 前[まえ]に."
      },
      {
        "form": "復習[ふくしゅう]します。",
        "label": "Tindakan yang lebih dulu",
        "description": "Mengulang pelajaran dilakukan sebelum ujian."
      }
    ]
  },
  "decisions": {
    "steps": [
      "Pastikan acuan berupa nama acara atau kegiatan nominal.",
      "Hubungkan nomina dengan の前[まえ]に.",
      "Letakkan tindakan yang lebih dahulu pada klausa utama."
    ],
    "borderline": {
      "situation": "Anda bertemu teman sebelum rapat, bukan di depan sebuah gedung.",
      "choice": "会議[かいぎ]の前[まえ]に会[あ]います。",
      "reason": "会議[かいぎ] adalah acara sehingga konteksnya temporal. Jangan menerjemahkan menjadi lokasi di depan ruang rapat yang tidak disebut."
    }
  },
  "comparison": {
    "title": "Nomina dan verba sebelum 前",
    "leftLabel": "食事[しょくじ]の前[まえ]に",
    "rightLabel": "食[た]べる前[まえ]に",
    "rows": [
      {
        "aspect": "Bentuk patokan",
        "left": "Kata benda kegiatan makan.",
        "right": "Verba bentuk kamus makan."
      },
      {
        "aspect": "Penghubung",
        "left": "Memakai の.",
        "right": "Tidak memakai の setelah verba."
      }
    ]
  },
  "examples": [
    {
      "kind": "sentence",
      "context": "Anda menyiapkan diri sebelum ujian.",
      "ja": "試験[しけん]の前[まえ]に復習[ふくしゅう]します。",
      "translation": "Saya mengulang pelajaran sebelum ujian.",
      "note": "Ujian adalah acara patokan."
    },
    {
      "kind": "dialogue",
      "context": "Dua teman menyepakati waktu bertemu.",
      "ja": "A: いつ会[あ]いますか。\nB: 授業[じゅぎょう]の前[まえ]に会[あ]いましょう。",
      "translation": "A: Bertemu kapan?\nB: Mari bertemu sebelum kelas.",
      "note": "Jawaban memberi waktu, bukan lokasi."
    },
    {
      "kind": "reading",
      "context": "Rangkaian persiapan perjalanan.",
      "ja": "旅行[りょこう]の前[まえ]にホテルを予約[よやく]します。出発[しゅっぱつ]の前[まえ]にパスポートを見[み]ます。",
      "translation": "Sebelum perjalanan saya memesan hotel. Sebelum keberangkatan saya memeriksa paspor.",
      "note": "Dua nomina acara dihubungkan dengan の."
    }
  ],
  "production": {
    "prompt": "Nyatakan mencuci tangan sebelum makan menggunakan nomina 食事[しょくじ].",
    "given": [
      "食事[しょくじ] — kegiatan makan",
      "手[て]を洗[あら]います — mencuci tangan"
    ],
    "rubric": [
      "Saya menghubungkan nomina dengan の.",
      "Cuci tangan dilakukan sebelum makan."
    ],
    "sample": "食事[しょくじ]の前[まえ]に手[て]を洗[あら]います。",
    "translation": "Saya mencuci tangan sebelum makan.",
    "note": "Jika memakai verba 食[た]べる, susunan penghubungnya berbeda."
  },
  "questions": [
    {
      "prompt": "Gunakan nama acara perjalanan untuk menyatakan memesan hotel sebelumnya.",
      "stem": "旅行[りょこう]＿＿前[まえ]にホテルを予約[よやく]します。",
      "options": [
        "を",
        "の",
        "な",
        "が"
      ],
      "answer": 1,
      "feedback": [
        "を bukan penghubung nomina dengan 前[まえ]に.",
        "の menghubungkan acara perjalanan dengan 前[まえ].",
        "な bukan penghubung nomina acara ini.",
        "が tidak membentuk frasa sebelum perjalanan."
      ]
    },
    {
      "prompt": "Apa yang dijelaskan frasa waktu ini?",
      "stem": "会議[かいぎ]の前[まえ]に友達[ともだち]と話[はな]します。",
      "options": [
        "Bercakap di depan gedung yang pasti disebut.",
        "Bercakap setelah rapat selesai.",
        "Bercakap sebelum acara rapat.",
        "Bercakap selama rapat wajib."
      ],
      "answer": 2,
      "feedback": [
        "Tidak ada gedung dalam kalimat.",
        "前[まえ]に berarti sebelum, bukan setelah.",
        "Nomina acara 会議[かいぎ] memberikan patokan temporal.",
        "Kalimat tidak mengatakan berlangsung selama rapat."
      ]
    },
    {
      "prompt": "Perbaiki penghubung nomina kelas.",
      "stem": "授業[じゅぎょう]な前[まえ]に会[あ]います。",
      "options": [
        "授業[じゅぎょう]ます前[まえ]に会[あ]います。",
        "授業[じゅぎょう]だ前[まえ]に会[あ]います。",
        "授業[じゅぎょう]に前[まえ]に会[あ]います。",
        "授業[じゅぎょう]の前[まえ]に会[あ]います。"
      ],
      "answer": 3,
      "feedback": [
        "ます tidak melekat pada nomina 授業[じゅぎょう].",
        "だ menutup predikat nomina. Pakai penghubung nomina sebelum kata waktu 前[まえ].",
        "に bukan penghubung nomina dan 前[まえ].",
        "の sesuai untuk nama acara sebelum 前[まえ]に."
      ]
    },
    {
      "prompt": "Pilih pasangan frasa nomina dan verba yang mengikuti pola dasar.",
      "stem": "",
      "options": [
        "食事[しょくじ]の前[まえ]に／食[た]べる前[まえ]に",
        "食事[しょくじ]な前[まえ]に／食[た]べます前[まえ]に",
        "食事[しょくじ]に前[まえ]に／食[た]べるの前[まえ]に",
        "食事[しょくじ]ます前[まえ]に／食[た]べた前[まえ]に"
      ],
      "answer": 0,
      "feedback": [
        "Nomina memakai の dan verba kamus langsung diikuti 前[まえ]に.",
        "な pada nomina dan ます sebelum 前[まえ] tidak sesuai.",
        "に pada nomina dan の setelah verba sama-sama tidak sesuai pola ini.",
        "ます tidak mengikuti nomina dan bentuk た tidak mengisi pola sebelum."
      ]
    }
  ],
  "meaningPage": {
    "layout": "sentence-patterns",
    "example": {
      "ja": "試験[しけん]の前[まえ]に復習[ふくしゅう]します。",
      "translation": "Saya mengulang pelajaran sebelum ujian."
    }
  },
  "sentencePages": {
    "formation": {
      "heading": "Hubungkan nama acara dengan の前[まえ]に.",
      "pattern": "N acara + の前[まえ]に + tindakan",
      "rows": [
        {
          "use": "Sebelum kelas",
          "ja": "授業[じゅぎょう]の前[まえ]に会[あ]います。",
          "translation": "Saya akan bertemu sebelum kelas."
        },
        {
          "use": "Sebelum perjalanan",
          "ja": "旅行[りょこう]の前[まえ]にホテルを予約[よやく]します。",
          "translation": "Sebelum perjalanan saya memesan hotel."
        },
        {
          "use": "Sebelum berangkat",
          "ja": "出発[しゅっぱつ]の前[まえ]にパスポートを見[み]ます。",
          "translation": "Sebelum keberangkatan saya memeriksa paspor."
        }
      ],
      "note": "Frasa waktu di awal menyebut acara patokan. Tindakan utama di akhir kalimat terjadi lebih dahulu."
    },
    "examples": {
      "heading": "Gunakan pola ini untuk rencana dan persiapan.",
      "sentence": {
        "label": "Menyiapkan bahan rapat",
        "ja": "会議[かいぎ]の前[まえ]に資料[しりょう]を確認[かくにん]します。",
        "translation": "Saya memeriksa bahan sebelum rapat."
      },
      "dialogue": {
        "label": "Janji sebelum kelas",
        "turns": [
          {
            "ja": "A: いつ会[あ]いますか。",
            "translation": "Bertemu kapan?"
          },
          {
            "ja": "B: 授業[じゅぎょう]の前[まえ]に会[あ]いましょう。",
            "translation": "Mari bertemu sebelum kelas."
          }
        ],
        "note": "いつ meminta waktu. 授業[じゅぎょう]の前[まえ]に menjawabnya dengan menyebut kelas sebagai patokan."
      },
      "reading": {
        "label": "Persiapan perjalanan",
        "ja": "旅行[りょこう]の前[まえ]にホテルを予約[よやく]します。出発[しゅっぱつ]の前[まえ]にパスポートを見[み]ます。",
        "translation": "Sebelum perjalanan saya memesan hotel. Sebelum keberangkatan saya memeriksa paspor."
      }
    },
    "usage": {
      "heading": "Urutkan tindakan dan acara.",
      "steps": [
        "Tentukan nama acara yang menjadi patokan, misalnya 試験[しけん] untuk ujian.",
        "Tambahkan の前[まえ]に tepat setelah nama acara.",
        "Lanjutkan dengan tindakan yang terjadi sebelum acara itu."
      ],
      "borderlineTitle": "Bertemu menjelang rapat.",
      "borderline": "Dalam 会議[かいぎ]の前[まえ]に会[あ]います。, rapat menjadi patokan kapan kalian bertemu. Lokasi pertemuan dapat disebut terpisah."
    },
    "comparison": {
      "heading": "Nama kegiatan atau kata kerja?",
      "leftLabel": "食事[しょくじ]の前[まえ]に",
      "rightLabel": "食[た]べる前[まえ]に",
      "rows": [
        {
          "aspect": "Bentuk sebelum 前[まえ]",
          "left": "食事[しょくじ] adalah nomina yang berarti makan atau waktu makan.",
          "right": "食[た]べる adalah verba bentuk kamus yang berarti makan."
        },
        {
          "aspect": "Penghubung",
          "left": "Gunakan の setelah nomina.",
          "right": "Letakkan 前[まえ]に langsung setelah verba bentuk kamus."
        }
      ],
      "mistakesHeading": "Perbaiki penghubung nomina.",
      "mistakes": [
        {
          "kind": "form",
          "wrong": "授業[じゅぎょう]な前[まえ]に会[あ]います。",
          "right": "授業[じゅぎょう]の前[まえ]に会[あ]います。",
          "reason": "授業[じゅぎょう] adalah nama acara. Gunakan の untuk menyambungkannya dengan 前[まえ]に."
        }
      ]
    },
    "practice": {
      "heading": "Cek pemahamanmu.",
      "intro": "Cari acara patokan dan tentukan bentuk penghubung yang sesuai."
    },
    "summary": {
      "heading": "Yang perlu diingat.",
      "points": [
        "Nama acara memberi patokan waktu.",
        "Gabungkan nama acara dengan の前[まえ]に.",
        "Tindakan utama berlangsung sebelum acara yang disebut."
      ],
      "production": {
        "heading": "Tulis satu kebiasaan sebelum makan.",
        "prompt": "Tulis satu kalimat sopan untuk mengatakan bahwa kamu mencuci tangan sebelum makan. Gunakan nama kegiatan makan yang diberikan."
      }
    },
    "tutor": {
      "meaning": {
        "explanation": "Ujian menjadi patokan waktu. Frasa 試験[しけん]の前[まえ]に menjelaskan kapan kamu mengulang pelajaran.",
        "conclusion": "Dalam contoh, ujian disebut lebih dahulu dalam kalimat. Dalam kejadian sebenarnya, mengulang pelajaran dilakukan lebih dahulu.",
        "note": {
          "heading": "Cari kata yang menamai acara.",
          "body": "Pada 試験[しけん]の前[まえ]に, の menghubungkan nama ujian dengan 前[まえ]に."
        }
      },
      "formation": {
        "intro": "Mulai dari nama acara, tambahkan の前[まえ]に, lalu sebut tindakan yang ingin kamu ceritakan.",
        "parts": [
          {
            "form": "N",
            "label": "Nama acara"
          },
          {
            "form": "の前[まえ]に",
            "label": "Penanda waktu sebelum acara"
          },
          {
            "form": "V",
            "label": "Tindakan utama"
          }
        ],
        "worked": {
          "parts": [
            "試験[しけん]",
            "の前[まえ]に",
            "復習[ふくしゅう]します。"
          ],
          "translation": "Saya mengulang pelajaran sebelum ujian."
        },
        "rowsHeading": "Ganti acara patokannya.",
        "typeNote": "Pilih nama acara yang memberi patokan jelas, seperti kelas, perjalanan, atau keberangkatan.",
        "questionHeading": "Tentukan waktu bertemu.",
        "turns": [
          {
            "label": "A",
            "ja": "いつ会[あ]いますか。",
            "translation": "Bertemu kapan?"
          },
          {
            "label": "B",
            "ja": "授業[じゅぎょう]の前[まえ]に会[あ]いましょう。",
            "translation": "Mari bertemu sebelum kelas."
          }
        ],
        "noteHeading": "Periksa urutan kejadiannya."
      },
      "examples": {
        "intro": "Perhatikan nama acara yang menunjukkan kapan tindakan berlangsung.",
        "sentenceContext": "Rapat tim akan dimulai sebentar lagi. Kamu memberi tahu rekan apa yang kamu lakukan lebih dulu.",
        "sentenceNote": "会議[かいぎ]の前[まえ]に menempatkan pemeriksaan bahan sebelum rapat dimulai.",
        "dialogueContext": "Dua teman menyepakati waktu bertemu.",
        "readingContext": "Kamu membuat daftar persiapan untuk perjalanan.",
        "readingNote": "旅行[りょこう] dan 出発[しゅっぱつ] menjadi patokan bagi dua tindakan berbeda."
      },
      "usage": {
        "intro": "Mulai dengan menentukan tindakan mana yang berlangsung lebih dahulu.",
        "titles": [
          "Pilih nama acara.",
          "Bentuk frasa waktunya.",
          "Sebut tindakan sebelumnya."
        ],
        "examplesHeading": "Acuan waktu untuk tindakan yang sama.",
        "examples": [
          {
            "label": "Menjelang kelas",
            "ja": "授業[じゅぎょう]の前[まえ]に会[あ]います。",
            "translation": "Saya akan bertemu sebelum kelas."
          },
          {
            "label": "Menjelang rapat",
            "ja": "会議[かいぎ]の前[まえ]に会[あ]います。",
            "translation": "Saya akan bertemu sebelum rapat."
          }
        ]
      },
      "comparison": {
        "intro": "Keduanya bisa berarti sebelum makan. Bentuk sebelum 前[まえ]に menentukan perlu tidaknya の.",
        "closingHeading": "Temukan perbedaan penghubungnya.",
        "closing": "Nomina memakai の. Verba bentuk kamus langsung diikuti 前[まえ]に.",
        "closingExamples": [
          {
            "ja": "会議[かいぎ]の前[まえ]に",
            "translation": "sebelum rapat"
          },
          {
            "ja": "寝[ね]る前[まえ]に",
            "translation": "sebelum tidur"
          }
        ]
      },
      "practice": {
        "headings": [
          {
            "questionId": "G072-Q4",
            "heading": "Pesan hotel sebelum perjalanan."
          },
          {
            "questionId": "G072-Q5",
            "heading": "Kapan percakapannya berlangsung?"
          },
          {
            "questionId": "G072-Q6",
            "heading": "Perbaiki penghubung nama acara."
          },
          {
            "questionId": "G072-Q7",
            "heading": "Bandingkan bentuk nomina dan verba."
          }
        ]
      },
      "summary": {
        "given": [
          {
            "ja": "食事[しょくじ]",
            "translation": "kegiatan makan"
          },
          {
            "ja": "手[て]を洗[あら]います",
            "translation": "mencuci tangan"
          }
        ],
        "rubric": [
          "Gunakan nama kegiatan makan sebagai patokan.",
          "Hubungkan nomina dengan の前[まえ]に.",
          "Sebut mencuci tangan sebagai tindakan yang terjadi lebih dulu."
        ],
        "writingHint": "Tulis satu kalimatmu di sini…"
      }
    }
  }
};
