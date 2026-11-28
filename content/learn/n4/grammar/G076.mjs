const mainWant = {
  ja: '私[わたし]は日本語[にほんご]の新[あたら]しい電子[でんし]辞書[じしょ]がほしいです。',
  translation: [
    'Saya ingin kamus elektronik bahasa Jepang yang baru.',
    'I want a new Japanese electronic dictionary.',
  ],
};

const withObjSentence = {
  ja: '仕事[しごと]が忙[いそが]しいので、少[すこ]し休[やす]む時間[じかん]がほしいです。',
  translation: [
    'Karena pekerjaan sibuk, saya ingin sedikit waktu untuk beristirahat.',
    'Because work is busy, I want a little time to rest.',
  ],
};

const withoutObjSentence = {
  ja: '雨[あめ]がやんだので、もう傘[かさ]はほしくないです。',
  translation: [
    'Karena hujannya sudah berhenti, saya sudah tidak menginginkan payung lagi.',
    'Since the rain stopped, I don’t want an umbrella anymore.',
  ],
};

const forms = [
  {
    label: ['Benda nyata (辞書[じしょ])', 'Concrete item (辞書[じしょ])'],
    gloss: ['Ingin memiliki sebuah kamus.', 'Want to have a dictionary.'],
    base: '辞書[じしょ]がない',
    stem: '辞書[じしょ]が',
    plain: 'ほしい',
    polite: 'ほしいです',
  },
  {
    label: ['Hal abstrak (時間[じかん])', 'Abstract noun (時間[じかん])'],
    gloss: ['Ingin memiliki waktu luang.', 'Want to have free time.'],
    base: '時間[じかん]がない',
    stem: '時間[じかん]が',
    plain: 'ほしい',
    polite: 'ほしいです',
  },
  {
    label: ['Negatif (ほしくない)', 'Negative (ほしくない)'],
    gloss: ['Tidak menginginkan payung.', 'Do not want an umbrella.'],
    base: '傘[かさ]がほしい',
    stem: '傘[かさ]がほし',
    plain: 'くない',
    polite: 'くないです',
  },
  {
    label: ['Lampau (ほしかった)', 'Past (ほしかった)'],
    gloss: ['Dulu menginginkan sebuah tas.', 'Wanted a bag in the past.'],
    base: 'かばんがほしい',
    stem: 'かばんがほし',
    plain: 'かった',
    polite: 'かったです',
  },
];

const checklist = [
  {
    label: ['Yang diinginkan itu benda/nomina?', 'Is it a noun or thing?'],
    note: [
      'Pakai Nがほしい untuk benda atau hal seperti 時間[じかん]; untuk melakukan tindakan, ganti ke Vたい.',
      'Use Nがほしい for objects or nouns like 時間[じかん]; for wanting to do an action, switch to Vたい.',
    ],
  },
  {
    label: ['Partikelnya sudah が?', 'Did you mark it with が?'],
    note: [
      'Nomina sebelum ほしい memakai partikel が (辞書[じしょ]がほしい), bukan を (kecuali saat berubah jadi ほしがっている).',
      'The noun before ほしい takes が (辞書[じしょ]がほしい), not を (unless changed to ほしがっている).',
    ],
  },
  {
    label: ['Keinginan sendiri atau orang lain?', 'Your own wish or someone else’s?'],
    note: [
      'Pakai 〜がほしい untuk dirimu sendiri atau bertanya ke lawan bicara; untuk orang ketiga pakai 〜をほしがっている.',
      'Use 〜がほしい for yourself or when asking the listener; for a third person, use 〜をほしがっている.',
    ],
  },
];

export default {
  id: 'G076',
  unitId: 'U11',
  pattern: '〜がほしい',
  objectiveEn: 'Wanting a thing',
  strand: 'Feelings & Perception',
  title: [
    'Menyatakan benda atau hal yang diinginkan',
    'Saying what thing or noun you want',
  ],
  formation: 'Nが ＋ ほしい',
  explanation: [
    'Pakai Nがほしい untuk menyatakan bahwa kamu menginginkan suatu benda, orang, atau hal abstrak (seperti 時間[じかん] atau 友達[ともだち]), atau untuk menanyakan keinginan lawan bicara dalam kalimat tanya.',
    'Use Nがほしい to state that you want an object, person, or abstract noun (such as 時間[じかん] or 友達[ともだち]), or to ask the listener directly what they want.',
  ],
  pitfalls: [
    [
      'ほしい adalah adjektiva い sehingga objeknya ditandai partikel が (辞書[じしょ]がほしい), bukan を; bentuk negatifnya adalah ほしくない (bukan ほしいじゃない).',
      'Because ほしい is an い-adjective, the desired item takes が (辞書[じしょ]がほしい), not を; its negative is ほしくない (not ほしいじゃない).',
    ],
    [
      'Jangan pakai Nがほしい untuk orang ketiga secara langsung; ubah menjadi Nをほしがっている (misalnya 弟[おとうと]は自転車[じてんしゃ]をほしがっている).',
      'Do not use Nがほしい directly for a third person; switch to Nをほしがっている (for example, 弟[おとうと]は自転車[じてんしゃ]をほしがっている).',
    ],
  ],
  teaching: {
    goal: [
      'Sebutkan benda atau hal yang kamu inginkan dengan partikel が dan konjugasi adjektiva い ほしい secara akurat.',
      'State items or abstract things you want using the particle が and accurate い-adjective forms of ほしい.',
    ],
    situation: [
      'Menjelang ujian JLPT N4, kamus kertas milik Rina sudah robek dan halaman daftar kanjinya sulit dicari dengan cepat saat belajar di kereta. Saat berdiskusi dengan Ken tentang persiapan belajar, Rina bilang bahwa ia ingin memiliki kamus elektronik bahasa Jepang yang baru.',
      'Ahead of the JLPT N4 exam, Rina’s paper dictionary is falling apart and it takes too long to look up kanji while studying on the train. Chatting with Ken about study supplies, Rina says she wants a new Japanese electronic dictionary.',
    ],
    meaning: [
      'Dalam 私[わたし]は日本語[にほんご]の新[あたら]しい電子[でんし]辞書[じしょ]がほしいです, partikel が menandai benda yang diinginkan (電子[でんし]辞書[じしょ]) karena ほしい berstatus kata sifat い, bukan verba transitif. Pola ini tidak hanya mencakup benda fisik seperti kamus atau tas, tetapi juga hal nonfisik seperti 時間[じかん] (waktu), お金[かね] (uang), atau 情報[じょうほう] (informasi) yang ingin dimiliki pembicara.',
      'In 私[わたし]は日本語[にほんご]の新[あたら]しい電子[でんし]辞書[じしょ]がほしいです, the particle が marks the desired object (電子[でんし]辞書[じしょ]) because ほしい is an い-adjective rather than a transitive verb. This pattern covers not only physical items like dictionaries or bags, but also abstract things such as 時間[じかん] (time), お金[かね] (money), or 情報[じょうほう] (information) that the speaker wants to have.',
    ],
    formation: {
      steps: [
        [
          '辞書[じしょ]',
          '辞書[じしょ]が',
          [
            'Sebutkan nomina benda atau hal yang diinginkan lalu tandai dengan partikel が (atau は saat kontras/negatif).',
            'Name the noun you want and mark it with the particle が (or は for contrast or emphasis in negatives).',
          ],
        ],
        [
          '辞書[じしょ]が',
          '辞書[じしょ]がほしい',
          [
            'Tambahkan adjektiva い ほしい setelah が untuk bentuk biasa.',
            'Add the い-adjective ほしい after が for the plain form.',
          ],
        ],
        [
          '辞書[じしょ]がほしい',
          '辞書[じしょ]がほしくないです',
          [
            'Konjugasikan ほしい persis seperti adjektiva い lain: sopan ほしいです, negatif ほしくない／ほしくないです, lampau ほしかった／ほしかったです.',
            'Inflect ほしい just like any other い-adjective: polite ほしいです, negative ほしくない／ほしくないです, past ほしかった／ほしかったです.',
          ],
        ],
      ],
      rows: [
        [
          '辞書[じしょ]（positif）',
          '辞書[じしょ]がほしいです',
          [
            'Bentuk sopan masa kini untuk menyatakan benda yang diinginkan sekarang.',
            'Polite present form for naming an item you want right now.',
          ],
        ],
        [
          '傘[かさ]（negatif）',
          '傘[かさ]がほしくないです',
          [
            'Lepas い dan tambah くない (ほしくない／ほしくありません) untuk “tidak ingin”.',
            'Drop い and add くない (ほしくない／ほしくありません) for “do not want.”',
          ],
        ],
        [
          'かばん（lampau）',
          'かばんがほしかったです',
          [
            'Lepas い dan tambah かった (ほしかった／ほしかったです) untuk keinginan di masa lalu.',
            'Drop い and add かった (ほしかった／ほしかったです) for a past desire.',
          ],
        ],
        [
          '自転車[じてんしゃ]（orang ketiga）',
          '自転車[じてんしゃ]をほしがっている',
          [
            'Untuk orang ketiga, ubah ほしい menjadi verba ほしがっている dan ganti partikel menjadi を.',
            'For a third person, turn ほしい into the verb ほしがっている and switch the particle to を.',
          ],
        ],
      ],
      note: [
        'Kata ほしい adalah adjektiva い penuh, sehingga bentuk negatifnya selalu ほしくない／ほしくありません (bukan ほしいじゃない) dan bentuk lampau negatifnya ほしくなかったです. Saat subjeknya berubah menjadi orang ketiga (misalnya adik atau teman), gabungkan dengan 〜がっている menjadi Nをほしがっている dan ganti partikel が menjadi を.',
        'ほしい is a full い-adjective, so its negative is always ほしくない／ほしくありません (never ほしいじゃない) and its past negative is ほしくなかったです. When the subject changes to a third person (like a sibling or friend), combine it with 〜がっている to form Nをほしがっている and switch が to を.',
      ],
    },
    examples: [
      [
        'もうすぐ夏休[なつやす]みなので、軽[かる]い旅行[りょこう]かばんがほしいです。',
        ['Menyiapkan perlengkapan liburan', 'Getting ready for summer vacation'],
        [
          'Sebentar lagi liburan musim panas, jadi saya ingin tas perjalanan yang ringan.',
          'Summer vacation is coming soon, so I want a lightweight travel bag.',
        ],
        [
          '軽[かる]い旅行[りょこう]かばんが menandai benda spesifik yang diinginkan dengan partikel が tepat sebelum ほしいです.',
          '軽[かる]い旅行[りょこう]かばんが marks the specific item wanted with が right before ほしいです.',
        ],
      ],
      [
        'A：誕生日[たんじょうび]に何[なに]がほしい？\nB：今[いま]は特[とく]に物[もの]はほしくないかな。ゆっくり休[やす]む時間[じかん]がほしいよ。',
        ['Obrolan menjelang ulang tahun', 'Chatting before a birthday'],
        [
          'A: Kamu ingin apa untuk ulang tahunmu?\nB: Sekarang sih aku tidak terlalu ingin barang. Aku ingin waktu untuk istirahat santai.',
          'A: What do you want for your birthday?\nB: Right now I don’t really want any things. I want time to relax.',
        ],
        [
          'Dialog ini menampilkan pertanyaan langsung kepada lawan bicara (何[なに]がほしい), bentuk negatif (ほしくない), serta nomina abstrak 時間[じかん]がほしい.',
          'This dialogue combines a direct question to the listener (何[なに]がほしい), the negative form (ほしくない), and an abstract noun (時間[じかん]がほしい).',
        ],
      ],
      [
        '去年[きょねん]からずっと丈夫[じょうぶ]なスニーカーがほしかったんです。昨日[きのう]やっと買[か]えたので、とても嬉[うれ]しいです。弟[おとうと]も同[おな]じ色[いろ]のスニーカーをほしがっています。',
        ['Catatan harian setelah berbelanja', 'A diary note after shopping'],
        [
          'Sejak tahun lalu saya terus menginginkan sepatu kets yang kuat. Kemarin akhirnya bisa membelinya, jadi saya sangat senang. Adik laki-laki saya juga sedang terlihat menginginkan sepatu berwarna sama.',
          'Since last year I had been wanting a sturdy pair of sneakers. Yesterday I was finally able to buy them, so I’m really happy. My younger brother also looks like he wants sneakers in the same color.',
        ],
        [
          'Bacaan ini mempertemukan keinginan lampau diri sendiri (スニーカーがほしかった) dengan keinginan orang ketiga saat ini (スニーカーをほしがっています).',
          'This reading contrasts the speaker’s past wish (スニーカーがほしかった) with a third person’s current observable wish (スニーカーをほしがっています).',
        ],
      ],
    ],
    usage: {
      when: [
        'Gunakan Nがほしい untuk menyatakan benda, waktu, bantuan, atau hal yang kamu inginkan sendiri, maupun saat menanyakan keinginan teman atau anggota keluarga secara langsung (何[なに]がほしいですか). Dalam kalimat negatif atau saat membandingkan dua barang, partikel が sering berganti menjadi は (高[たか]い物[もの]はほしくないです).',
        'Use Nがほしい to express objects, time, help, or things you personally want, as well as to ask friends or family directly what they want (何[なに]がほしいですか). In negative sentences or when contrasting two items, が often shifts to は (高[たか]い物[もの]はほしくないです).',
      ],
      nuance: [
        'Sama seperti 〜たい, pola Nがほしい membatasi subjek pada pembicara (dalam kalimat berita) atau lawan bicara (dalam pertanyaan akrab); kepada atasan atau tamu, menanyakan 何[なに]がほしいですか terdengar agak kekanak-kanakan, jadi lebih halus memakai 何[なに]かご希望[きぼう]はありますか. Untuk melaporkan keinginan orang ketiga terhadap benda, gunakan Nをほしがっている (atau kutipan Nがほしいと言[い]っている); untuk keinginan melakukan tindakan sendiri, gunakan Vたい.',
        'Like 〜たい, Nがほしい is limited to the speaker in statements or the listener in informal questions; asking a boss or guest 何[なに]がほしいですか can sound childish, so phrases like 何[なに]かご希望[きぼう]はありますか are more polite. To report a third person wanting an item, use Nをほしがっている (or quote them with Nがほしいと言[い]っている); to express wanting to do an action yourself, use Vたい.',
      ],
    },
    contrast: {
      title: [
        'Ingin benda vs Ingin melakukan tindakan',
        'Wanting a thing vs Wanting to do an action',
      ],
      left: [
        '私[わたし]は新[あたら]しいパソコンがほしいです。',
        [
          'Saya ingin komputer yang baru.',
          'I want a new computer.',
        ],
        [
          'パソコンがほしいです fokus pada benda yang ingin dimiliki tanpa menyebut cara mendapatkannya.',
          'パソコンがほしいです focuses on the item you want to possess without specifying an action to get it.',
        ],
      ],
      right: [
        '私[わたし]は新[あたら]しいパソコンを買[か]いたいです。',
        [
          'Saya ingin membeli komputer yang baru.',
          'I want to buy a new computer.',
        ],
        [
          '買[か]いたいです fokus pada tindakan membeli yang ingin dilakukan sendiri oleh pembicara.',
          '買[か]いたいです focuses on the action of buying that the speaker personally wants to take.',
        ],
      ],
      takeaway: [
        'Pilih Nがほしい bila fokusmu adalah benda atau hal yang ingin kamu miliki (パソコン, 時間[じかん], 友達[ともだち]). Pilih Vたい bila fokusmu adalah tindakan yang ingin kamu lakukan sendiri (買[か]いたい, 読[よ]みたい), dan pilih Nをほしがっている bila yang menginginkan benda itu adalah orang ketiga.',
        'Choose Nがほしい when your focus is the object or noun you want to have (パソコン, 時間[じかん], 友達[ともだち]). Choose Vたい when your focus is an action you want to perform yourself (買[か]いたい, 読[よ]みたい), and choose Nをほしがっている when a third person wants the item.',
      ],
    },
    mistakes: [
      [
        '私[わたし]は新[あたら]しい辞書[じしょ]をほしいです。',
        '私[わたし]は新[あたら]しい辞書[じしょ]がほしいです。',
        [
          'Karena ほしい adalah kata sifat い dan bukan kata kerja, benda yang diinginkan harus ditandai partikel が (辞書[じしょ]がほしいです), bukan を. Partikel を baru dipakai saat ほしい diubah menjadi verba ほしがっている untuk orang ketiga.',
          'Because ほしい is an い-adjective rather than a verb, the desired object must take が (辞書[じしょ]がほしいです), not を. The particle を is used only when ほしい becomes the verb ほしがっている for a third person.',
        ],
      ],
      [
        'もうお腹[なか]がいっぱいなので、ケーキはほしいじゃないです。',
        'もうお腹[なか]がいっぱいなので、ケーキはほしくないです。',
        [
          'ほしい terkonjugasi sebagai adjektiva い, bukan adjektiva な. Jadi bentuk negatifnya wajib membuang い dan menambah くない menjadi ほしくないです atau ほしくありません.',
          'ほしい conjugates as an い-adjective, not a な-adjective. Its negative must therefore drop い and add くない, giving ほしくないです or ほしくありません.',
        ],
      ],
    ],
    summary: [
      [
        'Pakai Nがほしい／ほしいです untuk menyebut benda atau hal abstrak yang kamu inginkan sendiri, atau untuk bertanya langsung kepada lawan bicara yang akrab.',
        'Use Nがほしい／ほしいです to name an object or abstract thing you want yourself, or to ask a close listener directly.',
      ],
      [
        'Konjugasikan ほしい sebagai adjektiva い (ほしくない, ほしかった) dan tandai benda yang diinginkan dengan が (atau は saat negatif/kontras).',
        'Inflect ほしい as an い-adjective (ほしくない, ほしかった) and mark the desired noun with が (or は for negation/contrast).',
      ],
      [
        'Bedakan tiga pola keinginan: Nがほしい (ingin benda sendiri), Vたい (ingin melakukan tindakan sendiri), dan Nをほしがっている (orang ketiga tampak menginginkan benda).',
        'Keep three desire patterns distinct: Nがほしい (you want a thing), Vたい (you want to do an action), and Nをほしがっている (someone else visibly wants a thing).',
      ],
    ],
    production: {
      prompt: [
        'Tulis satu kalimat sopan tentang satu perlengkapan belajar atau barang sehari-hari yang sedang kamu inginkan sekarang.',
        'Write one polite sentence about a study tool or everyday item that you want right now.',
      ],
      sample: '漢字[かんじ]を練習[れんしゅう]するための新[あたら]しいノートがほしいです。',
      translation: [
        'Saya ingin buku catatan baru untuk berlatih kanji.',
        'I want a new notebook for practicing kanji.',
      ],
      note: [
        '新[あたら]しいノート ditandai partikel が tepat sebelum ほしいです.',
        '新[あたら]しいノート is marked with が directly before ほしいです.',
      ],
    },
  },
  wordChange: {
    headings: {
      meaning: ['Tandai benda yang diinginkan dengan が', 'Mark the desired item with が'],
      formation: ['Konjugasikan ほしい sebagai adjektiva い', 'Conjugate ほしい as an い-adjective'],
      examples: ['Lihat 〜がほしい dalam tiga konteks', 'See 〜がほしい in three contexts'],
      usage: ['Bandingkan hal abstrak dan bentuk negatif', 'Compare abstract nouns and negative forms'],
      practice: ['Uji partikel, bentuk negatif, dan sudut pandang', 'Test particles, negation, and perspective'],
      summary: ['Susun 〜がほしい untuk barang pilihanmu', 'Build 〜がほしい for your own item'],
    },
    meaning: mainWant,
    contextNote: [
      '電子[でんし]辞書[じしょ]が menandai benda yang diinginkan pembicara sebelum adjektiva い ほしいです.',
      '電子[でんし]辞書[じしょ]が marks the item the speaker wants before the い-adjective ほしいです.',
    ],
    highlights: {
      context: ['電子[でんし]辞書[じしょ]が', '時間[じかん]が', '傘[かさ]は', 'パソコンが', 'スニーカーを'],
      focus: ['ほしいです', 'ほしくないです', 'ほしかった', 'ほしがっています', '買[か]いたいです'],
    },
    forms,
    withObject: withObjSentence,
    withoutObject: withoutObjSentence,
    usageLabels: [
      ['Nomina abstrak dengan が', 'Abstract noun with が'],
      ['Bentuk negatif ほしくない', 'Negative form ほしくない'],
    ],
    comparisonLabels: [
      ['Ingin benda (Nがほしい)', 'Wanting a thing (Nがほしい)'],
      ['Ingin bertindak (Vたい)', 'Wanting to act (Vたい)'],
    ],
    checklist,
    summaryForm: 0,
  },
  questions: [
    {
      number: 1,
      skill: 'form',
      correctOptionId: 'c',
      stem: 'もう同[おな]じ本[ほん]を持[も]っているので、それは＿＿。',
      prompt: [
        'Kamu sudah punya buku yang sama, jadi kamu ingin berkata bahwa kamu tidak menginginkannya. Pilih bentuk negatif sopan yang benar dari ほしい.',
        'You already own the same book, so you want to say you do not want it. Choose the correct polite negative form of ほしい.',
      ],
      choices: [
        [
          'ほしいじゃないです',
          [
            'ほしい adalah adjektiva い, bukan adjektiva な, sehingga tidak boleh membentuk negatif dengan じゃないです.',
            'ほしい is an い-adjective, not a な-adjective, so it cannot form its negative with じゃないです.',
          ],
        ],
        [
          'ほしいくないです',
          [
            'Akhiran い pada ほしい harus dilepas terlebih dahulu sebelum menambahkan くないです.',
            'The final い of ほしい must be dropped before attaching くないです.',
          ],
        ],
        [
          'ほしくないです',
          [
            'Tepat. Sebagai adjektiva い, ほしい melepaskan い lalu menjadi ほしくないです untuk bentuk negatif sopan.',
            'Correct. As an い-adjective, ほしい drops い and becomes ほしくないです in the polite negative.',
          ],
        ],
        [
          'ほしくありませんでした',
          [
            'ほしくありませんでした adalah bentuk lampau negatif ("dulu tidak ingin"), padahal konteksnya sekarang (持[も]っているので).',
            'ほしくありませんでした is past negative (“did not want”), whereas the context is present (持[も]っているので).',
          ],
        ],
      ],
    },
    {
      number: 2,
      skill: 'nuance',
      correctOptionId: 'a',
      stem: '',
      prompt: [
        'Anak laki-laki temanmu terus menunjuk mobil mainan merah di etalase toko. Pilih kalimat yang paling tepat untuk melaporkannya.',
        'Your friend’s young son keeps pointing at a red toy car in the shop window. Choose the best sentence to report this.',
      ],
      choices: [
        [
          'あの子[こ]は赤[あか]いおもちゃの車[くるま]をほしがっています。',
          [
            'Tepat. Untuk orang ketiga yang tampak menginginkan benda sekarang, gunakan Nをほしがっています dengan partikel を.',
            'Correct. For a third person visibly wanting a thing right now, use Nをほしがっています with the particle を.',
          ],
        ],
        [
          'あの子[こ]は赤[あか]いおもちゃの車[くるま]がほしいです。',
          [
            'Nがほしいです menyatakan keinginan langsung pembicara sendiri dan kurang alami untuk langsung menyatakan isi hati anak lain.',
            'Nがほしいです states the speaker’s own direct desire and sounds unnatural for directly asserting another child’s wish.',
          ],
        ],
        [
          'あの子[こ]は赤[あか]いおもちゃの車[くるま]がほしがっています。',
          [
            'Begitu ほしい berubah menjadi verba ほしがっています, objek benda harus memakai partikel を, bukan が.',
            'Once ほしい turns into the verb ほしがっています, the desired item must take を rather than が.',
          ],
        ],
        [
          'あの子[こ]は赤[あか]いおもちゃの車[くるま]を買[か]ってほしいです。',
          [
            '買[か]ってほしいです berarti ingin orang lain membelikan, berbeda dari melaporkan anak yang menginginkan mainan itu.',
            '買[か]ってほしいです means wanting someone else to buy it, not reporting that the child visibly wants the toy.',
          ],
        ],
      ],
    },
    {
      number: 3,
      skill: 'application',
      correctOptionId: 'd',
      stem: '最近[さいきん]、毎日[まいにち]残業[ざんぎょう]が続[つづ]いている。今週[こんしゅう]の土曜日[どようび]はゆっくり＿＿。',
      prompt: [
        'Minggu ini kamu lembur terus dan ingin melakukan tindakan "beristirahat" (休[やす]む) pada hari Sabtu. Pilih penutup yang tepat.',
        'You have worked overtime all week and want to do the action of “resting” (休[やす]む) this Saturday. Choose the right ending.',
      ],
      choices: [
        [
          '休[やす]むがほしいです',
          [
            'がほしい hanya menempel pada nomina, tidak bisa disambungkan pada bentuk kamus kata kerja 休[やす]む.',
            'がほしい attaches only to nouns and cannot follow the dictionary verb 休[やす]む.',
          ],
        ],
        [
          '休[やす]んでほしいです',
          [
            '休[やす]んでほしいです berarti kamu ingin orang lain yang beristirahat, bukan dirimu sendiri.',
            '休[やす]んでほしいです means you want someone else to rest rather than resting yourself.',
          ],
        ],
        [
          '休[やす]みがほしがっています',
          [
            'ほしがっています dipakai untuk orang ketiga dengan partikel を, bukan untuk keinginan pembicara sendiri.',
            'ほしがっています is used for a third person with を, not for the speaker’s own desire.',
          ],
        ],
        [
          '休[やす]みたいです',
          [
            'Tepat. Untuk tindakan yang ingin kamu lakukan sendiri (beristirahat), gunakan Vたい (休[やす]みたいです), bukan Nがほしい.',
            'Correct. For an action you want to do yourself (resting), use Vたい (休[やす]みたいです) rather than Nがほしい.',
          ],
        ],
      ],
    },
    {
      number: 4,
      skill: 'correction',
      correctOptionId: 'b',
      stem: '夏[なつ]は暑[あつ]いので、部屋[へや]に（新[あたら]しい扇風機[せんぷうき]をほしいです）。',
      prompt: [
        'Kalimat tentang keinginan memiliki kipas angin baru mengandung kesalahan partikel. Pilih perbaikan yang benar.',
        'This sentence about wanting a new electric fan has a particle mistake. Choose the correct revision.',
      ],
      choices: [
        [
          '夏[なつ]は暑[あつ]いので、部屋[へや]に新[あたら]しい扇風機[せんぷうき]にほしいです。',
          [
            'Partikel に tidak menandai benda yang diinginkan sebelum ほしい; gunakan partikel が.',
            'The particle に does not mark the wanted object before ほしい; use が instead.',
          ],
        ],
        [
          '夏[なつ]は暑[あつ]いので、部屋[へや]に新[あたら]しい扇風機[せんぷうき]がほしいです。',
          [
            'Tepat. Sebelum adjektiva ほしいです, benda yang diinginkan ditandai dengan 新[あたら]しい扇風機[せんぷうき]が.',
            'Correct. Before the adjective ほしいです, the desired item is marked with 新[あたら]しい扇風機[せんぷうき]が.',
          ],
        ],
        [
          '夏[なつ]は暑[あつ]いので、部屋[へや]に新[あたら]しい扇風機[せんぷうき]をほしがります。',
          [
            'ほしがります menyatakan kecenderungan keinginan orang lain, bukan keinginan pembicara sendiri untuk kamarnya.',
            'ほしがります describes someone else’s recurring desire, not the speaker’s own wish for their room.',
          ],
        ],
        [
          '夏[なつ]は暑[あつ]いので、部屋[へや]に新[あたら]しい扇風機[せんぷうき]でほしいです。',
          [
            'Partikel で menandai alat atau tempat kegiatan, tidak cocok menandai benda sebelum ほしいです.',
            'The particle で marks a tool or location of action and cannot mark the item before ほしいです.',
          ],
        ],
      ],
    },
  ],
};
