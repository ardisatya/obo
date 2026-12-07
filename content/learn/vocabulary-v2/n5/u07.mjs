// JLPT N5 Unit 7 — Kesukaan dan deskripsi (Preferences & Descriptions)
// Single-source bilingual authored module (40 items: V241–V280).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V241',
    meaning: ['suka; disukai', 'liked; favorite'],
    usage: [
      'Menyatakan rasa suka terhadap benda, aktivitas, atau seseorang. Dalam bahasa Jepang, 好き adalah kata sifat-na (bukan kata kerja), sehingga hal yang disukai ditandai partikel が (音楽が好きです).',
      'Expresses liking a thing, activity, or person. Because 好き is a na-adjective (not a verb) in Japanese, mark the liked thing with が (音楽が好きです).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '音楽[おんがく]が好[す]きだ', translation: ['suka musik', 'to like music'] },
        { ja: '好[す]きな食べ物[たべもの]', translation: ['makanan favorit', 'favorite food'] },
      ],
      trap: {
        wrong: ['日本語[にほんご]を好[す]きです', '日本語[にほんご]を好[す]きです'],
        right: ['日本語[にほんご]が好[す]きです', '日本語[にほんご]が好[す]きです'],
        note: [
          '好き adalah kata sifat-na, jadi selalu memakai partikel が (bukan を) dan memakai な di depan kata benda (好きな本).',
          '好き is a na-adjective, so it takes が (never を) and links to nouns with な (好きな本).',
        ],
      },
      kanjiLinks: [{ character: '好', meaning: ['suka; gemar', 'like; fond of'] }],
    },
    examples: [
      {
        context: ['Berkenalan', 'Getting to know someone'],
        ja: 'どんなスポーツが好[す]きですか。',
        translation: ['Olahraga seperti apa yang Anda sukai?', 'What kind of sports do you like?'],
      },
      {
        context: ['Di kedai kopi', 'At a café'],
        ja: '私[わたし]は甘[あま]いケーキが好[す]きです。',
        translation: ['Saya suka kue yang manis.', 'I like sweet cakes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 好[す]き.', 'Choose the right meaning for 好[す]き.'],
        '好[す]き',
        [
          ['suka; disukai', 'liked; favorite'],
          ['tidak suka', 'disliked'],
          ['mahir', 'skillful'],
          ['sulit', 'difficult'],
        ],
        0,
        [
          ['Benar! 好[す]き berarti suka atau favorit.', 'Correct! 好[す]き means liked or favorite.'],
          ['Tidak suka adalah 嫌[きら]い.', 'Disliked is 嫌[きら]い.'],
          ['Mahir adalah 上手[じょうず].', 'Skillful is 上手[じょうず].'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Partikel apa yang wajib digunakan sebelum 好きです?', 'Which particle must be used before 好きです?'],
        '私[わたし]は猫[ねこ]（　　）とても好[す]きです。',
        [
          ['が', 'が'],
          ['を', 'を'],
          ['で', 'で'],
          ['へ', 'へ'],
        ],
        0,
        [
          ['Tepat! Karena 好き adalah kata sifat-na, objek yang disukai ditandai が.', 'Correct! Because 好き is a na-adjective, the liked thing is marked with が.'],
          ['Jangan pakai を karena 好き bukan verba transitif.', 'Do not use を, as 好き is not a transitive verb.'],
          ['で menandai tempat atau sarana, bukan hal yang disukai.', 'で marks place or means, not the liked object.'],
          ['へ menandai arah.', 'へ marks direction.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V242',
    meaning: ['tidak suka; benci', 'disliked; to dislike'],
    usage: [
      'Lawan kata dari 好き. Meski berakhiran い, kata ini adalah kata sifat-na (BUKAN kata sifat-i!), sehingga di depan kata benda menjadi 嫌いな〜 dan negatifnya 嫌いじゃない.',
      'Antonym of 好き. Even though it ends in い, it is a na-adjective (NOT an i-adjective!), so it takes な before nouns (嫌いな〜) and negates as 嫌いじゃない.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '嫌[きら]いな食べ物[たべもの]', translation: ['makanan yang tidak disukai', 'food one dislikes'] },
        { ja: '虫[むし]が嫌[きら]いだ', translation: ['tidak suka serangga', 'to dislike bugs'] },
      ],
      trap: {
        wrong: ['嫌[きら]い食べ物[たべもの] / 嫌[きら]くない', '嫌[きら]い食べ物[たべもの] / 嫌[きら]くない'],
        right: ['嫌[きら]いな食べ物[たべもの] / 嫌[きら]いじゃない', '嫌[きら]いな食べ物[たべもの] / 嫌[きら]いじゃない'],
        note: [
          '嫌い dan きれい sama-sama berakhiran い tetapi termasuk kata sifat-na! Jangan pernah mengubahnya menjadi 嫌くない.',
          'Both 嫌い and きれい end in い yet are na-adjectives! Never conjugate 嫌い as 嫌くない.',
        ],
      },
    },
    examples: [
      {
        context: ['Memesan makanan', 'Ordering food'],
        ja: '嫌[きら]いな食べ物[たべもの]はありますか。',
        translation: ['Apakah ada makanan yang tidak Anda sukai?', 'Is there any food you dislike?'],
      },
      {
        context: ['Membahas musim', 'Talking about weather'],
        ja: '私[わたし]は寒[さむ]い冬[ふゆ]が嫌[きら]いです。',
        translation: ['Saya tidak suka musim dingin yang menggigit.', 'I dislike the cold winter.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 嫌[きら]い.', 'Choose the correct meaning of 嫌[きら]い.'],
        '嫌[きら]い',
        [
          ['tidak suka', 'disliked'],
          ['sangat suka', 'really like'],
          ['cantik; bersih', 'pretty; clean'],
          ['sedih', 'sad'],
        ],
        0,
        [
          ['Benar! 嫌[きら]い berarti tidak suka.', 'Correct! 嫌[きら]い means disliked.'],
          ['Sangat suka adalah 大好[だいす]き.', 'Really like is 大好[だいす]き.'],
          ['Cantik/bersih adalah きれい (jangan tertukar きらい dengan きれい!).', 'Pretty/clean is きれい (watch きらい vs きれい!).'],
          ['Sedih adalah 悲[かな]しい.', 'Sad is 悲[かな]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk yang tepat karena 嫌[きら]い adalah kata sifat-na.', 'Choose the right form since 嫌[きら]い is a na-adjective.'],
        'トマトは（　　）野菜[やさい]ではありません。',
        [
          ['嫌[きら]いな', '嫌[きら]いな'],
          ['嫌[きら]い', '嫌[きら]い'],
          ['嫌[きら]く', '嫌[きら]く'],
          ['嫌[きら]かった', '嫌[きら]かった'],
        ],
        0,
        [
          ['Tepat! Di depan kata benda (野菜), kata sifat-na wajib menambahkan な → 嫌[きら]いな野菜[やさい].', 'Correct! Before a noun (野菜), a na-adjective must take な → 嫌[きら]いな野菜[やさい].'],
          ['Tanpa な salah karena 嫌い bukan kata sifat-i.', 'Omitting な is wrong because 嫌い is not an i-adjective.'],
          ['嫌く salah karena 嫌い tidak berkonjugasi seperti kata sifat-i.', '嫌く is wrong—嫌い does not inflect like an i-adjective.'],
          ['嫌かった salah; bentuk lampaunya adalah 嫌いだった.', '嫌かった is wrong; the past form is 嫌いだった.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V243',
    meaning: ['sangat suka; cinta', 'to love; to really like'],
    usage: [
      'Bentuk penguatan dari 好き dengan awalan 大 (besar). Dipakai luas untuk makanan, hobi, tempat, maupun orang terkasih; tetap kata sifat-na dengan partikel が.',
      'Intensified form of 好き with the prefix 大 (big). Widely used for foods, hobbies, places, or loved ones; still a na-adjective taking が.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: 'ラーメンが大好[だいす]きだ', translation: ['sangat suka ramen', 'to love ramen'] },
        { ja: '大好[だいす]きな本[ほん]', translation: ['buku kesayangan', 'a beloved book'] },
      ],
    },
    examples: [
      {
        context: ['Hobi membaca', 'Reading hobby'],
        ja: '私[わたし]は日本の漫画[まんが]が大好[だいす]きです。',
        translation: ['Saya sangat suka komik Jepang.', 'I love Japanese manga.'],
      },
      {
        context: ['Makanan favorit', 'Favorite food'],
        ja: '妹[いもうと]はいちごが大好[だいす]きで、毎日[まいにち]食[た]べています。',
        translation: ['Adik perempuan saya sangat suka stroberi dan memakannya setiap hari.', 'My younger sister loves strawberries and eats them every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 大好[だいす]き?', 'What does 大好[だいす]き mean?'],
        '大好[だいす]き',
        [
          ['sangat suka', 'love; really like'],
          ['sangat tidak suka', 'hate; strongly dislike'],
          ['penting; berharga', 'important; precious'],
          ['terkenal', 'famous'],
        ],
        0,
        [
          ['Benar! 大好[だいす]き berarti sangat suka.', 'Correct! 大好[だいす]き means to love or really like.'],
          ['Sangat tidak suka adalah 大嫌[だいきら]い.', 'Strongly dislike is 大嫌[だいきら]い.'],
          ['Penting/berharga adalah 大切[たいせつ].', 'Important/precious is 大切[たいせつ].'],
          ['Terkenal adalah 有名[ゆうめい].', 'Famous is 有名[ゆうめい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk menggambarkan hobi yang dilakukan tiap pekan dengan antusias.', 'Choose the right word for a hobby someone eagerly enjoys every week.'],
        '毎週[まいしゅう]映画館[えいがかん]へ行[い]くほど、映画[えいが]が（　　）です。',
        [
          ['大好[だいす]き', '大好[だいす]き'],
          ['大嫌[だいきら]い', '大嫌[だいきら]い'],
          ['つまらない', 'つまらない'],
          ['不便[ふべん]', '不便[ふべん]'],
        ],
        0,
        [
          ['Tepat! Sampai pergi ke bioskop tiap minggu menunjukkan dia 大好[だいす]き pada film.', 'Correct! Going to the cinema every week shows they love (大好[だいす]き) movies.'],
          ['大嫌い (sangat benci) bertolak belakang dengan pergi tiap minggu.', '大嫌い (hate) contradicts going every week.'],
          ['つまらない berarti membosankan.', 'つまらない means boring.'],
          ['不便 berarti tidak praktis.', '不便 means inconvenient.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V244',
    meaning: ['sangat tidak suka; benci sekali', 'to hate; to strongly dislike'],
    usage: [
      'Bentuk kuat dari 嫌い. Karena nadanya sangat tegas, di depan orang lain sering diperhalus dengan あまり好きじゃない atau 苦手 (kurang cocok/kurang suka).',
      'Stronger form of 嫌い. Because it sounds very blunt, speakers often soften it to あまり好きじゃない or 苦手 in polite company.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '辛[から]い料理[りょうり]が大嫌[だいきら]いだ', translation: ['sangat tidak suka makanan pedas', 'to hate spicy food'] },
        { ja: '早起[はやお]きが大嫌[だいきら]いだ', translation: ['sangat benci bangun pagi', 'to hate waking up early'] },
      ],
    },
    examples: [
      {
        context: ['Berbicara tentang serangga', 'Talking about insects'],
        ja: '兄[あに]はゴキブリが大嫌[だいきら]いです。',
        translation: ['Kakak laki-laki saya sangat benci kecoak.', 'My older brother hates cockroaches.'],
      },
      {
        context: ['Menolak sesuatu', 'Strong dislike'],
        ja: '私[わたし]はうそをつく人[ひと]が大嫌[だいきら]いです。',
        translation: ['Saya sangat tidak suka orang yang berbohong.', 'I hate people who lie.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 大嫌[だいきら]い.', 'Choose the right meaning for 大嫌[だいきら]い.'],
        '大嫌[だいきら]い',
        [
          ['sangat tidak suka; benci', 'hate; strongly dislike'],
          ['sangat suka', 'really like'],
          ['sangat mudah', 'very easy'],
          ['sangat ramai', 'very lively'],
        ],
        0,
        [
          ['Benar! 大嫌[だいきら]い berarti sangat tidak suka atau benci sekali.', 'Correct! 大嫌[だいきら]い means to hate or strongly dislike.'],
          ['Sangat suka adalah 大好[だいす]き.', 'Really like is 大好[だいす]き.'],
          ['Mudah adalah 易[やさ]しい.', 'Easy is 易[やさ]しい.'],
          ['Ramai adalah 賑[にぎ]やか.', 'Lively is 賑[にぎ]やか.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang ketidaksukaan berat pada jam sibuk berikut.', 'Complete this sentence about strongly disliking rush hour.'],
        '人[ひと]が多[おお]くて動[うご]けないから、満員[まんいん]電車[でんしゃ]が（　　）です。',
        [
          ['大嫌[だいきら]い', '大嫌[だいきら]い'],
          ['大好[だいす]き', '大好[だいす]き'],
          ['素敵[すてき]', '素敵[すてき]'],
          ['嬉[うれ]しい', '嬉[うれ]しい'],
        ],
        0,
        [
          ['Tepat! Tidak bisa bergerak di kereta penuh sesak memicu rasa 大嫌[だいきら]い.', 'Correct! Not being able to move on a packed train matches 大嫌[だいきら]い.'],
          ['大好[だいす]き bertentangan dengan keluhan tidak bisa bergerak.', '大好[だいす]き contradicts complaining about being unable to move.'],
          ['素敵 berarti indah/menawan.', '素敵 means lovely.'],
          ['嬉しい berarti senang/gembira.', '嬉しい means happy/glad.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V245',
    meaning: ['mahir; pandai', 'skillful; good at'],
    usage: [
      'Memuji keterampilan orang lain dalam suatu bidang (料理が上手ですね = masakan Anda enak sekali!). Biasanya TIDAK dipakai untuk memuji diri sendiri; untuk diri sendiri gunakan 得意.',
      'Praises someone else’s skill (料理が上手ですね = you are great at cooking!). Normally avoided for oneself—use 得意 when talking about your own strengths.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]が上手[じょうず]だ', translation: ['mahir berbahasa Jepang', 'to be good at Japanese'] },
        { ja: '歌[うた]が上手[じょうず]な人[ひと]', translation: ['orang yang pandai bernyanyi', 'someone who sings well'] },
      ],
      trap: {
        wrong: ['私[わたし]は英語[えいご]が上手[じょうず]です (terkesan sombong)', '私[わたし]は英語[えいご]が上手[じょうず]です (sounds boastful)'],
        right: ['田中[たなか]さんは英語[えいご]が上手[じょうず]です / 私[わたし]は英語[えいご]が得意[とくい]です', '田中[たなか]さんは英語[えいご]が上手[じょうず]です / 私[わたし]は英語[えいご]が得意[とくい]です'],
        note: [
          'Dalam budaya kesopanan Jepang, 上手 dipakai untuk memuji orang lain; untuk bidang andalan diri sendiri, pakai 得意.',
          'In Japanese etiquette, 上手 praises others; to state your own strong suit without sounding boastful, use 得意.',
        ],
      },
      nuance: [
        {
          compareTerm: '得意',
          compareReading: 'とくい',
          diff: [
            '上手 = memuji keahlian orang lain (pakai が); 得意 = menyebut bidang yang menjadi kelebihan diri sendiri secara wajar.',
            '上手 praises another person’s skill; 得意 naturally describes your own strong point.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Memuji teman', 'Complimenting a friend'],
        ja: 'リンさんは漢字[かんじ]を書[か]くのがとても上手[じょうず]ですね。',
        translation: ['Lin sangat mahir menulis kanji ya!', 'You are really skillful at writing kanji, Lin!'],
      },
      {
        context: ['Di konser kecil', 'At a recital'],
        ja: '姉[あね]はバイオリンが上手[じょうず]です。',
        translation: ['Kakak perempuan saya mahir bermain biola.', 'My older sister is skilled at the violin.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 上手.', 'Choose the right reading and meaning for 上手.'],
        '上手',
        [
          ['じょうず — mahir; pandai', 'じょうず — skillful'],
          ['へた — mahir; pandai', 'へた — skillful'],
          ['うえて — tangan atas', 'うえて — upper hand'],
          ['とくい — kurang pandai', 'とくい — not good at'],
        ],
        0,
        [
          ['Benar! 上手 dibaca じょうず (jukujikun) dan berarti mahir.', 'Correct! 上手 is read じょうず and means skillful.'],
          ['へた adalah bacaan untuk 下手 (kurang mahir).', 'へた is the reading for 下手 (unskillful).'],
          ['上手 tidak dibaca うえて.', '上手 is never read うえて.'],
          ['とくい ditulis 得意 dan berarti pandai dalam suatu bidang.', 'とくい is written 得意 and means good at something.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih pujian yang paling tepat saat mencicipi masakan buatan teman.', 'Choose the best compliment when tasting a friend’s home cooking.'],
        'わあ、おいしい！マリアさんは本当[ほんとう]に料理[りょうり]が（　　）ですね。',
        [
          ['上手[じょうず]', '上手[じょうず]'],
          ['下手[へた]', '下手[へた]'],
          ['苦手[にがて]', '苦手[にがて]'],
          ['悪[わる]い', '悪[わる]い'],
        ],
        0,
        [
          ['Tepat! Memuji keterampilan orang lain memakai 上手[じょうず].', 'Correct! Complimenting someone else’s skill uses 上手[じょうず].'],
          ['下手 berarti tidak mahir (kasar bila diucapkan untuk orang lain).', '下手 means unskillful (rude when said to someone else).'],
          ['苦手 berarti kurang pandai/lemah di suatu hal.', '苦手 means weak at something.'],
          ['悪い berarti buruk.', '悪い means bad.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V246',
    meaning: ['tidak mahir; payah', 'unskillful; poor at'],
    usage: [
      'Lawan kata dari 上手, berstatus kata sifat-na dengan partikel が (絵が下手です). Aman dipakai untuk merendah soal diri sendiri, tetapi hindari mengucapkannya langsung kepada orang lain karena terdengar kasar.',
      'Antonym of 上手, a na-adjective taking が (絵が下手です). Fine for being humble about yourself, but avoid saying it directly to others as it sounds blunt.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '歌[うた]が下手[へた]だ', translation: ['tidak pandai bernyanyi', 'to be bad at singing'] },
        { ja: '字[じ]が下手[へた]だ', translation: ['tulisan tangannya kurang rapi', 'to have messy handwriting'] },
      ],
      nuance: [
        {
          compareTerm: '苦手',
          compareReading: 'にがて',
          diff: [
            '下手 = terus terang "tidak mahir/payah"; 苦手 = lebih halus ("kurang cocok / kurang jago"), jauh lebih sopan.',
            '下手 bluntly means "poor/bad at"; 苦手 is softer ("not my strong point") and much more polite.',
          ],
        },
      ],
      trap: {
        note: [
          '下手 adalah kata sifat-na yang mengambil partikel が (絵が下手です, 下手な人). Hindari melabeli orang lain 下手 karena terdengar kasar.',
          '下手 is a na-adjective taking が (絵が下手です, 下手な人). Avoid calling another person 下手 directly as it sounds blunt.',
        ],
        wrong: '歌[うた]を下手[へた]です',
        right: '歌[うた]が下手[へた]です',
      },
    },
    examples: [
      {
        context: ['Merendah saat karaoke', 'Being modest at karaoke'],
        ja: '私[わたし]は歌[うた]が下手[へた]なので、聞[き]くだけがいいです。',
        translation: ['Karena saya tidak pandai menyanyi, saya lebih suka mendengarkan saja.', 'I am bad at singing, so I would rather just listen.'],
      },
      {
        context: ['Belajar menulis', 'Practicing writing'],
        ja: 'まだ漢字[かんじ]が下手[へた]ですが、毎日[まいにち]練習[れんしゅう]しています。',
        translation: ['Tulisan kanji saya masih kurang mahir, tetapi saya berlatih setiap hari.', 'I am still poor at writing kanji, but I practice every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan dan arti yang tepat untuk 下手.', 'Choose the correct reading and meaning of 下手.'],
        '下手',
        [
          ['へた — kurang mahir', 'へた — unskillful'],
          ['じょうず — mahir', 'じょうず — skillful'],
          ['したて — di bawah tangan', 'したて — underhand'],
          ['にがて — sangat suka', 'にがて — really like'],
        ],
        0,
        [
          ['Benar! 下手 dibaca へた dan berarti kurang mahir.', 'Correct! 下手 is read へた and means unskillful.'],
          ['じょうず adalah 上手 (mahir).', 'じょうず is 上手 (skillful).'],
          ['Dalam arti "tidak mahir", 下手 dibaca へた, bukan したて.', 'Meaning "unskillful", 下手 is read へた, not したて.'],
          ['にがて ditulis 苦手 (kurang pandai/kurang cocok).', 'にがて is written 苦手 (weak at).'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat merendah tentang diri sendiri berikut.', 'Complete this modest remark about oneself.'],
        '絵[え]を描[か]くのは好[す]きですが、まだとても（　　）です。',
        [
          ['下手[へた]', '下手[へた]'],
          ['有名[ゆうめい]', '有名[ゆうめい]'],
          ['便利[べんり]', '便利[べんり]'],
          ['静[しず]か', '静[しず]か'],
        ],
        0,
        [
          ['Tepat! "Suka menggambar, tapi masih sangat 下手[へた] (belum mahir)".', 'Correct! "I like drawing, though I am still very 下手[へた] (unskillful)."'],
          ['有名 berarti terkenal.', '有名 means famous.'],
          ['便利 berarti praktis.', '便利 means convenient.'],
          ['静か berarti tenang/sepi.', '静か means quiet.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V247',
    meaning: ['pandai dalam; jago di bidang', 'good at; strong suit'],
    usage: [
      'Menyatakan bidang keahlian atau mata pelajaran andalan (sering dipakai untuk diri sendiri tanpa terkesan sombong, misalnya 数学が得意です). Termasuk kata sifat-na dengan partikel が.',
      'Expresses a strong point or area of confidence (naturally used about oneself without sounding boastful, e.g. 数学が得意です). Na-adjective taking が.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '得意[とくい]な料理[りょうり]', translation: ['masakan andalan', 'signature dish / specialty'] },
        { ja: '英語[えいご]が得意[とくい]だ', translation: ['pandai bahasa Inggris', 'to be good at English'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara singkat', 'Short interview'],
        ja: '私[わたし]はパソコンを使[つか]う仕事[しごと]が得意[とくい]です。',
        translation: ['Saya pandai dalam pekerjaan yang menggunakan komputer.', 'I am good at work that involves using a computer.'],
      },
      {
        context: ['Berbagi resep', 'Sharing recipes'],
        ja: 'カレーは私[わたし]の一番[いちばん]得意[とくい]な料理[りょうり]です。',
        translation: ['Kari adalah masakan andalan utama saya.', 'Curry is my number-one specialty dish.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 得意[とくい].', 'Choose the right meaning for 得意[とくい].'],
        '得意[とくい]',
        [
          ['pandai dalam; bidang andalan', 'good at; strong suit'],
          ['lemah dalam suatu bidang', 'weak at something'],
          ['membosankan', 'boring'],
          ['tidak praktis', 'inconvenient'],
        ],
        0,
        [
          ['Benar! 得意[とくい] berarti pandai/andalan dalam suatu bidang.', 'Correct! 得意[とくい] means good at or strong suit.'],
          ['Lemah dalam suatu bidang adalah 苦手[にがて].', 'Weak at something is 苦手[にがて].'],
          ['Membosankan adalah つまらない.', 'Boring is つまらない.'],
          ['Tidak praktis adalah 不便[ふべん].', 'Inconvenient is 不便[ふべん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang paling wajar saat menyebut kelebihan diri sendiri di wawancara.', 'Choose the most natural word for describing your own strength in an interview.'],
        '私[わたし]は人[ひと]と話[はな]すことが（　　）です。',
        [
          ['得意[とくい]', '得意[とくい]'],
          ['上手[じょうず]', '上手[じょうず]'],
          ['古[ふる]い', '古[ふる]い'],
          ['安[やす]い', '安[やす]い'],
        ],
        0,
        [
          ['Tepat! 得意[とくい] adalah pilihan wajar dan tidak sombong untuk menyebut keunggulan diri sendiri.', 'Correct! 得意[とくい] is the natural, modest choice for stating your own strength.'],
          ['上手 biasanya dipakai memuji orang lain, bukan diri sendiri.', '上手 is normally used to praise others, not yourself.'],
          ['古い berarti lama/tua (benda).', '古い means old (for things).'],
          ['安い berarti murah.', '安い means cheap.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V248',
    meaning: ['kurang pandai; kurang suka (halus)', 'not good at; weak at; not fond of'],
    usage: [
      'Lawan kata dari 得意. Menyatakan kelemahan dalam suatu keterampilan (数学が苦手) atau ketidaksukaan secara halus terhadap makanan/situasi (辛い食べ物が苦手). Memakai partikel が.',
      'Antonym of 得意. Expresses being weak at a skill (数学が苦手) or politely disliking food/situations (辛い食べ物が苦手). Takes が.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '漢字[かんじ]が苦手[にがて]だ', translation: ['kurang mahir kanji', 'to be weak at kanji'] },
        { ja: '辛[から]いものが苦手[にがて]だ', translation: ['kurang tahan makanan pedas', 'not good with spicy food'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: 'すみません、私[わたし]は辛[から]い食べ物[たべもの]が少[すこ]し苦手[にがて]です。',
        translation: ['Maaf, saya agak kurang tahan dengan makanan pedas.', 'Excuse me, I am not very good with spicy food.'],
      },
      {
        context: ['Obrolan pelajaran', 'Chatting about school subjects'],
        ja: '歴史[れきし]は好[す]きですが、数学[すうがく]は苦手[にがて]です。',
        translation: ['Saya suka sejarah, tetapi kurang pandai di matematika.', 'I like history, but I am weak at math.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 苦手[にがて].', 'Choose the right meaning for 苦手[にがて].'],
        '苦手[にがて]',
        [
          ['kurang pandai / kurang cocok (halus)', 'not good at / not fond of (soft)'],
          ['sangat pandai / andalan', 'strong suit'],
          ['sangat terkenal', 'very famous'],
          ['sangat indah', 'very lovely'],
        ],
        0,
        [
          ['Benar! 苦手[にがて] menyatakan kelemahan atau ketidaksukaan secara halus.', 'Correct! 苦手[にがて] politely expresses weakness or dislike.'],
          ['Andalan adalah 得意[とくい] (lawan katanya).', 'Strong suit is 得意[とくい] (its antonym).'],
          ['Terkenal adalah 有名[ゆうめい].', 'Famous is 有名[ゆうめい].'],
          ['Indah adalah 素敵[すてき].', 'Lovely is 素敵[すてき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih ungkapan paling halus untuk menolak makanan yang terlalu pedas di depan tuan rumah.', 'Choose the politest word to decline spicy food in front of a host.'],
        'すみません、辛[から]い料理[りょうり]はちょっと（　　）なんです。',
        [
          ['苦手[にがて]', '苦手[にがて]'],
          ['大嫌[だいきら]い', '大嫌[だいきら]い'],
          ['悪[わる]い', '悪[わる]い'],
          ['つまらない', 'つまらない'],
        ],
        0,
        [
          ['Tepat! ちょっと苦手 adalah cara khas Jepang menolak makanan dengan sangat sopan.', 'Correct! ちょっと苦手 is the classic polite Japanese way to decline food.'],
          ['大嫌い terlalu keras dan kurang sopan kepada tuan rumah.', '大嫌い is too blunt and impolite to a host.'],
          ['悪い berarti buruk.', '悪い means bad.'],
          ['つまらない berarti membosankan.', 'つまらない means boring.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V249',
    meaning: ['menarik; seru; lucu', 'interesting; fun; funny'],
    usage: [
      'Menyatakan sesuatu yang memikat perhatian (buku, film, pelajaran) sekaligus orang atau cerita yang lucu/menghibur. Lawan katanya adalah つまらない.',
      'Describes something engaging (books, movies, classes) as well as a funny person or joke. Antonym is つまらない.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '面白[おもしろ]い映画[えいが]', translation: ['film yang seru/menarik', 'an interesting movie'] },
        { ja: '面白[おもしろ]い話[はなし]', translation: ['cerita yang lucu/menarik', 'a funny/interesting story'] },
      ],
    },
    examples: [
      {
        context: ['Rekomendasi buku', 'Book recommendation'],
        ja: 'この小説[しょうせつ]はとても面白[おもしろ]いので、ぜひ読[よ]んでみてください。',
        translation: ['Novel ini sangat menarik, jadi cobalah membacanya.', 'This novel is really interesting, so please give it a read.'],
      },
      {
        context: ['Kesan tentang guru', 'Impression of a teacher'],
        ja: '山田[やまだ]先生[せんせい]の授業[じゅぎょう]はいつも面白[おもしろ]いです。',
        translation: ['Pelajaran Pak Guru Yamada selalu menarik.', 'Professor Yamada’s classes are always interesting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata sifat 面白[おもしろ]い?', 'What does 面白[おもしろ]い mean?'],
        '面白[おもしろ]い',
        [
          ['menarik; lucu', 'interesting; funny'],
          ['membosankan', 'boring'],
          ['sedih', 'sad'],
          ['mahal', 'expensive'],
        ],
        0,
        [
          ['Benar! 面白[おもしろ]い berarti menarik, seru, atau lucu.', 'Correct! 面白[おもしろ]い means interesting or funny.'],
          ['Membosankan adalah つまらない.', 'Boring is つまらない.'],
          ['Sedih adalah 悲[かな]しい.', 'Sad is 悲[かな]しい.'],
          ['Mahal adalah 高[たか]い.', 'Expensive is 高[たか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ulasan film yang sangat direkomendasikan ini.', 'Complete this enthusiastic movie review.'],
        '昨日[きのう]見[み]たアニメはストーリーがとても（　　）かったです。',
        [
          ['面白[おもしろ]', '面白[おもしろ]'],
          ['つまらな', 'つまらな'],
          ['悲[かな]し', '悲[かな]し'],
          ['短[みじか]', '短[みじか]'],
        ],
        0,
        [
          ['Tepat! 面白かったです berarti tadi sangat seru/menarik.', 'Correct! 面白かったです means it was very interesting.'],
          ['つまらなかった berarti membosankan.', 'つまらなかった means boring.'],
          ['悲しかった berarti sedih.', '悲しかった means sad.'],
          ['短かった berarti pendek.', '短かった means short.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V250',
    meaning: ['membosankan; tidak menarik', 'boring; dull'],
    usage: [
      'Lawan kata dari 面白い. Menggambarkan film, buku, atau acara yang monoton dan tidak memikat. Sering ditulis seluruhnya dalam hiragana.',
      'Antonym of 面白い. Describes a movie, book, or event that feels dull or uninteresting. Usually written entirely in hiragana.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: 'つまらない映画[えいが]', translation: ['film yang membosankan', 'a boring movie'] },
        { ja: 'つまらない仕事[しごと]', translation: ['pekerjaan yang monoton', 'a dull job'] },
      ],
    },
    examples: [
      {
        context: ['Pulang dari bioskop', 'Leaving the theater'],
        ja: '期待[きたい]していましたが、その映画[えいが]は少[すこ]しつまらなかったです。',
        translation: ['Saya sempat berharap banyak, tetapi film itu agak membosankan.', 'I had high hopes, but the movie was a bit boring.'],
      },
      {
        context: ['Hari libur di rumah', 'Bored at home'],
        ja: '雨[あめ]で外[そと]へ出[で]られないと、一日[いちにち]がつまらないです。',
        translation: ['Kalau hujan dan tidak bisa keluar rumah, seharian terasa membosankan.', 'When rain keeps me indoors, the whole day feels boring.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk つまらない.', 'Choose the right meaning for つまらない.'],
        'つまらない',
        [
          ['membosankan', 'boring'],
          ['menyenangkan', 'fun'],
          ['menarik; lucu', 'interesting; funny'],
          ['mudah', 'easy'],
        ],
        0,
        [
          ['Benar! つまらない berarti membosankan.', 'Correct! つまらない means boring.'],
          ['Menyenangkan adalah 楽[たの]しい.', 'Fun is 楽[たの]しい.'],
          ['Menarik/lucu adalah 面白[おもしろ]い.', 'Interesting/funny is 面白[おもしろ]い.'],
          ['Mudah adalah 易[やさ]しい.', 'Easy is 易[やさ]しい.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang cocok saat seseorang mengantuk di tengah acara.', 'Choose the word that fits someone getting sleepy during a dull event.'],
        '話[はなし]が長[なが]くて（　　）ので、眠[ねむ]くなりました。',
        [
          ['つまらない', 'つまらない'],
          ['面白[おもしろ]い', '面白[おもしろ]い'],
          ['楽[たの]しい', '楽[たの]しい'],
          ['嬉[うれ]しい', '嬉[うれ]しい'],
        ],
        0,
        [
          ['Tepat! Pembicaraan yang panjang dan つまらない (membosankan) membuat mengantuk.', 'Correct! A long, boring (つまらない) talk makes you sleepy.'],
          ['面白い (menarik) biasanya membuat tetap terjaga.', '面白い (interesting) would keep you awake.'],
          ['楽しい berarti menyenangkan.', '楽しい means fun.'],
          ['嬉しい berarti senang/gembira.', '嬉しい means happy/glad.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V251',
    meaning: ['menyenangkan; seru', 'fun; enjoyable'],
    usage: [
      'Menyatakan pengalaman atau kegiatan yang terasa asyik dan menyenangkan (pesta, wisata, mengobrol bersama teman). Berbeda dari 嬉しい yang lebih ke rasa senang menerima kabar/hadiah.',
      'Describes an experience or activity that is enjoyable (a party, trip, hanging out). Differs from 嬉しい, which expresses personal gladness at news or a gift.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '楽[たの]しい時間[じかん]', translation: ['waktu yang menyenangkan', 'a fun time'] },
        { ja: '楽[たの]しい旅行[りょこう]', translation: ['perjalanan yang seru', 'an enjoyable trip'] },
      ],
      nuance: [
        {
          compareTerm: '嬉しい',
          compareReading: 'うれしい',
          diff: [
            '楽しい = seru/menyenangkan karena kegiatan (pesta, perjalanan); 嬉しい = bahagia/bersyukur karena suatu hasil, hadiah, atau kabar baik.',
            '楽しい describes a fun activity or time; 嬉しい describes feeling glad or touched by good news or a gift.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Seusai berkumpul', 'After a hangout'],
        ja: '今日[きょう]は皆[みな]さんと話[はな]せて、とても楽[たの]しかったです。',
        translation: ['Hari ini bisa mengobrol bersama semuanya sangat menyenangkan.', 'Being able to chat with everyone today was so much fun.'],
      },
      {
        context: ['Liburan ke Jepang', 'Trip to Japan'],
        ja: '京都[きょうと]旅行[りょこう]は毎日[まいにち]が楽[たの]しい思[おも]い出[で]になりました。',
        translation: ['Perjalanan ke Kyoto menjadi kenangan menyenangkan setiap harinya.', 'Every day of the Kyoto trip became a fun memory.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 楽[たの]しい.', 'Choose the right meaning for 楽[たの]しい.'],
        '楽[たの]しい',
        [
          ['menyenangkan; seru', 'fun; enjoyable'],
          ['sulit', 'difficult'],
          ['sedih', 'sad'],
          ['buruk', 'bad'],
        ],
        0,
        [
          ['Benar! 楽[たの]しい berarti menyenangkan atau seru.', 'Correct! 楽[たの]しい means fun or enjoyable.'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
          ['Sedih adalah 悲[かな]しい.', 'Sad is 悲[かな]しい.'],
          ['Buruk adalah 悪[わる]い.', 'Bad is 悪[わる]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata sifat yang paling pas untuk menggambarkan pesta bersama teman.', 'Choose the adjective that best describes a lively party with friends.'],
        '友達[ともだち]とのパーティーはとても（　　）かったです。',
        [
          ['楽[たの]し', '楽[たの]し'],
          ['難[むずか]し', '難[むずか]し'],
          ['安[やす]', '安[やす]'],
          ['低[ひく]', '低[ひく]'],
        ],
        0,
        [
          ['Tepat! 楽しかった menggambarkan pesta yang seru dan menyenangkan.', 'Correct! 楽しかった describes a fun, enjoyable party.'],
          ['難しかった berarti sulit.', '難しかった means difficult.'],
          ['安かった berarti murah.', '安かった means cheap.'],
          ['低かった berarti rendah.', '低かった means low.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V252',
    meaning: ['gembira; senang; bahagia', 'happy; glad; pleased'],
    usage: [
      'Menyatakan rasa gembira pribadi saat menerima hadiah, pujian, kabar baik, atau lulus ujian. Biasanya digunakan untuk perasaan diri sendiri (untuk orang lain di akhir kalimat: 嬉しそうだ).',
      'Expresses personal gladness upon receiving a gift, praise, good news, or passing an exam. Typically describes the speaker’s own feeling.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '本当[ほんとう]に嬉[うれ]しい', translation: ['benar-benar senang', 'truly glad'] },
        { ja: '嬉[うれ]しいニュース', translation: ['kabar gembira', 'happy news'] },
      ],
    },
    examples: [
      {
        context: ['Menerima kado', 'Receiving a gift'],
        ja: '誕生日のプレゼントをもらって、とても嬉[うれ]しかったです。',
        translation: ['Saya sangat gembira menerima hadiah ulang tahun.', 'I was so happy to receive a birthday present.'],
      },
      {
        context: ['Lulus ujian', 'Passing an exam'],
        ja: 'JLPTに合格[ごうかく]できて、本当[ほんとう]に嬉[うれ]しいです！',
        translation: ['Saya benar-benar senang bisa lulus JLPT!', 'I am truly glad that I passed the JLPT!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 嬉[うれ]しい?', 'What does 嬉[うれ]しい mean?'],
        '嬉[うれ]しい',
        [
          ['gembira; senang', 'happy; glad'],
          ['sedih', 'sad'],
          ['membosankan', 'boring'],
          ['murah', 'cheap'],
        ],
        0,
        [
          ['Benar! 嬉[うれ]しい berarti gembira atau senang.', 'Correct! 嬉[うれ]しい means happy or glad.'],
          ['Sedih adalah 悲[かな]しい (lawan katanya).', 'Sad is 悲[かな]しい (its antonym).'],
          ['Membosankan adalah つまらない.', 'Boring is つまらない.'],
          ['Murah adalah 安[やす]い.', 'Cheap is 安[やす]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih ungkapan yang tepat saat teman membantu atau memberi kejutan.', 'Choose the right feeling when a friend gives you a thoughtful gift.'],
        'こんな素敵[すてき]な花[はな]をありがとう！すごく（　　）です。',
        [
          ['嬉[うれ]しい', '嬉[うれ]しい'],
          ['悲[かな]しい', '悲[かな]しい'],
          ['難[むずか]しい', '難[むずか]しい'],
          ['古[ふる]い', '古[ふる]い'],
        ],
        0,
        [
          ['Tepat! Menerima hadiah indah menimbulkan perasaan 嬉[うれ]しい (gembira/terharu senang).', 'Correct! Receiving lovely flowers makes you feel 嬉[うれ]しい (glad/happy).'],
          ['悲しい berarti sedih.', '悲しい means sad.'],
          ['難しい berarti sulit.', '難しい means difficult.'],
          ['古い berarti lama/usang.', '古い means old (thing).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V253',
    meaning: ['sedih', 'sad; sorrowful'],
    usage: [
      'Lawan kata dari 嬉しい. Dipakai untuk perasaan sedih diri sendiri maupun cerita, lagu, atau adegan film yang mengharukan dan menyedihkan (悲しい映画).',
      'Antonym of 嬉しい. Used both for personal sadness and for moving, sad stories, songs, or films (悲しい映画).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '悲[かな]しい話[はなし]', translation: ['cerita yang menyedihkan', 'a sad story'] },
        { ja: '悲[かな]しい気持[きも]ち', translation: ['perasaan sedih', 'a sad feeling'] },
      ],
    },
    examples: [
      {
        context: ['Berpisah dengan teman', 'Saying goodbye'],
        ja: '親友[しんゆう]が国[くに]へ帰[かえ]るので、とても悲[かな]しいです。',
        translation: ['Karena sahabat saya pulang ke negaranya, saya sangat sedih.', 'My best friend is returning to their home country, so I am very sad.'],
      },
      {
        context: ['Menonton drama', 'Watching a drama'],
        ja: 'その映画[えいが]の最後[さいご]は悲[かな]しくて泣[な]いてしまいました。',
        translation: ['Akhir film itu begitu sedih sampai saya menangis.', 'The ending of that movie was so sad that I ended up crying.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 悲[かな]しい.', 'Choose the correct meaning of 悲[かな]しい.'],
        '悲[かな]しい',
        [
          ['sedih', 'sad'],
          ['gembira', 'happy'],
          ['baik hati', 'kind'],
          ['mudah', 'easy'],
        ],
        0,
        [
          ['Benar! 悲[かな]しい berarti sedih.', 'Correct! 悲[かな]しい means sad.'],
          ['Gembira adalah 嬉[うれ]しい.', 'Happy is 嬉[うれ]しい.'],
          ['Baik hati adalah 優[やさ]しい.', 'Kind is 優[やさ]しい.'],
          ['Mudah adalah 易[やさ]しい.', 'Easy is 易[やさ]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hewan peliharaan yang hilang berikut.', 'Complete this sentence about losing a beloved pet.'],
        '大切[たいせつ]な猫[ねこ]がいなくなって、とても（　　）です。',
        [
          ['悲[かな]しい', '悲[かな]しい'],
          ['楽[たの]しい', '楽[たの]しい'],
          ['便利[べんり]', '便利[べんり]'],
          ['賑[にぎ]やか', '賑[にぎ]やか'],
        ],
        0,
        [
          ['Tepat! Kehilangan kucing kesayangan membuat hati 悲[かな]しい (sedih).', 'Correct! Losing a beloved cat makes one feel 悲[かな]しい (sad).'],
          ['楽しい berarti menyenangkan.', '楽しい means fun.'],
          ['便利 berarti praktis.', '便利 means convenient.'],
          ['賑やか berarti ramai.', '賑やか means lively.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V254',
    meaning: ['sulit; sukar', 'difficult; hard'],
    usage: [
      'Menyatakan sesuatu yang sukar dipahami, dikerjakan, atau diselesaikan (ujian, kanji, tata bahasa). Lawan katanya adalah 易しい atau 簡単 (mudah).',
      'Describes something hard to understand, solve, or accomplish (exams, kanji, grammar). Antonyms are 易しい or 簡単 (easy).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '難[むずか]しい問題[もんだい]', translation: ['soal yang sulit', 'a difficult problem'] },
        { ja: '難[むずか]しい漢字[かんじ]', translation: ['kanji yang sulit', 'difficult kanji'] },
      ],
    },
    examples: [
      {
        context: ['Seusai ujian', 'After an exam'],
        ja: '今日[きょう]のテストは昨日[きのう]よりずっと難[むずか]しかったです。',
        translation: ['Ujian hari ini jauh lebih sulit daripada kemarin.', 'Today’s test was much harder than yesterday’s.'],
      },
      {
        context: ['Belajar bahasa', 'Learning Japanese'],
        ja: '日本語[にほんご]の敬語[けいご]は少[すこ]し難[むずか]しいですが、面白[おもしろ]いです。',
        translation: ['Bahasa hormat Jepang agak sulit, tetapi menarik.', 'Japanese honorifics are a bit difficult, yet interesting.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 難[むずか]しい?', 'What does 難[むずか]しい mean?'],
        '難[むずか]しい',
        [
          ['sulit; sukar', 'difficult'],
          ['mudah', 'easy'],
          ['baru', 'new'],
          ['pendek', 'short'],
        ],
        0,
        [
          ['Benar! 難[むずか]しい berarti sulit atau sukar.', 'Correct! 難[むずか]しい means difficult.'],
          ['Mudah adalah 易[やさ]しい.', 'Easy is 易[やさ]しい.'],
          ['Baru adalah 新[あたら]しい.', 'New is 新[あたら]しい.'],
          ['Pendek adalah 短[みじか]い.', 'Short is 短[みじか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk kalimat tentang buku yang penuh istilah asing.', 'Choose the right word for a book full of unfamiliar words.'],
        '知[し]らない言葉[ことば]が多[おお]くて、この本[ほん]はとても（　　）です。',
        [
          ['難[むずか]しい', '難[むずか]しい'],
          ['易[やさ]しい', '易[やさ]しい'],
          ['安[やす]い', '安[やす]い'],
          ['短[みじか]い', '短[みじか]い'],
        ],
        0,
        [
          ['Tepat! Banyak kata tak dikenal membuat bukunya 難[むずか]しい (sulit).', 'Correct! Many unfamiliar words make the book 難[むずか]しい (difficult).'],
          ['易しい berarti mudah, kebalikannya.', '易しい means easy, the opposite.'],
          ['安い berarti murah.', '安い means cheap.'],
          ['短い berarti pendek.', '短い means short.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V255',
    meaning: ['mudah; gampang', 'easy; simple'],
    usage: [
      'Lawan kata dari 難しい (sulit). Bacaannya sama persis dengan 優しい (baik hati): やさしい! Bedakan melalui kanji 易 (mudah) dan konteks soal/tugas.',
      'Antonym of 難しい (difficult). Pronounced identically to 優しい (kind): やさしい! Distinguish them via the kanji 易 (easy) and task/problem context.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '易[やさ]しい日本語[にほんご]', translation: ['bahasa Jepang yang mudah dipahami', 'easy/plain Japanese'] },
        { ja: '易[やさ]しいテスト', translation: ['ujian yang mudah', 'an easy test'] },
      ],
      trap: {
        note: [
          '易しい dan 優しい sama-sama dibaca やさしい! 易しい (kanji 易) = mudah (lawan 難しい); 優しい (kanji 優) = baik hati / lembut.',
          'Both 易しい and 優しい are read やさしい! 易しい (易) means easy (opposite 難しい); 優しい (優) means kind/gentle.',
        ],
      },
      nuance: [
        {
          compareTerm: '優しい',
          compareReading: 'やさしい',
          diff: [
            '易しい = mudah/sederhana (untuk soal, buku, penjelasan); 優しい = baik hati/ramah/lembut (untuk sifat orang).',
            '易しい means easy/simple (for tests, books, explanations); 優しい means kind/gentle (for a person’s character).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Memilih buku bacaan', 'Picking a reader'],
        ja: 'これは初心者[しょしんしゃ]のための易[やさ]しい本[ほん]です。',
        translation: ['Ini buku yang mudah untuk pemula.', 'This is an easy book for beginners.'],
      },
      {
        context: ['Menilai soal', 'Evaluating a quiz'],
        ja: '第一問[だいいちもん]はとても易[やさ]しかったので、すぐ分[わ]かりました。',
        translation: ['Soal pertama sangat mudah sehingga saya langsung mengerti.', 'The first question was very easy, so I understood it right away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk kanji 易[やさ]しい.', 'Choose the exact meaning of the kanji 易[やさ]しい.'],
        '易[やさ]しい',
        [
          ['mudah; gampang', 'easy; simple'],
          ['baik hati; ramah', 'kind; gentle'],
          ['sulit; rumit', 'difficult'],
          ['ramai; meriah', 'lively'],
        ],
        0,
        [
          ['Benar! Kanji 易[やさ]しい berarti mudah.', 'Correct! The kanji 易[やさ]しい means easy.'],
          ['Baik hati ditulis dengan kanji 優[やさ]しい.', 'Kind is written with the kanji 優[やさ]しい.'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
          ['Ramai adalah 賑[にぎ]やか.', 'Lively is 賑[にぎ]やか.'],
        ],
        { hideFurigana: true, skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih kanji yang tepat untuk ungkapan "ujiannya mudah".', 'Choose the right kanji for "the test was easy."'],
        '今日[きょう]のテストは（　　）かったです。',
        [
          ['易[やさ]し', '易[やさ]し'],
          ['優[やさ]し', '優[やさ]し'],
          ['悲[かな]し', '悲[かな]し'],
          ['高[たか]', '高[たか]'],
        ],
        0,
        [
          ['Tepat! Untuk ujian/soal yang mudah dipakai kanji 易[やさ]しい.', 'Correct! An easy test uses the kanji 易[やさ]しい.'],
          ['優しい berarti baik hati/lembut, bukan mudah untuk ujian.', '優しい means kind/gentle, not easy for an exam.'],
          ['悲しい berarti sedih.', '悲しい means sad.'],
          ['高い berarti mahal/tinggi.', '高い means expensive/high.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V256',
    meaning: ['baik hati; ramah; lembut', 'kind; gentle; warm-hearted'],
    usage: [
      'Menggambarkan sifat orang yang penuh perhatian, ramah, dan lembut (優しい先生, 優しい声). Bacaannya sama dengan 易しい (mudah), yakni やさしい.',
      'Describes a person who is caring, gentle, and warm-hearted (優しい先生, 優しい声). Shares the reading やさしい with 易しい (easy).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '優[やさ]しい人[ひと]', translation: ['orang yang baik hati', 'a kind person'] },
        { ja: '子供[こども]に優[やさ]しい', translation: ['lembut terhadap anak-anak', 'gentle with children'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan guru', 'Talking about a teacher'],
        ja: '木村[きむら]先生[せんせい]はいつも優[やさ]しく教[おし]えてくれます。',
        translation: ['Ibu Guru Kimura selalu mengajar dengan lembut dan ramah.', 'Professor Kimura always teaches us kindly.'],
      },
      {
        context: ['Sifat teman', 'Describing a friend'],
        ja: '困[こま]ったときに助[たす]けてくれる優[やさ]しい友達[ともだち]です。',
        translation: ['Dia teman yang baik hati yang menolong saat saya kesulitan.', 'They are a kind friend who helps when I am in trouble.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk kanji 優[やさ]しい.', 'Choose the right meaning for the kanji 優[やさ]しい.'],
        '優[やさ]しい',
        [
          ['baik hati; lembut', 'kind; gentle'],
          ['mudah dikerjakan', 'easy to do'],
          ['sulit dipahami', 'hard to understand'],
          ['terkenal sekali', 'very famous'],
        ],
        0,
        [
          ['Benar! Kanji 優[やさ]しい berarti baik hati atau lembut.', 'Correct! The kanji 優[やさ]しい means kind or gentle.'],
          ['Mudah dikerjakan ditulis 易[やさ]しい.', 'Easy is written 易[やさ]しい.'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
          ['Terkenal adalah 有名[ゆうめい].', 'Famous is 有名[ゆうめい].'],
        ],
        { hideFurigana: true, skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk memuji sikap lembut seorang kakak.', 'Choose the right word to praise a caring older sister.'],
        'お姉[ねえ]さんは誰[だれ]にでも（　　）人[ひと]です。',
        [
          ['優[やさ]しい', '優[やさ]しい'],
          ['易[やさ]しい', '易[やさ]しい'],
          ['不便[ふべん]な', '不便[ふべん]な'],
          ['短[みじか]い', '短[みじか]い'],
        ],
        0,
        [
          ['Tepat! 優しい人 berarti orang yang baik hati kepada siapa saja.', 'Correct! 優しい人 means a person who is kind to everyone.'],
          ['易しい berarti mudah (untuk soal/materi), bukan sifat baik hati.', '易しい means easy (for problems), not kind-hearted.'],
          ['不便な berarti tidak praktis.', '不便な means inconvenient.'],
          ['短い berarti pendek.', '短い means short.'],
        ],
        { skill: 'nuance' },
      ),
    ],
  },
  {
    id: 'V257',
    meaning: ['baru', 'new; fresh'],
    usage: [
      'Menyatakan benda, bangunan, pakaian, teman, atau ide yang baru. Lawan katanya adalah 古い (lama/usang).',
      'Describes a new object, building, outfit, friend, or idea. Antonym is 古い (old).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '新[あたら]しい靴[くつ]', translation: ['sepatu baru', 'new shoes'] },
        { ja: '新[あたら]しい仕事[しごと]', translation: ['pekerjaan baru', 'a new job'] },
      ],
      kanjiLinks: [{ character: '新', meaning: ['baru', 'new'] }],
    },
    examples: [
      {
        context: ['Berbelanja gadget', 'Buying electronics'],
        ja: '昨日[きのう]、新[あたら]しいスマートフォンを買[か]いました。',
        translation: ['Kemarin saya membeli ponsel pintar baru.', 'Yesterday I bought a new smartphone.'],
      },
      {
        context: ['Semester baru', 'New semester'],
        ja: '大学[だいがく]で新[あたら]しい友達[ともだち]がたくさんできました。',
        translation: ['Saya mendapatkan banyak teman baru di universitas.', 'I made many new friends at university.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 新[あたら]しい?', 'What does 新[あたら]しい mean?'],
        '新[あたら]しい',
        [
          ['baru', 'new'],
          ['lama; tua (benda)', 'old (thing)'],
          ['besar', 'big'],
          ['kecil', 'small'],
        ],
        0,
        [
          ['Benar! 新[あたら]しい berarti baru.', 'Correct! 新[あたら]しい means new.'],
          ['Lama/usang adalah 古[ふる]い.', 'Old (thing) is 古[ふる]い.'],
          ['Besar adalah 大[おお]きい.', 'Big is 大[おお]きい.'],
          ['Kecil adalah 小[ちい]さい.', 'Small is 小[ちい]さい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang gedung yang baru selesai dibangun bulan lalu.', 'Complete this sentence about a building finished just last month.'],
        '先月[せんげつ]できたばかりなので、この図書館[としょかん]はとても（　　）です。',
        [
          ['新[あたら]しい', '新[あたら]しい'],
          ['古[ふる]い', '古[ふる]い'],
          ['悲[かな]しい', '悲[かな]しい'],
          ['悪[わる]い', '悪[わる]い'],
        ],
        0,
        [
          ['Tepat! Baru selesai bulan lalu berarti gedungnya sangat 新[あたら]しい (baru).', 'Correct! Finished last month means the library is very 新[あたら]しい (new).'],
          ['古い berarti lama/tua, bertentangan dengan 先月できたばかり.', '古い means old, contradicting "just built last month".'],
          ['悲しい berarti sedih.', '悲しい means sad.'],
          ['悪い berarti buruk.', '悪い means bad.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V258',
    meaning: ['lama; tua (khusus benda/bangunan)', 'old (for things/places, not people)'],
    usage: [
      'Menyatakan usia lama pada benda, bangunan, kuil, atau foto. JANGAN pernah dipakai untuk usia manusia (untuk orang tua gunakan お年寄り atau 年上).',
      'Describes age in objects, buildings, temples, or photos. NEVER use it for a person’s age (use お年寄り or 年上 for people).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '古[ふる]いお寺[てら]', translation: ['kuil tua / bersejarah', 'an old temple'] },
        { ja: '古[ふる]い写真[しゃしん]', translation: ['foto lama', 'an old photograph'] },
      ],
      trap: {
        wrong: ['古[ふる]い人[ひと] (untuk menyebut orang lanjut usia)', '古[ふる]い人[ひと] (for an elderly person)'],
        right: ['お年寄[としよ]り / 古[ふる]い建物[たてもの]', 'お年寄[としよ]り / 古[ふる]い建物[たてもの]'],
        note: [
          '古い hanya untuk benda, bangunan, atau kebiasaan lama—tidak pernah dipakai untuk menyebut umur manusia.',
          '古い is only for objects, buildings, or old customs—never for a person’s age.',
        ],
      },
      kanjiLinks: [{ character: '古', meaning: ['lama; kuno', 'old; ancient'] }],
    },
    examples: [
      {
        context: ['Wisata sejarah', 'Historical sightseeing'],
        ja: '奈良[なら]には千年[せんねん]以上[いじょう]前[まえ]の古[ふる]いお寺[てら]があります。',
        translation: ['Di Nara ada kuil tua yang berusia lebih dari seribu tahun.', 'In Nara there are old temples from over a thousand years ago.'],
      },
      {
        context: ['Merapikan lemari', 'Tidying a closet'],
        ja: '古[ふる]いパソコンが壊[こわ]れたので、新[あたら]しいのを買[か]いました。',
        translation: ['Karena laptop lama saya rusak, saya membeli yang baru.', 'My old computer broke, so I bought a new one.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan kata 古[ふる]い tepat digunakan?', 'When is 古[ふる]い used appropriately?'],
        '古[ふる]い',
        [
          ['benda, bangunan, atau foto yang sudah lama', 'old objects, buildings, or photos'],
          ['menyebut kakek atau nenek yang berusia 80 tahun', 'describing an 80-year-old grandfather'],
          ['menyebut pakaian yang baru dibeli kemarin', 'describing clothes bought yesterday'],
          ['menyebut harga barang yang mahal', 'describing an expensive item'],
        ],
        0,
        [
          ['Benar! 古[ふる]い khusus untuk benda, bangunan, atau hal-hal non-manusia.', 'Correct! 古[ふる]い is specifically for old things, buildings, or places.'],
          ['Untuk usia manusia jangan memakai 古い.', 'Never use 古い for a person’s age.'],
          ['Baru dibeli adalah 新[あたら]しい.', 'Newly bought is 新[あたら]しい.'],
          ['Mahal adalah 高[たか]い.', 'Expensive is 高[たか]い.'],
        ],
        { hideFurigana: true, skill: 'nuance' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bangunan bersejarah di Kyoto berikut.', 'Complete this sentence about historic buildings in Kyoto.'],
        '京都[きょうと]にはきれいなお寺[てら]や（　　）家[いえ]が多[おお]いです。',
        [
          ['古[ふる]い', '古[ふる]い'],
          ['若[わか]い', '若[わか]い'],
          ['嬉[うれ]しい', '嬉[うれ]しい'],
          ['上手[じょうず]な', '上手[じょうず]な'],
        ],
        0,
        [
          ['Tepat! 古い家 berarti rumah tradisional/lama yang banyak dijumpai di Kyoto.', 'Correct! 古い家 refers to old traditional houses common in Kyoto.'],
          ['若い dipakai untuk usia manusia/hewan yang muda, bukan rumah.', '若い is for young people/animals, not houses.'],
          ['嬉しい berarti gembira.', '嬉しい means glad.'],
          ['上手な berarti mahir.', '上手な means skillful.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V259',
    meaning: ['besar', 'big; large'],
    usage: [
      'Menyatakan ukuran fisik, ruang, maupun suara yang besar (大きい声 = suara keras). Perhatikan bahwa bentuk sebelum kata benda selain 大きい juga bisa 大きな (大きな家).',
      'Describes large physical size, space, or loud voice (大きい声 = loud voice). Before nouns, both 大きい and 大きな (大きな家) are commonly used.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '大[おお]きい声[こえ]', translation: ['suara keras / lantang', 'a loud voice'] },
        { ja: '大[おお]きい公園[こうえん]', translation: ['taman yang luas/besar', 'a large park'] },
      ],
      kanjiLinks: [{ character: '大', meaning: ['besar', 'big'] }],
    },
    examples: [
      {
        context: ['Melihat rumah', 'Looking at a house'],
        ja: '庭[にわ]がある大[おお]きい家[いえ]に住[す]みたいです。',
        translation: ['Saya ingin tinggal di rumah besar yang memiliki halaman.', 'I want to live in a big house with a garden.'],
      },
      {
        context: ['Di dalam kelas', 'In class'],
        ja: '後ろの席[せき]にも聞[き]こえるように、大[おお]きい声[こえ]で読[よ]んでください。',
        translation: ['Tolong baca dengan suara keras agar terdengar sampai bangku belakang.', 'Please read in a loud voice so the back row can hear too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 大[おお]きい.', 'Choose the right meaning for 大[おお]きい.'],
        '大[おお]きい',
        [
          ['besar', 'big; large'],
          ['kecil', 'small'],
          ['banyak', 'many'],
          ['panjang', 'long'],
        ],
        0,
        [
          ['Benar! 大[おお]きい berarti besar.', 'Correct! 大[おお]きい means big or large.'],
          ['Kecil adalah 小[ちい]さい.', 'Small is 小[ちい]さい.'],
          ['Banyak adalah 多[おお]い (jangan tertukar おおきい dengan おおい!).', 'Many is 多[おお]い (watch おおきい vs おおい!).'],
          ['Panjang adalah 長[なが]い.', 'Long is 長[なが]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang koper yang muat banyak barang ini.', 'Complete this sentence about a suitcase that holds a lot.'],
        '一週間[いっしゅうかん]の旅行[りょこう]なので、（　　）かばんを持[も]って行[い]きます。',
        [
          ['大[おお]きい', '大[おお]きい'],
          ['小[ちい]さい', '小[ちい]さい'],
          ['短[みじか]い', '短[みじか]い'],
          ['少[すく]ない', '少[すく]ない'],
        ],
        0,
        [
          ['Tepat! Untuk perjalanan seminggu dibutuhkan tas yang 大[おお]きい (besar).', 'Correct! A week-long trip requires a 大[おお]きい (big) bag.'],
          ['小さい (kecil) tidak cukup untuk barang seminggu.', '小さい (small) would not fit a week’s luggage.'],
          ['短い berarti pendek.', '短い means short.'],
          ['少ない berarti sedikit (tidak bisa langsung di depan かばん).', '少ない means few and cannot directly precede かばん.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V260',
    meaning: ['kecil', 'small; little'],
    usage: [
      'Lawan kata dari 大きい. Menunjuk ukuran benda, ruang, atau suara yang kecil (小さい声 = suara pelan). Di depan kata benda juga mengenal bentuk 小さな (小さな町).',
      'Antonym of 大きい. Describes small size, space, or a soft voice (小さい声 = quiet voice). Also has the pre-noun variant 小さな (小さな町).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '小[ちい]さい声[こえ]', translation: ['suara pelan', 'a quiet/small voice'] },
        { ja: '小[ちい]さい店[みせ]', translation: ['toko kecil', 'a small shop'] },
      ],
      kanjiLinks: [{ character: '小', meaning: ['kecil', 'small'] }],
    },
    examples: [
      {
        context: ['Mencari kedai', 'Finding a café'],
        ja: '駅[えき]の裏[うら]に小[ちい]さいけれど素敵[すてき]なパン屋[や]があります。',
        translation: ['Di belakang stasiun ada toko roti kecil tetapi sangat menawan.', 'Behind the station there is a small yet lovely bakery.'],
      },
      {
        context: ['Memilih ukuran', 'Choosing a size'],
        ja: 'この靴[くつ]は私[わたし]には少[すこ]し小[ちい]さいです。',
        translation: ['Sepatu ini agak kekecilan untuk saya.', 'These shoes are a bit too small for me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 小[ちい]さい?', 'What does 小[ちい]さい mean?'],
        '小[ちい]さい',
        [
          ['kecil', 'small'],
          ['besar', 'big'],
          ['sedikit', 'few'],
          ['murah', 'cheap'],
        ],
        0,
        [
          ['Benar! 小[ちい]さい berarti kecil.', 'Correct! 小[ちい]さい means small.'],
          ['Besar adalah 大[おお]きい.', 'Big is 大[おお]きい.'],
          ['Sedikit adalah 少[すく]ない.', 'Few is 少[すく]ない.'],
          ['Murah adalah 安[やす]い.', 'Cheap is 安[やす]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk menggambarkan huruf yang sukar dibaca karena ukurannya.', 'Choose the word describing letters hard to read because of their size.'],
        '字[じ]があまりにも（　　）ので、眼鏡[めがね]がないと読[よ]めません。',
        [
          ['小[ちい]さい', '小[ちい]さい'],
          ['大[おお]きい', '大[おお]きい'],
          ['長[なが]い', '長[なが]い'],
          ['有名[ゆうめい]', '有名[ゆうめい]'],
        ],
        0,
        [
          ['Tepat! Huruf yang terlalu 小[ちい]さい (kecil) tidak terbaca tanpa kacamata.', 'Correct! Print that is too 小[ちい]さい (small) cannot be read without glasses.'],
          ['大きい (besar) justru mudah dibaca.', '大きい (big) would be easy to read.'],
          ['長い berarti panjang.', '長い means long.'],
          ['有名 berarti terkenal.', '有名 means famous.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V261',
    meaning: ['tinggi; mahal', 'high; tall; expensive'],
    usage: [
      'Memiliki dua makna utama sesuai konteks: tinggi secara fisik/angka (背が高い = berbadan tinggi, 高い山 = gunung tinggi) dan mahal secara harga (高い時計 = jam mahal).',
      'Has two key meanings by context: high/tall (背が高い = tall, 高い山 = high mountain) and expensive (高い時計 = expensive watch).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '背[せ]が高[たか]い', translation: ['berbadan tinggi', 'tall (person)'] },
        { ja: '値段[ねだん]が高[たか]い', translation: ['harganya mahal', 'expensive in price'] },
      ],
      nuance: [
        {
          compareTerm: '安い / 低い',
          compareReading: 'やすい / ひくい',
          diff: [
            'Lawan kata 高い ada dua: untuk harga lawannya 安い (murah), sedangkan untuk ketinggian lawannya 低い (rendah).',
            '高い has two antonyms: 安い (cheap) for price, and 低い (low/short) for height.',
          ],
        },
      ],
      kanjiLinks: [{ character: '高', meaning: ['tinggi; mahal', 'high; expensive'] }],
    },
    examples: [
      {
        context: ['Melihat harga', 'Checking prices'],
        ja: 'このかばんは素敵[すてき]ですが、少[すこ]し高[たか]いです。',
        translation: ['Tas ini bagus sekali, tetapi agak mahal.', 'This bag is lovely, though a bit expensive.'],
      },
      {
        context: ['Geografi Jepang', 'Japanese geography'],
        ja: '富士山[ふじさん]は日本[にほん]で一番[いちばん]高[たか]い山[やま]です。',
        translation: ['Gunung Fuji adalah gunung tertinggi di Jepang.', 'Mount Fuji is the highest mountain in Japan.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa dua arti utama kata 高[たか]い?', 'What are the two main meanings of 高[たか]い?'],
        '高[たか]い',
        [
          ['tinggi; mahal', 'high/tall; expensive'],
          ['rendah; murah', 'low; cheap'],
          ['panjang; baru', 'long; new'],
          ['besar; banyak', 'big; many'],
        ],
        0,
        [
          ['Benar! 高[たか]い berarti tinggi (ketinggian) sekaligus mahal (harga).', 'Correct! 高[たか]い means both high/tall and expensive.'],
          ['Rendah dan murah adalah 低[ひく]い dan 安[やす]い.', 'Low and cheap are 低[ひく]い and 安[やす]い.'],
          ['Panjang adalah 長[なが]い dan baru adalah 新[あたら]しい.', 'Long is 長[なが]い and new is 新[あたら]しい.'],
          ['Besar adalah 大[おお]きい dan banyak adalah 多[おお]い.', 'Big is 大[おお]きい and many is 多[おお]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ungkapan bahasa Jepang untuk "berbadan tinggi".', 'Complete the Japanese expression for "to be tall (height)."'],
        '兄[あに]は背[せ]が（　　）ので、バスケットボールが得意[とくい]です。',
        [
          ['高[たか]い', '高[たか]い'],
          ['長[なが]い', '長[なが]い'],
          ['大[おお]きい', '大[おお]きい'],
          ['多[おお]い', '多[おお]い'],
        ],
        0,
        [
          ['Tepat! Tinggi badan seseorang dinyatakan dengan 背[せ]が高[たか]い.', 'Correct! Being tall in stature is expressed as 背[せ]が高[たか]い.'],
          ['長い (panjang) tidak dipakai untuk tinggi badan (背).', '長い (long) is not used with 背 for body height.'],
          ['大きい menyatakan ukuran tubuh/benda yang besar secara keseluruhan, bukan 背.', '大きい describes overall size, not 背 (height).'],
          ['多い berarti banyak.', '多い means many.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V262',
    meaning: ['murah', 'cheap; inexpensive'],
    usage: [
      'Lawan kata dari 高い khusus dalam hal harga (値段が安い = harganya murah). Tidak digunakan untuk ketinggian (pakai 低い).',
      'Antonym of 高い specifically for price (値段が安い = cheap). Never used for physical height (use 低い).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '安[やす]くて美味[おい]しい', translation: ['murah dan enak', 'cheap and delicious'] },
        { ja: '安[やす]いホテル', translation: ['hotel yang terjangkau', 'an affordable hotel'] },
      ],
      kanjiLinks: [{ character: '安', meaning: ['murah; tenang', 'cheap; safe'] }],
    },
    examples: [
      {
        context: ['Berbelanja di pasar', 'Shopping at a market'],
        ja: 'このスーパーは野菜[やさい]がとても安[やす]いです。',
        translation: ['Sayuran di supermarket ini sangat murah.', 'Vegetables are very cheap at this supermarket.'],
      },
      {
        context: ['Rekomendasi kuliner', 'Food recommendation'],
        ja: '大学の近[ちか]くに安[やす]くて美味[おい]しい食堂[しょくどう]があります。',
        translation: ['Di dekat kampus ada kantin yang murah dan enak.', 'Near the university there is a cheap and delicious diner.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 安[やす]い.', 'Choose the right meaning for 安[やす]い.'],
        '安[やす]い',
        [
          ['murah', 'cheap; inexpensive'],
          ['mahal', 'expensive'],
          ['rendah', 'low'],
          ['pendek', 'short'],
        ],
        0,
        [
          ['Benar! 安[やす]い berarti murah.', 'Correct! 安[やす]い means cheap or inexpensive.'],
          ['Mahal adalah 高[たか]い.', 'Expensive is 高[たか]い.'],
          ['Rendah adalah 低[ひく]い.', 'Low is 低[ひく]い.'],
          ['Pendek adalah 短[みじか]い.', 'Short is 短[みじか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang barang diskon setengah harga ini.', 'Complete this sentence about a half-price sale.'],
        '半額[はんがく]セールだったので、とても（　　）買[か]えました。',
        [
          ['安[やす]く', '安[やす]く'],
          ['低[ひく]く', '低[ひく]く'],
          ['短[みじか]く', '短[みじか]く'],
          ['古[ふる]く', '古[ふる]く'],
        ],
        0,
        [
          ['Tepat! 安く買えました berarti berhasil membeli dengan harga murah.', 'Correct! 安く買えました means was able to buy it cheaply.'],
          ['低く merujuk pada ketinggian atau nada, bukan harga belanja.', '低く refers to height or pitch, not shopping price.'],
          ['短く berarti secara singkat/pendek.', '短く means shortly.'],
          ['古く berarti lama/usang.', '古く refers to age of things.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V263',
    meaning: ['rendah; pendek (tinggi badan)', 'low; short (in height)'],
    usage: [
      'Lawan kata dari 高い untuk ketinggian gedung, gunung, suara, suhu, maupun tinggi badan (背が低い = bertubuh pendek).',
      'Antonym of 高い for height of buildings, mountains, voice pitch, temperatures, or human height (背が低い = short in stature).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '背[せ]が低[ひく]い', translation: ['berbadan pendek', 'short (in height)'] },
        { ja: '低[ひく]い声[こえ]', translation: ['suara rendah / berat', 'a low/deep voice'] },
      ],
    },
    examples: [
      {
        context: ['Deskripsi tempat', 'Describing a room'],
        ja: 'この部屋[へや]は天井[てんじょう]が少[すこ]し低[ひく]いです。',
        translation: ['Langit-langit ruangan ini agak rendah.', 'The ceiling in this room is a bit low.'],
      },
      {
        context: ['Cuaca musim dingin', 'Winter weather'],
        ja: '今日[きょう]は昨日[きのう]より気温[きおん]が低[ひく]いです。',
        translation: ['Hari ini suhu udaranya lebih rendah daripada kemarin.', 'Today the temperature is lower than yesterday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 低[ひく]い.', 'Choose the correct meaning of 低[ひく]い.'],
        '低[ひく]い',
        [
          ['rendah; pendek (tinggi)', 'low; short (height)'],
          ['murah (harga)', 'cheap (price)'],
          ['tinggi; mahal', 'high; expensive'],
          ['sedikit (jumlah)', 'few (quantity)'],
        ],
        0,
        [
          ['Benar! 低[ひく]い berarti rendah (ketinggian, suhu, nada, atau tinggi badan).', 'Correct! 低[ひく]い means low (height, temperature, pitch, or stature).'],
          ['Murah adalah 安[やす]い.', 'Cheap is 安[やす]い.'],
          ['Tinggi/mahal adalah 高[たか]い.', 'High/expensive is 高[たか]い.'],
          ['Sedikit adalah 少[すく]ない.', 'Few is 少[すく]ない.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih lawan kata dari 高[たか]い untuk ketinggian gunung berikut.', 'Choose the opposite of 高[たか]い for mountain height.'],
        'この山[やま]は（　　）ので、子供[こども]でも登[のぼ]れます。',
        [
          ['低[ひく]い', '低[ひく]い'],
          ['安[やす]い', '安[やす]い'],
          ['短[みじか]い', '短[みじか]い'],
          ['少[すく]ない', '少[すく]ない'],
        ],
        0,
        [
          ['Tepat! Gunung yang tidak tinggi disebut 低[ひく]い山[やま] sehingga aman didaki anak-anak.', 'Correct! A low mountain (低[ひく]い) is easy enough for children to climb.'],
          ['安い adalah murah (harga), bukan ketinggian gunung.', '安い means cheap (price), not mountain height.'],
          ['短い dipakai untuk panjang benda/waktu, bukan ketinggian gunung.', '短い is for length/duration, not height.'],
          ['少ない berarti sedikit jumlahnya.', '少ない means few in number.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V264',
    meaning: ['panjang; lama (durasi)', 'long (length or duration)'],
    usage: [
      'Menyatakan panjang fisik (rambut, jembatan, jalan) maupun durasi waktu yang lama (liburan panjang, rapat lama). Lawan katanya adalah 短い.',
      'Describes physical length (hair, bridges, roads) as well as long duration (long vacation, long meeting). Antonym is 短い.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '長[なが]い髪[かみ]', translation: ['rambut panjang', 'long hair'] },
        { ja: '長[なが]い休[やす]み', translation: ['liburan panjang', 'a long holiday'] },
      ],
      kanjiLinks: [{ character: '長', meaning: ['panjang', 'long'] }],
    },
    examples: [
      {
        context: ['Rencana liburan', 'Holiday plans'],
        ja: '夏[なつ]の長[なが]い休[やす]みに実家[じっか]へ帰[かえ]ります。',
        translation: ['Saat liburan panjang musim panas saya pulang ke rumah orang tua.', 'During the long summer break I go back to my parents’ home.'],
      },
      {
        context: ['Menggambarkan orang', 'Describing someone'],
        ja: '妹[いもうと]は黒[くろ]くて長[なが]い髪[かみ]をしています。',
        translation: ['Adik perempuan saya berambut hitam panjang.', 'My younger sister has long black hair.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 長[なが]い?', 'What does 長[なが]い mean?'],
        '長[なが]い',
        [
          ['panjang; lama', 'long'],
          ['pendek; singkat', 'short'],
          ['tinggi; mahal', 'tall; expensive'],
          ['baru', 'new'],
        ],
        0,
        [
          ['Benar! 長[なが]い berarti panjang atau berdurasi lama.', 'Correct! 長[なが]い means long in length or time.'],
          ['Pendek/singkat adalah 短[みじか]い.', 'Short is 短[みじか]い.'],
          ['Tinggi/mahal adalah 高[たか]い.', 'Tall/expensive is 高[たか]い.'],
          ['Baru adalah 新[あたら]しい.', 'New is 新[あたら]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang antrean di depan kedai ramen terkenal ini.', 'Complete this sentence about the line outside a famous ramen shop.'],
        '人気[にんき]のラーメン屋[や]の前[まえ]に（　　）列[れつ]ができています。',
        [
          ['長[なが]い', '長[なが]い'],
          ['高[たか]い', '高[たか]い'],
          ['安[やす]い', '安[やす]い'],
          ['易[やさ]しい', '易[やさ]しい'],
        ],
        0,
        [
          ['Tepat! 長い列 berarti antrean yang panjang.', 'Correct! 長い列 means a long line/queue.'],
          ['高い berarti tinggi/mahal, tidak dipakai untuk antrean.', '高い means tall/expensive, not a long queue.'],
          ['安い berarti murah.', '安い means cheap.'],
          ['易しい berarti mudah.', '易しい means easy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V265',
    meaning: ['pendek; singkat', 'short (length or duration)'],
    usage: [
      'Lawan kata dari 長い, digunakan untuk benda yang pendek (rok, pensil, rambut) maupun waktu yang singkat (istirahat singkat, hari musim dingin). Tidak dipakai untuk tinggi badan (pakai 背が低い).',
      'Antonym of 長い, used for short objects (skirts, pencils, hair) and brief durations (short breaks, winter days). Not for human height (use 背が低い).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '短[みじか]い時間[じかん]', translation: ['waktu yang singkat', 'a short time'] },
        { ja: '短[みじか]い髪[かみ]', translation: ['rambut pendek', 'short hair'] },
      ],
    },
    examples: [
      {
        context: ['Potong rambut', 'Getting a haircut'],
        ja: '暑[あつ]くなったので、髪[かみ]を短[みじか]く切[き]りました。',
        translation: ['Karena cuaca jadi panas, saya memotong rambut pendek.', 'Since it got hot, I cut my hair short.'],
      },
      {
        context: ['Perubahan musim', 'Seasonal change'],
        ja: '冬[ふゆ]は昼[ひる]の時間[じかん]がとても短[みじか]いです。',
        translation: ['Pada musim dingin waktu siang sangat singkat.', 'In winter the daylight hours are very short.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 短[みじか]い.', 'Choose the right meaning for 短[みじか]い.'],
        '短[みじか]い',
        [
          ['pendek; singkat', 'short (length/time)'],
          ['panjang; lama', 'long'],
          ['sedikit', 'few'],
          ['kecil', 'small'],
        ],
        0,
        [
          ['Benar! 短[みじか]い berarti pendek atau singkat.', 'Correct! 短[みじか]い means short in length or duration.'],
          ['Panjang/lama adalah 長[なが]い.', 'Long is 長[なが]い.'],
          ['Sedikit adalah 少[すく]ない.', 'Few is 少[すく]ない.'],
          ['Kecil adalah 小[ちい]さい.', 'Small is 小[ちい]さい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata yang tepat untuk durasi istirahat yang hanya 5 menit.', 'Choose the right word for a five-minute break.'],
        '休[やす]み時間[じかん]が五分[ごふん]しかなくて、とても（　　）です。',
        [
          ['短[みじか]い', '短[みじか]い'],
          ['長[なが]い', '長[なが]い'],
          ['低[ひく]い', '低[ひく]い'],
          ['古[ふる]い', '古[ふる]い'],
        ],
        0,
        [
          ['Tepat! Istirahat 5 menit terasa sangat 短[みじか]い (singkat).', 'Correct! A five-minute break feels very 短[みじか]い (short).'],
          ['長い berarti panjang/lama, kebalikannya.', '長い means long, the opposite.'],
          ['低い berarti rendah (ketinggian), bukan durasi waktu.', '低い means low (height), not duration.'],
          ['古い berarti lama/usang.', '古い means old (things).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V266',
    meaning: ['banyak', 'many; much; a lot of'],
    usage: [
      'Menyatakan jumlah yang banyak sebagai predikat kalimat (人が多い = orangnya banyak). HATI-HATI: 多い tidak boleh diletakkan langsung di depan kata benda! Untuk di depan kata benda gunakan たくさんの〜.',
      'Expresses a large quantity as a predicate (人が多い = there are many people). WATCH OUT: 多い cannot directly precede a noun! Use たくさんの〜 before nouns instead.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '人[ひと]が多[おお]い', translation: ['orangnya banyak / ramai', 'there are many people'] },
        { ja: '宿題[しゅくだい]が多[おお]い', translation: ['PR-nya banyak', 'there is a lot of homework'] },
      ],
      trap: {
        wrong: ['多[おお]い人[ひと]が来[き]ました', '多[おお]い人[ひと]が来[き]ました'],
        right: ['たくさんの人[ひと]が来[き]ました / 来[き]た人[ひと]が多[おお]いです', 'たくさんの人[ひと]が来[き]ました / 来[き]た人[ひと]が多[おお]いです'],
        note: [
          '多い dan 少ない bersifat khusus: dipakai di akhir kalimat (predikat) seperti 人が多い, BUKAN langsung di depan kata benda (多い人).',
          '多い and 少ない are special: use them as predicates like 人が多い, NOT directly before a noun (多い人).',
        ],
      },
      kanjiLinks: [{ character: '多', meaning: ['banyak', 'many; much'] }],
    },
    examples: [
      {
        context: ['Menggambarkan kota', 'Describing a city'],
        ja: '東京[とうきょう]は人[ひと]も車[くるま]もとても多[おお]いです。',
        translation: ['Di Tokyo, baik orang maupun mobil sangat banyak.', 'In Tokyo, there are very many people and cars.'],
      },
      {
        context: ['Minggu sibuk', 'Busy week'],
        ja: '今週[こんしゅう]は仕事[しごと]が多[おお]くて、とても忙[いそが]しいです。',
        translation: ['Minggu ini pekerjaannya banyak sehingga saya sangat sibuk.', 'This week I have a lot of work, so I am very busy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 多[おお]い.', 'Choose the right meaning for 多[おお]い.'],
        '多[おお]い',
        [
          ['banyak', 'many; a lot'],
          ['sedikit', 'few; little'],
          ['besar', 'big'],
          ['tinggi', 'high'],
        ],
        0,
        [
          ['Benar! 多[おお]い berarti banyak.', 'Correct! 多[おお]い means many or a lot.'],
          ['Sedikit adalah 少[すく]ない.', 'Few/little is 少[すく]ない.'],
          ['Besar adalah 大[おお]きい.', 'Big is 大[おお]きい.'],
          ['Tinggi adalah 高[たか]い.', 'High is 高[たか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Manakah kalimat yang benar secara tata bahasa dengan kata 多[おお]い?', 'Which sentence uses 多[おお]い grammatically correctly?'],
        'この町[まち]は（　　）。',
        [
          ['公園[こうえん]が多[おお]いです', '公園[こうえん]が多[おお]いです'],
          ['多[おお]い公園[こうえん]があります', '多[おお]い公園[こうえん]があります'],
          ['多[おお]いな公園[こうえん]です', '多[おお]いな公園[こうえん]です'],
          ['公園[こうえん]を多[おお]いです', '公園[こうえん]を多[おお]いです'],
        ],
        0,
        [
          ['Tepat! 多い dipakai sebagai predikat: 公園が多いです (tamannya banyak).', 'Correct! 多い works as a predicate: 公園が多いです (there are many parks).'],
          ['多い tidak boleh langsung di depan kata benda; pakailah たくさんの公園があります.', '多い cannot directly modify a noun; use たくさんの公園があります instead.'],
          ['多い adalah kata sifat-i, bukan kata sifat-na.', '多い is an i-adjective, not a na-adjective.'],
          ['Kata sifat tidak memakai partikel を di depan subjeknya.', 'Adjectives take が, not を, for their subject.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V267',
    meaning: ['sedikit', 'few; little (in quantity)'],
    usage: [
      'Lawan kata dari 多い, menyatakan jumlah yang sedikit sebagai predikat (学生が少ない = siswanya sedikit). Sama seperti 多い, tidak diletakkan langsung di depan kata benda (gunakan 少しの〜).',
      'Antonym of 多い, stating scarcity as a predicate (学生が少ない = there are few students). Like 多い, it does not directly modify a noun.',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '時間[じかん]が少[すく]ない', translation: ['waktunya sedikit / terbatas', 'there is little time'] },
        { ja: '人[ひと]が少[すく]ない', translation: ['orangnya sedikit / sepi', 'there are few people'] },
      ],
      kanjiLinks: [{ character: '少', meaning: ['sedikit', 'few; little'] }],
    },
    examples: [
      {
        context: ['Di pagi hari', 'Early morning'],
        ja: '朝[あさ]早[はや]い電車[でんしゃ]は人[ひと]が少[すく]ないので、座[すわ]れます。',
        translation: ['Kereta pagi-pagi orangnya sedikit, jadi bisa duduk.', 'Early morning trains have few people, so you can get a seat.'],
      },
      {
        context: ['Memilih waktu wisata', 'Off-peak travel'],
        ja: '平日[へいじつ]は美術館[びじゅつかん]の客[きゃく]が少[すく]なくて静[しず]かです。',
        translation: ['Pada hari kerja pengunjung museum sedikit dan tenang.', 'On weekdays the museum has few visitors and is quiet.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 少[すく]ない?', 'What does 少[すく]ない mean?'],
        '少[すく]ない',
        [
          ['sedikit', 'few; little'],
          ['banyak', 'many'],
          ['kecil', 'small'],
          ['pendek', 'short'],
        ],
        0,
        [
          ['Benar! 少[すく]ない berarti sedikit.', 'Correct! 少[すく]ない means few or little.'],
          ['Banyak adalah 多[おお]い.', 'Many is 多[おお]い.'],
          ['Kecil adalah 小[ちい]さい.', 'Small is 小[ちい]さい.'],
          ['Pendek adalah 短[みじか]い.', 'Short is 短[みじか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang desa kecil di pegunungan ini.', 'Complete this sentence about a quiet mountain village.'],
        'この村[むら]は若[わか]い人[ひと]がとても（　　）です。',
        [
          ['少[すく]ない', '少[すく]ない'],
          ['小[ちい]さい', '小[ちい]さい'],
          ['短[みじか]い', '短[みじか]い'],
          ['安[やす]い', '安[やす]い'],
        ],
        0,
        [
          ['Tepat! Jumlah penduduk muda yang sedikit dinyatakan dengan 少[すく]ない.', 'Correct! A small number of young residents is expressed with 少[すく]ない.'],
          ['小さい menyatakan ukuran tubuh, bukan jumlah orang.', '小さい describes physical size, not quantity of people.'],
          ['短い berarti pendek.', '短い means short.'],
          ['安い berarti murah.', '安い means cheap.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V268',
    meaning: ['baik; bagus', 'good; nice; fine'],
    usage: [
      'Kata sifat paling sering dipakai untuk menilai kualitas, cuaca, kesehatan, atau izin. Bentuk kamusnya dibaca いい, tetapi SEMUA konjugasinya (negatif, lampau, -て) wajib kembali ke akar よ-: よくない・よかった・よくて!',
      'The most common adjective for quality, weather, health, or approval. Its dictionary form is read いい, yet ALL conjugations must revert to the stem よ-: よくない, よかった, よくて!',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '天気[てんき]がいい', translation: ['cuacanya cerah/bagus', 'the weather is nice'] },
        { ja: '頭[あたま]がいい', translation: ['pintar / cerdas', 'smart; clever'] },
      ],
      trap: {
        wrong: ['いくない / いかった / いくて', 'いくない / いかった / いくて'],
        right: ['よくない / よかった / よくて', 'よくない / よかった / よくて'],
        note: [
          'いい adalah satu-satunya kata sifat-i tidak beraturan! Saat berubah bentuk, selalu gunakan pangkal よい → よくない・よかった・よくなかった.',
          'いい is the only irregular i-adjective! Whenever it conjugates, always use the よい stem → よくない, よかった, よくなかった.',
        ],
      },
      kanjiLinks: [{ character: '良', meaning: ['baik; bagus', 'good'] }],
    },
    examples: [
      {
        context: ['Cuaca cerah', 'Nice weather'],
        ja: '今日[きょう]はとても天気[てんき]がいいので、洗濯[せんたく]をしましょう。',
        translation: ['Hari ini cuacanya sangat bagus, jadi mari mencuci pakaian.', 'The weather is really nice today, so let us do the laundry.'],
      },
      {
        context: ['Kesan perjalanan', 'Trip review'],
        ja: '昨日[きのう]泊[と]まった旅館[りょかん]はサービスがとてもよかったです。',
        translation: ['Penginapan tradisional tempat saya menginap kemarin pelayanannya sangat bagus.', 'The traditional inn I stayed at yesterday had really good service.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Manakah bentuk lampau positif yang BENAR untuk いい (良い)?', 'Which is the CORRECT positive past form of いい (良い)?'],
        'いい (良[よ]い)',
        [
          ['よかった', 'よかった'],
          ['いかった', 'いかった'],
          ['いいだった', 'いいだった'],
          ['よくった', 'よくった'],
        ],
        0,
        [
          ['Benar! Semua konjugasi いい berasal dari akar よ- → よかった.', 'Correct! Every conjugation of いい uses the よ- stem → よかった.'],
          ['いかった tidak pernah ada dalam bahasa Jepang.', 'いかった does not exist in Japanese.'],
          ['いい adalah kata sifat-i, bukan kata sifat-na.', 'いい is an i-adjective, not a na-adjective.'],
          ['よくった salah; bentuk lampaunya よかった.', 'よくった is wrong; the past form is よかった.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pilih bentuk negatif yang tepat untuk menyatakan kondisi tubuh sedang kurang baik.', 'Choose the right negative form for "not feeling well."'],
        '少[すこ]し頭[あたま]が痛[いた]くて、体調[たいちょう]が（　　）です。',
        [
          ['よくない', 'よくない'],
          ['いくない', 'いくない'],
          ['いいじゃない', 'いいじゃない'],
          ['よいない', 'よいない'],
        ],
        0,
        [
          ['Tepat! Negatif dari いい selalu よくない (atau よくありません).', 'Correct! The negative of いい is always よくない (or よくありません).'],
          ['いくない adalah kesalahan umum; いい harus kembali ke よ-.', 'いくない is a common mistake; いい must switch to よ-.'],
          ['いいじゃない tidak dipakai sebagai bentuk negatif baku いい.', 'いいじゃない is not the standard negative conjugation of いい.'],
          ['よいない salah; akhiran い harus diganti く sebelum ない.', 'よいない is wrong; い must change to く before ない.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V269',
    meaning: ['buruk; jelek; jahat', 'bad; poor; ill'],
    usage: [
      'Lawan kata dari いい/良い. Dipakai untuk cuaca buruk (天気が悪い), kondisi tubuh tidak enak (体の調子が悪い), kualitas rendah, maupun rasa bersalah ringan (悪いね = maaf ya, akrab).',
      'Antonym of いい/良い. Used for bad weather (天気が悪い), poor health (体の調子が悪い), low quality, or casual apologies (悪いね = my bad).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '天気[てんき]が悪[わる]い', translation: ['cuacanya buruk', 'the weather is bad'] },
        { ja: '目[め]が悪[わる]い', translation: ['penglihatannya kurang baik (minus)', 'to have poor eyesight'] },
      ],
      kanjiLinks: [{ character: '悪', meaning: ['buruk; jahat', 'bad; evil'] }],
    },
    examples: [
      {
        context: ['Cuaca mendung', 'Bad weather'],
        ja: '今日[きょう]は天気[てんき]が悪[わる]いので、家[いえ]でゆっくりします。',
        translation: ['Karena hari ini cuacanya buruk, saya bersantai di rumah.', 'Because the weather is bad today, I will take it easy at home.'],
      },
      {
        context: ['Memakai kacamata', 'Wearing glasses'],
        ja: '私[わたし]は目[め]が悪[わる]いので、授業[じゅぎょう]のときは眼鏡[めがね]をかけます。',
        translation: ['Karena mata saya minus, saat pelajaran saya memakai kacamata.', 'My eyesight is poor, so I wear glasses during class.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 悪[わる]い.', 'Choose the right meaning for 悪[わる]い.'],
        '悪[わる]い',
        [
          ['buruk; jelek', 'bad; poor'],
          ['baik; bagus', 'good; nice'],
          ['praktis', 'convenient'],
          ['tenang', 'quiet'],
        ],
        0,
        [
          ['Benar! 悪[わる]い berarti buruk atau jelek.', 'Correct! 悪[わる]い means bad or poor.'],
          ['Baik/bagus adalah いい / 良[よ]い.', 'Good is いい / 良[よ]い.'],
          ['Praktis adalah 便利[べんり].', 'Convenient is 便利[べんり].'],
          ['Tenang adalah 静[しず]か.', 'Quiet is 静[しず]か.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kebiasaan begadang berikut.', 'Complete this sentence about staying up too late.'],
        '夜[よる]遅[おそ]くまで起[お]きているのは、体[からだ]に（　　）です。',
        [
          ['悪[わる]い', '悪[わる]い'],
          ['良[よ]い', '良[よ]い'],
          ['素敵[すてき]', '素敵[すてき]'],
          ['有名[ゆうめい]', '有名[ゆうめい]'],
        ],
        0,
        [
          ['Tepat! 体に悪い berarti tidak baik/buruk bagi tubuh.', 'Correct! 体に悪い means bad for your health.'],
          ['良い berarti baik bagi tubuh, bertentangan dengan begadang.', '良い means good for the body, contradicting staying up late.'],
          ['素敵 berarti indah/menawan.', '素敵 means lovely.'],
          ['有名 berarti terkenal.', '有名 means famous.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V270',
    meaning: ['praktis; memudahkan', 'convenient; handy'],
    usage: [
      'Menggambarkan lokasi, alat, atau layanan yang memudahkan hidup sehari-hari (dekat stasiun, aplikasi bermanfaat, minimarket 24 jam). Termasuk kata sifat-na.',
      'Describes locations, tools, or services that make daily life easier (near a station, useful apps, 24-hour stores). It is a na-adjective.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '交通[こうつう]が便利[べんり]だ', translation: ['akses transportasinya praktis', 'transport access is convenient'] },
        { ja: '便利[べんり]なアプリ', translation: ['aplikasi yang praktis', 'a handy app'] },
      ],
      trap: {
        note: [
          '便利 adalah kata sifat-na: sambungkan dengan な di depan kata benda (便利な店) dan negasikan dengan じゃない (bukan 便利くない).',
          '便利 is a na-adjective: connect with な before nouns (便利な店) and negate with じゃない (never 便利くない).',
        ],
        wrong: '便利[べんり]の店[みせ]',
        right: '便利[べんり]な店[みせ]',
      },
    },
    examples: [
      {
        context: ['Mencari apartemen', 'Choosing an apartment'],
        ja: '駅[えき]の近[ちか]くは買[か]い物[もの]にもとても便利[べんり]です。',
        translation: ['Daerah dekat stasiun sangat praktis juga untuk berbelanja.', 'Living near the station is very convenient for shopping too.'],
      },
      {
        context: ['Rekomendasi kamus', 'Recommending a dictionary'],
        ja: 'このオフライン辞書[じしょ]は旅行[りょこう]のときに本当[ほんとう]に便利[べんり]です。',
        translation: ['Kamus offline ini benar-benar praktis saat bepergian.', 'This offline dictionary is really handy when traveling.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 便利[べんり].', 'Choose the right meaning for 便利[べんり].'],
        '便利[べんり]',
        [
          ['praktis; memudahkan', 'convenient; handy'],
          ['tidak praktis; merepotkan', 'inconvenient'],
          ['tenang; sepi', 'quiet'],
          ['penting; berharga', 'important'],
        ],
        0,
        [
          ['Benar! 便利[べんり] berarti praktis atau serba mudah.', 'Correct! 便利[べんり] means convenient or handy.'],
          ['Tidak praktis adalah 不便[ふべん] (lawan katanya).', 'Inconvenient is 不便[ふべん] (its antonym).'],
          ['Tenang adalah 静[しず]か.', 'Quiet is 静[しず]か.'],
          ['Penting adalah 大切[たいせつ].', 'Important is 大切[たいせつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang lokasi yang dekat minimarket dan stasiun berikut.', 'Complete this sentence about a home near a store and station.'],
        'すぐそばにコンビニも駅[えき]もあって、ここはとても（　　）所[ところ]です。',
        [
          ['便利[べんり]な', '便利[べんり]な'],
          ['不便[ふべん]な', '不便[ふべん]な'],
          ['古[ふる]い', '古[ふる]い'],
          ['悲[かな]しい', '悲[かな]しい'],
        ],
        0,
        [
          ['Tepat! Dekat minimarket dan stasiun menjadikannya 便利な所 (tempat yang praktis).', 'Correct! Having a convenience store and station right nearby makes it a 便利な所 (convenient place).'],
          ['不便な berarti tidak praktis, kebalikannya.', '不便な means inconvenient, the opposite.'],
          ['古い berarti lama/tua.', '古い means old.'],
          ['悲しい berarti sedih.', '悲しい means sad.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V271',
    meaning: ['tidak praktis; merepotkan', 'inconvenient'],
    usage: [
      'Lawan kata dari 便利 dengan awalan negasi 不 (tidak). Sering digunakan untuk tempat yang jauh dari transportasi umum atau toko.',
      'Antonym of 便利 formed with the negative prefix 不. Frequently describes places far from public transit or shops.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '交通[こうつう]が不便[ふべん]だ', translation: ['akses transportasinya kurang praktis', 'public transport is inconvenient'] },
        { ja: '不便[ふべん]な場所[ばしょ]', translation: ['lokasi yang kurang praktis', 'an inconvenient location'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan di desa', 'Countryside living'],
        ja: 'バスが一時間[いちじかん]に一本[いっぽん]しか来[こ]ないので、少[すこ]し不便[ふべん]です。',
        translation: ['Karena bus hanya datang satu jam sekali, agak kurang praktis.', 'Buses only come once an hour, so it is a bit inconvenient.'],
      },
      {
        context: ['Ponsel rusak', 'Broken phone'],
        ja: 'スマートフォンが使[つか]えないと、毎日[まいにち]の生活[せいかつ]が不便[ふべん]になります。',
        translation: ['Kalau ponsel tidak bisa dipakai, kehidupan sehari-hari menjadi merepotkan.', 'Without a working smartphone, daily life becomes inconvenient.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 不便[ふべん]?', 'What does 不便[ふべん] mean?'],
        '不便[ふべん]',
        [
          ['tidak praktis; merepotkan', 'inconvenient'],
          ['praktis; serba mudah', 'convenient'],
          ['terkenal', 'famous'],
          ['ramai', 'lively'],
        ],
        0,
        [
          ['Benar! 不 (tidak) + 便 (praktis) = tidak praktis.', 'Correct! 不 (not) + 便 (convenient) = inconvenient.'],
          ['Praktis adalah 便利[べんり].', 'Convenient is 便利[べんり].'],
          ['Terkenal adalah 有名[ゆうめい].', 'Famous is 有名[ゆうめい].'],
          ['Ramai adalah 賑[にぎ]やか.', 'Lively is 賑[にぎ]やか.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang desa yang jauh dari stasiun berikut.', 'Complete this sentence about a place far from the station.'],
        '駅[えき]から遠[とお]くて店[みせ]も少[すく]ないので、車[くるま]がないと（　　）です。',
        [
          ['不便[ふべん]', '不便[ふべん]'],
          ['便利[べんり]', '便利[べんり]'],
          ['大切[たいせつ]', '大切[たいせつ]'],
          ['素敵[すてき]', '素敵[すてき]'],
        ],
        0,
        [
          ['Tepat! Jauh dari stasiun dan minim toko berarti 不便[ふべん] (tidak praktis) tanpa mobil.', 'Correct! Being far from stations and shops is 不便[ふべん] (inconvenient) without a car.'],
          ['便利 berarti praktis, kebalikannya.', '便利 means convenient, the opposite.'],
          ['大切 berarti penting/berharga.', '大切 means important.'],
          ['素敵 berarti menawan.', '素敵 means lovely.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V272',
    meaning: ['tenang; sunyi; sepi', 'quiet; peaceful'],
    usage: [
      'Menyatakan suasana yang tidak bising dan menenangkan (perpustakaan, taman pagi, kawasan perumahan). Lawan katanya adalah 賑やか (ramai/semarak). Termasuk kata sifat-na.',
      'Describes a peaceful, low-noise atmosphere (libraries, morning parks, residential streets). Antonym is 賑やか (lively). It is a na-adjective.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '静[しず]かな町[まち]', translation: ['kota yang tenang', 'a quiet town'] },
        { ja: '静[しず]かにする', translation: ['tetap tenang / tidak berisik', 'to keep quiet'] },
      ],
      trap: {
        note: [
          '静か adalah kata sifat-na: di depan kata benda memakai な (静かな町), sedangkan di depan kata kerja memakai に (静かに読む).',
          '静か is a na-adjective: use な before nouns (静かな町) and に before verbs (静かに読む).',
        ],
        wrong: '静[しず]かい町[まち]',
        right: '静[しず]かな町[まち]',
      },
    },
    examples: [
      {
        context: ['Di perpustakaan', 'At the library'],
        ja: '図書館[としょかん]の中[なか]では静[しず]かにしてください。',
        translation: ['Harap tenang (jangan berisik) di dalam perpustakaan.', 'Please keep quiet inside the library.'],
      },
      {
        context: ['Memilih tempat belajar', 'Choosing a study spot'],
        ja: '私[わたし]は静[しず]かなカフェで本[ほん]を読[よ]むのが好[す]きです。',
        translation: ['Saya suka membaca buku di kafe yang tenang.', 'I like reading books in a quiet café.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 静[しず]か.', 'Choose the right meaning for 静[しず]か.'],
        '静[しず]か',
        [
          ['tenang; sunyi', 'quiet; peaceful'],
          ['ramai; semarak', 'lively; bustling'],
          ['cantik; bersih', 'pretty; clean'],
          ['mahal', 'expensive'],
        ],
        0,
        [
          ['Benar! 静[しず]か berarti tenang atau sunyi.', 'Correct! 静[しず]か means quiet or peaceful.'],
          ['Ramai/semarak adalah 賑[にぎ]やか.', 'Lively is 賑[にぎ]やか.'],
          ['Cantik/bersih adalah きれい.', 'Pretty/clean is きれい.'],
          ['Mahal adalah 高[たか]い.', 'Expensive is 高[たか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih sambungan yang benar untuk kata sifat-na 静[しず]か di depan kata benda.', 'Choose the right form of the na-adjective 静[しず]か before a noun.'],
        '夜[よる]になると、この辺[あた]りはとても（　　）町[まち]になります。',
        [
          ['静[しず]かな', '静[しず]かな'],
          ['静[しず]かの', '静[しず]かの'],
          ['静[しず]かい', '静[しず]かい'],
          ['静[しず]かに', '静[しず]かに'],
        ],
        0,
        [
          ['Tepat! Kata sifat-na memakai な sebelum kata benda → 静[しず]かな町[まち].', 'Correct! A na-adjective takes な before a noun → 静[しず]かな町[まち].'],
          ['の dipakai untuk kata benda, bukan kata sifat-na.', 'の links nouns, not na-adjectives.'],
          ['静か bukan kata sifat-i, tidak ada bentuk 静かい.', '静か is not an i-adjective.'],
          ['静かに dipakai untuk menerangkan kata kerja (静かに読む).', '静かに modifies verbs (静かに読む), not nouns.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V273',
    meaning: ['ramai; meriah; semarak', 'lively; bustling'],
    usage: [
      'Lawan kata positif dari 静か: menyatakan tempat atau suasana yang ramai, penuh energi, dan hidup (pasar, festival, jalan perbelanjaan). Bukan berarti "bising mengganggu" (うるさい).',
      'Positive antonym of 静か: describes a lively, vibrant, bustling place or atmosphere (markets, festivals, shopping streets)—distinct from annoyingly noisy (うるさい).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '賑[にぎ]やかな町[まち]', translation: ['kota yang ramai dan hidup', 'a lively town'] },
        { ja: '賑[にぎ]やかな通[どお]り', translation: ['jalan yang ramai', 'a bustling street'] },
      ],
    },
    examples: [
      {
        context: ['Wisata ke Tokyo', 'Visiting Tokyo'],
        ja: '渋谷[しぶや]や新宿[しんじゅく]は夜[よる]でもとても賑[にぎ]やかです。',
        translation: ['Shibuya dan Shinjuku tetap sangat ramai bahkan pada malam hari.', 'Shibuya and Shinjuku are very lively even at night.'],
      },
      {
        context: ['Acara keluarga', 'Family gathering'],
        ja: '親戚[しんせき]が集[あつ]まって、家[いえ]の中[なか]が賑[にぎ]やかになりました。',
        translation: ['Kerabat berkumpul sehingga suasana di dalam rumah menjadi meriah.', 'Relatives gathered and the house became lively.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 賑[にぎ]やか?', 'What does 賑[にぎ]やか mean?'],
        '賑[にぎ]やか',
        [
          ['ramai; meriah', 'lively; bustling'],
          ['tenang; sepi', 'quiet; peaceful'],
          ['membosankan', 'boring'],
          ['sulit', 'difficult'],
        ],
        0,
        [
          ['Benar! 賑[にぎ]やか berarti ramai dan penuh semangat.', 'Correct! 賑[にぎ]やか means lively and bustling.'],
          ['Tenang/sepi adalah 静[しず]か.', 'Quiet is 静[しず]か.'],
          ['Membosankan adalah つまらない.', 'Boring is つまらない.'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat kontras antara pagi yang tenang dan sore yang ramai berikut.', 'Complete this contrast between a quiet morning and a bustling afternoon.'],
        '朝[あさ]は静[しず]かですが、夕方[ゆうがた]はこの商店街[しょうてんがい]がとても（　　）です。',
        [
          ['賑[にぎ]やか', '賑[にぎ]やか'],
          ['静[しず]か', '静[しず]か'],
          ['不便[ふべん]', '不便[ふべん]'],
          ['下手[へた]', '下手[へた]'],
        ],
        0,
        [
          ['Tepat! Kontras langsung dari 静か (tenang) adalah 賑[にぎ]やか (ramai/semarak).', 'Correct! The direct contrast to 静か (quiet) is 賑[にぎ]やか (lively).'],
          ['静か mengulang keadaan pagi, tidak sesuai partikel が (tetapi).', '静か repeats the morning state, clashing with が (but).'],
          ['不便 berarti tidak praktis.', '不便 means inconvenient.'],
          ['下手 berarti tidak mahir.', '下手 means unskillful.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V274',
    meaning: ['terkenal', 'famous; well-known'],
    usage: [
      'Menyatakan orang, tempat wisata, atau makanan khas yang dikenal luas (〜で有名 = terkenal karena ...). Termasuk kata sifat-na (有名な作家 = penulis terkenal).',
      'Describes widely known people, sights, or local specialties (〜で有名 = famous for ...). It is a na-adjective (有名な作家 = a famous author).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '有名[ゆうめい]なレストラン', translation: ['restoran terkenal', 'a famous restaurant'] },
        { ja: '桜[さくら]で有名[ゆうめい]だ', translation: ['terkenal karena bunga sakuranya', 'famous for its cherry blossoms'] },
      ],
      trap: {
        note: [
          'Meski bacaannya berakhir bunyi "-i" (ゆうめい), 有名 adalah kata sifat-na! Pakai な di depan benda (有名な店) dan じゃない untuk negatif (bukan 有名くない).',
          'Even though its reading ends in "-i" (ゆうめい), 有名 is a na-adjective! Use な before nouns (有名な店) and じゃない for negative (never 有名くない).',
        ],
        wrong: '有名[ゆうめい]い店[みせ]',
        right: '有名[ゆうめい]な店[みせ]',
      },
    },
    examples: [
      {
        context: ['Rekomendasi wisata', 'Travel tip'],
        ja: '京都[きょうと]は古[ふる]いお寺[てら]で世界[せかい]中[じゅう]に有名[ゆうめい]です。',
        translation: ['Kyoto terkenal di seluruh dunia karena kuil-kuil tuanya.', 'Kyoto is famous worldwide for its ancient temples.'],
      },
      {
        context: ['Melihat papan nama', 'Spotting a landmark'],
        ja: 'あそこはテレビにも出[で]た有名[ゆうめい]なラーメン屋[や]です。',
        translation: ['Di sana ada kedai ramen terkenal yang pernah masuk TV.', 'That is a famous ramen shop that has even been on TV.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 有名[ゆうめい].', 'Choose the right meaning for 有名[ゆうめい].'],
        '有名[ゆうめい]',
        [
          ['terkenal', 'famous'],
          ['berharga; penting', 'precious; important'],
          ['praktis', 'convenient'],
          ['cantik; bersih', 'pretty; clean'],
        ],
        0,
        [
          ['Benar! 有 (punya) + 名 (nama) = terkenal.', 'Correct! 有 (have) + 名 (name) = famous.'],
          ['Berharga/penting adalah 大切[たいせつ].', 'Important/precious is 大切[たいせつ].'],
          ['Praktis adalah 便利[べんり].', 'Convenient is 便利[べんり].'],
          ['Cantik/bersih adalah きれい.', 'Pretty/clean is きれい.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang makanan khas suatu kota ini.', 'Complete this sentence about a city’s specialty food.'],
        '大阪[おおさか]はたこ焼[や]きで（　　）です。',
        [
          ['有名[ゆうめい]', '有名[ゆうめい]'],
          ['苦手[にがて]', '苦手[にがて]'],
          ['下手[へた]', '下手[へた]'],
          ['不便[ふべん]', '不便[ふべん]'],
        ],
        0,
        [
          ['Tepat! Pola 〜で有名です menyatakan alasan sesuatu dikenal luas.', 'Correct! The pattern 〜で有名です expresses what a place is famous for.'],
          ['苦手 berarti kurang pandai/cocok.', '苦手 means weak at.'],
          ['下手 berarti tidak mahir.', '下手 means unskillful.'],
          ['不便 berarti tidak praktis.', '不便 means inconvenient.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V275',
    meaning: ['cantik; indah; bersih', 'pretty; beautiful; clean'],
    usage: [
      'Memiliki dua arti besar: indah/cantik (pemandangan, bunga, orang) dan bersih/rapi (kamar, air). Meski berakhiran い, きれい adalah KATA SIFAT-NA: きれいな花, きれいじゃない, きれいだった!',
      'Has two major senses: pretty/beautiful (scenery, flowers, people) and clean/tidy (rooms, water). Despite ending in い, it is a NA-ADJECTIVE: きれいな花, きれいじゃない, きれいだった!',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: 'きれいな景色[けしき]', translation: ['pemandangan yang indah', 'beautiful scenery'] },
        { ja: '部屋[へや]をきれいにする', translation: ['membersihkan kamar', 'to clean the room'] },
      ],
      trap: {
        wrong: ['きれい花[はな] / きれいくない / きれいかった', 'きれい花[はな] / きれいくない / きれいかった'],
        right: ['きれいな花[はな] / きれいじゃない / きれいだった', 'きれいな花[はな] / きれいじゃない / きれいだった'],
        note: [
          'Jebakan klasik JLPT N5! きれい (綺麗) berakhiran い karena berasal dari kanji 麗 (れい), bukan akhiran kata sifat-i, sehingga wajib memakai な/じゃない/だった.',
          'Classic JLPT N5 trap! The い in きれい (綺麗) is part of the kanji reading れい, not an i-adjective ending—always use な, じゃない, and だった.',
        ],
      },
    },
    examples: [
      {
        context: ['Melihat matahari terbenam', 'Watching a sunset'],
        ja: '海[うみ]から見[み]る夕日[ゆうひ]は本当[ほんとう]にきれいでした。',
        translation: ['Matahari terbenam yang terlihat dari laut tadi benar-benar indah.', 'The sunset seen from the sea was truly beautiful.'],
      },
      {
        context: ['Membersihkan rumah', 'Cleaning up'],
        ja: '掃除[そうじ]をしたので、部屋[へや]がとてもきれいになりました。',
        translation: ['Karena sudah dibersihkan, kamarnya menjadi sangat bersih.', 'I cleaned up, so the room became very clean.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa dua arti utama kata きれい?', 'What are the two main meanings of きれい?'],
        'きれい',
        [
          ['cantik/indah; bersih', 'pretty/beautiful; clean'],
          ['tidak suka; benci', 'disliked; hated'],
          ['ramai; meriah', 'lively; bustling'],
          ['sulit; rumit', 'difficult'],
        ],
        0,
        [
          ['Benar! きれい berarti cantik/indah sekaligus bersih/rapi.', 'Correct! きれい means both pretty/beautiful and clean/tidy.'],
          ['Tidak suka adalah 嫌[きら]い (hati-hati きれい vs きらい!).', 'Disliked is 嫌[きら]い (watch きれい vs きらい!).'],
          ['Ramai adalah 賑[にぎ]やか.', 'Lively is 賑[にぎ]やか.'],
          ['Sulit adalah 難[むずか]しい.', 'Difficult is 難[むずか]しい.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk lampau yang benar untuk kata sifat-na きれい.', 'Choose the correct past form for the na-adjective きれい.'],
        '昨日[きのう]見[み]た桜[さくら]はとても（　　）。',
        [
          ['きれいでした', 'きれいでした'],
          ['きれいかったです', 'きれいかったです'],
          ['きれくでした', 'きれくでした'],
          ['きれかったです', 'きれかったです'],
        ],
        0,
        [
          ['Tepat! Karena きれい adalah kata sifat-na, bentuk lampau sopannya adalah きれいでした.', 'Correct! Because きれい is a na-adjective, its polite past form is きれいでした.'],
          ['きれいかった salah karena memperlakukan きれい seperti kata sifat-i.', 'きれいかった wrongly treats きれい as an i-adjective.'],
          ['きれくでした bukan bentuk yang valid.', 'きれくでした is not a valid form.'],
          ['きれかった juga salah; selalu きれいだった / きれいでした.', 'きれかった is also wrong; always use きれいだった / きれいでした.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V276',
    meaning: ['penting; berharga', 'important; precious'],
    usage: [
      'Menyatakan benda, orang, kenangan, atau waktu yang sangat berharga dan perlu dijaga (大切な友達, 大切にする = menjaga dengan baik). Termasuk kata sifat-na.',
      'Describes people, items, memories, or time that are precious and cherished (大切な友達, 大切にする = to treasure/take care of). Na-adjective.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '大切[たいせつ]な人[ひと]', translation: ['orang yang berharga/penting', 'a precious person'] },
        { ja: '時間[じかん]を大切[たいせつ]にする', translation: ['menghargai waktu', 'to value one’s time'] },
      ],
    },
    examples: [
      {
        context: ['Barang kenangan', 'Keepsake'],
        ja: 'この時計[とけい]は祖父[そふ]にもらった大切[たいせつ]なものです。',
        translation: ['Jam tangan ini benda berharga pemberian kakek saya.', 'This watch is a precious keepsake my grandfather gave me.'],
      },
      {
        context: ['Nasihat kesehatan', 'Health advice'],
        ja: '勉強[べんきょう]も大切[たいせつ]ですが、体[からだ]を休[やす]めることも大切[たいせつ]です。',
        translation: ['Belajar itu penting, tetapi mengistirahatkan tubuh juga penting.', 'Studying is important, but resting your body is important too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 大切[たいせつ].', 'Choose the right meaning for 大切[たいせつ].'],
        '大切[たいせつ]',
        [
          ['penting; berharga', 'important; precious'],
          ['sangat suka', 'really like'],
          ['sangat tidak suka', 'strongly dislike'],
          ['tidak praktis', 'inconvenient'],
        ],
        0,
        [
          ['Benar! 大切[たいせつ] berarti penting atau berharga.', 'Correct! 大切[たいせつ] means important or precious.'],
          ['Sangat suka adalah 大好[だいす]き.', 'Really like is 大好[だいす]き.'],
          ['Sangat tidak suka adalah 大嫌[だいきら]い.', 'Strongly dislike is 大嫌[だいきら]い.'],
          ['Tidak praktis adalah 不便[ふべん].', 'Inconvenient is 不便[ふべん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang barang kenangan pemberian ibu berikut.', 'Complete this sentence about a cherished keepsake from one’s mother.'],
        '母[はは]にもらった指輪[ゆびわ]なので、ずっと（　　）にしています。',
        [
          ['大切[たいせつ]', '大切[たいせつ]'],
          ['有名[ゆうめい]', '有名[ゆうめい]'],
          ['賑[にぎ]やか', '賑[にぎ]やか'],
          ['下手[へた]', '下手[へた]'],
        ],
        0,
        [
          ['Tepat! 大切にする adalah ungkapan baku untuk "menjaga baik-baik / menghargai".', 'Correct! 大切にする is the standard phrase for "to treasure / take good care of."'],
          ['有名にする berarti membuat terkenal, tidak cocok untuk cincin kenangan.', '有名にする means to make famous, not to cherish a keepsake.'],
          ['賑やかにする berarti membuat ramai.', '賑やかにする means to make lively.'],
          ['下手にする tidak bermakna menjaga baik-baik.', '下手にする does not mean to cherish.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V277',
    meaning: ['indah; menawan; keren', 'lovely; wonderful; stylish'],
    usage: [
      'Pujian hangat dan elegan untuk pakaian, kafe, hadiah, ide, maupun kepribadian seseorang. Sering dipakai dalam percakapan sehari-hari untuk memuji selera baik seseorang (素敵なシャツですね!).',
      'Warm, refined compliment for clothes, cafés, gifts, ideas, or someone’s charm. Commonly used in conversation to praise good taste (素敵なシャツですね!).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '素敵[すてき]なプレゼント', translation: ['hadiah yang menawan', 'a wonderful gift'] },
        { ja: '素敵[すてき]なカフェ', translation: ['kafe yang indah/estetik', 'a lovely café'] },
      ],
    },
    examples: [
      {
        context: ['Memuji penampilan', 'Complimenting an outfit'],
        ja: 'わあ、とても素敵[すてき]なコートですね！どこで買[か]いましたか。',
        translation: ['Wah, mantel yang sangat menawan! Beli di mana?', 'Wow, what a lovely coat! Where did you buy it?'],
      },
      {
        context: ['Mendoakan hari baik', 'Wishing someone well'],
        ja: '素敵[すてき]な週末[しゅうまつ]を過[す]ごしてくださいね。',
        translation: ['Semoga Anda menjalani akhir pekan yang menyenangkan ya.', 'Have a wonderful weekend!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 素敵[すてき].', 'Choose the right meaning for 素敵[すてき].'],
        '素敵[すてき]',
        [
          ['indah; menawan; mengagumkan', 'lovely; wonderful'],
          ['membosankan', 'boring'],
          ['tidak praktis', 'inconvenient'],
          ['mahal sekali', 'very expensive'],
        ],
        0,
        [
          ['Benar! 素敵[すてき] adalah pujian yang berarti indah, menawan, atau keren.', 'Correct! 素敵[すてき] is a warm compliment meaning lovely or wonderful.'],
          ['Membosankan adalah つまらない.', 'Boring is つまらない.'],
          ['Tidak praktis adalah 不便[ふべん].', 'Inconvenient is 不便[ふべん].'],
          ['Mahal adalah 高[たか]い.', 'Expensive is 高[たか]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pujian untuk ide rencana liburan teman berikut.', 'Complete this compliment on a friend’s vacation idea.'],
        '海辺[うみべ]で朝[あさ]ごはんを食[た]べるなんて、（　　）アイデアですね！',
        [
          ['素敵[すてき]な', '素敵[すてき]な'],
          ['不便[ふべん]な', '不便[ふべん]な'],
          ['嫌[きら]いな', '嫌[きら]いな'],
          ['下手[へた]な', '下手[へた]な'],
        ],
        0,
        [
          ['Tepat! 素敵なアイデア berarti ide yang keren/menawan.', 'Correct! 素敵なアイデア means a wonderful idea.'],
          ['不便な berarti tidak praktis.', '不便な means inconvenient.'],
          ['嫌いな berarti tidak disukai.', '嫌いな means disliked.'],
          ['下手な berarti payah/tidak mahir.', '下手な means unskillful.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V278',
    meaning: ['seperti apa; macam apa', 'what kind of'],
    usage: [
      'Kata tanya yang SELALU diikuti kata benda untuk menanyakan sifat, ciri, atau jenis sesuatu (どんな町ですか = kota seperti apa?). Dijawab dengan kata sifat atau deskripsi.',
      'Question word ALWAYS followed by a noun to ask about qualities, traits, or types (どんな町ですか = what kind of town is it?). Answered with adjectives or descriptions.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'どんな人[ひと]ですか', translation: ['orang seperti apa?', 'what kind of person are they?'] },
        { ja: 'どんな音楽[おんがく]が好[す]きですか', translation: ['suka musik seperti apa?', 'what kind of music do you like?'] },
      ],
      nuance: [
        {
          compareTerm: 'どの',
          diff: [
            'どんな menanyakan sifat/jenis (dijawab dengan kata sifat: 静かな町); どの meminta memilih satu dari beberapa pilihan tertentu (この町 / あの町).',
            'どんな asks for qualities or type (answered with adjectives); どの asks which specific one from a set of choices.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Bertanya tentang kampung halaman', 'Asking about hometown'],
        ja: 'バンドンはどんな町[まち]ですか。',
        translation: ['Bandung itu kota seperti apa?', 'What kind of city is Bandung?'],
      },
      {
        context: ['Bertanya selera', 'Asking about tastes'],
        ja: '週末[しゅうまつ]はどんな映画[えいが]を見[み]ますか。',
        translation: ['Akhir pekan biasanya menonton film seperti apa?', 'What kind of movies do you watch on weekends?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kapan kata tanya どんな digunakan?', 'When is the question word どんな used?'],
        'どんな',
        [
          ['menanyakan sifat atau jenis sesuatu (+ kata benda)', 'asking what kind/traits (+ noun)'],
          ['menanyakan jumlah orang', 'asking how many people'],
          ['menanyakan cara naik transportasi', 'asking how to take transport'],
          ['menanyakan harga barang', 'asking the price of something'],
        ],
        0,
        [
          ['Benar! どんな + KB menanyakan sifat atau jenis sesuatu.', 'Correct! どんな + noun asks what kind or what traits something has.'],
          ['Jumlah orang ditanyakan dengan 何人[なんにん].', 'Number of people uses 何人[なんにん].'],
          ['Cara pergi ditanyakan dengan どうやって.', 'Means of transport uses どうやって.'],
          ['Harga ditanyakan dengan いくら.', 'Price uses いくら.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata tanya yang cocok dengan jawaban "Kota yang tenang dan indah".', 'Choose the question word matching the answer "It is a quiet, pretty town."'],
        'A: 奈良[なら]は（　　）町[まち]ですか。　B: 静[しず]かできれいな町[まち]です。',
        [
          ['どんな', 'どんな'],
          ['いつ', 'いつ'],
          ['どこ', 'どこ'],
          ['いくつ', 'いくつ'],
        ],
        0,
        [
          ['Tepat! Jawaban berisi sifat (静かできれいな) menjawab pertanyaan どんな町ですか.', 'Correct! A descriptive answer (静かできれいな) directly answers どんな町ですか.'],
          ['いつ menanyakan waktu (kapan).', 'いつ asks when.'],
          ['どこ menanyakan lokasi (di mana).', 'どこ asks where.'],
          ['いくつ menanyakan jumlah benda atau usia.', 'いくつ asks how many or how old.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V279',
    meaning: ['sangat; amat', 'very; extremely'],
    usage: [
      'Kata keterangan penguat derajat untuk kalimat POSITIF (とても美味しい = sangat enak). Untuk kalimat negatif ("tidak terlalu ..."), jangan pakai とても; gunakan あまり (あまり美味しくない).',
      'Degree adverb intensifying AFFIRMATIVE statements (とても美味しい = very delicious). For negatives ("not very ..."), use あまり instead of とても.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'とても面白[おもしろ]い', translation: ['sangat menarik', 'very interesting'] },
        { ja: 'とても便利[べんり]だ', translation: ['sangat praktis', 'very convenient'] },
      ],
      nuance: [
        {
          compareTerm: 'あまり',
          diff: [
            'とても dipakai dalam kalimat positif ("sangat ..."); あまり berpasangan dengan bentuk negatif ("tidak terlalu ...").',
            'とても is used in affirmative sentences ("very ..."); あまり pairs with negatives ("not very ...").',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Memuji cuaca', 'Commenting on weather'],
        ja: '今日[きょう]は風[かぜ]が気持[きも]ちよくて、とてもいい天気[てんき]です。',
        translation: ['Hari ini anginnya sejuk dan cuacanya sangat bagus.', 'The breeze feels nice and the weather is very good today.'],
      },
      {
        context: ['Menceritakan restoran', 'Reviewing a restaurant'],
        ja: 'あの店[みせ]のカレーは安[やす]くてとても美味[おい]しいです。',
        translation: ['Kari di kedai itu murah dan sangat enak.', 'The curry at that shop is cheap and very delicious.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk とても.', 'Choose the right meaning for とても.'],
        'とても',
        [
          ['sangat; amat', 'very'],
          ['sama sekali tidak', 'not at all'],
          ['seperti apa', 'what kind of'],
          ['lurus ke depan', 'straight ahead'],
        ],
        0,
        [
          ['Benar! とても adalah kata keterangan penguat yang berarti sangat.', 'Correct! とても is an intensifier meaning very.'],
          ['Sama sekali tidak adalah 全然[ぜんぜん] (+ negatif).', 'Not at all is 全然[ぜんぜん] (+ negative).'],
          ['Seperti apa adalah どんな.', 'What kind of is どんな.'],
          ['Lurus adalah 真[ま]っ直[す]ぐ.', 'Straight ahead is 真[ま]っ直[す]ぐ.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata keterangan yang tepat untuk menguatkan kalimat positif berikut.', 'Choose the right adverb to intensify this positive sentence.'],
        '日本語[にほんご]の勉強[べんきょう]は（　　）楽[たの]しいです。',
        [
          ['とても', 'とても'],
          ['あまり', 'あまり'],
          ['全然[ぜんぜん]', '全然[ぜんぜん]'],
          ['どんな', 'どんな'],
        ],
        0,
        [
          ['Tepat! Kalimat positif (楽しいです) cocok dikuatkan dengan とても.', 'Correct! An affirmative sentence (楽しいです) takes とても.'],
          ['あまり memerlukan bentuk negatif (あまり楽しくない).', 'あまり requires a negative ending (あまり楽しくない).'],
          ['全然 memerlukan bentuk negatif (全然楽しくない).', '全然 requires a negative ending (全然楽しくない).'],
          ['どんな adalah kata tanya yang diikuti kata benda.', 'どんな is a question word before a noun.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V280',
    meaning: ['sungguh; benar-benar', 'really; truly'],
    usage: [
      'Menekankan ketulusan, rasa takjub, atau kebenaran suatu pernyataan (本当にありがとうございます = terima kasih banyak sungguh-sungguh; 本当に？ = benarkah?). Bisa dipakai di kalimat positif maupun negatif.',
      'Emphasizes sincerity, amazement, or truth (本当にありがとうございます = thank you so much truly; 本当に？ = really?). Works in both affirmative and negative sentences.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '本当[ほんとう]にありがとう', translation: ['terima kasih banyak sungguh', 'thank you so much really'] },
        { ja: '本当[ほんとう]に美味[おい]しい', translation: ['benar-benar enak', 'truly delicious'] },
      ],
    },
    examples: [
      {
        context: ['Berterima kasih', 'Expressing gratitude'],
        ja: '手伝[てつだ]ってくれて、本当[ほんとう]にありがとうございました。',
        translation: ['Terima kasih banyak telah benar-benar membantu saya.', 'Thank you truly for helping me.'],
      },
      {
        context: ['Terkagum pemandangan', 'Admiring a view'],
        ja: '山頂[さんちょう]からの景色[けしき]は本当[ほんとう]にきれいでした。',
        translation: ['Pemandangan dari puncak gunung tadi benar-benar indah.', 'The view from the mountaintop was truly breathtaking.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa arti kata 本当[ほんとう]に?', 'What does 本当[ほんとう]に mean?'],
        '本当[ほんとう]に',
        [
          ['sungguh; benar-benar', 'really; truly'],
          ['sedikit saja', 'just a little'],
          ['bagaimana caranya', 'how; by what means'],
          ['seperti apa', 'what kind of'],
        ],
        0,
        [
          ['Benar! 本当[ほんとう]に berarti sungguh atau benar-benar.', 'Correct! 本当[ほんとう]に means really or truly.'],
          ['Sedikit adalah 少[すこ]し.', 'A little is 少[すこ]し.'],
          ['Bagaimana caranya adalah どうやって.', 'How is どうやって.'],
          ['Seperti apa adalah どんな.', 'What kind of is どんな.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ungkapan terima kasih yang tulus berikut.', 'Complete this heartfelt thank-you expression.'],
        '今日[きょう]は駅[えき]まで送[おく]ってくれて、（　　）ありがとうございました。',
        [
          ['本当[ほんとう]に', '本当[ほんとう]に'],
          ['どんな', 'どんな'],
          ['あまり', 'あまり'],
          ['静[しず]かに', '静[しず]かに'],
        ],
        0,
        [
          ['Tepat! 本当にありがとうございました adalah ungkapan terima kasih tulus yang paling alami.', 'Correct! 本当にありがとうございました is the most natural heartfelt thank-you.'],
          ['どんな adalah kata tanya.', 'どんな is a question word.'],
          ['あまり memerlukan bentuk negatif.', 'あまり requires a negative predicate.'],
          ['静かに berarti dengan tenang/diam-diam.', '静かに means quietly.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
