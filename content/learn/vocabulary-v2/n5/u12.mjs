// JLPT N5 Unit 12 — Berkegiatan bersama teman (Hanging Out with Friends)
// Single-source bilingual authored module (40 items: V441–V480).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V441',
    meaning: ['teman', 'friend'],
    usage: [
      'Kata paling umum untuk teman (bisa satu orang maupun jamak). Kanji 友 berarti sahabat dan 達 berasal dari penanda jamak, tetapi 友達 dipakai baik untuk satu teman maupun beberapa teman.',
      'The standard everyday word for friend (singular or plural). Although 達 originally marked plurality, 友達 is used for both one friend and multiple friends.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '友達[ともだち]を作[つく]る', translation: ['mencari / mendapat teman', 'to make friends'] },
        { ja: '友達[ともだち]と遊[あそ]ぶ', translation: ['bermain bersama teman', 'to hang out with friends'] },
      ],
      kanjiLinks: [{ character: '友', meaning: ['teman; sahabat', 'friend'] }],
    },
    examples: [
      {
        context: ['Kehidupan kampus', 'Campus life'],
        ja: '日本[にほん]へ来[き]てから、優[やさ]しい友達[ともだち]がたくさんできました。',
        translation: ['Sejak datang ke Jepang, saya mendapat banyak teman yang baik hati.', 'Since coming to Japan, I have made many kind friends.'],
      },
      {
        context: ['Rencana akhir pekan', 'Weekend plans'],
        ja: '土曜日[どようび]は大学[だいがく]の友達[ともだち]と一緒[いっしょ]に映画[えいが]を見[み]ます。',
        translation: ['Hari Sabtu saya akan menonton film bersama teman kampus.', 'On Saturday I am watching a movie with a university friend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 友達[ともだち].', 'Choose the right meaning for 友達[ともだち].'],
        '友達[ともだち]',
        [
          ['teman', 'friend'],
          ['janji', 'promise'],
          ['hadiah', 'gift'],
          ['jawaban', 'answer'],
        ],
        0,
        [
          ['Benar! 友達[ともだち] berarti teman.', 'Correct! 友達[ともだち] means friend.'],
          ['Janji adalah 約束[やくそく].', 'Promise is 約束[やくそく].'],
          ['Hadiah adalah プレゼント.', 'Gift is プレゼント.'],
          ['Jawaban adalah 答[こた]え.', 'Answer is 答[こた]え.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menjalin pertemanan di kelas baru berikut.', 'Complete this sentence about making friends in a new class.'],
        '新[あたら]しいクラスで早[はや]く（　　）を作[つく]りたいです。',
        [
          ['友達[ともだち]', '友達[ともだち]'],
          ['返事[へんじ]', '返事[へんじ]'],
          ['質問[しつもん]', '質問[しつもん]'],
          ['電話[でんわ]', '電話[でんわ]'],
        ],
        0,
        [
          ['Tepat! 友達を作る berarti berteman / mencari teman.', 'Correct! 友達を作る means to make friends.'],
          ['返事 berarti balasan.', '返事 means reply.'],
          ['質問 berarti pertanyaan.', '質問 means question.'],
          ['電話 berarti telepon.', '電話 means telephone.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V442',
    meaning: ['sahabat karib; teman dekat', 'close friend; best friend'],
    usage: [
      'Menyebut sahabat yang paling dekat dan sangat dipercaya (親 "akrab/dekat" + 友 "teman"). Lebih dalam ikatannya dibanding 友達 biasa.',
      'Refers to a deeply trusted best friend or close friend (親 "intimate/close" + 友 "friend"). Stronger bond than ordinary 友達.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '小学生[しょうがくせい]からの親友[しんゆう]', translation: ['sahabat karib sejak SD', 'best friend since elementary school'] },
        { ja: '親友[しんゆう]に相談[そうだん]する', translation: ['curhat / berkonsultasi pada sahabat dekat', 'to confide in a close friend'] },
      ],
      nuance: [
        {
          compareTerm: '友達',
          compareReading: 'ともだち',
          diff: [
            '友達 mencakup segala tingkat teman; 親友 khusus sahabat terdekat yang bisa diajak berbagi rahasia dan masalah pribadi.',
            '友達 covers friends in general; 親友 is reserved for a best friend you trust deeply.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '親', meaning: ['akrab; orang tua', 'intimate; parent'] },
        { character: '友', meaning: ['teman', 'friend'] },
      ],
    },
    examples: [
      {
        context: ['Memperkenalkan sahabat', 'Introducing a best friend'],
        ja: '彼[かれ]は中学[ちゅうがく]のときからずっと仲[なか]がいい親友[しんゆう]です。',
        translation: ['Dia adalah sahabat karib saya yang akrab sejak SMP.', 'He is my best friend whom I have been close to since middle school.'],
      },
      {
        context: ['Minta nasihat', 'Asking for advice'],
        ja: '悩[なや]みがあるときは、いつも一番[いちばん]に親友[しんゆう]に相談[そうだん]します。',
        translation: ['Setiap ada masalah, saya selalu pertama kali curhat kepada sahabat karib saya.', 'Whenever I have worries, I always consult my best friend first.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 親友[しんゆう].', 'Choose the right meaning for 親友[しんゆう].'],
        '親友[しんゆう]',
        [
          ['sahabat karib; teman dekat', 'close friend; best friend'],
          ['orang tua', 'parents'],
          ['rekan satu tim', 'teammate'],
          ['undangan', 'invitation'],
        ],
        0,
        [
          ['Benar! 親 (akrab) + 友 (teman) = sahabat karib.', 'Correct! 親 (close) + 友 (friend) = close/best friend.'],
          ['Orang tua adalah 両親[りょうしん].', 'Parents is 両親[りょうしん].'],
          ['Rekan satu kelompok/tim adalah 仲間[なかま].', 'Teammate/companion is 仲間[なかま].'],
          ['Undangan adalah 招待[しょうたい].', 'Invitation is 招待[しょうたい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang teman yang bisa diajak berbagi segala hal berikut.', 'Complete this sentence about someone you can tell anything to.'],
        '何[なん]でも話[はな]せる（　　）が一人[ひとり]いるだけで、毎日[まいにち]が心強[こころづよ]いです。',
        [
          ['親友[しんゆう]', '親友[しんゆう]'],
          ['予定[よてい]', '予定[よてい]'],
          ['誕生日[たんじょうび]', '誕生日[たんじょうび]'],
          ['メール', 'メール'],
        ],
        0,
        [
          ['Tepat! Teman tempat berbagi apa saja (何でも話せる) adalah 親友[しんゆう] (sahabat karib).', 'Correct! A friend you can tell anything to is a 親友[しんゆう] (best friend).'],
          ['予定 berarti jadwal.', '予定 means schedule.'],
          ['誕生日 berarti ulang tahun.', '誕生日 means birthday.'],
          ['メール berarti email.', 'メール means email.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V443',
    meaning: ['rekan; kawan seperjuangan; teman satu kelompok', 'companion; peer; teammate'],
    usage: [
      'Menyebut rekan yang berbagi tujuan, hobi, klub, atau pekerjaan bersama (サークルの仲間 = teman satu klub, 仕事の仲間 = rekan kerja).',
      'Refers to peers or companions who share a goal, club, hobby, or workplace (サークルの仲間 = club mates, 仕事の仲間 = workmates).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '大切[たいせつ]な仲間[なかま]', translation: ['rekan seperjuangan yang berharga', 'valued companions'] },
        { ja: '仕事[しごと]の仲間[なかま]', translation: ['rekan kerja', 'colleagues / workmates'] },
      ],
      kanjiLinks: [{ character: '間', meaning: ['antara; ruang', 'between; interval'] }],
    },
    examples: [
      {
        context: ['Klub musik kampus', 'Campus music club'],
        ja: '同[おな]じ音楽[おんがく]が好[す]きな仲間[なかま]とバンドを組[く]みました。',
        translation: ['Saya membentuk band bersama kawan-kawan yang menyukai musik yang sama.', 'I formed a band with companions who love the same music.'],
      },
      {
        context: ['Selesai proyek', 'After a team project'],
        ja: 'みんなで力[ちから]を合[あ]わせて成功[せいこう]したとき、仲間[なかま]と喜[よろこ]び合[あ]いました。',
        translation: ['Ketika berhasil setelah bekerja sama, kami merayakan kegembiraan bersama seluruh rekan.', 'When we succeeded by working together, I celebrated with my teammates.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 仲間[なかま].', 'Choose the right meaning for 仲間[なかま].'],
        '仲間[なかま]',
        [
          ['rekan; kawan satu kelompok', 'companion; peer; teammate'],
          ['perayaan', 'celebration'],
          ['pesan singkat', 'message'],
          ['konsultasi', 'consultation'],
        ],
        0,
        [
          ['Benar! 仲間[なかま] berarti rekan atau kawan satu kelompok/tujuan.', 'Correct! 仲間[なかま] means companion, peer, or teammate.'],
          ['Perayaan adalah お祝[いわ]い.', 'Celebration is お祝[いわ]い.'],
          ['Pesan adalah メッセージ.', 'Message is メッセージ.'],
          ['Konsultasi adalah 相談[そうだん].', 'Consultation is 相談[そうだん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang teman satu tim olahraga berikut.', 'Complete this sentence about teammates in a sports club.'],
        'サッカー部[ぶ]の（　　）と毎日[まいにち]夕方[ゆうがた]まで練習[れんしゅう]しています。',
        [
          ['仲間[なかま]', '仲間[なかま]'],
          ['返事[へんじ]', '返事[へんじ]'],
          ['答[こた]え', '答[こた]え'],
          ['招待[しょうたい]', '招待[しょうたい]'],
        ],
        0,
        [
          ['Tepat! Teman satu tim di klub sepak bola disebut 仲間[なかま].', 'Correct! Fellow members of a soccer club are 仲間[なかま] (teammates).'],
          ['返事 berarti balasan.', '返事 means reply.'],
          ['答え berarti jawaban.', '答え means answer.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V444',
    meaning: ['janji; janjian bertemu', 'promise; appointment; date'],
    usage: [
      'Memiliki dua arti utama: (1) janji untuk melakukan sesuatu (約束を守る = menepati janji), dan (2) janji temu dengan seseorang (友達と約束がある = ada janji temu dengan teman).',
      'Has two main meanings: (1) a promise (約束を守る = to keep a promise), and (2) an appointment/plan with someone (友達と約束がある = to have plans with a friend).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '約束[やくそく]を守[まも]る', translation: ['menepati janji', 'to keep a promise'] },
        { ja: '友達[ともだち]と約束[やくそく]がある', translation: ['ada janji dengan teman', 'to have plans with a friend'] },
      ],
      nuance: [
        {
          compareTerm: '予定',
          compareReading: 'よてい',
          diff: [
            '約束 melibatkan komitmen bersama orang lain (janjian/berjanji); 予定 adalah jadwal atau rencana pribadi/umum (belum tentu janji ke orang lain).',
            '約束 involves a commitment made with another person; 予定 is a general schedule or personal plan.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Menolak ajakan', 'Explaining existing plans'],
        ja: 'すみません、今晩[こんばん]は友達[ともだち]とご飯[はん]を食[た]べる約束[やくそく]があります。',
        translation: ['Maaf, malam ini saya sudah ada janji makan bersama teman.', 'Sorry, I already have plans to eat dinner with a friend tonight.'],
      },
      {
        context: ['Menjaga kepercayaan', 'Keeping one’s word'],
        ja: '一度[いちど]した約束[やくそく]は最後[さいご]まで大切[たいせつ]に守[まも]ります。',
        translation: ['Janji yang sudah dibuat akan saya jaga dan tepati sampai tuntas.', 'Once I make a promise, I make sure to keep it to the end.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 約束[やくそく].', 'Choose the right meaning for 約束[やくそく].'],
        '約束[やくそく]',
        [
          ['janji; janjian', 'promise; appointment'],
          ['undangan', 'invitation'],
          ['pertanyaan', 'question'],
          ['cerita', 'story'],
        ],
        0,
        [
          ['Benar! 約束[やくそく] berarti janji atau janji temu.', 'Correct! 約束[やくそく] means promise or appointment.'],
          ['Undangan adalah 招待[しょうたい].', 'Invitation is 招待[しょうたい].'],
          ['Pertanyaan adalah 質問[しつもん].', 'Question is 質問[しつもん].'],
          ['Cerita adalah 話[はなし].', 'Story is 話[はなし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang tiba tepat waktu berikut.', 'Complete this sentence about arriving on time for a meeting.'],
        '（　　）の時間[じかん]に遅[おく]れないように、十分[じゅっぷん]前[まえ]に駅[えき]へ着[つ]きました。',
        [
          ['約束[やくそく]', '約束[やくそく]'],
          ['プレゼント', 'プレゼント'],
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['パーティー', 'パーティー'],
        ],
        0,
        [
          ['Tepat! 約束の時間 berarti waktu yang sudah dijanjikan.', 'Correct! 約束の時間 means the promised/appointed time.'],
          ['プレゼント berarti hadiah.', 'プレゼント means gift.'],
          ['お祝い berarti perayaan.', 'お祝い means celebration.'],
          ['パーティー berarti pesta.', 'パーティー means party.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V445',
    meaning: ['rencana; jadwal', 'plan; schedule'],
    usage: [
      'Menyatakan rencana atau agenda yang sudah dijadwalkan (週末の予定 = rencana akhir pekan). Juga menjadi pola tata bahasa: kata kerja kamus + 予定です ("berencana / dijadwalkan akan ...").',
      'Refers to a plan or schedule (週末の予定 = weekend plans). Also used grammatically as verb + 予定です ("scheduled/planning to ...").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '週末[しゅうまつ]の予定[よてい]', translation: ['rencana akhir pekan', 'weekend plans'] },
        { ja: '予定[よてい]を立[た]てる', translation: ['menyusun jadwal/rencana', 'to make a schedule'] },
      ],
    },
    examples: [
      {
        context: ['Bertanya ke teman', 'Asking a friend'],
        ja: '今度[こんど]の土曜日[どようび]、何[なに]か予定[よてい]はありますか。',
        translation: ['Hari Sabtu besok apakah kamu ada rencana?', 'Do you have any plans for this coming Saturday?'],
      },
      {
        context: ['Perubahan jadwal', 'Schedule change'],
        ja: '急[きゅう]に雨[あめ]が降[ふ]ってきたので、ピクニックの予定[よてい]を変更[へんこう]しました。',
        translation: ['Karena tiba-tiba hujan turun, kami mengubah rencana piknik.', 'It suddenly started raining, so we changed our picnic plans.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 予定[よてい].', 'Choose the right meaning for 予定[よてい].'],
        '予定[よてい]',
        [
          ['rencana; jadwal', 'plan; schedule'],
          ['sahabat dekat', 'close friend'],
          ['balasan pesan', 'reply'],
          ['pesta', 'party'],
        ],
        0,
        [
          ['Benar! 予定[よてい] berarti rencana atau jadwal.', 'Correct! 予定[よてい] means plan or schedule.'],
          ['Sahabat dekat adalah 親友[しんゆう].', 'Close friend is 親友[しんゆう].'],
          ['Balasan adalah 返事[へんじ].', 'Reply is 返事[へんじ].'],
          ['Pesta adalah パーティー.', 'Party is パーティー.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengecek buku agenda berikut.', 'Complete this sentence about checking a planner.'],
        '手帳[てちょう]を見[み]て、来週[らいしゅう]の（　　）を確認[かくにん]しました。',
        [
          ['予定[よてい]', '予定[よてい]'],
          ['親友[しんゆう]', '親友[しんゆう]'],
          ['誕生日[たんじょうび]', '誕生日[たんじょうび]'],
          ['答[こた]え', '答[こた]え'],
        ],
        0,
        [
          ['Tepat! Di buku agenda (手帳) kita mengecek 予定[よてい] (jadwal/rencana) minggu depan.', 'Correct! In a planner (手帳) you check next week’s 予定[よてい] (schedule).'],
          ['親友 berarti sahabat karib.', '親友 means close friend.'],
          ['誕生日 berarti ulang tahun.', '誕生日 means birthday.'],
          ['答え berarti jawaban.', '答え means answer.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V446',
    meaning: ['pesta', 'party'],
    usage: [
      'Serapan dari bahasa Inggris "party". Kata kerja pasangannya adalah 開[ひら]く (mengadakan pesta) atau する (パーティーをする), dan untuk hadir memakai 行く atau 参加する.',
      'Loanword from "party." Pairs with 開[ひら]く (to host/throw a party) or する (パーティーをする), and 行く / 参加する (to attend).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '誕生日[たんじょうび]パーティー', translation: ['pesta ulang tahun', 'birthday party'] },
        { ja: 'パーティーを開[ひら]く', translation: ['mengadakan pesta', 'to throw a party'] },
      ],
    },
    examples: [
      {
        context: ['Merayakan kelulusan', 'Celebrating graduation'],
        ja: '週末[しゅうまつ]にクラスのみんなで卒業[そつぎょう]パーティーを開[ひら]きます。',
        translation: ['Akhir pekan ini sekelas akan mengadakan pesta kelulusan bersama.', 'This weekend our whole class is throwing a graduation party.'],
      },
      {
        context: ['Menerima undangan', 'Getting invited'],
        ja: '山田[やまだ]さんからホームパーティーに招待[しょうたい]されました。',
        translation: ['Saya diundang oleh Yamada-san ke pesta rumah.', 'I was invited to a house party by Yamada-san.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk パーティー.', 'Choose the right meaning for パーティー.'],
        'パーティー',
        [
          ['pesta', 'party'],
          ['hadiah', 'present'],
          ['pesan', 'message'],
          ['email', 'email'],
        ],
        0,
        [
          ['Benar! パーティー berarti pesta.', 'Correct! パーティー means party.'],
          ['Hadiah adalah プレゼント.', 'Present is プレゼント.'],
          ['Pesan adalah メッセージ.', 'Message is メッセージ.'],
          ['Email adalah メール.', 'Email is メール.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berkumpul merayakan Natal berikut.', 'Complete this sentence about hosting a Christmas gathering.'],
        '友達[ともだち]を十人[じゅうにん]呼[よ]んで、家[いえ]でクリスマス（　　）をしました。',
        [
          ['パーティー', 'パーティー'],
          ['メール', 'メール'],
          ['質問[しつもん]', '質問[しつもん]'],
          ['相談[そうだん]', '相談[そうだん]'],
        ],
        0,
        [
          ['Tepat! クリスマスパーティーをする berarti mengadakan pesta Natal.', 'Correct! クリスマスパーティーをする means to have a Christmas party.'],
          ['メール berarti email.', 'メール means email.'],
          ['質問 berarti pertanyaan.', '質問 means question.'],
          ['相談 berarti konsultasi.', '相談 means consultation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V447',
    meaning: ['hari ulang tahun', 'birthday'],
    usage: [
      'Gabungan 誕生 ("kelahiran") + 日 ("hari"). Sering ditambah awalan sopan お menjadi お誕生日, terutama dalam ucapan selamat: お誕生日おめでとうございます!',
      'Combines 誕生 ("birth") + 日 ("day"). Often takes polite お in greetings: お誕生日おめでとうございます (Happy Birthday!).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'お誕生日[たんじょうび]おめでとう', translation: ['selamat ulang tahun!', 'happy birthday!'] },
        { ja: '誕生日[たんじょうび]プレゼント', translation: ['kado ulang tahun', 'birthday present'] },
      ],
      kanjiLinks: [
        { character: '生', meaning: ['lahir; hidup', 'birth; life'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Bertanya tanggal lahir', 'Asking someone’s birthday'],
        ja: 'リナさんの誕生日[たんじょうび]は何月[なんがつ]何日[なんにち]ですか。',
        translation: ['Ulang tahun Rina-san bulan apa dan tanggal berapa?', 'What month and day is your birthday, Rina?'],
      },
      {
        context: ['Merayakan bersama', 'Celebrating together'],
        ja: '友達[ともだち]の誕生日[たんじょうび]にみんなでケーキを食[た]べてお祝[いわ]いしました。',
        translation: ['Di hari ulang tahun teman, kami makan kue bersama untuk merayakannya.', 'We ate cake together to celebrate our friend’s birthday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 誕生日[たんじょうび].', 'Choose the right meaning for 誕生日[たんじょうび].'],
        '誕生日[たんじょうび]',
        [
          ['hari ulang tahun', 'birthday'],
          ['hari libur', 'holiday'],
          ['undangan pesta', 'party invitation'],
          ['sahabat dekat', 'close friend'],
        ],
        0,
        [
          ['Benar! 誕生日[たんじょうび] berarti hari ulang tahun.', 'Correct! 誕生日[たんじょうび] means birthday.'],
          ['Hari libur adalah 休日[きゅうじつ].', 'Holiday is 休日[きゅうじつ].'],
          ['Undangan adalah 招待[しょうたい].', 'Invitation is 招待[しょうたい].'],
          ['Sahabat dekat adalah 親友[しんゆう].', 'Close friend is 親友[しんゆう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ucapan selamat berikut.', 'Complete this birthday greeting.'],
        '鈴木[すずき]さん、お（　　）おめでとうございます！',
        [
          ['誕生日[たんじょうび]', '誕生日[たんじょうび]'],
          ['約束[やくそく]', '約束[やくそく]'],
          ['返事[へんじ]', '返事[へんじ]'],
          ['質問[しつもん]', '質問[しつもん]'],
        ],
        0,
        [
          ['Tepat! お誕生日おめでとうございます adalah ucapan standar "Selamat ulang tahun!".', 'Correct! お誕生日おめでとうございます is the standard "Happy Birthday!" greeting.'],
          ['約束 berarti janji.', '約束 means promise.'],
          ['返事 berarti balasan.', '返事 means reply.'],
          ['質問 berarti pertanyaan.', '質問 means question.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V448',
    meaning: ['hadiah; kado', 'present; gift'],
    usage: [
      'Serapan dari bahasa Inggris "present". Kata kerja pasangannya: プレゼントをあげる (memberi hadiah), プレゼントをもらう (menerima hadiah), プレゼントを渡す (menyerahkan hadiah).',
      'Loanword from "present." Common verbs: プレゼントをあげる (to give a gift), プレゼントをもらう (to receive a gift), プレゼントを渡す (to hand over a gift).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'プレゼントを選[えら]ぶ', translation: ['memilih kado', 'to pick out a gift'] },
        { ja: 'プレゼントをもらう', translation: ['menerima hadiah', 'to receive a present'] },
      ],
    },
    examples: [
      {
        context: ['Mencari kado', 'Gift shopping'],
        ja: '親友[しんゆう]へのプレゼントにきれいなマグカップを買[か]いました。',
        translation: ['Saya membeli mug yang cantik sebagai hadiah untuk sahabat saya.', 'I bought a pretty mug as a present for my best friend.'],
      },
      {
        context: ['Berterima kasih', 'Saying thanks'],
        ja: '素敵[すてき]なプレゼントを本当[ほんとう]にありがとうございます！',
        translation: ['Terima kasih banyak atas hadiah yang indah ini!', 'Thank you so much for the lovely present!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk プレゼント.', 'Choose the right meaning for プレゼント.'],
        'プレゼント',
        [
          ['hadiah; kado', 'present; gift'],
          ['pesta', 'party'],
          ['pesan', 'message'],
          ['telepon', 'telephone'],
        ],
        0,
        [
          ['Benar! プレゼント berarti hadiah atau kado.', 'Correct! プレゼント means present or gift.'],
          ['Pesta adalah パーティー.', 'Party is パーティー.'],
          ['Pesan adalah メッセージ.', 'Message is メッセージ.'],
          ['Telepon adalah 電話[でんわ].', 'Telephone is 電話[でんわ].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membuka bungkusan di pesta ulang tahun berikut.', 'Complete this sentence about opening a birthday gift.'],
        '友達[ともだち]からもらった（　　）を開[あ]けたら、欲[ほ]しかった本[ほん]が入[はい]っていました。',
        [
          ['プレゼント', 'プレゼント'],
          ['電話[でんわ]', '電話[でんわ]'],
          ['相談[そうだん]', '相談[そうだん]'],
          ['予定[よてい]', '予定[よてい]'],
        ],
        0,
        [
          ['Tepat! Benda dari teman yang dibuka lalu berisi buku adalah プレゼント (kado).', 'Correct! What you unwrap from a friend to find a book inside is a プレゼント (gift).'],
          ['電話 berarti telepon.', '電話 means telephone.'],
          ['相談 berarti konsultasi.', '相談 means consultation.'],
          ['予定 berarti rencana.', '予定 means schedule.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V449',
    meaning: ['undangan; mengundang (secara resmi)', 'invitation'],
    usage: [
      'Menyatakan mengundang tamu ke acara seperti pernikahan, pesta rumah, atau jamuan makan (パーティーに招待する). Lebih resmi dan bernuansa menjamu dibanding 誘う ("mengajak main santai").',
      'Refers to formally inviting guests to a wedding, dinner, or party (パーティーに招待する). More formal and host-like than 誘う ("to ask someone out / invite casually").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '結婚式[けっこんしき]に招待[しょうたい]する', translation: ['mengundang ke pesta pernikahan', 'to invite to a wedding'] },
        { ja: '招待[しょうたい]状[じょう]', translation: ['kartu/surat undangan', 'invitation card'] },
      ],
    },
    examples: [
      {
        context: ['Mengundang ke rumah', 'Inviting to one’s home'],
        ja: '新[あたら]しい家[いえ]に引[ひ]っ越[こ]したので、週末[しゅうまつ]に仲間[なかま]を招待[しょうたい]しました。',
        translation: ['Karena baru pindah rumah, saya mengundang kawan-kawan pada akhir pekan.', 'Since I moved into a new house, I invited my friends over for the weekend.'],
      },
      {
        context: ['Menerima kartu undangan', 'Receiving an invitation'],
        ja: '親友[しんゆう]から結婚式[けっこんしき]の招待[しょうたい]状[じょう]が届[とど]いてとても嬉[うれ]しいです。',
        translation: ['Saya sangat senang menerima kartu undangan pernikahan dari sahabat dekat saya.', 'I am so happy to receive a wedding invitation from my best friend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 招待[しょうたい].', 'Choose the right meaning for 招待[しょうたい].'],
        '招待[しょうたい]',
        [
          ['undangan; mengundang', 'invitation'],
          ['konsultasi', 'consultation'],
          ['balasan', 'reply'],
          ['perayaan', 'celebration'],
        ],
        0,
        [
          ['Benar! 招待[しょうたい] berarti undangan (atau 招待する = mengundang).', 'Correct! 招待[しょうたい] means invitation.'],
          ['Konsultasi adalah 相談[そうだん].', 'Consultation is 相談[そうだん].'],
          ['Balasan adalah 返事[へんじ].', 'Reply is 返事[へんじ].'],
          ['Perayaan adalah お祝[いわ]い.', 'Celebration is お祝[いわ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengundang guru ke pesta perpisahan berikut.', 'Complete this sentence about inviting a teacher to a farewell party.'],
        'お世話[せわ]になった先生[せんせい]もお別[わか]れパーティーに（　　）しました。',
        [
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['返事[へんじ]', '返事[へんじ]'],
          ['質問[しつもん]', '質問[しつもん]'],
          ['予定[よてい]', '予定[よてい]'],
        ],
        0,
        [
          ['Tepat! Mengundang guru secara hormat ke pesta memakai 招待[しょうたい]しました.', 'Correct! Formally inviting a teacher to a party uses 招待[しょうたい]しました.'],
          ['返事 berarti membalas.', '返事 means reply.'],
          ['質問 berarti bertanya.', '質問 means question.'],
          ['予定 berarti merencanakan.', '予定 means plan.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V450',
    meaning: ['perayaan; hadiah ucapan selamat', 'celebration; congratulatory gift'],
    usage: [
      'Menyatakan perayaan momen bahagia (ulang tahun, kelulusan, pernikahan) sekaligus kado atau amplop ucapan selamat (お祝いをする = merayakan, 結婚のお祝い = hadiah pernikahan).',
      'Means both celebrating a happy milestone (graduation, birthday, wedding) and a congratulatory gift (お祝いをする = to celebrate).',
    ],
    guide: {
      pos: 'noun',
      register: 'polite',
      collocations: [
        { ja: 'お祝[いわ]いをする', translation: ['merayakan', 'to celebrate'] },
        { ja: '合格[ごうかく]のお祝[いわ]い', translation: ['perayaan/hadiah kelulusan ujian', 'celebration for passing an exam'] },
      ],
    },
    examples: [
      {
        context: ['Merayakan kelulusan JLPT', 'Celebrating passing an exam'],
        ja: 'テストに合格[ごうかく]したので、友達[ともだち]とおいしい店[みせ]でお祝[いわ]いをしました。',
        translation: ['Karena lulus ujian, saya merayakannya bersama teman di restoran yang enak.', 'Because I passed the test, I celebrated with friends at a nice restaurant.'],
      },
      {
        context: ['Memberi kado pernikahan', 'Giving a wedding gift'],
        ja: '姉[あね]の結婚[けっこん]のお祝[いわ]いにきれいな食器[しょっき]を贈[おく]りました。',
        translation: ['Saya mengirimkan peralatan makan yang indah sebagai hadiah pernikahan kakak.', 'I gave a lovely set of tableware as a wedding gift for my sister.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk お祝[いわ]い.', 'Choose the right meaning for お祝[いわ]い.'],
        'お祝[いわ]い',
        [
          ['perayaan; hadiah selamat', 'celebration; congratulatory gift'],
          ['undangan', 'invitation'],
          ['konsultasi', 'consultation'],
          ['percakapan', 'conversation'],
        ],
        0,
        [
          ['Benar! お祝[いわ]い berarti perayaan atau hadiah ucapan selamat.', 'Correct! お祝[いわ]い means celebration or congratulatory gift.'],
          ['Undangan adalah 招待[しょうたい].', 'Invitation is 招待[しょうたい].'],
          ['Konsultasi adalah 相談[そうだん].', 'Consultation is 相談[そうだん].'],
          ['Percakapan/cerita adalah 話[はなし].', 'Talk/story is 話[はなし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang merayakan pekerjaan baru teman berikut.', 'Complete this sentence about celebrating a friend’s new job.'],
        '就職[しゅうしょく]が決[き]まった友達[ともだち]のために、みんなで（　　）の食事会[しょくじかい]を開[ひら]きました。',
        [
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['返事[へんじ]', '返事[へんじ]'],
          ['質問[しつもん]', '質問[しつもん]'],
          ['答[こた]え', '答[こた]え'],
        ],
        0,
        [
          ['Tepat! お祝いの食事会 berarti jamuan makan perayaan.', 'Correct! お祝いの食事会 means a celebratory dinner.'],
          ['返事 berarti balasan.', '返事 means reply.'],
          ['質問 berarti pertanyaan.', '質問 means question.'],
          ['答え berarti jawaban.', '答え means answer.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V451',
    meaning: ['telepon; panggilan telepon', 'telephone; phone call'],
    usage: [
      'Menyebut pesawat telepon maupun panggilan telepon. Kata kerja pasangannya: 電話をかける (menelepon), 電話をする (bertelepon), 電話に出る (mengangkat telepon).',
      'Refers to a phone or phone call. Key verbs: 電話をかける (to place a call), 電話をする (to call), 電話に出る (to answer the phone).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '電話[でんわ]をかける', translation: ['menelepon', 'to make a phone call'] },
        { ja: '電話[でんわ]に出[で]る', translation: ['mengangkat telepon', 'to answer the phone'] },
      ],
      kanjiLinks: [
        { character: '電', meaning: ['listrik', 'electricity'] },
        { character: '話', meaning: ['bicara', 'speak; talk'] },
      ],
    },
    examples: [
      {
        context: ['Mengabari keluarga', 'Calling family'],
        ja: '毎週[まいしゅう]日曜日[にちようび]の夜[よる]、実家[じっか]の母[はは]に電話[でんわ]をかけます。',
        translation: ['Setiap Minggu malam saya menelepon ibu di kampung halaman.', 'Every Sunday night I call my mother back home.'],
      },
      {
        context: ['Tiba di stasiun', 'Arriving at the station'],
        ja: '駅[えき]に着[つ]いたら、すぐ電話[でんわ]してくださいね。',
        translation: ['Kalau sudah sampai stasiun, langsung telepon saya ya.', 'Please call me as soon as you arrive at the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 電話[でんわ].', 'Choose the right meaning for 電話[でんわ].'],
        '電話[でんわ]',
        [
          ['telepon; panggilan telepon', 'telephone; phone call'],
          ['kereta listrik', 'train'],
          ['email', 'email'],
          ['cerita', 'story'],
        ],
        0,
        [
          ['Benar! 電 (listrik) + 話 (bicara) = telepon.', 'Correct! 電 (electric) + 話 (talk) = telephone.'],
          ['Kereta listrik adalah 電車[でんしゃ].', 'Train is 電車[でんしゃ].'],
          ['Email adalah メール.', 'Email is メール.'],
          ['Cerita saja adalah 話[はなし].', 'Story alone is 話[はなし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menelepon restoran untuk reservasi berikut.', 'Complete this sentence about calling a restaurant to book.'],
        '急[いそ]ぎだったので、メールではなく（　　）をかけて確認[かくにん]しました。',
        [
          ['電話[でんわ]', '電話[でんわ]'],
          ['約束[やくそく]', '約束[やくそく]'],
          ['プレゼント', 'プレゼント'],
          ['誕生日[たんじょうび]', '誕生日[たんじょうび]'],
        ],
        0,
        [
          ['Tepat! 電話をかける berarti melakukan panggilan telepon.', 'Correct! 電話をかける means to make a phone call.'],
          ['約束 tidak berpasangan dengan かける.', '約束 does not pair with かける.'],
          ['プレゼント berarti hadiah.', 'プレゼント means gift.'],
          ['誕生日 berarti ulang tahun.', '誕生日 means birthday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V452',
    meaning: ['email; surat elektronik', 'email'],
    usage: [
      'Serapan dari "e-mail". Kata kerja pasangannya adalah 送る (メールを送る = mengirim email) dan 見る/確認する (mengecek email).',
      'Loanword from "email." Pairs with 送る (メールを送る = to send an email) and 確認する (to check email).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'メールを送[おく]る', translation: ['mengirim email', 'to send an email'] },
        { ja: 'メールの返事[へんじ]', translation: ['balasan email', 'email reply'] },
      ],
    },
    examples: [
      {
        context: ['Menghubungi dosen', 'Contacting a teacher'],
        ja: '休[やす]むことを先生[せんせい]にメールで伝[つた]えました。',
        translation: ['Saya memberi tahu guru lewat email bahwa saya akan absen.', 'I let the teacher know by email that I would be absent.'],
      },
      {
        context: ['Mengecek kotak masuk', 'Checking the inbox'],
        ja: 'ホテルから予約[よやく]確認[かくにん]のメールが届[とど]きました。',
        translation: ['Email konfirmasi reservasi dari hotel sudah masuk.', 'A reservation confirmation email arrived from the hotel.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk メール.', 'Choose the right meaning for メール.'],
        'メール',
        [
          ['email', 'email'],
          ['pesan obrolan', 'chat message'],
          ['pesta', 'party'],
          ['kado', 'gift'],
        ],
        0,
        [
          ['Benar! メール berarti email.', 'Correct! メール means email.'],
          ['Pesan adalah メッセージ.', 'Message is メッセージ.'],
          ['Pesta adalah パーティー.', 'Party is パーティー.'],
          ['Kado adalah プレゼント.', 'Gift is プレゼント.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengirim lampiran foto berikut.', 'Complete this sentence about sending photos electronically.'],
        '昨日[きのう]撮[と]った写真[しゃしん]を（　　）で送[おく]りますね。',
        [
          ['メール', 'メール'],
          ['パーティー', 'パーティー'],
          ['仲間[なかま]', '仲間[なかま]'],
          ['誕生日[たんじょうび]', '誕生日[たんじょうび]'],
        ],
        0,
        [
          ['Tepat! メールで送る berarti mengirim melalui email.', 'Correct! メールで送る means to send by email.'],
          ['パーティー berarti pesta.', 'パーティー means party.'],
          ['仲間 berarti rekan.', '仲間 means companion.'],
          ['誕生日 berarti ulang tahun.', '誕生日 means birthday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V453',
    meaning: ['pesan', 'message'],
    usage: [
      'Serapan dari bahasa Inggris "message", mencakup pesan chat di aplikasi ponsel, pesan suara, hingga kartu ucapan tertulis (お祝いメッセージ).',
      'Loanword from "message," covering chat texts, voice messages, and written greeting notes (お祝いメッセージ).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'メッセージを送[おく]る', translation: ['mengirim pesan', 'to send a message'] },
        { ja: 'メッセージカード', translation: ['kartu ucapan pesan', 'message card'] },
      ],
    },
    examples: [
      {
        context: ['Mengirim ucapan', 'Sending a greeting'],
        ja: '朝[あさ]起[お]きたら、友達[ともだち]からお誕生日[たんじょうび]のメッセージが届[とど]いていました。',
        translation: ['Saat bangun pagi, sudah masuk pesan ucapan ulang tahun dari teman.', 'When I woke up in the morning, a birthday message from my friend had arrived.'],
      },
      {
        context: ['Mengabari akan terlambat', 'Texting about a delay'],
        ja: '電車[でんしゃ]が遅[おく]れているので、先[さき]にメッセージを送[おく]っておきます。',
        translation: ['Karena kereta terlambat, saya kirim pesan dulu sebelumnya.', 'The train is delayed, so I will send a message ahead of time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk メッセージ.', 'Choose the right meaning for メッセージ.'],
        'メッセージ',
        [
          ['pesan', 'message'],
          ['hadiah', 'present'],
          ['pesta', 'party'],
          ['rencana', 'schedule'],
        ],
        0,
        [
          ['Benar! メッセージ berarti pesan.', 'Correct! メッセージ means message.'],
          ['Hadiah adalah プレゼント.', 'Present is プレゼント.'],
          ['Pesta adalah パーティー.', 'Party is パーティー.'],
          ['Rencana adalah 予定[よてい].', 'Schedule is 予定[よてい].'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menulis kartu ucapan pada kado berikut.', 'Complete this sentence about attaching a card to a gift.'],
        'プレゼントの箱[はこ]に、感謝[かんしゃ]の（　　）を書[か]いたカードを添[そ]えました。',
        [
          ['メッセージ', 'メッセージ'],
          ['電話[でんわ]', '電話[でんわ]'],
          ['パーティー', 'パーティー'],
          ['親友[しんゆう]', '親友[しんゆう]'],
        ],
        0,
        [
          ['Tepat! 感謝のメッセージ berarti pesan ucapan terima kasih.', 'Correct! 感謝のメッセージ means a message of gratitude.'],
          ['電話 berarti telepon.', '電話 means telephone.'],
          ['パーティー berarti pesta.', 'パーティー means party.'],
          ['親友 berarti sahabat dekat.', '親友 means close friend.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V454',
    meaning: ['balasan; sahutan', 'reply; response; answer'],
    usage: [
      'Menyatakan balasan atas email, pesan, undangan, atau sahutan ketika nama dipanggil (返事をする = membalas / menyahut). Bedakan dengan 答え (jawaban soal/pertanyaan).',
      'Refers to a reply to an email, message, invitation, or responding when called (返事をする = to reply). Distinct from 答え (answer to a quiz/question).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '返事[へんじ]をする', translation: ['membalas / menyahut', 'to reply / respond'] },
        { ja: '返事[へんじ]を待[ま]つ', translation: ['menunggu balasan', 'to wait for a reply'] },
      ],
      nuance: [
        {
          compareTerm: '答え',
          compareReading: 'こたえ',
          diff: [
            '返事 = respons atau balasan terhadap panggilan, pesan, atau undangan; 答え = jawaban atas suatu pertanyaan, masalah, atau soal ujian.',
            '返事 = reply to a message, call, or invitation; 答え = answer to a question or test problem.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Meminta maaf balas telat', 'Apologizing for a late reply'],
        ja: '忙[いそが]しくてメールの返事[へんじ]が遅[おく]れてすみませんでした。',
        translation: ['Maaf balasan email saya terlambat karena sedang sibuk.', 'Sorry for the late reply to your email—I have been busy.'],
      },
      {
        context: ['Menunggu konfirmasi', 'Waiting for RSVP'],
        ja: '招待[しょうたい]した友達[ともだち]からすぐ「行[い]きます！」と返事[へんじ]が来[き]ました。',
        translation: ['Dari teman yang saya undang langsung datang balasan "Saya datang!".', 'The friend I invited replied right away saying, "I will be there!"'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 返事[へんじ].', 'Choose the right meaning for 返事[へんじ].'],
        '返事[へんじ]',
        [
          ['balasan; sahutan', 'reply; response'],
          ['pertanyaan', 'question'],
          ['undangan', 'invitation'],
          ['cerita', 'story'],
        ],
        0,
        [
          ['Benar! 返事[へんじ] berarti balasan pesan atau sahutan.', 'Correct! 返事[へんじ] means reply or response.'],
          ['Pertanyaan adalah 質問[しつもん].', 'Question is 質問[しつもん].'],
          ['Undangan adalah 招待[しょうたい].', 'Invitation is 招待[しょうたい].'],
          ['Cerita adalah 話[はなし].', 'Story is 話[はなし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang belum mendapat balasan pesan berikut.', 'Complete this sentence about waiting for a message reply.'],
        '昨日[きのう]メッセージを送[おく]りましたが、まだ（　　）が来[き]ていません。',
        [
          ['返事[へんじ]', '返事[へんじ]'],
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['誕生日[たんじょうび]', '誕生日[たんじょうび]'],
          ['仲間[なかま]', '仲間[なかま]'],
        ],
        0,
        [
          ['Tepat! まだ返事が来ていません berarti "balasannya belum datang".', 'Correct! まだ返事が来ていません means "no reply has come yet."'],
          ['お祝い berarti perayaan.', 'お祝い means celebration.'],
          ['誕生日 berarti ulang tahun.', '誕生日 means birthday.'],
          ['仲間 berarti rekan.', '仲間 means companion.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V455',
    meaning: ['cerita; pembicaraan; obrolan', 'story; talk; conversation'],
    usage: [
      'Bentuk kata benda dari 話す (berbicara). Sangat sering dipakai dalam frasa 話を聞く (mendengarkan cerita/penjelasan), 話をする (mengobrol), dan 面白い話 (cerita menarik).',
      'Noun form of 話す (to speak). Very common in 話を聞く (to listen to a story/talk), 話をする (to chat), and 面白い話 (an interesting story).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '話[はなし]を聞[き]く', translation: ['mendengarkan cerita/ucapan', 'to listen to a story / talk'] },
        { ja: '大切[たいせつ]な話[はなし]', translation: ['pembicaraan penting', 'an important talk'] },
      ],
      kanjiLinks: [{ character: '話', meaning: ['bicara; cerita', 'talk; story'] }],
    },
    examples: [
      {
        context: ['Ngobrol di kafe', 'Chatting at a café'],
        ja: '久[ひさ]しぶりに友達[ともだち]と会[あ]って、旅行[りょこう]の楽[たの]しい話[はなし]を聞[き]きました。',
        translation: ['Setelah sekian lama bertemu teman, saya mendengarkan cerita serunya soal liburan.', 'I met my friend after a long time and heard fun stories about their trip.'],
      },
      {
        context: ['Meminta waktu bicara', 'Asking for a moment to talk'],
        ja: 'ちょっと大切[たいせつ]な話[はなし]があるんですが、今[いま]いいですか。',
        translation: ['Ada hal penting yang ingin saya bicarakan sebentar, apakah sekarang bisa?', 'I have something important to talk about—is now a good time?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 話[はなし].', 'Choose the right meaning for 話[はなし].'],
        '話[はなし]',
        [
          ['cerita; pembicaraan', 'story; talk'],
          ['telepon', 'telephone'],
          ['janji', 'promise'],
          ['jawaban', 'answer'],
        ],
        0,
        [
          ['Benar! 話[はなし] berarti cerita atau pembicaraan.', 'Correct! 話[はなし] means story or talk.'],
          ['Telepon adalah 電話[でんわ].', 'Telephone is 電話[でんわ].'],
          ['Janji adalah 約束[やくそく].', 'Promise is 約束[やくそく].'],
          ['Jawaban adalah 答[こた]え.', 'Answer is 答[こた]え.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mendengarkan penjelasan guru berikut.', 'Complete this sentence about listening attentively to a teacher.'],
        '先生[せんせい]の（　　）をよく聞[き]いてから問題[もんだい]を解[と]いてください。',
        [
          ['話[はなし]', '話[はなし]'],
          ['プレゼント', 'プレゼント'],
          ['パーティー', 'パーティー'],
          ['メール', 'メール'],
        ],
        0,
        [
          ['Tepat! 先生の話をよく聞く berarti mendengarkan penjelasan/ucapan guru baik-baik.', 'Correct! 先生の話をよく聞く means to listen carefully to what the teacher says.'],
          ['プレゼント berarti hadiah.', 'プレゼント means gift.'],
          ['パーティー berarti pesta.', 'パーティー means party.'],
          ['メール berarti email.', 'メール means email.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V456',
    meaning: ['konsultasi; curhat; berdiskusi minta saran', 'consultation; asking for advice'],
    usage: [
      'Menyatakan membicarakan masalah atau keputusan penting dengan orang lain untuk meminta pendapat (orang に + 相談する).',
      'Means discussing a problem or important choice with someone to get their advice (person に + 相談する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '友達[ともだち]に相談[そうだん]する', translation: ['berkonsultasi / curhat pada teman', 'to consult a friend'] },
        { ja: 'ちょっと相談[そうだん]がある', translation: ['ada hal yang ingin saya konsultasikan', 'I have something to ask your advice on'] },
      ],
    },
    examples: [
      {
        context: ['Meminta saran teman', 'Seeking a friend’s advice'],
        ja: '進路[しんろ]のことで少[すこ]し迷[まよ]っているので、先輩[せんぱい]に相談[そうだん]しました。',
        translation: ['Karena agak bimbang soal rencana masa depan, saya berkonsultasi pada senior.', 'I was unsure about my career path, so I consulted my senior.'],
      },
      {
        context: ['Menawarkan telinga', 'Offering support'],
        ja: '困[こま]ったことがあったら、いつでも私[わたし]に相談[そうだん]してくださいね。',
        translation: ['Kalau ada kesulitan, kapan saja silakan ceritakan dan konsultasikan ke saya ya.', 'If you ever run into trouble, please talk it over with me anytime.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 相談[そうだん].', 'Choose the right meaning for 相談[そうだん].'],
        '相談[そうだん]',
        [
          ['konsultasi; minta saran', 'consultation; asking for advice'],
          ['undangan', 'invitation'],
          ['perayaan', 'celebration'],
          ['balasan', 'reply'],
        ],
        0,
        [
          ['Benar! 相談[そうだん] berarti konsultasi atau meminta saran.', 'Correct! 相談[そうだん] means consultation or seeking advice.'],
          ['Undangan adalah 招待[しょうたい].', 'Invitation is 招待[しょうたい].'],
          ['Perayaan adalah お祝[いわ]い.', 'Celebration is お祝[いわ]い.'],
          ['Balasan adalah 返事[へんじ].', 'Reply is 返事[へんじ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat bingung memilih hadiah berikut.', 'Complete this sentence about asking advice on choosing a gift.'],
        '何[なに]を買[か]えばいいか分[わ]からないので、妹[いもうと]に（　　）してみます。',
        [
          ['相談[そうだん]', '相談[そうだん]'],
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['約束[やくそく]', '約束[やくそく]'],
          ['返事[へんじ]', '返事[へんじ]'],
        ],
        0,
        [
          ['Tepat! 妹に相談してみる berarti mencoba meminta saran kepada adik perempuan.', 'Correct! 妹に相談してみる means to try asking one’s sister for advice.'],
          ['招待 berarti mengundang.', '招待 means invite.'],
          ['約束 berarti berjanji.', '約束 means promise.'],
          ['返事 berarti membalas.', '返事 means reply.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V457',
    meaning: ['bersama-sama', 'together'],
    usage: [
      'Kata keterangan yang menyatakan melakukan kegiatan bersama orang lain (orang と + 一緒に + kata kerja). Lawan katanya adalah 別々に (terpisah / sendiri-sendiri).',
      'Adverb meaning to do something together with someone (person と + 一緒に + verb). Its antonym is 別々に (separately).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '一緒[いっしょ]に行[い]く', translation: ['pergi bersama', 'to go together'] },
        { ja: '一緒[いっしょ]に食[た]べる', translation: ['makan bersama', 'to eat together'] },
      ],
      kanjiLinks: [{ character: '一', meaning: ['satu', 'one'] }],
    },
    examples: [
      {
        context: ['Mengajak makan siang', 'Inviting to lunch'],
        ja: 'よかったら、今日[きょう]の昼[ひる]ごはんを一緒[いっしょ]に食[た]べませんか。',
        translation: ['Kalau berkenan, mau makan siang bersama hari ini?', 'If you like, would you care to have lunch together today?'],
      },
      {
        context: ['Belajar kelompok', 'Study session'],
        ja: '試験[しけん]の前[まえ]に図書館[としょかん]で友達[ともだち]と一緒[いっしょ]に勉強[べんきょう]しました。',
        translation: ['Sebelum ujian saya belajar bersama teman di perpustakaan.', 'Before the exam I studied together with friends at the library.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 一緒[いっしょ]に.', 'Choose the right meaning for 一緒[いっしょ]に.'],
        '一緒[いっしょ]に',
        [
          ['bersama-sama', 'together'],
          ['terpisah; masing-masing', 'separately'],
          ['lalu; kemudian', 'and then'],
          ['oleh karena itu', 'therefore'],
        ],
        0,
        [
          ['Benar! 一緒[いっしょ]に berarti bersama-sama.', 'Correct! 一緒[いっしょ]に means together.'],
          ['Terpisah/masing-masing adalah 別々[べつべつ]に.', 'Separately is 別々[べつべつ]に.'],
          ['Lalu/kemudian adalah それから.', 'And then is それから.'],
          ['Oleh karena itu adalah だから.', 'Therefore is だから.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat ajakan pulang bareng berikut.', 'Complete this sentence inviting a friend to head home together.'],
        '方向[ほうこう]が同[おな]じですから、駅[えき]まで（　　）帰[かえ]りましょう。',
        [
          ['一緒[いっしょ]に', '一緒[いっしょ]に'],
          ['別々[べつべつ]に', '別々[べつべつ]に'],
          ['でも', 'でも'],
          ['だから', 'だから'],
        ],
        0,
        [
          ['Tepat! Karena arahnya sama, mari pulang 一緒[いっしょ]に (bersama-sama) sampai stasiun.', 'Correct! Since you are going the same way, walk home 一緒[いっしょ]に (together).'],
          ['別々に berarti terpisah, berlawanan dengan konteks arah sama.', '別々に means separately, contradicting the context.'],
          ['でも adalah kata hubung ("tetapi").', 'でも is a conjunction ("but").'],
          ['だから adalah kata hubung ("jadi").', 'だから is a conjunction ("so").'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V458',
    meaning: ['secara terpisah; masing-masing', 'separately; individually'],
    usage: [
      'Lawan kata dari 一緒に. Sangat berguna dalam kehidupan sehari-hari di Jepang, terutama di kasir restoran saat meminta bayar sendiri-sendiri: 別々にお願いします!',
      'Antonym of 一緒に. Especially useful at Japanese restaurant registers when splitting the bill: 別々にお願いします (separately, please!).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '別々[べつべつ]に払[はら]う', translation: ['membayar sendiri-sendiri (pisah bon)', 'to pay separately'] },
        { ja: '別々[べつべつ]に住[す]む', translation: ['tinggal terpisah', 'to live separately'] },
      ],
      kanjiLinks: [{ character: '別', meaning: ['terpisah; beda', 'separate; different'] }],
    },
    examples: [
      {
        context: ['Di kasir restoran', 'At a restaurant register'],
        ja: 'すみません、お会計[かいけい]は別々[べつべつ]にお願[ねが]いできますか。',
        translation: ['Permisi, bisakah tagihannya dibayar terpisah masing-masing?', 'Excuse me, could we pay for the check separately?'],
      },
      {
        context: ['Membeli oleh-oleh', 'Wrapping gifts'],
        ja: 'プレゼント用[よう]なので、この二[ふた]つは別々[べつべつ]の袋[ふくろ]に入[い]れてください。',
        translation: ['Karena untuk kado, tolong masukkan keduanya ke kantong terpisah.', 'These are gifts, so please put the two items in separate bags.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 別々[べつべつ]に.', 'Choose the right meaning for 別々[べつべつ]に.'],
        '別々[べつべつ]に',
        [
          ['secara terpisah; masing-masing', 'separately; individually'],
          ['bersama-sama', 'together'],
          ['dan juga', 'and then'],
          ['tetapi', 'however'],
        ],
        0,
        [
          ['Benar! 別々[べつべつ]に berarti secara terpisah atau masing-masing.', 'Correct! 別々[べつべつ]に means separately.'],
          ['Bersama-sama adalah 一緒[いっしょ]に.', 'Together is 一緒[いっしょ]に.'],
          ['Dan juga adalah そして.', 'And is そして.'],
          ['Tetapi adalah でも.', 'However is でも.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan di kasir kafe berikut.', 'Complete this request at a café checkout.'],
        '「ご一緒[いっしょ]でよろしいですか」「いえ、（　　）お願[ねが]いします。」',
        [
          ['別々[べつべつ]に', '別々[べつべつ]に'],
          ['一緒[いっしょ]に', '一緒[いっしょ]に'],
          ['それから', 'それから'],
          ['だから', 'だから'],
        ],
        0,
        [
          ['Tepat! Menolak tagihan digabung ("いえ") → meminta bayar 別々[べつべつ]に (terpisah).', 'Correct! Declining a combined bill ("いえ") leads to 別々[べつべつ]に (separately).'],
          ['一緒に berarti digabung/bersama, bertentangan dengan いえ.', '一緒に means together, contradicting いえ.'],
          ['それから berarti lalu.', 'それから means and then.'],
          ['だから berarti oleh karena itu.', 'だから means therefore.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V459',
    meaning: ['menunggu', 'to wait'],
    usage: [
      'Kata kerja transitif (orang/bus を + 待つ) maupun intransitif (ここで待つ). Sangat sering muncul dalam frasa ちょっと待ってください ("tolong tunggu sebentar") dan bentuk keadaan 待っています ("sedang menunggu").',
      'Used transitively (友達を待つ) or intransitively (ここで待つ). Essential phrases: ちょっと待ってください ("just a moment") and 待っています ("I am waiting").',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: 'ちょっと待[ま]ってください', translation: ['tolong tunggu sebentar', 'please wait a moment'] },
        { ja: '駅[えき]で友達[ともだち]を待[ま]つ', translation: ['menunggu teman di stasiun', 'to wait for a friend at the station'] },
      ],
      kanjiLinks: [{ character: '待', meaning: ['menunggu', 'wait'] }],
    },
    examples: [
      {
        context: ['Janjian di stasiun', 'Meeting at a station'],
        ja: '改札[かいさつ]を出[で]たところのベンチで待[ま]っていますね。',
        translation: ['Saya tunggu di bangku tepat setelah keluar gerbang tiket ya.', 'I will be waiting on the bench just outside the ticket gate.'],
      },
      {
        context: ['Antre di restoran', 'Waiting in line'],
        ja: '人気[にんき]の店[みせ]だったので、席[せき]が空[あ]くまで三十分[さんじゅっぷん]待[ま]ちました。',
        translation: ['Karena restorannya populer, saya menunggu 30 menit sampai meja kosong.', 'It was a popular shop, so I waited 30 minutes for a seat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 待[ま]つ.', 'Choose the right meaning for 待[ま]つ.'],
        '待[ま]つ',
        [
          ['menunggu', 'to wait'],
          ['memegang', 'to hold'],
          ['memanggil', 'to call'],
          ['mengajak', 'to invite'],
        ],
        0,
        [
          ['Benar! 待[ま]つ berarti menunggu.', 'Correct! 待[ま]つ means to wait.'],
          ['Memegang adalah 持[も]つ (perhatikan radikal tangan 扌 vs 彳).', 'To hold is 持[も]つ (watch radical 扌 vs 彳).'],
          ['Memanggil adalah 呼[よ]ぶ.', 'To call is 呼[よ]ぶ.'],
          ['Mengajak adalah 誘[さそ]う.', 'To invite is 誘[さそ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang tepat untuk kata kerja 待[ま]つ.', 'Choose the right te-form of 待[ま]つ.'],
        '靴[くつ]を履[は]くので、少[すこ]し（　　）ください。',
        [
          ['待[ま]って', '待[ま]って'],
          ['待[ま]いて', '待[ま]いて'],
          ['待[ま]んで', '待[ま]んで'],
          ['待[ま]ちて', '待[ま]ちて'],
        ],
        0,
        [
          ['Tepat! Kata kerja godan berakhiran つ berubah menjadi って → 待[ま]って.', 'Correct! Godan -tsu verbs take って → 待[ま]って.'],
          ['いて untuk akhiran く.', 'いて is for く endings.'],
          ['んで untuk akhiran む・ぶ・ぬ.', 'んで is for む, ぶ, and ぬ endings.'],
          ['待ちて bukan bentuk-te yang benar.', '待ちて is not valid.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V460',
    meaning: ['memanggil; mengundang (ke pesta/rumah)', 'to call; to invite over'],
    usage: [
      'Memiliki tiga penggunaan utama: memanggil nama seseorang (名前を呼ぶ), memanggil taksi/pelayan (タクシーを呼ぶ), dan mengundang teman ke pesta/rumah (友達をパーティーに呼ぶ). Godan berakhiran ぶ → 呼んで.',
      'Three core uses: calling someone’s name (名前を呼ぶ), calling a taxi/server (タクシーを呼ぶ), and inviting friends over (友達を呼ぶ). Godan -bu verb → 呼んで.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '名前[なまえ]を呼[よ]ぶ', translation: ['memanggil nama', 'to call someone’s name'] },
        { ja: 'タクシーを呼[よ]ぶ', translation: ['memanggil taksi', 'to call a taxi'] },
      ],
    },
    examples: [
      {
        context: ['Di restoran', 'At a restaurant'],
        ja: '注文[ちゅうもん]が決[き]まったので、店員[てんいん]さんを呼[よ]びましょう。',
        translation: ['Karena pesanan sudah ditentukan, mari kita panggil pelayannya.', 'We have decided our order, so let us call the server.'],
      },
      {
        context: ['Memperkenalkan panggilan akrab', 'Sharing a nickname'],
        ja: '私[わたし]のことは「ケン」と気軽[きがる]に呼[よ]んでください。',
        translation: ['Silakan panggil saya "Ken" saja biar akrab.', 'Please feel free to call me "Ken."'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 呼[よ]ぶ.', 'Choose the right meaning for 呼[よ]ぶ.'],
        '呼[よ]ぶ',
        [
          ['memanggil; mengundang', 'to call; to invite'],
          ['membaca', 'to read'],
          ['menunggu', 'to wait'],
          ['menangis', 'to cry'],
        ],
        0,
        [
          ['Benar! 呼[よ]ぶ berarti memanggil atau mengundang.', 'Correct! 呼[よ]ぶ means to call or invite.'],
          ['Membaca adalah 読[よ]む (perhatikan ぶ vs む).', 'To read is 読[よ]む (watch ぶ vs む).'],
          ['Menunggu adalah 待[ま]つ.', 'To wait is 待[ま]つ.'],
          ['Menangis adalah 泣[な]く.', 'To cry is 泣[な]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang tepat untuk 呼[よ]ぶ.', 'Choose the right te-form of 呼[よ]ぶ.'],
        '雨[あめ]が強[つよ]いので、アプリでタクシーを（　　）帰[かえ]りましょう。',
        [
          ['呼[よ]んで', '呼[よ]んで'],
          ['呼[よ]って', '呼[よ]って'],
          ['呼[よ]いて', '呼[よ]いて'],
          ['呼[よ]びて', '呼[よ]びて'],
        ],
        0,
        [
          ['Tepat! Kata kerja godan berakhiran ぶ berubah menjadi んで → 呼[よ]んで.', 'Correct! Godan -bu verbs take んで → 呼[よ]んで.'],
          ['って dipakai untuk akhiran う・つ・る.', 'って is for う, つ, and る verbs.'],
          ['いて dipakai untuk akhiran く.', 'いて is for く verbs.'],
          ['呼びて tidak valid.', '呼びて is not valid.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V461',
    meaning: ['mengajak (pergi bersama)', 'to invite; to ask out'],
    usage: [
      'Menyatakan mengajak teman melakukan sesuatu bersama secara santai, seperti makan siang, nonton film, atau karaoke (友達を映画に誘う).',
      'Means to casually invite or ask someone to join an activity together, such as lunch, a movie, or karaoke (友達を映画に誘う).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '映画[えいが]に誘[さそ]う', translation: ['mengajak menonton film', 'to invite to a movie'] },
        { ja: 'ご飯[はん]に誘[さそ]う', translation: ['mengajak makan bersama', 'to ask out for a meal'] },
      ],
      nuance: [
        {
          compareTerm: '招待する',
          compareReading: 'しょうたいする',
          diff: [
            '誘う = mengajak secara santai (biasanya masing-masing bayar sendiri atau barengan); 招待する = mengundang resmi sebagai tuan rumah (umumnya tuan rumah yang menjamu).',
            '誘う = casually ask someone to join you; 招待する = formally invite as a host (often treating the guest).',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Mengajak teman baru', 'Inviting a new classmate'],
        ja: '新[あたら]しく入[はい]った留学生[りゅうがくせい]をランチに誘[さそ]いました。',
        translation: ['Saya mengajak mahasiswa asing yang baru masuk untuk makan siang bersama.', 'I invited the newly arrived exchange student out for lunch.'],
      },
      {
        context: ['Senang diajak', 'Glad to be invited'],
        ja: '週末[しゅうまつ]のハイキングに誘[さそ]ってくれてありがとう！',
        translation: ['Terima kasih sudah mengajak saya mendaki santai akhir pekan ini!', 'Thanks for inviting me to the weekend hike!'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 誘[さそ]う.', 'Choose the right meaning for 誘[さそ]う.'],
        '誘[さそ]う',
        [
          ['mengajak', 'to invite; to ask out'],
          ['membantu', 'to help'],
          ['mengirim', 'to send'],
          ['tertawa', 'to laugh'],
        ],
        0,
        [
          ['Benar! 誘[さそ]う berarti mengajak pergi atau berkegiatan bersama.', 'Correct! 誘[さそ]う means to invite or ask out.'],
          ['Membantu adalah 手伝[てつだ]う.', 'To help is 手伝[てつだ]う.'],
          ['Mengirim adalah 送[おく]る.', 'To send is 送[おく]る.'],
          ['Tertawa adalah 笑[わら]う.', 'To laugh is 笑[わら]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengajak teman karaoke berikut.', 'Complete this sentence about inviting a friend to karaoke.'],
        'テストが終[お]わったので、仲[なか]のいい友達[ともだち]をカラオケに（　　）。',
        [
          ['誘[さそ]いました', '誘[さそ]いました'],
          ['泣[な]きました', '泣[な]きました'],
          ['渡[わた]しました', '渡[わた]しました'],
          ['知[し]りました', '知[し]りました'],
        ],
        0,
        [
          ['Tepat! カラオケに誘いました berarti mengajak ke karaoke.', 'Correct! カラオケに誘いました means invited to karaoke.'],
          ['泣きました berarti menangis.', '泣きました means cried.'],
          ['渡しました berarti menyerahkan.', '渡しました means handed over.'],
          ['知りました berarti mengetahui.', '知りました means found out.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V462',
    meaning: ['menyampaikan; meneruskan pesan', 'to convey; to pass along; to tell'],
    usage: [
      'Menyatakan menyampaikan pesan, perasaan, terima kasih, atau informasi kepada seseorang (orang に + pesan を + 伝える). Kata kerja ichidan.',
      'Means to convey a message, feelings, gratitude, or information to someone (person に + message を + 伝える). Ichidan verb.',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '気持[きも]ちを伝[つた]える', translation: ['menyampaikan perasaan', 'to convey one’s feelings'] },
        { ja: 'ありがとうと伝[つた]える', translation: ['menyampaikan terima kasih', 'to pass along thanks'] },
      ],
    },
    examples: [
      {
        context: ['Titip pesan', 'Passing on a message'],
        ja: '明日[あした]の集合[しゅうごう]時間[じかん]が変[か]わったことをみんなに伝[つた]えました。',
        translation: ['Saya menyampaikan kepada semuanya bahwa jam kumpul besok berubah.', 'I let everyone know that tomorrow’s meeting time had changed.'],
      },
      {
        context: ['Mengungkapkan rasa terima kasih', 'Expressing gratitude'],
        ja: '助[たす]けてくれた友達[ともだち]に、直接[ちょくせつ]感謝[かんしゃ]の気持[きも]ちを伝[つた]えました。',
        translation: ['Saya menyampaikan rasa terima kasih secara langsung kepada teman yang membantu saya.', 'I directly conveyed my gratitude to the friend who helped me.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 伝[つた]える.', 'Choose the right meaning for 伝[つた]える.'],
        '伝[つた]える',
        [
          ['menyampaikan; meneruskan pesan', 'to convey; to pass along'],
          ['menerima', 'to receive'],
          ['membantu', 'to help'],
          ['menangis', 'to cry'],
        ],
        0,
        [
          ['Benar! 伝[つた]える berarti menyampaikan pesan atau perasaan.', 'Correct! 伝[つた]える means to convey or pass along.'],
          ['Menerima adalah 受[う]け取[と]る.', 'To receive is 受[う]け取[と]る.'],
          ['Membantu adalah 手伝[てつだ]う.', 'To help is 手伝[てつだ]う.'],
          ['Menangis adalah 泣[な]く.', 'To cry is 泣[な]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat titip salam kepada keluarga teman berikut.', 'Complete this sentence asking someone to pass along regards.'],
        'お母[かあ]さんにもよろしくと（　　）ください。',
        [
          ['伝[つた]えて', '伝[つた]えて'],
          ['待[ま]って', '待[ま]って'],
          ['笑[わら]って', '笑[わら]って'],
          ['喜[よろこ]んで', '喜[よろこ]んで'],
        ],
        0,
        [
          ['Tepat! よろしくと伝えてください berarti "tolong sampaikan salam saya".', 'Correct! よろしくと伝えてください means "please pass along my regards."'],
          ['待って berarti menunggu.', '待って means waiting.'],
          ['笑って berarti tertawa.', '笑って means laughing.'],
          ['喜んで berarti bergembira.', '喜んで means being glad.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V463',
    meaning: ['mengajar; memberi tahu', 'to teach; to tell; to show how'],
    usage: [
      'Bukan hanya "mengajar pelajaran" di kelas (日本語を教える), dalam percakapan sehari-hari 教える juga sangat sering berarti "memberi tahu" alamat, nomor telepon, atau cara melakukan sesuatu (道を教える).',
      'Not only "to teach" in school (日本語を教える), in daily Japanese 教える very frequently means "to tell / show someone" an address, phone number, or directions (道を教える).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '日本語[にほんご]を教[おし]える', translation: ['mengajar bahasa Jepang', 'to teach Japanese'] },
        { ja: '行[い]き方[かた]を教[おし]える', translation: ['memberi tahu cara/rute menuju ke sana', 'to tell someone how to get there'] },
      ],
      trap: {
        note: [
          'Untuk meminta seseorang "beri tahu saya nomor/alamat/rekomendasinya", gunakan 教えてください (bukan 言ってください!). Contoh: おすすめの店を教えてください.',
          'To ask someone to tell you a phone number, address, or recommendation, use 教えてください (not 言ってください!): おすすめの店を教えてください.',
        ],
        wrong: '電話番号[でんわばんごう]を言[い]ってください',
        right: '電話番号[でんわばんごう]を教[おし]えてください',
      },
      kanjiLinks: [{ character: '教', meaning: ['mengajar; ajaran', 'teach'] }],
    },
    examples: [
      {
        context: ['Meminta rekomendasi', 'Asking for a tip'],
        ja: '駅[えき]の近[ちか]くにおいしいカフェがあったら教[おし]えてください。',
        translation: ['Kalau ada kafe enak di dekat stasiun, tolong beri tahu saya ya.', 'If there is a good café near the station, please tell me about it.'],
      },
      {
        context: ['Saling membantu belajar', 'Peer tutoring'],
        ja: '日本[にほん]の友達[ともだち]が私[わたし]に漢字[かんじ]の書[か]き方[かた]を教[おし]えてくれました。',
        translation: ['Teman Jepang saya mengajari saya cara menulis kanji.', 'My Japanese friend taught me how to write kanji.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 教[おし]える.', 'Choose the right meaning for 教[おし]える.'],
        '教[おし]える',
        [
          ['mengajar; memberi tahu', 'to teach; to tell'],
          ['memahami', 'to understand'],
          ['mengajak', 'to invite'],
          ['menerima', 'to receive'],
        ],
        0,
        [
          ['Benar! 教[おし]える berarti mengajar sekaligus memberi tahu informasi.', 'Correct! 教[おし]える means to teach or to tell.'],
          ['Memahami adalah 分[わ]かる.', 'To understand is 分[わ]かる.'],
          ['Mengajak adalah 誘[さそ]う.', 'To invite is 誘[さそ]う.'],
          ['Menerima adalah 受[う]け取[と]る.', 'To receive is 受[う]け取[と]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan informasi kontak teman berikut.', 'Complete this polite request for a friend’s email address.'],
        '写真[しゃしん]を送[おく]りたいので、メールアドレスを（　　）ください。',
        [
          ['教[おし]えて', '教[おし]えて'],
          ['待[ま]って', '待[ま]って'],
          ['泣[な]いて', '泣[な]いて'],
          ['知[し]って', '知[し]って'],
        ],
        0,
        [
          ['Tepat! Meminta seseorang memberi tahu alamat email memakai 教[おし]えてください.', 'Correct! Asking someone to tell you their email uses 教[おし]えてください.'],
          ['待って berarti menunggu.', '待って means waiting.'],
          ['泣いて berarti menangis.', '泣いて means crying.'],
          ['知って berarti mengetahui.', '知って means knowing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V464',
    meaning: ['membantu; menolong (pekerjaan)', 'to help; to assist'],
    usage: [
      'Menyatakan ikut meringankan tugas, pekerjaan rumah, persiapan pesta, atau pindahan orang lain (引っ越しを手伝う). Bedakan dengan 助ける (menyelamatkan dari bahaya/kesulitan darurat).',
      'Means helping out with tasks, chores, moving, or party prep (引っ越しを手伝う). Distinct from 助ける (to rescue or save from danger/crisis).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '引[ひ]っ越[こ]しを手伝[てつだ]う', translation: ['membantu pindahan rumah', 'to help someone move'] },
        { ja: '料理[りょうり]を手伝[てつだ]う', translation: ['membantu memasak', 'to help with cooking'] },
      ],
      kanjiLinks: [{ character: '手', meaning: ['tangan', 'hand'] }],
    },
    examples: [
      {
        context: ['Menyiapkan pesta', 'Preparing for a party'],
        ja: 'パーティーの前[まえ]にみんなで料理[りょうり]の準備[じゅんび]を手伝[てつだ]いました。',
        translation: ['Sebelum pesta, kami semua ikut membantu menyiapkan makanan.', 'Before the party, we all helped prepare the food.'],
      },
      {
        context: ['Menawarkan bantuan', 'Offering to help'],
        ja: '荷物[にもつ]が多[おお]いですね。何[なに]か手伝[てつだ]いましょうか。',
        translation: ['Barang bawaannya banyak sekali ya. Ada yang bisa saya bantu?', 'You have a lot of bags. Shall I help with anything?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 手伝[てつだ]う.', 'Choose the right meaning for 手伝[てつだ]う.'],
        '手伝[てつだ]う',
        [
          ['membantu (pekerjaan)', 'to help; to assist'],
          ['menyampaikan pesan', 'to convey a message'],
          ['mengirim paket', 'to send a parcel'],
          ['berdiskusi', 'to discuss'],
        ],
        0,
        [
          ['Benar! 手伝[てつだ]う berarti membantu pekerjaan atau tugas.', 'Correct! 手伝[てつだ]う means to help or assist.'],
          ['Menyampaikan pesan adalah 伝[つた]える.', 'To convey a message is 伝[つた]える.'],
          ['Mengirim adalah 送[おく]る.', 'To send is 送[おく]る.'],
          ['Berdiskusi adalah 話[はな]し合[あ]う.', 'To discuss is 話[はな]し合[あ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membantu pindahan teman berikut.', 'Complete this sentence about helping a friend move house.'],
        '日曜日[にちようび]に友達[ともだち]の引[ひ]っ越[こ]しを（　　）あげました。',
        [
          ['手伝[てつだ]って', '手伝[てつだ]って'],
          ['笑[わら]って', '笑[わら]って'],
          ['誘[さそ]って', '誘[さそ]って'],
          ['分[わ]かって', '分[わ]かって'],
        ],
        0,
        [
          ['Tepat! 引っ越しを手伝ってあげる berarti membantu pekerjaan pindahan teman.', 'Correct! 引っ越しを手伝ってあげる means to help a friend move.'],
          ['笑って berarti tertawa.', '笑って means laughing.'],
          ['誘って berarti mengajak.', '誘って means inviting.'],
          ['分かって berarti mengerti.', '分かって means understanding.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V465',
    meaning: ['mengirim; mengantar pulang', 'to send; to see someone off / escort'],
    usage: [
      'Memiliki dua pemakaian sangat umum: (1) mengirim surat, paket, foto, atau pesan (メールを送る); (2) mengantar seseorang pulang atau ke stasiun (駅まで送る).',
      'Has two very common uses: (1) sending a letter, parcel, photo, or message (メールを送る); (2) escorting or driving someone home / to the station (駅まで送る).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '写真[しゃしん]を送[おく]る', translation: ['mengirim foto', 'to send photos'] },
        { ja: '駅[えき]まで送[おく]る', translation: ['mengantar sampai stasiun', 'to walk/drive someone to the station'] },
      ],
      kanjiLinks: [{ character: '送', meaning: ['mengirim; mengantar', 'send; escort'] }],
    },
    examples: [
      {
        context: ['Mengirim kado jarak jauh', 'Mailing a gift'],
        ja: '田舎[いなか]に住[す]んでいる祖母[そぼ]に誕生日[たんじょうび]プレゼントを送[おく]りました。',
        translation: ['Saya mengirimkan kado ulang tahun kepada nenek yang tinggal di kampung.', 'I sent a birthday present to my grandmother living in the countryside.'],
      },
      {
        context: ['Mengantar teman pulang', 'Walking a friend to the station'],
        ja: '夜[よる]遅[おそ]くなったので、友達[ともだち]を車[くるま]で駅[えき]まで送[おく]りました。',
        translation: ['Karena sudah larut malam, saya mengantar teman sampai stasiun dengan mobil.', 'It got late at night, so I drove my friend to the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 送[おく]る.', 'Choose the right meaning for 送[おく]る.'],
        '送[おく]る',
        [
          ['mengirim; mengantar', 'to send; to see off'],
          ['menerima', 'to receive'],
          ['menyerahkan langsung', 'to hand over'],
          ['memanggil', 'to call'],
        ],
        0,
        [
          ['Benar! 送[おく]る berarti mengirim barang/pesan atau mengantar seseorang.', 'Correct! 送[おく]る means to send or escort.'],
          ['Menerima adalah 受[う]け取[と]る.', 'To receive is 受[う]け取[と]る.'],
          ['Menyerahkan langsung adalah 渡[わた]す.', 'To hand over is 渡[わた]す.'],
          ['Memanggil adalah 呼[よ]ぶ.', 'To call is 呼[よ]ぶ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengirim pesan kepada teman berikut.', 'Complete this sentence about sending a message after a trip.'],
        '家[いえ]に着[つ]いたら、安心[あんしん]するように「着[つ]いたよ」とメッセージを（　　）ください。',
        [
          ['送[おく]って', '送[おく]って'],
          ['受[う]け取[と]って', '受[う]け取[と]って'],
          ['泣[な]いて', '泣[な]いて'],
          ['待[ま]って', '待[ま]って'],
        ],
        0,
        [
          ['Tepat! メッセージを送る berarti mengirim pesan.', 'Correct! メッセージを送る means to send a message.'],
          ['受け取って berarti menerima.', '受け取って means receiving.'],
          ['泣いて berarti menangis.', '泣いて means crying.'],
          ['待って berarti menunggu.', '待って means waiting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V466',
    meaning: ['menerima (barang/paket/pesan)', 'to receive; to accept'],
    usage: [
      'Gabungan 受ける ("menerima") + 取る ("mengambil"). Menekankan tindakan fisik menerima langsung paket, surat, atau kado yang diserahkan/dikirim. Lawan tindakannya adalah 渡す (menyerahkan).',
      'Combines 受ける ("accept") + 取る ("take") to describe physically receiving a parcel, letter, or gift. Counterpart to 渡す (to hand over).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '荷物[にもつ]を受[う]け取[と]る', translation: ['menerima paket', 'to receive a package'] },
        { ja: '手紙[てがみ]を受[う]け取[と]る', translation: ['menerima surat', 'to receive a letter'] },
      ],
      kanjiLinks: [{ character: '取', meaning: ['mengambil', 'take'] }],
    },
    examples: [
      {
        context: ['Paket tiba di rumah', 'Receiving a delivery'],
        ja: '午前中[ごぜんちゅう]に宅配便[たくはいびん]の荷物[にもつ]を受[う]け取[と]りました。',
        translation: ['Sepanjang pagi saya menerima paket dari kurir.', 'I received the courier package during the morning.'],
      },
      {
        context: ['Menerima bingkisan', 'Accepting a gift'],
        ja: '両手[りょうて]で丁寧[ていねい]にお土産[みやげ]を受[う]け取[と]りました。',
        translation: ['Saya menerima oleh-oleh dengan sopan menggunakan kedua tangan.', 'I politely accepted the souvenir with both hands.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 受[う]け取[と]る.', 'Choose the right meaning for 受[う]け取[と]る.'],
        '受[う]け取[と]る',
        [
          ['menerima (barang/paket)', 'to receive; to accept'],
          ['menyerahkan', 'to hand over'],
          ['mengirim', 'to send'],
          ['mengajar', 'to teach'],
        ],
        0,
        [
          ['Benar! 受[う]け取[と]る berarti menerima barang, paket, atau surat.', 'Correct! 受[う]け取[と]る means to receive.'],
          ['Menyerahkan adalah 渡[わた]す.', 'To hand over is 渡[わた]す.'],
          ['Mengirim adalah 送[おく]る.', 'To send is 送[おく]る.'],
          ['Mengajar adalah 教[おし]える.', 'To teach is 教[おし]える.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat di loket kantor pos berikut.', 'Complete this sentence about picking up a parcel.'],
        '不在[ふざい]だった荷物[にもつ]を今日[きょう]コンビニで（　　）きました。',
        [
          ['受[う]け取[と]って', '受[う]け取[と]って'],
          ['誘[さそ]って', '誘[さそ]って'],
          ['笑[わら]って', '笑[わら]って'],
          ['話[はな]し合[あ]って', '話[はな]し合[あ]って'],
        ],
        0,
        [
          ['Tepat! 荷物を受け取ってくる berarti pergi mengambil/menerima paket.', 'Correct! 荷物を受け取ってくる means to go pick up a package.'],
          ['誘って berarti mengajak.', '誘って means inviting.'],
          ['笑って berarti tertawa.', '笑って means laughing.'],
          ['話し合って berarti berdiskusi.', '話し合って means discussing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V467',
    meaning: ['menyerahkan (dari tangan ke tangan)', 'to hand over; to pass'],
    usage: [
      'Menyatakan memberikan barang langsung dari tangan kita ke tangan orang lain (orang に + barang を + 渡す). Berbeda dari 送る yang mengirim dari jarak jauh.',
      'Means handing an object directly from your hand to someone else (person に + item を + 渡す), unlike 送る which sends from afar.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: 'プレゼントを渡[わた]す', translation: ['menyerahkan hadiah secara langsung', 'to hand over a present'] },
        { ja: 'チケットを渡[わた]す', translation: ['menyerahkan tiket', 'to hand over a ticket'] },
      ],
    },
    examples: [
      {
        context: ['Di pesta ulang tahun', 'At a birthday party'],
        ja: '「お誕生日[たんじょうび]おめでとう！」と言[い]って友達[ともだち]にプレゼントを渡[わた]しました。',
        translation: ['Sambil mengucapkan "Selamat ulang tahun!", saya menyerahkan kado kepada teman.', 'Saying "Happy Birthday!", I handed the present to my friend.'],
      },
      {
        context: ['Di gerbang konser', 'At a concert entrance'],
        ja: '入口[いりぐち]のスタッフにチケットを渡[わた]して中[なか]へ入[はい]りました。',
        translation: ['Saya menyerahkan tiket kepada staf di pintu masuk lalu masuk ke dalam.', 'I handed my ticket to the staff at the entrance and went inside.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 渡[わた]す.', 'Choose the right meaning for 渡[わた]す.'],
        '渡[わた]す',
        [
          ['menyerahkan (langsung)', 'to hand over'],
          ['menerima', 'to receive'],
          ['menyeberang jalan', 'to cross a street'],
          ['menunggu', 'to wait'],
        ],
        0,
        [
          ['Benar! 渡[わた]す berarti menyerahkan langsung ke tangan orang lain.', 'Correct! 渡[わた]す means to hand over.'],
          ['Menerima adalah 受[う]け取[と]る.', 'To receive is 受[う]け取[と]る.'],
          ['Menyeberang adalah 渡[わた]る (perhatikan す transitif vs る).', 'To cross is 渡[わた]る (watch す vs る).'],
          ['Menunggu adalah 待[ま]つ.', 'To wait is 待[ま]つ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat meminjamkan catatan kuliah berikut.', 'Complete this sentence about handing a notebook to a classmate.'],
        'コピーしたノートを明日[あした]学校[がっこう]で直接[ちょくせつ]（　　）ね。',
        [
          ['渡[わた]します', '渡[わた]します'],
          ['泣[な]きます', '泣[な]きます'],
          ['呼[よ]びます', '呼[よ]びます'],
          ['分[わ]かります', '分[わ]かります'],
        ],
        0,
        [
          ['Tepat! Menyerahkan buku catatan secara langsung (直接) memakai 渡[わた]します.', 'Correct! Handing over copied notes in person (直接) uses 渡[わた]します.'],
          ['泣きます berarti menangis.', '泣きます means cry.'],
          ['呼びます berarti memanggil.', '呼びます means call.'],
          ['分かります berarti mengerti.', '分かります means understand.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V468',
    meaning: ['tertawa; tersenyum', 'to laugh; to smile'],
    usage: [
      'Mencakup baik tertawa terbahak-bahak maupun tersenyum hangat (笑顔で笑う). Kata kerja godan berakhiran う → 笑って.',
      'Covers both laughing out loud and smiling warmly. Godan -u verb → 笑って.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: 'みんなで笑[わら]う', translation: ['tertawa bersama-sama', 'to laugh together'] },
        { ja: '大声[おおごえ]で笑[わら]う', translation: ['tertawa terbahak-bahak', 'to laugh out loud'] },
      ],
    },
    examples: [
      {
        context: ['Kumpul bersama teman', 'Hanging out with friends'],
        ja: '友達[ともだち]の冗談[じょうだん]がとても面白[おもしろ]くて、みんなで大声[おおごえ]で笑[わら]いました。',
        translation: ['Lelucon teman saya sangat lucu hingga kami semua tertawa terbahak-bahak.', 'My friend’s joke was so funny that we all laughed out loud.'],
      },
      {
        context: ['Berfoto bersama', 'Taking a group photo'],
        ja: '「はい、チーズ！」の合図[あいず]で全員[ぜんいん]にっこり笑[わら]いました。',
        translation: ['Pada aba-aba "Hai, cheese!", semuanya tersenyum lebar.', 'At the cue "Say cheese!", everyone smiled brightly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 笑[わら]う.', 'Choose the right meaning for 笑[わら]う.'],
        '笑[わら]う',
        [
          ['tertawa; tersenyum', 'to laugh; to smile'],
          ['menangis', 'to cry'],
          ['mengatakan', 'to say'],
          ['membantu', 'to help'],
        ],
        0,
        [
          ['Benar! 笑[わら]う berarti tertawa atau tersenyum.', 'Correct! 笑[わら]う means to laugh or smile.'],
          ['Menangis adalah 泣[な]く.', 'To cry is 泣[な]く.'],
          ['Mengatakan adalah 言[い]う.', 'To say is 言[い]う.'],
          ['Membantu adalah 手伝[てつだ]う.', 'To help is 手伝[てつだ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menonton film komedi berikut.', 'Complete this sentence about watching a comedy film.'],
        'そのコメディ映画[えいが]はとても面白[おもしろ]くて、最初[さいしょ]から最後[さいご]までずっと（　　）いました。',
        [
          ['笑[わら]って', '笑[わら]って'],
          ['泣[な]いて', '泣[な]いて'],
          ['待[ま]って', '待[ま]って'],
          ['送[おく]って', '送[おく]って'],
        ],
        0,
        [
          ['Tepat! Film komedi yang lucu membuat kita 笑[わら]って (tertawa) dari awal sampai akhir.', 'Correct! A funny comedy makes you 笑[わら]って (laugh) from start to finish.'],
          ['泣いて berarti menangis.', '泣いて means crying.'],
          ['待って berarti menunggu.', '待って means waiting.'],
          ['送って berarti mengirim.', '送って means sending.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V469',
    meaning: ['menangis', 'to cry; to weep'],
    usage: [
      'Menyatakan mengeluarkan air mata, baik karena sedih maupun terharu bahagia (感動して泣く). Kata kerja godan berakhiran く → 泣いて.',
      'Means to cry or shed tears, whether from sadness or being deeply moved (感動して泣く). Godan -ku verb → 泣いて.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '感動[かんどう]して泣[な]く', translation: ['menangis karena terharu', 'to cry from being moved'] },
        { ja: '嬉[うれ]しくて泣[な]く', translation: ['menangis bahagia', 'to cry tears of joy'] },
      ],
    },
    examples: [
      {
        context: ['Menonton film haru', 'Watching a touching movie'],
        ja: '映画[えいが]の最後[さいご]のシーンがとても感動的[かんどうてき]で、思[おも]わず泣[な]いてしまいました。',
        translation: ['Adegan terakhir film itu sangat mengharukan sehingga saya tak kuasa menahan tangis.', 'The final scene of the movie was so moving that I could not help crying.'],
      },
      {
        context: ['Pesta perpisahan', 'Farewell party'],
        ja: '帰国[きこく]する友達[ともだち]を見送[みおく]るとき、みんな寂[さび]しくて泣[な]きました。',
        translation: ['Saat melepas teman yang pulang ke negaranya, kami semua menangis karena sedih.', 'When seeing off our friend returning home, everyone cried out of sadness.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 泣[な]く.', 'Choose the right meaning for 泣[な]く.'],
        '泣[な]く',
        [
          ['menangis', 'to cry'],
          ['tertawa', 'to laugh'],
          ['bergembira', 'to be glad'],
          ['mengetahui', 'to know'],
        ],
        0,
        [
          ['Benar! 泣[な]く berarti menangis.', 'Correct! 泣[な]く means to cry.'],
          ['Tertawa adalah 笑[わら]う.', 'To laugh is 笑[わら]う.'],
          ['Bergembira adalah 喜[よろこ]ぶ.', 'To be glad is 喜[よろこ]ぶ.'],
          ['Mengetahui adalah 知[し]る.', 'To know is 知[し]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk-te yang tepat untuk 泣[な]く.', 'Choose the right te-form of 泣[な]く.'],
        '赤[あか]ちゃんがお腹[なか]が空[す]いて大声[おおごえ]で（　　）います。',
        [
          ['泣[な]いて', '泣[な]いて'],
          ['泣[な]いで', '泣[な]いで'],
          ['泣[な]って', '泣[な]って'],
          ['泣[な]んで', '泣[な]んで'],
        ],
        0,
        [
          ['Tepat! Kata kerja godan berakhiran く berubah menjadi いて → 泣[な]いて.', 'Correct! Godan -ku verbs take いて → 泣[な]いて.'],
          ['いで dipakai untuk akhiran ぐ, bukan く.', 'いで is for ぐ endings, not く.'],
          ['って dipakai untuk akhiran う・つ・る.', 'って is for う, つ, and る endings.'],
          ['んで dipakai untuk akhiran む・ぶ・ぬ.', 'んで is for む, ぶ, and ぬ endings.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V470',
    meaning: ['bergembira; senang sekali', 'to be glad; to be delighted'],
    usage: [
      'Kata kerja untuk menggambarkan rasa gembira yang tampak jelas dari ekspresi atau reaksi orang lain (terutama saat menerima kado atau kabar baik). Kata kerja godan berakhiran ぶ → 喜んで ("dengan senang hati!").',
      'Verb describing visible delight or joy (especially when someone receives a gift or good news). Godan -bu verb → 喜んで ("gladly / with pleasure!").',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: 'とても喜[よろこ]ぶ', translation: ['sangat bergembira', 'to be very delighted'] },
        { ja: '喜[よろこ]んで手伝[てつだ]う', translation: ['membantu dengan senang hati', 'to gladly help'] },
      ],
    },
    examples: [
      {
        context: ['Memberi kado', 'Giving a surprise gift'],
        ja: '手作[てづく]りのケーキを渡[わた]したら、母[はは]がとても喜[よろこ]んでくれました。',
        translation: ['Begitu saya menyerahkan kue buatan sendiri, ibu sangat bergembira.', 'When I handed over the homemade cake, my mother was delighted.'],
      },
      {
        context: ['Menerima ajakan', 'Accepting gladly'],
        ja: '「手伝[てつだ]ってくれますか」「ええ、喜[よろこ]んで！」',
        translation: ['"Maukah kamu membantu?" "Ya, dengan senang hati!"', '"Will you help me?" "Yes, gladly!"'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 喜[よろこ]ぶ.', 'Choose the right meaning for 喜[よろこ]ぶ.'],
        '喜[よろこ]ぶ',
        [
          ['bergembira; senang sekali', 'to be glad; to be delighted'],
          ['menangis', 'to cry'],
          ['menunggu', 'to wait'],
          ['mengundang', 'to invite'],
        ],
        0,
        [
          ['Benar! 喜[よろこ]ぶ berarti bergembira atau merasa senang sekali.', 'Correct! 喜[よろこ]ぶ means to be glad or delighted.'],
          ['Menangis adalah 泣[な]く.', 'To cry is 泣[な]く.'],
          ['Menunggu adalah 待[ま]つ.', 'To wait is 待[ま]つ.'],
          ['Mengundang adalah 誘[さそ]う / 招待[しょうたい]する.', 'To invite is 誘[さそ]う or 招待[しょうたい]する.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang reaksi teman saat menerima kabar lulus ujian berikut.', 'Complete this sentence about a friend’s reaction to passing an exam.'],
        '合格[ごうかく]の知[し]らせを聞[き]いて、家族[かぞく]みんなが（　　）います。',
        [
          ['喜[よろこ]んで', '喜[よろこ]んで'],
          ['待[ま]って', '待[ま]って'],
          ['渡[わた]して', '渡[わた]して'],
          ['送[おく]って', '送[おく]って'],
        ],
        0,
        [
          ['Tepat! Mendengar kabar kelulusan membuat seluruh keluarga 喜[よろこ]んで (bergembira).', 'Correct! Hearing the good news makes the whole family 喜[よろこ]んで (delighted).'],
          ['待って berarti menunggu.', '待って means waiting.'],
          ['渡して berarti menyerahkan.', '渡して means handing over.'],
          ['送って berarti mengirim.', '送って means sending.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V471',
    meaning: ['berdiskusi; bermusyawarah; membicarakan bersama', 'to discuss; to talk things over'],
    usage: [
      'Gabungan 話す ("berbicara") + 合う ("saling"). Menyatakan bertukar pendapat dua arah untuk mencapai kesepakatan bersama (計画を話し合う = mendiskusikan rencana).',
      'Combines 話す ("talk") + 合う ("mutually"). Describes a two-way discussion to reach a shared decision (計画を話し合う).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: 'みんなで話[はな]し合[あ]う', translation: ['berdiskusi bersama-sama', 'to discuss together'] },
        { ja: '旅行[りょこう]の計画[けいかく]を話[はな]し合[あ]う', translation: ['membicarakan rencana liburan bersama', 'to talk over travel plans'] },
      ],
      kanjiLinks: [
        { character: '話', meaning: ['bicara', 'talk'] },
        { character: '合', meaning: ['cocok; saling', 'fit; together'] },
      ],
    },
    examples: [
      {
        context: ['Merencanakan liburan kelompok', 'Planning a group trip'],
        ja: 'どこへ行[い]くか決[き]めるために、カフェで仲間[なかま]とよく話[はな]し合[あ]いました。',
        translation: ['Untuk memutuskan mau pergi ke mana, kami berdiskusi matang bersama kawan-kawan di kafe.', 'To decide where to go, I talked it over thoroughly with my friends at a café.'],
      },
      {
        context: ['Menyelesaikan perbedaan pendapat', 'Resolving a disagreement'],
        ja: '意見[いけん]が違[ちが]うときは、しっかり話[はな]し合[あ]うことが大切[たいせつ]です。',
        translation: ['Saat pendapat berbeda, berdiskusi dengan baik itu sangat penting.', 'When opinions differ, talking things over properly is essential.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 話[はな]し合[あ]う.', 'Choose the right meaning for 話[はな]し合[あ]う.'],
        '話[はな]し合[あ]う',
        [
          ['berdiskusi; membicarakan bersama', 'to discuss; to talk over'],
          ['memberi tahu', 'to tell'],
          ['menyerahkan', 'to hand over'],
          ['memanggil', 'to call'],
        ],
        0,
        [
          ['Benar! 話[はな]し合[あ]う (saling berbicara) berarti berdiskusi.', 'Correct! 話[はな]し合[あ]う means to discuss together.'],
          ['Memberi tahu adalah 教[おし]える.', 'To tell is 教[おし]える.'],
          ['Menyerahkan adalah 渡[わた]す.', 'To hand over is 渡[わた]す.'],
          ['Memanggil adalah 呼[よ]ぶ.', 'To call is 呼[よ]ぶ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang rapat panitia pesta kelas berikut.', 'Complete this sentence about planning a class party together.'],
        'パーティーの料理[りょうり]やゲームについて、クラス全員[ぜんいん]で（　　）決[き]めました。',
        [
          ['話[はな]し合[あ]って', '話[はな]し合[あ]って'],
          ['泣[な]いて', '泣[な]いて'],
          ['受[う]け取[と]って', '受[う]け取[と]って'],
          ['待[ま]って', '待[ま]って'],
        ],
        0,
        [
          ['Tepat! 話し合って決める berarti memutuskan setelah berdiskusi bersama.', 'Correct! 話し合って決める means to decide after discussing together.'],
          ['泣いて berarti menangis.', '泣いて means crying.'],
          ['受け取って berarti menerima.', '受け取って means receiving.'],
          ['待って berarti menunggu.', '待って means waiting.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V472',
    meaning: ['mengetahui; mengenal', 'to know; to learn of'],
    usage: [
      'Kata kerja godan pengecualian (知ります・知って・知らない) yang menandai objek dengan partikel を (その店を知っています). Perhatikan pasangan positif dan negatifnya yang unik: "Saya tahu" = 知っています, tetapi "Saya tidak tahu" = 知りません!',
      'Exceptional godan verb (知ります / 知って / 知らない) taking を (その店を知っています). Note its iconic asymmetry: "I know" = 知っています, but "I do not know" = 知りません!',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      conjugations: {
        masu: '知[し]ります',
        te: '知[し]って',
        nai: '知[し]らない',
      },
      collocations: [
        { ja: 'よく知[し]っています', translation: ['saya tahu/kenal betul', 'I know it well'] },
        { ja: 'すみません、知[し]りません', translation: ['maaf, saya tidak tahu', 'sorry, I do not know'] },
      ],
      trap: {
        note: [
          'Jebakan klasik JLPT N5: untuk menjawab "Ya, saya tahu" pakai 知っています, sedangkan untuk "Tidak, saya tidak tahu" WAJIB memakai 知りません (BUKAN 知っていません!).',
          'Classic N5 trap: "Yes, I know" is 知っています, whereas "No, I do not know" MUST be 知りません (never 知っていません!).',
        ],
        wrong: 'いいえ、知[し]っていません',
        right: 'いいえ、知[し]りません',
      },
      kanjiLinks: [{ character: '知', meaning: ['tahu; pengetahuan', 'know'] }],
    },
    examples: [
      {
        context: ['Bertanya tentang restoran', 'Asking about a restaurant'],
        ja: '「駅[えき]の前[まえ]にできた新[あたら]しいパン屋[や]を知[し]っていますか」「はい、知[し]っていますよ。」',
        translation: ['"Apakah kamu tahu toko roti baru di depan stasiun?" "Ya, saya tahu kok."', '"Do you know the new bakery in front of the station?" "Yes, I know it."'],
      },
      {
        context: ['Menjawab tidak tahu', 'Saying you do not know'],
        ja: 'すみません、佐藤[さとう]さんの電話番号[でんわばんごう]は知[し]りません。',
        translation: ['Maaf, saya tidak tahu nomor telepon Sato-san.', 'Sorry, I do not know Sato-san’s phone number.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 知[し]る.', 'Choose the right meaning for 知[し]る.'],
        '知[し]る',
        [
          ['mengetahui; mengenal', 'to know; to learn of'],
          ['memahami makna', 'to understand'],
          ['mengatakan', 'to say'],
          ['mengajar', 'to teach'],
        ],
        0,
        [
          ['Benar! 知[し]る berarti mengetahui atau mengenal (informasi/orang/tempat).', 'Correct! 知[し]る means to know or find out.'],
          ['Memahami adalah 分[わ]かる.', 'To understand is 分[わ]かる.'],
          ['Mengatakan adalah 言[い]う.', 'To say is 言[い]う.'],
          ['Mengajar adalah 教[おし]える.', 'To teach is 教[おし]える.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih jawaban negatif yang paling alami untuk pertanyaan berikut.', 'Choose the most natural negative reply to this question.'],
        '「あの歌手[かしゅ]の名前[なまえ]を知[し]っていますか」「いいえ、（　　）。」',
        [
          ['知[し]りません', '知[し]りません'],
          ['知[し]っていません', '知[し]っていません'],
          ['知[し]ません', '知[し]ません'],
          ['知[し]れませんでした', '知[し]れませんでした'],
        ],
        0,
        [
          ['Tepat! Lawan negatif alami dari 知っています adalah 知りません (bukan 知っていません).', 'Correct! The natural negative counterpart to 知っています is 知りません.'],
          ['知っていません tidak alami untuk sekadar menjawab "tidak tahu".', '知っていません sounds unnatural for simply saying "I do not know."'],
          ['知る adalah godan (知ります・知りません), bukan ichidan.', '知る is a godan verb (知りません), not ichidan.'],
          ['知れませんでした salah bentuk dan konteks.', '知れませんでした is the wrong form here.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V473',
    meaning: ['mengerti; paham', 'to understand; to comprehend'],
    usage: [
      'Menyatakan memahami suatu bahasa, penjelasan, maksud, atau jawaban. Karena bersifat intransitif/keadaan, hal yang dipahami memakai partikel が, BUKAN を → 日本語が分かります.',
      'Means to understand a language, explanation, or meaning. Because it is intransitive, the thing understood takes が, NEVER を → 日本語が分かります.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      collocations: [
        { ja: '意味[いみ]が分[わ]かる', translation: ['mengerti artinya', 'to understand the meaning'] },
        { ja: 'はい、分[わ]かりました', translation: ['baik, saya mengerti!', 'got it / understood!'] },
      ],
      nuance: [
        {
          compareTerm: '知る',
          compareReading: 'しる',
          diff: [
            '知る (memakai を) = mengetahui fakta atau mengenal orang/tempat (田中さんを知っている); 分かる (memakai が) = memahami maksud, aturan, atau bahasa (日本語が分かる).',
            '知る (takes を) = to know a fact or acquaintance; 分かる (takes が) = to understand a language, rule, or explanation.',
          ],
        },
      ],
      trap: {
        note: [
          'Jangan menggunakan partikel を bersama 分かる! Selalu gunakan が (atau は pada kalimat negatif): 英語が分かります / 意味が分かりません.',
          'Never use を with 分かる! Always use が (or は in negatives): 英語が分かります / 意味が分かりません.',
        ],
        wrong: '日本語[にほんご]を分[わ]かります',
        right: '日本語[にほんご]が分[わ]かります',
      },
      kanjiLinks: [{ character: '分', meaning: ['paham; bagian; menit', 'understand; part; minute'] }],
    },
    examples: [
      {
        context: ['Menerima instruksi', 'Confirming instructions'],
        ja: '「明日[あした]は九時[くじ]に北口[きたぐち]ね」「はい、分[わ]かりました！」',
        translation: ['"Besok jam sembilan di pintu utara ya." "Siap, saya mengerti!"', '"Tomorrow at nine at the North Exit, okay?" "Got it, understood!"'],
      },
      {
        context: ['Belajar bahasa', 'Language ability'],
        ja: 'ゆっくり話[はな]してくれれば、日本語[にほんご]が大体[だいたい]分[わ]かります。',
        translation: ['Kalau berbicara pelan-pelan, saya kurang lebih mengerti bahasa Jepang.', 'If you speak slowly, I can understand most of the Japanese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 分[わ]かる.', 'Choose the right meaning for 分[わ]かる.'],
        '分[わ]かる',
        [
          ['mengerti; paham', 'to understand'],
          ['mengatakan', 'to say'],
          ['bertanya', 'to ask'],
          ['membantu', 'to help'],
        ],
        0,
        [
          ['Benar! 分[わ]かる berarti mengerti atau paham.', 'Correct! 分[わ]かる means to understand.'],
          ['Mengatakan adalah 言[い]う.', 'To say is 言[い]う.'],
          ['Bertanya adalah 質問[しつもん]する / 聞[き]く.', 'To ask is 質問[しつもん]する or 聞[き]く.'],
          ['Membantu adalah 手伝[てつだ]う.', 'To help is 手伝[てつだ]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih partikel yang benar di depan 分[わ]かりませんでした.', 'Choose the right particle before 分[わ]かりませんでした.'],
        'この漢字[かんじ]の読[よ]み方[かた]（　　）分[わ]かりませんでした。',
        [
          ['が', 'が'],
          ['を', 'を'],
          ['に', 'に'],
          ['で', 'で'],
        ],
        0,
        [
          ['Tepat! Kata kerja 分かる wajib menggunakan partikel が → 読み方が分かりませんでした.', 'Correct! 分かる always takes が → 読み方が分かりませんでした.'],
          ['分かる tidak pernah menggunakan partikel を.', '分かる never takes を.'],
          ['に bukan penanda subjek untuk 分かる.', 'に does not mark the subject of 分かる.'],
          ['で menandai lokasi/cara, bukan subjek 分かる.', 'で marks location or means, not the subject of 分かる.'],
        ],
        { skill: 'form' },
      ),
    ],
  },
  {
    id: 'V474',
    meaning: ['berkata; mengatakan', 'to say; to tell'],
    usage: [
      'Kata kerja paling mendasar untuk mengutip ucapan langsung maupun tak langsung dengan partikel と (「ありがとう」と言いました). Dalam percakapan alami bentuk kamus 言う sering diucapkan "ゆう", tetapi tetap ditulis いう.',
      'The core verb for quoting direct or indirect speech with と (「ありがとう」と言いました). In natural speech 言う is often pronounced "yuu," though spelled いう.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'transitive',
      collocations: [
        { ja: '「おはよう」と言[い]う', translation: ['mengucapkan "selamat pagi"', 'to say "good morning"'] },
        { ja: '何[なん]と言[い]いましたか', translation: ['tadi berkata apa?', 'what did you say?'] },
      ],
      kanjiLinks: [{ character: '言', meaning: ['kata; berkata', 'say; word'] }],
    },
    examples: [
      {
        context: ['Menceritakan kabar teman', 'Quoting a friend'],
        ja: '山田[やまだ]さんは明日[あした]のパーティーに行[い]くと言[い]っていました。',
        translation: ['Yamada-san bilang dia akan datang ke pesta besok.', 'Yamada-san said they are going to tomorrow’s party.'],
      },
      {
        context: ['Belajar ungkapan', 'Asking how to say something'],
        ja: '「Terima kasih」は日本語[にほんご]で何[なん]と言[い]いますか。',
        translation: ['"Terima kasih" dalam bahasa Jepang disebut apa?', 'How do you say "thank you" in Japanese?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 言[い]う.', 'Choose the right meaning for 言[い]う.'],
        '言[い]う',
        [
          ['berkata; mengatakan', 'to say'],
          ['mengerti', 'to understand'],
          ['memanggil', 'to call'],
          ['tertawa', 'to laugh'],
        ],
        0,
        [
          ['Benar! 言[い]う berarti berkata atau mengatakan.', 'Correct! 言[い]う means to say.'],
          ['Mengerti adalah 分[わ]かる.', 'To understand is 分[わ]かる.'],
          ['Memanggil adalah 呼[よ]ぶ.', 'To call is 呼[よ]ぶ.'],
          ['Tertawa adalah 笑[わら]う.', 'To laugh is 笑[わら]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang ungkapan sebelum makan di Jepang berikut.', 'Complete this sentence about what people say before eating in Japan.'],
        '日本[にほん]ではご飯[はん]を食[た]べる前[まえ]に「いただきます」と（　　）。',
        [
          ['言[い]います', '言[い]います'],
          ['待[ま]ちます', '待[ま]ちます'],
          ['渡[わた]します', '渡[わた]します'],
          ['送[おく]ります', '送[おく]ります'],
        ],
        0,
        [
          ['Tepat! Kutipan ucapan dengan partikel と berpasangan dengan 言[い]います.', 'Correct! Quoted speech with と pairs naturally with 言[い]います ("say").'],
          ['待ちます berarti menunggu.', '待ちます means wait.'],
          ['渡します berarti menyerahkan.', '渡します means hand over.'],
          ['送ります berarti mengirim.', '送ります means send.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V475',
    meaning: ['pertanyaan', 'question'],
    usage: [
      'Menyebut pertanyaan di kelas, wawancara, atau percakapan (質問があります = ada pertanyaan, 質問する = bertanya). Pasangan langsungnya adalah 答え (jawaban).',
      'Refers to a question in class, an interview, or conversation (質問があります = I have a question, 質問する = to ask). Pairs with 答え (answer).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '質問[しつもん]があります', translation: ['ada pertanyaan', 'I have a question'] },
        { ja: '質問[しつもん]に答[こた]える', translation: ['menjawab pertanyaan', 'to answer a question'] },
      ],
      kanjiLinks: [{ character: '問', meaning: ['bertanya; soal', 'question; problem'] }],
    },
    examples: [
      {
        context: ['Di akhir kelas', 'At the end of class'],
        ja: '今日[きょう]の文法[ぶんぽう]について、何[なに]か質問[しつもん]はありますか。',
        translation: ['Apakah ada pertanyaan mengenai tata bahasa hari ini?', 'Are there any questions about today’s grammar?'],
      },
      {
        context: ['Sesi tanya jawab', 'Q&A session'],
        ja: '分[わ]からないことがあれば、遠慮[えんりょ]せずに質問[しつもん]してください。',
        translation: ['Kalau ada yang kurang dipahami, silakan bertanya tanpa sungkan.', 'If anything is unclear, please do not hesitate to ask a question.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 質問[しつもん].', 'Choose the right meaning for 質問[しつもん].'],
        '質問[しつもん]',
        [
          ['pertanyaan', 'question'],
          ['jawaban', 'answer'],
          ['balasan pesan', 'reply'],
          ['janji', 'promise'],
        ],
        0,
        [
          ['Benar! 質問[しつもん] berarti pertanyaan.', 'Correct! 質問[しつもん] means question.'],
          ['Jawaban adalah 答[こた]え.', 'Answer is 答[こた]え.'],
          ['Balasan pesan adalah 返事[へんじ].', 'Reply is 返事[へんじ].'],
          ['Janji adalah 約束[やくそく].', 'Promise is 約束[やくそく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat saat mengangkat tangan di kelas berikut.', 'Complete this sentence when raising a hand in class.'],
        'すみません、先生[せんせい]。今[いま]の説明[せつめい]について一[ひと]つ（　　）してもいいですか。',
        [
          ['質問[しつもん]', '質問[しつもん]'],
          ['お祝[いわ]い', 'お祝[いわ]い'],
          ['招待[しょうたい]', '招待[しょうたい]'],
          ['パーティー', 'パーティー'],
        ],
        0,
        [
          ['Tepat! 一つ質問してもいいですか berarti "bolehkah saya mengajukan satu pertanyaan?".', 'Correct! 一つ質問してもいいですか means "may I ask one question?"'],
          ['お祝い berarti perayaan.', 'お祝い means celebration.'],
          ['招待 berarti undangan.', '招待 means invitation.'],
          ['パーティー berarti pesta.', 'パーティー means party.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V476',
    meaning: ['jawaban', 'answer; solution'],
    usage: [
      'Bentuk kata benda dari kata kerja 答える (menjawab). Menyatakan jawaban atas pertanyaan, teka-teki, atau soal ujian (正しい答え = jawaban yang benar).',
      'Noun form of the verb 答える (to answer). Refers to the answer or solution to a question, riddle, or exam problem (正しい答え = correct answer).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '正[ただ]しい答[こた]え', translation: ['jawaban yang benar', 'the right answer'] },
        { ja: '答[こた]えを書[か]く', translation: ['menulis jawaban', 'to write the answer'] },
      ],
      kanjiLinks: [{ character: '答', meaning: ['jawab; jawaban', 'answer'] }],
    },
    examples: [
      {
        context: ['Mengecek hasil latihan', 'Checking practice exercises'],
        ja: '問題[もんだい]を解[と]いたら、後[うし]ろのページで答[こた]えを確認[かくにん]しましょう。',
        translation: ['Setelah mengerjakan soal, mari periksa jawabannya di halaman belakang.', 'Once you finish the exercises, let us check the answers at the back.'],
      },
      {
        context: ['Berdiskusi soal', 'Solving a puzzle together'],
        ja: '友達[ともだち]と一緒[いっしょ]に考[かんが]えて、ようやく正[ただ]しい答[こた]えが分[わ]かりました。',
        translation: ['Setelah berpikir bersama teman, akhirnya kami menemukan jawaban yang tepat.', 'Thinking it over with a friend, I finally figured out the right answer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 答[こた]え.', 'Choose the right meaning for 答[こた]え.'],
        '答[こた]え',
        [
          ['jawaban', 'answer; solution'],
          ['pertanyaan', 'question'],
          ['cerita', 'story'],
          ['konsultasi', 'consultation'],
        ],
        0,
        [
          ['Benar! 答[こた]え berarti jawaban.', 'Correct! 答[こた]え means answer.'],
          ['Pertanyaan adalah 質問[しつもん].', 'Question is 質問[しつもん].'],
          ['Cerita adalah 話[はなし].', 'Story is 話[はなし].'],
          ['Konsultasi adalah 相談[そうだん].', 'Consultation is 相談[そうだん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk ujian berikut.', 'Complete this test instruction.'],
        '次[つぎ]の四[よっ]つの中[なか]から正[ただ]しい（　　）を一[ひと]つ選[えら]んでください。',
        [
          ['答[こた]え', '答[こた]え'],
          ['約束[やくそく]', '約束[やくそく]'],
          ['電話[でんわ]', '電話[でんわ]'],
          ['仲間[なかま]', '仲間[なかま]'],
        ],
        0,
        [
          ['Tepat! 正しい答えを選ぶ berarti memilih jawaban yang benar.', 'Correct! 正しい答えを選ぶ means to choose the right answer.'],
          ['約束 berarti janji.', '約束 means promise.'],
          ['電話 berarti telepon.', '電話 means telephone.'],
          ['仲間 berarti rekan.', '仲間 means companion.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V477',
    meaning: ['lalu; setelah itu; selain itu', 'and then; after that; in addition'],
    usage: [
      'Kata hubung untuk menyambung urutan kejadian berdasarkan waktu ("setelah itu ...") maupun menambahkan daftar barang/informasi ("selain itu ...").',
      'Conjunction used both to sequence events in time ("after that ...") and to add another item to a list ("and also ...").',
    ],
    guide: {
      pos: 'conjunction',
      register: 'neutral',
      collocations: [
        { ja: 'それから〜しました', translation: ['setelah itu, saya melakukan ...', 'after that, I did ...'] },
        { ja: 'それから、もう一[ひと]つ', translation: ['selain itu, satu hal lagi', 'and also, one more thing'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan hari Minggu', 'Recapping Sunday'],
        ja: '午前中[ごぜんちゅう]は映画[えいが]を見[み]ました。それから、友達[ともだち]とカフェでケーキを食[た]べました。',
        translation: ['Pagi hari saya menonton film. Setelah itu, saya makan kue bersama teman di kafe.', 'In the morning I saw a movie. After that, I ate cake at a café with a friend.'],
      },
      {
        context: ['Memesan di restoran', 'Ordering food'],
        ja: 'ラーメンを一[ひと]つと、それから餃子[ぎょうざ]もお願[ねが]いします。',
        translation: ['Saya pesan satu ramen, lalu gyoza juga ya.', 'One bowl of ramen, and also gyoza, please.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk それから.', 'Choose the right meaning for それから.'],
        'それから',
        [
          ['lalu; setelah itu; selain itu', 'and then; after that'],
          ['tetapi; namun', 'but; however'],
          ['oleh karena itu', 'therefore; so'],
          ['bersama-sama', 'together'],
        ],
        0,
        [
          ['Benar! それから berarti lalu / setelah itu / selain itu.', 'Correct! それから means and then / after that.'],
          ['Tetapi/namun adalah でも.', 'But/however is でも.'],
          ['Oleh karena itu adalah だから.', 'Therefore is だから.'],
          ['Bersama-sama adalah 一緒[いっしょ]に.', 'Together is 一緒[いっしょ]に.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi cerita urutan kegiatan sore berikut.', 'Complete this chronological account of an afternoon.'],
        'まず図書館[としょかん]で勉強[べんきょう]しました。（　　）、公園[こうえん]でサッカーをしました。',
        [
          ['それから', 'それから'],
          ['でも', 'でも'],
          ['だから', 'だから'],
          ['別々[べつべつ]に', '別々[べつべつ]に'],
        ],
        0,
        [
          ['Tepat! Menyambung kegiatan pertama lalu kegiatan kedua memakai それから ("setelah itu").', 'Correct! Connecting the first activity to the next uses それから ("after that").'],
          ['でも dipakai untuk pertentangan ("tetapi").', 'でも introduces a contrast ("but").'],
          ['だから dipakai untuk sebab-akibat ("jadi").', 'だから introduces a result ("therefore").'],
          ['別々に adalah kata keterangan ("terpisah").', '別々に is an adverb ("separately").'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V478',
    meaning: ['dan; kemudian; lalu', 'and; and then'],
    usage: [
      'Kata hubung yang menghubungkan dua kalimat sejajar, menambahkan informasi, atau melanjutkan alur cerita ("dan kemudian ..."). Sedikit lebih rapi/tertulis dibanding それから.',
      'Conjunction linking parallel clauses, adding information, or advancing a narrative ("and then ..."). Slightly smoother/more written than それから.',
    ],
    guide: {
      pos: 'conjunction',
      register: 'neutral',
      collocations: [
        { ja: 'そして、ついに', translation: ['dan akhirnya', 'and at last'] },
        { ja: '優[やさ]しくて、そして面白[おもしろ]い', translation: ['baik hati, dan juga menyenangkan', 'kind, and also fun'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan sahabat', 'Describing a friend'],
        ja: '彼女[かのじょ]は歌[うた]が上手[じょうず]です。そして、ダンスもとても得意[とくい]です。',
        translation: ['Dia pandai bernyanyi. Dan dia juga sangat mahir menari.', 'She is good at singing. And she is very skilled at dancing too.'],
      },
      {
        context: ['Suasana pesta', 'Party recap'],
        ja: 'みんなでたくさん話[はな]しました。そして、最後[さいご]に記念[きねん]写真[しゃしん]を撮[と]りました。',
        translation: ['Kami semua banyak mengobrol. Lalu di akhir kami berfoto kenangan bersama.', 'We all talked a lot. And then at the end we took a commemorative photo.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk そして.', 'Choose the right meaning for そして.'],
        'そして',
        [
          ['dan; kemudian', 'and; and then'],
          ['tetapi', 'but; however'],
          ['jadi; karena itu', 'so; therefore'],
          ['masing-masing', 'separately'],
        ],
        0,
        [
          ['Benar! そして berarti dan / kemudian.', 'Correct! そして means and / and then.'],
          ['Tetapi adalah でも.', 'But is でも.'],
          ['Jadi/oleh karena itu adalah だから.', 'So/therefore is だから.'],
          ['Masing-masing adalah 別々[べつべつ]に.', 'Separately is 別々[べつべつ]に.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi dua kalimat yang saling menambahkan pujian berikut.', 'Complete these two parallel sentences praising a restaurant.'],
        'このお店[みせ]は料理[りょうり]がおいしいです。（　　）、店員[てんいん]さんもとても親切[しんせつ]です。',
        [
          ['そして', 'そして'],
          ['でも', 'でも'],
          ['だから', 'だから'],
          ['一緒[いっしょ]に', '一緒[いっしょ]に'],
        ],
        0,
        [
          ['Tepat! Menambahkan hal positif kedua yang sejajar memakai そして ("dan juga").', 'Correct! Adding a second positive point uses そして ("and").'],
          ['でも dipakai jika kalimat kedua berlawanan/negatif.', 'でも is used for contrasting points.'],
          ['だから menyatakan sebab-akibat, sedangkan makanan enak bukan penyebab staf ramah.', 'だから marks cause-and-effect, which does not apply here.'],
          ['一緒に berarti bersama-sama.', '一緒に means together.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V479',
    meaning: ['tetapi; namun; tapi', 'but; however'],
    usage: [
      'Kata hubung pertentangan paling umum dalam percakapan sehari-hari, diletakkan di awal kalimat kedua (untuk ragam tulis/formal gunakan しかし).',
      'The most common conversational conjunction for contrast, placed at the start of the second sentence (formal written equivalent: しかし).',
    ],
    guide: {
      pos: 'conjunction',
      register: 'neutral',
      collocations: [
        { ja: 'でも、大丈夫[だいじょうぶ]です', translation: ['tapi tidak apa-apa kok', 'but it is all right'] },
        { ja: 'でも、楽[たの]しかった', translation: ['tetapi sangat menyenangkan', 'but it was fun'] },
      ],
    },
    examples: [
      {
        context: ['Menceritakan pendakian', 'Talking about a hike'],
        ja: '山道[やまみち]は長[なが]くて少[すこ]し疲[つか]れました。でも、景色[けしき]が最高[さいこう]でした。',
        translation: ['Jalan gunungnya panjang sehingga agak melelahkan. Namun pemandangannya luar biasa.', 'The mountain trail was long and a bit tiring. Still, the scenery was amazing.'],
      },
      {
        context: ['Belajar bahasa Jepang', 'Studying Japanese'],
        ja: '漢字[かんじ]を覚[おぼ]えるのは難[むずか]しいです。でも、読[よ]めるようになるととても楽[たの]しいです。',
        translation: ['Menghafal kanji itu sulit. Tetapi begitu bisa membacanya, rasanya sangat menyenangkan.', 'Memorizing kanji is hard. However, once you can read it, it is really fun.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk でも di awal kalimat.', 'Choose the right meaning for でも at the start of a sentence.'],
        'でも',
        [
          ['tetapi; namun', 'but; however'],
          ['jadi; oleh karena itu', 'so; therefore'],
          ['setelah itu', 'after that'],
          ['dan juga', 'and also'],
        ],
        0,
        [
          ['Benar! でも di awal kalimat berarti tetapi / namun.', 'Correct! でも at the start of a sentence means but / however.'],
          ['Jadi / oleh karena itu adalah だから.', 'So / therefore is だから.'],
          ['Setelah itu adalah それから.', 'After that is それから.'],
          ['Dan juga adalah そして.', 'And also is そして.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata hubung pertentangan yang tepat untuk dua kalimat berikut.', 'Choose the right contrasting conjunction for these two sentences.'],
        '今日[きょう]は雨[あめ]が降[ふ]っています。（　　）、あまり寒[さむ]くありません。',
        [
          ['でも', 'でも'],
          ['だから', 'だから'],
          ['それから', 'それから'],
          ['そして', 'そして'],
        ],
        0,
        [
          ['Tepat! Hujan biasanya dingin, namun kalimat kedua menyatakan "tidak terlalu dingin" → pakai でも.', 'Correct! Rain is usually chilly, yet the second clause says "not very cold" → use でも.'],
          ['だから menyatakan sebab-akibat.', 'だから expresses cause and effect.'],
          ['それから menyatakan urutan waktu.', 'それから shows time sequence.'],
          ['そして menghubungkan hal sejajar.', 'そして adds a parallel point.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V480',
    meaning: ['jadi; oleh karena itu; maka dari itu', 'so; therefore'],
    usage: [
      'Kata hubung sebab-akibat di awal kalimat kedua: kalimat 1 adalah penyebab, kalimat 2 adalah hasilnya. Dalam situasi sangat sopan/formal, gunakan ですから.',
      'Cause-and-effect conjunction opening the second sentence: sentence 1 is the reason, sentence 2 is the result. Polite/formal equivalent: ですから.',
    ],
    guide: {
      pos: 'conjunction',
      register: 'neutral',
      collocations: [
        { ja: 'だから、安心[あんしん]して', translation: ['jadi, tenang saja', 'so do not worry'] },
        { ja: 'だから行[い]きませんでした', translation: ['karena itu saya tidak pergi', 'so I did not go'] },
      ],
      nuance: [
        {
          compareTerm: 'ですから',
          compareReading: 'ですから',
          diff: [
            'だから = bentuk santai/biasa (sesama teman); ですから = bentuk sopan untuk guru, atasan, atau pidato formal.',
            'だから = casual/everyday (with friends); ですから = polite equivalent for teachers, bosses, or formal speech.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Berangkat lebih pagi', 'Leaving early'],
        ja: '明日[あした]は大切[たいせつ]なテストがあります。だから、今夜[こんや]は早[はや]く寝[ね]ます。',
        translation: ['Besok ada ujian penting. Jadi, malam ini saya tidur lebih awal.', 'I have an important test tomorrow. Therefore, I am going to bed early tonight.'],
      },
      {
        context: ['Membawa payung', 'Bringing an umbrella'],
        ja: '天気[てんき]予報[よほう]で夕方[ゆうがた]から雨[あめ]だと言[い]っていました。だから、傘[かさ]を持[も]って行[い]きます。',
        translation: ['Prakiraan cuaca bilang mulai sore akan hujan. Maka dari itu saya membawa payung.', 'The weather forecast said it will rain from evening. So I am taking an umbrella.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk だから.', 'Choose the right meaning for だから.'],
        'だから',
        [
          ['jadi; oleh karena itu', 'so; therefore'],
          ['tetapi; namun', 'but; however'],
          ['setelah itu', 'after that'],
          ['bersama-sama', 'together'],
        ],
        0,
        [
          ['Benar! だから menyatakan hasil/kesimpulan ("jadi / oleh karena itu").', 'Correct! だから introduces a consequence ("so / therefore").'],
          ['Tetapi/namun adalah でも.', 'But/however is でも.'],
          ['Setelah itu adalah それから.', 'After that is それから.'],
          ['Bersama-sama adalah 一緒[いっしょ]に.', 'Together is 一緒[いっしょ]に.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata hubung sebab-akibat yang tepat untuk dua kalimat berikut.', 'Choose the right cause-and-effect conjunction for these two sentences.'],
        '駅[えき]まで走[はし]って行[い]きました。（　　）、電車[でんしゃ]に間[ま]に合[あ]いました。',
        [
          ['だから', 'だから'],
          ['でも', 'でも'],
          ['別々[べつべつ]に', '別々[べつべつ]に'],
          ['一緒[いっしょ]に', '一緒[いっしょ]に'],
        ],
        0,
        [
          ['Tepat! Berlari ke stasiun (sebab) → だから (hasilnya) sempat naik kereta.', 'Correct! Running to the station (cause) → だから (so) made the train in time.'],
          ['でも dipakai untuk hasil berlawanan (misalnya ketinggalan kereta).', 'でも would fit an opposite outcome (like missing the train).'],
          ['別々に berarti secara terpisah.', '別々に means separately.'],
          ['一緒に berarti bersama-sama.', '一緒に means together.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
