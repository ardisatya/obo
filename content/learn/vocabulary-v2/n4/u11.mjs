// JLPT N4 Unit 11 — Perasaan dan harapan (Emotions, Reactions & Hopes)
// Single-source bilingual authored module (35 items: V351–V385).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V351',
    meaning: ['senang; gembira (perasaan pribadi)', 'happy; glad; delighted (personal feeling)'],
    usage: [
      'Menyatakan rasa senang atau gembira yang langsung dirasakan pembicara atas suatu kejadian tertentu (合格してうれしい = senang karena lulus). Untuk menggambarkan kegembiraan orang ketiga, gunakan 〜うれしそう atau verba 喜ぶ.',
      'Expresses personal gladness over a specific event (合格してうれしい = glad to have passed). For a third person’s feelings, use うれしそう or the verb 喜ぶ.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '合格[ごうかく]してうれしい', translation: ['senang karena lulus', 'happy to have passed'] },
        { ja: 'うれしいニュース', translation: ['kabar gembira', 'happy news'] },
      ],
      trap: {
        wrong: ['田中[たなか]さんはプレゼントをもらってうれしいです', '田中[たなか]さんはプレゼントをもらってうれしいです'],
        right: ['田中[たなか]さんはプレゼントをもらってうれしそうです', '田中[たなか]さんはプレゼントをもらってうれしそうです'],
        note: [
          'Kata sifat perasaan seperti うれしい, 悲しい, dan 寂しい dalam bentuk polos umumnya hanya dipakai untuk perasaan pembicara sendiri (atau bertanya kepada lawan bicara). Untuk orang ketiga, tambahkan 〜そうだ / 〜がっている atau pakai verba 喜ぶ.',
          'Emotion adjectives like うれしい, 悲しい, and 寂しい in plain form normally describe the speaker’s own feeling (or ask the listener). For a third person, add 〜そうだ / 〜がっている or use 喜ぶ.',
        ],
      },
    },
    examples: [
      {
        context: ['Menerima ucapan selamat', 'Receiving congratulations'],
        ja: 'ずっと欲[ほ]しかった本[ほん]を友達[ともだち]が誕生日[たんじょうび]に贈[おく]ってくれて、本当[ほんとう]にうれしかったです。',
        translation: ['Saya benar-benar senang karena teman menghadiahkan buku yang sudah lama saya inginkan di hari ulang tahun.', 'I was truly delighted when my friend gave me the book I had long wanted for my birthday.'],
      },
      {
        context: ['Bertemu teman lama', 'Reuniting with a friend'],
        ja: 'こんなに久[ひさ]しぶりにみんなと会[あ]えて、心[こころ]からうれしいです。',
        translation: ['Saya senang sekali dari lubuk hati bisa bertemu lagi dengan semuanya setelah sekian lama.', 'I am genuinely happy to see everyone again after such a long time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang paling alami saat menceritakan kegembiraan ORANG KETIGA (Sato).', 'Choose the most natural sentence when describing a THIRD PERSON’s (Sato’s) happiness.'],
        '佐藤[さとう]さんは試験[しけん]に合格[ごうかく]して（　）。',
        [
          ['とてもうれしそうでした', 'とてもうれしそうでした'],
          ['とてもうれしいです', 'とてもうれしいです'],
          ['とても眠[ねむ]いです', 'とても眠[ねむ]いです'],
          ['とても羨[うらや]ましいです', 'とても羨[うらや]ましいです'],
        ],
        0,
        [
          ['Benar! Untuk perasaan orang ketiga, tambahkan 〜そうだ (うれしそう) agar alami.', 'Correct! For a third person’s emotion, add 〜そうだ (うれしそう).'],
          ['うれしい polos terdengar tidak alami untuk menebak batin orang ketiga tanpa 〜そうだ / 〜と言っていた.', 'Plain うれしい sounds unnatural for asserting a third person’s inner feeling.'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
          ['羨ましい berarti iri hati.', '羨ましい means envious.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bentuk sambung (て-form) yang tepat dari うれしい.', 'Choose the correct て-form of うれしい.'],
        'うれしい → （　）',
        [
          ['うれしくて', 'うれしくて'],
          ['うれしいで', 'うれしいで'],
          ['うれしいて', 'うれしいて'],
          ['うれしって', 'うれしって'],
        ],
        0,
        [
          ['Benar! Kata sifat-い mengubah い menjadi くて (うれしくて).', 'Correct! i-adjectives change い to くて (うれしくて).'],
          ['で dipakai untuk kata sifat-な dan kata benda.', 'で is for na-adjectives and nouns.'],
          ['い harus diganti くて, bukan ditambah て.', 'Replace い with くて instead of adding て.'],
          ['Bukan うれしって.', 'Not うれしって.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V352',
    meaning: ['sedih; menyedihkan', 'sad; sorrowful'],
    usage: [
      'Menyatakan rasa sedih saat berpisah, kehilangan, atau mendengar berita duka (悲しい知らせ = kabar sedih, 悲しくなる = menjadi sedih). Padanan verba untuk orang ketiga adalah 悲しむ.',
      'Expresses sadness over farewells, loss, or tragic news (悲しい知らせ = sad news, 悲しくなる = become sad). Verb counterpart for third-person reactions: 悲しむ.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '悲[かな]しい知[し]らせ', translation: ['kabar duka / berita menyedihkan', 'sad news'] },
        { ja: '悲[かな]しい気持[きも]ちになる', translation: ['merasa sedih', 'to feel sad'] },
      ],
      kanjiLinks: [{ character: '悲', meaning: ['sedih; duka', 'sad; grieve'] }],
    },
    examples: [
      {
        context: ['Menonton film', 'Watching a movie'],
        ja: '最後[さいご]のシーンがあまりにも悲[かな]しくて、映画館[えいがかん]で思[おも]わず泣[な]いてしまいました。',
        translation: ['Adegan terakhirnya begitu menyedihkan sampai saya tak kuasa menahan tangis di bioskop.', 'The final scene was so sad that I ended up crying in the movie theater.'],
      },
      {
        context: ['Perpisahan sahabat', 'Parting with a friend'],
        ja: '仲[なか]の良[よ]かった同僚[どうりょう]が遠[とお]くへ転勤[てんきん]してしまうと知[し]って、とても悲[かな]しいです。',
        translation: ['Mengetahui rekan akrab saya akan dipindahtugaskan jauh, saya merasa sangat sedih.', 'Learning that my close coworker is transferring far away makes me very sad.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 悲[かな]しい.', 'Choose the correct reading for 悲[かな]しい.'],
        '悲[かな]しい',
        [
          ['かなしい', 'かなしい'],
          ['さびしい', 'さびしい'],
          ['くやしい', 'くやしい'],
          ['くるしい', 'くるしい'],
        ],
        0,
        [
          ['Benar! 悲しい dibaca かなしい.', 'Correct! 悲しい is read かなしい.'],
          ['さびしい adalah 寂しい (kesepian).', 'さびしい is 寂しい (lonely).'],
          ['くやしい adalah 悔しい (kesal/kecewa pada diri sendiri).', 'くやしい is 悔しい (frustrated/mortified).'],
          ['くるしい adalah 苦しい (sesak/tersiksa).', 'くるしい is 苦しい (painful/suffocating).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Toko kue kesayangan sejak kecil akan segera tutup permanen sehingga Anda merasa sedih. Lengkapi kalimatnya.', 'Your favorite childhood bakery is closing permanently, leaving you sad. Complete the sentence.'],
        '子[こ]どものころから通[かよ]っていたパン屋[や]が閉店[へいてん]すると聞[き]いて、（　）気持[きも]ちになりました。',
        [
          ['悲[かな]しい', '悲[かな]しい'],
          ['うれしい', 'うれしい'],
          ['眠[ねむ]い', '眠[ねむ]い'],
          ['羨[うらや]ましい', '羨[うらや]ましい'],
        ],
        0,
        [
          ['Tepat! 悲しい気持ちになりました berarti hati terasa sedih.', 'Spot on! 悲しい気持ちになりました means I felt sad.'],
          ['うれしい berarti senang.', 'うれしい means happy.'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
          ['羨ましい berarti iri hati.', '羨ましい means envious.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V353',
    meaning: ['kesepian; sepi; rindu suasana ramai', 'lonely; lonesome; desolate'],
    usage: [
      'Menyatakan rasa sepi karena sendirian, berpisah dengan orang terdekat, atau suasana tempat yang lengang (一人だと寂しい = kesepian kalau sendirian, 寂しい通り = jalan yang sepi). Dapat pula dibaca さみしい dalam percakapan.',
      'Expresses feeling lonely when alone or after someone leaves, or a deserted atmosphere (寂しい気持ち = lonely feeling, 寂しい通り = deserted street). Also pronounced さみしい.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '少[すこ]し寂[さび]しくなる', translation: ['jadi agak kesepian', 'to feel a bit lonely'] },
        { ja: '夜道[よみち]が寂[さび]しい', translation: ['jalan malamnya sepi', 'the road at night is deserted'] },
      ],
      kanjiLinks: [{ character: '寂', meaning: ['sepi; sunyi', 'lonely; quiet'] }],
    },
    examples: [
      {
        context: ['Merantau pertama kali', 'Moving away from home'],
        ja: '一人暮[ひとりぐ]らしを始[はじ]めたばかりのころは、夜[よる]になると少[すこ]し寂[さび]しかったです。',
        translation: ['Saat baru mulai tinggal sendiri, setiap malam tiba saya merasa agak kesepian.', 'When I first started living alone, I felt a little lonely once night fell.'],
      },
      {
        context: ['Teman pulang ke negaranya', 'Friend returning home'],
        ja: '留学生[りゅうがくせい]の友達[ともだち]が来月[らいげつ]帰国[きこく]してしまうので、とても寂[さび]しくなります。',
        translation: ['Karena teman mahasiswa asing saya pulang ke negaranya bulan depan, saya akan merasa sangat kesepian.', 'My exchange-student friend is returning home next month, so I am going to miss them a lot.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 寂[さび]しい.', 'Choose the correct reading for 寂[さび]しい.'],
        '寂[さび]しい',
        [
          ['さびしい', 'さびしい'],
          ['かなしい', 'かなしい'],
          ['はずかしい', 'はずかしい'],
          ['こわい', 'こわい'],
        ],
        0,
        [
          ['Benar! 寂しい dibaca さびしい (varian percakapan さみしい juga umum).', 'Correct! 寂しい is read さびしい (spoken variant さみしい is also common).'],
          ['かなしい adalah 悲しい (sedih).', 'かなしい is 悲しい (sad).'],
          ['はずかしい adalah 恥ずかしい (malu).', 'はずかしい is 恥ずかしい (embarrassed).'],
          ['こわい adalah 怖い (takut/menyeramkan).', 'こわい is 怖い (scary).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Setelah tamu-tamu pesta pulang, rumah yang tadinya ramai mendadak terasa sepi. Lengkapi kalimatnya.', 'After the party guests leave, the lively house suddenly feels quiet and lonely. Complete the sentence.'],
        'にぎやかだった親戚[しんせき]みんなが帰[かえ]ってしまうと、家[いえ]の中[なか]が急[きゅう]に（　）なりますね。',
        [
          ['寂[さび]しく', '寂[さび]しく'],
          ['怖[こわ]く', '怖[こわ]く'],
          ['悔[くや]しく', '悔[くや]しく'],
          ['眠[ねむ]く', '眠[ねむ]く'],
        ],
        0,
        [
          ['Tepat! 寂しくなります menangkap nuansa rumah yang mendadak lengang/sepi.', 'Spot on! 寂しくなります captures the house suddenly feeling empty and lonely.'],
          ['怖く berarti menjadi menakutkan.', '怖く means becoming scary.'],
          ['悔しく berarti merasa kesal/kecewa.', '悔しく means feeling frustrated.'],
          ['眠く berarti menjadi mengantuk.', '眠く means getting sleepy.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V354',
    meaning: ['takut; menakutkan; seram', 'scary; frightening; afraid'],
    usage: [
      'Menyatakan baik sifat sesuatu yang menakutkan (怖い映画 = film horor) maupun rasa takut pembicara (高い所が怖い = saya takut tempat tinggi). Untuk rasa takut orang ketiga, pakai 怖がる.',
      'Describes both something scary (怖い映画 = scary movie) and one’s own fear (高い所が怖い = afraid of heights). For a third person’s fear, use 怖がる.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '高[たか]い所[ところ]が怖[こわ]い', translation: ['takut ketinggian', 'afraid of heights'] },
        { ja: '怖[こわ]い夢[ゆめ]を見[み]る', translation: ['bermimpi buruk / seram', 'to have a nightmare'] },
      ],
      kanjiLinks: [{ character: '怖', meaning: ['takut; seram', 'fear; dread'] }],
    },
    examples: [
      {
        context: ['Berbagi cerita', 'Chatting with friends'],
        ja: '私[わたし]はホラー映画[えいが]が怖[こわ]くて、夜[よる]一人[ひとり]では絶対[ぜったい]に見[み]られません。',
        translation: ['Saya takut menonton film horor, jadi sama sekali tidak sanggup menonton sendirian di malam hari.', 'Horror movies scare me so much that I can never watch one alone at night.'],
      },
      {
        context: ['Malam hujan badai', 'Stormy night'],
        ja: '昨夜[ゆうべ]は近[ちか]くに雷[かみなり]が落[お]ちて、音[おと]がとても怖[こわ]かったです。',
        translation: ['Tadi malam petir menyambar di dekat sini, suaranya sangat menakutkan.', 'Lightning struck nearby last night, and the thunder was terrifying.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 怖[こわ]い.', 'Choose the correct reading for 怖[こわ]い.'],
        '怖[こわ]い',
        [
          ['こわい', 'こわい'],
          ['ふい', 'ふい'],
          ['つらい', 'つらい'],
          ['ひどい', 'ひどい'],
        ],
        0,
        [
          ['Benar! 怖い dibaca こわい.', 'Correct! 怖い is read こわい.'],
          ['ふ adalah bacaan on-yomi (seperti 恐怖 きょうふ).', 'ふ is the on-yomi (as in 恐怖).'],
          ['つらい adalah 辛い (berat/pedih).', 'つらい is 辛い (tough/painful).'],
          ['ひどい adalah 酷い (parah/kejam).', 'ひどい is 酷い (terrible/harsh).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda tidak berani naik wahana roller coaster karena takut ketinggian. Lengkapi kalimatnya.', 'You avoid roller coasters because heights terrify you. Complete the sentence.'],
        'ジェットコースターはスピードが速[はや]くて高[たか]いので、私[わたし]にはちょっと（　）です。',
        [
          ['怖[こわ]い', '怖[こわ]い'],
          ['眠[ねむ]い', '眠[ねむ]い'],
          ['寂[さび]しい', '寂[さび]しい'],
          ['幸[しあわ]せ', '幸[しあわ]せ'],
        ],
        0,
        [
          ['Tepat! 怖いです menyatakan rasa takut terhadap wahana tersebut.', 'Spot on! 怖いです expresses being scared of the ride.'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
          ['寂しい berarti kesepian.', '寂しい means lonely.'],
          ['幸せ berarti bahagia.', '幸せ means happy/blessed.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V355',
    meaning: ['malu; memalukan; canggung', 'embarrassed; shy; ashamed'],
    usage: [
      'Menyatakan rasa malu karena salah ucap/bertingkah (恥ずかしい思いをする = mengalami kejadian memalukan) maupun rasa pemalu di depan umum (人前で話すのが恥ずかしい = malu berbicara di depan orang). Untuk orang ketiga, gunakan 恥ずかしがる.',
      'Expresses embarrassment over a slip-up (恥ずかしい思いをする) or shyness in public (人前で話すのが恥ずかしい). For a third person, use 恥ずかしがる.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '恥[は]ずかしい思[おも]いをする', translation: ['mengalami kejadian memalukan', 'to have an embarrassing experience'] },
        { ja: '人前[ひとまえ]で歌[うた]うのは恥[は]ずかしい', translation: ['malu bernyanyi di depan orang', 'embarrassed to sing in front of others'] },
      ],
      kanjiLinks: [{ character: '恥', meaning: ['malu', 'shame; shyness'] }],
    },
    examples: [
      {
        context: ['Kejadian kecil di kereta', 'Slip-up on the train'],
        ja: '電車[でんしゃ]の中[なか]で声[こえ]を出[だ]して寝言[ねごと]を言[い]ってしまい、とても恥[は]ずかしかったです。',
        translation: ['Saya sampai mengigau bersuara di dalam kereta, rasanya malu sekali.', 'I talked in my sleep out loud on the train and felt terribly embarrassed.'],
      },
      {
        context: ['Berlatih berbicara', 'Speaking practice'],
        ja: '最初[さいしょ]は発音[はつおん]を間違[まちが]えるのが恥[は]ずかしかったですが、今[いま]は積極的[せっきょくてき]に話[はな]しています。',
        translation: ['Awalnya saya malu kalau salah pelafalan, tetapi sekarang saya aktif berbicara.', 'At first I was shy about mispronouncing words, but now I speak up actively.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 恥[は]ずかしい.', 'Choose the correct reading for 恥[は]ずかしい.'],
        '恥[は]ずかしい',
        [
          ['はずかしい', 'はずかしい'],
          ['はすかしい', 'はすかしい'],
          ['うらやましい', 'うらやましい'],
          ['かなしい', 'かなしい'],
        ],
        0,
        [
          ['Benar! 恥ずかしい dibaca はずかしい (memakai ず, bukan す).', 'Correct! 恥ずかしい is read はずかしい (voiced ず, not す).'],
          ['Memakai ず bersuara: はずかしい.', 'Uses voiced ず: はずかしい.'],
          ['うらやましい adalah 羨ましい (iri).', 'うらやましい is 羨ましい (envious).'],
          ['かなしい adalah 悲しい (sedih).', 'かなしい is 悲しい (sad).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyapa orang yang dikira teman lama, padahal ternyata orang asing sehingga merasa malu sekali. Lengkapi kalimatnya.', 'You wave at a stranger mistaking them for a friend and feel mortified. Complete the sentence.'],
        '全[まった]く知[し]らない人[ひと]に「おはよう！」と声[こえ]をかけてしまい、顔[かお]が赤[あか]くなるほど（　）でした。',
        [
          ['恥[は]ずかしい', '恥[は]ずかしい'],
          ['苦[くる]しい', '苦[くる]しい'],
          ['羨[うらや]ましい', '羨[うらや]ましい'],
          ['眠[ねむ]い', '眠[ねむ]い'],
        ],
        0,
        [
          ['Tepat! 顔が赤くなるほど恥ずかしい berarti malu sampai wajah memerah.', 'Spot on! 顔が赤くなるほど恥ずかしい means so embarrassed my face turned red.'],
          ['苦しい berarti sesak/tersiksa.', '苦しい means painful/suffocating.'],
          ['羨ましい berarti iri hati.', '羨ましい means envious.'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V356',
    meaning: ['mengantuk', 'sleepy; drowsy'],
    usage: [
      'Menyatakan rasa kantuk fisik (眠くてたまらない = mengantuk tak tertahankan, 眠くなる = mulai mengantuk). Perhatikan bedanya dengan 眠る (verba: tidur/terlelap).',
      'Expresses physical drowsiness (眠くてたまらない = unbearably sleepy, 眠くなる = get sleepy). Distinct from the verb 眠る (to sleep).',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '眠[ねむ]くなる', translation: ['mulai mengantuk', 'to get sleepy'] },
        { ja: '眠[ねむ]くてたまらない', translation: ['mengantuk sekali tak tertahankan', 'unbearably sleepy'] },
      ],
      kanjiLinks: [{ character: '眠', meaning: ['tidur; kantuk', 'sleep'] }],
    },
    examples: [
      {
        context: ['Sesudah makan siang', 'After lunch'],
        ja: 'お昼[ひる]ごはんをお腹[なか]いっぱい食[た]べると、午後[ごご]の授業[じゅぎょう]中[ちゅう]にどうしても眠[ねむ]くなります。',
        translation: ['Kalau makan siang terlalu kenyang, saat pelajaran siang pasti jadi mengantuk.', 'Whenever I eat a full lunch, I inevitably get sleepy during afternoon classes.'],
      },
      {
        context: ['Begadang mengerjakan laporan', 'Pulling a late night'],
        ja: '昨夜[ゆうべ]は三時間[さんじかん]しか寝[ね]ていないので、今[いま]とても眠[ねむ]いです。',
        translation: ['Karena tadi malam cuma tidur tiga jam, sekarang saya sangat mengantuk.', 'I only slept three hours last night, so I am super sleepy right now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 眠[ねむ]い.', 'Choose the correct reading for 眠[ねむ]い.'],
        '眠[ねむ]い',
        [
          ['ねむい', 'ねむい'],
          ['みんい', 'みんい'],
          ['ねぶい', 'ねぶい'],
          ['ねい', 'ねい'],
        ],
        0,
        [
          ['Benar! 眠い dibaca ねむい.', 'Correct! 眠い is read ねむい.'],
          ['みん adalah bacaan on-yomi (seperti 睡眠 すいみん).', 'みん is the on-yomi (as in 睡眠).'],
          ['Bentuk bakunya ねむい.', 'The standard form is ねむい.'],
          ['Jangan hilangkan む.', 'Do not drop む.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat mengemudi di jalan tol dan mulai terasa kantuk, wajib menepi beristirahat. Lengkapi kalimatnya.', 'If you feel drowsy while driving on the highway, you must pull over and rest. Complete the sentence.'],
        '運転[うんてん]中[ちゅう]に（　）なったら、無理[むり]をせずサービスエリアで休憩[きゅうけい]してください。',
        [
          ['眠[ねむ]く', '眠[ねむ]く'],
          ['悔[くや]しく', '悔[くや]しく'],
          ['怖[こわ]く', '怖[こわ]く'],
          ['うれしく', 'うれしく'],
        ],
        0,
        [
          ['Tepat! 眠くなったら berarti “kalau mulai mengantuk”.', 'Spot on! 眠くなったら means “if you start feeling sleepy”.'],
          ['悔しく berarti kesal/kecewa.', '悔しく means frustrated.'],
          ['怖く berarti takut.', '怖く means scared.'],
          ['うれしく berarti senang.', 'うれしく means happy.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V357',
    meaning: ['sesak; menyiksa; berat / sulit secara batin atau finansial', 'painful; suffocating; tough; financially strained'],
    usage: [
      'Menyatakan rasa sesak fisik (息が苦しい = napas sesak, お腹が苦しい = kekenyangan sampai begah), tekanan batin (胸が苦しい = dada terasa sesak/pedih), maupun kondisi ekonomi/posisi yang terjepit (生活が苦しい = hidup pas-pasan).',
      'Covers physical discomfort (息が苦しい = hard to breathe, お腹が苦しい = painfully full), emotional distress (胸が苦しい), and financial hardship (生活が苦しい).',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '息[いき]が苦[くる]しい', translation: ['napas terasa sesak', 'short of breath / hard to breathe'] },
        { ja: '生活[せいかつ]が苦[くる]しい', translation: ['kondisi ekonomi/hidup berat', 'financially strapped'] },
      ],
      kanjiLinks: [{ character: '苦', meaning: ['pahit; derita', 'bitter; suffer'] }],
    },
    examples: [
      {
        context: ['Makan terlalu banyak', 'Overeating'],
        ja: 'バイキングで食[た]べすぎてしまい、お腹[なか]がいっぱいで少[すこ]し苦[くる]しいです。',
        translation: ['Saya makan terlalu banyak di prasmanan sampai perut penuh dan agak begah.', 'I ate way too much at the buffet and my stomach feels uncomfortably stuffed.'],
      },
      {
        context: ['Berlari maraton', 'Running a marathon'],
        ja: '最後[さいご]の坂道[さかみち]は息[いき]が苦[くる]しかったですが、応援[おうえん]の声[こえ]に励[はげ]まされて走[はし]り切[き]りました。',
        translation: ['Di tanjakan terakhir napas terasa sesak sekali, tetapi semangat dari sorakan membuat saya tuntas berlari.', 'My breathing was labored on the last hill, yet the cheering kept me going to the finish.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 苦[くる]しい.', 'Choose the correct reading for 苦[くる]しい.'],
        '苦[くる]しい',
        [
          ['くるしい', 'くるしい'],
          ['にがしい', 'にがしい'],
          ['くしい', 'くしい'],
          ['くやしい', 'くやしい'],
        ],
        0,
        [
          ['Benar! 苦しい dibaca くるしい (beda dengan 苦い にがい = pahit!).', 'Correct! 苦しい is read くるしい (unlike 苦い にがい = bitter!).'],
          ['にがい adalah rasa pahit (苦い).', 'にがい is the taste “bitter” (苦い).'],
          ['く adalah bacaan on-yomi (seperti 苦労 くろう).', 'く is the on-yomi (as in 苦労).'],
          ['くやしい adalah 悔しい (kesal/kecewa).', 'くやしい is 悔しい (frustrated).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena memakai kerah terlalu ketat, leher terasa sesak. Lengkapi kalimatnya.', 'Because the collar is too tight, it feels suffocating around your neck. Complete the sentence.'],
        'ネクタイをきつく締[し]めすぎて、首[くび]のまわりがちょっと（　）です。',
        [
          ['苦[くる]しい', '苦[くる]しい'],
          ['羨[うらや]ましい', '羨[うらや]ましい'],
          ['寂[さび]しい', '寂[さび]しい'],
          ['幸[しあわ]せ', '幸[しあわ]せ'],
        ],
        0,
        [
          ['Tepat! 苦しい menyatakan rasa sesak/tercekik.', 'Spot on! 苦しい conveys physical tightness/discomfort.'],
          ['羨ましい berarti iri hati.', '羨ましい means envious.'],
          ['寂しい berarti kesepian.', '寂しい means lonely.'],
          ['幸せ berarti bahagia.', '幸せ means happy.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V358',
    meaning: ['kesal; kecewa berat (karena kalah tipis atau gagal oleh kesalahan sendiri)', 'frustrated; mortified; bitter (at losing or falling short)'],
    usage: [
      'Menyatakan rasa gemas, kesal, dan menyesal yang kuat saat kalah tipis, gagal padahal sudah berusaha keras, atau membuat kesalahan konyol (あと一点で負けて悔しい = kesal sekali kalah cuma selisih satu poin!). Sering mendorong tekad membalas lebih baik.',
      'Expresses intense frustration or chagrin at narrowly losing, falling short after hard effort, or making a silly mistake (あと一点で負けて悔しい). Often fuels determination to do better next time.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '負[ま]けて悔[くや]しい', translation: ['kesal/gemas karena kalah', 'frustrated at losing'] },
        { ja: '悔[くや]しい思[おも]いをする', translation: ['merasakan pahitnya kekalahan/kekesalan', 'to experience bitter frustration'] },
      ],
      kanjiLinks: [{ character: '悔', meaning: ['sesal; kesal', 'regret; chagrin'] }],
    },
    examples: [
      {
        context: ['Hasil ujian JLPT', 'Exam score'],
        ja: '合格[ごうかく]ラインにあと二点[にてん]足[た]りなくて、本当[ほんとう]に悔[くや]しかったです。次[つぎ]は絶対[ぜったい]に受[う]かります。',
        translation: ['Kurang dua poin saja dari batas lulus, rasanya benar-benar kesal! Berikutnya saya pasti lulus.', 'Missing the passing score by just two points was so frustrating! Next time I will pass for sure.'],
      },
      {
        context: ['Pertandingan basket', 'Basketball game'],
        ja: '最後[さいご]の十秒[じゅうびょう]で逆転[ぎゃくてん]されてしまい、選手[せんしゅ]たちは悔[くや]しそうに涙[なみだ]を流[なが]していました。',
        translation: ['Karena dibalikkan di sepuluh detik terakhir, para pemain menangis tampak sangat kecewa.', 'After losing the lead in the final ten seconds, the players shed tears of bitter frustration.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 悔[くや]しい.', 'Choose the correct reading for 悔[くや]しい.'],
        '悔[くや]しい',
        [
          ['くやしい', 'くやしい'],
          ['くるしい', 'くるしい'],
          ['かなしい', 'かなしい'],
          ['かいしい', 'かいしい'],
        ],
        0,
        [
          ['Benar! 悔しい dibaca くやしい.', 'Correct! 悔しい is read くやしい.'],
          ['くるしい adalah 苦しい (sesak/menyiksa).', 'くるしい is 苦しい (painful).'],
          ['かなしい adalah 悲しい (sedih).', 'かなしい is 悲しい (sad).'],
          ['かい adalah bacaan on-yomi (seperti 後悔 こうかい).', 'かい is the on-yomi (as in 後悔).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Padahal jawaban soal itu sudah Anda hafal semalam, tetapi lupa saat ujian sehingga terasa sangat kesal. Lengkapi kalimatnya.', 'You memorized the answer last night yet blanked on the exam, feeling deeply frustrated. Complete the sentence.'],
        '昨日[きのう]覚[おぼ]えたばかりの漢字[かんじ]をテストで書[か]けなくて、とても（　）です。',
        [
          ['悔[くや]しい', '悔[くや]しい'],
          ['眠[ねむ]い', '眠[ねむ]い'],
          ['怖[こわ]い', '怖[こわ]い'],
          ['寂[さび]しい', '寂[さび]しい'],
        ],
        0,
        [
          ['Tepat! 悔しい menangkap rasa gemas/kesal karena gagal melakukan hal yang seharusnya bisa.', 'Spot on! 悔しい captures kicking yourself over missing something you knew.'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
          ['怖い berarti takut.', '怖い means scared.'],
          ['寂しい berarti kesepian.', '寂しい means lonely.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V359',
    meaning: ['bahagia; kebahagiaan (mendalam / jangka panjang)', 'happy; fortunate; happiness'],
    usage: [
      'Berfungsi sebagai kata sifat-な sekaligus kata benda untuk kebahagiaan hidup yang hangat dan mendalam (幸せな家庭 = keluarga bahagia, 幸せを祈る = mendoakan kebahagiaan). Berbeda dari うれしい yang lebih sesaat/reaktif.',
      'Both na-adjective and noun expressing deep, lasting life happiness or contentment (幸せな家庭 = happy family, 幸せを祈る = wish someone happiness), deeper than momentary うれしい.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '幸[しあわ]せな時間[じかん]', translation: ['waktu yang membahagiakan', 'a blissful / happy time'] },
        { ja: '幸[しあわ]せを祈[いの]る', translation: ['mendoakan kebahagiaan', 'to pray for someone’s happiness'] },
      ],
      nuance: [
        {
          compareTerm: 'うれしい',
          compareReading: 'うれしい',
          diff: [
            'うれしい adalah rasa senang sesaat atas kejadian tertentu (dapat kado, dipuji), sedangkan 幸[しあわ]せ adalah rasa bahagia yang lebih dalam dan menyeluruh atas hidup, keluarga, atau momen penuh syukur.',
            'うれしい is an immediate reaction to good news or a gift, whereas 幸[しあわ]せ is deeper, enduring happiness and fulfillment in life or relationships.',
          ],
        },
      ],
      kanjiLinks: [{ character: '幸', meaning: ['bahagia; mujur', 'happiness; fortune'] }],
    },
    examples: [
      {
        context: ['Ucapan pernikahan', 'Wedding wishes'],
        ja: 'ご結婚[けっこん]おめでとうございます。お二人[ふたり]の末永[すえなが]い幸[しあわ]せを心[こころ]よりお祈[いの]りします。',
        translation: ['Selamat atas pernikahan Anda. Saya mendoakan kebahagiaan kalian berdua selamanya dari lubuk hati.', 'Congratulations on your wedding! I sincerely wish you both lasting happiness.'],
      },
      {
        context: ['Momen sederhana', 'Simple joys'],
        ja: '休日[きゅうじつ]の朝[あさ]、家族[かぞく]みんなでゆっくり朝[あさ]ごはんを食[た]べるときが一番[いちばん]幸[しあわ]せです。',
        translation: ['Saat paling bahagia bagi saya adalah sarapan santai bersama seluruh keluarga di pagi hari libur.', 'Eating a leisurely breakfast with the whole family on a holiday morning is when I feel happiest.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 幸[しあわ]せ.', 'Choose the correct reading for 幸[しあわ]せ.'],
        '幸[しあわ]せ',
        [
          ['しあわせ', 'しあわせ'],
          ['さいわせ', 'さいわせ'],
          ['こうわせ', 'こうわせ'],
          ['さちわせ', 'さちわせ'],
        ],
        0,
        [
          ['Benar! 幸せ dibaca しあわせ.', 'Correct! 幸せ is read しあわせ.'],
          ['さいわい adalah 幸い (untungnya / syukurlah).', 'さいわい is 幸い (fortunately).'],
          ['こう adalah bacaan on-yomi (seperti 幸福 こうふく).', 'こう is the on-yomi (as in 幸福).'],
          ['さち adalah bacaan kun untuk “berkah hasil bumi/laut” (海の幸).', 'さち is used in phrases like 海の幸 (bounty of the sea).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mendoakan teman yang baru menikah agar membina keluarga yang bahagia. Lengkapi kalimatnya.', 'You wish your newlywed friend a happy family life. Complete the sentence.'],
        'いつまでも笑顔[えがお]の絶[た]えない（　）な家庭[かてい]を築[きず]いてくださいね。',
        [
          ['幸[しあわ]せ', '幸[しあわ]せ'],
          ['不安[ふあん]', '不安[ふあん]'],
          ['がっかり', 'がっかり'],
          ['機嫌[きげん]', '機嫌[きげん]'],
        ],
        0,
        [
          ['Tepat! 幸せな家庭 berarti keluarga yang bahagia (kata sifat-な memakai な).', 'Spot on! 幸せな家庭 means a happy home (na-adjective takes な).'],
          ['不安 berarti cemas/gelisah.', '不安 means anxious.'],
          ['がっかり berarti kecewa/patah semangat.', 'がっかり means disappointed.'],
          ['機嫌 berarti suasana hati/mood.', '機嫌 means mood.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V360',
    meaning: ['cemas; gelisah; khawatir', 'anxious; uneasy; anxiety'],
    usage: [
      'Lawan kata 安心 (prefiks 不 + 安). Menyatakan rasa tidak tenang terhadap masa depan, ujian, kesehatan, atau hal yang belum pasti (不安を感じる = merasa cemas, 将来が不安だ = khawatir akan masa depan). Kata benda dan kata sifat-な.',
      'Antonym of 安心 (不 + 安). Expresses uneasiness about the future, exams, health, or uncertainty (不安を感じる = feel anxious, 将来が不安だ = uneasy about the future). Noun and na-adjective.',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '不安[ふあん]を感[かん]じる', translation: ['merasa cemas / gelisah', 'to feel anxious'] },
        { ja: '不安[ふあん]な気持[きも]ち', translation: ['perasaan tidak tenang / khawatir', 'uneasy feelings'] },
      ],
      kanjiLinks: [
        { character: '不', meaning: ['tidak', 'un-; non-'] },
        { character: '安', meaning: ['tenang; damai', 'peace; calm'] },
      ],
    },
    examples: [
      {
        context: ['Pindah ke negara baru', 'Moving abroad'],
        ja: '初[はじ]めての海外[かいがい]生活[せいかつ]なので期待[きたい]もありますが、少[すこ]し不安[ふあん]も感[かん]じています。',
        translation: ['Karena ini pertama kalinya tinggal di luar negeri, ada rasa antusias tetapi saya juga merasa agak cemas.', 'Since it is my first time living abroad, I feel excited yet also a little anxious.'],
      },
      {
        context: ['Menjelang wawancara', 'Before an interview'],
        ja: '面接[めんせつ]の前日[ぜんじつ]は不安[ふあん]でなかなか眠[ねむ]れませんでした。',
        translation: ['Sehari sebelum wawancara saya merasa gelisah sampai sulit tidur.', 'The night before the interview I felt so uneasy that I could hardly sleep.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 不安[ふあん].', 'Choose the correct reading for 不安[ふあん].'],
        '不安[ふあん]',
        [
          ['ふあん', 'ふあん'],
          ['ぶあん', 'ぶあん'],
          ['ふやす', 'ふやす'],
          ['ふなん', 'ふなん'],
        ],
        0,
        [
          ['Benar! 不安 dibaca ふあん.', 'Correct! 不安 is read ふあん.'],
          ['不 dibaca ふ tanpa tenten di sini.', '不 is unvoiced ふ here.'],
          ['Memakai on-yomi あん, bukan kun やす.', 'Uses on-yomi あん, not kun やす.'],
          ['安 dibaca あん, bukan なん.', '安 is read あん, not なん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena belum ada kabar dari keluarga setelah gempa, Anda merasa sangat cemas. Lengkapi kalimatnya.', 'With no word yet from your family after an earthquake, you feel deeply anxious. Complete the sentence.'],
        '地震[じしん]のあと家族[かぞく]と連絡[れんらく]が取[と]れず、とても（　）でした。',
        [
          ['不安[ふあん]', '不安[ふあん]'],
          ['幸[しあわ]せ', '幸[しあわ]せ'],
          ['興味[きょうみ]', '興味[きょうみ]'],
          ['機嫌[きげん]', '機嫌[きげん]'],
        ],
        0,
        [
          ['Tepat! とても不安でした berarti sangat cemas/khawatir.', 'Spot on! とても不安でした means I felt very anxious.'],
          ['幸せ berarti bahagia.', '幸せ means happy.'],
          ['興味 berarti minat/ketertarikan.', '興味 means interest.'],
          ['機嫌 berarti mood.', '機嫌 means mood.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V361',
    meaning: ['kecewa; patah semangat; lesu', 'disappointed; disheartened; let down'],
    usage: [
      'Onomatope (gitaigo) untuk perasaan kecewa dan kehilangan semangat ketika harapan meleset (がっかりする = merasa kecewa, がっかりさせる = mengecewakan orang lain). Sangat umum dalam percakapan sehari-hari.',
      'Mimetic word for feeling let down and losing heart when hopes fall flat (がっかりする = feel disappointed, がっかりさせる = let someone down). Everyday conversational staple.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: 'がっかりする', translation: ['merasa kecewa / patah semangat', 'to feel disappointed'] },
        { ja: '期待[きたい]を裏切[うらぎ]ってがっかりさせる', translation: ['mengecewakan karena meleset dari harapan', 'to disappoint someone’s expectations'] },
      ],
    },
    examples: [
      {
        context: ['Liburan batal', 'Canceled trip'],
        ja: '楽[たの]しみにしていた花火[はなび]大会[たいかい]が雨[あめ]で中止[ちゅうし]になり、みんながっかりしていました。',
        translation: ['Festival kembang api yang sudah dinanti-nanti batal karena hujan, sehingga semuanya tampak kecewa.', 'Everyone looked disheartened when the fireworks festival we had looked forward to was canceled by rain.'],
      },
      {
        context: ['Menyemangati teman', 'Cheering up a friend'],
        ja: 'まだチャンスはあるんだから、そんなにがっかりしないで元気[げんき]を出[だ]してよ。',
        translation: ['Kan masih ada kesempatan lagi, jangan terlalu patah semangat begitu, ayo ceria kembali!', 'There is still another chance, so do not be so down—cheer up!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Apa perbedaan nuansa がっかりする dengan びっくりする?', 'What is the difference between がっかりする and びっくりする?'],
        'がっかりする',
        [
          ['merasa kecewa / patah semangat karena harapan tak tercapai', 'feeling disappointed / deflated when hopes fall short'],
          ['terkejut mendadak oleh suara keras atau kejadian tak terduga', 'being suddenly startled or surprised'],
          ['menjadi sangat marah dan membentak', 'getting furious and shouting'],
          ['merasa sangat iri melihat kesuksesan orang lain', 'feeling envious of someone else’s success'],
        ],
        0,
        [
          ['Benar! がっかりする = kecewa/lemas semangat, sedangkan びっくりする = kaget/terkejut.', 'Correct! がっかりする = disappointed, while びっくりする = surprised.'],
          ['Terkejut mendadak adalah びっくりする / 驚く.', 'Sudden surprise is びっくりする / 驚く.'],
          ['Marah adalah 怒る.', 'Getting angry is 怒る.'],
          ['Iri adalah 羨ましい.', 'Envious is 羨ましい.'],
        ],
      ),
      bilingualQ(
        ['Anda antre lama demi ramen terkenal, tetapi tepat di giliran Anda kuahnya habis sehingga kecewa. Lengkapi kalimatnya.', 'You waited in line for famous ramen only for it to sell out right before your turn. Complete the sentence.'],
        '一時間[いちじかん]も並[なら]んだのに、目[め]の前[まえ]で売[う]り切[き]れてしまい、本当[ほんとう]に（　）しました。',
        [
          ['がっかり', 'がっかり'],
          ['びっくり', 'びっくり'],
          ['期待[きたい]', '期待[きたい]'],
          ['安心[あんしん]', '安心[あんしん]'],
        ],
        0,
        [
          ['Tepat! 売り切れてがっかりしました berarti sangat kecewa karena kehabisan.', 'Spot on! 売り切れてがっかりしました means deeply disappointed that it sold out.'],
          ['びっくり adalah kaget/terkejut.', 'びっくり is surprised.'],
          ['期待 berarti mengharapkan/menantikan.', '期待 means expectation.'],
          ['安心 berarti lega.', '安心 means relief.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V362',
    meaning: ['kaget; terkejut (percakapan)', 'surprised; startled; astonished (conversational)'],
    usage: [
      'Onomatope percakapan yang paling akrab untuk rasa kaget mendadak—baik oleh kejutan menyenangkan maupun suara/kejadian tak terduga (びっくりした！ = kaget deh!, びっくりさせる = mengagetkan). Padanan lebih formalnya adalah 驚く.',
      'Everyday mimetic word for sudden surprise or being startled (びっくりした！ = you startled me!, びっくりさせる = surprise someone). More casual than 驚く.',
    ],
    guide: {
      pos: 'adverb',
      register: 'casual',
      collocations: [
        { ja: 'びっくりした！', translation: ['kaget aku! / ya ampun terkejut!', 'whoa, you scared me! / what a surprise!'] },
        { ja: '友達[ともだち]をびっくりさせる', translation: ['memberi kejutan / mengagetkan teman', 'to surprise a friend'] },
      ],
      nuance: [
        {
          compareTerm: '驚く',
          compareReading: 'おどろく',
          diff: [
            'びっくりする lebih santai dan spontan untuk obrolan sehari-hari (termasuk kaget fisik oleh suara keras), sedangkan 驚[おどろ]く lebih netral hingga formal dan sering dipakai dalam berita, tulisan, atau kekaguman.',
            'びっくりする is casual and spontaneous (including being physically startled), while 驚[おどろ]く is neutral to formal and common in writing, news, and awe.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Pesta kejutan', 'Surprise party'],
        ja: '部屋[へや]の電気[でんき]をつけたら友達[ともだち]みんなが隠[かく]れていて、とてもびっくりしました！',
        translation: ['Begitu saya menyalakan lampu kamar, ternyata semua teman bersembunyi di sana, saya kaget sekali!', 'When I switched on the room light, all my friends were hiding inside—I was so surprised!'],
      },
      {
        context: ['Bertemu di luar negeri', 'Unexpected encounter'],
        ja: 'まさかロンドンで高校[こうこう]の同級生[どうきゅうせい]に会[あ]うなんて、びっくりして声[こえ]が出[で]ませんでした。',
        translation: ['Tidak disangka bertemu teman sekelas SMA di London, saya terkejut sampai tak bisa bersuara.', 'Running into a high-school classmate in London of all places left me speechless with surprise.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih padanan kata yang lebih formal/tertulis dari びっくりする.', 'Choose the more formal/written equivalent of びっくりする.'],
        'びっくりする → （　）',
        [
          ['驚[おどろ]く', '驚[おどろ]く'],
          ['怒[おこ]る', '怒[おこ]る'],
          ['悲[かな]しむ', '悲[かな]しむ'],
          ['祈[いの]る', '祈[いの]る'],
        ],
        0,
        [
          ['Benar! 驚く adalah verba netral/formal untuk “terkejut / tercengang”.', 'Correct! 驚く is the neutral/formal verb for “to be surprised”.'],
          ['怒る berarti marah.', '怒る means to get angry.'],
          ['悲しむ berarti bersedih/berduka.', '悲しむ means to grieve.'],
          ['祈る berarti berdoa.', '祈る means to pray.'],
        ],
      ),
      bilingualQ(
        ['Tiba-tiba terdengar suara petir sangat keras tepat di atas rumah sehingga kucing melompat kaget. Lengkapi kalimatnya.', 'A sudden loud thunderclap right overhead startles the cat. Complete the sentence.'],
        '急[きゅう]に大[おお]きな雷[かみなり]の音[おと]が鳴[な]って、猫[ねこ]が（　）してソファの下[した]へ逃[に]げ込[こ]みました。',
        [
          ['びっくり', 'びっくり'],
          ['がっかり', 'がっかり'],
          ['期待[きたい]', '期待[きたい]'],
          ['落[お]ち着[つ]き', '落[お]ち着[つ]き'],
        ],
        0,
        [
          ['Tepat! びっくりして berarti terkejut/kaget mendadak.', 'Spot on! びっくりして means startled by the sudden sound.'],
          ['がっかり berarti kecewa.', 'がっかり means disappointed.'],
          ['期待 berarti berharap.', '期待 means expectation.'],
          ['落ち着き berarti ketenangan.', '落ち着き means calmness.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V363',
    meaning: ['terkejut; tercengang; kagum terheran-heran', 'to be surprised; to be astonished; to be amazed'],
    usage: [
      'Verba intransitif netral hingga formal untuk rasa terkejut atau takjub atas fakta, angka, keahlian, maupun berita (結果に驚く = terkejut oleh hasilnya, 驚くほど速い = cepat luar biasa). Pemicu keterkejutan ditandai partikel に.',
      'Neutral-to-formal intransitive verb for astonishment or amazement at facts, skill, or news (結果に驚く = surprised by the result, 驚くほど = astonishingly). Marks the cause with に.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: 'そのニュースに驚[おどろ]く', translation: ['terkejut mendengar berita itu', 'to be surprised at the news'] },
        { ja: '驚[おどろ]くほど速[はや]い', translation: ['cepat secara mengejutkan / luar biasa cepat', 'astonishingly fast'] },
      ],
      kanjiLinks: [{ character: '驚', meaning: ['terkejut; takjub', 'surprise; astonish'] }],
    },
    examples: [
      {
        context: ['Melihat perkembangan teman', 'Impressed by a friend'],
        ja: '彼女[かのじょ]はたった半年[はんとし]で日本語[にほんご]が話[はな]せるようになり、その上達[じょうたつ]の速[はや]さに驚[おどろ]きました。',
        translation: ['Ia bisa berbicara bahasa Jepang hanya dalam setengah tahun; saya takjub oleh kecepatan kemajuannya.', 'She became able to speak Japanese in just six months—I was amazed at how fast she improved.'],
      },
      {
        context: ['Wisata ke Jepang', 'Visiting Japan'],
        ja: '日本[にほん]の電車[でんしゃ]が一分[いっぷん]も遅[おく]れずに到着[とうちゃく]することに、最初[さいしょ]はとても驚[おどろ]きました。',
        translation: ['Awalnya saya sangat terkejut melihat kereta di Jepang tiba tepat waktu tanpa terlambat semenit pun.', 'At first I was truly astonished that Japanese trains arrive without being even a minute late.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 驚[おどろ]く.', 'Choose the correct reading for 驚[おどろ]く.'],
        '驚[おどろ]く',
        [
          ['おどろく', 'おどろく'],
          ['おとすく', 'おとすく'],
          ['きょうく', 'きょうく'],
          ['おどく', 'おどく'],
        ],
        0,
        [
          ['Benar! 驚く dibaca おどろく (verba Gol. 1 → 驚いて).', 'Correct! 驚く is read おどろく (Group 1 → 驚いて).'],
          ['Bukan おとすく.', 'Not おとすく.'],
          ['きょう adalah bacaan on-yomi (seperti 驚異 きょうい).', 'きょう is the on-yomi (as in 驚異).'],
          ['Jangan hilangkan ろ (おどろく).', 'Do not drop ろ (おどろく).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seluruh penonton terpukau oleh kemampuan pianis cilik berusia delapan tahun itu. Lengkapi kalimatnya.', 'The entire audience is astonished by the eight-year-old pianist’s skill. Complete the sentence.'],
        '八歳[はっさい]のピアニストの見事[みごと]な演奏[えんそう]に、会場[かいじょう]の観客[かんきゃく]みんなが（　）。',
        [
          ['驚[おどろ]きました', '驚[おどろ]きました'],
          ['怒[おこ]りました', '怒[おこ]りました'],
          ['悲[かな]しみました', '悲[かな]しみました'],
          ['嫌[いや]がりました', '嫌[いや]がりました'],
        ],
        0,
        [
          ['Tepat! 演奏に驚きました berarti tercengang/takjub oleh penampilannya.', 'Spot on! 演奏に驚きました means they were amazed by the performance.'],
          ['怒りました berarti marah.', '怒りました means got angry.'],
          ['悲しみました berarti berduka.', '悲しみました means grieved.'],
          ['嫌がりました berarti menunjukkan rasa tidak suka.', '嫌がりました means showed dislike.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V364',
    meaning: ['marah; memarahi / menegur', 'to get angry; to scold'],
    usage: [
      'Menyatakan rasa marah (怒っている = sedang marah, すぐ怒る = cepat marah) maupun menegur/memarahi seseorang dalam percakapan sehari-hari (先生に怒られた = dimarahi guru). Lawan bicara/pemicu sering ditandai に atau を.',
      'Means both getting angry (怒っている = be angry) and scolding someone in everyday speech (先生に怒られた = got scolded by the teacher).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'both',
      collocations: [
        { ja: '先生[せんせい]に怒[おこ]られる', translation: ['dimarahi / ditegur guru', 'to get scolded by the teacher'] },
        { ja: '本気[ほんき]で怒[おこ]る', translation: ['marah sungguhan', 'to get seriously angry'] },
      ],
      kanjiLinks: [{ character: '怒', meaning: ['marah; murka', 'anger'] }],
    },
    examples: [
      {
        context: ['Meminta maaf pada teman', 'Apologizing to a friend'],
        ja: '約束[やくそく]の時間[じかん]に三十分[さんじゅっぷん]も遅[おく]れてしまい、友達[ともだち]に怒[おこ]られてしまいました。',
        translation: ['Karena terlambat tiga puluh menit dari jam janji, saya dimarahi teman.', 'I was thirty minutes late for our meetup and got told off by my friend.'],
      },
      {
        context: ['Sifat seseorang', 'Describing personality'],
        ja: '田中[たなか]さんは普段[ふだん]とても穏[おだ]やかで、めったに怒[おこ]ることがありません。',
        translation: ['Tanaka sehari-harinya sangat tenang dan hampir tidak pernah marah.', 'Tanaka is normally very calm and rarely ever gets angry.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 怒[おこ]る.', 'Choose the correct reading for 怒[おこ]る.'],
        '怒[おこ]る',
        [
          ['おこる', 'おこる'],
          ['いかおる', 'いかおる'],
          ['どる', 'どる'],
          ['おごる', 'おごる'],
        ],
        0,
        [
          ['Benar! 怒る dibaca おこる (kata lain yang homofon: 起こる = terjadi).', 'Correct! 怒る is read おこる (homophone of 起こる = to happen).'],
          ['Bentuk sastra untuk murka adalah いかる, bukan いかおる.', 'The literary verb is いかる, not いかおる.'],
          ['ど adalah bacaan on-yomi (seperti 怒鳴る / 激怒).', 'ど is the on-yomi (as in 激怒).'],
          ['おごる berarti mentraktir (奢る)! Jangan tertukar tenten.', 'おごる means to treat someone to a meal (奢る)—watch the voicing!'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Adik memecahkan vas bunga kesayangan ibu sehingga takut dimarahi. Lengkapi kalimatnya.', 'Your younger brother broke Mom’s favorite vase and is afraid of getting scolded. Complete the sentence.'],
        '大切[たいせつ]な花瓶[かびん]を割[わ]ってしまったので、母[はは]に（　）と思[おも]ってドキドキしました。',
        [
          ['怒[おこ]られる', '怒[おこ]られる'],
          ['喜[よろこ]ばれる', '喜[よろこ]ばれる'],
          ['笑[わら]われる', '笑[わら]われる'],
          ['祈[いの]られる', '祈[いの]られる'],
        ],
        0,
        [
          ['Tepat! 母に怒られる adalah bentuk pasif “dimarahi ibu”.', 'Spot on! 母に怒られる is the passive “be scolded by Mom”.'],
          ['喜ばれる berarti disambut gembira.', '喜ばれる means to be welcomed gladly.'],
          ['笑われる berarti ditertawakan.', '笑われる means to be laughed at.'],
          ['祈られる berarti didoakan.', '祈られる means to be prayed for.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V365',
    meaning: ['menangis', 'to cry; to weep'],
    usage: [
      'Menyatakan tindakan menangis karena sedih, terharu, sakit, atau kesal (うれしくて泣く = menangis bahagia, 大声で泣く = menangis keras). Verba Gol. 1 berakhiran く → 泣いて.',
      'Describes crying from sadness, being moved, pain, or frustration (うれしくて泣く = cry tears of joy, 大声で泣く = cry loudly). Group 1 verb: く → 泣いて.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      collocations: [
        { ja: '感動[かんどう]して泣[な]く', translation: ['menangis terharu', 'to cry from being moved'] },
        { ja: '赤[あか]ちゃんが泣[な]く', translation: ['bayi menangis', 'a baby cries'] },
      ],
      kanjiLinks: [{ character: '泣', meaning: ['menangis', 'cry; weep'] }],
    },
    examples: [
      {
        context: ['Upacara kelulusan', 'Graduation ceremony'],
        ja: '卒業式[そつぎょうしき]で先生[せんせい]のメッセージを読[よ]んだとき、クラスみんなが感動[かんどう]して泣[な]きました。',
        translation: ['Saat membaca pesan dari guru di upacara kelulusan, sekelas menangis terharu.', 'When we read our teacher’s message at graduation, the whole class cried tears of emotion.'],
      },
      {
        context: ['Membujuk anak kecil', 'Comforting a child'],
        ja: '転[ころ]んでひざをすりむいた子[こ]どもが、痛[いた]くて大声[おおごえ]で泣[な]いています。',
        translation: ['Anak yang jatuh dan lututnya lecet itu menangis keras karena kesakitan.', 'The child who fell and scraped a knee is crying loudly in pain.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Kanji mana yang benar untuk “manusia menangis” (なく)?', 'Which kanji is right for “a person crying” (なく)?'],
        'なく (menangis / to cry)',
        [
          ['泣[な]く', '泣[な]く'],
          ['鳴[な]く', '鳴[な]く'],
          ['無[な]く', '無[な]く'],
          ['亡[な]く', '亡[な]く'],
        ],
        0,
        [
          ['Benar! 泣く (berradikal air 氵 = air mata) dipakai untuk manusia menangis.', 'Correct! 泣く (with the water radical 氵 for tears) is for humans crying.'],
          ['鳴く (dengan 口 + 鳥) dipakai untuk suara hewan/burung berkicau atau menggonggong!', '鳴く is for animals/birds chirping, barking, or meowing!'],
          ['無くす berarti menghilangkan barang.', '無くす means to lose an item.'],
          ['亡くなる berarti meninggal dunia.', '亡くなる means to pass away.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Novel yang baru saja Anda selesaikan begitu menyentuh hati hingga membuat Anda menitikkan air mata. Lengkapi kalimatnya.', 'The novel you just finished was so touching that it moved you to tears. Complete the sentence.'],
        'この小説[しょうせつ]の結末[けつまつ]はとても感動的[かんどうてき]で、読[よ]みながら思[おも]わず（　）しまいました。',
        [
          ['泣[な]いて', '泣[な]いて'],
          ['怒[おこ]って', '怒[おこ]って'],
          ['祈[いの]って', '祈[いの]って'],
          ['落[お]ち着[つ]いて', '落[お]ち着[つ]いて'],
        ],
        0,
        [
          ['Tepat! 感動的で思わず泣いてしまいました berarti tak kuasa menahan tangis haru.', 'Spot on! 思わず泣いてしまいました means I could not help crying.'],
          ['怒って berarti marah.', '怒って means getting angry.'],
          ['祈って berarti berdoa.', '祈って means praying.'],
          ['落ち着いて berarti menenangkan diri.', '落ち着いて means calming down.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V366',
    meaning: ['tertawa; tersenyum', 'to laugh; to smile'],
    usage: [
      'Menyatakan baik tertawa lepas (大声で笑う = tertawa terbahak-bahak) maupun tersenyum hangat (にっこり笑う = tersenyum manis). Jika diikuti objek + を (人を笑う), bisa berarti “menertawakan”.',
      'Covers both laughing aloud (大声で笑う) and smiling warmly (にっこり笑う). With a person + を (人を笑う), it can mean laughing at someone.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'both',
      collocations: [
        { ja: '大声[おおごえ]で笑[わら]う', translation: ['tertawa keras / terbahak-bahak', 'to laugh out loud'] },
        { ja: '笑顔[えがお]で笑[わら]い合[あ]う', translation: ['saling tertawa ceria', 'to laugh together with smiles'] },
      ],
      kanjiLinks: [{ character: '笑', meaning: ['tawa; senyum', 'laugh; smile'] }],
    },
    examples: [
      {
        context: ['Kumpul bersama teman', 'Hanging out with friends'],
        ja: '昔[むかし]の失敗談[しっぱいだん]を話[はな]して、みんなで涙[なみだ]が出[で]るほど笑[わら]いました。',
        translation: ['Kami menceritakan kisah konyol masa lalu dan tertawa bersama sampai keluar air mata.', 'We shared old blunder stories and laughed together until tears came out.'],
      },
      {
        context: ['Bersikap hormat', 'Being respectful'],
        ja: '人[ひと]の夢[ゆめ]や努力[どりょく]をバカにして笑[わら]うのは良[よ]くありません。',
        translation: ['Tidak baik mengejek dan menertawakan impian atau usaha orang lain.', 'It is wrong to mock and laugh at other people’s dreams or efforts.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て-form yang tepat dari 笑[わら]う.', 'Choose the correct て-form of 笑[わら]う.'],
        '笑[わら]う → （　）',
        [
          ['笑[わら]って', '笑[わら]って'],
          ['笑[わら]いて', '笑[わら]いて'],
          ['笑[わら]んで', '笑[わら]んで'],
          ['笑[わら]て', '笑[わら]て'],
        ],
        0,
        [
          ['Benar! Verba Gol. 1 berakhiran う berubah menjadi って (笑って).', 'Correct! Group 1 verbs ending in う change to って (笑って).'],
          ['いて dipakai untuk akhiran く (seperti 泣く → 泣いて).', 'いて is for く endings (like 泣く → 泣いて).'],
          ['んで dipakai untuk akhiran ぶ/む/ぬ (seperti 喜ぶ → 喜んで).', 'んで is for ぶ/む/ぬ endings (like 喜ぶ → 喜んで).'],
          ['Jangan hilangkan っ (笑って).', 'Do not drop small っ (笑って).'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Komedi yang ditayangkan di TV sangat lucu sehingga seluruh keluarga tertawa riang. Lengkapi kalimatnya.', 'The TV comedy is so funny that the whole family bursts out laughing. Complete the sentence.'],
        'そのお笑[わら]い番組[ばんぐみ]があまりにも面白[おもしろ]くて、家族[かぞく]みんなで（　）しまいました。',
        [
          ['笑[わら]って', '笑[わら]って'],
          ['悲[かな]しんで', '悲[かな]しんで'],
          ['怖[こわ]がって', '怖[こわ]がって'],
          ['願[ねが]って', '願[ねが]って'],
        ],
        0,
        [
          ['Tepat! 面白くて笑ってしまいました berarti tak bisa menahan tawa karena lucu.', 'Spot on! 面白くて笑ってしまいました means we could not help laughing because it was hilarious.'],
          ['悲しんで berarti bersedih.', '悲しんで means grieving.'],
          ['怖がって berarti ketakutan.', '怖がって means showing fear.'],
          ['願って berarti berharap.', '願って means wishing.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V367',
    meaning: ['bergembira; bersukacita; menyambut dengan senang', 'to rejoice; to be delighted; to be pleased'],
    usage: [
      'Verba aktif untuk mengekspresikan rasa gembira—sangat penting karena dapat dipakai secara alami untuk ORANG KETIGA (母がとても喜んだ = ibu sangat gembira), berbeda dari kata sifat うれしい! Bentuk 喜んで juga berarti “dengan senang hati”.',
      'Active verb for showing joy—essential because it works naturally for THIRD PERSONS (母がとても喜んだ = Mom was delighted), unlike うれしい! 喜んで also means “gladly / with pleasure”.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'both',
      collocations: [
        { ja: '喜[よろこ]んでお引[ひ]き受[う]けします', translation: ['dengan senang hati saya terima', 'I will gladly accept'] },
        { ja: 'プレゼントを喜[よろこ]ぶ', translation: ['bergembira menerima hadiah', 'to be delighted with a gift'] },
      ],
      kanjiLinks: [{ character: '喜', meaning: ['gembira; sukacita', 'rejoice; joy'] }],
    },
    examples: [
      {
        context: ['Memberi oleh-oleh', 'Giving a souvenir'],
        ja: '日本[にほん]のお土産[みやげ]を渡[わた]したら、妹[いもうと]がとても喜[よろこ]んでくれました。',
        translation: ['Ketika saya memberikan oleh-oleh dari Jepang, adik perempuan saya sangat gembira.', 'When I gave my younger sister souvenirs from Japan, she was thrilled.'],
      },
      {
        context: ['Menerima undangan', 'Accepting gladly'],
        ja: 'パーティーへのご招待[しょうたい]ありがとうございます。ぜひ喜[よろこ]んで参加[さんか]させていただきます。',
        translation: ['Terima kasih atas undangan pestanya. Saya akan hadir dengan senang hati.', 'Thank you for the party invitation. I would be delighted to attend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 喜[よろこ]ぶ.', 'Choose the correct reading for 喜[よろこ]ぶ.'],
        '喜[よろこ]ぶ',
        [
          ['よろこぶ', 'よろこぶ'],
          ['きぶ', 'きぶ'],
          ['うれぶ', 'うれぶ'],
          ['よろごぶ', 'よろごぶ'],
        ],
        0,
        [
          ['Benar! 喜ぶ dibaca よろこぶ (bentuk て: 喜んで).', 'Correct! 喜ぶ is read よろこぶ (て-form: 喜んで).'],
          ['き adalah bacaan on-yomi (seperti 喜劇 きげき = komedi).', 'き is the on-yomi (as in 喜劇).'],
          ['うれしい memakai kanji 嬉しい, bukan 喜ぶ.', 'うれしい uses 嬉しい, not 喜ぶ.'],
          ['こ tidak memakai tenten (よろこぶ).', 'こ is unvoiced (よろこぶ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kakek dan nenek sangat gembira ketika seluruh cucu datang berkunjung saat Tahun Baru. Lengkapi kalimatnya.', 'Grandma and Grandpa are overjoyed when all the grandchildren visit for New Year’s. Complete the sentence.'],
        'お正月[しょうがつ]に孫[まご]たちが勢[せい]ぞろいしたので、祖父母[そふぼ]はとても（　）いました。',
        [
          ['喜[よろこ]んで', '喜[よろこ]んで'],
          ['悲[かな]しんで', '悲[かな]しんで'],
          ['怒[おこ]って', '怒[おこ]って'],
          ['嫌[いや]がって', '嫌[いや]がって'],
        ],
        0,
        [
          ['Tepat! 祖父母はとても喜んでいました alami untuk menceritakan kegembiraan orang ketiga.', 'Spot on! 祖父母はとても喜んでいました naturally describes a third person’s joy.'],
          ['悲しんで berarti berduka/bersedih.', '悲しんで means grieving.'],
          ['怒って berarti marah.', '怒って means getting angry.'],
          ['嫌がって berarti menunjukkan rasa tidak suka.', '嫌がって means showing reluctance.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V368',
    meaning: ['bersedih; berduka; meratapi', 'to grieve; to mourn; to feel sad about'],
    usage: [
      'Verba padanan dari 悲しい yang dapat dipakai secara objektif untuk ORANG KETIGA maupun objek yang disedihkan dengan を (別れを悲しむ = bersedih atas perpisahan, 死を悲しむ = berduka atas kepergian). Verba Gol. 1: む → 悲しんで.',
      'Verb counterpart to 悲しい that works objectively for THIRD PERSONS and takes を for the cause of grief (別れを悲しむ = grieve a parting). Group 1 verb: む → 悲しんで.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'both',
      collocations: [
        { ja: '別[わか]れを悲[かな]しむ', translation: ['bersedih atas perpisahan', 'to grieve a farewell'] },
        { ja: '深[ふか]く悲[かな]しむ', translation: ['sangat berduka', 'to mourn deeply'] },
      ],
      kanjiLinks: [{ character: '悲', meaning: ['sedih; duka', 'sad; grieve'] }],
    },
    examples: [
      {
        context: ['Kehilangan hewan peliharaan', 'Losing a pet'],
        ja: '長年[ながねん]一緒[いっしょ]に暮[く]らしていた愛犬[あいけん]がいなくなり、家族[かぞく]みんなが深[ふか]く悲[かな]しんでいます。',
        translation: ['Anjing kesayangan yang hidup bersama kami bertahun-tahun telah tiada, seluruh keluarga sangat berduka.', 'Our beloved dog of many years passed away, and the whole family is grieving deeply.'],
      },
      {
        context: ['Memberi semangat', 'Offering comfort'],
        ja: 'いつまでも過[す]ぎた失敗[しっぱい]を悲[かな]しんでいても仕方[しかた]がないので、前[まえ]を向[む]こうと思[おも]います。',
        translation: ['Tidak ada gunanya terus meratapi kegagalan yang sudah lewat, saya ingin menatap ke depan.', 'There is no use mourning a past mistake forever, so I want to look forward.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て-form yang tepat dari 悲[かな]しむ.', 'Choose the correct て-form of 悲[かな]しむ.'],
        '悲[かな]しむ → （　）',
        [
          ['悲[かな]しんで', '悲[かな]しんで'],
          ['悲[かな]しくて', '悲[かな]しくて'],
          ['悲[かな]しって', '悲[かな]しって'],
          ['悲[かな]しいて', '悲[かな]しいて'],
        ],
        0,
        [
          ['Benar! Verba Gol. 1 berakhiran む berubah menjadi んで (悲しんで).', 'Correct! Group 1 verbs ending in む change to んで (悲しんで).'],
          ['悲しくて adalah bentuk て dari kata sifat 悲しい, bukan verba 悲しむ.', '悲しくて is the て-form of the adjective 悲しい, not the verb 悲しむ.'],
          ['Bukan 悲しって.', 'Not 悲しって.'],
          ['Bukan 悲しいて.', 'Not 悲しいて.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Seluruh warga kota berduka atas penutupan perpustakaan bersejarah tersebut. Lengkapi kalimatnya.', 'Town residents mourn the closure of the historic library. Complete the sentence.'],
        '百年[ひゃくねん]以上[いじょう]親[した]しまれてきた映画館[えいがかん]の閉館[へいかん]を、多[おお]くの地元[じもと]住民[じゅうみん]が（　）います。',
        [
          ['悲[かな]しんで', '悲[かな]しんで'],
          ['喜[よろこ]んで', '喜[よろこ]んで'],
          ['笑[わら]って', '笑[わら]って'],
          ['欲[ほ]しがって', '欲[ほ]しがって'],
        ],
        0,
        [
          ['Tepat! 閉館を悲しんでいます alami untuk mengekspresikan duka masyarakat atas penutupan.', 'Spot on! 閉館を悲しんでいます naturally expresses the locals mourning the closure.'],
          ['喜んでいます berarti bergembira.', '喜んでいます means rejoicing.'],
          ['笑っています berarti tertawa.', '笑っています means laughing.'],
          ['欲しがっています berarti ingin memiliki.', '欲しがっています means wanting.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V369',
    meaning: ['menunjukkan rasa tidak suka; menolak; enggan (orang ketiga / hewan)', 'to show dislike; to resist; to be reluctant (third person / animal)'],
    usage: [
      'Dibentuk dari akar kata sifat 嫌(だ) + akhiran 〜がる untuk menggambarkan reaksi tidak suka atau penolakan yang tampak dari orang lain maupun hewan (薬を嫌がる = enggan minum obat). Karena menjadi verba transitif, objeknya memakai partikel を.',
      'Formed from 嫌(だ) + 〜がる to describe visible reluctance or dislike in a third person or animal (薬を嫌がる = hates taking medicine). As a transitive verb, its object takes を.',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '薬[くすり]を嫌[いや]がる', translation: ['enggan / menolak minum obat', 'to hate taking medicine'] },
        { ja: '人[ひと]が嫌[いや]がることをしない', translation: ['tidak melakukan hal yang dibenci orang lain', 'not to do things others dislike'] },
      ],
      trap: {
        wrong: ['弟[おとうと]は野菜[やさい]が嫌[いや]がっています', '弟[おとうと]は野菜[やさい]が嫌[いや]がっています'],
        right: ['弟[おとうと]は野菜[やさい]を嫌[いや]がっています', '弟[おとうと]は野菜[やさい]を嫌[いや]がっています'],
        note: [
          'Kata sifat 嫌だ memakai partikel が (野菜が嫌だ), tetapi begitu berubah menjadi verba 〜がる (嫌がる), objeknya berganti memakai partikel を (野菜を嫌がる).',
          'The adjective 嫌だ takes が (野菜が嫌だ), but once turned into the 〜がる verb 嫌がる, the object switches to を (野菜を嫌がる).',
        ],
      },
      kanjiLinks: [{ character: '嫌', meaning: ['tidak suka; enggan', 'dislike; reluctant'] }],
    },
    examples: [
      {
        context: ['Merawat hewan peliharaan', 'Caring for a pet'],
        ja: 'うちの子犬[こいぬ]はシャンプーをすごく嫌[いや]がって、いつもお風呂場[ふろば]から逃[に]げ出[だ]します。',
        translation: ['Anak anjing kami sangat tidak suka dimandikan sampo dan selalu kabur dari kamar mandi.', 'Our puppy hates getting shampooed and always bolts out of the bathroom.'],
      },
      {
        context: ['Etika kantor', 'Workplace etiquette'],
        ja: '相手[あいて]が嫌[いや]がっているのに、しつこくプライベートな質問[しつもん]をするのはよくありません。',
        translation: ['Tidak baik terus-menerus menanyakan hal pribadi padahal lawan bicara sudah tampak tidak nyaman.', 'It is inconsiderate to keep asking personal questions when the other person clearly dislikes it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk objek verba 嫌[いや]がる.', 'Choose the right particle for the object of 嫌[いや]がる.'],
        'うちの猫[ねこ]は動物[どうぶつ]病院[びょういん]へ行[い]くの（　）とても嫌[いや]がります。',
        [
          ['を', 'を'],
          ['が', 'が'],
          ['に', 'に'],
          ['で', 'で'],
        ],
        0,
        [
          ['Benar! Verba berakhiran 〜がる menandai objeknya dengan partikel を.', 'Correct! Verbs ending in 〜がる mark their object with を.'],
          ['が dipakai untuk kata sifat 嫌だ, bukan verba 嫌がる.', 'が goes with the adjective 嫌だ, not the verb 嫌がる.'],
          ['に bukan penanda objek untuk 嫌がる.', 'に does not mark the object of 嫌がる.'],
          ['で menandai tempat atau alat, bukan objek 嫌がる.', 'で marks location or means, not the object of 嫌がる.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anak kecil itu terus menangis dan menolak setiap kali hendak disuntik dokter. Lengkapi kalimatnya.', 'The little boy cries and resists whenever he is about to get a shot. Complete the sentence.'],
        '息子[むすこ]は注射[ちゅうしゃ]をとても（　）ので、毎回[まいかい]病院[びょういん]に連[つ]れて行[い]くのが大変[たいへん]です。',
        [
          ['嫌[いや]がる', '嫌[いや]がる'],
          ['喜[よろこ]ぶ', '喜[よろこ]ぶ'],
          ['欲[ほ]しがる', '欲[ほ]しがる'],
          ['羨[うらや]む', '羨[うらや]む'],
        ],
        0,
        [
          ['Tepat! 注射を嫌がる berarti tampak enggan/menolak suntikan.', 'Spot on! 注射を嫌がる means resisting/disliking getting a shot.'],
          ['喜ぶ berarti bergembira.', '喜ぶ means to rejoice.'],
          ['欲しがる berarti tampak menginginkan.', '欲しがる means to want something.'],
          ['羨む berarti merasa iri.', '羨む means to envy.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V370',
    meaning: ['tampak ketakutan; takut terhadap (orang ketiga / hewan)', 'to show fear; to be afraid of (third person / animal)'],
    usage: [
      'Bentuk 〜がる dari kata sifat 怖い untuk melaporkan rasa takut orang lain atau hewan yang terlihat dari sikapnya (雷を怖がる = ketakutan mendengar petir, 暗闇を怖がらない = tidak takut gelap). Objek ditandai partikel を.',
      'The 〜がる verb of 怖い for reporting visible fear in another person or animal (雷を怖がる = scared of thunder). Takes the object particle を.',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '雷[かみなり]を怖[こわ]がる', translation: ['ketakutan oleh petir', 'to be frightened of thunder'] },
        { ja: '失敗[しっぱい]を怖[こわ]がらずに挑戦[ちょうせん]する', translation: ['mencoba tanpa takut gagal', 'to take on a challenge without fearing failure'] },
      ],
      kanjiLinks: [{ character: '怖', meaning: ['takut; seram', 'fear; dread'] }],
    },
    examples: [
      {
        context: ['Malam hujan badai', 'Stormy night'],
        ja: '妹[いもうと]は雷[かみなり]の音[おと]を怖[こわ]がって、私[わたし]の部屋[へや]に駆[か]け込[こ]んできました。',
        translation: ['Adik perempuan saya ketakutan mendengar suara petir lalu berlari masuk ke kamar saya.', 'My younger sister got scared of the thunder and ran into my room.'],
      },
      {
        context: ['Menyemangati pemula', 'Encouraging a beginner'],
        ja: '間違[まちが]いを怖[こわ]がらないで、どんどん日本語[にほんご]で話[はな]してみましょう。',
        translation: ['Jangan takut membuat kesalahan, ayo terus coba berbicara dalam bahasa Jepang!', 'Do not be afraid of making mistakes—go ahead and speak Japanese freely!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk negatif-sopannya (ない-form sopan) yang benar dari 怖[こわ]がる.', 'Choose the correct polite negative form of 怖[こわ]がる.'],
        '怖[こわ]がる → （　）',
        [
          ['怖[こわ]がりません', '怖[こわ]がりません'],
          ['怖[こわ]がません', '怖[こわ]がません'],
          ['怖[こわ]くないません', '怖[こわ]くないません'],
          ['怖[こわ]がれません', '怖[こわ]がれません'],
        ],
        0,
        [
          ['Benar! 怖がる adalah Verba Gol. 1 (る → りません: 怖がりません).', 'Correct! 怖がる is a Group 1 verb (る → りません: 怖がりません).'],
          ['Jangan hilangkan bunyi り.', 'Do not drop り.'],
          ['怖くない adalah kata sifat, tidak bisa ditambah ません.', '怖くない is an adjective and cannot take ません.'],
          ['怖がれません adalah bentuk potensial negatif.', '怖がれません is the negative potential form.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Anak kucing yang baru diadopsi masih takut saat didekati orang asing. Lengkapi kalimatnya.', 'The newly adopted kitten still acts scared around strangers. Complete the sentence.'],
        '拾[ひろ]ったばかりの子猫[こねこ]は、まだ人[ひと]を（　）ソファーの下[した]に隠[かく]れています。',
        [
          ['怖[こわ]がって', '怖[こわ]がって'],
          ['欲[ほ]しがって', '欲[ほ]しがって'],
          ['笑[わら]って', '笑[わら]って'],
          ['願[ねが]って', '願[ねが]って'],
        ],
        0,
        [
          ['Tepat! 人を怖がって berarti ketakutan terhadap manusia.', 'Spot on! 人を怖がって means being scared of people.'],
          ['欲しがって berarti tampak menginginkan.', '欲しがって means wanting.'],
          ['笑って berarti tertawa.', '笑って means laughing.'],
          ['願って berarti berharap.', '願って means wishing.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V371',
    meaning: ['bersikap malu-malu; tampak malu / sungkan (orang ketiga)', 'to act shy; to look embarrassed (third person)'],
    usage: [
      'Bentuk 〜がる dari kata sifat 恥ずかしい untuk menggambarkan gerak-gerik malu atau canggung orang lain (人前で恥ずかしがる = bersikap malu-malu di depan orang, 写真を撮られるのを恥ずかしがる = malu difoto).',
      'The 〜がる verb of 恥ずかしい describing another person acting shy or bashful (人前で恥ずかしがる = acts shy in public).',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '人前[ひとまえ]で恥[は]ずかしがる', translation: ['bersikap malu-malu di depan orang', 'to act shy in front of others'] },
        { ja: '写真[しゃしん]を撮[と]られるのを恥[は]ずかしがる', translation: ['malu saat difoto', 'to be shy about having one’s photo taken'] },
      ],
      kanjiLinks: [{ character: '恥', meaning: ['malu', 'shame; shyness'] }],
    },
    examples: [
      {
        context: ['Acara keluarga', 'Family gathering'],
        ja: '甥[おい]っ子[こ]は初[はじ]めて会[あ]う人[ひと]の前[まえ]ではいつも恥[は]ずかしがって、お母[かあ]さんの後[うし]ろに隠[かく]れます。',
        translation: ['Keponakan saya selalu bersikap malu-malu di depan orang baru dan bersembunyi di belakang ibunya.', 'My nephew always gets bashful around new people and hides behind his mother.'],
      },
      {
        context: ['Memuji teman', 'Complimenting a friend'],
        ja: 'みんなの前[まえ]でスピーチを褒[ほ]められると、彼[かれ]は少[すこ]し恥[は]ずかしがって笑[わら]っていました。',
        translation: ['Ketika pidatonya dipuji di depan semua orang, ia tersenyum tampak agak malu-malu.', 'When his speech was praised in front of everyone, he smiled looking a little shy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 恥[は]ずかしがる.', 'Choose the correct reading for 恥[は]ずかしがる.'],
        '恥[は]ずかしがる',
        [
          ['はずかしがる', 'はずかしがる'],
          ['さびしがる', 'さびしがる'],
          ['かなしがる', 'かなしがる'],
          ['うらやましがる', 'うらやましがる'],
        ],
        0,
        [
          ['Benar! 恥ずかしがる dibaca はずかしがる.', 'Correct! 恥ずかしがる is read はずかしがる.'],
          ['さびしがる adalah 寂しがる (tampak kesepian).', 'さびしがる is 寂しがる (act lonely).'],
          ['かなしがる adalah 悲しがる (tampak sedih).', 'かなしがる is 悲しがる (show sadness).'],
          ['うらやましがる adalah 羨ましがる (tampak iri).', 'うらやましがる is 羨ましがる (show envy).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Putri Anda malu-malu menyapa tetangga baru sehingga hanya menunduk. Lengkapi kalimatnya.', 'Your daughter acts bashful greeting the new neighbor and looks down. Complete the sentence.'],
        '娘[むすめ]は新[あたら]しい隣人[りんじん]にあいさつするとき、（　）小[ちい]さな声[こえ]しか出[だ]せませんでした。',
        [
          ['恥[は]ずかしがって', '恥[は]ずかしがって'],
          ['怖[こわ]がって', '怖[こわ]がって'],
          ['怒[おこ]って', '怒[おこ]って'],
          ['祈[いの]って', '祈[いの]って'],
        ],
        0,
        [
          ['Tepat! 恥ずかしがって menggambarkan sikap malu-malu seorang anak.', 'Spot on! 恥ずかしがって depicts a child acting bashful.'],
          ['怖がって berarti ketakutan.', '怖がって means being frightened.'],
          ['怒って berarti marah.', '怒って means getting angry.'],
          ['祈って berarti berdoa.', '祈って means praying.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V372',
    meaning: ['tampak menginginkan; ingin memiliki (orang ketiga)', 'to want; to show desire for something (third person)'],
    usage: [
      'Bentuk 〜がる dari kata sifat 欲しい untuk menyatakan keinginan orang lain atas suatu benda (新しい自転車を欲しがっている = sedang ingin sepeda baru). Wajib mengganti partikel が menjadi を.',
      'The 〜がる verb of 欲しい for stating that a third person wants an object (新しい自転車を欲しがっている = wants a new bike). Always switches the object particle from が to を.',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '新[あたら]しいゲームを欲[ほ]しがる', translation: ['ingin punya gim baru', 'to want a new game'] },
        { ja: '子[こ]どもが欲[ほ]しがっているおもちゃ', translation: ['mainan yang sedang diinginkan anak', 'a toy the child wants'] },
      ],
      trap: {
        wrong: ['妹[いもうと]は新[あたら]しいかばんが欲[ほ]しいです', '妹[いもうと]は新[あたら]しいかばんが欲[ほ]しいです'],
        right: ['妹[いもうと]は新[あたら]しいかばんを欲[ほ]しがっています', '妹[いもうと]は新[あたら]しいかばんを欲[ほ]しがっています'],
        note: [
          'Untuk keinginan diri sendiri gunakan 「〜が欲しい」, sedangkan untuk orang ketiga gunakan 「〜を欲しがっている」 (partikel berubah dari が ke を!).',
          'For your own desire use 「〜が欲しい」, but for a third person use 「〜を欲しがっている」 (switching が to を!).',
        ],
      },
      kanjiLinks: [{ character: '欲', meaning: ['ingin; hasrat', 'desire; want'] }],
    },
    examples: [
      {
        context: ['Memilih kado ulang tahun', 'Picking a birthday gift'],
        ja: '父[ちち]が最近[さいきん]ずっと革[かわ]の財布[さいふ]を欲[ほ]しがっていたので、誕生日[たんじょうび]に買[か]ってあげました。',
        translation: ['Karena ayah belakangan terus menginginkan dompet kulit, saya membelikannya untuk ulang tahunnya.', 'My father had been wanting a leather wallet lately, so I bought one for his birthday.'],
      },
      {
        context: ['Berjalan di mal', 'Walking through a mall'],
        ja: 'うちの息子[むすこ]はおもちゃ売[う]り場[ば]を通[とお]るたびに、あれもこれも欲[ほ]しがります。',
        translation: ['Setiap kali melewati bagian mainan, putra saya ingin membeli ini dan itu.', 'Every time we pass the toy department, my son wants this and that.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kalimat yang tepat untuk menyatakan bahwa KAKAK ANDA menginginkan kamera baru.', 'Choose the correct sentence stating that YOUR OLDER BROTHER wants a new camera.'],
        '兄[あに]は新[あたら]しいカメラ（　）。',
        [
          ['を欲[ほ]しがっています', 'を欲[ほ]しがっています'],
          ['が欲[ほ]しいです', 'が欲[ほ]しいです'],
          ['が欲[ほ]しがっています', 'が欲[ほ]しがっています'],
          ['を欲[ほ]しいです', 'を欲[ほ]しいです'],
        ],
        0,
        [
          ['Benar! Orang ketiga memakai 〜を欲しがっています dengan partikel を.', 'Correct! Third-person desire uses 〜を欲しがっています with を.'],
          ['が欲しいです dipakai untuk pembicara sendiri (私), bukan orang ketiga tanpa kutipan.', 'が欲しいです is for the speaker, not directly for a third person.'],
          ['欲しがる memakai partikel を, bukan が.', '欲しがる takes を, not が.'],
          ['欲しい tidak bisa digabung langsung dengan を untuk orang ketiga.', '欲しい does not pair with を for a third person.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 欲[ほ]しがる.', 'Choose the correct reading for 欲[ほ]しがる.'],
        '欲[ほ]しがる',
        [
          ['ほしがる', 'ほしがる'],
          ['よくしがる', 'よくしがる'],
          ['のぞしがる', 'のぞしがる'],
          ['こしがる', 'こしがる'],
        ],
        0,
        [
          ['Benar! 欲しがる dibaca ほしがる.', 'Correct! 欲しがる is read ほしがる.'],
          ['よく adalah bacaan on-yomi (seperti 食欲 しょくよく).', 'よく is the on-yomi (as in 食欲).'],
          ['のぞむ adalah 望む (mengharapkan).', 'のぞむ is 望む (to hope for).'],
          ['Bukan こしがる.', 'Not こしがる.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V373',
    meaning: ['iri (secara positif/wajar); bikin iri; enak sekali', 'envious; enviable; jealous (often lighthearted)'],
    usage: [
      'Menyatakan rasa iri yang wajar—bahkan sering bernuansa memuji—atas keberuntungan, bakat, atau kondisi enak orang lain (英語が話せて羨ましい = enak ya bisa berbahasa Inggris, bikin iri!). Tidak sejahat “dengki”.',
      'Expresses relatable envy—often doubling as a compliment—at someone’s luck, skill, or situation (英語が話せて羨ましい = I envy your English!). Far lighter than malicious jealousy.',
    ],
    guide: {
      pos: 'i-adj',
      collocations: [
        { ja: '本当[ほんとう]に羨[うらや]ましい', translation: ['benar-benar bikin iri / enak banget', 'truly enviable / so jealous'] },
        { ja: '羨[うらや]ましい限[かぎ]りだ', translation: ['sangat patut membuat iri', 'couldn’t be more envious'] },
      ],
      kanjiLinks: [{ character: '羨', meaning: ['iri; kagum', 'envy'] }],
    },
    examples: [
      {
        context: ['Mendengar rencana liburan rekan', 'Hearing a coworker’s vacation plans'],
        ja: '来月[らいげつ]二週間[にしゅうかん]も北海道[ほっかいどう]を旅行[りょこう]するなんて、本当[ほんとう]に羨[うらや]ましいです！',
        translation: ['Bulan depan bisa liburan ke Hokkaido sampai dua minggu, wah benar-benar bikin iri!', 'Traveling around Hokkaido for two whole weeks next month—I am so envious!'],
      },
      {
        context: ['Mengagumi bakat teman', 'Admiring a friend’s talent'],
        ja: '何[なに]を食[た]べても太[ふと]らない体質[たいしつ]が、私[わたし]にはとても羨[うらや]ましいです。',
        translation: ['Tubuh yang tidak gampang gemuk meski makan apa saja itu benar-benar membuat saya iri.', 'I really envy a metabolism that never gains weight no matter what you eat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 羨[うらや]ましい.', 'Choose the correct reading for 羨[うらや]ましい.'],
        '羨[うらや]ましい',
        [
          ['うらやましい', 'うらやましい'],
          ['はずかしい', 'はずかしい'],
          ['くやしい', 'くやしい'],
          ['なつかしい', 'なつかしい'],
        ],
        0,
        [
          ['Benar! 羨ましい dibaca うらやましい.', 'Correct! 羨ましい is read うらやましい.'],
          ['はずかしい adalah 恥ずかしい (malu).', 'はずかしい is 恥ずかしい (embarrassed).'],
          ['くやしい adalah 悔しい (kesal/kecewa).', 'くやしい is 悔しい (frustrated).'],
          ['なつかしい adalah 懐かしい (penuh nostalgia).', 'なつかしい is 懐かしい (nostalgic).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda memenangkan undian tiket pulang-pergi ke Kyoto, dan Anda menanggapi dengan nada kagum sekaligus iri. Lengkapi kalimatnya.', 'Your friend won a round-trip ticket to Kyoto and you respond with lighthearted envy. Complete the sentence.'],
        'くじで京都[きょうと]旅行[りょこう]が当[あ]たったんですか。いいなあ、（　）です！',
        [
          ['羨[うらや]ましい', '羨[うらや]ましい'],
          ['悲[かな]しい', '悲[かな]しい'],
          ['苦[くる]しい', '苦[くる]しい'],
          ['眠[ねむ]い', '眠[ねむ]い'],
        ],
        0,
        [
          ['Tepat! いいなあ、羨ましいです sangat alami untuk merespons keberuntungan teman.', 'Spot on! いいなあ、羨ましいです is the natural reaction to a friend’s good luck.'],
          ['悲しい berarti sedih.', '悲しい means sad.'],
          ['苦しい berarti sesak/menyiksa.', '苦しい means painful.'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V374',
    meaning: ['harapan; ekspektasi; menantikan (dengan antusias)', 'expectation; anticipation; to expect'],
    usage: [
      'Menyatakan harapan besar atau keyakinan positif akan hasil bagus di masa depan (活躍を期待する = menantikan kiprah gemilang, 期待に応える = memenuhi ekspektasi, 期待外れ = meleset dari harapan). Memakai する untuk verba.',
      'Expresses high hopes or positive anticipation of a good outcome (活躍を期待する = look forward to great performance, 期待に応える = live up to expectations). Takes する as a verb.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '期待[きたい]に応[こた]える', translation: ['memenuhi harapan / ekspektasi', 'to live up to expectations'] },
        { ja: '新[あたら]しいプロジェクトに期待[きたい]する', translation: ['menaruh harapan pada proyek baru', 'to have high hopes for the new project'] },
      ],
      kanjiLinks: [
        { character: '期', meaning: ['masa; nantikan', 'period; expect'] },
        { character: '待', meaning: ['tunggu', 'wait'] },
      ],
    },
    examples: [
      {
        context: ['Pindah posisi di kantor', 'New role at work'],
        ja: '上司[じょうし]や同僚[どうりょう]の期待[きたい]に応[こた]えられるよう、精一杯[せいいっぱい]頑張[がんば]ります。',
        translation: ['Saya akan berusaha sekuat tenaga agar mampu memenuhi harapan atasan dan rekan kerja.', 'I will give it my all so I can live up to my manager’s and colleagues’ expectations.'],
      },
      {
        context: ['Menantikan film sekuel', 'Waiting for a sequel'],
        ja: '好[す]きな監督[かんとく]の新作[しんさく]映画[えいが]なので、公開[こうかい]をとても期待[きたい]しています。',
        translation: ['Karena ini film terbaru dari sutradara favorit saya, saya sangat menantikan penayangannya.', 'It is a new movie by my favorite director, so I have high expectations for its release.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 期待[きたい].', 'Choose the correct reading for 期待[きたい].'],
        '期待[きたい]',
        [
          ['きたい', 'きたい'],
          ['きまち', 'きまち'],
          ['ぎたい', 'ぎたい'],
          ['きだい', 'きだい'],
        ],
        0,
        [
          ['Benar! 期待 dibaca きたい (hati-hati: sama bunyi dengan 気体 = gas).', 'Correct! 期待 is read きたい.'],
          ['Memakai on-yomi たい, bukan kun まち.', 'Uses on-yomi たい, not kun まち.'],
          ['期 dibaca き tanpa tenten.', '期 is unvoiced き.'],
          ['待 dibaca たい tanpa tenten.', '待 is unvoiced たい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Semua penonton menaruh harapan besar pada penampilan perdana atlet muda itu. Lengkapi kalimatnya.', 'Fans have high hopes for the young athlete’s debut performance. Complete the sentence.'],
        '若[わか]い新[しん]メンバーの今後の活躍[かつやく]に、チーム全員[ぜんいん]が大[おお]きく（　）しています。',
        [
          ['期待[きたい]', '期待[きたい]'],
          ['不安[ふあん]', '不安[ふあん]'],
          ['がっかり', 'がっかり'],
          ['性格[せいかく]', '性格[せいかく]'],
        ],
        0,
        [
          ['Tepat! 活躍に期待しています berarti menaruh harapan besar pada kiprahnya.', 'Spot on! 活躍に期待しています means placing high hopes on their performance.'],
          ['不安 berarti cemas.', '不安 means anxiety.'],
          ['がっかり berarti kecewa.', 'がっかり means disappointed.'],
          ['性格 berarti kepribadian.', '性格 means personality.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V375',
    meaning: ['berharap; mengharapkan; memohon dengan tulus', 'to wish; to hope; to desire earnestly'],
    usage: [
      'Menyatakan harapan tulus agar sesuatu terwujud (平和を願う = mendambakan perdamaian, 成功を願っています = saya mendoakan kesuksesan Anda). Lebih fokus pada keinginan batin yang kuat, termasuk dalam ucapan resmi.',
      'Expresses an earnest wish or hope for something to come true (平和を願う = wish for peace, 成功を願う = wish for success). Focuses on heartfelt desire, including polite wishes.',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '世界[せかい]の平和[へいわ]を願[ねが]う', translation: ['mendambakan perdamaian dunia', 'to wish for world peace'] },
        { ja: 'ご活躍[かつやく]を心[こころ]より願[ねが]っています', translation: ['turut berharap penuh atas kesuksesan Anda', 'sincerely wishing you continued success'] },
      ],
      nuance: [
        {
          compareTerm: '祈る',
          compareReading: 'いのる',
          diff: [
            '願[ねが]う menekankan keinginan atau harapan tulus dalam hati agar sesuatu terjadi (sering juga dipakai dalam bentuk sopan お願いします), sedangkan 祈[いの]る lebih bernuansa berdoa khusyuk kepada Tuhan/kuil atau mendoakan keselamatan/keberhasilan di luar kendali manusia.',
            '願[ねが]う emphasizes an earnest inner wish or hope (also seen in お願いします), while 祈[いの]る carries a stronger sense of praying to a deity/shrine or praying for outcomes beyond human control.',
          ],
        },
      ],
      kanjiLinks: [{ character: '願', meaning: ['harap; mohon', 'wish; request'] }],
    },
    examples: [
      {
        context: ['Menulis kartu ucapan', 'Writing a greeting card'],
        ja: '新[あたら]しい職場[しょくば]でのご健康[けんこう]とご成功[せいこう]を心[こころ]から願[ねが]っております。',
        translation: ['Dari lubuk hati saya berharap Anda selalu sehat dan sukses di tempat kerja yang baru.', 'I sincerely wish you good health and success in your new workplace.'],
      },
      {
        context: ['Festival Tanabata', 'Tanabata festival'],
        ja: '七夕[たなばた]の短冊[たんざく]に「家族[かぞく]みんなが元気[げんき]でいられますように」と願[ねが]って書[か]きました。',
        translation: ['Di kertas tanzaku Tanabata, saya menulis sambil berharap “semoga seluruh keluarga selalu sehat”.', 'I wrote on a Tanabata paper strip, wishing that my whole family stays healthy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て-form yang tepat dari 願[ねが]う.', 'Choose the correct て-form of 願[ねが]う.'],
        '願[ねが]う → （　）',
        [
          ['願[ねが]って', '願[ねが]って'],
          ['願[ねが]いて', '願[ねが]いて'],
          ['願[ねが]んで', '願[ねが]んで'],
          ['願[ねが]して', '願[ねが]して'],
        ],
        0,
        [
          ['Benar! Verba Gol. 1 berakhiran う berubah menjadi って (願って).', 'Correct! Group 1 verbs ending in う change to って (願って).'],
          ['いて untuk akhiran く.', 'いて is for く-ending verbs.'],
          ['んで untuk akhiran む/ぶ/ぬ.', 'んで is for む/ぶ/ぬ verbs.'],
          ['して untuk akhiran す.', 'して is for す verbs.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Semua orang tulus mendambakan agar bencana segera berakhir dan kehidupan kembali tenang. Lengkapi kalimatnya.', 'Everyone earnestly hopes that normal life will return soon. Complete the sentence.'],
        '一日[いちにち]も早[はや]く安心[あんしん]して暮[く]らせる毎日[まいにち]が戻[もど]ることを、みんなが（　）います。',
        [
          ['願[ねが]って', '願[ねが]って'],
          ['嫌[いや]がって', '嫌[いや]がって'],
          ['怒[おこ]って', '怒[おこ]って'],
          ['泣[な]いて', '泣[な]いて'],
        ],
        0,
        [
          ['Tepat! 戻ることを願っています berarti berharap dengan tulus agar kembali pulih.', 'Spot on! 戻ることを願っています means earnestly wishing for it to return.'],
          ['嫌がって berarti menolak/enggan.', '嫌がって means resisting.'],
          ['怒って berarti marah.', '怒って means being angry.'],
          ['泣いて berarti menangis.', '泣いて means crying.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V376',
    meaning: ['berdoa; memanjatkan doa; mendoakan', 'to pray; to wish fervently'],
    usage: [
      'Menyatakan tindakan berdoa secara khusyuk di tempat ibadah, kuil, maupun dalam hati demi keselamatan, kesembuhan, atau keberhasilan (合格を祈る = mendoakan kelulusan, 無事を祈る = berdoa agar selamat).',
      'Expresses praying reverently at a temple, shrine, or church, or fervently wishing for safety, recovery, or success (合格を祈る = pray to pass, 無事を祈る = pray for safety).',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '合格[ごうかく]を祈[いの]る', translation: ['berdoa agar lulus', 'to pray for passing an exam'] },
        { ja: '無事[ぶじ]を祈[いの]る', translation: ['mendoakan keselamatan', 'to pray for someone’s safety'] },
      ],
      kanjiLinks: [{ character: '祈', meaning: ['doa', 'pray'] }],
    },
    examples: [
      {
        context: ['Kunjungan awal tahun (Hatsumode)', 'New Year shrine visit'],
        ja: 'お正月[しょうがつ]に神社[じんじゃ]へお参[まい]りをして、家族[かぞく]の健康[けんこう]と試験[しけん]の合格[ごうかく]を祈[いの]りました。',
        translation: ['Saat Tahun Baru saya berkunjung ke kuil Shinto dan berdoa memohon kesehatan keluarga serta kelulusan ujian.', 'On New Year’s I visited a shrine and prayed for my family’s health and exam success.'],
      },
      {
        context: ['Menjelang keberangkatan teman', 'Seeing a friend off'],
        ja: '道中[どうちゅう]の安全[あんぜん]と楽[たの]しい旅[たび]になることをお祈[いの]りしています。',
        translation: ['Saya mendoakan keselamatan di perjalanan serta semoga liburannya menyenangkan.', 'I am praying for a safe trip and a wonderful journey.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 祈[いの]る.', 'Choose the correct reading for 祈[いの]る.'],
        '祈[いの]る',
        [
          ['いのる', 'いのる'],
          ['ねがう', 'ねがう'],
          ['きる', 'きる'],
          ['おる', 'おる'],
        ],
        0,
        [
          ['Benar! 祈る dibaca いのる.', 'Correct! 祈る is read いのる.'],
          ['ねがう adalah 願う (berharap/memohon).', 'ねがう is 願う (to wish).'],
          ['き adalah bacaan on-yomi (seperti 祈願 きがん).', 'き is the on-yomi (as in 祈願).'],
          ['おる adalah 折る (melipat/mematahkan).', 'おる is 折る (to fold/break).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum acara olahraga di luar ruangan, semua panitia berharap dan berdoa agar cuaca cerah. Lengkapi kalimatnya.', 'Before the outdoor sports event, the organizers pray for sunny weather. Complete the sentence.'],
        '明日[あした]の運動会[うんどうかい]が晴[は]れるように、空[そら]を見上[みあ]げて（　）います。',
        [
          ['祈[いの]って', '祈[いの]って'],
          ['怒[おこ]って', '怒[おこ]って'],
          ['驚[おどろ]いて', '驚[おどろ]いて'],
          ['落[お]ち着[つ]いて', '落[お]ち着[つ]いて'],
        ],
        0,
        [
          ['Tepat! 晴れるように祈っています berarti berdoa agar cuaca cerah.', 'Spot on! 晴れるように祈っています means praying for clear skies.'],
          ['怒って berarti marah.', '怒って means getting angry.'],
          ['驚いて berarti terkejut.', '驚いて means being surprised.'],
          ['落ち着いて berarti menjadi tenang.', '落ち着いて means calming down.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V377',
    meaning: ['mimpi (saat tidur); cita-cita / impian hidup', 'dream (sleeping); dream / aspiration'],
    usage: [
      'Memiliki dua makna besar: mimpi saat tidur—selalu berpasangan dengan verba 見る (夢を見る = bermimpi, BUKAN 夢をする!)—dan cita-cita masa depan (将来の夢 = cita-cita masa depan, 夢を叶える = mewujudkan impian).',
      'Has two major senses: a sleeping dream—always paired with 見る (夢を見る = to have a dream, never 夢をする)—and a life aspiration (将来の夢 = future dream, 夢を叶える = make a dream come true).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '怖[こわ]い夢[ゆめ]を見[み]る', translation: ['bermimpi buruk / seram', 'to have a nightmare'] },
        { ja: '将来[しょうらい]の夢[ゆめ]を叶[かな]える', translation: ['mewujudkan cita-cita masa depan', 'to fulfill one’s future dream'] },
      ],
      trap: {
        wrong: ['昨夜[ゆうべ]おもしろい夢[ゆめ]をしました', '昨夜[ゆうべ]おもしろい夢[ゆめ]をしました'],
        right: ['昨夜[ゆうべ]おもしろい夢[ゆめ]を見[み]ました', '昨夜[ゆうべ]おもしろい夢[ゆめ]を見[み]ました'],
        note: [
          'Dalam bahasa Jepang, “bermimpi (saat tidur)” selalu memakai verba 見[み]る (夢を見る), bukan する atau ある.',
          'In Japanese, “to have a dream (while sleeping)” always uses 見[み]る (夢を見る), never する or ある.',
        ],
      },
      kanjiLinks: [{ character: '夢', meaning: ['mimpi; impian', 'dream'] }],
    },
    examples: [
      {
        context: ['Berbicara tentang masa depan', 'Talking about the future'],
        ja: '私[わたし]の将来[しょうらい]の夢[ゆめ]は、地元[じもと]に小[ちい]さな本屋[ほんや]兼[けん]カフェを開[ひら]くことです。',
        translation: ['Impian masa depan saya adalah membuka toko buku kecil sekaligus kafe di kampung halaman.', 'My future dream is to open a small bookshop-café in my hometown.'],
      },
      {
        context: ['Bangun tidur pagi', 'Waking up in the morning'],
        ja: '今朝[けさ]は高校[こうこう]時代[じだい]の友達[ともだち]と海[うみ]へ出[で]かける楽[たの]しい夢[ゆめ]を見[み]ました。',
        translation: ['Pagi ini saya bermimpi indah pergi ke pantai bersama teman-teman SMA.', 'This morning I had a pleasant dream about going to the beach with my high school friends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih verba yang tepat untuk menyatakan “bermimpi” saat tidur dalam bahasa Jepang.', 'Choose the right verb for “to have a dream” while sleeping in Japanese.'],
        'きのうの夜[よる]、空[そら]を飛[と]ぶ不思議[ふしぎ]な夢[ゆめ]を（　）。',
        [
          ['見[み]ました', '見[み]ました'],
          ['しました', 'しました'],
          ['聞[き]きました', '聞[き]きました'],
          ['寝[ね]ました', '寝[ね]ました'],
        ],
        0,
        [
          ['Benar! Kolokasi baku untuk bermimpi adalah 夢を見る.', 'Correct! The set collocation for having a dream is 夢を見る.'],
          ['夢をする adalah kesalahan umum terjemahan langsung.', '夢をする is a common literal-translation mistake.'],
          ['夢を聞く berarti mendengar cerita cita-cita/mimpi orang lain.', '夢を聞く means hearing about someone’s dream.'],
          ['寝る berarti tidur, bukan bermimpi.', '寝る means to sleep, not to dream.'],
        ],
        { skill: 'application' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 夢[ゆめ].', 'Choose the correct reading for 夢[ゆめ].'],
        '夢[ゆめ]',
        [
          ['ゆめ', 'ゆめ'],
          ['むめ', 'むめ'],
          ['よめ', 'よめ'],
          ['うめ', 'うめ'],
        ],
        0,
        [
          ['Benar! 夢 dibaca ゆめ (on-yomi む dipakai pada kata majemuk seperti 夢中 むちゅう).', 'Correct! 夢 is read ゆめ (on-yomi む appears in compounds like 夢中).'],
          ['Bukan むめ.', 'Not むめ.'],
          ['よめ adalah 嫁 (menantu perempuan/istri).', 'よめ is 嫁 (bride/daughter-in-law).'],
          ['うめ adalah 梅 (plum Jepang).', 'うめ is 梅 (plum).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V378',
    meaning: ['minat; ketertarikan; rasa ingin tahu', 'interest; curiosity'],
    usage: [
      'Menyatakan ketertarikan pribadi pada hobi, budaya, bahasa, atau topik menarik (〜に興味がある = tertarik pada 〜, 〜に興味を持つ = mulai menaruh minat). Selalu memakai partikel に untuk objek minatnya.',
      'Expresses personal curiosity or interest in hobbies, culture, language, or topics (〜に興味がある = be interested in, 〜に興味を持つ = take an interest in). Takes に for the topic.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '日本[にほん]の文化[ぶんか]に興味[きょうみ]がある', translation: ['tertarik pada budaya Jepang', 'to be interested in Japanese culture'] },
        { ja: '興味[きょうみ]を持[も]つ', translation: ['mulai menaruh minat', 'to take an interest'] },
      ],
      nuance: [
        {
          compareTerm: '関心',
          compareReading: 'かんしん',
          diff: [
            '興味[きょうみ] menekankan rasa ingin tahu atau kesenangan pribadi terhadap hal menarik (musik, masakan, film), sedangkan 関心[かんしん] lebih formal dan merujuk pada perhatian serius terhadap isu sosial, lingkungan, politik, atau kesehatan.',
            '興味[きょうみ] highlights personal curiosity and enjoyment (music, cooking, films), whereas 関心[かんしん] is more formal and indicates serious concern or attention toward social, environmental, or public issues.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '興', meaning: ['bangkit; gairah', 'interest; entertain'] },
        { character: '味', meaning: ['rasa; nuansa', 'taste; flavor'] },
      ],
    },
    examples: [
      {
        context: ['Alasan belajar bahasa', 'Reason for studying'],
        ja: 'アニメをきっかけに日本[にほん]の歴史[れきし]にも興味[きょうみ]を持[も]つようになりました。',
        translation: ['Berawal dari anime, saya pun jadi menaruh minat pada sejarah Jepang.', 'Starting from anime, I came to take an interest in Japanese history as well.'],
      },
      {
        context: ['Menawarkan brosur', 'Sharing a flyer'],
        ja: 'もし写真[しゃしん]教室[きょうしつ]に興味[きょうみ]があれば、今度[こんど]一緒[いっしょ]に見学[けんがく]に行[い]きませんか。',
        translation: ['Kalau Anda tertarik pada kelas fotografi, maukah lain kali ikut berkunjung melihat-lihat bersama?', 'If you are interested in the photography class, would you like to come observe a session with me?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk kolokasi 〜興味[きょうみ]がある.', 'Choose the right particle for the collocation 〜興味[きょうみ]がある.'],
        '私[わたし]は外国[がいこく]の料理[りょうり]（　）とても興味[きょうみ]があります。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['へ', 'へ'],
        ],
        0,
        [
          ['Benar! Pola bakunya adalah 「〜に興味がある / 興味を持つ」 memakai partikel に.', 'Correct! The standard pattern is 「〜に興味がある / 興味を持つ」 with に.'],
          ['を tidak dipakai sebelum 興味がある.', 'を is not used before 興味がある.'],
          ['で bukan penanda topik ketertarikan.', 'で does not mark the target of interest.'],
          ['へ menandai arah gerak.', 'へ marks direction of movement.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 興味[きょうみ].', 'Choose the correct reading for 興味[きょうみ].'],
        '興味[きょうみ]',
        [
          ['きょうみ', 'きょうみ'],
          ['こうみ', 'こうみ'],
          ['きょうあじ', 'きょうあじ'],
          ['かんしん', 'かんしん'],
        ],
        0,
        [
          ['Benar! 興味 dibaca きょうみ.', 'Correct! 興味 is read きょうみ.'],
          ['興 di sini dibaca きょう, bukan こう.', '興 is read きょう here, not こう.'],
          ['Memakai on-yomi み, bukan kun あじ.', 'Uses on-yomi み, not kun あじ.'],
          ['かんしん adalah 関心 (perhatian/kepedulian).', 'かんしん is 関心 (concern/interest).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V379',
    meaning: ['perhatian; kepedulian; minat (isu sosial / serius)', 'interest; concern; attention (social / serious matters)'],
    usage: [
      'Menyatakan perhatian atau kepedulian yang lebih serius dan objektif terhadap masalah sosial, lingkungan, pendidikan, atau berita (環境問題に関心が高い = perhatian terhadap isu lingkungan tinggi, 関心を集める = menarik perhatian publik).',
      'Expresses serious, objective concern or attention toward social, environmental, educational, or public topics (環境問題に関心が高い = strong concern for environmental issues, 関心を集める = draw public attention).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '環境[かんきょう]問題[もんだい]に関心[かんしん]が高[たか]い', translation: ['kepedulian terhadap isu lingkungan tinggi', 'high level of concern for environmental issues'] },
        { ja: '社会[しゃかい]の関心[かんしん]を集[あつ]める', translation: ['menarik perhatian masyarakat', 'to draw public attention'] },
      ],
      kanjiLinks: [
        { character: '関', meaning: ['terkait; hubungan', 'relate; connection'] },
        { character: '心', meaning: ['hati; perhatian', 'heart; mind'] },
      ],
    },
    examples: [
      {
        context: ['Berita masyarakat', 'Social news'],
        ja: '最近[さいきん]は若[わか]い世代[せだい]の間[あいだ]でも、健康[けんこう]や食事[しょくじ]に対[たい]する関心[かんしん]が高[たか]まっています。',
        translation: ['Belakangan ini di kalangan generasi muda pun perhatian terhadap kesehatan dan pola makan semakin meningkat.', 'Lately, concern for health and diet has been growing even among younger generations.'],
      },
      {
        context: ['Diskusi kelas', 'Class discussion'],
        ja: 'このニュースは全国[ぜんこく]で多[おお]くの人[ひと]の関心[かんしん]を集[あつ]めています。',
        translation: ['Berita ini menyita perhatian banyak orang di seluruh negeri.', 'This news story is drawing widespread attention across the country.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 関心[かんしん].', 'Choose the correct reading for 関心[かんしん].'],
        '関心[かんしん]',
        [
          ['かんしん', 'かんしん'],
          ['せきしん', 'せきしん'],
          ['かんこころ', 'かんこころ'],
          ['あんしん', 'あんしん'],
        ],
        0,
        [
          ['Benar! 関心 dibaca かんしん (hati-hati homofon dengan 感心 = kagum!).', 'Correct! 関心 is read かんしん (homophone of 感心 = admiration!).'],
          ['Memakai on-yomi かん, bukan kun せき.', 'Uses on-yomi かん, not kun せき.'],
          ['Memakai on-yomi しん, bukan kun こころ.', 'Uses on-yomi しん, not kun こころ.'],
          ['あんしん adalah 安心 (lega/tenang).', 'あんしん is 安心 (relief).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam artikel berita, perhatian publik terhadap energi ramah lingkungan semakin meningkat. Pilih kata yang paling tepat.', 'In a news article, public concern over clean energy is rising. Choose the best word.'],
        'ここ数年[すうねん]、再生[さいせい]エネルギーへの社会[しゃかい]的[てき]な（　）が大[おお]きく高[たか]まっています。',
        [
          ['関心[かんしん]', '関心[かんしん]'],
          ['機嫌[きげん]', '機嫌[きげん]'],
          ['好[す]き嫌[きら]い', '好[す]き嫌[きら]い'],
          ['表情[ひょうじょう]', '表情[ひょうじょう]'],
        ],
        0,
        [
          ['Tepat! 社会的な関心が高まる sangat alami untuk laporan berita/isu publik.', 'Spot on! 社会的な関心が高まる fits news reporting on public issues.'],
          ['機嫌 berarti suasana hati/mood.', '機嫌 means mood.'],
          ['好き嫌い berarti suka tidak suka/pilih-pilih.', '好き嫌い means likes and dislikes.'],
          ['表情 berarti ekspresi wajah.', '表情 means facial expression.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V380',
    meaning: ['suka dan tidak suka; sifat pilih-pilih (makanan atau selera)', 'likes and dislikes; pickiness (especially with food)'],
    usage: [
      'Gabungan 好き (suka) + 嫌い (tidak suka). Sangat sering dipakai untuk kebiasaan pilih-pilih makanan (好き嫌いが多い = banyak pilih-pilih makanan, 好き嫌いなく食べる = makan apa saja tanpa pilih-pilih), maupun selera tajam atas sesuatu (好き嫌いが分かれる = membelah selera: ada yang suka sekali, ada yang tidak).',
      'Combines 好き + 嫌い. Frequently refers to food pickiness (好き嫌いが多い = picky eater, 好き嫌いなく食べる = eat without being picky) or polarizing tastes (好き嫌いが分かれる = divides opinions).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '食[た]べ物[もの]の好[す]き嫌[きら]いが多[おお]い', translation: ['banyak pilih-pilih soal makanan', 'to be a picky eater'] },
        { ja: '好[す]き嫌[きら]いなく食[た]べる', translation: ['makan tanpa pilih-pilih', 'to eat everything without being picky'] },
      ],
      kanjiLinks: [
        { character: '好', meaning: ['suka', 'like; fond'] },
        { character: '嫌', meaning: ['benci; tidak suka', 'dislike'] },
      ],
    },
    examples: [
      {
        context: ['Kebiasaan makan', 'Eating habits'],
        ja: '子[こ]どものころは野菜[やさい]の好[す]き嫌[きら]いが多[おお]かったのですが、大人[おとな]になって何[なん]でも食[た]べられるようになりました。',
        translation: ['Waktu kecil saya banyak pilih-pilih sayuran, tetapi setelah dewasa saya jadi bisa makan semuanya.', 'As a child I was very picky about vegetables, but as an adult I learned to eat anything.'],
      },
      {
        context: ['Membicarakan natto', 'Talking about natto'],
        ja: '納豆[なっとう]はにおいが強[つよ]いので、人[ひと]によって好[す]き嫌[きら]いがはっきり分[わ]かれます。',
        translation: ['Karena natto aromanya kuat, selera suka atau tidak sukanya terbelah tajam tergantung orangnya.', 'Natto has a strong smell, so people’s likes and dislikes toward it are sharply divided.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 好[す]き嫌[きら]い.', 'Choose the correct reading for 好[す]き嫌[きら]い.'],
        '好[す]き嫌[きら]い',
        [
          ['すききらい', 'すききらい'],
          ['こうけん', 'こうけん'],
          ['すきいやい', 'すきいやい'],
          ['よききらい', 'よききらい'],
        ],
        0,
        [
          ['Benar! 好き嫌い dibaca すききらい.', 'Correct! 好き嫌い is read すききらい.'],
          ['Memakai bacaan kun すき + きらい.', 'Uses kun readings すき + きらい.'],
          ['嫌 di sini dibaca きらい, bukan いや.', '嫌 is read きらい here, not いや.'],
          ['好 di sini dibaca すき.', '好 is read すき here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda memakan semua hidangan yang disajikan tanpa pilih-pilih. Lengkapi kalimatnya.', 'Your friend eats every dish served without being picky. Complete the sentence.'],
        '健康[けんこう]のためにも、子[こ]どものうちから（　）なく何でも食[た]べる習慣[しゅうかん]が大切[たいせつ]です。',
        [
          ['好[す]き嫌[きら]い', '好[す]き嫌[きら]い'],
          ['表情[ひょうじょう]', '表情[ひょうじょう]'],
          ['期待[きたい]', '期待[きたい]'],
          ['機嫌[きげん]', '機嫌[きげん]'],
        ],
        0,
        [
          ['Tepat! 好き嫌いなく食べる berarti makan apa saja tanpa pilih-pilih.', 'Spot on! 好き嫌いなく食べる means eating without being picky.'],
          ['表情 berarti ekspresi wajah.', '表情 means facial expression.'],
          ['期待 berarti harapan/ekspektasi.', '期待 means expectation.'],
          ['機嫌 berarti suasana hati.', '機嫌 means mood.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V381',
    meaning: ['kepribadian; sifat; watak', 'personality; character; temperament'],
    usage: [
      'Menyatakan watak atau sifat dasar seseorang yang menetap (明るい性格 = kepribadian ceria, 性格が合う = sifatnya cocok/klik, 穏やかな性格 = watak tenang).',
      'Refers to a person’s enduring character or personality traits (明るい性格 = cheerful personality, 性格が合う = compatible personalities).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '明[あか]るい性格[せいかく]', translation: ['kepribadian yang ceria', 'a bright / cheerful personality'] },
        { ja: '性格[せいかく]が合[あ]う', translation: ['kepribadiannya cocok / klik', 'to be compatible in personality'] },
      ],
      kanjiLinks: [
        { character: '性', meaning: ['sifat dasar; watak', 'nature; character'] },
        { character: '格', meaning: ['tingkat; karakter', 'status; character'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan saudara kembar', 'Talking about twins'],
        ja: '双子[ふたご]の姉[あね]と妹[いもうと]は顔[かお]がそっくりですが、性格[せいかく]は正反対[せいはんたい]です。',
        translation: ['Kakak dan adik kembar itu wajahnya persis sekali, tetapi kepribadian mereka bertolak belakang.', 'The twin sisters look identical, yet their personalities are complete opposites.'],
      },
      {
        context: ['Memperkenalkan teman', 'Introducing a friend'],
        ja: '山田[やまだ]さんは優[やさ]しくて真面目[まじめ]な性格[せいかく]なので、職場[しょくば]のみんなから信頼[しんらい]されています。',
        translation: ['Karena Yamada berkepribadian ramah dan tekun, ia dipercaya oleh semua orang di kantor.', 'Yamada has a kind, earnest personality, so everyone at work trusts him.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 性格[せいかく].', 'Choose the correct reading for 性格[せいかく].'],
        '性格[せいかく]',
        [
          ['せいかく', 'せいかく'],
          ['しょうかく', 'しょうかく'],
          ['せいがく', 'せいがく'],
          ['さがく', 'さがく'],
        ],
        0,
        [
          ['Benar! 性格 dibaca せいかく (hati-hati homofon dengan 正確 = akurat!).', 'Correct! 性格 is read せいかく (homophone of 正確 = accurate!).'],
          ['性 di sini dibaca せい.', '性 is read せい here.'],
          ['格 dibaca かく tanpa tenten.', '格 is unvoiced かく.'],
          ['Bukan さがく.', 'Not さがく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Meski hobi kalian berbeda, sifat kalian berdua sangat cocok sehingga nyaman berteman. Lengkapi kalimatnya.', 'Even with different hobbies, your personalities click well. Complete the sentence.'],
        '彼[かれ]とは趣味[しゅみ]が違[ちが]いますが、（　）がよく合[あ]うので一緒[いっしょ]にいて楽[たの]しいです。',
        [
          ['性格[せいかく]', '性格[せいかく]'],
          ['表情[ひょうじょう]', '表情[ひょうじょう]'],
          ['関心[かんしん]', '関心[かんしん]'],
          ['夢[ゆめ]', '夢[ゆめ]'],
        ],
        0,
        [
          ['Tepat! 性格がよく合う berarti kepribadiannya sangat cocok.', 'Spot on! 性格がよく合う means having very compatible personalities.'],
          ['表情 berarti raut wajah.', '表情 means facial expression.'],
          ['関心 berarti perhatian/kepedulian.', '関心 means concern.'],
          ['夢 berarti mimpi/cita-cita.', '夢 means dream.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V382',
    meaning: ['suasana hati; mood', 'mood; temper; humor'],
    usage: [
      'Menyatakan baik-buruknya suasana hati seseorang pada saat tertentu yang biasanya terlihat dari sikapnya (機嫌がいい = mood-nya sedang bagus, 機嫌が悪い = sedang bad mood / murung, ご機嫌をうかがう = mengecek suasana hati).',
      'Refers to someone’s current mood or temper as shown in their demeanor (機嫌がいい = in a good mood, 機嫌が悪い = in a bad mood / grumpy).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '機嫌[きげん]がいい', translation: ['suasana hatinya sedang bagus', 'to be in a good mood'] },
        { ja: '機嫌[きげん]が悪[わる]い', translation: ['sedang bad mood / kesal', 'to be in a bad mood'] },
      ],
      nuance: [
        {
          compareTerm: '感情',
          compareReading: 'かんじょう',
          diff: [
            '機嫌[きげん] adalah suasana hati sesaat yang naik-turun (baik/buruk: 機嫌がいい・悪い), sedangkan 感情[かんじょう] adalah emosi manusia secara umum seperti marah, sedih, atau gembira (感情を抑える = menahan emosi, 感情が豊か = ekspresif emosinya).',
            '機嫌[きげん] is a passing mood judged as good or bad (機嫌がいい・悪い), whereas 感情[かんじょう] is emotion in general—anger, sorrow, joy (感情を抑える = hold back emotions).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '機', meaning: ['peluang; kondisi', 'occasion; mechanism'] },
        { character: '嫌', meaning: ['rasa suka/tidak', 'dislike; humor'] },
      ],
    },
    examples: [
      {
        context: ['Suasana di kantor', 'At the office'],
        ja: '部長[ぶちょう]は今日[きょう]とても機嫌[きげん]がよさそうなので、今[いま]のうちに相談[そうだん]してきませんか。',
        translation: ['Kepala bagian hari ini tampak sedang bagus sekali mood-nya, bagaimana kalau berkonsultasi mumpung sekarang?', 'The department manager looks like he is in a great mood today—why not consult him now?'],
      },
      {
        context: ['Mengasuh balita', 'Looking after a toddler'],
        ja: 'お昼寝[ひるね]が足[た]りなかったせいか、弟[おとうと]はさっきからずっと機嫌[きげん]が悪[わる]いです。',
        translation: ['Mungkin karena kurang tidur siang, adik saya sejak tadi terus saja rewel / bad mood.', 'Maybe because he did not nap enough, my little brother has been cranky for a while now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 機嫌[きげん].', 'Choose the correct reading for 機嫌[きげん].'],
        '機嫌[きげん]',
        [
          ['きげん', 'きげん'],
          ['きけん', 'きけん'],
          ['ききら', 'ききら'],
          ['ぎげん', 'ぎげん'],
        ],
        0,
        [
          ['Benar! 機嫌 dibaca きげん (嫌 menjadi げん dengan tenten).', 'Correct! 機嫌 is read きげん (voiced げん).'],
          ['きけん adalah 危険 (bahaya).', 'きけん is 危険 (danger).'],
          ['Memakai on-yomi げん, bukan kun きらい.', 'Uses on-yomi げん, not kun きらい.'],
          ['機 dibaca き tanpa tenten.', '機 is unvoiced き.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karena tim kesayangannya baru menang, ayah sedang bersenandung dengan suasana hati sangat baik. Lengkapi kalimatnya.', 'Because his favorite team won, Dad is humming in a great mood. Complete the sentence.'],
        '応援[おうえん]しているチームが勝[か]ったので、父[ちち]は今日[きょう]とても（　）がいいです。',
        [
          ['機嫌[きげん]', '機嫌[きげん]'],
          ['不安[ふあん]', '不安[ふあん]'],
          ['関心[かんしん]', '関心[かんしん]'],
          ['性格[せいかく]', '性格[せいかく]'],
        ],
        0,
        [
          ['Tepat! 機嫌がいい adalah ungkapan baku untuk suasana hati yang bagus.', 'Spot on! 機嫌がいい is the set expression for being in a good mood.'],
          ['不安 berarti cemas.', '不安 means anxious.'],
          ['関心 berarti kepedulian.', '関心 means concern.'],
          ['性格 berarti kepribadian (tetap, bukan cuma hari ini).', '性格 is enduring personality, not just today’s mood.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V383',
    meaning: ['perasaan; emosi', 'feelings; emotions'],
    usage: [
      'Menyatakan emosi manusia secara keseluruhan seperti suka, duka, amarah, dan kasih (感情を表す = mengungkapkan emosi, 感情を抑える = menahan emosi, 感情的になる = menjadi emosional). Lebih objektif daripada 気持ち.',
      'Refers to human emotions as a whole—joy, anger, grief, affection (感情を表す = express emotion, 感情を抑える = control one’s emotions, 感情的になる = get emotional). More objective than 気持ち.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '感情[かんじょう]を抑[おさ]える', translation: ['menahan / mengendalikan emosi', 'to suppress / control one’s emotions'] },
        { ja: '感情[かんじょう]を顔[かお]に出[だ]す', translation: ['memperlihatkan emosi di wajah', 'to show emotion on one’s face'] },
      ],
      kanjiLinks: [
        { character: '感', meaning: ['rasa; kesan', 'feel; sense'] },
        { character: '情', meaning: ['perasaan; emosi', 'emotion; feeling'] },
      ],
    },
    examples: [
      {
        context: ['Diskusi penting', 'Important discussion'],
        ja: '意見[いけん]が対立[たいりつ]したときほど、感情[かんじょう]を抑[おさ]えて冷静[れいせい]に話[はな]し合[あ]うことが大切[たいせつ]です。',
        translation: ['Justru saat pendapat bertentangan, penting untuk menahan emosi dan berdiskusi secara tenang.', 'Especially when opinions clash, it is crucial to keep emotions in check and talk calmly.'],
      },
      {
        context: ['Kualitas akting', 'Acting performance'],
        ja: 'あの俳優[はいゆう]は細[こま]かい感情[かんじょう]の表現[ひょうげん]が本当[ほんとう]に上手[じょうず]です。',
        translation: ['Aktor itu benar-benar mahir mengekspresikan nuansa emosi yang halus.', 'That actor is truly skilled at conveying subtle emotions.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 感情[かんじょう].', 'Choose the correct reading for 感情[かんじょう].'],
        '感情[かんじょう]',
        [
          ['かんじょう', 'かんじょう'],
          ['かんせい', 'かんせい'],
          ['げんじょう', 'げんじょう'],
          ['かんしょう', 'かんしょう'],
        ],
        0,
        [
          ['Benar! 感情 dibaca かんじょう (hati-hati homofon dengan 勘定 = tagihan/hitungan!).', 'Correct! 感情 is read かんじょう (homophone of 勘定 = bill/calculation!).'],
          ['かんせい adalah 完成 (selesai) atau 歓声 (sorak).', 'かんせい is 完成 (completion) or 歓声 (cheers).'],
          ['げんじょう adalah 現状 (kondisi saat ini).', 'げんじょう is 現状 (current state).'],
          ['情 di sini dibaca じょう dengan tenten.', '情 is voiced じょう here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat bernegosiasi, sebaiknya tidak mudah terbawa emosi agar keputusan tetap objektif. Lengkapi kalimatnya.', 'During negotiations, avoid letting emotions take over so decisions stay objective. Complete the sentence.'],
        '大切[たいせつ]な決断[けつだん]をするときは、一時[いちじ]の（　）に流[なが]されず、じっくり考[かんが]えるべきです。',
        [
          ['感情[かんじょう]', '感情[かんじょう]'],
          ['性格[せいかく]', '性格[せいかく]'],
          ['夢[ゆめ]', '夢[ゆめ]'],
          ['好[す]き嫌[きら]い', '好[す]き嫌[きら]い'],
        ],
        0,
        [
          ['Tepat! 一時の感情に流される berarti terbawa emosi sesaat.', 'Spot on! 一時の感情に流される means being swept away by momentary emotion.'],
          ['性格 berarti kepribadian.', '性格 means personality.'],
          ['夢 berarti mimpi.', '夢 means dream.'],
          ['好き嫌い berarti suka dan tidak suka.', '好き嫌い means likes and dislikes.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V384',
    meaning: ['ekspresi wajah; raut muka', 'facial expression; look on one’s face'],
    usage: [
      'Menyatakan raut muka yang mencerminkan perasaan di dalam hati (明るい表情 = raut wajah cerah, 不安そうな表情 = ekspresi tampak cemas, 表情が柔らかくなる = raut muka melunak).',
      'Describes the look on someone’s face reflecting inner feelings (明るい表情 = bright expression, 不安そうな表情 = anxious look, 表情が和らぐ = expression softens).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '明[あか]るい表情[ひょうじょう]', translation: ['raut wajah yang cerah', 'a bright facial expression'] },
        { ja: '表情[ひょうじょう]が硬[かた]い', translation: ['ekspresi wajahnya tegang / kaku', 'a stiff / tense expression'] },
      ],
      kanjiLinks: [
        { character: '表', meaning: ['tampak luar; ungkap', 'surface; express'] },
        { character: '情', meaning: ['perasaan; emosi', 'emotion; feeling'] },
      ],
    },
    examples: [
      {
        context: ['Melihat hasil pengumuman', 'Checking announcement results'],
        ja: '合格[ごうかく]発表[はっぴょう]の画面[がめん]を見[み]た瞬間[しゅんかん]、彼女[かのじょ]の表情[ひょうじょう]がぱっと明[あか]るくなりました。',
        translation: ['Begitu melihat layar pengumuman kelulusan, raut wajahnya seketika menjadi cerah.', 'The moment she saw the passing-results screen, her expression lit up.'],
      },
      {
        context: ['Berfoto bersama', 'Taking a group photo'],
        ja: 'カメラを向[む]けられると緊張[きんちょう]して、いつも表情[ひょうじょう]が硬[かた]くなってしまいます。',
        translation: ['Setiap diarahkan kamera saya jadi tegang sehingga ekspresi wajah selalu tampak kaku.', 'Whenever a camera is pointed at me I tense up, and my expression always turns stiff.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 表情[ひょうじょう].', 'Choose the correct reading for 表情[ひょうじょう].'],
        '表情[ひょうじょう]',
        [
          ['ひょうじょう', 'ひょうじょう'],
          ['おもてじょう', 'おもてじょう'],
          ['ひょうせい', 'ひょうせい'],
          ['びょうじょう', 'びょうじょう'],
        ],
        0,
        [
          ['Benar! 表情 dibaca ひょうじょう.', 'Correct! 表情 is read ひょうじょう.'],
          ['Memakai on-yomi ひょう, bukan kun おもて.', 'Uses on-yomi ひょう, not kun おもて.'],
          ['情 dibaca じょう, bukan せい.', '情 is read じょう, not せい.'],
          ['びょうじょう adalah 病状 (kondisi penyakit).', 'びょうじょう is 病状 (medical condition).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Meski ia berkata “tidak apa-apa”, raut wajahnya tampak jelas sedang gelisah. Lengkapi kalimatnya.', 'Even though he said “I’m fine”, his facial expression clearly looked anxious. Complete the sentence.'],
        '「大丈夫[だいじょうぶ]」と言[い]っていましたが、彼[かれ]の（　）はどこか不安[ふあん]そうでした。',
        [
          ['表情[ひょうじょう]', '表情[ひょうじょう]'],
          ['興味[きょうみ]', '興味[きょうみ]'],
          ['夢[ゆめ]', '夢[ゆめ]'],
          ['性格[せいかく]', '性格[せいかく]'],
        ],
        0,
        [
          ['Tepat! 彼の表情は不安そうでした berarti raut wajahnya tampak cemas.', 'Spot on! 彼の表情は不安そうでした means his expression looked worried.'],
          ['興味 berarti minat/ketertarikan.', '興味 means interest.'],
          ['夢 berarti mimpi.', '夢 means dream.'],
          ['性格 berarti kepribadian.', '性格 means personality.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V385',
    meaning: ['menjadi tenang; mereda; menetap / stabil (suasana atau pekerjaan)', 'to calm down; to settle down; to stabilize'],
    usage: [
      'Verba intransitif serbaguna: menenangkan diri dari panik/gugup (落ち着いて話してください = bicaralah dengan tenang), suasana yang nyaman/teduh (落ち着いたカフェ = kafe yang tenang/nyaman), atau kesibukan/badai yang mereda (仕事が落ち着いたら = setelah pekerjaan mulai reda/stabil).',
      'Versatile intransitive verb: calming down from panic/nerves (落ち着いて話す = speak calmly), a composed/soothing atmosphere (落ち着いたカフェ = calm café), or busyness/hectic times settling down (仕事が落ち着いたら = once work settles down).',
    ],
    guide: {
      pos: 'verb-1',
      collocations: [
        { ja: '落[お]ち着[つ]いて考[かんが]える', translation: ['berpikir dengan kepala dingin / tenang', 'to think calmly'] },
        { ja: '仕事[しごと]が落[お]ち着[つ]く', translation: ['kesibukan pekerjaan mulai reda / stabil', 'work settles down'] },
      ],
      kanjiLinks: [
        { character: '落', meaning: ['turun; jatuh', 'fall; drop'] },
        { character: '着', meaning: ['tiba; menetap', 'arrive; settle'] },
      ],
    },
    examples: [
      {
        context: ['Menghadapi keadaan darurat', 'Handling an emergency'],
        ja: 'パスポートが見[み]つからなくても慌[あわ]てないで、まず深呼吸[しんこきゅう]をして落[お]ち着[つ]きましょう。',
        translation: ['Walaupun paspor belum ketemu jangan panik dulu—tarik napas dalam-dalam dan mari tenangkan diri.', 'Even if you cannot find your passport, do not panic—take a deep breath and calm down first.'],
      },
      {
        context: ['Menjadwalkan makan bersama', 'Scheduling a meal'],
        ja: '引[ひ]っ越[こ]しの片付[かたづ]けが落[お]ち着[つ]いたら、ぜひ新居[しんきょ]へ遊[あそ]びに来[き]てくださいね。',
        translation: ['Begitu beres-beres pindahan sudah mulai reda dan rapi, silakan mampir main ke rumah baru ya.', 'Once unpacking from the move settles down, please come visit our new place.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 落[お]ち着[つ]く.', 'Choose the correct reading for 落[お]ち着[つ]く.'],
        '落[お]ち着[つ]く',
        [
          ['おちつく', 'おちつく'],
          ['らくちゃく', 'らくちゃく'],
          ['おちきく', 'おちきく'],
          ['おちづく', 'おちづく'],
        ],
        0,
        [
          ['Benar! 落ち着く dibaca おちつく (つ tanpa tenten).', 'Correct! 落ち着く is read おちつく (unvoiced つ).'],
          ['らくちゃく adalah 落着 (penyelesaian/tuntas, bukan verba 落ち着く).', 'らくちゃく is 落着 (settlement/resolution).'],
          ['着 di sini dibaca つく (tiba/menetap), bukan きる (memakai).', '着 is read つく here, not きる.'],
          ['Tidak memakai tenten: おちつく.', 'Unvoiced: おちつく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menenangkan teman yang gugup sebelum presentasi agar berbicara perlahan. Lengkapi kalimatnya.', 'You reassure a nervous friend before a presentation to speak calmly. Complete the sentence.'],
        '時間[じかん]は十分[じゅうぶん]あるから、慌[あわ]てずに（　）話[はな]せば大丈夫[だいじょうぶ]だよ。',
        [
          ['落[お]ち着[つ]いて', '落[お]ち着[つ]いて'],
          ['驚[おどろ]いて', '驚[おどろ]いて'],
          ['怒[おこ]って', '怒[おこ]って'],
          ['怖[こわ]がって', '怖[こわ]がって'],
        ],
        0,
        [
          ['Tepat! 落ち着いて話す berarti berbicara dengan tenang tanpa gugup.', 'Spot on! 落ち着いて話す means speaking calmly.'],
          ['驚いて berarti terkejut.', '驚いて means being surprised.'],
          ['怒って berarti marah.', '怒って means being angry.'],
          ['怖がって berarti ketakutan.', '怖がって means acting scared.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
];
