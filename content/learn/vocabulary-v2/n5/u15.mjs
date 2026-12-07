// JLPT N5 Unit 15 — Kegiatan yang sedang berlangsung (Ongoing Activities and Hobbies)
// Single-source bilingual authored module (40 items: V561–V600).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V561',
    meaning: ['hobi; kegemaran', 'hobby; pastime'],
    usage: [
      'Menyebut hobi atau kegemaran waktu luang. Pola memperkenalkan hobi paling umum adalah 私の趣味は 〈kata benda / bentuk kamus + こと〉 です (misalnya 私の趣味は写真を撮ることです).',
      'Refers to a hobby or leisure interest. Standard self-introduction pattern: 私の趣味は 〈noun / dictionary form + こと〉 です (e.g., 私の趣味は写真を撮ることです).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '趣味[しゅみ]は読書[どくしょ]です', translation: ['hobi saya adalah membaca', 'my hobby is reading'] },
        { ja: '同[おな]じ趣味[しゅみ]の友達[ともだち]', translation: ['teman yang sehobi', 'a friend with the same hobby'] },
      ],
      kanjiLinks: [
        { character: '趣', meaning: ['minat; cita rasa', 'taste; interest'] },
        { character: '味', meaning: ['rasa', 'flavor; taste'] },
      ],
    },
    examples: [
      {
        context: ['Perkenalan diri', 'Self-introduction'],
        ja: '私[わたし]の趣味[しゅみ]はギターを弾[ひ]くことです。',
        translation: ['Hobi saya adalah bermain gitar.', 'My hobby is playing the guitar.'],
      },
      {
        context: ['Mengobrol dengan teman baru', 'Chatting with a new friend'],
        ja: '山田[やまだ]さんの趣味[しゅみ]は何[なん]ですか。',
        translation: ['Hobi Yamada-san apa?', 'What is your hobby, Yamada-san?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 趣味[しゅみ].', 'Choose the right meaning for 趣味[しゅみ].'],
        '趣味[しゅみ]',
        [
          ['hobi; kegemaran', 'hobby'],
          ['latihan', 'practice'],
          ['pertandingan', 'match'],
          ['alat musik', 'musical instrument'],
        ],
        0,
        [
          ['Benar! 趣味[しゅみ] berarti hobi atau kegemaran.', 'Correct! 趣味[しゅみ] means hobby.'],
          ['Latihan adalah 練習[れんしゅう].', 'Practice is 練習[れんしゅう].'],
          ['Pertandingan adalah 試合[しあい].', 'Match is 試合[しあい].'],
          ['Alat musik adalah 楽器[がっき].', 'Musical instrument is 楽器[がっき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hobi membuat kue pada akhir pekan berikut.', 'Complete this sentence about baking sweets as a hobby.'],
        '休[やす]みの日[ひ]にお菓子[かし]を作[つく]るのが私[わたし]の（　）です。',
        [
          ['趣味[しゅみ]', '趣味[しゅみ]'],
          ['試合[しあい]', '試合[しあい]'],
          ['植物[しょくぶつ]', '植物[しょくぶつ]'],
          ['今夜[こんや]', '今夜[こんや]'],
        ],
        0,
        [
          ['Tepat! Membuat kue di hari libur adalah 趣味 (hobi).', 'Correct! Baking sweets on days off is a 趣味 (hobby).'],
          ['試合 berarti pertandingan.', '試合 means match.'],
          ['植物 berarti tanaman.', '植物 means plant.'],
          ['今夜 berarti malam ini.', '今夜 means tonight.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V562',
    meaning: ['gambar; lukisan', 'picture; painting; drawing'],
    usage: [
      'Menyebut gambar tangan, ilustrasi, atau lukisan (bukan foto — foto adalah 写真 しゃしん). Sering berpasangan dengan kata kerja 描く (かく, menggambar/melukis) atau 見る (melihat pameran lukisan).',
      'Refers to a drawing, illustration, or painting (not a photograph, which is 写真). Pairs with 描く (to draw/paint) and 美術館で絵を見る (view paintings at a museum).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '絵[え]を描[か]く', translation: ['menggambar / melukis', 'to draw / paint a picture'] },
        { ja: 'きれいな絵[え]', translation: ['lukisan yang indah', 'a beautiful painting'] },
      ],
      kanjiLinks: [{ character: '絵', meaning: ['gambar; lukisan', 'picture; painting'] }],
    },
    examples: [
      {
        context: ['Di museum seni', 'At an art museum'],
        ja: '美術館[びじゅつかん]で有名[ゆうめい]な画家[がか]の絵[え]を見[み]ました。',
        translation: ['Saya melihat lukisan pelukis terkenal di museum seni.', 'I saw paintings by a famous artist at the art museum.'],
      },
      {
        context: ['Bakat teman', 'A friend’s talent'],
        ja: '妹[いもうと]は動物[どうぶつ]の絵[え]がとても上手[じょうず]です。',
        translation: ['Adik perempuan saya sangat pandai menggambar hewan.', 'My younger sister is very good at drawing pictures of animals.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 絵[え].', 'Choose the right meaning for 絵[え].'],
        '絵[え]',
        [
          ['gambar; lukisan', 'picture; painting'],
          ['lagu', 'song'],
          ['novel', 'novel'],
          ['majalah', 'magazine'],
        ],
        0,
        [
          ['Benar! 絵[え] berarti gambar atau lukisan.', 'Correct! 絵[え] means picture or painting.'],
          ['Lagu adalah 歌[うた].', 'Song is 歌[うた].'],
          ['Novel adalah 小説[しょうせつ].', 'Novel is 小説[しょうせつ].'],
          ['Majalah adalah 雑誌[ざっし].', 'Magazine is 雑誌[ざっし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memajang lukisan pemandangan di ruang tamu berikut.', 'Complete this sentence about hanging a landscape painting.'],
        '友達[ともだち]がくれた海[うみ]の（　）を部屋[へや]に飾[かざ]っています。',
        [
          ['絵[え]', '絵[え]'],
          ['歌[うた]', '歌[うた]'],
          ['ダンス', 'ダンス'],
          ['釣[つ]り', '釣[つ]り'],
        ],
        0,
        [
          ['Tepat! 絵 (lukisan) laut dipajang di kamar.', 'Correct! A 絵 (painting) of the sea is displayed in the room.'],
          ['歌 berarti lagu.', '歌 means song.'],
          ['ダンス berarti tarian.', 'ダンス means dance.'],
          ['釣り berarti memancing.', '釣り means fishing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V563',
    meaning: ['menggambar; melukis', 'to draw a picture; to paint'],
    usage: [
      'Frasa kata kerja baku untuk kegiatan menggambar/melukis. Menggunakan kanji 描く (bukan 書く yang dipakai untuk menulis huruf/teks), meskipun keduanya dibaca かく.',
      'Standard verb phrase for drawing or painting. Uses the kanji 描く (for art/pictures) rather than 書く (for writing words/letters), though both are read かく.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '鉛筆[えんぴつ]で絵[え]を描[か]く', translation: ['menggambar dengan pensil', 'to draw with a pencil'] },
        { ja: '絵[え]を描[か]いている', translation: ['sedang menggambar / melukis', 'to be drawing / painting'] },
      ],
      kanjiLinks: [
        { character: '絵', meaning: ['gambar; lukisan', 'picture'] },
        { character: '描', meaning: ['melukis; menggambar', 'draw; depict'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan di taman', 'Activity in the park'],
        ja: '公園[こうえん]のベンチで子[こ]どもが楽[たの]しそうに絵[え]を描[か]いています。',
        translation: ['Di bangku taman seorang anak sedang menggambar dengan gembira.', 'A child is happily drawing a picture on a park bench.'],
      },
      {
        context: ['Waktu luang', 'Free time'],
        ja: '暇[ひま]なときはよくノートに猫[ねこ]の絵[え]を描[か]きます。',
        translation: ['Saat senggang saya sering menggambar kucing di buku catatan.', 'In my free time I often draw pictures of cats in my notebook.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 絵[え]を描[か]く.', 'Choose the right meaning for 絵[え]を描[か]く.'],
        '絵[え]を描[か]く',
        [
          ['menggambar; melukis', 'to draw a picture; to paint'],
          ['mengumpulkan', 'to collect'],
          ['berolahraga', 'to exercise'],
          ['berjalan-jalan', 'to take a walk'],
        ],
        0,
        [
          ['Benar! 絵[え]を描[か]く berarti menggambar atau melukis.', 'Correct! 絵[え]を描[か]く means to draw or paint a picture.'],
          ['Mengumpulkan adalah 集[あつ]める.', 'To collect is 集[あつ]める.'],
          ['Berolahraga adalah 運動[うんどう]する.', 'To exercise is 運動[うんどう]する.'],
          ['Berjalan-jalan adalah 散歩[さんぽ]する.', 'To take a walk is 散歩[さんぽ]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pelajaran seni di sekolah berikut.', 'Complete this sentence about art class at school.'],
        '美術[びじゅつ]の授業[じゅぎょう]で水彩[すいさい]の（　）練習[れんしゅう]をしています。',
        [
          ['絵[え]を描[か]く', '絵[え]を描[か]く'],
          ['散歩[さんぽ]する', '散歩[さんぽ]する'],
          ['運動[うんどう]する', '運動[うんどう]する'],
          ['仕事中[しごとちゅう]', '仕事中[しごとちゅう]'],
        ],
        0,
        [
          ['Tepat! Di kelas seni, siswa berlatih 絵を描く (melukis/menggambar).', 'Correct! In art class, students practice 絵を描く (painting/drawing).'],
          ['散歩する berarti berjalan-jalan.', '散歩する means to take a walk.'],
          ['運動する berarti berolahraga.', '運動する means to exercise.'],
          ['仕事中 berarti sedang bekerja.', '仕事中 means at work.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V564',
    meaning: ['buku foto; koleksi foto', 'photobook; photo collection'],
    usage: [
      'Gabungan 写真 (foto) + 集 (kumpulan/koleksi). Menyebut buku terbitan berisi kumpulan foto pemandangan, hewan, atau artis; berbeda dengan album foto pribadi (アルバム).',
      'Compound of 写真 (photo) + 集 (collection). Refers to a published photobook of scenery, animals, or artists, distinct from a personal family photo album (アルバム).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '写真集[しゃしんしゅう]を買[か]う', translation: ['membeli buku foto', 'to buy a photobook'] },
        { ja: '猫[ねこ]の写真集[しゃしんしゅう]', translation: ['buku koleksi foto kucing', 'a cat photobook'] },
      ],
      kanjiLinks: [
        { character: '写', meaning: ['memotret', 'photograph'] },
        { character: '集', meaning: ['kumpulan; mengumpulkan', 'collect; anthology'] },
      ],
    },
    examples: [
      {
        context: ['Di toko buku', 'At the bookstore'],
        ja: '日本[にほん]の桜[さくら]の写真集[しゃしんしゅう]を買[か]いました。',
        translation: ['Saya membeli buku koleksi foto bunga sakura Jepang.', 'I bought a photobook of Japanese cherry blossoms.'],
      },
      {
        context: ['Mengumpulkan buku', 'Collecting books'],
        ja: '世界中[せかいじゅう]の山[やま]の写真集[しゃしんしゅう]を集[あつ]めています。',
        translation: ['Saya sedang mengumpulkan buku-buku foto gunung dari seluruh dunia.', 'I collect photobooks of mountains from around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 写真集[しゃしんしゅう].', 'Choose the right meaning for 写真集[しゃしんしゅう].'],
        '写真集[しゃしんしゅう]',
        [
          ['buku foto; koleksi foto', 'photobook; photo collection'],
          ['majalah', 'magazine'],
          ['komik', 'manga'],
          ['novel', 'novel'],
        ],
        0,
        [
          ['Benar! 写真集[しゃしんしゅう] berarti buku foto atau koleksi foto.', 'Correct! 写真集[しゃしんしゅう] means photobook.'],
          ['Majalah adalah 雑誌[ざっし].', 'Magazine is 雑誌[ざっし].'],
          ['Komik adalah 漫画[まんが].', 'Manga is 漫画[まんが].'],
          ['Novel adalah 小説[しょうせつ].', 'Novel is 小説[しょうせつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat kumpulan foto pemandangan Kyoto berikut.', 'Complete this sentence about browsing a Kyoto photo collection.'],
        '本屋[ほんや]で京都[きょうと]のお寺[てら]の（　）を見[み]つけました。',
        [
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
          ['ギター', 'ギター'],
          ['ジョギング', 'ジョギング'],
          ['釣[つ]り', '釣[つ]り'],
        ],
        0,
        [
          ['Tepat! Di toko buku bisa ditemukan 写真集 (buku koleksi foto) kuil Kyoto.', 'Correct! At a bookstore you can find a 写真集 (photobook) of Kyoto temples.'],
          ['ギター berarti gitar.', 'ギター means guitar.'],
          ['ジョギング berarti joging.', 'ジョギング means jogging.'],
          ['釣り berarti memancing.', '釣り means fishing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V565',
    meaning: ['majalah', 'magazine'],
    usage: [
      'Menyebut majalah mingguan maupun bulanan (ファッション雑誌 "majalah mode", 音楽雑誌 "majalah musik"). Dihitung dengan kata bantu bilangan 冊 (さつ: 一冊, 二冊).',
      'Refers to weekly or monthly magazines (ファッション雑誌 fashion magazine, 音楽雑誌 music magazine). Counted with 冊 (さつ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '雑誌[ざっし]を読[よ]む', translation: ['membaca majalah', 'to read a magazine'] },
        { ja: '旅行[りょこう]の雑誌[ざっし]', translation: ['majalah wisata', 'travel magazine'] },
      ],
      kanjiLinks: [{ character: '雑', meaning: ['beragam; aneka', 'miscellaneous'] }],
    },
    examples: [
      {
        context: ['Menunggu di kafe', 'Waiting at a café'],
        ja: 'コーヒーを飲[の]みながら、旅行[りょこう]の雑誌[ざっし]を読[よ]んでいます。',
        translation: ['Sambil minum kopi, saya sedang membaca majalah wisata.', 'I am reading a travel magazine while drinking coffee.'],
      },
      {
        context: ['Kebiasaan bulanan', 'Monthly habit'],
        ja: '毎月[まいつき]料理[りょうり]の雑誌[ざっし]を一冊[いっさつ]買[か]います。',
        translation: ['Setiap bulan saya membeli satu buah majalah memasak.', 'Every month I buy one cooking magazine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 雑誌[ざっし].', 'Choose the right meaning for 雑誌[ざっし].'],
        '雑誌[ざっし]',
        [
          ['majalah', 'magazine'],
          ['novel', 'novel'],
          ['anime', 'anime'],
          ['alat musik', 'musical instrument'],
        ],
        0,
        [
          ['Benar! 雑誌[ざっし] berarti majalah.', 'Correct! 雑誌[ざっし] means magazine.'],
          ['Novel adalah 小説[しょうせつ].', 'Novel is 小説[しょうせつ].'],
          ['Anime adalah アニメ.', 'Anime is アニメ.'],
          ['Alat musik adalah 楽器[がっき].', 'Musical instrument is 楽器[がっき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membaca majalah mode di salon berikut.', 'Complete this sentence about reading fashion magazines at a salon.'],
        '美容院[びよういん]で待[ま]っている間[あいだ]、ファッションの（　）を見[み]ていました。',
        [
          ['雑誌[ざっし]', '雑誌[ざっし]'],
          ['ピアノ', 'ピアノ'],
          ['ハイキング', 'ハイキング'],
          ['ペット', 'ペット'],
        ],
        0,
        [
          ['Tepat! Di salon, pelanggan biasa membaca 雑誌 (majalah) mode.', 'Correct! At a salon, people browse fashion 雑誌 (magazines).'],
          ['ピアノ berarti piano.', 'ピアノ means piano.'],
          ['ハイキング berarti haiking.', 'ハイキング means hiking.'],
          ['ペット berarti hewan peliharaan.', 'ペット means pet.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V566',
    meaning: ['novel', 'novel'],
    usage: [
      'Menyebut buku cerita fiksi/novel (seperti 推理小説 "novel detektif", 恋愛小説 "novel romansa"). Penulis novel disebut 小説家 (しょうせつか).',
      'Refers to a work of fiction / novel (推理小説 mystery novel, 恋愛小説 romance novel). A novelist is 小説家 (しょうせつか).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '小説[しょうせつ]を読[よ]む', translation: ['membaca novel', 'to read a novel'] },
        { ja: '日本[にほん]の小説[しょうせつ]', translation: ['novel Jepang', 'Japanese novel'] },
      ],
      kanjiLinks: [
        { character: '小', meaning: ['kecil', 'small'] },
        { character: '説', meaning: ['cerita; penjelasan', 'story; explain'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '通勤[つうきん]の電車[でんしゃ]の中[なか]で、いつも小説[しょうせつ]を読[よ]んでいます。',
        translation: ['Di dalam kereta saat berangkat kerja, saya selalu membaca novel.', 'I always read a novel on my commute train.'],
      },
      {
        context: ['Belajar bahasa Jepang', 'Learning Japanese'],
        ja: 'いつか日本語[にほんご]で長[なが]い小説[しょうせつ]を読[よ]めるようになりたいです。',
        translation: ['Suatu hari nanti saya ingin bisa membaca novel panjang dalam bahasa Jepang.', 'Someday I want to be able to read a long novel in Japanese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 小説[しょうせつ].', 'Choose the right meaning for 小説[しょうせつ].'],
        '小説[しょうせつ]',
        [
          ['novel', 'novel'],
          ['komik', 'manga'],
          ['majalah', 'magazine'],
          ['buku foto', 'photobook'],
        ],
        0,
        [
          ['Benar! 小説[しょうせつ] berarti novel.', 'Correct! 小説[しょうせつ] means novel.'],
          ['Komik adalah 漫画[まんが].', 'Manga is 漫画[まんが].'],
          ['Majalah adalah 雑誌[ざっし].', 'Magazine is 雑誌[ざっし].'],
          ['Buku foto adalah 写真集[しゃしんしゅう].', 'Photobook is 写真集[しゃしんしゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membaca novel misteri sebelum tidur berikut.', 'Complete this sentence about reading a mystery novel before bed.'],
        '最近[さいきん]、寝[ね]る前[まえ]に推理[すいり]（　）を読[よ]むのが楽[たの]しみです。',
        [
          ['小説[しょうせつ]', '小説[しょうせつ]'],
          ['楽器[がっき]', '楽器[がっき]'],
          ['運動[うんどう]', '運動[うんどう]'],
          ['練習[れんしゅう]', '練習[れんしゅう]'],
        ],
        0,
        [
          ['Tepat! 推理小説 berarti novel detektif/misteri.', 'Correct! 推理小説 means mystery novel.'],
          ['楽器 berarti alat musik.', '楽器 means musical instrument.'],
          ['運動 berarti olahraga.', '運動 means exercise.'],
          ['練習 berarti latihan.', '練習 means practice.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V567',
    meaning: ['komik; manga', 'manga; comic book'],
    usage: [
      'Menyebut komik (khususnya komik Jepang). Sering juga ditulis dalam katakana マンガ. Orang yang menggambar komik disebut 漫画家 (まんがか).',
      'Refers to comics/manga. Also frequently written in katakana (マンガ). A manga artist is 漫画家 (まんがか).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '漫画[まんが]を読[よ]む', translation: ['membaca komik / manga', 'to read manga'] },
        { ja: '漫画[まんが]を描[か]く', translation: ['menggambar komik', 'to draw manga'] },
      ],
      kanjiLinks: [{ character: '画', meaning: ['gambar; goresan', 'picture; stroke'] }],
    },
    examples: [
      {
        context: ['Hobi membaca', 'Reading hobby'],
        ja: '日本[にほん]の漫画[まんが]を読[よ]んで日本語[にほんご]に興味[きょうみ]を持[も]ちました。',
        translation: ['Saya mulai tertarik pada bahasa Jepang setelah membaca manga Jepang.', 'I became interested in Japanese from reading Japanese manga.'],
      },
      {
        context: ['Di kamar teman', 'At a friend’s room'],
        ja: '弟[おとうと]の部屋[へや]の本棚[ほんだな]には漫画[まんが]がたくさん並[なら]んでいます。',
        translation: ['Di rak buku kamar adik laki-laki saya berjejer banyak komik.', 'Lots of manga are lined up on the bookshelf in my younger brother’s room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 漫画[まんが].', 'Choose the right meaning for 漫画[まんが].'],
        '漫画[まんが]',
        [
          ['komik; manga', 'manga; comic book'],
          ['anime', 'anime'],
          ['permainan', 'game'],
          ['novel', 'novel'],
        ],
        0,
        [
          ['Benar! 漫画[まんが] berarti komik atau manga.', 'Correct! 漫画[まんが] means manga or comic book.'],
          ['Anime adalah アニメ.', 'Anime is アニメ.'],
          ['Permainan adalah ゲーム.', 'Game is ゲーム.'],
          ['Novel adalah 小説[しょうせつ].', 'Novel is 小説[しょうせつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meminjam komik terbaru dari teman berikut.', 'Complete this sentence about borrowing the latest manga from a friend.'],
        '友達[ともだち]から人気[にんき]の（　）を三冊[さんさつ]借[か]りました。',
        [
          ['漫画[まんが]', '漫画[まんが]'],
          ['ダンス', 'ダンス'],
          ['釣[つ]り', '釣[つ]り'],
          ['ジョギング', 'ジョギング'],
        ],
        0,
        [
          ['Tepat! 漫画 (manga) dihitung dengan 冊 (buku/jilid).', 'Correct! 漫画 (manga) is counted with 冊 (volumes).'],
          ['ダンス berarti tari.', 'ダンス means dance.'],
          ['釣り berarti memancing.', '釣り means fishing.'],
          ['ジョギング berarti joging.', 'ジョギング means jogging.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V568',
    meaning: ['anime; film animasi', 'anime; animation'],
    usage: [
      'Singkatan dari "animation" (アニメーション). Di Jepang, アニメ mencakup semua jenis film/serial animasi, baik buatan Jepang maupun luar negeri. Kata kerja pasangannya adalah アニメを見る.',
      'Short for "animation". In Japan, アニメ refers to all animated series and films, both Japanese and foreign. Pairs with 見る (to watch).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'アニメを見[み]る', translation: ['menonton anime', 'to watch anime'] },
        { ja: 'アニメの歌[うた]', translation: ['lagu tema anime', 'anime song'] },
      ],
    },
    examples: [
      {
        context: ['Belajar mendengar', 'Listening practice'],
        ja: '毎晩[まいばん]日本語[にほんご]のアニメを一話[いちわ]ずつ見[み]ています。',
        translation: ['Setiap malam saya menonton satu episode anime berbahasa Jepang.', 'Every night I watch one episode of Japanese anime.'],
      },
      {
        context: ['Rekomendasi teman', 'Friend’s recommendation'],
        ja: '今[いま]シーズンで一番[いちばん]おもしろいアニメはどれですか。',
        translation: ['Anime mana yang paling seru di musim ini?', 'Which anime is the most interesting this season?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk アニメ.', 'Choose the right meaning for アニメ.'],
        'アニメ',
        [
          ['anime; animasi', 'anime; animation'],
          ['permainan', 'game'],
          ['gitar', 'guitar'],
          ['tari', 'dance'],
        ],
        0,
        [
          ['Benar! アニメ berarti anime atau animasi.', 'Correct! アニメ means anime or animation.'],
          ['Permainan adalah ゲーム.', 'Game is ゲーム.'],
          ['Gitar adalah ギター.', 'Guitar is ギター.'],
          ['Tari adalah ダンス.', 'Dance is ダンス.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menonton film animasi di akhir pekan berikut.', 'Complete this sentence about watching anime on weekends.'],
        '日曜日[にちようび]の午後[ごご]は、部屋[へや]で好[す]きな（　）を見[み]てのんびりします。',
        [
          ['アニメ', 'アニメ'],
          ['ピアノ', 'ピアノ'],
          ['植物[しょくぶつ]', '植物[しょくぶつ]'],
          ['勉強中[べんきょうちゅう]', '勉強中[べんきょうちゅう]'],
        ],
        0,
        [
          ['Tepat! アニメを見る berarti menonton anime.', 'Correct! アニメを見る means to watch anime.'],
          ['ピアノ berarti piano.', 'ピアノ means piano.'],
          ['植物 berarti tanaman.', '植物 means plant.'],
          ['勉強中 berarti sedang belajar.', '勉強中 means currently studying.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V569',
    meaning: ['permainan; gim video', 'game; video game'],
    usage: [
      'Menyebut permainan video (テレビゲーム / スマホゲーム) maupun permainan papan (ボードゲーム). Kata kerja pasangannya adalah ゲームをする (bermain gim), bukan 遊ぶ dengan partikel を.',
      'Refers to video games or board games. Pairs with する (ゲームをする = to play a game), not ゲームを遊ぶ.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ゲームをする', translation: ['bermain gim', 'to play a game'] },
        { ja: 'オンラインゲーム', translation: ['gim daring / online', 'online game'] },
      ],
      trap: {
        wrong: 'ゲームを遊びます',
        right: 'ゲームをします / ゲームで遊[あそ]びます',
        note: [
          '遊ぶ adalah kata kerja intransitif sehingga tidak memakai を untuk ゲーム; gunakan ゲームをする (paling alami) atau ゲームで遊ぶ.',
          '遊ぶ is intransitive and does not take を with ゲーム; use ゲームをする (most natural) or ゲームで遊ぶ.',
        ],
      },
    },
    examples: [
      {
        context: ['Bersantai setelah belajar', 'Relaxing after study'],
        ja: '宿題[しゅくだい]が終[お]わってから、一時間[いちじかん]だけゲームをします。',
        translation: ['Setelah PR selesai, saya bermain gim hanya satu jam.', 'After finishing my homework, I play video games for just one hour.'],
      },
      {
        context: ['Bermain bersama teman', 'Playing with friends'],
        ja: '今夜[こんや]、オンラインで友達[ともだち]とゲームをする予定[よてい]です。',
        translation: ['Malam ini saya berencana bermain gim daring bersama teman.', 'Tonight I plan to play games online with my friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ゲーム.', 'Choose the right meaning for ゲーム.'],
        'ゲーム',
        [
          ['permainan; gim', 'game; video game'],
          ['anime', 'anime'],
          ['piano', 'piano'],
          ['joging', 'jogging'],
        ],
        0,
        [
          ['Benar! ゲーム berarti permainan atau gim.', 'Correct! ゲーム means game or video game.'],
          ['Anime adalah アニメ.', 'Anime is アニメ.'],
          ['Piano adalah ピアノ.', 'Piano is ピアノ.'],
          ['Joging adalah ジョギング.', 'Jogging is ジョギング.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang adik yang sedang asyik bermain gim berikut.', 'Complete this sentence about a younger brother playing a game.'],
        '弟[おとうと]は今[いま]、居間[いま]で新[あたら]しい（　）をしています。',
        [
          ['ゲーム', 'ゲーム'],
          ['雑誌[ざっし]', '雑誌[ざっし]'],
          ['小説[しょうせつ]', '小説[しょうせつ]'],
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
        ],
        0,
        [
          ['Tepat! ゲームをしている berarti sedang bermain gim.', 'Correct! ゲームをしている means playing a game.'],
          ['雑誌 dibaca (読む), bukan する.', '雑誌 is read (読む), not する.'],
          ['小説 dibaca (読む).', '小説 is read (読む).'],
          ['写真集 dilihat (見る).', '写真集 is looked at (見る).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V570',
    meaning: ['gitar', 'guitar'],
    usage: [
      'Alat musik petik. Kata kerja pasangannya WAJIB 弾く (ひく: ギターを弾く), BUKAN 遊ぶ (あそぶ)!',
      'Stringed musical instrument. Always pairs with 弾く (ギターを弾く = to play the guitar), NEVER 遊ぶ!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ギターを弾[ひ]く', translation: ['bermain gitar', 'to play the guitar'] },
        { ja: 'ギターを練習[れんしゅう]する', translation: ['berlatih gitar', 'to practice the guitar'] },
      ],
    },
    examples: [
      {
        context: ['Latihan musik', 'Music practice'],
        ja: '毎日[まいにち]三十分[さんじゅっぷん]、部屋[へや]でギターを練習[れんしゅう]しています。',
        translation: ['Setiap hari saya berlatih gitar selama tiga puluh menit di kamar.', 'Every day I practice the guitar in my room for thirty minutes.'],
      },
      {
        context: ['Pesta teman', 'Friends’ gathering'],
        ja: 'ケンさんはギターを弾[ひ]きながら歌[うた]うことができます。',
        translation: ['Ken bisa bernyanyi sambil bermain gitar.', 'Ken can sing while playing the guitar.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ギター.', 'Choose the right meaning for ギター.'],
        'ギター',
        [
          ['gitar', 'guitar'],
          ['piano', 'piano'],
          ['tari', 'dance'],
          ['hewan peliharaan', 'pet'],
        ],
        0,
        [
          ['Benar! ギター berarti gitar.', 'Correct! ギター means guitar.'],
          ['Piano adalah ピアノ.', 'Piano is ピアノ.'],
          ['Tari adalah ダンス.', 'Dance is ダンス.'],
          ['Hewan peliharaan adalah ペット.', 'Pet is ペット.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memulai hobi baru bermain gitar berikut.', 'Complete this sentence about picking up the guitar recently.'],
        '最近[さいきん]、中古[ちゅうこ]の（　）を買[か]って弾[ひ]き始[はじ]めました。',
        [
          ['ギター', 'ギター'],
          ['ハイキング', 'ハイキング'],
          ['釣[つ]り', '釣[つ]り'],
          ['ジョギング', 'ジョギング'],
        ],
        0,
        [
          ['Tepat! 弾く (memetik/memainkan) berpasangan dengan ギター.', 'Correct! 弾く (to play) pairs with ギター (guitar).'],
          ['ハイキング berarti haiking.', 'ハイキング means hiking.'],
          ['釣り berarti memancing.', '釣り means fishing.'],
          ['ジョギング berarti joging.', 'ジョギング means jogging.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V571',
    meaning: ['piano', 'piano'],
    usage: [
      'Alat musik bertuts. Sama seperti gitar, kata kerja pasangannya adalah 弾く (ひく: ピアノを弾く = bermain piano).',
      'Keyboard instrument. Like guitar, it takes the verb 弾く (ピアノを弾く = to play the piano).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ピアノを弾[ひ]く', translation: ['bermain piano', 'to play the piano'] },
        { ja: 'ピアノを習[なら]う', translation: ['kursus / belajar piano', 'to take piano lessons'] },
      ],
    },
    examples: [
      {
        context: ['Masa kecil', 'Childhood lessons'],
        ja: '小学生[しょうがくせい]のころからずっとピアノを習[なら]っています。',
        translation: ['Sejak SD saya terus belajar piano.', 'I have been taking piano lessons ever since elementary school.'],
      },
      {
        context: ['Di ruang musik', 'In the music room'],
        ja: '音楽室[おんがくしつ]からきれいなピアノの音[おと]が聞[き]こえます。',
        translation: ['Dari ruang musik terdengar suara piano yang indah.', 'A lovely piano sound can be heard from the music room.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ピアノ.', 'Choose the right meaning for ピアノ.'],
        'ピアノ',
        [
          ['piano', 'piano'],
          ['gitar', 'guitar'],
          ['lagu', 'song'],
          ['pertandingan', 'match'],
        ],
        0,
        [
          ['Benar! ピアノ berarti piano.', 'Correct! ピアノ means piano.'],
          ['Gitar adalah ギター.', 'Guitar is ギター.'],
          ['Lagu adalah 歌[うた].', 'Song is 歌[うた].'],
          ['Pertandingan adalah 試合[しあい].', 'Match is 試合[しあい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berlatih untuk resital piano berikut.', 'Complete this sentence about practicing for a piano recital.'],
        '来月[らいげつ]の発表会[はっぴょうかい]のために、毎日[まいにち]（　）を弾[ひ]いています。',
        [
          ['ピアノ', 'ピアノ'],
          ['漫画[まんが]', '漫画[まんが]'],
          ['植物[しょくぶつ]', '植物[しょくぶつ]'],
          ['試合[しあい]', '試合[しあい]'],
        ],
        0,
        [
          ['Tepat! ピアノを弾く berarti bermain piano.', 'Correct! ピアノを弾く means to play the piano.'],
          ['漫画 berarti komik.', '漫画 means manga.'],
          ['植物 berarti tanaman.', '植物 means plant.'],
          ['試合 berarti pertandingan.', '試合 means match.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V572',
    meaning: ['alat musik', 'musical instrument'],
    usage: [
      'Gabungan 楽 (musik) + 器 (alat/perangkat). Mencakup semua jenis alat musik (gitar, piano, drum, seruling, dll.). Perhatikan sokuon っ pada bacaannya: がっき.',
      'Compound of 楽 (music) + 器 (instrument/tool). Covers all musical instruments. Note the double consonant in its reading: がっき.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '楽器[がっき]を演奏[えんそう]する', translation: ['memainkan alat musik', 'to play a musical instrument'] },
        { ja: '楽器[がっき]屋[や]', translation: ['toko alat musik', 'music / instrument shop'] },
      ],
      kanjiLinks: [
        { character: '楽', meaning: ['musik; menyenangkan', 'music; fun'] },
        { character: '器', meaning: ['alat; wadah', 'instrument; vessel'] },
      ],
    },
    examples: [
      {
        context: ['Bertanya tentang bakat', 'Asking about skills'],
        ja: '何[なに]か楽器[がっき]ができますか。',
        translation: ['Apakah Anda bisa memainkan alat musik tertentu?', 'Can you play any musical instrument?'],
      },
      {
        context: ['Klub musik sekolah', 'School music club'],
        ja: '吹奏楽部[すいそうがくぶ]でいろいろな楽器[がっき]を練習[れんしゅう]しています。',
        translation: ['Di klub orkestra tiup saya berlatih berbagai alat musik.', 'In the wind band club we practice various musical instruments.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 楽器[がっき].', 'Choose the right meaning for 楽器[がっき].'],
        '楽器[がっき]',
        [
          ['alat musik', 'musical instrument'],
          ['tanaman', 'plant'],
          ['olahraga', 'exercise'],
          ['hobi', 'hobby'],
        ],
        0,
        [
          ['Benar! 楽器[がっき] berarti alat musik.', 'Correct! 楽器[がっき] means musical instrument.'],
          ['Tanaman adalah 植物[しょくぶつ].', 'Plant is 植物[しょくぶつ].'],
          ['Olahraga adalah 運動[うんどう].', 'Exercise is 運動[うんどう].'],
          ['Hobi adalah 趣味[しゅみ].', 'Hobby is 趣味[しゅみ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang alat musik tradisional Jepang berikut.', 'Complete this sentence about a traditional Japanese instrument.'],
        '三味線[しゃみせん]は日本[にほん]の伝統的[でんとうてき]な（　）です。',
        [
          ['楽器[がっき]', '楽器[がっき]'],
          ['小説[しょうせつ]', '小説[しょうせつ]'],
          ['雑誌[ざっし]', '雑誌[ざっし]'],
          ['運動[うんどう]', '運動[うんどう]'],
        ],
        0,
        [
          ['Tepat! Shamisen adalah 楽器 (alat musik) tradisional Jepang.', 'Correct! The shamisen is a traditional Japanese 楽器 (musical instrument).'],
          ['小説 berarti novel.', '小説 means novel.'],
          ['雑誌 berarti majalah.', '雑誌 means magazine.'],
          ['運動 berarti olahraga.', '運動 means exercise.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V573',
    meaning: ['lagu; nyanyian', 'song'],
    usage: [
      'Menyebut lagu yang dinyanyikan dengan vokal. Pasangan kata kerjanya adalah 歌を歌う (うたをうたう = menyanyikan lagu) atau 歌を聞く (mendengarkan lagu). Untuk musik instrumental secara umum, pakai 曲 (きょく).',
      'Refers to a vocal song. Pairs with 歌う (歌を歌う = sing a song) or 聞く (listen to a song). For instrumental pieces or tracks in general, 曲 (きょく) is used.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '歌[うた]を歌[うた]う', translation: ['menyanyikan lagu', 'to sing a song'] },
        { ja: '好[す]きな歌[うた]', translation: ['lagu favorit', 'favorite song'] },
      ],
      kanjiLinks: [{ character: '歌', meaning: ['lagu; bernyanyi', 'song; sing'] }],
    },
    examples: [
      {
        context: ['Di karaoke', 'At karaoke'],
        ja: 'カラオケで日本[にほん]の流行[はや]りの歌[うた]をたくさん歌[うた]いました。',
        translation: ['Di karaoke saya menyanyikan banyak lagu Jepang yang sedang tren.', 'At karaoke I sang lots of popular Japanese songs.'],
      },
      {
        context: ['Belajar kosakata', 'Learning vocabulary'],
        ja: '日本[にほん]の歌[うた]を聞[き]きながら言葉[ことば]を覚[おぼ]えています。',
        translation: ['Saya menghafal kosakata sambil mendengarkan lagu-lagu Jepang.', 'I memorize words while listening to Japanese songs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 歌[うた].', 'Choose the right meaning for 歌[うた].'],
        '歌[うた]',
        [
          ['lagu; nyanyian', 'song'],
          ['gambar', 'picture'],
          ['tari', 'dance'],
          ['pertandingan', 'match'],
        ],
        0,
        [
          ['Benar! 歌[うた] berarti lagu atau nyanyian.', 'Correct! 歌[うた] means song.'],
          ['Gambar adalah 絵[え].', 'Picture is 絵[え].'],
          ['Tari adalah ダンス.', 'Dance is ダンス.'],
          ['Pertandingan adalah 試合[しあい].', 'Match is 試合[しあい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bernyanyi bersama di acara perpisahan berikut.', 'Complete this sentence about singing a song together.'],
        '最後[さいご]にみんなで思[おも]い出[で]の（　）を歌[うた]いました。',
        [
          ['歌[うた]', '歌[うた]'],
          ['絵[え]', '絵[え]'],
          ['ペット', 'ペット'],
          ['植物[しょくぶつ]', '植物[しょくぶつ]'],
        ],
        0,
        [
          ['Tepat! 歌を歌う berarti menyanyikan lagu.', 'Correct! 歌を歌う means to sing a song.'],
          ['絵 berarti gambar.', '絵 means picture.'],
          ['ペット berarti hewan peliharaan.', 'ペット means pet.'],
          ['植物 berarti tanaman.', '植物 means plant.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V574',
    meaning: ['tari; dansa', 'dance; dancing'],
    usage: [
      'Menyebut tari modern, hip-hop, dansa berpasangan, atau kelas tari. Kata kerja pasangannya adalah ダンスをする atau ダンスを踊る (おどる).',
      'Refers to modern dance, hip-hop, ballroom dancing, or dance classes. Pairs with ダンスをする or ダンスを踊る (to dance).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ダンスを練習[れんしゅう]する', translation: ['berlatih menari', 'to practice dancing'] },
        { ja: 'ダンスが上手[じょうず]', translation: ['pandai menari', 'good at dancing'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan klub kampus', 'University club'],
        ja: '毎週[まいしゅう]水曜日[すいようび]にサークルでダンスを練習[れんしゅう]しています。',
        translation: ['Setiap hari Rabu saya berlatih tari di klub kampus.', 'Every Wednesday I practice dancing at my university club.'],
      },
      {
        context: ['Festival sekolah', 'School festival'],
        ja: '文化祭[ぶんかさい]のステージでみんなとダンスを踊[おど]りました。',
        translation: ['Saya menari bersama teman-teman di panggung festival budaya.', 'I danced with everyone on stage at the cultural festival.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ダンス.', 'Choose the right meaning for ダンス.'],
        'ダンス',
        [
          ['tari; dansa', 'dance'],
          ['joging', 'jogging'],
          ['memancing', 'fishing'],
          ['gitar', 'guitar'],
        ],
        0,
        [
          ['Benar! ダンス berarti tari atau dansa.', 'Correct! ダンス means dance.'],
          ['Joging adalah ジョギング.', 'Jogging is ジョギング.'],
          ['Memancing adalah 釣[つ]り.', 'Fishing is 釣[つ]り.'],
          ['Gitar adalah ギター.', 'Guitar is ギター.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengikuti kursus menari berikut.', 'Complete this sentence about taking dance lessons.'],
        '音楽[おんがく]に合[あ]わせて体[からだ]を動[うご]かすのが好[す]きで、（　）を習[なら]っています。',
        [
          ['ダンス', 'ダンス'],
          ['小説[しょうせつ]', '小説[しょうせつ]'],
          ['写真集[しゃしんしゅう]', '写真集[しゃしんしゅう]'],
          ['釣[つ]り', '釣[つ]り'],
        ],
        0,
        [
          ['Tepat! Menggerakkan tubuh mengikuti musik adalah ダンス (tari).', 'Correct! Moving your body to music is ダンス (dance).'],
          ['小説 berarti novel.', '小説 means novel.'],
          ['写真集 berarti buku foto.', '写真集 means photobook.'],
          ['釣り berarti memancing.', '釣り means fishing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V575',
    meaning: ['latihan', 'practice; training'],
    usage: [
      'Menyebut latihan berulang untuk mengasah keterampilan (bahasa, musik, olahraga, menulis kanji). Bisa dipakai sebagai kata benda (会話の練習) maupun kata kerja (練習する).',
      'Refers to repeated practice to improve a skill (language, music, sports, writing kanji). Used as a noun (会話の練習) or suru-verb (練習する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '会話[かいわ]の練習[れんしゅう]', translation: ['latihan percakapan', 'conversation practice'] },
        { ja: 'サッカーの練習[れんしゅう]', translation: ['latihan sepak bola', 'soccer practice'] },
      ],
      kanjiLinks: [
        { character: '練', meaning: ['melatih; mengasah', 'practice; drill'] },
        { character: '習', meaning: ['belajar', 'learn'] },
      ],
    },
    examples: [
      {
        context: ['Klub olahraga', 'Sports club'],
        ja: '今週[こんしゅう]の試合[しあい]に勝[か]つために、毎日[まいにち]練習[れんしゅう]があります。',
        translation: ['Untuk menang di pertandingan minggu ini, setiap hari ada latihan.', 'To win this week’s match, we have practice every day.'],
      },
      {
        context: ['Belajar bahasa', 'Language study'],
        ja: '日本語[にほんご]の発音[はつおん]の練習[れんしゅう]を続[つづ]けています。',
        translation: ['Saya terus melakukan latihan pelafalan bahasa Jepang.', 'I keep doing Japanese pronunciation practice.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 練習[れんしゅう].', 'Choose the right meaning for 練習[れんしゅう].'],
        '練習[れんしゅう]',
        [
          ['latihan', 'practice'],
          ['pertandingan', 'match'],
          ['hobi', 'hobby'],
          ['olahraga', 'exercise'],
        ],
        0,
        [
          ['Benar! 練習[れんしゅう] berarti latihan.', 'Correct! 練習[れんしゅう] means practice.'],
          ['Pertandingan adalah 試合[しあい].', 'Match is 試合[しあい].'],
          ['Hobi adalah 趣味[しゅみ].', 'Hobby is 趣味[しゅみ].'],
          ['Olahraga adalah 運動[うんどう].', 'Exercise is 運動[うんどう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang latihan kanji setiap pagi berikut.', 'Complete this sentence about daily kanji writing practice.'],
        'テストの前[まえ]に、ノートに書[か]いて漢字[かんじ]の（　）をしました。',
        [
          ['練習[れんしゅう]', '練習[れんしゅう]'],
          ['試合[しあい]', '試合[しあい]'],
          ['ペット', 'ペット'],
          ['アニメ', 'アニメ'],
        ],
        0,
        [
          ['Tepat! 漢字の練習をしました berarti melakukan latihan kanji.', 'Correct! 漢字の練習をしました means practiced kanji.'],
          ['試合 berarti pertandingan.', '試合 means match.'],
          ['ペット berarti hewan peliharaan.', 'ペット means pet.'],
          ['アニメ berarti anime.', 'アニメ means anime.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V576',
    meaning: ['pertandingan; laga', 'match; game; bout'],
    usage: [
      'Menyebut pertandingan olahraga resmi atau persahabatan (サッカーの試合, テニスの試合). Kata kerja pasangannya adalah 試合に出る (ikut bertanding) dan 試合を見る (menonton pertandingan).',
      'Refers to a sports match, game, or bout (サッカーの試合, テニスの試合). Pairs with 試合に出る (play in a match) and 試合を見る (watch a game).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'サッカーの試合[しあい]', translation: ['pertandingan sepak bola', 'soccer match'] },
        { ja: '試合[しあい]に勝[か]つ', translation: ['memenangkan pertandingan', 'to win a match'] },
      ],
      kanjiLinks: [
        { character: '試', meaning: ['mencoba; menguji', 'try; test'] },
        { character: '合', meaning: ['bertemu; cocok', 'meet; match'] },
      ],
    },
    examples: [
      {
        context: ['Menonton olahraga', 'Watching sports'],
        ja: '今夜[こんや]、テレビで野球[やきゅう]の試合[しあい]を見[み]ます。',
        translation: ['Malam ini saya akan menonton pertandingan bisbol di TV.', 'Tonight I am watching a baseball game on TV.'],
      },
      {
        context: ['Ikut turnamen', 'Joining a tournament'],
        ja: '来週[らいしゅう]の日曜日[にちようび]、初[はじ]めてテニスの試合[しあい]に出[で]ます。',
        translation: ['Hari Minggu depan, saya pertama kalinya ikut pertandingan tenis.', 'Next Sunday I will play in a tennis match for the first time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 試合[しあい].', 'Choose the right meaning for 試合[しあい].'],
        '試合[しあい]',
        [
          ['pertandingan; laga', 'match; game'],
          ['latihan', 'practice'],
          ['alat musik', 'musical instrument'],
          ['komik', 'manga'],
        ],
        0,
        [
          ['Benar! 試合[しあい] berarti pertandingan atau laga.', 'Correct! 試合[しあい] means match or game.'],
          ['Latihan adalah 練習[れんしゅう].', 'Practice is 練習[れんしゅう].'],
          ['Alat musik adalah 楽器[がっき].', 'Musical instrument is 楽器[がっき].'],
          ['Komik adalah 漫画[まんが].', 'Manga is 漫画[まんが].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bersorak mendukung tim di stadion berikut.', 'Complete this sentence about cheering at a stadium game.'],
        'スタジアムでバスケットボールの（　）を応援[おうえん]しました。',
        [
          ['試合[しあい]', '試合[しあい]'],
          ['趣味[しゅみ]', '趣味[しゅみ]'],
          ['植物[しょくぶつ]', '植物[しょくぶつ]'],
          ['雑誌[ざっし]', '雑誌[ざっし]'],
        ],
        0,
        [
          ['Tepat! Di stadion kita mendukung 試合 (pertandingan) basket.', 'Correct! At a stadium you cheer on a basketball 試合 (game).'],
          ['趣味 berarti hobi.', '趣味 means hobby.'],
          ['植物 berarti tanaman.', '植物 means plant.'],
          ['雑誌 berarti majalah.', '雑誌 means magazine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V577',
    meaning: ['olahraga; gerak badan', 'exercise; physical activity'],
    usage: [
      'Menyebut aktivitas menggerakkan tubuh demi kesehatan (berjalan, senam, lari, berenang). Lebih luas dari スポーツ yang biasanya merujuk pada cabang olahraga kompetitif.',
      'Refers to physical exercise for health and fitness. Broader than スポーツ, which usually implies organized or competitive sports.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '運動[うんどう]不足[ぶそく]', translation: ['kurang olahraga', 'lack of exercise'] },
        { ja: '軽[かる]い運動[うんどう]', translation: ['olahraga ringan', 'light exercise'] },
      ],
      nuance: [
        {
          compareTerm: 'スポーツ',
          compareReading: 'スポーツ',
          diff: [
            '運動 menekankan aktivitas gerak badan untuk kesehatan (jalan kaki, senam, lari); スポーツ merujuk pada cabang olahraga beraturan/kompetitif (sepak bola, tenis, basket).',
            '運動 emphasizes physical exercise for health (walking, stretching, working out); スポーツ refers to organized or competitive sports (soccer, tennis, basketball).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '運', meaning: ['membawa; nasib', 'carry; luck'] },
        { character: '動', meaning: ['bergerak', 'move'] },
      ],
    },
    examples: [
      {
        context: ['Menjaga kesehatan', 'Staying healthy'],
        ja: '最近[さいきん]、運動[うんどう]不足[ぶそく]なので、毎日[まいにち]三十分[さんじゅっぷん]歩[ある]いています。',
        translation: ['Belakangan ini saya kurang olahraga, jadi setiap hari saya berjalan kaki 30 menit.', 'Lately I have been lacking exercise, so I walk for thirty minutes every day.'],
      },
      {
        context: ['Saran dokter', 'Doctor’s advice'],
        ja: '食[た]べたすぐあとの激[はげ]しい運動[うんどう]は体[からだ]によくありません。',
        translation: ['Olahraga berat tepat setelah makan tidak baik bagi tubuh.', 'Strenuous exercise right after eating is not good for your body.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 運動[うんどう].', 'Choose the right meaning for 運動[うんどう].'],
        '運動[うんどう]',
        [
          ['olahraga; gerak badan', 'exercise; physical activity'],
          ['pertandingan', 'match'],
          ['latihan', 'practice'],
          ['memancing', 'fishing'],
        ],
        0,
        [
          ['Benar! 運動[うんどう] berarti olahraga atau gerak badan.', 'Correct! 運動[うんどう] means exercise.'],
          ['Pertandingan adalah 試合[しあい].', 'Match is 試合[しあい].'],
          ['Latihan adalah 練習[れんしゅう].', 'Practice is 練習[れんしゅう].'],
          ['Memancing adalah 釣[つ]り.', 'Fishing is 釣[つ]り.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melakukan peregangan ringan di pagi hari berikut.', 'Complete this sentence about light morning exercise.'],
        '健康[けんこう]のために、毎朝[まいあさ]公園[こうえん]で軽[かる]い（　）をしています。',
        [
          ['運動[うんどう]', '運動[うんどう]'],
          ['小説[しょうせつ]', '小説[しょうせつ]'],
          ['楽器[がっき]', '楽器[がっき]'],
          ['仕事中[しごとちゅう]', '仕事中[しごとちゅう]'],
        ],
        0,
        [
          ['Tepat! 軽い運動 berarti olahraga ringan.', 'Correct! 軽い運動 means light exercise.'],
          ['小説 berarti novel.', '小説 means novel.'],
          ['楽器 berarti alat musik.', '楽器 means musical instrument.'],
          ['仕事中 berarti sedang bekerja.', '仕事中 means at work.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V578',
    meaning: ['joging; lari santai', 'jogging'],
    usage: [
      'Serapan dari bahasa Inggris "jogging". Berpasangan dengan する (ジョギングをする = berjoging). Menekankan lari dengan kecepatan santai untuk kebugaran.',
      'Loanword from English "jogging". Pairs with する (ジョギングをする). Emphasizes running at a relaxed pace for fitness.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '公園[こうえん]でジョギングをする', translation: ['joging di taman', 'to jog in the park'] },
        { ja: '朝[あさ]のジョギング', translation: ['joging pagi', 'morning jog'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas pagi', 'Morning routine'],
        ja: '毎朝[まいあさ]川[かわ]のそばをジョギングしています。',
        translation: ['Setiap pagi saya joging di tepi sungai.', 'Every morning I jog along the river.'],
      },
      {
        context: ['Membeli sepatu', 'Buying sneakers'],
        ja: 'ジョギングのために軽[かる]いスニーカーを買[か]いました。',
        translation: ['Saya membeli sepatu kets ringan untuk joging.', 'I bought lightweight sneakers for jogging.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ジョギング.', 'Choose the right meaning for ジョギング.'],
        'ジョギング',
        [
          ['joging; lari santai', 'jogging'],
          ['haiking', 'hiking'],
          ['tari', 'dance'],
          ['memancing', 'fishing'],
        ],
        0,
        [
          ['Benar! ジョギング berarti joging atau lari santai.', 'Correct! ジョギング means jogging.'],
          ['Haiking adalah ハイキング.', 'Hiking is ハイキング.'],
          ['Tari adalah ダンス.', 'Dance is ダンス.'],
          ['Memancing adalah 釣[つ]り.', 'Fishing is 釣[つ]り.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang lari santai sebelum berangkat kantor berikut.', 'Complete this sentence about jogging before work.'],
        '仕事[しごと]の前[まえ]に三十分[さんじゅっぷん]ほど（　）をすると目[め]が覚[さ]めます。',
        [
          ['ジョギング', 'ジョギング'],
          ['アニメ', 'アニメ'],
          ['ピアノ', 'ピアノ'],
          ['漫画[まんが]', '漫画[まんが]'],
        ],
        0,
        [
          ['Tepat! ジョギングをする berarti berlari santai/joging.', 'Correct! ジョギングをする means to go jogging.'],
          ['アニメ berarti anime.', 'アニメ means anime.'],
          ['ピアノ berarti piano.', 'ピアノ means piano.'],
          ['漫画 berarti komik.', '漫画 means manga.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V579',
    meaning: ['haiking; jalan lintas alam', 'hiking'],
    usage: [
      'Menyebut kegiatan berjalan kaki menikmati alam di bukit, hutan, atau jalur gunung yang relatif ringan (untuk pendakian gunung tinggi yang berat, dipakai 登山 とざん).',
      'Refers to leisurely hiking along nature trails, hills, or low mountains (serious mountaineering uses 登山 とざん).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ハイキングに行[い]く', translation: ['pergi haiking', 'to go hiking'] },
        { ja: '山[やま]のハイキング', translation: ['haiking di gunung', 'mountain hiking'] },
      ],
    },
    examples: [
      {
        context: ['Liburan musim gugur', 'Autumn outing'],
        ja: '今度[こんど]の日曜日[にちようび]、友達[ともだち]と高尾山[たかおさん]へハイキングに行[い]きます。',
        translation: ['Hari Minggu ini saya akan pergi haiking ke Gunung Takao bersama teman.', 'This Sunday I am going hiking on Mt. Takao with friends.'],
      },
      {
        context: ['Membawa bekal', 'Packing lunch'],
        ja: 'ハイキングの途中[とちゅう]でおにぎりを食[た]べました。',
        translation: ['Di tengah perjalanan haiking kami makan onigiri.', 'Halfway through the hike, we ate rice balls.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ハイキング.', 'Choose the right meaning for ハイキング.'],
        'ハイキング',
        [
          ['haiking; jalan lintas alam', 'hiking'],
          ['joging', 'jogging'],
          ['memancing', 'fishing'],
          ['permainan', 'game'],
        ],
        0,
        [
          ['Benar! ハイキング berarti haiking atau jalan lintas alam.', 'Correct! ハイキング means hiking.'],
          ['Joging adalah ジョギング.', 'Jogging is ジョギング.'],
          ['Memancing adalah 釣[つ]り.', 'Fishing is 釣[つ]り.'],
          ['Permainan adalah ゲーム.', 'Game is ゲーム.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memakai sepatu khusus untuk mendaki bukit berikut.', 'Complete this sentence about wearing sturdy shoes for a hike.'],
        '紅葉[こうよう]を見[み]に、歩[ある]きやすい靴[くつ]をはいて（　）に出[で]かけました。',
        [
          ['ハイキング', 'ハイキング'],
          ['ゲーム', 'ゲーム'],
          ['ギター', 'ギター'],
          ['雑誌[ざっし]', '雑誌[ざっし]'],
        ],
        0,
        [
          ['Tepat! Pergi ke alam melihat daun musim gugur disebut ハイキング (haiking).', 'Correct! Going out into nature to see autumn leaves is ハイキング (hiking).'],
          ['ゲーム berarti gim.', 'ゲーム means game.'],
          ['ギター berarti gitar.', 'ギター means guitar.'],
          ['雑誌 berarti majalah.', '雑誌 means magazine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V580',
    meaning: ['memancing', 'fishing'],
    usage: [
      'Bentuk kata benda dari kata kerja 釣る (つる, memancing). Berpasangan dengan 釣りをする (memancing) atau 釣りに行く (pergi memancing).',
      'Noun form of the verb 釣る (to fish). Commonly used in 釣りをする (to fish) and 釣りに行く (to go fishing).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '釣[つ]りに行[い]く', translation: ['pergi memancing', 'to go fishing'] },
        { ja: '海[うみ]で釣[つ]りをする', translation: ['memancing di laut', 'to fish in the sea'] },
      ],
      kanjiLinks: [{ character: '釣', meaning: ['memancing', 'fish; angle'] }],
    },
    examples: [
      {
        context: ['Hobi ayah', 'Dad’s hobby'],
        ja: '父[ちち]は毎週[まいしゅう]土曜日[どようび]の朝[あさ]早[はや]く川[かわ]へ釣[つ]りに行[い]きます。',
        translation: ['Ayah setiap Sabtu pagi-pagi sekali pergi memancing ke sungai.', 'My father goes fishing at the river early every Saturday morning.'],
      },
      {
        context: ['Di pinggir danau', 'By the lake'],
        ja: '静[しず]かな湖[みずうみ]でのんびり釣[つ]りをしました。',
        translation: ['Saya memancing dengan santai di danau yang tenang.', 'I went fishing peacefully by a quiet lake.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 釣[つ]り.', 'Choose the right meaning for 釣[つ]り.'],
        '釣[つ]り',
        [
          ['memancing', 'fishing'],
          ['haiking', 'hiking'],
          ['latihan', 'practice'],
          ['tanaman', 'plant'],
        ],
        0,
        [
          ['Benar! 釣[つ]り berarti memancing.', 'Correct! 釣[つ]り means fishing.'],
          ['Haiking adalah ハイキング.', 'Hiking is ハイキング.'],
          ['Latihan adalah 練習[れんしゅう].', 'Practice is 練習[れんしゅう].'],
          ['Tanaman adalah 植物[しょくぶつ].', 'Plant is 植物[しょくぶつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memancing ikan di dermaga laut berikut.', 'Complete this sentence about fishing for fish at the sea.'],
        '夏休[なつやす]みに祖父[そふ]と海[うみ]で（　）をして、大[おお]きい魚[さかな]が三匹[さんびき]釣[つ]れました。',
        [
          ['釣[つ]り', '釣[つ]り'],
          ['ダンス', 'ダンス'],
          ['ピアノ', 'ピアノ'],
          ['小説[しょうせつ]', '小説[しょうせつ]'],
        ],
        0,
        [
          ['Tepat! Menangkap ikan di laut dilakukan saat 釣り (memancing).', 'Correct! Catching fish by the sea is 釣り (fishing).'],
          ['ダンス berarti tari.', 'ダンス means dance.'],
          ['ピアノ berarti piano.', 'ピアノ means piano.'],
          ['小説 berarti novel.', '小説 means novel.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V581',
    meaning: ['hewan peliharaan', 'pet'],
    usage: [
      'Serapan dari bahasa Inggris "pet". Kata kerja pasangannya adalah 飼う (かう: ペットを飼う = memelihara hewan). Hati-hati jangan tertukar ejaan dengan ベッド (tempat tidur)!',
      'Loanword from English "pet". Pairs with the verb 飼う (ペットを飼う = to keep a pet). Be careful not to confuse its spelling with ベッド (bed)!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ペットを飼[か]う', translation: ['memelihara hewan peliharaan', 'to keep a pet'] },
        { ja: 'ペット可[か]のアパート', translation: ['apartemen yang mengizinkan hewan peliharaan', 'pet-friendly apartment'] },
      ],
      trap: {
        wrong: 'ベッドを飼っています (= memelihara tempat tidur?!)',
        right: 'ペットを飼[か]っています',
        note: [
          'Perhatikan katakana: ペット (hewan peliharaan, berakhiran ト) berbeda dengan ベッド (tempat tidur, berakhiran ド).',
          'Watch the katakana spelling: ペット (pet) vs. ベッド (bed).',
        ],
      },
    },
    examples: [
      {
        context: ['Aturan apartemen', 'Apartment rule'],
        ja: 'このマンションではペットを飼[か]うことができません。',
        translation: ['Di apartemen ini tidak diperbolehkan memelihara hewan peliharaan.', 'Pets are not allowed in this apartment building.'],
      },
      {
        context: ['Di rumah teman', 'At a friend’s house'],
        ja: 'かわいがっているペットの猫[ねこ]の写真[しゃしん]を見[み]せてくれました。',
        translation: ['Dia memperlihatkan foto kucing peliharaan kesayangannya.', 'She showed me photos of her beloved pet cat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ペット.', 'Choose the right meaning for ペット.'],
        'ペット',
        [
          ['hewan peliharaan', 'pet'],
          ['tanaman', 'plant'],
          ['tempat tidur', 'bed'],
          ['alat musik', 'musical instrument'],
        ],
        0,
        [
          ['Benar! ペット berarti hewan peliharaan.', 'Correct! ペット means pet.'],
          ['Tanaman adalah 植物[しょくぶつ].', 'Plant is 植物[しょくぶつ].'],
          ['Tempat tidur adalah ベッド.', 'Bed is ベッド.'],
          ['Alat musik adalah 楽器[がっき].', 'Musical instrument is 楽器[がっき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang keinginan memelihara anjing kecil berikut.', 'Complete this sentence about wanting to keep a pet.'],
        'いつか自分[じぶん]の家[いえ]を持[も]ったら、犬[いぬ]か猫[ねこ]を（　）として飼[か]いたいです。',
        [
          ['ペット', 'ペット'],
          ['ギター', 'ギター'],
          ['アニメ', 'アニメ'],
          ['試合[しあい]', '試合[しあい]'],
        ],
        0,
        [
          ['Tepat! Anjing atau kucing dipelihara sebagai ペット (hewan peliharaan).', 'Correct! A dog or cat is kept as a ペット (pet).'],
          ['ギター berarti gitar.', 'ギター means guitar.'],
          ['アニメ berarti anime.', 'アニメ means anime.'],
          ['試合 berarti pertandingan.', '試合 means match.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V582',
    meaning: ['tanaman; tumbuhan', 'plant; vegetation'],
    usage: [
      'Menyebut segala jenis tumbuhan (pohon, bunga, kaktus, tanaman hias 観葉植物). Kata kerja pasangannya adalah 育てる (そだてる, merawat/menumbuhkan tanaman) dan 水をやる (menyiram air).',
      'Refers to plants of all kinds (trees, flowers, houseplants). Pairs with 育てる (to grow/raise plants) and 水をやる (to water).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '植物[しょくぶつ]を育[そだ]てる', translation: ['merawat / menanam tanaman', 'to grow plants'] },
        { ja: '植物[しょくぶつ]園[えん]', translation: ['kebun raya / taman botani', 'botanical garden'] },
      ],
      kanjiLinks: [
        { character: '植', meaning: ['menanam', 'plant'] },
        { character: '物', meaning: ['benda; makhluk', 'thing; living thing'] },
      ],
    },
    examples: [
      {
        context: ['Hobi di kamar', 'Indoor gardening'],
        ja: '部屋[へや]の窓[まど]ぎわで緑[みどり]の植物[しょくぶつ]をいくつか育[そだ]てています。',
        translation: ['Saya merawat beberapa tanaman hijau di dekat jendela kamar.', 'I am growing several green plants by my room window.'],
      },
      {
        context: ['Merawat tanaman', 'Plant care'],
        ja: '旅行[りょこう]に出[で]かける前[まえ]に、植物[しょくぶつ]にたっぷり水[みず]をやりました。',
        translation: ['Sebelum pergi berwisata, saya menyirami tanaman dengan banyak air.', 'Before leaving on my trip, I gave the plants plenty of water.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 植物[しょくぶつ].', 'Choose the right meaning for 植物[しょくぶつ].'],
        '植物[しょくぶつ]',
        [
          ['tanaman; tumbuhan', 'plant'],
          ['hewan peliharaan', 'pet'],
          ['alat musik', 'musical instrument'],
          ['majalah', 'magazine'],
        ],
        0,
        [
          ['Benar! 植物[しょくぶつ] berarti tanaman atau tumbuhan.', 'Correct! 植物[しょくぶつ] means plant.'],
          ['Hewan peliharaan adalah ペット.', 'Pet is ペット.'],
          ['Alat musik adalah 楽器[がっき].', 'Musical instrument is 楽器[がっき].'],
          ['Majalah adalah 雑誌[ざっし].', 'Magazine is 雑誌[ざっし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tanaman yang butuh cahaya matahari berikut.', 'Complete this sentence about plants needing sunlight.'],
        'ベランダの（　）が元気[げんき]に育[そだ]つように、毎日[まいにち]様子[ようす]を見[み]ています。',
        [
          ['植物[しょくぶつ]', '植物[しょくぶつ]'],
          ['ゲーム', 'ゲーム'],
          ['漫画[まんが]', '漫画[まんが]'],
          ['ダンス', 'ダンス'],
        ],
        0,
        [
          ['Tepat! 植物 (tanaman) di balkon dirawat supaya tumbuh subur.', 'Correct! The 植物 (plants) on the balcony are checked daily so they grow well.'],
          ['ゲーム berarti gim.', 'ゲーム means game.'],
          ['漫画 berarti komik.', '漫画 means manga.'],
          ['ダンス berarti tari.', 'ダンス means dance.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V583',
    meaning: ['mengumpulkan; mengoleksi', 'to collect; to gather'],
    usage: [
      'Kata kerja transitif golongan 2 (他動詞) untuk mengoleksi barang hobi (切手を集める "mengoleksi prangko") atau mengumpulkan data/orang. Pasangan intransitifnya 集まる (あつまる, berkumpul).',
      'Transitive ichidan verb (他動詞) for collecting hobby items (切手を集める "collect stamps") or gathering information/people. Intransitive partner: 集まる (to gather).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '切手[きって]を集[あつ]める', translation: ['mengoleksi prangko', 'to collect stamps'] },
        { ja: '情報[じょうほう]を集[あつ]める', translation: ['mengumpulkan informasi', 'to gather information'] },
      ],
      kanjiLinks: [{ character: '集', meaning: ['berkumpul; mengumpulkan', 'gather; collect'] }],
    },
    examples: [
      {
        context: ['Hobi mengoleksi', 'Collecting hobby'],
        ja: '旅行[りょこう]先[さき]でご当地[とうち]のマグネットを集[あつ]めています。',
        translation: ['Saya mengoleksi magnet kulkas khas daerah di setiap tempat wisata.', 'I collect local souvenir magnets wherever I travel.'],
      },
      {
        context: ['Menyiapkan tugas', 'Preparing a report'],
        ja: 'レポートのために図書館[としょかん]で資料[しりょう]を集[あつ]めました。',
        translation: ['Saya mengumpulkan bahan referensi di perpustakaan untuk laporan.', 'I gathered reference materials at the library for my report.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 集[あつ]める.', 'Choose the right meaning for 集[あつ]める.'],
        '集[あつ]める',
        [
          ['mengumpulkan; mengoleksi', 'to collect; to gather'],
          ['memainkan alat musik', 'to play an instrument'],
          ['menggambar', 'to draw'],
          ['berjalan-jalan', 'to stroll'],
        ],
        0,
        [
          ['Benar! 集[あつ]める berarti mengumpulkan atau mengoleksi.', 'Correct! 集[あつ]める means to collect or gather.'],
          ['Memainkan alat musik petik/tuts adalah 弾[ひ]く.', 'Playing a stringed/keyboard instrument is 弾[ひ]く.'],
          ['Menggambar adalah 描[か]く.', 'To draw is 描[か]く.'],
          ['Berjalan-jalan adalah 散歩[さんぽ]する.', 'To stroll is 散歩[さんぽ]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengoleksi cangkir unik dari berbagai kota berikut.', 'Complete this sentence about collecting cute mugs.'],
        'かわいいマグカップを世界中[せかいじゅう]から（　）のが趣味[しゅみ]です。',
        [
          ['集[あつ]める', '集[あつ]める'],
          ['弾[ひ]く', '弾[ひ]く'],
          ['散歩[さんぽ]する', '散歩[さんぽ]する'],
          ['運動[うんどう]する', '運動[うんどう]する'],
        ],
        0,
        [
          ['Tepat! 集める berarti mengumpulkan / mengoleksi.', 'Correct! 集める means to collect.'],
          ['弾く berarti memainkan alat musik petik/tuts.', '弾く means to play a stringed/keyboard instrument.'],
          ['散歩する berarti berjalan-jalan.', '散歩する means to take a walk.'],
          ['運動する berarti berolahraga.', '運動する means to exercise.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V584',
    meaning: ['memainkan (alat musik petik/tuts seperti gitar, piano, biola)', 'to play (a stringed or keyboard instrument)'],
    usage: [
      'Khusus untuk alat musik berdawai atau bertuts (ピアノを弾く, ギターを弾く, バイオリンを弾く). Untuk alat musik tiup dipakai 吹く (ふく), dan untuk drum dipakai たたく!',
      'Specifically for stringed or keyboard instruments (ピアノを弾く, ギターを弾く, バイオリンを弾く). Wind instruments take 吹く (blow) and drums take たたく (strike)!',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'ピアノを弾[ひ]く', translation: ['bermain piano', 'to play the piano'] },
        { ja: 'バイオリンを弾[ひ]く', translation: ['bermain biola', 'to play the violin'] },
      ],
      trap: {
        wrong: 'ピアノを遊びます (= salah pakai "play")',
        right: 'ピアノを弾[ひ]きます',
        note: [
          'Jangan menerjemahkan "play the piano" menjadi 遊ぶ! Dalam bahasa Jepang, alat musik petik/tuts wajib memakai 弾[ひ]く.',
          'Never translate "play the piano" with 遊ぶ! Stringed and keyboard instruments always take 弾[ひ]く.',
        ],
      },
      kanjiLinks: [{ character: '弾', meaning: ['memetik; memantul', 'pluck; play'] }],
    },
    examples: [
      {
        context: ['Di acara musik', 'At a music event'],
        ja: '姉[あね]はみんなの前[まえ]で上手[じょうず]にピアノを弾[ひ]きました。',
        translation: ['Kakak perempuan saya bermain piano dengan mahir di depan semua orang.', 'My older sister played the piano skillfully in front of everyone.'],
      },
      {
        context: ['Sedang berlatih', 'Currently practicing'],
        ja: '兄[あに]は今[いま]、自分[じぶん]の部屋[へや]でギターを弾[ひ]いています。',
        translation: ['Kakak laki-laki saya sekarang sedang bermain gitar di kamarnya.', 'My older brother is playing the guitar in his room right now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 弾[ひ]く.', 'Choose the right meaning for 弾[ひ]く.'],
        '弾[ひ]く',
        [
          ['memainkan (gitar / piano / biola)', 'to play (guitar / piano / violin)'],
          ['mengumpulkan', 'to collect'],
          ['menggambar', 'to draw'],
          ['berolahraga', 'to exercise'],
        ],
        0,
        [
          ['Benar! 弾[ひ]く dipakai untuk memainkan alat musik petik/tuts.', 'Correct! 弾[ひ]く is used to play stringed or keyboard instruments.'],
          ['Mengumpulkan adalah 集[あつ]める.', 'To collect is 集[あつ]める.'],
          ['Menggambar adalah 描[か]く.', 'To draw is 描[か]く.'],
          ['Berolahraga adalah 運動[うんどう]する.', 'To exercise is 運動[うんどう]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kemampuan memainkan biola berikut.', 'Complete this sentence about being able to play the violin.'],
        'あの人[ひと]はバイオリンもギターもとても上手[じょうず]に（　）ことができます。',
        [
          ['弾[ひ]く', '弾[ひ]く'],
          ['描[か]く', '描[か]く'],
          ['集[あつ]める', '集[あつ]める'],
          ['散歩[さんぽ]する', '散歩[さんぽ]する'],
        ],
        0,
        [
          ['Tepat! Biola dan gitar dimainkan dengan kata kerja 弾く.', 'Correct! Both violin and guitar take the verb 弾く.'],
          ['描く berarti menggambar/melukis.', '描く means to draw/paint.'],
          ['集める berarti mengumpulkan.', '集める means to collect.'],
          ['散歩する berarti berjalan-jalan.', '散歩する means to stroll.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V585',
    meaning: ['menggambar; melukis', 'to draw; to paint'],
    usage: [
      'Dibaca sama dengan 書く (かく), tetapi khusus dipakai untuk gambar, lukisan, ilustrasi, komik, dan sketsa (絵を描く, 漫画を描く). Bentuk-te-nya adalah 描いて (かいて).',
      'Pronounced the same as 書く (かく), but specifically used for drawing or painting pictures, illustrations, and manga (絵を描く, 漫画を描く). Te-form: 描いて.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'イラストを描[か]く', translation: ['menggambar ilustrasi', 'to draw an illustration'] },
        { ja: '景色[けしき]を描[か]く', translation: ['melukis pemandangan', 'to paint scenery'] },
      ],
      nuance: [
        {
          compareTerm: '書く',
          compareReading: 'かく',
          diff: [
            '書く dipakai untuk huruf, angka, surat, atau laporan; 描く dipakai untuk karya visual seperti gambar, lukisan, dan komik.',
            '書く is for writing text, letters, and reports; 描く is for drawing/painting visual art and comics.',
          ],
        },
      ],
      kanjiLinks: [{ character: '描', meaning: ['menggambar; melukis', 'draw; depict'] }],
    },
    examples: [
      {
        context: ['Menggambar di tablet', 'Digital drawing'],
        ja: '最近[さいきん]、タブレットで漫画[まんが]を描[か]いています。',
        translation: ['Akhir-akhir ini saya sedang menggambar komik di tablet.', 'Recently I have been drawing manga on a tablet.'],
      },
      {
        context: ['Di tepi laut', 'By the sea'],
        ja: '夕焼[ゆうや]けの海[うみ]を水彩[すいさい]で描[か]きました。',
        translation: ['Saya melukis laut saat matahari terbenam dengan cat air.', 'I painted the sunset sea in watercolor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 描[か]く.', 'Choose the right meaning for 描[か]く.'],
        '描[か]く',
        [
          ['menggambar; melukis', 'to draw; to paint'],
          ['memainkan gitar/piano', 'to play guitar/piano'],
          ['berlatih', 'to practice'],
          ['mengumpulkan', 'to collect'],
        ],
        0,
        [
          ['Benar! 描[か]く berarti menggambar atau melukis.', 'Correct! 描[か]く means to draw or paint.'],
          ['Memainkan gitar/piano adalah 弾[ひ]く.', 'Playing guitar/piano is 弾[ひ]く.'],
          ['Berlatih adalah 練習[れんしゅう]する.', 'To practice is 練習[れんしゅう]する.'],
          ['Mengumpulkan adalah 集[あつ]める.', 'To collect is 集[あつ]める.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melukis bunga matahari berikut.', 'Complete this sentence about painting sunflowers.'],
        '夏[なつ]の庭[にわ]に咲[さ]いた花[はな]をスケッチブックに（　）います。',
        [
          ['描[か]いて', '描[か]いて'],
          ['弾[ひ]いて', '弾[ひ]いて'],
          ['集[あつ]めて', '集[あつ]めて'],
          ['散歩[さんぽ]して', '散歩[さんぽ]して'],
        ],
        0,
        [
          ['Tepat! 描いています berarti sedang menggambar/melukis.', 'Correct! 描いています means is drawing/painting.'],
          ['弾く berarti memainkan alat musik.', '弾く means to play an instrument.'],
          ['集める berarti mengumpulkan.', '集める means to collect.'],
          ['散歩する berarti berjalan-jalan.', '散歩する means to stroll.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V586',
    meaning: ['berlatih', 'to practice'],
    usage: [
      'Kata kerja golongan 3 (suru-verb) untuk melatih suatu keterampilan: 〈keterampilan〉 を練習する (日本語を練習する, ダンスを練習する). Dalam bentuk 練習しています artinya "sedang / rutin berlatih".',
      'Group-3 suru-verb for practicing a skill: 〈skill〉 を練習する. Used in 練習しています to mean "currently practicing" or "practicing regularly".',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]を練習[れんしゅう]する', translation: ['berlatih menulis kanji', 'to practice kanji'] },
        { ja: '毎日[まいにち]練習[れんしゅう]する', translation: ['berlatih setiap hari', 'to practice every day'] },
      ],
      kanjiLinks: [
        { character: '練', meaning: ['melatih', 'practice'] },
        { character: '習', meaning: ['belajar', 'learn'] },
      ],
    },
    examples: [
      {
        context: ['Persiapan presentasi', 'Presentation prep'],
        ja: 'あしたのスピーチのために、今[いま]発音[はつおん]を練習[れんしゅう]しています。',
        translation: ['Untuk pidato besok, saya sekarang sedang berlatih pelafalan.', 'I am practicing my pronunciation right now for tomorrow’s speech.'],
      },
      {
        context: ['Klub sepak bola', 'Soccer club'],
        ja: '放課後[ほうかご]、グラウンドでサッカーを練習[れんしゅう]します。',
        translation: ['Sepulang sekolah, saya berlatih sepak bola di lapangan.', 'After school, I practice soccer on the field.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 練習[れんしゅう]する.', 'Choose the right meaning for 練習[れんしゅう]する.'],
        '練習[れんしゅう]する',
        [
          ['berlatih', 'to practice'],
          ['berolahraga', 'to exercise'],
          ['berjalan-jalan', 'to stroll'],
          ['mengumpulkan', 'to collect'],
        ],
        0,
        [
          ['Benar! 練習[れんしゅう]する berarti berlatih.', 'Correct! 練習[れんしゅう]する means to practice.'],
          ['Berolahraga adalah 運動[うんどう]する.', 'To exercise is 運動[うんどう]する.'],
          ['Berjalan-jalan adalah 散歩[さんぽ]する.', 'To stroll is 散歩[さんぽ]する.'],
          ['Mengumpulkan adalah 集[あつ]める.', 'To collect is 集[あつ]める.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berlatih lagu baru untuk konser berikut.', 'Complete this sentence about practicing a new song.'],
        '新[あたら]しい曲[きょく]が上手[じょうず]に弾[ひ]けるように、毎日[まいにち]（　）います。',
        [
          ['練習[れんしゅう]して', '練習[れんしゅう]して'],
          ['散歩[さんぽ]して', '散歩[さんぽ]して'],
          ['描[か]いて', '描[か]いて'],
          ['集[あつ]めて', '集[あつ]めて'],
        ],
        0,
        [
          ['Tepat! 毎日練習しています berarti berlatih setiap hari.', 'Correct! 毎日練習しています means practicing every day.'],
          ['散歩する berarti berjalan-jalan.', '散歩する means to take a walk.'],
          ['描く berarti menggambar.', '描く means to draw.'],
          ['集める berarti mengumpulkan.', '集める means to collect.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V587',
    meaning: ['berolahraga', 'to exercise; to work out'],
    usage: [
      'Kata kerja golongan 3 intransitif untuk menggerakkan tubuh atau berolahraga di gym, taman, maupun di rumah. Sering dipakai dengan kata keterangan frekuensi seperti 毎週 atau 普段.',
      'Intransitive suru-verb for working out or exercising at a gym, park, or home. Frequently paired with frequency words like 毎週 or 普段.',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: 'ジムで運動[うんどう]する', translation: ['berolahraga di gym', 'to work out at the gym'] },
        { ja: '週[しゅう]に三回[さんかい]運動[うんどう]する', translation: ['berolahraga tiga kali seminggu', 'to exercise three times a week'] },
      ],
      kanjiLinks: [
        { character: '運', meaning: ['membawa', 'carry'] },
        { character: '動', meaning: ['bergerak', 'move'] },
      ],
    },
    examples: [
      {
        context: ['Gaya hidup sehat', 'Healthy lifestyle'],
        ja: '仕事[しごと]のあと、駅[えき]の近[ちか]くのジムで運動[うんどう]しています。',
        translation: ['Sepulang kerja, saya berolahraga di gym dekat stasiun.', 'After work, I exercise at a gym near the station.'],
      },
      {
        context: ['Bertanya kebiasaan', 'Asking about habits'],
        ja: '普段[ふだん]、どのくらい運動[うんどう]しますか。',
        translation: ['Biasanya seberapa sering Anda berolahraga?', 'How much do you usually exercise?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 運動[うんどう]する.', 'Choose the right meaning for 運動[うんどう]する.'],
        '運動[うんどう]する',
        [
          ['berolahraga', 'to exercise'],
          ['berlatih', 'to practice'],
          ['berjalan-jalan', 'to stroll'],
          ['menggambar', 'to draw'],
        ],
        0,
        [
          ['Benar! 運動[うんどう]する berarti berolahraga.', 'Correct! 運動[うんどう]する means to exercise.'],
          ['Berlatih adalah 練習[れんしゅう]する.', 'To practice is 練習[れんしゅう]する.'],
          ['Berjalan-jalan adalah 散歩[さんぽ]する.', 'To stroll is 散歩[さんぽ]する.'],
          ['Menggambar adalah 描[か]く.', 'To draw is 描[か]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berolahraga rutin agar tetap bugar berikut.', 'Complete this sentence about exercising regularly to stay fit.'],
        '体[からだ]を元気[げんき]に保[たも]つために、毎週[まいしゅう]プールで（　）います。',
        [
          ['運動[うんどう]して', '運動[うんどう]して'],
          ['描[か]いて', '描[か]いて'],
          ['弾[ひ]いて', '弾[ひ]いて'],
          ['集[あつ]めて', '集[あつ]めて'],
        ],
        0,
        [
          ['Tepat! 運動しています berarti rutin berolahraga.', 'Correct! 運動しています means exercising regularly.'],
          ['描く berarti menggambar.', '描く means to draw.'],
          ['弾く berarti memainkan alat musik.', '弾く means to play an instrument.'],
          ['集める berarti mengumpulkan.', '集める means to collect.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V588',
    meaning: ['berjalan-jalan santai', 'to take a walk; to stroll'],
    usage: [
      'Menyebut aktivitas berjalan kaki santai tanpa terburu-buru di taman, pinggir sungai, atau sekitar rumah. Tempat yang dilalui biasanya memakai partikel を (公園を散歩する) atau で (公園で散歩する).',
      'Refers to taking a leisurely walk in a park, by a river, or around the neighborhood. The area walked through takes を (公園を散歩する) or で (公園で散歩する).',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '公園[こうえん]を散歩[さんぽ]する', translation: ['berjalan-jalan di taman', 'to stroll through the park'] },
        { ja: '犬[いぬ]と散歩[さんぽ]する', translation: ['berjalan-jalan bersama anjing', 'to walk with a dog'] },
      ],
      kanjiLinks: [
        { character: '散', meaning: ['tersebar; santai', 'scatter; leisurely'] },
        { character: '歩', meaning: ['berjalan kaki', 'walk'] },
      ],
    },
    examples: [
      {
        context: ['Sore yang sejuk', 'Cool evening'],
        ja: '涼[すず]しくなったので、近所[きんじょ]を三十分[さんじゅっぷん]ほど散歩[さんぽ]しました。',
        translation: ['Karena udara sudah sejuk, saya berjalan-jalan sekitar 30 menit di sekitar rumah.', 'It cooled down, so I took a thirty-minute walk around the neighborhood.'],
      },
      {
        context: ['Bersama keluarga', 'With family'],
        ja: '食後[しょくご]に海辺[うみべ]をゆっくり散歩[さんぽ]しています。',
        translation: ['Setelah makan kami sedang berjalan-jalan santai di tepi pantai.', 'After dinner we are strolling leisurely along the beach.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 散歩[さんぽ]する.', 'Choose the right meaning for 散歩[さんぽ]する.'],
        '散歩[さんぽ]する',
        [
          ['berjalan-jalan santai', 'to take a walk; to stroll'],
          ['berolahraga', 'to exercise'],
          ['berlatih', 'to practice'],
          ['memainkan alat musik', 'to play an instrument'],
        ],
        0,
        [
          ['Benar! 散歩[さんぽ]する berarti berjalan-jalan santai.', 'Correct! 散歩[さんぽ]する means to take a walk.'],
          ['Berolahraga adalah 運動[うんどう]する.', 'To exercise is 運動[うんどう]する.'],
          ['Berlatih adalah 練習[れんしゅう]する.', 'To practice is 練習[れんしゅう]する.'],
          ['Memainkan alat musik adalah 弾[ひ]く.', 'Playing an instrument is 弾[ひ]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berjalan santai di bawah pohon sakura berikut.', 'Complete this sentence about strolling beneath cherry blossoms.'],
        '春[はる]の休[やす]みに桜並木[さくらなみき]をゆっくり（　）のが好[す]きです。',
        [
          ['散歩[さんぽ]する', '散歩[さんぽ]する'],
          ['弾[ひ]く', '弾[ひ]く'],
          ['描[か]く', '描[か]く'],
          ['集[あつ]める', '集[あつ]める'],
        ],
        0,
        [
          ['Tepat! ゆっくり散歩する berarti berjalan-jalan santai.', 'Correct! ゆっくり散歩する means to stroll leisurely.'],
          ['弾く berarti memainkan alat musik.', '弾く means to play an instrument.'],
          ['描く berarti menggambar.', '描く means to draw.'],
          ['集める berarti mengumpulkan.', '集める means to collect.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V589',
    meaning: ['sedang belajar', 'currently studying; in the middle of studying'],
    usage: [
      'Akhiran 〜中 (ちゅう) pada kata benda aktivitas berarti "sedang berlangsung" (勉強中 = sedang belajar). Sering dipasang di pintu kamar atau dipakai saat menjawab telepon/pesan.',
      'The suffix 〜中 (ちゅう) attached to an activity noun means "in the middle of" (勉強中 = currently studying). Often used on door signs or when answering messages.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今[いま]、勉強中[べんきょうちゅう]です', translation: ['sekarang sedang belajar', 'I am studying right now'] },
        { ja: '勉強中[べんきょうちゅう]に音楽[おんがく]を聞[き]く', translation: ['mendengarkan musik saat sedang belajar', 'to listen to music while studying'] },
      ],
      kanjiLinks: [{ character: '中', meaning: ['di tengah / sedang berlangsung', 'middle; in progress'] }],
    },
    examples: [
      {
        context: ['Membalas pesan teman', 'Replying to a message'],
        ja: 'ごめん、今[いま]テストの勉強中[べんきょうちゅう]だから、あとで電話[でんわ]するね。',
        translation: ['Maaf, aku sekarang sedang belajar untuk ujian, nanti kutelepon lagi ya.', 'Sorry, I am in the middle of studying for a test right now—I will call you later.'],
      },
      {
        context: ['Di rumah', 'At home'],
        ja: '兄[あに]は部屋[へや]で勉強中[べんきょうちゅう]なので、静[しず]かにしてください。',
        translation: ['Kakak sedang belajar di kamar, jadi tolong tenang.', 'My older brother is studying in his room, so please be quiet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 勉強中[べんきょうちゅう].', 'Choose the right meaning for 勉強中[べんきょうちゅう].'],
        '勉強中[べんきょうちゅう]',
        [
          ['sedang belajar', 'currently studying'],
          ['sedang bekerja', 'at work; working'],
          ['malam ini', 'tonight'],
          ['setiap minggu', 'every week'],
        ],
        0,
        [
          ['Benar! 勉強中[べんきょうちゅう] berarti sedang belajar.', 'Correct! 勉強中[べんきょうちゅう] means currently studying.'],
          ['Sedang bekerja adalah 仕事中[しごとちゅう].', 'At work is 仕事中[しごとちゅう].'],
          ['Malam ini adalah 今夜[こんや].', 'Tonight is 今夜[こんや].'],
          ['Setiap minggu adalah 毎週[まいしゅう].', 'Every week is 毎週[まいしゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi aturan agar tidak membuka ponsel saat sedang belajar berikut.', 'Complete this habit of keeping one’s phone away while studying.'],
        '集中[しゅうちゅう]したいので、（　）はスマートフォンを見[み]ないようにしています。',
        [
          ['勉強中[べんきょうちゅう]', '勉強中[べんきょうちゅう]'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['毎週[まいしゅう]', '毎週[まいしゅう]'],
          ['趣味[しゅみ]', '趣味[しゅみ]'],
        ],
        0,
        [
          ['Tepat! 勉強中は berarti selama sedang belajar.', 'Correct! 勉強中は means while in the middle of studying.'],
          ['今夜 berarti malam ini.', '今夜 means tonight.'],
          ['毎週 berarti setiap minggu.', '毎週 means every week.'],
          ['趣味 berarti hobi.', '趣味 means hobby.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V590',
    meaning: ['sedang bekerja; dalam jam kerja', 'at work; in the middle of work'],
    usage: [
      'Gabungan 仕事 (pekerjaan) + 中 (sedang berlangsung). Dipakai untuk menjelaskan kondisi seseorang yang sedang sibuk bekerja atau aturan selama jam kerja.',
      'Compound of 仕事 (work) + 中 (in progress). Describes someone currently working or rules during working hours.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今[いま]、仕事中[しごとちゅう]です', translation: ['sekarang sedang bekerja', 'I am at work right now'] },
        { ja: '仕事中[しごとちゅう]の電話[でんわ]', translation: ['telepon saat jam kerja', 'phone call during work'] },
      ],
      kanjiLinks: [
        { character: '仕', meaning: ['melayani; mengerjakan', 'serve; do'] },
        { character: '事', meaning: ['hal; urusan', 'matter; work'] },
        { character: '中', meaning: ['sedang berlangsung', 'in progress'] },
      ],
    },
    examples: [
      {
        context: ['Tidak bisa mengangkat telepon', 'Unable to answer'],
        ja: 'すみません、今[いま]仕事中[しごとちゅう]なので、夕方[ゆうがた]にかけ直[なお]します。',
        translation: ['Maaf, saya sedang bekerja sekarang, nanti sore saya telepon balik.', 'Sorry, I am in the middle of work right now, so I will call back this evening.'],
      },
      {
        context: ['Kebiasaan kantor', 'Office habit'],
        ja: '仕事中[しごとちゅう]はいつも熱[あつ]いお茶[ちゃ]を飲[の]みながらパソコンを使[つか]います。',
        translation: ['Selama bekerja saya selalu memakai komputer sambil minum teh panas.', 'While working I always use my computer while drinking hot tea.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 仕事中[しごとちゅう].', 'Choose the right meaning for 仕事中[しごとちゅう].'],
        '仕事中[しごとちゅう]',
        [
          ['sedang bekerja', 'at work; in the middle of work'],
          ['sedang belajar', 'currently studying'],
          ['akhir-akhir ini', 'recently'],
          ['biasanya', 'usually'],
        ],
        0,
        [
          ['Benar! 仕事中[しごとちゅう] berarti sedang bekerja.', 'Correct! 仕事中[しごとちゅう] means at work / in the middle of work.'],
          ['Sedang belajar adalah 勉強中[べんきょうちゅう].', 'Currently studying is 勉強中[べんきょうちゅう].'],
          ['Akhir-akhir ini adalah 最近[さいきん].', 'Recently is 最近[さいきん].'],
          ['Biasanya adalah たいてい atau 普段[ふだん].', 'Usually is たいてい or 普段[ふだん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang ayah yang belum bisa ditemui karena sedang bekerja berikut.', 'Complete this sentence explaining someone is currently working.'],
        '父[ちち]は会議室[かいぎしつ]で（　）ですから、少[すこ]し待[ま]ってください。',
        [
          ['仕事中[しごとちゅう]', '仕事中[しごとちゅう]'],
          ['趣味[しゅみ]', '趣味[しゅみ]'],
          ['試合[しあい]', '試合[しあい]'],
          ['釣[つ]り', '釣[つ]り'],
        ],
        0,
        [
          ['Tepat! Di ruang rapat, ayah sedang 仕事中 (bekerja).', 'Correct! In the meeting room, he is 仕事中 (in the middle of work).'],
          ['趣味 berarti hobi.', '趣味 means hobby.'],
          ['試合 berarti pertandingan.', '試合 means match.'],
          ['釣り berarti memancing.', '釣り means fishing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V591',
    meaning: ['malam ini', 'tonight; this evening'],
    usage: [
      'Menyebut malam hari ini. Sama maknanya dengan 今晩 (こんばん), tetapi 今夜 terasa sedikit lebih puitis/lugas dan sering dipakai di prakiraan cuaca maupun percakapan santai.',
      'Means tonight / this evening. Synonymous with 今晩 (こんばん), with 今夜 feeling slightly more vivid and common in weather forecasts as well as conversation.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今夜[こんや]の晩[ばん]ごはん', translation: ['makan malam malam ini', 'tonight’s dinner'] },
        { ja: '今夜[こんや]は星[ほし]がきれいだ', translation: ['malam ini bintang-bintang indah', 'the stars are pretty tonight'] },
      ],
      kanjiLinks: [
        { character: '今', meaning: ['sekarang; ini', 'now; this'] },
        { character: '夜', meaning: ['malam', 'night'] },
      ],
    },
    examples: [
      {
        context: ['Rencana malam', 'Evening plans'],
        ja: '今夜[こんや]は早[はや]く帰[かえ]って、好[す]きな映画[えいが]を見[み]ます。',
        translation: ['Malam ini saya akan pulang cepat dan menonton film kesukaan.', 'Tonight I will go home early and watch my favorite movie.'],
      },
      {
        context: ['Prakiraan cuaca', 'Weather forecast'],
        ja: '今夜[こんや]から明後日[あさって]まで雨[あめ]が降[ふ]るそうです。',
        translation: ['Katanya dari malam ini sampai lusa akan turun hujan.', 'They say it will rain from tonight until the day after tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 今夜[こんや].', 'Choose the right meaning for 今夜[こんや].'],
        '今夜[こんや]',
        [
          ['malam ini', 'tonight'],
          ['akhir-akhir ini', 'recently'],
          ['setiap minggu', 'every week'],
          ['biasanya', 'usually'],
        ],
        0,
        [
          ['Benar! 今夜[こんや] berarti malam ini.', 'Correct! 今夜[こんや] means tonight.'],
          ['Akhir-akhir ini adalah 最近[さいきん].', 'Recently is 最近[さいきん].'],
          ['Setiap minggu adalah 毎週[まいしゅう].', 'Every week is 毎週[まいしゅう].'],
          ['Biasanya adalah 普段[ふだん] / たいてい.', 'Usually is 普段[ふだん] / たいてい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menu makan malam hari ini berikut.', 'Complete this sentence about tonight’s dinner menu.'],
        '（　）はカレーを作[つく]る予定[よてい]ですが、何時[なんじ]に帰[かえ]りますか。',
        [
          ['今夜[こんや]', '今夜[こんや]'],
          ['毎週[まいしゅう]', '毎週[まいしゅう]'],
          ['最近[さいきん]', '最近[さいきん]'],
          ['もっと', 'もっと'],
        ],
        0,
        [
          ['Tepat! 今夜は berarti malam ini (untuk rencana makan malam nanti).', 'Correct! 今夜は means tonight.'],
          ['毎週 berarti setiap minggu.', '毎週 means every week.'],
          ['最近 berarti akhir-akhir ini.', '最近 means lately.'],
          ['もっと berarti lebih.', 'もっと means more.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V592',
    meaning: ['akhir-akhir ini; belakangan ini', 'recently; lately'],
    usage: [
      'Menyatakan periode beberapa hari hingga beberapa bulan terakhir hingga sekarang. Sangat sering dipakai bersama bentuk 〜ています untuk kebiasaan atau tren baru.',
      'Refers to the recent period leading up to the present (days to months). Frequently paired with 〜ています for new habits or ongoing trends.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '最近[さいきん]のニュース', translation: ['berita terbaru', 'recent news'] },
        { ja: '最近[さいきん]よく聞[き]く歌[うた]', translation: ['lagu yang belakangan sering didengar', 'a song I have been listening to lately'] },
      ],
      kanjiLinks: [
        { character: '最', meaning: ['paling', 'most'] },
        { character: '近', meaning: ['dekat', 'near'] },
      ],
    },
    examples: [
      {
        context: ['Hobi baru', 'New hobby'],
        ja: '最近[さいきん]、毎日[まいにち]朝[あさ]六時[ろくじ]に起[お]きてジョギングしています。',
        translation: ['Akhir-akhir ini, setiap hari saya bangun jam enam pagi lalu joging.', 'Lately I have been waking up at six every morning to go jogging.'],
      },
      {
        context: ['Menanyakan kabar', 'Catching up'],
        ja: '最近[さいきん]、仕事[しごと]はどうですか。忙[いそが]しいですか。',
        translation: ['Belakangan ini bagaimana pekerjaanmu? Apakah sibuk?', 'How has work been lately? Are you busy?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 最近[さいきん].', 'Choose the right meaning for 最近[さいきん].'],
        '最近[さいきん]',
        [
          ['akhir-akhir ini; belakangan ini', 'recently; lately'],
          ['malam ini', 'tonight'],
          ['setiap minggu', 'every week'],
          ['lebih lagi', 'more'],
        ],
        0,
        [
          ['Benar! 最近[さいきん] berarti akhir-akhir ini atau belakangan ini.', 'Correct! 最近[さいきん] means recently or lately.'],
          ['Malam ini adalah 今夜[こんや].', 'Tonight is 今夜[こんや].'],
          ['Setiap minggu adalah 毎週[まいしゅう].', 'Every week is 毎週[まいしゅう].'],
          ['Lebih lagi adalah もっと.', 'More is もっと.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tren hobi yang baru mulai belakangan ini berikut.', 'Complete this sentence about a recent interest in cooking.'],
        '（　）、料理[りょうり]がおもしろくなって、毎日[まいにち]自分[じぶん]で作[つく]っています。',
        [
          ['最近[さいきん]', '最近[さいきん]'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['少[すこ]し', '少[すこ]し'],
          ['たくさん', 'たくさん'],
        ],
        0,
        [
          ['Tepat! 最近 sangat pas untuk perubahan kebiasaan yang terjadi belakangan ini.', 'Correct! 最近 fits a recent change in habits.'],
          ['今夜 hanya untuk malam ini.', '今夜 refers only to tonight.'],
          ['少し berarti sedikit.', '少し means a little.'],
          ['たくさん berarti banyak.', 'たくさん means a lot.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V593',
    meaning: ['setiap minggu', 'every week'],
    usage: [
      'Gabungan 毎 (setiap) + 週 (minggu). Sering diikuti nama hari tanpa partikel di antaranya (毎週土曜日 "setiap hari Sabtu", 毎週水曜日 "setiap hari Rabu").',
      'Compound of 毎 (every) + 週 (week). Commonly placed directly before a day of the week (毎週土曜日 "every Saturday").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '毎週[まいしゅう]土曜日[どようび]', translation: ['setiap hari Sabtu', 'every Saturday'] },
        { ja: '毎週[まいしゅう]欠[か]かさず', translation: ['setiap minggu tanpa absen', 'every week without fail'] },
      ],
      kanjiLinks: [
        { character: '毎', meaning: ['setiap', 'every'] },
        { character: '週', meaning: ['minggu; pekan', 'week'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal rutin', 'Weekly routine'],
        ja: '毎週[まいしゅう]木曜日[もくようび]に日本語[にほんご]のクラスがあります。',
        translation: ['Setiap hari Kamis ada kelas bahasa Jepang.', 'I have Japanese class every Thursday.'],
      },
      {
        context: ['Menghubungi keluarga', 'Calling family'],
        ja: '毎週[まいしゅう]日曜日[にちようび]の夜[よる]に両親[りょうしん]とビデオ通話[つうわ]をしています。',
        translation: ['Setiap Minggu malam saya melakukan panggilan video dengan orang tua.', 'Every Sunday night I video-call my parents.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 毎週[まいしゅう].', 'Choose the right meaning for 毎週[まいしゅう].'],
        '毎週[まいしゅう]',
        [
          ['setiap minggu', 'every week'],
          ['malam ini', 'tonight'],
          ['akhir-akhir ini', 'recently'],
          ['tekun', 'enthusiastic'],
        ],
        0,
        [
          ['Benar! 毎週[まいしゅう] berarti setiap minggu.', 'Correct! 毎週[まいしゅう] means every week.'],
          ['Malam ini adalah 今夜[こんや].', 'Tonight is 今夜[こんや].'],
          ['Akhir-akhir ini adalah 最近[さいきん].', 'Recently is 最近[さいきん].'],
          ['Tekun adalah 熱心[ねっしん].', 'Enthusiastic is 熱心[ねっしん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pergi ke perpustakaan tiap pekan berikut.', 'Complete this sentence about visiting the library every week.'],
        '本[ほん]が好[す]きなので、（　）図書館[としょかん]へ行[い]って本[ほん]を借[か]ります。',
        [
          ['毎週[まいしゅう]', '毎週[まいしゅう]'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['熱心[ねっしん]', '熱心[ねっしん]'],
          ['すごい', 'すごい'],
        ],
        0,
        [
          ['Tepat! 毎週 berarti setiap minggu secara rutin.', 'Correct! 毎週 means every week.'],
          ['今夜 berarti malam ini saja.', '今夜 means tonight only.'],
          ['熱心 adalah kata sifat-na.', '熱心 is a na-adjective.'],
          ['すごい adalah kata sifat-i.', 'すごい is an i-adjective.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V594',
    meaning: ['biasanya; umumnya; sebagian besar', 'usually; mostly; generally'],
    usage: [
      'Menyatakan kebiasaan yang berlaku sekitar 80% waktu (lebih longgar dari いつも "selalu"). Sering diletakkan di awal kalimat atau sebelum kata kerja.',
      'Describes habits that hold true most of the time (~80%, softer than いつも "always"). Placed near the start of a clause or before the verb.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'たいてい七時[しちじ]に起[お]きる', translation: ['biasanya bangun jam tujuh', 'usually wake up at seven'] },
        { ja: 'たいていの人[ひと]', translation: ['kebanyakan orang', 'most people'] },
      ],
      nuance: [
        {
          compareTerm: 'いつも',
          compareReading: 'いつも',
          diff: [
            'いつも berarti hampir 100% selalu dilakukan; たいてい berarti biasanya/pada umumnya (masih ada kalanya berbeda).',
            'いつも implies almost 100% consistency ("always"); たいてい means "usually / most of the time" with occasional exceptions.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan akhir pekan', 'Weekend routine'],
        ja: '日曜日[にちようび]はたいてい家[いえ]で洗濯[せんたく]や掃除[そうじ]をしています。',
        translation: ['Hari Minggu saya biasanya mencuci baju dan bersih-bersih di rumah.', 'On Sundays I usually do laundry and cleaning at home.'],
      },
      {
        context: ['Makan siang', 'Lunch routine'],
        ja: '昼[ひる]ごはんはたいてい会社[かいしゃ]の食堂[しょくどう]で食[た]べます。',
        translation: ['Makan siang saya biasanya makan di kantin kantor.', 'For lunch I usually eat in the company cafeteria.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk たいてい.', 'Choose the right meaning for たいてい.'],
        'たいてい',
        [
          ['biasanya; umumnya', 'usually; mostly'],
          ['lebih lagi', 'more'],
          ['sedikit', 'a little'],
          ['banyak', 'many; a lot'],
        ],
        0,
        [
          ['Benar! たいてい berarti biasanya atau pada umumnya.', 'Correct! たいてい means usually or mostly.'],
          ['Lebih lagi adalah もっと.', 'More is もっと.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
          ['Banyak adalah たくさん.', 'Many/a lot is たくさん.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jam pulang kerja pada umumnya berikut.', 'Complete this sentence about one’s usual time getting home.'],
        '仕事[しごと]が終[お]わって、夜[よる]八時[はちじ]ごろ（　）家[いえ]に着[つ]きます。',
        [
          ['たいてい', 'たいてい'],
          ['もっと', 'もっと'],
          ['少[すこ]し', '少[すこ]し'],
          ['たくさん', 'たくさん'],
        ],
        0,
        [
          ['Tepat! たいてい menyatakan kebiasaan yang umumnya terjadi sekitar jam delapan.', 'Correct! たいてい expresses what usually happens around eight.'],
          ['もっと berarti lebih.', 'もっと means more.'],
          ['少し berarti sedikit.', '少し means a little.'],
          ['たくさん berarti banyak.', 'たくさん means a lot.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V595',
    meaning: ['biasanya; sehari-hari', 'usually; normally; everyday'],
    usage: [
      'Menekankan kehidupan sehari-hari atau kebiasaan normal (sering dikontraskan dengan hari libur atau momen khusus). Bisa juga memodifikasi kata benda dengan の (普段の生活 "kehidupan sehari-hari").',
      'Emphasizes ordinary day-to-day habits (often contrasted with holidays or special occasions). Also modifies nouns with の (普段の生活 "everyday life").',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '普段[ふだん]の生活[せいかつ]', translation: ['kehidupan sehari-hari', 'everyday life'] },
        { ja: '普段[ふだん]は電車[でんしゃ]で行[い]く', translation: ['biasanya pergi naik kereta', 'normally go by train'] },
      ],
      nuance: [
        {
          compareTerm: 'たいてい',
          compareReading: 'たいてい',
          diff: [
            '普段 menekankan kebiasaan sehari-hari pada hari biasa (dikontraskan dengan hari khusus/libur); たいてい menekankan frekuensi "sebagian besar waktu".',
            '普段 emphasizes ordinary everyday routine (contrasted with special days); たいてい emphasizes statistical frequency ("most of the time").',
          ],
        },
      ],
      kanjiLinks: [
        { character: '普', meaning: ['umum; biasa', 'ordinary; universal'] },
        { character: '段', meaning: ['tingkat; tahap', 'step; stage'] },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan sehari-hari', 'Daily habit'],
        ja: '普段[ふだん]はあまりコーヒーを飲[の]みませんが、今日[きょう]は眠[ねむ]いので飲[の]みました。',
        translation: ['Sehari-hari saya jarang minum kopi, tetapi hari ini karena mengantuk saya meminumnya.', 'Normally I do not drink much coffee, but today I was sleepy so I had some.'],
      },
      {
        context: ['Pakaian sehari-hari', 'Everyday wear'],
        ja: '普段[ふだん]はスニーカーをはいています。',
        translation: ['Sehari-hari saya memakai sepatu kets.', 'In everyday life I wear sneakers.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 普段[ふだん].', 'Choose the right meaning for 普段[ふだん].'],
        '普段[ふだん]',
        [
          ['biasanya; sehari-hari', 'usually; everyday'],
          ['malam ini', 'tonight'],
          ['hebat', 'amazing'],
          ['sedikit', 'a little'],
        ],
        0,
        [
          ['Benar! 普段[ふだん] berarti biasanya atau sehari-hari.', 'Correct! 普段[ふだん] means usually or everyday.'],
          ['Malam ini adalah 今夜[こんや].', 'Tonight is 今夜[こんや].'],
          ['Hebat adalah すごい.', 'Amazing is すごい.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat yang membandingkan kebiasaan biasa dengan hari ini berikut.', 'Complete this sentence contrasting everyday habit with today.'],
        '（　）は自転車[じてんしゃ]で通[かよ]っていますが、雨[あめ]の日[ひ]はバスに乗[の]ります。',
        [
          ['普段[ふだん]', '普段[ふだん]'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['もっと', 'もっと'],
          ['すごい', 'すごい'],
        ],
        0,
        [
          ['Tepat! 普段は membandingkan rutinitas normal dengan kondisi khusus (hari hujan).', 'Correct! 普段は contrasts your normal routine with rainy days.'],
          ['今夜 berarti malam ini.', '今夜 means tonight.'],
          ['もっと berarti lebih.', 'もっと means more.'],
          ['すごい berarti hebat.', 'すごい means amazing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V596',
    meaning: ['tekun; antusias; bersungguh-sungguh', 'enthusiastic; earnest; dedicated'],
    usage: [
      'Kata sifat-na yang memuji kesungguhan seseorang dalam belajar, bekerja, atau berlatih (熱心な学生 "mahasiswa yang tekun", 熱心に練習する "berlatih dengan tekun").',
      'Na-adjective praising dedication or earnestness in studying, working, or practicing (熱心な学生, 熱心に練習する).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '熱心[ねっしん]に勉強[べんきょう]する', translation: ['belajar dengan tekun', 'to study earnestly'] },
        { ja: '熱心[ねっしん]な先生[せんせい]', translation: ['guru yang berdedikasi', 'a dedicated teacher'] },
      ],
      kanjiLinks: [
        { character: '熱', meaning: ['panas; semangat', 'heat; passion'] },
        { character: '心', meaning: ['hati', 'heart; mind'] },
      ],
    },
    examples: [
      {
        context: ['Di ruang kelas', 'In the classroom'],
        ja: 'アンさんは毎日[まいにち]とても熱心[ねっしん]に日本語[にほんご]を勉強[べんきょう]しています。',
        translation: ['An-san setiap hari belajar bahasa Jepang dengan sangat tekun.', 'An-san studies Japanese very earnestly every day.'],
      },
      {
        context: ['Kesan tentang pelatih', 'About a coach'],
        ja: 'うちのサッカー部[ぶ]のコーチは熱心[ねっしん]で優[やさ]しい人[ひと]です。',
        translation: ['Pelatih klub sepak bola kami adalah orang yang berdedikasi dan baik hati.', 'Our soccer club coach is a dedicated and kind person.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 熱心[ねっしん].', 'Choose the right meaning for 熱心[ねっしん].'],
        '熱心[ねっしん]',
        [
          ['tekun; antusias', 'enthusiastic; dedicated'],
          ['hebat; luar biasa', 'amazing'],
          ['sedikit', 'a little'],
          ['biasanya', 'usually'],
        ],
        0,
        [
          ['Benar! 熱心[ねっしん] berarti tekun atau antusias.', 'Correct! 熱心[ねっしん] means enthusiastic or dedicated.'],
          ['Hebat adalah すごい.', 'Amazing is すごい.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
          ['Biasanya adalah 普段[ふだん].', 'Usually is 普段[ふだん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mendengar penjelasan guru dengan sungguh-sungguh berikut.', 'Complete this sentence about listening earnestly in class.'],
        '学生[がくせい]たちは先生[せんせい]の話[はなし]を（　）に聞[き]いてメモを取[と]っています。',
        [
          ['熱心[ねっしん]', '熱心[ねっしん]'],
          ['すごい', 'すごい'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['毎週[まいしゅう]', '毎週[まいしゅう]'],
        ],
        0,
        [
          ['Tepat! 熱心に聞く berarti mendengarkan dengan tekun/sungguh-sungguh.', 'Correct! 熱心に聞く means to listen earnestly.'],
          ['すごい adalah kata sifat-i, tidak diikuti に.', 'すごい is an i-adjective and does not take に.'],
          ['今夜 berarti malam ini.', '今夜 means tonight.'],
          ['毎週 berarti setiap minggu.', '毎週 means every week.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V597',
    meaning: ['hebat; luar biasa; dahsyat', 'amazing; awesome; intense'],
    usage: [
      'Kata sifat-i yang sangat sering diucapkan untuk memuji kemampuan seseorang ("Hebat sekali!": すごいですね！) atau menggambarkan skala besar (すごい人 "kerumunan luar biasa", すごい雨 "hujan deras sekali").',
      'Very common i-adjective for praising talent (すごいですね！ "That’s amazing!") or expressing intensity (すごい雨 "heavy rain", すごい人 "huge crowd").',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: 'すごいですね', translation: ['hebat sekali ya!', 'that is amazing!'] },
        { ja: 'すごく上手[じょうず]', translation: ['sangat mahir (lisan)', 'super skilled (spoken)'] },
      ],
    },
    examples: [
      {
        context: ['Memuji karya teman', 'Praising a friend’s art'],
        ja: 'この絵[え]、自分[じぶん]で描[か]いたんですか。すごいですね！',
        translation: ['Lukisan ini kamu gambar sendiri? Hebat sekali ya!', 'You drew this picture yourself? That is amazing!'],
      },
      {
        context: ['Konser penuh', 'Packed concert'],
        ja: '会場[かいじょう]の前[まえ]はすごい人[ひと]でした。',
        translation: ['Di depan lokasi acara penuh sesak luar biasa dengan orang.', 'There was an enormous crowd in front of the venue.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk すごい.', 'Choose the right meaning for すごい.'],
        'すごい',
        [
          ['hebat; luar biasa', 'amazing; awesome'],
          ['tekun', 'earnest'],
          ['sedikit', 'a little'],
          ['biasanya', 'usually'],
        ],
        0,
        [
          ['Benar! すごい berarti hebat atau luar biasa.', 'Correct! すごい means amazing or awesome.'],
          ['Tekun adalah 熱心[ねっしん].', 'Earnest is 熱心[ねっしん].'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
          ['Biasanya adalah たいてい.', 'Usually is たいてい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pujian atas kemampuan berbicara tiga bahasa berikut.', 'Complete this compliment on speaking three languages.'],
        '三[みっ]つも外国語[がいこくご]が話[はな]せるなんて、本当[ほんとう]に（　）ですね。',
        [
          ['すごい', 'すごい'],
          ['たいてい', 'たいてい'],
          ['もっと', 'もっと'],
          ['たくさん', 'たくさん'],
        ],
        0,
        [
          ['Tepat! 本当にすごいですね berarti sungguh hebat ya.', 'Correct! 本当にすごいですね means that is truly amazing.'],
          ['たいてい berarti biasanya.', 'たいてい means usually.'],
          ['もっと berarti lebih.', 'もっと means more.'],
          ['たくさん berarti banyak.', 'たくさん means a lot.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V598',
    meaning: ['lebih; lebih lagi', 'more; even more'],
    usage: [
      'Kata keterangan yang ditempatkan sebelum kata sifat, kata keterangan lain, atau kata kerja untuk menaikkan tingkatannya (もっと上手になりたい "ingin menjadi lebih mahir", もっとゆっくり "lebih pelan lagi").',
      'Adverb placed before adjectives, adverbs, or verbs to increase degree (もっと上手になりたい "want to get even better", もっとゆっくり "more slowly").',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'もっと練習[れんしゅう]する', translation: ['berlatih lebih giat lagi', 'to practice more'] },
        { ja: 'もっとゆっくり話[はな]す', translation: ['berbicara lebih pelan', 'to speak more slowly'] },
      ],
    },
    examples: [
      {
        context: ['Tekad belajar', 'Study motivation'],
        ja: '日本語[にほんご]がもっと上手[じょうず]になるように、毎日[まいにち]練習[れんしゅう]します。',
        translation: ['Agar bahasa Jepang saya menjadi lebih mahir, saya akan berlatih setiap hari.', 'I will practice every day so my Japanese gets even better.'],
      },
      {
        context: ['Meminta pengulangan', 'Asking to slow down'],
        ja: 'すみません、もっとゆっくり言[い]ってください。',
        translation: ['Permisi, tolong ucapkan lebih pelan lagi.', 'Excuse me, please say that more slowly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk もっと.', 'Choose the right meaning for もっと.'],
        'もっと',
        [
          ['lebih; lebih lagi', 'more; even more'],
          ['sedikit', 'a little'],
          ['banyak', 'many; a lot'],
          ['biasanya', 'usually'],
        ],
        0,
        [
          ['Benar! もっと berarti lebih atau lebih lagi.', 'Correct! もっと means more or even more.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
          ['Banyak adalah たくさん.', 'Many/a lot is たくさん.'],
          ['Biasanya adalah 普段[ふだん].', 'Usually is 普段[ふだん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang keinginan menambah waktu latihan berikut.', 'Complete this sentence about wanting to read even more books.'],
        '今年[ことし]は去年[きょねん]より（　）たくさんの本[ほん]を読[よ]みたいです。',
        [
          ['もっと', 'もっと'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['たいてい', 'たいてい'],
          ['熱心[ねっしん]', '熱心[ねっしん]'],
        ],
        0,
        [
          ['Tepat! もっとたくさんの本 berarti lebih banyak buku lagi.', 'Correct! もっとたくさんの本 means even more books.'],
          ['今夜 berarti malam ini.', '今夜 means tonight.'],
          ['たいてい berarti biasanya.', 'たいてい means usually.'],
          ['熱心 berarti tekun.', '熱心 means enthusiastic.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V599',
    meaning: ['sedikit; agak', 'a little; a bit; a few'],
    usage: [
      'Menyatakan jumlah kecil (少し休む "istirahat sebentar", 少し食べる "makan sedikit") atau derajat ringan sebelum kata sifat (少し寒い "agak dingin"). Lebih netral daripada ちょっと.',
      'Expresses a small amount (少し休む "rest a little") or mild degree before adjectives (少し寒い "a bit cold"). Slightly more neutral than ちょっと.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '少[すこ]し休[やす]む', translation: ['beristirahat sebentar', 'to rest a little'] },
        { ja: '日本語[にほんご]が少[すこ]しわかる', translation: ['mengerti sedikit bahasa Jepang', 'to understand a little Japanese'] },
      ],
      kanjiLinks: [{ character: '少', meaning: ['sedikit', 'few; little'] }],
    },
    examples: [
      {
        context: ['Istirahat latihan', 'Practice break'],
        ja: '疲[つか]れたので、ベンチに座[すわ]って少[すこ]し休[やす]みましょう。',
        translation: ['Karena lelah, mari duduk di bangku dan beristirahat sebentar.', 'Since we are tired, let’s sit on the bench and rest a little.'],
      },
      {
        context: ['Kemampuan bahasa', 'Language skill'],
        ja: '中国語[ちゅうごくご]は少[すこ]しだけ話[はな]せます。',
        translation: ['Saya bisa berbicara bahasa Mandarin sedikit saja.', 'I can speak just a little Chinese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 少[すこ]し.', 'Choose the right meaning for 少[すこ]し.'],
        '少[すこ]し',
        [
          ['sedikit; agak', 'a little; a bit'],
          ['banyak', 'many; a lot'],
          ['lebih lagi', 'more'],
          ['setiap minggu', 'every week'],
        ],
        0,
        [
          ['Benar! 少[すこ]し berarti sedikit atau agak.', 'Correct! 少[すこ]し means a little or a bit.'],
          ['Banyak adalah たくさん.', 'Many/a lot is たくさん.'],
          ['Lebih lagi adalah もっと.', 'More is もっと.'],
          ['Setiap minggu adalah 毎週[まいしゅう].', 'Every week is 毎週[まいしゅう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menambahkan sedikit gula ke teh berikut.', 'Complete this sentence about adding a little sugar to tea.'],
        '紅茶[こうちゃ]に砂糖[さとう]を（　）入[い]れて飲[の]みます。',
        [
          ['少[すこ]し', '少[すこ]し'],
          ['普段[ふだん]', '普段[ふだん]'],
          ['最近[さいきん]', '最近[さいきん]'],
          ['毎週[まいしゅう]', '毎週[まいしゅう]'],
        ],
        0,
        [
          ['Tepat! 砂糖を少し入れる berarti memasukkan sedikit gula.', 'Correct! 砂糖を少し入れる means to put in a little sugar.'],
          ['普段 berarti biasanya.', '普段 means usually.'],
          ['最近 berarti belakangan ini.', '最近 means lately.'],
          ['毎週 berarti setiap minggu.', '毎週 means every week.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V600',
    meaning: ['banyak; sekali', 'many; much; a lot; plenty'],
    usage: [
      'Menyatakan jumlah besar baik untuk benda terhitung maupun tak terhitung (たくさん食べる "makan banyak", たくさんの本 "banyak buku"). Saat memodifikasi kata benda di depan, gunakan たくさんの + kata benda (bukan たくさんな!).',
      'Expresses a large quantity for both countable and uncountable nouns (たくさん食べる "eat a lot", たくさんの本 "many books"). Links to nouns with の (たくさんの本), NOT な.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'たくさんの写真[しゃしん]', translation: ['banyak foto', 'lots of photos'] },
        { ja: 'たくさん練習[れんしゅう]する', translation: ['banyak berlatih', 'to practice a lot'] },
      ],
      trap: {
        wrong: 'たくさんな本を読みました',
        right: 'たくさんの本[ほん]を読[よ]みました / 本[ほん]をたくさん読[よ]みました',
        note: [
          'たくさん bukan kata sifat-na; jika diletakkan sebelum kata benda gunakan の (たくさんの本), atau letakkan sebelum kata kerja (本をたくさん読む).',
          'たくさん is not a na-adjective; use の before a noun (たくさんの本) or place it adverbially before the verb (本をたくさん読む).',
        ],
      },
    },
    examples: [
      {
        context: ['Menceritakan liburan', 'Sharing about a trip'],
        ja: '京都[きょうと]で写真[しゃしん]をたくさん撮[と]りました。',
        translation: ['Di Kyoto saya mengambil banyak sekali foto.', 'I took lots of photos in Kyoto.'],
      },
      {
        context: ['Di taman kota', 'At the city park'],
        ja: '日曜日[にちようび]の公園[こうえん]にはたくさんの人[ひと]が集[あつ]まっています。',
        translation: ['Di taman hari Minggu berkumpul banyak orang.', 'Many people are gathered in the park on Sunday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk たくさん.', 'Choose the right meaning for たくさん.'],
        'たくさん',
        [
          ['banyak', 'many; a lot'],
          ['sedikit', 'a little'],
          ['biasanya', 'usually'],
          ['malam ini', 'tonight'],
        ],
        0,
        [
          ['Benar! たくさん berarti banyak.', 'Correct! たくさん means many or a lot.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
          ['Biasanya adalah たいてい.', 'Usually is たいてい.'],
          ['Malam ini adalah 今夜[こんや].', 'Tonight is 今夜[こんや].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang makan banyak sayur demi kesehatan berikut.', 'Complete this sentence about eating plenty of vegetables.'],
        '健康[けんこう]のために、毎日[まいにち]野菜[やさい]を（　）食[た]べるようにしています。',
        [
          ['たくさん', 'たくさん'],
          ['今夜[こんや]', '今夜[こんや]'],
          ['毎週[まいしゅう]', '毎週[まいしゅう]'],
          ['すごい', 'すごい'],
        ],
        0,
        [
          ['Tepat! 野菜をたくさん食べる berarti makan banyak sayuran.', 'Correct! 野菜をたくさん食べる means to eat lots of vegetables.'],
          ['今夜 berarti malam ini.', '今夜 means tonight.'],
          ['毎週 berarti setiap minggu.', '毎週 means every week.'],
          ['すごい berarti hebat.', 'すごい means amazing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
