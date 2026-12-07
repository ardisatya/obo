// JLPT N5 Unit 2 — Benda dan kepemilikan (Objects & Possession)
// Single-source bilingual authored module (40 items: V041–V080).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V041',
    meaning: ['ini (benda dekat pembicara)', 'this (thing near the speaker)'],
    usage: [
      'Kata ganti penunjuk benda yang dekat dengan pembicara. Berdiri sendiri sebagai subjek atau objek dan tidak boleh langsung diikuti kata benda tanpa の.',
      'Demonstrative pronoun for an object close to the speaker. Stands alone as a noun and cannot directly precede another noun without の.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'これは何[なん]ですか', translation: ['apa ini?', 'what is this?'] },
        { ja: 'これをください', translation: ['saya mau beli yang ini', 'please give me this one'] },
      ],
      trap: {
        wrong: ['これ本[ほん]です', 'これ本[ほん]です'],
        right: ['これは本[ほん]です / この本[ほん]', 'これは本[ほん]です / この本[ほん]'],
        note: [
          'これ berdiri sendiri; jika langsung diikuti kata benda, wajib pakai この.',
          'これ stands alone; when directly modifying a noun, use この instead.',
        ],
      },
      nuance: [
        {
          compareTerm: 'この',
          diff: [
            'これ = "ini" (berdiri sendiri), sedangkan この + KB = "KB ini" (wajib diikuti kata benda).',
            'これ means "this one" on its own, whereas この + noun means "this (noun)".',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di kelas', 'In class'],
        ja: 'これは私[わたし]の日本語[にほんご]の本[ほん]です。',
        translation: ['Ini buku bahasa Jepang saya.', 'This is my Japanese book.'],
      },
      {
        context: ['Di toko roti', 'At a bakery'],
        ja: 'すみません、これを二[ふた]つください。',
        translation: ['Permisi, saya pesan dua buah yang ini.', 'Excuse me, I will take two of these, please.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih fungsi yang tepat untuk kata これ.', 'Choose the correct function of これ.'],
        'これ',
        [
          ['menunjuk benda dekat pembicara (berdiri sendiri)', 'points to an object near the speaker (standalone)'],
          ['menunjuk tempat yang jauh dari keduanya', 'points to a place far from both speakers'],
          ['wajib langsung diikuti kata benda di belakangnya', 'must be immediately followed by a noun'],
          ['menanyakan nama pemilik suatu benda', 'asks who owns an object'],
        ],
        0,
        [
          ['Benar! これ berdiri sendiri untuk benda dekat pembicara.', 'Correct! これ stands alone for a thing close to the speaker.'],
          ['Tempat jauh memakai あそこ.', 'A distant place uses あそこ.'],
          ['Yang wajib diikuti kata benda adalah この.', 'この is the form that must precede a noun.'],
          ['Menanyakan pemilik memakai 誰の.', 'Asking ownership uses 誰の.'],
        ]
      ),
      bilingualQ(
        ['Anda memegang cangkir di tangan dan bertanya isinya kepada teman. Pilih kalimat yang tepat.', 'You hold a mug in your hand and ask your friend what is inside. Choose the right sentence.'],
        '（　）はコーヒーですか。',
        ['これ', 'この', 'ここ', 'どこ'],
        0,
        [
          ['Benar! Sebelum partikel は untuk benda di tangan sendiri, gunakan これ.', 'Correct! Before は for an object in your own hand, use これ.'],
          ['この tidak bisa berdiri sendiri sebelum は.', 'この cannot stand alone before は.'],
          ['ここ menunjuk tempat, bukan benda.', 'ここ refers to a place, not an object.'],
          ['どこ berarti "di mana".', 'どこ means "where".'],
        ]
      ),
    ],
  },
  {
    id: 'V042',
    meaning: ['itu (benda dekat lawan bicara)', 'that (thing near the listener)'],
    usage: [
      'Menunjuk benda yang berada dekat lawan bicara atau baru saja disebutkan lawan bicara. Berdiri sendiri sebagai kata benda.',
      'Points to an object near the listener or something the listener just mentioned. Stands alone as a pronoun.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'それは何[なん]ですか', translation: ['apa itu (di dekatmu)?', 'what is that (by you)?'] },
        { ja: 'それを取[と]ってください', translation: ['tolong ambilkan itu', 'please pass me that'] },
      ],
      nuance: [
        {
          compareTerm: 'あれ',
          diff: [
            'それ dekat dengan lawan bicara, sedangkan あれ jauh dari pembicara maupun lawan bicara.',
            'それ is close to the listener, while あれ is far from both speaker and listener.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Bertanya pada teman', 'Asking a friend'],
        ja: 'それは誰[だれ]のノートですか。',
        translation: ['Itu buku catatan milik siapa?', 'Whose notebook is that?'],
      },
      {
        context: ['Di meja belajar', 'At a study desk'],
        ja: 'すみません、それを少[すこ]し見[み]せてください。',
        translation: ['Permisi, tolong perlihatkan benda itu sebentar.', 'Excuse me, please let me take a quick look at that.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan kata それ paling tepat digunakan?', 'When is それ the right choice?'],
        'それ',
        [
          ['untuk benda di dekat lawan bicara', 'for an object near the listener'],
          ['untuk benda di tangan pembicara sendiri', 'for an object in the speaker’s own hand'],
          ['untuk gedung yang jauh di seberang jalan', 'for a building far across the street'],
          ['untuk menanyakan pilihan dari tiga benda', 'for asking which one out of three items'],
        ],
        0,
        [
          ['Benar! Seri そ- menunjuk area dekat lawan bicara.', 'Correct! The そ- series points to the listener’s area.'],
          ['Benda di tangan sendiri memakai これ.', 'An object in your own hand uses これ.'],
          ['Objek jauh dari keduanya memakai あれ.', 'An object far from both uses あれ.'],
          ['Menanyakan "yang mana" memakai どれ.', 'Asking "which one" uses どれ.'],
        ]
      ),
      bilingualQ(
        ['Teman Anda memegang kamus baru di tangannya. Pilih kata untuk mengomentarinya.', 'Your friend is holding a new dictionary. Choose the right word to comment on it.'],
        '（　）は新[あたら]しい辞書[じしょ]ですか。',
        ['それ', 'その', 'そこ', 'どれ'],
        0,
        [
          ['Benar! Benda di tangan lawan bicara + は memakai それ.', 'Correct! An item in the listener’s hand before は uses それ.'],
          ['その harus langsung diikuti kata benda.', 'その must directly precede a noun.'],
          ['そこ menunjuk lokasi, bukan kamus.', 'そこ points to a place, not a dictionary.'],
          ['どれ adalah kata tanya "yang mana".', 'どれ is the question word "which one".'],
        ]
      ),
    ],
  },
  {
    id: 'V043',
    meaning: ['itu di sana (jauh dari keduanya)', 'that over there (far from both)'],
    usage: [
      'Menunjuk benda atau bangunan yang letaknya jauh dari pembicara maupun lawan bicara, tetapi sama-sama terlihat oleh keduanya.',
      'Points to an object or building far from both speaker and listener, visible to both.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'あれは何[なん]ですか', translation: ['apa benda di sana itu?', 'what is that over there?'] },
        { ja: 'あれを見[み]てください', translation: ['tolong lihat yang di sana itu', 'please look at that over there'] },
      ],
    },
    examples: [
      {
        context: ['Jalan-jalan di kampus', 'Walking on campus'],
        ja: 'あれは大学[だいがく]の図書館[としょかん]です。',
        translation: ['Yang di sana itu perpustakaan universitas.', 'That building over there is the university library.'],
      },
      {
        context: ['Di taman', 'At the park'],
        ja: 'あれは先生[せんせい]の傘[かさ]じゃありませんか。',
        translation: ['Bukankah yang di sana itu payung guru?', 'Isn’t that over there the teacher’s umbrella?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk あれ.', 'Choose the correct meaning of あれ.'],
        'あれ',
        [
          ['itu di sana (benda jauh dari pembicara dan lawan bicara)', 'that over there (far from both speaker and listener)'],
          ['ini (benda yang sedang saya pegang)', 'this (in my own hand)'],
          ['di sana (lokasi jauh)', 'over there (a distant location)'],
          ['yang mana (pertanyaan)', 'which one (question)'],
        ],
        0,
        [
          ['Benar! あれ menunjuk benda yang jauh dari keduanya.', 'Correct! あれ points to an object far from both speakers.'],
          ['Benda di tangan sendiri memakai これ.', 'An object in your hand uses これ.'],
          ['Lokasi jauh memakai あそこ.', 'A distant location uses あそこ.'],
          ['Pertanyaan "yang mana" memakai どれ.', 'The question "which one" is どれ.'],
        ]
      ),
      bilingualQ(
        ['Anda dan teman melihat menara tinggi jauh di seberang sungai. Lengkapi pertanyaannya.', 'You and a friend spot a tall tower far across the river. Complete the question.'],
        '（　）は東京[とうきょう]タワーですか。',
        ['あれ', 'これ', 'あの', 'あそこ'],
        0,
        [
          ['Benar! Objek jauh di seberang sungai sebelum は memakai あれ.', 'Correct! A distant landmark before は uses あれ.'],
          ['これ hanya untuk benda dekat pembicara.', 'これ is only for things near the speaker.'],
          ['あの tidak bisa berdiri sendiri sebelum は.', 'あの cannot stand alone before は.'],
          ['あそこ menunjuk lokasi, bukan objek menara.', 'あそこ points to a place rather than the tower itself.'],
        ]
      ),
    ],
  },
  {
    id: 'V044',
    meaning: ['ini (+ kata benda)', 'this (+ noun)'],
    usage: [
      'Kata penunjuk yang wajib langsung diikuti kata benda untuk menunjuk benda/orang/tempat yang dekat dengan pembicara.',
      'Prenominal demonstrative that must be followed immediately by a noun to point to something near the speaker.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'この本[ほん]', translation: ['buku ini', 'this book'] },
        { ja: 'この教室[きょうしつ]', translation: ['ruang kelas ini', 'this classroom'] },
      ],
      trap: {
        wrong: ['このは私[わたし]の傘[かさ]です', 'このは私[わたし]の傘[かさ]です'],
        right: ['この傘[かさ]は私[わたし]のです', 'この傘[かさ]は私[わたし]のです'],
        note: [
          'この tidak pernah bisa langsung diikuti partikel は/が/を; selalu sertakan kata benda tepat setelahnya.',
          'この can never go directly before は/が/を; always place a noun immediately after it.',
        ],
      },
    },
    examples: [
      {
        context: ['Meminjam alat tulis', 'Borrowing stationery'],
        ja: 'このペンはとても書[か]きやすいです。',
        translation: ['Pena ini sangat nyaman dipakai menulis.', 'This pen is very easy to write with.'],
      },
      {
        context: ['Di lobi sekolah', 'In the school lobby'],
        ja: 'この地図[ちず]をコピーしてもいいですか。',
        translation: ['Bolehkah saya memfotokopi peta ini?', 'May I photocopy this map?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Aturan mana yang benar tentang この?', 'Which grammar rule is true for この?'],
        'この',
        [
          ['selalu langsung diikuti kata benda', 'must always be followed directly by a noun'],
          ['selalu diikuti partikel は', 'is always followed by the particle は'],
          ['hanya dipakai untuk benda yang jauh', 'is only used for faraway objects'],
          ['dipakai untuk bertanya "yang mana"', 'is used to ask "which one"'],
        ],
        0,
        [
          ['Benar! Pola wajibnya adalah この + kata benda.', 'Correct! The required pattern is この + noun.'],
          ['Sebelum は harus memakai これ, bukan この.', 'Before は you must use これ, not この.'],
          ['Benda jauh memakai あの.', 'Distant objects use あの.'],
          ['Pertanyaan + kata benda memakai どの.', 'Question + noun uses どの.'],
        ]
      ),
      bilingualQ(
        ['Anda mengetuk tas di pangkuan sendiri sambil berkata tas itu milik Anda.', 'You tap the bag on your lap and say it belongs to you.'],
        '（　）かばんは私[わたし]のです。',
        ['この', 'これ', 'ここ', 'どの'],
        0,
        [
          ['Benar! Karena langsung diikuti kata benda かばん, gunakan この.', 'Correct! Because the noun かばん follows directly, use この.'],
          ['これ tidak boleh menempel langsung di depan かばん.', 'これ cannot sit directly in front of かばん.'],
          ['ここ berarti "di sini".', 'ここ means "here".'],
          ['どの adalah kata tanya.', 'どの is a question word.'],
        ]
      ),
    ],
  },
  {
    id: 'V045',
    meaning: ['itu (+ kata benda; dekat lawan bicara)', 'that (+ noun; near listener)'],
    usage: [
      'Kata penunjuk yang wajib diikuti kata benda untuk menunjuk sesuatu yang dekat dengan lawan bicara atau sedang dibicarakan.',
      'Must be followed directly by a noun to point to something near the listener or just mentioned in conversation.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'その辞書[じしょ]', translation: ['kamus itu (di dekatmu)', 'that dictionary (near you)'] },
        { ja: 'その写真[しゃしん]', translation: ['foto itu', 'that photo'] },
      ],
    },
    examples: [
      {
        context: ['Di meja teman', 'At a friend’s desk'],
        ja: 'その消[け]しゴムを少[すこ]し借[か]りてもいいですか。',
        translation: ['Bolehkah saya meminjam penghapus itu sebentar?', 'May I borrow that eraser for a moment?'],
      },
      {
        context: ['Melihat album', 'Looking at an album'],
        ja: 'その写真[しゃしん]はどこで撮[と]りましたか。',
        translation: ['Di mana Anda mengambil foto itu?', 'Where did you take that photo?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan frasa yang benar dengan その.', 'Choose the grammatically correct phrase using その.'],
        'その',
        [
          ['そのノート (buku catatan itu)', 'そのノート (that notebook)'],
          ['そのはノートです', 'そのはノートです'],
          ['そのをください', 'そのをください'],
          ['そのにいます', 'そのにいます'],
        ],
        0,
        [
          ['Benar! その harus langsung mendampingi kata benda seperti ノート.', 'Correct! その must directly modify a noun like ノート.'],
          ['Sebelum は harus memakai それ.', 'Before は you need それ.'],
          ['Sebelum を harus memakai それ.', 'Before を you need それ.'],
          ['Sebelum に untuk tempat harus memakai そこ.', 'Before に for a place you need そこ.'],
        ]
      ),
      bilingualQ(
        ['Rekan kerja memegang sebuah buku pelajaran di mejanya. Lengkapi kalimat permintaan Anda.', 'A coworker holds a textbook at their desk. Complete your request.'],
        'すみません、（　）教科書[きょうかしょ]を見[み]せてください。',
        ['その', 'それ', 'そこ', 'どれ'],
        0,
        [
          ['Benar! Langsung di depan kata benda 教科書 untuk benda dekat lawan bicara memakai その.', 'Correct! Directly before 教科書 for an item near the listener, use その.'],
          ['それ tidak bisa langsung diikuti 教科書.', 'それ cannot directly precede 教科書.'],
          ['そこ menunjuk lokasi.', 'そこ indicates a place.'],
          ['どれ adalah kata tanya tanpa kata benda.', 'どれ is a standalone question word.'],
        ]
      ),
    ],
  },
  {
    id: 'V046',
    meaning: ['itu di sana (+ kata benda)', 'that over there (+ noun)'],
    usage: [
      'Wajib diikuti kata benda untuk menunjuk benda, tempat, atau orang yang jauh dari pembicara dan lawan bicara.',
      'Must be followed directly by a noun to point to an object, place, or person far from both speaker and listener.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'あの入口[いりぐち]', translation: ['pintu masuk di sana itu', 'that entrance over there'] },
        { ja: 'あの時計[とけい]', translation: ['jam di sana itu', 'that clock over there'] },
      ],
    },
    examples: [
      {
        context: ['Di aula', 'In a hall'],
        ja: 'あの時計[とけい]は五分[ごふん]進[すす]んでいます。',
        translation: ['Jam dinding di sana itu lebih cepat lima menit.', 'That clock over there is five minutes fast.'],
      },
      {
        context: ['Mencari ruangan', 'Finding a room'],
        ja: 'あのドアの向[む]こうが教室[きょうしつ]です。',
        translation: ['Di balik pintu di sana itu adalah ruang kelas.', 'Beyond that door over there is the classroom.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti frasa あの窓[まど].', 'Choose the meaning of あの窓[まど].'],
        'あの窓[まど]',
        [
          ['jendela di sana itu', 'that window over there'],
          ['jendela di sebelah saya ini', 'this window next to me'],
          ['jendela yang mana', 'which window'],
          ['di dekat jendela', 'near the window'],
        ],
        0,
        [
          ['Benar! あの menunjuk benda yang jauh dari kedua pembicara.', 'Correct! あの points to an item far from both speakers.'],
          ['Dekat pembicara memakai この窓.', 'Near the speaker uses この窓.'],
          ['Pertanyaan "yang mana" memakai どの窓.', 'Asking "which window" uses どの窓.'],
          ['"Di dekat" dinyatakan dengan そば / 近く.', '"Near" is expressed with そば or 近く.'],
        ]
      ),
      bilingualQ(
        ['Anda menunjuk meja kosong di ujung ruangan yang jauh dari Anda berdua.', 'You point to an empty desk at the far end of the room away from both of you.'],
        '（　）机[つくえ]を使[つか]ってもいいですか。',
        ['あの', 'あれ', 'あそこ', 'この'],
        0,
        [
          ['Benar! あの + 机 menunjuk meja jauh dari keduanya.', 'Correct! あの + 机 refers to the desk far from both of you.'],
          ['あれ tidak boleh diikuti 机 langsung.', 'あれ cannot directly precede 机.'],
          ['あそこ adalah kata penunjuk tempat.', 'あそこ is a place demonstrative.'],
          ['この untuk benda yang dekat dengan pembicara.', 'この is for something close to the speaker.'],
        ]
      ),
    ],
  },
  {
    id: 'V047',
    meaning: ['yang mana (benda; dari 3 atau lebih)', 'which one (out of 3 or more)'],
    usage: [
      'Kata tanya berdiri sendiri untuk memilih satu benda dari tiga pilihan atau lebih. Jika pilihannya hanya dua, bahasa Jepang biasanya memakai どちら.',
      'Standalone question pronoun for choosing one item from three or more options. For two options, どちら is preferred.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'どれがいいですか', translation: ['yang mana yang bagus/Anda mau?', 'which one would you like?'] },
        { ja: 'どれが先生[せんせい]の傘[かさ]ですか', translation: ['yang mana payung guru?', 'which one is the teacher’s umbrella?'] },
      ],
      trap: {
        wrong: ['どれはあなたのですか', 'どれはあなたのですか'],
        right: ['どれがあなたのですか', 'どれがあなたのですか'],
        note: [
          'Kata tanya seperti どれ・誰・何 saat menjadi subjek wajib memakai partikel が, bukan は.',
          'Question words like どれ, 誰, and 何 take が (never は) when acting as the sentence subject.',
        ],
      },
      nuance: [
        {
          compareTerm: 'どの',
          diff: [
            'どれ berdiri sendiri ("yang mana?"), sedangkan どの wajib diikuti kata benda ("buku yang mana?").',
            'どれ stands alone ("which one?"), whereas どの must precede a noun ("which book?").',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di rak payung', 'At the umbrella stand'],
        ja: '山田[やまだ]さんの傘[かさ]はどれですか。',
        translation: ['Payung milik Yamada yang mana?', 'Which one is Yamada’s umbrella?'],
      },
      {
        context: ['Memilih oleh-oleh', 'Choosing a souvenir'],
        ja: 'この中[なか]でどれが一番[いちばん]人気[にんき]ですか。',
        translation: ['Di antara semua ini, yang mana paling populer?', 'Among these, which one is the most popular?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata tanya どれ.', 'Choose the meaning of どれ.'],
        'どれ',
        [
          ['yang mana (berdiri sendiri, 3+ pilihan)', 'which one (standalone, 3+ options)'],
          ['di mana (tempat)', 'where (location)'],
          ['milik siapa', 'whose'],
          ['kapan (waktu)', 'when (time)'],
        ],
        0,
        [
          ['Benar! どれ menanyakan pilihan benda dari tiga atau lebih.', 'Correct! どれ asks which item out of three or more.'],
          ['"Di mana" adalah どこ.', '"Where" is どこ.'],
          ['"Milik siapa" adalah 誰の.', '"Whose" is 誰の.'],
          ['"Kapan" adalah いつ.', '"When" is いつ.'],
        ]
      ),
      bilingualQ(
        ['Ada lima kunci di meja resepsionis. Anda menanyakan kunci kamar Anda.', 'There are five keys on the reception desk. Ask which one is your room key.'],
        '私[わたし]の部屋[へや]の鍵[かぎ]は（　）ですか。',
        ['どれ', 'どの', 'どこ', '誰[だれ]'],
        0,
        [
          ['Benar! Berdiri sendiri di depan ですか memakai どれ.', 'Correct! Standing alone before ですか takes どれ.'],
          ['どの harus langsung diikuti kata benda.', 'どの must be followed by a noun.'],
          ['どこ menanyakan tempat.', 'どこ asks about a place.'],
          ['誰 menanyakan orang.', '誰 asks about a person.'],
        ]
      ),
    ],
  },
  {
    id: 'V048',
    meaning: ['yang mana (+ kata benda)', 'which (+ noun)'],
    usage: [
      'Kata tanya yang wajib diikuti kata benda untuk menanyakan satu pilihan spesifik dari tiga atau lebih.',
      'Question demonstrative that must precede a noun to ask which specific item out of three or more.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'どの本[ほん]', translation: ['buku yang mana', 'which book'] },
        { ja: 'どの教室[きょうしつ]', translation: ['ruang kelas yang mana', 'which classroom'] },
      ],
    },
    examples: [
      {
        context: ['Di toko buku', 'At a bookstore'],
        ja: 'どの辞書[じしょ]が一番[いちばん]使[つか]いやすいですか。',
        translation: ['Kamus yang mana yang paling mudah dipakai?', 'Which dictionary is the easiest to use?'],
      },
      {
        context: ['Hari pertama kuliah', 'First day of class'],
        ja: '日本語[にほんご]の授業[じゅぎょう]はどの教室[きょうしつ]ですか。',
        translation: ['Kelas bahasa Jepang ada di ruang kelas yang mana?', 'Which classroom is the Japanese class in?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih frasa tanya yang benar untuk "kursi yang mana".', 'Choose the correct question phrase for "which chair".'],
        'yang mana + 椅子[いす]',
        ['どの椅子[いす]', 'どれ椅子[いす]', 'どこ椅子[いす]', '何[なん]椅子[いす]'],
        0,
        [
          ['Benar! どの + kata benda membentuk "KB yang mana".', 'Correct! どの + noun forms "which (noun)".'],
          ['どれ tidak boleh langsung diikuti kata benda.', 'どれ cannot directly precede a noun.'],
          ['どこ menanyakan lokasi.', 'どこ asks for a location.'],
          ['何 bukan penunjuk pilihan di depan 椅子.', '何 is not the demonstrative for "which" before 椅子.'],
        ]
      ),
      bilingualQ(
        ['Anda melihat deretan komputer di lab dan bertanya mana yang boleh dipakai.', 'You see a row of computers in the lab and ask which one you may use.'],
        '（　）パソコンを使[つか]えばいいですか。',
        ['どの', 'どれ', 'どこ', '誰[だれ]の'],
        0,
        [
          ['Benar! Di depan パソコン gunakan どの.', 'Correct! Directly before パソコン, use どの.'],
          ['どれ berdiri sendiri tanpa パソコン.', 'どれ stands alone without パソコン.'],
          ['どこ berarti "di mana".', 'どこ means "where".'],
          ['誰の menanyakan pemilik, bukan pilihan.', '誰の asks whose, not which.'],
        ]
      ),
    ],
  },
  {
    id: 'V049',
    meaning: ['di sini (tempat pembicara)', 'here (where the speaker is)'],
    usage: [
      'Menunjuk tempat di sekitar pembicara. Dalam situasi sangat sopan (seperti pelayan/resepsionis), bentuk halusnya adalah こちら.',
      'Points to the location where the speaker is. In polite service contexts, こちら is used instead.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'ここに座[すわ]る', translation: ['duduk di sini', 'to sit here'] },
        { ja: 'ここは静[しず]かです', translation: ['di sini tenang', 'it is quiet here'] },
      ],
      nuance: [
        {
          compareTerm: 'こちら',
          diff: [
            'ここ netral sehari-hari, sedangkan こちら lebih sopan dan halus saat memandu tamu.',
            'ここ is neutral everyday speech, while こちら is more polite when guiding guests.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Mengenalkan ruangan', 'Introducing a room'],
        ja: 'ここは私[わたし]たちの教室[きょうしつ]です。',
        translation: ['Di sini adalah ruang kelas kami.', 'This place here is our classroom.'],
      },
      {
        context: ['Di kafe', 'At a café'],
        ja: 'ここに名前[なまえ]を書[か]いてください。',
        translation: ['Tolong tulis nama Anda di sini.', 'Please write your name here.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata ここ.', 'Choose the meaning of ここ.'],
        'ここ',
        [
          ['di sini (tempat pembicara berada)', 'here (speaker’s location)'],
          ['ini (benda dekat pembicara)', 'this (object near speaker)'],
          ['di situ (dekat lawan bicara)', 'there (near listener)'],
          ['di mana', 'where'],
        ],
        0,
        [
          ['Benar! ここ menunjuk lokasi pembicara.', 'Correct! ここ indicates the speaker’s location.'],
          ['Untuk benda gunakan これ.', 'For an object, use これ.'],
          ['Lokasi dekat lawan bicara memakai そこ.', 'Near the listener uses そこ.'],
          ['"Di mana" adalah どこ.', '"Where" is どこ.'],
        ]
      ),
      bilingualQ(
        ['Anda menepuk kursi kosong di sebelah Anda dan mempersilakan teman duduk.', 'You pat the empty seat right beside you and invite your friend to sit.'],
        'どうぞ、（　）に座[すわ]ってください。',
        ['ここ', 'これ', 'この', 'あそこ'],
        0,
        [
          ['Benar! Lokasi tepat di sebelah pembicara + に memakai ここ.', 'Correct! Right beside the speaker + に uses ここ.'],
          ['これ adalah kata ganti benda.', 'これ is an object pronoun.'],
          ['この wajib diikuti kata benda.', 'この must be followed by a noun.'],
          ['あそこ untuk tempat yang jauh.', 'あそこ is for a faraway place.'],
        ]
      ),
    ],
  },
  {
    id: 'V050',
    meaning: ['di situ (dekat lawan bicara)', 'there (near the listener)'],
    usage: [
      'Menunjuk tempat yang dekat dengan lawan bicara, atau tempat yang baru saja disebut dalam percakapan.',
      'Points to a place near the listener, or a place just mentioned in conversation.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'そこに置[お]く', translation: ['meletakkan di situ', 'to put it there'] },
        { ja: 'そこは危[あぶ]ないです', translation: ['di situ berbahaya', 'it is dangerous there'] },
      ],
    },
    examples: [
      {
        context: ['Menelepon teman', 'Calling a friend'],
        ja: '今[いま]、そこは雨[あめ]が降[ふ]っていますか。',
        translation: ['Apakah sekarang di sana (tempatmu) sedang turun hujan?', 'Is it raining there (where you are) right now?'],
      },
      {
        context: ['Membereskan kamar', 'Tidying a room'],
        ja: 'かばんはそこに置[お]いてください。',
        translation: ['Tolong letakkan tasnya di situ.', 'Please put your bag down there.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan そこ tepat dipakai?', 'When is そこ used?'],
        'そこ',
        [
          ['menunjuk lokasi di dekat lawan bicara', 'pointing to a place near the listener'],
          ['menunjuk benda di tangan lawan bicara', 'pointing to an object in the listener’s hand'],
          ['menunjuk tempat yang jauh dari keduanya', 'pointing to a place far from both'],
          ['menunjuk tempat pembicara berdiri', 'pointing to where the speaker stands'],
        ],
        0,
        [
          ['Benar! そこ adalah kata penunjuk tempat dekat lawan bicara.', 'Correct! そこ points to the listener’s location.'],
          ['Untuk benda gunakan それ.', 'For an object, use それ.'],
          ['Tempat jauh dari keduanya memakai あそこ.', 'Far from both uses あそこ.'],
          ['Tempat pembicara sendiri memakai ここ.', 'The speaker’s spot uses ここ.'],
        ]
      ),
      bilingualQ(
        ['Teman Anda berdiri dekat rak buku; Anda memintanya menaruh kamus di tempat itu.', 'Your friend stands by the bookshelf; ask them to put the dictionary there.'],
        'その辞書[じしょ]は（　）に置[お]いてください。',
        ['そこ', 'それ', 'その', 'どこ'],
        0,
        [
          ['Benar! Lokasi dekat lawan bicara sebelum に memakai そこ.', 'Correct! The spot near the listener before に uses そこ.'],
          ['それ untuk benda, bukan lokasi.', 'それ is for objects, not locations.'],
          ['その harus langsung diikuti kata benda.', 'その must precede a noun.'],
          ['どこ adalah kata tanya "di mana".', 'どこ is the question word "where".'],
        ]
      ),
    ],
  },
  {
    id: 'V051',
    meaning: ['di sana (jauh dari keduanya)', 'over there (far from both)'],
    usage: [
      'Menunjuk tempat yang jauh dari pembicara maupun lawan bicara. Perhatikan bentuknya あそこ (bukan あこ).',
      'Points to a location far from both speaker and listener. Note the irregular form あそこ (not あこ).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'あそこに見[み]える', translation: ['terlihat di sana', 'visible over there'] },
        { ja: 'あそこまで歩[ある]く', translation: ['berjalan sampai ke sana', 'to walk over there'] },
      ],
      trap: {
        wrong: ['あこに駅[えき]があります', 'あこに駅[えき]があります'],
        right: ['あそこに駅[えき]があります', 'あそこに駅[えき]があります'],
        note: [
          'Berbeda dari こ-こ dan そ-こ, bentuk jauhnya selalu あそこ (3 mora), bukan あこ.',
          'Unlike ここ and そこ, the distant form is always あそこ (three morae), never あこ.',
        ],
      },
    },
    examples: [
      {
        context: ['Menunjuk jalan', 'Giving directions'],
        ja: '駅[えき]の出口[でぐち]はあそこです。',
        translation: ['Pintu keluar stasiun ada di sana.', 'The station exit is over there.'],
      },
      {
        context: ['Di halaman kampus', 'In the campus courtyard'],
        ja: 'あそこで写真[しゃしん]を撮[と]りましょう。',
        translation: ['Ayo kita berfoto di sana.', 'Let’s take a photo over there.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih ejaan yang benar untuk "di sana (jauh)".', 'Choose the correct form for "over there (far)".'],
        'di sana (jauh)',
        ['あそこ', 'あこ', 'あれこ', 'あのこ'],
        0,
        [
          ['Benar! Bentuk bakunya adalah あそこ.', 'Correct! The standard form is あそこ.'],
          ['あこ bukan bentuk bahasa Jepang yang benar.', 'あこ is not a valid Japanese form.'],
          ['あれこ tidak ada dalam bahasa Jepang.', 'あれこ does not exist in Japanese.'],
          ['あのこ berarti "anak itu" (あの子), bukan "di sana".', 'あのこ means "that child" (あの子), not "over there".'],
        ]
      ),
      bilingualQ(
        ['Anda menunjuk gerbang sekolah jauh di ujung jalan kepada tamu baru.', 'You point to the school gate far down the street for a new visitor.'],
        '学校[がっこう]の入口[いりぐち]は（　）です。',
        ['あそこ', 'あれ', 'あの', 'ここ'],
        0,
        [
          ['Benar! Lokasi yang jauh dari keduanya dinyatakan dengan あそこ.', 'Correct! A location far from both speakers uses あそこ.'],
          ['あれ untuk benda, bukan tempat.', 'あれ is for objects, not places.'],
          ['あの harus diikuti kata benda.', 'あの must precede a noun.'],
          ['ここ untuk tempat di dekat pembicara.', 'ここ is for the speaker’s spot.'],
        ]
      ),
    ],
  },
  {
    id: 'V052',
    meaning: ['di mana', 'where'],
    usage: [
      'Kata tanya untuk menanyakan lokasi tempat, ruangan, atau asal institusi. Bentuk lebih sopannya adalah どちら.',
      'Question word asking about a place, room, or affiliation. Its politer equivalent is どちら.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'トイレはどこですか', translation: ['di mana toiletnya?', 'where is the restroom?'] },
        { ja: 'どこへ行[い]きますか', translation: ['mau pergi ke mana?', 'where are you going?'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun', 'At the station'],
        ja: 'すみません、北[きた]の出口[でぐち]はどこですか。',
        translation: ['Permisi, pintu keluar utara ada di mana?', 'Excuse me, where is the north exit?'],
      },
      {
        context: ['Mencari barang', 'Looking for an item'],
        ja: '私[わたし]の携帯電話[けいたいでんわ]はどこにありますか。',
        translation: ['Di mana ponsel saya berada?', 'Where is my cell phone?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata tanya どこ.', 'Choose the meaning of どこ.'],
        'どこ',
        [
          ['di mana', 'where'],
          ['yang mana', 'which one'],
          ['siapa', 'who'],
          ['berapa', 'how much'],
        ],
        0,
        [
          ['Benar! どこ menanyakan tempat atau lokasi.', 'Correct! どこ asks for a place or location.'],
          ['"Yang mana" adalah どれ.', '"Which one" is どれ.'],
          ['"Siapa" adalah 誰.', '"Who" is 誰.'],
          ['"Berapa" adalah いくら atau いくつ.', '"How much/many" is いくら or いくつ.'],
        ]
      ),
      bilingualQ(
        ['Anda baru tiba di gedung kampus dan mencari ruang kelas 302.', 'You arrive at a campus building and ask for room 302.'],
        'すみません、三〇二[さんまるに]の教室[きょうしつ]は（　）ですか。',
        ['どこ', 'どれ', '誰[だれ]', 'いつ'],
        0,
        [
          ['Benar! Menanyakan lokasi ruangan memakai どこ.', 'Correct! Asking for a room’s location uses どこ.'],
          ['どれ menanyakan pilihan benda.', 'どれ asks which object.'],
          ['誰 menanyakan orang.', '誰 asks who.'],
          ['いつ menanyakan waktu.', 'いつ asks when.'],
        ]
      ),
    ],
  },
  {
    id: 'V053',
    meaning: ['buku', 'book'],
    usage: [
      'Menyebut buku cetak secara umum. Saat menghitung buku, gunakan satuan penggolong 冊 (さつ), sedangkan ほん (本) sebagai penggolong dipakai untuk benda panjang seperti pensil atau payung.',
      'Refers to printed books in general. Count books with 冊 (さつ); note that the counter 本 (ほん) itself counts long cylindrical objects like pens or umbrellas.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '本[ほん]を読[よ]む', translation: ['membaca buku', 'to read a book'] },
        { ja: '本[ほん]を借[か]りる', translation: ['meminjam buku', 'to borrow a book'] },
        { ja: '本屋[ほんや]', translation: ['toko buku', 'bookstore'] },
      ],
      trap: {
        wrong: ['本[ほん]を二本[にほん]買[か]いました', '本[ほん]を二本[にほん]買[か]いました'],
        right: ['本[ほん]を二冊[にさつ]買[か]いました', '本[ほん]を二冊[にさつ]買[か]いました'],
        note: [
          'Buku dihitung dengan 冊 (いっさつ・にさつ), bukan dengan 本 (ほん) yang dipakai untuk benda panjang.',
          'Books are counted with 冊 (さつ), not 本 (ほん), which counts long thin objects.',
        ],
      },
    },
    examples: [
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: '図書館[としょかん]で日本[にほん]の歴史[れきし]の本[ほん]を借[か]りました。',
        translation: ['Saya meminjam buku sejarah Jepang di perpustakaan.', 'I borrowed a Japanese history book at the library.'],
      },
      {
        context: ['Waktu luang', 'Free time'],
        ja: '寝[ね]る前[まえ]に毎晩[まいばん]少[すこ]し本[ほん]を読[よ]みます。',
        translation: ['Setiap malam sebelum tidur saya membaca buku sebentar.', 'I read a book for a bit every night before bed.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 本.', 'Choose the correct reading for 本.'],
        '本',
        ['ほん', 'き', 'もと', 'ぼん'],
        0,
        [
          ['Benar! Sebagai kata "buku", 本 dibaca ほん.', 'Correct! As the word "book", 本 is read ほん.'],
          ['き adalah bacaan 木 (pohon).', 'き is the reading of 木 (tree).'],
          ['もと dipakai dalam kata majemuk tertentu seperti 本来/元, bukan "buku".', 'もと means origin/base, not "book".'],
          ['ぼん adalah bentuk rendaku (misalnya 絵本 えほん tetap ほん).', 'ぼん is not the standalone reading for "book".'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kebiasaan membaca di kereta.', 'Complete the sentence about reading on the train.'],
        '電車[でんしゃ]の中[なか]でよく（　）を読[よ]みます。',
        ['本[ほん]', '椅子[いす]', '傘[かさ]', '鍵[かぎ]'],
        0,
        [
          ['Benar! Objek yang dibaca (読む) adalah 本.', 'Correct! The object you read (読む) is 本.'],
          ['椅子 berarti kursi.', '椅子 means chair.'],
          ['傘 berarti payung.', '傘 means umbrella.'],
          ['鍵 berarti kunci.', '鍵 means key.'],
        ]
      ),
    ],
  },
  {
    id: 'V054',
    meaning: ['buku catatan', 'notebook'],
    usage: [
      'Serapan dari bahasa Inggris "note(book)". Biasanya berpasangan dengan verba 取る (mencatat) atau 書く (menulis di buku catatan).',
      'Loanword from English "notebook". Commonly pairs with 取る (to take notes) or に書く (to write in a notebook).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ノートを取[と]る', translation: ['membuat catatan pelajaran', 'to take notes'] },
        { ja: 'ノートに書[か]く', translation: ['menulis di buku catatan', 'to write in a notebook'] },
      ],
    },
    examples: [
      {
        context: ['Saat kuliah', 'During a lecture'],
        ja: '授業[じゅぎょう]の間[あいだ]、しっかりノートを取[と]りました。',
        translation: ['Selama pelajaran saya mencatat dengan rapi di buku catatan.', 'I took thorough notes during class.'],
      },
      {
        context: ['Pinjam catatan', 'Borrowing notes'],
        ja: '昨日[きのう]休[やす]んだので、ノートを見[み]せてください。',
        translation: ['Karena kemarin saya absen, tolong perlihatkan buku catatanmu.', 'I was absent yesterday, so please let me see your notebook.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata ノート.', 'Choose the meaning of ノート.'],
        'ノート',
        [
          ['buku catatan', 'notebook'],
          ['komputer meja', 'desktop computer'],
          ['uang kertas', 'banknote'],
          ['nada musik', 'musical note'],
        ],
        0,
        [
          ['Benar! ノート dalam bahasa Jepang berarti buku catatan.', 'Correct! ノート means notebook in Japanese.'],
          ['Komputer disebut パソコン.', 'A computer is パソコン.'],
          ['Uang kertas disebut お札 (おさつ).', 'A banknote is お札.'],
          ['Nada musik disebut 音符 (おんぷ).', 'A musical note is 音符.'],
        ]
      ),
      bilingualQ(
        ['Guru menulis kosakata baru di papan tulis dan meminta murid menyalinnya.', 'The teacher writes new vocabulary on the board and asks students to copy it down.'],
        '新[あたら]しい言葉[ことば]を（　）に書[か]いてください。',
        ['ノート', 'カメラ', 'ドア', '時計[とけい]'],
        0,
        [
          ['Benar! Murid menulis kosakata baru di ノート.', 'Correct! Students write new words in a ノート.'],
          ['カメラ adalah kamera.', 'カメラ is a camera.'],
          ['ドア adalah pintu.', 'ドア is a door.'],
          ['時計 adalah jam.', '時計 is a clock/watch.'],
        ]
      ),
    ],
  },
  {
    id: 'V055',
    meaning: ['buku pelajaran; buku teks', 'textbook'],
    usage: [
      'Buku teks resmi yang digunakan di kelas atau kursus. Sering dipakai dengan 開く (membuka halaman buku) atau 忘れる (lupa membawa).',
      'Official textbook used for a course or school class. Frequently pairs with 開く (open) or 忘れる (forget to bring).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '教科書[きょうかしょ]を開[ひら]く', translation: ['membuka buku pelajaran', 'to open a textbook'] },
        { ja: '教科書[きょうかしょ]を忘[わす]れる', translation: ['lupa membawa buku pelajaran', 'to forget one’s textbook'] },
      ],
    },
    examples: [
      {
        context: ['Instruksi guru', 'Teacher’s instruction'],
        ja: '教科書[きょうかしょ]の二十[にじゅう]ページを開[ひら]いてください。',
        translation: ['Tolong buka halaman dua puluh buku pelajaran.', 'Please open your textbook to page twenty.'],
      },
      {
        context: ['Pagi sebelum kelas', 'Before class'],
        ja: 'あ、家[いえ]に日本語[にほんご]の教科書[きょうかしょ]を忘[わす]れました。',
        translation: ['Aduh, saya lupa membawa buku pelajaran bahasa Jepang di rumah.', 'Oh no, I left my Japanese textbook at home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 教科書.', 'Choose the correct reading for 教科書.'],
        '教科書',
        ['きょうかしょ', 'きょかしょ', 'きょうかしょう', 'おしえかしょ'],
        0,
        [
          ['Benar! 教 (きょう) + 科 (か) + 書 (しょ).', 'Correct! 教 (きょう) + 科 (か) + 書 (しょ).'],
          ['Suku kata pertama vokal panjang きょう, bukan きょ.', 'The first syllable has a long vowel きょう, not きょ.'],
          ['書 dibaca pendek しょ, bukan しょう.', '書 has a short vowel しょ, not しょう.'],
          ['Kata majemuk ini memakai bacaan on’yomi.', 'This compound uses on’yomi readings.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Guru memulai pelajaran dan menyuruh siswa melihat halaman 15.', 'The teacher starts class and tells students to turn to page 15.'],
        'では、（　）の十五[じゅうご]ページを見[み]てください。',
        ['教科書[きょうかしょ]', '鉛筆[えんぴつ]', '携帯電話[けいたいでんわ]', '出口[でぐち]'],
        0,
        [
          ['Benar! Halaman pelajaran dibuka di 教科書.', 'Correct! Lesson pages are in the 教科書.'],
          ['鉛筆 berarti pensil.', '鉛筆 means pencil.'],
          ['携帯電話 berarti telepon seluler.', '携帯電話 means cell phone.'],
          ['出口 berarti pintu keluar.', '出口 means exit.'],
        ]
      ),
    ],
  },
  {
    id: 'V056',
    meaning: ['kamus', 'dictionary'],
    usage: [
      'Menyebut kamus cetak maupun kamus elektronik/aplikasi. Ungkapan khas bahasa Jepang untuk "mencari kata di kamus" adalah 辞書を引く (secara harfiah "menarik kamus").',
      'Refers to printed or electronic dictionaries. The idiomatic Japanese verb for looking up a word in a dictionary is 辞書を引く (literally "pull a dictionary").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '辞書[じしょ]を引[ひ]く', translation: ['mencari kata di kamus', 'to look up a word in a dictionary'] },
        { ja: '電子[でんし]辞書[じしょ]', translation: ['kamus elektronik', 'electronic dictionary'] },
      ],
    },
    examples: [
      {
        context: ['Belajar mandiri', 'Self-study'],
        ja: '分[わ]からない言葉[ことば]はすぐ辞書[じしょ]で調[しら]べます。',
        translation: ['Kata yang tidak saya ketahui langsung saya cari di kamus.', 'I immediately look up unfamiliar words in a dictionary.'],
      },
      {
        context: ['Aturan ujian', 'Exam rules'],
        ja: 'テストの時[とき]は辞書[じしょ]を使[つか]えません。',
        translation: ['Saat ujian tidak boleh memakai kamus.', 'You cannot use a dictionary during the test.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 辞書.', 'Choose the correct reading for 辞書.'],
        '辞書',
        ['じしょ', 'ししょ', 'じしょう', 'ちしょ'],
        0,
        [
          ['Benar! 辞 (じ) + 書 (しょ) = じしょ.', 'Correct! 辞 (じ) + 書 (しょ) = じしょ.'],
          ['Suku kata pertama bersuara じ, bukan し.', 'The first syllable is voiced じ, not し.'],
          ['書 dibaca pendek しょ.', '書 is read short しょ.'],
          ['辞 dibaca じ, bukan ち.', '辞 is read じ, not ち.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda menemukan kanji asing saat membaca koran dan ingin mengecek artinya.', 'You encounter an unknown kanji while reading and want to check its meaning.'],
        '難[むずか]しい漢字[かんじ]を（　）で調[しら]べました。',
        ['辞書[じしょ]', '傘[かさ]', '椅子[いす]', '窓[まど]'],
        0,
        [
          ['Benar! Arti kanji dicari memakai 辞書.', 'Correct! You look up kanji meanings in a 辞書.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
          ['椅子 adalah kursi.', '椅子 is a chair.'],
          ['窓 adalah jendela.', '窓 is a window.'],
        ]
      ),
    ],
  },
  {
    id: 'V057',
    meaning: ['pensil', 'pencil'],
    usage: [
      'Pensil kayu biasa (berbeda dari シャープペンシル / pensil mekanik). Dihitung dengan satuan 本 (いっぽん・にほん).',
      'Standard wooden pencil (distinct from a mechanical pencil, シャープペンシル). Counted with 本 (ほん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '鉛筆[えんぴつ]で書[か]く', translation: ['menulis dengan pensil', 'to write in pencil'] },
        { ja: '鉛筆[えんぴつ]を削[けず]る', translation: ['meraut pensil', 'to sharpen a pencil'] },
      ],
    },
    examples: [
      {
        context: ['Ujian JLPT', 'JLPT exam'],
        ja: 'マークシートは鉛筆[えんぴつ]で塗[ぬ]ってください。',
        translation: ['Tolong hitamkan lembar jawaban dengan pensil.', 'Please fill in the answer sheet with a pencil.'],
      },
      {
        context: ['Di sekolah dasar', 'At elementary school'],
        ja: '筆箱[ふでばこ]の中[なか]に鉛筆[えんぴつ]が三本[さんぼん]あります。',
        translation: ['Di dalam kotak pensil ada tiga batang pensil.', 'There are three pencils inside the pencil case.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 鉛筆.', 'Choose the correct reading for 鉛筆.'],
        '鉛筆',
        ['えんぴつ', 'えんひつ', 'あんぴつ', 'なまりふで'],
        0,
        [
          ['Benar! 鉛 (えん) + 筆 (ぴつ) dibaca えんぴつ.', 'Correct! 鉛筆 is read えんぴつ.'],
          ['筆 berubah bunyi menjadi ぴつ setelah ん.', '筆 becomes ぴつ after ん.'],
          ['鉛 dibaca えん, bukan あん.', '鉛 is read えん, not あん.'],
          ['Kata ini memakai bacaan on’yomi えんぴつ.', 'This compound uses the on’yomi えんぴつ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Pengawas ujian meminta peserta memakai alat tulis yang mudah dihapus.', 'The exam proctor asks candidates to use an erasable writing tool.'],
        'ボールペンではなく、（　）で名前[なまえ]を書[か]いてください。',
        ['鉛筆[えんぴつ]', '地図[ちず]', '写真[しゃしん]', 'カメラ'],
        0,
        [
          ['Benar! Pengganti pulpen yang bisa dihapus adalah 鉛筆.', 'Correct! The erasable alternative to a ballpoint pen is 鉛筆.'],
          ['地図 berarti peta.', '地図 means map.'],
          ['写真 berarti foto.', '写真 means photo.'],
          ['カメラ berarti kamera.', 'カメラ means camera.'],
        ]
      ),
    ],
  },
  {
    id: 'V058',
    meaning: ['pena', 'pen'],
    usage: [
      'Sebutan umum untuk berbagai jenis pena (tinta, gel, spidol halus). Jika ingin spesifik pulpen bertinta bola, gunakan ボールペン.',
      'General term for any pen (gel, ink, felt-tip). For a ballpoint pen specifically, use ボールペン.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '赤[あか]いペン', translation: ['pena merah', 'red pen'] },
        { ja: 'ペンを貸[か]す', translation: ['meminjamkan pena', 'to lend a pen'] },
      ],
    },
    examples: [
      {
        context: ['Mengoreksi tugas', 'Checking homework'],
        ja: '間違[まちが]えた所[ところ]は赤[あか]いペンで直[なお]します。',
        translation: ['Bagian yang salah saya perbaiki dengan pena merah.', 'I correct mistakes with a red pen.'],
      },
      {
        context: ['Di loket bank', 'At a bank counter'],
        ja: 'すみません、ペンを一本[いっぽん]貸[か]していただけますか。',
        translation: ['Permisi, bolehkah saya meminjam satu pena?', 'Excuse me, could you lend me a pen?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata ペン.', 'Choose the meaning of ペン.'],
        'ペン',
        [
          ['pena', 'pen'],
          ['penghapus', 'eraser'],
          ['kertas', 'paper'],
          ['tas', 'bag'],
        ],
        0,
        [
          ['Benar! ペン berarti pena.', 'Correct! ペン means pen.'],
          ['Penghapus adalah 消しゴム.', 'An eraser is 消しゴム.'],
          ['Kertas adalah 紙.', 'Paper is 紙.'],
          ['Tas adalah 鞄 (かばん).', 'A bag is 鞄 (かばん).'],
        ]
      ),
      bilingualQ(
        ['Anda menandai kata penting di catatan dengan warna biru.', 'You highlight an important word in your notes in blue.'],
        '大切[たいせつ]な単語[たんご]に青[あお]い（　）で線[せん]を引[ひ]きます。',
        ['ペン', '鍵[かぎ]', '傘[かさ]', '机[つくえ]'],
        0,
        [
          ['Benar! Garis biru digambar dengan 青いペン.', 'Correct! You draw a blue line with a 青いペン.'],
          ['鍵 berarti kunci.', '鍵 means key.'],
          ['傘 berarti payung.', '傘 means umbrella.'],
          ['机 berarti meja.', '机 means desk.'],
        ]
      ),
    ],
  },
  {
    id: 'V059',
    meaning: ['pulpen (bolpoin)', 'ballpoint pen'],
    usage: [
      'Pulpen tinta bola yang umum dipakai untuk formulir resmi di Jepang (biasanya diminta tinta hitam: 黒いボールペン).',
      'Ballpoint pen, standard for official forms in Japan (typically black ink: 黒いボールペン).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '黒[くろ]いボールペン', translation: ['pulpen hitam', 'black ballpoint pen'] },
        { ja: 'ボールペンで記入[きにゅう]する', translation: ['mengisi formulir dengan pulpen', 'to fill out in ballpoint pen'] },
      ],
    },
    examples: [
      {
        context: ['Mengisi formulir', 'Filling out a form'],
        ja: '申込書[もうしこみしょ]は黒[くろ]いボールペンで書[か]いてください。',
        translation: ['Tolong isi formulir pendaftaran dengan pulpen hitam.', 'Please fill out the application form in black ballpoint pen.'],
      },
      {
        context: ['Di toko alat tulis', 'At a stationery shop'],
        ja: 'このボールペンはインクが切[き]れました。',
        translation: ['Pulpen ini tintanya sudah habis.', 'This ballpoint pen is out of ink.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata ボールペン.', 'Choose the meaning of ボールペン.'],
        'ボールペン',
        [
          ['pulpen (bolpoin)', 'ballpoint pen'],
          ['pensil warna', 'colored pencil'],
          ['papan tulis', 'whiteboard'],
          ['penghapus karet', 'rubber eraser'],
        ],
        0,
        [
          ['Benar! ボールペン berasal dari "ball(point) pen".', 'Correct! ボールペン comes from "ballpoint pen".'],
          ['Pensil warna adalah 色鉛筆.', 'A colored pencil is 色鉛筆.'],
          ['Papan tulis adalah 黒板 / ホワイトボード.', 'A board is 黒板 / ホワイトボード.'],
          ['Penghapus adalah 消しゴム.', 'An eraser is 消しゴム.'],
        ]
      ),
      bilingualQ(
        ['Petugas balai kota meminta tanda tangan tidak memakai pensil.', 'A city hall clerk asks you to sign with permanent ink instead of pencil.'],
        '書類[しょるい]には鉛筆[えんぴつ]ではなく（　）でサインしてください。',
        ['ボールペン', '消[け]しゴム', 'ノート', '紙[かみ]'],
        0,
        [
          ['Benar! Dokumen resmi ditandatangani dengan ボールペン.', 'Correct! Official documents are signed with a ボールペン.'],
          ['消しゴム untuk menghapus, bukan menandatangani.', '消しゴム erases rather than signs.'],
          ['ノート adalah buku catatan.', 'ノート is a notebook.'],
          ['紙 adalah kertas.', '紙 is paper.'],
        ]
      ),
    ],
  },
  {
    id: 'V060',
    meaning: ['penghapus', 'eraser'],
    usage: [
      'Gabungan dari 消し (menghapus) + ゴム (karet). Selalu ditulis campuran kanji/hiragana + katakana 消しゴム.',
      'Compound of 消し (erase) + ゴム (rubber). Standard spelling mixes kanji/kana and katakana: 消しゴム.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '消[け]しゴムで消[け]す', translation: ['menghapus dengan penghapus', 'to erase with an eraser'] },
        { ja: '消[け]しゴムを落[お]とす', translation: ['menjatuhkan penghapus', 'to drop an eraser'] },
      ],
    },
    examples: [
      {
        context: ['Saat menulis kanji', 'Writing kanji'],
        ja: '字[じ]を間違[まちが]えたので、消[け]しゴムで消[け]しました。',
        translation: ['Karena salah menulis huruf, saya menghapusnya dengan penghapus.', 'I wrote the wrong character, so I erased it with an eraser.'],
      },
      {
        context: ['Di ruang ujian', 'In an exam room'],
        ja: '机[つくえ]の上[うえ]に鉛筆[えんぴつ]と消[け]しゴムだけ置[お]きます。',
        translation: ['Di atas meja hanya diletakkan pensil dan penghapus.', 'Put only a pencil and an eraser on the desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 消しゴム.', 'Choose the correct reading for 消しゴム.'],
        '消しゴム',
        ['けしゴム', 'きしゴム', 'しょうゴム', 'かしゴム'],
        0,
        [
          ['Benar! 消す (けす) → 消しゴム (けしゴム).', 'Correct! From 消す (けす) → 消しゴム (けしゴム).'],
          ['消 dibaca け, bukan き.', '消 is read け, not き.'],
          ['Dalam kata ini dipakai kun’yomi けし, bukan しょう.', 'This word uses the kun’yomi けし, not しょう.'],
          ['消 dibaca け, bukan か.', '消 is read け, not か.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda salah menulis satu hiragana dengan pensil dan ingin memperbaikinya.', 'You wrote the wrong hiragana character in pencil and want to fix it.'],
        'すみません、（　）を少[すこ]し貸[か]してください。',
        ['消[け]しゴム', '時計[とけい]', '入口[いりぐち]', '写真[しゃしん]'],
        0,
        [
          ['Benar! Untuk menghapus tulisan pensil, pinjam 消しゴム.', 'Correct! To erase pencil writing, borrow a 消しゴム.'],
          ['時計 adalah jam.', '時計 is a watch/clock.'],
          ['入口 adalah pintu masuk.', '入口 is an entrance.'],
          ['写真 adalah foto.', '写真 is a photo.'],
        ]
      ),
    ],
  },
  {
    id: 'V061',
    meaning: ['kertas', 'paper'],
    usage: [
      'Menyebut lembaran kertas secara umum; dihitung dengan satuan 枚 (まい). Perhatikan aksen nada Odaka (2) かみ↓ untuk membedakannya dari 神 (か↓み, dewa).',
      'Refers to paper in general; counted with 枚 (まい). Note the Odaka (2) pitch かみ↓, which distinguishes it from 神 (か↓み, god).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '白[しろ]い紙[かみ]', translation: ['kertas putih', 'white paper'] },
        { ja: '紙[かみ]を折[お]る', translation: ['melipat kertas', 'to fold paper'] },
      ],
      nuance: [
        {
          compareTerm: '神 / 髪',
          compareReading: 'かみ',
          diff: [
            '紙 (kertas) dan 髪 (rambut) beraksen Odaka (2) かみ↓, sedangkan 神 (dewa) beraksen Atamadaka (1) か↓み.',
            '紙 (paper) and 髪 (hair) are Odaka (2) かみ↓, whereas 神 (god) is Atamadaka (1) か↓み.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Kerajinan origami', 'Origami craft'],
        ja: '色[いろ]とりどりの紙[かみ]で鶴[つる]を折[お]りました。',
        translation: ['Saya melipat bangau kertas dengan kertas warna-warni.', 'I folded a paper crane using colorful paper.'],
      },
      {
        context: ['Mencatat alamat', 'Writing down an address'],
        ja: 'この白[しろ]い紙[かみ]に住所[じゅうしょ]を書[か]いてください。',
        translation: ['Tolong tulis alamat di kertas putih ini.', 'Please write your address on this sheet of white paper.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti dan satuan penggolong yang tepat untuk 紙.', 'Choose the right meaning and counter for 紙.'],
        '紙',
        [
          ['kertas (dihitung dengan 枚 まい)', 'paper (counted with 枚 まい)'],
          ['rambut (dihitung dengan 本 ほん)', 'hair (counted with 本 ほん)'],
          ['buku (dihitung dengan 冊 さつ)', 'book (counted with 冊 さつ)'],
          ['peta (dihitung dengan 台 だい)', 'map (counted with 台 だい)'],
        ],
        0,
        [
          ['Benar! 紙 adalah kertas dan benda tipis dihitung dengan 枚.', 'Correct! 紙 is paper, and flat sheets are counted with 枚.'],
          ['Rambut ditulis dengan kanji 髪.', 'Hair is written with the kanji 髪.'],
          ['Buku adalah 本.', 'Book is 本.'],
          ['台 dipakai untuk mesin/kendaraan, bukan peta.', '台 counts machines/vehicles, not maps.'],
        ]
      ),
      bilingualQ(
        ['Mesin fotokopi berhenti karena kehabisan bahan cetak.', 'The copy machine stops because it ran out of sheets.'],
        'コピー機[き]の（　）がなくなりました。',
        ['紙[かみ]', '椅子[いす]', '傘[かさ]', '窓[まど]'],
        0,
        [
          ['Benar! Mesin fotokopi membutuhkan 紙 (kertas).', 'Correct! A copier needs 紙 (paper).'],
          ['椅子 adalah kursi.', '椅子 is a chair.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
          ['窓 adalah jendela.', '窓 is a window.'],
        ]
      ),
    ],
  },
  {
    id: 'V062',
    meaning: ['meja tulis; meja belajar', 'desk'],
    usage: [
      'Khusus merujuk meja tulis, meja belajar, atau meja kerja kantor. Untuk meja makan atau meja kafe, bahasa Jepang memakai テーブル.',
      'Specifically refers to a study desk or office desk. For a dining table or café table, Japanese uses テーブル.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '机[つくえ]の上[うえ]', translation: ['di atas meja belajar', 'on top of the desk'] },
        { ja: '机[つくえ]を片付[かたづ]ける', translation: ['merapikan meja belajar', 'to tidy up one’s desk'] },
      ],
      nuance: [
        {
          compareTerm: 'テーブル',
          diff: [
            '机 dipakai untuk meja belajar/kerja, sedangkan テーブル dipakai untuk meja makan atau meja restoran.',
            '机 is a study or work desk, while テーブル is a dining or café table.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di kamar belajar', 'In the study room'],
        ja: '机[つくえ]の上[うえ]にパソコンと辞書[じしょ]があります。',
        translation: ['Di atas meja belajar ada komputer dan kamus.', 'There is a computer and a dictionary on the desk.'],
      },
      {
        context: ['Sebelum pulang kantor', 'Before leaving the office'],
        ja: '帰[かえ]る前[まえ]に自分[じぶん]の机[つくえ]をきれいにしました。',
        translation: ['Sebelum pulang saya membersihkan meja kerja saya.', 'I cleaned my desk before going home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 机.', 'Choose the correct reading for 机.'],
        '机',
        ['つくえ', 'いす', 'き', 'かぎ'],
        0,
        [
          ['Benar! 机 dibaca つくえ (meja belajar/kerja).', 'Correct! 机 is read つくえ (desk).'],
          ['いす adalah bacaan 椅子 (kursi).', 'いす is the reading of 椅子 (chair).'],
          ['き berarti pohon (木).', 'き means tree (木).'],
          ['かぎ berarti kunci (鍵).', 'かぎ means key (鍵).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda meletakkan buku catatan di atas meja kerja di kelas.', 'You place your notebook on the desk in class.'],
        '（　）の上[うえ]にノートと鉛筆[えんぴつ]を出[だ]してください。',
        ['机[つくえ]', '出口[でぐち]', '傘[かさ]', '写真[しゃしん]'],
        0,
        [
          ['Benar! Alat tulis diletakkan di atas 机.', 'Correct! Stationery is placed on the 机.'],
          ['出口 adalah pintu keluar.', '出口 is an exit.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
          ['写真 adalah foto.', '写真 is a photo.'],
        ]
      ),
    ],
  },
  {
    id: 'V063',
    meaning: ['kursi', 'chair'],
    usage: [
      'Menyebut kursi biasa (kayu, kantor, kelas). Dalam tulisan sehari-hari sering ditulis dengan hiragana いす.',
      'Refers to a chair in general (classroom, office, wooden). Often written in hiragana as いす in everyday Japanese.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '椅子[いす]に座[すわ]る', translation: ['duduk di kursi', 'to sit on a chair'] },
        { ja: '椅子[いす]を並[なら]べる', translation: ['menata/menjejerkan kursi', 'to line up chairs'] },
      ],
    },
    examples: [
      {
        context: ['Di ruang tunggu', 'In a waiting room'],
        ja: 'どうぞ、こちらの椅子[いす]にお掛[か]けください。',
        translation: ['Silakan duduk di kursi sebelah sini.', 'Please have a seat on this chair here.'],
      },
      {
        context: ['Persiapan rapat', 'Preparing for a meeting'],
        ja: '会議[かいぎ]の前[まえ]に椅子[いす]を十[じゅう]並[なら]べました。',
        translation: ['Sebelum rapat kami menjejerkan sepuluh kursi.', 'We lined up ten chairs before the meeting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 椅子.', 'Choose the correct reading for 椅子.'],
        '椅子',
        ['いす', 'いし', 'きこ', 'いこ'],
        0,
        [
          ['Benar! 椅子 dibaca いす.', 'Correct! 椅子 is read いす.'],
          ['いし berarti batu (石) atau dokter (医師).', 'いし means stone (石) or physician (医師).'],
          ['子 dalam kata ini dibaca す (bacaan Tang/Tō-on).', '子 is read す in this word.'],
          ['Bacaan bakunya adalah いす, bukan いこ.', 'The standard reading is いす, not いこ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Karena kaki lelah berdiri, Anda mencari tempat duduk di kelas.', 'Your legs are tired from standing, so you look for a seat in class.'],
        '空[あ]いている（　）に座[すわ]りました。',
        ['椅子[いす]', '窓[まど]', '地図[ちず]', '辞書[じしょ]'],
        0,
        [
          ['Benar! Kita duduk (座る) di 椅子.', 'Correct! You sit (座る) on an 椅子.'],
          ['窓 adalah jendela.', '窓 is a window.'],
          ['地図 adalah peta.', '地図 is a map.'],
          ['辞書 adalah kamus.', '辞書 is a dictionary.'],
        ]
      ),
    ],
  },
  {
    id: 'V064',
    meaning: ['tas', 'bag; briefcase'],
    usage: [
      'Menyebut tas tangan, tas sekolah, atau tas kerja. Karena kanji 鞄 cukup rumit, dalam tulisan sehari-hari sangat sering ditulis hiragana かばん atau katakana カバン.',
      'Refers to a bag, school bag, or briefcase. Because the kanji 鞄 is complex, it is very commonly written in kana (かばん / カバン).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'かばんを持[も]つ', translation: ['membawa tas', 'to carry a bag'] },
        { ja: 'かばんの中[なか]', translation: ['di dalam tas', 'inside the bag'] },
      ],
    },
    examples: [
      {
        context: ['Mencari kunci', 'Looking for keys'],
        ja: 'かばんの中[なか]に家[いえ]の鍵[かぎ]が入[はい]っています。',
        translation: ['Di dalam tas ada kunci rumah.', 'My house key is inside the bag.'],
      },
      {
        context: ['Pulang sekolah', 'Going home from school'],
        ja: '教科書[きょうかしょ]が多[おお]くて、かばんがとても重[おも]いです。',
        translation: ['Karena buku pelajarannya banyak, tas saya sangat berat.', 'Because there are so many textbooks, my bag is very heavy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 鞄.', 'Choose the correct reading for 鞄.'],
        '鞄',
        ['かばん', 'くつ', 'かぎ', 'かさ'],
        0,
        [
          ['Benar! 鞄 dibaca かばん (tas).', 'Correct! 鞄 is read かばん (bag).'],
          ['くつ adalah sepatu (靴).', 'くつ is shoes (靴).'],
          ['かぎ adalah kunci (鍵).', 'かぎ is key (鍵).'],
          ['かさ adalah payung (傘).', 'かさ is umbrella (傘).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda memasukkan botol minum dan buku catatan sebelum berangkat.', 'You pack your water bottle and notebook before heading out.'],
        'ノートとペンを（　）に入[い]れました。',
        ['かばん', '時計[とけい]', 'ドア', 'カメラ'],
        0,
        [
          ['Benar! Barang bawaan dimasukkan ke dalam かばん.', 'Correct! You put items you carry into a かばん.'],
          ['時計 adalah jam.', '時計 is a clock/watch.'],
          ['ドア adalah pintu.', 'ドア is a door.'],
          ['カメラ adalah kamera.', 'カメラ is a camera.'],
        ]
      ),
    ],
  },
  {
    id: 'V065',
    meaning: ['jam (tangan/dinding)', 'watch; clock'],
    usage: [
      'Menyebut alat penunjuk waktu (baik jam dinding maupun jam tangan — 腕時計). Jangan tertukar dengan 時間 (waktu/durasi) atau 時 (pukul).',
      'Refers to a timepiece (both clock and wristwatch — 腕時計). Do not confuse with 時間 (time/duration) or 時 (o’clock).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '時計[とけい]を見[み]る', translation: ['melihat jam', 'to check the clock/watch'] },
        { ja: '腕時計[うでどけい]', translation: ['jam tangan', 'wristwatch'] },
      ],
      trap: {
        wrong: ['今[いま]、何時計[なんとけい]ですか', '今[いま]、何時計[なんとけい]ですか'],
        right: ['今[いま]、何時[なんじ]ですか', '今[いま]、何時[なんじ]ですか'],
        note: [
          '時計 adalah bendanya (jam tangan/dinding), sedangkan menanyakan pukul memakai 何時 (なんじ).',
          '時計 is the physical device (watch/clock); asking what time it is uses 何時 (なんじ).',
        ],
      },
    },
    examples: [
      {
        context: ['Hadiah ulang tahun', 'Birthday gift'],
        ja: '父[ちち]から新[あたら]しい時計[とけい]をもらいました。',
        translation: ['Saya menerima jam tangan baru dari ayah.', 'I received a new watch from my father.'],
      },
      {
        context: ['Di stasiun', 'At the station'],
        ja: '駅[えき]の大[おお]きい時計[とけい]を見[み]て時間[じかん]を確認[かくにん]しました。',
        translation: ['Saya melihat jam besar stasiun untuk mengecek waktu.', 'I looked at the big station clock to check the time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan tidak beraturan (jukujikun) yang tepat untuk 時計.', 'Choose the correct irregular reading for 時計.'],
        '時計',
        ['とけい', 'じけい', 'ときけい', 'どけい'],
        0,
        [
          ['Benar! 時計 adalah bacaan khusus とけい.', 'Correct! 時計 has the special reading とけい.'],
          ['Bukan じけい; kata ini berbunyi とけい.', 'Not じけい; it is read とけい.'],
          ['Tidak dibaca ときけい secara terpisah.', 'It is not read separately as ときけい.'],
          ['どけい hanya muncul sebagai rendaku dalam kata majemuk seperti 腕時計 (うでどけい).', 'どけい only appears in compounds like 腕時計 (うでどけい).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Baterai benda penunjuk waktu di dinding ruang kelas habis.', 'The battery in the timepiece on the classroom wall died.'],
        '教室[きょうしつ]の壁[かべ]の（　）が止[と]まっています。',
        ['時計[とけい]', '地図[ちず]', '傘[かさ]', '紙[かみ]'],
        0,
        [
          ['Benar! Yang bisa berhenti berdetak di dinding adalah 時計.', 'Correct! What stops ticking on the wall is a 時計.'],
          ['地図 adalah peta.', '地図 is a map.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
          ['紙 adalah kertas.', '紙 is paper.'],
        ]
      ),
    ],
  },
  {
    id: 'V066',
    meaning: ['payung', 'umbrella'],
    usage: [
      'Menyebut payung hujan atau payung teduh. Ungkapan khas memakai payung dalam bahasa Jepang adalah 傘をさす (membuka/memayungi diri).',
      'Refers to an umbrella. The idiomatic Japanese verb for holding up an umbrella is 傘をさす.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '傘[かさ]をさす', translation: ['memakai payung', 'to hold up an umbrella'] },
        { ja: '傘[かさ]を忘[わす]れる', translation: ['kelupaan payung', 'to forget one’s umbrella'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca mendung', 'Cloudy weather'],
        ja: '夕方[ゆうがた]から雨[あめ]なので、傘[かさ]を持[も]って行[い]きます。',
        translation: ['Karena mulai sore akan hujan, saya membawa payung.', 'It is going to rain from evening, so I am taking an umbrella.'],
      },
      {
        context: ['Di kereta', 'On the train'],
        ja: '電車[でんしゃ]の中[なか]に青[あお]い傘[かさ]を忘[わす]れてしまいました。',
        translation: ['Saya tidak sengaja meninggalkan payung biru di dalam kereta.', 'I accidentally left my blue umbrella on the train.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 傘[かさ].', 'Choose the meaning of 傘[かさ].'],
        '傘[かさ]',
        [
          ['payung', 'umbrella'],
          ['kunci', 'key'],
          ['topi', 'hat'],
          ['tas', 'bag'],
        ],
        0,
        [
          ['Benar! 傘 berarti payung.', 'Correct! 傘 means umbrella.'],
          ['Kunci adalah 鍵 (かぎ).', 'Key is 鍵 (かぎ).'],
          ['Topi adalah 帽子 (ぼうし).', 'Hat is 帽子 (ぼうし).'],
          ['Tas adalah 鞄 (かばん).', 'Bag is 鞄 (かばん).'],
        ]
      ),
      bilingualQ(
        ['Di luar mulai gerimis saat Anda hendak keluar pintu.', 'It starts drizzling outside just as you step out the door.'],
        '雨[あめ]が降[ふ]ってきたので、（　）をさして歩[ある]きます。',
        ['傘[かさ]', 'ペン', 'ノート', '机[つくえ]'],
        0,
        [
          ['Benar! Kolokasi alami untuk memayungi diri adalah 傘をさす.', 'Correct! The natural collocation is 傘をさす.'],
          ['ペン berarti pena.', 'ペン means pen.'],
          ['ノート berarti buku catatan.', 'ノート means notebook.'],
          ['机 berarti meja belajar.', '机 means desk.'],
        ]
      ),
    ],
  },
  {
    id: 'V067',
    meaning: ['kunci', 'key; lock'],
    usage: [
      'Menyebut anak kunci maupun mekanisme kunci pintu. Ungkapan "mengunci pintu" dalam bahasa Jepang adalah 鍵をかける.',
      'Means both a physical key and a lock. "To lock (a door)" is expressed idiomatically as 鍵をかける.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '鍵[かぎ]をかける', translation: ['mengunci pintu', 'to lock (a door)'] },
        { ja: '鍵[かぎ]を開[あ]ける', translation: ['membuka kunci', 'to unlock'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum keluar rumah', 'Before leaving home'],
        ja: '家[いえ]を出[で]る時[とき]、必[かなら]ずドアに鍵[かぎ]をかけます。',
        translation: ['Saat keluar rumah, saya selalu mengunci pintu.', 'Whenever I leave home, I always lock the door.'],
      },
      {
        context: ['Di hotel', 'At a hotel'],
        ja: 'フロントで部屋[へや]の鍵[かぎ]を受[う]け取[と]りました。',
        translation: ['Saya menerima kunci kamar di meja resepsionis.', 'I received my room key at the front desk.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 鍵.', 'Choose the correct reading for 鍵.'],
        '鍵',
        ['かぎ', 'かさ', 'かみ', 'かばん'],
        0,
        [
          ['Benar! 鍵 dibaca かぎ (kunci).', 'Correct! 鍵 is read かぎ (key).'],
          ['かさ adalah payung (傘).', 'かさ is umbrella (傘).'],
          ['かみ adalah kertas (紙).', 'かみ is paper (紙).'],
          ['かばん adalah tas (鞄).', 'かばん is bag (鞄).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Sebelum tidur malam, Anda memastikan pintu depan terkunci rapat.', 'Before going to sleep, you make sure the front door is locked.'],
        '寝[ね]る前[まえ]に玄関[げんかん]の（　）をかけました。',
        ['鍵[かぎ]', '時計[とけい]', '辞書[じしょ]', '写真[しゃしん]'],
        0,
        [
          ['Benar! "Mengunci" dinyatakan dengan 鍵をかける.', 'Correct! "To lock" is expressed as 鍵をかける.'],
          ['時計 adalah jam.', '時計 is a clock/watch.'],
          ['辞書 adalah kamus.', '辞書 is a dictionary.'],
          ['写真 adalah foto.', '写真 is a photo.'],
        ]
      ),
    ],
  },
  {
    id: 'V068',
    meaning: ['telepon seluler (ponsel)', 'cell phone; mobile phone'],
    usage: [
      'Bentuk lengkap dan resmi untuk telepon genggam. Dalam percakapan kasual sering disingkat menjadi 携帯 (けいたい).',
      'Full formal term for a mobile phone. In casual conversation it is commonly shortened to 携帯 (けいたい).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '携帯電話[けいたいでんわ]の番号[ばんごう]', translation: ['nomor telepon seluler', 'mobile phone number'] },
        { ja: '携帯電話[けいたいでんわ]を切[き]る', translation: ['mematikan ponsel', 'to turn off one’s cell phone'] },
      ],
      nuance: [
        {
          compareTerm: 'スマートフォン',
          diff: [
            '携帯電話 mencakup semua ponsel (termasuk ponsel lipat), sedangkan スマートフォン (disingkat スマホ) khusus ponsel pintar layar sentuh.',
            '携帯電話 covers all mobile phones, whereas スマートフォン (shortened to スマホ) specifically means a smartphone.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di bioskop', 'At a movie theater'],
        ja: '映画[えいが]の前[まえ]に携帯電話[けいたいでんわ]の電源[でんげん]を切[き]ってください。',
        translation: ['Sebelum film dimulai, tolong matikan daya telepon seluler.', 'Please turn off your cell phone before the movie starts.'],
      },
      {
        context: ['Mengisi data kontak', 'Filling out contact info'],
        ja: 'ここに携帯電話[けいたいでんわ]の番号[ばんごう]を記入[きにゅう]します。',
        translation: ['Di sini saya mengisi nomor telepon seluler saya.', 'I write my mobile phone number here.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 携帯電話.', 'Choose the correct reading for 携帯電話.'],
        '携帯電話',
        ['けいたいでんわ', 'けいたいでは', 'かいたいでんわ', 'けいだいでんわ'],
        0,
        [
          ['Benar! 携帯 (けいたい) + 電話 (でんわ).', 'Correct! 携帯 (けいたい) + 電話 (でんわ).'],
          ['電話 dibaca でんわ, bukan では.', '電話 is read でんわ, not では.'],
          ['携 dibaca けい, bukan かい.', '携 is read けい, not かい.'],
          ['帯 di sini tak bersuara たい, bukan だい.', '帯 here is voiceless たい, not だい.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Pengumuman di dalam kereta Jepang meminta penumpang mengubah ponsel ke mode senyap.', 'A Japanese train announcement asks passengers to set their phones to silent mode.'],
        '車内[しゃない]では（　）をマナーモードにしてください。',
        ['携帯電話[けいたいでんわ]', '教科書[きょうかしょ]', '消[け]しゴム', '鉛筆[えんぴつ]'],
        0,
        [
          ['Benar! Mode senyap (マナーモード) diatur pada 携帯電話.', 'Correct! Silent mode (マナーモード) applies to a 携帯電話.'],
          ['教科書 adalah buku pelajaran.', '教科書 is a textbook.'],
          ['消しゴム adalah penghapus.', '消しゴム is an eraser.'],
          ['鉛筆 adalah pensil.', '鉛筆 is a pencil.'],
        ]
      ),
    ],
  },
  {
    id: 'V069',
    meaning: ['ponsel pintar (smartphone)', 'smartphone'],
    usage: [
      'Bentuk lengkap untuk smartphone. Dalam percakapan sehari-hari di Jepang, hampir semua orang menyingkatnya menjadi スマホ.',
      'Full form for smartphone. In everyday spoken Japanese, nearly everyone shortens it to スマホ.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'スマートフォンで調[しら]べる', translation: ['mencari informasi lewat smartphone', 'to look something up on a smartphone'] },
        { ja: 'スマートフォンを充電[じゅうでん]する', translation: ['mengisi daya smartphone', 'to charge a smartphone'] },
      ],
    },
    examples: [
      {
        context: ['Mencari rute', 'Checking a route'],
        ja: 'スマートフォンで駅[えき]までの地図[ちず]を見[み]ます。',
        translation: ['Saya melihat peta menuju stasiun di ponsel pintar.', 'I check the map to the station on my smartphone.'],
      },
      {
        context: ['Belajar bahasa', 'Language learning'],
        ja: '毎日[まいにち]スマートフォンで日本語[にほんご]の単語[たんご]を覚[おぼ]えます。',
        translation: ['Setiap hari saya menghafal kosakata bahasa Jepang di smartphone.', 'I memorize Japanese vocabulary on my smartphone every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa bentuk singkatan sehari-hari paling umum untuk スマートフォン di Jepang?', 'What is the most common everyday abbreviation for スマートフォン in Japan?'],
        'スマートフォン',
        ['スマホ', 'スマフ', 'トフォン', 'スマポン'],
        0,
        [
          ['Benar! Penutur Jepang sehari-hari menyebutnya スマホ.', 'Correct! Japanese speakers casually call it スマホ.'],
          ['Bentuk umumnya スマホ, bukan スマフ.', 'The standard abbreviation is スマホ, not スマフ.'],
          ['トフォン bukan singkatan yang dipakai.', 'トフォン is not used.'],
          ['スマポン bukan singkatan baku.', 'スマポン is not standard.'],
        ]
      ),
      bilingualQ(
        ['Anda ingin memindai kode QR tiket di pintu masuk stasiun.', 'You want to scan a ticket QR code at the entrance.'],
        '（　）の画面[がめん]にチケットを表示[ひょうじ]します。',
        ['スマートフォン', 'ノート', '傘[かさ]', '椅子[いす]'],
        0,
        [
          ['Benar! Layar (画面) tiket ditampilkan di スマートフォン.', 'Correct! A digital ticket screen is displayed on a スマートフォン.'],
          ['ノート tidak memiliki layar digital.', 'A notebook has no screen.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
          ['椅子 adalah kursi.', '椅子 is a chair.'],
        ]
      ),
    ],
  },
  {
    id: 'V070',
    meaning: ['komputer pribadi (PC/laptop)', 'personal computer (PC/laptop)'],
    usage: [
      'Singkatan dari パーソナルコンピューター, mencakup komputer meja maupun laptop (ノートパソコン).',
      'Short for パーソナルコンピューター; covers both desktop PCs and laptops (ノートパソコン).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'パソコンを使[つか]う', translation: ['menggunakan komputer', 'to use a computer'] },
        { ja: 'ノートパソコン', translation: ['laptop', 'laptop computer'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor', 'At the office'],
        ja: '会社[かいしゃ]では毎日[まいにち]パソコンでレポートを書[か]きます。',
        translation: ['Di kantor setiap hari saya menulis laporan dengan komputer.', 'At work I write reports on a computer every day.'],
      },
      {
        context: ['Di kafe kerja', 'Working at a café'],
        ja: 'かばんからノートパソコンを出[だ]してメールを送[おく]りました。',
        translation: ['Saya mengeluarkan laptop dari tas lalu mengirim email.', 'I took my laptop out of my bag and sent an email.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata パソコン.', 'Choose the meaning of パソコン.'],
        'パソコン',
        [
          ['komputer pribadi (PC/laptop)', 'personal computer (PC/laptop)'],
          ['kamera digital', 'digital camera'],
          ['paspor', 'passport'],
          ['peta elektronik', 'digital map'],
        ],
        0,
        [
          ['Benar! パソコン adalah singkatan dari パーソナルコンピューター.', 'Correct! パソコン is short for personal computer.'],
          ['Kamera digital adalah デジカメ.', 'A digital camera is デジカメ.'],
          ['Paspor adalah パスポート.', 'A passport is パスポート.'],
          ['Peta adalah 地図.', 'A map is 地図.'],
        ]
      ),
      bilingualQ(
        ['Anda mengetik tugas kuliah menggunakan keyboard.', 'You type a university assignment on a keyboard.'],
        '部屋[へや]で（　）を使[つか]って宿題[しゅくだい]を作[つく]りました。',
        ['パソコン', '傘[かさ]', '鍵[かぎ]', 'ドア'],
        0,
        [
          ['Benar! Mengetik dokumen tugas dilakukan dengan パソコン.', 'Correct! You type assignments on a パソコン.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
          ['鍵 adalah kunci.', '鍵 is a key.'],
          ['ドア adalah pintu.', 'ドア is a door.'],
        ]
      ),
    ],
  },
  {
    id: 'V071',
    meaning: ['kamera', 'camera'],
    usage: [
      'Menyebut alat kamera untuk memotret. Dihitung dengan satuan penggolong 台 (だい) untuk mesin/perangkat elektronik.',
      'Refers to a camera. Counted with the machine/device counter 台 (だい).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'カメラで撮[と]る', translation: ['memotret dengan kamera', 'to shoot with a camera'] },
        { ja: '新[あたら]しいカメラ', translation: ['kamera baru', 'a new camera'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke Kyoto', 'Trip to Kyoto'],
        ja: '旅行[りょこう]に新[あたら]しいカメラを持[も]って行[い]きました。',
        translation: ['Saya membawa kamera baru saat berwisata.', 'I took a new camera on my trip.'],
      },
      {
        context: ['Hobi fotografi', 'Photography hobby'],
        ja: 'このカメラは軽[かる]くてとても使[つか]いやすいです。',
        translation: ['Kamera ini ringan dan sangat mudah digunakan.', 'This camera is light and very easy to use.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Satuan penggolong mana yang dipakai untuk menghitung カメラ?', 'Which counter is used for カメラ?'],
        'カメラ',
        ['台[だい]', '冊[さつ]', '枚[まい]', '本[ほん]'],
        0,
        [
          ['Benar! Perangkat elektronik/mesin dihitung dengan 台 (いちだい・にだい).', 'Correct! Devices and machines are counted with 台.'],
          ['冊 dipakai untuk buku.', '冊 counts books.'],
          ['枚 dipakai untuk benda pipih seperti kertas.', '枚 counts flat sheets like paper.'],
          ['本 dipakai untuk benda panjang seperti pensil.', '本 counts long objects like pencils.'],
        ]
      ),
      bilingualQ(
        ['Anda ingin memotret bunga sakura dengan lensa yang jernih.', 'You want to photograph cherry blossoms with a sharp lens.'],
        'きれいなお花[はな]を（　）で撮[と]りました。',
        ['カメラ', '辞書[じしょ]', '机[つくえ]', '椅子[いす]'],
        0,
        [
          ['Benar! Memotret dilakukan dengan カメラ.', 'Correct! You take pictures with a カメラ.'],
          ['辞書 adalah kamus.', '辞書 is a dictionary.'],
          ['机 adalah meja belajar.', '机 is a desk.'],
          ['椅子 adalah kursi.', '椅子 is a chair.'],
        ]
      ),
    ],
  },
  {
    id: 'V072',
    meaning: ['foto', 'photograph; photo'],
    usage: [
      'Menyebut hasil potret/foto. Selalu berpasangan dengan verba 撮る (とる, memotret), bukan 作る atau 書く.',
      'Refers to a photograph. Idiomatically pairs with 撮る (とる, to take a photo), not 作る or 書く.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '写真[しゃしん]を撮[と]る', translation: ['mengambil foto', 'to take a photo'] },
        { ja: '家族[かぞく]の写真[しゃしん]', translation: ['foto keluarga', 'family photo'] },
      ],
    },
    examples: [
      {
        context: ['Di depan kuil', 'In front of a shrine'],
        ja: 'すみません、ここで写真[しゃしん]を撮[と]ってもいいですか。',
        translation: ['Permisi, bolehkah saya mengambil foto di sini?', 'Excuse me, may I take photos here?'],
      },
      {
        context: ['Berbagi kenangan', 'Sharing memories'],
        ja: '旅行[りょこう]の写真[しゃしん]を友達[ともだち]に見[み]せました。',
        translation: ['Saya memperlihatkan foto liburan kepada teman.', 'I showed my travel photos to a friend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 写真.', 'Choose the correct reading for 写真.'],
        '写真',
        ['しゃしん', 'さしん', 'しゃじん', 'しょしん'],
        0,
        [
          ['Benar! 写 (しゃ) + 真 (しん) = しゃしん.', 'Correct! 写 (しゃ) + 真 (しん) = しゃしん.'],
          ['写 dibaca しゃ, bukan さ.', '写 is read しゃ, not さ.'],
          ['真 tak bersuara しん, bukan じん.', '真 is voiceless しん, not じん.'],
          ['写 dibaca しゃ, bukan しょ.', '写 is read しゃ, not しょ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda meminta tolong wisatawan lain memotret Anda bersama keluarga.', 'You ask a passerby to take a picture of you and your family.'],
        'すみません、一緒[いっしょ]に（　）を撮[と]っていただけますか。',
        ['写真[しゃしん]', '地図[ちず]', '鉛筆[えんぴつ]', '時計[とけい]'],
        0,
        [
          ['Benar! Pasangan alami verba 撮る adalah 写真を撮る.', 'Correct! The natural object of 撮る is 写真を撮る.'],
          ['地図 adalah peta.', '地図 is a map.'],
          ['鉛筆 adalah pensil.', '鉛筆 is a pencil.'],
          ['時計 adalah jam.', '時計 is a clock/watch.'],
        ]
      ),
    ],
  },
  {
    id: 'V073',
    meaning: ['peta', 'map'],
    usage: [
      'Menyebut peta kertas maupun peta digital di aplikasi. Umumnya dipakai bersama 見る (melihat peta) atau 書く (menggambar denah).',
      'Refers to either a paper map or a digital map app. Commonly pairs with 見る (check a map) or 書く (draw a map).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '地図[ちず]を見[み]る', translation: ['melihat peta', 'to look at a map'] },
        { ja: '地図[ちず]を書[か]く', translation: ['menggambar denah/peta', 'to draw a map'] },
      ],
    },
    examples: [
      {
        context: ['Mencari alamat', 'Finding an address'],
        ja: '道[みち]が分[わ]からないので、地図[ちず]を見[み]ながら歩[ある]きます。',
        translation: ['Karena tidak tahu jalannya, saya berjalan sambil melihat peta.', 'Since I do not know the way, I walk while checking the map.'],
      },
      {
        context: ['Mengundang teman', 'Inviting a friend'],
        ja: '駅[えき]から家[いえ]までの簡単[かんたん]な地図[ちず]を書[か]きました。',
        translation: ['Saya menggambar denah sederhana dari stasiun ke rumah.', 'I drew a simple map from the station to my house.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 地図.', 'Choose the correct reading for 地図.'],
        '地図',
        ['ちず', 'じず', 'ちと', 'ちす'],
        0,
        [
          ['Benar! 地 (ち) + 図 (ず) = ちず.', 'Correct! 地 (ち) + 図 (ず) = ちず.'],
          ['地 dibaca ち, bukan じ.', '地 is read ち, not じ.'],
          ['図 dalam kata ini dibaca ず (bukan と).', '図 here is read ず, not と.'],
          ['図 bersuara ず, bukan す.', '図 is voiced ず, not す.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Di pusat informasi wisata, Anda mengambil selebaran arah jalan kota.', 'At the tourist information desk, you pick up a city street guide.'],
        '案内所[あんないじょ]で京都[きょうと]の（　）をもらいました。',
        ['地図[ちず]', '鍵[かぎ]', 'ペン', '窓[まど]'],
        0,
        [
          ['Benar! Pusat informasi membagikan 地図 (peta).', 'Correct! Tourist info desks hand out a 地図 (map).'],
          ['鍵 berarti kunci.', '鍵 means key.'],
          ['ペン berarti pena.', 'ペン means pen.'],
          ['窓 berarti jendela.', '窓 means window.'],
        ]
      ),
    ],
  },
  {
    id: 'V074',
    meaning: ['ruang kelas', 'classroom'],
    usage: [
      'Menyebut ruang belajar di sekolah, universitas, atau tempat kursus (termasuk lembaga kursus seperti 日本語教室 = kelas/kursus bahasa Jepang).',
      'Refers to a school or university classroom, and can also refer to a course or workshop (e.g., 日本語教室, Japanese class).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '教室[きょうしつ]に入[はい]る', translation: ['masuk ke ruang kelas', 'to enter the classroom'] },
        { ja: '日本語[にほんご]教室[きょうしつ]', translation: ['kelas/kursus bahasa Jepang', 'Japanese language class'] },
      ],
    },
    examples: [
      {
        context: ['Di sekolah', 'At school'],
        ja: 'この教室[きょうしつ]は窓[まど]が大[おお]きくて明[あか]るいです。',
        translation: ['Ruang kelas ini jendelanya besar dan terang.', 'This classroom has big windows and is bright.'],
      },
      {
        context: ['Setelah bel istirahat', 'After the recess bell'],
        ja: '学生[がくせい]たちはみんな教室[きょうしつ]に戻[もど]りました。',
        translation: ['Para siswa semuanya sudah kembali ke ruang kelas.', 'All the students returned to the classroom.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 教室.', 'Choose the correct reading for 教室.'],
        '教室',
        ['きょうしつ', 'きょしつ', 'きょうじつ', 'きょうちつ'],
        0,
        [
          ['Benar! 教 (きょう) + 室 (しつ) = きょうしつ.', 'Correct! 教 (きょう) + 室 (しつ) = きょうしつ.'],
          ['教 memakai vokal panjang きょう.', '教 has a long vowel きょう.'],
          ['室 tak bersuara しつ, bukan じつ.', '室 is voiceless しつ, not じつ.'],
          ['室 dibaca しつ, bukan ちつ.', '室 is read しつ, not ちつ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Guru datang lebih awal untuk menyalakan lampu di ruang belajar.', 'The teacher arrives early to turn on the lights in the room where class is held.'],
        '先生[せんせい]は八時[はちじ]に（　）に入[はい]りました。',
        ['教室[きょうしつ]', '教科書[きょうかしょ]', '鞄[かばん]', '辞書[じしょ]'],
        0,
        [
          ['Benar! Ruangan tempat guru mengajar adalah 教室.', 'Correct! The room a teacher enters to teach is a 教室.'],
          ['教科書 adalah buku pelajaran.', '教科書 is a textbook.'],
          ['鞄 adalah tas.', '鞄 is a bag.'],
          ['辞書 adalah kamus.', '辞書 is a dictionary.'],
        ]
      ),
    ],
  },
  {
    id: 'V075',
    meaning: ['jendela', 'window'],
    usage: [
      'Menyebut jendela ruangan, rumah, maupun kereta/pesawat. Sering berpasangan dengan 開ける (membuka) dan 閉める (menutup).',
      'Refers to a window of a room, house, train, or plane. Commonly pairs with 開ける (open) and 閉める (close).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '窓[まど]を開[あ]ける', translation: ['membuka jendela', 'to open a window'] },
        { ja: '窓[まど]を閉[し]める', translation: ['menutup jendela', 'to close a window'] },
        { ja: '窓[まど]のそば', translation: ['di dekat jendela', 'by the window'] },
      ],
    },
    examples: [
      {
        context: ['Udara pengap', 'Stuffy room'],
        ja: '部屋[へや]が少[すこ]し暑[あつ]いので、窓[まど]を開[あ]けましょう。',
        translation: ['Karena kamar agak panas, mari kita buka jendelanya.', 'The room is a bit warm, so let’s open the window.'],
      },
      {
        context: ['Di kereta cepat', 'On the bullet train'],
        ja: '窓[まど]の外[そと]から富士山[ふじさん]が見[み]えました。',
        translation: ['Dari luar jendela terlihat Gunung Fuji.', 'Mount Fuji was visible outside the window.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 窓[まど].', 'Choose the meaning of 窓[まど].'],
        '窓[まど]',
        [
          ['jendela', 'window'],
          ['pintu', 'door'],
          ['kursi', 'chair'],
          ['dinding', 'wall'],
        ],
        0,
        [
          ['Benar! 窓 berarti jendela.', 'Correct! 窓 means window.'],
          ['Pintu adalah ドア atau 戸.', 'Door is ドア or 戸.'],
          ['Kursi adalah 椅子.', 'Chair is 椅子.'],
          ['Dinding adalah 壁.', 'Wall is 壁.'],
        ]
      ),
      bilingualQ(
        ['Angin dingin bertiup kencang dari luar ke dalam ruang kelas.', 'Cold wind blows strongly from outside into the classroom.'],
        '寒[さむ]いですから、（　）を閉[し]めてください。',
        ['窓[まど]', '本[ほん]', '地図[ちず]', '写真[しゃしん]'],
        0,
        [
          ['Benar! Saat dingin kita menutup 窓 (jendela).', 'Correct! When it is cold, you close the 窓 (window).'],
          ['本 adalah buku.', '本 is a book.'],
          ['地図 adalah peta.', '地図 is a map.'],
          ['写真 adalah foto.', '写真 is a photo.'],
        ]
      ),
    ],
  },
  {
    id: 'V076',
    meaning: ['pintu', 'door'],
    usage: [
      'Menyebut pintu bergaya modern (pintu ruangan, mobil, kereta, lift). Untuk pintu geser tradisional Jepang dipakai 戸 (と) atau ふすま.',
      'Refers to modern doors (room, car, train, elevator). Traditional Japanese sliding doors use 戸 (と) or ふすま.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ドアを開[あ]ける', translation: ['membuka pintu', 'to open a door'] },
        { ja: 'ドアが閉[し]まる', translation: ['pintu menutup', 'the door closes'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun kereta', 'At the train station'],
        ja: '間[ま]もなくドアが閉[し]まります。ご注意ください。',
        translation: ['Sebentar lagi pintu akan tertutup. Harap berhati-hati.', 'The doors will close shortly. Please be careful.'],
      },
      {
        context: ['Bertamu ke ruang guru', 'Visiting the faculty room'],
        ja: 'ドアをノックしてから教室[きょうしつ]に入[はい]ります。',
        translation: ['Saya mengetuk pintu terlebih dahulu sebelum masuk ruangan.', 'I knock on the door before entering the room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata ドア.', 'Choose the meaning of ドア.'],
        'ドア',
        [
          ['pintu', 'door'],
          ['jendela', 'window'],
          ['meja', 'desk'],
          ['lantai', 'floor'],
        ],
        0,
        [
          ['Benar! ドア serapan dari bahasa Inggris "door".', 'Correct! ドア is borrowed from English "door".'],
          ['Jendela adalah 窓.', 'Window is 窓.'],
          ['Meja adalah 机.', 'Desk is 机.'],
          ['Lantai adalah 床 (ゆか).', 'Floor is 床.'],
        ]
      ),
      bilingualQ(
        ['Kedua tangan Anda penuh membawa buku saat keluar ruangan.', 'Both of your hands are full of books as you leave the room.'],
        'すみません、（　）を開[あ]けていただけますか。',
        ['ドア', '鉛筆[えんぴつ]', '時計[とけい]', '紙[かみ]'],
        0,
        [
          ['Benar! Anda meminta tolong membukakan ドア.', 'Correct! You ask someone to open the ドア.'],
          ['鉛筆 berarti pensil.', '鉛筆 means pencil.'],
          ['時計 berarti jam.', '時計 means watch/clock.'],
          ['紙 berarti kertas.', '紙 means paper.'],
        ]
      ),
    ],
  },
  {
    id: 'V077',
    meaning: ['pintu masuk', 'entrance'],
    usage: [
      'Menyebut akses masuk gedung, stasiun, toko, atau taman. Perhatikan bunyinya いりぐち (口 mengalami rendaku menjadi ぐち).',
      'Refers to the entrance of a building, station, shop, or park. Note the reading いりぐち (口 voices to ぐち).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '入口[いりぐち]で待[ま]つ', translation: ['menunggu di pintu masuk', 'to wait at the entrance'] },
        { ja: '正面[しょうめん]入口[いりぐち]', translation: ['pintu masuk utama', 'main entrance'] },
      ],
      nuance: [
        {
          compareTerm: '出口',
          compareReading: 'でぐち',
          diff: [
            '入口 (いりぐち) = pintu masuk, lawan katanya adalah 出口 (でぐち) = pintu keluar.',
            '入口 (いりぐち) is entrance; its direct antonym is 出口 (でぐち), exit.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Janji bertemu', 'Meeting up'],
        ja: '十時[じゅうじ]にデパートの入口[いりぐち]で会[あ]いましょう。',
        translation: ['Mari kita bertemu di pintu masuk pusat perbelanjaan pukul sepuluh.', 'Let’s meet at the department store entrance at ten o’clock.'],
      },
      {
        context: ['Di museum', 'At a museum'],
        ja: '入口[いりぐち]でチケットを見[み]せてから入[はい]ります。',
        translation: ['Saya menunjukkan tiket di pintu masuk sebelum masuk.', 'I show my ticket at the entrance before going in.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 入口.', 'Choose the correct reading for 入口.'],
        '入口',
        ['いりぐち', 'いりくち', 'はいりぐち', 'にゅうこう'],
        0,
        [
          ['Benar! 入 (いり) + 口 (ぐち) = いりぐち.', 'Correct! 入口 is read いりぐち.'],
          ['口 mengalami rendaku menjadi ぐち.', '口 voices to ぐち through rendaku.'],
          ['Tidak dibaca はいりぐち.', 'It is not read はいりぐち.'],
          ['Sebagai papan penunjuk pintu masuk, bacaannya selalu いりぐち.', 'For an entrance sign, it is always read いりぐち.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda baru datang ke gedung pameran dan mencari tempat mulai masuk.', 'You arrive at an exhibition hall and look for where to enter.'],
        'この建物[たてもの]の（　）は右側[みぎがわ]にあります。',
        ['入口[いりぐち]', '机[つくえ]', 'カメラ', 'ノート'],
        0,
        [
          ['Benar! Akses masuk gedung adalah 入口.', 'Correct! A building’s access point is the 入口.'],
          ['机 adalah meja belajar.', '机 is a desk.'],
          ['カメラ adalah kamera.', 'カメラ is a camera.'],
          ['ノート adalah buku catatan.', 'ノート is a notebook.'],
        ]
      ),
    ],
  },
  {
    id: 'V078',
    meaning: ['pintu keluar', 'exit'],
    usage: [
      'Menyebut pintu keluar stasiun, gedung, atau jalan tol (misalnya 東口, 南出口).口 mengalami rendaku menjadi ぐち: でぐち.',
      'Refers to the exit of a station, building, or highway. 口 voices to ぐち: でぐち.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '非常[ひじょう]出口[でぐち]', translation: ['pintu keluar darurat', 'emergency exit'] },
        { ja: '出口[でぐち]へ向[む]かう', translation: ['menuju pintu keluar', 'to head toward the exit'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun bawah tanah', 'At a subway station'],
        ja: '三番[さんばん]の出口[でぐち]を出[で]ると、すぐ図書館[としょかん]です。',
        translation: ['Begitu keluar dari pintu keluar nomor 3, langsung tampak perpustakaan.', 'As soon as you leave Exit 3, the library is right there.'],
      },
      {
        context: ['Di bioskop', 'At the cinema'],
        ja: '映画[えいが]が終[お]わって、みんなで出口[でぐち]へ向[む]かいました。',
        translation: ['Setelah film selesai, semua orang berjalan menuju pintu keluar.', 'After the movie ended, everyone headed toward the exit.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 出口.', 'Choose the correct reading for 出口.'],
        '出口',
        ['でぐち', 'でくち', 'しゅっこう', 'だぐち'],
        0,
        [
          ['Benar! 出 (で) + 口 (ぐち) = でぐち.', 'Correct! 出口 is read でぐち.'],
          ['口 bersuara ぐち karena rendaku.', '口 voices to ぐち.'],
          ['Pintu keluar selalu dibaca でぐち.', 'An exit is always read でぐち.'],
          ['出 dibaca で, bukan だ.', '出 is read で, not だ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Setelah selesai berbelanja di mal besar, Anda mencari jalan keluar menuju halte bus.', 'After shopping in a large mall, you look for the way out to the bus stop.'],
        'すみません、バス停[てい]に近[ちか]い（　）はどこですか。',
        ['出口[でぐち]', '辞書[じしょ]', '鉛筆[えんぴつ]', '傘[かさ]'],
        0,
        [
          ['Benar! Untuk keluar menuju halte bus, Anda mencari 出口.', 'Correct! To leave toward the bus stop, you look for the 出口.'],
          ['辞書 adalah kamus.', '辞書 is a dictionary.'],
          ['鉛筆 adalah pensil.', '鉛筆 is a pencil.'],
          ['傘 adalah payung.', '傘 is an umbrella.'],
        ]
      ),
    ],
  },
  {
    id: 'V079',
    meaning: ['tentang apa; jenis apa', 'about what; what kind of'],
    usage: [
      'Diikuti kata benda untuk menanyakan isi, topik, atau bahan suatu benda (misalnya 何の本 = buku tentang apa). Selalu dibaca なんの (bukan なにの).',
      'Placed before a noun to ask about its topic, content, or type (e.g., 何の本 = a book about what). Always read なんの (never なにの).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '何[なん]の本[ほん]', translation: ['buku tentang apa', 'a book about what'] },
        { ja: '何[なん]の鍵[かぎ]', translation: ['kunci untuk apa', 'a key to what'] },
      ],
      trap: {
        wrong: ['これはなにの本[ほん]ですか', 'これはなにの本[ほん]ですか'],
        right: ['これは何[なん]の本[ほん]ですか', 'これは何[なん]の本[ほん]ですか'],
        note: [
          'Di depan partikel の (bunyi n), 何 selalu dibaca なん, bukan なに.',
          'Before the particle の (an n-sound), 何 is always read なん, never なに.',
        ],
      },
    },
    examples: [
      {
        context: ['Di toko buku', 'At a bookstore'],
        ja: 'それは何[なん]の本[ほん]ですか。料理[りょうり]の本[ほん]ですか。',
        translation: ['Itu buku tentang apa? Buku memasak?', 'What is that book about? Is it a cookbook?'],
      },
      {
        context: ['Menemukan kunci', 'Finding a key'],
        ja: '机[つくえ]の上[うえ]の鍵[かぎ]は何[なん]の鍵[かぎ]ですか。',
        translation: ['Kunci di atas meja itu kunci untuk apa?', 'What is the key on the desk for?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana bacaan yang tepat untuk 何の?', 'What is the correct reading of 何の?'],
        '何の',
        ['なんの', 'なにの', 'だれの', 'どの'],
        0,
        [
          ['Benar! Sebelum の, 何 selalu dibaca なん → なんの.', 'Correct! Before の, 何 is always read なん → なんの.'],
          ['なにの tidak alami dalam bahasa Jepang baku.', 'なにの is unnatural in standard Japanese.'],
          ['だれの adalah 誰の ("milik siapa").', 'だれの is 誰の ("whose").'],
          ['どの berarti "yang mana".', 'どの means "which".'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Teman Anda membaca majalah tebal dan Anda penasaran topiknya.', 'Your friend is reading a thick magazine and you are curious about its topic.'],
        'それは（　）雑誌[ざっし]ですか。',
        ['何[なん]の', '誰[だれ]の', 'どこ', 'どれ'],
        0,
        [
          ['Benar! Menanyakan topik/isi majalah memakai 何の雑誌.', 'Correct! Asking what a magazine is about uses 何の雑誌.'],
          ['誰の menanyakan pemilik majalah, bukan topiknya.', '誰の asks whose magazine it is, not its topic.'],
          ['どこ menanyakan tempat.', 'どこ asks where.'],
          ['どれ tidak bisa langsung mendampingi 雑誌.', 'どれ cannot directly modify 雑誌.'],
        ]
      ),
    ],
  },
  {
    id: 'V080',
    meaning: ['milik siapa', 'whose'],
    usage: [
      'Menanyakan pemilik suatu benda. Dapat diikuti kata benda (誰の傘ですか) atau berdiri sebelum ですか bila bendanya sudah disebut sebagai topik (この傘は誰のですか).',
      'Asks who owns an object. Can precede a noun (誰の傘ですか) or stand directly before ですか when the item is already the topic (この傘は誰のですか).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '誰[だれ]の傘[かさ]ですか', translation: ['payung milik siapa?', 'whose umbrella is it?'] },
        { ja: 'これは誰[だれ]のですか', translation: ['ini milik siapa?', 'whose is this?'] },
      ],
    },
    examples: [
      {
        context: ['Barang tertinggal', 'Lost and found'],
        ja: 'すみません、この黒[くろ]いかばんは誰[だれ]のですか。',
        translation: ['Permisi, tas hitam ini milik siapa?', 'Excuse me, whose black bag is this?'],
      },
      {
        context: ['Di meja kelas', 'At a classroom desk'],
        ja: 'そこに置[お]いてある辞書[じしょ]は誰[だれ]の辞書[じしょ]ですか。',
        translation: ['Kamus yang diletakkan di situ kamus milik siapa?', 'Whose dictionary is the one placed there?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 誰の.', 'Choose the correct meaning of 誰の.'],
        '誰の',
        [
          ['milik siapa', 'whose'],
          ['tentang apa', 'about what'],
          ['di mana', 'where'],
          ['yang mana', 'which one'],
        ],
        0,
        [
          ['Benar! 誰 (siapa) + の (kepemilikan) = milik siapa.', 'Correct! 誰 (who) + の (possessive) = whose.'],
          ['"Tentang apa" adalah 何の.', '"About what" is 何の.'],
          ['"Di mana" adalah どこ.', '"Where" is どこ.'],
          ['"Yang mana" adalah どれ / どの.', '"Which" is どれ / どの.'],
        ]
      ),
      bilingualQ(
        ['Anda menemukan jam tangan tertinggal di kursi kelas dan bertanya siapa pemiliknya.', 'You find a watch left behind on a classroom chair and ask who owns it.'],
        'この時計[とけい]は（　）ですか。',
        ['誰[だれ]の', '何[なん]の', 'どこ', 'どれ'],
        0,
        [
          ['Benar! Menanyakan pemilik jam tangan memakai 誰の.', 'Correct! Asking who owns the watch uses 誰の.'],
          ['何の menanyakan jenis/isi, bukan pemilik.', '何の asks about kind/content, not owner.'],
          ['どこ menanyakan tempat.', 'どこ asks where.'],
          ['どれ menanyakan pilihan benda.', 'どれ asks which item.'],
        ]
      ),
    ],
  },
];
