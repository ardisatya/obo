// JLPT N5 Unit 4 — Rutinitas sehari-hari (Daily Routines)
// Single-source bilingual authored module (40 items: V121–V160).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V121',
    meaning: ['bangun tidur; terjaga', 'to wake up; to get up'],
    usage: [
      'Menyatakan bangun tidur atau terjaga (juga dipakai untuk kejadian yang "terjadi"). Termasuk verba Golongan 2 (Ichidan): 起きます・起きて・起きない.',
      'Means to wake up or get out of bed (also used for events occurring). Conjugates as a Group 2 (Ichidan) verb: 起きます, 起きて, 起きない.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '早[はや]く起[お]きる', translation: ['bangun pagi-pagi / lebih awal', 'to wake up early'] },
        { ja: '六時[ろくじ]に起[お]きる', translation: ['bangun pukul enam', 'to get up at six'] },
      ],
      trap: {
        wrong: ['起[お]きります / 起[お]きって', '起[お]きります / 起[お]きって'],
        right: ['起[お]きます / 起[お]きて', '起[お]きます / 起[お]きて'],
        note: [
          '起きる adalah verba Golongan 2 (buang る langsung), bukan Golongan 1.',
          '起きる is a Group 2 (Ichidan) verb—drop る directly rather than conjugating as Godan.',
        ],
      },
    },
    examples: [
      {
        context: ['Rutinitas pagi', 'Morning routine'],
        ja: '毎朝[まいあさ]六時[ろくじ]半[はん]に起[お]きて、顔[かお]を洗[あら]います。',
        translation: ['Setiap pagi saya bangun pukul 6:30 lalu mencuci muka.', 'Every morning I get up at 6:30 and wash my face.'],
      },
      {
        context: ['Hari libur', 'Day off'],
        ja: '日曜日[にちようび]はいつもより遅[おそ]く起[お]きました。',
        translation: ['Pada hari Minggu saya bangun lebih siang daripada biasanya.', 'On Sunday I woke up later than usual.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk sopan (ます) yang benar untuk 起きる.', 'Choose the correct polite (ます) form of 起きる.'],
        '起[お]きる',
        ['起[お]きます', '起[お]きります', '起[お]くます', '起[お]けます'],
        0,
        [
          ['Benar! 起きる adalah Golongan 2 → buang る + ます = 起きます.', 'Correct! 起きる is Group 2 → drop る + ます = 起きます.'],
          ['起きります salah karena bukan Golongan 1.', '起きります is wrong because it is not Group 1.'],
          ['Tidak berubah menjadi く.', 'It does not shift to く.'],
          ['起けます bukan bentuk sopan dari 起きる.', '起けます is not the polite form of 起きる.'],
        ]
      ),
      bilingualQ(
        ['Alarm berbunyi pukul 5:30 karena Anda harus naik kereta paling pagi.', 'Your alarm rings at 5:30 AM so you can catch the first train.'],
        '明日[あした]は早[はや]いので、五時[ごじ]半[はん]に（　）。',
        ['起[お]きます', '寝[ね]ます', '帰[かえ]ります', '休[やす]みます'],
        0,
        [
          ['Benar! Bangun lebih awal dinyatakan dengan 起きます.', 'Correct! Getting up early is 起きます.'],
          ['寝ます berarti tidur.', '寝ます means to sleep.'],
          ['帰ります berarti pulang.', '帰ります means to return home.'],
          ['休みます berarti beristirahat/libur.', '休みます means to rest.'],
        ]
      ),
    ],
  },
  {
    id: 'V122',
    meaning: ['tidur; pergi tidur', 'to sleep; to go to bed'],
    usage: [
      'Menyatakan pergi tidur maupun tidur/berbaring; merupakan lawan kata langsung dari 起きる (termasuk Golongan 2 / Ichidan).',
      'Means to go to bed or sleep, and is the direct antonym of 起きる (Group 2 / Ichidan verb).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '早[はや]く寝[ね]る', translation: ['tidur lebih cepat', 'to go to bed early'] },
        { ja: 'よく寝[ね]る', translation: ['tidur nyenyak / banyak tidur', 'to sleep well'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum ujian', 'Before an exam'],
        ja: '明日[あした]はテストですから、今晩[こんばん]は早[はや]く寝[ね]ます。',
        translation: ['Karena besok ada ujian, malam ini saya tidur lebih cepat.', 'Since there is a test tomorrow, I am going to bed early tonight.'],
      },
      {
        context: ['Merasa lelah', 'Feeling tired'],
        ja: '昨日[きのう]は八時間[はちじかん]ぐっすり寝[ね]ました。',
        translation: ['Kemarin saya tidur nyenyak selama delapan jam.', 'Yesterday I slept soundly for eight hours.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 寝る.', 'Choose the correct reading for 寝る.'],
        '寝る',
        ['ねる', 'おきる', 'みる', 'きる'],
        0,
        [
          ['Benar! 寝る dibaca ねる (tidur).', 'Correct! 寝る is read ねる (to sleep).'],
          ['おきる adalah 起きる (bangun).', 'おきる is 起きる (to wake up).'],
          ['みる adalah 見る (melihat).', 'みる is 見る (to see).'],
          ['きる adalah 着る (memakai baju).', 'きる is 着る (to wear).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Setelah mematikan lampu kamar pukul 11 malam, Anda langsung terlelap.', 'After turning off the bedroom light at 11 PM, you go straight to sleep.'],
        '電気[でんき]を消[け]して、十一時[じゅういちじ]に（　）。',
        ['寝[ね]ます', '起[お]きます', '働[はたら]きます', '洗[あら]います'],
        0,
        [
          ['Benar! Mematikan lampu di malam hari lalu tidur memakai 寝ます.', 'Correct! Turning off the light at night to sleep uses 寝ます.'],
          ['起きます berarti bangun tidur.', '起きます means to wake up.'],
          ['働きます berarti bekerja.', '働きます means to work.'],
          ['洗います berarti mencuci.', '洗います means to wash.'],
        ]
      ),
    ],
  },
  {
    id: 'V123',
    meaning: ['makan', 'to eat'],
    usage: [
      'Verba transitif Golongan 2 (Ichidan). Objek makanan ditandai partikel を (パンを食べます), dan tempat makan ditandai で (食堂で食べます).',
      'Transitive Group 2 (Ichidan) verb. Takes を for the food (パンを食べます) and で for the location (食堂で食べます).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: '朝[あさ]ご飯[はん]を食[た]べる', translation: ['makan pagi / sarapan', 'to eat breakfast'] },
        { ja: '外[そと]で食[た]べる', translation: ['makan di luar', 'to eat out'] },
      ],
    },
    examples: [
      {
        context: ['Di kantin', 'At the cafeteria'],
        ja: '昼[ひる]休[やす]みに友達[ともだち]とカレーを食[た]べました。',
        translation: ['Saat istirahat siang saya makan kari bersama teman.', 'During lunch break I ate curry with a friend.'],
      },
      {
        context: ['Kebiasaan makan', 'Eating habits'],
        ja: '健康[けんこう]のために毎日[まいにち]野菜[やさい]を食[た]べています。',
        translation: ['Demi kesehatan, setiap hari saya makan sayur.', 'For my health, I eat vegetables every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk negatif biasa (ない) yang benar untuk 食べる.', 'Choose the correct plain negative (ない) form of 食べる.'],
        '食[た]べる',
        ['食[た]べない', '食[た]べらない', '食[た]ばない', '食[た]ぶない'],
        0,
        [
          ['Benar! Golongan 2 cukup membuang る lalu tambah ない → 食べない.', 'Correct! For Group 2, drop る and add ない → 食べない.'],
          ['Tidak ada ら pada verba Golongan 2.', 'Group 2 verbs do not add ら.'],
          ['Tidak berubah menjadi ば.', 'It does not change to ば.'],
          ['Tidak berubah menjadi ぶ.', 'It does not change to ぶ.'],
        ]
      ),
      bilingualQ(
        ['Anda lapar setelah kelas selesai dan memesan ramen di restoran dekat stasiun.', 'You are hungry after class and order ramen at a shop near the station.'],
        '駅[えき]の前[まえ]の店[みせ]でラーメンを（　）。',
        ['食[た]べました', '着[き]ました', '読[よ]みました', '書[か]きました'],
        0,
        [
          ['Benar! Ramen dimakan dengan verba 食べました.', 'Correct! You eat ramen with 食べました.'],
          ['着ました berarti mengenakan baju.', '着ました means wore clothes.'],
          ['読みました berarti membaca.', '読みました means read.'],
          ['書きました berarti menulis.', '書きました means wrote.'],
        ]
      ),
    ],
  },
  {
    id: 'V124',
    meaning: ['minum', 'to drink; to take (medicine)'],
    usage: [
      'Verba transitif Golongan 1 (Godan berakhiran む → 飲んで). Selain untuk minuman (air, teh, kopi), 飲む juga dipakai untuk sup dan obat (薬を飲む = minum obat)!',
      'Transitive Group 1 (Godan ending in む → 飲んで). Used not only for drinks (water, tea, coffee) but also for soup and medicine (薬を飲む = take medicine).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: 'お茶[ちゃ]を飲[の]む', translation: ['minum teh', 'to drink tea'] },
        { ja: '薬[くすり]を飲[の]む', translation: ['minum obat', 'to take medicine'] },
      ],
      trap: {
        wrong: ['薬[くすり]を食[た]べます', '薬[くすり]を食[た]べます'],
        right: ['薬[くすり]を飲[の]みます', '薬[くすり]を飲[の]みます'],
        note: [
          'Obat tablet atau kapsul dalam bahasa Jepang selalu memakai 飲む, bukan 食べる.',
          'Even pills and tablets always take 飲む in Japanese, never 食べる.',
        ],
      },
    },
    examples: [
      {
        context: ['Di kedai kopi', 'At a coffee shop'],
        ja: '朝[あさ]ご飯[はん]のあとで熱[あつ]いコーヒーを飲[の]みます。',
        translation: ['Setelah sarapan saya minum kopi panas.', 'After breakfast I drink hot coffee.'],
      },
      {
        context: ['Saat sakit', 'When sick'],
        ja: '晩[ばん]ご飯[はん]のあとで風邪[かぜ]の薬[くすり]を飲[の]みました。',
        translation: ['Setelah makan malam saya minum obat flu.', 'After dinner I took my cold medicine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-te (て) yang benar untuk 飲む.', 'Choose the correct te-form of 飲む.'],
        '飲[の]む',
        ['飲[の]んで', '飲[の]んて', '飲[の]いて', '飲[の]って'],
        0,
        [
          ['Benar! Verba Golongan 1 berakhiran む・ぶ・ぬ menjadi んで → 飲んで.', 'Correct! Godan む/ぶ/ぬ verbs become んで → 飲んで.'],
          ['Setelah ん wajib bersuara で, bukan て.', 'After ん it must be voiced で, not て.'],
          ['いて untuk verba berakhiran く.', 'いて is for く verbs.'],
          ['って untuk verba berakhiran う・つ・る.', 'って is for う/つ/る verbs.'],
        ]
      ),
      bilingualQ(
        ['Anda haus setelah berolahraga dan membuka botol air mineral.', 'You are thirsty after exercising and open a bottle of water.'],
        '運動[うんどう]のあとで冷[つめ]たい水[みず]を（　）。',
        ['飲[の]みました', '書[か]きました', '洗[あら]いました', '着[き]ました'],
        0,
        [
          ['Benar! Meminum air memakai 飲みました.', 'Correct! Drinking water uses 飲みました.'],
          ['書きました berarti menulis.', '書きました means wrote.'],
          ['洗いました berarti mencuci.', '洗いました means washed.'],
          ['着ました berarti mengenakan baju.', '着ました means put on clothes.'],
        ]
      ),
    ],
  },
  {
    id: 'V125',
    meaning: ['melihat; menonton; memeriksa', 'to see; to watch; to look at'],
    usage: [
      'Verba transitif Golongan 2 (Ichidan) meski hanya memiliki dua mora. Dipakai untuk menonton TV/film (テレビを見る), melihat pemandangan, atau mengecek jadwal/kamus.',
      'Transitive Group 2 (Ichidan) verb despite having only two morae. Used for watching TV/movies (テレビを見る), viewing sights, or checking a map/schedule.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: 'テレビを見[み]る', translation: ['menonton televisi', 'to watch television'] },
        { ja: '映画[えいが]を見[み]る', translation: ['menonton film', 'to watch a movie'] },
      ],
    },
    examples: [
      {
        context: ['Malam di rumah', 'Evening at home'],
        ja: '晩[ばん]ご飯[はん]を食[た]べながらテレビのニュースを見[み]ます。',
        translation: ['Saya menonton berita TV sambil makan malam.', 'I watch the TV news while eating dinner.'],
      },
      {
        context: ['Mengecek jadwal', 'Checking a schedule'],
        ja: 'スマートフォンで明日[あした]の天気予報[てんきよほう]を見[み]ました。',
        translation: ['Saya melihat prakiraan cuaca besok di smartphone.', 'I checked tomorrow’s weather forecast on my smartphone.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-te (て) yang benar untuk 見る.', 'Choose the correct te-form of 見る.'],
        '見[み]る',
        ['見[み]て', '見[み]って', '見[み]んで', '見[み]いて'],
        0,
        [
          ['Benar! 見る adalah Golongan 2 → buang る + て = 見て.', 'Correct! 見る is Group 2 → drop る + て = 見て.'],
          ['見て bukan Golongan 1 (bukan 見って).', 'It is not Group 1 (not 見って).'],
          ['んで untuk verba む・ぶ・ぬ.', 'んで is for む/ぶ/ぬ verbs.'],
          ['いて untuk verba く.', 'いて is for く verbs.'],
        ]
      ),
      bilingualQ(
        ['Di akhir pekan Anda pergi ke bioskop menonton film animasi Jepang.', 'On the weekend you go to the theater to watch a Japanese animated film.'],
        '土曜日[どようび]に映画館[えいがかん]でアニメを（　）。',
        ['見[み]ました', '聞[き]きました', '飲[の]みました', '寝[ね]ました'],
        0,
        [
          ['Benar! Menonton film/anime memakai 見ました.', 'Correct! Watching a movie/anime uses 見ました.'],
          ['聞きました berarti mendengar (untuk audio/musik).', '聞きました means listened (audio/music).'],
          ['飲みました berarti minum.', '飲みました means drank.'],
          ['寝ました berarti tidur.', '寝ました means slept.'],
        ]
      ),
    ],
  },
  {
    id: 'V126',
    meaning: ['mendengar; mendengarkan; bertanya', 'to listen; to hear; to ask'],
    usage: [
      'Memiliki dua fungsi penting dalam percakapan (Golongan 1 / Godan: 聞いて): (1) mendengarkan musik/radio/cerita (音楽を聞く), dan (2) bertanya kepada seseorang dengan partikel に (先生に聞く).',
      'Serves two core functions (Group 1 / Godan: 聞いて): (1) to listen or hear (音楽を聞く), and (2) to ask someone using に (先生に聞く).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '音楽[おんがく]を聞[き]く', translation: ['mendengarkan musik', 'to listen to music'] },
        { ja: '先生[せんせい]に聞[き]く', translation: ['bertanya kepada guru', 'to ask the teacher'] },
      ],
      nuance: [
        {
          compareTerm: '先生に聞く vs 音楽を聞く',
          diff: [
            'Dengan partikel に + orang (先生に聞く), 聞く berarti "bertanya"; dengan を + suara/musik (ラジオを聞く), berarti "mendengarkan".',
            'With に + person (先生に聞く), 聞く means "to ask"; with を + sound/music (ラジオを聞く), it means "to listen".',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Di kereta', 'On the train'],
        ja: '電車[でんしゃ]の中[なか]でよく日本[にほん]の音楽[おんがく]を聞[き]きます。',
        translation: ['Di dalam kereta saya sering mendengarkan musik Jepang.', 'I often listen to Japanese music on the train.'],
      },
      {
        context: ['Saat bingung di kelas', 'Confused in class'],
        ja: '分[わ]からない漢字[かんじ]があったので、先生[せんせい]に聞[き]きました。',
        translation: ['Karena ada kanji yang tidak saya pahami, saya bertanya kepada guru.', 'There was a kanji I did not know, so I asked the teacher.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Dalam kalimat 「駅員[えきいん]さんに道[みち]を聞[き]きました」, apa arti 聞きました?', 'In 「駅員さんに道を聞きました」, what does 聞きました mean?'],
        '駅員[えきいん]さんに道[みち]を聞[き]きました',
        [
          ['bertanya jalan kepada petugas stasiun', 'asked the station staff for directions'],
          ['mendengarkan lagu di stasiun', 'listened to a song at the station'],
          ['melihat peta jalan di stasiun', 'looked at a street map at the station'],
          ['menulis alamat stasiun', 'wrote down the station address'],
        ],
        0,
        [
          ['Benar! 「orang + に + hal + を聞く」 berarti bertanya kepada seseorang.', 'Correct! "person + に + topic + を聞く" means to ask someone.'],
          ['Tidak ada lagu dalam kalimat ini.', 'There is no song mentioned here.'],
          ['Melihat adalah 見る, bukan 聞く.', 'Looking is 見る, not 聞く.'],
          ['Menulis adalah 書く.', 'Writing is 書く.'],
        ]
      ),
      bilingualQ(
        ['Setiap pagi Anda menyalakan siaran radio berita sambil menyeduh teh.', 'Every morning you turn on a radio news broadcast while making tea.'],
        '朝[あさ]、台所[だいどころ]でラジオを（　）。',
        ['聞[き]きます', '見[み]ます', '読[よ]みます', '着[き]ます'],
        0,
        [
          ['Benar! Radio didengarkan dengan 聞きます.', 'Correct! You listen to the radio with 聞きます.'],
          ['見ます untuk visual seperti televisi.', '見ます is for visual media like TV.'],
          ['読みます untuk teks tertulis.', '読みます is for written text.'],
          ['着ます berarti memakai pakaian.', '着ます means to wear clothes.'],
        ]
      ),
    ],
  },
  {
    id: 'V127',
    meaning: ['membaca', 'to read'],
    usage: [
      'Verba transitif Golongan 1 (Godan: 読んで). Dipakai untuk buku, koran, pesan, email, maupun membaca lantang (声に出して読む).',
      'Transitive Group 1 (Godan: 読んで) verb. Used for books, newspapers, messages, and reading aloud.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '新聞[しんぶん]を読[よ]む', translation: ['membaca koran', 'to read the newspaper'] },
        { ja: 'メールを読[よ]む', translation: ['membaca email', 'to read an email'] },
      ],
    },
    examples: [
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: '静[しず]かな図書館[としょかん]で小説[しょうせつ]を読[よ]むのが好[す]きです。',
        translation: ['Saya suka membaca novel di perpustakaan yang tenang.', 'I like reading novels in a quiet library.'],
      },
      {
        context: ['Di pagi hari', 'In the morning'],
        ja: '毎朝[まいあさ]スマートフォンでニュースの記事[きじ]を読[よ]みます。',
        translation: ['Setiap pagi saya membaca artikel berita di smartphone.', 'Every morning I read news articles on my smartphone.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-te (て) yang benar untuk 読む.', 'Choose the correct te-form of 読む.'],
        '読[よ]む',
        ['読[よ]んで', '読[よ]いて', '読[よ]って', '読[よ]みて'],
        0,
        [
          ['Benar! Verba Golongan 1 berakhiran む berubah menjadi んで → 読んで.', 'Correct! Godan む verbs take んで → 読んで.'],
          ['いて untuk verba berakhiran く.', 'いて is for く verbs.'],
          ['って untuk verba う・つ・る.', 'って is for う/つ/る verbs.'],
          ['Bukan 読みて; bentuk bakunya 読んで.', 'Not 読みて; the standard te-form is 読んで.'],
        ]
      ),
      bilingualQ(
        ['Guru meminta Anda membacakan paragraf pertama di buku teks.', 'The teacher asks you to read the first paragraph of the textbook.'],
        '教科書[きょうかしょ]の最初[さいしょ]の文[ぶん]を（　）ください。',
        ['読[よ]んで', '飲[の]んで', '洗[あら]って', '浴[あ]びて'],
        0,
        [
          ['Benar! Membaca kalimat di buku teks memakai 読んで.', 'Correct! Reading a textbook sentence uses 読んで.'],
          ['飲んで berarti minum.', '飲んで means drinking.'],
          ['洗って berarti mencuci.', '洗って means washing.'],
          ['浴びて berarti mandi/menyiram tubuh.', '浴びて means showering.'],
        ]
      ),
    ],
  },
  {
    id: 'V128',
    meaning: ['menulis', 'to write'],
    usage: [
      'Verba transitif Golongan 1 (Godan: 書いて). Alat tulis ditandai dengan partikel で (鉛筆で書く), sedangkan tempat menulis ditandai に (ノートに書く).',
      'Transitive Group 1 (Godan: 書いて) verb. Takes で for the writing tool (鉛筆で書く) and に for the surface written on (ノートに書く).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]を書[か]く', translation: ['menulis kanji', 'to write kanji'] },
        { ja: '日記[にっき]を書[か]く', translation: ['menulis buku harian', 'to write a diary'] },
      ],
    },
    examples: [
      {
        context: ['Latihan kanji', 'Kanji practice'],
        ja: '新[あたら]しい漢字[かんじ]をノートに十回[じゅっかい]書[か]きました。',
        translation: ['Saya menulis kanji baru sepuluh kali di buku catatan.', 'I wrote the new kanji ten times in my notebook.'],
      },
      {
        context: ['Mengirim pesan', 'Sending a message'],
        ja: '日本[にほん]の友達[ともだち]に長[なが]い手紙[てがみ]を書[か]いています。',
        translation: ['Saya sedang menulis surat panjang untuk teman di Jepang.', 'I am writing a long letter to my friend in Japan.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-te (て) yang benar untuk 書く.', 'Choose the correct te-form of 書く.'],
        '書[か]く',
        ['書[か]いて', '書[か]いで', '書[か]って', '書[か]きて'],
        0,
        [
          ['Benar! Verba Golongan 1 berakhiran く (selain 行く) menjadi いて → 書いて.', 'Correct! Godan く verbs (except 行く) become いて → 書いて.'],
          ['いで hanya untuk verba berakhiran ぐ (seperti 泳ぐ → 泳いで).', 'いで is only for ぐ verbs (e.g., 泳ぐ → 泳いで).'],
          ['って bukan untuk 書く (hanya 行く yang menjadi 行って).', 'って is not used for 書く (only 行く becomes 行って).'],
          ['Tidak dibaca 書きて.', 'It is not 書きて.'],
        ]
      ),
      bilingualQ(
        ['Anda mengisi nama dan tanggal lahir di formulir pendaftaran.', 'You fill in your name and date of birth on an application form.'],
        'この紙[かみ]にお名前[なまえ]と住所[じゅうしょ]を（　）ください。',
        ['書[か]いて', '聞[き]いて', '見[み]て', '飲[の]んで'],
        0,
        [
          ['Benar! Menuliskan nama di kertas memakai 書いてください.', 'Correct! Writing your name on paper uses 書いてください.'],
          ['聞いて berarti mendengarkan/bertanya.', '聞いて means listen/ask.'],
          ['見て berarti melihat.', '見て means look.'],
          ['飲んで berarti minum.', '飲んで means drink.'],
        ]
      ),
    ],
  },
  {
    id: 'V129',
    meaning: ['berbicara; mengobrol', 'to speak; to talk'],
    usage: [
      'Dipakai untuk berbicara dalam suatu bahasa (日本語で話す) maupun berbincang dengan orang lain (友達と話す). Termasuk Golongan 1 (Godan: 話して).',
      'Used for speaking in a language (日本語で話す) or talking with someone (友達と話す). Conjugates as Group 1 (Godan: 話して).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]で話[はな]す', translation: ['berbicara dalam bahasa Jepang', 'to speak in Japanese'] },
        { ja: 'ゆっくり話[はな]す', translation: ['berbicara pelan-pelan', 'to speak slowly'] },
      ],
    },
    examples: [
      {
        context: ['Latihan percakapan', 'Conversation practice'],
        ja: 'すみません、もう少[すこ]しゆっくり話[はな]してください。',
        translation: ['Permisi, tolong bicara sedikit lebih pelan.', 'Excuse me, could you speak a little more slowly, please?'],
      },
      {
        context: ['Menelepon keluarga', 'Calling family'],
        ja: '毎週[まいしゅう]日曜日[にちようび]に母[はは]と電話[でんわ]で話[はな]します。',
        translation: ['Setiap hari Minggu saya berbicara di telepon dengan ibu.', 'Every Sunday I talk on the phone with my mother.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-te (て) yang benar untuk 話す.', 'Choose the correct te-form of 話す.'],
        '話[はな]す',
        ['話[はな]して', '話[はな]いて', '話[はな]って', '話[はな]んで'],
        0,
        [
          ['Benar! Verba Golongan 1 berakhiran す menjadi して → 話して.', 'Correct! Godan す verbs become して → 話して.'],
          ['いて untuk verba く.', 'いて is for く verbs.'],
          ['って untuk verba う・つ・る.', 'って is for う/つ/る verbs.'],
          ['んで untuk verba む・ぶ・ぬ.', 'んで is for む/ぶ/ぬ verbs.'],
        ]
      ),
      bilingualQ(
        ['Di kelas percakapan, semua peserta dilarang memakai bahasa ibu.', 'In conversation class, everyone speaks only in Japanese.'],
        'クラスではみんな日本語[にほんご]で（　）。',
        ['話[はな]します', '洗[あら]います', '着[き]ます', '寝[ね]ます'],
        0,
        [
          ['Benar! Berbicara memakai bahasa Jepang dinyatakan dengan 日本語で話します.', 'Correct! Speaking in Japanese is 日本語で話します.'],
          ['洗います berarti mencuci.', '洗います means to wash.'],
          ['着ます berarti memakai pakaian.', '着ます means to wear clothes.'],
          ['寝ます berarti tidur.', '寝ます means to sleep.'],
        ]
      ),
    ],
  },
  {
    id: 'V130',
    meaning: ['belajar', 'to study'],
    usage: [
      'Gabungan kata benda 勉強 + する (Golongan 3). Dapat langsung diikuti objek dengan を (日本語を勉強する) atau dipisah menjadi 日本語の勉強をする.',
      'Suru-verb formed from the noun 勉強 + する (Group 3). Takes a direct object with を (日本語を勉強する) or splits as 日本語の勉強をする.',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]を勉強[べんきょう]する', translation: ['belajar bahasa Jepang', 'to study Japanese'] },
        { ja: '図書館[としょかん]で勉強[べんきょう]する', translation: ['belajar di perpustakaan', 'to study at the library'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan JLPT', 'JLPT preparation'],
        ja: '毎晩[まいばん]部屋[へや]で一時間[いちじかん]漢字[かんじ]を勉強[べんきょう]します。',
        translation: ['Setiap malam saya belajar kanji satu jam di kamar.', 'Every night I study kanji for an hour in my room.'],
      },
      {
        context: ['Di universitas', 'At university'],
        ja: '大学[だいがく]で経済[けいざい]を勉強[べんきょう]しています。',
        translation: ['Saya sedang belajar ilmu ekonomi di universitas.', 'I am studying economics at university.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 勉強する.', 'Choose the correct reading for 勉強する.'],
        '勉強する',
        ['べんきょうする', 'べんきょする', 'めんきょうする', 'べんごうする'],
        0,
        [
          ['Benar! 勉 (べん) + 強 (きょう) + する = べんきょうする.', 'Correct! 勉強する is read べんきょうする.'],
          ['強 memakai vokal panjang きょう, bukan きょ.', '強 has a long vowel きょう, not きょ.'],
          ['勉 dibaca べん, bukan めん.', '勉 is read べん, not めん.'],
          ['強 dibaca きょう, bukan ごう.', '強 is read きょう, not ごう.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Karena ujian tinggal seminggu lagi, Anda rajin mengulang tata bahasa di perpustakaan.', 'With exams a week away, you review grammar diligently at the library.'],
        '来週[らいしゅう]テストなので、図書館[としょかん]で文法[ぶんぽう]を（　）。',
        ['勉強[べんきょう]します', '洗[あら]います', '浴[あ]びます', '始[はじ]まります'],
        0,
        [
          ['Benar! Mempelajari tata bahasa memakai 勉強します.', 'Correct! Studying grammar uses 勉強します.'],
          ['洗います berarti mencuci.', '洗います means to wash.'],
          ['浴びます berarti mandi shower.', '浴びます means to shower.'],
          ['始まります adalah intransitif (tidak memakai objek を).', '始まります is intransitive and does not take を.'],
        ]
      ),
    ],
  },
  {
    id: 'V131',
    meaning: ['bekerja', 'to work'],
    usage: [
      'Verba intransitif Golongan 1 (Godan: 働いて). Tempat bekerja ditandai dengan partikel で (病院で働いています), bukan に.',
      'Intransitive Group 1 (Godan: 働いて) verb. The workplace takes the action-location particle で (病院で働いています), not に.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '会社[かいしゃ]で働[はたら]く', translation: ['bekerja di perusahaan', 'to work at a company'] },
        { ja: '一生懸命[いっしょうけんめい]働[はたら]く', translation: ['bekerja keras dengan sungguh-sungguh', 'to work very hard'] },
      ],
    },
    examples: [
      {
        context: ['Perkenalan profesi', 'Introducing one’s job'],
        ja: '兄[あに]は東京[とうきょう]の銀行[ぎんこう]で働[はたら]いています。',
        translation: ['Kakak laki-laki saya bekerja di sebuah bank di Tokyo.', 'My older brother works at a bank in Tokyo.'],
      },
      {
        context: ['Jam kerja', 'Working hours'],
        ja: '月曜日[げつようび]から金曜日[きんようび]まで一日[いちにち]八時間[はちじかん]働[はたら]きます。',
        translation: ['Dari Senin sampai Jumat saya bekerja delapan jam sehari.', 'I work eight hours a day from Monday to Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 働く.', 'Choose the correct reading for 働く.'],
        '働く',
        ['はたらく', 'うごく', 'あるく', 'きく'],
        0,
        [
          ['Benar! 働く dibaca はたらく (bekerja).', 'Correct! 働く is read はたらく (to work).'],
          ['うごく adalah 動く (bergerak).', 'うごく is 動く (to move).'],
          ['あるく adalah 歩く (berjalan kaki).', 'あるく is 歩く (to walk).'],
          ['きく adalah 聞く (mendengar).', 'きく is 聞く (to listen).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Kakak perempuan Anda seorang perawat di rumah sakit besar.', 'Your older sister is a nurse at a large hospital.'],
        '姉[あね]は大[おお]きい病院[びょういん]で（　）います。',
        ['働[はたら]いて', '寝[ね]て', '飲[の]んで', '着[き]て'],
        0,
        [
          ['Benar! Bekerja di rumah sakit dinyatakan dengan 病院で働いています.', 'Correct! Working at a hospital is 病院で働いています.'],
          ['寝て berarti tidur.', '寝て means sleeping.'],
          ['飲んで berarti minum.', '飲んで means drinking.'],
          ['着て berarti mengenakan pakaian.', '着て means wearing clothes.'],
        ]
      ),
    ],
  },
  {
    id: 'V132',
    meaning: ['beristirahat; libur; absen', 'to rest; to take a day off; to be absent'],
    usage: [
      'Berarti beristirahat sejenak, atau "absen/cuti" dari sekolah maupun kantor dengan partikel を (学校を休む = absen sekolah). Termasuk Golongan 1 (Godan: 休んで).',
      'Means to rest, or to take leave/be absent from school or work using を (学校を休む = stay home from school). Conjugates as Group 1 (Godan: 休んで).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '少[すこ]し休[やす]む', translation: ['beristirahat sebentar', 'to rest for a bit'] },
        { ja: '会社[かいしゃ]を休[やす]む', translation: ['cuti / tidak masuk kantor', 'to take the day off work'] },
      ],
      trap: {
        wrong: ['学校[がっこう]に休[やす]みました', '学校[がっこう]に休[やす]みました'],
        right: ['学校[がっこう]を休[やす]みました', '学校[がっこう]を休[やす]みました'],
        note: [
          'Untuk menyatakan absen/libur dari sekolah atau kantor, gunakan partikel を (学校を休む), bukan に.',
          'To say you were absent from school or work, use を (学校を休む), not に.',
        ],
      },
    },
    examples: [
      {
        context: ['Saat demam', 'When having a fever'],
        ja: '熱[ねつ]があったので、昨日[きのう]は会社[かいしゃ]を休[やす]みました。',
        translation: ['Karena demam, kemarin saya tidak masuk kantor.', 'I had a fever, so I took yesterday off work.'],
      },
      {
        context: ['Di perjalanan', 'Taking a break'],
        ja: '疲[つか]れましたね。あのカフェで少[すこ]し休[やす]みましょう。',
        translation: ['Capek ya. Mari kita istirahat sebentar di kafe itu.', 'We are tired, aren’t we? Let’s rest a bit at that café.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Partikel mana yang tepat dalam 「風邪[かぜ]で学校[がっこう]（　）休[やす]みました」?', 'Which particle belongs in 「風邪で学校（　）休みました」?'],
        '学校[がっこう]（　）休[やす]みました',
        ['を', 'に', 'へ', 'が'],
        0,
        [
          ['Benar! Absen dari sekolah/kantor selalu memakai を → 学校を休みました.', 'Correct! Being absent from school or work takes を → 学校を休みました.'],
          ['に tidak dipakai dengan 休む untuk makna absen.', 'に is not used with 休む to mean absence.'],
          ['へ menandai arah tujuan.', 'へ marks direction.'],
          ['が menandai subjek, bukan tempat yang ditinggalkan.', 'が marks the subject, not the institution missed.'],
        ]
      ),
      bilingualQ(
        ['Setelah berjalan kaki dua jam, Anda duduk di bangku taman untuk melepas lelah.', 'After walking for two hours, you sit on a park bench to catch your breath.'],
        'ベンチに座[すわ]って、十五分[じゅうごふん]ほど（　）。',
        ['休[やす]みました', '始[はじ]まりました', '書[か]きました', '洗[あら]いました'],
        0,
        [
          ['Benar! Melepas lelah di bangku taman memakai 休みました.', 'Correct! Catching your breath on a bench uses 休みました.'],
          ['始まりました berarti dimulai.', '始まりました means began.'],
          ['書きました berarti menulis.', '書きました means wrote.'],
          ['洗いました berarti mencuci.', '洗いました means washed.'],
        ]
      ),
    ],
  },
  {
    id: 'V133',
    meaning: ['dimulai (intransitif)', 'to begin; to start (intransitive)'],
    usage: [
      'Verba intransitif Golongan 1 (Godan: 始まって). Subjek acara/kelas ditandai が atau は (授業が始まります). Jangan memakai を — untuk "memulai sesuatu", gunakan pasangan transitifnya 始める.',
      'Intransitive Group 1 (Godan: 始まって) verb. The event takes が or は (授業が始まります). For "to start something", use its transitive partner 始める.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '授業[じゅぎょう]が始[はじ]まる', translation: ['pelajaran dimulai', 'class begins'] },
        { ja: '映画[えいが]が始[はじ]まる', translation: ['film dimulai', 'the movie starts'] },
      ],
      trap: {
        wrong: ['会議[かいぎ]を始[はじ]まります', '会議[かいぎ]を始[はじ]まります'],
        right: ['会議[かいぎ]が始[はじ]まります', '会議[かいぎ]が始[はじ]まります'],
        note: [
          '始まる bersifat intransitif sehingga selalu memakai が (atau は), tidak pernah を.',
          '始まる is intransitive and takes が (or は), never を.',
        ],
      },
    },
    examples: [
      {
        context: ['Di sekolah', 'At school'],
        ja: '日本語[にほんご]の授業[じゅぎょう]は午前[ごぜん]九時[くじ]に始[はじ]まります。',
        translation: ['Pelajaran bahasa Jepang dimulai pukul sembilan pagi.', 'Japanese class starts at 9:00 AM.'],
      },
      {
        context: ['Di bioskop', 'At the cinema'],
        ja: 'あと五分[ごふん]で映画[えいが]が始[はじ]まりますよ。',
        translation: ['Lima menit lagi filmnya akan dimulai, lho.', 'The movie starts in five minutes!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang tepat menggunakan verba intransitif 始まる.', 'Choose the correct sentence using intransitive 始まる.'],
        '始[はじ]まる',
        [
          'コンサートが七時[しちじ]に始[はじ]まります。',
          'コンサートを七時[しちじ]に始[はじ]まります。',
          '私[わたし]はコンサートが始[はじ]まります。',
          'コンサートに七時[しちじ]が始[はじ]まります。',
        ],
        0,
        [
          ['Benar! Acara sebagai subjek memakai が + 始まります.', 'Correct! The event takes が + 始まります.'],
          ['始まる intransitif, tidak boleh memakai を.', '始まる is intransitive and cannot take を.'],
          ['Subjek 始まる adalah konsernya, bukan orangnya.', 'The subject of 始まる is the concert, not the person.'],
          ['Partikel に dan が tertukar.', 'The particles に and が are swapped.'],
        ]
      ),
      bilingualQ(
        ['Bel berbunyi tanda rapat pagi baru saja akan berlangsung.', 'The bell rings signaling that the morning meeting is about to start.'],
        'もうすぐ朝[あさ]の会議[かいぎ]が（　）。',
        ['始[はじ]まります', '終[お]わります', '帰[かえ]ります', '浴[あ]びます'],
        0,
        [
          ['Benar! "Sebentar lagi dimulai" dinyatakan dengan もうすぐ始まります.', 'Correct! "About to start" is もうすぐ始まります.'],
          ['終わります berarti selesai.', '終わります means ends.'],
          ['帰ります berarti pulang.', '帰ります means returns home.'],
          ['浴びます berarti mandi shower.', '浴びます means showers.'],
        ]
      ),
    ],
  },
  {
    id: 'V134',
    meaning: ['selesai; berakhir (intransitif)', 'to end; to finish (intransitive)'],
    usage: [
      'Verba intransitif Golongan 1 (Godan: 終わって). Subjek kegiatan ditandai が atau は (仕事が終わりました). Lawan kata langsung dari 始まる.',
      'Intransitive Group 1 (Godan: 終わって) verb. The finished event takes が or は (仕事が終わりました). Direct antonym of 始まる.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '仕事[しごと]が終[お]わる', translation: ['pekerjaan selesai', 'work finishes'] },
        { ja: 'テストが終[お]わる', translation: ['ujian berakhir', 'the test ends'] },
      ],
    },
    examples: [
      {
        context: ['Pulang kantor', 'Leaving the office'],
        ja: '今日[きょう]は五時[ごじ]に仕事[しごと]が終[お]わりました。',
        translation: ['Hari ini pekerjaan selesai pukul lima.', 'Work finished at five o’clock today.'],
      },
      {
        context: ['Setelah ujian', 'After an exam'],
        ja: 'テストが終[お]わってから友達[ともだち]とご飯[はん]を食[た]べました。',
        translation: ['Setelah ujian selesai, saya makan bersama teman.', 'After the test ended, I had a meal with friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 終わる.', 'Choose the correct reading for 終わる.'],
        '終わる',
        ['おわる', 'はじまる', 'かわる', 'すわる'],
        0,
        [
          ['Benar! 終わる dibaca おわる (selesai).', 'Correct! 終わる is read おわる (to end).'],
          ['はじまる adalah 始まる (dimulai).', 'はじまる is 始まる (to start).'],
          ['かわる adalah 変わる (berubah).', 'かわる is 変わる (to change).'],
          ['すわる adalah 座る (duduk).', 'すわる is 座る (to sit).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Semua soal sudah terjawab dan waktu pelajaran resmi habis pukul 15:00.', 'All questions are done and class officially concludes at 3:00 PM.'],
        '午後[ごご]三時[さんじ]に今日[きょう]の授業[じゅぎょう]が（　）。',
        ['終[お]わります', '起[お]きます', '読[よ]みます', '洗[あら]います'],
        0,
        [
          ['Benar! Pelajaran berakhir pukul 3 dinyatakan dengan 授業が終わります.', 'Correct! Class ending at 3 uses 授業が終わります.'],
          ['起きます berarti bangun tidur.', '起きます means wake up.'],
          ['読みます berarti membaca.', '読みます means read.'],
          ['洗います berarti mencuci.', '洗います means wash.'],
        ]
      ),
    ],
  },
  {
    id: 'V135',
    meaning: ['pergi', 'to go'],
    usage: [
      'Verba gerakan Golongan 1 (Godan) menuju lokasi menjauh dari pembicara; tujuannya ditandai に atau へ. PERHATIAN: bentuk-te dan bentuk-ta-nya TIDAK BERATURAN — 行って (いって) / 行った (いった), bukan 行いて!',
      'Movement verb toward a destination marked with に or へ (Group 1 / Godan). WATCH OUT: its te-form and past form are irregular—行って (いって) / 行った (いった), never 行いて!',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '学校[がっこう]へ行[い]く', translation: ['pergi ke sekolah', 'to go to school'] },
        { ja: '買[か]い物[もの]に行[い]く', translation: ['pergi berbelanja', 'to go shopping'] },
      ],
      trap: {
        wrong: ['行[い]いて / 行[い]いた', '行[い]いて / 行[い]いた'],
        right: ['行[い]って / 行[い]った', '行[い]って / 行[い]った'],
        note: [
          '行く adalah satu-satunya verba -く Golongan 1 yang bentuk-te-nya 行って (bukan 行いて).',
          '行く is the only Godan -く verb whose te-form is 行って (never 行いて).',
        ],
      },
    },
    examples: [
      {
        context: ['Berangkat kerja', 'Commuting'],
        ja: '毎日[まいにち]バスと電車[でんしゃ]で会社[かいしゃ]へ行[い]きます。',
        translation: ['Setiap hari saya pergi ke kantor naik bus dan kereta.', 'Every day I go to work by bus and train.'],
      },
      {
        context: ['Liburan', 'Holiday'],
        ja: '先月[せんげつ]、家族[かぞく]と北海道[ほっかいどう]へ行[い]きました。',
        translation: ['Bulan lalu saya pergi ke Hokkaido bersama keluarga.', 'Last month I went to Hokkaido with my family.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk-te (て) tidak beraturan yang benar untuk 行く.', 'Choose the correct irregular te-form of 行く.'],
        '行[い]く',
        ['行[い]って', '行[い]いて', '行[い]いで', '行[い]きて'],
        0,
        [
          ['Benar! 行く adalah pengecualian unik: 行って (いって).', 'Correct! 行く is the famous exception: 行って (いって).'],
          ['行いて adalah kesalahan umum; bentuk benarnya 行って.', '行いて is a common mistake; the right form is 行って.'],
          ['いで hanya untuk verba -ぐ.', 'いで is for -ぐ verbs.'],
          ['Tidak dibaca 行きて.', 'It is not 行きて.'],
        ]
      ),
      bilingualQ(
        ['Akhir pekan ini Anda berencana berkunjung ke supermarket dekat stasiun.', 'This weekend you plan to head to the supermarket near the station.'],
        '土曜日[どようび]にスーパーへ買[か]い物[もの]に（　）。',
        ['行[い]きます', '聞[き]きます', '書[か]きます', '着[き]ます'],
        0,
        [
          ['Benar! Pergi untuk suatu tujuan memakai 〜に行きます.', 'Correct! Going somewhere for a purpose uses 〜に行きます.'],
          ['聞きます berarti mendengar/bertanya.', '聞きます means listen/ask.'],
          ['書きます berarti menulis.', '書きます means write.'],
          ['着ます berarti memakai pakaian.', '着ます means wear.'],
        ]
      ),
    ],
  },
  {
    id: 'V136',
    meaning: ['datang', 'to come'],
    usage: [
      'Salah satu dari hanya dua verba tidak beraturan Golongan 3 (selain する). Bacaan kanji 来 berubah tergantung konjugasinya: 来る (くる), 来ます (きます), 来て (きて), 来ない (こない)!',
      'One of only two irregular Group 3 verbs (alongside する). The kanji 来 changes reading across conjugations: 来る (くる), 来ます (きます), 来て (きて), 来ない (こない)!',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]へ来[く]る', translation: ['datang ke Jepang', 'to come to Japan'] },
        { ja: '電車[でんしゃ]が来[く]る', translation: ['kereta datang', 'the train arrives'] },
      ],
      trap: {
        wrong: ['来[く]ます / 来[き]ない', '来[く]ます / 来[き]ない'],
        right: ['来[き]ます / 来[こ]ない', '来[き]ます / 来[こ]ない'],
        note: [
          'Hafalkan 3 bacaan 来: kamus くる, sopan/te きます・きて, dan negatif こない.',
          'Memorize the three readings of 来: plain くる, polite/te きます・きて, and negative こない.',
        ],
      },
    },
    examples: [
      {
        context: ['Mengundang teman', 'Inviting a friend'],
        ja: '明日[あした]、友達[ともだち]が私[わたし]の家[いえ]に遊[あそ]びに来[き]ます。',
        translation: ['Besok teman akan datang bermain ke rumah saya.', 'Tomorrow a friend is coming over to my house to hang out.'],
      },
      {
        context: ['Di peron stasiun', 'On the train platform'],
        ja: 'あ、急行[きゅうこう]電車[でんしゃ]が来[き]ましたよ。',
        translation: ['Oh, kereta ekspresnya sudah datang, lho.', 'Oh, the express train has arrived!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana bacaan bentuk negatif biasa (ない) dari 来る?', 'How is the plain negative (ない) form of 来る read?'],
        '来ない',
        ['こない', 'きない', 'くない', 'くらない'],
        0,
        [
          ['Benar! Bentuk negatif 来る selalu dibaca こない.', 'Correct! The plain negative of 来る is always read こない.'],
          ['きない adalah bentuk negatif dari 着る (tidak memakai baju).', 'きない is the negative of 着る (not wear).'],
          ['くない salah untuk 来る.', 'くない is wrong for 来る.'],
          ['くらない tidak ada dalam bahasa Jepang.', 'くらない does not exist.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda tinggal di Jepang dan menceritakan kapan pertama kali tiba di Jepang.', 'Living in Japan, you say when you first arrived here.'],
        '去年[きょねん]の四月[しがつ]にインドネシアから日本[にほん]へ（　）。',
        ['来[き]ました', '寝[ね]ました', '飲[の]みました', '読[よ]みました'],
        0,
        [
          ['Benar! Berbicara dari sudut pandang sudah berada di Jepang memakai 来ました.', 'Correct! Speaking while already in Japan uses 来ました.'],
          ['寝ました berarti tidur.', '寝ました means slept.'],
          ['飲みました berarti minum.', '飲みました means drank.'],
          ['読みました berarti membaca.', '読みました means read.'],
        ]
      ),
    ],
  },
  {
    id: 'V137',
    meaning: ['pulang; kembali ke tempat asal', 'to return home; to go back'],
    usage: [
      'Verba gerakan kembali ke rumah, kamar, atau negara asal. HATI-HATI: walaupun berakhiran -eru, 帰る adalah verba Golongan 1 (Godan): 帰ります・帰って・帰らない (bukan 帰ます)!',
      'Movement verb for returning home or to one’s country. WATCH OUT: despite ending in -eru, 帰る is a Group 1 (Godan) verb: 帰ります, 帰って, 帰らない (never 帰ます)!',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '家[いえ]へ帰[かえ]る', translation: ['pulang ke rumah', 'to go home'] },
        { ja: '国[くに]へ帰[かえ]る', translation: ['pulang ke negara asal', 'to return to one’s home country'] },
      ],
      trap: {
        wrong: ['帰[かえ]ます / 帰[かえ]て', '帰[かえ]ます / 帰[かえ]て'],
        right: ['帰[かえ]ります / 帰[かえ]って', '帰[かえ]ります / 帰[かえ]って'],
        note: [
          '帰る termasuk "verba Golongan 1 penyamar" berakhiran -eru (seperti 入る・走る・切る), sehingga wajib 帰ります・帰って.',
          '帰る is a deceptive Godan verb ending in -eru (like 入る and 走る), so it conjugates as 帰ります / 帰って.',
        ],
      },
    },
    examples: [
      {
        context: ['Pulang sekolah', 'Going home after school'],
        ja: '授業[じゅぎょう]が終[お]わったら、まっすぐ家[いえ]へ帰[かえ]ります。',
        translation: ['Begitu pelajaran selesai, saya langsung pulang ke rumah.', 'As soon as class finishes, I go straight home.'],
      },
      {
        context: ['Libur akhir tahun', 'Year-end holiday'],
        ja: '十二月[じゅうにがつ]に一度[いちど]国[くに]へ帰[かえ]る予定[よてい]です。',
        translation: ['Pada bulan Desember saya berencana pulang ke negara asal sekali.', 'I plan to return to my home country once in December.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk sopan (ます) dan bentuk-te (て) yang benar untuk 帰る.', 'Choose the correct polite and te-forms of 帰る.'],
        '帰[かえ]る',
        [
          ['帰[かえ]ります・帰[かえ]って', '帰[かえ]ります・帰[かえ]って'],
          ['帰[かえ]ます・帰[かえ]て', '帰[かえ]ます・帰[かえ]て'],
          ['帰[かえ]きます・帰[かえ]いて', '帰[かえ]きます・帰[かえ]いて'],
          ['帰[かえ]みます・帰[かえ]んで', '帰[かえ]みます・帰[かえ]んで'],
        ],
        0,
        [
          ['Benar! 帰る adalah Golongan 1 (Godan) → 帰ります・帰って.', 'Correct! 帰る is Group 1 (Godan) → 帰ります / 帰って.'],
          ['かえます・かえて adalah bentuk dari 変える (mengubah), bukan 帰る (pulang)!', 'かえます / かえて belong to 変える (to change), not 帰る (to go home)!'],
          ['Tidak berubah menjadi き/いて.', 'It does not conjugate with き/いて.'],
          ['Tidak berubah menjadi み/んで.', 'It does not conjugate with み/んで.'],
        ]
      ),
      bilingualQ(
        ['Pekerjaan kantor sudah selesai pukul 6 sore dan Anda kembali ke rumah.', 'Office work finishes at 6 PM and you head back to your house.'],
        '仕事[しごと]が終[お]わったので、これから家[いえ]へ（　）。',
        ['帰[かえ]ります', '起[お]きます', '始[はじ]まります', '浴[あ]びます'],
        0,
        [
          ['Benar! Pulang ke rumah memakai 家へ帰ります.', 'Correct! Returning home uses 家へ帰ります.'],
          ['起きます berarti bangun tidur.', '起きます means wake up.'],
          ['始まります berarti dimulai.', '始まります means begins.'],
          ['浴びます berarti mandi shower.', '浴びます means shower.'],
        ]
      ),
    ],
  },
  {
    id: 'V138',
    meaning: ['melakukan; mengerjakan', 'to do'],
    usage: [
      'Verba serbaguna Golongan 3 (tidak beraturan: します・して・しない). Selain berarti "melakukan" (宿題をする), する bergabung dengan ratusan kata benda untuk membentuk kata kerja baru (勉強する, 電話する, 散歩する).',
      'Versatile irregular Group 3 verb (します, して, しない). Means "to do" (宿題をする) and attaches to hundreds of nouns to form verbs (勉強する, 電話する, 散歩する).',
    ],
    guide: {
      pos: 'verb-3',
      register: 'neutral',
      collocations: [
        { ja: '宿題[しゅくだい]をする', translation: ['mengerjakan PR', 'to do homework'] },
        { ja: 'テニスをする', translation: ['bermain tenis', 'to play tennis'] },
      ],
    },
    examples: [
      {
        context: ['Akhir pekan', 'Weekend'],
        ja: '今度[こんど]の日曜日[にちようび]は何[なに]をしますか。',
        translation: ['Hari Minggu ini Anda mau melakukan apa?', 'What are you going to do this Sunday?'],
      },
      {
        context: ['Di kamar', 'In one’s room'],
        ja: '晩[ばん]ご飯[はん]の前[まえ]に英語[えいご]の宿題[しゅくだい]をしました。',
        translation: ['Sebelum makan malam saya mengerjakan PR bahasa Inggris.', 'I did my English homework before dinner.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan konjugasi yang benar untuk する.', 'Choose the correct conjugation set for する.'],
        'する',
        [
          ['します・して・しない', 'します・して・しない'],
          ['すります・すって・すらない', 'すります・すって・すらない'],
          ['せます・せて・せない', 'せます・せて・せない'],
          ['さます・さって・さない', 'さます・さって・さない'],
        ],
        0,
        [
          ['Benar! する adalah verba tidak beraturan Golongan 3: します・して・しない.', 'Correct! する is irregular Group 3: します, して, しない.'],
          ['すります berasal dari 擦る (menggosok), bukan する.', 'すります is from 擦る, not する.'],
          ['せます tidak ada untuk する.', 'せます is wrong for する.'],
          ['さます tidak ada untuk する.', 'さます is wrong for する.'],
        ]
      ),
      bilingualQ(
        ['Anda bermain sepak bola bersama teman-teman di lapangan kampus.', 'You play soccer with friends on the campus field.'],
        '週末[しゅうまつ]に友達[ともだち]とサッカーを（　）。',
        ['します', '飲[の]みます', '読[よ]みます', '寝[ね]ます'],
        0,
        [
          ['Benar! Olahraga permainan dalam bahasa Jepang memakai 〜をする (サッカーをします).', 'Correct! Sports use 〜をする in Japanese (サッカーをします).'],
          ['飲みます berarti minum.', '飲みます means drink.'],
          ['読みます berarti membaca.', '読みます means read.'],
          ['寝ます berarti tidur.', '寝ます means sleep.'],
        ]
      ),
    ],
  },
  {
    id: 'V139',
    meaning: ['mencuci', 'to wash'],
    usage: [
      'Verba transitif Golongan 1 (Godan berakhiran う → 洗って / 洗わない). Dipakai untuk mencuci tangan, wajah, piring, buah, maupun mobil.',
      'Transitive Group 1 (Godan ending in う → 洗って / 洗わない) verb. Used for washing hands, face, dishes, fruit, or cars.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      collocations: [
        { ja: '手[て]を洗[あら]う', translation: ['mencuci tangan', 'to wash one’s hands'] },
        { ja: '顔[かお]を洗[あら]う', translation: ['mencuci muka', 'to wash one’s face'] },
        { ja: 'お皿[さら]を洗[あら]う', translation: ['mencuci piring', 'to wash dishes'] },
      ],
    },
    examples: [
      {
        context: ['Pulang ke rumah', 'Coming home'],
        ja: '外[そと]から帰[かえ]ったら、すぐ石[せっ]けんで手[て]を洗[あら]います。',
        translation: ['Begitu pulang dari luar, saya langsung mencuci tangan dengan sabun.', 'As soon as I come home from outside, I wash my hands with soap.'],
      },
      {
        context: ['Di dapur', 'In the kitchen'],
        ja: '晩[ばん]ご飯[はん]のあとで家族[かぞく]の食器[しょっき]を洗[あら]いました。',
        translation: ['Setelah makan malam saya mencuci peralatan makan keluarga.', 'After dinner I washed the family’s dishes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk negatif biasa (ない) yang benar untuk 洗う.', 'Choose the correct plain negative (ない) form of 洗う.'],
        '洗[あら]う',
        ['洗[あら]わない', '洗[あら]あない', '洗[あら]いない', '洗[あら]らない'],
        0,
        [
          ['Benar! Verba Golongan 1 berakhiran う berubah menjadi わ di depan ない → 洗わない.', 'Correct! Godan う verbs shift to わ before ない → 洗わない.'],
          ['う menjadi わ, bukan あ.', 'う becomes わ, not あ.'],
          ['い dipakai di depan ます (洗います), bukan ない.', 'い is used before ます, not ない.'],
          ['ら hanya untuk verba berakhiran る.', 'ら is for る verbs.'],
        ]
      ),
      bilingualQ(
        ['Sebelum menyentuh makanan, Anda pergi ke wastafel membersihkan tangan.', 'Before eating, you go to the sink to clean your hands.'],
        'ご飯[はん]を食[た]べる前[まえ]に、きれいに手[て]を（　）。',
        ['洗[あら]います', '見[み]ます', '聞[き]きます', '書[か]きます'],
        0,
        [
          ['Benar! Mencuci tangan dinyatakan dengan 手を洗います.', 'Correct! Washing hands is 手を洗います.'],
          ['見ます berarti melihat.', '見ます means see.'],
          ['聞きます berarti mendengar.', '聞きます means listen.'],
          ['書きます berarti menulis.', '書きます means write.'],
        ]
      ),
    ],
  },
  {
    id: 'V140',
    meaning: ['mandi shower; menyiram tubuh', 'to take a shower; to pour over oneself'],
    usage: [
      'Verba transitif Golongan 2 (Ichidan: 浴びます・浴びて). Paling sering muncul dalam kolokasi tetap シャワーを浴びる (mandi shower). Jangan dipakai untuk berendam di bak (pakai お風呂に入る).',
      'Transitive Group 2 (Ichidan: 浴びます, 浴びて) verb. Most famous in the set phrase シャワーを浴びる (to take a shower). Do not use for soaking in a bath (use お風呂に入る).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: 'シャワーを浴[あ]びる', translation: ['mandi shower', 'to take a shower'] },
        { ja: '水[みず]を浴[あ]びる', translation: ['menyiram badan dengan air', 'to splash water over oneself'] },
      ],
      trap: {
        wrong: ['お風呂[ふろ]を浴[あ]びます', 'お風呂[ふろ]を浴[あ]びます'],
        right: ['シャワーを浴[あ]びます / お風呂[ふろ]に入[はい]ります', 'シャワーを浴[あ]びます / お風呂[ふろ]に入[はい]ります'],
        note: [
          'シャワー berpasangan dengan 浴びる, sedangkan お風呂 (bak mandi) berpasangan dengan 入る.',
          'シャワー pairs with 浴びる, while お風呂 (bathtub) pairs with 入る.',
        ],
      },
    },
    examples: [
      {
        context: ['Setelah lari pagi', 'After a morning jog'],
        ja: 'ジョギングのあとで熱[あつ]いシャワーを浴[あ]びました。',
        translation: ['Setelah joging saya mandi shower air hangat.', 'After jogging I took a hot shower.'],
      },
      {
        context: ['Musim panas', 'Summer routine'],
        ja: '夏[なつ]は暑[あつ]いので、朝[あさ]も夜[よる]もシャワーを浴[あ]びます。',
        translation: ['Karena musim panas gerah, pagi dan malam saya mandi shower.', 'Since summer is hot, I take a shower both morning and night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan verba yang paling alami untuk シャワー.', 'Choose the natural verb that pairs with シャワー.'],
        'シャワーを（　）',
        ['浴[あ]びます', '入[はい]ります', '飲[の]みます', '着[き]ます'],
        0,
        [
          ['Benar! Mandi shower selalu dinyatakan dengan シャワーを浴びる.', 'Correct! Taking a shower is always シャワーを浴びる.'],
          ['入ります berpasangan dengan お風呂に入る (bukan シャワーを).', '入ります pairs with お風呂に入る.'],
          ['飲みます berarti minum.', '飲みます means drink.'],
          ['着ます berarti mengenakan pakaian.', '着ます means put on clothes.'],
        ]
      ),
      bilingualQ(
        ['Pilih bentuk-te (て) yang benar untuk 浴びる (Golongan 2).', 'Choose the correct te-form of Group 2 verb 浴びる.'],
        '浴[あ]びる',
        ['浴[あ]びて', '浴[あ]びって', '浴[あ]んで', '浴[あ]びいて'],
        0,
        [
          ['Benar! 浴びる adalah Golongan 2 → buang る + て = 浴びて.', 'Correct! 浴びる is Group 2 → drop る + て = 浴びて.'],
          ['Tidak memakai っ karena bukan Golongan 1.', 'No っ because it is Group 2, not Group 1.'],
          ['んで untuk verba む・ぶ・ぬ.', 'んで is for む/ぶ/ぬ verbs.'],
          ['Tidak ada い tambahan.', 'There is no extra い.'],
        ]
      ),
    ],
  },
  {
    id: 'V141',
    meaning: ['mengenakan (pakaian tubuh bagian atas)', 'to wear / put on (upper-body clothes)'],
    usage: [
      'Verba transitif Golongan 2 (Ichidan: 着ます・着て・着ない). KHUSUS untuk pakaian tubuh bagian atas/seluruh badan seperti kemeja, jaket, mantel, kimono (シャツを着る). Celana/sepatu memakai 履く, topi memakai かぶる.',
      'Transitive Group 2 (Ichidan: 着ます, 着て, 着ない) verb. Specifically for upper-body or full-body clothing (shirts, jackets, coats, kimono). Pants/shoes use 履く; hats use かぶる.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      collocations: [
        { ja: 'シャツを着[き]る', translation: ['memakai kemeja', 'to put on a shirt'] },
        { ja: 'コートを着[き]る', translation: ['memakai mantel', 'to wear a coat'] },
      ],
      trap: {
        wrong: ['靴[くつ]を着[き]ます / ズボンを着[き]ます', '靴[くつ]を着[き]ます / ズボンを着[き]ます'],
        right: ['シャツを着[き]ます / 靴[くつ]を履[は]きます', 'シャツを着[き]ます / 靴[くつ]を履[は]きます'],
        note: [
          '着る hanya untuk atasan/mantel/gaun; bawahan (celana, rok, sepatu) memakai 履く (はく).',
          '着る is only for tops/coats/dresses; lower-body wear and footwear take 履く (はく).',
        ],
      },
    },
    examples: [
      {
        context: ['Cuaca dingin', 'Cold weather'],
        ja: '今日[きょう]は風[かぜ]が冷[つめ]たいので、厚[あつ]いセーターを着[き]ました。',
        translation: ['Karena angin hari ini dingin, saya memakai sweter tebal.', 'Since the wind is chilly today, I put on a thick sweater.'],
      },
      {
        context: ['Acara resmi', 'Formal occasion'],
        ja: '面接[めんせつ]の日[ひ]は黒[くろ]いスーツを着[き]て行[い]きます。',
        translation: ['Pada hari wawancara saya berangkat mengenakan setelan jas hitam.', 'On interview day I go wearing a black suit.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Benda mana yang tepat dipasangkan dengan verba 着る?', 'Which clothing item properly pairs with 着る?'],
        '（　）を着[き]る',
        ['ジャケット (jaket)', '靴[くつ] (sepatu)', '帽子[ぼうし] (topi)', '眼鏡[めがね] (kacamata)'],
        0,
        [
          ['Benar! Jaket adalah pakaian tubuh atas sehingga memakai 着る.', 'Correct! A jacket is upper-body clothing and takes 着る.'],
          ['Sepatu memakai 履く (はく).', 'Shoes take 履く.'],
          ['Topi memakai かぶる.', 'Hats take かぶる.'],
          ['Kacamata memakai かける.', 'Glasses take かける.'],
        ]
      ),
      bilingualQ(
        ['Di luar mulai turun salju saat Anda hendak berangkat ke sekolah.', 'It starts snowing outside as you get ready to leave for school.'],
        '外[そと]は雪[ゆき]ですから、暖[あたた]かいコートを（　）ください。',
        ['着[き]て', '飲[の]んで', '聞[き]いて', '休[やす]んで'],
        0,
        [
          ['Benar! Mengenakan mantel memakai コートを着てください.', 'Correct! Putting on a coat uses コートを着てください.'],
          ['飲んで berarti minum.', '飲んで means drink.'],
          ['聞いて berarti mendengar.', '聞いて means listen.'],
          ['休んで berarti beristirahat.', '休んで means rest.'],
        ]
      ),
    ],
  },
  {
    id: 'V142',
    meaning: ['sarapan (makan pagi)', 'breakfast'],
    usage: [
      'Kata benda sehari-hari yang paling umum untuk sarapan (dalam bentuk sedikit lebih formal juga disebut 朝食 ちょうしょく).',
      'Most common everyday word for breakfast (the slightly more formal synonym is 朝食 ちょうしょく).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '朝[あさ]ご飯[はん]を食[た]べる', translation: ['makan sarapan', 'to eat breakfast'] },
        { ja: '朝[あさ]ご飯[はん]を作[つく]る', translation: ['membuat sarapan', 'to make breakfast'] },
      ],
    },
    examples: [
      {
        context: ['Di dapur pagi hari', 'Morning kitchen'],
        ja: '毎朝[まいあさ]パンと卵[たまご]の朝[あさ]ご飯[はん]を食[た]べます。',
        translation: ['Setiap pagi saya sarapan roti dan telur.', 'Every morning I eat bread and eggs for breakfast.'],
      },
      {
        context: ['Terburu-buru', 'In a hurry'],
        ja: '今朝[けさ]は寝坊[ねぼう]して、朝[あさ]ご飯[はん]を食[た]べられませんでした。',
        translation: ['Pagi ini saya kesiangan sehingga tidak sempat sarapan.', 'This morning I overslept and could not eat breakfast.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 朝ご飯.', 'Choose the correct reading for 朝ご飯.'],
        '朝ご飯',
        ['あさごはん', 'あさめし', 'ちょうごはん', 'ひるごはん'],
        0,
        [
          ['Benar! 朝 (あさ) + ご飯 (ごはん) = あさごはん.', 'Correct! 朝ご飯 is read あさごはん.'],
          ['あさめし adalah bentuk sangat kasual (朝飯).', 'あさめし is very casual slang (朝飯).'],
          ['Tidak dibaca ちょうごはん.', 'It is not read ちょうごはん.'],
          ['ひるごはん adalah 昼ご飯 (makan siang).', 'ひるごはん is 昼ご飯 (lunch).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda bangun pukul 6:30 lalu makan roti panggang dan susu sebelum ke sekolah.', 'You wake up at 6:30 and eat toast with milk before school.'],
        '七時[しちじ]に家族[かぞく]と（　）を食[た]べてから学校[がっこう]へ行[い]きます。',
        ['朝[あさ]ご飯[はん]', '晩[ばん]ご飯[はん]', 'お風呂[ふろ]', '歯磨[はみが]き'],
        0,
        [
          ['Benar! Makan pukul 7 sebelum sekolah adalah 朝ご飯.', 'Correct! Eating at 7 AM before school is 朝ご飯.'],
          ['晩ご飯 adalah makan malam.', '晩ご飯 is dinner.'],
          ['お風呂 adalah bak mandi.', 'お風呂 is bath.'],
          ['歯磨き adalah gosok gigi.', '歯磨き is brushing teeth.'],
        ]
      ),
    ],
  },
  {
    id: 'V143',
    meaning: ['makan siang', 'lunch'],
    usage: [
      'Kata benda sehari-hari untuk makan siang. Versi lebih formalnya adalah 昼食 (ちゅうしょく).',
      'Everyday word for lunch. Its more formal equivalent is 昼食 (ちゅうしょく).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '昼[ひる]ご飯[はん]を食[た]べる', translation: ['makan siang', 'to eat lunch'] },
        { ja: '昼[ひる]ご飯[はん]を持[も]ってくる', translation: ['membawa bekal makan siang', 'to bring lunch'] },
      ],
    },
    examples: [
      {
        context: ['Di kampus', 'On campus'],
        ja: '十二時[じゅうにじ]になったら、みんなで昼[ひる]ご飯[はん]を食[た]べに行[い]きましょう。',
        translation: ['Begitu pukul dua belas, mari kita pergi makan siang bersama.', 'When it hits twelve, let’s all go eat lunch together.'],
      },
      {
        context: ['Menghemat biaya', 'Saving money'],
        ja: 'たいてい家[いえ]から昼[ひる]ご飯[はん]のお弁当[べんとう]を持[も]って行[い]きます。',
        translation: ['Biasanya saya membawa bekal makan siang dari rumah.', 'I usually bring a packed lunch from home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 昼ご飯.', 'Choose the meaning of 昼ご飯.'],
        '昼ご飯',
        [
          ['makan siang', 'lunch'],
          ['sarapan', 'breakfast'],
          ['makan malam', 'dinner'],
          ['camilan sore', 'afternoon snack'],
        ],
        0,
        [
          ['Benar! 昼 (siang) + ご飯 (makanan) = makan siang.', 'Correct! 昼 (noon) + ご飯 (meal) = lunch.'],
          ['Sarapan adalah 朝ご飯.', 'Breakfast is 朝ご飯.'],
          ['Makan malam adalah 晩ご飯.', 'Dinner is 晩ご飯.'],
          ['Camilan adalah おやつ.', 'A snack is おやつ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Pukul 12:15 di jam istirahat kerja, Anda pergi ke restoran ramen di seberang kantor.', 'At 12:15 during work break, you walk to a ramen shop across the street.'],
        '昼[ひる]休[やす]みに同僚[どうりょう]と（　）を食[た]べました。',
        ['昼[ひる]ご飯[はん]', '朝[あさ]ご飯[はん]', 'ラジオ', 'シャワー'],
        0,
        [
          ['Benar! Makan di jam istirahat siang adalah 昼ご飯.', 'Correct! The meal eaten on lunch break is 昼ご飯.'],
          ['朝ご飯 adalah sarapan pagi.', '朝ご飯 is breakfast.'],
          ['ラジオ adalah radio.', 'ラジオ is radio.'],
          ['シャワー adalah shower.', 'シャワー is shower.'],
        ]
      ),
    ],
  },
  {
    id: 'V144',
    meaning: ['makan malam', 'dinner; supper'],
    usage: [
      'Kata benda sehari-hari untuk makan malam (juga sering disebut 夕ご飯 ゆうごはん atau secara formal 夕食 ゆうしょく).',
      'Everyday word for dinner (also commonly 夕ご飯 or formally 夕食).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '晩[ばん]ご飯[はん]を作[つく]る', translation: ['memasak makan malam', 'to cook dinner'] },
        { ja: '晩[ばん]ご飯[はん]のあとで', translation: ['setelah makan malam', 'after dinner'] },
      ],
    },
    examples: [
      {
        context: ['Di rumah', 'At home'],
        ja: '今日[きょう]の晩[ばん]ご飯[はん]は魚[さかな]とみそ汁[しる]です。',
        translation: ['Makan malam hari ini adalah ikan dan sup miso.', 'Tonight’s dinner is fish and miso soup.'],
      },
      {
        context: ['Membantu keluarga', 'Helping family'],
        ja: '夕方[ゆうがた]六時[ろくじ]から母[はは]と一緒[いっしょ]に晩[ばん]ご飯[はん]を作[つく]ります。',
        translation: ['Mulai pukul enam sore saya memasak makan malam bersama ibu.', 'From six in the evening I cook dinner together with my mother.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 晩ご飯.', 'Choose the correct reading for 晩ご飯.'],
        '晩ご飯',
        ['ばんごはん', 'よるごはん', 'あさごはん', 'ひるごはん'],
        0,
        [
          ['Benar! 晩 (ばん) + ご飯 (ごはん) = ばんごはん.', 'Correct! 晩ご飯 is read ばんごはん.'],
          ['よるごはん ditulis 夜ご飯 (juga dipakai, tetapi kanji ini 晩 = ばん).', 'よるごはん is written 夜ご飯; this kanji 晩 is read ばん.'],
          ['あさごはん adalah 朝ご飯.', 'あさごはん is 朝ご飯.'],
          ['ひるごはん adalah 昼ご飯.', 'ひるごはん is 昼ご飯.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Setelah pulang kerja pukul 7 malam, Anda makan bersama keluarga di meja makan.', 'After getting home at 7 PM, you eat with your family at the table.'],
        '夜[よる]七時[しちじ]に家族[かぞく]みんなで（　）を食[た]べます。',
        ['晩[ばん]ご飯[はん]', '朝[あさ]ご飯[はん]', 'ニュース', '音楽[おんがく]'],
        0,
        [
          ['Benar! Makan pukul 7 malam adalah 晩ご飯.', 'Correct! Eating at 7 PM is 晩ご飯.'],
          ['朝ご飯 adalah sarapan pagi.', '朝ご飯 is breakfast.'],
          ['ニュース adalah berita.', 'ニュース is news.'],
          ['音楽 adalah musik.', '音楽 is music.'],
        ]
      ),
    ],
  },
  {
    id: 'V145',
    meaning: ['nasi; makanan (hidangan)', 'cooked rice; a meal'],
    usage: [
      'Memiliki dua arti besar: (1) nasi matang (berbeda dari beras mentah 米 こめ), dan (2) hidangan/makan secara umum (ご飯を食べに行く = pergi makan).',
      'Has two major meanings: (1) cooked rice (distinct from raw rice 米), and (2) a meal in general (ご飯を食べに行く = go out for a meal).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'ご飯[はん]を炊[た]く', translation: ['menanak nasi', 'to cook rice'] },
        { ja: 'ご飯[はん]を食[た]べに行[い]く', translation: ['pergi makan bersama', 'to go out for a meal'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'すみません、ご飯[はん]をもう一杯[いっぱい]ください。',
        translation: ['Permisi, tolong tambah semangkuk nasi lagi.', 'Excuse me, may I have one more bowl of rice?'],
      },
      {
        context: ['Mengajak teman', 'Inviting a friend'],
        ja: '仕事[しごと]のあとで一緒[いっしょ]にご飯[はん]を食[た]べませんか。',
        translation: ['Setelah kerja, maukah kita makan bersama?', 'Would you like to grab a meal together after work?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa dua arti utama dari kata ご飯[はん]?', 'What are the two main meanings of ご飯[はん]?'],
        'ご飯[はん]',
        [
          ['nasi matang dan makanan/hidangan secara umum', 'cooked rice and a meal in general'],
          ['beras mentah dan tepung terigu', 'raw rice and wheat flour'],
          ['air minum dan teh hijau', 'drinking water and green tea'],
          ['roti tawar dan mentega', 'sliced bread and butter'],
        ],
        0,
        [
          ['Benar! ご飯 merujuk nasi matang sekaligus waktu makan/hidangan.', 'Correct! ご飯 refers to both cooked rice and a meal in general.'],
          ['Beras mentah disebut お米 (おこめ).', 'Raw rice is お米.'],
          ['Minuman tidak disebut ご飯.', 'Drinks are not called ご飯.'],
          ['Roti disebut パン.', 'Bread is パン.'],
        ]
      ),
      bilingualQ(
        ['Ibu memanggil anak-anak ke ruang makan karena hidangan sudah siap.', 'Mom calls the kids to the dining room because dinner is ready.'],
        '（　）ができましたよ。早[はや]く手[て]を洗[あら]ってください。',
        ['ご飯[はん]', 'テレビ', '部屋[へや]', '歯[は]'],
        0,
        [
          ['Benar! 「ご飯ができました」 adalah ungkapan alami "Makanannya sudah siap!".', 'Correct! 「ご飯ができました」 naturally means "Food/Dinner is ready!"'],
          ['テレビ adalah televisi.', 'テレビ is television.'],
          ['部屋 adalah kamar.', '部屋 is room.'],
          ['歯 adalah gigi.', '歯 is teeth.'],
        ]
      ),
    ],
  },
  {
    id: 'V146',
    meaning: ['pancuran; mandi shower', 'shower'],
    usage: [
      'Menyebut alat pancuran maupun aktivitas mandi cepat di bawah pancuran. Selalu dipasangkan dengan verba 浴びる (シャワーを浴びる).',
      'Refers to a shower fixture or taking a shower. Always pairs with the verb 浴びる (シャワーを浴びる).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'シャワーを浴[あ]びる', translation: ['mandi shower', 'to take a shower'] },
        { ja: 'シャワーを止[と]める', translation: ['mematikan keran shower', 'to turn off the shower'] },
      ],
    },
    examples: [
      {
        context: ['Pagi sibuk', 'Busy morning'],
        ja: '朝[あさ]は時間[じかん]がないので、五分[ごふん]だけシャワーを浴[あ]びます。',
        translation: ['Pagi hari tidak banyak waktu, jadi saya mandi shower lima menit saja.', 'I do not have much time in the morning, so I just take a five-minute shower.'],
      },
      {
        context: ['Di penginapan', 'At a hotel'],
        ja: 'この部屋[へや]はバスタブがなく、シャワーだけです。',
        translation: ['Kamar ini tidak punya bak berendam, hanya shower saja.', 'This room has no bathtub—only a shower.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata シャワー.', 'Choose the meaning of シャワー.'],
        'シャワー',
        [
          ['pancuran; mandi shower', 'shower'],
          ['bak berendam air panas', 'soaking bathtub'],
          ['sikat gigi', 'toothbrush'],
          ['handuk mandi', 'bath towel'],
        ],
        0,
        [
          ['Benar! シャワー berarti pancuran / mandi shower.', 'Correct! シャワー means shower.'],
          ['Bak berendam adalah お風呂 / バスタブ.', 'A soaking tub is お風呂 / バスタブ.'],
          ['Sikat gigi adalah 歯ブラシ.', 'A toothbrush is 歯ブラシ.'],
          ['Handuk adalah タオル.', 'A towel is タオル.'],
        ]
      ),
      bilingualQ(
        ['Setelah pulang dari latihan futsal berkeringat, Anda langsung membilas tubuh di kamar mandi.', 'Sweaty after futsal practice, you rinse off right away in the bathroom.'],
        '汗[あせ]をかいたので、すぐ（　）を浴[あ]びたいです。',
        ['シャワー', 'ラジオ', 'ニュース', '朝[あさ]ご飯[はん]'],
        0,
        [
          ['Benar! Verba 浴びる berpasangan langsung dengan シャワー.', 'Correct! The verb 浴びる directly pairs with シャワー.'],
          ['ラジオ adalah radio.', 'ラジオ is radio.'],
          ['ニュース adalah berita.', 'ニュース is news.'],
          ['朝ご飯 adalah sarapan.', '朝ご飯 is breakfast.'],
        ]
      ),
    ],
  },
  {
    id: 'V147',
    meaning: ['bak mandi; mandi berendam', 'bath; bathtub'],
    usage: [
      'Menyebut ruang/bak mandi berendam khas Jepang. Selalu memakai awalan halus お dan berpasangan dengan verba 入る (お風呂に入る = mandi berendam), bukan 浴びる.',
      'Refers to a Japanese bath/bathtub. Normally takes the polite prefix お and pairs with 入る (お風呂に入る = take a bath), not 浴びる.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お風呂[ふろ]に入[はい]る', translation: ['mandi berendam', 'to take a bath'] },
        { ja: 'お風呂[ふろ]を沸[わ]かす', translation: ['menghangatkan air bak mandi', 'to heat up the bath'] },
      ],
    },
    examples: [
      {
        context: ['Malam musim dingin', 'Winter evening'],
        ja: '寒[さむ]い日[ひ]は温[あたた]かいお風呂[ふろ]に入[はい]ると気持[きも]ちがいいです。',
        translation: ['Di hari dingin, berendam di bak mandi hangat rasanya sangat nyaman.', 'On cold days, soaking in a warm bath feels wonderful.'],
      },
      {
        context: ['Di rumah', 'At home'],
        ja: '晩[ばん]ご飯[はん]のあとでゆっくりお風呂[ふろ]に入[はい]りました。',
        translation: ['Setelah makan malam saya berendam santai di bak mandi.', 'After dinner I took a relaxing bath.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan verba yang tepat untuk お風呂.', 'Choose the correct verb that pairs with お風呂.'],
        'お風呂[ふろ]に（　）',
        ['入[はい]ります', '浴[あ]びます', '洗[あら]います', '着[き]ます'],
        0,
        [
          ['Benar! "Mandi berendam" selalu memakai お風呂に入る.', 'Correct! "Taking a bath" is always お風呂に入る.'],
          ['浴びます hanya dipakai untuk シャワーを浴びる.', '浴びます is used for シャワーを浴びる.'],
          ['洗います berarti mencuci (membersihkan bak mandi: お風呂を洗う).', '洗います means to scrub/wash the tub itself (お風呂を洗う).'],
          ['着ます berarti memakai baju.', '着ます means to wear clothes.'],
        ]
      ),
      bilingualQ(
        ['Karena tubuh sangat lelah dan kedinginan, Anda ingin berendam air hangat sebelum tidur.', 'Tired and chilled, you want to soak in warm water before bed.'],
        '寝[ね]る前[まえ]にゆっくり（　）に入[はい]ります。',
        ['お風呂[ふろ]', 'テレビ', '歯[は]', '音楽[おんがく]'],
        0,
        [
          ['Benar! Berendam hangat dinyatakan dengan お風呂に入ります.', 'Correct! Soaking in a bath is お風呂に入ります.'],
          ['テレビ adalah televisi.', 'テレビ is television.'],
          ['歯 adalah gigi.', '歯 is teeth.'],
          ['音楽 adalah musik.', '音楽 is music.'],
        ]
      ),
    ],
  },
  {
    id: 'V148',
    meaning: ['gigi', 'tooth; teeth'],
    usage: [
      'Menyebut gigi manusia atau hewan (beraksen Atamadaka (1) は↓, berbeda dari 葉 (0) daun yang datar). Sangat sering muncul dalam frasa 歯を磨く (menggosok gigi).',
      'Refers to tooth/teeth (Atamadaka (1) は↓, distinguishing it from Heiban 葉 (0) leaf). Very common in 歯を磨く (to brush one’s teeth).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '歯[は]を磨[みが]く', translation: ['menggosok gigi', 'to brush one’s teeth'] },
        { ja: '歯[は]が痛[いた]い', translation: ['sakit gigi', 'to have a toothache'] },
      ],
      nuance: [
        {
          compareTerm: '葉',
          compareReading: 'は',
          diff: [
            '歯 (gigi) beraksen Atamadaka (1) は↓, sedangkan 葉 (daun) beraksen Heiban (0) は.',
            '歯 (tooth) is Atamadaka (1) は↓, while 葉 (leaf) is Heiban (0) は.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Kebersihan diri', 'Personal hygiene'],
        ja: 'ご飯[はん]を食[た]べたら、いつも歯[は]を磨[みが]きます。',
        translation: ['Setelah makan saya selalu menggosok gigi.', 'After eating, I always brush my teeth.'],
      },
      {
        context: ['Sakit gigi', 'Toothache'],
        ja: '昨日[きのう]から歯[は]が痛[いた]いので、歯医者[はいしゃ]へ行[い]きます。',
        translation: ['Sejak kemarin gigi saya sakit, jadi saya pergi ke dokter gigi.', 'My tooth has hurt since yesterday, so I am going to the dentist.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 歯.', 'Choose the correct reading for 歯.'],
        '歯',
        ['は', 'め', 'て', 'くち'],
        0,
        [
          ['Benar! 歯 dibaca は (gigi).', 'Correct! 歯 is read は (tooth/teeth).'],
          ['め adalah 目 (mata).', 'め is 目 (eye).'],
          ['て adalah 手 (tangan).', 'て is 手 (hand).'],
          ['くち adalah 口 (mulut).', 'くち is 口 (mouth).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Sebelum tidur malam Anda pergi ke wastafel menyikat gigi.', 'Before bed you go to the sink to brush your teeth.'],
        '毎晩[まいばん]寝[ね]る前[まえ]に（　）を磨[みが]きます。',
        ['歯[は]', '家[いえ]', '部屋[へや]', 'ニュース'],
        0,
        [
          ['Benar! Kolokasi tetapnya adalah 歯を磨く (menggosok gigi).', 'Correct! The fixed collocation is 歯を磨く (brush one’s teeth).'],
          ['家 berarti rumah.', '家 means house.'],
          ['部屋 berarti kamar.', '部屋 means room.'],
          ['ニュース berarti berita.', 'ニュース means news.'],
        ]
      ),
    ],
  },
  {
    id: 'V149',
    meaning: ['menggosok gigi; sikat gigi (kegiatan)', 'brushing one’s teeth'],
    usage: [
      'Kata benda kegiatan menggosok gigi (juga bisa ditambah する: 歯磨きをする). Perhatikan rendaku: 歯 (は) + 磨き (みがき) = はみがき.',
      'Noun referring to the act of brushing one’s teeth (often used with する: 歯磨きをする). Read はみがき.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '歯磨[はみが]きをする', translation: ['menggosok gigi', 'to brush one’s teeth'] },
        { ja: '歯磨[はみが]き粉[こ]', translation: ['pasta gigi (odol)', 'toothpaste'] },
      ],
    },
    examples: [
      {
        context: ['Pagi hari', 'In the morning'],
        ja: '朝[あさ]ご飯[はん]のあとで歯磨[はみが]きをしてから家[いえ]を出[で]ます。',
        translation: ['Setelah sarapan saya menggosok gigi dulu lalu berangkat keluar rumah.', 'After breakfast I brush my teeth and then leave the house.'],
      },
      {
        context: ['Di minimarket', 'At a convenience store'],
        ja: '旅行[りょこう]のために小[ちい]さい歯磨[はみが]きセットを買[か]いました。',
        translation: ['Saya membeli set sikat dan pasta gigi kecil untuk perjalanan.', 'I bought a travel-sized toothbrush and toothpaste kit for my trip.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 歯磨き.', 'Choose the correct reading for 歯磨き.'],
        '歯磨き',
        ['はみがき', 'はかき', 'しみき', 'はふき'],
        0,
        [
          ['Benar! 歯 (は) + 磨き (みがき) = はみがき.', 'Correct! 歯磨き is read はみがき.'],
          ['磨く dibaca みがく, bukan かく.', '磨く is read みがく, not かく.'],
          ['Kata ini memakai kun’yomi はみがき.', 'This word uses the kun’yomi はみがき.'],
          ['Bukan はふき.', 'Not はふき.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Ibu mengingatkan anak kecilnya membersihkan gigi sebelum naik kasur.', 'A mother reminds her young child to clean their teeth before bed.'],
        '寝[ね]る前[まえ]にもう（　）をしましたか。',
        ['歯磨[はみが]き', '昼[ひる]ご飯[はん]', 'テレビ', '音楽[おんがく]'],
        0,
        [
          ['Benar! Kegiatan menggosok gigi dinyatakan dengan 歯磨きをする.', 'Correct! Brushing teeth as an activity is 歯磨きをする.'],
          ['昼ご飯 adalah makan siang.', '昼ご飯 is lunch.'],
          ['テレビ memakai 見る, bukan する.', 'テレビ takes 見る, not する.'],
          ['音楽 memakai 聞く.', '音楽 takes 聞く.'],
        ]
      ),
    ],
  },
  {
    id: 'V150',
    meaning: ['televisi', 'television; TV'],
    usage: [
      'Singkatan dari テレヴィジョン. Dipasangkan dengan 見る (menonton TV), つける (menyalakan TV), dan 消す (mematikan TV).',
      'Short for television. Pairs with 見る (watch TV), つける (turn on the TV), and 消す (turn off the TV).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'テレビを見[み]る', translation: ['menonton televisi', 'to watch TV'] },
        { ja: 'テレビを消[け]す', translation: ['mematikan televisi', 'to turn off the TV'] },
      ],
    },
    examples: [
      {
        context: ['Bersantai di rumah', 'Relaxing at home'],
        ja: '日曜日[にちようび]の夜[よる]は家族[かぞく]でテレビのドラマを見[み]ます。',
        translation: ['Minggu malam saya menonton drama TV bersama keluarga.', 'On Sunday nights I watch a TV drama with my family.'],
      },
      {
        context: ['Belajar fokus', 'Focusing on study'],
        ja: '勉強[べんきょう]する時[とき]はテレビを消[け]します。',
        translation: ['Saat belajar saya mematikan televisi.', 'I turn off the TV when I study.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata テレビ.', 'Choose the meaning of テレビ.'],
        'テレビ',
        [
          ['televisi', 'television'],
          ['radio', 'radio'],
          ['telepon', 'telephone'],
          ['berita', 'news'],
        ],
        0,
        [
          ['Benar! テレビ berarti televisi.', 'Correct! テレビ means television.'],
          ['Radio adalah ラジオ.', 'Radio is ラジオ.'],
          ['Telepon adalah 電話.', 'Telephone is 電話.'],
          ['Berita adalah ニュース.', 'News is ニュース.'],
        ]
      ),
      bilingualQ(
        ['Anda menyalakan layar di ruang keluarga untuk menonton pertandingan sepak bola.', 'You turn on the screen in the living room to watch a soccer match.'],
        '居間[いま]で（　）をつけてサッカーの試合[しあい]を見[み]ました。',
        ['テレビ', 'お風呂[ふろ]', '朝[あさ]ご飯[はん]', '歯[は]'],
        0,
        [
          ['Benar! Menyalakan TV untuk menonton pertandingan memakai テレビをつける.', 'Correct! Turning on the TV to watch a match uses テレビをつける.'],
          ['お風呂 adalah bak mandi.', 'お風呂 is a bath.'],
          ['朝ご飯 adalah sarapan.', '朝ご飯 is breakfast.'],
          ['歯 adalah gigi.', '歯 is teeth.'],
        ]
      ),
    ],
  },
  {
    id: 'V151',
    meaning: ['radio', 'radio'],
    usage: [
      'Menyebut pesawat radio maupun siaran radio (seperti ラジオ体操 = senam radio khas Jepang). Selalu berpasangan dengan 聞く (mendengarkan).',
      'Refers to a radio or radio broadcast (e.g., ラジオ体操, radio calisthenics). Pairs with 聞く (listen).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ラジオを聞[き]く', translation: ['mendengarkan radio', 'to listen to the radio'] },
        { ja: 'ラジオ番組[ばんぐみ]', translation: ['acara radio', 'radio program'] },
      ],
    },
    examples: [
      {
        context: ['Mengemudi', 'Driving'],
        ja: '車[くるま]を運転[うんてん]しながらよくラジオを聞[き]きます。',
        translation: ['Sambil menyetir mobil saya sering mendengarkan radio.', 'I often listen to the radio while driving.'],
      },
      {
        context: ['Latihan menyimak', 'Listening practice'],
        ja: '毎朝[まいあさ]NHKのラジオで日本語[にほんご]のニュースを聞[き]いています。',
        translation: ['Setiap pagi saya mendengarkan berita bahasa Jepang di radio NHK.', 'Every morning I listen to Japanese news on NHK radio.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Verba mana yang tepat dipasangkan dengan ラジオ?', 'Which verb naturally pairs with ラジオ?'],
        'ラジオを（　）',
        ['聞[き]く', '見[み]る', '食[た]べる', '着[き]る'],
        0,
        [
          ['Benar! Radio adalah media suara sehingga memakai 聞く.', 'Correct! Radio is audio media, so it takes 聞く.'],
          ['見る untuk media gambar seperti televisi.', '見る is for visual media like TV.'],
          ['食べる berarti makan.', '食べる means eat.'],
          ['着る berarti memakai baju.', '着る means wear clothes.'],
        ]
      ),
      bilingualQ(
        ['Sambil memasak di dapur tanpa menatap layar, Anda mendengarkan siaran musik FM.', 'While cooking without looking at a screen, you tune in to an FM broadcast.'],
        '料理[りょうり]をしながら（　）の音楽[おんがく]番組[ばんぐみ]を聞[き]きます。',
        ['ラジオ', 'シャワー', '歯磨[はみが]き', '晩[ばん]ご飯[はん]'],
        0,
        [
          ['Benar! Siaran audio tanpa layar adalah ラジオ.', 'Correct! A screen-free audio broadcast is ラジオ.'],
          ['シャワー adalah pancuran mandi.', 'シャワー is shower.'],
          ['歯磨き adalah menggosok gigi.', '歯磨き is brushing teeth.'],
          ['晩ご飯 adalah makan malam.', '晩ご飯 is dinner.'],
        ]
      ),
    ],
  },
  {
    id: 'V152',
    meaning: ['musik', 'music'],
    usage: [
      'Menyebut seni musik atau lagu secara umum (gabungan 音 suara + 楽 menyenangkan). Berpasangan dengan 聞く (mendengarkan musik).',
      'Means music in general (combining 音 sound + 楽 enjoyment). Pairs with 聞く (listen to music).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '音楽[おんがく]を聞[き]く', translation: ['mendengarkan musik', 'to listen to music'] },
        { ja: 'クラシック音楽[おんがく]', translation: ['musik klasik', 'classical music'] },
      ],
    },
    examples: [
      {
        context: ['Hobi', 'Hobbies'],
        ja: '私[わたし]の趣味[しゅみ]は静[しず]かな音楽[おんがく]を聞[き]くことです。',
        translation: ['Hobi saya adalah mendengarkan musik yang tenang.', 'My hobby is listening to calm music.'],
      },
      {
        context: ['Di kafe', 'At a café'],
        ja: 'このカフェはいつも気持[きも]ちのいい音楽[おんがく]が流[なが]れています。',
        translation: ['Di kafe ini selalu mengalun musik yang nyaman didengar.', 'Pleasant music is always playing in this café.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 音楽.', 'Choose the correct reading for 音楽.'],
        '音楽',
        ['おんがく', 'おとらく', 'おんらく', 'おんかく'],
        0,
        [
          ['Benar! 音 (おん) + 楽 (がく) = おんがく.', 'Correct! 音楽 is read おんがく.'],
          ['Kata majemuk ini memakai on’yomi おんがく.', 'This compound uses on’yomi おんがく.'],
          ['楽 dalam 音楽 dibaca がく, bukan らく.', '楽 in 音楽 is read がく, not らく.'],
          ['楽 bersuara がく, bukan かく.', '楽 is voiced がく, not かく.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda memakai headphone di bus untuk menikmati lagu favorit.', 'You put on headphones on the bus to enjoy your favorite songs.'],
        'イヤホンで好[す]きな（　）を聞[き]きながら帰[かえ]ります。',
        ['音楽[おんがく]', '部屋[へや]', '朝[あさ]ご飯[はん]', 'お風呂[ふろ]'],
        0,
        [
          ['Benar! Yang didengarkan lewat earphone adalah 音楽.', 'Correct! What you listen to on earphones is 音楽.'],
          ['部屋 berarti kamar.', '部屋 means room.'],
          ['朝ご飯 berarti sarapan.', '朝ご飯 means breakfast.'],
          ['お風呂 berarti bak mandi.', 'お風呂 means bath.'],
        ]
      ),
    ],
  },
  {
    id: 'V153',
    meaning: ['berita', 'news'],
    usage: [
      'Menyebut siaran atau kabar berita (di TV, radio, maupun internet). Dapat dipasangkan dengan 見る (menonton/membaca berita), 聞く (mendengar berita), atau 読む (membaca berita).',
      'Refers to news (on TV, radio, or online). Pairs with 見る (watch/check), 聞く (hear), or 読む (read).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ニュースを見[み]る', translation: ['menonton berita', 'to watch the news'] },
        { ja: '最新[さいしん]のニュース', translation: ['berita terbaru', 'the latest news'] },
      ],
    },
    examples: [
      {
        context: ['Mengecek kabar dunia', 'Checking world events'],
        ja: '毎朝[まいあさ]七時[しちじ]のニュースを見[み]てから出[で]かけます。',
        translation: ['Setiap pagi saya menonton berita pukul tujuh dulu lalu berangkat.', 'Every morning I watch the seven o’clock news before heading out.'],
      },
      {
        context: ['Kabar baik', 'Good news'],
        ja: '今日[きょう]、友達[ともだち]からうれしいニュースを聞[き]きました。',
        translation: ['Hari ini saya mendengar kabar gembira dari teman.', 'Today I heard happy news from a friend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata ニュース.', 'Choose the meaning of ニュース.'],
        'ニュース',
        [
          ['berita', 'news'],
          ['musik', 'music'],
          ['rumah', 'house'],
          ['sarapan', 'breakfast'],
        ],
        0,
        [
          ['Benar! ニュース berasal dari bahasa Inggris "news".', 'Correct! ニュース comes from English "news".'],
          ['Musik adalah 音楽.', 'Music is 音楽.'],
          ['Rumah adalah 家.', 'House is 家.'],
          ['Sarapan adalah 朝ご飯.', 'Breakfast is 朝ご飯.'],
        ]
      ),
      bilingualQ(
        ['Anda ingin tahu informasi gempa bumi dan cuaca terbaru di Jepang hari ini.', 'You want to check today’s latest earthquake and weather updates in Japan.'],
        'インターネットで今日[きょう]の日本[にほん]の（　）を読[よ]みました。',
        ['ニュース', 'シャワー', '歯[は]', '昼[ひる]ご飯[はん]'],
        0,
        [
          ['Benar! Informasi terkini dibaca di ニュース.', 'Correct! Current updates are read in the ニュース.'],
          ['シャワー adalah shower.', 'シャワー is shower.'],
          ['歯 adalah gigi.', '歯 is teeth.'],
          ['昼ご飯 adalah makan siang.', '昼ご飯 is lunch.'],
        ]
      ),
    ],
  },
  {
    id: 'V154',
    meaning: ['rumah', 'house; home'],
    usage: [
      'Menyebut bangunan rumah maupun tempat tinggal. Saat berbicara santai tentang "rumah/keluarga sendiri", penutur Jepang juga sering membaca kanji ini sebagai うち.',
      'Refers to a house or dwelling. When speaking warmly about one’s own home or family, Japanese speakers often read the same kanji as うち.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '家[いえ]へ帰[かえ]る', translation: ['pulang ke rumah', 'to go home'] },
        { ja: '家[いえ]で休[やす]む', translation: ['beristirahat di rumah', 'to rest at home'] },
      ],
      nuance: [
        {
          compareTerm: 'うち',
          diff: [
            '家 (いえ) menekankan bangunan fisik rumah, sedangkan うち menekankan nuansa "rumah sendiri / keluarga / ruang pribadi".',
            '家 (いえ) focuses on the physical house, while うち conveys the warmth of "my home / my family".',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Lokasi tempat tinggal', 'Home location'],
        ja: '私[わたし]の家[いえ]は駅[えき]から歩[ある]いて十分[じゅっぷん]です。',
        translation: ['Rumah saya berjarak sepuluh menit jalan kaki dari stasiun.', 'My house is a ten-minute walk from the station.'],
      },
      {
        context: ['Hari hujan', 'Rainy day'],
        ja: '雨[あめ]が強[つよ]いので、今日[きょう]はずっと家[いえ]にいます。',
        translation: ['Karena hujannya deras, hari ini saya di rumah terus.', 'Since it is raining hard, I am staying home all day today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan standar untuk kanji 家.', 'Choose the standard reading for 家.'],
        '家',
        ['いえ', 'へや', 'まど', 'くに'],
        0,
        [
          ['Benar! 家 dibaca いえ (rumah).', 'Correct! 家 is read いえ (house).'],
          ['へや adalah 部屋 (kamar).', 'へや is 部屋 (room).'],
          ['まど adalah 窓 (jendela).', 'まど is 窓 (window).'],
          ['くに adalah 国 (negara).', 'くに is 国 (country).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda lupa membawa payung di tempat tinggal sendiri sebelum berangkat.', 'You left your umbrella behind at your residence before leaving.'],
        '朝[あさ]、急[いそ]いでいたので、（　）に傘[かさ]を忘[わす]れました。',
        ['家[いえ]', 'ご飯[はん]', '音楽[おんがく]', '歯磨[はみが]き'],
        0,
        [
          ['Benar! Tempat tinggal tempat Anda meninggalkan payung adalah 家.', 'Correct! The residence where you left your umbrella is 家.'],
          ['ご飯 adalah nasi/makanan.', 'ご飯 is meal/rice.'],
          ['音楽 adalah musik.', '音楽 is music.'],
          ['歯磨き adalah gosok gigi.', '歯磨き is brushing teeth.'],
        ]
      ),
    ],
  },
  {
    id: 'V155',
    meaning: ['kamar; ruangan', 'room'],
    usage: [
      'Menyebut kamar pribadi, kamar apartemen/hotel, atau ruangan di dalam rumah. Bacaannya khusus (jukujikun): へや.',
      'Refers to a bedroom, apartment room, hotel room, or room in a house. Has the special reading へや.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '部屋[へや]を掃除[そうじ]する', translation: ['membersihkan kamar', 'to clean one’s room'] },
        { ja: '自分[じぶん]の部屋[へや]', translation: ['kamar sendiri', 'one’s own room'] },
      ],
    },
    examples: [
      {
        context: ['Hari Minggu pagi', 'Sunday morning'],
        ja: '週末[しゅうまつ]に自分[じぶん]の部屋[へや]をきれいに掃除[そうじ]しました。',
        translation: ['Pada akhir pekan saya membersihkan kamar saya sampai rapi.', 'Over the weekend I cleaned my room neatly.'],
      },
      {
        context: ['Mencari apartemen', 'Apartment hunting'],
        ja: 'この部屋[へや]は日当[ひあ]たりがよくて広[ひろ]いです。',
        translation: ['Kamar ini pencahayaan mataharinya bagus dan luas.', 'This room gets great sunlight and is spacious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 部屋.', 'Choose the correct reading for 部屋.'],
        '部屋',
        ['へや', 'ぶや', 'べや', 'いえ'],
        0,
        [
          ['Benar! 部屋 dibaca へや (kamar/ruangan).', 'Correct! 部屋 is read へや (room).'],
          ['Tidak dibaca ぶや.', 'It is not read ぶや.'],
          ['べや hanya muncul karena rendaku dalam kata majemuk (misalnya 子ども部屋 こどもべや).', 'べや only appears via rendaku in compounds like 子ども部屋.'],
          ['いえ adalah 家 (rumah).', 'いえ is 家 (house).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda menyalakan AC karena kamar tidur Anda terasa gerah.', 'You turn on the air conditioner because your bedroom feels stuffy.'],
        '（　）が暑[あつ]いので、エアコンをつけました。',
        ['部屋[へや]', '歯[は]', 'ラジオ', 'ニュース'],
        0,
        [
          ['Benar! Ruangan yang didinginkan dengan AC adalah 部屋.', 'Correct! The space cooled by air conditioning is a 部屋.'],
          ['歯 berarti gigi.', '歯 means teeth.'],
          ['ラジオ berarti radio.', 'ラジオ means radio.'],
          ['ニュース berarti berita.', 'ニュース means news.'],
        ]
      ),
    ],
  },
  {
    id: 'V156',
    meaning: ['selalu', 'always'],
    usage: [
      'Kata keterangan frekuensi tertinggi (100% / setiap kali). Diletakkan sebelum verba atau frasa keterangan tempat/waktu tanpa partikel.',
      'Highest-frequency adverb ("always"). Placed before the verb or adverbial phrase without a particle.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'いつもありがとう', translation: ['terima kasih seperti biasanya / selalu', 'thank you as always'] },
        { ja: 'いつも同[おな]じ時間[じかん]', translation: ['selalu di jam yang sama', 'always at the same time'] },
      ],
    },
    examples: [
      {
        context: ['Berterima kasih', 'Expressing gratitude'],
        ja: '田中[たなか]さん、いつも助[たす]けてくれてありがとうございます。',
        translation: ['Tanaka, terima kasih karena selalu membantu saya.', 'Tanaka, thank you for always helping me.'],
      },
      {
        context: ['Kafe langganan', 'Favorite café'],
        ja: 'この店[みせ]ではいつもアイスカフェラテを飲[の]みます。',
        translation: ['Di kedai ini saya selalu minum es kafe latte.', 'At this shop I always drink an iced café latte.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Urutkan skala frekuensi dari yang PALING SERING ke PALING JARANG.', 'Identify the adverb with the HIGHEST frequency ("always").'],
        'いつも',
        [
          ['selalu (frekuensi paling tinggi)', 'always (highest frequency)'],
          ['sering', 'often'],
          ['kadang-kadang', 'sometimes'],
          ['sama sekali tidak', 'not at all'],
        ],
        0,
        [
          ['Benar! Skala frekuensi: いつも (selalu) → よく (sering) → 時々 (kadang) → あまり〜ない (jarang) → 全然〜ない (tidak pernah).', 'Correct! Frequency scale: いつも → よく → 時々 → あまり〜ない → 全然〜ない.'],
          ['"Sering" adalah よく.', '"Often" is よく.'],
          ['"Kadang-kadang" adalah 時々.', '"Sometimes" is 時々.'],
          ['"Sama sekali tidak" adalah 全然 (+ negatif).', '"Not at all" is 全然 (+ negative).'],
        ]
      ),
      bilingualQ(
        ['Tanpa pernah absen, Anda selalu mengecek jadwal kereta sebelum tidur.', 'Without fail, you always check the train timetable before going to bed.'],
        '寝[ね]る前[まえ]に（　）明日[あした]の電車[でんしゃ]の時間[じかん]を確[たし]かめます。',
        ['いつも', 'あまり', '全然[ぜんぜん]', 'いつ'],
        0,
        [
          ['Benar! Kebiasaan yang selalu dilakukan dengan predikat positif memakai いつも.', 'Correct! A consistent positive habit uses いつも.'],
          ['あまり wajib berpasangan dengan bentuk negatif.', 'あまり requires a negative verb.'],
          ['全然 wajib berpasangan dengan bentuk negatif.', '全然 requires a negative verb.'],
          ['いつ adalah kata tanya "kapan".', 'いつ is the question word "when".'],
        ]
      ),
    ],
  },
  {
    id: 'V157',
    meaning: ['sering; dengan baik', 'often; well'],
    usage: [
      'Kata keterangan yang berarti (1) "sering" (よく映画を見ます) atau (2) "dengan baik/cermat" (よく分かりました = sangat mengerti). Dipakai dalam kalimat positif.',
      'Adverb meaning either (1) "often" (よく映画を見ます) or (2) "well/thoroughly" (よく分かりました = understood well). Used with affirmative predicates.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'よく行[い]く店[みせ]', translation: ['toko/restoran yang sering dikunjungi', 'a shop I often go to'] },
        { ja: 'よく分[わ]かりました', translation: ['saya mengerti dengan baik', 'I understood very well'] },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan akhir pekan', 'Weekend habit'],
        ja: '週末[しゅうまつ]は友達[ともだち]とよく公園[こうえん]を散歩[さんぽ]します。',
        translation: ['Di akhir pekan saya sering jalan-jalan di taman bersama teman.', 'On weekends I often take walks in the park with friends.'],
      },
      {
        context: ['Memahami penjelasan', 'Understanding an explanation'],
        ja: '先生[せんせい]の説明[せつめい]はとても分[わ]かりやすくて、よく理解[りかい]できました。',
        translation: ['Penjelasan guru sangat jelas sehingga saya paham dengan baik.', 'The teacher’s explanation was very clear, so I understood it well.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa dua arti utama kata keterangan よく?', 'What are the two main meanings of the adverb よく?'],
        'よく',
        [
          ['sering; dengan baik', 'often; well'],
          ['tidak pernah; jarang', 'never; rarely'],
          ['pelan-pelan; sebentar', 'slowly; briefly'],
          ['selalu; besok', 'always; tomorrow'],
        ],
        0,
        [
          ['Benar! よく bisa berarti "sering" maupun "dengan baik".', 'Correct! よく means both "often" and "well".'],
          ['"Jarang" adalah あまり〜ない; "tidak pernah" adalah 全然〜ない.', '"Rarely" is あまり〜ない; "never" is 全然〜ない.'],
          ['"Pelan-pelan" adalah ゆっくり.', '"Slowly" is ゆっくり.'],
          ['"Selalu" adalah いつも.', '"Always" is いつも.'],
        ]
      ),
      bilingualQ(
        ['Anda cukup sering meminjam novel dari perpustakaan kota (sekitar 2–3 kali seminggu).', 'You borrow novels from the city library quite frequently (2–3 times a week).'],
        '私[わたし]は図書館[としょかん]で（　）本[ほん]を借[か]ります。',
        ['よく', 'あまり', '全然[ぜんぜん]', '昨日[きのう]'],
        0,
        [
          ['Benar! Frekuensi sering dengan verba positif memakai よく.', 'Correct! Frequent positive action uses よく.'],
          ['あまり hanya dipakai dengan bentuk negatif.', 'あまり requires a negative verb.'],
          ['全然 hanya dipakai dengan bentuk negatif.', '全然 requires a negative verb.'],
          ['昨日 (kemarin) tidak cocok dengan bentuk kebiasaan 借ります.', '昨日 (yesterday) clashes with habitual 借ります.'],
        ]
      ),
    ],
  },
  {
    id: 'V158',
    meaning: ['kadang-kadang', 'sometimes'],
    usage: [
      'Menyatakan frekuensi sesekali (kadang dilakukan, kadang tidak). Ditulis dengan tanda pengulangan kanji 々: 時々 (ときどき).',
      'Expresses occasional frequency ("sometimes"). Written with the kanji iteration mark 々: 時々 (ときどき).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '時々[ときどき]行[い]く', translation: ['kadang-kadang pergi', 'to go sometimes'] },
        { ja: '時々[ときどき]休[やす]む', translation: ['kadang-kadang beristirahat', 'to rest occasionally'] },
      ],
    },
    examples: [
      {
        context: ['Memasak di rumah', 'Home cooking'],
        ja: '普段[ふだん]は外[そと]で食[た]べますが、時々[ときどき]自分[じぶん]で料理[りょうり]します。',
        translation: ['Biasanya saya makan di luar, tetapi kadang-kadang memasak sendiri.', 'Usually I eat out, but sometimes I cook for myself.'],
      },
      {
        context: ['Olahraga', 'Exercise'],
        ja: '天気[てんき]がいい日[ひ]は時々[ときどき]自転車[じてんしゃ]で会社[かいしゃ]へ行[い]きます。',
        translation: ['Kalau cuaca cerah, kadang-kadang saya ke kantor naik sepeda.', 'On sunny days I sometimes commute to work by bicycle.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 時々.', 'Choose the correct reading for 時々.'],
        '時々',
        ['ときどき', 'ときとき', 'じじ', 'どきどき'],
        0,
        [
          ['Benar! Pengulangan 時 mengalami rendaku pada bagian kedua → ときどき.', 'Correct! The second 時 voices via rendaku → ときどき.'],
          ['Bagian kedua bersuara どき, bukan とき.', 'The second half voices to どき, not とき.'],
          ['Tidak dibaca じじ.', 'It is not read じじ.'],
          ['どきどき adalah onomatope jantung berdebar!', 'どきどき is the sound of a pounding heart!'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Tidak setiap hari, tetapi sesekali di akhir pekan Anda pergi menonton film di bioskop.', 'Not every day, just occasionally on weekends, you go watch a movie at the cinema.'],
        '忙[いそが]しいですが、（　）映画館[えいがかん]へ行[い]きます。',
        ['時々[ときどき]', 'あまり', '全然[ぜんぜん]', '毎日[まいにち]'],
        0,
        [
          ['Benar! Frekuensi sesekali dengan verba positif memakai 時々.', 'Correct! Occasional positive frequency uses 時々.'],
          ['あまり butuh predikat negatif.', 'あまり requires a negative predicate.'],
          ['全然 butuh predikat negatif.', '全然 requires a negative predicate.'],
          ['毎日 (setiap hari) bertentangan dengan "sibuk".', '毎日 (every day) contradicts being too busy.'],
        ]
      ),
    ],
  },
  {
    id: 'V159',
    meaning: ['tidak begitu; jarang (+ negatif)', 'not very; rarely (with negative)'],
    usage: [
      'WAJIB berpasangan dengan predikat NEGATIF (〜ません / 〜くないです / 〜じゃありません) untuk menyatakan "tidak terlalu / jarang" secara halus.',
      'MUST pair with a NEGATIVE predicate (〜ません / 〜くないです / 〜じゃありません) to softly say "not very" or "rarely".',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'あまり見[み]ません', translation: ['tidak begitu sering menonton', 'do not watch very often'] },
        { ja: 'あまり辛[から]くない', translation: ['tidak begitu pedas', 'not very spicy'] },
      ],
      trap: {
        wrong: ['テレビをあまり見[み]ます', 'テレビをあまり見[み]ます'],
        right: ['テレビをあまり見[み]ません', 'テレビをあまり見[み]ません'],
        note: [
          'Dalam JLPT N5, あまり hampir selalu menuntut akhiran negatif (ません / くない).',
          'At JLPT N5, あまり always pairs with a negative ending (ません / くない).',
        ],
      },
    },
    examples: [
      {
        context: ['Kebiasaan media', 'Media habits'],
        ja: '最近[さいきん]は忙[いそが]しくて、テレビをあまり見[み]ません。',
        translation: ['Akhir-akhir ini sibuk sehingga saya tidak begitu sering menonton TV.', 'I have been busy lately, so I do not watch much TV.'],
      },
      {
        context: ['Komentar makanan', 'Commenting on food'],
        ja: 'このカレーはあまり辛[から]くないので、子供[こども]も食[た]べられます。',
        translation: ['Kari ini tidak begitu pedas, jadi anak-anak juga bisa memakannya.', 'This curry is not very spicy, so children can eat it too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Akhiran kalimat mana yang benar berpasangan dengan あまり?', 'Which verb ending properly pairs with あまり?'],
        '私[わたし]はコーヒーをあまり（　）。',
        ['飲[の]みません', '飲[の]みます', '飲[の]みました', '飲[の]みましょう'],
        0,
        [
          ['Benar! あまり wajib berpasangan dengan bentuk negatif 飲みません.', 'Correct! あまり must pair with negative 飲みません.'],
          ['飲みます adalah bentuk positif.', '飲みます is affirmative.'],
          ['飲みました adalah bentuk lampau positif.', '飲みました is affirmative past.'],
          ['飲みましょう adalah ajakan positif.', '飲みましょう is a positive invitation.'],
        ]
      ),
      bilingualQ(
        ['Anda hanya sesekali saja mendengarkan radio—tidak terlalu sering.', 'You barely listen to the radio—not very often at all.'],
        'スマートフォンがあるので、ラジオは（　）聞[き]きません。',
        ['あまり', 'いつも', 'よく', '時々[ときどき]'],
        0,
        [
          ['Benar! Karena predikatnya negatif (聞きません) dan artinya "tidak begitu sering", gunakan あまり.', 'Correct! Negative 聞きません + "not very often" takes あまり.'],
          ['いつも berpasangan dengan kalimat positif.', 'いつも pairs with affirmative verbs.'],
          ['よく berpasangan dengan kalimat positif.', 'よく pairs with affirmative verbs.'],
          ['時々 berpasangan dengan kalimat positif.', '時々 pairs with affirmative verbs.'],
        ]
      ),
    ],
  },
  {
    id: 'V160',
    meaning: ['sama sekali tidak (+ negatif)', 'not at all (with negative)'],
    usage: [
      'Menyatakan penyangkalan penuh (0%). Dalam bahasa Jepang baku dan ujian JLPT, 全然 WAJIB diikuti bentuk negatif (全然分かりません = sama sekali tidak mengerti).',
      'Expresses total negation (0%). In standard Japanese and JLPT exams, 全然 MUST be followed by a negative form (全然分かりません = do not understand at all).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '全然[ぜんぜん]分[わ]かりません', translation: ['sama sekali tidak mengerti', 'do not understand at all'] },
        { ja: '全然[ぜんぜん]大丈夫[だいじょうぶ]です', translation: ['tidak masalah sama sekali (kasual)', 'no problem at all (casual)'] },
      ],
      nuance: [
        {
          compareTerm: 'あまり',
          diff: [
            'あまり〜ない = "tidak begitu / masih sedikit", sedangkan 全然〜ない = "sama sekali tidak (nol persen)".',
            'あまり〜ない means "not very much", whereas 全然〜ない means "not at all (zero)".',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Tidak bisa berenang', 'Cannot swim'],
        ja: '水泳[すいえい]が苦手[にがて]で、全然[ぜんぜん]泳[およ]げません。',
        translation: ['Saya lemah dalam berenang dan sama sekali tidak bisa berenang.', 'I am bad at swimming and cannot swim at all.'],
      },
      {
        context: ['Kurang tidur', 'Lack of sleep'],
        ja: '昨夜[さくや]はうるさくて、全然[ぜんぜん]寝[ね]られませんでした。',
        translation: ['Semalam berisik sekali sehingga saya sama sekali tidak bisa tidur.', 'Last night it was so noisy that I could not sleep at all.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 全然.', 'Choose the correct reading for 全然.'],
        '全然',
        ['ぜんぜん', 'せんぜん', 'ぜんねん', 'まんぜん'],
        0,
        [
          ['Benar! 全 (ぜん) + 然 (ぜん) = ぜんぜん.', 'Correct! 全然 is read ぜんぜん.'],
          ['Suku kata pertama bersuara ぜん, bukan せん.', 'The first syllable is voiced ぜん, not せん.'],
          ['然 dibaca ぜん, bukan ねん.', '然 is read ぜん, not ねん.'],
          ['全 dibaca ぜん, bukan まん.', '全 is read ぜん, not まん.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda tidak pernah menyentuh alkohol sedikit pun (0%). Lengkapi kalimatnya.', 'You never drink alcohol at all (0%). Complete the sentence.'],
        '私[わたし]はお酒[さけ]を（　）飲[の]みません。',
        ['全然[ぜんぜん]', 'いつも', 'よく', '時々[ときどき]'],
        0,
        [
          ['Benar! Penyangkalan total 0% + 飲みません memakai 全然.', 'Correct! Total 0% negation + 飲みません uses 全然.'],
          ['いつも berarti "selalu" (untuk kalimat positif).', 'いつも means "always" (affirmative).'],
          ['よく berarti "sering" (untuk kalimat positif).', 'よく means "often" (affirmative).'],
          ['時々 berarti "kadang-kadang" (untuk kalimat positif).', '時々 means "sometimes" (affirmative).'],
        ]
      ),
    ],
  },
];
