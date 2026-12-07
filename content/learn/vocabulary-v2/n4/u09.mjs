// JLPT N4 Unit 09 — Waktu dan urutan (Time, Duration & Sequence)
// Single-source bilingual authored module (35 items: V281–V315).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V281',
    meaning: ['jangka waktu; durasi; periode tertentu', 'period; duration; term'],
    usage: [
      'Menyatakan rentang waktu terukur yang memiliki titik awal dan akhir jelas (保証期間 = masa garansi, 受付期間 = periode pendaftaran, 短い期間 = jangka waktu singkat).',
      'Refers to a defined span of time with a clear start and end (保証期間 = warranty period, 受付期間 = application period, 短い期間 = short duration).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '受付[うけつけ]期間[きかん]', translation: ['periode pendaftaran', 'application period'] },
        { ja: '期間[きかん]限定[げんてい]', translation: ['terbatas untuk jangka waktu tertentu', 'limited-time only'] },
      ],
      nuance: [
        {
          compareTerm: '時期',
          compareReading: 'じき',
          diff: [
            '期間[きかん] menekankan panjang/rentang durasi dari tanggal A sampai B (mis. 2 minggu), sedangkan 時期[じき] menekankan momentum/musim/saat tertentu dalam tahun atau hidup (mis. musim sakura, waktu yang tepat).',
            '期間[きかん] focuses on measurable length from start to finish (e.g., two weeks), while 時期[じき] refers to a season, phase, or opportune timing (e.g., cherry-blossom season).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '期', meaning: ['masa; periode', 'period; term'] },
        { character: '間', meaning: ['rentang', 'interval; span'] },
      ],
    },
    examples: [
      {
        context: ['Pendaftaran ujian', 'Exam registration'],
        ja: '試験[しけん]の申[もう]し込[こ]み期間[きかん]は、四月[しがつ]一日[ついたち]から二十日[はつか]までです。',
        translation: ['Periode pendaftaran ujian berlangsung dari tanggal 1 hingga 20 April.', 'The exam registration period runs from April 1 to April 20.'],
      },
      {
        context: ['Menu musiman', 'Limited menu'],
        ja: 'この抹茶[まっちゃ]アイスクリームは今月[こんげつ]だけの期間[きかん]限定[げんてい]商品[しょうひん]です。',
        translation: ['Es krim matcha ini adalah produk edisi terbatas khusus bulan ini saja.', 'This matcha ice cream is a limited-time product for this month only.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 期間[きかん].', 'Choose the correct reading for 期間[きかん].'],
        '期間[きかん]',
        [
          ['きかん', 'きかん'],
          ['きげん', 'きげん'],
          ['じかん', 'じかん'],
          ['きあいだ', 'きあいだ'],
        ],
        0,
        [
          ['Benar! 期間 dibaca きかん.', 'Correct! 期間 is read きかん.'],
          ['きげん adalah 期限 (batas waktu/tenggat) atau 機嫌 (suasana hati).', 'きげん is 期限 (deadline) or 機嫌 (mood).'],
          ['じかん adalah 時間 (waktu/jam).', 'じかん is 時間 (time/hour).'],
          ['Memakai on-yomi かん, bukan あいだ.', 'Uses on-yomi かん, not あいだ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pameran lukisan di museum berlangsung selama satu bulan penuh. Lengkapi kalimatnya.', 'The museum painting exhibition runs for a full month. Complete the sentence.'],
        '美術館[びじゅつかん]の特別[とくべつ]展示[てんじ]の（　）は、来月[らいげつ]の末[すえ]までとなっています。',
        [
          ['期間[きかん]', '期間[きかん]'],
          ['時刻[じこく]', '時刻[じこく]'],
          ['順序[じゅんじょ]', '順序[じゅんじょ]'],
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
        ],
        0,
        [
          ['Tepat! 展示の期間 berarti periode berlangsungnya pameran.', 'Spot on! 展示の期間 means the duration of the exhibition.'],
          ['時刻 berarti pukul/waktu spesifik pada jam.', '時刻 means a specific clock time.'],
          ['順序 berarti urutan langkah.', '順序 means sequence/order.'],
          ['直前 berarti tepat sebelum.', '直前 means just before.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V282',
    meaning: ['masa; musim; saat/momentum tertentu', 'time of year; season; phase; timing'],
    usage: [
      'Menyebut kurun atau momentum tertentu dalam kalender atau kehidupan (花見の時期 = musim hanami, ちょうどいい時期 = saat yang pas, 繁忙期 / 忙しい時期 = masa sibuk).',
      'Refers to a specific season, phase, or timing (花見の時期 = cherry-blossom season, ちょうどいい時期 = the right time, 忙しい時期 = busy season).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '桜[さくら]の咲[さ]く時期[じき]', translation: ['musim mekarnya bunga sakura', 'the season when cherry blossoms bloom'] },
        { ja: '忙[いそが]しい時期[じき]', translation: ['masa-masa sibuk', 'a busy time of year'] },
      ],
      kanjiLinks: [
        { character: '時', meaning: ['waktu', 'time'] },
        { character: '期', meaning: ['masa; periode', 'period'] },
      ],
    },
    examples: [
      {
        context: ['Rencana wisata', 'Travel planning'],
        ja: '京都[きょうと]を訪[おとず]れるなら、紅葉[こうよう]がきれいな十一月[じゅういちがつ]の時期[じき]がおすすめです。',
        translation: ['Jika berkunjung ke Kyoto, saya merekomendasikan bulan November saat musim dedaunan gugur indah.', 'If you visit Kyoto, November is a great time of year when the autumn leaves are stunning.'],
      },
      {
        context: ['Jadwal kantor', 'Office schedule'],
        ja: '三月[さんがつ]は引[ひ]っ越[こ]しの時期[じき]なので、運送[うんそう]会社[がいしゃ]の予約[よやく]が取[と]りにくくなります。',
        translation: ['Karena Maret adalah musim pindahan, pemesanan jasa pindahan menjadi sulit didapat.', 'March is moving season, so moving companies become hard to book.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 時期[じき].', 'Choose the correct reading for 時期[じき].'],
        '時期[じき]',
        [
          ['じき', 'じき'],
          ['ときき', 'ときき'],
          ['しき', 'しき'],
          ['じぎ', 'じぎ'],
        ],
        0,
        [
          ['Benar! 時期 dibaca じき.', 'Correct! 時期 is read じき.'],
          ['Memakai on-yomi じき.', 'Uses on-yomi じき.'],
          ['しき adalah 四季 (empat musim) atau 式 (upacara).', 'しき is 四季 (four seasons) or 式 (ceremony).'],
          ['期 dibaca き tanpa tenten.', '期 is unvoiced き.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Bulan April adalah musim terbaik untuk melihat bunga sakura di Tokyo. Lengkapi kalimatnya.', 'April is the best time of year to view cherry blossoms in Tokyo. Complete the sentence.'],
        '東京[とうきょう]で桜[さくら]が一番[いちばん]きれいな（　）は、だいたい三月[さんがつ]末[まつ]から四月[しがつ]初[はじ]めです。',
        [
          ['時期[じき]', '時期[じき]'],
          ['順番[じゅんばん]', '順番[じゅんばん]'],
          ['締[し]め切[き]り', '締[し]め切[き]り'],
          ['時間帯[じかんたい]', '時間帯[じかんたい]'],
        ],
        0,
        [
          ['Tepat! 桜が一番きれいな時期 berarti masa/musim sakura paling indah.', 'Spot on! 桜が一番きれいな時期 means the time of year when sakura look best.'],
          ['順番 berarti giliran/urutan.', '順番 means turn/order.'],
          ['締め切り berarti tenggat waktu.', '締め切り means deadline.'],
          ['時間帯 berarti rentang jam dalam sehari.', '時間帯 means time slot of the day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V283',
    meaning: ['awal; pertama kali', 'beginning; start; the first'],
    usage: [
      'Menyatakan titik paling awal dari rangkaian urutan atau pengalaman (最初からやり直す = mulai ulang dari awal, 最初は難しかった = awalnya sulit). Lawan kata dari 最後.',
      'Marks the very beginning of a sequence or experience (最初から = from the start, 最初は = at first). Antonym of 最後.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '最初[さいしょ]から最後[さいご]まで', translation: ['dari awal sampai akhir', 'from start to finish'] },
        { ja: '最初[さいしょ]の一歩[いっぽ]', translation: ['langkah pertama', 'the first step'] },
      ],
      kanjiLinks: [
        { character: '最', meaning: ['paling', 'most'] },
        { character: '初', meaning: ['awal; pertama', 'first; beginning'] },
      ],
    },
    examples: [
      {
        context: ['Belajar bahasa', 'Language learning'],
        ja: '最初[さいしょ]は漢字[かんじ]を覚[おぼ]えるのが大変[たいへん]でしたが、だんだん楽[たの]しくなってきました。',
        translation: ['Awalnya menghafal kanji terasa berat, tapi lama-kelamaan mulai terasa menyenangkan.', 'At first memorizing kanji was tough, but it gradually became enjoyable.'],
      },
      {
        context: ['Petunjuk acara', 'Event instructions'],
        ja: 'まず最初[さいしょ]に、受付[うけつけ]で名前[なまえ]を言[い]って資料[しりょう]を受[う]け取[と]ってください。',
        translation: ['Pertama-tama, sebutkan nama Anda di meja resepsionis dan ambil materinya.', 'First of all, give your name at reception and pick up your handouts.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 最初[さいしょ].', 'Choose the correct reading for 最初[さいしょ].'],
        '最初[さいしょ]',
        [
          ['さいしょ', 'さいしょ'],
          ['さいしょう', 'さいしょう'],
          ['さいはつ', 'さいはつ'],
          ['さいじょ', 'さいじょ'],
        ],
        0,
        [
          ['Benar! 最初 dibaca さいしょ (vokal pendek しょ!).', 'Correct! 最初 is read さいしょ (short しょ!).'],
          ['さいしょう adalah 最小 (paling kecil/minimum)! Jangan tertukar panjang vokalnya.', 'さいしょう is 最小 (smallest/minimum)—watch the vowel length!'],
          ['初 memakai on-yomi しょ.', '初 uses on-yomi しょ.'],
          ['しょ tanpa tenten.', 'しょ is unvoiced.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menonton film itu penuh dari awal hingga akhir tanpa terlewat satu adegan pun. Lengkapi kalimatnya.', 'You watched the movie all the way from beginning to end. Complete the sentence.'],
        'とても面白[おもしろ]い映画[えいが]だったので、（　）から最後[さいご]まで集中[しゅうちゅう]して見[み]ました。',
        [
          ['最初[さいしょ]', '最初[さいしょ]'],
          ['後半[こうはん]', '後半[こうはん]'],
          ['直後[ちょくご]', '直後[ちょくご]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
        ],
        0,
        [
          ['Tepat! 最初から最後まで berarti “dari awal sampai akhir”.', 'Spot on! 最初から最後まで means “from start to finish”.'],
          ['後半 berarti paruh kedua.', '後半 means second half.'],
          ['直後 berarti tepat sesudah.', '直後 means immediately after.'],
          ['先日 berarti beberapa hari yang lalu.', '先日 means the other day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V284',
    meaning: ['akhir; terakhir; penghabisan', 'end; finish; the last'],
    usage: [
      'Lawan kata 最初. Menyatakan bagian penutup atau urutan paling akhir (最後まで頑張る = berusaha sampai akhir, 最後のページ = halaman terakhir, 最後にもう一つ = terakhir, satu hal lagi).',
      'Antonym of 最初. Marks the final part or last item in a sequence (最後まで頑張る = see it through to the end, 最後のページ = the final page).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '最後[さいご]まで頑張[がんば]る', translation: ['berjuang sampai akhir', 'to keep trying until the end'] },
        { ja: '最後[さいご]の質問[しつもん]', translation: ['pertanyaan terakhir', 'the final question'] },
      ],
      kanjiLinks: [
        { character: '最', meaning: ['paling', 'most'] },
        { character: '後', meaning: ['belakang; akhir', 'after; last'] },
      ],
    },
    examples: [
      {
        context: ['Sesi presentasi', 'Presentation Q&A'],
        ja: '最後[さいご]に、今日[きょう]の話[はなし]のポイントを三[みっ]つにまとめて終[お]わります。',
        translation: ['Sebagai penutup, saya akan merangkum poin pembicaraan hari ini menjadi tiga bagian.', 'Finally, I will wrap up by summarizing today’s talk into three key points.'],
      },
      {
        context: ['Di stasiun malam', 'At the station at night'],
        ja: '最後[さいご]のバスが出[で]てしまったので、家[いえ]まで三十分[さんじゅっぷん]歩[ある]いて帰[かえ]りました。',
        translation: ['Karena bus terakhir sudah berangkat, saya berjalan kaki tiga puluh menit pulang ke rumah.', 'The last bus had already left, so I walked thirty minutes home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 最後[さいご].', 'Choose the correct reading for 最後[さいご].'],
        '最後[さいご]',
        [
          ['さいご', 'さいご'],
          ['さいこう', 'さいこう'],
          ['さいあと', 'さいあと'],
          ['さいこ', 'さいこ'],
        ],
        0,
        [
          ['Benar! 最後 dibaca さいご.', 'Correct! 最後 is read さいご.'],
          ['さいこう adalah 最高 (tertinggi/terbaik).', 'さいこう is 最高 (highest/best).'],
          ['後 memakai on-yomi ご.', '後 uses on-yomi ご.'],
          ['ご bersuara (pakai tenten).', 'ご is voiced.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Novel ini sangat seru sehingga Anda membacanya tuntas sampai halaman penutup. Lengkapi kalimatnya.', 'This novel is so gripping that you read all the way to the very end. Complete the sentence.'],
        'この小説[しょうせつ]は展開[てんかい]が気[き]になって、一晩[ひとばん]で（　）まで読[よ]んでしまいました。',
        [
          ['最後[さいご]', '最後[さいご]'],
          ['最初[さいしょ]', '最初[さいしょ]'],
          ['前半[ぜんはん]', '前半[ぜんはん]'],
          ['開始[かいし]', '開始[かいし]'],
        ],
        0,
        [
          ['Tepat! 最後まで読んでしまいました berarti terbaca habis sampai akhir.', 'Spot on! 最後まで読んでしまいました means read all the way to the end.'],
          ['最初 berarti awal.', '最初 means beginning.'],
          ['前半 berarti paruh pertama.', '前半 means first half.'],
          ['開始 berarti dimulainya acara.', '開始 means commencement.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V285',
    meaning: ['paruh pertama; babak pertama', 'first half'],
    usage: [
      'Menyatakan setengah bagian awal dari pertandingan, kuliah, tahun, atau bulan (試合の前半 = babak pertama pertandingan, 今月の前半 = paruh pertama bulan ini). Lawan kata dari 後半.',
      'Refers to the first half of a match, lecture, month, or year (試合の前半 = first half of the game, 今年の前半 = first half of this year). Antonym of 後半.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '試合[しあい]の前半[ぜんはん]', translation: ['babak pertama pertandingan', 'the first half of the match'] },
        { ja: '二十代[にじゅうだい]前半[ぜんはん]', translation: ['awal usia 20-an', 'early twenties'] },
      ],
      kanjiLinks: [
        { character: '前', meaning: ['depan; sebelum', 'front; before'] },
        { character: '半', meaning: ['setengah', 'half'] },
      ],
    },
    examples: [
      {
        context: ['Pertandingan sepak bola', 'Soccer match'],
        ja: '前半[ぜんはん]は相手[あいて]チームに押[お]されていましたが、後半[こうはん]に二点[にてん]取[と]って逆転[ぎゃくてん]しました。',
        translation: ['Di babak pertama kami tertekan oleh tim lawan, tetapi di babak kedua mencetak dua gol dan membalikkan keadaan.', 'In the first half we were on the back foot, but in the second half we scored twice to come from behind.'],
      },
      {
        context: ['Jadwal workshop', 'Workshop schedule'],
        ja: 'セミナーの前半[ぜんはん]は講義[こうぎ]を聞[き]き、休憩[きゅうけい]のあとにグループワークを行[おこな]います。',
        translation: ['Paruh pertama seminar diisi kuliah, dan setelah istirahat kita mengadakan kerja kelompok.', 'The first half of the seminar is a lecture, followed by group work after the break.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 前半[ぜんはん].', 'Choose the correct reading for 前半[ぜんはん].'],
        '前半[ぜんはん]',
        [
          ['ぜんはん', 'ぜんはん'],
          ['ぜんぱん', 'ぜんぱん'],
          ['まえはん', 'まえはん'],
          ['せんはん', 'せんはん'],
        ],
        0,
        [
          ['Benar! 前半 dibaca ぜんはん.', 'Correct! 前半 is read ぜんはん.'],
          ['ぜんぱん adalah 全般 (secara keseluruhan/umum)! Jangan tertukar.', 'ぜんぱん is 全般 (general/overall)—watch out!'],
          ['Memakai bacaan on-yomi ぜんはん.', 'Uses on-yomi ぜんはん.'],
          ['前 dibaca ぜん (bersuara), bukan せん.', '前 is voiced ぜん, not せん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setengah bagian pertama konser menampilkan lagu-lagu klasik sebelum jeda istirahat. Lengkapi kalimatnya.', 'The first half of the concert features classical pieces before intermission. Complete the sentence.'],
        'コンサートの（　）ではモーツァルトの曲[きょく]が演奏[えんそう]されました。',
        [
          ['前半[ぜんはん]', '前半[ぜんはん]'],
          ['締[し]め切[き]り', '締[し]め切[き]り'],
          ['当日[とうじつ]', '当日[とうじつ]'],
          ['日時[にちじ]', '日時[にちじ]'],
        ],
        0,
        [
          ['Tepat! コンサートの前半 berarti paruh pertama konser.', 'Spot on! コンサートの前半 means the first half of the concert.'],
          ['締め切り berarti tenggat waktu.', '締め切り means deadline.'],
          ['当日 berarti hari-H.', '当日 means the day of the event.'],
          ['日時 berarti tanggal dan jam.', '日時 means date and time.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V286',
    meaning: ['paruh kedua; babak kedua', 'second half; latter half'],
    usage: [
      'Lawan kata 前半. Menyatakan setengah bagian akhir dari pertandingan, semester, dekade usia, atau buku (今年の後半 = paruh kedua tahun ini, 試合の後半 = babak kedua).',
      'Antonym of 前半. Refers to the latter half of a match, semester, decade of age, or book (今年の後半 = second half of this year).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '今年[ことし]の後半[こうはん]', translation: ['paruh kedua tahun ini', 'the second half of this year'] },
        { ja: '映画[えいが]の後半[こうはん]', translation: ['paruh kedua film', 'the second half of the movie'] },
      ],
      kanjiLinks: [
        { character: '後', meaning: ['belakang; sesudah', 'after; latter'] },
        { character: '半', meaning: ['setengah', 'half'] },
      ],
    },
    examples: [
      {
        context: ['Rencana semester', 'Semester plans'],
        ja: '今月[こんげつ]の後半[こうはん]は出張[しゅっちょう]が続[つづ]くので、前半[ぜんはん]のうちに書類[しょるい]を仕上[しあ]げます。',
        translation: ['Karena paruh kedua bulan ini penuh perjalanan dinas, saya akan menyelesaikan dokumen di paruh pertama.', 'The second half of this month is packed with business trips, so I will finish the paperwork in the first half.'],
      },
      {
        context: ['Ulasan buku', 'Book review'],
        ja: 'このミステリー小説[しょうせつ]は、後半[こうはん]に入[はい]ってから一気[いっき]に展開[てんかい]が面白[おもしろ]くなります。',
        translation: ['Novel misteri ini alurnya mendadak jadi sangat seru begitu masuk paruh kedua.', 'This mystery novel’s plot picks up dramatically once it enters the second half.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 後半[こうはん].', 'Choose the correct reading for 後半[こうはん].'],
        '後半[こうはん]',
        [
          ['こうはん', 'こうはん'],
          ['ごはん', 'ごはん'],
          ['こうばん', 'こうばん'],
          ['あとはん', 'あとはん'],
        ],
        0,
        [
          ['Benar! 後半 dibaca こうはん.', 'Correct! 後半 is read こうはん.'],
          ['ごはん adalah ご飯 (nasi/makanan).', 'ごはん is ご飯 (rice/meal).'],
          ['こうばん adalah 交番 (pos polisi)! Jangan tertukar.', 'こうばん is 交番 (police box)—be careful!'],
          ['Memakai on-yomi こうはん.', 'Uses on-yomi こうはん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah babak pertama imbang 0–0, tim tuan rumah mencetak gol kemenangan di babak kedua. Lengkapi kalimatnya.', 'After a scoreless first half, the home team scored the winner in the second half. Complete the sentence.'],
        '前半[ぜんはん]は零対零[れいたいれい]でしたが、（　）にようやく一点[いってん]が入[はい]りました。',
        [
          ['後半[こうはん]', '後半[こうはん]'],
          ['最初[さいしょ]', '最初[さいしょ]'],
          ['開始[かいし]', '開始[かいし]'],
          ['先[さき]ほど', '先[さき]ほど'],
        ],
        0,
        [
          ['Tepat! 前半 berpasangan langsung dengan 後半 (babak kedua).', 'Spot on! 前半 pairs directly with 後半 (second half).'],
          ['最初 berarti awal.', '最初 means beginning.'],
          ['開始 berarti mulai.', '開始 means start.'],
          ['先ほど berarti baru saja tadi.', '先ほど means a moment ago.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V287',
    meaning: ['giliran; urutan antrean', 'turn; order (in line or rotation)'],
    usage: [
      'Menyatakan urutan giliran orang atau antrean (順番を待つ = menunggu giliran, 順番に並ぶ = berbaris sesuai urutan, 次は私の順番だ = berikutnya giliran saya).',
      'Refers to taking turns or standing in order (順番を待つ = wait one’s turn, 順番に並ぶ = line up in order, 次は私の順番 = I am up next).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '順番[じゅんばん]を待[ま]つ', translation: ['menunggu giliran', 'to wait one’s turn'] },
        { ja: '順番[じゅんばん]に発表[はっぴょう]する', translation: ['presentasi secara bergiliran', 'to present in turn'] },
      ],
      nuance: [
        {
          compareTerm: '順序',
          compareReading: 'じゅんじょ',
          diff: [
            '順番[じゅんばん] lebih sering dipakai untuk giliran orang/antrean (nomor 1, 2, 3), sedangkan 順序[じゅんじょ] menekankan tata urutan langkah/prosedur logis (mis. urutan menulis kanji atau langkah memasak).',
            '順番[じゅんばん] leans toward turns and queues (who goes 1st, 2nd, 3rd), whereas 順序[じゅんじょ] highlights a logical sequence of steps or procedure.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '順', meaning: ['urut; patuh', 'order; obey'] },
        { character: '番', meaning: ['giliran; nomor', 'turn; number'] },
      ],
    },
    examples: [
      {
        context: ['Di klinik', 'At a clinic'],
        ja: '受付[うけつけ]で番号札[ばんごうふだ]を取[と]って、待合室[まちあいしつ]で順番[じゅんばん]を待[ま]っています。',
        translation: ['Saya mengambil nomor antrean di resepsionis dan menunggu giliran di ruang tunggu.', 'I took a number ticket at reception and am waiting my turn in the waiting room.'],
      },
      {
        context: ['Di dalam kelas', 'In class'],
        ja: '前[まえ]の席[せき]の人[ひと]から順番[じゅんばん]に、一人[ひとり]ずつ自己紹介[じこしょうかい]をしましょう。',
        translation: ['Mari perkenalan diri satu per satu secara bergiliran mulai dari yang duduk di depan.', 'Let us introduce ourselves one by one in order, starting from the front seats.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 順番[じゅんばん].', 'Choose the correct reading for 順番[じゅんばん].'],
        '順番[じゅんばん]',
        [
          ['じゅんばん', 'じゅんばん'],
          ['しゅんばん', 'しゅんばん'],
          ['じゅんはん', 'じゅんはん'],
          ['じゅばん', 'じゅばん'],
        ],
        0,
        [
          ['Benar! 順番 dibaca じゅんばん.', 'Correct! 順番 is read じゅんばん.'],
          ['順 dibaca じゅん (bersuara), bukan しゅん.', '順 is voiced じゅん, not しゅん.'],
          ['番 dibaca ばん (bersuara), bukan はん.', '番 is voiced ばん, not はん.'],
          ['Jangan hilangkan ん pada じゅん.', 'Do not drop the ん in じゅん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di loket bank, nasabah duduk dengan tertib menunggu nomor gilirannya dipanggil. Lengkapi kalimatnya.', 'At the bank, customers sit neatly waiting for their turn to be called. Complete the sentence.'],
        '混[こ]んでいるので、番号[ばんごう]が呼[よ]ばれるまで椅子[いす]に座[すわ]って（　）を待[ま]ちましょう。',
        [
          ['順番[じゅんばん]', '順番[じゅんばん]'],
          ['期間[きかん]', '期間[きかん]'],
          ['終了[しゅうりょう]', '終了[しゅうりょう]'],
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
        ],
        0,
        [
          ['Tepat! 順番を待つ berarti menunggu giliran.', 'Spot on! 順番を待つ means waiting one’s turn.'],
          ['期間 berarti jangka waktu.', '期間 means duration/period.'],
          ['終了 berarti selesai/berakhir.', '終了 means completion.'],
          ['直前 berarti tepat sebelum.', '直前 means just before.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V288',
    meaning: ['tata urutan; prosedur langkah', 'sequence; proper order of steps'],
    usage: [
      'Menyatakan susunan langkah yang sistematis dan logis saat mengerjakan sesuatu atau menjelaskan topik (順序よく並べる = menyusun secara sistematis, 手続きの順序 = urutan prosedur).',
      'Indicates a logical, systematic sequence of steps in performing a task or explaining ideas (順序よく = in logical order, 手続きの順序 = procedural sequence).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '順序[じゅんじょ]を守[まも]る', translation: ['mengikuti urutan langkah dengan benar', 'to follow the proper sequence'] },
        { ja: '順序[じゅんじょ]立[だ]てて説明[せつめい]する', translation: ['menjelaskan secara runtut', 'to explain step by step'] },
      ],
      kanjiLinks: [
        { character: '順', meaning: ['urut', 'order'] },
        { character: '序', meaning: ['susunan; pengantar', 'sequence; preface'] },
      ],
    },
    examples: [
      {
        context: ['Merakit perabot', 'Assembling furniture'],
        ja: '説明書[せつめいしょ]の順序[じゅんじょ]どおりに組[く]み立[た]てないと、最後[さいご]にネジが合[あ]わなくなります。',
        translation: ['Kalau tidak merakit sesuai urutan di buku petunjuk, nanti sekrupnya tidak cocok di akhir.', 'If you do not assemble it in the order shown in the manual, the screws will not line up at the end.'],
      },
      {
        context: ['Menulis esai', 'Writing an essay'],
        ja: '読[よ]み手[て]に伝[つた]わりやすいように、話[はなし]の順序[じゅんじょ]を整理[せいり]してから書[か]き始[はじ]めました。',
        translation: ['Agar mudah dipahami pembaca, saya merapikan urutan pembahasan sebelum mulai menulis.', 'To make it easy for readers to follow, I organized the sequence of points before writing.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 順序[じゅんじょ].', 'Choose the correct reading for 順序[じゅんじょ].'],
        '順序[じゅんじょ]',
        [
          ['じゅんじょ', 'じゅんじょ'],
          ['じゅんしょ', 'じゅんしょ'],
          ['じゅんじょう', 'じゅんじょう'],
          ['しゅんじょ', 'しゅんじょ'],
        ],
        0,
        [
          ['Benar! 順序 dibaca じゅんじょ (vokal pendek じょ).', 'Correct! 順序 is read じゅんじょ (short じょ).'],
          ['序 dibaca じょ (bersuara), bukan しょ.', '序 is voiced じょ, not しょ.'],
          ['Vokal じょ pendek, bukan じょう (純情 = ketulusan).', 'Short じょ, not じょう (純情).'],
          ['順 dibaca じゅん (bersuara).', '順 is voiced じゅん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam resep membuat kue, urutan mencampur bahan sangat menentukan hasil akhirnya. Lengkapi kalimatnya.', 'In a baking recipe, the sequence of mixing ingredients strongly affects the result. Complete the sentence.'],
        '材料[ざいりょう]を入[い]れる（　）を間違[まちが]えると、ケーキがうまく膨[ふく]らみません。',
        [
          ['順序[じゅんじょ]', '順序[じゅんじょ]'],
          ['日時[にちじ]', '日時[にちじ]'],
          ['時間帯[じかんたい]', '時間帯[じかんたい]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
        ],
        0,
        [
          ['Tepat! 材料を入れる順序 berarti urutan langkah memasukkan bahan.', 'Spot on! 材料を入れる順序 means the order in which ingredients are added.'],
          ['日時 berarti tanggal dan jam.', '日時 means date and time.'],
          ['時間帯 berarti rentang jam.', '時間帯 means time slot.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V289',
    meaning: ['tanggal dan jam', 'date and time'],
    usage: [
      'Istilah ringkas dan resmi untuk menyebut kombinasi tanggal sekaligus waktu pelaksanaan acara, rapat, atau pengiriman barang (開催日時 = tanggal & jam acara, 希望日時 = tanggal & jam pilihan).',
      'Concise, formal term combining both date and time for events, meetings, or deliveries (開催日時 = event date and time, 希望日時 = preferred date and time).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '開催[かいさい]日時[にちじ]', translation: ['tanggal dan waktu pelaksanaan', 'event date and time'] },
        { ja: '配達[はいたつ]日時[にちじ]を指定[してい]する', translation: ['menentukan tanggal dan jam pengantaran', 'to specify delivery date and time'] },
      ],
      kanjiLinks: [
        { character: '日', meaning: ['tanggal; hari', 'day; date'] },
        { character: '時', meaning: ['jam; waktu', 'time; hour'] },
      ],
    },
    examples: [
      {
        context: ['Undangan rapat', 'Meeting invitation'],
        ja: '次[つぎ]の会議[かいぎ]の日時[にちじ]が決[き]まりましたら、すぐにメールでお知[し]らせします。',
        translation: ['Begitu tanggal dan jam rapat berikutnya ditentukan, saya akan segera mengabari lewat email.', 'As soon as the date and time of the next meeting are set, I will let you know by email.'],
      },
      {
        context: ['Pesan paket online', 'Online delivery'],
        ja: '不在[ふざい]にならないよう、日曜日[にちようび]の午前中[ごぜんちゅう]に配達[はいたつ]日時[にちじ]を指定[してい]しました。',
        translation: ['Agar saya tidak sedang keluar, saya menentukan tanggal dan jam pengantaran pada Minggu pagi.', 'So I would not miss it, I specified Sunday morning as the delivery date and time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 日時[にちじ].', 'Choose the correct reading for 日時[にちじ].'],
        '日時[にちじ]',
        [
          ['にちじ', 'にちじ'],
          ['ひとき', 'ひとき'],
          ['にじ', 'にじ'],
          ['にちし', 'にちし'],
        ],
        0,
        [
          ['Benar! 日時 dibaca にちじ.', 'Correct! 日時 is read にちじ.'],
          ['Memakai on-yomi にちじ.', 'Uses on-yomi にちじ.'],
          ['にじ adalah 二時 (jam dua) atau 虹 (pelangi).', 'にじ is 二時 (2 o’clock) or 虹 (rainbow).'],
          ['時 dibaca じ (bersuara), bukan し.', '時 is voiced じ, not し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pada brosur seminar, tercantum informasi tanggal dan jam acara serta lokasinya. Lengkapi kalimatnya.', 'A seminar flyer lists the date and time alongside the venue. Complete the sentence.'],
        '案内[あんない]メールに、面接[めんせつ]の（　）と会場[かいじょう]の地図[ちず]が書[か]いてあります。',
        [
          ['日時[にちじ]', '日時[にちじ]'],
          ['前半[ぜんはん]', '前半[ぜんはん]'],
          ['順番[じゅんばん]', '順番[じゅんばん]'],
          ['以後[いご]', '以後[いご]'],
        ],
        0,
        [
          ['Tepat! 面接の日時 berarti tanggal dan jam wawancara.', 'Spot on! 面接の日時 means the interview date and time.'],
          ['前半 berarti paruh pertama.', '前半 means first half.'],
          ['順番 berarti giliran.', '順番 means turn.'],
          ['以後 berarti sejak saat itu ke depan.', '以後 means thereafter.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V290',
    meaning: ['pukul; titik waktu tepat pada jam', 'exact time; clock time; scheduled time'],
    usage: [
      'Menyatakan titik waktu spesifik pada jam (seperti jadwal keberangkatan/kedatangan: 出発時刻 = waktu keberangkatan, 時刻表 = jadwal kereta/bus). Berbeda dengan 時間 yang bisa berarti durasi (“2 jam”).',
      'Pinpoints an exact point on the clock (出発時刻 = departure time, 時刻表 = timetable), unlike 時間 which also expresses duration (“two hours”).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '時刻[じこく]表[ひょう]', translation: ['jadwal keberangkatan kereta/bus', 'train/bus timetable'] },
        { ja: '出発[しゅっぱつ]時刻[じこく]', translation: ['waktu keberangkatan', 'departure time'] },
      ],
      nuance: [
        {
          compareTerm: '時間',
          compareReading: 'じかん',
          diff: [
            '時刻[じこく] selalu berarti titik waktu tepat pada jam (mis. 08.15), sedangkan 時間[じかん] lebih luas dan terutama berarti durasi/lama waktu (mis. 2 jam) atau waktu luang.',
            '時刻[じこく] always means an exact clock point (e.g., 8:15), whereas 時間[じかん] broadly covers duration (e.g., two hours) and general time.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '時', meaning: ['jam', 'hour; time'] },
        { character: '刻', meaning: ['detik/tanda waktu', 'engrave; time mark'] },
      ],
    },
    examples: [
      {
        context: ['Di stasiun kereta', 'At a train station'],
        ja: '駅[えき]の時刻[じこく]表[ひょう]を見[み]て、次[つぎ]の特急[とっきゅう]電車[でんしゃ]が何時[なんじ]に出[で]るか調[しら]べました。',
        translation: ['Saya melihat jadwal kereta di stasiun untuk mengecek jam berapa kereta ekspres terbatas berikutnya berangkat.', 'I checked the station timetable to see when the next limited express train departs.'],
      },
      {
        context: ['Siaran radio', 'Radio broadcast'],
        ja: 'ただいまの時刻[じこく]は、午前[ごぜん]七時[しちじ]三十分[さんじゅっぷん]をお知[し]らせします。',
        translation: ['Waktu saat ini menunjukkan pukul tujuh lewat tiga puluh menit pagi.', 'The current time is 7:30 a.m.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 時刻[じこく].', 'Choose the correct reading for 時刻[じこく].'],
        '時刻[じこく]',
        [
          ['じこく', 'じこく'],
          ['ちこく', 'ちこく'],
          ['じごく', 'じごく'],
          ['ときこく', 'ときこく'],
        ],
        0,
        [
          ['Benar! 時刻 dibaca じこく (tanpa tenten pada こく!).', 'Correct! 時刻 is read じこく (unvoiced こく!).'],
          ['ちこく adalah 遅刻 (terlambat masuk)! Jangan tertukar.', 'ちこく is 遅刻 (being tardy)—be careful!'],
          ['じごく adalah 地獄 (neraka)! Hati-hati tenten pada ごく.', 'じごく is 地獄 (hell)—watch the voicing!'],
          ['Memakai on-yomi じこく.', 'Uses on-yomi じこく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengecek papan jadwal keberangkatan bus di halte. Lengkapi kalimatnya.', 'You check the bus departure timetable at the bus stop. Complete the sentence.'],
        'バス停[てい]の（　）表[ひょう]を確認[かくにん]したら、次[つぎ]のバスは十分[じゅっぷん]後[ご]でした。',
        [
          ['時刻[じこく]', '時刻[じこく]'],
          ['時期[じき]', '時期[じき]'],
          ['順番[じゅんばん]', '順番[じゅんばん]'],
          ['当日[とうじつ]', '当日[とうじつ]'],
        ],
        0,
        [
          ['Tepat! 時刻表 berarti tabel jadwal keberangkatan (timetable).', 'Spot on! 時刻表 means timetable.'],
          ['時期 berarti musim/masa dalam tahun.', '時期 means season/phase.'],
          ['順番 berarti giliran.', '順番 means turn.'],
          ['当日 berarti hari-H.', '当日 means day of the event.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V291',
    meaning: ['rentang jam; slot waktu dalam sehari', 'time slot; time window; period of the day'],
    usage: [
      'Menyatakan blok atau segmen jam tertentu dalam satu hari—sangat umum untuk jam sibuk kereta, slot pengantaran paket, atau jadwal kerja paruh waktu (通勤時間帯 = jam berangkat kerja, 午後の時間帯 = slot siang/sore).',
      'Refers to a specific block or window of hours during the day—widely used for rush hour, delivery slots, or shift hours (通勤時間帯 = commute hours, 午後の時間帯 = afternoon window).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '混[こ]み合[あ]う時間帯[じかんたい]', translation: ['jam-jam ramai/padat', 'peak / crowded hours'] },
        { ja: '希望[きぼう]の時間帯[じかんたい]', translation: ['slot waktu yang diinginkan', 'preferred time slot'] },
      ],
      kanjiLinks: [
        { character: '時', meaning: ['jam', 'hour'] },
        { character: '間', meaning: ['rentang', 'interval'] },
        { character: '帯', meaning: ['zona; pita', 'zone; band'] },
      ],
    },
    examples: [
      {
        context: ['Naik kereta', 'Taking the train'],
        ja: '朝[あさ]の八時[はちじ]台[だい]は通勤[つうきん]の時間帯[じかんたい]なので、電車[でんしゃ]がとても混[こ]みます。',
        translation: ['Pukul delapan pagi adalah jam berangkat kerja sehingga kereta sangat penuh.', 'The 8 a.m. hour is commuting time, so trains are very crowded.'],
      },
      {
        context: ['Memesan pengantaran', 'Scheduling delivery'],
        ja: '荷物[にもつ]の受[う]け取[と]りは、夜[よる]七時[しちじ]から九時[くじ]の時間帯[じかんたい]をお願[ねが]いしました。',
        translation: ['Untuk penerimaan paket, saya memilih slot waktu pukul tujuh sampai sembilan malam.', 'For parcel delivery, I requested the 7 to 9 p.m. time slot.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 時間帯[じかんたい].', 'Choose the correct reading for 時間帯[じかんたい].'],
        '時間帯[じかんたい]',
        [
          ['じかんたい', 'じかんたい'],
          ['じかんだい', 'じかんだい'],
          ['じかんおび', 'じかんおび'],
          ['じかんてい', 'じかんてい'],
        ],
        0,
        [
          ['Benar! 時間帯 dibaca じかんたい (帯 tidak memakai tenten di sini).', 'Correct! 時間帯 is read じかんたい (帯 stays unvoiced たい here).'],
          ['Bukan だ (だ dipakai untuk 時間台? Tidak baku).', '帯 is たい here, not だい.'],
          ['おび adalah bacaan kun untuk sabuk kimono (帯).', 'おび is the kun reading (kimono sash).'],
          ['Bukan てい.', 'Not てい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Agar tidak terjebak antrean panjang di restoran, Anda datang di luar jam makan siang yang padat. Lengkapi kalimatnya.', 'To avoid long restaurant lines, you go outside the peak lunch window. Complete the sentence.'],
        '昼[ひる]の混[こ]む（　）を避[さ]けて、午後[ごご]二時[にじ]ごろにランチへ行[い]きました。',
        [
          ['時間帯[じかんたい]', '時間帯[じかんたい]'],
          ['締[し]め切[き]り', '締[し]め切[き]り'],
          ['直後[ちょくご]', '直後[ちょくご]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
        ],
        0,
        [
          ['Tepat! 昼の混む時間帯 berarti rentang jam padat makan siang.', 'Spot on! 昼の混む時間帯 means the crowded lunch time slot.'],
          ['締め切り berarti tenggat waktu.', '締め切り means deadline.'],
          ['直後 berarti tepat sesudah.', '直後 means immediately after.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V292',
    meaning: ['tenggat waktu; batas akhir pengumpulan', 'deadline; closing date/time'],
    usage: [
      'Menyatakan batas akhir penerimaan laporan, pendaftaran, atau pembayaran (締め切りを守る = menepati tenggat, 締め切りが近い = tenggat sudah dekat, 締め切りに間に合う = sempat sebelum tenggat).',
      'Marks the cutoff date/time for submissions, applications, or orders (締め切りを守る = meet a deadline, 締め切りが近い = the deadline is approaching).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '締[し]め切[き]りを守[まも]る', translation: ['menepati tenggat waktu', 'to meet a deadline'] },
        { ja: '締[し]め切[き]りに追[お]われる', translation: ['dikejar tenggat waktu', 'to be pressed by a deadline'] },
      ],
      kanjiLinks: [
        { character: '締', meaning: ['ikat erat; tutup', 'tighten; close'] },
        { character: '切', meaning: ['potong; putus', 'cut off'] },
      ],
    },
    examples: [
      {
        context: ['Tugas kampus', 'University assignment'],
        ja: 'レポートの締[し]め切[き]りは明日[あした]の午後[ごご]五時[ごじ]なので、今夜[こんや]中[じゅう]に仕上[しあ]げます。',
        translation: ['Tenggat laporan adalah besok jam lima sore, jadi saya akan menyelesaikannya malam ini juga.', 'The report deadline is 5 p.m. tomorrow, so I will finish it tonight.'],
      },
      {
        context: ['Pendaftaran lomba', 'Contest entry'],
        ja: '応募[おうぼ]の締[し]め切[き]りを過[す]ぎてしまうと、どんなに良[よ]い作品[さくひん]でも受[う]け付[つ]けてもらえません。',
        translation: ['Kalau melewati batas pendaftaran, sebagus apa pun karyanya tidak akan diterima.', 'Once you pass the entry deadline, even a great submission will not be accepted.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 締[し]め切[き]り.', 'Choose the correct reading for 締[し]め切[き]り.'],
        '締[し]め切[き]り',
        [
          ['しめきり', 'しめきり'],
          ['しめぎり', 'しめぎり'],
          ['ていせつ', 'ていせつ'],
          ['じめきり', 'じめきり'],
        ],
        0,
        [
          ['Benar! 締め切り dibaca しめきり (tanpa rendaku pada きり).', 'Correct! 締め切り is read しめきり (unvoiced きり).'],
          ['切 tidak memakai tenten di sini.', '切 stays unvoiced きり here.'],
          ['Memakai bacaan kun しめきり.', 'Uses kun reading しめきり.'],
          ['締 dibaca しめ tanpa tenten.', '締 is unvoiced しめ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mendaftar kursus lebih awal supaya tidak terlewat batas pendaftaran. Lengkapi kalimatnya.', 'You sign up for a course early so you do not miss the cutoff date. Complete the sentence.'],
        '申[もう]し込[こ]みの（　）に間[ま]に合[あ]うように、今日[きょう]中[じゅう]に手続[てつづ]きを済[す]ませました。',
        [
          ['締[し]め切[き]り', '締[し]め切[き]り'],
          ['開始[かいし]', '開始[かいし]'],
          ['順番[じゅんばん]', '順番[じゅんばん]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
        ],
        0,
        [
          ['Tepat! 申し込みの締め切り berarti tenggat waktu pendaftaran.', 'Spot on! 申し込みの締め切り means the registration deadline.'],
          ['開始 berarti dimulainya acara.', '開始 means start.'],
          ['順番 berarti giliran.', '順番 means turn.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V293',
    meaning: ['permulaan; dimulainya (resmi)', 'start; commencement; launch (formal)'],
    usage: [
      'Istilah formal/tertulis untuk memulai acara, ujian, penjualan, atau layanan (試験開始 = ujian dimulai, 販売開始 = penjualan dimulai, 開始時刻 = waktu mulai). Lawan kata langsung dari 終了; dapat menjadi verba する.',
      'Formal/written counterpart to 始まる/始める for exams, services, or sales (試験開始 = exam starts, 開始時刻 = start time). Direct antonym of 終了; works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '開始[かいし]時刻[じこく]', translation: ['waktu mulai (resmi)', 'scheduled start time'] },
        { ja: '販売[はんばい]を開始[かいし]する', translation: ['memulai penjualan', 'to launch sales'] },
      ],
      kanjiLinks: [
        { character: '開', meaning: ['buka', 'open'] },
        { character: '始', meaning: ['mulai', 'begin'] },
      ],
    },
    examples: [
      {
        context: ['Ruang ujian', 'Exam hall'],
        ja: '試験[しけん]開始[かいし]の十分[じゅっぷん]前[まえ]までに、席[せき]に着[つ]いて待機[たいき]してください。',
        translation: ['Harap sudah duduk di kursi dan bersiap paling lambat sepuluh menit sebelum ujian dimulai.', 'Please be seated and ready at least ten minutes before the exam starts.'],
      },
      {
        context: ['Peluncuran layanan', 'Service launch'],
        ja: '新[あたら]しいオンライン講座[こうざ]は、来月[らいげつ]一日[ついたち]から受付[うけつけ]を開始[かいし]します。',
        translation: ['Kursus daring baru ini akan mulai membuka pendaftaran sejak tanggal satu bulan depan.', 'The new online course will begin accepting applications on the first of next month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 開始[かいし].', 'Choose the correct reading for 開始[かいし].'],
        '開始[かいし]',
        [
          ['かいし', 'かいし'],
          ['かいじ', 'かいじ'],
          ['あけし', 'あけし'],
          ['がいし', 'がいし'],
        ],
        0,
        [
          ['Benar! 開始 dibaca かいし.', 'Correct! 開始 is read かいし.'],
          ['かいじ adalah 開示 (pengungkapan informasi).', 'かいじ is 開示 (disclosure).'],
          ['Memakai on-yomi かいし.', 'Uses on-yomi かいし.'],
          ['開 dibaca かい tanpa tenten.', '開 is unvoiced かい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pengawas ujian mengumumkan bahwa waktu pengerjaan dimulai sekarang. Lengkapi kalimatnya.', 'The proctor announces that the exam begins now. Complete the sentence.'],
        'それでは、ただいまより筆記[ひっき]試験[しけん]を（　）します。',
        [
          ['開始[かいし]', '開始[かいし]'],
          ['終了[しゅうりょう]', '終了[しゅうりょう]'],
          ['順番[じゅんばん]', '順番[じゅんばん]'],
          ['期間[きかん]', '期間[きかん]'],
        ],
        0,
        [
          ['Tepat! 試験を開始します adalah ungkapan resmi “ujian dimulai”.', 'Spot on! 試験を開始します is the formal phrase “the exam now begins”.'],
          ['終了 berarti berakhir/selesai.', '終了 means end/finish.'],
          ['順番 berarti giliran.', '順番 means turn.'],
          ['期間 berarti durasi.', '期間 means duration.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V294',
    meaning: ['berakhir; selesai; penutupan (resmi)', 'end; completion; termination (formal)'],
    usage: [
      'Lawan kata 開始; padanan resmi/tertulis dari 終わる untuk menandakan selesainya acara, ujian, promosi, atau layanan (受付終了 = pendaftaran ditutup, 営業終了 = jam operasional berakhir). Dapat menjadi verba する.',
      'Antonym of 開始; formal counterpart to 終わる for events, exams, sales, or services (受付終了 = registration closed, 営業終了 = business hours ended). Works as a する verb.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '受付[うけつけ]終了[しゅうりょう]', translation: ['pendaftaran telah ditutup', 'registration closed'] },
        { ja: '会議[かいぎ]が終了[しゅうりょう]する', translation: ['rapat berakhir', 'the meeting concludes'] },
      ],
      kanjiLinks: [
        { character: '終', meaning: ['akhir', 'end'] },
        { character: '了', meaning: ['selesai tuntas', 'finish; complete'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman ujian', 'Exam announcement'],
        ja: '終了[しゅうりょう]の合図[あいず]があったら、すぐ鉛筆[えんぴつ]を置[お]いてください。',
        translation: ['Begitu aba-aba selesai berbunyi, segera letakkan pensil Anda.', 'As soon as the end signal sounds, please put your pencil down immediately.'],
      },
      {
        context: ['Promosi toko', 'Store campaign'],
        ja: 'こちらのキャンペーンは、予定[よてい]数[すう]に達[たっ]し次第[しだい]終了[しゅうりょう]いたします。',
        translation: ['Kampanye promo ini akan berakhir segera setelah kuota terpenuhi.', 'This campaign will end as soon as the allotted quantity is reached.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 終了[しゅうりょう].', 'Choose the correct reading for 終了[しゅうりょう].'],
        '終了[しゅうりょう]',
        [
          ['しゅうりょう', 'しゅうりょう'],
          ['しゅりょう', 'しゅりょう'],
          ['しゅうりょ', 'しゅうりょ'],
          ['おわりょう', 'おわりょう'],
        ],
        0,
        [
          ['Benar! 終了 dibaca しゅうりょう (keduanya vokal panjang).', 'Correct! 終了 is read しゅうりょう (both long vowels).'],
          ['終 memakai vokal panjang しゅう.', '終 has a long vowel しゅう.'],
          ['了 memakai vokal panjang りょう.', '了 has a long vowel りょう.'],
          ['Memakai on-yomi しゅうりょう.', 'Uses on-yomi しゅうりょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena seluruh peserta sudah terdaftar, pendaftaran seminar dinyatakan ditutup. Lengkapi kalimatnya.', 'Because all seats are filled, seminar registration has closed. Complete the sentence.'],
        '定員[ていいん]に達[たっ]しましたので、本日[ほんじつ]をもちまして応募[おうぼ]受付[うけつけ]を（　）いたします。',
        [
          ['終了[しゅうりょう]', '終了[しゅうりょう]'],
          ['開始[かいし]', '開始[かいし]'],
          ['順序[じゅんじょ]', '順序[じゅんじょ]'],
          ['前半[ぜんはん]', '前半[ぜんはん]'],
        ],
        0,
        [
          ['Tepat! 応募受付を終了いたします berarti pendaftaran resmi ditutup.', 'Spot on! 応募受付を終了いたします means applications are now closed.'],
          ['開始 berarti dimulai.', '開始 means start.'],
          ['順序 berarti urutan langkah.', '順序 means sequence.'],
          ['前半 berarti paruh pertama.', '前半 means first half.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V295',
    meaning: ['tadi; beberapa saat yang lalu (sopan)', 'a little while ago; just earlier (polite)'],
    usage: [
      'Bentuk sopan/bisnis dari さっき untuk merujuk waktu beberapa menit hingga beberapa jam yang lalu pada hari yang sama (先ほどお電話しました = tadi saya sempat menelepon Anda).',
      'Polite/business counterpart of さっき, referring to a few minutes to a few hours ago on the same day (先ほどお電話しました = I called you just earlier).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '先[さき]ほどお伝[つた]えしたとおり', translation: ['sebagaimana saya sampaikan tadi', 'as I mentioned a little while ago'] },
        { ja: '先[さき]ほどメールを送[おく]りました', translation: ['tadi saya sudah mengirim email', 'I sent an email just earlier'] },
      ],
      nuance: [
        {
          compareTerm: '先日',
          compareReading: 'せんじつ',
          diff: [
            '先[さき]ほど merujuk beberapa menit/jam yang lalu pada hari yang sama, sedangkan 先日[せんじつ] merujuk beberapa hari yang lalu (dalam konteks sopan/bisnis).',
            '先[さき]ほど refers to minutes or hours ago earlier today, while 先日[せんじつ] refers to a few days ago (both polite).',
          ],
        },
      ],
      kanjiLinks: [{ character: '先', meaning: ['barusan; sebelum', 'earlier; ahead'] }],
    },
    examples: [
      {
        context: ['Telepon bisnis', 'Business phone call'],
        ja: '先[さき]ほどお電話[でんわ]をいただいた件[けん]について、確認[かくにん]が終[お]わりました。',
        translation: ['Mengenai hal yang tadi Anda teleponkan, pengecekannya sudah selesai.', 'I have finished checking on the matter you called about a little while ago.'],
      },
      {
        context: ['Resepsionis kantor', 'Office reception'],
        ja: '山田[やまだ]部長[ぶちょう]は先[さき]ほど外出[がいしゅつ]いたしまして、三時[さんじ]ごろ戻[もど]る予定[よてい]です。',
        translation: ['Kepala bagian Yamada baru saja keluar tadi, dan dijadwalkan kembali sekitar pukul tiga.', 'Manager Yamada stepped out a little while ago and is scheduled to return around three.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih padanan sopan/bisnis yang tepat untuk さっき (“barusan tadi”).', 'Choose the polite/business equivalent of さっき (“just earlier today”).'],
        'さっき → （　）',
        [
          ['先[さき]ほど', '先[さき]ほど'],
          ['先日[せんじつ]', '先日[せんじつ]'],
          ['この間[あいだ]', 'この間[あいだ]'],
          ['まもなく', 'まもなく'],
        ],
        0,
        [
          ['Benar! 先ほど adalah bentuk sopan dari さっき untuk waktu baru saja di hari yang sama.', 'Correct! 先ほど is the polite counterpart to さっき for earlier the same day.'],
          ['先日 berarti beberapa hari yang lalu.', '先日 means the other day.'],
          ['この間 berarti tempo hari (santai).', 'この間 means the other day (casual).'],
          ['まもなく berarti sebentar lagi (masa depan).', 'まもなく means shortly (future).'],
        ],
      ),
      bilingualQ(
        ['Anda mengirim email kepada klien sepuluh menit lalu dan sekarang menelepon untuk memastikan sudah diterima. Lengkapi kalimatnya.', 'You emailed a client ten minutes ago and call to confirm receipt. Complete the sentence.'],
        '（　）資料[しりょう]をメールでお送[おく]りしましたが、ご覧[らん]いただけましたでしょうか。',
        [
          ['先[さき]ほど', '先[さき]ほど'],
          ['もうすぐ', 'もうすぐ'],
          ['そろそろ', 'そろそろ'],
          ['やがて', 'やがて'],
        ],
        0,
        [
          ['Tepat! 先ほどお送りしました berarti “tadi baru saja saya kirimkan”.', 'Spot on! 先ほどお送りしました means “I sent it just a little while ago”.'],
          ['もうすぐ untuk masa depan (“sebentar lagi”).', 'もうすぐ is for the near future (“very soon”).'],
          ['そろそろ berarti “sudah waktunya / sebentar lagi”.', 'そろそろ means “about time to”.'],
          ['やがて berarti “kelak / lama-kelamaan”.', 'やがて means “eventually / before long”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V296',
    meaning: ['beberapa hari yang lalu; tempo hari (sopan)', 'the other day; recently (polite)'],
    usage: [
      'Bentuk sopan/resmi dari この間 untuk menyebut waktu beberapa hari hingga beberapa minggu yang lalu (先日はありがとうございました = terima kasih banyak untuk waktu tempo hari). Sangat lazim dalam email bisnis dan surat.',
      'Polite/formal counterpart of この間, referring to a few days or weeks ago (先日はありがとうございました = thank you for the other day). Standard in business emails and letters.',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: '先日[せんじつ]はありがとうございました', translation: ['terima kasih banyak atas waktu tempo hari', 'thank you very much for the other day'] },
        { ja: '先日[せんじつ]の会議[かいぎ]', translation: ['rapat beberapa hari yang lalu', 'the meeting the other day'] },
      ],
      kanjiLinks: [
        { character: '先', meaning: ['sebelumnya', 'previous'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Email tindak lanjut', 'Follow-up email'],
        ja: '先日[せんじつ]はお忙[いそが]しい中[なか]、お時間[じかん]をいただきありがとうございました。',
        translation: ['Terima kasih banyak telah meluangkan waktu di tengah kesibukan Anda beberapa hari lalu.', 'Thank you for making time for me during your busy schedule the other day.'],
      },
      {
        context: ['Pembahasan proyek', 'Project discussion'],
        ja: '先日[せんじつ]ご相談[そうだん]したデザイン案[あん]について、修正[しゅうせい]版[ばん]を作成[さくせい]しました。',
        translation: ['Mengenai rancangan desain yang kita bahas tempo hari, saya telah membuat versi revisinya.', 'Regarding the design draft we discussed the other day, I have prepared a revised version.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 先日[せんじつ].', 'Choose the correct reading for 先日[せんじつ].'],
        '先日[せんじつ]',
        [
          ['せんじつ', 'せんじつ'],
          ['さきひ', 'さきひ'],
          ['せんにち', 'せんにち'],
          ['ぜんじつ', 'ぜんじつ'],
        ],
        0,
        [
          ['Benar! 先日 dibaca せんじつ (tanpa tenten pada せん!).', 'Correct! 先日 is read せんじつ (unvoiced せん!).'],
          ['Memakai on-yomi せんじつ.', 'Uses on-yomi せんじつ.'],
          ['日 dibaca じつ di sini, bukan にち.', '日 is read じつ here, not にち.'],
          ['ぜんじつ adalah 前日 (sehari sebelumnya / H-1)! Jangan tertukar.', 'ぜんじつ is 前日 (the day before)—be careful!'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengirim email sopan kepada klien untuk berterima kasih atas pertemuan tiga hari yang lalu. Lengkapi kalimatnya.', 'You send a polite email thanking a client for a meeting three days ago. Complete the sentence.'],
        '（　）は貴重[きちょう]なお話[はなし]をお聞[き]かせいただき、誠[まこと]にありがとうございました。',
        [
          ['先日[せんじつ]', '先日[せんじつ]'],
          ['当日[とうじつ]', '当日[とうじつ]'],
          ['以後[いご]', '以後[いご]'],
          ['直後[ちょくご]', '直後[ちょくご]'],
        ],
        0,
        [
          ['Tepat! 先日は〜ありがとうございました adalah pembuka email terima kasih paling baku.', 'Spot on! 先日は〜ありがとうございました is the classic polite opener for thanking someone about a recent meeting.'],
          ['当日 berarti hari-H acara.', '当日 means the day of the event.'],
          ['以後 berarti sejak saat itu ke depan.', '以後 means thereafter.'],
          ['直後 berarti tepat sesudah.', '直後 means immediately after.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V297',
    meaning: ['tempo hari; belum lama ini (percakapan)', 'the other day; recently (conversational)'],
    usage: [
      'Versi akrab/sehari-hari dari 先日 untuk menyebut waktu beberapa hari hingga beberapa minggu yang lalu dalam obrolan bersama teman atau keluarga (この間行った店 = kedai yang kita datangi tempo hari). Sering juga diucapkan こなだ dalam percakapan sangat santai.',
      'Everyday conversational counterpart to 先日, referring to a few days or weeks ago with friends or family (この間行った店 = the shop we went to the other day).',
    ],
    guide: {
      pos: 'noun',
      register: 'casual',
      collocations: [
        { ja: 'この間[あいだ]話[はな]した本[ほん]', translation: ['buku yang kita bicarakan tempo hari', 'the book we talked about the other day'] },
        { ja: 'この間[あいだ]はありがとう', translation: ['terima kasih ya untuk tempo hari', 'thanks for the other day'] },
      ],
      kanjiLinks: [{ character: '間', meaning: ['selang waktu', 'interval'] }],
    },
    examples: [
      {
        context: ['Mengobrol dengan teman', 'Chatting with a friend'],
        ja: 'この間[あいだ]おすすめしてくれたカフェ、昨日[きのう]行[い]ってきたよ。すごくおしゃれだった！',
        translation: ['Kafe yang kamu rekomendasikan tempo hari, kemarin aku sudah ke sana lho. Keren banget!', 'I went to that café you recommended the other day—it was super stylish!'],
      },
      {
        context: ['Bertemu tetangga', 'Running into a neighbor'],
        ja: 'この間[あいだ]いただいたりんご、甘[あま]くてとてもおいしかったです。',
        translation: ['Apel yang Anda berikan tempo hari manis dan enak sekali.', 'The apples you gave me the other day were sweet and delicious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk この間[あいだ].', 'Choose the correct reading for この間[あいだ].'],
        'この間[あいだ]',
        [
          ['このあいだ', 'このあいだ'],
          ['このかん', 'このかん'],
          ['このま', 'このま'],
          ['このじかん', 'このじかん'],
        ],
        0,
        [
          ['Benar! この間 dibaca このあいだ (dalam obrolan sangat santai kadang disingkat こないだ).', 'Correct! この間 is read このあいだ (often shortened to こないだ in casual speech).'],
          ['このかん dipakai dalam konteks berita tertulis (“selama periode ini”), bukan “tempo hari”.', 'このかん is formal/written (“during this period”), not everyday “the other day”.'],
          ['Bukan このま.', 'Not このま.'],
          ['Bukan このじかん.', 'Not このじかん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyapa teman baik yang minggu lalu membantu Anda pindahan. Lengkapi kalimatnya.', 'You greet a close friend who helped you move last week. Complete the sentence.'],
        '（　）は引[ひ]っ越[こ]しを手伝[てつだ]ってくれて本当[ほんとう]にありがとう！',
        [
          ['この間[あいだ]', 'この間[あいだ]'],
          ['まもなく', 'まもなく'],
          ['そろそろ', 'そろそろ'],
          ['以後[いご]', '以後[いご]'],
        ],
        0,
        [
          ['Tepat! この間は〜ありがとう sangat akrab dan natural antar teman.', 'Spot on! この間は〜ありがとう is warm and natural between friends.'],
          ['まもなく berarti sebentar lagi.', 'まもなく means shortly.'],
          ['そろそろ berarti sudah saatnya.', 'そろそろ means soon / about time.'],
          ['以後 berarti setelah ini (resmi).', '以後 means from now on (formal).'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V298',
    meaning: ['untuk sementara waktu; agak lama', 'for a while; for some time'],
    usage: [
      'Menyatakan durasi waktu yang tidak terlalu sebentar tetapi juga bukan selamanya—bisa beberapa menit sampai beberapa bulan tergantung konteks (しばらくお待ちください = mohon tunggu sebentar, しばらく会っていない = sudah cukup lama tidak bertemu).',
      'Indicates a noticeable stretch of time—ranging from minutes to months depending on context (しばらくお待ちください = please wait a moment, しばらく会っていない = haven’t met in a while).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'しばらくお待[ま]ちください', translation: ['mohon tunggu sebentar', 'please wait a moment'] },
        { ja: 'しばらくぶりですね', translation: ['sudah lama tidak berjumpa ya', 'it has been quite a while'] },
      ],
    },
    examples: [
      {
        context: ['Di loket pelayanan', 'At a service counter'],
        ja: 'ただいま確認[かくにん]しておりますので、もうしばらくそのままお待[ま]ちください。',
        translation: ['Kami sedang memeriksa sekarang, mohon tunggu sebentar lagi di tempat.', 'We are checking right now, so please wait just a little longer.'],
      },
      {
        context: ['Pulang kampung', 'Visiting hometown'],
        ja: '仕事[しごと]が落[お]ち着[つ]いたら、実家[じっか]へ帰[かえ]ってしばらくゆっくり休[やす]みたいです。',
        translation: ['Kalau pekerjaan sudah tenang, saya ingin pulang ke rumah orang tua dan beristirahat santai untuk sementara waktu.', 'Once work settles down, I want to go back to my parents’ place and rest for a while.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti ungkapan sopan「しばらくお待[ま]ちください」?', 'What does the polite phrase 「しばらくお待[ま]ちください」 mean?'],
        'しばらくお待[ま]ちください',
        [
          ['mohon tunggu sebentar / beberapa saat', 'please wait for a little while'],
          ['silakan datang kembali besok', 'please come back tomorrow'],
          ['silakan masuk sekarang juga', 'please come in right now'],
          ['sudah selesai sepenuhnya', 'it is completely finished'],
        ],
        0,
        [
          ['Benar! しばらくお待ちください sangat sering terdengar di bank, rumah sakit, dan layanan pelanggan.', 'Correct! しばらくお待ちください is a staple at banks, clinics, and customer desks.'],
          ['Tidak menyuruh pulang sampai besok.', 'Does not ask you to come back tomorrow.'],
          ['Bukan menyuruh langsung masuk.', 'Not asking you to enter immediately.'],
          ['Justru masih dalam proses, belum selesai.', 'Still in progress, not finished.'],
        ],
      ),
      bilingualQ(
        ['Karena cedera kaki ringan, dokter menyarankan Anda berhenti berlari untuk sementara waktu. Lengkapi kalimatnya.', 'Due to a minor leg injury, your doctor advises stopping running for a while. Complete the sentence.'],
        '足[あし]が完全[かんぜん]に治[なお]るまで、（　）激[はげ]しい運動[うんどう]は控[ひか]えてください。',
        [
          ['しばらく', 'しばらく'],
          ['ついに', 'ついに'],
          ['まもなく', 'まもなく'],
          ['先[さき]ほど', '先[さき]ほど'],
        ],
        0,
        [
          ['Tepat! しばらく〜控えてください berarti “hindari dulu untuk sementara waktu”.', 'Spot on! しばらく〜控えてください means “please refrain for a while”.'],
          ['ついに berarti akhirnya.', 'ついに means finally.'],
          ['まもなく berarti sebentar lagi.', 'まもなく means shortly.'],
          ['先ほど berarti baru saja tadi.', '先ほど means a moment ago.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V299',
    meaning: ['sebentar lagi; sesaat lagi (formal/pengumuman)', 'shortly; very soon; before long (formal)'],
    usage: [
      'Menyatakan sesuatu akan segera terjadi dalam hitungan detik atau menit—sangat khas pada pengumuman kereta, pesawat, dan pembukaan acara (まもなく到着します = sebentar lagi tiba, まもなく開演です = pertunjukan segera dimulai).',
      'Indicates something is about to happen within moments—a staple of train, flight, and theater announcements (まもなく到着します = arriving shortly, まもなく開演です = the show starts shortly).',
    ],
    guide: {
      pos: 'adverb',
      register: 'formal',
      collocations: [
        { ja: 'まもなく到着[とうちゃく]します', translation: ['sebentar lagi akan tiba', 'we will arrive shortly'] },
        { ja: 'まもなく電車[でんしゃ]が参[まい]ります', translation: ['kereta akan segera memasuki peron', 'a train is arriving shortly'] },
      ],
      nuance: [
        {
          compareTerm: 'もうすぐ',
          compareReading: 'もうすぐ',
          diff: [
            'まもなく bernada resmi/objektif (pengumuman publik, laporan) untuk jarak waktu sangat dekat (detik–menit), sedangkan もうすぐ lebih santai dan fleksibel untuk menit, hari, maupun bulan (もうすぐ夏休み).',
            'まもなく is formal/objective (announcements) for imminent moments, while もうすぐ is everyday and works for minutes, days, or seasons (もうすぐ夏休み).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Pengumuman di kereta', 'Train announcement'],
        ja: 'まもなく東京[とうきょう]、東京[とうきょう]です。お降[お]りのお客様[きゃくさま]はお忘[わす]れ物[もの]のないようご注意ください。',
        translation: ['Sebentar lagi tiba di Tokyo. Penumpang yang turun harap periksa agar tidak ada barang tertinggal.', 'We will shortly arrive at Tokyo. Passengers getting off, please check that you leave nothing behind.'],
      },
      {
        context: ['Ruang konser', 'Concert hall'],
        ja: 'まもなく開演[かいえん]いたしますので、携帯電話[けいたいでんわ]の電源[でんげん]をお切[き]りください。',
        translation: ['Pertunjukan akan segera dimulai, mohon matikan daya ponsel Anda.', 'The performance will begin shortly, so please switch off your mobile phones.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Di situasi mana kata まもなく paling sering terdengar?', 'In which setting is まもなく heard most often?'],
        'まもなく',
        [
          ['pengumuman kereta, bandara, atau acara yang akan segera mulai/tiba', 'train, airport, or event announcements about imminent arrivals/starts'],
          ['mengenang kejadian sepuluh tahun lalu', 'reminiscing about ten years ago'],
          ['menyatakan sesuatu belum juga selesai sampai sekarang', 'saying something still has not happened yet'],
          ['mengatakan sesuatu terjadi setiap minggu', 'saying something happens every week'],
        ],
        0,
        [
          ['Benar! まもなく dipakai dalam pengumuman resmi untuk kejadian yang tinggal sesaat lagi.', 'Correct! まもなく is the hallmark of formal announcements for imminent events.'],
          ['まもなく untuk masa depan dekat, bukan masa lalu.', 'まもなく refers to the immediate future, not the past.'],
          ['“Sampai sekarang masih belum” memakai 未だに.', '“Still even now” uses 未だに.'],
          ['“Setiap kali” memakai 毎回.', '“Every time” uses 毎回.'],
        ],
      ),
      bilingualQ(
        ['Pengeras suara di peron mengumumkan kereta tujuan Shinjuku akan segera masuk. Lengkapi kalimatnya.', 'The platform loudspeaker announces that the train for Shinjuku is arriving shortly. Complete the sentence.'],
        '一番線[いちばんせん]に、（　）新宿[しんじゅく]行[ゆ]きの電車[でんしゃ]が参[まい]ります。',
        [
          ['まもなく', 'まもなく'],
          ['未[いま]だに', '未[いま]だに'],
          ['先[さき]ほど', '先[さき]ほど'],
          ['先日[せんじつ]', '先日[せんじつ]'],
        ],
        0,
        [
          ['Tepat! まもなく〜電車が参ります adalah pengumuman stasiun klasik di Jepang.', 'Spot on! まもなく〜電車が参ります is the iconic Japanese train station announcement.'],
          ['未だに berarti sampai sekarang masih.', '未だに means still / even now.'],
          ['先ほど berarti baru saja tadi (masa lalu).', '先ほど means a little while ago (past).'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V300',
    meaning: ['sudah waktunya; sebentar lagi (saatnya bertindak)', 'soon; about time (to do something)'],
    usage: [
      'Menyatakan perasaan pembicara bahwa waktu untuk melakukan sesuatu sudah dekat/tiba (そろそろ帰りましょう = sudah waktunya kita pulang yuk, そろそろ準備しよう = sebentar lagi ayo bersiap). Sering dipakai untuk pamit secara sopan (そろそろ失礼します).',
      'Conveys the speaker’s sense that it is about time for an action or transition (そろそろ帰りましょう = time to head home, そろそろ失礼します = I should be going now).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'そろそろ失礼[しつれい]します', translation: ['sepertinya sudah waktunya saya pamit', 'I should be getting going now'] },
        { ja: 'そろそろ出発[しゅっぱつ]しよう', translation: ['yuk kita berangkat sekarang', 'it is about time we headed out'] },
      ],
    },
    examples: [
      {
        context: ['Pamit dari rumah teman', 'Leaving a friend’s house'],
        ja: 'もう九時[くじ]を過[す]ぎたので、そろそろ失礼[しつれい]しますね。今日[きょう]はありがとう。',
        translation: ['Karena sudah lewat pukul sembilan, sudah waktunya saya pamit ya. Terima kasih untuk hari ini.', 'It is already past nine, so I should be heading off. Thanks for today.'],
      },
      {
        context: ['Pergantian musim', 'Seasonal shift'],
        ja: 'ずいぶん暖[あたた]かくなってきましたね。そろそろ桜[さくら]が咲[さ]くころでしょうか。',
        translation: ['Sudah terasa cukup hangat ya. Sebentar lagi waktunya sakura mekar bukan?', 'It has gotten quite warm—it should be about time for the cherry blossoms to bloom, right?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Ungkapan mana yang paling sopan saat Anda hendak berpamitan pulang dari kunjungan?', 'Which phrase is most natural when politely signaling that it is time to take your leave?'],
        '（　）失礼[しつれい]します。',
        [
          ['そろそろ', 'そろそろ'],
          ['ついに', 'ついに'],
          ['たびたび', 'たびたび'],
          ['未[いま]だに', '未[いま]だに'],
        ],
        0,
        [
          ['Benar! そろそろ失礼します adalah ungkapan halus dan sopan untuk pamit.', 'Correct! そろそろ失礼します is the polite, natural way to excuse oneself.'],
          ['ついに berarti “akhirnya (setelah perjuangan panjang)”.', 'ついに means “finally at long last”.'],
          ['たびたび berarti “berkali-kali”.', 'たびたび means “repeatedly”.'],
          ['未だに berarti “sampai sekarang masih”.', '未だに means “still even now”.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Apa nuansa khas dari adverbia そろそろ?', 'What is the distinctive nuance of the adverb そろそろ?'],
        'そろそろ',
        [
          ['sudah saatnya / waktunya segera melakukan sesuatu', 'it is about time to act or for a gradual transition'],
          ['terjadi secara tiba-tiba tanpa peringatan', 'happening suddenly without warning'],
          ['berulang-ulang setiap kali', 'repeating every single time'],
          ['tepat sebelum kecelakaan', 'immediately before an accident'],
        ],
        0,
        [
          ['Benar! そろそろ memberi sinyal lembut bahwa waktu yang pas sudah tiba.', 'Correct! そろそろ gently signals that the right moment has arrived.'],
          ['Bukan mendadak (mendadak = 急に).', 'Not sudden (sudden = 急に).'],
          ['Berulang setiap kali adalah 毎回.', 'Every single time is 毎回.'],
          ['Tepat sebelum adalah 直前.', 'Just before is 直前.'],
        ],
      ),
    ],
  },
  {
    id: 'V301',
    meaning: ['akhirnya; pada akhirnya (setelah penantian/usaha panjang)', 'finally; at last (after long effort or waiting)'],
    usage: [
      'Menyatakan hasil yang lama dinantikan atau dicapai sesudah proses panjang (ついに合格した = akhirnya lulus!, ついに完成した = akhirnya rampung!). Bisa pula untuk hasil akhir negatif yang tak terhindarkan (ついに雨が降ってきた).',
      'Marks a long-awaited culmination after extended waiting or effort (ついに合格した = finally passed!, ついに完成した = completed at last!). Also used for inevitable final outcomes.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'ついに夢[ゆめ]がかなう', translation: ['akhirnya impian terwujud', 'one’s dream finally comes true'] },
        { ja: 'ついに完成[かんせい]した', translation: ['akhirnya selesai juga', 'it is finally completed'] },
      ],
      nuance: [
        {
          compareTerm: 'やがて',
          compareReading: 'やがて',
          diff: [
            'ついに menyoroti titik puncak dramatis setelah penantian/proses panjang (sering lampau: akhirnya terjadi!), sedangkan やがて melihat ke depan atau proses alami berjalannya waktu (“lama-kelamaan / pada akhirnya nanti”).',
            'ついに spotlights a dramatic culmination after long waiting (often past tense), whereas やがて describes a natural unfolding over time (“before long / eventually”).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Mencapai target', 'Reaching a goal'],
        ja: '三年間[さんねんかん]ずっと勉強[べんきょう]を続[つづ]けて、ついに夢[ゆめ]だった日本[にほん]留学[りゅうがく]が決[き]まりました。',
        translation: ['Setelah terus belajar selama tiga tahun, akhirnya impian saya studi ke Jepang terwujud juga.', 'After studying continuously for three years, my dream of studying in Japan has finally come true.'],
      },
      {
        context: ['Proyek rampung', 'Project finished'],
        ja: '半年[はんとし]かけて作[つく]っていた新[あたら]しいアプリが、ついに公開[こうかい]されました。',
        translation: ['Aplikasi baru yang kami bangun selama setengah tahun akhirnya resmi diluncurkan.', 'The new app we spent six months building has finally been released.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan adverbia ついに paling tepat digunakan?', 'When is the adverb ついに the best choice?'],
        'ついに',
        [
          ['ketika suatu hasil yang lama ditunggu/diperjuangkan akhirnya tercapai', 'when a long-awaited result or culmination finally arrives'],
          ['ketika suatu hal terjadi rutin setiap hari', 'when something happens routinely every day'],
          ['ketika sesuatu belum juga terjadi sampai kini', 'when something still has not happened yet'],
          ['ketika ingin menyuruh orang menunggu sebentar', 'when asking someone to wait briefly'],
        ],
        0,
        [
          ['Benar! ついに membawa rasa klimaks atas penantian atau usaha panjang.', 'Correct! ついに conveys a sense of climax after long anticipation or effort.'],
          ['Rutin setiap kali adalah 毎回.', 'Every time is 毎回.'],
          ['Belum juga sampai kini adalah 未だに.', 'Still not yet is 未だに.'],
          ['Menunggu sebentar adalah しばらく.', 'Waiting a while is しばらく.'],
        ],
      ),
      bilingualQ(
        ['Setelah latihan keras selama bertahun-tahun, tim sekolah akhirnya meraih juara nasional. Lengkapi kalimatnya.', 'After years of rigorous practice, the school team finally won the national championship. Complete the sentence.'],
        '長[なが]い努力[どりょく]が実[みの]り、わが校[こう]のチームが（　）全国[ぜんこく]大会[たいかい]で優勝[ゆうしょう]しました。',
        [
          ['ついに', 'ついに'],
          ['そろそろ', 'そろそろ'],
          ['まもなく', 'まもなく'],
          ['先[さき]ほど', '先[さき]ほど'],
        ],
        0,
        [
          ['Tepat! ついに優勝しました mengekspresikan puncak perjuangan yang akhirnya berhasil.', 'Spot on! ついに優勝しました captures the triumphant culmination of long effort.'],
          ['そろそろ untuk masa depan dekat (“sudah waktunya”).', 'そろそろ is for “about time to”.'],
          ['まもなく untuk kejadian yang tinggal sesaat lagi.', 'まもなく is for imminent events.'],
          ['先ほど berarti baru saja tadi.', '先ほど means a little while ago.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V302',
    meaning: ['lama-kelamaan; kelak; tak lama kemudian', 'before long; eventually; in due course'],
    usage: [
      'Menyatakan perubahan yang berlangsung alami seiring waktu—bisa dalam narasi masa lalu (“tak lama kemudian…”) atau masa depan (“kelak akan…”). Bernada agak literer/halus (やがて春が来る = kelak musim semi akan tiba).',
      'Expresses a natural transition unfolding over time—either in past narratives (“before long…”) or looking ahead (“eventually…”). Slightly literary and graceful (やがて春が来る = spring will come in time).',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'やがて春[はる]が来[く]る', translation: ['kelak musim semi pun tiba', 'before long, spring arrives'] },
        { ja: 'やがて雨[あめ]がやんだ', translation: ['tak lama kemudian hujan pun reda', 'eventually the rain stopped'] },
      ],
    },
    examples: [
      {
        context: ['Pergantian musim', 'Changing seasons'],
        ja: '厳[きび]しい冬[ふゆ]も、やがて終[お]わって暖[あたた]かい春[はる]がやって来[き]ます。',
        translation: ['Musim dingin yang keras pun kelak akan berlalu dan musim semi yang hangat akan datang.', 'Even the harsh winter will eventually pass, and warm spring will arrive.'],
      },
      {
        context: ['Bercerita', 'Storytelling'],
        ja: '最初[さいしょ]は緊張[きんちょう]していた二人[ふたり]も、やがて打[う]ち解[と]けて笑[わら]い合[あ]うようになりました。',
        translation: ['Keduanya yang awalnya gugup, lama-kelamaan menjadi akrab dan saling tertawa.', 'Though nervous at first, the two eventually warmed up and began laughing together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa nuansa utama dari adverbia やがて?', 'What is the core nuance of the adverb やがて?'],
        'やがて',
        [
          ['perubahan yang terjadi secara alami seiring waktu (“lama-kelamaan / kelak”)', 'a natural development over time (“eventually / before long”)'],
          ['perubahan mendadak dalam satu detik', 'an instant, abrupt change'],
          ['kejadian yang tidak mungkin terjadi', 'something impossible'],
          ['tindakan yang dilakukan tepat sebelum tenggat', 'acting right before a deadline'],
        ],
        0,
        [
          ['Benar! やがて menggambarkan alur waktu yang berjalan wajar sampai perubahan itu terwujud.', 'Correct! やがて portrays time naturally unfolding until a change takes place.'],
          ['Bukan mendadak (急に).', 'Not abrupt (急に).'],
          ['Bukan hal yang mustahil.', 'Not impossible.'],
          ['Tepat sebelum adalah 直前.', 'Right before is 直前.'],
        ],
      ),
      bilingualQ(
        ['Anak kecil yang dulu pemalu itu, seiring waktu tumbuh menjadi guru yang percaya diri. Lengkapi kalimatnya.', 'The once-shy child eventually grew into a confident teacher. Complete the sentence.'],
        '小[ちい]さかった苗木[なえぎ]も、何年[なんねん]もたって（　）立派[りっぱ]な大木[たいぼく]になりました。',
        [
          ['やがて', 'やがて'],
          ['先[さき]ほど', '先[さき]ほど'],
          ['未[いま]だに', '未[いま]だに'],
          ['まもなく', 'まもなく'],
        ],
        0,
        [
          ['Tepat! やがて立派な大木になりました menggambarkan pertumbuhan alami selama bertahun-tahun.', 'Spot on! やがて立派な大木になりました conveys natural growth over many years.'],
          ['先ほど berarti baru saja tadi.', '先ほど means a little while ago.'],
          ['未だに berarti sampai sekarang masih (berlawanan dengan perubahan selesai).', '未だに means still even now (conflicts with completed change).'],
          ['まもなく untuk hitungan menit/detik.', 'まもなく is for imminent minutes/seconds.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V303',
    meaning: ['hingga kini masih; sampai sekarang belum juga', 'still; even now (often contrary to expectation)'],
    usage: [
      'Menekankan bahwa suatu keadaan yang semestinya sudah berubah atau selesai ternyata masih bertahan sampai saat ini (未だに解決していない = sampai sekarang belum juga selesai, 未だに信じられない = sampai kini masih sulit percaya). Sangat sering berpasangan dengan bentuk negatif.',
      'Stresses that a state expected to have changed or ended still persists even now (未だに解決していない = still unresolved, 未だに信じられない = still hard to believe). Frequently pairs with negatives.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '未[いま]だに分[わ]からない', translation: ['sampai sekarang masih belum jelas', 'still unclear even now'] },
        { ja: '未[いま]だに信[しん]じられない', translation: ['sampai sekarang masih tak percaya', 'still cannot believe it'] },
      ],
      trap: {
        wrong: ['未[いま]だに明日[あした]行[い]きます', '未[いま]だに明日[あした]行[い]きます'],
        right: ['未[いま]だに返事[へんじ]が来[き]ていません', '未[いま]だに返事[へんじ]が来[き]ていません'],
        note: [
          '未[いま]だに dipakai untuk kondisi yang terus berlanjut dari masa lalu hingga kini (sering bernuansa heran/kecewa dengan bentuk negatif 〜ていない), bukan rencana masa depan.',
          '未[いま]だに describes a state persisting from the past into the present (often paired with negative 〜ていない), never future plans.',
        ],
      },
      kanjiLinks: [{ character: '未', meaning: ['belum', 'not yet'] }],
    },
    examples: [
      {
        context: ['Menunggu balasan', 'Waiting for a reply'],
        ja: '先週[せんしゅう]送[おく]った問[と]い合[あ]わせメールの返事[へんじ]が、未[いま]だに届[とど]いていません。',
        translation: ['Balasan atas email pertanyaan yang saya kirim minggu lalu sampai sekarang belum juga masuk.', 'A reply to the inquiry email I sent last week still has not arrived even now.'],
      },
      {
        context: ['Kenangan lama', 'Lasting memory'],
        ja: '十年前[じゅうねんまえ]に旅行[りょこう]した京都[きょうと]の美[うつく]しい景色[けしき]を、未[いま]だにはっきり覚[おぼ]えています。',
        translation: ['Pemandangan indah Kyoto saat saya berwisata sepuluh tahun lalu, sampai sekarang masih saya ingat jelas.', 'I still vividly remember the beautiful scenery of Kyoto from my trip ten years ago.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 未[いま]だに.', 'Choose the correct reading for 未[いま]だに.'],
        '未[いま]だに',
        [
          ['いまだに', 'いまだに'],
          ['みだに', 'みだに'],
          ['まだに', 'まだに'],
          ['すえだに', 'すえだに'],
        ],
        0,
        [
          ['Benar! 未だに dibaca いまだに (sering juga ditulis seluruhnya hiragana いまだに).', 'Correct! 未だに is read いまだに (often written all in hiragana).'],
          ['み adalah bacaan on-yomi (seperti 未来 みらい).', 'み is the on-yomi (as in 未来).'],
          ['Jangan hilangkan bunyi い di awal (いまだに).', 'Do not drop the initial い (いまだに).'],
          ['すえ adalah kanji 末 (ujung/akhir), bukan 未 (belum)!', 'すえ is 末 (end), not 未 (not yet)!'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sudah sebulan berlalu sejak insiden itu, tetapi penyebabnya sampai sekarang masih belum diketahui. Lengkapi kalimatnya.', 'A month has passed since the incident, yet the cause is still unknown even now. Complete the sentence.'],
        '一か月[いっかげつ]たったのに、事故[じこ]の詳[くわ]しい原因[げんいん]は（　）分[わ]かっていません。',
        [
          ['未[いま]だに', '未[いま]だに'],
          ['もうすぐ', 'もうすぐ'],
          ['そろそろ', 'そろそろ'],
          ['毎回[まいかい]', '毎回[まいかい]'],
        ],
        0,
        [
          ['Tepat! 未だに分かっていません menekankan sampai sekarang masih belum terungkap.', 'Spot on! 未だに分かっていません emphasizes that it is still not known even now.'],
          ['もうすぐ berarti sebentar lagi.', 'もうすぐ means very soon.'],
          ['そろそろ berarti sudah saatnya.', 'そろそろ means about time to.'],
          ['毎回 berarti setiap kali.', '毎回 means every time.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V304',
    meaning: ['sebentar lagi; tidak lama lagi', 'very soon; almost (here)'],
    usage: [
      'Adverbia sehari-hari paling umum untuk menyatakan sesuatu akan segera tiba atau terjadi (もうすぐ夏休みだ = sebentar lagi libur musim panas, もうすぐ着く = sebentar lagi sampai). Lebih santai daripada まもなく.',
      'The most common everyday adverb for something about to happen or arrive soon (もうすぐ夏休みだ = summer break is almost here, もうすぐ着く = almost there). More conversational than まもなく.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'もうすぐ到着[とうちゃく]する', translation: ['sebentar lagi sampai', 'will arrive very soon'] },
        { ja: 'もうすぐ夏休[なつやす]み', translation: ['sebentar lagi libur musim panas', 'summer vacation is almost here'] },
      ],
    },
    examples: [
      {
        context: ['Mengirim pesan ke teman', 'Texting a friend'],
        ja: '今[いま]バスを降[お]りたところだから、もうすぐ駅[えき]の改札[かいさつ]に着[つ]くよ。',
        translation: ['Aku barusan turun dari bus, sebentar lagi sampai di gerbang tiket stasiun ya.', 'I just got off the bus, so I will reach the station ticket gate very soon.'],
      },
      {
        context: ['Menjelang ulang tahun', 'Approaching a birthday'],
        ja: 'もうすぐ母[はは]の誕生日[たんじょうび]なので、週末[しゅうまつ]にプレゼントを探[さが]しに行[い]きます。',
        translation: ['Karena sebentar lagi ulang tahun ibu, akhir pekan ini saya mau pergi mencari kado.', 'My mother’s birthday is coming up soon, so I am going gift shopping this weekend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang paling alami menggunakan もうすぐ.', 'Choose the most natural sentence using もうすぐ.'],
        'もうすぐ',
        [
          ['もうすぐ雨[あめ]がやみそうですね。', 'もうすぐ雨[あめ]がやみそうですね。'],
          ['もうすぐ昨日[きのう]映画[えいが]を見[み]ました。', 'もうすぐ昨日[きのう]映画[えいが]を見[み]ました。'],
          ['もうすぐ先[さき]ほど着[つ]きました。', 'もうすぐ先[さき]ほど着[つ]きました。'],
          ['もうすぐ未[いま]だに待[ま]っています。', 'もうすぐ未[いま]だに待[ま]っています。'],
        ],
        0,
        [
          ['Benar! もうすぐ dipakai untuk kejadian yang akan segera terjadi di masa depan dekat.', 'Correct! もうすぐ pairs naturally with near-future expectations.'],
          ['昨日 adalah masa lalu, tidak cocok dengan もうすぐ.', '昨日 is past tense and clashes with もうすぐ.'],
          ['先ほど juga masa lalu.', '先ほど is also past.'],
          ['未だに bertentangan makna dengan もうすぐ.', '未だに conflicts with もうすぐ.'],
        ],
      ),
      bilingualQ(
        ['Tinggal dua hari lagi menuju awal tahun baru. Lengkapi kalimatnya.', 'There are only two days left until the New Year arrives. Complete the sentence.'],
        '十二月[じゅうにがつ]もあと二日[ふつか]で、（　）新[あたら]しい年[とし]を迎[むか]えますね。',
        [
          ['もうすぐ', 'もうすぐ'],
          ['先日[せんじつ]', '先日[せんじつ]'],
          ['先[さき]ほど', '先[さき]ほど'],
          ['たびたび', 'たびたび'],
        ],
        0,
        [
          ['Tepat! もうすぐ新しい年を迎えます berarti “sebentar lagi kita menyambut tahun baru”.', 'Spot on! もうすぐ新しい年を迎えます means “we will very soon welcome the new year”.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
          ['先ほど berarti baru saja tadi.', '先ほど means a little while ago.'],
          ['たびたび berarti berkali-kali.', 'たびたび means repeatedly.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V305',
    meaning: ['setelah itu; sesudahnya', 'after that; afterwards; since then'],
    usage: [
      'Penghubung alur kronologis untuk menceritakan kelanjutan peristiwa setelah suatu titik kejadian yang baru saja disebutkan (卒業した後、その後日本へ来た = setelah lulus, sesudahnya datang ke Jepang; その後お元気ですか = sejak saat itu apa kabar?).',
      'Chronological connector for what happened following a previously mentioned event (その後お元気ですか = how have you been since then?).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'その後[ご]、お元気[げんき]ですか', translation: ['bagaimana kabar Anda sejak saat itu?', 'how have you been since then?'] },
        { ja: 'その後[ご]の予定[よてい]', translation: ['rencana setelah itu', 'plans after that'] },
      ],
      kanjiLinks: [{ character: '後', meaning: ['sesudah', 'after'] }],
    },
    examples: [
      {
        context: ['Menceritakan kronologi', 'Narrating events'],
        ja: '午前中[ごぜんちゅう]は会議[かいぎ]に出席[しゅっせき]し、その後[ご]クライアントと昼食[ちゅうしょく]をとりました。',
        translation: ['Pagi hari saya menghadiri rapat, dan setelah itu makan siang bersama klien.', 'In the morning I attended a meeting, and after that I had lunch with a client.'],
      },
      {
        context: ['Menanyakan kabar', 'Checking in'],
        ja: '先週[せんしゅう]風邪[かぜ]をひかれたと聞[き]きましたが、その後[ご]体調[たいちょう]はいかがでしょうか。',
        translation: ['Saya dengar minggu lalu Anda masuk angin; setelah itu bagaimana kondisi kesehatan Anda?', 'I heard you caught a cold last week—how have you been feeling since then?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan baku yang paling umum untuk その後[ご] dalam konteks formal/narasi.', 'Choose the standard reading of その後[ご] in formal/narrative contexts.'],
        'その後[ご]',
        [
          ['そのご', 'そのご'],
          ['そのこう', 'そのこう'],
          ['そのうしろ', 'そのうしろ'],
          ['そのおくれ', 'そのおくれ'],
        ],
        0,
        [
          ['Benar! その後 umumnya dibaca そのご (bisa juga そのあと dalam percakapan santai).', 'Correct! その後 is standardly read そのご (and そのあと in casual speech).'],
          ['Bukan そのこう.', 'Not そのこう.'],
          ['うしろ berarti arah fisik “di belakang”.', 'うしろ means physical “behind”.'],
          ['Bukan そのおくれ.', 'Not そのおくれ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah selesai kuliah di Tokyo, kelanjutannya Anda bekerja di Osaka. Lengkapi kalimatnya.', 'After graduating from university in Tokyo, you worked in Osaka afterwards. Complete the sentence.'],
        '東京[とうきょう]の大学[だいがく]を卒業[そつぎょう]し、（　）大阪[おおさか]の会社[かいしゃ]に就職[しゅうしょく]しました。',
        [
          ['その後[ご]', 'その後[ご]'],
          ['それまで', 'それまで'],
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
          ['毎回[まいかい]', '毎回[まいかい]'],
        ],
        0,
        [
          ['Tepat! その後 menyambung kronologi kejadian sesudah kelulusan.', 'Spot on! その後 continues the timeline after graduation.'],
          ['それまで berarti “sampai saat itu” (sebelum titik waktu).', 'それまで means “until then” (before the point).'],
          ['直前 berarti “tepat sebelum”.', '直前 means “just before”.'],
          ['毎回 berarti “setiap kali”.', '毎回 means “every time”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V306',
    meaning: ['sampai saat itu; hingga waktu tersebut', 'until then; up to that time'],
    usage: [
      'Merujuk batas waktu sampai titik yang telah disebut sebelumnya—baik masa depan (“tolong selesaikan sebelum waktu itu”: それまでに送ってください) maupun masa lalu (“hingga saat itu saya belum tahu”: それまで知らなかった).',
      'Refers to the stretch leading up to a previously mentioned point—either future (“by then”: それまでに) or past (“until then”: それまで知らなかった).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'それまでに準備[じゅんび]する', translation: ['menyiapkan sebelum waktu tersebut', 'to prepare by then'] },
        { ja: 'それまで知[し]らなかった', translation: ['hingga saat itu saya belum tahu', 'I did not know until then'] },
      ],
    },
    examples: [
      {
        context: ['Batas waktu tugas', 'Task deadline'],
        ja: '来週[らいしゅう]の月曜日[げつようび]が発表[はっぴょう]なので、それまでにスライドを完成[かんせい]させます。',
        translation: ['Hari Senin depan adalah presentasi, jadi saya akan menuntaskan slide sebelum hari itu.', 'The presentation is next Monday, so I will finish the slides by then.'],
      },
      {
        context: ['Pengalaman pertama', 'First experience'],
        ja: '日本[にほん]へ来[く]るまで、それまで一度[いちど]も本物[ほんもの]の雪[ゆき]を見[み]たことがありませんでした。',
        translation: ['Sebelum datang ke Jepang, hingga saat itu saya belum pernah sekali pun melihat salju sungguhan.', 'Before coming to Japan, I had never once seen real snow up until then.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa perbedaan それまで dengan それまでに?', 'What is the difference between それまで and それまでに?'],
        'それまで vs それまでに',
        [
          ['それまで = berlangsung terus hingga saat itu; それまでに = tenggat selesai paling lambat saat itu', 'それまで = continuing until then; それまでに = deadline to finish by then'],
          ['それまで untuk masa depan; それまでに khusus masa lalu', 'それまで is future only; それまでに is past only'],
          ['keduanya tidak memiliki perbedaan makna', 'they have no difference in meaning'],
          ['それまでに selalu berarti “setelah itu”', 'それまでに always means “after that”'],
        ],
        0,
        [
          ['Benar! Sama seperti まで (durasi sampai) vs までに (tenggat paling lambat).', 'Correct! Just like まで (up until) vs までに (by a deadline).'],
          ['Keduanya bisa dipakai untuk masa depan maupun masa lalu tergantung konteks.', 'Both can appear in future or past contexts depending on the verb.'],
          ['Partikel に menandai batas akhir tindakan tunggal.', 'Adding に marks a deadline for completing a single action.'],
          ['“Setelah itu” adalah その後.', '“After that” is その後.'],
        ],
      ),
      bilingualQ(
        ['Rapat dimulai jam tiga; Anda ingin membaca materinya sebelum waktu itu. Lengkapi kalimatnya.', 'The meeting starts at three; you want to read the materials by then. Complete the sentence.'],
        '会議[かいぎ]は三時[さんじ]からですから、（　）にこの資料[しりょう]に目[め]を通[とお]しておいてください。',
        [
          ['それまで', 'それまで'],
          ['その後[ご]', 'その後[ご]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
          ['たびたび', 'たびたび'],
        ],
        0,
        [
          ['Tepat! それまでに berarti “paling lambat sebelum pukul tiga tersebut”.', 'Spot on! それまでに means “by that time (3:00)”.'],
          ['その後 berarti setelah itu.', 'その後 means after that.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
          ['たびたび berarti berkali-kali.', 'たびたび means repeatedly.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V307',
    meaning: ['sejak saat itu ke depan; mulai ... dan seterusnya', 'thereafter; from then on; after (formal)'],
    usage: [
      'Menyatakan rentang waktu mulai dari titik tertentu ke depan secara resmi/tertulis (それ以後 = sejak saat itu, 四月一日以後 = mulai 1 April ke depan, 午後五時以後 = pukul lima sore ke atas). Bersifat inklusif terhadap titik waktunya.',
      'Formal/written marker meaning from a stated point in time onward (それ以後 = thereafter, 午後五時以後 = from 5 p.m. onward). Includes the stated boundary point.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'それ以後[いご]', translation: ['sejak saat itu ke depan', 'from then on / thereafter'] },
        { ja: '来月[らいげつ]以後[いご]', translation: ['mulai bulan depan dan seterusnya', 'from next month onward'] },
      ],
      kanjiLinks: [
        { character: '以', meaning: ['berpatokan dari', 'starting from; by means of'] },
        { character: '後', meaning: ['sesudah', 'after'] },
      ],
    },
    examples: [
      {
        context: ['Perubahan aturan', 'Policy update'],
        ja: '来月[らいげつ]一日[ついたち]以後[いご]、図書館[としょかん]の開館[かいかん]時間[じかん]が九時[くじ]に変更[へんこう]になります。',
        translation: ['Mulai tanggal satu bulan depan dan seterusnya, jam buka perpustakaan berubah menjadi pukul sembilan.', 'From the first of next month onward, the library opening time will change to 9:00 a.m.'],
      },
      {
        context: ['Kesehatan', 'Health habit'],
        ja: 'あの入院[にゅういん]以後[いご]、毎日[まいにち]欠[か]かさずウォーキングを続[つづ]けています。',
        translation: ['Sejak rawat inap waktu itu hingga kini, saya terus berjalan kaki setiap hari tanpa absen.', 'Ever since that hospitalization, I have walked every single day without fail.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 以後[いご].', 'Choose the correct reading for 以後[いご].'],
        '以後[いご]',
        [
          ['いご', 'いご'],
          ['いこう', 'いこう'],
          ['いあと', 'いあと'],
          ['いこ', 'いこ'],
        ],
        0,
        [
          ['Benar! 以後 dibaca いご.', 'Correct! 以後 is read いご.'],
          ['いこう adalah 以降 (maknanya sangat mirip, tetapi kanjinya 降 bukan 後).', 'いこう is 以降 (similar meaning, different second kanji 降).'],
          ['Memakai on-yomi いご.', 'Uses on-yomi いご.'],
          ['後 dibaca ご (bersuara), bukan こ.', '後 is voiced ご, not こ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sejak kejadian lupa menyetel alarm tersebut, Anda selalu memasang dua alarm sekaligus. Lengkapi kalimatnya.', 'From that incident onward, you always set two alarms. Complete the sentence.'],
        '一度[いちど]寝坊[ねぼう]してしまってからは、それ（　）目覚[めざ]まし時計[どけい]を二[ふた]つセットしています。',
        [
          ['以後[いご]', '以後[いご]'],
          ['以内[いない]', '以内[いない]'],
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
          ['順番[じゅんばん]', '順番[じゅんばん]'],
        ],
        0,
        [
          ['Tepat! それ以後 berarti “sejak saat itu dan seterusnya”.', 'Spot on! それ以後 means “from that time onward”.'],
          ['以内 berarti “dalam batas waktu/jarak tidak melebihi”.', '以内 means “within (a limit)”.'],
          ['直前 berarti “tepat sebelum”.', '直前 means “just before”.'],
          ['順番 berarti “giliran”.', '順番 means “turn”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V308',
    meaning: ['dalam batas (waktu/jarak/jumlah); tidak melebihi', 'within; inside of; no more than'],
    usage: [
      'Menyatakan batas rentang maksimum yang termasuk angkanya (一週間以内 = dalam waktu maksimal 1 minggu, 徒歩十分以内 = dalam jarak maksimal 10 menit jalan kaki, 百字以内 = maksimal 100 huruf).',
      'Specifies an upper boundary including the stated number (一週間以内 = within one week, 徒歩十分以内 = within a 10-minute walk, 百字以内 = within 100 characters).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '一週間[いっしゅうかん]以内[いない]に', translation: ['dalam waktu satu minggu', 'within one week'] },
        { ja: '駅[えき]から徒歩[とほ]十分[じゅっぷん]以内[いない]', translation: ['dalam jarak 10 menit jalan kaki dari stasiun', 'within a 10-minute walk from the station'] },
      ],
      kanjiLinks: [
        { character: '以', meaning: ['berpatokan', 'by; based on'] },
        { character: '内', meaning: ['di dalam', 'inside; within'] },
      ],
    },
    examples: [
      {
        context: ['Tugas menulis', 'Writing task'],
        ja: '自己紹介[じこしょうかい]の文章[ぶんしょう]は、二百字[にひゃくじ]以内[いない]でまとめることになっています。',
        translation: ['Karangan perkenalan diri harus diringkas dalam batas maksimal dua ratus huruf.', 'The self-introduction essay is to be summarized within 200 characters.'],
      },
      {
        context: ['Kebijakan retur', 'Return policy'],
        ja: '商品[しょうひん]が届[とど]いてから七日[なのか]以内[いない]であれば、交換[こうかん]をお受[う]けします。',
        translation: ['Selama masih dalam tujuh hari sejak barang diterima, kami melayani penukaran.', 'As long as it is within seven days of receiving the item, we accept exchanges.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 以内[いない].', 'Choose the correct reading for 以内[いない].'],
        '以内[いない]',
        [
          ['いない', 'いない'],
          ['いうち', 'いうち'],
          ['いがいに', 'いがいに'],
          ['いだい', 'いだい'],
        ],
        0,
        [
          ['Benar! 以内 dibaca いない.', 'Correct! 以内 is read いない.'],
          ['Memakai on-yomi ない, bukan kun-yomi うち.', 'Uses on-yomi ない, not うち.'],
          ['いがい adalah 以外 (selain/kecuali)—lawan artinya!', 'いがい is 以外 (except/other than)!'],
          ['いだい adalah 偉大 (agung/besar).', 'いだい is 偉大 (great/mighty).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Toko berjanji membalas email pelanggan maksimal dalam waktu 24 jam. Lengkapi kalimatnya.', 'The store promises to reply to customer emails within 24 hours. Complete the sentence.'],
        'いただいたメールには、原則[げんそく]として二十四時間[にじゅうよじかん]（　）にお返事[へんじ]いたします。',
        [
          ['以内[いない]', '以内[いない]'],
          ['以上[いじょう]', '以上[いじょう]'],
          ['以後[いご]', '以後[いご]'],
          ['直後[ちょくご]', '直後[ちょくご]'],
        ],
        0,
        [
          ['Tepat! 二十四時間以内に berarti “dalam batas waktu maksimal 24 jam”.', 'Spot on! 二十四時間以内に means “within 24 hours”.'],
          ['以上 berarti “24 jam atau lebih”.', '以上 means “24 hours or more”.'],
          ['以後 berarti “mulai saat itu ke depan”.', '以後 means “thereafter”.'],
          ['直後 berarti “tepat sesudah”.', '直後 means “immediately after”.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V309',
    meaning: ['atau lebih; minimal (inklusif ≥); sekian (penutup)', 'at least; or more (inclusive ≥); that is all'],
    usage: [
      'PENTING dalam bahasa Jepang: 以上 bersifat INKLUSIF (≥), sehingga 「18歳以上」 berarti usia 18 tahun ke atas (18 ikut termasuk!). Dipakai pula di akhir presentasi sebagai penutup resmi: 「以上で発表を終わります」(Sekian presentasi saya).',
      'IMPORTANT: 以上 is INCLUSIVE (≥), so 「18歳以上」 means 18 and older (18 IS included!). Also used to close speeches: 「以上で終わります」 (That concludes my talk).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '二十歳[はたち]以上[いじょう]', translation: ['usia 20 tahun ke atas (termasuk 20)', 'age 20 and over (20 included)'] },
        { ja: '以上[いじょう]で終[お]わります', translation: ['sekian, terima kasih (penutup presentasi)', 'that concludes my presentation'] },
      ],
      trap: {
        wrong: ['「五人[ごにん]以上[いじょう]」は六人[ろくにん]から（五人[ごにん]は入[はい]らない）', '「五人[ごにん]以上[いじょう]」means 6 or more (excluding 5)'],
        right: ['「五人[ごにん]以上[いじょう]」は五人[ごにん]も含[ふく]む（≧5）', '「五人[ごにん]以上[いじょう]」includes 5 itself (≥5)'],
        note: [
          'Baik 以上[いじょう] (≥) maupun 以下[いか] (≤) SELALU menyertakan angka batasnya. Jika ingin mengecualikan angka batas, gunakan 「〜を超える」 (lebih dari) atau 「未満[みまん]」 (kurang dari).',
          'Both 以上[いじょう] (≥) and 以下[いか] (≤) ALWAYS include the stated number. To exclude the boundary itself, Japanese uses 「〜を超える」 (strictly over) or 「未満[みまん]」 (strictly under).',
        ],
      },
      kanjiLinks: [
        { character: '以', meaning: ['berpatokan', 'from; by'] },
        { character: '上', meaning: ['atas', 'above; up'] },
      ],
    },
    examples: [
      {
        context: ['Syarat pendaftaran', 'Eligibility'],
        ja: 'このワークショップは、中学生[ちゅうがくせい]以上[いじょう]の方[かた]ならどなたでも参加[さんか]できます。',
        translation: ['Siapa saja berusia SMP ke atas (termasuk siswa SMP) boleh mengikuti lokakarya ini.', 'Anyone of junior-high age and up can participate in this workshop.'],
      },
      {
        context: ['Menutup presentasi', 'Closing a presentation'],
        ja: '以上[いじょう]で私[わたし]の発表[はっぴょう]を終[お]わります。ご清聴[せいちょう]ありがとうございました。',
        translation: ['Demikian presentasi saya. Terima kasih banyak atas perhatian Anda.', 'That concludes my presentation. Thank you for listening.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Jika aturan berbunyi「三千円[さんぜんえん]以上[いじょう]で送料[そうりょう]無料[むりょう]」, apakah belanja tepat 3.000 yen mendapat gratis ongkir?', 'If a store says 「三千円[さんぜんえん]以上[いじょう]で送料[そうりょう]無料[むりょう]」, does an order of exactly 3,000 yen get free shipping?'],
        '三千円[さんぜんえん]以上[いじょう]',
        [
          ['Ya, tepat 3.000 yen ikut termasuk (≥ 3.000)', 'Yes, exactly 3,000 yen is included (≥ 3,000)'],
          ['Tidak, harus minimal 3.001 yen', 'No, it must be at least 3,001 yen'],
          ['Hanya berlaku untuk di bawah 3.000 yen', 'Only applies under 3,000 yen'],
          ['Tergantung metode pembayaran saja', 'Depends only on payment method'],
        ],
        0,
        [
          ['Benar! 以上 selalu inklusif (≥), jadi angka 3.000 ikut masuk.', 'Correct! 以上 is always inclusive (≥), so 3,000 is included.'],
          ['Itu untuk 超える (lebih dari), bukan 以上 (≥).', 'That would be 超える (strictly over), not 以上 (≥).'],
          ['Di bawah 3.000 yen adalah 以下 / 未満.', 'Below 3,000 yen is 以下 / 未満.'],
          ['Aturannya jelas berdasarkan nominal 3.000 yen ke atas.', 'The rule clearly depends on the 3,000-yen threshold.'],
        ],
      ),
      bilingualQ(
        ['Anda menutup laporan presentasi di depan kelas dengan kalimat penutup resmi. Lengkapi kalimatnya.', 'You close your class presentation with a formal wrap-up sentence. Complete the sentence.'],
        '（　）でチームＡの報告[ほうこく]を終[お]わります。ご質問[しつもん]はありますか。',
        [
          ['以上[いじょう]', '以上[いじょう]'],
          ['以下[いか]', '以下[いか]'],
          ['以内[いない]', '以内[いない]'],
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
        ],
        0,
        [
          ['Tepat! 以上で〜終わります adalah penutup baku presentasi bahasa Jepang.', 'Spot on! 以上で〜終わります is the standard Japanese closing phrase for presentations.'],
          ['以下 berarti di bawah / berikut ini.', '以下 means below / the following.'],
          ['以内 berarti dalam batas maksimal.', '以内 means within.'],
          ['直前 berarti tepat sebelum.', '直前 means just before.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V310',
    meaning: ['atau kurang; maksimal (inklusif ≤); berikut ini', 'or less; not exceeding (inclusive ≤); the following'],
    usage: [
      'Lawan kata 以上; bersifat INKLUSIF (≤), sehingga 「小学生以下無料」 berarti anak SD dan yang lebih muda (termasuk SD) gratis! Dalam tulisan resmi, 「以下のとおり」 juga berarti “sebagai berikut (di bawah ini)”.',
      'Antonym of 以上; INCLUSIVE (≤), so 「小学生以下無料」 means elementary students and younger (elementary included!) enter free. In written notices, 「以下のとおり」 means “as follows”.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '小学生[しょうがくせい]以下[いか]は無料[むりょう]', translation: ['anak SD ke bawah gratis', 'elementary students and younger are free'] },
        { ja: '以下[いか]のとおり', translation: ['sebagai berikut (tercantum di bawah)', 'as stated below / as follows'] },
      ],
      kanjiLinks: [
        { character: '以', meaning: ['berpatokan', 'from; by'] },
        { character: '下', meaning: ['bawah', 'below; under'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman cuaca', 'Weather report'],
        ja: '明朝[みょうちょう]は気温[きおん]が零度[れいど]以下[いか]まで下[さ]がる予想[よそう]です。',
        translation: ['Besok pagi suhu udara diperkirakan turun sampai nol derajat atau lebih rendah.', 'Tomorrow morning the temperature is expected to drop to zero degrees or below.'],
      },
      {
        context: ['Email informasi', 'Information email'],
        ja: '次[つぎ]のイベントの詳細[しょうさい]は、以下[いか]のページをご確認[かくにん]ください。',
        translation: ['Untuk detail acara berikutnya, silakan periksa halaman berikut di bawah ini.', 'Please check the page below for details about the next event.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 以下[いか].', 'Choose the correct reading for 以下[いか].'],
        '以下[いか]',
        [
          ['いか', 'いか'],
          ['いした', 'いした'],
          ['いが', 'いが'],
          ['いげ', 'いげ'],
        ],
        0,
        [
          ['Benar! 以下 dibaca いか.', 'Correct! 以下 is read いか.'],
          ['Memakai on-yomi か, bukan kun-yomi した.', 'Uses on-yomi か, not した.'],
          ['下 dibaca か tanpa tenten.', '下 is unvoiced か.'],
          ['Bukan いげ.', 'Not いげ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Bagasi kabin pesawat harus memiliki berat 7 kilogram atau kurang. Lengkapi kalimatnya.', 'Carry-on cabin luggage must weigh 7 kilograms or less. Complete the sentence.'],
        '機内[きない]に持[も]ち込[こ]める荷物[にもつ]の重[おも]さは、七キロ（　）と決[き]まっています。',
        [
          ['以下[いか]', '以下[いか]'],
          ['以上[いじょう]', '以上[いじょう]'],
          ['以後[いご]', '以後[いご]'],
          ['直後[ちょくご]', '直後[ちょくご]'],
        ],
        0,
        [
          ['Tepat! 七キロ以下 berarti 7 kilogram atau kurang (≤7 kg).', 'Spot on! 七キロ以下 means 7 kg or less (≤7 kg).'],
          ['以上 berarti 7 kg atau lebih.', '以上 means 7 kg or more.'],
          ['以後 berarti sejak waktu itu ke depan.', '以後 means from then on.'],
          ['直後 berarti tepat sesudah.', '直後 means immediately after.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V311',
    meaning: ['setiap kali; tiap sesi', 'every time; each time'],
    usage: [
      'Menyatakan keteraturan yang selalu terjadi tanpa terkecuali pada setiap kesempatan/pertemuan (毎回参加する = ikut setiap kali, 毎回同じ店 = setiap kali selalu ke toko yang sama).',
      'Expresses something happening consistently on every occasion or session (毎回参加する = attend every time, 毎回同じ席 = the same seat every time).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '毎回[まいかい]参加[さんか]する', translation: ['hadir setiap kali', 'to participate every time'] },
        { ja: '毎回[まいかい]楽[たの]しみにしている', translation: ['selalu menantikannya tiap kali', 'to look forward to it every time'] },
      ],
      kanjiLinks: [
        { character: '毎', meaning: ['setiap', 'every'] },
        { character: '回', meaning: ['kali; putaran', 'time; round'] },
      ],
    },
    examples: [
      {
        context: ['Kelas bahasa Jepang', 'Japanese class'],
        ja: 'このクラスでは毎回[まいかい]授業[じゅぎょう]の最初[さいしょ]に、小[ちい]さな漢字[かんじ]テストがあります。',
        translation: ['Di kelas ini setiap kali di awal pelajaran ada kuis kanji singkat.', 'In this class there is a short kanji quiz at the start of every session.'],
      },
      {
        context: ['Kebiasaan restoran', 'Restaurant habit'],
        ja: 'このカフェに来[く]ると、おいしすぎて毎回[まいかい]同[おな]じチーズケーキを頼[たの]んでしまいます。',
        translation: ['Setiap kali datang ke kafe ini, karena terlalu enak saya selalu memesan cheesecake yang sama.', 'Every time I come to this café, it is so good that I end up ordering the same cheesecake.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 毎回[まいかい].', 'Choose the correct reading for 毎回[まいかい].'],
        '毎回[まいかい]',
        [
          ['まいかい', 'まいかい'],
          ['まいがい', 'まいがい'],
          ['まいまわ', 'まいまわ'],
          ['ばいかい', 'ばいかい'],
        ],
        0,
        [
          ['Benar! 毎回 dibaca まいかい.', 'Correct! 毎回 is read まいかい.'],
          ['回 dibaca かい tanpa tenten.', '回 is unvoiced かい.'],
          ['Memakai on-yomi かい, bukan まわ.', 'Uses on-yomi かい, not まわ.'],
          ['ばいかい adalah 媒介 (perantara/mediasi).', 'ばいかい is 媒介 (mediation/carrier).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda selalu menonton acara memasak mingguan itu di setiap episodenya. Lengkapi kalimatnya.', 'You watch that weekly cooking show every single episode. Complete the sentence.'],
        'あの料理[りょうり]番組[ばんぐみ]が大好[だいす]きで、（　）録画[ろくが]して見[み]ています。',
        [
          ['毎回[まいかい]', '毎回[まいかい]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
          ['先[さき]ほど', '先[さき]ほど'],
          ['当日[とうじつ]', '当日[とうじつ]'],
        ],
        0,
        [
          ['Tepat! 毎回録画して berarti merekam di setiap kali penayangan.', 'Spot on! 毎回録画して means recording it every time.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
          ['先ほど berarti baru saja tadi.', '先ほど means a little while ago.'],
          ['当日 berarti hari-H.', '当日 means the day of the event.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V312',
    meaning: ['berkali-kali; sering kali (agak formal)', 'repeatedly; time and again; frequently'],
    usage: [
      'Versi lebih resmi dan halus dari 何度も atau よく untuk kejadian yang terjadi berulang-ulang (たびたび申し訳ありません = mohon maaf berulang kali merepotkan, たびたび訪れる = sering berkunjung).',
      'A slightly more formal, polished counterpart to 何度も or よく for repeated occurrences (たびたび申し訳ありません = sorry for troubling you again and again).',
    ],
    guide: {
      pos: 'adverb',
      register: 'formal',
      collocations: [
        { ja: 'たびたび申[もう]し訳[わけ]ありません', translation: ['mohon maaf sudah berkali-kali merepotkan', 'I am sorry to trouble you repeatedly'] },
        { ja: 'たびたび訪[おとず]れる', translation: ['sering kali berkunjung', 'to visit time and again'] },
      ],
    },
    examples: [
      {
        context: ['Email bisnis', 'Business email'],
        ja: 'たびたびのご連絡[れんらく]で恐縮[きょうしゅく]ですが、明日[あした]の会議[かいぎ]室[しつ]が変更[へんこう]になりました。',
        translation: ['Mohon maaf menghubungi Anda berulang kali, ruang rapat besok mengalami perubahan.', 'I apologize for emailing you repeatedly, but tomorrow’s meeting room has changed.'],
      },
      {
        context: ['Kabar transportasi', 'Transit note'],
        ja: 'この路線[ろせん]は強風[きょうふう]の影響[えいきょう]でたびたび遅[おく]れることがあります。',
        translation: ['Jalur kereta ini sering kali terlambat akibat pengaruh angin kencang.', 'This rail line frequently experiences delays due to strong winds.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti dari adverbia たびたび?', 'What does the adverb たびたび mean?'],
        'たびたび',
        [
          ['berkali-kali / sering kali', 'repeatedly / time and again'],
          ['hanya sekali seumur hidup', 'only once in a lifetime'],
          ['sedikit demi sedikit', 'little by little'],
          ['dengan tergesa-gesa', 'in a great hurry'],
        ],
        0,
        [
          ['Benar! たびたび (度々) berarti berulang-ulang atau sering kali.', 'Correct! たびたび (度々) means repeatedly or frequently.'],
          ['Bukan sekali saja.', 'Not just once.'],
          ['Sedikit demi sedikit adalah 少しずつ.', 'Little by little is 少しずつ.'],
          ['Tergesa-gesa adalah 急いで / 慌てて.', 'In a hurry is 急いで / 慌てて.'],
        ],
      ),
      bilingualQ(
        ['Anda mengirim email kedua kalinya hari ini kepada klien dan meminta maaf karena berkali-kali menghubungi. Lengkapi kalimatnya.', 'You email a client again the same day and apologize for reaching out repeatedly. Complete the sentence.'],
        '（　）お手数[てすう]をおかけして申[もう]し訳[わけ]ございません。',
        [
          ['たびたび', 'たびたび'],
          ['もうすぐ', 'もうすぐ'],
          ['そろそろ', 'そろそろ'],
          ['ついに', 'ついに'],
        ],
        0,
        [
          ['Tepat! たびたびお手数をおかけして adalah ungkapan sopan bisnis untuk “berkali-kali merepotkan”.', 'Spot on! たびたびお手数をおかけして is polite business Japanese for “troubling you repeatedly”.'],
          ['もうすぐ berarti sebentar lagi.', 'もうすぐ means very soon.'],
          ['そろそろ berarti sudah saatnya.', 'そろそろ means about time to.'],
          ['ついに berarti akhirnya.', 'ついに means finally.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V313',
    meaning: ['tepat sebelum; sesaat menjelang', 'just before; right before'],
    usage: [
      'Menyatakan momen sangat dekat persis sebelum suatu peristiwa dimulai atau terjadi (出発の直前 = tepat sebelum berangkat, 締め切り直前 = mepet menjelang tenggat, 試験直前 = tepat menjelang ujian). Lawan kata langsung dari 直後.',
      'Pinpoints the exact moments immediately prior to an event (出発の直前 = right before departure, 締め切り直前 = right before the deadline). Direct antonym of 直後.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '出発[しゅっぱつ]の直前[ちょくぜん]', translation: ['tepat sebelum berangkat', 'right before departure'] },
        { ja: '締[し]め切[き]り直前[ちょくぜん]', translation: ['tepat menjelang tenggat', 'right before the deadline'] },
      ],
      kanjiLinks: [
        { character: '直', meaning: ['langsung; tepat', 'direct; right'] },
        { character: '前', meaning: ['sebelum', 'before'] },
      ],
    },
    examples: [
      {
        context: ['Sebelum ujian', 'Before an exam'],
        ja: '試験[しけん]の直前[ちょくぜん]まで、ノートを見返[みかえ]して苦手[にがて]な文法[ぶんぽう]を確認[かくにん]しました。',
        translation: ['Sampai tepat sebelum ujian dimulai, saya meninjau catatan untuk mengecek tata bahasa yang sulit.', 'Right up until just before the exam, I reviewed my notes to check tricky grammar points.'],
      },
      {
        context: ['Pembatalan mendadak', 'Last-minute cancellation'],
        ja: '出発[しゅっぱつ]の直前[ちょくぜん]になって急[きゅう]に雨[あめ]が降[ふ]り出[だ]したので、傘[かさ]を取[と]りに戻[もど]りました。',
        translation: ['Tepat sebelum berangkat hujan mendadak turun, jadi saya kembali mengambil payung.', 'Just before leaving, it suddenly started raining, so I went back to grab an umbrella.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 直前[ちょくぜん].', 'Choose the correct reading for 直前[ちょくぜん].'],
        '直前[ちょくぜん]',
        [
          ['ちょくぜん', 'ちょくぜん'],
          ['じきぜん', 'じきぜん'],
          ['ちょくまえ', 'ちょくまえ'],
          ['ちょくせん', 'ちょくせん'],
        ],
        0,
        [
          ['Benar! 直前 dibaca ちょくぜん.', 'Correct! 直前 is read ちょくぜん.'],
          ['直 dibaca ちょく di sini, bukan じき.', '直 is read ちょく here, not じき.'],
          ['Memakai on-yomi ちょくぜん.', 'Uses on-yomi ちょくぜん.'],
          ['ちょくせん adalah 直線 (garis lurus)! Hati-hati tenten pada ぜん.', 'ちょくせん is 直線 (straight line)—watch the voicing on ぜん!'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tepat lima menit sebelum kereta berangkat, Anda baru teringat dompet tertinggal di meja. Lengkapi kalimatnya.', 'Right before the train departs, you suddenly realize you forgot your wallet. Complete the sentence.'],
        '電車[でんしゃ]に乗[の]る（　）に、財布[さいふ]を忘[わす]れたことに気[き]がつきました。',
        [
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
          ['直後[ちょくご]', '直後[ちょくご]'],
          ['後半[こうはん]', '後半[こうはん]'],
          ['以後[いご]', '以後[いご]'],
        ],
        0,
        [
          ['Tepat! 乗る直前に berarti “tepat sebelum naik kereta”.', 'Spot on! 乗る直前に means “right before boarding the train”.'],
          ['直後 berarti tepat sesudah.', '直後 means immediately after.'],
          ['後半 berarti paruh kedua.', '後半 means second half.'],
          ['以後 berarti sejak saat itu ke depan.', '以後 means from then on.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V314',
    meaning: ['tepat sesudah; segera setelah', 'immediately after; right after'],
    usage: [
      'Lawan kata 直前. Menunjukkan momen yang langsung menyusul sesaat setelah suatu peristiwa terjadi (地震の直後 = tepat setelah gempa, 卒業直後 = tepat setelah lulus, 食後すぐ / 食事の直後 = tepat sesudah makan).',
      'Antonym of 直前. Pinpoints the moments immediately following an event (地震の直後 = right after the earthquake, 卒業直後 = right after graduation).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '地震[じしん]の直後[ちょくご]', translation: ['tepat sesudah gempa terjadi', 'immediately after an earthquake'] },
        { ja: '手術[しゅじゅつ]の直後[ちょくご]', translation: ['tepat setelah operasi', 'right after surgery'] },
      ],
      kanjiLinks: [
        { character: '直', meaning: ['langsung; tepat', 'direct; right'] },
        { character: '後', meaning: ['sesudah', 'after'] },
      ],
    },
    examples: [
      {
        context: ['Kesehatan', 'Health advice'],
        ja: '食事[しょくじ]の直後[ちょくご]に激[はげ]しい運動[うんどう]をすると、お腹[なか]が痛[いた]くなりやすいです。',
        translation: ['Jika langsung berolahraga berat tepat sesudah makan, perut mudah menjadi sakit.', 'Doing strenuous exercise right after a meal easily causes a stomachache.'],
      },
      {
        context: ['Pascagempa', 'After an earthquake'],
        ja: '大[おお]きな地震[じしん]の直後[ちょくご]は、電話[でんわ]がつながりにくくなることがあります。',
        translation: ['Tepat setelah gempa besar, sambungan telepon terkadang sulit tersambung.', 'Immediately after a major earthquake, phone lines can become hard to connect.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 直後[ちょくご].', 'Choose the correct reading for 直後[ちょくご].'],
        '直後[ちょくご]',
        [
          ['ちょくご', 'ちょくご'],
          ['ちょくあと', 'ちょくあと'],
          ['ちょくこう', 'ちょくこう'],
          ['じきご', 'じきご'],
        ],
        0,
        [
          ['Benar! 直後 dibaca ちょくご.', 'Correct! 直後 is read ちょくご.'],
          ['Memakai on-yomi ちょくご.', 'Uses on-yomi ちょくご.'],
          ['後 dibaca ご di sini, bukan こう.', '後 is read ご here, not こう.'],
          ['直 dibaca ちょく di sini, bukan じき.', '直 is read ちょく here, not じき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Tepat setelah pintu toko dibuka pada hari obral, pengunjung langsung memadati lantai satu. Lengkapi kalimatnya.', 'Immediately after the doors opened on sale day, shoppers packed the first floor. Complete the sentence.'],
        '開店[かいてん]した（　）から、一階[いっかい]の売[う]り場[ば]は多[おお]くのお客[きゃく]さんでにぎわいました。',
        [
          ['直後[ちょくご]', '直後[ちょくご]'],
          ['直前[ちょくぜん]', '直前[ちょくぜん]'],
          ['締[し]め切[き]り', '締[し]め切[き]り'],
          ['先日[せんじつ]', '先日[せんじつ]'],
        ],
        0,
        [
          ['Tepat! 開店した直後から berarti “sejak tepat sesudah toko dibuka”.', 'Spot on! 開店した直後から means “starting immediately after opening”.'],
          ['直前 berarti tepat sebelum.', '直前 means just before.'],
          ['締め切り berarti tenggat waktu.', '締め切り means deadline.'],
          ['先日 berarti beberapa hari lalu.', '先日 means the other day.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V315',
    meaning: ['hari-H; hari pelaksanaan yang dimaksud', 'the day of the event; that very day'],
    usage: [
      'Menyatakan tepat pada hari berlangsungnya ujian, upacara, konser, atau reservasi (試験当日 = hari-H ujian, 当日券 = tiket yang dijual di hari-H, 当日キャンセル = pembatalan di hari-H).',
      'Refers specifically to the exact day an exam, ceremony, concert, or booking takes place (試験当日 = exam day, 当日券 = same-day ticket, 当日キャンセル = same-day cancellation).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '試験[しけん]当日[とうじつ]', translation: ['hari-H ujian', 'the day of the exam'] },
        { ja: '当日[とうじつ]キャンセル', translation: ['pembatalan di hari-H', 'same-day cancellation'] },
      ],
      kanjiLinks: [
        { character: '当', meaning: ['tepat; yang bersangkutan', 'this; the very'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan ujian', 'Exam preparation'],
        ja: '試験[しけん]当日[とうじつ]に慌[あわ]てないよう、受験票[じゅけんひょう]と筆記用具[ひっきようぐ]は前日[ぜんじつ]の夜[よる]に用意[ようい]しました。',
        translation: ['Agar tidak panik di hari-H ujian, saya menyiapkan kartu ujian dan alat tulis pada malam sebelumnya.', 'So I would not panic on exam day, I packed my exam voucher and stationery the night before.'],
      },
      {
        context: ['Pembelian tiket', 'Ticket purchase'],
        ja: '前売[まえう]り券[けん]は売[う]り切[き]れましたが、会場[かいじょう]で当日[とうじつ]券[けん]が少[すこ]し販売[はんばい]されます。',
        translation: ['Tiket pra-jual sudah habis, tetapi di lokasi akan dijual sedikit tiket hari-H.', 'Advance tickets sold out, though a small number of same-day tickets will be sold at the venue.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 当日[とうじつ].', 'Choose the correct reading for 当日[とうじつ].'],
        '当日[とうじつ]',
        [
          ['とうじつ', 'とうじつ'],
          ['とじつ', 'とじつ'],
          ['とうにち', 'とうにち'],
          ['あてひ', 'あてひ'],
        ],
        0,
        [
          ['Benar! 当日 dibaca とうじつ.', 'Correct! 当日 is read とうじつ.'],
          ['当 memakai vokal panjang とう.', '当 has a long vowel とう.'],
          ['日 dibaca じつ di sini, bukan にち.', '日 is read じつ here, not にち.'],
          ['Memakai on-yomi とうじつ.', 'Uses on-yomi とうじつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Hotel memberlakukan denda penuh apabila tamu membatalkan pesanan tepat pada hari kedatangan. Lengkapi kalimatnya.', 'The hotel charges a full fee for canceling on the day of arrival. Complete the sentence.'],
        'ホテルの予約[よやく]は、（　）のキャンセルだと宿泊[しゅくはく]料[りょう]の全額[ぜんがく]がかかります。',
        [
          ['当日[とうじつ]', '当日[とうじつ]'],
          ['先日[せんじつ]', '先日[せんじつ]'],
          ['前半[ぜんはん]', '前半[ぜんはん]'],
          ['順序[じゅんじょ]', '順序[じゅんじょ]'],
        ],
        0,
        [
          ['Tepat! 当日のキャンセル berarti pembatalan tepat di hari-H.', 'Spot on! 当日のキャンセル means same-day cancellation.'],
          ['先日 berarti beberapa hari yang lalu.', '先日 means the other day.'],
          ['前半 berarti paruh pertama.', '前半 means first half.'],
          ['順序 berarti urutan langkah.', '順序 means sequence.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
