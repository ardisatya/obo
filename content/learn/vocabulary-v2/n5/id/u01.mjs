// Obo Vocabulary v2 • JLPT N5 • Unit 01 (Bahasa Indonesia)
const q = (prompt, stem, options, answer, feedback, extra = {}) => ({ prompt, stem, options, answer, feedback, ...extra });

export default [
  {
    id: 'V001',
    meaning: 'saya; aku',
    usage: 'Kata ganti diri yang netral dan aman dipakai di situasi sopan maupun sehari-hari. Dalam bahasa Jepang alami, 私[わたし] sering dihilangkan bila konteks pembicara sudah jelas.',
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      pitch: { pattern: 'わたし', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '私[わたし]は〜です', translation: 'saya adalah ~' },
        { ja: '私[わたし]の名前[なまえ]', translation: 'nama saya' },
      ],
      trap: {
        wrong: '私[わたし]はリナです。私[わたし]は学生[がくせい]です。',
        right: '私[わたし]はリナです。学生[がくせい]です。',
        note: 'Mengulang 私[わたし]は di setiap kalimat terdengar kaku. Cukup sebut sekali di awal topik.',
      },
    },
    examples: [
      { context: 'Perkenalan', ja: '私[わたし]はリナです。よろしくお願[ねが]いします。', translation: 'Saya Rina. Senang berkenalan dengan Anda.' },
      { context: 'Kepemilikan', ja: 'これは私[わたし]の辞書[じしょ]です。', translation: 'Ini kamus milik saya.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk kata bergaris berikut.', '私[わたし]', ['わたし', 'あなた', 'かれ', 'ひと'], 0,
        ['Tepat! 私 dibaca わたし (atau わたくし dalam ragam sangat formal).', 'あなた adalah kata ganti untuk lawan bicara.', 'かれ berarti dia (laki-laki), ditulis 彼.', 'ひと adalah bacaan 人 (orang).'],
        { hideFurigana: true, skill: 'form' }),
      q('Lengkapi kalimat kepemilikan buku milik pembicara sendiri.', 'あの本[ほん]は（　）のです。', ['あなた', '私[わたし]', 'あの人[ひと]', '誰[だれ]'], 1,
        ['あなた berarti milik Anda, bukan pembicara.', 'Tepat! 私[わたし]の menyatakan milik saya.', 'あの人[ひと] merujuk kepada orang ketiga di kejauhan.', '誰[だれ] dipakai untuk menanyakan siapa.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V002',
    meaning: 'Anda; kamu',
    usage: 'Kata ganti untuk lawan bicara. Namun di Jepang, memanggil orang yang sudah diketahui namanya dengan あなた bisa terdengar dingin atau terlalu langsung — gunakan (Nama)+さん.',
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      pitch: { pattern: 'あな↓た', downstep: 2, label: 'Nakadaka [2]' },
      collocations: [
        { ja: 'あなたの名前[なまえ]', translation: 'nama Anda' },
        { ja: 'あなたは〜ですか', translation: 'apakah Anda ~?' },
      ],
      trap: {
        wrong: '田中[たなか]さん、あなたは学生[がくせい]ですか。',
        right: '田中[たなか]さんは学生[がくせい]ですか。',
        note: 'Jika sudah tahu nama lawan bicara (mis. 田中[たなか]さん), ganti あなた dengan namanya agar terdengar sopan dan akrab.',
      },
    },
    examples: [
      { context: 'Pertanyaan umum', ja: 'あなたは学生[がくせい]ですか。', translation: 'Apakah Anda seorang pelajar?' },
      { context: 'Kuesioner / formulir', ja: 'あなたの国[くに]はどちらですか。', translation: 'Negara asal Anda di mana?' },
    ],
    questions: [
      q('Siapa yang dirujuk oleh kata ini?', 'あなた', ['pembicara sendiri', 'lawan bicara', 'orang di kejauhan', 'anggota keluarga'], 1,
        ['Pembicara sendiri memakai 私[わたし].', 'Tepat! あなた merujuk kepada lawan bicara.', 'Orang di kejauhan memakai あの人[ひと].', 'Kata ini tidak khusus merujuk anggota keluarga.'],
        { skill: 'meaning' }),
      q('Pilih ungkapan paling alami saat sudah mengetahui nama lawan bicara adalah Tanaka.', '（　）は会社員[かいしゃいん]ですか。', ['あなた', '田中[たなか]さん', '私[わたし]', '誰[だれ]'], 1,
        ['Memakai あなた padahal sudah tahu namanya terasa kurang alami dalam percakapan Jepang.', 'Tepat! Menyebut nama + さん lebih sopan dan alami dibanding あなた.', '私[わたし] merujuk pada diri sendiri.', '誰[だれ] menanyakan siapa, tidak cocok dengan pertanyaan ini.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V003',
    meaning: 'orang itu',
    usage: 'Menunjuk pihak ketiga yang agak jauh dari pembicara dan lawan bicara, atau orang tertentu yang sama-sama dikenal. Bentuk lebih hormatnya adalah あの方[かた].',
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      pitch: { pattern: 'あのひと', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'あの人[ひと]は誰[だれ]ですか', translation: 'siapa orang itu?' },
        { ja: 'あの人[ひと]は〜さんです', translation: 'orang itu adalah Saudara ~' },
      ],
      nuance: [
        { compareTerm: 'あの方[かた]', compareReading: 'あのかた', diff: 'Bentuk lebih sopan dan hormat dari あの人[ひと], dipakai untuk guru, atasan, atau tamu.' },
      ],
    },
    examples: [
      { context: 'Percakapan', ja: 'あの人[ひと]は日本語[にほんご]の先生[せんせい]です。', translation: 'Orang itu adalah guru bahasa Jepang.' },
      { context: 'Bertanya identitas', ja: 'すみません、あの人[ひと]は誰[だれ]ですか。', translation: 'Permisi, siapa orang itu?' },
    ],
    questions: [
      q('Pilih cara baca yang benar untuk ungkapan berikut.', 'あの人[ひと]', ['あのじん', 'あのひと', 'あのにん', 'あのかた'], 1,
        ['じん dipakai pada akhiran kebangsaan seperti 日本人[にほんじん].', 'Tepat! 人 berdiri sendiri dibaca ひと.', 'にん dipakai pada hitungan orang atau beberapa kata majemuk.', 'かた adalah bacaan 方 (bentuk hormat), bukan 人.'],
        { hideFurigana: true, skill: 'form' }),
      q('Anda menunjuk seorang tamu di seberang lobi. Lengkapi kalimat perkenalannya.', '（　）はイギリスから来[き]ました。', ['名前[なまえ]', '仕事[しごと]', 'あの人[ひと]', '学校[がっこう]'], 2,
        ['名前[なまえ] berarti nama, bukan subjek orang.', '仕事[しごと] berarti pekerjaan.', 'Tepat! あの人[ひと] menunjuk orang di seberang ruangan.', '学校[がっこう] berarti sekolah.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V004',
    meaning: 'Jepang',
    usage: 'Nama negara Jepang. Dalam percakapan sehari-hari lazim dibaca にほん; bacaan にっぽん juga digunakan terutama pada konteks resmi, olahraga, atau penekanan.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'にほ↓ん', downstep: 2, label: 'Odaka [2]' },
      collocations: [
        { ja: '日本[にほん]から来[き]ました', translation: 'datang/berasal dari Jepang' },
        { ja: '日本[にほん]の大学[だいがく]', translation: 'universitas di Jepang' },
      ],
      nuance: [
        { compareTerm: '日本語[にほんご]', compareReading: 'にほんご', diff: 'Tambahkan 語[ご] untuk menyebut bahasa Jepang.' },
        { compareTerm: '日本人[にほんじん]', compareReading: 'にほんじん', diff: 'Tambahkan 人[じん] untuk menyebut orang Jepang.' },
      ],
    },
    examples: [
      { context: 'Asal negara', ja: '私[わたし]は日本[にほん]から来[き]ました。', translation: 'Saya berasal dari Jepang.' },
      { context: 'Lokasi', ja: '兄[あに]は日本[にほん]で働[はたら]いています。', translation: 'Kakak laki-laki saya bekerja di Jepang.' },
    ],
    questions: [
      q('Pilih bacaan lazim untuk nama negara ini.', '日本[にほん]', ['にちほん', 'にほん', 'ひもと', 'にほんじん'], 1,
        ['にちほん bukan bacaan nama negara Jepang.', 'Tepat! 日本 dibaca にほん (atau にっぽん).', 'Membaca tiap kanji terpisah menghasilkan bacaan yang keliru.', 'にほんじん berarti orang Jepang (日本人).'],
        { hideFurigana: true, skill: 'form' }),
      q('Lengkapi kalimat yang menyatakan tinggal di Jepang.', '来年[らいねん]、（　）に住[す]みます。', ['中国[ちゅうごく]', '韓国[かんこく]', '日本[にほん]', 'アメリカ'], 2,
        ['中国[ちゅうごく] berarti Tiongkok.', '韓国[かんこく] berarti Korea Selatan.', 'Tepat! 日本[にほん] berarti Jepang.', 'アメリカ berarti Amerika Serikat.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V005',
    meaning: 'orang Jepang',
    usage: 'Pola (Nama Negara) + 人[じん] menyatakan kewarganegaraan atau kebangsaan. Akhiran 人 di sini selalu dibaca じん, bukan ひと.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'にほんじ↓ん', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '日本人[にほんじん]の友達[ともだち]', translation: 'teman orang Jepang' },
        { ja: '日本人[にほんじん]です', translation: 'adalah orang Jepang' },
      ],
      trap: {
        wrong: 'にほんひと',
        right: 'にほんじん',
        note: 'Akhiran 人 untuk kebangsaan dibaca じん (mis. インドネシア人[じん], アメリカ人[じん]), bukan ひと.',
      },
    },
    examples: [
      { context: 'Identitas', ja: '田中[たなか]さんは日本人[にほんじん]です。', translation: 'Tanaka adalah orang Jepang.' },
      { context: 'Percakapan', ja: '日本人[にほんじん]の友達[ともだち]がたくさんいます。', translation: 'Saya punya banyak teman orang Jepang.' },
    ],
    questions: [
      q('Bagaimana cara membaca kata untuk orang Jepang berikut?', '日本人[にほんじん]', ['にほんひと', 'にほんにん', 'にほんじん', 'にちほんじん'], 2,
        ['Akhiran kebangsaan memakai bacaan じん, bukan ひと.', 'にん tidak dipakai untuk akhiran kebangsaan.', 'Tepat! 日本人 dibaca にほんじん.', '日本 dibaca にほん, bukan にちほん.'],
        { hideFurigana: true, skill: 'form' }),
      q('Sato adalah guru berkebangsaan Jepang. Lengkapi kalimatnya.', '佐藤[さとう]先生[せんせい]は（　）です。', ['日本[にほん]', '外国人[がいこくじん]', '国[くに]', '日本人[にほんじん]'], 3,
        ['日本[にほん] adalah nama negaranya, bukan orangnya.', '外国人[がいこくじん] berarti orang asing secara umum.', '国[くに] berarti negara.', 'Tepat! 日本人[にほんじん] menyatakan orang Jepang.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V006',
    meaning: 'orang asing',
    usage: 'Menyebut orang dari negara lain relatif terhadap negara yang sedang dibicarakan (di Jepang berarti warga non-Jepang). Kata ini tidak menyebutkan satu kebangsaan spesifik.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'がいこくじ↓ん', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '外国人[がいこくじん]の学生[がくせい]', translation: 'pelajar asing' },
        { ja: '外国人[がいこくじん]旅行者[りょこうしゃ]', translation: 'wisatawan asing' },
      ],
    },
    examples: [
      { context: 'Kampus', ja: 'この大学[だいがく]には外国人[がいこくじん]の学生[がくせい]が多[おお]いです。', translation: 'Di universitas ini ada banyak pelajar asing.' },
      { context: 'Kota', ja: '駅[えき]で外国人[がいこくじん]に道[みち]を聞[き]かれました。', translation: 'Saya ditanya arah jalan oleh orang asing di stasiun.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk kata berikut.', '外国人[がいこくじん]', ['そとくにひと', 'がいこくひと', 'がいこくじん', 'かいこくじん'], 2,
        ['Kata majemuk ini memakai bacaan on がい・こく・じん.', 'Akhiran 人 untuk kewarganegaraan dibaca じん.', 'Tepat! 外国人 dibaca がいこくじん.', '外 diawali bunyi bersuara がい, bukan かい.'],
        { hideFurigana: true, skill: 'form' }),
      q('Pilih ungkapan untuk "guru asing".', '', ['外国人[がいこくじん]の先生[せんせい]', '日本[にほん]の学校[がっこう]', '先生[せんせい]の名前[なまえ]', '国[くに]の仕事[しごと]'], 0,
        ['Tepat! 外国人[がいこくじん]の先生[せんせい] berarti guru asing.', 'Ini berarti sekolah di Jepang.', 'Ini berarti nama guru.', 'Ini berarti pekerjaan negara.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V007',
    meaning: 'Amerika Serikat',
    usage: 'Nama serapan katakana yang lazim digunakan sehari-hari untuk Amerika Serikat. Untuk menyebut orang Amerika, tambahkan 人[じん]: アメリカ人[じん].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'アメリカ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'アメリカから来[き]ました', translation: 'berasal dari Amerika Serikat' },
        { ja: 'アメリカ人[じん]', translation: 'orang Amerika' },
      ],
    },
    examples: [
      { context: 'Perkenalan', ja: 'マイクさんはアメリカから来[き]ました。', translation: 'Mike berasal dari Amerika Serikat.' },
      { context: 'Rencana', ja: '来年[らいねん]、アメリカへ留学[りゅうがく]します。', translation: 'Tahun depan saya akan belajar ke Amerika Serikat.' },
    ],
    questions: [
      q('Negara mana yang dimaksud oleh kata katakana ini?', 'アメリカ', ['Britania Raya', 'Indonesia', 'Amerika Serikat', 'Korea Selatan'], 2,
        ['Britania Raya ditulis イギリス.', 'Indonesia ditulis インドネシア.', 'Tepat! アメリカ lazim merujuk kepada Amerika Serikat.', 'Korea Selatan ditulis 韓国[かんこく].'],
        { skill: 'meaning' }),
      q('John adalah orang Amerika. Lengkapi kalimatnya.', 'ジョンさんは（　）人[じん]です。', ['イギリス', 'インドネシア', 'アメリカ', '日本[にほん]'], 2,
        ['イギリス berarti Britania Raya.', 'インドネシア berarti Indonesia.', 'Tepat! アメリカ人[じん] berarti orang Amerika.', '日本[にほん] berarti Jepang.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V008',
    meaning: 'Britania Raya; Inggris',
    usage: 'Nama katakana lazim untuk Britania Raya (berasal dari kata Portugis "Inglês"). Untuk bahasa Inggris tetap digunakan 英語[えいご], bukan イギリス語.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'イギリス', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'イギリスから来[き]ました', translation: 'berasal dari Inggris/Britania Raya' },
        { ja: 'イギリス人[じん]', translation: 'orang Inggris/Britania Raya' },
      ],
      trap: {
        wrong: 'イギリス語[ご]',
        right: '英語[えいご]',
        note: 'Negaranya disebut イギリス, tetapi bahasa Inggris disebut 英語[えいご].',
      },
    },
    examples: [
      { context: 'Asal negara', ja: 'エマさんはイギリスから来[き]ました。', translation: 'Emma berasal dari Britania Raya.' },
      { context: 'Perjalanan', ja: '夏休[なつやす]みにイギリスへ行[い]きたいです。', translation: 'Saat liburan musim panas saya ingin pergi ke Inggris.' },
    ],
    questions: [
      q('Apa arti kata berikut?', 'イギリス', ['Britania Raya', 'Amerika Serikat', 'Tiongkok', 'Indonesia'], 0,
        ['Tepat! イギリス berarti Britania Raya / Inggris.', 'Amerika Serikat adalah アメリカ.', 'Tiongkok adalah 中国[ちゅうごく].', 'Indonesia adalah インドネシア.'],
        { skill: 'meaning' }),
      q('Pilih kalimat yang memperkenalkan asal dari Britania Raya.', '', ['アメリカ出身[しゅっしん]です。', 'イギリス出身[しゅっしん]です。', '韓国[かんこく]出身[しゅっしん]です。', '中国[ちゅうごく]出身[しゅっしん]です。'], 1,
        ['Ini menyatakan asal Amerika Serikat.', 'Tepat! Kalimat ini menyebut asal Britania Raya.', 'Ini menyatakan asal Korea Selatan.', 'Ini menyatakan asal Tiongkok.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V009',
    meaning: 'Tiongkok; China',
    usage: 'Nama negara Tiongkok, dibaca ちゅうごく. Perhatikan vokal panjang pada suku kata pertama ちゅう dan bunyi bersuara ごく.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'ちゅ↓うごく', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '中国[ちゅうごく]語[ご]', translation: 'bahasa Mandarin/Tionghoa' },
        { ja: '中国[ちゅうごく]料理[りょうり]', translation: 'masakan Tionghoa' },
      ],
      trap: {
        wrong: 'ちゅごく / ちゅうこく',
        right: 'ちゅうごく',
        note: 'Jangan memendekkan ちゅう menjadi ちゅ, dan perhatikan rendaku 国 menjadi ごく.',
      },
    },
    examples: [
      { context: 'Asal negara', ja: 'ワンさんは中国[ちゅうごく]から来[き]ました。', translation: 'Wang berasal dari Tiongkok.' },
      { context: 'Hobi / makanan', ja: '私[わたし]は中国[ちゅうごく]料理[りょうり]が好[す]きです。', translation: 'Saya suka masakan Tionghoa.' },
    ],
    questions: [
      q('Pilih cara baca yang benar untuk nama negara ini.', '中国[ちゅうごく]', ['ちゅごく', 'ちゅうこく', 'ちゅうごく', 'なかぐに'], 2,
        ['Suku kata pertama memiliki vokal panjang ちゅう.', '国 di kata ini dibaca bersuara ごく.', 'Tepat! 中国 dibaca ちゅうごく.', 'Nama negara ini memakai bacaan on, bukan bacaan kun.'],
        { hideFurigana: true, skill: 'form' }),
      q('Lengkapi kalimat belajar bahasa Mandarin.', '大学[だいがく]で（　）語[ご]を勉強[べんきょう]しています。', ['日本[にほん]', '韓国[かんこく]', '中国[ちゅうごく]', 'インドネシア'], 2,
        ['日本語[にほんご] adalah bahasa Jepang.', '韓国語[かんこくご] adalah bahasa Korea.', 'Tepat! 中国語[ちゅうごくご] adalah bahasa Mandarin/Tionghoa.', 'インドネシア語[ご] adalah bahasa Indonesia.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V010',
    meaning: 'Korea Selatan',
    usage: 'Nama negara Korea Selatan, dibaca かんこく. Tidak mengalami rendaku seperti 中国[ちゅうごく], sehingga 国 tetap dibaca こく.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'か↓んこく', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '韓国[かんこく]語[ご]', translation: 'bahasa Korea' },
        { ja: '韓国[かんこく]の音楽[おんがく]', translation: 'musik Korea' },
      ],
    },
    examples: [
      { context: 'Asal negara', ja: 'キムさんは韓国[かんこく]から来[き]ました。', translation: 'Kim berasal dari Korea Selatan.' },
      { context: 'Kegemaran', ja: '妹[いもうと]は韓国[かんこく]のドラマをよく見[み]ます。', translation: 'Adik perempuan saya sering menonton drama Korea.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk nama negara ini.', '韓国[かんこく]', ['かんごく', 'かんこく', 'からくに', 'ちゅうごく'], 1,
        ['Pada 韓国, 国 tetap dibaca こく (tanpa dakuten).', 'Tepat! 韓国 dibaca かんこく.', 'Ini bukan bacaan nama negara modern Korea Selatan.', 'ちゅうごく adalah bacaan 中国 (Tiongkok).'],
        { hideFurigana: true, skill: 'form' }),
      q('Teman Anda berasal dari Korea Selatan. Lengkapi kalimatnya.', '友達[ともだち]は（　）人[じん]です。', ['韓国[かんこく]', '中国[ちゅうごく]', '日本[にほん]', 'アメリカ'], 0,
        ['Tepat! 韓国人[かんこくじん] berarti orang Korea Selatan.', '中国人[ちゅうごくじん] berarti orang Tiongkok.', '日本人[にほんじん] berarti orang Jepang.', 'アメリカ人[じん] berarti orang Amerika.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V011',
    meaning: 'Indonesia',
    usage: 'Nama negara Indonesia ditulis penuh dengan katakana. Untuk menyebut orang Indonesia tambahkan 人[じん], dan untuk bahasa Indonesia tambahkan 語[ご].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'インドネ↓シア', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'インドネシア人[じん]', translation: 'orang Indonesia' },
        { ja: 'インドネシア語[ご]', translation: 'bahasa Indonesia' },
      ],
    },
    examples: [
      { context: 'Perkenalan', ja: '私[わたし]はインドネシアから来[き]ました。', translation: 'Saya berasal dari Indonesia.' },
      { context: 'Bahasa', ja: 'インドネシア語[ご]と日本語[にほんご]を話[はな]せます。', translation: 'Saya bisa berbicara bahasa Indonesia dan bahasa Jepang.' },
    ],
    questions: [
      q('Apa arti kata katakana berikut?', 'インドネシア', ['Amerika Serikat', 'Britania Raya', 'Indonesia', 'Korea Selatan'], 2,
        ['Amerika Serikat adalah アメリカ.', 'Britania Raya adalah イギリス.', 'Tepat! インドネシア berarti Indonesia.', 'Korea Selatan adalah 韓国[かんこく].'],
        { skill: 'meaning' }),
      q('Pilih ungkapan untuk "makanan Indonesia".', '', ['日本[にほん]の料理[りょうり]', '韓国[かんこく]の料理[りょうり]', '中国[ちゅうごく]の料理[りょうり]', 'インドネシアの料理[りょうり]'], 3,
        ['Ini berarti masakan Jepang.', 'Ini berarti masakan Korea.', 'Ini berarti masakan Tionghoa.', 'Tepat! インドネシアの料理[りょうり] berarti makanan Indonesia.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V012',
    meaning: 'nama',
    usage: 'Merujuk pada nama orang, tempat, atau benda. Saat menanyakan nama lawan bicara, tambahkan awalan sopan お menjadi お名前[なまえ]. Jangan pakai お untuk nama sendiri.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'なまえ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お名前[なまえ]は何[なん]ですか', translation: 'siapa nama Anda?' },
        { ja: '名前[なまえ]を書[か]く', translation: 'menulis nama' },
      ],
      trap: {
        wrong: '私[わたし]のお名前[なまえ]はリナです。',
        right: '私[わたし]の名前[なまえ]はリナです。',
        note: 'Awalan hormat お pada お名前[なまえ] dipakai untuk nama orang lain, bukan nama sendiri.',
      },
    },
    examples: [
      { context: 'Bertanya sopan', ja: 'すみません、お名前[なまえ]は何[なん]ですか。', translation: 'Permisi, siapa nama Anda?' },
      { context: 'Formulir', ja: 'ここに名前[なまえ]を書[か]いてください。', translation: 'Tolong tulis nama Anda di sini.' },
    ],
    questions: [
      q('Pilih bacaan yang benar untuk kata berikut.', '名前[なまえ]', ['めいぜん', 'なまえ', 'なめい', 'なぜん'], 1,
        ['名前 tidak memakai bacaan on めいぜん.', 'Tepat! 名前 dibaca なまえ.', 'Kanji 前 di kata ini dibaca まえ.', 'ぜん bukan bacaan 前 pada kata ini.'],
        { hideFurigana: true, skill: 'form' }),
      q('Guru meminta siswa menulis nama di kertas ujian. Lengkapi kalimatnya.', '紙[かみ]の上[うえ]に（　）を書[か]きます。', ['国[くに]', '名前[なまえ]', '仕事[しごと]', '学校[がっこう]'], 1,
        ['国[くに] berarti negara.', 'Tepat! 名前[なまえ]を書[か]く berarti menulis nama.', '仕事[しごと] berarti pekerjaan.', '学校[がっこう] berarti sekolah.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V013',
    meaning: 'nama keluarga; marga',
    usage: 'Menyebut marga atau nama keluarga, lazim muncul di formulir resmi bersama 名[めい] (nama depan). Dalam percakapan sehari-hari, 名字[みょうじ] juga sangat umum dipakai.',
    guide: {
      pos: 'noun',
      register: 'formal',
      pitch: { pattern: 'せ↓い', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '姓[せい]と名[めい]', translation: 'nama keluarga dan nama depan' },
        { ja: '私[わたし]の姓[せい]', translation: 'nama keluarga saya' },
      ],
      nuance: [
        { compareTerm: '名字[みょうじ]', compareReading: 'みょうじ', diff: 'Lebih sering dipakai dalam obrolan sehari-hari, sedangkan 姓[せい] lebih formal/formulir.' },
      ],
    },
    examples: [
      { context: 'Identitas', ja: '私[わたし]の姓[せい]は田中[たなか]です。', translation: 'Nama keluarga saya Tanaka.' },
      { context: 'Formulir resmi', ja: '左[ひだり]に姓[せい]、右[みぎ]に名[めい]を書[か]いてください。', translation: 'Tuliskan nama keluarga di kiri dan nama depan di kanan.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk kanji berikut.', '姓[せい]', ['な', 'せい', 'めい', 'しょう'], 1,
        ['な adalah bacaan 名.', 'Tepat! 姓 dibaca せい.', 'めい adalah bacaan 名 pada formulir.', 'しょう bukan bacaan standar untuk 姓.'],
        { hideFurigana: true, skill: 'form' }),
      q('Pada formulir pendaftaran, Anda diminta mengisi bagian nama keluarga. Pilih label yang tepat.', '（　）の欄[らん]に「佐藤[さとう]」と書[か]きました。', ['国[くに]', '学校[がっこう]', '姓[せい]', '仕事[しごと]'], 2,
        ['国[くに] berarti negara.', '学校[がっこう] berarti sekolah.', 'Tepat! 佐藤 adalah nama keluarga (姓[せい]).', '仕事[しごと] berarti pekerjaan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V014',
    meaning: 'pelajar; mahasiswa',
    usage: 'Sebutan umum untuk pelajar, khususnya mahasiswa atau siswa menengah ke atas. Untuk jenjang spesifik, ada 小学生[しょうがくせい] (SD), 中学生[ちゅうがくせい] (SMP), 高校生[こうこうせい] (SMA), dan 大学生[だいがくせい] (mahasiswa).',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'がくせい', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '学生[がくせい]証[しょう]', translation: 'kartu tanda pelajar/mahasiswa' },
        { ja: '大学[だいがく]の学生[がくせい]', translation: 'mahasiswa universitas' },
      ],
    },
    examples: [
      { context: 'Perkenalan', ja: '私[わたし]は東京[とうきょう]の学生[がくせい]です。', translation: 'Saya pelajar di Tokyo.' },
      { context: 'Percakapan', ja: '学生[がくせい]の時[とき]、アルバイトをしていました。', translation: 'Sewaktu masih pelajar, saya bekerja paruh waktu.' },
    ],
    questions: [
      q('Bagaimana cara membaca kata berikut?', '学生[がくせい]', ['がっせい', 'まなせい', 'がくせい', 'がくしょう'], 2,
        ['Tidak ada konsonan ganda; がく dibaca penuh.', '学 di kata majemuk ini memakai bacaan on がく.', 'Tepat! 学生 dibaca がくせい.', '生 di kata ini dibaca せい.'],
        { hideFurigana: true, skill: 'form' }),
      q('Kenji menunjukkan kartu pelajarnya di museum. Lengkapi kata yang sesuai.', '博物館[はくぶつかん]で（　）証[しょう]を見[み]せました。', ['医者[いしゃ]', '学生[がくせい]', '会社員[かいしゃいん]', '教師[きょうし]'], 1,
        ['医者[いしゃ] berarti dokter.', 'Tepat! 学生証[がくせいしょう] berarti kartu pelajar.', '会社員[かいしゃいん] berarti pegawai perusahaan.', '教師[きょうし] berarti guru.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V015',
    meaning: 'pelajar internasional; mahasiswa pertukaran',
    usage: 'Pelajar yang datang belajar di negara lain (留 tinggal sementara + 学 belajar + 生 pelajar). Tidak membatasi kebangsaan asalnya.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'りゅうが↓くせい', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '日本[にほん]への留学生[りゅうがくせい]', translation: 'pelajar internasional di Jepang' },
        { ja: '留学生[りゅうがくせい]の寮[りょう]', translation: 'asrama pelajar internasional' },
      ],
    },
    examples: [
      { context: 'Perkenalan', ja: '私[わたし]はインドネシアからの留学生[りゅうがくせい]です。', translation: 'Saya pelajar internasional dari Indonesia.' },
      { context: 'Kampus', ja: 'クラスに留学生[りゅうがくせい]が五人[ごにん]います。', translation: 'Di kelas ada lima pelajar internasional.' },
    ],
    questions: [
      q('Pilih cara baca yang benar untuk kata ini.', '留学生[りゅうがくせい]', ['るがくせい', 'りゅがくせい', 'りゅうがくせい', 'りゅうまなせい'], 2,
        ['留 di sini memiliki bacaan panjang りゅう.', 'Jangan memendekkan りゅう menjadi りゅ.', 'Tepat! 留学生 dibaca りゅうがくせい.', '学 dibaca がく dalam kata majemuk ini.'],
        { hideFurigana: true, skill: 'form' }),
      q('Budi tinggal di asrama khusus mahasiswa asing di Osaka. Lengkapi kalimatnya.', 'ブディさんは（　）の寮[りょう]に住[す]んでいます。', ['医者[いしゃ]', '会社員[かいしゃいん]', '留学生[りゅうがくせい]', 'エンジニア'], 2,
        ['医者[いしゃ] berarti dokter.', '会社員[かいしゃいん] berarti pegawai perusahaan.', 'Tepat! 留学生[りゅうがくせい] adalah pelajar yang belajar di luar negeri.', 'エンジニア berarti insinyur.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V016',
    meaning: 'guru; sapaan hormat untuk guru/dokter',
    usage: 'Dipakai untuk menyebut atau menyapa guru (serta profesi terhormat lain seperti dokter atau pengacara). Karena mengandung rasa hormat, jangan menyebut diri sendiri 先生[せんせい] saat memperkenalkan profesi.',
    guide: {
      pos: 'noun',
      register: 'polite',
      pitch: { pattern: 'せんせ↓い', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '田中[たなか]先生[せんせい]', translation: 'Guru/Dokter Tanaka' },
        { ja: '先生[せんせい]に質問[しつもん]する', translation: 'bertanya kepada guru' },
      ],
      trap: {
        wrong: '私[わたし]は先生[せんせい]です。（saat menjelaskan profesi sendiri secara formal）',
        right: '私[わたし]は教師[きょうし]です。',
        note: 'Untuk menyebut profesi sendiri sebagai pengajar dengan rendah hati, gunakan 教師[きょうし].',
      },
      nuance: [
        { compareTerm: '教師[きょうし]', compareReading: 'きょうし', diff: '教師[きょうし] adalah nama profesi netral (untuk diri sendiri/statistik), sedangkan 先生[せんせい] adalah gelar sapaan hormat.' },
      ],
    },
    examples: [
      { context: 'Sapaan', ja: '田中[たなか]先生[せんせい]、おはようございます。', translation: 'Selamat pagi, Guru Tanaka.' },
      { context: 'Ruang kelas', ja: 'わからない時[とき]は先生[せんせい]に聞[き]きます。', translation: 'Kalau tidak paham, saya bertanya kepada guru.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk kata berikut.', '先生[せんせい]', ['さきせい', 'せんしょう', 'せんせい', 'まえせい'], 2,
        ['先 di kata majemuk ini memakai bacaan on せん.', '生 di kata ini dibaca せい.', 'Tepat! 先生 dibaca せんせい.', 'まえ adalah bacaan 前, bukan 先.'],
        { hideFurigana: true, skill: 'form' }),
      q('Anda menyapa Ibu Suzuki yang mengajar bahasa Jepang di kelas. Lengkapi sapaannya.', '鈴木[すずき]（　）、今日[きょう]もよろしくお願[ねが]いします。', ['教師[きょうし]', '先生[せんせい]', '学生[がくせい]', '仕事[しごと]'], 1,
        ['教師[きょうし] adalah nama profesi, tidak dipakai sebagai gelar sapaan.', 'Tepat! (Nama)+先生[せんせい] adalah sapaan hormat untuk guru.', '学生[がくせい] berarti pelajar.', '仕事[しごと] berarti pekerjaan.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V017',
    meaning: 'guru; tenaga pengajar (profesi)',
    usage: 'Sebutan profesi pengajar yang netral dan rendah hati. Inilah kata yang tepat saat Anda memperkenalkan pekerjaan sendiri sebagai guru.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'きょ↓うし', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '日本語[にほんご]の教師[きょうし]', translation: 'pengajar bahasa Jepang' },
        { ja: '高校[こうこう]の教師[きょうし]', translation: 'guru SMA' },
      ],
      nuance: [
        { compareTerm: '先生[せんせい]', compareReading: 'せんせい', diff: 'Gunakan 先生[せんせい] saat menyapa guru, dan 教師[きょうし] saat menyebut profesi sendiri.' },
      ],
    },
    examples: [
      { context: 'Perkenalan profesi', ja: '私[わたし]は日本語[にほんご]の教師[きょうし]です。', translation: 'Saya bekerja sebagai pengajar bahasa Jepang.' },
      { context: 'Cita-cita', ja: '将来[しょうらい]、小学校[しょうがっこう]の教師[きょうし]になりたいです。', translation: 'Di masa depan saya ingin menjadi guru SD.' },
    ],
    questions: [
      q('Bagaimana cara membaca sebutan profesi guru berikut?', '教師[きょうし]', ['きょし', 'きょうし', 'おしえし', 'せんせい'], 1,
        ['教 memakai bunyi panjang きょう.', 'Tepat! 教師 dibaca きょうし.', 'Kata ini memakai bacaan on きょう・し.', 'せんせい adalah bacaan 先生.'],
        { hideFurigana: true, skill: 'form' }),
      q('Dalam wawancara kerja, Anda menyebut profesi Anda sebagai pengajar SMA. Pilih kata yang tepat.', '高校[こうこう]の（　）をしています。', ['先生[せんせい]', '学生[がくせい]', '教師[きょうし]', '留学生[りゅうがくせい]'], 2,
        ['Menyebut diri sendiri 先生[せんせい] terasa kurang rendah hati.', '学生[がくせい] berarti pelajar.', 'Tepat! 教師[きょうし] adalah sebutan profesi pengajar yang netral.', '留学生[りゅうがくせい] berarti pelajar internasional.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V018',
    meaning: 'pegawai perusahaan',
    usage: 'Menyatakan status bekerja di sebuah perusahaan secara umum tanpa merinci nama perusahaan atau jabatannya. Jika menyebut nama perusahaannya, gunakan (Nama Perusahaan)の社員[しゃいん].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'かいしゃ↓いん', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '会社員[かいしゃいん]として働[はたら]く', translation: 'bekerja sebagai pegawai perusahaan' },
        { ja: '父[ちち]は会社員[かいしゃいん]です', translation: 'ayah saya pegawai perusahaan' },
      ],
      trap: {
        wrong: 'IMCの会社員[かいしゃいん]です。',
        right: 'IMCの社員[しゃいん]です。',
        note: 'Bila nama perusahaan disebutkan, cukup pakai 社員[しゃいん] (bukan 会社員[かいしゃいん]).',
      },
    },
    examples: [
      { context: 'Keluarga', ja: '父[ちち]は東京[とうきょう]の会社員[かいしゃいん]です。', translation: 'Ayah saya pegawai perusahaan di Tokyo.' },
      { context: 'Perkenalan', ja: '大学[だいがく]を出[で]てから、会社員[かいしゃいん]になりました。', translation: 'Setelah lulus kuliah, saya menjadi pegawai perusahaan.' },
    ],
    questions: [
      q('Pilih bacaan yang benar untuk kata berikut.', '会社員[かいしゃいん]', ['かいさいん', 'かいしゃいん', 'かいしゃにん', 'しゃかいいん'], 1,
        ['社 dibaca しゃ, bukan さ.', 'Tepat! 会社員 dibaca かいしゃいん.', '員 dibaca いん, bukan にん.', 'Urutan kanjinya adalah 会-社-員 (かいしゃいん).'],
        { hideFurigana: true, skill: 'form' }),
      q('Kakak Anda bekerja sebagai karyawan kantor di Osaka. Lengkapi kalimatnya.', '兄[あに]は大阪[おおさか]で（　）をしています。', ['会社員[かいしゃいん]', '大学[だいがく]', '学校[がっこう]', '名前[なまえ]'], 0,
        ['Tepat! 会社員[かいしゃいん] menyatakan pegawai perusahaan.', '大学[だいがく] adalah tempat belajar (universitas).', '学校[がっこう] berarti sekolah.', '名前[なまえ] berarti nama.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V019',
    meaning: 'dokter',
    usage: 'Sebutan profesi dokter. Saat menyebut dokter orang lain dengan sopan sering dipakai お医者[いしゃ]さん, dan saat menyapa dokter secara langsung digunakan 先生[せんせい].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'いしゃ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お医者[いしゃ]さんに見[み]てもらう', translation: 'memeriksakan diri ke dokter' },
        { ja: '歯医者[はいしゃ]', translation: 'dokter gigi' },
      ],
    },
    examples: [
      { context: 'Profesi', ja: '母[はは]は病院[びょういん]の医者[いしゃ]です。', translation: 'Ibu saya dokter di rumah sakit.' },
      { context: 'Kesehatan', ja: '熱[ねつ]があるので、お医者[いしゃ]さんに行[い]きます。', translation: 'Karena demam, saya pergi ke dokter.' },
    ],
    questions: [
      q('Pilih bacaan yang benar untuk kata berikut.', '医者[いしゃ]', ['いもの', 'いしゃ', 'いさ', 'いいしゃ'], 1,
        ['者 pada profesi ini dibaca しゃ, bukan もの.', 'Tepat! 医者 dibaca いしゃ.', 'しゃ memakai bunyi gabungan, bukan さ.', '医 dibaca pendek い.'],
        { hideFurigana: true, skill: 'form' }),
      q('Adik ingin bekerja di rumah sakit memeriksa pasien seperti ibunya. Lengkapi kalimatnya.', '弟[おとうと]は将来[しょうらい]（　）になりたいです。', ['エンジニア', '医者[いしゃ]', '学生[がくせい]', '会社員[かいしゃいん]'], 1,
        ['エンジニア berarti insinyur.', 'Tepat! 医者[いしゃ] adalah dokter.', '学生[がくせい] berarti pelajar.', '会社員[かいしゃいん] berarti pegawai perusahaan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V020',
    meaning: 'perawat',
    usage: 'Sebutan profesi perawat modern yang netral gender (dipakai baik untuk perawat perempuan maupun laki-laki).',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'かんご↓し', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: '病院[びょういん]の看護師[かんごし]', translation: 'perawat rumah sakit' },
        { ja: '看護師[かんごし]になる', translation: 'menjadi perawat' },
      ],
    },
    examples: [
      { context: 'Profesi', ja: '姉[あね]は大[おお]きい病院[びょういん]の看護師[かんごし]です。', translation: 'Kakak perempuan saya perawat di rumah sakit besar.' },
      { context: 'Percakapan', ja: '看護師[かんごし]さんがとても親切[しんせつ]でした。', translation: 'Perawatnya sangat ramah.' },
    ],
    questions: [
      q('Bagaimana cara membaca kata untuk profesi perawat ini?', '看護師[かんごし]', ['かんこし', 'かんごし', 'みごし', 'かんごせん'], 1,
        ['護 dibaca bersuara ご.', 'Tepat! 看護師 dibaca かんごし.', '看 di kata majemuk ini memakai bacaan on かん.', '師 dibaca し.'],
        { hideFurigana: true, skill: 'form' }),
      q('Yuki merawat pasien setiap hari bersama dokter di klinik. Pilih profesinya.', 'ゆきさんはクリニックの（　）です。', ['教師[きょうし]', 'エンジニア', '看護師[かんごし]', '留学生[りゅうがくせい]'], 2,
        ['教師[きょうし] berarti guru.', 'エンジニア berarti insinyur.', 'Tepat! 看護師[かんごし] berarti perawat.', '留学生[りゅうがくせい] berarti pelajar internasional.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V021',
    meaning: 'insinyur',
    usage: 'Kata serapan katakana dari bahasa Inggris "engineer". Sering dipakai untuk insinyur perangkat lunak (ITエンジニア) maupun teknik mesin/elektro.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'エンジ↓ニア', downstep: 3, label: 'Nakadaka [3]' },
      collocations: [
        { ja: 'ITエンジニア', translation: 'insinyur TI' },
        { ja: 'エンジニアとして働[はたら]く', translation: 'bekerja sebagai insinyur' },
      ],
    },
    examples: [
      { context: 'Profesi', ja: '兄[あに]はIT会社[がいしゃ]のエンジニアです。', translation: 'Kakak laki-laki saya insinyur di perusahaan TI.' },
      { context: 'Perkenalan', ja: 'ジャカルタでエンジニアをしています。', translation: 'Saya bekerja sebagai insinyur di Jakarta.' },
    ],
    questions: [
      q('Profesi apa yang dimaksud oleh kata katakana berikut?', 'エンジニア', ['perawat', 'insinyur', 'dokter', 'pengajar'], 1,
        ['Perawat adalah 看護師[かんごし].', 'Tepat! エンジニア berarti insinyur.', 'Dokter adalah 医者[いしゃ].', 'Pengajar adalah 教師[きょうし].'],
        { skill: 'meaning' }),
      q('Raka merancang aplikasi di sebuah perusahaan teknologi. Pilih profesinya.', 'ラカさんは（　）として働[はたら]いています。', ['医者[いしゃ]', '看護師[かんごし]', 'エンジニア', '学生[がくせい]'], 2,
        ['医者[いしゃ] berarti dokter.', '看護師[かんごし] berarti perawat.', 'Tepat! エンジニア sesuai untuk profesi perancang aplikasi.', '学生[がくせい] berarti pelajar.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V022',
    meaning: 'universitas',
    usage: 'Lembaga pendidikan tinggi (大 besar + 学 belajar). Gabungkan dengan 生[せい] menjadi 大学生[だいがくせい] (mahasiswa). Gunakan partikel で untuk kegiatan belajar di sana.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'だいがく', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '大学[だいがく]で勉強[べんきょう]する', translation: 'belajar di universitas' },
        { ja: '大学[だいがく]に入[はい]る', translation: 'masuk universitas' },
      ],
    },
    examples: [
      { context: 'Studi', ja: '日本[にほん]の大学[だいがく]で経済[けいざい]を勉強[べんきょう]しています。', translation: 'Saya belajar ekonomi di universitas di Jepang.' },
      { context: 'Lokasi', ja: '駅[えき]から大学[だいがく]までバスで十分[じゅっぷん]です。', translation: 'Dari stasiun ke universitas naik bus sepuluh menit.' },
    ],
    questions: [
      q('Pilih bacaan yang benar untuk kata berikut.', '大学[だいがく]', ['おおがく', 'だいがく', 'たいがく', 'だいがっこう'], 1,
        ['大 pada kata majemuk ini dibaca だい.', 'Tepat! 大学 dibaca だいがく.', 'たいがく adalah bacaan 退学 (keluar dari sekolah).', 'Kata ini tidak memakai っこう.'],
        { hideFurigana: true, skill: 'form' }),
      q('Sari mulai berkuliah di Kyoto musim semi ini. Lengkapi tempat belajarnya.', 'この春[はる]、京都[きょうと]の（　）に入[はい]りました。', ['名前[なまえ]', '仕事[しごと]', '大学[だいがく]', '姓[せい]'], 2,
        ['名前[なまえ] berarti nama.', '仕事[しごと] berarti pekerjaan.', 'Tepat! 大学[だいがく]に入[はい]る berarti masuk universitas.', '姓[せい] berarti nama keluarga.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V023',
    meaning: 'sekolah',
    usage: 'Istilah umum untuk sekolah (SD hingga SMA, atau sekolah bahasa seperti 日本語学校[にほんごがっこう]). Perhatikan konsonan ganda っ dan bunyi panjang う pada がっこう.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'がっこう', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: '学校[がっこう]に行[い]く', translation: 'pergi ke sekolah' },
        { ja: '日本語[にほんご]学校[がっこう]', translation: 'sekolah bahasa Jepang' },
      ],
      trap: {
        wrong: 'がくこう / がっこ',
        right: 'がっこう',
        note: 'Bunyi がく+こう melebur menjadi konsonan ganda がっ + vokal panjang こう.',
      },
    },
    examples: [
      { context: 'Rutinitas', ja: '毎日[まいにち]、自転車[じてんしゃ]で学校[がっこう]に行[い]きます。', translation: 'Setiap hari saya pergi ke sekolah naik sepeda.' },
      { context: 'Jadwal', ja: '学校[がっこう]は朝[あさ]八時[はちじ]半[はん]から始[はじ]まります。', translation: 'Sekolah mulai pukul setengah sembilan pagi.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk kata berikut.', '学校[がっこう]', ['がくこう', 'がっこ', 'がっこう', 'がくごう'], 2,
        ['がく+こう berubah bunyi menjadi がっこう.', 'Akhiran こう memiliki bunyi panjang う.', 'Tepat! 学校 dibaca がっこう.', '校 dibaca こう tanpa dakuten.'],
        { hideFurigana: true, skill: 'form' }),
      q('Adik berangkat ke sekolah bahasa Jepang setiap pagi. Lengkapi kalimatnya.', '妹[いもうと]は日本語[にほんご]の（　）に通[かよ]っています。', ['国[くに]', '学校[がっこう]', '名前[なまえ]', '仕事[しごと]'], 1,
        ['国[くに] berarti negara.', 'Tepat! 日本語[にほんご]の学校[がっこう] berarti sekolah bahasa Jepang.', '名前[なまえ] berarti nama.', '仕事[しごと] berarti pekerjaan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V024',
    meaning: 'negara; tanah air',
    usage: 'Menyebut negara atau kampung halaman/tanah air seseorang. Saat bertanya sopan tentang asal negara lawan bicara, tambahkan お: お国[くに]はどちらですか.',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'くに', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お国[くに]はどちらですか', translation: 'Anda berasal dari negara mana?' },
        { ja: '国[くに]へ帰[かえ]る', translation: 'pulang ke negara asal' },
      ],
    },
    examples: [
      { context: 'Sopan', ja: 'お国[くに]はどちらですか。', translation: 'Anda berasal dari negara mana?' },
      { context: 'Percakapan', ja: '夏休[なつやす]みに国[くに]へ帰[かえ]ります。', translation: 'Saat liburan musim panas saya pulang ke tanah air.' },
    ],
    questions: [
      q('Bagaimana cara membaca kanji berikut saat berdiri sendiri?', '国[くに]', ['こく', 'ごく', 'くに', 'ぐに'], 2,
        ['こく adalah bacaan on dalam kata majemuk seperti 外国.', 'ごく adalah bacaan rendaku dalam 中国.', 'Tepat! Berdiri sendiri 国 dibaca くに.', 'ぐに hanya muncul pada gabungan tertentu.'],
        { hideFurigana: true, skill: 'form' }),
      q('Anda ingin mencoba masakan dari berbagai negara. Lengkapi kalimatnya.', 'いろいろな（　）の料理[りょうり]を食[た]べてみたいです。', ['学校[がっこう]', '国[くに]', '姓[せい]', '大学[だいがく]'], 1,
        ['学校[がっこう] berarti sekolah.', 'Tepat! いろいろな国[くに]の料理[りょうり] berarti masakan dari berbagai negara.', '姓[せい] berarti nama keluarga.', '大学[だいがく] berarti universitas.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V025',
    meaning: 'pekerjaan; kerja',
    usage: 'Menyatakan profesi maupun tugas pekerjaan. Dapat digabung dengan する menjadi 仕事[しごと]をする (bekerja). Tambahkan お saat menanyakan pekerjaan orang lain: お仕事[しごと].',
    guide: {
      pos: 'noun',
      pitch: { pattern: 'しごと', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'お仕事[しごと]は何[なん]ですか', translation: 'apa pekerjaan Anda?' },
        { ja: '仕事[しごと]が忙[いそが]しい', translation: 'pekerjaannya sibuk' },
      ],
    },
    examples: [
      { context: 'Bertanya profesi', ja: 'お仕事[しごと]は何[なん]ですか。', translation: 'Apa pekerjaan Anda?' },
      { context: 'Keseharian', ja: '今日[きょう]は仕事[しごと]が五時[ごじ]に終[お]わります。', translation: 'Hari ini pekerjaan selesai pukul lima.' },
    ],
    questions: [
      q('Pilih bacaan yang benar untuk kata berikut.', '仕事[しごと]', ['しこと', 'しごと', 'じごと', 'つこと'], 1,
        ['事 mengalami rendaku menjadi ごと.', 'Tepat! 仕事 dibaca しごと.', '仕 dibaca し tanpa dakuten.', 'Bacaan ini tidak tepat untuk 仕事.'],
        { hideFurigana: true, skill: 'form' }),
      q('Teman Anda tampak lelah karena pekerjaannya banyak pekan ini. Lengkapi kalimatnya.', '今週[こんしゅう]は（　）がたくさんあります。', ['名前[なまえ]', '国[くに]', '仕事[しごと]', '姓[せい]'], 2,
        ['名前[なまえ] berarti nama.', '国[くに] berarti negara.', 'Tepat! 仕事[しごと]がたくさんあります berarti ada banyak pekerjaan.', '姓[せい] berarti nama keluarga.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V026',
    meaning: 'halo; selamat siang',
    usage: 'Salam sapaan umum pada siang hingga menjelang sore. Ditulis dengan huruf は di akhir karena berasal dari frasa 今日[きょう]は… (hari ini...), tetapi selalu dibaca わ.',
    guide: {
      pos: 'expression',
      register: 'neutral',
      pitch: { pattern: 'こんにち↓は', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '田中[たなか]さん、こんにちは', translation: 'Halo, Tanaka' },
      ],
      trap: {
        wrong: 'こんにちわ（ejaan baku）',
        right: 'こんにちは',
        note: 'Meski dilafalkan "konnichiwa", ejaan bakunya selalu memakai は di akhir, bukan わ.',
      },
    },
    examples: [
      { context: 'Siang hari', ja: '田中[たなか]さん、こんにちは。いい天気[てんき]ですね。', translation: 'Halo, Tanaka. Cuacanya cerah ya.' },
      { context: 'Masuk toko/kantor', ja: 'こんにちは。予約[よやく]したリナです。', translation: 'Halo. Saya Rina yang sudah memesan.' },
    ],
    questions: [
      q('Kapan salam ini paling tepat diucapkan?', 'こんにちは', ['pagi hari pukul 7', 'siang hari saat bertemu', 'malam hari pukul 9', 'saat berpisah pulang'], 1,
        ['Pagi hari memakai おはようございます.', 'Tepat! こんにちは adalah salam pertemuan pada siang hari.', 'Malam hari memakai こんばんは.', 'Saat berpisah memakai さようなら atau またね.'],
        { skill: 'meaning' }),
      q('Pilih ejaan hiragana baku untuk salam siang hari.', '', ['こんにちわ', 'こんにちは', 'こんばんわ', 'さようなら'], 1,
        ['Meskipun dibaca "wa", ejaan baku memakai huruf は.', 'Tepat! こんにちは ditulis dengan は di akhir.', 'こんばんわ salah eja dan untuk malam hari.', 'さようなら adalah salam perpisahan.'],
        { skill: 'form' }),
    ],
  },
  {
    id: 'V027',
    meaning: 'selamat pagi (sopan)',
    usage: 'Salam pagi yang sopan untuk guru, atasan, atau orang yang belum akrab. Kepada teman dekat atau keluarga cukup おはよう.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'おはようございま↓す', downstep: 7, label: 'Nakadaka [7]' },
      collocations: [
        { ja: '先生[せんせい]、おはようございます', translation: 'Selamat pagi, Guru' },
      ],
      nuance: [
        { compareTerm: 'おはよう', compareReading: 'おはよう', diff: 'Bentuk santai untuk keluarga, teman sebaya, atau junior.' },
      ],
    },
    examples: [
      { context: 'Di sekolah', ja: '先生[せんせい]、おはようございます。', translation: 'Selamat pagi, Guru.' },
      { context: 'Di kantor', ja: 'おはようございます。今日[きょう]もよろしくお願[ねが]いします。', translation: 'Selamat pagi. Mohon kerja samanya hari ini juga.' },
    ],
    questions: [
      q('Apa tingkat kesopanan dan waktu pemakaian salam ini?', 'おはようございます', ['salam pagi sopan', 'salam siang santai', 'salam malam sopan', 'ucapan terima kasih pagi'], 0,
        ['Tepat! おはようございます adalah salam pagi yang sopan.', 'Salam siang adalah こんにちは.', 'Salam malam adalah こんばんは.', 'Terima kasih adalah ありがとうございます.'],
        { skill: 'meaning' }),
      q('Anda bertemu kepala bagian di lift kantor pukul delapan pagi. Pilih salam terbaik.', '', ['こんばんは。', 'おはよう。', 'おはようございます。', 'どういたしまして。'], 2,
        ['こんばんは dipakai pada malam hari.', 'おはよう terlalu santai untuk atasan di kantor.', 'Tepat! おはようございます sopan untuk atasan pada pagi hari.', 'どういたしまして adalah balasan terima kasih.'],
        { skill: 'nuance' }),
    ],
  },
  {
    id: 'V028',
    meaning: 'selamat malam (saat bertemu)',
    usage: 'Salam ketika bertemu orang pada petang/malam hari. Berbeda dengan おやすみなさい yang dipakai sebelum tidur. Huruf は di akhir dibaca わ.',
    guide: {
      pos: 'expression',
      register: 'neutral',
      pitch: { pattern: 'こんばん↓は', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'リナさん、こんばんは', translation: 'Selamat malam, Rina' },
      ],
      trap: {
        wrong: 'Mengucapkan こんばんは saat hendak tidur',
        right: 'おやすみなさい（sebelum tidur）',
        note: 'こんばんは hanya untuk menyapa saat bertemu malam hari, bukan ucapan selamat tidur.',
      },
    },
    examples: [
      { context: 'Bertemu malam', ja: 'リナさん、こんばんは。お仕事[しごと]の帰[かえ]りですか。', translation: 'Selamat malam, Rina. Baru pulang kerja ya?' },
      { context: 'Masuk kelas malam', ja: 'みなさん、こんばんは。今日[きょう]の授業[じゅぎょう]を始[はじ]めます。', translation: 'Selamat malam semuanya. Kita mulai pelajaran hari ini.' },
    ],
    questions: [
      q('Kapan ungkapan berikut digunakan?', 'こんばんは', ['saat hendak tidur malam', 'saat bertemu pada malam hari', 'saat bangun pagi', 'saat berterima kasih'], 1,
        ['Sebelum tidur digunakan おやすみなさい.', 'Tepat! こんばんは adalah salam saat bertemu pada malam hari.', 'Pagi hari memakai おはようございます.', 'Terima kasih memakai ありがとうございます.'],
        { skill: 'meaning' }),
      q('Anda berpapasan dengan tetangga pukul delapan malam di depan apartemen. Pilih salamnya.', '', ['おはようございます。', 'はじめまして。', 'こんばんは。', 'どういたしまして。'], 2,
        ['Ini salam pagi hari.', 'Ini untuk perkenalan pertama kali.', 'Tepat! こんばんは sesuai untuk menyapa pada malam hari.', 'Ini balasan ucapan terima kasih.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V029',
    meaning: 'selamat tinggal',
    usage: 'Ungkapan perpisahan formal (sering dipakai siswa ke guru di akhir pelajaran atau saat berpisah cukup lama). Kepada teman sebaya yang akan segera bertemu lagi, また明日[あした] atau じゃあね lebih alami.',
    guide: {
      pos: 'expression',
      register: 'neutral',
      pitch: { pattern: 'さような↓ら', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: '先生[せんせい]、さようなら', translation: 'Selamat tinggal, Guru' },
      ],
      nuance: [
        { compareTerm: 'また明日[あした]', compareReading: 'またあした', diff: 'Lebih hangat dipakai ke teman/rekan jika besok akan bertemu lagi.' },
      ],
    },
    examples: [
      { context: 'Pulang sekolah', ja: '先生[せんせい]、さようなら。また来週[らいしゅう]。', translation: 'Selamat tinggal, Guru. Sampai minggu depan.' },
      { context: 'Perpisahan lama', ja: '元気[げんき]でね。さようなら。', translation: 'Jaga kesehatan ya. Selamat tinggal.' },
    ],
    questions: [
      q('Apa fungsi ungkapan berikut?', 'さようなら', ['mengucapkan salam perpisahan', 'memulai perkenalan', 'meminta maaf', 'menjawab terima kasih'], 0,
        ['Tepat! さようなら adalah ungkapan perpisahan.', 'Perkenalan diawali はじめまして.', 'Meminta maaf memakai すみません.', 'Menjawab terima kasih memakai どういたしまして.'],
        { skill: 'meaning' }),
      q('Pelajaran bahasa Jepang selesai dan murid berpamitan kepada guru. Pilih ucapannya.', '', ['はじめまして。', 'さようなら。', 'おはようございます。', 'すみません。'], 1,
        ['Ini salam perkenalan pertama.', 'Tepat! さようなら cocok saat murid berpamitan kepada guru.', 'Ini salam pagi hari.', 'Ini berarti permisi atau maaf.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V030',
    meaning: 'salam kenal',
    usage: 'Diucapkan hanya saat pertama kali bertemu dan berkenalan dengan seseorang, biasanya di posisi paling awal sebelum menyebutkan nama.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'はじめま↓して', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'はじめまして。〜です', translation: 'Salam kenal. Saya ~' },
      ],
      trap: {
        wrong: 'Mengucapkan はじめまして kepada orang yang sudah pernah ditemui',
        right: 'こんにちは / おひさしぶりです',
        note: 'はじめまして secara harfiah berarti "untuk pertama kalinya", jadi hanya dipakai pada pertemuan pertama.',
      },
    },
    examples: [
      { context: 'Pertemuan pertama', ja: 'はじめまして。リナです。', translation: 'Salam kenal. Saya Rina.' },
      { context: 'Di kelas baru', ja: 'みなさん、はじめまして。インドネシアから来[き]ました。', translation: 'Salam kenal semuanya. Saya berasal dari Indonesia.' },
    ],
    questions: [
      q('Dalam situasi apa ungkapan ini dipakai?', 'はじめまして', ['saat bertemu teman lama', 'saat berkenalan pertama kali', 'saat berterima kasih', 'saat berpisah'], 1,
        ['Untuk teman lama tidak memakai はじめまして.', 'Tepat! Ungkapan ini khusus untuk perkenalan pertama kali.', 'Terima kasih memakai ありがとうございます.', 'Perpisahan memakai さようなら.'],
        { skill: 'meaning' }),
      q('Anda baru pertama kali bertemu rekan kerja di kantor baru. Pilih kalimat pembukanya.', '', ['どういたしまして。', 'さようなら。', 'はじめまして。', 'そうですか。'], 2,
        ['Ini balasan terima kasih.', 'Ini salam perpisahan.', 'Tepat! はじめまして membuka perkenalan pertama.', 'Ini tanggapan "oh, begitu".'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V031',
    meaning: 'senang berkenalan; mohon kerja samanya',
    usage: 'Ungkapan serbaguna untuk menitipkan harapan hubungan baik, kerja sama, atau bantuan. Dalam perkenalan diri, diletakkan sebagai penutup setelah menyebut nama.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'よろしくおねがいしま↓す', downstep: 9, label: 'Nakadaka [9]' },
      collocations: [
        { ja: 'どうぞよろしくお願[ねが]いします', translation: 'mohon bimbingan/kerja samanya' },
        { ja: '今日[きょう]もよろしくお願[ねが]いします', translation: 'mohon kerja samanya hari ini juga' },
      ],
    },
    examples: [
      { context: 'Penutup perkenalan', ja: 'リナです。よろしくお願[ねが]いします。', translation: 'Saya Rina. Senang berkenalan dengan Anda.' },
      { context: 'Meminta bantuan', ja: '明日[あした]の会議[かいぎ]、よろしくお願[ねが]いします。', translation: 'Mohon kerja samanya untuk rapat besok.' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk bagian berkanji pada ungkapan ini.', 'よろしくお願[ねが]いします', ['おねがいします', 'おがんいします', 'おねいします', 'おもいします'], 0,
        ['Tepat! お願いします dibaca おねがいします.', '願 di sini memakai bacaan kun ねが, bukan がん.', 'Jangan menghilangkan suku kata が.', 'おもい adalah bacaan 思, bukan 願.'],
        { hideFurigana: true, skill: 'form' }),
      q('Anda baru selesai menyebutkan nama dan asal negara di depan kelas baru. Pilih penutup yang tepat.', '', ['さようなら。', 'いいえ。', 'よろしくお願[ねが]いします。', 'どういたしまして。'], 2,
        ['Ini salam perpisahan.', 'Ini jawaban negatif.', 'Tepat! よろしくお願[ねが]いします menutup perkenalan dengan sopan.', 'Ini balasan ucapan terima kasih.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V032',
    meaning: 'terima kasih (sopan)',
    usage: 'Ucapan terima kasih yang sopan. Untuk hal yang sudah selesai dilakukan orang lain (mis. setelah ditraktir atau selesai acara), bentuk lampau ありがとうございました sering dipakai. Kepada teman akrab cukup ありがとう.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'あり↓がとうございま↓す', downstep: 8, label: 'Nakadaka [8]' },
      collocations: [
        { ja: 'どうもありがとうございます', translation: 'terima kasih banyak' },
        { ja: 'ありがとうございました', translation: 'terima kasih (atas yang sudah dilakukan)' },
      ],
    },
    examples: [
      { context: 'Menerima bantuan', ja: 'ありがとうございます。とても助[たす]かりました。', translation: 'Terima kasih. Itu sangat membantu.' },
      { context: 'Menerima barang', ja: 'プレゼントをありがとうございます。', translation: 'Terima kasih atas hadiahnya.' },
    ],
    questions: [
      q('Apa fungsi ungkapan berikut?', 'ありがとうございます', ['meminta maaf', 'menyampaikan terima kasih sopan', 'menolak tawaran', 'menanyakan nama'], 1,
        ['Meminta maaf memakai すみません.', 'Tepat! Ini ucapan terima kasih yang sopan.', 'Penolakan tidak memakai ungkapan ini.', 'Menanyakan nama memakai お名前は何ですか.'],
        { skill: 'meaning' }),
      q('Seorang staf stasiun menunjukkan arah peron kereta kepada Anda. Pilih tanggapan yang sopan.', '', ['はじめまして。', 'ありがとうございます。', 'いいえ。', 'さようなら。'], 1,
        ['Ini salam perkenalan pertama.', 'Tepat! ありがとうございます menyampaikan terima kasih atas bantuan.', 'Ini jawaban negatif.', 'Ini salam perpisahan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V033',
    meaning: 'sama-sama',
    usage: 'Tanggapan sopan dan baku terhadap ucapan terima kasih. Dalam obrolan sehari-hari yang santai, orang Jepang juga sering membalas dengan いえいえ atau いいえ、とんでもないです.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'ど↓ういたしまして', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'いいえ、どういたしまして', translation: 'tidak apa-apa, sama-sama' },
      ],
      nuance: [
        { compareTerm: 'いえいえ', compareReading: 'いえいえ', diff: 'Lebih ringan dan sangat sering dipakai dalam percakapan sehari-hari.' },
      ],
    },
    examples: [
      { context: 'Dialog', ja: 'A：ありがとうございました。\nB：いいえ、どういたしまして。', translation: 'A: Terima kasih banyak.\nB: Tidak apa-apa, sama-sama.' },
      { context: 'Membantu teman', ja: 'どういたしまして。また困[こま]ったら言[い]ってくださいね。', translation: 'Sama-sama. Kalau kesulitan lagi, bilang saja ya.' },
    ],
    questions: [
      q('Ungkapan ini digunakan untuk menanggapi apa?', 'どういたしまして', ['salam pagi', 'ucapan terima kasih', 'pertanyaan nama', 'salam perpisahan'], 1,
        ['Salam pagi dibalas dengan salam pagi.', 'Tepat! どういたしまして adalah tanggapan atas terima kasih.', 'Pertanyaan nama dijawab dengan nama.', 'Salam perpisahan tidak dibalas dengan ini.'],
        { skill: 'meaning' }),
      q('Seseorang mengucapkan terima kasih karena Anda memungut payungnya. Pilih jawaban Anda.', 'ありがとうございます。', ['はじめまして。', 'どういたしまして。', 'さようなら。', 'おはようございます。'], 1,
        ['Ini salam perkenalan pertama.', 'Tepat! どういたしまして berarti sama-sama.', 'Ini salam perpisahan.', 'Ini salam pagi hari.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V034',
    meaning: 'permisi; maaf; terima kasih (sungkan)',
    usage: 'Ungkapan super penting dengan tiga fungsi utama: (1) menarik perhatian ("permisi"), (2) meminta maaf ringan, dan (3) berterima kasih dengan rasa sungkan saat merepotkan orang lain.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'すみませ↓ん', downstep: 4, label: 'Nakadaka [4]' },
      collocations: [
        { ja: 'すみません、ちょっといいですか', translation: 'permisi, boleh minta waktunya sebentar?' },
        { ja: '遅[おく]れてすみません', translation: 'maaf saya terlambat' },
      ],
    },
    examples: [
      { context: 'Menarik perhatian', ja: 'すみません、駅[えき]はどこですか。', translation: 'Permisi, di mana stasiun?' },
      { context: 'Meminta maaf', ja: 'すみません、少[すこ]し遅[おく]れました。', translation: 'Maaf, saya sedikit terlambat.' },
    ],
    questions: [
      q('Fungsi mana yang TIDAK termasuk pemakaian すみません?', 'すみません', ['menarik perhatian pelayan di restoran', 'meminta maaf karena menyenggol orang', 'mengucapkan selamat tinggal', 'berterima kasih sambil merasa sungkan'], 2,
        ['すみません lazim dipakai untuk memanggil pelayan.', 'すみません lazim untuk meminta maaf.', 'Tepat! Mengucapkan selamat tinggal memakai さようなら, bukan すみません.', 'すみません juga dipakai saat menerima kebaikan dengan rasa sungkan.'],
        { skill: 'nuance' }),
      q('Anda ingin memanggil staf toko untuk menanyakan harga barang. Pilih pembukanya.', '（　）、これはいくらですか。', ['さようなら', 'すみません', 'どういたしまして', 'はじめまして'], 1,
        ['Ini salam perpisahan.', 'Tepat! すみません dipakai sebagai "permisi" untuk menarik perhatian.', 'Ini balasan terima kasih.', 'Ini salam perkenalan pertama.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V035',
    meaning: 'ya',
    usage: 'Jawaban mengiyakan, tanda menyimak pembicaraan, atau sahutan saat nama dipanggil. Hati-hati pada pertanyaan negatif: はい berarti mengonfirmasi isi negatif tersebut ("ya, memang tidak...").',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'は↓い', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'はい、そうです', translation: 'ya, benar' },
        { ja: 'はい、わかりました', translation: 'ya, saya mengerti' },
      ],
      trap: {
        wrong: 'Menganggap はい selalu berarti positif seperti "ya" pada semua jenis pertanyaan',
        right: 'Perhatikan apakah pertanyaannya positif atau negatif',
        note: 'Pada pertanyaan negatif, はい menyetujui pernyataan negatif penanya (seperti "benar, tidak...").',
      },
    },
    examples: [
      { context: 'Konfirmasi', ja: 'A：学生[がくせい]ですか。\nB：はい、学生[がくせい]です。', translation: 'A: Apakah Anda pelajar?\nB: Ya, saya pelajar.' },
      { context: 'Menjawab panggilan', ja: 'A：リナさん。\nB：はい、何[なん]ですか。', translation: 'A: Rina.\nB: Ya, ada apa?' },
    ],
    questions: [
      q('Apa fungsi はい saat nama Anda dipanggil guru di kelas?', 'はい', ['menyangkal', 'menyahut panggilan dengan sopan', 'meminta maaf', 'berpamitan'], 1,
        ['Menyangkal memakai いいえ.', 'Tepat! はい dipakai untuk menyahut panggilan dengan sopan.', 'Meminta maaf memakai すみません.', 'Berpamitan memakai さようなら.'],
        { skill: 'meaning' }),
      q('Anda paham penjelasan guru. Lengkapi jawaban sopan Anda.', 'わかりましたか。 — （　）、わかりました。', ['いいえ', 'はい', '誰[だれ]', 'さようなら'], 1,
        ['いいえ menyangkal bahwa Anda paham.', 'Tepat! はい、わかりました berarti "Ya, saya mengerti".', '誰[だれ] berarti siapa.', 'さようなら berarti selamat tinggal.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V036',
    meaning: 'tidak; bukan',
    usage: 'Jawaban negatif atau penyangkalan yang sopan. Juga sering dipakai untuk merendah saat dipuji (mis. "Tidak kok, belum seberapa").',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'いいえ', downstep: 0, label: 'Heiban [0]' },
      collocations: [
        { ja: 'いいえ、ちがいます', translation: 'bukan, salah / bukan begitu' },
        { ja: 'いいえ、どういたしまして', translation: 'tidak apa-apa, sama-sama' },
      ],
    },
    examples: [
      { context: 'Menyangkal', ja: 'A：医者[いしゃ]ですか。\nB：いいえ、医者[いしゃ]ではありません。', translation: 'A: Apakah Anda dokter?\nB: Bukan, saya bukan dokter.' },
      { context: 'Merendah', ja: 'A：日本語[にほんご]が上手[じょうず]ですね。\nB：いいえ、まだまだです。', translation: 'A: Bahasa Jepang Anda pintar ya.\nB: Tidak kok, saya masih jauh dari mahir.' },
    ],
    questions: [
      q('Selain menyangkal pertanyaan, kapan いいえ juga sering muncul?', 'いいえ', ['saat merendah ketika dipuji atau dibalas terima kasih', 'saat menyapa pagi hari', 'saat berkenalan pertama kali', 'saat menanyakan nama'], 0,
        ['Tepat! いいえ lazim dipakai untuk merendah (mis. いいえ、まだまだです atau いいえ、どういたしまして).', 'Salam pagi memakai おはようございます.', 'Perkenalan pertama memakai はじめまして.', 'Menanyakan nama memakai お名前は何ですか.'],
        { skill: 'nuance' }),
      q('Seseorang mengira Anda pegawai perusahaan, padahal Anda mahasiswa. Lengkapi jawaban Anda.', '会社員[かいしゃいん]ですか。 — （　）、学生[がくせい]です。', ['はい', 'いいえ', 'こんにちは', 'そうです'], 1,
        ['はい akan membenarkan bahwa Anda pegawai perusahaan.', 'Tepat! いいえ menyangkal dugaan sebelumnya lalu memberi informasi yang benar.', 'こんにちは adalah salam siang.', 'そうです berarti "ya, benar".'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V037',
    meaning: 'benar; memang begitu',
    usage: 'Mengonfirmasi bahwa pernyataan atau dugaan lawan bicara benar. Bentuk penyangkalannya adalah そうではありません atau ちがいます.',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'そ↓うです', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'はい、そうです', translation: 'ya, benar' },
        { ja: 'そうではありません', translation: 'bukan begitu' },
      ],
    },
    examples: [
      { context: 'Konfirmasi identitas', ja: 'A：田中[たなか]さんですか。\nB：はい、そうです。', translation: 'A: Apakah Anda Tanaka?\nB: Ya, benar.' },
      { context: 'Konfirmasi fakta', ja: 'A：このかばんはリナさんのですか。\nB：はい、そうです。', translation: 'A: Apakah tas ini milik Rina?\nB: Ya, benar.' },
    ],
    questions: [
      q('Apa maksud tanggapan berikut?', 'はい、そうです。', ['saya tidak tahu', 'ya, benar demikian', 'permisi sebentar', 'oh, benarkah?'], 1,
        ['Ini menyatakan konfirmasi, bukan ketidaktahuan.', 'Tepat! はい、そうです mengonfirmasi dugaan lawan bicara.', 'Permisi memakai すみません.', '"Oh, begitu" adalah そうですか (memakai か).'],
        { skill: 'meaning' }),
      q('Resepsionis memastikan bahwa Anda berasal dari Indonesia. Lengkapi konfirmasi Anda.', 'インドネシアから来[き]ましたか。 — はい、（　）。', ['そうですか', 'すみません', 'そうです', 'さようなら'], 2,
        ['そうですか dipakai untuk menerima info baru, bukan mengonfirmasi diri sendiri.', 'すみません berarti permisi/maaf.', 'Tepat! はい、そうです mengonfirmasi pertanyaan tersebut.', 'さようなら adalah salam perpisahan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V038',
    meaning: 'oh, begitu; benarkah?',
    usage: 'Tanggapan saat menerima informasi baru. Dengan intonasi turun (そうですか↘) berarti "oh, begitu", sedangkan intonasi naik (そうですか↗) bernuansa "oh ya, benarkah?" (terkejut/memastikan).',
    guide: {
      pos: 'expression',
      register: 'polite',
      pitch: { pattern: 'そ↓うですか', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: 'あ、そうですか', translation: 'oh, begitu ya' },
      ],
      nuance: [
        { compareTerm: 'そうです', compareReading: 'そうです', diff: 'Tanpa か berarti mengonfirmasi ("benar"); dengan か berarti menanggapi informasi baru ("oh, begitu").' },
      ],
    },
    examples: [
      { context: 'Menerima info baru', ja: 'A：私[わたし]は医者[いしゃ]です。\nB：そうですか。すごいですね。', translation: 'A: Saya dokter.\nB: Oh, begitu. Hebat ya.' },
      { context: 'Percakapan', ja: 'A：今日[きょう]は学校[がっこう]が休[やす]みです。\nB：そうですか。知[し]りませんでした。', translation: 'A: Hari ini sekolah libur.\nB: Oh, begitu. Saya tidak tahu.' },
    ],
    questions: [
      q('Apa perbedaan utama そうですか dibanding そうです?', 'そうですか', ['そうですか menanggapi informasi baru ("oh, begitu")', 'そうですか berarti "saya tidak setuju"', 'そうですか dipakai saat menyapa pagi', 'keduanya selalu berarti sama persis'], 0,
        ['Tepat! Penambahan か mengubahnya menjadi respons menerima informasi baru.', 'Ungkapan ini bukan bentuk penolakan.', 'Salam pagi memakai おはようございます.', 'Perbedaan keberadaan か mengubah fungsinya.'],
        { skill: 'nuance' }),
      q('Kenalan baru Anda baru saja bercerita ia seorang insinyur. Pilih tanggapan alami Anda.', '兄[あに]はエンジニアです。', ['おはようございます。', 'はじめまして。', 'そうですか。', 'さようなら。'], 2,
        ['Ini salam pagi.', 'Ini salam perkenalan pertama.', 'Tepat! そうですか menanggapi informasi yang baru Anda dengar.', 'Ini salam perpisahan.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V039',
    meaning: 'apa',
    usage: 'Kata tanya untuk benda, isi, atau keterangan. Bacaannya berubah mengikuti bunyi setelahnya: なん sebelum d/t/n/angka (何[なん]ですか, 何人[なんにん]), dan なに sebelum partikel lain seperti を/が (何[なに]を食[た]べますか).',
    guide: {
      pos: 'pronoun',
      pitch: { pattern: 'な↓ん / な↓に', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '何[なん]ですか', translation: 'apa ini/itu?' },
        { ja: '何[なに]を飲[の]みますか', translation: 'minum apa?' },
      ],
      trap: {
        wrong: 'なにですか',
        right: 'なんですか',
        note: 'Sebelum です, の, atau kata bilangan (時, 人, 歳), 何 selalu dibaca なん — bukan なに.',
      },
    },
    examples: [
      { context: 'Bacaan なん', ja: 'これは何[なん]ですか。', translation: 'Ini apa?' },
      { context: 'Bacaan なに', ja: '朝[あさ]ごはんは何[なに]を食[た]べましたか。', translation: 'Sarapan tadi makan apa?' },
    ],
    questions: [
      q('Bagaimana bacaan 何 yang benar dalam kalimat berikut?', 'これは何[なん]ですか。', ['なに', 'なん', 'だれ', 'いつ'], 1,
        ['Sebelum です, 何 berubah bunyi menjadi なん.', 'Tepat! 何ですか dibaca なんですか.', 'だれ adalah bacaan 誰 (siapa).', 'いつ berarti kapan.'],
        { hideFurigana: true, skill: 'form' }),
      q('Anda ingin menanyakan bahasa apa yang sedang dipelajari teman. Lengkapi pertanyaannya.', '大学[だいがく]で（　）を勉強[べんきょう]していますか。', ['誰[だれ]', '何[なに]', '私[わたし]', '国[くに]'], 1,
        ['誰[だれ] menanyakan orang (siapa).', 'Tepat! 何[なに]を menanyakan objek apa yang dipelajari.', '私[わたし] berarti saya.', '国[くに] berarti negara.'],
        { skill: 'context' }),
    ],
  },
  {
    id: 'V040',
    meaning: 'siapa',
    usage: 'Kata tanya untuk menanyakan identitas orang. Bentuk yang lebih sopan dan hormat adalah どなた (dipakai untuk guru, tamu, atau orang yang lebih tua).',
    guide: {
      pos: 'pronoun',
      pitch: { pattern: 'だ↓れ', downstep: 1, label: 'Atamadaka [1]' },
      collocations: [
        { ja: '誰[だれ]ですか', translation: 'siapa?' },
        { ja: '誰[だれ]の本[ほん]', translation: 'buku milik siapa?' },
      ],
      nuance: [
        { compareTerm: 'どなた', compareReading: 'どなた', diff: 'Bentuk sopan dari 誰[だれ], berpasangan alami dengan あの方[かた].' },
      ],
    },
    examples: [
      { context: 'Bertanya identitas', ja: 'あの人[ひと]は誰[だれ]ですか。', translation: 'Siapa orang itu?' },
      { context: 'Kepemilikan', ja: 'この傘[かさ]は誰[だれ]のですか。', translation: 'Payung ini milik siapa?' },
    ],
    questions: [
      q('Pilih bacaan yang tepat untuk kanji berikut.', '誰[だれ]', ['なに', 'なん', 'だれ', 'どなた'], 2,
        ['なに adalah bacaan 何.', 'なん adalah bacaan 何 sebelum です/angka.', 'Tepat! 誰 dibaca だれ.', 'どなた adalah padanan sopannya, bukan bacaan kanji 誰.'],
        { hideFurigana: true, skill: 'form' }),
      q('Anda menemukan dompet di kelas dan bertanya siapa pemiliknya. Lengkapi pertanyaannya.', 'この財布[さいふ]は（　）のですか。', ['何[なん]', '誰[だれ]', '国[くに]', '名前[なまえ]'], 1,
        ['何[なん] menanyakan benda, bukan pemilik.', 'Tepat! 誰[だれ]の menanyakan milik siapa.', '国[くに] berarti negara.', '名前[なまえ] berarti nama.'],
        { skill: 'context' }),
    ],
  },
];
