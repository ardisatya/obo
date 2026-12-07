// JLPT N4 Unit 03 — Kemampuan dan cara melakukan sesuatu (Abilities and Ways of Doing Things)
// Single-source bilingual authored module (35 items: V071–V105).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V071',
    meaning: ['kemampuan; kapabilitas', 'ability; capability'],
    usage: [
      'Menyatakan kemampuan atau kecakapan seseorang dalam bidang tertentu (bahasa, pekerjaan, berpikir). Muncul dalam nama ujian resmi 日本語能力試験 (JLPT).',
      'Refers to a person’s capability or proficiency in a skill, language, or task. Familiar from the official exam name 日本語能力試験 (JLPT).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]能力[のうりょく]試験[しけん]', translation: ['Ujian Kemampuan Bahasa Jepang (JLPT)', 'Japanese-Language Proficiency Test (JLPT)'] },
        { ja: '能力[のうりょく]を高[たか]める', translation: ['meningkatkan kemampuan', 'to improve one’s abilities'] },
      ],
      kanjiLinks: [
        { character: '能', meaning: ['kemampuan; bakat', 'ability; talent'] },
        { character: '力', meaning: ['tenaga; daya', 'power; strength'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan ujian', 'Exam preparation'],
        ja: '今年[ことし]の十二月[じゅうにがつ]に日本語[にほんご]能力[のうりょく]試験[しけん]を受[う]ける予定[よてい]です。',
        translation: ['Desember tahun ini saya berencana mengikuti Ujian Kemampuan Bahasa Jepang.', 'I plan to take the Japanese-Language Proficiency Test this December.'],
      },
      {
        context: ['Evaluasi diri', 'Self-development'],
        ja: '毎日[まいにち]ニュースを聴[き]いて、聞[き]き取[と]りの能力[のうりょく]を伸[の]ばしたいです。',
        translation: ['Saya ingin mendengarkan berita tiap hari untuk meningkatkan kemampuan menyimak.', 'I want to listen to the news daily to develop my listening ability.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 能力[のうりょく].', 'Choose the correct reading for 能力[のうりょく].'],
        '能力[のうりょく]',
        [
          ['のうりょく', 'のうりょく'],
          ['のうりき', 'のうりき'],
          ['のりょく', 'のりょく'],
          ['のうぢから', 'のうぢから'],
        ],
        0,
        [
          ['Benar! 能力 dibaca のうりょく.', 'Correct! 能力 is read のうりょく.'],
          ['力 di sini memakai bacaan on りょく, bukan りき.', '力 takes the on reading りょく here, not りき.'],
          ['能 memiliki vokal panjang のう.', '能 has a long vowel: のう.'],
          ['Kata majemuk ini memakai bacaan on のう・りょく.', 'This compound uses on readings のう・りょく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Perusahaan mencari kandidat dengan kecakapan komunikasi yang baik. Lengkapi kalimatnya.', 'A company is looking for candidates with strong communication abilities. Complete the sentence.'],
        'この仕事[しごと]では、チームで協力[きょうりょく]する（　）が求[もと]められます。',
        [
          ['能力[のうりょく]', '能力[のうりょく]'],
          ['疑問[ぎもん]', '疑問[ぎもん]'],
          ['忘却[ぼうきゃく]', '忘却[ぼうきゃく]'],
          ['予習[よしゅう]', '予習[よしゅう]'],
        ],
        0,
        [
          ['Tepat! 協力する能力 berarti kemampuan bekerja sama.', 'Right! 協力する能力 means the ability to collaborate.'],
          ['疑問 berarti keraguan atau pertanyaan.', '疑問 means doubt or question.'],
          ['忘却 berarti kelupaan (formal).', '忘却 means forgetting (formal).'],
          ['予習 berarti persiapan sebelum kelas.', '予習 means studying ahead before class.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V072',
    meaning: ['metode; cara', 'method; way'],
    usage: [
      'Menyatakan cara atau metode yang sistematis untuk memecahkan masalah, belajar, atau mengoperasikan sesuatu. Lebih formal dan terstruktur dibandingkan やり方.',
      'Denotes a systematic method or approach for solving a problem, studying, or operating something. More formal and structured than やり方.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '勉強[べんきょう]の方法[ほうほう]', translation: ['metode belajar', 'study method'] },
        { ja: '解決[かいけつ]方法[ほうほう]を探[さが]す', translation: ['mencari cara penyelesaian', 'to look for a solution method'] },
      ],
      nuance: [
        {
          compareTerm: 'やり方[かた]',
          compareReading: 'やりかた',
          diff: [
            '方法[ほうほう] bernuansa netral/formal (metode sistematis atau instruksi tertulis), sedangkan やり方[かた] lebih santai untuk cara kerja praktis sehari-hari.',
            '方法[ほうほう] is neutral to formal (a structured method), whereas やり方[かた] is everyday and hands-on.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '方', meaning: ['arah; cara', 'direction; way'] },
        { character: '法', meaning: ['aturan; metode', 'law; method'] },
      ],
    },
    examples: [
      {
        context: ['Tips belajar', 'Study tips'],
        ja: '漢字[かんじ]を忘[わす]れにくくするいい方法[ほうほう]を教[おし]えてください。',
        translation: ['Tolong beri tahu saya metode yang bagus agar tidak mudah lupa kanji.', 'Please tell me a good method for keeping kanji from slipping my mind.'],
      },
      {
        context: ['Pembayaran', 'Payment options'],
        ja: 'お支払[しはら]い方法[ほうほう]は現金[げんきん]かカードからお選[えら]びいただけます。',
        translation: ['Untuk metode pembayaran, Anda dapat memilih tunai atau kartu.', 'For your payment method, you may choose either cash or card.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 方法[ほうほう].', 'Choose the right meaning for 方法[ほうほう].'],
        '方法[ほうほう]',
        [
          ['metode; cara', 'method; way'],
          ['penjelasan rinci', 'detailed explanation'],
          ['latihan praktik', 'practical drill'],
          ['kemampuan tinggi', 'high proficiency'],
        ],
        0,
        [
          ['Benar! 方法[ほうほう] berarti metode atau cara.', 'Correct! 方法[ほうほう] means method or way.'],
          ['Penjelasan adalah 説明[せつめい].', 'Explanation is 説明[せつめい].'],
          ['Latihan praktik adalah 演習[えんしゅう].', 'Practical drill is 演習[えんしゅう].'],
          ['Kemampuan adalah 能力[のうりょく].', 'Ability is 能力[のうりょく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda mencari cara tercepat untuk pergi ke bandara. Lengkapi kalimatnya.', 'You look up the fastest way to get to the airport. Complete the sentence.'],
        '空港[くうこう]まで一番[いちばん]安[やす]く行[い]ける（　）を調[しら]べました。',
        [
          ['方法[ほうほう]', '方法[ほうほう]'],
          ['理解[りかい]', '理解[りかい]'],
          ['熟練[じゅくれん]', '熟練[じゅくれん]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
        ],
        0,
        [
          ['Tepat! 行ける方法 berarti cara/metode yang bisa dipakai untuk pergi.', 'Right! 行ける方法 means a way/method to get there.'],
          ['理解 berarti pemahaman.', '理解 means understanding.'],
          ['熟練 berarti kemahiran.', '熟練 means proficiency.'],
          ['復習 berarti mengulas pelajaran.', '復習 means review.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V073',
    meaning: ['cara melakukan sesuatu', 'way of doing something'],
    usage: [
      'Berasal dari する + 方[かた] (“cara melakukan”). Dipakai baik secara harfiah (挨拶の仕方 = cara memberi salam) maupun dalam ungkapan 仕方がない (mau bagaimana lagi / tidak ada pilihan lain).',
      'Formed from する + 方[かた] (“way of doing”). Used literally (挨拶の仕方 = how to greet) and in the classic idiom 仕方がない (it cannot be helped).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '仕方[しかた]がない', translation: ['mau bagaimana lagi / tak terelakkan', 'it cannot be helped'] },
        { ja: '挨拶[あいさつ]の仕方[しかた]', translation: ['cara memberi salam', 'how to greet'] },
      ],
      kanjiLinks: [
        { character: '仕', meaning: ['melakukan; melayani', 'do; serve'] },
        { character: '方', meaning: ['cara', 'way; manner'] },
      ],
    },
    examples: [
      {
        context: ['Pelatihan kerja', 'Workplace training'],
        ja: '日本[にほん]での名刺[めいし]の渡[わた]し方[かた]や、お辞儀[じぎ]の仕方[しかた]を習[なら]いました。',
        translation: ['Saya mempelajari cara menyerahkan kartu nama dan cara membungkuk di Jepang.', 'I learned how to hand over a business card and how to bow in Japan.'],
      },
      {
        context: ['Kereta berhenti karena topan', 'Train halted by typhoon'],
        ja: '台風[たいふう]で電車[でんしゃ]が止[と]まったのだから、仕方[しかた]がありません。',
        translation: ['Karena kereta berhenti akibat topan, ya mau bagaimana lagi.', 'The trains stopped because of a typhoon, so it cannot be helped.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti ungkapan 仕方[しかた]がない.', 'Choose the meaning of the idiom 仕方[しかた]がない.'],
        '仕方[しかた]がない',
        [
          ['mau bagaimana lagi; tidak ada pilihan lain', 'it cannot be helped; there is no other way'],
          ['sangat mudah dilakukan', 'very easy to do'],
          ['cara yang sangat tepat', 'the exact right way'],
          ['belum pernah mencoba', 'have never tried'],
        ],
        0,
        [
          ['Benar! 仕方がない secara harfiah “tidak ada caranya”, dipakai untuk menerima hal di luar kendali.', 'Correct! 仕方がない literally means “there is no way,” used for unavoidable situations.'],
          ['Sangat mudah adalah とても簡単だ.', 'Very easy is とても簡単だ.'],
          ['Cara yang tepat adalah 正しい仕方.', 'The right way is 正しい仕方.'],
          ['Belum pernah mencoba adalah 試したことがない.', 'Never tried is 試したことがない.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Anda bertanya cara memesan tiket kereta di mesin otomatis. Lengkapi kalimatnya.', 'You ask how to make a reservation on a ticketing app. Complete the sentence.'],
        'すみません、このアプリでの予約[よやく]の（　）を教[おし]えていただけますか。',
        [
          ['仕方[しかた]', '仕方[しかた]'],
          ['読[よ]み方[かた]', '読[よ]み方[かた]'],
          ['書[か]き方[かた]', '書[か]き方[かた]'],
          ['疑問[ぎもん]', '疑問[ぎもん]'],
        ],
        0,
        [
          ['Tepat! 予約の仕方 berarti cara melakukan reservasi (dari 予約する).', 'Right! 予約の仕方 means how to make a reservation (from 予約する).'],
          ['読み方 berarti cara membaca.', '読み方 means how to read.'],
          ['書き方 berarti cara menulis.', '書き方 means how to write.'],
          ['疑問 berarti keraguan/pertanyaan.', '疑問 means doubt/question.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V074',
    meaning: ['cara menggunakan; pemakaian', 'how to use; usage'],
    usage: [
      'Dibentuk dari batang ます kata kerja 使う (使い) + 方[かた]. Dipakai baik untuk alat elektronik/mesin (洗濯機の使い方) maupun tata bahasa/kata (この言葉の使い方).',
      'Formed from the ます-stem of 使う (使い) + 方[かた]. Applies equally to machines/tools (洗濯機の使い方) and words/grammar (この言葉の使い方).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '機械[きかい]の使[つか]い方[かた]', translation: ['cara menggunakan mesin', 'how to operate a machine'] },
        { ja: '言葉[ことば]の使[つか]い方[かた]', translation: ['cara pemakaian kata', 'word usage'] },
      ],
      kanjiLinks: [
        { character: '使', meaning: ['memakai', 'use'] },
        { character: '方', meaning: ['cara', 'way; manner'] },
      ],
    },
    examples: [
      {
        context: ['Di tempat laundry', 'At a laundromat'],
        ja: '新[あたら]しい洗濯機[せんたくき]の使[つか]い方[かた]がわからず、説明書[せつめいしょ]を読[よ]みました。',
        translation: ['Karena tidak tahu cara memakai mesin cuci baru, saya membaca buku panduannya.', 'Not knowing how to use the new washing machine, I read the manual.'],
      },
      {
        context: ['Kelas bahasa Jepang', 'Japanese class'],
        ja: '「は」と「が」の使[つか]い方[かた]の違[ちが]いを練習[れんしゅう]しましょう。',
        translation: ['Mari berlatih perbedaan cara pemakaian partikel は dan が.', 'Let us practice the difference in how は and が are used.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 使[つか]い方[かた].', 'Choose the correct reading for 使[つか]い方[かた].'],
        '使[つか]い方[かた]',
        [
          ['つかいかた', 'つかいかた'],
          ['つかいほう', 'つかいほう'],
          ['しかいかた', 'しかいかた'],
          ['つかうかた', 'つかうかた'],
        ],
        0,
        [
          ['Benar! 使い方 dibaca つかいかた.', 'Correct! 使い方 is read つかいかた.'],
          ['Akhiran “cara melakukan” setelah batang ます dibaca かた, bukan ほう.', 'The “way of doing” suffix after a ます-stem is read かた, not ほう.'],
          ['使 di sini memakai bacaan kun つか.', '使 uses the kun reading つか here.'],
          ['Harus memakai batang ます (使い), bukan bentuk kamus (使う).', 'Use the ます-stem (使い), not the dictionary form (使う).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda bertanya kepada teman tentang cara memakai sumpit dengan benar. Lengkapi kalimatnya.', 'You ask a friend how to hold and use chopsticks properly. Complete the sentence.'],
        '日本[にほん]の箸[はし]の正[ただ]しい（　）を教[おし]えてもらいました。',
        [
          ['使[つか]い方[かた]', '使[つか]い方[かた]'],
          ['読[よ]み方[かた]', '読[よ]み方[かた]'],
          ['書[か]き方[かた]', '書[か]き方[かた]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
        ],
        0,
        [
          ['Tepat! 箸の使い方 berarti cara memakai sumpit.', 'Right! 箸の使い方 means how to use chopsticks.'],
          ['読み方 berarti cara membaca.', '読み方 means how to read.'],
          ['書き方 berarti cara menulis.', '書き方 means how to write.'],
          ['復習 berarti mengulas pelajaran.', '復習 means review.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V075',
    meaning: ['cara membaca; pelafalan', 'way of reading; pronunciation'],
    usage: [
      'Berasal dari batang ます kata kerja 読む (読み) + 方[かた]. Sangat sering dipakai untuk menanyakan bacaan kanji, nama orang Jepang, atau cara membaca grafik/peta.',
      'Formed from 読み (ます-stem of 読む) + 方[かた]. Frequently used to ask how to read a kanji, a Japanese name, or a chart/map.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]の読[よ]み方[かた]', translation: ['cara membaca kanji', 'how to read a kanji'] },
        { ja: '地図[ちず]の読[よ]み方[かた]', translation: ['cara membaca peta', 'how to read a map'] },
      ],
      kanjiLinks: [
        { character: '読', meaning: ['membaca', 'read'] },
        { character: '方', meaning: ['cara', 'way'] },
      ],
    },
    examples: [
      {
        context: ['Menanyakan nama', 'Asking a name'],
        ja: 'すみません、このお名前[なまえ]の読[よ]み方[かた]を教[おし]えていただけますか。',
        translation: ['Permisi, bolehkah saya tahu cara membaca nama ini?', 'Excuse me, could you tell me how to read this name?'],
      },
      {
        context: ['Belajar kanji', 'Studying kanji'],
        ja: '一[ひと]つの漢字[かんじ]にいくつも読[よ]み方[かた]があるので、覚[おぼ]えるのが大変[たいへん]です。',
        translation: ['Karena satu kanji punya banyak cara baca, menghafalnya cukup menantang.', 'Since a single kanji can have multiple readings, memorizing them is tough.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 読[よ]み方[かた].', 'Choose the correct reading for 読[よ]み方[かた].'],
        '読[よ]み方[かた]',
        [
          ['よみかた', 'よみかた'],
          ['どくかた', 'どくかた'],
          ['よみほう', 'よみほう'],
          ['よむかた', 'よむかた'],
        ],
        0,
        [
          ['Benar! 読み方 dibaca よみかた.', 'Correct! 読み方 is read よみかた.'],
          ['読 memakai bacaan kun よみ di sini.', '読 uses the kun reading よみ here.'],
          ['方 setelah batang ます dibaca かた.', '方 after a ます-stem is read かた.'],
          ['Pakai batang ます (読み), bukan 読む.', 'Use the ます-stem (読み), not 読む.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Ada nama stasiun berkanji sulit yang tidak Anda kenal. Lengkapi kalimatnya.', 'You see an unfamiliar kanji station name and look up how to pronounce it. Complete the sentence.'],
        'この駅名[えきめい]の（　）がわからないので、辞書[じしょ]で調[しら]べました。',
        [
          ['読[よ]み方[かた]', '読[よ]み方[かた]'],
          ['使[つか]い方[かた]', '使[つか]い方[かた]'],
          ['やり方[かた]', 'やり方[かた]'],
          ['演習[えんしゅう]', '演習[えんしゅう]'],
        ],
        0,
        [
          ['Tepat! 駅名の読み方 berarti cara membaca nama stasiun.', 'Right! 駅名の読み方 means how to read the station name.'],
          ['使い方 berarti cara menggunakan.', '使い方 means how to use.'],
          ['やり方 berarti cara mengerjakan.', 'やり方 means how to do something.'],
          ['演習 berarti latihan praktik.', '演習 means practical drill.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V076',
    meaning: ['cara menulis', 'way of writing; how to write'],
    usage: [
      'Berasal dari 書き (batang ます dari 書く) + 方[かた]. Mencakup cara menulis guratan kanji, format email bisnis, maupun cara mengisi formulir resmi.',
      'Formed from 書き (ます-stem of 書く) + 方[かた]. Covers kanji stroke writing, business email format, and how to fill out official forms.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '履歴書[りれきしょ]の書[か]き方[かた]', translation: ['cara menulis CV / daftar riwayat hidup', 'how to write a résumé'] },
        { ja: 'メールの書[か]き方[かた]', translation: ['cara menulis email', 'how to write an email'] },
      ],
      kanjiLinks: [
        { character: '書', meaning: ['menulis', 'write'] },
        { character: '方', meaning: ['cara', 'way'] },
      ],
    },
    examples: [
      {
        context: ['Mencari kerja', 'Job hunting'],
        ja: '日本[にほん]の履歴書[りれきしょ]の書[か]き方[かた]を先生[せんせい]に見[み]てもらいました。',
        translation: ['Saya meminta guru memeriksa cara penulisan CV Jepang saya.', 'I had my teacher check how I filled out my Japanese résumé.'],
      },
      {
        context: ['Di loket kantor pos', 'At the post office'],
        ja: '海外[かいがい]あての荷物[にもつ]の伝票[でんぴょう]の書[か]き方[かた]を教[おし]えてください。',
        translation: ['Tolong beri tahu saya cara mengisi formulir pengiriman paket ke luar negeri.', 'Please show me how to fill out the shipping label for an overseas parcel.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 書[か]き方[かた].', 'Choose the right meaning for 書[か]き方[かた].'],
        '書[か]き方[かた]',
        [
          ['cara menulis', 'way of writing'],
          ['cara membaca', 'way of reading'],
          ['cara menggunakan', 'way of using'],
          ['cara berbicara', 'way of speaking'],
        ],
        0,
        [
          ['Benar! 書き方 berarti cara menulis atau format penulisan.', 'Correct! 書き方 means how to write or writing format.'],
          ['Cara membaca adalah 読み方.', 'Way of reading is 読み方.'],
          ['Cara menggunakan adalah 使い方.', 'Way of using is 使い方.'],
          ['Cara berbicara adalah 話し方.', 'Way of speaking is 話し方.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Buku panduan menjelaskan etika dan format penulisan email kerja. Lengkapi kalimatnya.', 'A handbook explains how to format workplace emails. Complete the sentence.'],
        '新入[しんにゅう]社員[しゃいん]研修[けんしゅう]で、ビジネスメールの（　）を学[まな]びました。',
        [
          ['書[か]き方[かた]', '書[か]き方[かた]'],
          ['読[よ]み方[かた]', '読[よ]み方[かた]'],
          ['使[つか]い方[かた]', '使[つか]い方[かた]'],
          ['忘却[ぼうきゃく]', '忘却[ぼうきゃく]'],
        ],
        0,
        [
          ['Tepat! ビジネスメールの書き方 berarti cara menulis email bisnis.', 'Right! ビジネスメールの書き方 means how to write business emails.'],
          ['読み方 berarti cara membaca.', '読み方 means how to read.'],
          ['使い方 berarti cara memakai.', '使い方 means how to use.'],
          ['忘却 berarti kelupaan.', '忘却 means oblivion/forgetting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V077',
    meaning: ['cara mengerjakan; cara melakukan', 'way to do something; approach'],
    usage: [
      'Berasal dari やる (melakukan, kasual) + 方[かた]. Sangat umum dalam percakapan sehari-hari dan tempat kerja untuk membicarakan teknik kerja, aturan main, atau pendekatan praktis.',
      'Formed from やる (do, conversational) + 方[かた]. Very common in daily speech and workplaces for practical techniques, game rules, or work approaches.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '仕事[しごと]のやり方[かた]', translation: ['cara mengerjakan pekerjaan', 'way of doing work'] },
        { ja: 'ゲームのやり方[かた]', translation: ['cara bermain gim', 'how to play a game'] },
      ],
      nuance: [
        {
          compareTerm: '方法[ほうほう]',
          compareReading: 'ほうほう',
          diff: [
            'やり方[かた] lebih akrab dan konkret untuk langkah kerja sehari-hari, sedangkan 方法[ほうほう] lebih formal/akademis.',
            'やり方[かた] feels conversational and hands-on, while 方法[ほうほう] is more formal or academic.',
          ],
        },
      ],
      kanjiLinks: [{ character: '方', meaning: ['cara', 'way'] }],
    },
    examples: [
      {
        context: ['Kerja paruh waktu', 'Part-time job'],
        ja: '最初[さいしょ]の週[しゅう]に、レジのやり方[かた]を先輩[せんぱい]に教[おそ]わりました。',
        translation: ['Pada minggu pertama, saya diajari cara mengoperasikan kasir oleh senior.', 'In my first week, a senior showed me how to work the cash register.'],
      },
      {
        context: ['Perbedaan gaya kerja', 'Different work styles'],
        ja: '人[ひと]によって仕事[しごと]のやり方[かた]は少[すこ]しずつ違[ちが]います。',
        translation: ['Cara kerja setiap orang sedikit demi sedikit berbeda-beda.', 'Everyone’s way of doing work differs slightly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk やり方[かた].', 'Choose the right meaning for やり方[かた].'],
        'やり方[かた]',
        [
          ['cara mengerjakan sesuatu', 'way of doing something'],
          ['cara membaca kanji', 'way of reading kanji'],
          ['hasil akhir pekerjaan', 'final result of work'],
          ['kesalahan yang dibuat', 'mistake made'],
        ],
        0,
        [
          ['Benar! やり方 berarti cara mengerjakan atau pendekatan praktis.', 'Correct! やり方 means how to do something or one’s approach.'],
          ['Cara membaca adalah 読み方.', 'Way of reading is 読み方.'],
          ['Hasil akhir adalah 結果.', 'Final result is 結果.'],
          ['Kesalahan adalah 間違い.', 'Mistake is 間違い.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Teman ingin mencoba permainan papan baru tapi belum tahu cara mainnya. Lengkapi kalimatnya.', 'A friend wants to try a new board game but does not know how to play. Complete the sentence.'],
        'このボードゲームの（　）は簡単[かんたん]なので、すぐ覚[おぼ]えられますよ。',
        [
          ['やり方[かた]', 'やり方[かた]'],
          ['書[か]き方[かた]', '書[か]き方[かた]'],
          ['読[よ]み方[かた]', '読[よ]み方[かた]'],
          ['予習[よしゅう]', '予習[よしゅう]'],
        ],
        0,
        [
          ['Tepat! ゲームのやり方 berarti cara memainkan permainan tersebut.', 'Right! ゲームのやり方 means how to play the game.'],
          ['書き方 berarti cara menulis.', '書き方 means how to write.'],
          ['読み方 berarti cara membaca.', '読み方 means how to read.'],
          ['予習 berarti persiapan sebelum kelas.', '予習 means pre-class preparation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V078',
    meaning: ['latihan praktik; seminar praktik', 'exercise; practical drill; seminar'],
    usage: [
      'Menyatakan latihan praktis berbasis soal, simulasi, atau kelas seminar aktif di universitas (問題演習 = latihan soal, 避難演習 = simulasi evakuasi). Lebih terfokus dan akademis dibanding 練習.',
      'Refers to hands-on drills, problem-solving practice, or university seminar courses (問題演習 = exam drills, 避難演習 = evacuation drill). More structured/academic than 練習.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '問題[もんだい]演習[えんしゅう]', translation: ['latihan soal intensif', 'problem-solving drill'] },
        { ja: '演習[えんしゅう]の授業[じゅぎょう]', translation: ['kelas seminar/praktikum', 'seminar / workshop class'] },
      ],
      nuance: [
        {
          compareTerm: '練習[れんしゅう]',
          compareReading: 'れんしゅう',
          diff: [
            '練習[れんしゅう] dipakai luas untuk olahraga, musik, atau bahasa sehari-hari; 演習[えんしゅう] lebih formal untuk latihan soal ujian, simulasi, atau kelas praktikum kampus.',
            '練習[れんしゅう] is everyday practice (sports, music, speaking); 演習[えんしゅう] is formal drills, simulations, or university seminars.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '演', meaning: ['mempraktikkan; tampil', 'perform; practice'] },
        { character: '習', meaning: ['belajar; berlatih', 'learn; practice'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan JLPT', 'JLPT prep'],
        ja: '文法[ぶんぽう]の説明[せつめい]を聞[き]いたあと、すぐ問題[もんだい]演習[えんしゅう]に入[はい]ります。',
        translation: ['Setelah mendengarkan penjelasan tata bahasa, kita langsung masuk ke latihan soal.', 'Right after the grammar explanation, we will move straight into practice drills.'],
      },
      {
        context: ['Kuliah universitas', 'University course'],
        ja: '金曜日[きんようび]の午後[ごご]は、データ分析[ぶんせき]の演習[えんしゅう]をとっています。',
        translation: ['Pada Jumat siang saya mengambil kelas praktikum analisis data.', 'On Friday afternoons I take a hands-on seminar in data analysis.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 演習[えんしゅう].', 'Choose the correct reading for 演習[えんしゅう].'],
        '演習[えんしゅう]',
        [
          ['えんしゅう', 'えんしゅう'],
          ['れんしゅう', 'れんしゅう'],
          ['えんしゅ', 'えんしゅ'],
          ['いんしゅう', 'いんしゅう'],
        ],
        0,
        [
          ['Benar! 演習 dibaca えんしゅう.', 'Correct! 演習 is read えんしゅう.'],
          ['れんしゅう adalah 練習 (latihan umum).', 'れんしゅう is 練習 (general practice).'],
          ['習 memiliki vokal panjang しゅう.', '習 has a long vowel: しゅう.'],
          ['演 dibaca えん, bukan いん.', '演 is read えん, not いん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Mahasiswa berlatih mengerjakan soal-soal ujian tahun lalu bersama dosen. Lengkapi kalimatnya.', 'Students work through past exam drills together in class. Complete the sentence.'],
        'テスト前[まえ]の授業[じゅぎょう]では、過去問[かこもん]を使[つか]った（　）を中心[ちゅうしん]に行[おこな]います。',
        [
          ['演習[えんしゅう]', '演習[えんしゅう]'],
          ['忘却[ぼうきゃく]', '忘却[ぼうきゃく]'],
          ['疑問[ぎもん]', '疑問[ぎもん]'],
          ['不器用[ぶきよう]', '不器用[ぶきよう]'],
        ],
        0,
        [
          ['Tepat! 過去問を使った演習 berarti latihan soal menggunakan arsip soal ujian.', 'Right! 過去問を使った演習 means practical drills using past exam papers.'],
          ['忘却 berarti kelupaan.', '忘却 means forgetting.'],
          ['疑問 berarti keraguan.', '疑問 means doubt.'],
          ['不器用 berarti kurang cekatan.', '不器用 means clumsy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V079',
    meaning: ['mengulas pelajaran; review', 'review (of lessons); to review'],
    usage: [
      'Menyatakan kegiatan mempelajari ulang materi yang sudah diajarkan agar menempel kuat di ingatan. Berpasangan erat dengan 予習 (belajar materi sebelum kelas).',
      'Means reviewing material already covered in class so it sticks. Pairs closely with 予習 (preparing before class).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今日[きょう]の授業[じゅぎょう]を復習[ふくしゅう]する', translation: ['mengulas pelajaran hari ini', 'to review today’s lesson'] },
        { ja: '予習[よしゅう]と復習[ふくしゅう]', translation: ['persiapan sebelum kelas dan ulasan setelahnya', 'preparation and review'] },
      ],
      nuance: [
        {
          compareTerm: '予習[よしゅう]',
          compareReading: 'よしゅう',
          diff: [
            '予習[よしゅう] dilakukan SEBELUM kelas dimulai, sedangkan 復習[ふくしゅう] dilakukan SETELAH kelas berakhir untuk mengulang materi.',
            '予習[よしゅう] is done BEFORE class, while 復習[ふくしゅう] is done AFTER class to reinforce what you learned.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '復', meaning: ['kembali; mengulang', 'repeat; return'] },
        { character: '習', meaning: ['belajar', 'learn'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas malam', 'Evening routine'],
        ja: '寝[ね]る前[まえ]に十分[じゅっぷん]だけでも新[あたら]しい単語[たんご]を復習[ふくしゅう]すると、よく覚[おぼ]えられます。',
        translation: ['Kalau mengulas kosakata baru sepuluh menit saja sebelum tidur, hafalannya jauh lebih kuat.', 'Reviewing new vocabulary for just ten minutes before bed helps it stick much better.'],
      },
      {
        context: ['Menjelang ujian', 'Before an exam'],
        ja: '間違[まちが]えた問題[もんだい]を中心[ちゅうしん]に復習[ふくしゅう]しました。',
        translation: ['Saya memfokuskan ulasan pada soal-soal yang sebelumnya salah.', 'I focused my review on the questions I got wrong.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 復習[ふくしゅう].', 'Choose the right meaning for 復習[ふくしゅう].'],
        '復習[ふくしゅう]',
        [
          ['mengulas materi yang sudah dipelajari', 'reviewing material already studied'],
          ['mempelajari materi sebelum kelas', 'studying material before class'],
          ['menjelaskan kepada orang lain', 'explaining to someone else'],
          ['melupakan hafalan lama', 'forgetting old study notes'],
        ],
        0,
        [
          ['Benar! 復 berarti mengulang kembali, jadi 復習 adalah review setelah belajar.', 'Correct! 復 means repeat/return, so 復習 is post-lesson review.'],
          ['Mempelajari sebelum kelas adalah 予習[よしゅう].', 'Studying before class is 予習[よしゅう].'],
          ['Menjelaskan adalah 説明[せつめい].', 'Explaining is 説明[せつめい].'],
          ['Melupakan adalah 忘れる atau 忘却.', 'Forgetting is 忘れる or 忘却.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Setelah pulang sekolah, Anda membuka kembali catatan pelajaran tadi. Lengkapi kalimatnya.', 'After getting home from class, you go over today’s notes again. Complete the sentence.'],
        '習[なら]った文法[ぶんぽう]を忘[わす]れないうちに、家[いえ]で（　）しておきます。',
        [
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
          ['予習[よしゅう]', '予習[よしゅう]'],
          ['解答[かいとう]', '解答[かいとう]'],
          ['疑問[ぎもん]', '疑問[ぎもん]'],
        ],
        0,
        [
          ['Tepat! 復習する berarti mengulas kembali materi yang sudah dipelajari.', 'Right! 復習する means reviewing material you have just learned.'],
          ['予習 adalah mempelajari materi yang belum diajarkan.', '予習 is studying upcoming material before class.'],
          ['解答 berarti menjawab soal.', '解答 means answering an exam question.'],
          ['疑問 berarti keraguan.', '疑問 means doubt.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V080',
    meaning: ['persiapan materi sebelum kelas', 'preparation before class; previewing lessons'],
    usage: [
      'Menyatakan kegiatan membaca atau memeriksa bab baru SEBELUM kelas dimulai agar lebih mudah mengikuti penjelasan guru. Pasangan langsung dari 復習.',
      'Means reading or previewing upcoming material BEFORE class so you can follow the lesson smoothly. Direct counterpart of 復習.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '次[つぎ]の課[か]を予習[よしゅう]する', translation: ['mempelajari bab berikutnya sebelum kelas', 'to preview the next lesson'] },
        { ja: '予習[よしゅう]をしておく', translation: ['menyiapkan materi lebih dulu', 'to study ahead in advance'] },
      ],
      kanjiLinks: [
        { character: '予', meaning: ['sebelumnya', 'in advance'] },
        { character: '習', meaning: ['belajar', 'learn'] },
      ],
    },
    examples: [
      {
        context: ['Pesan dosen', 'Professor’s reminder'],
        ja: '明日[あした]は第五課[だいごか]を読[よ]みますので、新[あたら]しい言葉[ことば]を予習[よしゅう]してきてください。',
        translation: ['Besok kita akan membaca Bab 5, jadi tolong pelajari dulu kosakata barunya sebelum kelas.', 'Tomorrow we will read Chapter 5, so please preview the new words before class.'],
      },
      {
        context: ['Kebiasaan belajar', 'Study habit'],
        ja: '予習[よしゅう]をしておくと、先生[せんせい]の説明[せつめい]がずっと理解[りかい]しやすくなります。',
        translation: ['Kalau belajar dulu sebelum kelas, penjelasan guru jadi jauh lebih mudah dipahami.', 'If you preview beforehand, the teacher’s explanation becomes much easier to follow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 予習[よしゅう].', 'Choose the correct reading for 予習[よしゅう].'],
        '予習[よしゅう]',
        [
          ['よしゅう', 'よしゅう'],
          ['ようしゅう', 'ようしゅう'],
          ['よしゅ', 'よしゅ'],
          ['ふくしゅう', 'ふくしゅう'],
        ],
        0,
        [
          ['Benar! 予習 dibaca よしゅう (よ pendek, しゅう panjang).', 'Correct! 予習 is read よしゅう (short よ, long しゅう).'],
          ['予 dibaca pendek よ, bukan よう.', '予 is short よ, not よう.'],
          ['習 memiliki bunyi panjang しゅう.', '習 has a long vowel: しゅう.'],
          ['ふくしゅう adalah 復習 (review setelah kelas).', 'ふくしゅう is 復習 (post-class review).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda membaca bacaan bab baru malam ini agar besok tidak ketinggalan di kelas. Lengkapi kalimatnya.', 'You read the next chapter tonight so you can follow tomorrow’s class. Complete the sentence.'],
        '明日[あした]の授業[じゅぎょう]で扱[あつか]う文章[ぶんしょう]を、今夜[こんや]のうちに（　）します。',
        [
          ['予習[よしゅう]', '予習[よしゅう]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
          ['忘却[ぼうきゃく]', '忘却[ぼうきゃく]'],
          ['熟練[じゅくれん]', '熟練[じゅくれん]'],
        ],
        0,
        [
          ['Tepat! 予習する dipakai untuk mempersiapkan materi sebelum kelas berlangsung.', 'Right! 予習する is used for studying material before class starts.'],
          ['復習 untuk mengulang materi yang sudah lewat.', '復習 is for reviewing material already taught.'],
          ['忘却 berarti melupakan.', '忘却 means forgetting.'],
          ['熟練 berarti kemahiran.', '熟練 means proficiency.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V081',
    meaning: ['penjelasan; menjelaskan', 'explanation; to explain'],
    usage: [
      'Menyatakan penjelasan lisan maupun tertulis agar orang lain memahami alasan, aturan, atau cara kerja sesuatu (わかりやすく説明する = menjelaskan agar mudah dipahami).',
      'Refers to a spoken or written explanation of reasons, rules, or how something works (e.g., わかりやすく説明する = to explain clearly).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'わかりやすく説明[せつめい]する', translation: ['menjelaskan dengan mudah dipahami', 'to explain clearly'] },
        { ja: '取扱[とりあつか]い説明[せつめい]書[しょ]', translation: ['buku panduan pemakaian', 'instruction manual'] },
      ],
      kanjiLinks: [
        { character: '説', meaning: ['menerangkan; teori', 'explain; theory'] },
        { character: '明', meaning: ['terang; jelas', 'bright; clear'] },
      ],
    },
    examples: [
      {
        context: ['Presentasi produk', 'Product briefing'],
        ja: '店員[てんいん]さんがカメラの機能[きのう]を丁寧[ていねい]に説明[せつめい]してくれました。',
        translation: ['Staf toko menjelaskan fitur kamera dengan sopan dan teliti kepada saya.', 'The shop clerk patiently explained the camera’s features to me.'],
      },
      {
        context: ['Di kelas', 'In class'],
        ja: '今[いま]の説明[せつめい]でわからないところがあれば、手[て]を上[あ]げてください。',
        translation: ['Kalau ada bagian dari penjelasan barusan yang belum jelas, silakan angkat tangan.', 'If anything in that explanation was unclear, please raise your hand.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 説明[せつめい].', 'Choose the correct reading for 説明[せつめい].'],
        '説明[せつめい]',
        [
          ['せつめい', 'せつめい'],
          ['ぜつめい', 'ぜつめい'],
          ['せつみょう', 'せつみょう'],
          ['せつめ', 'せつめ'],
        ],
        0,
        [
          ['Benar! 説明 dibaca せつめい.', 'Correct! 説明 is read せつめい.'],
          ['説 tidak bersuara (せつ).', '説 is unvoiced (せつ).'],
          ['明 dibaca めい di kata ini.', '明 is read めい here.'],
          ['Jangan hilangkan い di akhir めい.', 'Do not drop the い at the end of めい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menerangkan rute menuju rumah Anda kepada tamu yang datang pertama kali. Lengkapi kalimatnya.', 'You explain the route to your house to a first-time visitor. Complete the sentence.'],
        '道順[みちじゅん]が少[すこ]し複雑[ふくざつ]なので、地図[ちず]を書[か]いて（　）しました。',
        [
          ['説明[せつめい]', '説明[せつめい]'],
          ['暗記[あんき]', '暗記[あんき]'],
          ['解答[かいとう]', '解答[かいとう]'],
          ['予習[よしゅう]', '予習[よしゅう]'],
        ],
        0,
        [
          ['Tepat! 地図を書いて説明する berarti menjelaskan sambil menggambar peta.', 'Right! 地図を書いて説明する means explaining by drawing a map.'],
          ['暗記 berarti menghafal.', '暗記 means memorizing.'],
          ['解答 berarti menjawab soal ujian.', '解答 means answering a test question.'],
          ['予習 berarti belajar sebelum kelas.', '予習 means previewing a lesson.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V082',
    meaning: ['pemahaman; memahami', 'understanding; to understand'],
    usage: [
      'Menyatakan pemahaman yang mendalam dan logis terhadap konsep, aturan, atau perasaan orang lain. Sedikit lebih formal daripada わかる dan bisa dipakai sebagai kata benda maupun verba する.',
      'Conveys logical or deep comprehension of a concept, rule, or another person’s perspective. Slightly more formal than わかる and functions as both a noun and a する verb.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '内容[ないよう]を理解[りかい]する', translation: ['memahami isinya', 'to understand the content'] },
        { ja: '理解[りかい]を深[ふか]める', translation: ['memperdalam pemahaman', 'to deepen understanding'] },
      ],
      nuance: [
        {
          compareTerm: 'わかる',
          compareReading: 'わかる',
          diff: [
            'わかる dipakai luas sehari-hari (“paham / tahu”), sedangkan 理解[りかい]する lebih menekankan pemahaman konsep secara mendalam atau dipakai dalam konteks akademis/formal.',
            'わかる is broad everyday “understand/know,” while 理解[りかい]する stresses thorough conceptual comprehension or formal/academic tone.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '理', meaning: ['nalar; prinsip', 'reason; logic'] },
        { character: '解', meaning: ['mengurai; memecahkan', 'untangle; solve'] },
      ],
    },
    examples: [
      {
        context: ['Membaca artikel', 'Reading an article'],
        ja: '専門[せんもん]用語[ようご]が多[おお]くて、一回[いっかい]読[よ]んだだけでは理解[りかい]できませんでした。',
        translation: ['Karena banyak istilah teknis, saya tidak bisa memahaminya hanya dengan sekali baca.', 'There were so many technical terms that I could not understand it in a single read.'],
      },
      {
        context: ['Pertukaran budaya', 'Cultural exchange'],
        ja: 'お互[たが]いの文化[ぶんか]に対[たい]する理解[りかい]を深[ふか]めたいです。',
        translation: ['Saya ingin memperdalam pemahaman terhadap budaya satu sama lain.', 'I want to deepen our understanding of each other’s cultures.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 理解[りかい].', 'Choose the correct reading for 理解[りかい].'],
        '理解[りかい]',
        [
          ['りかい', 'りかい'],
          ['りげ', 'りげ'],
          ['りゅうかい', 'りゅうかい'],
          ['りがい', 'りがい'],
        ],
        0,
        [
          ['Benar! 理解 dibaca りかい.', 'Correct! 理解 is read りかい.'],
          ['解 di kata ini dibaca かい.', '解 is read かい here.'],
          ['理 dibaca pendek り.', '理 is read short り.'],
          ['りがい adalah 利害 (untung-rugi), bukan 理解.', 'りがい is 利害 (interests/pros & cons), not 理解.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah melihat contoh konkret, Anda akhirnya benar-benar paham maksud aturan itu. Lengkapi kalimatnya.', 'After seeing a concrete example, you finally grasp the point of the rule. Complete the sentence.'],
        '具体例[ぐたいれい]を聞[き]いて、ようやくその文法[ぶんぽう]の意味[いみ]を（　）できました。',
        [
          ['理解[りかい]', '理解[りかい]'],
          ['説明[せつめい]', '説明[せつめい]'],
          ['演習[えんしゅう]', '演習[えんしゅう]'],
          ['暗記[あんき]', '暗記[あんき]'],
        ],
        0,
        [
          ['Tepat! 意味を理解できる berarti dapat memahami maknanya.', 'Right! 意味を理解できる means being able to understand the meaning.'],
          ['説明 berarti menjelaskan.', '説明 means explaining.'],
          ['演習 berarti latihan soal.', '演習 means drill.'],
          ['暗記 berarti menghafal di luar kepala.', '暗記 means rote memorization.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V083',
    meaning: ['pertanyaan; keraguan', 'question; doubt'],
    usage: [
      'Menyatakan rasa ragu atau tanda tanya dalam pikiran tentang sesuatu yang belum terasa masuk akal atau belum jelas (疑問に思う = merasa heran/ragu, 疑問を解決する = menjawab rasa penasaran).',
      'Expresses a doubt or question that arises in one’s mind about something unclear or puzzling (疑問に思う = to wonder/doubt, 疑問を解決する = to clear up a question).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '疑問[ぎもん]に思[おも]う', translation: ['merasa ragu / bertanya-tanya', 'to wonder / have doubts about'] },
        { ja: '疑問[ぎもん]を解決[かいけつ]する', translation: ['menjawab keraguan/tanda tanya', 'to resolve a question/doubt'] },
      ],
      nuance: [
        {
          compareTerm: '質問[しつもん]',
          compareReading: 'しつもん',
          diff: [
            '質問[しつもん] adalah pertanyaan yang Anda ajukan langsung kepada seseorang; 疑問[ぎもん] adalah rasa ragu atau tanda tanya yang muncul di dalam benak.',
            '質問[しつもん] is a question you ask someone out loud; 疑問[ぎもん] is an internal doubt or puzzling question.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '疑', meaning: ['ragu; curiga', 'doubt'] },
        { character: '問', meaning: ['bertanya', 'ask; question'] },
      ],
    },
    examples: [
      {
        context: ['Belajar mandiri', 'Self-study'],
        ja: '勉強[べんきょう]していて疑問[ぎもん]に思[おも]ったことは、ノートにメモしています。',
        translation: ['Hal-hal yang membuat saya bertanya-tanya saat belajar selalu saya catat di buku.', 'Whenever a question comes up while studying, I jot it down in my notebook.'],
      },
      {
        context: ['Diskusi kelas', 'Class discussion'],
        ja: '先生[せんせい]の丁寧[ていねい]な説明[せつめい]のおかげで、ずっとあった疑問[ぎもん]がすっきり解[と]けました。',
        translation: ['Berkat penjelasan guru yang teliti, keraguan yang lama mengganjal akhirnya terjawab tuntas.', 'Thanks to the teacher’s clear explanation, a question I had long wondered about was completely resolved.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 疑問[ぎもん].', 'Choose the correct reading for 疑問[ぎもん].'],
        '疑問[ぎもん]',
        [
          ['ぎもん', 'ぎもん'],
          ['きもん', 'きもん'],
          ['ぎとい', 'ぎとい'],
          ['うたもん', 'うたもん'],
        ],
        0,
        [
          ['Benar! 疑問 dibaca ぎもん.', 'Correct! 疑問 is read ぎもん.'],
          ['疑 dibaca bersuara ぎ.', '疑 is voiced: ぎ.'],
          ['問 di kata majemuk ini dibaca もん.', '問 is read もん in this compound.'],
          ['うたがう adalah bacaan kun, bukan untuk kata majemuk ini.', 'うたがう is the kun reading, not used in this compound.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyimpan rasa tanda tanya dalam hati tentang mengapa aturan itu berbeda. Lengkapi kalimatnya.', 'You harbor a lingering doubt about why that rule differs. Complete the sentence.'],
        'なぜこの漢字[かんじ]だけ読[よ]み方[かた]が違[ちが]うのか、ずっと（　）に思[おも]っていました。',
        [
          ['疑問[ぎもん]', '疑問[ぎもん]'],
          ['能力[のうりょく]', '能力[のうりょく]'],
          ['方法[ほうほう]', '方法[ほうほう]'],
          ['復習[ふくしゅう]', '復習[ふくしゅう]'],
        ],
        0,
        [
          ['Tepat! 疑問に思う adalah kolokasi alami untuk “merasa bertanya-tanya / ragu”.', 'Right! 疑問に思う is the natural collocation for “to wonder/doubt.”'],
          ['能力 berarti kemampuan.', '能力 means ability.'],
          ['方法 berarti metode.', '方法 means method.'],
          ['復習 berarti ulasan.', '復習 means review.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V084',
    meaning: ['menjawab soal (ujian/kuis)', 'to answer (a test question)'],
    usage: [
      'Khusus digunakan untuk menjawab soal ujian, tes, kuis, atau lembar jawaban (解答用紙 = lembar jawaban). Berbeda dengan 回答 yang dipakai untuk menjawab kuesioner, surat, atau pertanyaan resmi.',
      'Specifically used for answering exam, test, or quiz questions (解答用紙 = answer sheet). Distinct from 回答, which is for surveys, inquiries, or official replies.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'formal',
      collocations: [
        { ja: '問題[もんだい]に解答[かいとう]する', translation: ['menjawab soal ujian', 'to answer a test question'] },
        { ja: '解答[かいとう]用紙[ようし]', translation: ['lembar jawaban ujian', 'exam answer sheet'] },
      ],
      nuance: [
        {
          compareTerm: '回答[かいとう]',
          compareReading: 'かいとう',
          diff: [
            '解答[かいとう] khusus untuk soal yang memiliki kunci jawaban (ujian, matematika); 回答[かいとう] untuk membalas pertanyaan, survei, atau permintaan.',
            '解答[かいとう] is for problems with a right/wrong key (exams, math); 回答[かいとう] is for replying to surveys, letters, or inquiries.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '解', meaning: ['memecahkan soal', 'solve'] },
        { character: '答', meaning: ['jawaban', 'answer'] },
      ],
    },
    examples: [
      {
        context: ['Pengawas ujian', 'Exam proctor'],
        ja: '制限[せいげん]時間[じかん]は六十分[ろくじゅっぷん]です。全[すべ]ての問題[もんだい]に解答[かいとう]してください。',
        translation: ['Batas waktunya enam puluh menit. Silakan jawab semua soal.', 'The time limit is sixty minutes. Please answer every question.'],
      },
      {
        context: ['Mengecek jawaban', 'Checking answers'],
        ja: '鉛筆[えんぴつ]で解答[かいとう]用紙[ようし]の番号[ばんごう]を黒[くろ]く塗[ぬ]ります。',
        translation: ['Hitamkan nomor pada lembar jawaban dengan pensil.', 'Fill in the numbers on the answer sheet in pencil.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 解答[かいとう]する.', 'Choose the right meaning for 解答[かいとう]する.'],
        '解答[かいとう]する',
        [
          ['menjawab soal ujian/tes', 'to answer a test question'],
          ['menghafal kosakata', 'to memorize vocabulary'],
          ['memeriksa peralatan', 'to inspect equipment'],
          ['menjelaskan teori', 'to explain a theory'],
        ],
        0,
        [
          ['Benar! 解答する berarti menjawab soal yang membutuhkan pemecahan/kunci jawaban.', 'Correct! 解答する means answering a test or quiz problem.'],
          ['Menghafal adalah 暗記する.', 'To memorize is 暗記する.'],
          ['Memeriksa adalah 確かめる atau 点検する.', 'To inspect is 確かめる or 点検する.'],
          ['Menjelaskan adalah 説明する.', 'To explain is 説明する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Instruksi ujian meminta peserta memilih satu dari empat pilihan. Lengkapi kalimatnya.', 'Exam instructions tell test-takers to select one of four choices. Complete the sentence.'],
        '四[よっ]つの選択肢[せんたくし]から正[ただ]しいものを一[ひと]つ選[えら]んで（　）ください。',
        [
          ['解答[かいとう]して', '解答[かいとう]して'],
          ['予習[よしゅう]して', '予習[よしゅう]して'],
          ['暗記[あんき]して', '暗記[あんき]して'],
          ['説明[せつめい]して', '説明[せつめい]して'],
        ],
        0,
        [
          ['Tepat! 選んで解答する berarti memilih jawaban lalu mengisikannya pada soal ujian.', 'Right! 選んで解答する means selecting and submitting an exam answer.'],
          ['予習して berarti belajar sebelum kelas.', '予習して means previewing before class.'],
          ['暗記して berarti menghafal.', '暗記して means memorizing.'],
          ['説明して berarti menjelaskan.', '説明して means explaining.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V085',
    meaning: ['menghafal (di luar kepala)', 'to memorize; to learn by heart'],
    usage: [
      'Menyatakan upaya menghafal kata, rumus, tanggal sejarah, atau naskah secara persis di luar kepala. Lebih spesifik daripada 覚える (yang juga bisa berarti “mempelajari keterampilan”).',
      'Refers specifically to committing words, formulas, dates, or lines to memory by heart—narrower than 覚える, which also covers learning practical skills.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '単語[たんご]を暗記[あんき]する', translation: ['menghafal kosakata', 'to memorize vocabulary'] },
        { ja: '丸暗記[まるあんき]する', translation: ['menghafal mentah-mentah tanpa paham', 'to memorize purely by rote'] },
      ],
      nuance: [
        {
          compareTerm: '覚[おぼ]える',
          compareReading: 'おぼえる',
          diff: [
            '覚[おぼ]える dipakai luas (belajar naik sepeda, mengingat nama), sedangkan 暗記[あんき]する khusus menghafal teks/data/kosakata di luar kepala.',
            '覚[おぼ]える is broad (learning skills, remembering names), while 暗記[あんき]する specifically means memorizing facts, words, or passages by heart.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '暗', meaning: ['gelap; di luar kepala', 'dark; by heart'] },
        { character: '記', meaning: ['mencatat; ingatan', 'record; memory'] },
      ],
    },
    examples: [
      {
        context: ['Belajar kosakata', 'Studying vocabulary'],
        ja: '単語[たんご]をただ暗記[あんき]するより、例文[れいぶん]と一緒[いっしょ]に覚[おぼ]えるほうが忘[わす]れにくいです。',
        translation: ['Daripada sekadar menghafal kata mentah-mentah, mempelajarinya bersama contoh kalimat lebih sulit terlupa.', 'Rather than just memorizing words by rote, learning them with example sentences makes them harder to forget.'],
      },
      {
        context: ['Latihan pidato', 'Speech practice'],
        ja: 'スピーチの原稿[げんこう]を全部[ぜんぶ]暗記[あんき]して発表[はっぴょう]しました。',
        translation: ['Saya menghafal seluruh naskah pidato di luar kepala lalu menyampaikannya.', 'I memorized the entire speech script by heart and delivered it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 暗記[あんき]する.', 'Choose the correct reading for 暗記[あんき]する.'],
        '暗記[あんき]する',
        [
          ['あんきする', 'あんきする'],
          ['くらきする', 'くらきする'],
          ['あんぎする', 'あんぎする'],
          ['あきする', 'あきする'],
        ],
        0,
        [
          ['Benar! 暗記する dibaca あんきする.', 'Correct! 暗記する is read あんきする.'],
          ['暗 memakai bacaan on あん di kata ini.', '暗 uses the on reading あん here.'],
          ['記 dibaca tidak bersuara き.', '記 is unvoiced: き.'],
          ['Jangan hilangkan ん (あんき).', 'Do not drop the ん in あんき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menghafal rumus matematika penting untuk ujian besok. Lengkapi kalimatnya.', 'You memorize key math formulas by heart for tomorrow’s test. Complete the sentence.'],
        'テストに出[で]る大切[たいせつ]な公式[こうしき]を十[じゅう]個[こ]（　）つもりです。',
        [
          ['暗記[あんき]する', '暗記[あんき]する'],
          ['解答[かいとう]する', '解答[かいとう]する'],
          ['説明[せつめい]する', '説明[せつめい]する'],
          ['間違[まちが]える', '間違[まちが]える'],
        ],
        0,
        [
          ['Tepat! 公式を暗記する berarti menghafal rumus di luar kepala.', 'Right! 公式を暗記する means memorizing formulas by heart.'],
          ['解答する berarti menjawab soal.', '解答する means answering a question.'],
          ['説明する berarti menjelaskan.', '説明する means explaining.'],
          ['間違える berarti membuat kesalahan.', '間違える means making a mistake.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V086',
    meaning: ['teringat kembali; mengingat kembali', 'to remember; to recall'],
    usage: [
      'Verba majemuk Golongan 1 (思う + 出す) untuk menarik kembali ingatan yang sempat terlupa atau kenangan masa lalu. Berbeda dengan 覚える (memasukkan hal baru ke ingatan).',
      'Group 1 compound verb (思う + 出す) meaning to pull a forgotten fact or past memory back into mind. Distinct from 覚える (storing something new in memory).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '名前[なまえ]を思[おも]い出[だ]す', translation: ['teringat kembali nama seseorang', 'to recall someone’s name'] },
        { ja: '昔[むかし]のことを思[おも]い出[だ]す', translation: ['mengenang masa lalu', 'to reminisce about the past'] },
      ],
      trap: {
        wrong: ['あの人[ひと]の名前[なまえ]が覚[おぼ]えられません (saat lupa sementara)', 'あの人[ひと]の名前[なまえ]が覚[おぼ]えられません (when you temporarily blanked on it)'],
        right: ['あの人[ひと]の名前[なまえ]が思[おも]い出[だ]せません', 'あの人[ひと]の名前[なまえ]が思[おも]い出[だ]せません'],
        note: [
          'Jika sesuatu pernah Anda tahu lalu lupa sesaat, gunakan 思[おも]い出[だ]す (“recall”), bukan 覚[おぼ]える (“memorize/retain”).',
          'When you already knew something and blanked on it, use 思[おも]い出[だ]す (“recall”), not 覚[おぼ]える (“memorize”).',
        ],
      },
      kanjiLinks: [
        { character: '思', meaning: ['berpikir; merasa', 'think'] },
        { character: '出', meaning: ['mengeluarkan', 'bring out'] },
      ],
    },
    examples: [
      {
        context: ['Melihat foto lama', 'Looking at old photos'],
        ja: 'この写真[しゃしん]を見[み]ると、高校[こうこう]時代[じだい]の部活[ぶかつ]を思[おも]い出[だ]します。',
        translation: ['Melihat foto ini membuat saya teringat kegiatan ekskul saat SMA.', 'Looking at this photo reminds me of my high school club activities.'],
      },
      {
        context: ['Lupa kata sandi', 'Forgetting a password'],
        ja: 'パスワードがどうしても思[おも]い出[だ]せなくて困[こま]っています。',
        translation: ['Saya bingung karena bagaimanapun juga tidak bisa mengingat kata sandinya.', 'I am in trouble because I just cannot recall my password.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Anda mendengar sebuah lagu lalu teringat kenangan perjalanan tahun lalu. Pilih verba yang paling tepat.', 'Hearing a song brings back memories of last year’s trip. Choose the right verb.'],
        'この曲[きょく]を聴[き]くと、去年[きょねん]の旅行[りょこう]のことを（　）。',
        [
          ['思[おも]い出[だ]します', '思[おも]い出[だ]します'],
          ['暗記[あんき]します', '暗記[あんき]します'],
          ['試[ため]します', '試[ため]します'],
          ['確[たし]かめます', '確[たし]かめます'],
        ],
        0,
        [
          ['Tepat! 思い出す berarti teringat kembali akan suatu kenangan.', 'Right! 思い出す means recalling a memory.'],
          ['暗記します berarti menghafal.', '暗記します means memorizing.'],
          ['試します berarti mencoba/menguji.', '試します means trying out.'],
          ['確かめます berarti memastikan.', '確かめます means confirming.'],
        ],
        { skill: 'context' },
      ),
      bilingualQ(
        ['Pilih bentuk potensial negatif (“tidak bisa teringat”) dari 思[おも]い出[だ]す.', 'Choose the negative potential (“cannot recall”) of 思[おも]い出[だ]す.'],
        '思[おも]い出[だ]す',
        [
          ['思[おも]い出[だ]せない', '思[おも]い出[だ]せない'],
          ['思[おも]い出[だ]さない', '思[おも]い出[だ]さない'],
          ['思[おも]い出[だ]されない', '思[おも]い出[だ]されない'],
          ['思[おも]い出[だ]しない', '思[おも]い出[だ]しない'],
        ],
        0,
        [
          ['Benar! Potensial 出す adalah 出せる → negatif 思い出せない.', 'Correct! The potential of 出す is 出せる → negative 思い出せない.'],
          ['思い出さない adalah negatif biasa (“tidak mengingat”).', '思い出さない is plain negative (“do not recall”).'],
          ['Itu bentuk pasif, bukan potensial.', 'That is passive, not potential.'],
          ['Konjugasi ini tidak tepat.', 'This conjugation is invalid.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V087',
    meaning: ['kelupaan; terlupakan (formal)', 'forgetting; oblivion (formal)'],
    usage: [
      'Istilah formal atau akademis untuk “lupa/melupakan” (sering muncul pada konsep psikologi belajar seperti 忘却曲線 = kurva lupa, atau gaya bahasa sastra). Dalam percakapan harian gunakan 忘れる.',
      'Formal or academic noun for forgetting (famous in learning science as 忘却曲線 = forgetting curve, or literary writing). In everyday speech, use 忘れる.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '忘却[ぼうきゃく]曲線[きょくせん]', translation: ['kurva kelupaan (Ebbinghaus)', 'forgetting curve'] },
        { ja: '忘却[ぼうきゃく]を防[ふせ]ぐ', translation: ['mencegah kelupaan', 'to prevent forgetting'] },
      ],
      nuance: [
        {
          compareTerm: '忘[わす]れる',
          compareReading: 'わすれる',
          diff: [
            '忘[わす]れる dipakai sehari-hari (“lupa bawa payung”), sedangkan 忘却[ぼうきゃく] adalah istilah tertulis/ilmiah tentang hilangnya memori.',
            '忘[わす]れる is everyday “to forget” (forgetting an umbrella), while 忘却[ぼうきゃく] is a formal/scientific term for memory decay or oblivion.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '忘', meaning: ['lupa', 'forget'] },
        { character: '却', meaning: ['menyingkirkan; mundur', 'discard; back'] },
      ],
    },
    examples: [
      {
        context: ['Ilmu cara belajar', 'Learning science'],
        ja: '復習[ふくしゅう]のタイミングを工夫[くふう]すれば、単語[たんご]の忘却[ぼうきゃく]を大[おお]きく防[ふせ]げます。',
        translation: ['Jika mengatur waktu ulasan dengan baik, kelupaan kosakata bisa dicegah secara signifikan.', 'By timing your reviews well, you can greatly prevent forgetting vocabulary.'],
      },
      {
        context: ['Esai psikologi', 'Psychology essay'],
        ja: '人[ひと]の記憶[きおく]は、一日[いちにち]たつだけで忘却[ぼうきゃく]が進[すす]むと言[い]われています。',
        translation: ['Dikatakan bahwa daya ingat manusia mulai mengalami kelupaan hanya dalam satu hari.', 'It is said that forgetting in human memory progresses significantly after just one day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 忘却[ぼうきゃく].', 'Choose the correct reading for 忘却[ぼうきゃく].'],
        '忘却[ぼうきゃく]',
        [
          ['ぼうきゃく', 'ぼうきゃく'],
          ['わすきゃく', 'わすきゃく'],
          ['もうきゃく', 'もうきゃく'],
          ['ぼうかく', 'ぼうかく'],
        ],
        0,
        [
          ['Benar! 忘却 dibaca ぼうきゃく.', 'Correct! 忘却 is read ぼうきゃく.'],
          ['忘 memakai bacaan on ぼう di kata majemuk ini.', '忘 uses the on reading ぼう in this compound.'],
          ['忘 dibaca ぼう, bukan もう.', '忘 is read ぼう, not もう.'],
          ['却 dibaca きゃく, bukan かく.', '却 is read きゃく, not かく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Artikel edukasi membahas cara mencegah hilangnya hafalan sebelum ujian. Lengkapi kalimatnya.', 'An educational article discusses preventing memory loss before exams. Complete the sentence.'],
        '学習[がくしゅう]した知識[ちしき]の（　）を防[ふせ]ぐには、間隔[かんかく]をあけて復習[ふくしゅう]するのが効果的[こうかてき]です。',
        [
          ['忘却[ぼうきゃく]', '忘却[ぼうきゃく]'],
          ['熟練[じゅくれん]', '熟練[じゅくれん]'],
          ['説明[せつめい]', '説明[せつめい]'],
          ['能力[のうりょく]', '能力[のうりょく]'],
        ],
        0,
        [
          ['Tepat! 忘却を防ぐ berarti mencegah kelupaan dalam konteks akademis.', 'Right! 忘却を防ぐ means preventing forgetting in an academic context.'],
          ['熟練 berarti kemahiran.', '熟練 means proficiency.'],
          ['説明 berarti penjelasan.', '説明 means explanation.'],
          ['能力 berarti kemampuan.', '能力 means ability.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V088',
    meaning: ['melakukan kesalahan; salah (memilih/menulis)', 'to make a mistake; to get wrong'],
    usage: [
      'Verba transitif Golongan 2 (一段) ketika seseorang keliru melakukan sesuatu—salah jalan, salah nomor, salah jawaban, atau salah mengambil barang orang lain (道を間違える, 答えを間違える).',
      'Transitive Group 2 (Ichidan) verb used when someone gets something wrong—a road, phone number, answer, or taking the wrong item (道を間違える, 答えを間違える).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '道[みち]を間違[まちが]える', translation: ['salah jalan', 'to take the wrong road'] },
        { ja: '答[こた]えを間違[まちが]える', translation: ['salah menjawab', 'to get an answer wrong'] },
      ],
      kanjiLinks: [
        { character: '間', meaning: ['jarak; sela', 'interval'] },
        { character: '違', meaning: ['berbeda; keliru', 'differ; wrong'] },
      ],
    },
    examples: [
      {
        context: ['Naik kereta', 'Taking the train'],
        ja: '急[いそ]いでいたので、乗[の]る電車[でんしゃ]を間違[まちが]えてしまいました。',
        translation: ['Karena terburu-buru, saya tidak sengaja salah naik kereta.', 'Because I was in a rush, I accidentally got on the wrong train.'],
      },
      {
        context: ['Salah panggil', 'Mistaken identity'],
        ja: 'すみません、人[ひと]を間違[まちが]えました。',
        translation: ['Maaf, saya salah orang.', 'Excuse me, I mistook you for someone else.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk -て yang tepat dari 間違[まちが]える.', 'Choose the correct te-form of 間違[まちが]える.'],
        '間違[まちが]える',
        [
          ['間違[まちが]えて', '間違[まちが]えて'],
          ['間違[まちが]って', '間違[まちが]って'],
          ['間違[まちが]いて', '間違[まちが]いて'],
          ['間違[まちが]えって', '間違[まちが]えって'],
        ],
        0,
        [
          ['Benar! 間違える adalah Golongan 2 (一段), jadi bentuk -て adalah 間違えて.', 'Correct! 間違える is an Ichidan verb, so its te-form is 間違えて.'],
          ['間違って berasal dari verba Golongan 1 間違[まちが]う.', '間違って comes from the Group 1 verb 間違[まちが]う.'],
          ['Vokal batangnya え, bukan い.', 'The stem vowel is え, not い.'],
          ['Golongan 2 tidak menambah っ.', 'Group 2 verbs do not add っ.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anda salah menekan angka saat menelepon. Lengkapi kalimatnya.', 'You dialed the wrong phone number. Complete the sentence.'],
        'すみません、電話[でんわ]番号[ばんごう]を（　）しまったようです。',
        [
          ['間違[まちが]えて', '間違[まちが]えて'],
          ['確[たし]かめて', '確[たし]かめて'],
          ['調[しら]べて', '調[しら]べて'],
          ['試[ため]して', '試[ため]して'],
        ],
        0,
        [
          ['Tepat! 電話番号を間違える berarti salah nomor telepon.', 'Right! 電話番号を間違える means getting the phone number wrong.'],
          ['確かめて berarti memastikan.', '確かめて means confirming.'],
          ['調べて berarti mencari tahu.', '調べて means looking up.'],
          ['試して berarti mencoba.', '試して means trying out.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V089',
    meaning: ['kesalahan; kekeliruan', 'mistake; error'],
    usage: [
      'Kata benda yang berasal dari 間違える/間違う. Meskipun berakhiran い, kata ini adalah KATA BENDA—bukan kata sifat-い! Juga sering muncul dalam frasa 間違いない (sudah pasti tidak salah lagi).',
      'Noun derived from 間違える/間違う. Despite ending in い, it is a NOUN—never an i-adjective! Also appears in 間違いない (no doubt about it / definitely).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '間違[まちが]いを見[み]つける', translation: ['menemukan kesalahan', 'to spot a mistake'] },
        { ja: '間違[まちが]いない', translation: ['sudah pasti / tidak salah lagi', 'undoubtedly / no mistake'] },
      ],
      trap: {
        wrong: ['間違[まちが]くない (dianggap kata sifat-い)', '間違[まちが]くない (treating it as an i-adjective)'],
        right: ['間違[まちが]いではない / 間違[まちが]いがない', '間違[まちが]いではない / 間違[まちが]いがない'],
        note: [
          '間違[まちが]い adalah kata benda, bukan kata sifat-い, jadi jangan pernah dikonjugasikan menjadi 間違くない.',
          '間違[まちが]い is a noun, not an i-adjective, so never conjugate it as 間違くない.',
        ],
      },
      kanjiLinks: [
        { character: '間', meaning: ['jarak; sela', 'interval'] },
        { character: '違', meaning: ['berbeda; keliru', 'differ; wrong'] },
      ],
    },
    examples: [
      {
        context: ['Memeriksa dokumen', 'Proofreading a document'],
        ja: '提出[ていしゅつ]する前[まえ]に、漢字[かんじ]の間違[まちが]いがないかチェックしました。',
        translation: ['Sebelum dikumpulkan, saya memeriksa apakah ada kesalahan kanji.', 'Before turning it in, I checked for any kanji mistakes.'],
      },
      {
        context: ['Di kasir', 'At the register'],
        ja: 'お釣[つ]りに間違[まちが]いがないか、その場[ば]で確[たし]かめてください。',
        translation: ['Silakan periksa langsung di tempat apakah uang kembaliannya tidak ada kekeliruan.', 'Please check right away that there is no mistake in your change.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Manakah penggunaan tata bahasa yang BENAR untuk 間違[まちが]い?', 'Which grammatical usage of 間違[まちが]い is CORRECT?'],
        '間違[まちが]い',
        [
          ['計算[けいさん]に間違[まちが]いがありません。', '計算[けいさん]に間違[まちが]いがありません。'],
          ['計算[けいさん]は間違[まちが]くないです。', '計算[けいさん]は間違[まちが]くないです。'],
          ['間違[まちが]い答[こた]えを直[なお]した。', '間違[まちが]い答[こた]えを直[なお]した。'],
          ['間違[まちが]く書[か]いてしまった。', '間違[まちが]く書[か]いてしまった。'],
        ],
        0,
        [
          ['Benar! 間違い adalah kata benda, sehingga dipakai bersama partikel が/の/ではない.', 'Correct! 間違い is a noun, so it takes particles like が/の/ではない.'],
          ['間違い bukan kata sifat-い; jangan bentuk ～くない.', '間違い is not an i-adjective; never form ～くない.'],
          ['Untuk menerangkan kata benda, gunakan 間違った答え atau 間違いの答え.', 'To modify a noun, use 間違った答え or 間違いの答え.'],
          ['間違い tidak memiliki bentuk keterangan ～く.', '間違い does not take an adverbial ～く form.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Guru menandai dua kekeliruan kecil pada karangan Anda. Lengkapi kalimatnya.', 'Your teacher points out two small errors in your essay. Complete the sentence.'],
        '作文[さくぶん]の中[なか]で、助詞[じょし]の（　）を二[ふた]つ直[なお]してもらいました。',
        [
          ['間違[まちが]い', '間違[まちが]い'],
          ['正[ただ]しい', '正[ただ]しい'],
          ['詳[くわ]しい', '詳[くわ]しい'],
          ['可能[かのう]', '可能[かのう]'],
        ],
        0,
        [
          ['Tepat! 助詞の間違い berarti kesalahan partikel.', 'Right! 助詞の間違い means particle mistakes.'],
          ['正しい adalah kata sifat-い (benar).', '正しい is an i-adjective (correct).'],
          ['詳しい adalah kata sifat-い (rinci/paham mendalam).', '詳しい is an i-adjective (detailed/knowledgeable).'],
          ['可能 adalah kata sifat-な (mungkin).', '可能 is a na-adjective (possible).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V090',
    meaning: ['benar; tepat', 'correct; right; proper'],
    usage: [
      'Menyatakan ketepatan jawaban, aturan bahasa, postur tubuh, atau sikap moral (正しい答え = jawaban yang benar, 正しい姿勢 = postur yang benar).',
      'i-adjective expressing correctness in answers, language usage, posture, or conduct (正しい答え = correct answer, 正しい姿勢 = proper posture).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '正[ただ]しい答[こた]え', translation: ['jawaban yang benar', 'the right answer'] },
        { ja: '正[ただ]しい使[つか]い方[かた]', translation: ['cara pemakaian yang benar', 'proper usage'] },
      ],
      kanjiLinks: [{ character: '正', meaning: ['benar; tepat', 'correct; straight'] }],
    },
    examples: [
      {
        context: ['Belajar pelafalan', 'Pronunciation practice'],
        ja: '音声[おんせい]を何度[なんど]も聴[き]いて、正[ただ]しい発音[はつおん]を身[み]につけましょう。',
        translation: ['Ayo dengarkan audionya berkali-kali agar menguasai pelafalan yang benar.', 'Let us listen to the audio repeatedly to master the correct pronunciation.'],
      },
      {
        context: ['Memeriksa informasi', 'Fact-checking'],
        ja: 'ネットの情報[じょうほう]が本当[ほんとう]に正[ただ]しいかどうか、自分[じぶん]で確[たし]かめます。',
        translation: ['Saya memastikan sendiri apakah informasi di internet itu benar-benar akurat.', 'I check for myself whether online information is actually accurate.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 正[ただ]しい.', 'Choose the correct reading for 正[ただ]しい.'],
        '正[ただ]しい',
        [
          ['ただしい', 'ただしい'],
          ['せいしい', 'せいしい'],
          ['まさしい', 'まさしい'],
          ['たかしい', 'たかしい'],
        ],
        0,
        [
          ['Benar! 正しい dibaca ただしい.', 'Correct! 正しい is read ただしい.'],
          ['せい adalah bacaan on pada 正解 atau 正月.', 'せい is the on reading in 正解 or 正月.'],
          ['Kata standar untuk “benar” adalah ただしい.', 'The standard word for “correct” is ただしい.'],
          ['たかしい bukan bacaan 正しい.', 'たかしい is not a reading of 正しい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Soal pilihan ganda meminta Anda melingkari kalimat yang tepat secara tata bahasa. Lengkapi kalimatnya.', 'A multiple-choice question asks you to circle the grammatically correct sentence. Complete the sentence.'],
        '次[つぎ]の文[ぶん]の中[なか]で、文法[ぶんぽう]が（　）ものに丸[まる]をつけてください。',
        [
          ['正[ただ]しい', '正[ただ]しい'],
          ['詳[くわ]しい', '詳[くわ]しい'],
          ['複雑[ふくざつ]な', '複雑[ふくざつ]な'],
          ['苦手[にがて]な', '苦手[にがて]な'],
        ],
        0,
        [
          ['Tepat! 文法が正しい berarti tata bahasanya benar.', 'Right! 文法が正しい means the grammar is correct.'],
          ['詳しい berarti rinci atau sangat paham.', '詳しい means detailed or well-informed.'],
          ['複雑な berarti rumit.', '複雑な means complicated.'],
          ['苦手な berarti lemah / kurang mahir.', '苦手な means weak at / not good at.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V091',
    meaning: ['rinci; sangat paham (tentang suatu bidang)', 'detailed; knowledgeable (about)'],
    usage: [
      'Memiliki dua pemakaian penting: (1) rinci/detail untuk penjelasan atau informasi (詳しい説明), dan (2) sangat memahami suatu topik pada orang (パソコンに詳しい = sangat paham soal komputer, pakai partikel に).',
      'Has two key uses: (1) detailed/thorough for information (詳しい説明), and (2) knowledgeable about a subject for a person (パソコンに詳しい = knows a lot about PCs; uses に).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '詳[くわ]しい説明[せつめい]', translation: ['penjelasan yang rinci', 'detailed explanation'] },
        { ja: '歴史[れきし]に詳[くわ]しい', translation: ['sangat paham tentang sejarah', 'knowledgeable about history'] },
      ],
      trap: {
        wrong: ['パソコンが詳[くわ]しい', 'パソコンが詳[くわ]しい'],
        right: ['パソコンに詳[くわ]しい', 'パソコンに詳[くわ]しい'],
        note: [
          'Bidang keahlian yang dikuasai seseorang ditandai dengan partikel に (～に詳しい), bukan が.',
          'The topic someone is knowledgeable about takes the particle に (～に詳しい), not が.',
        ],
      },
      kanjiLinks: [{ character: '詳', meaning: ['rinci; mendalam', 'detailed'] }],
    },
    examples: [
      {
        context: ['Bertanya pada teman', 'Asking a friend'],
        ja: '田中[たなか]さんはカメラに詳[くわ]しいので、買[か]う前[まえ]に相談[そうだん]してみます。',
        translation: ['Karena Tanaka-san sangat paham soal kamera, saya akan berkonsultasi dengannya sebelum membeli.', 'Tanaka-san knows a lot about cameras, so I will consult him before buying one.'],
      },
      {
        context: ['Melihat situs web', 'Checking a website'],
        ja: '詳[くわ]しいスケジュールは、ホームページに載[の]っています。',
        translation: ['Jadwal rincinya tercantum di situs web.', 'The detailed schedule is posted on the website.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 詳[くわ]しい.', 'Choose the correct reading for 詳[くわ]しい.'],
        '詳[くわ]しい',
        [
          ['くわしい', 'くわしい'],
          ['しょうしい', 'しょうしい'],
          ['くやしい', 'くやしい'],
          ['やさしい', 'やさしい'],
        ],
        0,
        [
          ['Benar! 詳しい dibaca くわしい.', 'Correct! 詳しい is read くわしい.'],
          ['しょう adalah bacaan on pada 詳細 (rincian).', 'しょう is the on reading in 詳細 (details).'],
          ['くやしい (悔しい) berarti kesal/menyesal.', 'くやしい (悔しい) means frustrating/regrettable.'],
          ['やさしい berarti ramah atau mudah.', 'やさしい means kind or easy.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda tahu banyak tentang tempat makan enak di Kyoto. Lengkapi kalimatnya.', 'Your friend knows tons about good restaurants in Kyoto. Complete the sentence.'],
        '姉[あね]は京都[きょうと]のおいしいお店[みせ]にとても（　）です。',
        [
          ['詳[くわ]しい', '詳[くわ]しい'],
          ['正[ただ]しい', '正[ただ]しい'],
          ['簡単[かんたん]', '簡単[かんたん]'],
          ['可能[かのう]', '可能[かのう]'],
        ],
        0,
        [
          ['Tepat! ～に詳しい berarti sangat tahu/paham soal bidang tersebut.', 'Right! ～に詳しい means being well-informed about a topic.'],
          ['正しい berarti benar.', '正しい means correct.'],
          ['簡単 berarti mudah.', '簡単 means simple/easy.'],
          ['可能 berarti mungkin.', '可能 means possible.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V092',
    meaning: ['sederhana; mudah', 'simple; easy'],
    usage: [
      'Menyatakan sesuatu sederhana strukturnya atau mudah dilakukan (簡単な料理 = masakan simpel, 簡単に作れる = bisa dibuat dengan mudah). Lawan katanya adalah 複雑 (rumit).',
      'na-adjective describing something straightforward in structure or easy to do (簡単な料理 = simple dish, 簡単に作れる = easily made). Antonym of 複雑 (complicated).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '簡単[かんたん]な質問[しつもん]', translation: ['pertanyaan sederhana', 'a simple question'] },
        { ja: '簡単[かんたん]にできる', translation: ['bisa dilakukan dengan mudah', 'can be done easily'] },
      ],
      kanjiLinks: [
        { character: '簡', meaning: ['ringkas; sederhana', 'simple; brief'] },
        { character: '単', meaning: ['tunggal; sederhana', 'single; simple'] },
      ],
    },
    examples: [
      {
        context: ['Resep masakan', 'Cooking recipe'],
        ja: '忙[いそが]しい朝[あさ]でも十分[じゅっぷん]で作[つく]れる簡単[かんたん]なレシピを教[おし]えてください。',
        translation: ['Tolong beri tahu resep sederhana yang bisa dibuat dalam sepuluh menit bahkan di pagi yang sibuk.', 'Please share a simple recipe that can be made in ten minutes even on busy mornings.'],
      },
      {
        context: ['Perkenalan singkat', 'Brief introduction'],
        ja: 'まず、私[わたし]の自己紹介[じこしょうかい]を簡単[かんたん]にさせていただきます。',
        translation: ['Pertama-tama, izinkan saya memperkenalkan diri secara singkat.', 'First, let me give a brief self-introduction.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk kata keterangan (“dengan mudah”) dari 簡単[かんたん].', 'Choose the adverbial form (“easily”) of 簡単[かんたん].'],
        '簡単[かんたん]',
        [
          ['簡単[かんたん]に', '簡単[かんたん]に'],
          ['簡単[かんたん]く', '簡単[かんたん]く'],
          ['簡単[かんたん]な', '簡単[かんたん]な'],
          ['簡単[かんたん]を', '簡単[かんたん]を'],
        ],
        0,
        [
          ['Benar! Kata sifat-な memakai に untuk menerangkan kata kerja → 簡単に.', 'Correct! na-adjectives take に before verbs → 簡単に.'],
          ['Akhiran ～く khusus kata sifat-い.', '～く is only for i-adjectives.'],
          ['簡単な dipakai untuk menerangkan kata benda.', '簡単な modifies nouns.'],
          ['Partikel を bukan penanda kata keterangan.', 'を does not form adverbs.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Aplikasi ini tampilannya ringkas sehingga siapa pun bisa langsung memakainya. Lengkapi kalimatnya.', 'This app is so straightforward anyone can use it right away. Complete the sentence.'],
        '操作[そうさ]がとても（　）ので、初[はじ]めての人[ひと]でも安心[あんしん]して使[つか]えます。',
        [
          ['簡単[かんたん]な', '簡単[かんたん]な'],
          ['複雑[ふくざつ]な', '複雑[ふくざつ]な'],
          ['苦手[にがて]な', '苦手[にがて]な'],
          ['不器用[ぶきよう]な', '不器用[ぶきよう]な'],
        ],
        0,
        [
          ['Tepat! 操作が簡単なので berarti karena pengoperasiannya mudah/sederhana.', 'Right! 操作が簡単なので means because operation is simple.'],
          ['複雑な berarti rumit.', '複雑な means complicated.'],
          ['苦手な berarti kurang mahir.', '苦手な means weak at.'],
          ['不器用な berarti tidak cekatan.', '不器用な means clumsy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V093',
    meaning: ['rumit; kompleks', 'complicated; complex'],
    usage: [
      'Menggambarkan struktur, aturan, rute, atau perasaan yang berbelit-belit dan tidak sederhana (複雑な手続き = prosedur yang rumit, 複雑な気持ち = perasaan campur aduk).',
      'na-adjective describing intricate, tangled structures, rules, routes, or mixed emotions (複雑な手続き = complex procedure, 複雑な気持ち = mixed feelings).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '複雑[ふくざつ]な手続[てつづ]き', translation: ['prosedur yang rumit', 'complicated procedure'] },
        { ja: '複雑[ふくざつ]な気持[きも]ち', translation: ['perasaan campur aduk', 'mixed feelings'] },
      ],
      kanjiLinks: [
        { character: '複', meaning: ['rangkap; ganda', 'duplicate; multiple'] },
        { character: '雑', meaning: ['bercampur; beragam', 'mixed; miscellaneous'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun besar', 'At a major train station'],
        ja: '新宿駅[しんじゅくえき]の乗[の]り換[か]えは複雑[ふくざつ]で、慣[な]れるまで少[すこ]し大変[たいへん]でした。',
        translation: ['Transit di Stasiun Shinjuku itu rumit, jadi agak merepotkan sebelum terbiasa.', 'Transferring at Shinjuku Station is complicated, so it was tough until I got used to it.'],
      },
      {
        context: ['Urusan administrasi', 'Paperwork'],
        ja: '税金[ぜいきん]の仕組[しく]みは複雑[ふくざつ]なので、専門[せんもん]の人[ひと]に聞[き]きました。',
        translation: ['Karena sistem pajak itu rumit, saya bertanya kepada ahlinya.', 'Because the tax system is complex, I asked a specialist.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 複雑[ふくざつ].', 'Choose the correct reading for 複雑[ふくざつ].'],
        '複雑[ふくざつ]',
        [
          ['ふくざつ', 'ふくざつ'],
          ['ふくさつ', 'ふくさつ'],
          ['ぶくざつ', 'ぶくざつ'],
          ['ふざつ', 'ふざつ'],
        ],
        0,
        [
          ['Benar! 複雑 dibaca ふくざつ.', 'Correct! 複雑 is read ふくざつ.'],
          ['雑 dibaca bersuara ざつ.', '雑 is voiced: ざつ.'],
          ['複 tidak bersuara (ふく).', '複 is unvoiced (ふく).'],
          ['Jangan hilangkan く (ふくざつ).', 'Do not drop く in ふくざつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Aturan permainan baru terlalu berbelit sehingga perlu waktu lama untuk paham. Lengkapi kalimatnya.', 'The new game’s rules are too intricate to pick up quickly. Complete the sentence.'],
        'このゲームのルールは少[すこ]し（　）ので、一度[いちど]練習[れんしゅう]してみましょう。',
        [
          ['複雑[ふくざつ]な', '複雑[ふくざつ]な'],
          ['簡単[かんたん]な', '簡単[かんたん]な'],
          ['得意[とくい]な', '得意[とくい]な'],
          ['可能[かのう]な', '可能[かのう]な'],
        ],
        0,
        [
          ['Tepat! ルールが複雑なので berarti karena aturannya rumit.', 'Right! ルールが複雑なので means because the rules are complicated.'],
          ['簡単な berarti sederhana.', '簡単な means simple.'],
          ['得意な berarti mahir.', '得意な means good at.'],
          ['可能な berarti memungkinkan.', '可能な means possible.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V094',
    meaning: ['kurang mahir; lemah di; tidak terlalu suka', 'not good at; weak in; not fond of'],
    usage: [
      'Kata sifat-な yang sangat halus untuk menyatakan bidang yang tidak dikuasai atau makanan/situasi yang kurang disukai (辛いものが苦手 = kurang kuat makan pedas). Selalu memakai partikel が. Lawan katanya adalah 得意.',
      'Tactful na-adjective for skills you are weak at or foods/situations you do not handle well (辛いものが苦手 = cannot handle spicy food). Takes が. Antonym of 得意.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]が苦手[にがて]だ', translation: ['lemah dalam kanji', 'weak at kanji'] },
        { ja: '辛[から]いものが苦手[にがて]だ', translation: ['kurang tahan makanan pedas', 'not good with spicy food'] },
      ],
      nuance: [
        {
          compareTerm: '下手[へた]・嫌[きら]い',
          compareReading: 'へた・きらい',
          diff: [
            '苦手[にがて] jauh lebih lembut dan sopan daripada 嫌[きら]い (benci) atau 下手[へた] (buruk/payah), sehingga aman dipakai saat menolak makanan atau membahas kelemahan diri.',
            '苦手[にがて] is much softer and more polite than 嫌[きら]い (hate) or 下手[へた] (bad at), making it ideal for politely declining food or admitting a weak spot.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '苦', meaning: ['pahit; berat', 'bitter; hard'] },
        { character: '手', meaning: ['tangan; bidang', 'hand; skill'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'すみません、生[なま]の魚[さかな]が少[すこ]し苦手[にがて]なので、焼[や]いた料理[りょうり]にします。',
        translation: ['Maaf, saya kurang bisa makan ikan mentah, jadi saya pilih hidangan panggang saja.', 'Excuse me, I am not very good with raw fish, so I will go with a grilled dish.'],
      },
      {
        context: ['Evaluasi belajar', 'Study reflection'],
        ja: '読解[どっかい]は大丈夫[だいじょうぶ]ですが、聴解[ちょうかい]がまだ苦手[にがて]です。',
        translation: ['Membaca saya cukup aman, tetapi menyimak masih menjadi kelemahan saya.', 'Reading comprehension is fine, but I am still weak at listening.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 苦手[にがて].', 'Choose the correct reading for 苦手[にがて].'],
        '苦手[にがて]',
        [
          ['にがて', 'にがて'],
          ['くしゅ', 'くしゅ'],
          ['くるて', 'くるて'],
          ['にがしゅ', 'にがしゅ'],
        ],
        0,
        [
          ['Benar! 苦手 dibaca にがて.', 'Correct! 苦手 is read にがて.'],
          ['Kata ini memakai bacaan kun にが・て.', 'This word uses kun readings にが・て.'],
          ['苦 di sini dibaca にが (seperti 苦い = pahit).', '苦 is read にが here (as in 苦い = bitter).'],
          ['手 dibaca て.', '手 is read て.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin bilang secara sopan bahwa Anda kurang terbiasa bangun pagi. Lengkapi kalimatnya.', 'You politely admit that you are not a morning person. Complete the sentence.'],
        '朝[あさ]早[はや]く起[お]きるのが（　）なので、目覚[めざ]まし時計[どけい]を二[ふた]つ使[つか]っています。',
        [
          ['苦手[にがて]', '苦手[にがて]'],
          ['得意[とくい]', '得意[とくい]'],
          ['簡単[かんたん]', '簡単[かんたん]'],
          ['可能[かのう]', '可能[かのう]'],
        ],
        0,
        [
          ['Tepat! 朝早く起きるのが苦手 berarti lemah/kesulitan bangun pagi.', 'Right! 朝早く起きるのが苦手 means being bad at waking up early.'],
          ['得意 berarti justru mahir/unggul.', '得意 means good at / strong in.'],
          ['簡単 berarti mudah.', '簡単 means simple.'],
          ['可能 berarti mungkin.', '可能 means possible.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V095',
    meaning: ['mahir; unggul di; bidang andalan', 'good at; strong in; one’s forte'],
    usage: [
      'Menyatakan bidang yang Anda kuasai dan menjadi kekuatan diri (料理が得意です = saya jago memasak). Berbeda dengan 上手, 得意 boleh dipakai untuk membicarakan diri sendiri secara wajar.',
      'na-adjective expressing a skill or subject that is your strong suit (料理が得意です = cooking is my forte). Unlike 上手, 得意 can be used naturally about yourself.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '料理[りょうり]が得意[とくい]だ', translation: ['pandai memasak', 'good at cooking'] },
        { ja: '得意[とくい]な科目[かもく]', translation: ['mata pelajaran andalan', 'one’s strongest subject'] },
      ],
      nuance: [
        {
          compareTerm: '上手[じょうず]',
          compareReading: 'じょうず',
          diff: [
            '上手[じょうず] biasanya untuk memuji orang lain (terdengar sombong jika untuk diri sendiri), sedangkan 得意[とくい] wajar dipakai untuk menyebut bidang keahlian sendiri.',
            '上手[じょうず] is mainly for praising others (boastful about oneself), while 得意[とくい] is natural when stating your own strong suit.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '得', meaning: ['memperoleh; unggul', 'gain; excel'] },
        { character: '意', meaning: ['pikiran; kebanggaan', 'mind; pride'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara kerja', 'Job interview'],
        ja: '人[ひと]の前[まえ]でわかりやすく話[はな]すことが、私[わたし]の得意[とくい]なことです。',
        translation: ['Berbicara dengan jelas di depan orang banyak adalah keunggulan saya.', 'Speaking clearly in front of people is one of my strong points.'],
      },
      {
        context: ['Obrolan sekolah', 'School chat'],
        ja: '数学[すうがく]は得意[とくい]ですが、暗記[あんき]科目[かもく]はあまり得意[とくい]ではありません。',
        translation: ['Saya kuat di matematika, tetapi kurang unggul di pelajaran hafalan.', 'I am strong in math, though not particularly strong in memorization subjects.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 得意[とくい].', 'Choose the correct reading for 得意[とくい].'],
        '得意[とくい]',
        [
          ['とくい', 'とくい'],
          ['えい', 'えい'],
          ['どくい', 'どくい'],
          ['とっくい', 'とっくい'],
        ],
        0,
        [
          ['Benar! 得意 dibaca とくい.', 'Correct! 得意 is read とくい.'],
          ['得 memakai bacaan on とく di kata ini.', '得 uses the on reading とく here.'],
          ['得 tidak bersuara (とく).', '得 is unvoiced (とく).'],
          ['Tidak ada konsonan ganda っ.', 'There is no double consonant っ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin menyebutkan kelebihan diri sendiri dengan wajar saat perkenalan. Lengkapi kalimatnya.', 'You want to mention your own strong suit naturally during an introduction. Complete the sentence.'],
        'パソコンでグラフや資料[しりょう]を作[つく]るのが（　）です。',
        [
          ['得意[とくい]', '得意[とくい]'],
          ['苦手[にがて]', '苦手[にがて]'],
          ['不器用[ぶきよう]', '不器用[ぶきよう]'],
          ['複雑[ふくざつ]', '複雑[ふくざつ]'],
        ],
        0,
        [
          ['Tepat! ～のが得意です wajar dipakai untuk menyebut bidang yang Anda kuasai.', 'Right! ～のが得意です is natural for describing your own strong skill.'],
          ['苦手 berarti justru lemah.', '苦手 means weak at.'],
          ['不器用 berarti kurang cekatan.', '不器用 means clumsy.'],
          ['複雑 berarti rumit.', '複雑 means complicated.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V096',
    meaning: ['kemahiran; keahlian berpengalaman (formal)', 'skill; seasoned proficiency (formal)'],
    usage: [
      'Menyatakan keahlian tingkat tinggi yang dicapai lewat pengalaman bertahun-tahun (熟練の職人 = perajin berpengalaman, 熟練した技術 = teknik mahir). Bernuansa formal/tertulis.',
      'Denotes high-level mastery built over years of experience (熟練の職人 = seasoned artisan, 熟練した技術 = practiced technique). Formal/written register.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '熟練[じゅくれん]の職人[しょくにん]', translation: ['perajin yang sangat berpengalaman', 'seasoned craftsman'] },
        { ja: '熟練[じゅくれん]した技術[ぎじゅつ]', translation: ['teknik yang matang dan mahir', 'highly skilled technique'] },
      ],
      kanjiLinks: [
        { character: '熟', meaning: ['matang; mahir', 'ripen; mature'] },
        { character: '練', meaning: ['berlatih; mengasah', 'knead; train'] },
      ],
    },
    examples: [
      {
        context: ['Kerajinan tradisional', 'Traditional crafts'],
        ja: 'この包丁[ほうちょう]は、熟練[じゅくれん]の職人[しょくにん]が一本[いっぽん]ずつ丁寧[ていねい]に作[つく]っています。',
        translation: ['Pisau dapur ini dibuat satu per satu dengan teliti oleh perajin berpengalaman.', 'Each of these kitchen knives is carefully crafted by a seasoned artisan.'],
      },
      {
        context: ['Pelatihan teknis', 'Technical training'],
        ja: '機械[きかい]を安全[あんぜん]に扱[あつか]うには、熟練[じゅくれん]したスタッフの指導[しどう]が必要[ひつよう]です。',
        translation: ['Untuk mengoperasikan mesin dengan aman, dibutuhkan bimbingan staf yang sudah berpengalaman.', 'Operating the machine safely requires guidance from experienced, proficient staff.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 熟練[じゅくれん].', 'Choose the correct reading for 熟練[じゅくれん].'],
        '熟練[じゅくれん]',
        [
          ['じゅくれん', 'じゅくれん'],
          ['しゅくれん', 'しゅくれん'],
          ['じゅくねん', 'じゅくねん'],
          ['じゅくれい', 'じゅくれい'],
        ],
        0,
        [
          ['Benar! 熟練 dibaca じゅくれん.', 'Correct! 熟練 is read じゅくれん.'],
          ['熟 dibaca bersuara じゅく.', '熟 is voiced: じゅく.'],
          ['じゅくねん adalah 熟年 (usia paruh baya), bukan 熟練.', 'じゅくねん is 熟年 (mature age), not 熟練.'],
          ['練 dibaca れん, bukan れい.', '練 is read れん, not れい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dokumenter menampilkan koki sushi yang sudah berlatih puluhan tahun. Lengkapi kalimatnya.', 'A documentary highlights a sushi chef with decades of mastery. Complete the sentence.'],
        '三十年[さんじゅうねん]以上[いじょう]の経験[けいけん]を持[も]つ（　）の料理人[りょうりにん]が握[にぎ]る寿司[すし]は格別[かくべつ]です。',
        [
          ['熟練[じゅくれん]', '熟練[じゅくれん]'],
          ['忘却[ぼうきゃく]', '忘却[ぼうきゃく]'],
          ['疑問[ぎもん]', '疑問[ぎもん]'],
          ['予習[よしゅう]', '予習[よしゅう]'],
        ],
        0,
        [
          ['Tepat! 熟練の料理人 berarti juru masak yang matang dan sangat berpengalaman.', 'Right! 熟練の料理人 means a seasoned, master chef.'],
          ['忘却 berarti kelupaan.', '忘却 means forgetting.'],
          ['疑問 berarti keraguan.', '疑問 means doubt.'],
          ['予習 berarti belajar sebelum kelas.', '予習 means pre-class study.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V097',
    meaning: ['canggung; kurang cekatan tangan', 'clumsy; not dexterous; awkward'],
    usage: [
      'Menggambarkan ketidakcekatan tangan saat membuat kerajinan/memasak (手先が不器用), atau sifat canggung dalam bergaul/mengekspresikan perasaan. Lawan katanya adalah 器用[きよう].',
      'na-adjective meaning clumsy with one’s hands (手先が不器用) or socially awkward at expressing feelings. Antonym of 器用[きよう] (dexterous/deft).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '手先[てさき]が不器用[ぶきよう]だ', translation: ['tangan kurang cekatan', 'clumsy with one’s hands'] },
        { ja: '不器用[ぶきよう]な性格[せいかく]', translation: ['sifat yang kaku / canggung', 'an awkward, blunt personality'] },
      ],
      kanjiLinks: [
        { character: '不', meaning: ['tidak', 'un-; non-'] },
        { character: '器', meaning: ['wadah; kecakapan', 'vessel; skill'] },
        { character: '用', meaning: ['guna; pemakaian', 'use'] },
      ],
    },
    examples: [
      {
        context: ['Membuat origami', 'Folding origami'],
        ja: '私[わたし]は手先[てさき]が不器用[ぶきよう]なので、細[こま]かい折[お]り紙[がみ]がうまく折[お]れません。',
        translation: ['Karena tangan saya kurang cekatan, saya tidak bisa melipat origami yang detail dengan rapi.', 'I am clumsy with my hands, so I cannot fold intricate origami neatly.'],
      },
      {
        context: ['Mengomentari tokoh film', 'Commenting on a film character'],
        ja: '不器用[ぶきよう]だけど、とても優[やさ]しい主人公[しゅじんこう]でした。',
        translation: ['Meski canggung, tokoh utamanya sangat baik hati.', 'The main character was awkward, yet very kindhearted.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 不器用[ぶきよう].', 'Choose the correct reading for 不器用[ぶきよう].'],
        '不器用[ぶきよう]',
        [
          ['ぶきよう', 'ぶきよう'],
          ['ふきよう', 'ふきよう'],
          ['ぶきよ', 'ぶきよ'],
          ['ふぎよう', 'ふぎよう'],
        ],
        0,
        [
          ['Benar! 不 di kata ini dibaca bersuara ぶ → ぶきよう.', 'Correct! 不 is voiced as ぶ here → ぶきよう.'],
          ['Perhatikan bacaan khusus ぶ (bukan ふ) pada 不器用.', 'Note the voiced reading ぶ (not ふ) in 不器用.'],
          ['用 memiliki vokal panjang よう.', '用 has a long vowel: よう.'],
          ['器 tidak bersuara (き).', '器 is unvoiced (き).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda kesulitan menjahit kancing yang lepas karena kurang terampil memakai jarum. Lengkapi kalimatnya.', 'You struggle to sew back a loose button because you are all thumbs. Complete the sentence.'],
        'ボタンを付[つ]けるだけでも時間[じかん]がかかるほど、（　）なんです。',
        [
          ['不器用[ぶきよう]', '不器用[ぶきよう]'],
          ['得意[とくい]', '得意[とくい]'],
          ['簡単[かんたん]', '簡単[かんたん]'],
          ['詳[くわ]しい', '詳[くわ]しい'],
        ],
        0,
        [
          ['Tepat! 不器用 menggambarkan kurang cekatannya tangan pada pekerjaan halus.', 'Right! 不器用 describes being clumsy with delicate manual tasks.'],
          ['得意 berarti mahir.', '得意 means good at.'],
          ['簡単 berarti mudah.', '簡単 means simple.'],
          ['詳しい berarti rinci/paham mendalam.', '詳しい means detailed/knowledgeable.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V098',
    meaning: ['mencoba; menguji', 'to try out; to test'],
    usage: [
      'Verba transitif Golongan 1 untuk menguji atau mencoba suatu cara, produk, kemampuan, atau keberuntungan guna melihat hasilnya (新しい方法を試す, 試食を試す).',
      'Group 1 transitive verb for testing or trying out a method, product, or skill to see how it performs (新しい方法を試す).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '新[あたら]しい方法[ほうほう]を試[ため]す', translation: ['mencoba metode baru', 'to try out a new method'] },
        { ja: '実力[じつりょく]を試[ため]す', translation: ['menguji kemampuan diri', 'to put one’s ability to the test'] },
      ],
      kanjiLinks: [{ character: '試', meaning: ['mencoba; menguji', 'try; test'] }],
    },
    examples: [
      {
        context: ['Mencari cara belajar', 'Finding a study technique'],
        ja: '朝[あさ]早[はや]く起[お]きて勉強[べんきょう]するやり方[かた]を一週間[いっしゅうかん]試[ため]してみました。',
        translation: ['Saya mencoba cara bangun pagi untuk belajar selama satu minggu.', 'I tried out waking up early to study for a week.'],
      },
      {
        context: ['Menguji kemampuan', 'Testing one’s level'],
        ja: '今[いま]の自分[じぶん]の実力[じつりょく]を試[ため]すために、模擬[もぎ]試験[しけん]を受[う]けました。',
        translation: ['Saya mengikuti ujian simulasi untuk menguji kemampuan saya saat ini.', 'I took a mock exam to test my current proficiency.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 試[ため]す.', 'Choose the correct reading for 試[ため]す.'],
        '試[ため]す',
        [
          ['ためす', 'ためす'],
          ['しす', 'しす'],
          ['こころす', 'こころす'],
          ['たます', 'たます'],
        ],
        0,
        [
          ['Benar! 試す dibaca ためす.', 'Correct! 試す is read ためす.'],
          ['し adalah bacaan on pada 試験.', 'し is the on reading in 試験.'],
          ['こころみる ditulis 試みる (formal).', 'こころみる is written 試みる (formal).'],
          ['Vokal kedua adalah め, bukan ま.', 'The second syllable is め, not ま.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin mengetes apakah aplikasi kamus baru itu nyaman dipakai. Lengkapi kalimatnya.', 'You want to test out whether a new dictionary app works well. Complete the sentence.'],
        '無料[むりょう]期間[きかん]があるので、まず一週間[いっしゅうかん]このアプリを（　）みます。',
        [
          ['試[ため]して', '試[ため]して'],
          ['間違[まちが]えて', '間違[まちが]えて'],
          ['思[おも]い出[だ]して', '思[おも]い出[だ]して'],
          ['聞[き]こえて', '聞[き]こえて'],
        ],
        0,
        [
          ['Tepat! アプリを試してみる berarti mencoba/mengetes aplikasi tersebut.', 'Right! アプリを試してみる means trying out the app.'],
          ['間違えて berarti salah.', '間違えて means getting wrong.'],
          ['思い出して berarti teringat kembali.', '思い出して means recalling.'],
          ['聞こえて berarti terdengar.', '聞こえて means being audible.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V099',
    meaning: ['memastikan; mengecek kebenaran', 'to check; to make sure; to verify'],
    usage: [
      'Verba transitif Golongan 2 (一段) untuk memastikan dengan mata, telinga, atau tindakan sendiri bahwa sesuatu benar, aman, atau tidak keliru. Lebih konkret/langsung daripada 確認する.',
      'Transitive Group 2 (Ichidan) verb meaning to verify with your own eyes, ears, or hands that something is accurate or safe. Feels more personal and concrete than 確認する.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '自分[じぶん]の目[め]で確[たし]かめる', translation: ['memastikan dengan mata kepala sendiri', 'to see/verify with one’s own eyes'] },
        { ja: '鍵[かぎ]を確[たし]かめる', translation: ['memastikan kunci pintu', 'to check the lock'] },
      ],
      kanjiLinks: [{ character: '確', meaning: ['pasti; yakin', 'certain; firm'] }],
    },
    examples: [
      {
        context: ['Sebelum berangkat', 'Before leaving home'],
        ja: '家[いえ]を出[で]る前[まえ]に、ガスと電気[でんき]を消[け]したか確[たし]かめました。',
        translation: ['Sebelum keluar rumah, saya memastikan apakah kompor gas dan lampu sudah dimatikan.', 'Before leaving the house, I made sure the gas and lights were turned off.'],
      },
      {
        context: ['Memeriksa jadwal', 'Checking the time'],
        ja: '集合[しゅうごう]時間[じかん]を間違[まちが]えないように、もう一度[いちど]メールを確[たし]かめます。',
        translation: ['Supaya tidak salah jam kumpul, saya akan mengecek emailnya sekali lagi.', 'I will double-check the email so I do not mix up the meeting time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 確[たし]かめる.', 'Choose the correct reading for 確[たし]かめる.'],
        '確[たし]かめる',
        [
          ['たしかめる', 'たしかめる'],
          ['かくかめる', 'かくかめる'],
          ['ただかめる', 'ただかめる'],
          ['たしめる', 'たしめる'],
        ],
        0,
        [
          ['Benar! 確かめる dibaca たしかめる (dari 確か = pasti).', 'Correct! 確かめる is read たしかめる (from 確か = certain).'],
          ['かく adalah bacaan on pada 確認.', 'かく is the on reading in 確認.'],
          ['ただ berasal dari 正しい, bukan 確.', 'ただ comes from 正しい, not 確.'],
          ['Jangan hilangkan か (たしかめる).', 'Do not drop か in たしかめる.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum membeli tiket kereta, Anda memastikan saldo kartu IC Anda. Lengkapi kalimatnya.', 'Before tapping through the ticket gate, you check your IC card balance. Complete the sentence.'],
        '改札[かいさつ]を通[とお]る前[まえ]に、ICカードの残高[ざんだか]を（　）。',
        [
          ['確[たし]かめました', '確[たし]かめました'],
          ['暗記[あんき]しました', '暗記[あんき]しました'],
          ['解答[かいとう]しました', '解答[かいとう]しました'],
          ['見[み]えました', '見[み]えました'],
        ],
        0,
        [
          ['Tepat! 残高を確かめる berarti memastikan/mengecek sisa saldo.', 'Right! 残高を確かめる means checking the remaining balance.'],
          ['暗記しました berarti menghafal.', '暗記しました means memorized.'],
          ['解答しました berarti menjawab soal.', '解答しました means answered an exam question.'],
          ['見えました memakai が, bukan を.', '見えました takes が, not を.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V100',
    meaning: ['mencari tahu; meneliti; memeriksa', 'to look up; to investigate; to examine'],
    usage: [
      'Verba transitif Golongan 2 (一段) untuk mencari informasi yang belum diketahui lewat kamus, internet, buku, atau penyelidikan (辞書で調べる, 原因を調べる).',
      'Transitive Group 2 (Ichidan) verb for looking up unknown information in a dictionary, online, or through investigation (辞書で調べる, 原因を調べる).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '辞書[じしょ]で調[しら]べる', translation: ['mencari di kamus', 'to look up in a dictionary'] },
        { ja: '原因[げんいん]を調[しら]べる', translation: ['menyelidiki penyebabnya', 'to investigate the cause'] },
      ],
      nuance: [
        {
          compareTerm: '探[さが]す',
          compareReading: 'さがす',
          diff: [
            '探[さが]す adalah mencari benda/orang/tempat yang hilang atau dibutuhkan (鍵を探す); 調[しら]べる adalah mencari tahu informasi/fakta/arti kata (意味を調べる).',
            '探[さが]す means searching for an object, person, or place (鍵を探す); 調[しら]べる means looking up facts, meanings, or causes (意味を調べる).',
          ],
        },
      ],
      kanjiLinks: [{ character: '調', meaning: ['menyelidiki; memeriksa', 'investigate; check'] }],
    },
    examples: [
      {
        context: ['Membaca buku Jepang', 'Reading a Japanese book'],
        ja: 'わからない言葉[ことば]が出[で]てきたら、すぐ電子[でんし]辞書[じしょ]で調[しら]べます。',
        translation: ['Kalau muncul kata yang tidak saya tahu, saya langsung mencarinya di kamus elektronik.', 'Whenever an unfamiliar word appears, I look it up right away in my electronic dictionary.'],
      },
      {
        context: ['Perencanaan perjalanan', 'Trip planning'],
        ja: 'スマホで乗り換[のりか]えの時間[じかん]と運賃[うんちん]を調[しら]べておきました。',
        translation: ['Saya sudah mencari tahu jadwal transit dan tarifnya lewat ponsel.', 'I looked up the transfer times and fares on my smartphone in advance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba yang tepat untuk “mencari tahu arti kata di kamus”.', 'Choose the right verb for “looking up a word’s meaning in a dictionary.”'],
        '辞書[じしょ]で意味[いみ]を（　）。',
        [
          ['調[しら]べる', '調[しら]べる'],
          ['探[さが]す', '探[さが]す'],
          ['試[ため]す', '試[ため]す'],
          ['役立[やくだ]つ', '役立[やくだ]つ'],
        ],
        0,
        [
          ['Benar! Untuk mencari tahu informasi/makna, gunakan 調べる (bukan 探す).', 'Correct! To look up information or meanings, use 調べる (not 探す).'],
          ['探す dipakai untuk mencari benda/orang/tempat.', '探す is for searching for physical items, people, or places.'],
          ['試す berarti mencoba/mengetes.', '試す means to try out.'],
          ['役立つ berarti berguna (intransitif).', '役立つ means to be useful (intransitive).'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Tim teknis sedang menyelidiki penyebab gangguan jaringan. Lengkapi kalimatnya.', 'The technical team is investigating the cause of the network outage. Complete the sentence.'],
        'エラーの原因[げんいん]を今[いま]くわしく（　）いるところです。',
        [
          ['調[しら]べて', '調[しら]べて'],
          ['間違[まちが]えて', '間違[まちが]えて'],
          ['聞[き]こえて', '聞[き]こえて'],
          ['思[おも]い出[だ]して', '思[おも]い出[だ]して'],
        ],
        0,
        [
          ['Tepat! 原因を調べている berarti sedang menyelidiki penyebabnya.', 'Right! 原因を調べている means investigating the cause.'],
          ['間違えて berarti salah melakukan.', '間違えて means getting wrong.'],
          ['聞こえて berarti terdengar.', '聞こえて means being audible.'],
          ['思い出して berarti teringat.', '思い出して means recalling.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V101',
    meaning: ['mungkin; dapat dilakukan', 'possible; feasible'],
    usage: [
      'Menunjukkan bahwa suatu tindakan atau syarat dapat dilakukan secara realistis atau diperbolehkan secara sistem (予約可能 = bisa dipesan, 変更可能 = bisa diubah). Lawan katanya 不可能.',
      'na-adjective indicating that something is feasible or permitted (予約可能 = reservations available, 変更可能 = changeable). Antonym of 不可能.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'formal',
      collocations: [
        { ja: '予約[よやく]可能[かのう]', translation: ['dapat dipesan / tersedia untuk reservasi', 'available for reservation'] },
        { ja: '可能[かのう]な限[かぎ]り', translation: ['sejauh mungkin', 'as far as possible'] },
      ],
      kanjiLinks: [
        { character: '可', meaning: ['boleh; bisa', 'possible; approved'] },
        { character: '能', meaning: ['kemampuan', 'ability'] },
      ],
    },
    examples: [
      {
        context: ['Informasi toko', 'Store notice'],
        ja: 'こちらの商品[しょうひん]は、お買い上[かいあ]げから七日[なのか]以内[いない]なら返品[へんぴん]可能[かのう]です。',
        translation: ['Barang ini dapat dikembalikan dalam waktu tujuh hari sejak pembelian.', 'This item can be returned within seven days of purchase.'],
      },
      {
        context: ['Koordinasi kerja', 'Work coordination'],
        ja: '可能[かのう]な限[かぎ]り、今日[きょう]中[じゅう]に返信[へんしん]いたします。',
        translation: ['Sejauh memungkinkan, saya akan membalas hari ini juga.', 'As far as possible, I will reply before the end of today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 可能[かのう].', 'Choose the correct reading for 可能[かのう].'],
        '可能[かのう]',
        [
          ['かのう', 'かのう'],
          ['かの', 'かの'],
          ['かいのう', 'かいのう'],
          ['がのう', 'がのう'],
        ],
        0,
        [
          ['Benar! 可能 dibaca かのう (か pendek, のう panjang).', 'Correct! 可能 is read かのう (short か, long のう).'],
          ['能 memiliki vokal panjang のう.', '能 has a long vowel: のう.'],
          ['可 dibaca か, bukan かい.', '可 is read か, not かい.'],
          ['可 tidak bersuara (か).', '可 is unvoiced (か).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pengumuman perpustakaan menyebutkan bahwa perpanjangan buku bisa dilakukan secara daring. Lengkapi kalimatnya.', 'A library notice states that online book renewal is possible. Complete the sentence.'],
        '本[ほん]の貸出[かしだし]延長[えんちょう]は、インターネットからも（　）です。',
        [
          ['可能[かのう]', '可能[かのう]'],
          ['不器用[ぶきよう]', '不器用[ぶきよう]'],
          ['苦手[にがて]', '苦手[にがて]'],
          ['複雑[ふくざつ]', '複雑[ふくざつ]'],
        ],
        0,
        [
          ['Tepat! インターネットからも可能です berarti juga memungkinkan/dapat dilakukan lewat internet.', 'Right! インターネットからも可能です means it is also possible online.'],
          ['不器用 berarti canggung.', '不器用 means clumsy.'],
          ['苦手 berarti kurang mahir.', '苦手 means weak at.'],
          ['複雑 berarti rumit.', '複雑 means complicated.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V102',
    meaning: ['terdengar; dapat terdengar', 'to be audible; can hear (spontaneously)'],
    usage: [
      'Verba intransitif Golongan 2 (一段) untuk bunyi yang masuk ke telinga secara alami tanpa disengaja (波の音が聞こえる = suara ombak terdengar). Objek bunyinya memakai が, BUKAN を.',
      'Intransitive Group 2 (Ichidan) verb for sounds that naturally reach your ears without deliberate effort (波の音が聞こえる = you can hear the waves). Takes が, NEVER を.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '声[こえ]が聞[き]こえる', translation: ['suara terdengar', 'a voice can be heard'] },
        { ja: 'はっきり聞[き]こえる', translation: ['terdengar dengan jelas', 'to be clearly audible'] },
      ],
      trap: {
        wrong: ['音楽[おんがく]を聞[き]こえます', '音楽[おんがく]を聞[き]こえます'],
        right: ['音楽[おんがく]が聞[き]こえます', '音楽[おんがく]が聞[き]こえます'],
        note: [
          '聞[き]こえる selalu memakai が (bukan を). Bandingkan pula dengan 聞[き]ける (“bisa mendengarkan (karena ada kesempatan/alat)”).',
          '聞[き]こえる always takes が (never を). Also compare with 聞[き]ける (“can listen to (when given the chance/means)”).',
        ],
      },
      kanjiLinks: [{ character: '聞', meaning: ['mendengar', 'hear; listen'] }],
    },
    examples: [
      {
        context: ['Pagi di rumah', 'Morning at home'],
        ja: '窓[まど]を開[あ]けると、外[そと]から鳥[とり]の鳴[な]き声[ごえ]が聞[き]こえます。',
        translation: ['Begitu jendela dibuka, kicauan burung terdengar dari luar.', 'When I open the window, I can hear birds chirping outside.'],
      },
      {
        context: ['Panggilan video', 'Video call'],
        ja: 'すみません、電波[でんぱ]が悪[わる]くて声[こえ]がよく聞[き]こえません。',
        translation: ['Maaf, sinyalnya kurang bagus sehingga suara Anda tidak terdengar jelas.', 'Sorry, the signal is poor and I cannot hear your voice clearly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk kalimat dengan 聞[き]こえる berikut.', 'Choose the correct particle to pair with 聞[き]こえる.'],
        '隣[となり]の部屋[へや]からピアノの音[おと]（　）聞[き]こえます。',
        [
          ['が', 'が'],
          ['を', 'を'],
          ['に', 'に'],
          ['で', 'で'],
        ],
        0,
        [
          ['Benar! 聞こえる adalah verba persepsi intransitif sehingga wajib memakai が.', 'Correct! 聞こえる is an intransitive perception verb and requires が.'],
          ['を tidak dipakai bersama 聞こえる.', 'を is not used with 聞こえる.'],
          ['に tidak menandai sumber suara di sini (pakai から).', 'に does not mark the heard sound here.'],
          ['で bukan penanda subjek suara.', 'で does not mark the audible sound.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Di kelas besar, suara guru dari belakang terdengar sangat jelas. Lengkapi kalimatnya.', 'Even from the back of the large classroom, the teacher’s voice is clearly audible. Complete the sentence.'],
        '一番[いちばん]後[うし]ろの席[せき]でも、先生[せんせい]の声[こえ]がはっきり（　）。',
        [
          ['聞[き]こえます', '聞[き]こえます'],
          ['見[み]えます', '見[み]えます'],
          ['調[しら]べます', '調[しら]べます'],
          ['試[ため]します', '試[ため]します'],
        ],
        0,
        [
          ['Tepat! 声がはっきり聞こえます berarti suaranya terdengar jelas.', 'Right! 声がはっきり聞こえます means the voice is clearly audible.'],
          ['見えます berarti terlihat (visual).', '見えます means visible (visual).'],
          ['調べます berarti menyelidiki.', '調べます means to look up.'],
          ['試します berarti mencoba.', '試します means to try out.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V103',
    meaning: ['terlihat; tampak', 'to be visible; can see; to look like'],
    usage: [
      'Verba intransitif Golongan 2 (一段) untuk sesuatu yang tertangkap oleh mata secara alami (富士山が見える = Gunung Fuji terlihat) atau kesan penampilan (若く見える = terlihat muda). Memakai partikel が.',
      'Intransitive Group 2 (Ichidan) verb for what naturally enters your field of vision (富士山が見える = Mt. Fuji is visible) or visual impression (若く見える = looks young). Takes が.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '富士山[ふじさん]が見[み]える', translation: ['Gunung Fuji terlihat', 'Mt. Fuji is visible'] },
        { ja: '若[わか]く見[み]える', translation: ['terlihat muda', 'to look young'] },
      ],
      nuance: [
        {
          compareTerm: '見[み]られる',
          compareReading: 'みられる',
          diff: [
            '見[み]える adalah benda yang masuk ke pandangan mata secara spontan (窓から海が見える); 見[み]られる berarti “bisa menonton/melihat karena ada kesempatan” (この映画館で新作が見られる).',
            '見[み]える is spontaneous visibility (窓から海が見える); 見[み]られる means having the opportunity to watch/view something (この映画館で新作が見られる).',
          ],
        },
      ],
      kanjiLinks: [{ character: '見', meaning: ['melihat', 'see'] }],
    },
    examples: [
      {
        context: ['Pemandangan kamar', 'Room view'],
        ja: '晴[は]れた日[ひ]には、この部屋[へや]の窓[まど]から富士山[ふじさん]が見[み]えます。',
        translation: ['Pada hari yang cerah, Gunung Fuji terlihat dari jendela kamar ini.', 'On clear days, Mt. Fuji is visible from the window of this room.'],
      },
      {
        context: ['Kesan pakaian', 'Outfit impression'],
        ja: '明[あか]るい色[いろ]の服[ふく]を着[き]ると、元気[げんき]に見[み]えますね。',
        translation: ['Memakai baju berwarna cerah membuatmu terlihat bersemangat ya.', 'Wearing bright colors makes you look energetic.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang membedakan 見[み]える secara tepat.', 'Choose the sentence that uses 見[み]える accurately.'],
        '見[み]える',
        [
          ['眼鏡[めがね]をかけたら、黒板[こくばん]の字[じ]がよく見[み]えます。', '眼鏡[めがね]をかけたら、黒板[こくばん]の字[じ]がよく見[み]えます。'],
          ['眼鏡[めがね]をかけたら、黒板[こくばん]の字[じ]をよく見[み]えます。', '眼鏡[めがね]をかけたら、黒板[こくばん]の字[じ]をよく見[み]えます。'],
          ['昨日[きのう]テレビを二時間[にじかん]見[み]えました。', '昨日[きのう]テレビを二時間[にじかん]見[み]えました。'],
          ['映画館[えいがかん]で映画[えいが]を見[み]えました。', '映画館[えいがかん]で映画[えいが]を見[み]えました。'],
        ],
        0,
        [
          ['Benar! 見える memakai が untuk objek yang terlihat secara visual.', 'Correct! 見える takes が for what is visually perceptible.'],
          ['Jangan pakai を bersama 見える.', 'Never use を with 見える.'],
          ['Menonton secara sengaja memakai 見ました, bukan 見えました.', 'Deliberate watching uses 見ました, not 見えました.'],
          ['Menonton film memakai 見ました atau 見られました.', 'Watching a movie uses 見ました or 見られました.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Karena kabut tebal, jembatan di seberang sungai hampir tidak tampak. Lengkapi kalimatnya.', 'Thick fog makes the bridge across the river barely visible. Complete the sentence.'],
        '霧[きり]が濃[こ]くて、向[む]こうの橋[はし]がほとんど（　）。',
        [
          ['見[み]えません', '見[み]えません'],
          ['聞[き]こえません', '聞[き]こえません'],
          ['役立[やくだ]ちません', '役立[やくだ]ちません'],
          ['確[たし]かめません', '確[たし]かめません'],
        ],
        0,
        [
          ['Tepat! 橋がほとんど見えません berarti jembatannya hampir tidak terlihat.', 'Right! 橋がほとんど見えません means the bridge is barely visible.'],
          ['聞こえません untuk suara.', '聞こえません is for sound.'],
          ['役立ちません berarti tidak berguna.', '役立ちません means not useful.'],
          ['確かめません berarti tidak memastikan.', '確かめません means do not check.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V104',
    meaning: ['dengan jelas; tegas', 'clearly; distinctly; plainly'],
    usage: [
      'Kata keterangan yang menggambarkan kejelasan penglihatan, pendengaran, ingatan, maupun ucapan (はっきり聞こえる = terdengar jelas, はっきり言う = mengatakan dengan tegas).',
      'Adverb describing clarity in sight, sound, memory, or speech (はっきり聞こえる = clearly audible, はっきり言う = to state plainly).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'はっきり言[い]う', translation: ['mengatakan dengan tegas dan jelas', 'to say plainly / clearly'] },
        { ja: 'はっきり見[み]える', translation: ['terlihat dengan jelas', 'to be clearly visible'] },
      ],
    },
    examples: [
      {
        context: ['Komunikasi tegas', 'Clear communication'],
        ja: '嫌[いや]なことは、遠慮[えんりょ]せずにはっきり言[い]ったほうがいいですよ。',
        translation: ['Hal yang tidak kamu suka sebaiknya dikatakan dengan jelas tanpa sungkan.', 'If you dislike something, it is better to say so plainly without holding back.'],
      },
      {
        context: ['Ingatan samar', 'Fading memory'],
        ja: '十年[じゅうねん]前[まえ]のことなので、詳[くわ]しい日付[ひづけ]までははっきり覚[おぼ]えていません。',
        translation: ['Karena itu kejadian sepuluh tahun lalu, saya tidak ingat jelas tanggal persisnya.', 'Since it happened ten years ago, I do not remember the exact date clearly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk はっきり.', 'Choose the right meaning for はっきり.'],
        'はっきり',
        [
          ['dengan jelas; tegas', 'clearly; distinctly'],
          ['dengan sangat lambat', 'very slowly'],
          ['hampir tidak pernah', 'hardly ever'],
          ['dengan terburu-buru', 'hurriedly'],
        ],
        0,
        [
          ['Benar! はっきり berarti jelas, terang, atau tegas.', 'Correct! はっきり means clearly or distinctly.'],
          ['Sangat lambat adalah ゆっくり.', 'Slowly is ゆっくり.'],
          ['Hampir tidak pernah adalah めったに～ない.', 'Hardly ever is めったに～ない.'],
          ['Terburu-buru adalah 急いで.', 'Hurriedly is 急いで.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Foto yang baru diambil jauh lebih tajam sehingga tulisan kecilnya terbaca jelas. Lengkapi kalimatnya.', 'The new photo is sharp enough that even the small text reads clearly. Complete the sentence.'],
        'この写真[しゃしん]はピントが合[あ]っていて、小[ちい]さな文字[もじ]まで（　）見[み]えます。',
        [
          ['はっきり', 'はっきり'],
          ['簡単[かんたん]に', '簡単[かんたん]に'],
          ['得意[とくい]に', '得意[とくい]に'],
          ['複雑[ふくざつ]に', '複雑[ふくざつ]に'],
        ],
        0,
        [
          ['Tepat! はっきり見える berarti terlihat dengan sangat jelas.', 'Right! はっきり見える means to be distinctly visible.'],
          ['簡単に berarti dengan mudah.', '簡単に means easily.'],
          ['得意に tidak lazim dipakai bersama 見える.', '得意に does not collocate naturally with 見える.'],
          ['複雑に berarti secara rumit.', '複雑に means in a complicated way.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V105',
    meaning: ['berguna; bermanfaat', 'to be useful; to be helpful'],
    usage: [
      'Verba intransitif Golongan 1 yang menyatakan suatu ilmu, alat, atau pengalaman memberi manfaat nyata. Bidang yang dibantu ditandai dengan partikel に (仕事に役立つ = berguna untuk pekerjaan). Sinonim populernya adalah 役に立つ.',
      'Group 1 intransitive verb meaning that knowledge, a tool, or an experience proves useful. Marks what it helps with に (仕事に役立つ = useful for work). Close synonym of 役に立つ.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '仕事[しごと]に役立[やくだ]つ', translation: ['berguna untuk pekerjaan', 'to be useful for work'] },
        { ja: '生活[せいかつ]に役立[やくだ]つ情報[じょうほう]', translation: ['informasi bermanfaat untuk kehidupan sehari-hari', 'information useful for daily life'] },
      ],
      kanjiLinks: [
        { character: '役', meaning: ['peran; fungsi', 'role; service'] },
        { character: '立', meaning: ['berdiri; berfungsi', 'stand'] },
      ],
    },
    examples: [
      {
        context: ['Pengalaman kerja', 'Work experience'],
        ja: '大学[だいがく]で学[まな]んだ日本語[にほんご]が、今[いま]の会社[かいしゃ]の仕事[しごと]にとても役立[やくだ]っています。',
        translation: ['Bahasa Jepang yang saya pelajari di universitas sangat berguna bagi pekerjaan saya sekarang.', 'The Japanese I studied at university is really useful in my current job.'],
      },
      {
        context: ['Rekomendasi buku', 'Book recommendation'],
        ja: 'このアプリは毎日[まいにち]の漢字[かんじ]復習[ふくしゅう]に役立[やくだ]ちますよ。',
        translation: ['Aplikasi ini berguna sekali untuk mengulas kanji setiap hari.', 'This app is really helpful for daily kanji review.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 役立[やくだ]つ.', 'Choose the correct reading for 役立[やくだ]つ.'],
        '役立[やくだ]つ',
        [
          ['やくだつ', 'やくだつ'],
          ['やくたつ', 'やくたつ'],
          ['えきだつ', 'えきだつ'],
          ['やくたち', 'やくたち'],
        ],
        0,
        [
          ['Benar! 立つ mengalami rendaku menjadi だつ → やくだつ.', 'Correct! 立つ voices to だつ here → やくだつ.'],
          ['Bandingkan: 役[やく]に立[た]つ (tidak bersuara) vs 役立[やくだ]つ (bersuara だ).', 'Compare: 役[やく]に立[た]つ (unvoiced た) vs 役立[やくだ]つ (voiced だ).'],
          ['役 dibaca やく di kata ini.', '役 is read やく here.'],
          ['Bentuk kamusnya berakhiran つ, bukan ち.', 'The dictionary form ends in つ, not ち.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berharap catatan kosakata ini bermanfaat bagi persiapan ujian teman Anda. Lengkapi kalimatnya.', 'You hope these vocabulary notes prove helpful for your friend’s exam prep. Complete the sentence.'],
        'このノートがみなさんの試験[しけん]勉強[べんきょう]に（　）とうれしいです。',
        [
          ['役立[やくだ]つ', '役立[やくだ]つ'],
          ['間違[まちが]える', '間違[まちが]える'],
          ['見[み]える', '見[み]える'],
          ['聞[き]こえる', '聞[き]こえる'],
        ],
        0,
        [
          ['Tepat! 試験勉強に役立つ berarti berguna bagi persiapan ujian.', 'Right! 試験勉強に役立つ means being helpful for exam study.'],
          ['間違える berarti salah.', '間違える means to make a mistake.'],
          ['見える berarti terlihat.', '見える means to be visible.'],
          ['聞こえる berarti terdengar.', '聞こえる means to be audible.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
