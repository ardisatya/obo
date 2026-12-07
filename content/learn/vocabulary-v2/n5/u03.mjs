// JLPT N5 Unit 3 — Angka, waktu, dan kalender (Numbers, Time & Calendar)
// Single-source bilingual authored module (40 items: V081–V120).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V081',
    meaning: ['satu (1)', 'one (1)'],
    usage: [
      'Angka Sino-Jepang untuk 1. Saat bertemu satuan tertentu yang berawalan k/s/t/p, いち sering memendek menjadi いっ (misalnya 一分 いっぷん, 一冊 いっさつ).',
      'Sino-Japanese number 1. Before certain counters starting with k/s/t/p, いち contracts to いっ (e.g., 一分 いっぷん, 一冊 いっさつ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '一時[いちじ]', translation: ['pukul satu', 'one o’clock'] },
        { ja: '一番[いちばん]', translation: ['nomor satu; paling', 'number one; the most'] },
      ],
    },
    examples: [
      {
        context: ['Di kelas', 'In class'],
        ja: 'ページの左[ひだり]に一[いち]から十[じゅう]まで番号[ばんごう]を書[か]きます。',
        translation: ['Di kiri halaman saya menulis nomor satu sampai sepuluh.', 'I write numbers one through ten on the left side of the page.'],
      },
      {
        context: ['Jadwal kereta', 'Train schedule'],
        ja: '次[つぎ]の電車[でんしゃ]は一番[いちばん]ホームから出[で]ます。',
        translation: ['Kereta berikutnya berangkat dari peron nomor satu.', 'The next train departs from Platform 1.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 一.', 'Choose the correct reading for 一.'],
        '一',
        ['いち', 'に', 'さん', 'じゅう'],
        0,
        [
          ['Benar! 一 dibaca いち (satu).', 'Correct! 一 is read いち (one).'],
          ['に adalah bacaan 二 (dua).', 'に is 二 (two).'],
          ['さん adalah bacaan 三 (tiga).', 'さん is 三 (three).'],
          ['じゅう adalah bacaan 十 (sepuluh).', 'じゅう is 十 (ten).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Saat menyebut "1 menit" (一分), bagaimana bunyi yang tepat?', 'How is "1 minute" (一分) pronounced?'],
        '一分',
        ['いっぷん', 'いちふん', 'いちぶ', 'ひとふん'],
        0,
        [
          ['Benar! いち + ふん mengalami asimilasi menjadi いっぷん.', 'Correct! いち + ふん assimilates to いっぷん.'],
          ['一分 tidak dibaca いちふん.', '一分 is not read いちふん.'],
          ['いちぶ adalah 一部 (sebagian).', 'いちぶ is 一部 (a part).'],
          ['Menit memakai いっぷん, bukan ひとふん.', 'Minutes use いっぷん, not ひとふん.'],
        ],
        { hideFurigana: true }
      ),
    ],
  },
  {
    id: 'V082',
    meaning: ['dua (2)', 'two (2)'],
    usage: [
      'Angka Sino-Jepang untuk 2. Bunyinya tetap に di depan sebagian besar satuan waktu dan bilangan (二時 にじ, 二分 にふん, 二月 にがつ).',
      'Sino-Japanese number 2. Keeps its reading に before most time and number counters (二時 にじ, 二分 にふん, 二月 にがつ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '二時[にじ]', translation: ['pukul dua', 'two o’clock'] },
        { ja: '二月[にがつ]', translation: ['bulan Februari', 'February'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal rapat', 'Meeting schedule'],
        ja: '午後[ごご]二時[にじ]から会議[かいぎ]が始[はじ]まります。',
        translation: ['Rapat dimulai pukul dua siang.', 'The meeting starts at two in the afternoon.'],
      },
      {
        context: ['Di gedung kampus', 'In a campus building'],
        ja: '日本語[にほんご]の教室[きょうしつ]は二階[にかい]にあります。',
        translation: ['Ruang kelas bahasa Jepang ada di lantai dua.', 'The Japanese classroom is on the second floor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 二.', 'Choose the correct reading for 二.'],
        '二',
        ['に', 'いち', 'ご', 'ろく'],
        0,
        [
          ['Benar! 二 dibaca に (dua).', 'Correct! 二 is read に (two).'],
          ['いち adalah 一 (satu).', 'いち is 一 (one).'],
          ['ご adalah 五 (lima).', 'ご is 五 (five).'],
          ['ろく adalah 六 (enam).', 'ろく is 六 (six).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Bus menuju bandara berangkat tepat pukul 14:00 (2 PM). Lengkapi kalimatnya.', 'The airport bus leaves right at 2:00 PM. Complete the sentence.'],
        '空港[くうこう]バスは午後[ごご]（　）時[じ]に出発[しゅっぱつ]します。',
        ['二[に]', '四[よ]', '七[しち]', '九[く]'],
        0,
        [
          ['Benar! 午後二時 berarti pukul 2 siang.', 'Correct! 午後二時 means 2 PM.'],
          ['四時 berarti pukul 4.', '四時 means 4 o’clock.'],
          ['七時 berarti pukul 7.', '七時 means 7 o’clock.'],
          ['九時 berarti pukul 9.', '九時 means 9 o’clock.'],
        ]
      ),
    ],
  },
  {
    id: 'V083',
    meaning: ['tiga (3)', 'three (3)'],
    usage: [
      'Angka Sino-Jepang untuk 3. Sering memicu pelafalan bersuara/keras pada satuan sesudahnya (三分 さんぷん, 三階 さんがい, 三百 さんびゃく).',
      'Sino-Japanese number 3. Frequently triggers sound changes in following counters (三分 さんぷん, 三階 さんがい, 三百 さんびゃく).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '三時[さんじ]', translation: ['pukul tiga', 'three o’clock'] },
        { ja: '三分[さんぷん]', translation: ['tiga menit', 'three minutes'] },
      ],
    },
    examples: [
      {
        context: ['Memasak mi instan', 'Making instant noodles'],
        ja: 'お湯[ゆ]を入[い]れてから三分[さんぷん]待[ま]ちます。',
        translation: ['Setelah menuang air panas, tunggu tiga menit.', 'After pouring hot water, wait three minutes.'],
      },
      {
        context: ['Waktu istirahat', 'Afternoon break'],
        ja: '三時[さんじ]にお茶[ちゃ]を飲[の]んで少[すこ]し休[やす]みました。',
        translation: ['Pukul tiga saya minum teh dan beristirahat sebentar.', 'At three o’clock I drank tea and took a short break.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 三分 (3 menit).', 'Choose the correct reading for 三分 (3 minutes).'],
        '三分',
        ['さんぷん', 'さんふん', 'みふん', 'ざんぷん'],
        0,
        [
          ['Benar! Setelah さん, 分 berubah bunyi menjadi ぷん → さんぷん.', 'Correct! After さん, 分 becomes ぷん → さんぷん.'],
          ['Bukan さんふん; bunyinya berubah menjadi ぷん.', 'Not さんふん; it shifts to ぷん.'],
          ['Menit memakai さんぷん, bukan みふん.', 'Minutes use さんぷん, not みふん.'],
          ['三 tetap tak bersuara さん.', '三 stays voiceless さん.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Bulan ketiga dalam kalender (Maret) ditulis dengan angka berapa?', 'Which number forms March, the third month of the year?'],
        '春[はる]休[やす]みは（　）月[がつ]にあります。',
        ['三[さん]', '一[いち]', '十[じゅう]', '零[れい]'],
        0,
        [
          ['Benar! 三月 (さんがつ) adalah bulan Maret (libur musim semi di Jepang).', 'Correct! 三月 (さんがつ) is March (spring break in Japan).'],
          ['一月 adalah Januari.', '一月 is January.'],
          ['十月 adalah Oktober.', '十月 is October.'],
          ['Tidak ada bulan nol (零月).', 'There is no month zero.'],
        ]
      ),
    ],
  },
  {
    id: 'V084',
    meaning: ['empat (4)', 'four (4)'],
    usage: [
      'Angka 4 memiliki dua bacaan: よん (paling umum untuk berhitung & nomor telepon) dan し (dipakai di bulan 四月 しがつ). Di depan jam (時), bentuknya memendek menjadi よじ.',
      'Number 4 has two readings: よん (preferred for counting and phone numbers) and し (used in April, 四月 しがつ). Before 時 (o’clock), it shortens to よじ.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '四時[よじ]', translation: ['pukul empat', 'four o’clock'] },
        { ja: '四月[しがつ]', translation: ['bulan April', 'April'] },
      ],
      trap: {
        wrong: ['よんじ / しじ', 'よんじ / しじ'],
        right: ['四時[よじ]', '四時[よじ]'],
        note: [
          'Untuk pukul 4, selalu baca よじ (tanpa ん), bukan よんじ atau しじ.',
          'For 4 o’clock, always say よじ (dropping ん), never よんじ or しじ.',
        ],
      },
    },
    examples: [
      {
        context: ['Pulang kuliah', 'Finishing classes'],
        ja: '火曜日[かようび]の授業[じゅぎょう]は四時[よじ]に終[お]わります。',
        translation: ['Pelajaran hari Selasa selesai pukul empat.', 'Tuesday’s classes end at four o’clock.'],
      },
      {
        context: ['Tahun ajaran baru', 'New school year'],
        ja: '日本[にほん]の学校[がっこう]は四月[しがつ]に始[はじ]まります。',
        translation: ['Sekolah di Jepang dimulai pada bulan April.', 'Japanese schools start in April.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana cara membaca 四時 (pukul 4) yang benar?', 'How is 四時 (4 o’clock) correctly read?'],
        '四時',
        ['よじ', 'よんじ', 'しじ', 'よつじ'],
        0,
        [
          ['Benar! Pukul 4 selalu dibaca よじ.', 'Correct! 4 o’clock is always read よじ.'],
          ['よんじ salah; ん dihilangkan di depan 時.', 'よんじ is wrong; ん is dropped before 時.'],
          ['しじ tidak dipakai untuk jam.', 'しじ is not used for telling time.'],
          ['よつ dipakai untuk menghitung benda (四つ), bukan jam.', 'よつ counts objects (四つ), not hours.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Di Jepang, bunga sakura mekar pada bulan ke-4. Pilih bulan yang tepat.', 'In Japan, cherry blossoms bloom in the fourth month. Choose the right month.'],
        '日本[にほん]では（　）月[がつ]に桜[さくら]が咲[さ]きます。',
        ['四[し]', '二[に]', '九[く]', '十[じゅう]'],
        0,
        [
          ['Benar! 四月 (しがつ) adalah bulan April.', 'Correct! 四月 (しがつ) is April.'],
          ['二月 adalah Februari (musim dingin).', '二月 is February (winter).'],
          ['九月 adalah September (musim gugur).', '九月 is September (autumn).'],
          ['十月 adalah Oktober.', '十月 is October.'],
        ]
      ),
    ],
  },
  {
    id: 'V085',
    meaning: ['lima (5)', 'five (5)'],
    usage: [
      'Angka Sino-Jepang untuk 5. Pengucapannya sangat stabil (ご) di depan jam (五時 ごじ), menit (五分 ごふん), dan bulan (五月 ごがつ).',
      'Sino-Japanese number 5. Keeps a very stable reading ご before hours (五時 ごじ), minutes (五分 ごふん), and months (五月 ごがつ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '五分[ごふん]', translation: ['lima menit', 'five minutes'] },
        { ja: '五時[ごじ]半[はん]', translation: ['pukul setengah enam (5:30)', 'five thirty'] },
      ],
    },
    examples: [
      {
        context: ['Pulang kantor', 'Leaving work'],
        ja: '会社[かいしゃ]の仕事[しごと]は午後[ごご]五時[ごじ]に終[お]わります。',
        translation: ['Pekerjaan di kantor selesai pukul lima sore.', 'Work at the office ends at five in the afternoon.'],
      },
      {
        context: ['Jarak ke stasiun', 'Distance to station'],
        ja: '家[いえ]から駅[えき]まで歩[ある]いて五分[ごふん]です。',
        translation: ['Dari rumah ke stasiun berjalan kaki lima menit.', 'It is a five-minute walk from my house to the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 五分 (5 menit).', 'Choose the correct reading for 五分 (5 minutes).'],
        '五分',
        ['ごふん', 'ごぷん', 'いつふん', 'こふん'],
        0,
        [
          ['Benar! Setelah ご, 分 tetap dibaca ふん → ごふん.', 'Correct! After ご, 分 stays ふん → ごふん.'],
          ['分 tidak berubah menjadi ぷん setelah 五.', '分 does not change to ぷん after 五.'],
          ['いつ dipakai untuk 五つ (lima benda), bukan menit.', 'いつ is used in 五つ (five items), not minutes.'],
          ['五 bersuara ご, bukan こ.', '五 is voiced ご, not こ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Istirahat singkat di antara dua kelas berlangsung selama 5 menit.', 'The short break between two classes lasts five minutes.'],
        '次[つぎ]の授業[じゅぎょう]まであと（　）分[ふん]あります。',
        ['五[ご]', '一[いっ]', '三[さん]', '十[じゅっ]'],
        0,
        [
          ['Benar! 五分 (ごふん) memakai ふん dan berarti lima menit.', 'Correct! 五分 (ごふん) takes ふん and means five minutes.'],
          ['一分 dibaca いっぷん (memakai ぷん).', '一分 is read いっぷん (with ぷん).'],
          ['三分 dibaca さんぷん (memakai ぷん).', '三分 is read さんぷん (with ぷん).'],
          ['十分 dibaca じゅっぷん (memakai ぷん).', '十分 is read じゅっぷん (with ぷん).'],
        ]
      ),
    ],
  },
  {
    id: 'V086',
    meaning: ['enam (6)', 'six (6)'],
    usage: [
      'Angka Sino-Jepang untuk 6. Di depan bunyi h/p/k tertentu, ろく memendek menjadi ろっ (misalnya 六分 ろっぷん, 六百 ろっぴゃく).',
      'Sino-Japanese number 6. Before certain h/p/k counters, ろく contracts to ろっ (e.g., 六分 ろっぷん, 六百 ろっぴゃく).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '六時[ろくじ]', translation: ['pukul enam', 'six o’clock'] },
        { ja: '六分[ろっぷん]', translation: ['enam menit', 'six minutes'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas pagi', 'Morning routine'],
        ja: '毎朝[まいあさ]六時[ろくじ]に起[お]きて朝[あさ]ご飯[はん]を作[つく]ります。',
        translation: ['Setiap pagi saya bangun pukul enam lalu membuat sarapan.', 'Every morning I wake up at six and make breakfast.'],
      },
      {
        context: ['Musim hujan', 'Rainy season'],
        ja: '日本[にほん]の六月[ろくがつ]は雨[あめ]が多[おお]いです。',
        translation: ['Bulan Juni di Jepang banyak turun hujan.', 'June in Japan has a lot of rain.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana bacaan yang benar untuk 六分 (6 menit)?', 'How is 六分 (6 minutes) read?'],
        '六分',
        ['ろっぷん', 'ろくふん', 'ろくぶ', 'むふん'],
        0,
        [
          ['Benar! ろく + ふん berubah menjadi ろっぷん.', 'Correct! ろく + ふん contracts to ろっぷん.'],
          ['六分 mengalami perubahan bunyi menjadi ろっぷん.', '六分 undergoes sound change to ろっぷん.'],
          ['ろくぶ bukan cara menyebut 6 menit.', 'ろくぶ is not used for 6 minutes.'],
          ['む dipakai pada 六つ (むっつ), bukan menit.', 'む is used in 六つ (six items), not minutes.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Alarm pagi Anda selalu berbunyi pada pukul 6:00.', 'Your morning alarm always rings at 6:00 AM.'],
        '目覚[めざ]まし時計[どけい]を朝[あさ]（　）時[じ]にセットしました。',
        ['六[ろく]', '四[よ]', '二[に]', '九[く]'],
        0,
        [
          ['Benar! 朝六時 berarti pukul enam pagi.', 'Correct! 朝六時 means six in the morning.'],
          ['四時 adalah pukul empat.', '四時 is four o’clock.'],
          ['二時 adalah pukul dua.', '二時 is two o’clock.'],
          ['九時 adalah pukul sembilan.', '九時 is nine o’clock.'],
        ]
      ),
    ],
  },
  {
    id: 'V087',
    meaning: ['tujuh (7)', 'seven (7)'],
    usage: [
      'Memiliki dua bacaan: なな (lebih jelas terdengar saat berhitung/menyebut menit 七分 ななふん) dan しち (wajib untuk pukul tujuh 七時 しちじ dan Juli 七月 しちがつ).',
      'Has two readings: なな (clearer for counting and minutes, 七分 ななふん) and しち (standard for 7 o’clock, 七時 しちじ, and July, 七月 しちがつ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '七時[しちじ]', translation: ['pukul tujuh', 'seven o’clock'] },
        { ja: '七月[しちがつ]', translation: ['bulan Juli', 'July'] },
      ],
      trap: {
        wrong: ['七月[なながつ]', '七月[なながつ]'],
        right: ['七月[しちがつ]', '七月[しちがつ]'],
        note: [
          'Untuk bulan Juli selalu dibaca しちがつ, bukan なながつ.',
          'July is always read しちがつ, never なながつ.',
        ],
      },
    },
    examples: [
      {
        context: ['Berangkat kerja', 'Commuting to work'],
        ja: '午前[ごぜん]七時[しちじ]半[はん]の電車[でんしゃ]で会社[かいしゃ]へ行[い]きます。',
        translation: ['Saya berangkat kerja naik kereta pukul 7:30 pagi.', 'I go to work on the 7:30 AM train.'],
      },
      {
        context: ['Jadwal ujian', 'Exam schedule'],
        ja: 'JLPTの試験[しけん]は七月[しちがつ]と十二月[じゅうにがつ]にあります。',
        translation: ['Ujian JLPT diadakan pada bulan Juli dan Desember.', 'The JLPT exam is held in July and December.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan baku untuk 七月 (bulan Juli).', 'Choose the standard reading for 七月 (July).'],
        '七月',
        ['しちがつ', 'なながつ', 'いちがつ', 'はちがつ'],
        0,
        [
          ['Benar! Bulan Juli selalu dibaca しちがつ.', 'Correct! July is always read しちがつ.'],
          ['なながつ tidak dipakai sebagai bacaan bulan Juli.', 'なながつ is not used for July.'],
          ['いちがつ adalah Januari (一月).', 'いちがつ is January (一月).'],
          ['はちがつ adalah Agustus (八月).', 'はちがつ is August (八月).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Satu minggu terdiri atas berapa hari?', 'How many days are there in a week?'],
        '一週間[いっしゅうかん]は（　）日[にち]です。',
        ['七[なな]', '五[ご]', '八[はち]', '十[じゅう]'],
        0,
        [
          ['Benar! Satu minggu memiliki 7 hari (七日間 なのかかん / 7日).', 'Correct! A week has seven days.'],
          ['Lima hari bukan satu minggu penuh.', 'Five days is not a full week.'],
          ['Delapan hari lebih dari satu minggu.', 'Eight days is more than a week.'],
          ['Sepuluh hari bukan satu minggu.', 'Ten days is not a week.'],
        ]
      ),
    ],
  },
  {
    id: 'V088',
    meaning: ['delapan (8)', 'eight (8)'],
    usage: [
      'Angka Sino-Jepang untuk 8. Di depan ふん (menit) berubah menjadi はっぷん (八分), sedangkan di depan 時 tetap はちじ (八時).',
      'Sino-Japanese number 8. Contracts to はっぷん before 分 (八分), while staying はちじ before 時 (八時).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '八時[はちじ]', translation: ['pukul delapan', 'eight o’clock'] },
        { ja: '八分[はっぷん]', translation: ['delapan menit', 'eight minutes'] },
      ],
    },
    examples: [
      {
        context: ['Jam masuk kelas', 'Class start time'],
        ja: '学校[がっこう]の授業[じゅぎょう]は午前[ごぜん]八時[はちじ]半[はん]に始[はじ]まります。',
        translation: ['Pelajaran sekolah dimulai pukul 8:30 pagi.', 'School classes begin at 8:30 AM.'],
      },
      {
        context: ['Libur musim panas', 'Summer vacation'],
        ja: '八月[はちがつ]に家族[かぞく]と海[うみ]へ行[い]きました。',
        translation: ['Pada bulan Agustus saya pergi ke pantai bersama keluarga.', 'I went to the beach with my family in August.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 八分 (8 menit).', 'Choose the correct reading for 八分 (8 minutes).'],
        '八分',
        ['はっぷん', 'はちぷん', 'やふん', 'ばっぷん'],
        0,
        [
          ['Benar! はち + ふん berubah menjadi はっぷん (bisa juga はちふん, namun はっぷん paling umum).', 'Correct! はち + ふん assimilates to はっぷん.'],
          ['Suku kata pertama memendek menjadi はっ, bukan はちぷん.', 'The first syllable contracts to はっ, not はちぷん.'],
          ['や dipakai pada 八つ (やっつ), bukan menit.', 'や is used in 八つ (eight objects), not minutes.'],
          ['八 tetap tak bersuara は.', '八 stays voiceless は.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Toko buku dekat stasiun tutup setiap malam pukul 20:00 (8 PM).', 'The bookstore near the station closes every night at 8:00 PM.'],
        'あの本屋[ほんや]は夜[よる]（　）時[じ]に閉[し]まります。',
        ['八[はち]', '一[いち]', '三[さん]', '五[ご]'],
        0,
        [
          ['Benar! 夜八時 berarti pukul 8 malam.', 'Correct! 夜八時 means 8 PM.'],
          ['一時 adalah pukul 1.', '一時 is 1 o’clock.'],
          ['三時 adalah pukul 3.', '三時 is 3 o’clock.'],
          ['五時 adalah pukul 5.', '五時 is 5 o’clock.'],
        ]
      ),
    ],
  },
  {
    id: 'V089',
    meaning: ['sembilan (9)', 'nine (9)'],
    usage: [
      'Memiliki dua bacaan: きゅう (untuk berhitung & menit 九分 きゅうふん) dan く (wajib untuk pukul sembilan 九時 くじ dan September 九月 くがつ).',
      'Has two readings: きゅう (for counting and minutes, 九分 きゅうふん) and く (mandatory for 9 o’clock, 九時 くじ, and September, 九月 くがつ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '九時[くじ]', translation: ['pukul sembilan', 'nine o’clock'] },
        { ja: '九月[くがつ]', translation: ['bulan September', 'September'] },
      ],
      trap: {
        wrong: ['九時[きゅうじ] / 九月[きゅうがつ]', '九時[きゅうじ] / 九月[きゅうがつ]'],
        right: ['九時[くじ] / 九月[くがつ]', '九時[くじ] / 九月[くがつ]'],
        note: [
          'Untuk jam (九時) dan bulan (九月), wajib dibaca く (くじ・くがつ), bukan きゅう.',
          'For hours (九時) and months (九月), always read it as く (くじ / くがつ), never きゅう.',
        ],
      },
    },
    examples: [
      {
        context: ['Jam kerja bank', 'Bank hours'],
        ja: '銀行[ぎんこう]は午前[ごぜん]九時[くじ]から開[あ]いています。',
        translation: ['Bank buka mulai pukul sembilan pagi.', 'The bank opens at nine in the morning.'],
      },
      {
        context: ['Semester baru', 'New semester'],
        ja: '九月[くがつ]から新[あたら]しいクラスが始[はじ]まります。',
        translation: ['Mulai bulan September kelas baru akan dimulai.', 'The new class starts in September.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Bagaimana cara membaca 九時 (pukul 9) yang benar?', 'How is 九時 (9 o’clock) correctly pronounced?'],
        '九時',
        ['くじ', 'きゅうじ', 'ここのじ', 'ぐじ'],
        0,
        [
          ['Benar! Pukul 9 selalu dibaca くじ.', 'Correct! 9 o’clock is always read くじ.'],
          ['きゅうじ salah untuk menyebut pukul 9.', 'きゅうじ is wrong for 9 o’clock.'],
          ['ここの dipakai untuk 九つ (sembilan benda).', 'ここの is used in 九つ (nine objects).'],
          ['九 tidak bersuara menjadi ぐ.', '九 does not voice to ぐ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Kantor pos buka tepat pukul 9 pagi setiap hari kerja.', 'The post office opens right at 9 AM on weekdays.'],
        '郵便局[ゆうびんきょく]は朝[あさ]（　）時[じ]に開[あ]きます。',
        ['九[く]', '二[に]', '四[よ]', '六[ろく]'],
        0,
        [
          ['Benar! 朝九時 (あさくじ) berarti pukul 9 pagi.', 'Correct! 朝九時 means 9 AM.'],
          ['二時 adalah pukul 2.', '二時 is 2 o’clock.'],
          ['四時 adalah pukul 4.', '四時 is 4 o’clock.'],
          ['六時 adalah pukul 6.', '六時 is 6 o’clock.'],
        ]
      ),
    ],
  },
  {
    id: 'V090',
    meaning: ['sepuluh (10)', 'ten (10)'],
    usage: [
      'Angka dasar 10. Membentuk angka belasan (十一 = 11) dan puluhan (二十 = 20). Di depan 分 berubah menjadi じゅっぷん (十分).',
      'Base number 10. Forms teens (十一 = 11) and tens (二十 = 20). Contracts to じゅっぷん before 分 (十分).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '十分[じゅっぷん]', translation: ['sepuluh menit', 'ten minutes'] },
        { ja: '十時[じゅうじ]', translation: ['pukul sepuluh', 'ten o’clock'] },
      ],
    },
    examples: [
      {
        context: ['Menunggu bus', 'Waiting for a bus'],
        ja: 'このバスは十分[じゅっぷん]おきに来[き]ます。',
        translation: ['Bus ini datang setiap sepuluh menit sekali.', 'This bus comes every ten minutes.'],
      },
      {
        context: ['Jam buka mal', 'Mall opening hours'],
        ja: 'デパートは毎日[まいにち]十時[じゅうじ]に開[あ]きます。',
        translation: ['Pusat perbelanjaan buka setiap hari pukul sepuluh.', 'The department store opens at ten every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 十分 saat berarti "10 menit".', 'Choose the correct reading of 十分 when it means "10 minutes".'],
        '十分 (10 menit)',
        ['じゅっぷん', 'じゅうふん', 'とおふん', 'しゅうぷん'],
        0,
        [
          ['Benar! "10 menit" dibaca じゅっぷん (atau じっぷん).', 'Correct! "10 minutes" is read じゅっぷん (or じっぷん).'],
          ['じゅうぶん berarti "cukup", sedangkan "10 menit" adalah じゅっぷん.', 'じゅうぶん means "enough"; "10 minutes" is じゅっぷん.'],
          ['とお dipakai untuk 十 (sepuluh benda), bukan menit.', 'とお counts ten items, not minutes.'],
          ['十 bersuara じゅ, bukan しゅ.', '十 is voiced じゅ, not しゅ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Rina tidur setiap malam pukul 10:30.', 'Rina goes to sleep every night at 10:30 PM.'],
        'リナさんは毎晩[まいばん]（　）時[じ]半[はん]に寝[ね]ます。',
        ['十[じゅう]', '一[いち]', '三[さん]', '五[ご]'],
        0,
        [
          ['Benar! 十時半 berarti pukul 10:30.', 'Correct! 十時半 means 10:30.'],
          ['一時半 adalah pukul 1:30.', '一時半 is 1:30.'],
          ['三時半 adalah pukul 3:30.', '三時半 is 3:30.'],
          ['五時半 adalah pukul 5:30.', '五時半 is 5:30.'],
        ]
      ),
    ],
  },
  {
    id: 'V091',
    meaning: ['nol (0)', 'zero (0)'],
    usage: [
      'Menyebut angka nol (dipakai pada suhu 零度, waktu tengah malam 零時, dan matematika). Dalam percakapan sehari-hari dan nomor telepon, ゼロ atau まる juga sangat umum dipakai.',
      'Means zero (used in temperatures 零度, midnight 零時, and math). In everyday speech and phone numbers, ゼロ or まる are also widely used.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '零時[れいじ]', translation: ['pukul 00:00 (tengah malam)', 'midnight (0:00)'] },
        { ja: '零度[れいど]', translation: ['nol derajat', 'zero degrees'] },
      ],
      nuance: [
        {
          compareTerm: 'ゼロ / まる',
          diff: [
            '零 (れい) lebih formal/resmi (waktu & suhu), ゼロ umum untuk skor/jumlah, dan まる sering dipakai membaca digit 0 di nomor telepon/kamar.',
            '零 (れい) is formal (time/temperature), ゼロ is everyday for scores/amounts, and まる is common for digit 0 in phone or room numbers.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Cuaca musim dingin', 'Winter weather'],
        ja: '今朝[けさ]の気温[きおん]は零度[れいど]でした。',
        translation: ['Suhu udara pagi ini nol derajat.', 'This morning’s temperature was zero degrees.'],
      },
      {
        context: ['Tengah malam', 'Midnight'],
        ja: '午前[ごぜん]零時[れいじ]に新[あたら]しい年[とし]が始[はじ]まりました。',
        translation: ['Pada pukul 00:00 tengah malam tahun baru dimulai.', 'The new year began at midnight (0:00 AM).'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 零.', 'Choose the correct reading for 零.'],
        '零',
        ['れい', 'いち', 'じゅう', 'ひゃく'],
        0,
        [
          ['Benar! 零 dibaca れい (nol).', 'Correct! 零 is read れい (zero).'],
          ['いち adalah 一 (satu).', 'いち is 一 (one).'],
          ['じゅう adalah 十 (sepuluh).', 'じゅう is 十 (ten).'],
          ['ひゃく adalah 百 (seratus).', 'ひゃく is 百 (hundred).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Siaran berita melaporkan suhu pagi di Hokkaido turun sampai 0°C.', 'The news reports that morning temperatures in Hokkaido dropped to 0°C.'],
        '北海道[ほっかいどう]の朝[あさ]はとても寒[さむ]く、（　）度[ど]になりました。',
        ['零[れい]', '十[じゅう]', '八[はち]', '五[ご]'],
        0,
        [
          ['Benar! Suhu beku 0°C disebut 零度 (れいど).', 'Correct! Freezing 0°C is 零度 (れいど).'],
          ['十度 adalah 10 derajat.', '十度 is 10 degrees.'],
          ['八度 adalah 8 derajat.', '八度 is 8 degrees.'],
          ['五度 adalah 5 derajat.', '五度 is 5 degrees.'],
        ]
      ),
    ],
  },
  {
    id: 'V092',
    meaning: ['pukul; jam (penanda waktu)', 'o’clock (hour counter)'],
    usage: [
      'Akhiran penunjuk pukul pada jam. Hafalkan tiga pengecualian bacaan angka di depannya: 四時 (よじ), 七時 (しちじ), dan 九時 (くじ).',
      'Counter suffix for telling the hour. Memorize its three irregular readings: 四時 (よじ), 七時 (しちじ), and 九時 (くじ).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '九時[くじ]に起[お]きる', translation: ['bangun pukul sembilan', 'to wake up at nine'] },
        { ja: '何時[なんじ]から', translation: ['dari pukul berapa', 'from what time'] },
      ],
      trap: {
        wrong: ['よんじ・ななじ・きゅうじ', 'よんじ・ななじ・きゅうじ'],
        right: ['四時[よじ]・七時[しちじ]・九時[くじ]', '四時[よじ]・七時[しちじ]・九時[くじ]'],
        note: [
          'Hanya 4, 7, dan 9 yang berubah bacaan khusus di depan 時.',
          'Only 4, 7, and 9 take special readings before 時.',
        ],
      },
    },
    examples: [
      {
        context: ['Mengecek waktu', 'Checking the time'],
        ja: '今[いま]、東京[とうきょう]は午後[ごご]三時[さんじ]です。',
        translation: ['Sekarang di Tokyo pukul tiga sore.', 'It is three in the afternoon in Tokyo right now.'],
      },
      {
        context: ['Janji makan siang', 'Lunch plans'],
        ja: '十二時[じゅうにじ]に食堂[しょくどう]の前[まえ]で待[ま]っています。',
        translation: ['Saya menunggu di depan kantin pukul dua belas.', 'I will wait in front of the cafeteria at twelve o’clock.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Manakah rangkaian bacaan pukul 4, 7, dan 9 yang semuanya benar?', 'Which set has all three irregular hour readings (4, 7, 9) correct?'],
        '四時・七時・九時',
        [
          ['よじ・しちじ・くじ', 'よじ・しちじ・くじ'],
          ['よんじ・ななじ・きゅうじ', 'よんじ・ななじ・きゅうじ'],
          ['しじ・しちじ・きゅうじ', 'しじ・しちじ・きゅうじ'],
          ['よじ・ななじ・くうじ', 'よじ・ななじ・くうじ'],
        ],
        0,
        [
          ['Benar! Ketiga pengecualian jam adalah よじ, しちじ, dan くじ.', 'Correct! The three irregular hours are よじ, しちじ, and くじ.'],
          ['よんじ dan きゅうじ tidak dipakai untuk jam.', 'よんじ and きゅうじ are not used for hours.'],
          ['しじ dan きゅうじ salah.', 'しじ and きゅうじ are incorrect.'],
          ['九時 dibaca pendek くじ, bukan くうじ.', '九時 is short くじ, not くうじ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Kereta cepat berangkat tepat pukul 11.', 'The express train leaves right at 11 o’clock.'],
        '新幹線[しんかんせん]は十一[じゅういち]（　）に出[で]ます。',
        ['時[じ]', '分[ふん]', '月[がつ]', '曜日[ようび]'],
        0,
        [
          ['Benar! Penunjuk pukul adalah 時 (じ).', 'Correct! The hour counter is 時 (じ).'],
          ['分 menandai menit.', '分 marks minutes.'],
          ['月 menandai bulan.', '月 marks months.'],
          ['曜日 menandai hari dalam seminggu.', '曜日 marks days of the week.'],
        ]
      ),
    ],
  },
  {
    id: 'V093',
    meaning: ['menit', 'minute'],
    usage: [
      'Akhiran penanda menit. Berbunyi ぷん setelah angka 1, 3, 4, 6, 8, 10 (いっぷん・さんぷん・よんぷん・ろっぷん・はっぷん・じゅっぷん) dan ふん setelah 2, 5, 7, 9.',
      'Counter suffix for minutes. Read ぷん after 1, 3, 4, 6, 8, 10 (いっぷん, さんぷん, よんぷん, ろっぷん, はっぷん, じゅっぷん) and ふん after 2, 5, 7, 9.',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '十五分[じゅうごふん]', translation: ['lima belas menit', 'fifteen minutes'] },
        { ja: 'あと十分[じゅっぷん]', translation: ['sepuluh menit lagi', 'ten minutes left'] },
      ],
      trap: {
        wrong: ['一分[いちふん]・三分[さんふん]', '一分[いちふん]・三分[さんふん]'],
        right: ['一分[いっぷん]・三分[さんぷん]', '一分[いっぷん]・三分[さんぷん]'],
        note: [
          'Angka 1, 3, 4, 6, 8, 10 selalu memakai ぷん (bukan ふん).',
          'Numbers 1, 3, 4, 6, 8, and 10 always take ぷん (not ふん).',
        ],
      },
    },
    examples: [
      {
        context: ['Melihat jadwal', 'Checking the time'],
        ja: '今[いま]、八時[はちじ]二十[にじゅっ]分[ぷん]です。',
        translation: ['Sekarang pukul 8 lewat 20 menit.', 'It is now 8:20.'],
      },
      {
        context: ['Durasi perjalanan', 'Commute time'],
        ja: 'バスで大学[だいがく]まで三十分[さんじゅっぷん]かかります。',
        translation: ['Naik bus ke universitas memakan waktu tiga puluh menit.', 'It takes thirty minutes to get to the university by bus.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Manakah kelompok menit yang semuanya memakai bunyi ぷん?', 'Which group of minutes all use the ぷん reading?'],
        '分 (ふん / ぷん)',
        [
          ['一分・三分・六分・十分', '一分・三分・六分・十分'],
          ['二分・五分・七分・九分', '二分・五分・七分・九分'],
          ['二分・三分・五分・七分', '二分・三分・五分・七分'],
          ['五分・七分・九分・二分', '五分・七分・九分・二分'],
        ],
        0,
        [
          ['Benar! 1 (いっぷん), 3 (さんぷん), 6 (ろっぷん), 10 (じゅっぷん) semuanya memakai ぷん.', 'Correct! 1, 3, 6, and 10 all take ぷん.'],
          ['2, 5, 7, 9 semuanya memakai ふん.', '2, 5, 7, and 9 all take ふん.'],
          ['2, 5, 7 memakai ふん.', '2, 5, and 7 take ふん.'],
          ['Semua angka di pilihan ini memakai ふん.', 'All numbers in this choice take ふん.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Kereta tiba pukul 9 lewat 45 menit.', 'The train arrives at 9:45.'],
        '電車[でんしゃ]は九時[くじ]四十五[よんじゅうご]（　）に着[つ]きます。',
        ['分[ふん]', '時[じ]', '半[はん]', '週[しゅう]'],
        0,
        [
          ['Benar! Satuan menit adalah 分 (よんじゅうごふん).', 'Correct! The minute counter is 分 (よんじゅうごふん).'],
          ['時 adalah penanda jam.', '時 marks hours.'],
          ['半 hanya dipakai untuk setengah (30 menit), bukan 45.', '半 means half (30 minutes), not 45.'],
          ['週 berarti minggu.', '週 means week.'],
        ]
      ),
    ],
  },
  {
    id: 'V094',
    meaning: ['setengah (lewat 30 menit)', 'half (half past the hour)'],
    usage: [
      'Ditempelkan tepat setelah 時 untuk menyatakan lewat 30 menit (misalnya 八時半 = 8:30). Perhatikan cara menerjemahkan ke bahasa Indonesia: 八時半 adalah setengah sembilan (08.30), bukan setengah delapan!',
      'Attached directly after 時 to mean ":30" (e.g., 八時半 = 8:30).',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '七時[しちじ]半[はん]', translation: ['pukul 7:30 (setengah delapan)', 'seven thirty'] },
        { ja: '一時間[いちじかん]半[はん]', translation: ['satu setengah jam', 'one and a half hours'] },
      ],
      trap: {
        wrong: ['七時[しちじ]半[はん] = 06.30', '七時[しちじ]半[はん] = 6:30'],
        right: ['七時[しちじ]半[はん] = 07.30', '七時[しちじ]半[はん] = 7:30'],
        note: [
          'Dalam bahasa Jepang, angka jam + 半 selalu berarti "jam itu + 30 menit" (七時半 = 07.30, bukan 06.30).',
          'Hour + 半 always means "that hour plus 30 minutes" (七時半 = 7:30).',
        ],
      },
    },
    examples: [
      {
        context: ['Sarapan pagi', 'Breakfast'],
        ja: '毎朝[まいあさ]七時[しちじ]半[はん]に朝[あさ]ご飯[はん]を食[た]べます。',
        translation: ['Setiap pagi saya sarapan pukul 7:30.', 'I eat breakfast at 7:30 every morning.'],
      },
      {
        context: ['Durasi film', 'Movie length'],
        ja: 'この映画[えいが]は二時間[にじかん]半[はん]あります。',
        translation: ['Film ini berdurasi dua setengah jam.', 'This movie is two and a half hours long.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pukul berapakah 九時半[くじはん]?', 'What time is 九時半[くじはん]?'],
        '九時[くじ]半[はん]',
        ['09:30', '08:30', '09:15', '09:45'],
        0,
        [
          ['Benar! 九時 (09:00) + 半 (+30 menit) = 09:30.', 'Correct! 九時 (9:00) + 半 (+30 min) = 9:30.'],
          ['08:30 adalah 八時半.', '8:30 is 八時半.'],
          ['09:15 adalah 九時十五分.', '9:15 is 九時十五分.'],
          ['09:45 adalah 九時四十五分.', '9:45 is 九時四十五分.'],
        ]
      ),
      bilingualQ(
        ['Konser dimulai pukul 18:30 (6:30 sore). Lengkapi waktunya.', 'The concert starts at 6:30 PM. Complete the time expression.'],
        'コンサートは午後[ごご]六時[ろくじ]（　）に始[はじ]まります。',
        ['半[はん]', '分[ふん]', '零[れい]', '前[まえ]'],
        0,
        [
          ['Benar! 六時半 berarti 6:30.', 'Correct! 六時半 means 6:30.'],
          ['分 butuh angka menit di depannya (misalnya 三十分).', '分 needs a number before it (e.g., 三十分).'],
          ['零 berarti nol.', '零 means zero.'],
          ['前 berarti sebelum.', '前 means before.'],
        ]
      ),
    ],
  },
  {
    id: 'V095',
    meaning: ['pagi (AM; 00:00–11:59)', 'morning; A.M.'],
    usage: [
      'Penanda waktu sebelum tengah hari (AM). Dalam bahasa Jepang, 午前 selalu diletakkan SEBELUM angka jam (午前九時, bukan 九時午前).',
      'Marks time before noon (A.M.). In Japanese, 午前 always comes BEFORE the hour (午前九時, never 九時午前).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '午前[ごぜん]九時[くじ]', translation: ['pukul 9 pagi (9 AM)', '9:00 AM'] },
        { ja: '午前中[ごぜんちゅう]', translation: ['sepanjang pagi (sebelum tengah hari)', 'during the morning'] },
      ],
      trap: {
        wrong: ['九時[くじ]午前[ごぜん]', '九時[くじ]午前[ごぜん]'],
        right: ['午前[ごぜん]九時[くじ]', '午前[ごぜん]九時[くじ]'],
        note: [
          'Berbeda dari bahasa Inggris ("9 AM"), 午前 dan 午後 selalu berada di DEPAN jam.',
          'Unlike English ("9 AM"), 午前 and 午後 always go BEFORE the hour.',
        ],
      },
    },
    examples: [
      {
        context: ['Jadwal dokter', 'Doctor’s appointment'],
        ja: '病院[びょういん]の予約[よやく]は午前[ごぜん]十時[じゅうじ]です。',
        translation: ['Janji temu rumah sakitnya pukul 10 pagi.', 'My hospital appointment is at 10:00 AM.'],
      },
      {
        context: ['Pengiriman paket', 'Package delivery'],
        ja: '荷[に]物[もつ]は明日[あした]の午前中[ごぜんちゅう]に届[とど]きます。',
        translation: ['Paketnya akan tiba besok sepanjang pagi.', 'The package will arrive tomorrow morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih urutan yang benar untuk menyatakan "8:00 AM" dalam bahasa Jepang.', 'Choose the correct Japanese word order for "8:00 AM".'],
        '8:00 AM',
        ['午前[ごぜん]八時[はちじ]', '八時[はちじ]午前[ごぜん]', '午後[ごご]八時[はちじ]', '八時[はちじ]午後[ごご]'],
        0,
        [
          ['Benar! 午前 diletakkan sebelum angka jam → 午前八時.', 'Correct! 午前 comes before the hour → 午前八時.'],
          ['午前 tidak boleh diletakkan di belakang jam.', '午前 cannot follow the hour.'],
          ['午後八時 adalah 8:00 PM (malam).', '午後八時 is 8:00 PM.'],
          ['Urutan dan penanda PM keduanya salah.', 'Both the order and the PM marker are wrong.'],
        ]
      ),
      bilingualQ(
        ['Ujian mendengarkan berlangsung pukul 09:30 pagi.', 'The listening exam takes place at 9:30 AM.'],
        '試験[しけん]は（　）九時[くじ]半[はん]から始[はじ]まります。',
        ['午前[ごぜん]', '午後[ごご]', '昨日[きのう]', '週末[しゅうまつ]'],
        0,
        [
          ['Benar! Waktu pagi (AM) memakai 午前.', 'Correct! Morning (AM) time uses 午前.'],
          ['午後 untuk siang/malam (PM).', '午後 is for afternoon/evening (PM).'],
          ['昨日 berarti kemarin dan butuh の bila di depan jam.', '昨日 means yesterday.'],
          ['週末 berarti akhir pekan.', '週末 means weekend.'],
        ]
      ),
    ],
  },
  {
    id: 'V096',
    meaning: ['siang hingga malam (PM; 12:00–23:59)', 'afternoon / evening; P.M.'],
    usage: [
      'Penanda waktu setelah tengah hari (PM). Sama seperti 午前, selalu diletakkan SEBELUM jam (午後二時 = 2 PM).',
      'Marks time after noon (P.M.). Like 午前, it is always placed BEFORE the hour (午後二時 = 2 PM).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '午後[ごご]一時[いちじ]', translation: ['pukul 1 siang (1 PM)', '1:00 PM'] },
        { ja: '午後[ごご]の授業[じゅぎょう]', translation: ['pelajaran siang/sore', 'afternoon classes'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal kuliah', 'Class schedule'],
        ja: '水曜日[すいようび]は午後[ごご]に授業[じゅぎょう]がありません。',
        translation: ['Hari Rabu tidak ada kuliah pada siang/sore hari.', 'I have no afternoon classes on Wednesdays.'],
      },
      {
        context: ['Penerbangan', 'Flight time'],
        ja: '飛行機[ひこうき]は午後[ごご]六時[ろくじ]に成田[なりた]に着[つ]きます。',
        translation: ['Pesawat tiba di Narita pukul enam sore.', 'The flight arrives at Narita at 6:00 PM.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 午後.', 'Choose the correct reading for 午後.'],
        '午後',
        ['ごご', 'ごぜん', 'ごあと', 'うしろ'],
        0,
        [
          ['Benar! 午 (ご) + 後 (ご) = ごご (PM).', 'Correct! 午後 is read ごご (PM).'],
          ['ごぜん adalah 午前 (AM).', 'ごぜん is 午前 (AM).'],
          ['後 dalam kata majemuk ini dibaca ご, bukan あと.', '後 in this compound is read ご, not あと.'],
          ['うしろ berarti di belakang (後ろ).', 'うしろ means behind (後ろ).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Rapat dimulai pukul 14:00 (2 PM). Lengkapi kalimat berikut.', 'The meeting starts at 2:00 PM. Complete the sentence.'],
        '次[つぎ]の会議[かいぎ]は（　）二時[にじ]からです。',
        ['午後[ごご]', '午前[ごぜん]', '朝[あさ]', '毎朝[まいあさ]'],
        0,
        [
          ['Benar! Pukul 14:00 adalah 午後二時.', 'Correct! 2:00 PM is 午後二時.'],
          ['午前二時 berarti pukul 2 dini hari.', '午前二時 means 2:00 AM.'],
          ['朝二時 tidak lazim dipakai untuk 14:00.', '朝二時 does not mean 2:00 PM.'],
          ['毎朝 berarti setiap pagi.', '毎朝 means every morning.'],
        ]
      ),
    ],
  },
  {
    id: 'V097',
    meaning: ['pagi', 'morning'],
    usage: [
      'Menyebut waktu pagi secara umum (sekitar fajar hingga sebelum siang). Sebagai keterangan waktu berulang ("di pagi hari"), sering dipakai langsung tanpa に (朝、コーヒーを飲みます).',
      'Refers to morning in general. When describing habits ("in the morning"), it is typically used without the particle に (朝、コーヒーを飲みます).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '朝[あさ]早[はや]く', translation: ['pagi-pagi sekali', 'early in the morning'] },
        { ja: '朝[あさ]の電車[でんしゃ]', translation: ['kereta pagi', 'morning train'] },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan harian', 'Daily habit'],
        ja: '朝[あさ]、公園[こうえん]を二十分[にじゅっぷん]散歩[さんぽ]します。',
        translation: ['Di pagi hari saya berjalan-jalan di taman selama dua puluh menit.', 'In the morning I walk in the park for twenty minutes.'],
      },
      {
        context: ['Cuaca pagi', 'Morning weather'],
        ja: '今日[きょう]の朝[あさ]は風[かぜ]が冷[つめ]たかったです。',
        translation: ['Pagi hari ini anginnya dingin.', 'The wind was chilly this morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 朝.', 'Choose the correct reading for 朝.'],
        '朝',
        ['あさ', 'ひる', 'よる', 'ばん'],
        0,
        [
          ['Benar! 朝 dibaca あさ (pagi).', 'Correct! 朝 is read あさ (morning).'],
          ['ひる adalah 昼 (siang).', 'ひる is 昼 (noon/daytime).'],
          ['よる adalah 夜 (malam).', 'よる is 夜 (night).'],
          ['ばん adalah 晩 (petang/malam).', 'ばん is 晩 (evening/night).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda selalu minum kopi begitu bangun sebelum berangkat kerja.', 'You always drink coffee right after waking up before work.'],
        '（　）はいつも熱[あつ]いコーヒーを飲[の]みます。',
        ['朝[あさ]', '昨日[きのう]', '来週[らいしゅう]', '先週[せんしゅう]'],
        0,
        [
          ['Benar! Waktu pagi cocok dengan konteks bangun tidur → 朝.', 'Correct! Morning fits the wake-up routine → 朝.'],
          ['昨日 berarti kemarin (lampau, tidak cocok dengan いつも).', '昨日 means yesterday (past, clashes with いつも).'],
          ['来週 berarti minggu depan.', '来週 means next week.'],
          ['先週 berarti minggu lalu.', '先週 means last week.'],
        ]
      ),
    ],
  },
  {
    id: 'V098',
    meaning: ['siang; tengah hari', 'noon; daytime'],
    usage: [
      'Menyebut waktu tengah hari (sekitar pukul 11–14) atau siang hari saat matahari bersinar (lawan kata 夜).',
      'Refers to noon/midday (around 11 AM–2 PM) or daytime in contrast to night (夜).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '昼[ひる]休[やす]み', translation: ['istirahat makan siang', 'lunch break'] },
        { ja: '昼[ひる]ご飯[はん]', translation: ['makan siang', 'lunch'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor', 'At the office'],
        ja: '昼[ひる]休[やす]みは十二時[じゅうにじ]から一時[いちじ]までです。',
        translation: ['Istirahat siang dari pukul dua belas sampai pukul satu.', 'Lunch break is from twelve to one.'],
      },
      {
        context: ['Cuaca musim gugur', 'Autumn weather'],
        ja: '昼[ひる]は暖[あたた]かいですが、夜[よる]は寒[さむ]くなります。',
        translation: ['Siang hari hangat, tetapi malam hari menjadi dingin.', 'It is warm during the day, but it gets cold at night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 昼[ひる].', 'Choose the meaning of 昼[ひる].'],
        '昼[ひる]',
        [
          ['siang; tengah hari', 'noon; daytime'],
          ['pagi sekali', 'early morning'],
          ['tengah malam', 'midnight'],
          ['akhir pekan', 'weekend'],
        ],
        0,
        [
          ['Benar! 昼 berarti siang / tengah hari.', 'Correct! 昼 means noon / daytime.'],
          ['Pagi adalah 朝.', 'Morning is 朝.'],
          ['Malam adalah 夜.', 'Night is 夜.'],
          ['Akhir pekan adalah 週末.', 'Weekend is 週末.'],
        ]
      ),
      bilingualQ(
        ['Pada jam istirahat pukul 12:00, Anda makan bekal bersama rekan.', 'At the 12:00 break, you eat your lunch box with colleagues.'],
        '（　）休[やす]みにみんなでお弁当[べんとう]を食[た]べます。',
        ['昼[ひる]', '夜[よる]', '昨日[きのう]', '今[いま]'],
        0,
        [
          ['Benar! 昼休み berarti jam istirahat siang.', 'Correct! 昼休み means lunch break.'],
          ['夜休み bukan kolokasi baku untuk jam makan siang.', '夜休み is not a standard word for lunch break.'],
          ['昨日 berarti kemarin.', '昨日 means yesterday.'],
          ['今 berarti sekarang.', '今 means now.'],
        ]
      ),
    ],
  },
  {
    id: 'V099',
    meaning: ['malam', 'night; evening'],
    usage: [
      'Menyebut waktu malam sejak matahari terbenam hingga larut malam. Sering dipadukan dengan 遅く (larut malam) atau 早く (malam-malam awal).',
      'Refers to night from sunset into late night. Frequently pairs with 遅く (late at night).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '夜[よる]遅[おそ]く', translation: ['larut malam', 'late at night'] },
        { ja: '夜[よる]十時[じゅうじ]', translation: ['pukul sepuluh malam', 'ten o’clock at night'] },
      ],
    },
    examples: [
      {
        context: ['Pulang lembur', 'Coming home late'],
        ja: '昨日[きのう]は夜[よる]十一時[じゅういちじ]に家[いえ]へ帰[かえ]りました。',
        translation: ['Kemarin saya pulang ke rumah pukul sebelas malam.', 'Yesterday I got home at eleven at night.'],
      },
      {
        context: ['Suasana lingkungan', 'Neighborhood atmosphere'],
        ja: 'この辺[あた]りは夜[よる]になるととても静[しず]かです。',
        translation: ['Sekitar sini sangat tenang kalau sudah malam.', 'This neighborhood gets very quiet at night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 夜.', 'Choose the correct reading for 夜.'],
        '夜',
        ['よる', 'あさ', 'ひる', 'いま'],
        0,
        [
          ['Benar! 夜 dibaca よる (malam).', 'Correct! 夜 is read よる (night).'],
          ['あさ adalah 朝 (pagi).', 'あさ is 朝 (morning).'],
          ['ひる adalah 昼 (siang).', 'ひる is 昼 (noon).'],
          ['いま adalah 今 (sekarang).', 'いま is 今 (now).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Karena terlalu banyak tugas, Anda belajar sampai larut setelah matahari terbenam.', 'Because you have a lot of homework, you study late after dark.'],
        'テスト前[まえ]なので、（　）遅[おそ]くまで勉強[べんきょう]しました。',
        ['夜[よる]', '朝[あさ]', '午前[ごぜん]', '昼[ひる]'],
        0,
        [
          ['Benar! Kolokasi "larut malam" adalah 夜遅く.', 'Correct! "Late at night" is 夜遅く.'],
          ['朝遅く berarti bangun/pagi kesiangan.', '朝遅く means late in the morning.'],
          ['午前 berarti AM.', '午前 means AM.'],
          ['昼 berarti siang.', '昼 means noon.'],
        ]
      ),
    ],
  },
  {
    id: 'V100',
    meaning: ['hari ini', 'today'],
    usage: [
      'Bacaan khusus (jukujikun) きょう. Sebagai kata waktu relatif, 今日 TIDAK memakai partikel に (katakan 今日、学校へ行きます, bukan 今日に).',
      'Irregular compound reading きょう. As a relative time word, 今日 NEVER takes the particle に (say 今日、学校へ行きます, not 今日に).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今日[きょう]の予定[よてい]', translation: ['jadwal hari ini', 'today’s schedule'] },
        { ja: '今日[きょう]は金曜日[きんようび]です', translation: ['hari ini hari Jumat', 'today is Friday'] },
      ],
      trap: {
        wrong: ['今日[きょう]に図書館[としょかん]へ行[い]きます', '今日[きょう]に図書館[としょかん]へ行[い]きます'],
        right: ['今日[きょう]、図書館[としょかん]へ行[い]きます', '今日[きょう]、図書館[としょかん]へ行[い]きます'],
        note: [
          'Kata waktu relatif (今日・昨日・明日・毎日・今週) tidak memakai partikel に.',
          'Relative time words (今日, 昨日, 明日, 毎日, 今週) do not take the particle に.',
        ],
      },
    },
    examples: [
      {
        context: ['Menanyakan hari', 'Asking the day'],
        ja: '今日[きょう]は何曜日[なんようび]ですか。木曜日[もくようび]です。',
        translation: ['Hari ini hari apa? Hari Kamis.', 'What day is today? It is Thursday.'],
      },
      {
        context: ['Cuaca cerah', 'Sunny weather'],
        ja: '今日[きょう]はとてもいい天気[てんき]ですね。',
        translation: ['Hari ini cuacanya cerah sekali, ya.', 'The weather is really nice today, isn’t it?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan khusus yang tepat untuk 今日.', 'Choose the correct reading for 今日.'],
        '今日',
        ['きょう', 'いまひ', 'こんにち', 'きのう'],
        0,
        [
          ['Benar! Sebagai kata "hari ini" sehari-hari, 今日 dibaca きょう.', 'Correct! In everyday Japanese, "today" is read きょう.'],
          ['Tidak dibaca いまひ.', 'It is not read いまひ.'],
          ['こんにち dipakai dalam ucapan formal ("dewasa ini") atau こんにちは.', 'こんにち is formal ("nowadays") or part of こんにちは.'],
          ['きのう adalah bacaan 昨日 (kemarin).', 'きのう is 昨日 (yesterday).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Pilih kalimat yang gramatikal untuk "Hari ini saya bertemu teman".', 'Choose the grammatically correct sentence for "I am meeting a friend today".'],
        'Hari ini saya bertemu teman.',
        [
          '今日[きょう]、友達[ともだち]に会[あ]います。',
          '今日[きょう]に友達[ともだち]に会[あ]います。',
          '昨日[きのう]、友達[ともだち]に会[あ]います。',
          '今日[きょう]を友達[ともだち]に会[あ]います。',
        ],
        0,
        [
          ['Benar! 今日 tidak memakai partikel に.', 'Correct! 今日 does not take the particle に.'],
          ['今日 tidak boleh diikuti に.', '今日 must not be followed by に.'],
          ['昨日 (kemarin) tidak cocok dengan bentuk sekarang/akan datang 会います.', '昨日 (yesterday) clashes with non-past 会います.'],
          ['今日 tidak memakai partikel objek を.', '今日 does not take を.'],
        ]
      ),
    ],
  },
  {
    id: 'V101',
    meaning: ['kemarin', 'yesterday'],
    usage: [
      'Bacaan khusus (jukujikun) きのう. Selalu dipasangkan dengan predikat bentuk lampau (〜ました / 〜でした) dan tidak memakai partikel に.',
      'Irregular reading きのう. Always pairs with past-tense predicates (〜ました / 〜でした) and never takes に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '昨日[きのう]の夜[よる]', translation: ['tadi malam (kemarin malam)', 'last night'] },
        { ja: '昨日[きのう]のテスト', translation: ['ujian kemarin', 'yesterday’s test'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan kegiatan', 'Talking about yesterday'],
        ja: '昨日[きのう]、友達[ともだち]と映画[えいが]を見[み]ました。',
        translation: ['Kemarin saya menonton film bersama teman.', 'Yesterday I watched a movie with a friend.'],
      },
      {
        context: ['Hari libur', 'Day off'],
        ja: '昨日[きのう]は日曜日[にちようび]でしたから、家[いえ]でゆっくり休[やす]みました。',
        translation: ['Karena kemarin hari Minggu, saya beristirahat santai di rumah.', 'Since yesterday was Sunday, I relaxed at home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 昨日.', 'Choose the correct reading for 昨日.'],
        '昨日',
        ['きのう', 'きょう', 'あした', 'さくひ'],
        0,
        [
          ['Benar! 昨日 dibaca きのう (kemarin).', 'Correct! 昨日 is read きのう (yesterday).'],
          ['きょう adalah 今日 (hari ini).', 'きょう is 今日 (today).'],
          ['あした adalah 明日 (besok).', 'あした is 明日 (tomorrow).'],
          ['Bentuk formalnya adalah さくじつ, bukan さくひ.', 'The formal reading is さくじつ, not さくひ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda bercerita tentang hujan deras yang turun sehari sebelum hari ini.', 'You talk about the heavy rain that fell the day before today.'],
        '（　）は一日中[いちにちじゅう]雨[あめ]が降[ふ]っていました。',
        ['昨日[きのう]', '明日[あした]', '来週[らいしゅう]', '今[いま]'],
        0,
        [
          ['Benar! Kalimat lampau (降っていました) cocok dengan 昨日.', 'Correct! Past tense (降っていました) matches 昨日.'],
          ['明日 berarti besok (masa depan).', '明日 means tomorrow (future).'],
          ['来週 berarti minggu depan.', '来週 means next week.'],
          ['今 berarti sekarang (tidak cocok dengan bentuk lampau).', '今 means now (clashes with past tense).'],
        ]
      ),
    ],
  },
  {
    id: 'V102',
    meaning: ['besok', 'tomorrow'],
    usage: [
      'Bacaan sehari-hari あした (dalam berita/situasi sangat formal juga dibaca あす). Tidak memakai partikel に.',
      'Everyday reading is あした (in news/formal speech also あす). Never takes the particle に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '明日[あした]の朝[あさ]', translation: ['besok pagi', 'tomorrow morning'] },
        { ja: 'また明日[あした]', translation: ['sampai jumpa besok', 'see you tomorrow'] },
      ],
    },
    examples: [
      {
        context: ['Berpamitan', 'Saying goodbye'],
        ja: 'お疲[つか]れさまでした。また明日[あした]よろしくお願[ねが]いします。',
        translation: ['Terima kasih atas kerja kerasnya. Sampai jumpa besok.', 'Good work today. See you again tomorrow.'],
      },
      {
        context: ['Persiapan ujian', 'Exam prep'],
        ja: '明日[あした]、漢字[かんじ]の小[しょう]テストがあります。',
        translation: ['Besok ada kuis kanji.', 'There is a kanji quiz tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan sehari-hari yang tepat untuk 明日.', 'Choose the everyday reading for 明日.'],
        '明日',
        ['あした', 'きのう', 'きょう', 'めいひ'],
        0,
        [
          ['Benar! 明日 dibaca あした (besok).', 'Correct! 明日 is read あした (tomorrow).'],
          ['きのう adalah 昨日 (kemarin).', 'きのう is 昨日 (yesterday).'],
          ['きょう adalah 今日 (hari ini).', 'きょう is 今日 (today).'],
          ['Bukan めいひ; bacaan khususnya adalah あした.', 'Not めいひ; its irregular reading is あした.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda berjanji bertemu rekan kerja satu hari setelah hari ini.', 'You promise to meet a colleague one day after today.'],
        '（　）の午前[ごぜん]十時[じゅうじ]に駅[えき]で会[あ]いましょう。',
        ['明日[あした]', '昨日[きのう]', '先週[せんしゅう]', '毎晩[まいばん]'],
        0,
        [
          ['Benar! Ajakan untuk hari berikutnya memakai 明日.', 'Correct! Making plans for the next day uses 明日.'],
          ['昨日 adalah kemarin.', '昨日 is yesterday.'],
          ['先週 adalah minggu lalu.', '先週 is last week.'],
          ['毎晩 berarti setiap malam.', '毎晩 means every night.'],
        ]
      ),
    ],
  },
  {
    id: 'V103',
    meaning: ['sekarang; saat ini', 'now; right now'],
    usage: [
      'Menunjuk momen saat ini. Tidak memakai partikel に. Sering mengawali pertanyaan jam (今、何時ですか).',
      'Refers to the present moment. Does not take に. Frequently opens time questions (今、何時ですか).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今[いま]、何時[なんじ]ですか', translation: ['sekarang pukul berapa?', 'what time is it now?'] },
        { ja: '今[いま]から行[い]きます', translation: ['saya berangkat sekarang', 'I am heading out right now'] },
      ],
    },
    examples: [
      {
        context: ['Menelepon teman', 'On the phone'],
        ja: '今[いま]、駅[えき]の改札[かいさつ]を出[で]たところです。',
        translation: ['Sekarang saya baru saja keluar dari gerbang tiket stasiun.', 'I just came out of the station ticket gate right now.'],
      },
      {
        context: ['Menanyakan kesibukan', 'Checking availability'],
        ja: 'すみません、今[いま]少[すこ]しよろしいですか。',
        translation: ['Permisi, apakah Anda punya waktu sebentar sekarang?', 'Excuse me, do you have a moment right now?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk kanji 今 saat berdiri sendiri.', 'Choose the standalone reading for 今.'],
        '今',
        ['いま', 'こん', 'きょう', 'いつ'],
        0,
        [
          ['Benar! Berdiri sendiri, 今 dibaca いま (sekarang).', 'Correct! On its own, 今 is read いま (now).'],
          ['こん dipakai dalam kata majemuk seperti 今週 (こんしゅう).', 'こん is used in compounds like 今週.'],
          ['きょう adalah bacaan 今日.', 'きょう is 今日.'],
          ['いつ berarti "kapan".', 'いつ means "when".'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Teman menelepon menanyakan keberadaan Anda saat ini.', 'A friend calls to ask where you are at this very moment.'],
        'もしもし、（　）どこにいますか。',
        ['今[いま]', '昨日[きのう]', '来週[らいしゅう]', '先週[せんしゅう]'],
        0,
        [
          ['Benar! Menanyakan lokasi saat ini memakai 今.', 'Correct! Asking someone’s current location uses 今.'],
          ['昨日 adalah kemarin (lampau).', '昨日 is yesterday (past).'],
          ['来週 adalah minggu depan.', '来週 is next week.'],
          ['先週 adalah minggu lalu.', '先週 is last week.'],
        ]
      ),
    ],
  },
  {
    id: 'V104',
    meaning: ['setiap hari', 'every day'],
    usage: [
      'Menyatakan rutinitas yang terjadi setiap hari. Seperti kata waktu relatif lain, 毎日 tidak memakai partikel に.',
      'Expresses a daily routine. Like other relative time words, 毎日 never takes the particle に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毎日[まいにち]練習[れんしゅう]する', translation: ['berlatih setiap hari', 'to practice every day'] },
        { ja: '毎日[まいにち]の生活[せいかつ]', translation: ['kehidupan sehari-hari', 'everyday life'] },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa Jepang', 'Studying Japanese'],
        ja: '毎日[まいにち]三十分[さんじゅっぷん]日本語[にほんご]を勉強[べんきょう]しています。',
        translation: ['Setiap hari saya belajar bahasa Jepang selama tiga puluh menit.', 'I study Japanese for thirty minutes every day.'],
      },
      {
        context: ['Kesehatan', 'Health habit'],
        ja: '健康[けんこう]のために毎日[まいにち]水[みず]をたくさん飲[の]みます。',
        translation: ['Demi kesehatan, setiap hari saya minum banyak air.', 'For my health, I drink plenty of water every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 毎日.', 'Choose the correct reading for 毎日.'],
        '毎日',
        ['まいにち', 'まいひ', 'まいび', 'まいじつ'],
        0,
        [
          ['Benar! 毎 (まい) + 日 (にち) = まいにち.', 'Correct! 毎日 is read まいにち.'],
          ['日 di sini memakai on’yomi にち, bukan ひ.', '日 uses the on’yomi にち here, not ひ.'],
          ['Tidak dibaca まいび.', 'It is not read まいび.'],
          ['Tidak dibaca まいじつ.', 'It is not read まいじつ.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda membiasakan diri menulis catatan buku harian tanpa pernah absen satu hari pun.', 'You keep a journal without skipping a single day.'],
        '（　）日本語[にほんご]で日記[にっき]を書[か]いています。',
        ['毎日[まいにち]', '昨日[きのう]', '先週[せんしゅう]', '週末[しゅうまつ]'],
        0,
        [
          ['Benar! Kebiasaan rutin setiap hari memakai 毎日.', 'Correct! A daily habit uses 毎日.'],
          ['昨日 hanya satu hari kemarin.', '昨日 is only yesterday.'],
          ['先週 berarti minggu lalu.', '先週 means last week.'],
          ['週末 hanya akhir pekan.', '週末 is only weekends.'],
        ]
      ),
    ],
  },
  {
    id: 'V105',
    meaning: ['setiap pagi', 'every morning'],
    usage: [
      'Menyatakan rutinitas yang selalu dilakukan setiap pagi (bangun, sarapan, berangkat). Tidak memakai partikel に.',
      'Describes a habit done every morning (waking up, breakfast, commuting). Does not take に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毎朝[まいあさ]六時[ろくじ]に起[お]きる', translation: ['bangun pukul 6 setiap pagi', 'to wake up at 6 every morning'] },
        { ja: '毎朝[まいあさ]のニュース', translation: ['berita setiap pagi', 'the morning news every day'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas pagi', 'Morning habit'],
        ja: '毎朝[まいあさ]シャワーを浴[あ]びてから会社[かいしゃ]へ行[い]きます。',
        translation: ['Setiap pagi saya mandi shower dulu lalu berangkat ke kantor.', 'Every morning I take a shower before going to the office.'],
      },
      {
        context: ['Membaca berita', 'Reading the news'],
        ja: '父[ちち]は毎朝[まいあさ]新聞[しんぶん]を読[よ]んでいます。',
        translation: ['Ayah membaca koran setiap pagi.', 'My father reads the newspaper every morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 毎朝.', 'Choose the correct reading for 毎朝.'],
        '毎朝',
        ['まいあさ', 'まいちょう', 'まいひる', 'まいばん'],
        0,
        [
          ['Benar! 毎 (まい) + 朝 (あさ) = まいあさ.', 'Correct! 毎朝 is read まいあさ.'],
          ['Dalam kata ini 朝 dibaca kun’yomi あさ, bukan ちょう.', '朝 uses kun’yomi あさ here, not ちょう.'],
          ['ひる adalah 昼 (siang).', 'ひる is 昼 (noon).'],
          ['まいばん adalah 毎晩 (setiap malam).', 'まいばん is 毎晩 (every night).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Siti selalu berlari pagi pukul 6 sebelum mandi dan sarapan.', 'Siti jogs at 6 AM before showering and eating breakfast.'],
        '（　）六時[ろくじ]に公園[こうえん]を走[はし]ります。',
        ['毎朝[まいあさ]', '毎晩[まいばん]', '昨日[きのう]', '先週[せんしゅう]'],
        0,
        [
          ['Benar! Rutinitas pagi setiap hari memakai 毎朝.', 'Correct! An every-morning routine uses 毎朝.'],
          ['毎晩 berarti setiap malam.', '毎晩 means every night.'],
          ['昨日 berarti kemarin (lampau).', '昨日 means yesterday.'],
          ['先週 berarti minggu lalu.', '先週 means last week.'],
        ]
      ),
    ],
  },
  {
    id: 'V106',
    meaning: ['setiap malam', 'every night'],
    usage: [
      'Menyatakan rutinitas setiap malam (mengulang pelajaran, menelepon keluarga, tidur). Perhatikan bahwa bentuk "setiap malam" memakai 晩 (まいばん), bukan 毎夜 dalam percakapan sehari-hari.',
      'Describes an every-night habit. Standard everyday Japanese uses 毎晩 (まいばん) rather than 毎夜.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毎晩[まいばん]十一時[じゅういちじ]に寝[ね]る', translation: ['tidur pukul 11 setiap malam', 'to go to bed at 11 every night'] },
        { ja: '毎晩[まいばん]復習[ふくしゅう]する', translation: ['mengulang pelajaran setiap malam', 'to review every night'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum tidur', 'Before bed'],
        ja: '毎晩[まいばん]歯[は]を磨[みが]いてからすぐベッドに入[はい]ります。',
        translation: ['Setiap malam setelah menggosok gigi saya langsung naik ke tempat tidur.', 'Every night I brush my teeth and get straight into bed.'],
      },
      {
        context: ['Hobi santai', 'Evening relaxation'],
        ja: '毎晩[まいばん]音楽[おんがく]を聞[き]きながら本[ほん]を読[よ]みます。',
        translation: ['Setiap malam saya membaca buku sambil mendengarkan musik.', 'Every night I read a book while listening to music.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti dan bacaan yang benar untuk 毎晩.', 'Choose the right meaning and reading for 毎晩.'],
        '毎晩',
        [
          ['まいばん (setiap malam)', 'まいばん (every night)'],
          ['まいあさ (setiap pagi)', 'まいあさ (every morning)'],
          ['まいにち (setiap hari)', 'まいにち (every day)'],
          ['まいしゅう (setiap minggu)', 'まいしゅう (every week)'],
        ],
        0,
        [
          ['Benar! 毎晩 dibaca まいばん dan berarti setiap malam.', 'Correct! 毎晩 is read まいばん and means every night.'],
          ['まいあさ adalah 毎朝.', 'まいあさ is 毎朝.'],
          ['まいにち adalah 毎日.', 'まいにち is 毎日.'],
          ['まいしゅう adalah 毎週.', 'まいしゅう is 毎週.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda selalu menonton berita malam pukul 21:00 bersama keluarga.', 'You watch the 9 PM evening news with your family every night.'],
        '（　）九時[くじ]のニュースを家族[かぞく]と見[み]ます。',
        ['毎晩[まいばん]', '毎朝[まいあさ]', '午前[ごぜん]', '昨日[きのう]'],
        0,
        [
          ['Benar! Kebiasaan pukul 9 malam memakai 毎晩.', 'Correct! A 9 PM nightly habit uses 毎晩.'],
          ['毎朝 untuk pagi hari.', '毎朝 is for mornings.'],
          ['午前 berarti AM.', '午前 means AM.'],
          ['昨日 berarti kemarin (lampau).', '昨日 means yesterday.'],
        ]
      ),
    ],
  },
  {
    id: 'V107',
    meaning: ['hari Senin', 'Monday'],
    usage: [
      'Hari pertama pekan kerja, ditandai kanji 月 (bulan). Dalam jadwal singkat sering ditulis 月 saja atau 月曜.',
      'Monday, marked by the kanji 月 (moon). In schedules it is often abbreviated to 月 or 月曜.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '月曜日[げつようび]の朝[あさ]', translation: ['Senin pagi', 'Monday morning'] },
        { ja: '毎週[まいしゅう]月曜日[げつようび]', translation: ['setiap hari Senin', 'every Monday'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal museum', 'Museum schedule'],
        ja: 'この美術館[びじゅつかん]は月曜日[げつようび]が休[やす]みです。',
        translation: ['Museum seni ini tutup pada hari Senin.', 'This art museum is closed on Mondays.'],
      },
      {
        context: ['Awal pekan', 'Start of the week'],
        ja: '来週[らいしゅう]の月曜日[げつようび]に新[あたら]しいプロジェクトが始[はじ]まります。',
        translation: ['Hari Senin minggu depan proyek baru dimulai.', 'The new project starts next Monday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kanji elemen apa yang menandai hari Senin?', 'Which kanji marks Monday?'],
        '月曜日',
        ['月[げつ] (bulan)', '火[か] (api)', '水[すい] (air)', '木[もく] (kayu)'],
        0,
        [
          ['Benar! 月曜日 (げつようび) = hari Senin.', 'Correct! 月曜日 (げつようび) = Monday.'],
          ['火曜日 adalah Selasa.', '火曜日 is Tuesday.'],
          ['水曜日 adalah Rabu.', '水曜日 is Wednesday.'],
          ['木曜日 adalah Kamis.', '木曜日 is Thursday.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Setelah libur Minggu selesai, hari kerja pertama dimulai.', 'After Sunday ends, the first workday of the week begins.'],
        '日曜日[にちようび]の次[つぎ]の日[ひ]は（　）です。',
        ['月曜日[げつようび]', '金曜日[きんようび]', '土曜日[どようび]', '水曜日[すいようび]'],
        0,
        [
          ['Benar! Hari setelah Minggu adalah Senin (月曜日).', 'Correct! The day after Sunday is Monday (月曜日).'],
          ['金曜日 adalah Jumat.', '金曜日 is Friday.'],
          ['土曜日 adalah Sabtu.', '土曜日 is Saturday.'],
          ['水曜日 adalah Rabu.', '水曜日 is Wednesday.'],
        ]
      ),
    ],
  },
  {
    id: 'V108',
    meaning: ['hari Selasa', 'Tuesday'],
    usage: [
      'Hari kedua pekan kerja, ditandai kanji 火 (api). Dapat memakai partikel に untuk menyebut waktu spesifik suatu kejadian (火曜日にテストがあります).',
      'Tuesday, marked by 火 (fire). May take に for a specific scheduled event (火曜日にテストがあります).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '火曜日[かようび]の午後[ごご]', translation: ['Selasa siang/sore', 'Tuesday afternoon'] },
        { ja: '火曜日[かようび]まで', translation: ['sampai hari Selasa', 'until Tuesday'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal les', 'Lesson schedule'],
        ja: '火曜日[かようび]と木曜日[もくようび]に日本語[にほんご]のクラスがあります。',
        translation: ['Hari Selasa dan Kamis ada kelas bahasa Jepang.', 'There is Japanese class on Tuesdays and Thursdays.'],
      },
      {
        context: ['Jadwal sampah', 'Trash collection'],
        ja: '燃[も]えるゴミの日[ひ]は火曜日[かようび]と金曜日[きんようび]です。',
        translation: ['Hari pembuangan sampah mudah terbakar adalah Selasa dan Jumat.', 'Burnable trash day is Tuesday and Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 火曜日.', 'Choose the correct reading for 火曜日.'],
        '火曜日',
        ['かようび', 'ひようび', 'すいようび', 'もくようび'],
        0,
        [
          ['Benar! 火 (か) + 曜日 (ようび) = かようび (Selasa).', 'Correct! 火曜日 is read かようび (Tuesday).'],
          ['Tidak dibaca ひようび.', 'It is not read ひようび.'],
          ['すいようび adalah 水曜日 (Rabu).', 'すいようび is 水曜日 (Wednesday).'],
          ['もくようび adalah 木曜日 (Kamis).', 'もくようび is 木曜日 (Thursday).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Hari yang berada tepat di antara Senin dan Rabu adalah...', 'The day directly between Monday and Wednesday is...'],
        '月曜日[げつようび]と水曜日[すいようび]の間[あいだ]は（　）です。',
        ['火曜日[かようび]', '木曜日[もくようび]', '金曜日[きんようび]', '土曜日[どようび]'],
        0,
        [
          ['Benar! Di antara Senin dan Rabu adalah Selasa (火曜日).', 'Correct! Between Monday and Wednesday is Tuesday (火曜日).'],
          ['木曜日 adalah Kamis.', '木曜日 is Thursday.'],
          ['金曜日 adalah Jumat.', '金曜日 is Friday.'],
          ['土曜日 adalah Sabtu.', '土曜日 is Saturday.'],
        ]
      ),
    ],
  },
  {
    id: 'V109',
    meaning: ['hari Rabu', 'Wednesday'],
    usage: [
      'Hari tengah pekan, ditandai kanji 水 (air). Sering disingkat 水 atau 水曜 pada papan jadwal toko.',
      'Midweek day, marked by 水 (water). Often abbreviated to 水 or 水曜 on store signs.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毎週[まいしゅう]水曜日[すいようび]', translation: ['setiap hari Rabu', 'every Wednesday'] },
        { ja: '水曜日[すいようび]の夜[よる]', translation: ['Rabu malam', 'Wednesday night'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal dokter gigi', 'Dentist appointment'],
        ja: '今週[こんしゅう]の水曜日[すいようび]に歯医者[はいしゃ]へ行[い]きます。',
        translation: ['Hari Rabu minggu ini saya pergi ke dokter gigi.', 'I am going to the dentist this Wednesday.'],
      },
      {
        context: ['Promo bioskop', 'Cinema discount day'],
        ja: 'この映画館[えいがかん]は水曜日[すいようび]が安[やす]いです。',
        translation: ['Bioskop ini tiketnya lebih murah pada hari Rabu.', 'Tickets at this movie theater are cheaper on Wednesdays.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 水曜日[すいようび].', 'Choose the meaning of 水曜日[すいようび].'],
        '水曜日',
        [
          ['hari Rabu', 'Wednesday'],
          ['hari Selasa', 'Tuesday'],
          ['hari Kamis', 'Thursday'],
          ['hari Sabtu', 'Saturday'],
        ],
        0,
        [
          ['Benar! 水曜日 (すいようび) berarti hari Rabu.', 'Correct! 水曜日 means Wednesday.'],
          ['Selasa adalah 火曜日.', 'Tuesday is 火曜日.'],
          ['Kamis adalah 木曜日.', 'Thursday is 木曜日.'],
          ['Sabtu adalah 土曜日.', 'Saturday is 土曜日.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Hari ini hari Selasa; besok adalah hari apa?', 'Today is Tuesday; what day is tomorrow?'],
        '今日[きょう]は火曜日[かようび]ですから、明日[あした]は（　）です。',
        ['水曜日[すいようび]', '月曜日[げつようび]', '木曜日[もくようび]', '日曜日[にちようび]'],
        0,
        [
          ['Benar! Setelah Selasa adalah Rabu (水曜日).', 'Correct! After Tuesday comes Wednesday (水曜日).'],
          ['月曜日 adalah hari sebelum Selasa.', '月曜日 is the day before Tuesday.'],
          ['木曜日 adalah dua hari setelah Selasa.', '木曜日 is two days after Tuesday.'],
          ['日曜日 adalah Minggu.', '日曜日 is Sunday.'],
        ]
      ),
    ],
  },
  {
    id: 'V110',
    meaning: ['hari Kamis', 'Thursday'],
    usage: [
      'Hari keempat pekan kerja, ditandai kanji 木 (pohon/kayu). Dibaca もくようび (bukan きようび).',
      'Thursday, marked by 木 (tree/wood). Always read もくようび (never きようび).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '木曜日[もくようび]の夕方[ゆうがた]', translation: ['Kamis sore', 'Thursday evening'] },
        { ja: '来週[らいしゅう]の木曜日[もくようび]', translation: ['Kamis minggu depan', 'next Thursday'] },
      ],
    },
    examples: [
      {
        context: ['Batas tugas', 'Assignment deadline'],
        ja: 'レポートの締[し]め切[き]りは木曜日[もくようび]の午後[ごご]五時[ごじ]です。',
        translation: ['Batas pengumpulan laporan adalah Kamis pukul lima sore.', 'The report deadline is Thursday at 5:00 PM.'],
      },
      {
        context: ['Latihan olahraga', 'Sports practice'],
        ja: '毎週[まいしゅう]木曜日[もくようび]に体育館[たいいくかん]でバドミントンをします。',
        translation: ['Setiap hari Kamis saya bermain bulu tangkis di gedung olahraga.', 'Every Thursday I play badminton at the gym.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 木曜日.', 'Choose the correct reading for 木曜日.'],
        '木曜日',
        ['もくようび', 'きようび', 'ぼくようび', 'どようび'],
        0,
        [
          ['Benar! 木 (もく) + 曜日 (ようび) = もくようび (Kamis).', 'Correct! 木曜日 is read もくようび (Thursday).'],
          ['Hari memakai on’yomi もく, bukan き.', 'Day names use on’yomi もく, not き.'],
          ['Bukan ぼくようび.', 'Not ぼくようび.'],
          ['どようび adalah 土曜日 (Sabtu).', 'どようび is 土曜日 (Saturday).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Hari sebelum Jumat adalah...', 'The day right before Friday is...'],
        '金曜日[きんようび]の前[まえ]の日[ひ]は（　）です。',
        ['木曜日[もくようび]', '土曜日[どようび]', '火曜日[かようび]', '月曜日[げつようび]'],
        0,
        [
          ['Benar! Sehari sebelum Jumat adalah Kamis (木曜日).', 'Correct! The day before Friday is Thursday (木曜日).'],
          ['土曜日 adalah hari setelah Jumat.', '土曜日 is the day after Friday.'],
          ['火曜日 adalah Selasa.', '火曜日 is Tuesday.'],
          ['月曜日 adalah Senin.', '月曜日 is Monday.'],
        ]
      ),
    ],
  },
  {
    id: 'V111',
    meaning: ['hari Jumat', 'Friday'],
    usage: [
      'Hari terakhir pekan kerja, ditandai kanji 金 (emas/logam). Sering muncul dalam ungkapan 金曜日の夜 (malam Sabtu / Jumat malam).',
      'Last day of the workweek, marked by 金 (gold/metal). Often appears in 金曜日の夜 (Friday night).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '金曜日[きんようび]の夜[よる]', translation: ['Jumat malam', 'Friday night'] },
        { ja: '花金[はなきん]', translation: ['Jumat malam yang ceria (slang)', 'TGIF / happy Friday night'] },
      ],
    },
    examples: [
      {
        context: ['Makan bersama rekan', 'Dinner with coworkers'],
        ja: '金曜日[きんようび]の夜[よる]に会社[かいしゃ]の人[ひと]と晩[ばん]ご飯[はん]を食[た]べます。',
        translation: ['Jumat malam saya makan malam bersama rekan kantor.', 'On Friday night I am having dinner with coworkers.'],
      },
      {
        context: ['Ujian mingguan', 'Weekly quiz'],
        ja: '毎週[まいしゅう]金曜日[きんようび]に単語[たんご]テストがあります。',
        translation: ['Setiap hari Jumat ada ujian kosakata.', 'There is a vocabulary quiz every Friday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 金曜日.', 'Choose the meaning of 金曜日.'],
        '金曜日',
        [
          ['hari Jumat', 'Friday'],
          ['hari Kamis', 'Thursday'],
          ['hari Sabtu', 'Saturday'],
          ['hari Minggu', 'Sunday'],
        ],
        0,
        [
          ['Benar! 金曜日 (きんようび) adalah hari Jumat.', 'Correct! 金曜日 means Friday.'],
          ['Kamis adalah 木曜日.', 'Thursday is 木曜日.'],
          ['Sabtu adalah 土曜日.', 'Saturday is 土曜日.'],
          ['Minggu adalah 日曜日.', 'Sunday is 日曜日.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Besok sudah hari Sabtu; hari ini hari apa?', 'Tomorrow is Saturday; what day is today?'],
        '明日[あした]は土曜日[どようび]ですから、今日[きょう]は（　）です。',
        ['金曜日[きんようび]', '日曜日[にちようび]', '水曜日[すいようび]', '月曜日[げつようび]'],
        0,
        [
          ['Benar! Sehari sebelum Sabtu adalah Jumat (金曜日).', 'Correct! The day before Saturday is Friday (金曜日).'],
          ['日曜日 adalah hari setelah Sabtu.', '日曜日 is the day after Saturday.'],
          ['水曜日 adalah Rabu.', '水曜日 is Wednesday.'],
          ['月曜日 adalah Senin.', '月曜日 is Monday.'],
        ]
      ),
    ],
  },
  {
    id: 'V112',
    meaning: ['hari Sabtu', 'Saturday'],
    usage: [
      'Hari pertama akhir pekan, ditandai kanji 土 (tanah). Dibaca どようび (bukan つちようび).',
      'First day of the weekend, marked by 土 (earth/soil). Read どようび (not つちようび).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '土曜日[どようび]の午後[ごご]', translation: ['Sabtu siang/sore', 'Saturday afternoon'] },
        { ja: '毎週[まいしゅう]土曜日[どようび]', translation: ['setiap hari Sabtu', 'every Saturday'] },
      ],
    },
    examples: [
      {
        context: ['Belanja mingguan', 'Weekend shopping'],
        ja: '土曜日[どようび]の朝[あさ]、スーパーで一週間分[いっしゅうかんぶん]の買[か]い物[もの]をします。',
        translation: ['Sabtu pagi saya belanja kebutuhan seminggu di supermarket.', 'On Saturday morning I do a week’s worth of grocery shopping.'],
      },
      {
        context: ['Klinik pagi', 'Clinic hours'],
        ja: 'このクリニックは土曜日[どようび]の午前中[ごぜんちゅう]も開[あ]いています。',
        translation: ['Klinik ini buka juga pada Sabtu pagi.', 'This clinic is also open on Saturday mornings.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 土曜日.', 'Choose the correct reading for 土曜日.'],
        '土曜日',
        ['どようび', 'つちようび', 'とようび', 'にちようび'],
        0,
        [
          ['Benar! 土 (ど) + 曜日 (ようび) = どようび (Sabtu).', 'Correct! 土曜日 is read どようび (Saturday).'],
          ['Nama hari memakai on’yomi ど, bukan つち.', 'Day names use on’yomi ど, not つち.'],
          ['土 bersuara ど, bukan と.', '土 is voiced ど, not と.'],
          ['にちようび adalah 日曜日 (Minggu).', 'にちようび is 日曜日 (Sunday).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Hari ini hari Jumat; besok Anda libur akhir pekan pertama.', 'Today is Friday; tomorrow is the first day of the weekend.'],
        '明日[あした]の（　）に友達[ともだち]と京都[きょうと]へ行[い]きます。',
        ['土曜日[どようび]', '火曜日[かようび]', '木曜日[もくようび]', '月曜日[げつようび]'],
        0,
        [
          ['Benar! Hari setelah Jumat adalah Sabtu (土曜日).', 'Correct! The day after Friday is Saturday (土曜日).'],
          ['火曜日 adalah Selasa.', '火曜日 is Tuesday.'],
          ['木曜日 adalah Kamis.', '木曜日 is Thursday.'],
          ['月曜日 adalah Senin.', '月曜日 is Monday.'],
        ]
      ),
    ],
  },
  {
    id: 'V113',
    meaning: ['hari Minggu', 'Sunday'],
    usage: [
      'Hari libur akhir pekan, ditandai kanji 日 (matahari). Perhatikan bahwa 日 muncul dua kali dengan bacaan berbeda: にち di depan dan び di belakang (にちようび).',
      'Sunday, marked by 日 (sun). Notice 日 appears twice with different readings: にち at the start and び at the end (にちようび).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日曜日[にちようび]の夕方[ゆうがた]', translation: ['Minggu sore', 'Sunday evening'] },
        { ja: '毎週[まいしゅう]日曜日[にちようび]', translation: ['setiap hari Minggu', 'every Sunday'] },
      ],
    },
    examples: [
      {
        context: ['Bersama keluarga', 'With family'],
        ja: '日曜日[にちようび]は家族[かぞく]と公園[こうえん]でピクニックをしました。',
        translation: ['Hari Minggu saya piknik di taman bersama keluarga.', 'On Sunday I had a picnic in the park with my family.'],
      },
      {
        context: ['Jam tutup kantor pos', 'Post office closure'],
        ja: '近所[きんじょ]の郵便局[ゆうびんきょく]は日曜日[にちようび]に閉[し]まっています。',
        translation: ['Kantor pos dekat rumah tutup pada hari Minggu.', 'The neighborhood post office is closed on Sundays.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 日曜日.', 'Choose the correct reading for 日曜日.'],
        '日曜日',
        ['にちようび', 'ひようび', 'にちようにち', 'じつようび'],
        0,
        [
          ['Benar! 日 (にち) + 曜 (よう) + 日 (び) = にちようび.', 'Correct! 日曜日 is read にちようび.'],
          ['日 pertama dibaca にち, bukan ひ.', 'The first 日 is read にち, not ひ.'],
          ['日 terakhir berbunyi び, bukan にち.', 'The final 日 is read び, not にち.'],
          ['Bukan じつようび.', 'Not じつようび.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Sehari sebelum hari Senin, sekolah dan kantor libur.', 'The day right before Monday, schools and offices are closed.'],
        '月曜日[げつようび]の前[まえ]の日[ひ]は（　）です。',
        ['日曜日[にちようび]', '火曜日[かようび]', '水曜日[すいようび]', '金曜日[きんようび]'],
        0,
        [
          ['Benar! Sehari sebelum Senin adalah Minggu (日曜日).', 'Correct! The day before Monday is Sunday (日曜日).'],
          ['火曜日 adalah hari setelah Senin.', '火曜日 is the day after Monday.'],
          ['水曜日 adalah Rabu.', '水曜日 is Wednesday.'],
          ['金曜日 adalah Jumat.', '金曜日 is Friday.'],
        ]
      ),
    ],
  },
  {
    id: 'V114',
    meaning: ['akhir pekan', 'weekend'],
    usage: [
      'Merujuk Sabtu dan Minggu (kadang termasuk Jumat malam). Boleh memakai partikel に atau langsung diikuti koma (週末に旅行します / 週末、映画を見ます).',
      'Refers to Saturday and Sunday (sometimes including Friday evening). Used either with or without に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '週末[しゅうまつ]の予定[よてい]', translation: ['rencana akhir pekan', 'weekend plans'] },
        { ja: '週末[しゅうまつ]に旅行[りょこう]する', translation: ['berwisata pada akhir pekan', 'to travel on the weekend'] },
      ],
    },
    examples: [
      {
        context: ['Obrolan hari Jumat', 'Friday chat'],
        ja: '今度[こんど]の週末[しゅうまつ]は何[なに]をする予定[よてい]ですか。',
        translation: ['Akhir pekan ini Anda berencana melakukan apa?', 'What do you plan to do this coming weekend?'],
      },
      {
        context: ['Suasana kota', 'City crowd'],
        ja: 'このカフェは週末[しゅうまつ]になるといつも混[こ]んでいます。',
        translation: ['Kafe ini selalu ramai begitu masuk akhir pekan.', 'This café is always crowded on weekends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 週末.', 'Choose the correct reading for 週末.'],
        '週末',
        ['しゅうまつ', 'しゅまつ', 'しゅうすえ', 'じゅうまつ'],
        0,
        [
          ['Benar! 週 (しゅう) + 末 (まつ) = しゅうまつ.', 'Correct! 週末 is read しゅうまつ.'],
          ['週 memakai vokal panjang しゅう, bukan しゅ.', '週 has a long vowel しゅう, not しゅ.'],
          ['末 di sini memakai on’yomi まつ, bukan すえ.', '末 uses on’yomi まつ here, not すえ.'],
          ['週 tak bersuara しゅう, bukan じゅう.', '週 is voiceless しゅう, not じゅう.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda tidak bekerja pada hari Sabtu dan Minggu sehingga pergi mendaki gunung.', 'Since you are off on Saturday and Sunday, you go hiking.'],
        '土曜日[どようび]と日曜日[にちようび]の（　）に山[やま]へ登[のぼ]ります。',
        ['週末[しゅうまつ]', '午前[ごぜん]', '毎日[まいにち]', '毎朝[まいあさ]'],
        0,
        [
          ['Benar! Sabtu dan Minggu bersama disebut 週末.', 'Correct! Saturday and Sunday together are 週末.'],
          ['午前 berarti pagi (AM).', '午前 means morning (AM).'],
          ['毎日 berarti setiap hari.', '毎日 means every day.'],
          ['毎朝 berarti setiap pagi.', '毎朝 means every morning.'],
        ]
      ),
    ],
  },
  {
    id: 'V115',
    meaning: ['minggu ini', 'this week'],
    usage: [
      'Menunjuk pekan yang sedang berjalan. Tidak memakai partikel に, tetapi memakai の saat menerangkan hari di dalamnya (今週の土曜日 = Sabtu minggu ini).',
      'Refers to the current week. Never takes に on its own, and links to days within it with の (今週の土曜日 = this Saturday).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今週[こんしゅう]の金曜日[きんようび]', translation: ['Jumat minggu ini', 'this Friday'] },
        { ja: '今週[こんしゅう]は忙[いそが]しい', translation: ['minggu ini sibuk', 'busy this week'] },
      ],
    },
    examples: [
      {
        context: ['Di kantor', 'At the office'],
        ja: '今週[こんしゅう]は会議[かいぎ]が多[おお]くてとても忙[いそが]しいです。',
        translation: ['Minggu ini rapatnya banyak sehingga sangat sibuk.', 'This week has many meetings, so I am very busy.'],
      },
      {
        context: ['Jadwal pelajaran', 'Class schedule'],
        ja: '今週[こんしゅう]の土曜日[どようび]は特別[とくべつ]なイベントがあります。',
        translation: ['Hari Sabtu minggu ini ada acara khusus.', 'There is a special event this Saturday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti dan bacaan yang benar untuk 今週.', 'Choose the right meaning and reading for 今週.'],
        '今週',
        [
          ['こんしゅう (minggu ini)', 'こんしゅう (this week)'],
          ['らいしゅう (minggu depan)', 'らいしゅう (next week)'],
          ['せんしゅう (minggu lalu)', 'せんしゅう (last week)'],
          ['いましゅう (minggu ini)', 'いましゅう (this week)'],
        ],
        0,
        [
          ['Benar! 今 (こん) + 週 (しゅう) = こんしゅう (minggu ini).', 'Correct! 今週 is read こんしゅう (this week).'],
          ['らいしゅう adalah 来週.', 'らいしゅう is 来週.'],
          ['せんしゅう adalah 先週.', 'せんしゅう is 先週.'],
          ['今 dalam kata majemuk ini dibaca こん, bukan いま.', '今 in this compound is read こん, not いま.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda membicarakan tugas yang harus selesai dalam pekan berjalan ini.', 'You talk about an assignment due within the current week.'],
        '（　）の水曜日[すいようび]までにレポートを出[だ]さなければなりません。',
        ['今週[こんしゅう]', '先週[せんしゅう]', '昨日[きのう]', '毎晩[まいばん]'],
        0,
        [
          ['Benar! Pekan berjalan saat ini adalah 今週.', 'Correct! The current week is 今週.'],
          ['先週 adalah minggu lalu (sudah lewat).', '先週 is last week (already passed).'],
          ['昨日 berarti kemarin.', '昨日 means yesterday.'],
          ['毎晩 berarti setiap malam.', '毎晩 means every night.'],
        ]
      ),
    ],
  },
  {
    id: 'V116',
    meaning: ['minggu depan', 'next week'],
    usage: [
      'Menunjuk satu pekan setelah minggu ini. Tidak memakai partikel に; dipakai bersama predikat bentuk non-lampau (akan datang).',
      'Refers to the week after this week. Never takes に; pairs with non-past (future) predicates.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '来週[らいしゅう]の月曜日[げつようび]', translation: ['Senin minggu depan', 'next Monday'] },
        { ja: 'また来週[らいしゅう]', translation: ['sampai jumpa minggu depan', 'see you next week'] },
      ],
    },
    examples: [
      {
        context: ['Rencana perjalanan', 'Travel plans'],
        ja: '来週[らいしゅう]、仕事[しごと]で大阪[おおさか]へ出張[しゅっちょう]します。',
        translation: ['Minggu depan saya dinas ke Osaka untuk urusan pekerjaan.', 'Next week I am going on a business trip to Osaka.'],
      },
      {
        context: ['Selesai kelas mingguan', 'End of weekly class'],
        ja: '今日[きょう]の授業[じゅぎょう]はここまでです。また来週[らいしゅう]！',
        translation: ['Pelajaran hari ini sampai di sini. Sampai jumpa minggu depan!', 'That is all for today’s class. See you next week!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 来週.', 'Choose the correct reading for 来週.'],
        '来週',
        ['らいしゅう', 'きしゅう', 'くしゅう', 'せんしゅう'],
        0,
        [
          ['Benar! 来 (らい) + 週 (しゅう) = らいしゅう (minggu depan).', 'Correct! 来週 is read らいしゅう (next week).'],
          ['来 di sini memakai on’yomi らい, bukan き.', '来 takes on’yomi らい here, not き.'],
          ['Bukan くしゅう.', 'Not くしゅう.'],
          ['せんしゅう adalah 先週 (minggu lalu).', 'せんしゅう is 先週 (last week).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Ujian akhir akan diadakan pada pekan berikutnya setelah minggu ini.', 'The final exam will be held during the week after this one.'],
        '（　）の木曜日[もくようび]に期末[きまつ]テストがあります。',
        ['来週[らいしゅう]', '先週[せんしゅう]', '昨日[きのう]', '今[いま]'],
        0,
        [
          ['Benar! Pekan berikutnya adalah 来週.', 'Correct! The following week is 来週.'],
          ['先週 adalah minggu lalu (lampau).', '先週 is last week (past).'],
          ['昨日 adalah kemarin.', '昨日 is yesterday.'],
          ['今 berarti sekarang.', '今 means now.'],
        ]
      ),
    ],
  },
  {
    id: 'V117',
    meaning: ['minggu lalu', 'last week'],
    usage: [
      'Menunjuk satu pekan sebelum minggu ini. Selalu dipasangkan dengan predikat bentuk lampau (〜ました / 〜でした) dan tidak memakai partikel に.',
      'Refers to the week before this one. Always pairs with past-tense verbs/adjectives and never takes に.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '先週[せんしゅう]の週末[しゅうまつ]', translation: ['akhir pekan lalu', 'last weekend'] },
        { ja: '先週[せんしゅう]の日曜日[にちようび]', translation: ['hari Minggu lalu', 'last Sunday'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan pengalaman', 'Sharing an experience'],
        ja: '先週[せんしゅう]、新[あたら]しいスマートフォンを買[か]いました。',
        translation: ['Minggu lalu saya membeli ponsel pintar baru.', 'Last week I bought a new smartphone.'],
      },
      {
        context: ['Di sekolah', 'At school'],
        ja: '先週[せんしゅう]の金曜日[きんようび]は風邪[かぜ]で学校[がっこう]を休[やす]みました。',
        translation: ['Hari Jumat minggu lalu saya absen sekolah karena masuk angin.', 'Last Friday I stayed home from school with a cold.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti kata 先週[せんしゅう].', 'Choose the meaning of 先週[せんしゅう].'],
        '先週',
        [
          ['minggu lalu', 'last week'],
          ['minggu depan', 'next week'],
          ['minggu ini', 'this week'],
          ['setiap minggu', 'every week'],
        ],
        0,
        [
          ['Benar! 先週 (せんしゅう) berarti minggu lalu.', 'Correct! 先週 means last week.'],
          ['Minggu depan adalah 来週.', 'Next week is 来週.'],
          ['Minggu ini adalah 今週.', 'This week is 今週.'],
          ['Setiap minggu adalah 毎週.', 'Every week is 毎週.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda bercerita tentang buku yang sudah Anda baca pekan kemarin.', 'You talk about a book you finished reading the previous week.'],
        '（　）図書館[としょかん]で借[か]りた本[ほん]を全部[ぜんぶ]読[よ]みました。',
        ['先週[せんしゅう]', '来週[らいしゅう]', '明日[あした]', 'いつ'],
        0,
        [
          ['Benar! Peristiwa lampau (借りた / 読みました) cocok dengan 先週.', 'Correct! Past events (借りた / 読みました) fit 先週.'],
          ['来週 untuk masa depan.', '来週 is future.'],
          ['明日 berarti besok.', '明日 means tomorrow.'],
          ['いつ adalah kata tanya "kapan".', 'いつ is the question word "when".'],
        ]
      ),
    ],
  },
  {
    id: 'V118',
    meaning: ['kapan', 'when'],
    usage: [
      'Kata tanya umum untuk menanyakan waktu (tanggal, hari, bulan, tahun). Sama seperti 今日・明日, いつ TIDAK PERNAH diikuti partikel に (katakan いつ日本へ行きますか, bukan いつに).',
      'General question word asking "when" (date, day, month, year). Like 今日/明日, いつ NEVER takes the particle に (say いつ日本へ行きますか, never いつに).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'いつ始[はじ]まりますか', translation: ['kapan dimulai?', 'when does it start?'] },
        { ja: '誕生日[たんじょうび]はいつですか', translation: ['kapan ulang tahunmu?', 'when is your birthday?'] },
      ],
      trap: {
        wrong: ['いつに日本[にほん]へ行[い]きますか', 'いつに日本[にほん]へ行[い]きますか'],
        right: ['いつ日本[にほん]へ行[い]きますか', 'いつ日本[にほん]へ行[い]きますか'],
        note: [
          'Berbeda dari 何時に (pukul berapa), kata いつ tidak pernah memakai partikel に.',
          'Unlike 何時に (at what time), いつ never takes the particle に.',
        ],
      },
    },
    examples: [
      {
        context: ['Bertanya rencana', 'Asking plans'],
        ja: '夏[なつ]休[やす]みはいつから始[はじ]まりますか。',
        translation: ['Libur musim panas mulai kapan?', 'When does summer vacation start?'],
      },
      {
        context: ['Mengenal teman', 'Getting to know someone'],
        ja: '田中[たなか]さんの誕生日[たんじょうび]はいつですか。',
        translation: ['Kapan ulang tahun Tanaka?', 'When is Tanaka’s birthday?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang gramatikal untuk bertanya "Kapan Anda pulang ke negara asal?"', 'Choose the grammatically correct way to ask "When are you returning to your country?"'],
        'いつ',
        [
          'いつ国[くに]へ帰[かえ]りますか。',
          'いつに国[くに]へ帰[かえ]りますか。',
          'どこ国[くに]へ帰[かえ]りますか。',
          '何分[なんぷん]国[くに]へ帰[かえ]りますか。',
        ],
        0,
        [
          ['Benar! いつ langsung dipakai tanpa partikel に.', 'Correct! いつ is used directly without に.'],
          ['いつ tidak boleh diikuti に.', 'いつ must not be followed by に.'],
          ['どこ berarti "di mana", bukan "kapan".', 'どこ means "where", not "when".'],
          ['何分 berarti "berapa menit".', '何分 means "how many minutes".'],
        ]
      ),
      bilingualQ(
        ['Anda menanyakan tanggal kedatangan paket kepada penjual.', 'You ask the seller when your package will arrive.'],
        '注文[ちゅうもん]した本[ほん]は（　）届[とど]きますか。',
        ['いつ', 'どこ', '誰[だれ]', 'どれ'],
        0,
        [
          ['Benar! Menanyakan waktu kedatangan memakai いつ.', 'Correct! Asking when something arrives uses いつ.'],
          ['どこ menanyakan tempat.', 'どこ asks where.'],
          ['誰 menanyakan orang.', '誰 asks who.'],
          ['どれ menanyakan pilihan benda.', 'どれ asks which item.'],
        ]
      ),
    ],
  },
  {
    id: 'V119',
    meaning: ['pukul berapa', 'what time'],
    usage: [
      'Menanyakan pukul pada jam. Berbeda dari いつ, 何時 MEMAKAI partikel に ketika menanyakan waktu terjadinya suatu tindakan (何時に起きますか).',
      'Asks for the specific clock time. Unlike いつ, 何時 DOES take the particle に when asking when an action occurs (何時に起きますか).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '今[いま]、何時[なんじ]ですか', translation: ['sekarang pukul berapa?', 'what time is it now?'] },
        { ja: '何時[なんじ]に起[お]きますか', translation: ['bangun pukul berapa?', 'what time do you wake up?'] },
      ],
    },
    examples: [
      {
        context: ['Bertanya jam buka', 'Asking business hours'],
        ja: 'この図書館[としょかん]は毎日[まいにち]何時[なんじ]まで開[あ]いていますか。',
        translation: ['Perpustakaan ini setiap hari buka sampai pukul berapa?', 'Until what time is this library open every day?'],
      },
      {
        context: ['Bertanya jadwal', 'Asking a schedule'],
        ja: '明日[あした]の会議[かいぎ]は何時[なんじ]に始[はじ]まりますか。',
        translation: ['Rapat besok dimulai pukul berapa?', 'What time does tomorrow’s meeting start?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang benar untuk 何時.', 'Choose the correct reading for 何時.'],
        '何時',
        ['なんじ', 'なにじ', 'なんとき', 'いつじ'],
        0,
        [
          ['Benar! 何 (なん) + 時 (じ) = なんじ.', 'Correct! 何時 is read なんじ.'],
          ['Sebelum 時, 何 selalu dibaca なん, bukan なに.', 'Before 時, 何 is always read なん, not なに.'],
          ['Tidak dibaca なんとき.', 'It is not read なんとき.'],
          ['いつ tidak digabung dengan 時.', 'いつ is never combined with 時.'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda bertanya kepada teman pukul berapa ia biasanya tidur malam.', 'You ask your friend what time they usually go to bed at night.'],
        '毎晩[まいばん]（　）に寝[ね]ますか。',
        ['何時[なんじ]', 'いつ', '昨日[きのう]', '今[いま]'],
        0,
        [
          ['Benar! Karena diikuti partikel に dan menanyakan jam tidur, gunakan 何時.', 'Correct! Because に follows and you are asking the hour, use 何時.'],
          ['いつ tidak memakai partikel に.', 'いつ does not take に.'],
          ['昨日 berarti kemarin (bukan kata tanya).', '昨日 means yesterday.'],
          ['今 berarti sekarang.', '今 means now.'],
        ]
      ),
    ],
  },
  {
    id: 'V120',
    meaning: ['berapa menit', 'how many minutes; what minute'],
    usage: [
      'Menanyakan jumlah menit (durasi) atau menit ke berapa pada jam. Selalu dibaca なんぷん (memakai ぷん karena bunyi ん di depan 分).',
      'Asks for the number of minutes (duration or clock minute). Always read なんぷん (using ぷん after ん).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '何分[なんぷん]かかりますか', translation: ['memakan waktu berapa menit?', 'how many minutes does it take?'] },
        { ja: '何時[なんじ]何分[なんぷん]', translation: ['pukul berapa lewat berapa menit', 'what hour and minute'] },
      ],
      trap: {
        wrong: ['なんふん / なにふん', 'なんふん / なにふん'],
        right: ['何分[なんぷん]', '何分[なんぷん]'],
        note: [
          'Setelah ん pada 何 (なん), 分 selalu berubah menjadi ぷん → なんぷん.',
          'After ん in 何 (なん), 分 always shifts to ぷん → なんぷん.',
        ],
      },
    },
    examples: [
      {
        context: ['Bertanya jarak', 'Asking travel time'],
        ja: 'ここから駅[えき]まで歩[ある]いて何分[なんぷん]かかりますか。',
        translation: ['Dari sini ke stasiun jalan kaki memakan waktu berapa menit?', 'How many minutes does it take to walk from here to the station?'],
      },
      {
        context: ['Jadwal kereta', 'Train timetable'],
        ja: '次[つぎ]の急行[きゅうこう]は八時[はちじ]何分[なんぷん]に出[で]ますか。',
        translation: ['Kereta ekspres berikutnya berangkat pukul 8 lewat berapa menit?', 'At how many minutes past eight does the next express train leave?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 何分.', 'Choose the correct reading for 何分.'],
        '何分',
        ['なんぷん', 'なんふん', 'なにふん', 'なんぶ'],
        0,
        [
          ['Benar! 何 (なん) + 分 (ぷん) = なんぷん.', 'Correct! 何分 is read なんぷん.'],
          ['Setelah ん, 分 berubah menjadi ぷん, bukan ふん.', 'After ん, 分 becomes ぷん, not ふん.'],
          ['何 dibaca なん dan 分 dibaca ぷん.', '何 is read なん and 分 is read ぷん.'],
          ['なんぶ berarti "berapa eksemplar/bagian" (何部).', 'なんぶ means "how many copies/parts" (何部).'],
        ],
        { hideFurigana: true }
      ),
      bilingualQ(
        ['Anda bertanya berapa lama waktu yang dibutuhkan untuk merebus pasta.', 'You ask how many minutes it takes to boil pasta.'],
        'このパスタは（　）ゆでますか。',
        ['何分[なんぷん]', '何時[なんじ]', '何曜日[なんようび]', '誰[だれ]'],
        0,
        [
          ['Benar! Durasi singkat memasak ditanyakan dengan 何分.', 'Correct! A short cooking duration is asked with 何分.'],
          ['何時 menanyakan pukul pada jam.', '何時 asks the clock hour.'],
          ['何曜日 menanyakan hari dalam seminggu.', '何曜日 asks the day of the week.'],
          ['誰 menanyakan orang.', '誰 asks who.'],
        ]
      ),
    ],
  },
];
