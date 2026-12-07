// JLPT N5 Unit 10 — Pengalaman akhir pekan (Weekend Experiences)
// Single-source bilingual authored module (40 items: V361–V400).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V361',
    meaning: ['minggu; pekan', 'week'],
    usage: [
      'Menyebut satuan pekan dalam gabungan waktu seperti 先週 (minggu lalu), 今週 (minggu ini), 来週 (minggu depan), atau 週に二回 (dua kali seminggu). Untuk durasi gunakan 週間 (一週間 = satu minggu).',
      'Refers to a week in expressions like 先週 (last week), 今週 (this week), 来週 (next week), or 週に二回 (twice a week). For durations, add 間 (一週間 = one week).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '週[しゅう]に二回[にかい]', translation: ['dua kali seminggu', 'twice a week'] },
        { ja: '次[つぎ]の週[しゅう]', translation: ['pekan berikutnya', 'the following week'] },
      ],
      kanjiLinks: [{ character: '週', meaning: ['minggu; pekan', 'week'] }],
    },
    examples: [
      {
        context: ['Rutinitas olahraga', 'Exercise routine'],
        ja: '健康[けんこう]のために、週[しゅう]に三回[さんかい]プールで泳[およ]ぎます。',
        translation: ['Demi kesehatan, saya berenang di kolam tiga kali seminggu.', 'For my health, I swim at the pool three times a week.'],
      },
      {
        context: ['Membahas jadwal', 'Checking a schedule'],
        ja: 'この週[しゅう]はテストが多[おお]くてとても忙[いそが]しいです。',
        translation: ['Pekan ini banyak ujian sehingga sangat sibuk.', 'This week has many exams and is very busy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 週[しゅう].', 'Choose the right meaning for 週[しゅう].'],
        '週[しゅう]',
        [
          ['minggu; pekan', 'week'],
          ['bulan lalu', 'last month'],
          ['hari libur', 'holiday'],
          ['sore hari', 'evening'],
        ],
        0,
        [
          ['Benar! 週[しゅう] berarti minggu atau pekan.', 'Correct! 週[しゅう] means week.'],
          ['Bulan lalu adalah 先月[せんげつ].', 'Last month is 先月[せんげつ].'],
          ['Hari libur adalah 休[やす]み atau 休日[きゅうじつ].', 'Holiday is 休[やす]み or 休日[きゅうじつ].'],
          ['Sore hari adalah 夕方[ゆうがた].', 'Evening is 夕方[ゆうがた].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang frekuensi kelas tenis berikut.', 'Complete this sentence about tennis lesson frequency.'],
        '私[わたし]は（　　）に一回[いっかい]、公園[こうえん]でテニスを習[なら]っています。',
        [
          ['週[しゅう]', '週[しゅう]'],
          ['夕方[ゆうがた]', '夕方[ゆうがた]'],
          ['一昨日[おととい]', '一昨日[おととい]'],
          ['来年[らいねん]', '来年[らいねん]'],
        ],
        0,
        [
          ['Tepat! 週に一回 berarti "sekali seminggu".', 'Correct! 週に一回 means "once a week."'],
          ['夕方 berarti sore hari.', '夕方 means evening.'],
          ['一昨日 berarti kemarin lusa.', '一昨日 means the day before yesterday.'],
          ['来年 berarti tahun depan.', '来年 means next year.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V362',
    meaning: ['bulan lalu', 'last month'],
    usage: [
      'Menyatakan satu bulan sebelum bulan berjalan (先 "sebelumnya" + 月 "bulan"). Karena berupa keterangan waktu relatif, TIDAK memerlukan partikel に (先月旅行しました).',
      'Refers to the month before this one (先 "previous" + 月 "month"). As a relative time word, it takes NO に particle (先月旅行しました).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '先月[せんげつ]の終[お]わり', translation: ['akhir bulan lalu', 'the end of last month'] },
        { ja: '先月[せんげつ]から', translation: ['sejak bulan lalu', 'since last month'] },
      ],
      kanjiLinks: [
        { character: '先', meaning: ['sebelumnya; depan', 'previous; ahead'] },
        { character: '月', meaning: ['bulan', 'month; moon'] },
      ],
    },
    examples: [
      {
        context: ['Cerita liburan', 'Talking about a trip'],
        ja: '先月[せんげつ]、家族[かぞく]と北海道[ほっかいどう]へ旅行[りょこう]に行[い]きました。',
        translation: ['Bulan lalu saya pergi berwisata ke Hokkaido bersama keluarga.', 'Last month, I took a trip to Hokkaido with my family.'],
      },
      {
        context: ['Pindah rumah', 'Moving apartments'],
        ja: '先月[せんげつ]の末[すえ]に新[あたら]しいアパートへ引[ひ]っ越[こ]しました。',
        translation: ['Pada akhir bulan lalu saya pindah ke apartemen baru.', 'I moved into a new apartment at the end of last month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 先月[せんげつ].', 'Choose the right meaning for 先月[せんげつ].'],
        '先月[せんげつ]',
        [
          ['bulan lalu', 'last month'],
          ['bulan ini', 'this month'],
          ['bulan depan', 'next month'],
          ['tahun lalu', 'last year'],
        ],
        0,
        [
          ['Benar! 先月[せんげつ] berarti bulan lalu.', 'Correct! 先月[せんげつ] means last month.'],
          ['Bulan ini adalah 今月[こんげつ].', 'This month is 今月[こんげつ].'],
          ['Bulan depan adalah 来月[らいげつ].', 'Next month is 来月[らいげつ].'],
          ['Tahun lalu adalah 去年[きょねん].', 'Last year is 去年[きょねん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kejadian pada bulan sebelum bulan ini.', 'Complete this sentence about something that happened a month ago.'],
        '今[いま]は五月[ごがつ]なので、四月[しがつ]は（　　）です。',
        [
          ['先月[せんげつ]', '先月[せんげつ]'],
          ['今月[こんげつ]', '今月[こんげつ]'],
          ['来月[らいげつ]', '来月[らいげつ]'],
          ['去年[きょねん]', '去年[きょねん]'],
        ],
        0,
        [
          ['Tepat! Jika sekarang bulan Mei, maka April adalah 先月[せんげつ] (bulan lalu).', 'Correct! If it is May now, April is 先月[せんげつ] (last month).'],
          ['今月 berarti bulan ini (Mei).', '今月 is this month (May).'],
          ['来月 berarti bulan depan (Juni).', '来月 is next month (June).'],
          ['去年 berarti tahun lalu.', '去年 is last year.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V363',
    meaning: ['bulan ini', 'this month'],
    usage: [
      'Menyatakan bulan yang sedang berjalan (今 "sekarang" + 月 "bulan"). Sama seperti kata waktu relatif lain, tidak diikuti partikel に.',
      'Refers to the current month (今 "now" + 月 "month"). Like other relative time expressions, it does not take the particle に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今月[こんげつ]の予定[よてい]', translation: ['jadwal bulan ini', 'this month’s schedule'] },
        { ja: '今月[こんげつ]中[じゅう]に', translation: ['sebelum bulan ini berakhir', 'by the end of this month'] },
      ],
      kanjiLinks: [
        { character: '今', meaning: ['sekarang; ini', 'now; this'] },
        { character: '月', meaning: ['bulan', 'month; moon'] },
      ],
    },
    examples: [
      {
        context: ['Melihat kalender', 'Checking the calendar'],
        ja: '今月[こんげつ]は祝日[しゅくじつ]が二日[ふつか]あってうれしいです。',
        translation: ['Bulan ini ada dua hari libur nasional, jadi saya senang.', 'There are two public holidays this month, which makes me happy.'],
      },
      {
        context: ['Rencana pengeluaran', 'Budgeting'],
        ja: '今月[こんげつ]は買[か]い物[もの]を少[すこ]し控[ひか]えるつもりです。',
        translation: ['Bulan ini saya berniat agak mengurangi belanja.', 'I intend to cut back on shopping a bit this month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 今月[こんげつ].', 'Choose the right meaning for 今月[こんげつ].'],
        '今月[こんげつ]',
        [
          ['bulan ini', 'this month'],
          ['bulan lalu', 'last month'],
          ['bulan depan', 'next month'],
          ['tahun ini', 'this year'],
        ],
        0,
        [
          ['Benar! 今月[こんげつ] berarti bulan ini.', 'Correct! 今月[こんげつ] means this month.'],
          ['Bulan lalu adalah 先月[せんげつ].', 'Last month is 先月[せんげつ].'],
          ['Bulan depan adalah 来月[らいげつ].', 'Next month is 来月[らいげつ].'],
          ['Tahun ini adalah 今年[ことし].', 'This year is 今年[ことし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pekerjaan yang sedang padat saat ini.', 'Complete this sentence about being busy during the current month.'],
        '（　　）は締切[しめきり]が多[おお]くて、週末[しゅうまつ]もほとんど休[やす]みがありません。',
        [
          ['今月[こんげつ]', '今月[こんげつ]'],
          ['去年[きょねん]', '去年[きょねん]'],
          ['一昨日[おととい]', '一昨日[おととい]'],
          ['先月[せんげつ]', '先月[せんげつ]'],
        ],
        0,
        [
          ['Tepat! Kalimat berbentuk waktu kini (ありません), cocok dengan 今月[こんげつ].', 'Correct! The present tense ありません matches 今月[こんげつ] (this month).'],
          ['去年 merujuk ke masa lalu (tahun lalu).', '去年 refers to the past (last year).'],
          ['一昨日 merujuk ke kemarin lusa.', '一昨日 refers to the day before yesterday.'],
          ['先月 merujuk ke masa lalu (bulan lalu).', '先月 refers to the past (last month).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V364',
    meaning: ['bulan depan', 'next month'],
    usage: [
      'Menyatakan satu bulan setelah bulan ini (来 "yang datang" + 月 "bulan"). Digunakan bersama bentuk non-lampau untuk rencana atau jadwal mendatang.',
      'Refers to the coming month (来 "next" + 月 "month"). Used with non-past verbs for upcoming plans and schedules.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '来月[らいげつ]の初[はじ]め', translation: ['awal bulan depan', 'early next month'] },
        { ja: '来月[らいげつ]の試験[しけん]', translation: ['ujian bulan depan', 'next month’s exam'] },
      ],
      kanjiLinks: [
        { character: '来', meaning: ['datang; berikutnya', 'come; next'] },
        { character: '月', meaning: ['bulan', 'month; moon'] },
      ],
    },
    examples: [
      {
        context: ['Rencana wisata', 'Travel plans'],
        ja: '来月[らいげつ]、友達[ともだち]と沖縄[おきなわ]の海[うみ]で泳[およ]ぐ予定[よてい]です。',
        translation: ['Bulan depan saya berencana berenang di laut Okinawa bersama teman.', 'Next month I plan to swim in the sea in Okinawa with friends.'],
      },
      {
        context: ['Jadwal rilis film', 'Movie release'],
        ja: '好[す]きな監督[かんとく]の新[あたら]しい映画[えいが]が来月[らいげつ]公開[こうかい]されます。',
        translation: ['Film baru dari sutradara favorit saya akan tayang bulan depan.', 'My favorite director’s new movie opens next month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 来月[らいげつ].', 'Choose the right meaning for 来月[らいげつ].'],
        '来月[らいげつ]',
        [
          ['bulan depan', 'next month'],
          ['bulan lalu', 'last month'],
          ['tahun depan', 'next year'],
          ['besok lusa', 'day after tomorrow'],
        ],
        0,
        [
          ['Benar! 来月[らいげつ] berarti bulan depan.', 'Correct! 来月[らいげつ] means next month.'],
          ['Bulan lalu adalah 先月[せんげつ].', 'Last month is 先月[せんげつ].'],
          ['Tahun depan adalah 来年[らいねん].', 'Next year is 来年[らいねん].'],
          ['Besok lusa adalah 明後日[あさって].', 'Day after tomorrow is 明後日[あさって].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bulan setelah Agustus berikut.', 'Complete this sentence about the month after August.'],
        '今[いま]は八月[はちがつ]ですから、九月[くがつ]は（　　）になります。',
        [
          ['来月[らいげつ]', '来月[らいげつ]'],
          ['先月[せんげつ]', '先月[せんげつ]'],
          ['今月[こんげつ]', '今月[こんげつ]'],
          ['今年[ことし]', '今年[ことし]'],
        ],
        0,
        [
          ['Tepat! Jika sekarang Agustus, maka September adalah 来月[らいげつ] (bulan depan).', 'Correct! If it is August now, September is 来月[らいげつ] (next month).'],
          ['先月 adalah bulan lalu (Juli).', '先月 is last month (July).'],
          ['今月 adalah bulan ini (Agustus).', '今月 is this month (August).'],
          ['今年 berarti tahun ini.', '今年 means this year.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V365',
    meaning: ['tahun lalu', 'last year'],
    usage: [
      'Menyatakan satu tahun sebelum tahun ini (去 "yang berlalu" + 年 "tahun"). Perhatikan bahwa bahasa Jepang TIDAK memakai 先年 untuk "tahun lalu" dalam percakapan biasa, melainkan 去年[きょねん].',
      'Refers to the previous calendar year (去 "past" + 年 "year"). Note that everyday Japanese uses 去年[きょねん], not 先年, for "last year."',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '去年[きょねん]の夏[なつ]', translation: ['musim panas tahun lalu', 'last summer'] },
        { ja: '去年[きょねん]の十二月[じゅうにがつ]', translation: ['Desember tahun lalu', 'last December'] },
      ],
      kanjiLinks: [{ character: '年', meaning: ['tahun', 'year'] }],
    },
    examples: [
      {
        context: ['Menceritakan pengalaman', 'Sharing past experience'],
        ja: '去年[きょねん]の秋[あき]、初[はじ]めて日本語[にほんご]の勉強[べんきょう]を始[はじ]めました。',
        translation: ['Musim gugur tahun lalu, saya pertama kali mulai belajar bahasa Jepang.', 'Last autumn, I started studying Japanese for the first time.'],
      },
      {
        context: ['Membandingkan cuaca', 'Comparing weather'],
        ja: '今年[ことし]の冬[ふゆ]は去年[きょねん]より雪[ゆき]が多[おお]かったです。',
        translation: ['Musim dingin tahun ini saljunya lebih banyak dibanding tahun lalu.', 'This winter had more snow than last year.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 去年[きょねん].', 'Choose the right meaning for 去年[きょねん].'],
        '去年[きょねん]',
        [
          ['tahun lalu', 'last year'],
          ['tahun ini', 'this year'],
          ['tahun depan', 'next year'],
          ['bulan lalu', 'last month'],
        ],
        0,
        [
          ['Benar! 去年[きょねん] berarti tahun lalu.', 'Correct! 去年[きょねん] means last year.'],
          ['Tahun ini adalah 今年[ことし].', 'This year is 今年[ことし].'],
          ['Tahun depan adalah 来年[らいねん].', 'Next year is 来年[らいねん].'],
          ['Bulan lalu adalah 先月[せんげつ].', 'Last month is 先月[せんげつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat kenangan tahun sebelumnya berikut.', 'Complete this sentence about an event from the previous year.'],
        '（　　）の春[はる]に大学[だいがく]を卒業[そつぎょう]しました。',
        [
          ['去年[きょねん]', '去年[きょねん]'],
          ['来年[らいねん]', '来年[らいねん]'],
          ['明後日[あさって]', '明後日[あさって]'],
          ['来月[らいげつ]', '来月[らいげつ]'],
        ],
        0,
        [
          ['Tepat! Kata kerja lampau 卒業しました berpasangan dengan 去年[きょねん] (tahun lalu).', 'Correct! Past-tense 卒業しました pairs with 去年[きょねん] (last year).'],
          ['来年 merujuk masa depan (tahun depan).', '来年 refers to next year.'],
          ['明後日 berarti besok lusa.', '明後日 means the day after tomorrow.'],
          ['来月 merujuk bulan depan.', '来月 refers to next month.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V366',
    meaning: ['tahun ini', 'this year'],
    usage: [
      'Menyatakan tahun yang sedang berjalan. Perhatikan bacaan spesial (jukujikun) 今年 = ことし (BUKAN こんねん dalam percakapan sehari-hari!).',
      'Refers to the current year. Watch the irregular reading (jukujikun) 今年 = ことし (never こんねん in everyday speech).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今年[ことし]の目標[もくひょう]', translation: ['target tahun ini', 'this year’s goal'] },
        { ja: '今年[ことし]の夏休[なつやす]み', translation: ['libur musim panas tahun ini', 'this year’s summer vacation'] },
      ],
      trap: {
        note: [
          'Meski 今月 dibaca こんげつ dan 今週 dibaca こんしゅう, 今年 dibaca ことし (bacaan khusus jukujikun).',
          'Even though 今月 is こんげつ and 今週 is こんしゅう, 今年 has the special reading ことし.',
        ],
        wrong: '今年[こんねん]は忙[いそが]しい',
        right: '今年[ことし]は忙[いそが]しい',
      },
      kanjiLinks: [
        { character: '今', meaning: ['sekarang; ini', 'now; this'] },
        { character: '年', meaning: ['tahun', 'year'] },
      ],
    },
    examples: [
      {
        context: ['Resolusi tahun baru', 'New Year’s resolution'],
        ja: '今年[ことし]は日本語[にほんご]の本[ほん]を十冊[じゅっさつ]読[よ]みたいです。',
        translation: ['Tahun ini saya ingin membaca sepuluh buku bahasa Jepang.', 'This year I want to read ten Japanese books.'],
      },
      {
        context: ['Membicarakan musim bunga', 'Talking about sakura season'],
        ja: '今年[ことし]の桜[さくら]は例年[れいねん]より早[はや]く咲[さ]きました。',
        translation: ['Bunga sakura tahun ini mekar lebih awal dari biasanya.', 'This year’s cherry blossoms bloomed earlier than usual.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 今年.', 'Choose the correct reading for 今年.'],
        '今年',
        [
          ['ことし (tahun ini)', 'ことし (this year)'],
          ['こんねん (tahun ini)', 'こんねん (this year)'],
          ['きょねん (tahun lalu)', 'きょねん (last year)'],
          ['らいねん (tahun depan)', 'らいねん (next year)'],
        ],
        0,
        [
          ['Benar! 今年 dibaca ことし (tahun ini).', 'Correct! 今年 is read ことし (this year).'],
          ['Dalam percakapan biasa 今年 tidak dibaca こんねん.', 'In everyday Japanese, 今年 is read ことし, not こんねん.'],
          ['きょねん adalah 去年 (tahun lalu).', 'きょねん is 去年 (last year).'],
          ['らいねん adalah 来年 (tahun depan).', 'らいねん is 来年 (next year).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang usia saat ini berikut.', 'Complete this sentence about turning twenty this year.'],
        '弟[おとうと]は（　　）の十月[じゅうがつ]で二十歳[はたち]になります。',
        [
          ['今年[ことし]', '今年[ことし]'],
          ['去年[きょねん]', '去年[きょねん]'],
          ['一昨日[おととい]', '一昨日[おととい]'],
          ['夕方[ゆうがた]', '夕方[ゆうがた]'],
        ],
        0,
        [
          ['Tepat! 今年の十月 berarti bulan Oktober tahun ini.', 'Correct! 今年の十月 means October of this year.'],
          ['去年 adalah masa lalu, tidak cocok dengan なります.', '去年 is in the past and clashes with なります.'],
          ['一昨日 berarti kemarin lusa.', '一昨日 means the day before yesterday.'],
          ['夕方 berarti sore hari.', '夕方 means evening.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V367',
    meaning: ['tahun depan', 'next year'],
    usage: [
      'Menyatakan satu tahun setelah tahun ini (来 "yang datang" + 年 "tahun"). Tidak memerlukan partikel に ketika dipakai sebagai keterangan waktu.',
      'Refers to the coming calendar year (来 "next" + 年 "year"). Takes no に particle when used as a time adverb.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '来年[らいねん]の春[はる]', translation: ['musim semi tahun depan', 'next spring'] },
        { ja: '来年[らいねん]こそ', translation: ['tahun depan pasti (kali ini)', 'definitely next year'] },
      ],
      kanjiLinks: [
        { character: '来', meaning: ['datang; berikutnya', 'come; next'] },
        { character: '年', meaning: ['tahun', 'year'] },
      ],
    },
    examples: [
      {
        context: ['Rencana studi', 'Study plans'],
        ja: '来年[らいねん]、日本[にほん]の大学[だいがく]へ留学[りゅうがく]する予定[よてい]です。',
        translation: ['Tahun depan saya berencana kuliah ke universitas di Jepang.', 'Next year I plan to study abroad at a university in Japan.'],
      },
      {
        context: ['Berjanji berlibur lagi', 'Promising another trip'],
        ja: 'とても楽[たの]しかったので、来年[らいねん]もまた来[き]ましょう。',
        translation: ['Karena sangat menyenangkan, mari datang lagi tahun depan juga.', 'It was so much fun, let us come again next year too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 来年[らいねん].', 'Choose the right meaning for 来年[らいねん].'],
        '来年[らいねん]',
        [
          ['tahun depan', 'next year'],
          ['tahun lalu', 'last year'],
          ['bulan depan', 'next month'],
          ['minggu depan', 'next week'],
        ],
        0,
        [
          ['Benar! 来年[らいねん] berarti tahun depan.', 'Correct! 来年[らいねん] means next year.'],
          ['Tahun lalu adalah 去年[きょねん].', 'Last year is 去年[きょねん].'],
          ['Bulan depan adalah 来月[らいげつ].', 'Next month is 来月[らいげつ].'],
          ['Minggu depan adalah 来週[らいしゅう].', 'Next week is 来週[らいしゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang rencana lulus tahun depan berikut.', 'Complete this sentence about graduating next year.'],
        '今[いま]は三年生[さんねんせい]なので、（　　）就職[しゅうしょく]します。',
        [
          ['来年[らいねん]', '来年[らいねん]'],
          ['去年[きょねん]', '去年[きょねん]'],
          ['先月[せんげつ]', '先月[せんげつ]'],
          ['一昨日[おととい]', '一昨日[おととい]'],
        ],
        0,
        [
          ['Tepat! Rencana mendatang (就職します) cocok dengan 来年[らいねん] (tahun depan).', 'Correct! Future plan 就職します matches 来年[らいねん] (next year).'],
          ['去年 berarti tahun lalu.', '去年 means last year.'],
          ['先月 berarti bulan lalu.', '先月 means last month.'],
          ['一昨日 berarti kemarin lusa.', '一昨日 means the day before yesterday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V368',
    meaning: ['kemarin lusa (dua hari lalu)', 'the day before yesterday'],
    usage: [
      'Menyatakan dua hari sebelum hari ini. Kanji 一昨日 memiliki bacaan khusus (jukujikun) おととい, dan sering juga ditulis langsung dalam hiragana.',
      'Means two days before today. The kanji 一昨日 has the special jukujikun reading おととい, and is often written in kana.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '一昨日[おととい]の夜[よる]', translation: ['malam kemarin lusa', 'the night before last'] },
        { ja: '一昨日[おととい]から', translation: ['sejak dua hari lalu', 'since the day before yesterday'] },
      ],
      trap: {
        note: [
          '一昨日 dibaca おととい (bacaan khusus jukujikun, BUKAN いちさくじつ dalam percakapan harian). Pasangannya di masa depan adalah 明後日[あさって] (besok lusa).',
          '一昨日 has the special reading おととい (not いちさくじつ in daily speech). Its future counterpart is 明後日[あさって] (the day after tomorrow).',
        ],
        wrong: '一昨日[いちきのう]',
        right: '一昨日[おととい]',
      },
      kanjiLinks: [
        { character: '一', meaning: ['satu', 'one'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan film', 'Talking about a movie'],
        ja: '一昨日[おととい]、駅前[えきまえ]の映画館[えいがかん]でアニメを見[み]ました。',
        translation: ['Kemarin lusa saya menonton anime di bioskop depan stasiun.', 'The day before yesterday, I saw an anime film at the theater by the station.'],
      },
      {
        context: ['Kondisi cuaca', 'Talking about weather'],
        ja: '一昨日[おととい]からずっと涼[すず]しい風[かぜ]が吹[ふ]いています。',
        translation: ['Sejak dua hari yang lalu angin sejuk terus bertiup.', 'A cool breeze has been blowing steadily since the day before yesterday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 一昨日.', 'Choose the right reading and meaning of 一昨日.'],
        '一昨日',
        [
          ['おととい · kemarin lusa', 'おととい · day before yesterday'],
          ['あさって · besok lusa', 'あさって · day after tomorrow'],
          ['きのう · kemarin', 'きのう · yesterday'],
          ['ゆうがた · sore hari', 'ゆうがた · evening'],
        ],
        0,
        [
          ['Benar! 一昨日 dibaca おととい dan berarti kemarin lusa (2 hari lalu).', 'Correct! 一昨日 is read おととい and means the day before yesterday.'],
          ['あさって adalah 明後日 (besok lusa).', 'あさって is 明後日 (the day after tomorrow).'],
          ['きのう adalah 昨日 (kemarin).', 'きのう is 昨日 (yesterday).'],
          ['ゆうがた adalah 夕方 (sore hari).', 'ゆうがた is 夕方 (evening).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi hitungan hari berikut.', 'Complete this day-sequence statement.'],
        '今日[きょう]が水曜日[すいようび]なら、月曜日[げつようび]は（　　）です。',
        [
          ['一昨日[おととい]', '一昨日[おととい]'],
          ['明後日[あさって]', '明後日[あさって]'],
          ['来年[らいねん]', '来年[らいねん]'],
          ['今月[こんげつ]', '今月[こんげつ]'],
        ],
        0,
        [
          ['Tepat! Dua hari sebelum Rabu (Senin) adalah 一昨日[おととい].', 'Correct! Two days before Wednesday (Monday) is 一昨日[おととい].'],
          ['明後日 adalah dua hari sesudah Rabu (Jumat).', '明後日 is two days after Wednesday (Friday).'],
          ['来年 berarti tahun depan.', '来年 means next year.'],
          ['今月 berarti bulan ini.', '今月 means this month.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V369',
    meaning: ['besok lusa (dua hari lagi)', 'the day after tomorrow'],
    usage: [
      'Menyatakan dua hari setelah hari ini. Kanji 明後日 memiliki bacaan khusus (jukujikun) あさって dalam percakapan sehari-hari.',
      'Means two days after today. The kanji 明後日 takes the special reading あさって in everyday conversation.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '明後日[あさって]の朝[あさ]', translation: ['pagi lusa', 'the morning after tomorrow'] },
        { ja: '明後日[あさって]までに', translation: ['paling lambat besok lusa', 'by the day after tomorrow'] },
      ],
      kanjiLinks: [
        { character: '明', meaning: ['terang; esok', 'bright; next'] },
        { character: '後', meaning: ['sesudah; belakang', 'after; behind'] },
      ],
    },
    examples: [
      {
        context: ['Mengatur janji', 'Making plans'],
        ja: '明日[あした]は忙[いそが]しいですが、明後日[あさって]なら暇[ひま]です。',
        translation: ['Besok saya sibuk, tetapi kalau besok lusa saya senggang.', 'I am busy tomorrow, but I am free the day after tomorrow.'],
      },
      {
        context: ['Jadwal keberangkatan', 'Departure schedule'],
        ja: '明後日[あさって]の午前中[ごぜんちゅう]に京都[きょうと]へ出発[しゅっぱつ]します。',
        translation: ['Lusa pagi saya akan berangkat ke Kyoto.', 'I leave for Kyoto the morning of the day after tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 明後日.', 'Choose the right reading and meaning of 明後日.'],
        '明後日',
        [
          ['あさって · besok lusa', 'あさって · day after tomorrow'],
          ['おととい · kemarin lusa', 'おととい · day before yesterday'],
          ['あした · besok', 'あした · tomorrow'],
          ['ことし · tahun ini', 'ことし · this year'],
        ],
        0,
        [
          ['Benar! 明後日 dibaca あさって dan berarti besok lusa.', 'Correct! 明後日 is read あさって and means the day after tomorrow.'],
          ['おととい adalah 一昨日 (kemarin lusa).', 'おととい is 一昨日 (the day before yesterday).'],
          ['あした adalah 明日 (besok).', 'あした is 明日 (tomorrow).'],
          ['ことし adalah 今年 (tahun ini).', 'ことし is 今年 (this year).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi urutan hari berikut.', 'Complete this calendar sequence.'],
        '今日[きょう]は金曜日[きんようび]ですから、日曜日[にちようび]は（　　）です。',
        [
          ['明後日[あさって]', '明後日[あさって]'],
          ['一昨日[おととい]', '一昨日[おととい]'],
          ['先月[せんげつ]', '先月[せんげつ]'],
          ['去年[きょねん]', '去年[きょねん]'],
        ],
        0,
        [
          ['Tepat! Dua hari setelah Jumat (Minggu) adalah 明後日[あさって] (besok lusa).', 'Correct! Two days after Friday (Sunday) is 明後日[あさって].'],
          ['一昨日 adalah dua hari sebelum Jumat (Rabu).', '一昨日 is two days before Friday (Wednesday).'],
          ['先月 berarti bulan lalu.', '先月 means last month.'],
          ['去年 berarti tahun lalu.', '去年 means last year.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V370',
    meaning: ['sore menjelang petang', 'late afternoon; early evening'],
    usage: [
      'Menyatakan rentang waktu menjelang matahari terbenam (sekitar pukul 16.00–18.00), saat langit mulai jingga sebelum gelap penuh (夜[よる]).',
      'Refers to late afternoon / early evening around sunset (roughly 4–6 p.m.), before full nightfall (夜[よる]).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '夕方[ゆうがた]の散歩[さんぽ]', translation: ['jalan sore', 'an evening stroll'] },
        { ja: '夕方[ゆうがた]五時[ごじ]ごろ', translation: ['sekitar jam lima sore', 'around 5 p.m.'] },
      ],
      kanjiLinks: [{ character: '夕', meaning: ['sore; senja', 'evening'] }],
    },
    examples: [
      {
        context: ['Di akhir pekan', 'On the weekend'],
        ja: '夕方[ゆうがた]になると涼[すず]しくなるので、犬[いぬ]と散歩[さんぽ]します。',
        translation: ['Menjelang sore udara menjadi sejuk, jadi saya berjalan-jalan bersama anjing.', 'It gets cool in the early evening, so I walk my dog then.'],
      },
      {
        context: ['Prakiraan cuaca', 'Weather forecast'],
        ja: '今日[きょう]は夕方[ゆうがた]から雨[あめ]が降[ふ]るそうです。',
        translation: ['Katanya hari ini mulai sore akan turun hujan.', 'They say it will start raining from late afternoon today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 夕方[ゆうがた].', 'Choose the right meaning for 夕方[ゆうがた].'],
        '夕方[ゆうがた]',
        [
          ['sore menjelang petang', 'late afternoon; evening'],
          ['sepanjang pagi', 'during the morning'],
          ['tengah malam', 'midnight'],
          ['hari libur', 'holiday'],
        ],
        0,
        [
          ['Benar! 夕方[ゆうがた] adalah waktu sore menjelang petang.', 'Correct! 夕方[ゆうがた] means late afternoon / early evening.'],
          ['Sepanjang pagi adalah 午前中[ごぜんちゅう].', 'During the morning is 午前中[ごぜんちゅう].'],
          ['Tengah malam adalah 真夜中[まよなか].', 'Midnight is 真夜中[まよなか].'],
          ['Hari libur adalah 休日[きゅうじつ].', 'Holiday is 休日[きゅうじつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang waktu matahari terbenam berikut.', 'Complete this sentence about sunset time.'],
        '（　　）になって、西[にし]の空[そら]が赤[あか]く染[そ]まりました。',
        [
          ['夕方[ゆうがた]', '夕方[ゆうがた]'],
          ['午前中[ごぜんちゅう]', '午前中[ごぜんちゅう]'],
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
        ],
        0,
        [
          ['Tepat! Langit barat memerah menjelang senja pada waktu 夕方[ゆうがた].', 'Correct! The western sky turns red in the 夕方[ゆうがた] (early evening).'],
          ['午前中 adalah waktu pagi sebelum jam 12 siang.', '午前中 is morning before noon.'],
          ['水泳 berarti renang.', '水泳 means swimming.'],
          ['洗濯 berarti mencuci pakaian.', '洗濯 means laundry.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V371',
    meaning: ['sepanjang pagi (sebelum jam 12 siang)', 'during the morning; before noon'],
    usage: [
      'Menyatakan rentang waktu dari pagi hingga pukul 12.00 siang (午前 "pagi/AM" + 中 "selama rentang"). Sangat sering muncul pada jadwal pengiriman paket dan janji temu.',
      'Refers to the morning hours before noon (午前 "a.m." + 中 "within"). Very common for delivery time slots and appointments.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '午前中[ごぜんちゅう]に届[とど]く', translation: ['tiba di pagi hari (sebelum siang)', 'to arrive in the morning'] },
        { ja: '午前中[ごぜんちゅう]は仕事[しごと]', translation: ['pagi hari bekerja', 'working during the morning'] },
      ],
      kanjiLinks: [
        { character: '午', meaning: ['siang', 'noon'] },
        { character: '前', meaning: ['sebelum', 'before'] },
        { character: '中', meaning: ['dalam; sepanjang', 'during; within'] },
      ],
    },
    examples: [
      {
        context: ['Menerima paket', 'Expecting a delivery'],
        ja: '日曜日[にちようび]の午前中[ごぜんちゅう]に荷物[にもつ]が届[とど]く予定[よてい]です。',
        translation: ['Paketnya dijadwalkan tiba pada hari Minggu sebelum jam 12 siang.', 'The package is scheduled to arrive Sunday morning before noon.'],
      },
      {
        context: ['Berbenah di akhir pekan', 'Weekend chores'],
        ja: '土曜日[どようび]の午前中[ごぜんちゅう]に部屋[へや]の掃除[そうじ]と洗濯[せんたく]を済[す]ませました。',
        translation: ['Saya membereskan bersih-bersih kamar dan mencuci baju sepanjang Sabtu pagi.', 'I finished cleaning my room and doing laundry during Saturday morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 午前中[ごぜんちゅう].', 'Choose the right meaning for 午前中[ごぜんちゅう].'],
        '午前中[ごぜんちゅう]',
        [
          ['sepanjang pagi (sebelum jam 12 siang)', 'during the morning (before noon)'],
          ['sore menjelang magrib', 'late afternoon'],
          ['malam hari', 'at night'],
          ['akhir pekan', 'weekend'],
        ],
        0,
        [
          ['Benar! 午前中[ごぜんちゅう] berarti sepanjang pagi hingga tengah hari.', 'Correct! 午前中[ごぜんちゅう] means during the morning / before noon.'],
          ['Sore hari adalah 夕方[ゆうがた].', 'Late afternoon is 夕方[ゆうがた].'],
          ['Malam hari adalah 夜[よる].', 'At night is 夜[よる].'],
          ['Akhir pekan adalah 週末[しゅうまつ].', 'Weekend is 週末[しゅうまつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jam buka klinik pagi berikut.', 'Complete this sentence about morning clinic hours.'],
        'この病院[びょういん]は土曜日[どようび]の（　　）だけ開[あ]いています。午後[ごご]は休[やす]みです。',
        [
          ['午前中[ごぜんちゅう]', '午前中[ごぜんちゅう]'],
          ['夕方[ゆうがた]', '夕方[ゆうがた]'],
          ['来年[らいねん]', '来年[らいねん]'],
          ['映画館[えいがかん]', '映画館[えいがかん]'],
        ],
        0,
        [
          ['Tepat! Karena sore (午後) tutup, klinik hanya buka pada 午前中[ごぜんちゅう] (pagi sebelum siang).', 'Correct! Since afternoons (午後) are closed, it is open only during 午前中[ごぜんちゅう].'],
          ['夕方 adalah sore hari (termasuk setelah tengah hari).', '夕方 is late afternoon.'],
          ['来年 berarti tahun depan.', '来年 means next year.'],
          ['映画館 berarti bioskop.', '映画館 means movie theater.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V372',
    meaning: ['libur; istirahat; absen', 'holiday; break; day off'],
    usage: [
      'Bentuk kata benda dari kata kerja 休む (beristirahat/libur). Sangat fleksibel: bisa berarti hari libur (明日は休みです), waktu istirahat (昼休み), atau libur panjang (夏休み).',
      'Noun form of 休む (to rest / take off). Very versatile: a day off (明日は休みです), a break (昼休み), or a vacation (夏休み).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '休[やす]みを取[と]る', translation: ['mengambil cuti/libur', 'to take a day off'] },
        { ja: '長[なが]い休[やす]み', translation: ['libur panjang', 'a long vacation'] },
      ],
      kanjiLinks: [{ character: '休', meaning: ['istirahat; libur', 'rest; holiday'] }],
    },
    examples: [
      {
        context: ['Bertanya tentang jadwal', 'Asking about days off'],
        ja: '次[つぎ]の休[やす]みはどこかへ出[で]かける予定[よてい]ですか。',
        translation: ['Pada libur berikutnya apakah Anda berencana pergi ke suatu tempat?', 'Do you plan to go anywhere on your next day off?'],
      },
      {
        context: ['Info perpustakaan', 'Library schedule'],
        ja: 'この図書館[としょかん]は毎週[まいしゅう]月曜日[げつようび]が休[やす]みです。',
        translation: ['Perpustakaan ini tutup/libur setiap hari Senin.', 'This library is closed every Monday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 休[やす]み.', 'Choose the right meaning for 休[やす]み.'],
        '休[やす]み',
        [
          ['libur; istirahat', 'holiday; break; day off'],
          ['pekerjaan', 'work'],
          ['perjalanan', 'travel'],
          ['kesibukan', 'busyness'],
        ],
        0,
        [
          ['Benar! 休[やす]み berarti libur atau waktu istirahat.', 'Correct! 休[やす]み means day off, holiday, or break.'],
          ['Pekerjaan adalah 仕事[しごと].', 'Work is 仕事[しごと].'],
          ['Perjalanan adalah 旅行[りょこう].', 'Travel is 旅行[りょこう].'],
          ['Sibuk adalah 忙[いそが]しい.', 'Busy is 忙[いそが]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi percakapan rekan kerja berikut.', 'Complete this conversation between coworkers.'],
        '今週[こんしゅう]はとても忙[いそが]しかったので、金曜日[きんようび]に（　　）を取[と]りました。',
        [
          ['休[やす]み', '休[やす]み'],
          ['野球[やきゅう]', '野球[やきゅう]'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
          ['料理[りょうり]', '料理[りょうり]'],
        ],
        0,
        [
          ['Tepat! 休みを取る berarti mengambil cuti / hari libur.', 'Correct! 休みを取る means to take a day off.'],
          ['野球 berarti bisbol.', '野球 means baseball.'],
          ['洗濯 berarti mencuci pakaian.', '洗濯 means laundry.'],
          ['料理 berarti memasak/masakan.', '料理 means cooking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V373',
    meaning: ['hari libur (resmi/kerja)', 'day off; public holiday'],
    usage: [
      'Kata sino-Jepang (休 "libur" + 日 "hari") yang sedikit lebih formal atau tertulis dibanding 休み. Sering muncul di jadwal kereta (休日ダイヤ), survei, dan percakapan tentang "cara menghabiskan hari libur".',
      'Sino-Japanese word (休 + 日) slightly more formal/written than 休み. Common on transit timetables (休日ダイヤ) and phrases like "how you spend your days off."',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '休日[きゅうじつ]の過[す]ごし方[かた]', translation: ['cara menghabiskan hari libur', 'how one spends a day off'] },
        { ja: '休日[きゅうじつ]に出[で]かける', translation: ['pergi keluar di hari libur', 'to go out on a day off'] },
      ],
      nuance: [
        {
          compareTerm: '休み',
          compareReading: 'やすみ',
          diff: [
            '休み lebih santai dan mencakup jam istirahat singkat (昼休み) maupun cuti; 休日 khusus berarti satu hari penuh libur dari kerja/sekolah.',
            '休み is casual and covers short breaks (昼休み) or absences; 休日 specifically refers to a full non-working day / holiday.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '休', meaning: ['libur; istirahat', 'rest; holiday'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Berbincang soal hobi', 'Talking about hobbies'],
        ja: '休日[きゅうじつ]はたいてい公園[こうえん]を散歩[さんぽ]したり、映画[えいが]を見[み]たりします。',
        translation: ['Di hari libur saya biasanya jalan santai di taman atau menonton film.', 'On my days off I usually stroll in the park or watch movies.'],
      },
      {
        context: ['Melihat jadwal bus', 'Checking bus schedules'],
        ja: 'このバスは平日[へいじつ]と休日[きゅうじつ]で時間[じかん]が違[ちが]います。',
        translation: ['Bus ini jadwalnya berbeda antara hari kerja dan hari libur.', 'This bus runs on different schedules on weekdays and holidays.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 休日[きゅうじつ].', 'Choose the right meaning for 休日[きゅうじつ].'],
        '休日[きゅうじつ]',
        [
          ['hari libur', 'day off; holiday'],
          ['hari kerja', 'weekday'],
          ['waktu pagi', 'morning'],
          ['waktu luang sesaat', 'spare moment'],
        ],
        0,
        [
          ['Benar! 休日[きゅうじつ] berarti hari libur.', 'Correct! 休日[きゅうじつ] means day off or holiday.'],
          ['Hari kerja adalah 平日[へいじつ].', 'Weekday is 平日[へいじつ].'],
          ['Waktu pagi adalah 午前中[ごぜんちゅう].', 'Morning is 午前中[ごぜんちゅう].'],
          ['Waktu senggang adalah 暇[ひま].', 'Free time is 暇[ひま].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat kontras antara hari kerja dan hari libur berikut.', 'Complete this contrast between weekdays and days off.'],
        '平日[へいじつ]は会社[かいしゃ]へ行[い]きますが、（　　）は家[いえ]でのんびり料理[りょうり]をします。',
        [
          ['休日[きゅうじつ]', '休日[きゅうじつ]'],
          ['先月[せんげつ]', '先月[せんげつ]'],
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['買[か]い物[もの]', '買[か]い物[もの]'],
        ],
        0,
        [
          ['Tepat! Lawan kata langsung dari 平日 (hari kerja) adalah 休日[きゅうじつ] (hari libur).', 'Correct! The direct contrast to 平日 (weekdays) is 休日[きゅうじつ] (days off).'],
          ['先月 berarti bulan lalu.', '先月 means last month.'],
          ['水泳 berarti renang.', '水泳 means swimming.'],
          ['買い物 berarti berbelanja.', '買い物 means shopping.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V374',
    meaning: ['senggang; luang; tidak sibuk', 'free; not busy; free time'],
    usage: [
      'Lawan kata dari 忙しい (sibuk). Berfungsi sebagai kata sifat-na (暇な時間 = waktu senggang, 明日暇ですか = besok senggang?) sekaligus kata benda (暇がある = punya waktu luang).',
      'Antonym of 忙しい (busy). Works both as a na-adjective (暇な時間 = free time, 明日暇ですか = are you free tomorrow?) and as a noun (暇がある = to have spare time).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '暇[ひま]な時間[じかん]', translation: ['waktu luang', 'spare time'] },
        { ja: '暇[ひま]がある', translation: ['ada waktu senggang', 'to have free time'] },
      ],
      trap: {
        note: [
          'Saat menerangkan kata benda, 暇 memakai な (暇なとき / 暇な人), BUKAN の. Juga hati-hati menanyakan "暇ですか?" kepada atasan karena bisa bernuansa "sedang menganggur?" — gunakan お時間ありますか.',
          'Before a noun, 暇 takes な (暇なとき / 暇な人), not の. Avoid asking a superior "暇ですか?" as it can sound like "are you idle?"; use お時間ありますか instead.',
        ],
        wrong: '暇[ひま]のときに本[ほん]を読[よ]む',
        right: '暇[ひま]なときに本[ほん]を読[よ]む',
      },
    },
    examples: [
      {
        context: ['Mengajak teman', 'Inviting a friend'],
        ja: '今度[こんど]の日曜日[にちようび]、もし暇[ひま]だったら一緒[いっしょ]に映画[えいが]を見[み]ませんか。',
        translation: ['Hari Minggu nanti, kalau kamu senggang mau nonton film bersama?', 'If you are free this Sunday, would you like to see a movie together?'],
      },
      {
        context: ['Saat sedang santai', 'During downtime'],
        ja: '暇[ひま]なときはいつもカフェで音楽[おんがく]を聞[き]いています。',
        translation: ['Di waktu senggang saya selalu mendengarkan musik di kafe.', 'Whenever I have free time, I listen to music at a café.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 暇[ひま].', 'Choose the right meaning for 暇[ひま].'],
        '暇[ひま]',
        [
          ['senggang; tidak sibuk', 'free; not busy'],
          ['sangat sibuk', 'very busy'],
          ['lelah', 'tired'],
          ['senang', 'happy'],
        ],
        0,
        [
          ['Benar! 暇[ひま] berarti senggang atau luang.', 'Correct! 暇[ひま] means free or not busy.'],
          ['Sibuk adalah 忙[いそが]しい.', 'Busy is 忙[いそが]しい.'],
          ['Lelah adalah 疲[つか]れる.', 'Tired is 疲[つか]れる.'],
          ['Senang adalah 楽[たの]しい / うれしい.', 'Happy is 楽[たの]しい or うれしい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk kata sifat-na yang tepat untuk 暇[ひま] di depan kata benda.', 'Choose the right na-adjective link for 暇[ひま] before a noun.'],
        '（　　）日に部屋[へや]を片付[かたづ]けようと思[おも]っています。',
        [
          ['暇[ひま]な', '暇[ひま]な'],
          ['暇[ひま]い', '暇[ひま]い'],
          ['暇[ひま]の', '暇[ひま]の'],
          ['暇[ひま]く', '暇[ひま]く'],
        ],
        0,
        [
          ['Tepat! Kata sifat-na 暇 memakai な di depan kata benda → 暇[ひま]な日.', 'Correct! The na-adjective 暇 links with な before a noun → 暇[ひま]な日.'],
          ['暇 bukan kata sifat-i, tidak ada bentuk 暇い.', '暇 is not an i-adjective.'],
          ['Gunakan な, bukan の, untuk 暇な日.', 'Use な, not の, for 暇な日.'],
          ['暇く tidak ada karena bukan kata sifat-i.', '暇く does not exist.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V375',
    meaning: ['sibuk', 'busy'],
    usage: [
      'Kata sifat-i yang berarti sibuk karena banyak pekerjaan, jadwal, atau urusan. Lawan kata langsung dari 暇 (senggang). Bentuk lampaunya: 忙しかった.',
      'An i-adjective meaning busy with work, plans, or tasks. Direct antonym of 暇 (free). Past form: 忙しかった.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '仕事[しごと]で忙[いそが]しい', translation: ['sibuk karena pekerjaan', 'busy with work'] },
        { ja: '忙[いそが]しい毎日[まいにち]', translation: ['keseharian yang sibuk', 'busy everyday life'] },
      ],
      kanjiLinks: [{ character: '忙', meaning: ['sibuk', 'busy'] }],
    },
    examples: [
      {
        context: ['Menolak ajakan dengan sopan', 'Politely declining an invitation'],
        ja: 'すみません、今週[こんしゅう]はテストがあって少[すこ]し忙[いそが]しいんです。',
        translation: ['Maaf, minggu ini ada ujian jadi saya agak sibuk.', 'Sorry, I have exams this week so I am a bit busy.'],
      },
      {
        context: ['Menceritakan pekerjaan', 'Talking about work'],
        ja: '十二月[じゅうにがつ]は一年[いちねん]で一番[いちばん]忙[いそが]しい月[つき]です。',
        translation: ['Desember adalah bulan paling sibuk dalam setahun.', 'December is the busiest month of the year.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 忙[いそが]しい.', 'Choose the right meaning for 忙[いそが]しい.'],
        '忙[いそが]しい',
        [
          ['sibuk', 'busy'],
          ['senggang', 'free'],
          ['menyenangkan', 'fun'],
          ['sepi', 'quiet'],
        ],
        0,
        [
          ['Benar! 忙[いそが]しい berarti sibuk.', 'Correct! 忙[いそが]しい means busy.'],
          ['Senggang adalah 暇[ひま].', 'Free is 暇[ひま].'],
          ['Menyenangkan adalah 楽[たの]しい.', 'Fun is 楽[たの]しい.'],
          ['Sepi/tenang adalah 静[しず]か.', 'Quiet is 静[しず]か.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk lampau yang benar untuk 忙[いそが]しい.', 'Choose the right past tense of 忙[いそが]しい.'],
        '先月[せんげつ]はとても（　　）ので、一度[いちど]も旅行[りょこう]に行[い]けませんでした。',
        [
          ['忙[いそが]しかった', '忙[いそが]しかった'],
          ['忙[いそが]しいでした', '忙[いそが]しいでした'],
          ['忙[いそが]しだった', '忙[いそが]しだった'],
          ['忙[いそが]しくない', '忙[いそが]しくない'],
        ],
        0,
        [
          ['Tepat! Kata sifat-i berubah menjadi 〜かった pada bentuk lampau → 忙[いそが]しかった.', 'Correct! i-adjectives change to 〜かった in the past tense → 忙[いそが]しかった.'],
          ['Kata sifat-i tidak pernah membentuk 〜いでした.', 'i-adjectives never take 〜いでした.'],
          ['だった dipakai untuk kata benda/sifat-na, bukan kata sifat-i.', 'だった is for nouns/na-adjectives, not i-adjectives.'],
          ['忙しくない berarti "tidak sibuk" (masa kini).', '忙しくない means "not busy" (non-past).'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V376',
    meaning: ['perjalanan; wisata', 'travel; trip'],
    usage: [
      'Menyebut perjalanan wisata atau jalan-jalan ke luar kota/negeri. Dapat menjadi kata kerja dengan する (旅行する) atau dipakai dalam frasa 旅行に行く (pergi berwisata).',
      'Refers to leisure travel or taking a trip. Works as a suru-verb (旅行する) or in the phrase 旅行に行く (to go on a trip).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '旅行[りょこう]に行[い]く', translation: ['pergi berwisata', 'to go on a trip'] },
        { ja: '海外[かいがい]旅行[りょこう]', translation: ['wisata ke luar negeri', 'overseas travel'] },
      ],
      kanjiLinks: [
        { character: '旅', meaning: ['perjalanan', 'journey; trip'] },
        { character: '行', meaning: ['pergi', 'go'] },
      ],
    },
    examples: [
      {
        context: ['Bercerita tentang hobi', 'Talking about hobbies'],
        ja: '私[わたし]の趣味[しゅみ]はいろいろな町[まち]へ旅行[りょこう]することです。',
        translation: ['Hobi saya adalah berwisata ke berbagai kota.', 'My hobby is traveling to different towns.'],
      },
      {
        context: ['Melihat foto liburan', 'Looking at vacation photos'],
        ja: '去年[きょねん]の夏[なつ]の旅行[りょこう]の写真[しゃしん]を見[み]せてください。',
        translation: ['Tolong perlihatkan foto perjalanan musim panas tahun lalu.', 'Please show me the photos from your summer trip last year.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 旅行[りょこう].', 'Choose the right meaning for 旅行[りょこう].'],
        '旅行[りょこう]',
        [
          ['perjalanan; wisata', 'travel; trip'],
          ['jalan santai', 'stroll'],
          ['belanja', 'shopping'],
          ['olahraga', 'sports'],
        ],
        0,
        [
          ['Benar! 旅行[りょこう] berarti perjalanan wisata.', 'Correct! 旅行[りょこう] means travel or a trip.'],
          ['Jalan santai adalah 散歩[さんぽ].', 'Stroll is 散歩[さんぽ].'],
          ['Belanja adalah 買[か]い物[もの].', 'Shopping is 買[か]い物[もの].'],
          ['Olahraga adalah スポーツ.', 'Sports is スポーツ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi cerita tentang liburan ke Kyoto berikut.', 'Complete this sentence about a trip to Kyoto.'],
        '長[なが]い休[やす]みに友達[ともだち]と京都[きょうと]へ（　　）に行[い]きました。',
        [
          ['旅行[りょこう]', '旅行[りょこう]'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
          ['掃除[そうじ]', '掃除[そうじ]'],
          ['野球[やきゅう]', '野球[やきゅう]'],
        ],
        0,
        [
          ['Tepat! 京都へ旅行に行く berarti pergi berwisata ke Kyoto.', 'Correct! 京都へ旅行に行く means to go on a trip to Kyoto.'],
          ['洗濯 berarti mencuci pakaian.', '洗濯 means laundry.'],
          ['掃除 berarti bersih-bersih.', '掃除 means cleaning.'],
          ['野球 berarti bisbol.', '野球 means baseball.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V377',
    meaning: ['jalan-jalan santai', 'stroll; walk'],
    usage: [
      'Berjalan santai menikmati suasana taman, tepi sungai, atau lingkungan sekitar (bukan jalan kaki terburu-buru ke kantor). Berpasangan dengan する (散歩する) dan partikel を untuk lokasi (公園を散歩する).',
      'A leisurely walk through a park, along a river, or around the neighborhood. Used with する (散歩する) and を for the route (公園を散歩する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '公園[こうえん]を散歩[さんぽ]する', translation: ['jalan santai di taman', 'to stroll in the park'] },
        { ja: '犬[いぬ]の散歩[さんぽ]', translation: ['mengajak anjing jalan-jalan', 'walking the dog'] },
      ],
    },
    examples: [
      {
        context: ['Pagi yang cerah', 'A sunny morning'],
        ja: '天気[てんき]がよかったので、川[かわ]のそばを三十分[さんじゅっぷん]ぐらい散歩[さんぽ]しました。',
        translation: ['Karena cuacanya cerah, saya berjalan santai di tepi sungai sekitar 30 menit.', 'The weather was nice, so I strolled along the river for about 30 minutes.'],
      },
      {
        context: ['Rutinitas sore', 'Evening routine'],
        ja: '父[ちち]は毎朝[まいあさ]、近所[きんじょ]を散歩[さんぽ]しています。',
        translation: ['Ayah saya setiap pagi berjalan santai mengelilingi lingkungan sekitar.', 'My father goes for a walk around the neighborhood every morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 散歩[さんぽ].', 'Choose the right meaning for 散歩[さんぽ].'],
        '散歩[さんぽ]',
        [
          ['jalan-jalan santai', 'stroll; walk'],
          ['berenang', 'swimming'],
          ['berbelanja', 'shopping'],
          ['memasak', 'cooking'],
        ],
        0,
        [
          ['Benar! 散歩[さんぽ] berarti jalan santai.', 'Correct! 散歩[さんぽ] means a stroll or leisurely walk.'],
          ['Berenang adalah 水泳[すいえい] / 泳[およ]ぐ.', 'Swimming is 水泳[すいえい] / 泳[およ]ぐ.'],
          ['Berbelanja adalah 買[か]い物[もの].', 'Shopping is 買[か]い物[もの].'],
          ['Memasak adalah 料理[りょうり].', 'Cooking is 料理[りょうり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bersantai setelah makan malam berikut.', 'Complete this sentence about relaxing after dinner.'],
        '晩[ばん]ごはんの後[あと]、涼[すず]しい風[かぜ]を浴[あ]びながら町[まち]を（　　）しました。',
        [
          ['散歩[さんぽ]', '散歩[さんぽ]'],
          ['掃除[そうじ]', '掃除[そうじ]'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
          ['水泳[すいえい]', '水泳[すいえい]'],
        ],
        0,
        [
          ['Tepat! 町を散歩する berarti jalan santai mengelilingi kota.', 'Correct! 町を散歩する means to stroll around town.'],
          ['掃除 berarti bersih-bersih.', '掃除 means cleaning.'],
          ['洗濯 berarti mencuci baju.', '洗濯 means laundry.'],
          ['水泳 berarti renang.', '水泳 means swimming.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V378',
    meaning: ['film', 'movie; film'],
    usage: [
      'Menyebut film bioskop maupun film yang ditonton di rumah. Kata kerja pasangannya adalah 見る (映画を見る = menonton film).',
      'Refers to a movie or film watched in a theater or at home. Pairs with 見る (映画を見る = to watch a movie).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '映画[えいが]を見[み]る', translation: ['menonton film', 'to watch a movie'] },
        { ja: '好[す]きな映画[えいが]', translation: ['film favorit', 'favorite movie'] },
      ],
      kanjiLinks: [{ character: '画', meaning: ['gambar; layar', 'picture; film'] }],
    },
    examples: [
      {
        context: ['Mengisi hari hujan', 'Rainy weekend'],
        ja: '雨[あめ]が降[ふ]っていたので、家[いえ]で日本[にほん]の映画[えいが]を見[み]ました。',
        translation: ['Karena hujan, saya menonton film Jepang di rumah.', 'It was raining, so I watched a Japanese movie at home.'],
      },
      {
        context: ['Mengulas tontonan', 'Reviewing a film'],
        ja: '昨日[きのう]見[み]た映画[えいが]は最後[さいご]にとても感動[かんどう]しました。',
        translation: ['Film yang saya tonton kemarin sangat menyentuh di bagian akhirnya.', 'The movie I saw yesterday was really moving at the end.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 映画[えいが].', 'Choose the right meaning for 映画[えいが].'],
        '映画[えいが]',
        [
          ['film', 'movie; film'],
          ['bioskop', 'movie theater'],
          ['musik', 'music'],
          ['buku cerita', 'storybook'],
        ],
        0,
        [
          ['Benar! 映画[えいが] berarti film.', 'Correct! 映画[えいが] means movie.'],
          ['Bioskop adalah 映画館[えいがかん] (ada akhiran 館 = gedung).', 'Movie theater is 映画館[えいがかん].'],
          ['Musik adalah 音楽[おんがく].', 'Music is 音楽[おんがく].'],
          ['Buku adalah 本[ほん].', 'Book is 本[ほん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang tontonan akhir pekan berikut.', 'Complete this question about weekend movie plans.'],
        '週末[しゅうまつ]にどんな（　　）を見[み]ましたか。',
        [
          ['映画[えいが]', '映画[えいが]'],
          ['料理[りょうり]', '料理[りょうり]'],
          ['掃除[そうじ]', '掃除[そうじ]'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
        ],
        0,
        [
          ['Tepat! 映画を見る berarti menonton film.', 'Correct! 映画を見る means to watch a movie.'],
          ['料理 berpasangan dengan 作る/食べる, bukan 見る.', '料理 pairs with 作る or 食べる, not 見る.'],
          ['掃除 berarti bersih-bersih.', '掃除 means cleaning.'],
          ['洗濯 berarti mencuci baju.', '洗濯 means laundry.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V379',
    meaning: ['bioskop', 'movie theater; cinema'],
    usage: [
      'Gabungan 映画 ("film") + 館 ("gedung/balai", seperti pada 図書館・美術館). Menyatakan gedung tempat pemutaran film.',
      'Combines 映画 ("movie") + 館 ("hall/building," as in 図書館 and 美術館) to mean a movie theater or cinema.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '映画館[えいがかん]へ行[い]く', translation: ['pergi ke bioskop', 'to go to the movie theater'] },
        { ja: '映画館[えいがかん]のチケット', translation: ['tiket bioskop', 'movie theater ticket'] },
      ],
      kanjiLinks: [{ character: '館', meaning: ['gedung; balai', 'hall; building'] }],
    },
    examples: [
      {
        context: ['Kencan akhir pekan', 'Weekend outing'],
        ja: '駅[えき]のそばに大[おお]きい映画館[えいがかん]ができました。',
        translation: ['Di dekat stasiun baru saja berdiri bioskop yang besar.', 'A big movie theater opened near the station.'],
      },
      {
        context: ['Membeli camilan', 'Buying snacks'],
        ja: '映画館[えいがかん]に入[はい]る前[まえ]にポップコーンとジュースを買[か]いました。',
        translation: ['Sebelum masuk ke bioskop saya membeli popcorn dan jus.', 'I bought popcorn and juice before going into the cinema.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 映画館[えいがかん].', 'Choose the right meaning for 映画館[えいがかん].'],
        '映画館[えいがかん]',
        [
          ['bioskop', 'movie theater; cinema'],
          ['perpustakaan', 'library'],
          ['film', 'movie'],
          ['museum seni', 'art museum'],
        ],
        0,
        [
          ['Benar! 映画 (film) + 館 (gedung) = bioskop.', 'Correct! 映画 (movie) + 館 (hall) = movie theater.'],
          ['Perpustakaan adalah 図書館[としょかん].', 'Library is 図書館[としょかん].'],
          ['Film saja adalah 映画[えいが].', 'Just the movie is 映画[えいが].'],
          ['Museum seni adalah 美術館[びじゅつかん].', 'Art museum is 美術館[びじゅつかん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menonton di layar lebar berikut.', 'Complete this sentence about watching a film on the big screen.'],
        '大[おお]きいスクリーンで見[み]たかったので、（　　）へ行[い]きました。',
        [
          ['映画館[えいがかん]', '映画館[えいがかん]'],
          ['散歩[さんぽ]', '散歩[さんぽ]'],
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['休日[きゅうじつ]', '休日[きゅうじつ]'],
        ],
        0,
        [
          ['Tepat! Layar lebar (大きいスクリーン) merujuk ke 映画館[えいがかん] (bioskop).', 'Correct! Watching on a big screen refers to the 映画館[えいがかん] (movie theater).'],
          ['散歩 berarti jalan santai.', '散歩 means stroll.'],
          ['水泳 berarti renang.', '水泳 means swimming.'],
          ['休日 berarti hari libur.', '休日 means holiday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V380',
    meaning: ['belanja; berbelanja', 'shopping'],
    usage: [
      'Kata benda sekaligus kata kerja-suru (買い物をする) untuk aktivitas berbelanja secara umum (買い物に行く = pergi belanja).',
      'Noun and suru-verb (買い物をする) for the activity of shopping (買い物に行く = to go shopping).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '買[か]い物[もの]に行[い]く', translation: ['pergi berbelanja', 'to go shopping'] },
        { ja: '週末[しゅうまつ]の買[か]い物[もの]', translation: ['belanja akhir pekan', 'weekend shopping'] },
      ],
      kanjiLinks: [
        { character: '買', meaning: ['membeli', 'buy'] },
        { character: '物', meaning: ['benda; barang', 'thing'] },
      ],
    },
    examples: [
      {
        context: ['Rencana Sabtu', 'Saturday plans'],
        ja: '土曜日[どようび]は母[はは]とデパートへ買[か]い物[もの]に行[い]きました。',
        translation: ['Hari Sabtu saya pergi berbelanja ke department store bersama ibu.', 'On Saturday I went shopping at the department store with my mother.'],
      },
      {
        context: ['Berbelanja daring', 'Online shopping'],
        ja: '最近[さいきん]はインターネットで買[か]い物[もの]をすることが増[ふ]えました。',
        translation: ['Akhir-akhir ini saya makin sering berbelanja lewat internet.', 'Lately I have been shopping online more often.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 買[か]い物[もの].', 'Choose the right meaning for 買[か]い物[もの].'],
        '買[か]い物[もの]',
        [
          ['belanja; berbelanja', 'shopping'],
          ['makanan', 'food'],
          ['minuman', 'drink'],
          ['hadiah', 'gift'],
        ],
        0,
        [
          ['Benar! 買[か]い物[もの] berarti belanja atau kegiatan berbelanja.', 'Correct! 買[か]い物[もの] means shopping.'],
          ['Makanan adalah 食[た]べ物[もの].', 'Food is 食[た]べ物[もの].'],
          ['Minuman adalah 飲[の]み物[もの].', 'Drink is 飲[の]み物[もの].'],
          ['Hadiah adalah プレゼント.', 'Gift is プレゼント.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pergi ke pusat perbelanjaan berikut.', 'Complete this sentence about going to a shopping center.'],
        '冷蔵庫[れいぞうこ]が空[から]になったので、スーパーへ（　　）に行[い]きます。',
        [
          ['買[か]い物[もの]', '買[か]い物[もの]'],
          ['散歩[さんぽ]', '散歩[さんぽ]'],
          ['映画[えいが]', '映画[えいが]'],
          ['テニス', 'テニス'],
        ],
        0,
        [
          ['Tepat! Kulkas kosong → pergi ke supermarket untuk 買[か]い物[もの] (berbelanja).', 'Correct! An empty fridge means heading to the supermarket for 買[か]い物[もの] (shopping).'],
          ['散歩 berarti jalan santai.', '散歩 means stroll.'],
          ['映画 berarti film.', '映画 means movie.'],
          ['テニス berarti tenis.', 'テニス means tennis.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V381',
    meaning: ['olahraga', 'sports'],
    usage: [
      'Serapan dari bahasa Inggris "sports". Selalu berpasangan dengan する (スポーツをする = berolahraga).',
      'Loanword from "sports." Always pairs with する (スポーツをする = to play sports).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'スポーツをする', translation: ['berolahraga', 'to play sports'] },
        { ja: 'スポーツを見[み]る', translation: ['menonton pertandingan olahraga', 'to watch sports'] },
      ],
    },
    examples: [
      {
        context: ['Berkenalan', 'Getting to know someone'],
        ja: 'どんなスポーツが一番[いちばん]好[す]きですか。',
        translation: ['Olahraga apa yang paling Anda sukai?', 'What sport do you like the best?'],
      },
      {
        context: ['Gaya hidup sehat', 'Healthy habits'],
        ja: '休日[きゅうじつ]にスポーツをすると、とても気持[きも]ちがいいです。',
        translation: ['Berolahraga di hari libur rasanya sangat menyegarkan.', 'Playing sports on a day off feels great.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk スポーツ.', 'Choose the right meaning for スポーツ.'],
        'スポーツ',
        [
          ['olahraga', 'sports'],
          ['supermarket', 'supermarket'],
          ['koper', 'suitcase'],
          ['rok', 'skirt'],
        ],
        0,
        [
          ['Benar! スポーツ berarti olahraga.', 'Correct! スポーツ means sports.'],
          ['Supermarket adalah スーパー.', 'Supermarket is スーパー.'],
          ['Koper adalah スーツケース.', 'Suitcase is スーツケース.'],
          ['Rok adalah スカート.', 'Skirt is スカート.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang aktivitas di gimnasium berikut.', 'Complete this sentence about being active.'],
        '私[わたし]は体[からだ]を動[うご]かすのが好[す]きなので、よく（　　）をします。',
        [
          ['スポーツ', 'スポーツ'],
          ['映画館[えいがかん]', '映画館[えいがかん]'],
          ['夕方[ゆうがた]', '夕方[ゆうがた]'],
          ['去年[きょねん]', '去年[きょねん]'],
        ],
        0,
        [
          ['Tepat! 体を動かす (menggerakkan tubuh) berpasangan erat dengan スポーツをする.', 'Correct! Moving your body pairs naturally with スポーツをする (playing sports).'],
          ['映画館 berarti bioskop.', '映画館 means movie theater.'],
          ['夕方 berarti sore.', '夕方 means evening.'],
          ['去年 berarti tahun lalu.', '去年 means last year.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V382',
    meaning: ['sepak bola', 'soccer; football'],
    usage: [
      'Serapan dari bahasa Inggris "soccer" (di Jepang, フットボール lebih sering mengacu ke American football). Berpasangan dengan する (サッカーをする).',
      'Loanword from "soccer." Pairs with する (サッカーをする = to play soccer).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'サッカーをする', translation: ['bermain sepak bola', 'to play soccer'] },
        { ja: 'サッカーの試合[しあい]', translation: ['pertandingan sepak bola', 'a soccer match'] },
      ],
    },
    examples: [
      {
        context: ['Di lapangan', 'On the field'],
        ja: '日曜日[にちようび]の朝[あさ]、友達[ともだち]と公園[こうえん]でサッカーをしました。',
        translation: ['Minggu pagi saya bermain sepak bola di taman bersama teman-teman.', 'On Sunday morning I played soccer in the park with friends.'],
      },
      {
        context: ['Menonton pertandingan', 'Watching a game'],
        ja: '昨日[きのう]の夜[よる]、テレビでサッカーの試合[しあい]を見[み]ました。',
        translation: ['Tadi malam saya menonton pertandingan sepak bola di TV.', 'Last night I watched a soccer match on TV.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk サッカー.', 'Choose the right meaning for サッカー.'],
        'サッカー',
        [
          ['sepak bola', 'soccer'],
          ['bisbol', 'baseball'],
          ['tenis', 'tennis'],
          ['renang', 'swimming'],
        ],
        0,
        [
          ['Benar! サッカー berarti sepak bola.', 'Correct! サッカー means soccer.'],
          ['Bisbol adalah 野球[やきゅう].', 'Baseball is 野球[やきゅう].'],
          ['Tenis adalah テニス.', 'Tennis is テニス.'],
          ['Renang adalah 水泳[すいえい].', 'Swimming is 水泳[すいえい].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang olahraga menendang bola berikut.', 'Complete this sentence about kicking a ball into a goal.'],
        '弟[おとうと]は学校[がっこう]のクラブで毎日[まいにち]（　　）の練習[れんしゅう]をしています。',
        [
          ['サッカー', 'サッカー'],
          ['洗濯[せんたく]', '洗濯[せんたく]'],
          ['掃除[そうじ]', '掃除[そうじ]'],
          ['買[か]い物[もの]', '買[か]い物[もの]'],
        ],
        0,
        [
          ['Tepat! Klub olahraga sekolah yang berlatih setiap hari cocok dengan サッカー.', 'Correct! Practicing daily in a school club fits サッカー (soccer).'],
          ['洗濯 berarti mencuci pakaian.', '洗濯 means laundry.'],
          ['掃除 berarti bersih-bersih.', '掃除 means cleaning.'],
          ['買い物 berarti berbelanja.', '買い物 means shopping.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V383',
    meaning: ['bisbol', 'baseball'],
    usage: [
      'Olahraga paling populer di Jepang (野 "lapangan" + 球 "bola"). Sama seperti olahraga lain, berpasangan dengan する (野球をする = bermain bisbol).',
      'Japan’s most popular team sport (野 "field" + 球 "ball"). Pairs with する (野球をする = to play baseball).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '野球[やきゅう]の試合[しあい]', translation: ['pertandingan bisbol', 'a baseball game'] },
        { ja: '高校[こうこう]野球[やきゅう]', translation: ['bisbol tingkat SMA', 'high school baseball'] },
      ],
    },
    examples: [
      {
        context: ['Nonton di stadion', 'At the stadium'],
        ja: '父[ちち]と一緒[いっしょ]に東京[とうきょう]ドームで野球[やきゅう]を見[み]ました。',
        translation: ['Saya menonton pertandingan bisbol di Tokyo Dome bersama ayah.', 'I watched a baseball game at Tokyo Dome with my father.'],
      },
      {
        context: ['Hobi masa kecil', 'Childhood hobby'],
        ja: '小学生[しょうがくせい]のとき、放課後[ほうかご]いつも公園[こうえん]で野球[やきゅう]をしていました。',
        translation: ['Saat SD, sepulang sekolah saya selalu bermain bisbol di taman.', 'In elementary school, I always played baseball at the park after class.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 野球[やきゅう].', 'Choose the right meaning for 野球[やきゅう].'],
        '野球[やきゅう]',
        [
          ['bisbol', 'baseball'],
          ['sepak bola', 'soccer'],
          ['renang', 'swimming'],
          ['sayuran', 'vegetables'],
        ],
        0,
        [
          ['Benar! 野球[やきゅう] berarti bisbol.', 'Correct! 野球[やきゅう] means baseball.'],
          ['Sepak bola adalah サッカー.', 'Soccer is サッカー.'],
          ['Renang adalah 水泳[すいえい].', 'Swimming is 水泳[すいえい].'],
          ['Sayuran adalah 野菜[やさい] (kanji pertama sama 野, tapi keduanya beda!).', 'Vegetables is 野菜[やさい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang olahraga dengan pemukul dan sarung tangan berikut.', 'Complete this sentence about playing with a bat and glove.'],
        'バットとグローブを持[も]って、広場[ひろば]で（　　）をしました。',
        [
          ['野球[やきゅう]', '野球[やきゅう]'],
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['料理[りょうり]', '料理[りょうり]'],
          ['旅行[りょこう]', '旅行[りょこう]'],
        ],
        0,
        [
          ['Tepat! Pemukul (バット) dan sarung tangan tangkap (グローブ) adalah perlengkapan 野球[やきゅう] (bisbol).', 'Correct! A bat and glove are equipment for 野球[やきゅう] (baseball).'],
          ['水泳 adalah renang.', '水泳 is swimming.'],
          ['料理 adalah memasak.', '料理 is cooking.'],
          ['旅行 adalah berwisata.', '旅行 is travel.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V384',
    meaning: ['tenis', 'tennis'],
    usage: [
      'Serapan dari bahasa Inggris "tennis". Berpasangan dengan する (テニスをする = bermain tenis).',
      'Loanword from "tennis." Pairs with する (テニスをする = to play tennis).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'テニスをする', translation: ['bermain tenis', 'to play tennis'] },
        { ja: 'テニスコート', translation: ['lapangan tenis', 'tennis court'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan klub kampus', 'University club'],
        ja: '大学[だいがく]のサークルで毎週[まいしゅう]土曜日[どようび]にテニスをしています。',
        translation: ['Saya bermain tenis setiap hari Sabtu di klub kampus.', 'I play tennis every Saturday with my university club.'],
      },
      {
        context: ['Mengajak teman berolahraga', 'Inviting a friend'],
        ja: '天気[てんき]が晴[は]れたら、明日[あした]コートでテニスをしませんか。',
        translation: ['Kalau besok cerah, mau main tenis di lapangan?', 'If it is sunny tomorrow, shall we play tennis at the court?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk テニス.', 'Choose the right meaning for テニス.'],
        'テニス',
        [
          ['tenis', 'tennis'],
          ['sepak bola', 'soccer'],
          ['bisbol', 'baseball'],
          ['tes; ujian', 'test; exam'],
        ],
        0,
        [
          ['Benar! テニス berarti tenis.', 'Correct! テニス means tennis.'],
          ['Sepak bola adalah サッカー.', 'Soccer is サッカー.'],
          ['Bisbol adalah 野球[やきゅう].', 'Baseball is 野球[やきゅう].'],
          ['Ujian adalah テスト (perhatikan ス vs ト).', 'Test is テスト.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang olahraga memakai raket berikut.', 'Complete this sentence about playing with a racket.'],
        '新[あたら]しいラケットを買[か]ったので、早[はや]く（　　）がしたいです。',
        [
          ['テニス', 'テニス'],
          ['サッカー', 'サッカー'],
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['散歩[さんぽ]', '散歩[さんぽ]'],
        ],
        0,
        [
          ['Tepat! Raket (ラケット) dipakai untuk bermain テニス (tenis).', 'Correct! A racket is used to play テニス (tennis).'],
          ['サッカー dimainkan dengan kaki tanpa raket.', 'Soccer is played without a racket.'],
          ['水泳 adalah renang.', '水泳 is swimming.'],
          ['散歩 adalah jalan santai.', '散歩 is strolling.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V385',
    meaning: ['renang; olahraga renang', 'swimming'],
    usage: [
      'Kata benda untuk cabang olahraga atau aktivitas renang (水 "air" + 泳 "berenang"). Berbeda dari kata kerja 泳ぐ ("berenang"), 水泳 dipakai sebagai nama olahraga atau mata pelajaran (水泳の授業).',
      'Noun for the sport or activity of swimming (水 "water" + 泳 "swim"). Used as the sport/subject name (水泳の授業), whereas the action verb is 泳ぐ.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '水泳[すいえい]の選手[せんしゅ]', translation: ['atlet renang', 'a competitive swimmer'] },
        { ja: '水泳[すいえい]を習[なら]う', translation: ['belajar berenang', 'to take swimming lessons'] },
      ],
      kanjiLinks: [{ character: '水', meaning: ['air', 'water'] }],
    },
    examples: [
      {
        context: ['Pelajaran sekolah', 'School class'],
        ja: '夏[なつ]になると学校[がっこう]のプールで水泳[すいえい]の授業[じゅぎょう]が始[はじ]まります。',
        translation: ['Saat musim panas tiba, pelajaran renang di kolam sekolah pun dimulai.', 'When summer arrives, swimming lessons begin in the school pool.'],
      },
      {
        context: ['Menjaga kebugaran', 'Staying fit'],
        ja: '体[からだ]に負担[ふたん]が少[すく]ないので、水泳[すいえい]を続[つづ]けています。',
        translation: ['Karena tidak membebani sendi tubuh, saya terus berolahraga renang.', 'Because it is gentle on the body, I keep up swimming.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 水泳[すいえい].', 'Choose the right meaning for 水泳[すいえい].'],
        '水泳[すいえい]',
        [
          ['renang', 'swimming'],
          ['bisbol', 'baseball'],
          ['mencuci baju', 'laundry'],
          ['memasak', 'cooking'],
        ],
        0,
        [
          ['Benar! 水 (air) + 泳 (berenang) = olahraga renang.', 'Correct! 水 (water) + 泳 (swim) = swimming.'],
          ['Bisbol adalah 野球[やきゅう].', 'Baseball is 野球[やきゅう].'],
          ['Mencuci baju adalah 洗濯[せんたく].', 'Laundry is 洗濯[せんたく].'],
          ['Memasak adalah 料理[りょうり].', 'Cooking is 料理[りょうり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang olahraga di kolam renang berikut.', 'Complete this sentence about a pool sport.'],
        '姉[あね]は子供[こども]のころから（　　）が得意[とくい]で、大会[たいかい]にも出[で]ました。',
        [
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['掃除[そうじ]', '掃除[そうじ]'],
          ['買[か]い物[もの]', '買[か]い物[もの]'],
          ['映画館[えいがかん]', '映画館[えいがかん]'],
        ],
        0,
        [
          ['Tepat! 水泳が得意 berarti jago berenang.', 'Correct! 水泳が得意 means being good at swimming.'],
          ['掃除 berarti bersih-bersih.', '掃除 means cleaning.'],
          ['買い物 berarti berbelanja.', '買い物 means shopping.'],
          ['映画館 berarti bioskop.', '映画館 means movie theater.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V386',
    meaning: ['masakan; memasak', 'cooking; cuisine; dish'],
    usage: [
      'Memiliki dua peran utama: sebagai kata benda berarti "masakan/kuliner" (日本料理 = masakan Jepang), dan dengan する berarti "memasak" (料理をする).',
      'Serves two roles: as a noun meaning "cuisine / dish" (日本料理 = Japanese food), and with する meaning "to cook" (料理をする).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '料理[りょうり]を作[つく]る', translation: ['memasak hidangan', 'to cook a meal'] },
        { ja: '日本[にほん]料理[りょうり]', translation: ['masakan Jepang', 'Japanese cuisine'] },
      ],
    },
    examples: [
      {
        context: ['Hobi di akhir pekan', 'Weekend hobby'],
        ja: '休日[きゅうじつ]は時間[じかん]があるので、ゆっくり料理[りょうり]を作[つく]ります。',
        translation: ['Di hari libur ada banyak waktu, jadi saya memasak dengan santai.', 'On days off I have time, so I enjoy cooking leisurely.'],
      },
      {
        context: ['Makan bersama teman', 'Dining with friends'],
        ja: 'インドネシア料理[りょうり]の中[なか]でナシゴレンが一番[いちばん]好[す]きです。',
        translation: ['Di antara masakan Indonesia, saya paling suka nasi goreng.', 'Among Indonesian dishes, I like nasi goreng the best.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 料理[りょうり].', 'Choose the right meaning for 料理[りょうり].'],
        '料理[りょうり]',
        [
          ['masakan; memasak', 'cooking; cuisine'],
          ['membersihkan rumah', 'cleaning'],
          ['mencuci pakaian', 'laundry'],
          ['perjalanan', 'travel'],
        ],
        0,
        [
          ['Benar! 料理[りょうり] berarti masakan atau kegiatan memasak.', 'Correct! 料理[りょうり] means cooking or cuisine.'],
          ['Membersihkan adalah 掃除[そうじ].', 'Cleaning is 掃除[そうじ].'],
          ['Mencuci pakaian adalah 洗濯[せんたく].', 'Laundry is 洗濯[せんたく].'],
          ['Perjalanan adalah 旅行[りょこう].', 'Travel is 旅行[りょこう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pujian tentang keterampilan di dapur berikut.', 'Complete this compliment about cooking skill.'],
        '兄[あに]はとても（　　）が上手[じょうず]で、パスタをよく作[つく]ってくれます。',
        [
          ['料理[りょうり]', '料理[りょうり]'],
          ['水泳[すいえい]', '水泳[すいえい]'],
          ['映画[えいが]', '映画[えいが]'],
          ['休日[きゅうじつ]', '休日[きゅうじつ]'],
        ],
        0,
        [
          ['Tepat! Sering membuat pasta menunjukkan bahwa ia pandai 料理[りょうり] (memasak).', 'Correct! Frequently making pasta shows skill at 料理[りょうり] (cooking).'],
          ['水泳 berarti renang.', '水泳 means swimming.'],
          ['映画 berarti film.', '映画 means movie.'],
          ['休日 berarti hari libur.', '休日 means holiday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V387',
    meaning: ['bersih-bersih; membersihkan', 'cleaning'],
    usage: [
      'Menyebut kegiatan membersihkan ruangan, rumah, atau kelas (menyapu, mengepel, menyedot debu). Dipakai dengan する (部屋を掃除する).',
      'Refers to cleaning a room, house, or classroom (sweeping, vacuuming, wiping). Used with する (部屋を掃除する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '部屋[へや]を掃除[そうじ]する', translation: ['membersihkan kamar', 'to clean one’s room'] },
        { ja: '大掃除[おおそうじ]', translation: ['bersih-bersih besar (akhir tahun)', 'deep / year-end cleaning'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas Minggu pagi', 'Sunday morning chores'],
        ja: '日曜日[にちようび]の朝[あさ]は部屋[へや]を掃除[そうじ]してから朝[あさ]ごはんを食[た]べます。',
        translation: ['Minggu pagi saya membersihkan kamar dulu baru sarapan.', 'On Sunday mornings I clean my room before eating breakfast.'],
      },
      {
        context: ['Di sekolah Jepang', 'At a Japanese school'],
        ja: '授業[じゅぎょう]の後[あと]、生徒[せいと]みんなで教室[きょうしつ]の掃除[そうじ]をします。',
        translation: ['Setelah pelajaran usai, semua siswa bersama-sama membersihkan kelas.', 'After class, all the students clean the classroom together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 掃除[そうじ].', 'Choose the right meaning for 掃除[そうじ].'],
        '掃除[そうじ]',
        [
          ['bersih-bersih; membersihkan', 'cleaning'],
          ['mencuci pakaian', 'laundry'],
          ['memasak', 'cooking'],
          ['berbelanja', 'shopping'],
        ],
        0,
        [
          ['Benar! 掃除[そうじ] berarti kegiatan bersih-bersih.', 'Correct! 掃除[そうじ] means cleaning.'],
          ['Mencuci pakaian adalah 洗濯[せんたく].', 'Laundry is 洗濯[せんたく].'],
          ['Memasak adalah 料理[りょうり].', 'Cooking is 料理[りょうり].'],
          ['Berbelanja adalah 買[か]い物[もの].', 'Shopping is 買[か]い物[もの].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menyambut tamu berikut.', 'Complete this sentence about preparing for guests.'],
        '午後[ごご]に友達[ともだち]が来[く]るので、午前中[ごぜんちゅう]にリビングを（　　）しました。',
        [
          ['掃除[そうじ]', '掃除[そうじ]'],
          ['旅行[りょこう]', '旅行[りょこう]'],
          ['野球[やきゅう]', '野球[やきゅう]'],
          ['映画[えいが]', '映画[えいが]'],
        ],
        0,
        [
          ['Tepat! リビングを掃除する berarti membersihkan ruang tamu.', 'Correct! リビングを掃除する means to clean the living room.'],
          ['旅行 berarti berwisata.', '旅行 means travel.'],
          ['野球 berarti bisbol.', '野球 means baseball.'],
          ['映画 berarti film.', '映画 means movie.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V388',
    meaning: ['mencuci pakaian; cucian', 'laundry; washing clothes'],
    usage: [
      'Khusus untuk mencuci pakaian atau kain (bukan mencuci piring atau tangan, yang memakai 洗う). Dipakai dengan する (洗濯をする).',
      'Specifically means doing laundry / washing clothes (for hands or dishes, use 洗う). Used with する (洗濯をする).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '洗濯[せんたく]をする', translation: ['mencuci baju', 'to do the laundry'] },
        { ja: '洗濯[せんたく]機[き]', translation: ['mesin cuci', 'washing machine'] },
      ],
    },
    examples: [
      {
        context: ['Cuaca cerah', 'Clear sunny weather'],
        ja: '今日[きょう]はよく晴[は]れているので、朝[あさ]早[はや]く洗濯[せんたく]をしました。',
        translation: ['Karena hari ini sangat cerah, saya mencuci pakaian pagi-pagi.', 'It is nice and sunny today, so I did the laundry early in the morning.'],
      },
      {
        context: ['Melihat tumpukan baju', 'Piled-up laundry'],
        ja: '一週間[いっしゅうかん]忙[いそが]しかったので、週末[しゅうまつ]にまとめて洗濯[せんたく]します。',
        translation: ['Karena seminggu penuh sibuk, saya mencuci baju sekaligus di akhir pekan.', 'I was busy all week, so I will do all the laundry at once on the weekend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 洗濯[せんたく].', 'Choose the right meaning for 洗濯[せんたく].'],
        '洗濯[せんたく]',
        [
          ['mencuci pakaian', 'laundry'],
          ['membersihkan kamar', 'cleaning'],
          ['memasak', 'cooking'],
          ['berjalan santai', 'strolling'],
        ],
        0,
        [
          ['Benar! 洗濯[せんたく] berarti mencuci pakaian.', 'Correct! 洗濯[せんたく] means doing laundry.'],
          ['Membersihkan kamar adalah 掃除[そうじ].', 'Cleaning is 掃除[そうじ].'],
          ['Memasak adalah 料理[りょうり].', 'Cooking is 料理[りょうり].'],
          ['Berjalan santai adalah 散歩[さんぽ].', 'Strolling is 散歩[さんぽ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hari hujan berikut.', 'Complete this sentence about chores on a rainy day.'],
        '雨[あめ]が降[ふ]っていて服[ふく]が乾[かわ]かないので、今日[きょう]は（　　）をやめました。',
        [
          ['洗濯[せんたく]', '洗濯[せんたく]'],
          ['テニス', 'テニス'],
          ['映画[えいが]', '映画[えいが]'],
          ['散歩[さんぽ]', '散歩[さんぽ]'],
        ],
        0,
        [
          ['Tepat! Karena hujan baju tidak akan kering, jadi batal 洗濯[せんたく] (mencuci baju).', 'Correct! Since clothes will not dry in the rain, you skip 洗濯[せんたく] (laundry).'],
          ['テニス adalah tenis.', 'テニス is tennis.'],
          ['映画 adalah film.', '映画 is movie.'],
          ['散歩 adalah jalan santai.', '散歩 is strolling.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V389',
    meaning: ['bermain; nongkrong; bersenang-senang', 'to play; to hang out'],
    usage: [
      'Bukan hanya untuk anak-anak bermain, bagi remaja dan orang dewasa 遊ぶ sangat umum berarti "hang out / jalan bareng teman" (友達と遊ぶ). Kata kerja godan berakhiran ぶ → 遊んで.',
      'Not just for kids playing—for teens and adults 遊ぶ very commonly means "to hang out / spend fun time with friends" (友達と遊ぶ). Godan -bu verb → 遊んで.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '友達[ともだち]と遊[あそ]ぶ', translation: ['main / jalan bareng teman', 'to hang out with friends'] },
        { ja: '遊[あそ]びに行[い]く', translation: ['pergi main / berkunjung', 'to go hang out / visit'] },
      ],
      trap: {
        note: [
          'Jangan memakai 遊ぶ untuk bermain olahraga atau alat musik! Olahraga memakai する (サッカーをする), gitar/piano memakai 弾[ひ]く. 遊ぶ berarti "bermain santai / nongkrong".',
          'Never use 遊ぶ for sports or musical instruments! Use する for sports (サッカーをする) and 弾く for piano/guitar; 遊ぶ means "to play / hang out."',
        ],
        wrong: 'テニスを遊[あそ]びます',
        right: 'テニスをします / 友達[ともだち]と遊[あそ]びます',
      },
      kanjiLinks: [{ character: '遊', meaning: ['bermain', 'play'] }],
    },
    examples: [
      {
        context: ['Rencana akhir pekan', 'Weekend plans'],
        ja: '土曜日[どようび]は渋谷[しぶや]で大学[だいがく]の友達[ともだち]と遊[あそ]びました。',
        translation: ['Hari Sabtu saya jalan-jalan bersama teman kampus di Shibuya.', 'On Saturday I hung out with college friends in Shibuya.'],
      },
      {
        context: ['Di taman', 'At the park'],
        ja: '公園[こうえん]で子供[こども]たちが元気[げんき]に遊[あそ]んでいます。',
        translation: ['Di taman anak-anak sedang bermain dengan riang.', 'Children are playing energetically in the park.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 遊[あそ]ぶ.', 'Choose the right meaning for 遊[あそ]ぶ.'],
        '遊[あそ]ぶ',
        [
          ['bermain; hang out', 'to play; to hang out'],
          ['berenang', 'to swim'],
          ['bernyanyi', 'to sing'],
          ['menari', 'to dance'],
        ],
        0,
        [
          ['Benar! 遊[あそ]ぶ berarti bermain atau hang out.', 'Correct! 遊[あそ]ぶ means to play or hang out.'],
          ['Berenang adalah 泳[およ]ぐ.', 'To swim is 泳[およ]ぐ.'],
          ['Bernyanyi adalah 歌[うた]う.', 'To sing is 歌[うた]う.'],
          ['Menari adalah 踊[おど]る.', 'To dance is 踊[おど]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang benar untuk 遊[あそ]ぶ.', 'Choose the right te-form of 遊[あそ]ぶ.'],
        '昨日[きのう]は一日中[いちにちじゅう]友達[ともだち]と（　　）、とても楽[たの]しかったです。',
        [
          ['遊[あそ]んで', '遊[あそ]んで'],
          ['遊[あそ]って', '遊[あそ]って'],
          ['遊[あそ]いで', '遊[あそ]いで'],
          ['遊[あそ]びて', '遊[あそ]びて'],
        ],
        0,
        [
          ['Tepat! Kata kerja godan berakhiran ぶ berubah menjadi んで → 遊[あそ]んで.', 'Correct! Godan -bu verbs take んで → 遊[あそ]んで.'],
          ['って dipakai untuk akhiran う・つ・る.', 'って is for う, つ, and る endings.'],
          ['いで dipakai untuk akhiran ぐ (seperti 泳ぐ → 泳いで).', 'いで is for ぐ endings (like 泳ぐ → 泳いで).'],
          ['遊びて bukan bentuk-te yang benar.', '遊びて is not a valid te-form.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V390',
    meaning: ['berenang', 'to swim'],
    usage: [
      'Kata kerja intransitif untuk berenang (di kolam atau di laut, lokasi memakai で: プールで泳ぐ). Godan berakhiran ぐ → bentuk-te 泳いで.',
      'Intransitive verb meaning to swim (location takes で: プールで泳ぐ). Godan -gu verb → te-form 泳いで.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '海[うみ]で泳[およ]ぐ', translation: ['berenang di laut', 'to swim in the sea'] },
        { ja: 'プールで泳[およ]ぐ', translation: ['berenang di kolam renang', 'to swim in a pool'] },
      ],
    },
    examples: [
      {
        context: ['Liburan musim panas', 'Summer vacation'],
        ja: '夏休[なつやす]みに沖縄[おきなわ]のきれいな海[うみ]で泳[およ]ぎました。',
        translation: ['Saat libur musim panas saya berenang di laut Okinawa yang indah.', 'During summer vacation I swam in the clear sea of Okinawa.'],
      },
      {
        context: ['Berolahraga di kolam', 'Working out at the pool'],
        ja: '私[わたし]はまだあまり速[はや]く泳[およ]ぐことができません。',
        translation: ['Saya masih belum bisa berenang terlalu cepat.', 'I still cannot swim very fast.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 泳[およ]ぐ.', 'Choose the right meaning for 泳[およ]ぐ.'],
        '泳[およ]ぐ',
        [
          ['berenang', 'to swim'],
          ['bermain', 'to play'],
          ['membuat', 'to make'],
          ['bertemu', 'to meet'],
        ],
        0,
        [
          ['Benar! 泳[およ]ぐ berarti berenang.', 'Correct! 泳[およ]ぐ means to swim.'],
          ['Bermain adalah 遊[あそ]ぶ.', 'To play is 遊[あそ]ぶ.'],
          ['Membuat adalah 作[つく]る.', 'To make is 作[つく]る.'],
          ['Bertemu adalah 会[あ]う.', 'To meet is 会[あ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang tepat untuk 泳[およ]ぐ.', 'Choose the correct te-form of 泳[およ]ぐ.'],
        '海[うみ]で一時間[いちじかん]（　　）、とても疲[つか]れました。',
        [
          ['泳[およ]いで', '泳[およ]いで'],
          ['泳[およ]いて', '泳[およ]いて'],
          ['泳[およ]んで', '泳[およ]んで'],
          ['泳[およ]って', '泳[およ]って'],
        ],
        0,
        [
          ['Tepat! Kata kerja berakhiran ぐ berubah menjadi いで (bersuara で) → 泳[およ]いで.', 'Correct! Verbs ending in ぐ change to いで (voiced で) → 泳[およ]いで.'],
          ['いて untuk akhiran く (tanpa tenten), sedangkan 泳ぐ memakai ぐ.', 'いて is for く verbs; 泳ぐ ends in ぐ so it takes いで.'],
          ['んで untuk akhiran む・ぶ・ぬ.', 'んで is for む, ぶ, and ぬ verbs.'],
          ['って untuk akhiran う・つ・る.', 'って is for う, つ, and る verbs.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V391',
    meaning: ['bernyanyi; menyanyikan', 'to sing'],
    usage: [
      'Kata kerja transitif untuk bernyanyi atau menyanyikan sebuah lagu (歌を歌う). Sangat sering dipakai dalam konteks karaoke bersama teman.',
      'Transitive verb meaning to sing a song (歌を歌う). Frequently used when talking about karaoke with friends.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '日本[にほん]の歌[うた]を歌[うた]う', translation: ['menyanyikan lagu Jepang', 'to sing a Japanese song'] },
        { ja: 'カラオケで歌[うた]う', translation: ['bernyanyi di karaoke', 'to sing at karaoke'] },
      ],
      kanjiLinks: [{ character: '歌', meaning: ['lagu; bernyanyi', 'song; sing'] }],
    },
    examples: [
      {
        context: ['Di karaoke', 'At karaoke'],
        ja: '週末[しゅうまつ]に友達[ともだち]とカラオケへ行[い]って、好[す]きな歌[うた]をたくさん歌[うた]いました。',
        translation: ['Akhir pekan saya pergi karaoke bersama teman dan menyanyikan banyak lagu favorit.', 'On the weekend I went to karaoke with friends and sang lots of favorite songs.'],
      },
      {
        context: ['Pesta ulang tahun', 'Birthday party'],
        ja: 'みんなでハッピーバースデーの歌[うた]を歌[うた]いました。',
        translation: ['Kami semua bersama-sama menyanyikan lagu selamat ulang tahun.', 'Everyone sang the Happy Birthday song together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 歌[うた]う.', 'Choose the right meaning for 歌[うた]う.'],
        '歌[うた]う',
        [
          ['bernyanyi', 'to sing'],
          ['menari', 'to dance'],
          ['memotret', 'to take a photo'],
          ['meminjamkan', 'to lend'],
        ],
        0,
        [
          ['Benar! 歌[うた]う berarti bernyanyi.', 'Correct! 歌[うた]う means to sing.'],
          ['Menari adalah 踊[おど]る.', 'To dance is 踊[おど]る.'],
          ['Memotret adalah 撮[と]る.', 'To take a photo is 撮[と]る.'],
          ['Meminjamkan adalah 貸[か]す.', 'To lend is 貸[か]す.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hobi musik berikut.', 'Complete this sentence about enjoying singing.'],
        '妹[いもうと]はお風呂[ふろ]に入[はい]りながらよく好[す]きな曲[きょく]を（　　）。',
        [
          ['歌[うた]います', '歌[うた]います'],
          ['撮[と]ります', '撮[と]ります'],
          ['貸[か]します', '貸[か]します'],
          ['泳[およ]ぎます', '泳[およ]ぎます'],
        ],
        0,
        [
          ['Tepat! 曲を歌います berarti menyanyikan lagu.', 'Correct! 曲を歌います means to sing a song.'],
          ['撮ります berarti memotret.', '撮ります means to take a photo.'],
          ['貸します berarti meminjamkan.', '貸します means to lend.'],
          ['泳ぎます berarti berenang.', '泳ぎます means to swim.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V392',
    meaning: ['menari; berdansa', 'to dance'],
    usage: [
      'Menyatakan gerakan menari mengikuti irama, mulai dari tarian tradisional Jepang (盆踊り) hingga dansa modern (ダンスを踊る). Kata kerja godan → 踊って.',
      'Means to dance to music, from traditional Japanese dances (盆踊り) to modern dance (ダンスを踊る). Godan verb → 踊って.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '音楽[おんがく]に合[あ]わせて踊[おど]る', translation: ['menari mengikuti musik', 'to dance to the music'] },
        { ja: '盆踊[ぼんおど]りを踊[おど]る', translation: ['menari tarian Bon Odori', 'to dance the Bon Odori'] },
      ],
    },
    examples: [
      {
        context: ['Festival musim panas', 'Summer festival'],
        ja: '夏祭[なつまつ]りで浴衣[ゆかた]を着[き]てみんなで踊[おど]りました。',
        translation: ['Di festival musim panas kami mengenakan yukata dan menari bersama.', 'At the summer festival we wore yukata and danced together.'],
      },
      {
        context: ['Pesta perpisahan', 'Farewell party'],
        ja: '姉[あね]は高校[こうこう]のときからダンスを踊[おど]るのが大好[だいす]きです。',
        translation: ['Kakak perempuan saya sejak SMA sangat suka menari.', 'My older sister has loved dancing ever since high school.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 踊[おど]る.', 'Choose the right meaning for 踊[おど]る.'],
        '踊[おど]る',
        [
          ['menari; berdansa', 'to dance'],
          ['bernyanyi', 'to sing'],
          ['berenang', 'to swim'],
          ['lelah', 'to get tired'],
        ],
        0,
        [
          ['Benar! 踊[おど]る berarti menari.', 'Correct! 踊[おど]る means to dance.'],
          ['Bernyanyi adalah 歌[うた]う.', 'To sing is 歌[うた]う.'],
          ['Berenang adalah 泳[およ]ぐ.', 'To swim is 泳[およ]ぐ.'],
          ['Lelah adalah 疲[つか]れる.', 'To get tired is 疲[つか]れる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang suasana festival berikut.', 'Complete this sentence about a lively festival scene.'],
        '太鼓[たいこ]の音[おと]が鳴[な]り始[はじ]めると、広[ひろ]い輪[わ]になって（　　）始[はじ]めました。',
        [
          ['踊[おど]り', '踊[おど]り'],
          ['借[か]り', '借[か]り'],
          ['会[あ]い', '会[あ]い'],
          ['作[つく]り', '作[つく]り'],
        ],
        0,
        [
          ['Tepat! 輪になって踊り始める berarti mulai menari membentuk lingkaran.', 'Correct! 輪になって踊り始める means to start dancing in a circle.'],
          ['借り berarti meminjam.', '借り means borrow.'],
          ['会い berarti bertemu.', '会い means meet.'],
          ['作り berarti membuat.', '作り means make.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V393',
    meaning: ['membuat; memasak', 'to make; to create'],
    usage: [
      'Kata kerja transitif serbaguna untuk membuat benda, masakan, rencana, atau bahkan menjalin pertemanan (友達を作る). Godan berakhiran る → 作って.',
      'Versatile transitive verb for making food, items, plans, or even making friends (友達を作る). Godan -ru verb → 作って.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '朝[あさ]ごはんを作[つく]る', translation: ['membuat sarapan', 'to make breakfast'] },
        { ja: '新[あたら]しい友達[ともだち]を作[つく]る', translation: ['mencari teman baru', 'to make new friends'] },
      ],
      kanjiLinks: [{ character: '作', meaning: ['membuat', 'make'] }],
    },
    examples: [
      {
        context: ['Memasak di akhir pekan', 'Weekend cooking'],
        ja: '日曜日[にちようび]の夜[よる]、家族[かぞく]のためにカレーを作[つく]りました。',
        translation: ['Minggu malam saya memasak kari untuk keluarga.', 'On Sunday evening I made curry for my family.'],
      },
      {
        context: ['Hadiah buatan tangan', 'Handmade gift'],
        ja: '妹[いもうと]は紙[かみ]でかわいい鶴[つる]を作[つく]りました。',
        translation: ['Adik perempuan saya membuat bangau lucu dari kertas.', 'My younger sister made a cute paper crane.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 作[つく]る.', 'Choose the right meaning for 作[つく]る.'],
        '作[つく]る',
        [
          ['membuat', 'to make'],
          ['memotret', 'to take a photo'],
          ['meminjam', 'to borrow'],
          ['bertemu', 'to meet'],
        ],
        0,
        [
          ['Benar! 作[つく]る berarti membuat.', 'Correct! 作[つく]る means to make.'],
          ['Memotret adalah 撮[と]る.', 'To take a photo is 撮[と]る.'],
          ['Meminjam adalah 借[か]りる.', 'To borrow is 借[か]りる.'],
          ['Bertemu adalah 会[あ]う.', 'To meet is 会[あ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membuat kue ulang tahun berikut.', 'Complete this sentence about baking a birthday cake.'],
        '明日[あした]は母[はは]の誕生日[たんじょうび]なので、家[いえ]でケーキを（　　）つもりです。',
        [
          ['作[つく]る', '作[つく]る'],
          ['泳[およ]ぐ', '泳[およ]ぐ'],
          ['踊[おど]る', '踊[おど]る'],
          ['疲[つか]れる', '疲[つか]れる'],
        ],
        0,
        [
          ['Tepat! ケーキを作る berarti membuat kue.', 'Correct! ケーキを作る means to make a cake.'],
          ['泳ぐ berarti berenang.', '泳ぐ means to swim.'],
          ['踊る berarti menari.', '踊る means to dance.'],
          ['疲れる berarti merasa lelah.', '疲れる means to get tired.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V394',
    meaning: ['memotret; merekam (foto/video)', 'to take a photo; to shoot video'],
    usage: [
      'Khusus digunakan untuk mengambil gambar dengan kamera atau ponsel (写真を撮る, ビデオを撮る). Dibaca sama dengan 取る ("mengambil benda"), tetapi kanjinya berbeda (撮 memakai radikal tangan + 最).',
      'Used specifically for taking photographs or recording video (写真を撮る, ビデオを撮る). Shares the reading とる with 取る ("to take an object"), but uses the kanji 撮.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '写真[しゃしん]を撮[と]る', translation: ['mengambil foto', 'to take a photo'] },
        { ja: '動画[どうが]を撮[と]る', translation: ['merekam video', 'to record a video'] },
      ],
      nuance: [
        {
          compareTerm: '取る',
          compareReading: 'とる',
          diff: [
            '撮る khusus untuk memotret/merekam (写真を撮る); 取る dipakai untuk mengambil benda, mengambil cuti (休みを取る), atau memesan/mendapatkan sesuatu.',
            '撮る is strictly for taking photos/videos (写真を撮る); 取る is for grabbing objects, taking time off (休みを取る), or obtaining things.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Berwisata bersama teman', 'Sightseeing with friends'],
        ja: 'すみません、ここで一緒[いっしょ]に写真[しゃしん]を撮[と]っていただけませんか。',
        translation: ['Permisi, bisakah tolong fotokan kami bersama di sini?', 'Excuse me, could you please take a photo of us together here?'],
      },
      {
        context: ['Melihat pemandangan', 'Admiring scenery'],
        ja: '桜[さくら]がとてもきれいだったので、スマートフォンで何枚[なんまい]も撮[と]りました。',
        translation: ['Karena bunga sakuranya sangat indah, saya memotret berkali-kali dengan ponsel.', 'The cherry blossoms were so pretty that I took many shots on my smartphone.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 撮[と]る.', 'Choose the right meaning for 撮[と]る.'],
        '撮[と]る',
        [
          ['memotret; merekam video', 'to take a photo; to film'],
          ['membuat makanan', 'to make food'],
          ['meminjam buku', 'to borrow a book'],
          ['bernyanyi', 'to sing'],
        ],
        0,
        [
          ['Benar! 撮[と]る khusus berarti mengambil foto atau video.', 'Correct! 撮[と]る specifically means to take a photo or shoot video.'],
          ['Membuat adalah 作[つく]る.', 'To make is 作[つく]る.'],
          ['Meminjam adalah 借[か]りる.', 'To borrow is 借[か]りる.'],
          ['Bernyanyi adalah 歌[うた]う.', 'To sing is 歌[うた]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi larangan di dalam museum berikut.', 'Complete this museum notice prohibiting photography.'],
        '美術館[びじゅつかん]の中[なか]では写真[しゃしん]を（　　）はいけません。',
        [
          ['撮[と]って', '撮[と]って'],
          ['歌[うた]って', '歌[うた]って'],
          ['貸[か]して', '貸[か]して'],
          ['泳[およ]いで', '泳[およ]いで'],
        ],
        0,
        [
          ['Tepat! 写真を撮ってはいけません berarti dilarang mengambil foto.', 'Correct! 写真を撮ってはいけません means you must not take photos.'],
          ['歌って berarti bernyanyi.', '歌って means singing.'],
          ['貸して berarti meminjamkan.', '貸して means lending.'],
          ['泳いで berarti berenang.', '泳いで means swimming.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V395',
    meaning: ['bertemu', 'to meet; to see (someone)'],
    usage: [
      'Menyatakan bertemu dengan seseorang. Hal terpenting untuk diingat: orang yang ditemui ditandai dengan partikel に (atau と), BUKAN を → 友達に会います.',
      'Means to meet or see a person. Crucial rule: the person you meet takes the particle に (or と), NEVER を → 友達に会います.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '友達[ともだち]に会[あ]う', translation: ['bertemu teman', 'to meet a friend'] },
        { ja: 'また会[あ]いましょう', translation: ['sampai jumpa lagi', 'let us meet again'] },
      ],
      trap: {
        note: [
          '会う TIDAK memakai partikel を! Gunakan に (ketika kamu yang mendatangi/bertemu: 友達に会う) atau と (bertemu saling sepakat: 友達と会う).',
          '会う NEVER takes を! Use に (友達に会う) or と (友達と会う) for the person you meet.',
        ],
        wrong: '友達[ともだち]を会[あ]いました',
        right: '友達[ともだち]に会[あ]いました',
      },
      kanjiLinks: [{ character: '会', meaning: ['bertemu; rapat', 'meet'] }],
    },
    examples: [
      {
        context: ['Reuni kecil', 'Catching up'],
        ja: '先月[せんげつ]、久[ひさ]しぶりに高校[こうこう]のときの先生[せんせい]に会[あ]いました。',
        translation: ['Bulan lalu setelah sekian lama saya bertemu kembali dengan guru SMA.', 'Last month I met my high school teacher for the first time in a long while.'],
      },
      {
        context: ['Membuat janji', 'Making plans'],
        ja: '駅[えき]の改札[かいさつ]の前[まえ]で三時[さんじ]に会[あ]いましょう。',
        translation: ['Mari bertemu jam tiga di depan gerbang tiket stasiun.', 'Let us meet at three in front of the station ticket gate.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 会[あ]う.', 'Choose the right meaning for 会[あ]う.'],
        '会[あ]う',
        [
          ['bertemu', 'to meet'],
          ['membeli', 'to buy'],
          ['bermain', 'to play'],
          ['beristirahat', 'to rest'],
        ],
        0,
        [
          ['Benar! 会[あ]う berarti bertemu.', 'Correct! 会[あ]う means to meet.'],
          ['Membeli adalah 買[か]う.', 'To buy is 買[か]う.'],
          ['Bermain adalah 遊[あそ]ぶ.', 'To play is 遊[あそ]ぶ.'],
          ['Beristirahat adalah 休[やす]む.', 'To rest is 休[やす]む.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih partikel yang benar sebelum kata kerja 会[あ]いました.', 'Choose the right particle before 会[あ]いました.'],
        '昨日[きのう]、駅前[えきまえ]のカフェで昔[むかし]の友達[ともだち]（　　）会[あ]いました。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['へ', 'へ'],
          ['で', 'で'],
        ],
        0,
        [
          ['Tepat! Kata kerja 会う mengambil partikel に (atau と) untuk orang yang ditemui → 友達に会いました.', 'Correct! 会う takes に (or と) for the person met → 友達に会いました.'],
          ['会う tidak pernah menggunakan partikel を.', '会う never takes を.'],
          ['へ menyatakan arah tempat, bukan orang yang ditemui.', 'へ marks direction toward a place, not a person.'],
          ['で menandai tempat kejadian (カフェで), bukan objek orangnya.', 'で marks the location (カフェで), not the person met.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V396',
    meaning: ['meminjam; menyewa', 'to borrow; to rent'],
    usage: [
      'Menyatakan menerima barang sementara dari orang lain atau perpustakaan (orang に/から + barang を + 借りる). Termasuk kata kerja ichidan (グループ2): 借ります・借りて・借りない.',
      'Means to borrow or rent something (person に/から + item を + 借りる). It is an ichidan verb (Group 2): 借ります, 借りて, 借りない.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '図書館[としょかん]で本[ほん]を借[か]りる', translation: ['meminjam buku di perpustakaan', 'to borrow a book from the library'] },
        { ja: '車[くるま]を借[か]りる', translation: ['menyewa mobil', 'to rent a car'] },
      ],
      trap: {
        note: [
          'Dua jebakan sekaligus: (1) 借りる = MEMINJAM (kita yang menerima), sedangkan 貸す = MEMINJAMKAN (kita yang memberi pinjam); (2) 借りる adalah kata kerja ichidan (借ります・借りて, BUKAN 借りります / 借りって).',
          'Watch two traps: (1) 借りる = borrow (receive), while 貸す = lend (give); (2) 借りる is ichidan (借ります / 借りて, never 借りります).',
        ],
        wrong: '図書館[としょかん]で本[ほん]を借[か]りって',
        right: '図書館[としょかん]で本[ほん]を借[か]りて',
      },
      kanjiLinks: [{ character: '借', meaning: ['meminjam', 'borrow; rent'] }],
    },
    examples: [
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: '週末[しゅうまつ]に読[よ]むために、図書館[としょかん]で小説[しょうせつ]を二冊[にさつ]借[か]りました。',
        translation: ['Saya meminjam dua novel di perpustakaan untuk dibaca akhir pekan.', 'I borrowed two novels from the library to read over the weekend.'],
      },
      {
        context: ['Hujan mendadak', 'Caught in sudden rain'],
        ja: '傘[かさ]を忘[わす]れたので、友達[ともだち]に傘[かさ]を借[か]りました。',
        translation: ['Karena lupa membawa payung, saya meminjam payung dari teman.', 'I forgot my umbrella, so I borrowed one from a friend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 借[か]りる.', 'Choose the right meaning for 借[か]りる.'],
        '借[か]りる',
        [
          ['meminjam; menyewa', 'to borrow; to rent'],
          ['meminjamkan', 'to lend'],
          ['mengembalikan', 'to return'],
          ['membeli', 'to buy'],
        ],
        0,
        [
          ['Benar! 借[か]りる berarti meminjam atau menyewa.', 'Correct! 借[か]りる means to borrow or rent.'],
          ['Meminjamkan adalah 貸[か]す (lawan katanya).', 'To lend is 貸[か]す (its opposite).'],
          ['Mengembalikan adalah 返[かえ]す.', 'To return is 返[かえ]す.'],
          ['Membeli adalah 買[か]う.', 'To buy is 買[か]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang benar untuk kata kerja ichidan 借[か]りる.', 'Choose the right te-form of the ichidan verb 借[か]りる.'],
        'すみません、ちょっとペンを（　　）もいいですか。',
        [
          ['借[か]りて', '借[か]りて'],
          ['借[か]りって', '借[か]りって'],
          ['貸[か]して', '貸[か]して'],
          ['借[か]って', '借[か]って'],
        ],
        0,
        [
          ['Tepat! 借りる adalah kata kerja ichidan, jadi tinggal ganti る dengan て → 借[か]りて.', 'Correct! 借りる is ichidan, so drop る and add て → 借[か]りて.'],
          ['借りって salah karena 借りる bukan kata kerja godan.', '借りって is wrong; 借りる is not godan.'],
          ['貸して berarti meminjamkan (bila meminta izin meminjam: 借りてもいいですか).', '貸して means lend; asking permission to borrow uses 借りてもいいですか.'],
          ['借って salah bacaan/konjugasi.', '借って is an invalid conjugation.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V397',
    meaning: ['meminjamkan', 'to lend; to rent out'],
    usage: [
      'Lawan kata dari 借りる: kita memberikan barang sementara kepada orang lain (orang に + barang を + 貸す). Saat meminta tolong dipinjami, sering dipakai bentuk 貸してください ("tolong pinjamkan saya ...").',
      'Opposite of 借りる: lending something to someone else (person に + item を + 貸す). Very common in requests: 貸してください ("please lend me ...").',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '本[ほん]を貸[か]す', translation: ['meminjamkan buku', 'to lend a book'] },
        { ja: 'ちょっと貸[か]してください', translation: ['tolong pinjamkan sebentar', 'please lend it to me for a moment'] },
      ],
      kanjiLinks: [{ character: '貸', meaning: ['meminjamkan', 'lend'] }],
    },
    examples: [
      {
        context: ['Berbagi komik', 'Sharing manga'],
        ja: 'とても面白[おもしろ]いマンガなので、今度[こんど]あなたにも貸[か]しますよ。',
        translation: ['Ini komik yang sangat menarik, lain kali akan saya pinjamkan kepadamu juga.', 'This manga is really good, so I will lend it to you next time too.'],
      },
      {
        context: ['Di kelas', 'In class'],
        ja: '消[け]しゴムを忘[わす]れたので、隣[となり]の席[せき]の友達[ともだち]が貸[か]してくれました。',
        translation: ['Karena saya lupa penghapus, teman sebangku meminjamkannya kepada saya.', 'I forgot my eraser, so the friend next to me lent me theirs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 貸[か]す.', 'Choose the right meaning for 貸[か]す.'],
        '貸[か]す',
        [
          ['meminjamkan', 'to lend'],
          ['meminjam', 'to borrow'],
          ['menjual', 'to sell'],
          ['membuat', 'to make'],
        ],
        0,
        [
          ['Benar! 貸[か]す berarti meminjamkan kepada orang lain.', 'Correct! 貸[か]す means to lend to someone.'],
          ['Meminjam adalah 借[か]りる.', 'To borrow is 借[か]りる.'],
          ['Menjual adalah 売[う]る.', 'To sell is 売[う]る.'],
          ['Membuat adalah 作[つく]る.', 'To make is 作[つく]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata kerja yang tepat untuk kalimat permintaan berikut.', 'Choose the right verb for this polite request.'],
        'すみません、辞書[じしょ]を忘[わす]れたので少[すこ]し（　　）ください。',
        [
          ['貸[か]して', '貸[か]して'],
          ['借[か]りて', '借[か]りて'],
          ['撮[と]って', '撮[と]って'],
          ['会[あ]って', '会[あ]って'],
        ],
        0,
        [
          ['Tepat! 貸してください berarti "tolong pinjamkan (kepada saya)".', 'Correct! 貸してください means "please lend (it to me)."'],
          ['Dengan ください, 借りてください berarti "tolong Anda yang meminjam", maknanya terbalik.', '借りてください would ask the listener to borrow it—backwards!'],
          ['撮って berarti memotret.', '撮って means taking a photo.'],
          ['会って berarti bertemu.', '会って means meeting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V398',
    meaning: ['hal yang dinanti-nantikan; kesenangan', 'pleasure; something to look forward to'],
    usage: [
      'Menyatakan perasaan antusias menantikan acara mendatang. Ungkapan paling populer: 楽しみです ("tidak sabar / menantikannya!") dan 楽しみにしています ("saya sangat menantikannya").',
      'Expresses excited anticipation for something upcoming. Essential phrases: 楽しみです ("I am looking forward to it!") and 楽しみにしています ("I am really looking forward to it").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'とても楽[たの]しみです', translation: ['saya sangat menantikannya', 'I am really looking forward to it'] },
        { ja: '楽[たの]しみにしています', translation: ['sedang menanti dengan antusias', 'looking forward to it'] },
      ],
      nuance: [
        {
          compareTerm: '楽しい',
          compareReading: 'たのしい',
          diff: [
            '楽しい = "menyenangkan" (saat sedang atau sudah dialami); 楽しみ = "sesuatu yang dinantikan / tak sabar menunggunya" (sebelum terjadi).',
            '楽しい = "fun / enjoyable" (during or after an event); 楽しみ = "looking forward to it" (anticipation before it happens).',
          ],
        },
      ],
      kanjiLinks: [{ character: '楽', meaning: ['senang; musik', 'enjoyment; music'] }],
    },
    examples: [
      {
        context: ['Menjelang liburan', 'Before a trip'],
        ja: '来月[らいげつ]の温泉[おんせん]旅行[りょこう]がとても楽[たの]しみです。',
        translation: ['Saya sangat menantikan perjalanan ke pemandian air panas bulan depan.', 'I am really looking forward to next month’s hot spring trip.'],
      },
      {
        context: ['Menutup pesan undangan', 'Closing an invitation'],
        ja: '日曜日[にちようび]に皆[みな]さんに会[あ]えるのを楽[たの]しみにしています。',
        translation: ['Saya sangat menantikan bisa bertemu kalian semua hari Minggu nanti.', 'I am looking forward to seeing everyone on Sunday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 楽[たの]しみ.', 'Choose the right meaning for 楽[たの]しみ.'],
        '楽[たの]しみ',
        [
          ['hal yang dinantikan; kesenangan', 'something to look forward to; pleasure'],
          ['rasa lelah', 'fatigue'],
          ['hari libur', 'holiday'],
          ['kesibukan', 'busyness'],
        ],
        0,
        [
          ['Benar! 楽[たの]しみ berarti kesenangan atau hal yang dinanti-nantikan.', 'Correct! 楽[たの]しみ means pleasure or something to look forward to.'],
          ['Lelah adalah 疲[つか]れ.', 'Fatigue is 疲[つか]れ.'],
          ['Hari libur adalah 休日[きゅうじつ].', 'Holiday is 休日[きゅうじつ].'],
          ['Sibuk adalah 忙[いそが]しい.', 'Busy is 忙[いそが]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ungkapan antusias menjelang konser besok berikut.', 'Complete this excited remark before tomorrow’s concert.'],
        '明日[あした]のコンサート、本当[ほんとう]に（　　）ですね！',
        [
          ['楽[たの]しみ', '楽[たの]しみ'],
          ['忙[いそが]しい', '忙[いそが]しい'],
          ['暇[ひま]', '暇[ひま]'],
          ['掃除[そうじ]', '掃除[そうじ]'],
        ],
        0,
        [
          ['Tepat! Menantikan acara besok menggunakan 楽[たの]しみですね (bukan 楽しい sebelum acaranya dimulai).', 'Correct! Anticipating tomorrow’s concert uses 楽[たの]しみですね.'],
          ['忙しく berarti sibuk.', '忙しい means busy.'],
          ['暇 berarti senggang.', '暇 means free/idle.'],
          ['掃除 berarti bersih-bersih.', '掃除 means cleaning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V399',
    meaning: ['lelah; menjadi capek', 'to get tired'],
    usage: [
      'Kata kerja ichidan intransitif (bukan kata sifat!). Karena berarti "menjadi lelah", untuk mengatakan "Saya capek sekarang" bahasa Jepang memakai bentuk lampau 疲れました atau keadaan 疲れています.',
      'An intransitive ichidan verb (not an adjective!). Because it means "to become tired," saying "I am tired" uses the past tense 疲れました or state 疲れています.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '少[すこ]し疲[つか]れた', translation: ['agak capek', 'a bit tired'] },
        { ja: '歩[ある]きすぎて疲[つか]れる', translation: ['lelah karena terlalu banyak berjalan', 'to get tired from walking too much'] },
      ],
      trap: {
        note: [
          'Untuk berkata "Saya capek", jangan ucapkan 疲れます (artinya "akan capek"); ucapkan 疲れました atau 疲れています!',
          'To say "I am tired," do not say 疲れます ("will get tired")—say 疲れました or 疲れています!',
        ],
        wrong: '今[いま]とても疲[つか]れます',
        right: '今[いま]とても疲[つか]れました / 疲[つか]れています',
      },
    },
    examples: [
      {
        context: ['Pulang dari jalan-jalan', 'Returning from an outing'],
        ja: '今日[きょう]はたくさん歩[ある]いたので、足[あし]がとても疲[つか]れました。',
        translation: ['Hari ini saya berjalan sangat banyak, jadi kaki saya terasa sangat lelah.', 'I walked a lot today, so my legs are really tired.'],
      },
      {
        context: ['Mengkhawatirkan teman', 'Checking on a friend'],
        ja: '仕事[しごと]で疲[つか]れているようですから、今日[きょう]は早[はや]く休[やす]んでください。',
        translation: ['Kamu tampak lelah karena pekerjaan, jadi istirahatlah lebih awal hari ini.', 'You look tired from work, so please get some early rest today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 疲[つか]れる.', 'Choose the right meaning for 疲[つか]れる.'],
        '疲[つか]れる',
        [
          ['lelah; menjadi capek', 'to get tired'],
          ['beristirahat', 'to rest'],
          ['bermain', 'to play'],
          ['berenang', 'to swim'],
        ],
        0,
        [
          ['Benar! 疲[つか]れる berarti menjadi lelah atau capek.', 'Correct! 疲[つか]れる means to get tired.'],
          ['Beristirahat adalah 休[やす]む.', 'To rest is 休[やす]む.'],
          ['Bermain adalah 遊[あそ]ぶ.', 'To play is 遊[あそ]ぶ.'],
          ['Berenang adalah 泳[およ]ぐ.', 'To swim is 泳[およ]ぐ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk yang alami untuk menyatakan "Saya lelah" setelah berolahraga.', 'Choose the natural form to say "I am tired" after exercising.'],
        '二時間[にじかん]テニスをしたので、とても（　　）。',
        [
          ['疲[つか]れました', '疲[つか]れました'],
          ['疲[つか]れます', '疲[つか]れます'],
          ['疲[つか]れいです', '疲[つか]れいです'],
          ['疲[つか]れります', '疲[つか]れります'],
        ],
        0,
        [
          ['Tepat! Keadaan "sudah/sedang capek" dinyatakan dengan 疲[つか]れました.', 'Correct! Saying "I am tired" uses the past form 疲[つか]れました.'],
          ['疲れます berarti "akan menjadi lelah".', '疲れます means "will get tired."'],
          ['疲れる bukan kata sifat-i.', '疲れる is a verb, not an i-adjective.'],
          ['疲れる adalah kata kerja ichidan, jadi bentuk masu-nya 疲れます, bukan 疲れります.', '疲れる is ichidan, so 疲れります is wrong.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V400',
    meaning: ['bagaimana (pengalamannya)?', 'how was it?'],
    usage: [
      'Ungkapan tanya bentuk sopan lampau dari どうですか untuk menanyakan kesan atas pengalaman yang sudah selesai (liburan, film, restoran, ujian).',
      'Polite past-tense version of どうですか, used to ask someone’s impression of a finished experience (a trip, movie, meal, or exam).',
    ],
    guide: {
      pos: 'expression',
      register: 'polite',
      collocations: [
        { ja: '旅行[りょこう]はどうでしたか', translation: ['bagaimana liburannya?', 'how was your trip?'] },
        { ja: '週末[しゅうまつ]はどうでしたか', translation: ['bagaimana akhir pekanmu?', 'how was your weekend?'] },
      ],
    },
    examples: [
      {
        context: ['Hari Senin di kantor', 'Monday morning at work'],
        ja: 'おはようございます！週末[しゅうまつ]の旅行[りょこう]はどうでしたか。',
        translation: ['Selamat pagi! Bagaimana perjalanan akhir pekan kemarin?', 'Good morning! How was your weekend trip?'],
      },
      {
        context: ['Selesai ujian', 'After an exam'],
        ja: '今日[きょう]の日本語[にほんご]のテストはどうでしたか。難[むずか]しかったですか。',
        translation: ['Bagaimana tes bahasa Jepang hari ini? Apakah sulit?', 'How was today’s Japanese test? Was it difficult?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk どうでしたか.', 'Choose the right meaning for どうでしたか.'],
        'どうでしたか',
        [
          ['bagaimana (tadi/kemarin)?', 'how was it?'],
          ['berapa harganya?', 'how much is it?'],
          ['kapan perginya?', 'when did you go?'],
          ['siapa yang datang?', 'who came?'],
        ],
        0,
        [
          ['Benar! どうでしたか menanyakan kesan pengalaman yang telah berlalu ("bagaimana tadi/kemarin?").', 'Correct! どうでしたか asks "how was it?" about a past experience.'],
          ['Berapa harganya adalah いくらですか.', 'How much is it is いくらですか.'],
          ['Kapan adalah いつ.', 'When is いつ.'],
          ['Siapa adalah だれ.', 'Who is だれ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang kesan setelah menonton film kemarin.', 'Complete this question asking how yesterday’s movie was.'],
        '昨日[きのう]見[み]た新[あたら]しい映画[えいが]は（　　）。',
        [
          ['どうでしたか', 'どうでしたか'],
          ['いくらですか', 'いくらですか'],
          ['だれですか', 'だれですか'],
          ['どこでしたか', 'どこでしたか'],
        ],
        0,
        [
          ['Tepat! Menanyakan kesan tentang film yang sudah ditonton memakai どうでしたか.', 'Correct! Asking how a movie was uses どうでしたか.'],
          ['いくらですか menanyakan harga.', 'いくらですか asks for the price.'],
          ['だれですか menanyakan identitas orang.', 'だれですか asks who.'],
          ['どこでしたか menanyakan lokasi.', 'どこでしたか asks where it was.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
