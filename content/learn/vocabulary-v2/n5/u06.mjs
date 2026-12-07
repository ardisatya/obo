// JLPT N5 Unit 6 — Keluarga dan orang (Family & People)
// Single-source bilingual authored module (40 items: V201–V240).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V201',
    meaning: ['keluarga', 'family'],
    usage: [
      'Menyebut seluruh anggota keluarga sendiri. Untuk menanyakan atau menyebut keluarga orang lain secara sopan, tambahkan awalan hormat ご menjadi ご家族.',
      'Refers to one’s own family. When politely referring to someone else’s family, add the honorific prefix ご to make ご家族.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '家族[かぞく]の写真[しゃしん]', translation: ['foto keluarga', 'a family photo'] },
        { ja: '四人[よにん]家族[かぞく]', translation: ['keluarga berempat', 'a family of four'] },
      ],
      nuance: [
        {
          compareTerm: 'ご家族',
          compareReading: 'ごかぞく',
          diff: [
            '家族 dipakai untuk keluarga sendiri; ご家族 dipakai saat membicarakan keluarga lawan bicara atau orang lain dengan sopan.',
            '家族 is used for your own family; ご家族 is the polite form for someone else’s family.',
          ],
        },
      ],
      kanjiLinks: [{ character: '家', meaning: ['rumah; keluarga', 'house; family'] }],
    },
    examples: [
      {
        context: ['Memperkenalkan diri', 'Self-introduction'],
        ja: '私[わたし]の家族[かぞく]は五人[ごにん]です。',
        translation: ['Keluarga saya terdiri dari lima orang.', 'There are five people in my family.'],
      },
      {
        context: ['Rencana liburan', 'Holiday plans'],
        ja: '夏休[なつやす]みは家族[かぞく]と京都[きょうと]へ旅行[りょこう]します。',
        translation: ['Liburan musim panas ini saya berwisata ke Kyoto bersama keluarga.', 'This summer vacation I am traveling to Kyoto with my family.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 家族[かぞく].', 'Choose the right meaning for 家族[かぞく].'],
        '家族[かぞく]',
        [
          ['keluarga', 'family'],
          ['orang tua saja', 'parents only'],
          ['teman dekat', 'close friends'],
          ['orang dewasa', 'adults'],
        ],
        0,
        [
          ['Benar! 家族[かぞく] berarti keluarga.', 'Correct! 家族[かぞく] means family.'],
          ['Orang tua (ayah dan ibu) adalah 両親[りょうしん].', 'Parents specifically is 両親[りょうしん].'],
          ['Teman adalah 友達[ともだち].', 'Friends is 友達[ともだち].'],
          ['Orang dewasa adalah 大人[おとな].', 'Adults is 大人[おとな].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat perkenalan tentang anggota keluarga berikut.', 'Complete this introduction about family members.'],
        '私[わたし]は東京[とうきょう]で（　　）と一緒[いっしょ]に住[す]んでいます。',
        [
          ['家族[かぞく]', '家族[かぞく]'],
          ['年上[としうえ]', '年上[としうえ]'],
          ['元気[げんき]', '元気[げんき]'],
          ['一人[ひとり]', '一人[ひとり]'],
        ],
        0,
        [
          ['Tepat! 家族と一緒に住んでいます = tinggal bersama keluarga.', 'Correct! 家族と一緒に住んでいます means living together with family.'],
          ['年上 adalah "lebih tua", bukan kelompok yang umum diikuti 一緒に住む tanpa konteks.', '年上 means older person and feels incomplete here.'],
          ['元気 adalah kata sifat-na (sehat/bersemangat).', '元気 is a na-adjective (healthy/energetic).'],
          ['一人 (sendirian) bertentangan dengan 一緒に (bersama).', '一人 (alone) contradicts 一緒に (together).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V202',
    meaning: ['ayah saya', 'my father (humble)'],
    usage: [
      'Dipakai ketika membicarakan ayah sendiri kepada orang luar (aturan uchi/soto). Jangan pernah memakai 父 untuk menyebut ayah orang lain atau memanggil ayah sendiri secara langsung.',
      'Used when speaking about your own father to outsiders (uchi/soto rule). Never use 父 for someone else’s father or when addressing your father directly.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '父[ちち]の会社[かいしゃ]', translation: ['perusahaan tempat ayah saya bekerja', 'my father’s company'] },
        { ja: '父[ちち]と母[はは]', translation: ['ayah dan ibu saya', 'my father and mother'] },
      ],
      trap: {
        wrong: ['田中[たなか]さんの父[ちち]は先生[せんせい]です', '田中[たなか]さんの父[ちち]は先生[せんせい]です'],
        right: ['田中[たなか]さんのお父[とう]さんは先生[せんせい]です', '田中[たなか]さんのお父[とう]さんは先生[せんせい]です'],
        note: [
          '父 hanya untuk ayah sendiri saat bicara dengan orang luar; untuk ayah orang lain selalu gunakan お父さん.',
          '父 is only for your own father when talking to others; always use お父さん for someone else’s father.',
        ],
      },
      nuance: [
        {
          compareTerm: 'お父さん',
          compareReading: 'おとうさん',
          diff: [
            '父 = merendah saat menyebut ayah sendiri ke orang lain; お父さん = menyebut ayah orang lain atau memanggil ayah sendiri.',
            '父 is the humble term for your own father to outsiders; お父さん refers to someone else’s father or addresses your own.',
          ],
        },
      ],
      kanjiLinks: [{ character: '父', meaning: ['ayah', 'father'] }],
    },
    examples: [
      {
        context: ['Berbicara dengan guru', 'Talking to a teacher'],
        ja: '父[ちち]は銀行[ぎんこう]で働[はたら]いています。',
        translation: ['Ayah saya bekerja di bank.', 'My father works at a bank.'],
      },
      {
        context: ['Cerita akhir pekan', 'Weekend chat'],
        ja: '父[ちち]は料理[りょうり]がとても上手[じょうず]です。',
        translation: ['Ayah saya sangat pandai memasak.', 'My father is very good at cooking.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan kata 父[ちち] digunakan dengan tepat?', 'When is 父[ちち] used correctly?'],
        '父[ちち]',
        [
          ['menyebut ayah sendiri kepada orang lain', 'referring to your own father to outsiders'],
          ['menyebut ayah teman dengan sopan', 'politely referring to a friend’s father'],
          ['memanggil ayah sendiri di rumah', 'calling out to your own father at home'],
          ['menyebut kakek orang lain', 'referring to someone else’s grandfather'],
        ],
        0,
        [
          ['Benar! 父[ちち] adalah istilah uchi untuk menyebut ayah sendiri kepada orang luar.', 'Correct! 父[ちち] is the in-group term for your own father when talking to others.'],
          ['Untuk ayah teman, gunakan お父[とう]さん.', 'For a friend’s father, use お父[とう]さん.'],
          ['Untuk memanggil ayah sendiri di rumah, dipakai お父[とう]さん atau パパ.', 'To address your own father, use お父[とう]さん or パパ.'],
          ['Kakek orang lain adalah おじいさん.', 'Someone else’s grandfather is おじいさん.'],
        ],
        { hideFurigana: true, skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih istilah yang tepat saat memperkenalkan pekerjaan ayah sendiri kepada rekan kerja.', 'Choose the right term when telling a coworker about your own father’s job.'],
        '私[わたし]の（　　）は高校[こうこう]の英語[えいご]の先生[せんせい]です。',
        [
          ['父[ちち]', '父[ちち]'],
          ['お父[とう]さん', 'お父[とう]さん'],
          ['お兄[にい]さん', 'お兄[にい]さん'],
          ['おじいさん', 'おじいさん'],
        ],
        0,
        [
          ['Tepat! Membicarakan ayah sendiri ke orang luar (sopan) menggunakan 父[ちち].', 'Correct! Referring to your own father to outsiders uses 父[ちち].'],
          ['お父さん terlalu hormat bila dipakai untuk ayah sendiri di depan orang luar.', 'お父さん is honorific and normally avoided for your own father when speaking to outsiders.'],
          ['お兄さん adalah bentuk hormat untuk kakak laki-laki.', 'お兄さん is the honorific form for older brother.'],
          ['おじいさん adalah bentuk hormat untuk kakek.', 'おじいさん is the honorific form for grandfather.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V203',
    meaning: ['ayah (sapaan hormat)', 'father (honorific / direct address)'],
    usage: [
      'Bentuk hormat untuk menyebut ayah orang lain (山田さんのお父さん) sekaligus panggilan sehari-hari kepada ayah sendiri di dalam rumah.',
      'Honorific form for someone else’s father (山田さんのお父さん) and also the standard way to address your own father directly.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お父[とう]さんのお仕事[しごと]', translation: ['pekerjaan ayah Anda', 'your father’s job'] },
        { ja: 'お父[とう]さんに聞[き]く', translation: ['bertanya kepada ayah', 'to ask Dad'] },
      ],
    },
    examples: [
      {
        context: ['Bertanya pada teman', 'Asking a friend'],
        ja: '佐藤[さとう]さんのお父[とう]さんはお元気[げんき]ですか。',
        translation: ['Apakah ayah Sato sehat-sehat saja?', 'Is your father doing well, Sato?'],
      },
      {
        context: ['Percakapan di rumah', 'At home'],
        ja: 'お父[とう]さん、今日[きょう]は何時[なんじ]に帰[かえ]る？',
        translation: ['Ayah, hari ini pulang jam berapa?', 'Dad, what time are you coming home today?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti dan pemakaian tepat untuk お父[とう]さん.', 'Choose the right meaning and usage of お父[とう]さん.'],
        'お父[とう]さん',
        [
          ['ayah orang lain (sopan) atau sapaan ke ayah sendiri', 'someone else’s father (polite) or calling your own dad'],
          ['ibu orang lain (sopan)', 'someone else’s mother (polite)'],
          ['kakak laki-laki sendiri ke orang luar', 'my own older brother to outsiders'],
          ['kakek sendiri ke orang luar', 'my own grandfather to outsiders'],
        ],
        0,
        [
          ['Benar! お父[とう]さん dipakai untuk ayah orang lain dan menyapa ayah sendiri.', 'Correct! お父[とう]さん refers to another’s father or addresses your own father.'],
          ['Ibu orang lain adalah お母[かあ]さん.', 'Someone else’s mother is お母[かあ]さん.'],
          ['Kakak laki-laki sendiri adalah 兄[あに].', 'My own older brother is 兄[あに].'],
          ['Kakek sendiri adalah 祖父[そふ].', 'My own grandfather is 祖父[そふ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan sopan tentang ayah lawan bicara berikut.', 'Complete this polite question about your friend’s father.'],
        'ミラーさんの（　　）はアメリカに住[す]んでいますか。',
        [
          ['お父[とう]さん', 'お父[とう]さん'],
          ['父[ちち]', '父[ちち]'],
          ['母[はは]', '母[はは]'],
          ['兄[あに]', '兄[あに]'],
        ],
        0,
        [
          ['Tepat! Untuk ayah orang lain (ミラーさんの), wajib memakai bentuk hormat お父[とう]さん.', 'Correct! For someone else’s father, use the honorific お父[とう]さん.'],
          ['父 hanya dipakai untuk ayah sendiri.', '父 is only for your own father.'],
          ['母 hanya dipakai untuk ibu sendiri.', '母 is only for your own mother.'],
          ['兄 hanya dipakai untuk kakak laki-laki sendiri.', '兄 is only for your own older brother.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V204',
    meaning: ['ibu saya', 'my mother (humble)'],
    usage: [
      'Istilah merendah untuk menyebut ibu sendiri saat berbicara kepada orang lain di luar keluarga. Pasangan uchi dari お母さん.',
      'Humble term used to talk about your own mother to people outside your family. The in-group counterpart of お母さん.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '母[はは]の料理[りょうり]', translation: ['masakan ibu saya', 'my mother’s cooking'] },
        { ja: '母[はは]に電話[でんわ]する', translation: ['menelepon ibu saya', 'to call my mother'] },
      ],
      nuance: [
        {
          compareTerm: 'お母さん',
          compareReading: 'おかあさん',
          diff: [
            '母 dipakai saat menyebut ibu sendiri ke orang luar; お母さん dipakai untuk ibu orang lain atau menyapa ibu sendiri.',
            '母 refers to your own mother to outsiders; お母さん refers to someone else’s mother or addresses your own.',
          ],
        },
      ],
      kanjiLinks: [{ character: '母', meaning: ['ibu', 'mother'] }],
    },
    examples: [
      {
        context: ['Berbagi cerita di kelas', 'Sharing in class'],
        ja: '母[はは]は毎日[まいにち]朝[あさ]ごはんを作[つく]ってくれます。',
        translation: ['Ibu saya membuatkan sarapan setiap hari.', 'My mother makes breakfast for me every day.'],
      },
      {
        context: ['Hari Ibu', 'Mother’s Day'],
        ja: '母[はは]の誕生日[たんじょうび]に花[はな]を贈[おく]りました。',
        translation: ['Saya memberi bunga pada hari ulang tahun ibu saya.', 'I gave my mother flowers for her birthday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 母[はは]?', 'What does 母[はは] mean?'],
        '母[はは]',
        [
          ['ibu saya (untuk orang luar)', 'my mother (to outsiders)'],
          ['ayah saya (untuk orang luar)', 'my father (to outsiders)'],
          ['nenek saya (untuk orang luar)', 'my grandmother (to outsiders)'],
          ['kakak perempuan saya', 'my older sister'],
        ],
        0,
        [
          ['Benar! 母[はは] berarti ibu saya saat dibicarakan kepada orang lain.', 'Correct! 母[はは] means my mother when speaking to others.'],
          ['Ayah saya adalah 父[ちち].', 'My father is 父[ちち].'],
          ['Nenek saya adalah 祖母[そぼ].', 'My grandmother is 祖母[そぼ].'],
          ['Kakak perempuan saya adalah 姉[あね].', 'My older sister is 姉[あね].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk menceritakan hobi ibu sendiri kepada guru.', 'Choose the right word when telling your teacher about your own mother’s hobby.'],
        '私[わたし]の（　　）は音楽[おんがく]を聞[き]くのが好[す]きです。',
        [
          ['母[はは]', '母[はは]'],
          ['お母[かあ]さん', 'お母[かあ]さん'],
          ['お姉[ねえ]さん', 'お姉[ねえ]さん'],
          ['おばあさん', 'おばあさん'],
        ],
        0,
        [
          ['Tepat! Kepada guru, sebut ibu sendiri dengan 母[はは].', 'Correct! When speaking to a teacher, refer to your own mother as 母[はは].'],
          ['お母さん dipakai untuk ibu orang lain atau panggilan langsung.', 'お母さん is used for someone else’s mother or direct address.'],
          ['お姉さん adalah bentuk hormat untuk kakak perempuan.', 'お姉さん is the honorific term for older sister.'],
          ['おばあさん adalah bentuk hormat untuk nenek.', 'おばあさん is the honorific term for grandmother.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V205',
    meaning: ['ibu (sapaan hormat)', 'mother (honorific / direct address)'],
    usage: [
      'Bentuk hormat untuk menyebut ibu orang lain dan panggilan langsung kepada ibu sendiri. Perhatikan vokal panjang かあ pada bacaannya (おかあさん).',
      'Honorific term for someone else’s mother and the standard direct address for one’s own mother. Note the long vowel かあ in おかあさん.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お母[かあ]さんによろしく', translation: ['salam untuk ibu Anda', 'give my regards to your mother'] },
        { ja: 'お母[かあ]さんの手伝[てつだ]い', translation: ['membantu ibu', 'helping Mom'] },
      ],
    },
    examples: [
      {
        context: ['Berkunjung ke rumah teman', 'Visiting a friend’s house'],
        ja: '鈴木[すずき]さんのお母[かあ]さんはとても優[やさ]しい方[かた]ですね。',
        translation: ['Ibu Suzuki orang yang sangat baik hati ya.', 'Your mother is such a kind person, Suzuki.'],
      },
      {
        context: ['Berpamitan di rumah', 'Leaving home'],
        ja: 'お母[かあ]さん、行[い]ってきます！',
        translation: ['Ibu, saya berangkat dulu!', 'Mom, I am heading out!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お母[かあ]さん.', 'Choose the right meaning for お母[かあ]さん.'],
        'お母[かあ]さん',
        [
          ['ibu (hormat / sapaan)', 'mother (honorific / Mom)'],
          ['ayah (hormat / sapaan)', 'father (honorific / Dad)'],
          ['kakak perempuan (hormat)', 'older sister (honorific)'],
          ['nenek (hormat)', 'grandmother (honorific)'],
        ],
        0,
        [
          ['Benar! お母[かあ]さん berarti ibu (bentuk hormat/sapaan).', 'Correct! お母[かあ]さん means mother (honorific or direct address).'],
          ['Ayah (hormat) adalah お父[とう]さん.', 'Father (honorific) is お父[とう]さん.'],
          ['Kakak perempuan (hormat) adalah お姉[ねえ]さん.', 'Older sister (honorific) is お姉[ねえ]さん.'],
          ['Nenek (hormat) adalah おばあさん.', 'Grandmother (honorific) is おばあさん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang sopan untuk menitipkan salam kepada ibu teman.', 'Choose the polite word to send regards to a friend’s mother.'],
        'どうぞ（　　）によろしくお伝[つた]えください。',
        [
          ['お母[かあ]さん', 'お母[かあ]さん'],
          ['母[はは]', '母[はは]'],
          ['妻[つま]', '妻[つま]'],
          ['姉[あね]', '姉[あね]'],
        ],
        0,
        [
          ['Tepat! Menitipkan salam untuk ibu orang lain wajib menggunakan bentuk hormat お母[かあ]さん.', 'Correct! Sending regards to someone else’s mother requires the honorific お母[かあ]さん.'],
          ['母 hanya dipakai untuk ibu sendiri.', '母 is only for your own mother.'],
          ['妻 hanya dipakai untuk istri sendiri.', '妻 is only for your own wife.'],
          ['姉 hanya dipakai untuk kakak perempuan sendiri.', '姉 is only for your own older sister.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V206',
    meaning: ['kakak laki-laki saya', 'my older brother (humble)'],
    usage: [
      'Menyebut kakak laki-laki kandung sendiri saat berbicara dengan orang lain. Dalam bahasa Jepang, kakak dan adik laki-laki dibedakan secara ketat (兄 vs 弟).',
      'Refers to one’s own older brother when talking to others. Japanese strictly distinguishes older brother (兄) from younger brother (弟).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '兄[あに]が一人[ひとり]いる', translation: ['punya satu kakak laki-laki', 'to have one older brother'] },
        { ja: '兄[あに]の部屋[へや]', translation: ['kamar kakak laki-laki saya', 'my older brother’s room'] },
      ],
      kanjiLinks: [{ character: '兄', meaning: ['kakak laki-laki', 'older brother'] }],
    },
    examples: [
      {
        context: ['Menceritakan saudara', 'Talking about siblings'],
        ja: '兄[あに]は大阪[おおさか]の大学[だいがく]に通[かよ]っています。',
        translation: ['Kakak laki-laki saya kuliah di universitas di Osaka.', 'My older brother attends a university in Osaka.'],
      },
      {
        context: ['Selisih usia', 'Age difference'],
        ja: '兄[あに]は私[わたし]より三歳[さんさい]年上[としうえ]です。',
        translation: ['Kakak laki-laki saya tiga tahun lebih tua daripada saya.', 'My older brother is three years older than me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 兄[あに].', 'Choose the correct meaning of 兄[あに].'],
        '兄[あに]',
        [
          ['kakak laki-laki saya', 'my older brother'],
          ['adik laki-laki saya', 'my younger brother'],
          ['kakak perempuan saya', 'my older sister'],
          ['suami saya', 'my husband'],
        ],
        0,
        [
          ['Benar! 兄[あに] berarti kakak laki-laki sendiri.', 'Correct! 兄[あに] means my older brother.'],
          ['Adik laki-laki adalah 弟[おとうと].', 'Younger brother is 弟[おとうと].'],
          ['Kakak perempuan saya adalah 姉[あね].', 'My older sister is 姉[あね].'],
          ['Suami saya adalah 夫[おっと].', 'My husband is 夫[おっと].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang saudara kandung yang lebih tua.', 'Complete this sentence about an older male sibling.'],
        '私[わたし]には（　　）が一人[ひとり]います。来年[らいねん]結婚[けっこん]します。',
        [
          ['兄[あに]', '兄[あに]'],
          ['お兄[にい]さん', 'お兄[にい]さん'],
          ['お父[とう]さん', 'お父[とう]さん'],
          ['皆[みな]さん', '皆[みな]さん'],
        ],
        0,
        [
          ['Tepat! Membicarakan kakak laki-laki sendiri kepada orang luar menggunakan 兄[あに].', 'Correct! Talking about your own older brother to others uses 兄[あに].'],
          ['お兄さん dipakai untuk kakak laki-laki orang lain atau sapaan langsung.', 'お兄さん is for someone else’s older brother or direct address.'],
          ['お父さん adalah ayah (hormat).', 'お父さん means father (honorific).'],
          ['皆さん berarti semua orang.', '皆さん means everyone.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V207',
    meaning: ['kakak laki-laki (sapaan hormat)', 'older brother (honorific / young man)'],
    usage: [
      'Menyebut kakak laki-laki orang lain dengan sopan, menyapa kakak sendiri, dan kadang dipakai menyapa pria muda yang belum dikenal (seperti pelayan toko).',
      'Politely refers to someone else’s older brother, addresses your own, and is also used casually to address a young man (e.g. a shop clerk).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お兄[にい]さんがいる', translation: ['punya kakak laki-laki', 'to have an older brother'] },
        { ja: '店[みせ]のお兄[にい]さん', translation: ['mas penjaga toko', 'the young man at the shop'] },
      ],
    },
    examples: [
      {
        context: ['Obrolan ringan', 'Small talk'],
        ja: '高橋[たかはし]さんのお兄[にい]さんは何[なん]のスポーツをしていますか。',
        translation: ['Kakak laki-laki Takahashi berolahraga apa?', 'What sport does your older brother play, Takahashi?'],
      },
      {
        context: ['Di rumah', 'At home'],
        ja: 'お兄[にい]さん、この漢字[かんじ]の読[よ]み方[かた]を教[おし]えて。',
        translation: ['Kak, tolong ajari cara baca kanji ini dong.', 'Big brother, show me how to read this kanji.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa bacaan dan arti yang tepat untuk お兄さん?', 'What is the right reading and meaning of お兄さん?'],
        'お兄さん',
        [
          ['おにいさん — kakak laki-laki (hormat)', 'おにいさん — older brother (honorific)'],
          ['おねえさん — kakak laki-laki (hormat)', 'おねえさん — older brother (honorific)'],
          ['おとうさん — kakak laki-laki (hormat)', 'おとうさん — older brother (honorific)'],
          ['おあにさん — kakak laki-laki (hormat)', 'おあにさん — older brother (honorific)'],
        ],
        0,
        [
          ['Benar! お兄さん dibaca おにいさん (vokal panjang いい).', 'Correct! お兄さん is read おにいさん (long いい).'],
          ['おねえさん adalah bacaan untuk お姉さん (kakak perempuan).', 'おねえさん is the reading for お姉さん (older sister).'],
          ['おとうさん adalah bacaan untuk お父さん (ayah).', 'おとうさん is the reading for お父さん (father).'],
          ['Tidak pernah dibaca おあにさん; bacaannya khusus おにいさん.', 'It is never read おあにさん; the reading is おにいさん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan kepada teman tentang kakaknya.', 'Complete this question asking a friend about their older brother.'],
        'キムさんの（　　）も日本語[にほんご]が話[はな]せますか。',
        [
          ['お兄[にい]さん', 'お兄[にい]さん'],
          ['兄[あに]', '兄[あに]'],
          ['父[ちち]', '父[ちち]'],
          ['祖父[そふ]', '祖父[そふ]'],
        ],
        0,
        [
          ['Tepat! Untuk kakak laki-laki teman (キムさんの), gunakan お兄[にい]さん.', 'Correct! For a friend’s older brother, use お兄[にい]さん.'],
          ['兄 hanya untuk kakak laki-laki sendiri.', '兄 is only for your own older brother.'],
          ['父 hanya untuk ayah sendiri.', '父 is only for your own father.'],
          ['祖父 hanya untuk kakek sendiri.', '祖父 is only for your own grandfather.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V208',
    meaning: ['kakak perempuan saya', 'my older sister (humble)'],
    usage: [
      'Istilah uchi untuk menyebut kakak perempuan kandung sendiri kepada orang lain. Berpasangan dengan bentuk hormat お姉さん.',
      'In-group term for referring to your own older sister to outsiders. Pairs with the honorific お姉さん.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '姉[あね]の子供[こども]', translation: ['anak dari kakak perempuan saya', 'my older sister’s child'] },
        { ja: '姉[あね]と買[か]い物[もの]する', translation: ['berbelanja bersama kakak perempuan', 'to go shopping with my older sister'] },
      ],
      kanjiLinks: [{ character: '姉', meaning: ['kakak perempuan', 'older sister'] }],
    },
    examples: [
      {
        context: ['Menceritakan keluarga', 'Talking about family'],
        ja: '姉[あね]は去年[きょねん]結婚[けっこん]して、今[いま]名古屋[なごや]に住[す]んでいます。',
        translation: ['Kakak perempuan saya menikah tahun lalu dan sekarang tinggal di Nagoya.', 'My older sister got married last year and now lives in Nagoya.'],
      },
      {
        context: ['Hobi saudara', 'Sibling’s hobby'],
        ja: '姉[あね]はピアノを弾[ひ]くのが得意[とくい]です。',
        translation: ['Kakak perempuan saya pandai bermain piano.', 'My older sister is good at playing the piano.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 姉[あね].', 'Choose the correct meaning of 姉[あね].'],
        '姉[あね]',
        [
          ['kakak perempuan saya', 'my older sister'],
          ['adik perempuan saya', 'my younger sister'],
          ['ibu saya', 'my mother'],
          ['istri saya', 'my wife'],
        ],
        0,
        [
          ['Benar! 姉[あね] berarti kakak perempuan saya.', 'Correct! 姉[あね] means my older sister.'],
          ['Adik perempuan adalah 妹[いもうと].', 'Younger sister is 妹[いもうと].'],
          ['Ibu saya adalah 母[はは].', 'My mother is 母[はは].'],
          ['Istri saya adalah 妻[つま].', 'My wife is 妻[つま].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kakak perempuan sendiri di bawah ini.', 'Complete this sentence about your own older sister.'],
        '私[わたし]の（　　）は病院[びょういん]で看護師[かんごし]をしています。',
        [
          ['姉[あね]', '姉[あね]'],
          ['お姉[ねえ]さん', 'お姉[ねえ]さん'],
          ['お母[かあ]さん', 'お母[かあ]さん'],
          ['おばあさん', 'おばあさん'],
        ],
        0,
        [
          ['Tepat! Untuk kakak perempuan sendiri di depan orang luar, gunakan 姉[あね].', 'Correct! Use 姉[あね] when talking about your own older sister to others.'],
          ['お姉さん dipakai untuk kakak perempuan orang lain atau sapaan langsung.', 'お姉さん is for someone else’s older sister or direct address.'],
          ['お母さん adalah ibu (hormat).', 'お母さん means mother (honorific).'],
          ['おばあさん adalah nenek (hormat).', 'おばあさん means grandmother (honorific).'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V209',
    meaning: ['kakak perempuan (sapaan hormat)', 'older sister (honorific / young woman)'],
    usage: [
      'Menyebut kakak perempuan orang lain dengan sopan atau menyapa kakak perempuan sendiri. Perhatikan vokal panjang ねえ pada bacaan おねえさん.',
      'Politely refers to someone else’s older sister or directly addresses your own. Watch the long vowel ねえ in おねえさん.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '優[やさ]しいお姉[ねえ]さん', translation: ['kakak perempuan yang ramah', 'a kind older sister / young woman'] },
        { ja: 'お姉[ねえ]さんに似[に]ている', translation: ['mirip dengan kakak perempuannya', 'to look like one’s older sister'] },
      ],
    },
    examples: [
      {
        context: ['Melihat foto teman', 'Looking at a friend’s photo'],
        ja: 'この写真[しゃしん]の人[ひと]が森[もり]さんのお姉[ねえ]さんですか。',
        translation: ['Apakah orang di foto ini kakak perempuan Mori?', 'Is the person in this photo your older sister, Mori?'],
      },
      {
        context: ['Percakapan bersaudara', 'Talking to sister'],
        ja: 'お姉[ねえ]さん、その本[ほん]を借[か]りてもいい？',
        translation: ['Kak, boleh aku pinjam buku itu?', 'Sis, may I borrow that book?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti tepat untuk お姉さん.', 'Choose the correct reading and meaning for お姉さん.'],
        'お姉さん',
        [
          ['おねえさん — kakak perempuan (hormat)', 'おねえさん — older sister (honorific)'],
          ['おにいさん — kakak perempuan (hormat)', 'おにいさん — older sister (honorific)'],
          ['おかあさん — kakak perempuan (hormat)', 'おかあさん — older sister (honorific)'],
          ['おあねさん — kakak perempuan (hormat)', 'おあねさん — older sister (honorific)'],
        ],
        0,
        [
          ['Benar! お姉さん dibaca おねえさん dan berarti kakak perempuan (hormat).', 'Correct! お姉さん is read おねえさん and means older sister (honorific).'],
          ['おにいさん adalah bacaan untuk お兄さん (kakak laki-laki).', 'おにいさん is for お兄さん (older brother).'],
          ['おかあさん adalah bacaan untuk お母さん (ibu).', 'おかあさん is for お母さん (mother).'],
          ['Bacaan yang benar adalah おねえさん, bukan おあねさん.', 'The reading is おねえさん, not おあねさん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih istilah yang sopan saat memuji kakak perempuan teman.', 'Choose the polite word when complimenting a friend’s older sister.'],
        'ユキさんの（　　）は歌[うた]がとても上手[じょうず]ですね。',
        [
          ['お姉[ねえ]さん', 'お姉[ねえ]さん'],
          ['姉[あね]', '姉[あね]'],
          ['母[はは]', '母[はは]'],
          ['祖母[そぼ]', '祖母[そぼ]'],
        ],
        0,
        [
          ['Tepat! Memuji kakak perempuan teman (ユキさんの) memakai bentuk hormat お姉[ねえ]さん.', 'Correct! Referring to a friend’s older sister uses お姉[ねえ]さん.'],
          ['姉 hanya untuk kakak perempuan sendiri.', '姉 is only for your own older sister.'],
          ['母 hanya untuk ibu sendiri.', '母 is only for your own mother.'],
          ['祖母 hanya untuk nenek sendiri.', '祖母 is only for your own grandmother.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V210',
    meaning: ['adik laki-laki', 'younger brother'],
    usage: [
      'Menyebut adik laki-laki sendiri. Jika ingin menyebut adik laki-laki orang lain secara sopan, tambahkan さん menjadi 弟さん (おとうとさん).',
      'Refers to one’s own younger brother. To speak politely about someone else’s younger brother, add さん to make 弟さん (おとうとさん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '弟[おとうと]と遊[あそ]ぶ', translation: ['bermain bersama adik laki-laki', 'to play with my younger brother'] },
        { ja: '弟[おとうと]さん', translation: ['adik laki-laki Anda (sopan)', 'your younger brother (polite)'] },
      ],
      kanjiLinks: [{ character: '弟', meaning: ['adik laki-laki', 'younger brother'] }],
    },
    examples: [
      {
        context: ['Menceritakan saudara', 'Talking about siblings'],
        ja: '弟[おとうと]は今[いま]、中学生[ちゅうがくせい]です。',
        translation: ['Adik laki-laki saya sekarang murid SMP.', 'My younger brother is currently a junior high school student.'],
      },
      {
        context: ['Membeli hadiah', 'Buying a gift'],
        ja: '弟[おとうと]のために新[あたら]しい靴[くつ]を買[か]いました。',
        translation: ['Saya membelikan sepatu baru untuk adik laki-laki saya.', 'I bought new shoes for my younger brother.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 弟[おとうと].', 'Choose the right meaning for 弟[おとうと].'],
        '弟[おとうと]',
        [
          ['adik laki-laki', 'younger brother'],
          ['kakak laki-laki', 'older brother'],
          ['adik perempuan', 'younger sister'],
          ['ayah (hormat)', 'father (honorific)'],
        ],
        0,
        [
          ['Benar! 弟[おとうと] berarti adik laki-laki.', 'Correct! 弟[おとうと] means younger brother.'],
          ['Kakak laki-laki adalah 兄[あに] / お兄[にい]さん.', 'Older brother is 兄[あに] / お兄[にい]さん.'],
          ['Adik perempuan adalah 妹[いもうと].', 'Younger sister is 妹[いもうと].'],
          ['Ayah (hormat) adalah お父[とう]さん (jangan tertukar おとうと dengan おとうさん!).', 'Father (honorific) is お父[とう]さん (do not confuse おとうと with おとうさん!).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang saudara yang lebih muda berikut.', 'Complete this sentence about a younger male sibling.'],
        '（　　）は私[わたし]より二歳[にさい]若[わか]くて、サッカーが好[す]きです。',
        [
          ['弟[おとうと]', '弟[おとうと]'],
          ['兄[あに]', '兄[あに]'],
          ['父[ちち]', '父[ちち]'],
          ['祖父[そふ]', '祖父[そふ]'],
        ],
        0,
        [
          ['Tepat! Dua tahun lebih muda dari pembicara berarti 弟[おとうと] (adik laki-laki).', 'Correct! Two years younger than the speaker fits 弟[おとうと] (younger brother).'],
          ['兄 adalah kakak laki-laki yang lebih tua.', '兄 is an older brother.'],
          ['父 adalah ayah sendiri.', '父 is one’s father.'],
          ['祖父 adalah kakek sendiri.', '祖父 is one’s grandfather.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V211',
    meaning: ['adik perempuan', 'younger sister'],
    usage: [
      'Menyebut adik perempuan sendiri. Untuk menyebut adik perempuan orang lain secara sopan, gunakan 妹さん (いもうとさん).',
      'Refers to one’s own younger sister. For someone else’s younger sister, use the polite form 妹さん (いもうとさん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '妹[いもうと]の学校[がっこう]', translation: ['sekolah adik perempuan saya', 'my younger sister’s school'] },
        { ja: '妹[いもうと]さん', translation: ['adik perempuan Anda (sopan)', 'your younger sister (polite)'] },
      ],
      kanjiLinks: [{ character: '妹', meaning: ['adik perempuan', 'younger sister'] }],
    },
    examples: [
      {
        context: ['Menceritakan keluarga', 'Talking about family'],
        ja: '妹[いもうと]は絵[え]を描[か]くのが大好[だいす]きです。',
        translation: ['Adik perempuan saya sangat suka menggambar.', 'My younger sister loves drawing pictures.'],
      },
      {
        context: ['Menjemput adik', 'Picking up sister'],
        ja: '夕方[ゆうがた]、駅[えき]まで妹[いもうと]を迎[むか]えに行[い]きました。',
        translation: ['Sore hari saya pergi menjemput adik perempuan di stasiun.', 'In the evening I went to the station to pick up my younger sister.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 妹[いもうと]?', 'What does 妹[いもうと] mean?'],
        '妹[いもうと]',
        [
          ['adik perempuan', 'younger sister'],
          ['kakak perempuan', 'older sister'],
          ['adik laki-laki', 'younger brother'],
          ['nenek saya', 'my grandmother'],
        ],
        0,
        [
          ['Benar! 妹[いもうと] berarti adik perempuan.', 'Correct! 妹[いもうと] means younger sister.'],
          ['Kakak perempuan adalah 姉[あね] / お姉[ねえ]さん.', 'Older sister is 姉[あね] / お姉[ねえ]さん.'],
          ['Adik laki-laki adalah 弟[おとうと].', 'Younger brother is 弟[おとうと].'],
          ['Nenek saya adalah 祖母[そぼ].', 'My grandmother is 祖母[そぼ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk saudara perempuan yang masih SD.', 'Choose the right word for a younger sister in elementary school.'],
        '来年[らいねん]、（　　）は小学生[しょうがくせい]になります。',
        [
          ['妹[いもうと]', '妹[いもうと]'],
          ['姉[あね]', '姉[あね]'],
          ['母[はは]', '母[はは]'],
          ['妻[つま]', '妻[つま]'],
        ],
        0,
        [
          ['Tepat! Saudara perempuan yang baru akan masuk SD adalah 妹[いもうと].', 'Correct! A sister about to enter elementary school is 妹[いもうと].'],
          ['姉 adalah kakak perempuan yang lebih tua.', '姉 is an older sister.'],
          ['母 adalah ibu.', '母 is mother.'],
          ['妻 adalah istri.', '妻 is wife.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V212',
    meaning: ['kakek saya', 'my grandfather (humble)'],
    usage: [
      'Istilah formal/merendah untuk menyebut kakek sendiri kepada orang luar. Pasangan uchi dari おじいさん.',
      'Humble/formal term for referring to your own grandfather to outsiders. The in-group counterpart of おじいさん.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '祖父[そふ]の家[いえ]', translation: ['rumah kakek saya', 'my grandfather’s house'] },
        { ja: '祖父[そふ]と祖母[そぼ]', translation: ['kakek dan nenek saya', 'my grandfather and grandmother'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan kakek', 'Talking about grandfather'],
        ja: '祖父[そふ]は今年[ことし]八十歳[はちじゅっさい]ですが、とても元気[げんき]です。',
        translation: ['Kakek saya berusia 80 tahun tahun ini, tetapi sangat sehat.', 'My grandfather is 80 this year, yet very energetic.'],
      },
      {
        context: ['Kenangan masa kecil', 'Childhood memory'],
        ja: '夏[なつ]になるといつも祖父[そふ]の町[まち]へ行[い]きました。',
        translation: ['Setiap musim panas saya selalu pergi ke kota tempat tinggal kakek saya.', 'Every summer I used to visit my grandfather’s town.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 祖父[そふ].', 'Choose the correct meaning of 祖父[そふ].'],
        '祖父[そふ]',
        [
          ['kakek saya', 'my grandfather'],
          ['nenek saya', 'my grandmother'],
          ['ayah saya', 'my father'],
          ['orang tua saya', 'my parents'],
        ],
        0,
        [
          ['Benar! 祖父[そふ] berarti kakek saya.', 'Correct! 祖父[そふ] means my grandfather.'],
          ['Nenek saya adalah 祖母[そぼ].', 'My grandmother is 祖母[そぼ].'],
          ['Ayah saya adalah 父[ちち].', 'My father is 父[ちち].'],
          ['Orang tua saya adalah 両親[りょうしん].', 'My parents is 両親[りょうしん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih istilah yang tepat saat membicarakan kakek sendiri dalam wawancara.', 'Choose the right term for your own grandfather in a polite setting.'],
        '私[わたし]の（　　）は昔[むかし]、船[ふね]の仕事[しごと]をしていました。',
        [
          ['祖父[そふ]', '祖父[そふ]'],
          ['おじいさん', 'おじいさん'],
          ['お父[とう]さん', 'お父[とう]さん'],
          ['お兄[にい]さん', 'お兄[にい]さん'],
        ],
        0,
        [
          ['Tepat! Di situasi sopan/orang luar, kakek sendiri disebut 祖父[そふ].', 'Correct! In polite speech to outsiders, refer to your own grandfather as 祖父[そふ].'],
          ['おじいさん dipakai untuk kakek orang lain atau sapaan akrab di keluarga.', 'おじいさん is for someone else’s grandfather or casual family address.'],
          ['お父さん adalah bentuk hormat untuk ayah.', 'お父さん is honorific for father.'],
          ['お兄さん adalah bentuk hormat untuk kakak laki-laki.', 'お兄さん is honorific for older brother.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V213',
    meaning: ['kakek; pria lanjut usia', 'grandfather; elderly man'],
    usage: [
      'Menyebut kakek orang lain, menyapa kakek sendiri, atau menyebut pria lansia pada umumnya. Wajib melafalkan vokal panjang いい agar tidak berubah arti menjadi paman (おじさん)!',
      'Refers to someone else’s grandfather, addresses your own, or refers to an elderly man. Pronounce the long vowel いい clearly so it does not mean uncle (おじさん)!',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '優[やさ]しいおじいさん', translation: ['kakek yang baik hati', 'a kind elderly man / grandfather'] },
        { ja: 'おじいさんの話[はなし]', translation: ['cerita kakek', 'Grandpa’s story'] },
      ],
      trap: {
        wrong: ['おじさん (paman / pria paruh baya)', 'おじさん (uncle / middle-aged man)'],
        right: ['おじいさん (kakek / pria lanjut usia)', 'おじいさん (grandfather / elderly man)'],
        note: [
          'Satu huruf い membedakan generasi: おじいさん (い ganda) = kakek, sedangkan おじさん (い tunggal) = paman.',
          'One extra い changes the generation: おじいさん (long ii) = grandfather, whereas おじさん (short i) = uncle.',
        ],
      },
      nuance: [
        {
          compareTerm: 'おじさん',
          diff: [
            'おじいさん = kakek / lansia; おじさん = paman / om (pria paruh baya).',
            'おじいさん means grandfather or elderly man; おじさん means uncle or middle-aged man.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '電車[でんしゃ]でおじいさんに席[せき]を譲[ゆず]りました。',
        translation: ['Di kereta saya memberikan kursi kepada seorang kakek.', 'I gave up my seat on the train to an elderly man.'],
      },
      {
        context: ['Bertanya pada teman', 'Asking a friend'],
        ja: 'あきこさんのおじいさんはどちらに住[す]んでいますか。',
        translation: ['Kakek Akiko tinggal di mana?', 'Where does your grandfather live, Akiko?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa perbedaan arti antara おじいさん dan おじさん?', 'What is the difference between おじいさん and おじさん?'],
        'おじいさん',
        [
          ['おじいさん = kakek; おじさん = paman', 'おじいさん = grandfather; おじさん = uncle'],
          ['おじいさん = paman; おじさん = kakek', 'おじいさん = uncle; おじさん = grandfather'],
          ['keduanya sama persis artinya', 'both have the exact same meaning'],
          ['おじいさん = ayah; おじさん = kakak', 'おじいさん = father; おじさん = older brother'],
        ],
        0,
        [
          ['Benar! Vokal panjang いい pada おじいさん berarti kakek/lansia, sedangkan おじさん berarti paman.', 'Correct! The long vowel いい in おじいさん means grandfather/elderly man, while おじさん means uncle.'],
          ['Terbalik: justru おじいさん yang berarti kakek.', 'That is reversed: おじいさん is grandfather.'],
          ['Panjang vokal dalam bahasa Jepang mengubah arti kata.', 'Vowel length changes word meaning in Japanese.'],
          ['Ayah adalah お父さん dan kakak laki-laki adalah お兄さん.', 'Father is お父さん and older brother is お兄さん.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di bus berikut untuk pria lanjut usia.', 'Complete this sentence on a bus about an elderly man.'],
        'バスで白[しろ]い帽子[ぼうし]の（　　）が親切[しんせつ]に道[みち]を教[おし]えてくれました。',
        [
          ['おじいさん', 'おじいさん'],
          ['祖父[そふ]', '祖父[そふ]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['子供[こども]', '子供[こども]'],
        ],
        0,
        [
          ['Tepat! Untuk menyebut pria lanjut usia yang ditemui di jalan, pakai おじいさん.', 'Correct! Use おじいさん for an elderly man you meet outside.'],
          ['祖父 hanya dipakai untuk kakek kandung sendiri.', '祖父 is only for your own grandfather.'],
          ['赤ちゃん berarti bayi, tentu tidak bisa memberi petunjuk jalan.', '赤ちゃん means baby, who cannot give directions.'],
          ['子供 berarti anak-anak.', '子供 means child.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V214',
    meaning: ['nenek saya', 'my grandmother (humble)'],
    usage: [
      'Istilah merendah untuk menyebut nenek sendiri saat berbicara dengan orang luar. Pasangan uchi dari おばあさん.',
      'Humble term for referring to your own grandmother to people outside the family. In-group counterpart of おばあさん.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '祖母[そぼ]に会[あ]いに行[い]く', translation: ['pergi menjenguk nenek saya', 'to go visit my grandmother'] },
        { ja: '祖母[そぼ]の着物[きもの]', translation: ['kimono milik nenek saya', 'my grandmother’s kimono'] },
      ],
    },
    examples: [
      {
        context: ['Pulang kampung', 'Visiting relatives'],
        ja: 'お正月[しょうがつ]に北海道[ほっかいどう]の祖母[そぼ]に会[あ]いました。',
        translation: ['Saat Tahun Baru saya bertemu nenek saya di Hokkaido.', 'At New Year’s I visited my grandmother in Hokkaido.'],
      },
      {
        context: ['Cerita keluarga', 'Family story'],
        ja: '祖母[そぼ]は毎日[まいにち]庭[にわ]の花[はな]に水[みず]をあげます。',
        translation: ['Nenek saya menyiram bunga di kebun setiap hari.', 'My grandmother waters the garden flowers every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 祖母[そぼ].', 'Choose the right meaning for 祖母[そぼ].'],
        '祖母[そぼ]',
        [
          ['nenek saya', 'my grandmother'],
          ['kakek saya', 'my grandfather'],
          ['ibu saya', 'my mother'],
          ['istri saya', 'my wife'],
        ],
        0,
        [
          ['Benar! 祖母[そぼ] berarti nenek saya.', 'Correct! 祖母[そぼ] means my grandmother.'],
          ['Kakek saya adalah 祖父[そふ].', 'My grandfather is 祖父[そふ].'],
          ['Ibu saya adalah 母[はは].', 'My mother is 母[はは].'],
          ['Istri saya adalah 妻[つま].', 'My wife is 妻[つま].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat perkenalan tentang nenek sendiri berikut.', 'Complete this polite sentence about your own grandmother.'],
        '私[わたし]の（　　）は京都[きょうと]で生[う]まれました。',
        [
          ['祖母[そぼ]', '祖母[そぼ]'],
          ['おばあさん', 'おばあさん'],
          ['お母[かあ]さん', 'お母[かあ]さん'],
          ['お姉[ねえ]さん', 'お姉[ねえ]さん'],
        ],
        0,
        [
          ['Tepat! Membicarakan nenek sendiri secara sopan ke orang lain memakai 祖母[そぼ].', 'Correct! Referring to your own grandmother politely to others uses 祖母[そぼ].'],
          ['おばあさん dipakai untuk nenek orang lain atau sapaan langsung.', 'おばあさん is for someone else’s grandmother or direct address.'],
          ['お母さん adalah ibu (hormat).', 'お母さん means mother (honorific).'],
          ['お姉さん adalah kakak perempuan (hormat).', 'お姉さん means older sister (honorific).'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V215',
    meaning: ['nenek; perempuan lanjut usia', 'grandmother; elderly woman'],
    usage: [
      'Menyebut nenek orang lain, menyapa nenek sendiri, atau menyebut perempuan lansia. Vokal panjang ああ wajib jelas agar tidak tertukar dengan おばさん (bibi/tante).',
      'Refers to someone else’s grandmother, addresses your own, or refers to an elderly woman. Keep the long ああ distinct from おばさん (aunt / middle-aged woman).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '元気[げんき]なおばあさん', translation: ['nenek yang sehat dan bersemangat', 'an energetic elderly woman'] },
        { ja: 'おばあさんの味[あじ]', translation: ['rasa masakan nenek', 'Grandma’s home cooking'] },
      ],
      trap: {
        wrong: ['おばさん (bibi / tante / ibu-ibu)', 'おばさん (aunt / middle-aged woman)'],
        right: ['おばあさん (nenek / perempuan lanjut usia)', 'おばあさん (grandmother / elderly woman)'],
        note: [
          'Hati-hati vokal panjang: おばあさん (ああ) = nenek/lansia, sedangkan おばさん (あ tunggal) = bibi/tante.',
          'Watch the long vowel: おばあさん (long aa) = grandmother, whereas おばさん (short a) = aunt.',
        ],
      },
    },
    examples: [
      {
        context: ['Membantu di jalan', 'Helping on the street'],
        ja: '駅[えき]の階段[かいだん]でおばあさんの荷物[にもつ]を持[も]ちました。',
        translation: ['Di tangga stasiun saya membawakan barang milik seorang nenek.', 'I carried an elderly woman’s bag on the station stairs.'],
      },
      {
        context: ['Menanyakan kabar', 'Asking after family'],
        ja: '健太[けんた]さんのおばあさんはお元気[げんき]ですか。',
        translation: ['Apakah nenek Kenta sehat?', 'Is your grandmother doing well, Kenta?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk おばあさん.', 'Choose the right meaning for おばあさん.'],
        'おばあさん',
        [
          ['nenek; perempuan lanjut usia', 'grandmother; elderly woman'],
          ['bibi; tante', 'aunt'],
          ['kakek; pria lanjut usia', 'grandfather; elderly man'],
          ['kakak perempuan', 'older sister'],
        ],
        0,
        [
          ['Benar! おばあさん (dengan ああ panjang) berarti nenek atau perempuan lanjut usia.', 'Correct! おばあさん (with long ああ) means grandmother or elderly woman.'],
          ['Bibi/tante adalah おばさん (tanpa あ ganda).', 'Aunt is おばさん (without the double あ).'],
          ['Kakek adalah おじいさん.', 'Grandfather is おじいさん.'],
          ['Kakak perempuan adalah お姉[ねえ]さん.', 'Older sister is お姉[ねえ]さん.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk menyebut perempuan lanjut usia di taman.', 'Choose the right word for an elderly woman in the park.'],
        '公園[こうえん]のベンチに（　　）が座[すわ]って休[やす]んでいます。',
        [
          ['おばあさん', 'おばあさん'],
          ['祖母[そぼ]', '祖母[そぼ]'],
          ['母[はは]', '母[はは]'],
          ['妻[つま]', '妻[つま]'],
        ],
        0,
        [
          ['Tepat! Menyebut nenek/lansia perempuan yang dilihat di taman memakai おばあさん.', 'Correct! Use おばあさん for an elderly woman you see in the park.'],
          ['祖母 khusus untuk nenek kandung sendiri.', '祖母 only refers to your own grandmother.'],
          ['母 khusus untuk ibu sendiri.', '母 only refers to your own mother.'],
          ['妻 khusus untuk istri sendiri.', '妻 only refers to your own wife.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V216',
    meaning: ['orang tua (ayah dan ibu)', 'parents (both father and mother)'],
    usage: [
      'Menyebut kedua orang tua (ayah dan ibu sekaligus). Untuk orang tua orang lain secara sopan, tambahkan ご menjadi ご両親.',
      'Refers to both parents together (father and mother). Add ご to make ご両親 when politely referring to someone else’s parents.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '両親[りょうしん]と住[す]む', translation: ['tinggal bersama orang tua', 'to live with one’s parents'] },
        { ja: 'ご両親[りょうしん]', translation: ['orang tua Anda (sopan)', 'your parents (polite)'] },
      ],
    },
    examples: [
      {
        context: ['Tinggal terpisah', 'Living away from home'],
        ja: '両親[りょうしん]は今[いま]、国[くに]に住[す]んでいます。',
        translation: ['Orang tua saya sekarang tinggal di negara asal saya.', 'My parents currently live in my home country.'],
      },
      {
        context: ['Ucapan terima kasih', 'Expressing gratitude'],
        ja: '毎月[まいつき]一度[いちど]、両親[りょうしん]にビデオ電話[でんわ]をします。',
        translation: ['Sebulan sekali saya melakukan panggilan video kepada orang tua saya.', 'Once a month I video-call my parents.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 両親[りょうしん].', 'Choose the correct meaning of 両親[りょうしん].'],
        '両親[りょうしん]',
        [
          ['orang tua (ayah dan ibu)', 'parents (both father and mother)'],
          ['semua anggota keluarga', 'all family members'],
          ['kakek dan nenek', 'grandparents'],
          ['suami dan istri', 'husband and wife'],
        ],
        0,
        [
          ['Benar! 両 (kedua) + 親 (orang tua) = ayah dan ibu.', 'Correct! 両 (both) + 親 (parents) = father and mother.'],
          ['Seluruh keluarga adalah 家族[かぞく].', 'The whole family is 家族[かぞく].'],
          ['Kakek dan nenek adalah 祖父母[そふぼ] / おじいさんとおばあさん.', 'Grandparents are 祖父母[そふぼ].'],
          ['Suami dan istri adalah 夫婦[ふうふ] / 夫と妻.', 'Husband and wife are 夫婦[ふうふ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang dua orang yang membesarkan pembicara.', 'Complete this sentence referring to both father and mother.'],
        '結婚[けっこん]する前[まえ]に、彼女[かのじょ]の（　　）に挨拶[あいさつ]しました。',
        [
          ['ご両親[りょうしん]', 'ご両親[りょうしん]'],
          ['一人[ひとり]', '一人[ひとり]'],
          ['男[おとこ]の子[こ]', '男[おとこ]の子[こ]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
        ],
        0,
        [
          ['Tepat! ご両親[りょうしん] adalah sebutan sopan untuk kedua orang tua pasangan.', 'Correct! ご両親[りょうしん] politely refers to a partner’s parents.'],
          ['一人 berarti satu orang.', '一人 means one person.'],
          ['男の子 berarti anak laki-laki.', '男の子 means boy.'],
          ['赤ちゃん berarti bayi.', '赤ちゃん means baby.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V217',
    meaning: ['suami saya', 'my husband'],
    usage: [
      'Kata netral dan modern untuk menyebut suami sendiri kepada orang lain. Untuk menyebut suami orang lain secara sopan, gunakan ご主人 (ごしゅじん).',
      'Neutral, modern term for referring to one’s own husband to others. For someone else’s husband, politely use ご主人 (ごしゅじん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '夫[おっと]の仕事[しごと]', translation: ['pekerjaan suami saya', 'my husband’s work'] },
        { ja: '夫[おっと]と結婚[けっこん]する', translation: ['menikah dengan suami saya', 'to marry my husband'] },
      ],
      nuance: [
        {
          compareTerm: 'ご主人',
          compareReading: 'ごしゅじん',
          diff: [
            '夫 dipakai untuk menyebut suami sendiri; ご主人 dipakai secara sopan saat menyebut suami lawan bicara atau orang lain.',
            '夫 refers to your own husband; ご主人 politely refers to someone else’s husband.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Berkenalan dengan tetangga', 'Meeting a neighbor'],
        ja: '夫[おっと]は今[いま]、出張[しゅっちょう]で大阪[おおさか]へ行[い]っています。',
        translation: ['Suami saya sekarang sedang dinas ke Osaka.', 'My husband is currently in Osaka on a business trip.'],
      },
      {
        context: ['Kegiatan rumah tangga', 'Household routine'],
        ja: '週末[しゅうまつ]は夫[おっと]と一緒[いっしょ]に料理[りょうり]を作[つく]ります。',
        translation: ['Akhir pekan saya memasak bersama suami saya.', 'On weekends I cook together with my husband.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 夫[おっと].', 'Choose the right meaning for 夫[おっと].'],
        '夫[おっと]',
        [
          ['suami saya', 'my husband'],
          ['istri saya', 'my wife'],
          ['ayah saya', 'my father'],
          ['kakak laki-laki saya', 'my older brother'],
        ],
        0,
        [
          ['Benar! 夫[おっと] berarti suami saya.', 'Correct! 夫[おっと] means my husband.'],
          ['Istri saya adalah 妻[つま].', 'My wife is 妻[つま].'],
          ['Ayah saya adalah 父[ちち].', 'My father is 父[ちち].'],
          ['Kakak laki-laki saya adalah 兄[あに].', 'My older brother is 兄[あに].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pasangan hidup laki-laki sendiri berikut.', 'Complete this sentence referring to one’s own husband.'],
        '私[わたし]は三年前[さんねんまえ]に（　　）と結婚[けっこん]しました。',
        [
          ['夫[おっと]', '夫[おっと]'],
          ['父[ちち]', '父[ちち]'],
          ['祖父[そふ]', '祖父[そふ]'],
          ['弟[おとうと]', '弟[おとうと]'],
        ],
        0,
        [
          ['Tepat! 夫[おっと]と結婚しました merujuk kepada suami sendiri.', 'Correct! 夫[おっと] refers to one’s own husband.'],
          ['父 adalah ayah sendiri.', '父 means my father.'],
          ['祖父 adalah kakek sendiri.', '祖父 means my grandfather.'],
          ['弟 adalah adik laki-laki sendiri.', '弟 means my younger brother.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V218',
    meaning: ['istri saya', 'my wife'],
    usage: [
      'Kata netral yang paling umum dipakai untuk menyebut istri sendiri kepada orang luar. Untuk istri orang lain secara sopan, gunakan 奥さん (おくさん).',
      'Standard, neutral term for referring to your own wife to others. For someone else’s wife, politely use 奥さん (おくさん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '妻[つま]と二人[ふたり]で', translation: ['berdua dengan istri saya', 'just my wife and me'] },
        { ja: '妻[つま]の両親[りょうしん]', translation: ['orang tua istri saya (mertua)', 'my wife’s parents'] },
      ],
      nuance: [
        {
          compareTerm: '奥さん',
          compareReading: 'おくさん',
          diff: [
            '妻 dipakai untuk menyebut istri sendiri; 奥さん dipakai secara sopan saat menyebut istri orang lain.',
            '妻 refers to your own wife; 奥さん politely refers to someone else’s wife.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di kantor', 'At the office'],
        ja: '今日[きょう]は妻[つま]の誕生日[たんじょうび]なので、早[はや]く帰[かえ]ります。',
        translation: ['Hari ini ulang tahun istri saya, jadi saya pulang lebih awal.', 'Today is my wife’s birthday, so I am heading home early.'],
      },
      {
        context: ['Rencana wisata', 'Travel plan'],
        ja: '来月[らいげつ]、妻[つま]と二人[ふたり]で温泉[おんせん]へ行[い]きます。',
        translation: ['Bulan depan saya pergi ke pemandian air panas berdua bersama istri.', 'Next month my wife and I are going to a hot spring together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 妻[つま]?', 'What does 妻[つま] mean?'],
        '妻[つま]',
        [
          ['istri saya', 'my wife'],
          ['suami saya', 'my husband'],
          ['ibu saya', 'my mother'],
          ['adik perempuan saya', 'my younger sister'],
        ],
        0,
        [
          ['Benar! 妻[つま] berarti istri saya.', 'Correct! 妻[つま] means my wife.'],
          ['Suami saya adalah 夫[おっと].', 'My husband is 夫[おっと].'],
          ['Ibu saya adalah 母[はは].', 'My mother is 母[はは].'],
          ['Adik perempuan saya adalah 妹[いもうと].', 'My younger sister is 妹[いもうと].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat seorang pria yang bercerita tentang istrinya.', 'Complete this sentence where a man talks about his wife.'],
        '（　　）は先週[せんしゅう]から日本語[にほんご]の勉強[べんきょう]を始[はじ]めました。',
        [
          ['妻[つま]', '妻[つま]'],
          ['皆[みな]さん', '皆[みな]さん'],
          ['人々[ひとびと]', '人々[ひとびと]'],
          ['何人[なんにん]', '何人[なんにん]'],
        ],
        0,
        [
          ['Tepat! 妻[つま] adalah sebutan wajar untuk istri sendiri.', 'Correct! 妻[つま] is the natural way to refer to one’s own wife.'],
          ['皆さん berarti hadirin/semua orang.', '皆さん means everyone.'],
          ['人々 berarti orang-orang secara umum.', '人々 means people in general.'],
          ['何人 adalah kata tanya (berapa orang).', '何人 is a question word (how many people).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V219',
    meaning: ['anak; anak-anak', 'child; children'],
    usage: [
      'Menyebut anak sendiri maupun anak kecil pada umumnya (lawan kata dari 大人, orang dewasa). Untuk anak orang lain secara sopan, gunakan お子さん (おこさん).',
      'Refers to one’s own child or children in general (opposite of 大人, adult). For someone else’s child, politely say お子さん (おこさん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '子供[こども]が二人[ふたり]いる', translation: ['mempunyai dua anak', 'to have two children'] },
        { ja: '子供[こども]のころ', translation: ['waktu masih kecil', 'when one was a child'] },
      ],
      kanjiLinks: [{ character: '子', meaning: ['anak', 'child'] }],
    },
    examples: [
      {
        context: ['Menceritakan keluarga', 'Talking about family'],
        ja: '私[わたし]には子供[こども]が二人[ふたり]います。',
        translation: ['Saya mempunyai dua orang anak.', 'I have two children.'],
      },
      {
        context: ['Mengingat masa kecil', 'Remembering childhood'],
        ja: '子供[こども]のころ、よくこの公園[こうえん]で遊[あそ]びました。',
        translation: ['Waktu masih kecil, saya sering bermain di taman ini.', 'When I was a child, I often played in this park.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 子供[こども].', 'Choose the right meaning for 子供[こども].'],
        '子供[こども]',
        [
          ['anak; anak-anak', 'child; children'],
          ['orang dewasa', 'adult'],
          ['bayi baru lahir', 'newborn baby'],
          ['orang tua', 'parents'],
        ],
        0,
        [
          ['Benar! 子供[こども] berarti anak atau anak-anak.', 'Correct! 子供[こども] means child or children.'],
          ['Orang dewasa adalah 大人[おとな].', 'Adult is 大人[おとな].'],
          ['Bayi adalah 赤[あか]ちゃん.', 'Baby is 赤[あか]ちゃん.'],
          ['Orang tua adalah 両親[りょうしん].', 'Parents is 両親[りょうしん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat harga tiket museum untuk dewasa dan anak.', 'Complete this museum ticket sentence contrasting adults and children.'],
        '大人[おとな]は千円[せんえん]ですが、（　　）は五百円[ごひゃくえん]です。',
        [
          ['子供[こども]', '子供[こども]'],
          ['両親[りょうしん]', '両親[りょうしん]'],
          ['夫婦[ふうふ]', '夫婦[ふうふ]'],
          ['人々[ひとびと]', '人々[ひとびと]'],
        ],
        0,
        [
          ['Tepat! Pasangan tarif untuk 大人 (dewasa) adalah 子供[こども] (anak-anak).', 'Correct! The fare counterpart to 大人 (adult) is 子供[こども] (child).'],
          ['両親 adalah orang tua (termasuk tarif dewasa).', '両親 means parents (adult fare).'],
          ['夫婦 berarti pasangan suami-istri.', '夫婦 means married couple.'],
          ['人々 berarti orang-orang secara umum.', '人々 means people in general.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V220',
    meaning: ['bayi', 'baby; infant'],
    usage: [
      'Menyebut bayi (secara harfiah 赤 "merah" + ちゃん, merujuk kulit kemerahan bayi yang baru lahir). Selalu disertai ちゃん bahkan dalam percakapan sopan.',
      'Refers to a baby (literally 赤 "red" + ちゃん, from a newborn’s rosy skin). Always keeps ちゃん even in polite speech.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '赤[あか]ちゃんが生[う]まれる', translation: ['bayi lahir', 'a baby is born'] },
        { ja: '赤[あか]ちゃんが泣[な]く', translation: ['bayi menangis', 'a baby cries'] },
      ],
    },
    examples: [
      {
        context: ['Kabar gembira', 'Happy news'],
        ja: '先週[せんしゅう]、姉[あね]に元気[げんき]な赤[あか]ちゃんが生[う]まれました。',
        translation: ['Minggu lalu kakak perempuan saya melahirkan bayi yang sehat.', 'Last week my older sister had a healthy baby.'],
      },
      {
        context: ['Di ruang tamu', 'In the living room'],
        ja: '赤[あか]ちゃんが寝[ね]ているので、静[しず]かにしてください。',
        translation: ['Karena bayinya sedang tidur, tolong jangan berisik.', 'The baby is sleeping, so please be quiet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 赤[あか]ちゃん?', 'What does 赤[あか]ちゃん mean?'],
        '赤[あか]ちゃん',
        [
          ['bayi', 'baby'],
          ['orang dewasa', 'adult'],
          ['anak laki-laki', 'boy'],
          ['adik perempuan', 'younger sister'],
        ],
        0,
        [
          ['Benar! 赤[あか]ちゃん berarti bayi.', 'Correct! 赤[あか]ちゃん means baby.'],
          ['Orang dewasa adalah 大人[おとな].', 'Adult is 大人[おとな].'],
          ['Anak laki-laki adalah 男[おとこ]の子[こ].', 'Boy is 男[おとこ]の子[こ].'],
          ['Adik perempuan adalah 妹[いもうと].', 'Younger sister is 妹[いもうと].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kabar kelahiran di rumah sakit berikut.', 'Complete this birth announcement sentence.'],
        '昨日[きのう]の夜[よる]、かわいい（　　）が生[う]まれました。',
        [
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['大人[おとな]', '大人[おとな]'],
          ['おじいさん', 'おじいさん'],
          ['年上[としうえ]', '年上[としうえ]'],
        ],
        0,
        [
          ['Tepat! Yang baru lahir (生まれました) adalah 赤[あか]ちゃん.', 'Correct! A newborn (生まれました) is an 赤[あか]ちゃん (baby).'],
          ['大人 (orang dewasa) tidak baru lahir semalam.', '大人 (adult) is not newly born.'],
          ['おじいさん adalah kakek.', 'おじいさん means grandfather.'],
          ['年上 berarti lebih tua.', '年上 means older.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V221',
    meaning: ['laki-laki; pria', 'man; male'],
    usage: [
      'Menyatakan jenis kelamin laki-laki. Saat menunjuk seorang pria secara sopan, biasanya gunakan 男の人 (laki-laki) daripada menyebut 男 sendirian agar tidak terdengar kasar.',
      'Denotes the male gender. When politely referring to a man, use 男の人 rather than bare 男, which can sound blunt on its own.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '男[おとこ]の人[ひと]', translation: ['seorang pria (sopan)', 'a man'] },
        { ja: '男[おとこ]の友達[ともだち]', translation: ['teman laki-laki', 'a male friend'] },
      ],
      kanjiLinks: [{ character: '男', meaning: ['laki-laki', 'male; man'] }],
    },
    examples: [
      {
        context: ['Menunjuk seseorang', 'Pointing someone out'],
        ja: 'あそこに立[た]っている男[おとこ]の人[ひと]が田中[たなか]さんです。',
        translation: ['Pria yang sedang berdiri di sana adalah Pak Tanaka.', 'The man standing over there is Mr. Tanaka.'],
      },
      {
        context: ['Di ruang publik', 'In a public facility'],
        ja: '男[おとこ]のトイレは右[みぎ]にあります。',
        translation: ['Toilet pria ada di sebelah kanan.', 'The men’s restroom is on the right.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 男[おとこ].', 'Choose the correct meaning of 男[おとこ].'],
        '男[おとこ]',
        [
          ['laki-laki; pria', 'man; male'],
          ['perempuan; wanita', 'woman; female'],
          ['anak-anak', 'child'],
          ['semua orang', 'everyone'],
        ],
        0,
        [
          ['Benar! 男[おとこ] berarti laki-laki.', 'Correct! 男[おとこ] means male or man.'],
          ['Perempuan adalah 女[おんな].', 'Female/woman is 女[おんな].'],
          ['Anak-anak adalah 子供[こども].', 'Child is 子供[こども].'],
          ['Semua orang adalah 皆[みな]さん.', 'Everyone is 皆[みな]さん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk yang lebih sopan untuk menyebut seorang pria dalam kalimat ini.', 'Choose the natural polite phrasing for referring to a man here.'],
        'さっき（　　）の人[ひと]があなたを探[さが]していましたよ。',
        [
          ['男[おとこ]', '男[おとこ]'],
          ['若[わか]い', '若[わか]い'],
          ['元気[げんき]', '元気[げんき]'],
          ['一人[ひとり]', '一人[ひとり]'],
        ],
        0,
        [
          ['Tepat! 男[おとこ]の人[ひと] adalah cara wajar dan sopan menyebut seorang pria.', 'Correct! 男[おとこ]の人[ひと] is the polite, natural way to say "a man".'],
          ['若い adalah kata sifat-i sehingga tidak memakai の di depan 人 (若い人).', '若い is an i-adjective and does not take の before 人.'],
          ['元気 adalah kata sifat-na sehingga memakai な (元気な人), bukan の.', '元気 is a na-adjective and takes な (元気な人), not の.'],
          ['一人 tidak digabung menjadi 一人の人 secara alami untuk menyebut "seorang pria".', '一人 does not naturally form 一人の人 to describe gender here.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V222',
    meaning: ['perempuan; wanita', 'woman; female'],
    usage: [
      'Menyatakan jenis kelamin perempuan. Sama seperti 男, gunakan 女の人 untuk menyebut seorang wanita dengan sopan agar tidak terkesan terlalu langsung.',
      'Denotes the female gender. Just like 男, use 女の人 to politely refer to a woman instead of bare 女, which sounds blunt.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '女[おんな]の人[ひと]', translation: ['seorang wanita (sopan)', 'a woman'] },
        { ja: '女[おんな]の先生[せんせい]', translation: ['guru perempuan', 'a female teacher'] },
      ],
      kanjiLinks: [{ character: '女', meaning: ['perempuan', 'female; woman'] }],
    },
    examples: [
      {
        context: ['Melihat foto kelas', 'Looking at a class photo'],
        ja: '眼鏡[めがね]をかけている女[おんな]の人[ひと]が佐藤[さとう]先生[せんせい]です。',
        translation: ['Wanita yang memakai kacamata itu adalah Ibu Guru Sato.', 'The woman wearing glasses is Professor Sato.'],
      },
      {
        context: ['Jumlah mahasiswa', 'Class composition'],
        ja: 'このクラスは女[おんな]の学生[がくせい]が多[おお]いです。',
        translation: ['Kelas ini banyak mahasiswi perempuannya.', 'This class has many female students.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 女[おんな]?', 'What does 女[おんな] mean?'],
        '女[おんな]',
        [
          ['perempuan; wanita', 'woman; female'],
          ['laki-laki; pria', 'man; male'],
          ['orang dewasa', 'adult'],
          ['anak kecil', 'child'],
        ],
        0,
        [
          ['Benar! 女[おんな] berarti perempuan atau wanita.', 'Correct! 女[おんな] means woman or female.'],
          ['Laki-laki adalah 男[おとこ].', 'Male/man is 男[おとこ].'],
          ['Orang dewasa adalah 大人[おとな].', 'Adult is 大人[おとな].'],
          ['Anak kecil adalah 子供[こども].', 'Child is 子供[こども].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat yang merujuk kepada wanita berkimono ini.', 'Complete this sentence referring to the woman in a kimono.'],
        'きれいな着物[きもの]を着[き]ている（　　）の人[ひと]はだれですか。',
        [
          ['女[おんな]', '女[おんな]'],
          ['元気[げんき]', '元気[げんき]'],
          ['住[す]む', '住[す]む'],
          ['ある', 'ある'],
        ],
        0,
        [
          ['Tepat! 女[おんな]の人[ひと] berarti wanita itu.', 'Correct! 女[おんな]の人[ひと] means that woman.'],
          ['元気 memerlukan な (元気な人), bukan の.', '元気 takes な (元気な人), not の.'],
          ['住む adalah kata kerja (tinggal).', '住む is a verb (to live).'],
          ['ある adalah kata kerja (ada untuk benda).', 'ある is a verb (to exist for inanimate things).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V223',
    meaning: ['anak laki-laki', 'boy'],
    usage: [
      'Menyebut anak laki-laki dari balita hingga remaja awal (gabungan 男 + の + 子). Untuk bayi baru lahir, sering dipakai dalam ungkapan 男の子が生まれた (lahir anak laki-laki).',
      'Refers to a boy from toddler to early teens (男 + の + 子). Also used for newborns, as in 男の子が生まれた (a baby boy was born).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '元気[げんき]な男[おとこ]の子[こ]', translation: ['anak laki-laki yang aktif', 'an energetic boy'] },
        { ja: '男[おとこ]の子[こ]が生[う]まれる', translation: ['melahirkan anak laki-laki', 'to have a baby boy'] },
      ],
    },
    examples: [
      {
        context: ['Di taman bermain', 'At the playground'],
        ja: '公園[こうえん]で小[ちい]さい男[おとこ]の子[こ]が走[はし]っています。',
        translation: ['Di taman ada anak laki-laki kecil yang sedang berlari.', 'A little boy is running in the park.'],
      },
      {
        context: ['Kabar teman', 'Friend’s news'],
        ja: '山田[やまだ]さんに男[おとこ]の子[こ]が生[う]まれました。',
        translation: ['Keluarga Yamada dikaruniai seorang anak laki-laki.', 'The Yamadas had a baby boy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 男[おとこ]の子[こ].', 'Choose the correct meaning of 男[おとこ]の子[こ].'],
        '男[おとこ]の子[こ]',
        [
          ['anak laki-laki', 'boy'],
          ['anak perempuan', 'girl'],
          ['orang dewasa', 'adult'],
          ['kakak laki-laki', 'older brother'],
        ],
        0,
        [
          ['Benar! 男[おとこ]の子[こ] berarti anak laki-laki.', 'Correct! 男[おとこ]の子[こ] means boy.'],
          ['Anak perempuan adalah 女[おんな]の子[こ].', 'Girl is 女[おんな]の子[こ].'],
          ['Orang dewasa adalah 大人[おとな].', 'Adult is 大人[おとな].'],
          ['Kakak laki-laki adalah 兄[あに] / お兄[にい]さん.', 'Older brother is 兄[あに] / お兄[にい]さん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat berikut dengan pasangan yang tepat untuk 女の子.', 'Complete this sentence pairing with 女の子.'],
        '私[わたし]の子供[こども]は、（　　）が一人[ひとり]と女[おんな]の子[こ]が一人[ひとり]です。',
        [
          ['男[おとこ]の子[こ]', '男[おとこ]の子[こ]'],
          ['両親[りょうしん]', '両親[りょうしん]'],
          ['祖父[そふ]', '祖父[そふ]'],
          ['皆[みな]さん', '皆[みな]さん'],
        ],
        0,
        [
          ['Tepat! Satu anak laki-laki (男の子) dan satu anak perempuan (女の子).', 'Correct! One boy (男の子) and one girl (女の子).'],
          ['両親 berarti orang tua, bukan anak.', '両親 means parents, not children.'],
          ['祖父 adalah kakek.', '祖父 means grandfather.'],
          ['皆さん berarti semua orang.', '皆さん means everyone.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V224',
    meaning: ['anak perempuan', 'girl'],
    usage: [
      'Menyebut anak perempuan hingga remaja (gabungan 女 + の + 子). Pasangan langsung dari 男の子.',
      'Refers to a girl up through teenage years (女 + の + 子). Direct counterpart of 男の子.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'かわいい女[おんな]の子[こ]', translation: ['anak perempuan yang manis', 'a cute girl'] },
        { ja: '女[おんな]の子[こ]の服[ふく]', translation: ['baju anak perempuan', 'girls’ clothes'] },
      ],
    },
    examples: [
      {
        context: ['Di sekolah dasar', 'At an elementary school'],
        ja: 'あの赤[あか]い帽子[ぼうし]の女[おんな]の子[こ]は妹[いもうと]の友達[ともだち]です。',
        translation: ['Anak perempuan bertopi merah itu adalah teman adik perempuan saya.', 'That girl in the red hat is my younger sister’s friend.'],
      },
      {
        context: ['Membeli kado', 'Buying a present'],
        ja: '五歳[ごさい]の女[おんな]の子[こ]に絵本[えほん]をプレゼントしました。',
        translation: ['Saya menghadiahkan buku bergambar untuk anak perempuan berusia lima tahun.', 'I gave a picture book to a five-year-old girl.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 女[おんな]の子[こ]?', 'What does 女[おんな]の子[こ] mean?'],
        '女[おんな]の子[こ]',
        [
          ['anak perempuan', 'girl'],
          ['anak laki-laki', 'boy'],
          ['ibu', 'mother'],
          ['istri', 'wife'],
        ],
        0,
        [
          ['Benar! 女[おんな]の子[こ] berarti anak perempuan.', 'Correct! 女[おんな]の子[こ] means girl.'],
          ['Anak laki-laki adalah 男[おとこ]の子[こ].', 'Boy is 男[おとこ]の子[こ].'],
          ['Ibu adalah 母[はは] / お母[かあ]さん.', 'Mother is 母[はは] / お母[かあ]さん.'],
          ['Istri adalah 妻[つま].', 'Wife is 妻[つま].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk melengkapi kalimat di toko buku berikut.', 'Choose the right word to complete this bookstore scene.'],
        '小[ちい]さい（　　）がお母[かあ]さんと絵本[えほん]を選[えら]んでいます。',
        [
          ['女[おんな]の子[こ]', '女[おんな]の子[こ]'],
          ['両親[りょうしん]', '両親[りょうしん]'],
          ['人々[ひとびと]', '人々[ひとびと]'],
          ['夫[おっと]', '夫[おっと]'],
        ],
        0,
        [
          ['Tepat! 小さい女の子 (anak perempuan kecil) memilih buku bergambar bersama ibunya.', 'Correct! A little girl (小さい女の子) is picking a picture book with her mom.'],
          ['両親 tidak cocok diikuti 小さい bersama お母さんと.', '両親 means parents and does not fit 小さい with お母さんと.'],
          ['人々 berarti banyak orang secara umum.', '人々 means people in general.'],
          ['夫 berarti suami.', '夫 means husband.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V225',
    meaning: ['orang dewasa', 'adult; grown-up'],
    usage: [
      'Menyebut orang dewasa (lawan kata dari 子供). Bacaannya khusus おとな (jukujikun), bukan だいにん atau おおひと!',
      'Refers to an adult (opposite of 子供). Its reading is the irregular jukujikun おとな—never だいにん or おおひと!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '大人[おとな]になる', translation: ['menjadi dewasa', 'to grow up / become an adult'] },
        { ja: '大人[おとな]の料金[りょうきん]', translation: ['tarif orang dewasa', 'adult fare'] },
      ],
      trap: {
        wrong: ['おおひと / だいにん', 'おおひと / だいにん'],
        right: ['おとな (大人)', 'おとな (大人)'],
        note: [
          '大人 dibaca utuh sebagai おとな (bacaan khusus gabungan dua kanji).',
          '大人 is read as the special compound reading おとな, not literal kanji-by-kanji readings.',
        ],
      },
    },
    examples: [
      {
        context: ['Membeli tiket kereta', 'Buying train tickets'],
        ja: '大人[おとな]二枚[にまい]と子供[こども]一枚[いちまい]ください。',
        translation: ['Tolong dua tiket dewasa dan satu tiket anak.', 'Two adult tickets and one child ticket, please.'],
      },
      {
        context: ['Cita-cita anak', 'Childhood dream'],
        ja: '大人[おとな]になったら、世界中[せかいじゅう]を旅行[りょこう]したいです。',
        translation: ['Kalau sudah dewasa nanti, saya ingin berkeliling dunia.', 'When I grow up, I want to travel around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 大人.', 'Choose the right reading and meaning for 大人.'],
        '大人',
        [
          ['おとな — orang dewasa', 'おとな — adult'],
          ['おおひと — orang besar', 'おおひと — big person'],
          ['ひとり — satu orang', 'ひとり — one person'],
          ['こども — anak-anak', 'こども — child'],
        ],
        0,
        [
          ['Benar! 大人 memiliki bacaan khusus おとな dan berarti orang dewasa.', 'Correct! 大人 has the special reading おとな and means adult.'],
          ['大人 tidak dibaca おおひと.', '大人 is never read おおひと.'],
          ['ひとり adalah bacaan untuk 一人 (satu orang).', 'ひとり is the reading for 一人 (one person).'],
          ['こども adalah bacaan untuk 子供 (anak).', 'こども is the reading for 子供 (child).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang usia dewasa di Jepang.', 'Complete this sentence about adulthood in Japan.'],
        '日本[にほん]では十八歳[じゅうはっさい]から（　　）になります。',
        [
          ['大人[おとな]', '大人[おとな]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['子供[こども]', '子供[こども]'],
          ['年上[としうえ]', '年上[としうえ]'],
        ],
        0,
        [
          ['Tepat! Di Jepang usia 18 tahun menjadi 大人[おとな] (orang dewasa).', 'Correct! In Japan, one becomes an 大人[おとな] (adult) at age 18.'],
          ['赤ちゃん berarti bayi.', '赤ちゃん means baby.'],
          ['子供 berarti anak-anak.', '子供 means child.'],
          ['年上 berarti lebih tua secara relatif, bukan status dewasa.', '年上 means older relatively, not legal adult status.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V226',
    meaning: ['orang; manusia', 'person; people'],
    usage: [
      'Kata dasar untuk menyebut orang. Sering dikombinasikan dengan kata sifat atau penunjuk (あの人 = orang itu, 優しい人 = orang yang baik). Bentuk lebih sopan adalah 方 (かた).',
      'Basic word for person. Frequently modified by adjectives or demonstratives (あの人 = that person, 優しい人 = a kind person). The polite equivalent is 方 (かた).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'あの人[ひと]', translation: ['orang itu', 'that person'] },
        { ja: '親切[しんせつ]な人[ひと]', translation: ['orang yang ramah', 'a kind person'] },
      ],
      kanjiLinks: [{ character: '人', meaning: ['orang', 'person'] }],
    },
    examples: [
      {
        context: ['Bertanya identitas', 'Asking who someone is'],
        ja: '受付[うけつけ]にいる人[ひと]は誰[だれ]ですか。',
        translation: ['Siapa orang yang berada di meja resepsionis itu?', 'Who is that person at the reception desk?'],
      },
      {
        context: ['Keramaian stasiun', 'Busy station'],
        ja: '日曜日[にちようび]の渋谷[しぶや]は人[ひと]がとても多[おお]いです。',
        translation: ['Shibuya pada hari Minggu sangat ramai orang.', 'Shibuya has a lot of people on Sundays.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 人[ひと].', 'Choose the right meaning for 人[ひと].'],
        '人[ひと]',
        [
          ['orang; manusia', 'person'],
          ['keluarga', 'family'],
          ['orang tua', 'parents'],
          ['bayi', 'baby'],
        ],
        0,
        [
          ['Benar! 人[ひと] berarti orang atau manusia.', 'Correct! 人[ひと] means person.'],
          ['Keluarga adalah 家族[かぞく].', 'Family is 家族[かぞく].'],
          ['Orang tua adalah 両親[りょうしん].', 'Parents is 両親[りょうしん].'],
          ['Bayi adalah 赤[あか]ちゃん.', 'Baby is 赤[あか]ちゃん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat pujian tentang teman baru berikut.', 'Complete this compliment about a new friend.'],
        'アリさんはいつも笑顔[えがお]で、とても優[やさ]しい（　　）です。',
        [
          ['人[ひと]', '人[ひと]'],
          ['人々[ひとびと]', '人々[ひとびと]'],
          ['家族[かぞく]', '家族[かぞく]'],
          ['三人[さんにん]', '三人[さんにん]'],
        ],
        0,
        [
          ['Tepat! 優しい人 berarti orang yang ramah/baik hati untuk satu individu.', 'Correct! 優しい人 means a kind person for a single individual.'],
          ['人々 bersifat jamak (orang-orang banyak), tidak untuk satu orang.', '人々 is plural (people in general), not for one person.'],
          ['家族 berarti keluarga.', '家族 means family.'],
          ['三人 berarti tiga orang.', '三人 means three people.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V227',
    meaning: ['orang-orang; masyarakat', 'people (plural)'],
    usage: [
      'Bentuk jamak dari 人 menggunakan tanda pengulangan 々, dibaca ひとびと (terjadi rendaku: ひ → び). Dipakai untuk menyebut banyak orang atau warga masyarakat secara umum.',
      'Plural of 人 formed with the repetition mark 々 and voiced into ひとびと (rendaku). Used for people in general or communities.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '町[まち]の人々[ひとびと]', translation: ['warga / orang-orang di kota', 'the townspeople'] },
        { ja: '世界[せかい]の人々[ひとびと]', translation: ['masyarakat dunia', 'people around the world'] },
      ],
    },
    examples: [
      {
        context: ['Suasana festival', 'Festival scene'],
        ja: 'お祭[まつ]りの日[ひ]は、町[まち]の人々[ひとびと]がみんなで集[あつ]まります。',
        translation: ['Pada hari festival, warga kota berkumpul bersama-sama.', 'On festival day, all the townspeople gather together.'],
      },
      {
        context: ['Bercerita tentang budaya', 'Talking about culture'],
        ja: '日本[にほん]のアニメは世界[せかい]の人々[ひとびと]に愛[あい]されています。',
        translation: ['Anime Jepang dicintai oleh orang-orang di seluruh dunia.', 'Japanese anime is loved by people around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 人々.', 'Choose the correct reading and meaning of 人々.'],
        '人々',
        [
          ['ひとびと — orang-orang', 'ひとびと — people'],
          ['ひとひと — satu orang', 'ひとひと — one person'],
          ['にんにん — dua orang', 'にんにん — two people'],
          ['みなさん — semua hadirin', 'みなさん — everyone'],
        ],
        0,
        [
          ['Benar! 人々 mengalami perubahan bunyi (rendaku) menjadi ひとびと dan berarti orang-orang.', 'Correct! 人々 undergoes voicing (rendaku) to ひとびと and means people.'],
          ['Bunyi ひ kedua berubah menjadi び → ひとびと, bukan ひとひと.', 'The second ひ voices to び → ひとびと, not ひとひと.'],
          ['にんにん bukan bacaan kata ini.', 'にんにん is not a valid reading here.'],
          ['みなさん ditulis 皆さん.', 'みなさん is written 皆さん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata jamak yang tepat untuk menyebut warga di suatu daerah.', 'Choose the plural noun for residents of a region.'],
        'この村[むら]の（　　）はとても親切[しんせつ]です。',
        [
          ['人々[ひとびと]', '人々[ひとびと]'],
          ['一人[ひとり]', '一人[ひとり]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['夫[おっと]', '夫[おっと]'],
        ],
        0,
        [
          ['Tepat! この村の人々 berarti orang-orang / warga desa ini.', 'Correct! この村の人々 means the people of this village.'],
          ['一人 hanya satu orang.', '一人 means only one person.'],
          ['赤ちゃん berarti bayi.', '赤ちゃん means baby.'],
          ['夫 berarti suami saya.', '夫 means my husband.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V228',
    meaning: ['semua orang; hadirin (sopan)', 'everyone; ladies and gentlemen (polite)'],
    usage: [
      'Bentuk sopan dari みんな untuk menyapa banyak orang sekaligus di kelas, rapat, atau pengumuman (皆さん、おはようございます).',
      'Polite counterpart of みんな used when addressing a group in class, meetings, or announcements (皆さん、おはようございます).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'polite',
      collocations: [
        { ja: '皆[みな]さん、こんにちは', translation: ['halo semuanya', 'hello everyone'] },
        { ja: '皆[みな]さんの意見[いけん]', translation: ['pendapat Anda semua', 'everyone’s opinions'] },
      ],
      nuance: [
        {
          compareTerm: 'みんな',
          diff: [
            '皆さん bersifat sopan (dipakai guru, pembawa acara, atau rekan kerja); みんな lebih akrab untuk teman atau keluarga.',
            '皆さん is polite (used by teachers, speakers, or colleagues); みんな is casual for friends and family.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Membuka presentasi', 'Opening a presentation'],
        ja: '皆[みな]さん、今日[きょう]は集[あつ]まってくれてありがとうございます。',
        translation: ['Semuanya, terima kasih telah berkumpul hari ini.', 'Everyone, thank you for gathering today.'],
      },
      {
        context: ['Pengumuman di kelas', 'Classroom announcement'],
        ja: '皆[みな]さん、教科書[きょうかしょ]の十[じゅう]ページを開[あ]けてください。',
        translation: ['Semuanya, silakan buka halaman sepuluh buku pelajaran.', 'Everyone, please open your textbook to page ten.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 皆[みな]さん?', 'What does 皆[みな]さん mean?'],
        '皆[みな]さん',
        [
          ['semua orang (sopan)', 'everyone (polite)'],
          ['satu orang saja', 'one person only'],
          ['berapa orang', 'how many people'],
          ['orang dewasa', 'adult'],
        ],
        0,
        [
          ['Benar! 皆[みな]さん adalah sapaan sopan untuk semua orang/hadirin.', 'Correct! 皆[みな]さん is the polite way to address everyone.'],
          ['Satu orang adalah 一人[ひとり].', 'One person is 一人[ひとり].'],
          ['Berapa orang adalah 何人[なんにん].', 'How many people is 何人[なんにん].'],
          ['Orang dewasa adalah 大人[おとな].', 'Adult is 大人[おとな].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih sapaan yang paling sopan saat memulai pidato di depan tamu.', 'Choose the most polite greeting to start a speech before guests.'],
        '（　　）、これから説明[せつめい]を始[はじ]めます。',
        [
          ['皆[みな]さん', '皆[みな]さん'],
          ['人々[ひとびと]', '人々[ひとびと]'],
          ['男[おとこ]', '男[おとこ]'],
          ['一人[ひとり]', '一人[ひとり]'],
        ],
        0,
        [
          ['Tepat! 皆さん dipakai langsung untuk menyapa audiens secara sopan.', 'Correct! 皆さん directly and politely addresses an audience.'],
          ['人々 tidak dipakai untuk menyapa audiens secara langsung.', '人々 is not used as a direct vocative greeting.'],
          ['男 tidak sopan sebagai sapaan.', '男 is never used as a polite greeting.'],
          ['一人 berarti satu orang/sendirian.', '一人 means one person / alone.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V229',
    meaning: ['satu orang; sendirian', 'one person; alone'],
    usage: [
      'Kata bilangan khusus untuk 1 orang (bacaan tidak beraturan ひとり, BUKAN いちにん!). Dalam pola 一人で berarti "sendirian / tanpa ditemani".',
      'Special counter for one person (irregular reading ひとり, NEVER いちにん!). In the phrase 一人で it means "alone / by oneself".',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '一人[ひとり]で住[す]む', translation: ['tinggal sendirian', 'to live alone'] },
        { ja: '一人[ひとり]で旅行[りょこう]する', translation: ['bepergian sendiri', 'to travel solo'] },
      ],
      trap: {
        wrong: ['いちにん (一人)', 'いちにん (一人)'],
        right: ['ひとり (一人)', 'ひとり (一人)'],
        note: [
          'Untuk menghitung orang, 1 dan 2 memakai bacaan asli Jepang: 一人 ひとり dan 二人 ふたり; mulai 3 baru memakai 〜にん (三人 さんにん).',
          'For counting people, 1 and 2 use native readings: 一人 ひとり and 二人 ふたり; regular 〜にん starts from 3 (三人 さんにん).',
        ],
      },
    },
    examples: [
      {
        context: ['Kehidupan mahasiswa', 'Student life'],
        ja: '大学[だいがく]に入[はい]ってから、東京[とうきょう]で一人[ひとり]で住[す]んでいます。',
        translation: ['Sejak masuk universitas, saya tinggal sendirian di Tokyo.', 'Since entering university, I have been living alone in Tokyo.'],
      },
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'すみません、一人[ひとり]ですが、席[せき]はありますか。',
        translation: ['Permisi, saya sendirian (untuk satu orang), apakah ada meja kosong?', 'Excuse me, table for one—do you have a seat available?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana bacaan yang benar untuk 一人 (satu orang)?', 'What is the correct reading of 一人 (one person)?'],
        '一人',
        [
          ['ひとり', 'ひとり'],
          ['いちにん', 'いちにん'],
          ['ふたり', 'ふたり'],
          ['ひとびと', 'ひとびと'],
        ],
        0,
        [
          ['Benar! 一人 selalu dibaca ひとり.', 'Correct! 一人 is always read ひとり.'],
          ['いちにん adalah kesalahan umum; 1 orang tidak memakai 〜にん.', 'いちにん is a common mistake; 1 person does not use 〜にん.'],
          ['ふたり adalah bacaan untuk 二人 (dua orang).', 'ふたり is the reading for 二人 (two people).'],
          ['ひとびと adalah bacaan untuk 人々 (orang-orang).', 'ひとびと is the reading for 人々 (people).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Lengkapi kalimat yang bermakna "pergi menonton film sendirian".', 'Complete this sentence meaning "went to watch a movie alone."'],
        '昨日[きのう]は（　　）で映画[えいが]を見[み]に行[い]きました。',
        [
          ['一人[ひとり]', '一人[ひとり]'],
          ['何人[なんにん]', '何人[なんにん]'],
          ['年上[としうえ]', '年上[としうえ]'],
          ['元気[げんき]', '元気[げんき]'],
        ],
        0,
        [
          ['Tepat! 一人[ひとり]で berarti sendirian tanpa teman.', 'Correct! 一人[ひとり]で means alone / by oneself.'],
          ['何人 adalah kata tanya (berapa orang), bukan kalimat berita.', '何人 is a question word (how many people).'],
          ['年上 berarti lebih tua.', '年上 means older.'],
          ['元気 berarti sehat/bersemangat.', '元気 means healthy/energetic.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V230',
    meaning: ['dua orang; berdua', 'two people; a pair'],
    usage: [
      'Kata bilangan tidak beraturan untuk 2 orang: dibaca ふたり (BUKAN ににん!). Dalam pola 二人で berarti "berdua bersama".',
      'Irregular counter for two people: read ふたり (NEVER ににん!). Used as 二人で to mean "together as two people".',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '二人[ふたり]で行[い]く', translation: ['pergi berdua', 'to go together (the two of us)'] },
        { ja: '兄弟[きょうだい]が二人[ふたり]いる', translation: ['punya dua saudara', 'to have two siblings'] },
      ],
      trap: {
        wrong: ['ににん (二人)', 'ににん (二人)'],
        right: ['ふたり (二人)', 'ふたり (二人)'],
        note: [
          'Sama seperti 一人 (ひとり), 二人 memakai bacaan khusus ふたり, tidak pernah ににん.',
          'Just like 一人 (ひとり), 二人 uses the irregular native reading ふたり, never ににん.',
        ],
      },
    },
    examples: [
      {
        context: ['Memesan meja', 'At a café'],
        ja: '二人[ふたり]ですが、窓[まど]の近[ちか]くの席[せき]がいいです。',
        translation: ['Kami berdua; kalau bisa kursi dekat jendela.', 'Table for two; a seat by the window would be great.'],
      },
      {
        context: ['Menceritakan saudara', 'Talking about siblings'],
        ja: '私[わたし]には姉[あね]が二人[ふたり]います。',
        translation: ['Saya memiliki dua orang kakak perempuan.', 'I have two older sisters.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana cara membaca 二人 (dua orang)?', 'How is 二人 (two people) read?'],
        '二人',
        [
          ['ふたり', 'ふたり'],
          ['ににん', 'ににん'],
          ['ひとり', 'ひとり'],
          ['さんにん', 'さんにん'],
        ],
        0,
        [
          ['Benar! 二人 selalu dibaca ふたり.', 'Correct! 二人 is always read ふたり.'],
          ['ににん salah; hanya mulai 3 orang yang memakai 〜にん.', 'ににん is wrong; 〜にん starts at three people.'],
          ['ひとり adalah satu orang (一人).', 'ひとり is one person (一人).'],
          ['さんにん adalah tiga orang (三人).', 'さんにん is three people (三人).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang sepasang suami-istri yang bepergian berdua.', 'Complete this sentence about a husband and wife traveling as a pair.'],
        '妻[つま]と（　　）で沖縄[おきなわ]へ行[い]きました。',
        [
          ['二人[ふたり]', '二人[ふたり]'],
          ['一人[ひとり]', '一人[ひとり]'],
          ['三人[さんにん]', '三人[さんにん]'],
          ['何人[なんにん]', '何人[なんにん]'],
        ],
        0,
        [
          ['Tepat! Pembicara bersama istrinya berarti berdua: 二人[ふたり]で.', 'Correct! The speaker and wife make two people: 二人[ふたり]で.'],
          ['一人で (sendirian) bertentangan dengan 妻と (bersama istri).', '一人で (alone) contradicts 妻と (with my wife).'],
          ['妻と hanya menyebut dua orang, bukan tiga.', '妻と accounts for two people, not three.'],
          ['何人 adalah kata tanya.', '何人 is an interrogative word.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V231',
    meaning: ['tiga orang', 'three people'],
    usage: [
      'Mulai dari angka 3 ke atas, kata bilangan orang memakai akhiran 〜にん: 三人 (さんにん), 五人 (ごにん). Khusus 4 orang perhatikan bacaannya: 四人 (よにん, bukan よんにん).',
      'From 3 onward, counting people uses 〜にん: 三人 (さんにん), 五人 (ごにん). Watch out for 4 people, which is read 四人 (よにん, not よんにん).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '三人[さんにん]家族[かぞく]', translation: ['keluarga bertiga', 'a family of three'] },
        { ja: '三人[さんにん]で話[はな]す', translation: ['berbicara bertiga', 'to talk among the three of us'] },
      ],
    },
    examples: [
      {
        context: ['Memperkenalkan keluarga', 'Introducing family'],
        ja: '父[ちち]と母[はは]と私[わたし]の三人[さんにん]家族[かぞく]です。',
        translation: ['Keluarga kami bertiga: ayah, ibu, dan saya.', 'We are a family of three: my father, mother, and me.'],
      },
      {
        context: ['Kerja kelompok', 'Group work'],
        ja: '今日[きょう]は友達[ともだち]と三人[さんにん]で発表[はっぴょう]の練習[れんしゅう]をします。',
        translation: ['Hari ini saya berlatih presentasi bertiga bersama teman.', 'Today three of us are practicing our presentation together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana bacaan yang tepat untuk 三人?', 'What is the right reading for 三人?'],
        '三人',
        [
          ['さんにん', 'さんにん'],
          ['みたり', 'みたり'],
          ['ふたり', 'ふたり'],
          ['よにん', 'よにん'],
        ],
        0,
        [
          ['Benar! Mulai angka 3 dipakai 〜にん → 三人 さんにん.', 'Correct! Starting from 3, 〜にん is used → 三人 さんにん.'],
          ['みたり tidak dipakai dalam bahasa Jepang modern.', 'みたり is not used in modern Japanese.'],
          ['ふたり adalah dua orang (二人).', 'ふたり means two people (二人).'],
          ['よにん adalah empat orang (四人).', 'よにん means four people (四人).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pilih bilangan orang yang sesuai dengan jumlah anggota berikut.', 'Choose the counter that matches the number of people listed.'],
        '兄[あに]と弟[おとうと]と妹[いもうと]、兄弟[きょうだい]は全部[ぜんぶ]で（　　）います。',
        [
          ['三人[さんにん]', '三人[さんにん]'],
          ['一人[ひとり]', '一人[ひとり]'],
          ['二人[ふたり]', '二人[ふたり]'],
          ['何人[なんにん]', '何人[なんにん]'],
        ],
        0,
        [
          ['Tepat! 兄 + 弟 + 妹 = tiga orang saudara (三人[さんにん]).', 'Correct! Older brother + younger brother + younger sister = three siblings (三人[さんにん]).'],
          ['一人 hanya satu orang.', '一人 is only one person.'],
          ['二人 hanya dua orang.', '二人 is only two people.'],
          ['何人 adalah kata tanya, bukan jawaban jumlah.', '何人 is a question word, not a count.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V232',
    meaning: ['berapa orang', 'how many people'],
    usage: [
      'Kata tanya untuk menanyakan jumlah orang (keluarga, peserta kelas, atau tamu restoran). Dijawab dengan 一人・二人・三人 dan seterusnya.',
      'Question word asking how many people (in a family, class, or restaurant party). Answered with 一人, 二人, 三人, etc.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '何人[なんにん]家族[かぞく]ですか', translation: ['keluarganya berapa orang?', 'how many people are in your family?'] },
        { ja: '何人[なんにん]いますか', translation: ['ada berapa orang?', 'how many people are there?'] },
      ],
    },
    examples: [
      {
        context: ['Percakapan pertama', 'Getting to know someone'],
        ja: 'ご家族[かぞく]は何人[なんにん]ですか。',
        translation: ['Keluarga Anda terdiri dari berapa orang?', 'How many people are in your family?'],
      },
      {
        context: ['Menghitung kelas', 'Checking class size'],
        ja: 'このクラスには留学生[りゅうがくせい]が何人[なんにん]いますか。',
        translation: ['Di kelas ini ada berapa orang pelajar asing?', 'How many international students are in this class?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti dan bacaan 何人?', 'What is the reading and meaning of 何人?'],
        '何人',
        [
          ['なんにん — berapa orang', 'なんにん — how many people'],
          ['なにひと — orang apa', 'なにひと — what person'],
          ['なんじ — pukul berapa', 'なんじ — what time'],
          ['なんさい — berapa umur', 'なんさい — how old'],
        ],
        0,
        [
          ['Benar! 何人 dibaca なんにん dan menanyakan jumlah orang.', 'Correct! 何人 is read なんにん and asks how many people.'],
          ['Tidak dibaca なにひと; di depan にん, 何 dibaca なん.', 'Before にん, 何 is read なん → なんにん.'],
          ['Pukul berapa adalah 何時[なんじ].', 'What time is 何時[なんじ].'],
          ['Berapa umur adalah 何歳[なんさい].', 'How old is 何歳[なんさい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata tanya yang tepat untuk jawaban "Ada tiga orang".', 'Choose the question word that matches the answer "There are three people."'],
        'A: 会議室[かいぎしつ]に（　　）いますか。　B: 三人[さんにん]います。',
        [
          ['何人[なんにん]', '何人[なんにん]'],
          ['何時[なんじ]', '何時[なんじ]'],
          ['いくら', 'いくら'],
          ['どこ', 'どこ'],
        ],
        0,
        [
          ['Tepat! Jawaban 三人います menjawab pertanyaan jumlah orang 何人[なんにん].', 'Correct! The answer 三人います directly answers 何人[なんにん].'],
          ['何時 menanyakan pukul berapa.', '何時 asks what time.'],
          ['いくら menanyakan harga.', 'いくら asks how much something costs.'],
          ['どこ menanyakan tempat.', 'どこ asks where.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V233',
    meaning: ['ada; berada (makhluk hidup)', 'to exist; to be (animate: people/animals)'],
    usage: [
      'Menyatakan keberadaan atau kepemilikan makhluk hidup (manusia dan hewan), seperti 妹がいる (punya adik perempuan) atau 猫がいる (ada kucing). Termasuk verba Golongan 2: います・いて・いない.',
      'Expresses the existence or having of living things (people and animals), such as 妹がいる (have a younger sister) or 猫がいる (there is a cat). Group 2 verb: います, いて, いない.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '兄[あに]がいる', translation: ['punya kakak laki-laki', 'to have an older brother'] },
        { ja: '部屋[へや]にいる', translation: ['berada di kamar', 'to be in the room'] },
      ],
      trap: {
        wrong: ['私[わたし]には子供[こども]が二人[ふたり]あります', '私[わたし]には子供[こども]が二人[ふたり]あります'],
        right: ['私[わたし]には子供[こども]が二人[ふたり]います', '私[わたし]には子供[こども]が二人[ふたり]います'],
        note: [
          'Untuk manusia dan hewan selalu gunakan いる, BUKAN ある!ある hanya untuk benda mati, tempat, atau acara.',
          'Always use いる for people and animals, NEVER ある! ある is only for inanimate objects, places, or events.',
        ],
      },
      nuance: [
        {
          compareTerm: 'ある',
          diff: [
            'いる = ada/punya untuk makhluk hidup (orang, hewan); ある = ada/punya untuk benda mati, tanaman, dan acara.',
            'いる is for living beings (people, animals); ある is for inanimate objects, plants, and events.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Mencari anggota keluarga', 'Looking for someone at home'],
        ja: 'お母[かあ]さんは今[いま]、台所[だいどころ]にいます。',
        translation: ['Ibu sekarang ada di dapur.', 'Mom is in the kitchen right now.'],
      },
      {
        context: ['Hewan peliharaan', 'Pets'],
        ja: 'うちには白[しろ]い猫[ねこ]が二匹[にひき]います。',
        translation: ['Di rumah kami ada dua ekor kucing putih.', 'We have two white cats at home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan verba いる digunakan?', 'When is the verb いる used?'],
        'いる',
        [
          ['keberadaan manusia dan hewan', 'existence of people and animals'],
          ['keberadaan benda mati seperti buku dan meja', 'existence of inanimate objects like books and desks'],
          ['keberadaan bangunan seperti stasiun', 'existence of buildings like stations'],
          ['menyatakan kegiatan menikah', 'expressing getting married'],
        ],
        0,
        [
          ['Benar! いる khusus untuk makhluk hidup (manusia dan hewan).', 'Correct! いる is specifically for living things (people and animals).'],
          ['Benda mati memakai ある.', 'Inanimate objects use ある.'],
          ['Bangunan dan tempat memakai ある.', 'Buildings and places use ある.'],
          ['Menikah adalah 結婚[けっこん]する.', 'To marry is 結婚[けっこん]する.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih verba keberadaan yang tepat untuk makhluk hidup berikut.', 'Choose the correct existence verb for a living being.'],
        '公園[こうえん]のベンチの下[した]にかわいい犬[いぬ]が（　　）。',
        [
          ['います', 'います'],
          ['あります', 'あります'],
          ['住[す]みます', '住[す]みます'],
          ['生[う]まれます', '生[う]まれます'],
        ],
        0,
        [
          ['Tepat! 犬 (anjing) adalah makhluk hidup, sehingga wajib memakai います.', 'Correct! A dog (犬) is animate, so it requires います.'],
          ['あります hanya untuk benda mati, bukan hewan.', 'あります is only for inanimate things, not animals.'],
          ['住みます berarti menetap (dan biasanya dalam bentuk 住んでいます).', '住みます means to reside (and normally uses 住んでいます).'],
          ['生まれます berarti lahir.', '生まれます means to be born.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V234',
    meaning: ['ada; punya (benda mati/acara)', 'to exist; to have (inanimate/events)'],
    usage: [
      'Menyatakan keberadaan benda mati, bangunan, tanaman, waktu, atau jadwal acara. Perhatikan bentuk negatif polosnya yang tidak beraturan: ない (BUKAN あらない!).',
      'Expresses the existence of inanimate objects, buildings, plants, time, or scheduled events. Note its irregular plain negative: ない (NEVER あらない!).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      conjugations: {
        masu: 'あります',
        te: 'あって',
        nai: 'ない',
        plainPast: 'あった',
      },
      collocations: [
        { ja: '時間[じかん]がある', translation: ['ada waktu', 'to have time'] },
        { ja: 'テストがある', translation: ['ada ujian', 'there is a test'] },
      ],
      trap: {
        wrong: ['あらない', 'あらない'],
        right: ['ない (sopan: ありません)', 'ない (polite: ありません)'],
        note: [
          'ある memiliki bentuk negatif polos khusus yaitu ない (tidak pernah あらない), sementara bentuk sopannya tetap beraturan: ありません.',
          'ある has the irregular plain negative ない (never あらない), while its polite negative is regular: ありません.',
        ],
      },
    },
    examples: [
      {
        context: ['Menunjukkan lokasi', 'Showing location'],
        ja: '駅[えき]の前[まえ]に大[おお]きいスーパーがあります。',
        translation: ['Di depan stasiun ada supermarket besar.', 'There is a big supermarket in front of the station.'],
      },
      {
        context: ['Jadwal minggu depan', 'Next week’s schedule'],
        ja: '来週[らいしゅう]の金曜日[きんようび]に日本語[にほんご]の試験[しけん]があります。',
        translation: ['Hari Jumat minggu depan ada ujian bahasa Jepang.', 'There is a Japanese exam next Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Manakah bentuk negatif polos yang benar untuk verba ある?', 'Which is the correct plain negative form of ある?'],
        'ある',
        [
          ['ない', 'ない'],
          ['あらない', 'あらない'],
          ['いない', 'いない'],
          ['ありない', 'ありない'],
        ],
        0,
        [
          ['Benar! Bentuk negatif polos dari ある adalah ない (pengecualian penting!).', 'Correct! The plain negative of ある is ない (a key exception!).'],
          ['あらない tidak pernah ada dalam bahasa Jepang.', 'あらない does not exist in Japanese.'],
          ['いない adalah bentuk negatif dari いる (makhluk hidup).', 'いない is the negative of いる (animate).'],
          ['ありない bukan bentuk yang benar; bentuk sopannya ありません.', 'ありない is incorrect; the polite negative is ありません.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pilih verba yang tepat untuk menyatakan jadwal rapat besok.', 'Choose the right verb for stating tomorrow’s meeting.'],
        '明日[あした]の午後[ごご]、大切[たいせつ]な会議[かいぎ]が（　　）。',
        [
          ['あります', 'あります'],
          ['います', 'います'],
          ['結婚[けっこん]します', '結婚[けっこん]します'],
          ['住[す]みます', '住[す]みます'],
        ],
        0,
        [
          ['Tepat! Acara/jadwal seperti 会議 (rapat) selalu menggunakan あります.', 'Correct! Events like 会議 (meetings) always use あります.'],
          ['います hanya untuk manusia dan hewan.', 'います is only for people and animals.'],
          ['結婚します berarti menikah.', '結婚します means to marry.'],
          ['住みます berarti tinggal/menetap.', '住みます means to live/reside.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V235',
    meaning: ['tinggal; menetap', 'to live; to reside'],
    usage: [
      'Menyatakan tempat tinggal atau domisili. Untuk menyatakan tempat tinggal saat ini, hampir selalu dipakai dalam bentuk keadaan 住んでいます (dengan partikel に), BUKAN 住みます.',
      'Expresses residing somewhere. To state where you currently live, almost always use the ongoing-state form 住んでいます (with に), NOT 住みます.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '東京[とうきょう]に住[す]んでいる', translation: ['tinggal di Tokyo', 'to live in Tokyo'] },
        { ja: '家族[かぞく]と住[す]む', translation: ['tinggal bersama keluarga', 'to live with family'] },
      ],
      trap: {
        wrong: ['私[わたし]は大阪[おおさか]に住[す]みます (untuk domisili sekarang)', '私[わたし]は大阪[おおさか]に住[す]みます (for current residence)'],
        right: ['私[わたし]は大阪[おおさか]に住[す]んでいます', '私[わたし]は大阪[おおさか]に住[す]んでいます'],
        note: [
          '住みます bermakna rencana akan pindah di masa depan; untuk menyatakan sedang tinggal sekarang, wajib memakai 住んでいます.',
          '住みます sounds like a future plan to move there; to say you live there now, use 住んでいます.',
        ],
      },
      kanjiLinks: [{ character: '住', meaning: ['tinggal; bermukim', 'live; dwell'] }],
    },
    examples: [
      {
        context: ['Berkenalan', 'Getting acquainted'],
        ja: '今[いま]、横浜[よこはま]のアパートに住[す]んでいます。',
        translation: ['Sekarang saya tinggal di sebuah apartemen di Yokohama.', 'I currently live in an apartment in Yokohama.'],
      },
      {
        context: ['Bertanya alamat umum', 'Asking where someone lives'],
        ja: 'ご家族[かぞく]はどちらに住[す]んでいますか。',
        translation: ['Keluarga Anda tinggal di mana?', 'Where does your family live?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 住[す]む.', 'Choose the right meaning for 住[す]む.'],
        '住[す]む',
        [
          ['tinggal; menetap', 'to live; to reside'],
          ['lahir', 'to be born'],
          ['menikah', 'to marry'],
          ['ada (benda)', 'to exist (thing)'],
        ],
        0,
        [
          ['Benar! 住[す]む berarti tinggal atau menetap.', 'Correct! 住[す]む means to live or reside.'],
          ['Lahir adalah 生[う]まれる.', 'To be born is 生[う]まれる.'],
          ['Menikah adalah 結婚[けっこん]する.', 'To marry is 結婚[けっこん]する.'],
          ['Ada (benda) adalah ある.', 'To exist (thing) is ある.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk kata kerja yang alami untuk menyatakan tempat tinggal saat ini.', 'Choose the natural verb form for stating your current residence.'],
        '私[わたし]の両親[りょうしん]は今[いま]、ジャカルタに（　　）。',
        [
          ['住[す]んでいます', '住[す]んでいます'],
          ['住[す]みます', '住[す]みます'],
          ['生[う]まれます', '生[う]まれます'],
          ['あります', 'あります'],
        ],
        0,
        [
          ['Tepat! Domisili saat ini (今) selalu dinyatakan dengan bentuk keadaan 住[す]んでいます.', 'Correct! Current residence (今) always takes the state form 住[す]んでいます.'],
          ['住みます terdengar seperti rencana akan pindah di masa depan, bukan keadaan sekarang.', '住みます sounds like a future move rather than current residence.'],
          ['生まれます berarti akan lahir.', '生まれます means will be born.'],
          ['あります tidak dipakai untuk manusia.', 'あります is not used for people.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V236',
    meaning: ['lahir', 'to be born'],
    usage: [
      'Menyatakan kelahiran manusia atau hewan. Saat menyebut tempat kelahiran dipakai partikel で (東京で生まれた), sedangkan tahun/bulan memakai に (2000年に生まれた).',
      'Expresses being born. Mark the birthplace with で (東京で生まれた) and the birth year or month with に (2000年に生まれた).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]で生[う]まれる', translation: ['lahir di Jepang', 'to be born in Japan'] },
        { ja: '赤[あか]ちゃんが生[う]まれる', translation: ['bayi lahir', 'a baby is born'] },
      ],
      kanjiLinks: [{ character: '生', meaning: ['lahir; hidup', 'birth; life'] }],
    },
    examples: [
      {
        context: ['Mengisi profil', 'Sharing background'],
        ja: '私[わたし]は五月[ごがつ]に大阪[おおさか]で生[う]まれました。',
        translation: ['Saya lahir di Osaka pada bulan Mei.', 'I was born in Osaka in May.'],
      },
      {
        context: ['Kabar keluarga', 'Family news'],
        ja: '昨日[きのう]、友達[ともだち]に女[おんな]の子[こ]が生[う]まれました。',
        translation: ['Kemarin teman saya melahirkan seorang anak perempuan.', 'Yesterday my friend had a baby girl.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata kerja 生[う]まれる?', 'What does 生[う]まれる mean?'],
        '生[う]まれる',
        [
          ['lahir', 'to be born'],
          ['tinggal', 'to live'],
          ['menikah', 'to marry'],
          ['bekerja', 'to work'],
        ],
        0,
        [
          ['Benar! 生[う]まれる berarti lahir.', 'Correct! 生[う]まれる means to be born.'],
          ['Tinggal adalah 住[す]む.', 'To live is 住[す]む.'],
          ['Menikah adalah 結婚[けっこん]する.', 'To marry is 結婚[けっこん]する.'],
          ['Bekerja adalah 働[はたら]く.', 'To work is 働[はたら]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tempat lahir berikut.', 'Complete this sentence about someone’s birthplace.'],
        '父[ちち]は北海道[ほっかいどう]の小[ちい]さい町[まち]で（　　）。',
        [
          ['生[う]まれました', '生[う]まれました'],
          ['住[す]みました', '住[す]みました'],
          ['いました', 'いました'],
          ['ありました', 'ありました'],
        ],
        0,
        [
          ['Tepat! Tempat terjadinya kelahiran memakai partikel で → 小さい町で生まれました.', 'Correct! Birthplace uses で → 小さい町で生まれました.'],
          ['住む memakai partikel に untuk lokasi, bukan で.', '住む takes に for the location, not で.'],
          ['いる memakai partikel に untuk keberadaan.', 'いる takes に for existence.'],
          ['ある hanya untuk benda mati dan memakai に.', 'ある is for inanimate things and uses に.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V237',
    meaning: ['menikah', 'to marry; to get married'],
    usage: [
      'Menyatakan tindakan menikah (dengan pasangan ditandai partikel と: 〜と結婚する). Untuk menyatakan status sudah menikah, gunakan bentuk keadaan 結婚しています.',
      'Expresses getting married (mark the partner with と: 〜と結婚する). To describe the state of being married, use 結婚しています.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '来年[らいねん]結婚[けっこん]する', translation: ['menikah tahun depan', 'to get married next year'] },
        { ja: '結婚[けっこん]している', translation: ['sudah menikah (berstatus menikah)', 'to be married'] },
      ],
      trap: {
        wrong: ['姉[あね]は結婚[けっこん]します (jika maksudnya sudah berstatus menikah)', '姉[あね]は結婚[けっこん]します (when meaning she is already married)'],
        right: ['姉[あね]は結婚[けっこん]しています', '姉[あね]は結婚[けっこん]しています'],
        note: [
          '結婚します berarti "akan menikah", sedangkan status "sudah menikah" dinyatakan dengan 結婚しています.',
          '結婚します means "will get married", whereas being in the state of marriage is 結婚しています.',
        ],
      },
    },
    examples: [
      {
        context: ['Kabar gembira', 'Good news'],
        ja: '兄[あに]は来月[らいげつ]、大学[だいがく]の友達[ともだち]と結婚[けっこん]します。',
        translation: ['Kakak laki-laki saya akan menikah dengan teman kuliahnya bulan depan.', 'My older brother is marrying his university friend next month.'],
      },
      {
        context: ['Status keluarga', 'Family status'],
        ja: '田中[たなか]さんはもう結婚[けっこん]していますか。',
        translation: ['Apakah Tanaka sudah menikah?', 'Are you already married, Tanaka?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 結婚[けっこん]する.', 'Choose the right meaning for 結婚[けっこん]する.'],
        '結婚[けっこん]する',
        [
          ['menikah', 'to marry'],
          ['lahir', 'to be born'],
          ['tinggal sendiri', 'to live alone'],
          ['bertemu orang tua', 'to meet parents'],
        ],
        0,
        [
          ['Benar! 結婚[けっこん]する berarti menikah.', 'Correct! 結婚[けっこん]する means to get married.'],
          ['Lahir adalah 生[う]まれる.', 'To be born is 生[う]まれる.'],
          ['Tinggal sendiri adalah 一人[ひとり]で住[す]む.', 'Living alone is 一人[ひとり]で住[す]む.'],
          ['Bertemu orang tua adalah 両親[りょうしん]に会[あ]う.', 'Meeting parents is 両親[りょうしん]に会[あ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk yang tepat untuk menanyakan status "sudah menikah".', 'Choose the right form to express "is already married."'],
        'お姉[ねえ]さんはもう（　　）か。',
        [
          ['結婚[けっこん]しています', '結婚[けっこん]しています'],
          ['結婚[けっこん]します', '結婚[けっこん]します'],
          ['生[う]まれます', '生[う]まれます'],
          ['あります', 'あります'],
        ],
        0,
        [
          ['Tepat! Status yang berlangsung hingga kini memakai 結婚[けっこん]しています.', 'Correct! An ongoing marital state uses 結婚[けっこん]しています.'],
          ['結婚します menyatakan rencana masa depan, tidak cocok dengan もう (sudah).', '結婚します expresses a future action and clashes with もう (already).'],
          ['生まれます berarti akan lahir.', '生まれます means will be born.'],
          ['あります tidak dipakai untuk status pernikahan.', 'あります does not express marital status.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V238',
    meaning: ['sehat; bugar; bersemangat', 'healthy; well; energetic'],
    usage: [
      'Menyatakan kondisi kesehatan fisik yang baik sekaligus keceriaan atau semangat. Termasuk kata sifat-na (元気な子供 = anak yang ceria); bentuk sopan sapaan: お元気ですか (apa kabar?).',
      'Describes both good physical health and lively spirit. It is a na-adjective (元気な子供 = an energetic child); in greetings: お元気ですか (how are you?).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: 'お元気[げんき]ですか', translation: ['apa kabar / sehat-sehat saja?', 'how are you?'] },
        { ja: '元気[げんき]な子供[こども]', translation: ['anak yang sehat dan aktif', 'an energetic child'] },
      ],
      trap: {
        note: [
          '元気 adalah kata sifat-na: di depan kata benda wajib memakai な (元気な人) dan bentuk negatifnya 元気じゃない (bukan 元気くない).',
          '元気 is a na-adjective: use な before nouns (元気な人) and negate as 元気じゃない (never 元気くない).',
        ],
        wrong: '元気[げんき]い人[ひと]',
        right: '元気[げんき]な人[ひと]',
      },
      kanjiLinks: [{ character: '気', meaning: ['semangat; energi', 'spirit; energy'] }],
    },
    examples: [
      {
        context: ['Menyapa teman lama', 'Greeting an old friend'],
        ja: 'お久[ひさ]しぶりです！ご家族[かぞく]も皆[みな]さんお元気[げんき]ですか。',
        translation: ['Lama tidak berjumpa! Apakah keluarga Anda semua juga sehat?', 'Long time no see! Is your whole family doing well too?'],
      },
      {
        context: ['Menceritakan kakek', 'Talking about grandpa'],
        ja: '祖父[そふ]は毎日[まいにち]散歩[さんぽ]をしていて、とても元気[げんき]です。',
        translation: ['Kakek saya jalan santai setiap hari dan sangat bugar.', 'My grandfather walks every day and is very healthy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 元気[げんき].', 'Choose the right meaning for 元気[げんき].'],
        '元気[げんき]',
        [
          ['sehat; bersemangat', 'healthy; energetic'],
          ['lebih tua', 'older'],
          ['sangat muda', 'very young'],
          ['tinggal sendiri', 'living alone'],
        ],
        0,
        [
          ['Benar! 元気[げんき] berarti sehat, bugar, atau penuh semangat.', 'Correct! 元気[げんき] means healthy, well, or energetic.'],
          ['Lebih tua adalah 年上[としうえ].', 'Older is 年上[としうえ].'],
          ['Muda adalah 若[わか]い.', 'Young is 若[わか]い.'],
          ['Tinggal sendiri adalah 一人[ひとり]で住[す]む.', 'Living alone is 一人[ひとり]で住[す]む.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih sambungan yang tepat karena 元気 adalah kata sifat-na.', 'Choose the correct connector since 元気 is a na-adjective.'],
        'おばあさんは九十歳[きゅうじゅっさい]ですが、（　　）人[ひと]です。',
        [
          ['元気[げんき]な', '元気[げんき]な'],
          ['元気[げんき]の', '元気[げんき]の'],
          ['元気[げんき]い', '元気[げんき]い'],
          ['元気[げんき]に', '元気[げんき]に'],
        ],
        0,
        [
          ['Tepat! Kata sifat-na membutuhkan な sebelum kata benda → 元気[げんき]な人[ひと].', 'Correct! A na-adjective needs な before a noun → 元気[げんき]な人[ひと].'],
          ['の dipakai untuk kata benda, bukan kata sifat-na seperti 元気.', 'の connects nouns, not na-adjectives like 元気.'],
          ['元気 bukan kata sifat-i, sehingga tidak ada bentuk 元気い.', '元気 is not an i-adjective, so 元気い does not exist.'],
          ['元気に dipakai sebelum kata kerja (misalnya 元気に遊ぶ), bukan kata benda.', '元気に modifies verbs (e.g. 元気に遊ぶ), not nouns.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V239',
    meaning: ['muda', 'young'],
    usage: [
      'Menyatakan usia yang masih muda atau penampilan awet muda (若い人 = anak muda, 若く見える = terlihat muda). Tidak dipakai untuk benda baru (pakai 新しい).',
      'Describes being young in age or youthful in appearance (若い人 = young person, 若く見える = looks young). Not used for new objects (use 新しい).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '若[わか]い人[ひと]', translation: ['anak muda / kaum muda', 'young people'] },
        { ja: '若[わか]く見[み]える', translation: ['terlihat awet muda', 'to look young'] },
      ],
    },
    examples: [
      {
        context: ['Memuji seseorang', 'Complimenting someone'],
        ja: 'お母[かあ]さんは本当[ほんとう]に若[わか]く見[み]えますね。',
        translation: ['Ibu Anda benar-benar terlihat awet muda ya.', 'Your mother really looks young!'],
      },
      {
        context: ['Tren di kota', 'City trend'],
        ja: 'このカフェは若[わか]い人[ひと]に人気[にんき]があります。',
        translation: ['Kafe ini populer di kalangan anak muda.', 'This café is popular among young people.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata sifat 若[わか]い?', 'What does the adjective 若[わか]い mean?'],
        '若[わか]い',
        [
          ['muda', 'young'],
          ['sehat', 'healthy'],
          ['lebih tua', 'older'],
          ['ramah', 'kind'],
        ],
        0,
        [
          ['Benar! 若[わか]い berarti muda.', 'Correct! 若[わか]い means young.'],
          ['Sehat adalah 元気[げんき].', 'Healthy is 元気[げんき].'],
          ['Lebih tua adalah 年上[としうえ].', 'Older is 年上[としうえ].'],
          ['Ramah adalah 優[やさ]しい atau 親切[しんせつ].', 'Kind is 優[やさ]しい or 親切[しんせつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk melengkapi kalimat tentang guru baru ini.', 'Choose the right word for this sentence about a new teacher.'],
        '今度[こんど]の先生[せんせい]は二十五歳[にじゅうごさい]で、とても（　　）です。',
        [
          ['若[わか]い', '若[わか]い'],
          ['年上[としうえ]', '年上[としうえ]'],
          ['大人[おとな]', '大人[おとな]'],
          ['何人[なんにん]', '何人[なんにん]'],
        ],
        0,
        [
          ['Tepat! Berusia 25 tahun sangat pas digambarkan dengan 若[わか]い (muda).', 'Correct! At age 25, 若[わか]い (young) fits naturally.'],
          ['年上 berarti lebih tua dibandingkan seseorang, tidak pas diikuti とても tanpa pembanding.', '年上 means older relative to someone and does not pair with とても here.'],
          ['大人 tidak cocok diikuti とても.', '大人 is a noun and cannot be modified by とても.'],
          ['何人 adalah kata tanya.', '何人 is an interrogative word.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V240',
    meaning: ['lebih tua (usia)', 'older (in age); one’s senior'],
    usage: [
      'Menyatakan usia yang lebih tua dibanding orang lain, sering dengan pola Aより年上 (lebih tua dari A) atau 年上の友達 (teman yang lebih tua). Lawan katanya adalah 年下 (としした, lebih muda).',
      'Describes being older than someone else, often in Aより年上 (older than A) or 年上の友達 (an older friend). Its antonym is 年下 (としした, younger).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '三歳[さんさい]年上[としうえ]', translation: ['lebih tua tiga tahun', 'three years older'] },
        { ja: '年上[としうえ]の人[ひと]', translation: ['orang yang lebih tua', 'someone older than oneself'] },
      ],
      nuance: [
        {
          compareTerm: '年下',
          compareReading: 'としした',
          diff: [
            '年上 = lebih tua secara usia; 年下 = lebih muda secara usia.',
            '年上 means older in age; 年下 means younger in age.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menceritakan pasangan', 'Talking about a spouse'],
        ja: '夫[おっと]は私[わたし]より二歳[にさい]年上[としうえ]です。',
        translation: ['Suami saya dua tahun lebih tua daripada saya.', 'My husband is two years older than me.'],
      },
      {
        context: ['Etika berbicara', 'Politeness etiquette'],
        ja: '日本[にほん]では年上[としうえ]の人[ひと]に丁寧[ていねい]な言葉[ことば]を使[つか]います。',
        translation: ['Di Jepang kita memakai bahasa sopan kepada orang yang lebih tua.', 'In Japan, polite language is used with people who are older than you.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 年上[としうえ].', 'Choose the right meaning for 年上[としうえ].'],
        '年上[としうえ]',
        [
          ['lebih tua (usia)', 'older (in age)'],
          ['lebih muda (usia)', 'younger (in age)'],
          ['sangat bugar', 'very healthy'],
          ['sama umurnya', 'same age'],
        ],
        0,
        [
          ['Benar! 年 (usia) + 上 (di atas) = lebih tua.', 'Correct! 年 (age) + 上 (above) = older.'],
          ['Lebih muda adalah 年下[としした].', 'Younger is 年下[としした].'],
          ['Bugar adalah 元気[げんき].', 'Healthy is 元気[げんき].'],
          ['Seumuran adalah 同[おな]じ年[とし].', 'Same age is 同[おな]じ年[とし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat perbandingan usia berikut.', 'Complete this age-comparison sentence.'],
        '先輩[せんぱい]は私[わたし]より一歳[いっさい]（　　）です。',
        [
          ['年上[としうえ]', '年上[としうえ]'],
          ['若[わか]い', '若[わか]い'],
          ['元気[げんき]', '元気[げんき]'],
          ['一人[ひとり]', '一人[ひとり]'],
        ],
        0,
        [
          ['Tepat! 一歳年上 berarti satu tahun lebih tua (sesuai dengan 先輩/senior).', 'Correct! 一歳年上 means one year older, matching 先輩 (senior).'],
          ['若い berarti lebih muda, bukan satu tahun lebih tua.', '若い means younger, contradicting 一歳 + 先輩.'],
          ['元気 tidak bisa didahului ukuran umur 一歳.', '元気 cannot be quantified by 一歳 (one year).'],
          ['一人 berarti satu orang, bukan selisih usia.', '一人 counts people, not age difference.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
