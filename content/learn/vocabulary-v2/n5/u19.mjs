// JLPT N5 Unit 19 — Kesehatan dan bantuan (Health and Help)
// Single-source bilingual authored module (40 items: V721–V760).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V721',
    meaning: ['tubuh; badan', 'body; health'],
    usage: [
      'Menyebut tubuh fisik maupun kondisi kesehatan seseorang (体にいい = baik untuk kesehatan; お体に気をつけて = jaga kesehatan Anda).',
      'Refers both to the physical body and a person’s health (体にいい = good for your health; お体に気をつけて = please take care of yourself).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '体[からだ]にいい', translation: ['baik untuk kesehatan tubuh', 'good for one’s health'] },
        { ja: '体[からだ]を動[うご]かす', translation: ['menggerakkan badan / berolahraga', 'to exercise / move one’s body'] },
      ],
      kanjiLinks: [{ character: '体', meaning: ['tubuh; badan', 'body'] }],
    },
    examples: [
      {
        context: ['Gaya hidup sehat', 'Healthy lifestyle'],
        ja: '毎日[まいにち]野菜[やさい]を食[た]べることは体[からだ]にいいです。',
        translation: ['Makan sayur setiap hari itu baik untuk tubuh.', 'Eating vegetables every day is good for your body.'],
      },
      {
        context: ['Mendoakan teman sakit', 'Wishing a friend well'],
        ja: '寒[さむ]くなってきましたから、どうぞお体[からだ]に気[き]をつけてください。',
        translation: ['Cuaca mulai dingin, jadi mohon jaga kesehatan Anda baik-baik.', 'It has been getting cold, so please take good care of your health.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 体[からだ].', 'Choose the right meaning for 体[からだ].'],
        '体[からだ]',
        [
          ['tubuh; badan', 'body'],
          ['kepala', 'head'],
          ['wajah', 'face'],
          ['punggung', 'back'],
        ],
        0,
        [
          ['Benar! 体[からだ] berarti tubuh atau badan.', 'Correct! 体[からだ] means body.'],
          ['Kepala adalah 頭[あたま].', 'Head is 頭[あたま].'],
          ['Wajah adalah 顔[かお].', 'Face is 顔[かお].'],
          ['Punggung adalah 背中[せなか].', 'Back is 背中[せなか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berolahraga ringan setiap pagi.', 'Complete this sentence about light morning exercise.'],
        '毎朝[まいあさ]ストレッチをして、（　）を柔[やわ]らかくしています。',
        [
          ['体[からだ]', '体[からだ]'],
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['診察[しんさつ]', '診察[しんさつ]'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
        ],
        0,
        [
          ['Tepat! 体を柔らかくする berarti melenturkan tubuh.', 'Correct! 体を柔らかくする means making one’s body flexible.'],
          ['薬局 berarti apotek.', '薬局 means pharmacy.'],
          ['診察 berarti pemeriksaan dokter.', '診察 means medical examination.'],
          ['休憩 berarti istirahat.', '休憩 means break/rest.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V722',
    meaning: ['kepala', 'head'],
    usage: [
      'Menyebut bagian tubuh kepala (頭が痛い = sakit kepala) sekaligus kecerdasan/pikiran (頭がいい = pintar/cerdas).',
      'Refers both to the head (頭が痛い = to have a headache) and intelligence/mind (頭がいい = smart/clever).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '頭[あたま]が痛[いた]い', translation: ['sakit kepala', 'to have a headache'] },
        { ja: '頭[あたま]がいい', translation: ['pintar; cerdas', 'smart; bright'] },
      ],
      kanjiLinks: [{ character: '頭', meaning: ['kepala', 'head'] }],
    },
    examples: [
      {
        context: ['Kurang tidur', 'Lack of sleep'],
        ja: 'きのうあまり寝[ね]なかったので、今朝[けさ]は頭[あたま]が痛[いた]いです。',
        translation: ['Karena semalam kurang tidur, pagi ini kepala saya sakit.', 'I did not sleep much last night, so I have a headache this morning.'],
      },
      {
        context: ['Memuji teman', 'Complimenting a classmate'],
        ja: 'ユキさんは説明[せつめい]が上手[じょうず]で、本当[ほんとう]に頭[あたま]がいいですね。',
        translation: ['Yuki pandai menjelaskan dan sungguh cerdas ya.', 'Yuki explains things so well and is really smart.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 頭[あたま].', 'Choose the right meaning for 頭[あたま].'],
        '頭[あたま]',
        [
          ['kepala', 'head'],
          ['wajah', 'face'],
          ['leher', 'neck'],
          ['bahu', 'shoulder'],
        ],
        0,
        [
          ['Benar! 頭[あたま] berarti kepala.', 'Correct! 頭[あたま] means head.'],
          ['Wajah adalah 顔[かお].', 'Face is 顔[かお].'],
          ['Leher adalah 首[くび].', 'Neck is 首[くび].'],
          ['Bahu adalah 肩[かた].', 'Shoulder is 肩[かた].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi keluhan pasien di klinik berikut.', 'Complete this patient’s complaint at a clinic.'],
        '熱[ねつ]があって、（　）がずきずき痛[いた]みます。',
        [
          ['頭[あたま]', '頭[あたま]'],
          ['薬[くすり]', '薬[くすり]'],
          ['風邪[かぜ]', '風邪[かぜ]'],
          ['医療[いりょう]', '医療[いりょう]'],
        ],
        0,
        [
          ['Benar! 頭がずきずき痛みます berarti kepala terasa berdenyut-denyut sakit.', 'Correct! 頭がずきずき痛みます means my head is throbbing with pain.'],
          ['薬 berarti obat.', '薬 means medicine.'],
          ['風邪 berarti pilek/masuk angin.', '風邪 means a cold.'],
          ['医療 berarti layanan medis.', '医療 means medical care.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V723',
    meaning: ['wajah; muka', 'face'],
    usage: [
      'Bagian wajah seseorang (顔を洗う = mencuci muka). Juga dipakai untuk ekspresi rona wajah saat kurang sehat (顔色が悪い = wajahnya pucat).',
      'A person’s face (顔を洗う = to wash one’s face). Also used when checking someone’s complexion when unwell (顔色が悪い = looking pale).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '顔[かお]を洗[あら]う', translation: ['mencuci muka', 'to wash one’s face'] },
        { ja: '顔色[かおいろ]が悪[わる]い', translation: ['wajah tampak pucat', 'to look pale'] },
      ],
      kanjiLinks: [{ character: '顔', meaning: ['wajah; ekspresi', 'face'] }],
    },
    examples: [
      {
        context: ['Pagi hari', 'Morning routine'],
        ja: '朝[あさ]起[お]きたら、冷[つめ]たい水[みず]で顔[かお]を洗[あら]います。',
        translation: ['Begitu bangun pagi, saya mencuci muka dengan air dingin.', 'When I wake up in the morning, I wash my face with cold water.'],
      },
      {
        context: ['Mengkhawatirkan rekan kerja', 'Checking on a coworker'],
        ja: '大丈夫[だいじょうぶ]ですか。顔色[かおいろ]が少[すこ]し悪[わる]いですよ。',
        translation: ['Apakah Anda baik-baik saja? Wajah Anda kelihatan agak pucat lho.', 'Are you okay? You look a little pale.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 顔[かお].', 'Choose the right meaning for 顔[かお].'],
        '顔[かお]',
        [
          ['wajah; muka', 'face'],
          ['mata', 'eye'],
          ['mulut', 'mouth'],
          ['telinga', 'ear'],
        ],
        0,
        [
          ['Benar! 顔[かお] berarti wajah atau muka.', 'Correct! 顔[かお] means face.'],
          ['Mata adalah 目[め].', 'Eye is 目[め].'],
          ['Mulut adalah 口[くち].', 'Mouth is 口[くち].'],
          ['Telinga adalah 耳[みみ].', 'Ear is 耳[みみ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mengingat kenalan lama.', 'Complete this sentence about remembering an old acquaintance.'],
        '名前[なまえ]は忘[わす]れましたが、その人[ひと]の（　）はよく覚[おぼ]えています。',
        [
          ['顔[かお]', '顔[かお]'],
          ['咳[せき]', '咳[せき]'],
          ['熱[ねつ]', '熱[ねつ]'],
          ['疲[つか]れ', '疲[つか]れ'],
        ],
        0,
        [
          ['Tepat! 名前は忘れたが顔は覚えている berarti lupa namanya tetapi ingat wajahnya.', 'Correct! Forgetting someone’s name while remembering their 顔 (face) is a classic expression.'],
          ['咳 berarti batuk.', '咳 means cough.'],
          ['熱 berarti demam.', '熱 means fever.'],
          ['疲れ berarti kelelahan.', '疲れ means fatigue.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V724',
    meaning: ['mata', 'eye'],
    usage: [
      'Menyebut organ mata (目が疲れる = mata lelah; 目が悪い = penglihatan kurang baik). Juga dipakai pada ungkapan 目が覚める (terbangun dari tidur).',
      'Refers to the eyes (目が疲れる = eyes get tired; 目が悪い = poor eyesight). Also appears in the expression 目が覚める (to wake up).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '目[め]が疲[つか]れる', translation: ['mata lelah', 'eyes get tired'] },
        { ja: '目[め]が悪[わる]い', translation: ['penglihatan kurang baik', 'poor eyesight'] },
      ],
      kanjiLinks: [{ character: '目', meaning: ['mata; pandangan', 'eye'] }],
    },
    examples: [
      {
        context: ['Bekerja di depan layar', 'Working at a screen'],
        ja: 'ずっとパソコンを見[み]ていたので、目[め]がとても疲[つか]れました。',
        translation: ['Karena terus menatap komputer, mata saya sangat lelah.', 'I have been looking at my computer nonstop, so my eyes are really tired.'],
      },
      {
        context: ['Memakai kacamata', 'Wearing glasses'],
        ja: '私[わたし]は目[め]が悪[わる]いので、運転[うんてん]するとき眼鏡[めがね]をかけます。',
        translation: ['Karena penglihatan saya kurang baik, saya memakai kacamata saat menyetir.', 'Because my eyesight is poor, I wear glasses when I drive.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 目[め].', 'Choose the right meaning for 目[め].'],
        '目[め]',
        [
          ['mata', 'eye'],
          ['telinga', 'ear'],
          ['hidung', 'nose'],
          ['mulut', 'mouth'],
        ],
        0,
        [
          ['Benar! 目[め] berarti mata.', 'Correct! 目[め] means eye.'],
          ['Telinga adalah 耳[みみ].', 'Ear is 耳[みみ].'],
          ['Hidung adalah 鼻[はな].', 'Nose is 鼻[はな].'],
          ['Mulut adalah 口[くち].', 'Mouth is 口[くち].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang beristirahat setelah membaca lama.', 'Complete this sentence about resting after reading for a long time.'],
        '少[すこ]し（　）を閉[と]じて、五分間[ごふんかん]休[やす]みましょう。',
        [
          ['目[め]', '目[め]'],
          ['耳[みみ]', '耳[みみ]'],
          ['鼻[はな]', '鼻[はな]'],
          ['足[あし]', '足[あし]'],
        ],
        0,
        [
          ['Tepat! 目を閉じる berarti memejamkan mata.', 'Correct! 目を閉じる means to close one’s eyes.'],
          ['耳 (telinga) tidak dipejamkan dengan 閉じる.', '耳 (ears) does not pair with 閉じる.'],
          ['鼻 berarti hidung.', '鼻 means nose.'],
          ['足 berarti kaki.', '足 means foot/leg.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V725',
    meaning: ['telinga', 'ear'],
    usage: [
      'Organ pendengaran (耳が痛い = telinga sakit; 耳がいい = pendengarannya tajam).',
      'The ear (耳が痛い = ear hurts; 耳がいい = to have good hearing / a good ear).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '耳[みみ]が痛[いた]い', translation: ['telinga sakit', 'to have an earache'] },
        { ja: '耳[みみ]が遠[とお]い', translation: ['pendengaran berkurang', 'hard of hearing'] },
      ],
      kanjiLinks: [{ character: '耳', meaning: ['telinga', 'ear'] }],
    },
    examples: [
      {
        context: ['Naik pesawat', 'On an airplane'],
        ja: '飛行機[ひこうき]が着陸[ちゃくりく]するとき、少[すこ]し耳[みみ]が痛[いた]くなりました。',
        translation: ['Saat pesawat mendarat, telinga saya terasa agak sakit.', 'When the plane landed, my ears hurt a little.'],
      },
      {
        context: ['Menjaga pendengaran', 'Protecting hearing'],
        ja: '大[おお]きい音[おと]で音楽[おんがく]を聞[き]きすぎると、耳[みみ]によくありません。',
        translation: ['Mendengarkan musik terlalu keras tidak baik untuk telinga.', 'Listening to music too loudly is not good for your ears.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 耳[みみ].', 'Choose the right meaning for 耳[みみ].'],
        '耳[みみ]',
        [
          ['telinga', 'ear'],
          ['mata', 'eye'],
          ['hidung', 'nose'],
          ['leher', 'neck'],
        ],
        0,
        [
          ['Benar! 耳[みみ] berarti telinga.', 'Correct! 耳[みみ] means ear.'],
          ['Mata adalah 目[め].', 'Eye is 目[め].'],
          ['Hidung adalah 鼻[はな].', 'Nose is 鼻[はな].'],
          ['Leher adalah 首[くび].', 'Neck is 首[くび].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang hewan kelinci berikut.', 'Complete this sentence about a rabbit.'],
        'うさぎは長[なが]い（　）がかわいらしい動物[どうぶつ]です。',
        [
          ['耳[みみ]', '耳[みみ]'],
          ['口[くち]', '口[くち]'],
          ['指[ゆび]', '指[ゆび]'],
          ['肩[かた]', '肩[かた]'],
        ],
        0,
        [
          ['Tepat! Kelinci memiliki telinga panjang (長い耳).', 'Correct! Rabbits have long ears (長い耳).'],
          ['口 berarti mulut.', '口 means mouth.'],
          ['指 berarti jari.', '指 means finger.'],
          ['肩 berarti bahu.', '肩 means shoulder.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V726',
    meaning: ['mulut', 'mouth'],
    usage: [
      'Menyebut bagian tubuh mulut (口を開ける = membuka mulut). Dalam kata majemuk juga berarti pintu masuk/keluar seperti 入口 (いりぐち) dan 出口 (でぐち).',
      'Refers to the mouth (口を開ける = to open one’s mouth). In compounds it also means an opening or entrance/exit, as in 入口 and 出口.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '口[くち]を開[あ]ける', translation: ['membuka mulut', 'to open one’s mouth'] },
        { ja: '口[くち]を閉[と]じる', translation: ['menutup mulut', 'to close one’s mouth'] },
      ],
      kanjiLinks: [{ character: '口', meaning: ['mulut; pintu', 'mouth; opening'] }],
    },
    examples: [
      {
        context: ['Di dokter gigi', 'At the dentist'],
        ja: '歯医者[はいしゃ]さんに「大[おお]きく口[くち]を開[あ]けてください」と言[い]われました。',
        translation: ['Dokter gigi meminta saya, "Silakan buka mulut lebar-lebar."', 'The dentist told me, "Please open your mouth wide."'],
      },
      {
        context: ['Etiket saat batuk', 'Cough etiquette'],
        ja: '咳[せき]やくしゃみをするときは、ハンカチで口[くち]を覆[おお]いましょう。',
        translation: ['Saat batuk atau bersin, tutuplah mulut dengan saputangan.', 'When coughing or sneezing, cover your mouth with a handkerchief.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 口[くち].', 'Choose the right meaning for 口[くち].'],
        '口[くち]',
        [
          ['mulut', 'mouth'],
          ['hidung', 'nose'],
          ['tangan', 'hand'],
          ['wajah', 'face'],
        ],
        0,
        [
          ['Benar! 口[くち] berarti mulut.', 'Correct! 口[くち] means mouth.'],
          ['Hidung adalah 鼻[はな].', 'Nose is 鼻[はな].'],
          ['Tangan adalah 手[て].', 'Hand is 手[て].'],
          ['Wajah adalah 顔[かお].', 'Face is 顔[かお].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi perintah dokter saat memeriksa tenggorokan.', 'Complete the doctor’s instruction when checking a throat.'],
        'のどを見[み]ますので、少[すこ]し（　）を開[あ]けて「あー」と言[い]ってください。',
        [
          ['口[くち]', '口[くち]'],
          ['目[め]', '目[め]'],
          ['耳[みみ]', '耳[みみ]'],
          ['手[て]', '手[て]'],
        ],
        0,
        [
          ['Tepat! Dokter meminta pasien membuka mulut (口を開ける) untuk memeriksa tenggorokan.', 'Correct! The doctor asks you to open your mouth (口を開ける) to check your throat.'],
          ['目 berarti mata.', '目 means eye.'],
          ['耳 berarti telinga.', '耳 means ear.'],
          ['手 berarti tangan.', '手 means hand.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V727',
    meaning: ['hidung', 'nose'],
    usage: [
      'Organ hidung; sering muncul saat gejala pilek seperti 鼻が出る (hidung meler) atau 鼻が詰まる (hidung tersumbat). Perhatikan bunyinya sama dengan 花 (bunga), berbeda kanji dan aksen.',
      'The nose; frequently appears with cold symptoms such as 鼻が出る (runny nose) or 鼻が詰まる (stuffy nose). Same reading as 花 (flower), differing in kanji and pitch.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '鼻[はな]が詰[つ]まる', translation: ['hidung tersumbat', 'to have a stuffy nose'] },
        { ja: '鼻[はな]をかむ', translation: ['membuang ingus', 'to blow one’s nose'] },
      ],
      trap: {
        wrong: 'はな↓ (odaka) untuk hidung',
        right: 'はな (heiban datar) = hidung; はな↓ (odaka) = bunga',
        note: [
          'Dalam aksen Tokyo, 鼻 (hidung) bernada datar heiban (はなが), sedangkan 花 (bunga) turun pada partikelnya (はな↓が).',
          'In Tokyo pitch accent, 鼻 (nose) is flat heiban (はなが), while 花 (flower) drops on the following particle (はな↓が).',
        ],
      },
      kanjiLinks: [{ character: '鼻', meaning: ['hidung', 'nose'] }],
    },
    examples: [
      {
        context: ['Sedang pilek', 'Having a cold'],
        ja: '風邪[かぜ]をひいて、今朝[けさ]から鼻[はな]が詰[つ]まっています。',
        translation: ['Saya kena pilek dan sejak pagi hidung saya tersumbat.', 'I caught a cold and my nose has been stuffy since this morning.'],
      },
      {
        context: ['Musim serbuk bunga', 'Pollen season'],
        ja: '春[はる]になると、くしゃみが出[で]て鼻[はな]がむずむずします。',
        translation: ['Saat musim semi tiba, saya bersin-bersin dan hidung terasa gatal.', 'When spring arrives, I sneeze and my nose feels itchy.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 鼻[はな].', 'Choose the right meaning for 鼻[はな].'],
        '鼻[はな]',
        [
          ['hidung', 'nose'],
          ['mulut', 'mouth'],
          ['bahu', 'shoulder'],
          ['lengan', 'arm'],
        ],
        0,
        [
          ['Benar! 鼻[はな] berarti hidung.', 'Correct! 鼻[はな] means nose.'],
          ['Mulut adalah 口[くち].', 'Mouth is 口[くち].'],
          ['Bahu adalah 肩[かた].', 'Shoulder is 肩[かた].'],
          ['Lengan adalah 腕[うで].', 'Arm is 腕[うで].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang gejala pilek saat musim dingin.', 'Complete this sentence about cold symptoms in winter.'],
        'ティッシュをください。（　）をかみたいです。',
        [
          ['鼻[はな]', '鼻[はな]'],
          ['耳[みみ]', '耳[みみ]'],
          ['首[くび]', '首[くび]'],
          ['背中[せなか]', '背中[せなか]'],
        ],
        0,
        [
          ['Tepat! 鼻をかむ adalah ungkapan alami untuk membuang ingus dengan tisu.', 'Correct! 鼻をかむ is the natural idiom for blowing one’s nose.'],
          ['耳 berarti telinga.', '耳 means ear.'],
          ['首 berarti leher.', '首 means neck.'],
          ['背中 berarti punggung.', '背中 means back.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V728',
    meaning: ['leher', 'neck'],
    usage: [
      'Bagian leher (首が痛い = leher sakit; 首にマフラーを巻く = melilitkan syal di leher). Juga muncul pada kata pergelangan tangan 手首 (てくび) dan pergelangan kaki 足首 (あしくび).',
      'The neck (首が痛い = stiff/sore neck; 首にマフラーを巻く = to wrap a scarf around one’s neck). Also forms 手首 (wrist) and 足首 (ankle).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '首[くび]が痛[いた]い', translation: ['leher sakit / pegal', 'stiff/sore neck'] },
        { ja: '首[くび]にマフラーを巻[ま]く', translation: ['melilitkan syal di leher', 'to wrap a scarf around one’s neck'] },
      ],
      kanjiLinks: [{ character: '首', meaning: ['leher; kepala', 'neck'] }],
    },
    examples: [
      {
        context: ['Salah bantal', 'Slept awkwardly'],
        ja: '枕[まくら]が高[たか]すぎたのか、朝[あさ]から首[くび]が痛[いた]いです。',
        translation: ['Entah karena bantal terlalu tinggi, sejak pagi leher saya sakit.', 'Maybe my pillow was too high, because my neck has hurt since morning.'],
      },
      {
        context: ['Berangkat di musim dingin', 'Heading out in winter'],
        ja: '風[かぜ]が冷[つめ]たいので、首[くび]にマフラーを巻[ま]いて行[い]きました。',
        translation: ['Karena anginnya dingin, saya melilitkan syal di leher sebelum pergi.', 'The wind was chilly, so I wrapped a scarf around my neck before leaving.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 首[くび].', 'Choose the right meaning for 首[くび].'],
        '首[くび]',
        [
          ['leher', 'neck'],
          ['bahu', 'shoulder'],
          ['punggung', 'back'],
          ['jari', 'finger'],
        ],
        0,
        [
          ['Benar! 首[くび] berarti leher.', 'Correct! 首[くび] means neck.'],
          ['Bahu adalah 肩[かた].', 'Shoulder is 肩[かた].'],
          ['Punggung adalah 背中[せなか].', 'Back is 背中[せなか].'],
          ['Jari adalah 指[ゆび].', 'Finger is 指[ゆび].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melihat layar ponsel terlalu lama.', 'Complete this sentence about looking down at a phone too long.'],
        '下[した]を向[む]いてスマホばかり見[み]ていると、（　）が凝[こ]りますよ。',
        [
          ['首[くび]', '首[くび]'],
          ['足[あし]', '足[あし]'],
          ['口[くち]', '口[くち]'],
          ['耳[みみ]', '耳[みみ]'],
        ],
        0,
        [
          ['Tepat! Menunduk terus membuat 首 (leher) kaku/pegal.', 'Correct! Looking down nonstop makes your 首 (neck) stiff.'],
          ['足 berarti kaki.', '足 means foot/leg.'],
          ['口 berarti mulut.', '口 means mouth.'],
          ['耳 berarti telinga.', '耳 means ear.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V729',
    meaning: ['bahu; pundak', 'shoulder'],
    usage: [
      'Bagian bahu/pundak. Ungkapan paling populer di Jepang adalah 肩が凝る (かたがこる = bahu pegal/kaku akibat kerja meja).',
      'The shoulder. One of the most common health phrases in Japan is 肩が凝る (かたがこる = to have stiff shoulders from desk work).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '肩[かた]が凝[こ]る', translation: ['bahu pegal / kaku', 'to have stiff shoulders'] },
        { ja: '肩[かた]をたたく', translation: ['menepuk bahu', 'to tap someone’s shoulder'] },
      ],
      kanjiLinks: [{ character: '肩', meaning: ['bahu', 'shoulder'] }],
    },
    examples: [
      {
        context: ['Kerja lembur', 'Long desk session'],
        ja: '一日中[いちにちじゅう]パソコンに向[む]かっていたので、肩[かた]がすごく凝[こ]りました。',
        translation: ['Karena seharian menghadap komputer, bahu saya jadi sangat pegal.', 'I sat at the computer all day, so my shoulders got terribly stiff.'],
      },
      {
        context: ['Membawa tas berat', 'Carrying a heavy bag'],
        ja: '重[おも]いバッグをずっと右[みぎ]の肩[かた]にかけていて、痛[いた]くなりました。',
        translation: ['Saya terus menyampirkan tas berat di bahu kanan sehingga terasa sakit.', 'I carried a heavy bag on my right shoulder the whole time and it started to hurt.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 肩[かた].', 'Choose the right meaning for 肩[かた].'],
        '肩[かた]',
        [
          ['bahu; pundak', 'shoulder'],
          ['lengan', 'arm'],
          ['leher', 'neck'],
          ['punggung', 'back'],
        ],
        0,
        [
          ['Benar! 肩[かた] berarti bahu atau pundak.', 'Correct! 肩[かた] means shoulder.'],
          ['Lengan adalah 腕[うで].', 'Arm is 腕[うで].'],
          ['Leher adalah 首[くび].', 'Neck is 首[くび].'],
          ['Punggung adalah 背中[せなか].', 'Back is 背中[せなか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memanggil teman dari belakang.', 'Complete this sentence about getting a friend’s attention from behind.'],
        '後[うし]ろから友達[ともだち]の（　）を軽[かる]くたたいて呼[よ]びました。',
        [
          ['肩[かた]', '肩[かた]'],
          ['鼻[はな]', '鼻[はな]'],
          ['目[め]', '目[め]'],
          ['口[くち]', '口[くち]'],
        ],
        0,
        [
          ['Tepat! 肩を軽くたたく berarti menepuk bahu dengan pelan.', 'Correct! 肩を軽くたたく means to lightly tap someone’s shoulder.'],
          ['鼻 berarti hidung.', '鼻 means nose.'],
          ['目 berarti mata.', '目 means eye.'],
          ['口 berarti mulut.', '口 means mouth.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V730',
    meaning: ['lengan', 'arm'],
    usage: [
      'Menyebut bagian lengan dari bahu hingga pergelangan tangan (腕時計 = jam tangan, harfiah "jam lengan"). Juga bisa bermakna keterampilan memasak/keahlian (料理の腕).',
      'The arm from shoulder to wrist (腕時計 = wristwatch). Figuratively also means skill or craft (料理の腕 = cooking skill).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '腕[うで]が痛[いた]い', translation: ['lengan terasa sakit', 'my arm hurts'] },
        { ja: '腕時計[うでどけい]', translation: ['jam tangan', 'wristwatch'] },
      ],
      kanjiLinks: [{ character: '腕', meaning: ['lengan; keahlian', 'arm; skill'] }],
    },
    examples: [
      {
        context: ['Seusai olahraga', 'After playing tennis'],
        ja: 'きのうテニスをしすぎて、右[みぎ]の腕[うで]が筋肉痛[きんにくつう]です。',
        translation: ['Karena kemarin terlalu banyak main tenis, lengan kanan saya pegal otot.', 'I played too much tennis yesterday, so my right arm is sore.'],
      },
      {
        context: ['Di klinik', 'At a clinic'],
        ja: '予防接種[よぼうせっしゅ]のあと、少[すこ]し腕[うで]が痛[いた]みました。',
        translation: ['Setelah vaksinasi, lengan saya terasa agak nyeri.', 'My arm ached a little after the vaccination.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 腕[うで].', 'Choose the right meaning for 腕[うで].'],
        '腕[うで]',
        [
          ['lengan', 'arm'],
          ['tangan', 'hand'],
          ['jari', 'finger'],
          ['kaki', 'foot; leg'],
        ],
        0,
        [
          ['Benar! 腕[うで] berarti lengan.', 'Correct! 腕[うで] means arm.'],
          ['Tangan adalah 手[て].', 'Hand is 手[て].'],
          ['Jari adalah 指[ゆび].', 'Finger is 指[ゆび].'],
          ['Kaki adalah 足[あし].', 'Foot/leg is 足[あし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memakai jam tangan.', 'Complete this sentence about wearing a watch.'],
        'テストの時間[じかん]が分[わ]かるように、左[ひだり]の（　）に時計[とけい]をしました。',
        [
          ['腕[うで]', '腕[うで]'],
          ['顔[かお]', '顔[かお]'],
          ['背中[せなか]', '背中[せなか]'],
          ['耳[みみ]', '耳[みみ]'],
        ],
        0,
        [
          ['Benar! Jam tangan dipakai di 腕 (lengan/pergelangan).', 'Correct! A watch is worn on the 腕 (arm/wrist).'],
          ['顔 berarti wajah.', '顔 means face.'],
          ['背中 berarti punggung.', '背中 means back.'],
          ['耳 berarti telinga.', '耳 means ear.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V731',
    meaning: ['tangan', 'hand'],
    usage: [
      'Menyebut tangan (手を洗う = mencuci tangan; 手を上げる = mengangkat tangan). Juga membentuk ungkapan seperti 手を貸す (membantu) dan 手伝う (menolong).',
      'The hand (手を洗う = to wash one’s hands; 手を上げる = to raise one’s hand). Also appears in 手を貸す (to lend a hand) and 手伝う (to help).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '手[て]を洗[あら]う', translation: ['mencuci tangan', 'to wash one’s hands'] },
        { ja: '手[て]を上[あ]げる', translation: ['mengangkat tangan', 'to raise one’s hand'] },
      ],
      kanjiLinks: [{ character: '手', meaning: ['tangan', 'hand'] }],
    },
    examples: [
      {
        context: ['Pulang ke rumah', 'Returning home'],
        ja: '外[そと]から帰[かえ]ったら、すぐ石[せっ]けんで手[て]を洗[あら]います。',
        translation: ['Begitu pulang dari luar, saya langsung mencuci tangan dengan sabun.', 'As soon as I get home from outside, I wash my hands with soap.'],
      },
      {
        context: ['Di ruang kelas', 'In class'],
        ja: '質問[しつもん]がある人[ひと]は、手[て]を上[あ]げてください。',
        translation: ['Yang punya pertanyaan, silakan angkat tangan.', 'Anyone who has a question, please raise your hand.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 手[て].', 'Choose the right meaning for 手[て].'],
        '手[て]',
        [
          ['tangan', 'hand'],
          ['kaki', 'foot; leg'],
          ['jari', 'finger'],
          ['bahu', 'shoulder'],
        ],
        0,
        [
          ['Benar! 手[て] berarti tangan.', 'Correct! 手[て] means hand.'],
          ['Kaki adalah 足[あし].', 'Foot/leg is 足[あし].'],
          ['Jari adalah 指[ゆび].', 'Finger is 指[ゆび].'],
          ['Bahu adalah 肩[かた].', 'Shoulder is 肩[かた].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat sebelum makan bersama.', 'Complete this sentence before eating a meal.'],
        'ごはんを食[た]べる前[まえ]に、きれいに（　）を洗[あら]いましょう。',
        [
          ['手[て]', '手[て]'],
          ['肩[かた]', '肩[かた]'],
          ['首[くび]', '首[くび]'],
          ['背中[せなか]', '背中[せなか]'],
        ],
        0,
        [
          ['Tepat! 手を洗う berarti mencuci tangan sebelum makan.', 'Correct! 手を洗う means to wash one’s hands before eating.'],
          ['肩 berarti bahu.', '肩 means shoulder.'],
          ['首 berarti leher.', '首 means neck.'],
          ['背中 berarti punggung.', '背中 means back.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V732',
    meaning: ['jari', 'finger; toe'],
    usage: [
      'Menyebut jari tangan maupun jari kaki (足の指). Juga membentuk kata 指輪 (ゆびわ = cincin).',
      'Refers to fingers as well as toes (足の指). Also forms the word 指輪 (ゆびわ = ring).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '指[ゆび]を切[き]る', translation: ['teriris jarinya', 'to cut one’s finger'] },
        { ja: '指[ゆび]でさす', translation: ['menunjuk dengan jari', 'to point with a finger'] },
      ],
      kanjiLinks: [{ character: '指', meaning: ['jari; menunjuk', 'finger; point'] }],
    },
    examples: [
      {
        context: ['Memasak di dapur', 'Cooking in the kitchen'],
        ja: '野菜[やさい]を切[き]っていて、うっかり指[ゆび]を少[すこ]し切[き]ってしまいました。',
        translation: ['Saat memotong sayur, jari saya tidak sengaja teriris sedikit.', 'While chopping vegetables, I accidentally cut my finger a little.'],
      },
      {
        context: ['Mengenakan cincin', 'Wearing a ring'],
        ja: '母[はは]からもらった指輪[ゆびわ]を指[ゆび]につけています。',
        translation: ['Saya memakai cincin pemberian ibu di jari saya.', 'I wear the ring my mother gave me on my finger.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 指[ゆび].', 'Choose the right meaning for 指[ゆび].'],
        '指[ゆび]',
        [
          ['jari', 'finger; toe'],
          ['tangan', 'hand'],
          ['lengan', 'arm'],
          ['kaki', 'foot; leg'],
        ],
        0,
        [
          ['Benar! 指[ゆび] berarti jari (tangan maupun kaki).', 'Correct! 指[ゆび] means finger or toe.'],
          ['Tangan adalah 手[て].', 'Hand is 手[て].'],
          ['Lengan adalah 腕[うで].', 'Arm is 腕[うで].'],
          ['Kaki adalah 足[あし].', 'Foot/leg is 足[あし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang bermain piano.', 'Complete this sentence about playing the piano.'],
        'ピアノを弾[ひ]くときは、（　）を丸[まる]くして鍵盤[けんばん]を押[お]します。',
        [
          ['指[ゆび]', '指[ゆび]'],
          ['首[くび]', '首[くび]'],
          ['鼻[はな]', '鼻[はな]'],
          ['耳[みみ]', '耳[みみ]'],
        ],
        0,
        [
          ['Tepat! Bermain piano menggerakkan 指 (jari-jari).', 'Correct! Playing piano uses your 指 (fingers).'],
          ['首 berarti leher.', '首 means neck.'],
          ['鼻 berarti hidung.', '鼻 means nose.'],
          ['耳 berarti telinga.', '耳 means ear.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V733',
    meaning: ['kaki; telapak kaki', 'foot; leg'],
    usage: [
      'Dalam bahasa Jepang, 足 mencakup baik telapak kaki (foot) maupun tungkai kaki (leg). Sering dipakai dalam 足が痛い (kaki sakit) dan 足が速い (larinya cepat).',
      'In Japanese, 足 covers both the foot and the leg. Frequently used in 足が痛い (my foot/leg hurts) and 足が速い (a fast runner).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '足[あし]が疲[つか]れる', translation: ['kaki terasa pegal/lelah', 'legs/feet get tired'] },
        { ja: '足[あし]が痛[いた]い', translation: ['kaki sakit', 'foot/leg hurts'] },
      ],
      kanjiLinks: [{ character: '足', meaning: ['kaki; cukup', 'foot; leg; suffice'] }],
    },
    examples: [
      {
        context: ['Seharian jalan-jalan', 'Sightseeing all day'],
        ja: '今日[きょう]は二万歩[にまんぽ]も歩[ある]いたので、足[あし]がぱんぱんに疲[つか]れました。',
        translation: ['Hari ini saya berjalan sampai 20.000 langkah, jadi kaki sangat pegal.', 'I walked 20,000 steps today, so my legs and feet are exhausted.'],
      },
      {
        context: ['Mencoba sepatu baru', 'Trying on shoes'],
        ja: 'この靴[くつ]は少[すこ]し小[ちい]さくて、足[あし]が痛[いた]くなります。',
        translation: ['Sepatu ini agak kekecilan sehingga kaki jadi sakit.', 'These shoes are a bit too small and make my feet hurt.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 足[あし].', 'Choose the right meaning for 足[あし].'],
        '足[あし]',
        [
          ['kaki', 'foot; leg'],
          ['tangan', 'hand'],
          ['kepala', 'head'],
          ['punggung', 'back'],
        ],
        0,
        [
          ['Benar! 足[あし] berarti kaki (telapak maupun tungkai).', 'Correct! 足[あし] means foot or leg.'],
          ['Tangan adalah 手[て].', 'Hand is 手[て].'],
          ['Kepala adalah 頭[あたま].', 'Head is 頭[あたま].'],
          ['Punggung adalah 背中[せなか].', 'Back is 背中[せなか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang cedera ringan saat mendaki.', 'Complete this sentence about a minor hiking injury.'],
        '山[やま]を下[お]りるときに転[ころ]んで、右[みぎ]の（　）をけがしました。',
        [
          ['足[あし]', '足[あし]'],
          ['咳[せき]', '咳[せき]'],
          ['熱[ねつ]', '熱[ねつ]'],
          ['薬[くすり]', '薬[くすり]'],
        ],
        0,
        [
          ['Tepat! 右の足をけがしました berarti kaki kanan terluka.', 'Correct! 右の足をけがしました means I injured my right foot/leg.'],
          ['咳 berarti batuk.', '咳 means cough.'],
          ['熱 berarti demam.', '熱 means fever.'],
          ['薬 berarti obat.', '薬 means medicine.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V734',
    meaning: ['punggung', 'back (of the body)'],
    usage: [
      'Bagian punggung tubuh manusia (背中が痛い = punggung sakit; 背中を丸める = membungkuk).',
      'The back of the body (背中が痛い = back hurts; 背中を丸める = to hunch one’s back).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '背中[せなか]が痛[いた]い', translation: ['punggung sakit', 'to have a backache'] },
        { ja: '背中[せなか]を伸[の]ばす', translation: ['meluruskan punggung', 'to stretch/straighten one’s back'] },
      ],
      kanjiLinks: [
        { character: '背', meaning: ['punggung; tinggi badan', 'back; stature'] },
        { character: '中', meaning: ['tengah; bagian dalam', 'middle; center'] },
      ],
    },
    examples: [
      {
        context: ['Mengangkat kotak berat', 'Lifting heavy boxes'],
        ja: '引[ひ]っ越[こ]しの荷物[にもつ]を運[はこ]んで、背中[せなか]が少[すこ]し痛[いた]くなりました。',
        translation: ['Setelah mengangkat barang pindahan, punggung saya terasa agak sakit.', 'My back got a little sore after carrying moving boxes.'],
      },
      {
        context: ['Menjaga postur duduk', 'Posture advice'],
        ja: 'いすに座[すわ]るときは、背中[せなか]をまっすぐ伸[の]ばした方[ほう]がいいですよ。',
        translation: ['Saat duduk di kursi, sebaiknya luruskan punggung ya.', 'When sitting in a chair, it is better to keep your back straight.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 背中[せなか].', 'Choose the right meaning for 背中[せなか].'],
        '背中[せなか]',
        [
          ['punggung', 'back (of the body)'],
          ['bahu', 'shoulder'],
          ['leher', 'neck'],
          ['wajah', 'face'],
        ],
        0,
        [
          ['Benar! 背中[せなか] berarti punggung.', 'Correct! 背中[せなか] means back.'],
          ['Bahu adalah 肩[かた].', 'Shoulder is 肩[かた].'],
          ['Leher adalah 首[くび].', 'Neck is 首[くび].'],
          ['Wajah adalah 顔[かお].', 'Face is 顔[かお].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menggendong ransel saat mendaki.', 'Complete this sentence about carrying a backpack.'],
        '大[おお]きなリュックを（　）に背負[せお]って出発[しゅっぱつ]しました。',
        [
          ['背中[せなか]', '背中[せなか]'],
          ['口[くち]', '口[くち]'],
          ['目[め]', '目[め]'],
          ['耳[みみ]', '耳[みみ]'],
        ],
        0,
        [
          ['Tepat! Ransel digendong di 背中 (punggung).', 'Correct! A backpack is carried on your 背中 (back).'],
          ['口 berarti mulut.', '口 means mouth.'],
          ['目 berarti mata.', '目 means eye.'],
          ['耳 berarti telinga.', '耳 means ear.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V735',
    meaning: ['sakit; nyeri', 'painful; sore; hurting'],
    usage: [
      'Kata sifat -i paling umum untuk menyatakan rasa sakit pada bagian tubuh dengan pola 〈bagian tubuh〉が痛い (おなかが痛い = sakit perut; のどが痛い = sakit tenggorokan).',
      'The most common i-adjective for bodily pain using the pattern 〈body part〉が痛い (おなかが痛い = stomachache; のどが痛い = sore throat).',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: 'のどが痛[いた]い', translation: ['tenggorokan sakit', 'sore throat'] },
        { ja: '歯[は]が痛[いた]い', translation: ['sakit gigi', 'toothache'] },
      ],
      nuance: [
        {
          compareTerm: '痛む',
          compareReading: 'いたむ',
          diff: [
            '痛い adalah kata sifat -i yang paling sering dipakai dalam percakapan sehari-hari ("sakit!"); 痛む adalah kata kerja yang terdengar sedikit lebih deskriptif atau tertulis ("terasa nyeri/berdenyut").',
            '痛い is the everyday i-adjective ("it hurts!"); 痛む is a verb sounding slightly more descriptive or formal ("to ache/throb").',
          ],
        },
      ],
      kanjiLinks: [{ character: '痛', meaning: ['sakit; nyeri', 'pain; ache'] }],
    },
    examples: [
      {
        context: ['Mengunjungi dokter gigi', 'Visiting the dentist'],
        ja: 'きのうから奥歯[おくば]が痛[いた]いので、歯医者[はいしゃ]を予約[よやく]しました。',
        translation: ['Sejak kemarin gigi geraham saya sakit, jadi saya membuat janji ke dokter gigi.', 'My back tooth has hurt since yesterday, so I booked a dentist appointment.'],
      },
      {
        context: ['Gejala masuk angin', 'Early cold symptom'],
        ja: '朝[あさ]起[お]きたら、のどが少[すこ]し痛[いた]かったです。',
        translation: ['Saat bangun pagi, tenggorokan saya terasa agak sakit.', 'When I woke up this morning, my throat was a little sore.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 痛[いた]い.', 'Choose the right meaning for 痛[いた]い.'],
        '痛[いた]い',
        [
          ['sakit; nyeri', 'painful; sore'],
          ['mengantuk', 'sleepy'],
          ['khawatir', 'worried'],
          ['sembuh', 'healed'],
        ],
        0,
        [
          ['Benar! 痛[いた]い berarti sakit atau nyeri.', 'Correct! 痛[いた]い means painful or sore.'],
          ['Mengantuk adalah 眠[ねむ]い.', 'Sleepy is 眠[ねむ]い.'],
          ['Khawatir adalah 心配[しんぱい].', 'Worried is 心配[しんぱい].'],
          ['Sembuh adalah 治[なお]る.', 'To heal is 治[なお]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan dokter saat memeriksa pasien.', 'Complete the doctor’s question when examining a patient.'],
        '今日[きょう]はどうされましたか。どこか（　）ところはありますか。',
        [
          ['痛[いた]い', '痛[いた]い'],
          ['眠[ねむ]い', '眠[ねむ]い'],
          ['早[はや]い', '早[はや]い'],
          ['広[ひろ]い', '広[ひろ]い'],
        ],
        0,
        [
          ['Tepat! どこか痛いところはありますか berarti "Apakah ada bagian yang sakit?"', 'Correct! どこか痛いところはありますか means "Does anything hurt?"'],
          ['眠い berarti mengantuk.', '眠い means sleepy.'],
          ['早い berarti cepat/awal.', '早い means early/fast.'],
          ['広い berarti luas.', '広い means wide.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V736',
    meaning: ['penyakit; sakit', 'illness; disease; sickness'],
    usage: [
      'Menyebut kondisi sakit atau penyakit secara umum (病気になる = jatuh sakit; 病気が治る = sembuh dari sakit).',
      'Refers generally to illness or disease (病気になる = to fall ill; 病気が治る = to recover from an illness).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '病気[びょうき]になる', translation: ['jatuh sakit', 'to get sick'] },
        { ja: '病気[びょうき]が治[なお]る', translation: ['sembuh dari penyakit', 'to recover from illness'] },
      ],
      kanjiLinks: [
        { character: '病', meaning: ['sakit; penyakit', 'illness; sick'] },
        { character: '気', meaning: ['energi; kondisi', 'spirit; condition'] },
      ],
    },
    examples: [
      {
        context: ['Menjaga kesehatan', 'Preventing illness'],
        ja: '病気[びょうき]にならないように、よく寝[ね]て運動[うんどう]するようにしています。',
        translation: ['Supaya tidak jatuh sakit, saya berusaha tidur cukup dan berolahraga.', 'To avoid getting sick, I try to sleep well and exercise.'],
      },
      {
        context: ['Kabar baik keluarga', 'Good family news'],
        ja: '祖父[そふ]の病気[びょうき]が良[よ]くなって、来週[らいしゅう]退院[たいいん]できます。',
        translation: ['Penyakit kakek saya sudah membaik dan minggu depan boleh keluar dari rumah sakit.', 'My grandfather’s illness has improved and he can leave the hospital next week.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 病気[びょうき].', 'Choose the right meaning for 病気[びょうき].'],
        '病気[びょうき]',
        [
          ['penyakit; sakit', 'illness; disease'],
          ['obat', 'medicine'],
          ['pemeriksaan medis', 'medical exam'],
          ['istirahat', 'rest'],
        ],
        0,
        [
          ['Benar! 病気[びょうき] berarti penyakit atau sakit.', 'Correct! 病気[びょうき] means illness or disease.'],
          ['Obat adalah 薬[くすり].', 'Medicine is 薬[くすり].'],
          ['Pemeriksaan medis adalah 診察[しんさつ].', 'Medical exam is 診察[しんさつ].'],
          ['Istirahat adalah 休憩[きゅうけい].', 'Rest is 休憩[きゅうけい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang alasan cuti kerja berikut.', 'Complete this sentence about taking sick leave.'],
        '父[ちち]は（　）で三日間[みっかかん]会社[かいしゃ]を休[やす]みました。',
        [
          ['病気[びょうき]', '病気[びょうき]'],
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['医師[いし]', '医師[いし]'],
          ['歯医者[はいしゃ]', '歯医者[はいしゃ]'],
        ],
        0,
        [
          ['Tepat! 病気で会社を休む berarti tidak masuk kantor karena sakit.', 'Correct! 病気で会社を休む means to take time off work due to illness.'],
          ['薬局 berarti apotek.', '薬局 means pharmacy.'],
          ['医師 berarti dokter.', '医師 means physician.'],
          ['歯医者 berarti dokter gigi.', '歯医者 means dentist.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V737',
    meaning: ['pilek; masuk angin; flu ringan', 'a cold (illness)'],
    usage: [
      'Selalu berpasangan dengan kata kerja ひく (風邪をひく = terkena pilek/masuk angin). Bunyinya sama persis dengan 風 (angin), tetapi memakai dua kanji 風邪.',
      'Always pairs with the verb ひく (風邪をひく = to catch a cold). Sounds identical to 風 (wind), but is written with two kanji 風邪.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '風邪[かぜ]をひく', translation: ['terkena pilek / masuk angin', 'to catch a cold'] },
        { ja: '風邪[かぜ]薬[ぐすり]', translation: ['obat flu / pilek', 'cold medicine'] },
      ],
      trap: {
        wrong: '風邪をする / 風をひく',
        right: '風邪をひく',
        note: [
          'Ungkapan baku untuk "terkena pilek" adalah 風邪をひく (dengan kata kerja ひく dan kanji 風邪, bukan 風 saja).',
          'The fixed expression for "catching a cold" is 風邪をひく (using ひく and the kanji 風邪, not just 風).',
        ],
      },
      kanjiLinks: [
        { character: '風', meaning: ['angin; masuk angin', 'wind; cold'] },
        { character: '邪', meaning: ['gangguan; buruk', 'wicked; illness factor'] },
      ],
    },
    examples: [
      {
        context: ['Izin tidak masuk kelas', 'Calling in sick'],
        ja: '風邪[かぜ]をひいてしまったので、今日[きょう]の授業[じゅぎょう]は休[やす]みます。',
        translation: ['Karena saya terkena pilek, hari ini saya tidak masuk kelas.', 'I caught a cold, so I will miss class today.'],
      },
      {
        context: ['Nasihat ibu', 'Mother’s reminder'],
        ja: '薄着[うすぎ]で出[で]かけると、風邪[かぜ]をひきますよ。',
        translation: ['Kalau keluar berbaju tipis, nanti kamu masuk angin lho.', 'If you go out in light clothes, you will catch a cold.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 風邪[かぜ].', 'Choose the right meaning for 風邪[かぜ].'],
        '風邪[かぜ]',
        [
          ['pilek; masuk angin', 'a cold (illness)'],
          ['demam', 'fever'],
          ['batuk', 'cough'],
          ['bersin', 'sneeze'],
        ],
        0,
        [
          ['Benar! 風邪[かぜ] berarti pilek atau masuk angin.', 'Correct! 風邪[かぜ] means a cold.'],
          ['Demam adalah 熱[ねつ].', 'Fever is 熱[ねつ].'],
          ['Batuk adalah 咳[せき].', 'Cough is 咳[せき].'],
          ['Bersin adalah くしゃみ.', 'Sneeze is くしゃみ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata kerja pasangan yang baku untuk 風邪[かぜ].', 'Choose the standard verb that pairs with 風邪[かぜ].'],
        '雨[あめ]にぬれて、すっかり風邪[かぜ]を（　）しまいました。',
        [
          ['ひいて', 'ひいて'],
          ['飲[の]んで', '飲[の]んで'],
          ['書[か]いて', '書[か]いて'],
          ['あけて', 'あけて'],
        ],
        0,
        [
          ['Tepat! 風邪をひく adalah kolokasi wajib untuk terkena pilek/masuk angin.', 'Correct! 風邪をひく is the fixed collocation for catching a cold.'],
          ['飲む dipakai untuk obat (薬を飲む), bukan 風邪.', '飲む is used for medicine (薬を飲む), not 風邪.'],
          ['書く berarti menulis.', '書く means to write.'],
          ['あける berarti membuka.', 'あける means to open.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V738',
    meaning: ['demam; panas tubuh', 'fever; heat'],
    usage: [
      'Menyebut suhu badan tinggi / demam. Pasangan kata kerjanya: 熱がある (sedang demam), 熱が出る (mulai demam), dan 熱が下がる (demam turun).',
      'Refers to a fever or high body temperature. Pairs with 熱がある (to have a fever), 熱が出る (to develop a fever), and 熱が下がる (fever goes down).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '熱[ねつ]がある', translation: ['sedang demam', 'to have a fever'] },
        { ja: '熱[ねつ]が下[さ]がる', translation: ['demamnya turun', 'the fever goes down'] },
      ],
      kanjiLinks: [{ character: '熱', meaning: ['panas; demam', 'heat; fever'] }],
    },
    examples: [
      {
        context: ['Mengukur suhu badan', 'Taking temperature'],
        ja: '体温計[たいおんけい]で測[はか]ったら、三十八度[さんじゅうはちど]の熱[ねつ]がありました。',
        translation: ['Saat diukur dengan termometer, demam saya 38 derajat.', 'When I checked with a thermometer, I had a 38-degree fever.'],
      },
      {
        context: ['Pulih keesokan hari', 'Recovering the next day'],
        ja: '薬[くすり]を飲[の]んでゆっくり寝[ね]たら、今朝[けさ]は熱[ねつ]が下[さ]がりました。',
        translation: ['Setelah minum obat dan tidur nyenyak, pagi ini demam saya turun.', 'After taking medicine and getting good sleep, my fever went down this morning.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 熱[ねつ].', 'Choose the right meaning for 熱[ねつ].'],
        '熱[ねつ]',
        [
          ['demam', 'fever'],
          ['batuk', 'cough'],
          ['pilek', 'a cold'],
          ['kelelahan', 'fatigue'],
        ],
        0,
        [
          ['Benar! 熱[ねつ] berarti demam atau panas tubuh.', 'Correct! 熱[ねつ] means fever.'],
          ['Batuk adalah 咳[せき].', 'Cough is 咳[せき].'],
          ['Pilek adalah 風邪[かぜ].', 'A cold is 風邪[かぜ].'],
          ['Kelelahan adalah 疲[つか]れ.', 'Fatigue is 疲[つか]れ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ucapan orang tua yang menyentuh dahi anaknya.', 'Complete what a parent says after feeling their child’s forehead.'],
        'おでこがとても熱[あつ]いよ。高[たか]い（　）が出[で]ているかもしれないね。',
        [
          ['熱[ねつ]', '熱[ねつ]'],
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
          ['歯医者[はいしゃ]', '歯医者[はいしゃ]'],
        ],
        0,
        [
          ['Tepat! 高い熱が出る berarti mengalami demam tinggi.', 'Correct! 高い熱が出る means running a high fever.'],
          ['薬局 berarti apotek.', '薬局 means pharmacy.'],
          ['休憩 berarti istirahat.', '休憩 means break.'],
          ['歯医者 berarti dokter gigi.', '歯医者 means dentist.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V739',
    meaning: ['batuk', 'cough'],
    usage: [
      'Gejala batuk; biasanya berpasangan dengan 出る (咳が出る = batuk-batuk) atau 止まる (咳が止まらない = batuk tidak berhenti).',
      'A cough; typically pairs with 出る (咳が出る = to cough / have a cough) or 止まる (咳が止まらない = cough will not stop).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '咳[せき]が出[で]る', translation: ['batuk-batuk', 'to have a cough'] },
        { ja: '咳[せき]が止[と]まらない', translation: ['batuk tidak berhenti', 'cannot stop coughing'] },
      ],
      kanjiLinks: [{ character: '咳', meaning: ['batuk', 'cough'] }],
    },
    examples: [
      {
        context: ['Di klinik', 'At the clinic'],
        ja: '三日前[みっかまえ]からずっと咳[せき]が出[で]て、夜[よる]よく眠[ねむ]れません。',
        translation: ['Sejak tiga hari lalu saya terus batuk sehingga malam hari tidak bisa tidur nyenyak.', 'I have been coughing nonstop for three days and cannot sleep well at night.'],
      },
      {
        context: ['Membeli obat', 'Buying medicine'],
        ja: 'のど飴[あめ]をなめると、少[すこ]し咳[せき]が落[お]ち着[つ]きます。',
        translation: ['Mengisap permen pelega tenggorokan membuat batuk sedikit mereda.', 'Sucking on a throat lozenge calms my cough a little.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 咳[せき].', 'Choose the right meaning for 咳[せき].'],
        '咳[せき]',
        [
          ['batuk', 'cough'],
          ['bersin', 'sneeze'],
          ['demam', 'fever'],
          ['obat', 'medicine'],
        ],
        0,
        [
          ['Benar! 咳[せき] berarti batuk.', 'Correct! 咳[せき] means cough.'],
          ['Bersin adalah くしゃみ.', 'Sneeze is くしゃみ.'],
          ['Demam adalah 熱[ねつ].', 'Fever is 熱[ねつ].'],
          ['Obat adalah 薬[くすり].', 'Medicine is 薬[くすり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memakai masker saat gejala batuk muncul.', 'Complete this sentence about wearing a mask when coughing.'],
        '（　）が出[で]るので、電車[でんしゃ]に乗[の]るときはマスクをしています。',
        [
          ['咳[せき]', '咳[せき]'],
          ['体[からだ]', '体[からだ]'],
          ['医師[いし]', '医師[いし]'],
          ['医療[いりょう]', '医療[いりょう]'],
        ],
        0,
        [
          ['Tepat! 咳が出るので berarti karena sedang batuk.', 'Correct! 咳が出るので means because I have a cough.'],
          ['体 berarti tubuh.', '体 means body.'],
          ['医師 berarti dokter.', '医師 means doctor.'],
          ['医療 berarti layanan medis.', '医療 means medical care.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V740',
    meaning: ['obat', 'medicine; drug'],
    usage: [
      'Menyebut obat medis segala bentuk (tablet, kapsul, sirop, salep). PENTING: untuk obat oral (tablet/kapsul sekalipun!), bahasa Jepang selalu memakai kata kerja 飲む (薬を飲む), bukan 食べる.',
      'Refers to medicine in general (tablets, capsules, syrup, ointment). IMPORTANT: for oral medicine (even pills!), Japanese always uses 飲む (薬を飲む), never 食べる.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '薬[くすり]を飲[の]む', translation: ['minum obat', 'to take medicine'] },
        { ja: '薬[くすり]を塗[ぬ]る', translation: ['mengoleskan obat salep', 'to apply ointment'] },
      ],
      trap: {
        wrong: '薬を食べる',
        right: '薬を飲む',
        note: [
          'Meski berbentuk tablet atau kapsul, dalam bahasa Jepang mengonsumsi obat oral selalu memakai 飲む (薬を飲む).',
          'Even for pills or capsules, taking oral medicine in Japanese always uses 飲む (薬を飲む), never 食べる.',
        ],
      },
      kanjiLinks: [{ character: '薬', meaning: ['obat', 'medicine'] }],
    },
    examples: [
      {
        context: ['Aturan minum obat', 'Dosage instructions'],
        ja: 'この薬[くすり]は毎食後[まいしょくご]、水[みず]で一錠[いちじょう]ずつ飲[の]んでください。',
        translation: ['Minumlah obat ini satu tablet dengan air setiap selesai makan.', 'Please take one tablet of this medicine with water after every meal.'],
      },
      {
        context: ['Pulang dari dokter', 'Returning from the doctor'],
        ja: '病院[びょういん]の隣[となり]の薬局[やっきょく]で薬[くすり]をもらいました。',
        translation: ['Saya mengambil obat di apotek sebelah rumah sakit.', 'I picked up my medicine at the pharmacy next to the hospital.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 薬[くすり].', 'Choose the right meaning for 薬[くすり].'],
        '薬[くすり]',
        [
          ['obat', 'medicine'],
          ['penyakit', 'disease'],
          ['dokter', 'doctor'],
          ['apotek', 'pharmacy'],
        ],
        0,
        [
          ['Benar! 薬[くすり] berarti obat.', 'Correct! 薬[くすり] means medicine.'],
          ['Penyakit adalah 病気[びょうき].', 'Disease is 病気[びょうき].'],
          ['Dokter adalah 医師[いし] / 医者[いしゃ].', 'Doctor is 医師[いし] / 医者[いしゃ].'],
          ['Apotek adalah 薬局[やっきょく].', 'Pharmacy is 薬局[やっきょく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kata kerja yang tepat untuk mengonsumsi obat tablet.', 'Choose the right verb for taking tablet medicine in Japanese.'],
        '朝[あさ]ごはんの後[あと]で、すぐ薬[くすり]を（　）ください。',
        [
          ['飲[の]んで', '飲[の]んで'],
          ['食[た]べて', '食[た]べて'],
          ['かんで', 'かんで'],
          ['見[み]て', '見[み]て'],
        ],
        0,
        [
          ['Tepat! 薬を飲む adalah ungkapan baku untuk minum/mengonsumsi obat.', 'Correct! 薬を飲む is the standard expression for taking medicine.'],
          ['Jangan pakai 食べる untuk obat.', 'Never use 食べる for medicine.'],
          ['かむ berarti mengunyah.', 'かむ means to chew.'],
          ['見る berarti melihat.', '見る means to look at.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V741',
    meaning: ['produk obat; farmasi', 'pharmaceuticals; medicinal products'],
    usage: [
      'Istilah resmi untuk produk obat-obatan yang dijual di apotek/toko obat atau diatur oleh standar kesehatan (berbeda dari suplemen biasa).',
      'Formal term for regulated pharmaceutical products sold at pharmacies or drugstores (as opposed to ordinary supplements).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '医薬品[いやくひん]売[う]り場[ば]', translation: ['konter produk obat', 'pharmaceuticals counter'] },
        { ja: '医薬品[いやくひん]の安全[あんぜん]', translation: ['keamanan produk obat', 'safety of medicinal products'] },
      ],
      kanjiLinks: [
        { character: '医', meaning: ['medis; dokter', 'medicine; doctor'] },
        { character: '薬', meaning: ['obat', 'drug'] },
        { character: '品', meaning: ['barang; produk', 'goods; product'] },
      ],
    },
    examples: [
      {
        context: ['Di drugstore Jepang', 'At a Japanese drugstore'],
        ja: 'この店[みせ]では、医薬品[いやくひん]のほかに日用品[にちようひん]も買[か]えます。',
        translation: ['Di toko ini, selain produk obat-obatan kita juga bisa membeli kebutuhan harian.', 'At this store you can buy daily necessities in addition to medicinal products.'],
      },
      {
        context: ['Aturan perjalanan', 'Travel rules'],
        ja: '海外[かいがい]へ医薬品[いやくひん]を持[も]って行[い]くときは、事前[じぜん]にルールを確認[かくにん]しましょう。',
        translation: ['Saat membawa produk obat ke luar negeri, periksalah aturannya terlebih dahulu.', 'When bringing pharmaceuticals abroad, check the regulations in advance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 医薬品[いやくひん].', 'Choose the right meaning for 医薬品[いやくひん].'],
        '医薬品[いやくひん]',
        [
          ['produk obat; farmasi', 'pharmaceuticals; medicinal products'],
          ['layanan medis', 'medical services'],
          ['pemeriksaan dokter', 'medical examination'],
          ['dokter gigi', 'dentist'],
        ],
        0,
        [
          ['Benar! 医薬品[いやくひん] berarti produk obat-obatan atau farmasi.', 'Correct! 医薬品[いやくひん] means pharmaceuticals or medicinal products.'],
          ['Layanan medis adalah 医療[いりょう].', 'Medical services are 医療[いりょう].'],
          ['Pemeriksaan dokter adalah 診察[しんさつ].', 'Medical examination is 診察[しんさつ].'],
          ['Dokter gigi adalah 歯医者[はいしゃ].', 'Dentist is 歯医者[はいしゃ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi papan penunjuk di toko obat Jepang berikut.', 'Complete this sign inside a Japanese drugstore.'],
        '（　）についてのご相談[そうだん]は、こちらのお薬[くすり]カウンターへどうぞ。',
        [
          ['医薬品[いやくひん]', '医薬品[いやくひん]'],
          ['くしゃみ', 'くしゃみ'],
          ['疲[つか]れ', '疲[つか]れ'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
        ],
        0,
        [
          ['Tepat! Konsultasi di konter apoteker berkaitan dengan 医薬品 (produk obat).', 'Correct! Consultations at the pharmacy counter concern 医薬品 (pharmaceuticals).'],
          ['くしゃみ berarti bersin.', 'くしゃみ means sneeze.'],
          ['疲れ berarti kelelahan.', '疲れ means fatigue.'],
          ['休憩 berarti istirahat.', '休憩 means break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V742',
    meaning: ['layanan medis; pengobatan', 'medical care; medical services'],
    usage: [
      'Menyebut bidang kedokteran dan sistem layanan kesehatan secara luas (医療費 = biaya pengobatan; 医療保険 = asuransi kesehatan).',
      'Refers broadly to medicine and healthcare services (医療費 = medical expenses; 医療保険 = health insurance).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '医療[いりょう]サービス', translation: ['layanan medis', 'medical services'] },
        { ja: '医療費[いりょうひ]', translation: ['biaya pengobatan', 'medical expenses'] },
      ],
      kanjiLinks: [
        { character: '医', meaning: ['kedokteran; medis', 'medicine'] },
        { character: '療', meaning: ['menyembuhkan; terapi', 'heal; treat'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan di Jepang', 'Living in Japan'],
        ja: '日本[にほん]の健康保険[けんこうほけん]に入[はい]ると、医療費[いりょうひ]の負担[ふたん]が軽[かる]くなります。',
        translation: ['Jika ikut asuransi kesehatan Jepang, beban biaya pengobatan menjadi lebih ringan.', 'Enrolling in Japanese health insurance eases the burden of medical expenses.'],
      },
      {
        context: ['Berita masyarakat', 'Community news'],
        ja: 'この地域[ちいき]では、夜間[やかん]でも安心[あんしん]して医療[いりょう]を受[う]けられます。',
        translation: ['Di daerah ini, warga dapat menerima layanan medis dengan tenang bahkan pada malam hari.', 'In this area, residents can receive medical care with peace of mind even at night.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 医療[いりょう].', 'Choose the right meaning for 医療[いりょう].'],
        '医療[いりょう]',
        [
          ['layanan medis; pengobatan', 'medical care; healthcare'],
          ['obat minum', 'oral medicine'],
          ['apotek', 'pharmacy'],
          ['penyakit', 'disease'],
        ],
        0,
        [
          ['Benar! 医療[いりょう] berarti layanan medis atau bidang pengobatan.', 'Correct! 医療[いりょう] means medical care or healthcare services.'],
          ['Obat minum adalah 飲[の]み薬[ぐすり].', 'Oral medicine is 飲[の]み薬[ぐすり].'],
          ['Apotek adalah 薬局[やっきょく].', 'Pharmacy is 薬局[やっきょく].'],
          ['Penyakit adalah 病気[びょうき].', 'Disease is 病気[びょうき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang cita-cita bekerja di rumah sakit.', 'Complete this sentence about wanting to work in healthcare.'],
        '将来[しょうらい]は、人[ひと]を助[たす]ける（　）の仕事[しごと]に就[つ]きたいです。',
        [
          ['医療[いりょう]', '医療[いりょう]'],
          ['風邪[かぜ]', '風邪[かぜ]'],
          ['咳[せき]', '咳[せき]'],
          ['熱[ねつ]', '熱[ねつ]'],
        ],
        0,
        [
          ['Benar! 医療の仕事 berarti pekerjaan di bidang medis/kesehatan.', 'Correct! 医療の仕事 means work in the medical field.'],
          ['風邪 berarti pilek.', '風邪 means a cold.'],
          ['咳 berarti batuk.', '咳 means cough.'],
          ['熱 berarti demam.', '熱 means fever.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V743',
    meaning: ['dokter', 'doctor; physician'],
    usage: [
      'Istilah resmi untuk profesi dokter (banyak dipakai di rumah sakit, berita, dan dokumen). Dalam percakapan sehari-hari, 医者 (いしゃ) atau お医者さん juga sangat sering dipakai.',
      'The formal term for a physician (common in hospitals, news, and documents). In everyday conversation, 医者 (いしゃ) or お医者さん is also widely used.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '医師[いし]の診察[しんさつ]', translation: ['pemeriksaan dokter', 'a doctor’s examination'] },
        { ja: '担当[たんとう]の医師[いし]', translation: ['dokter penanggung jawab', 'attending physician'] },
      ],
      nuance: [
        {
          compareTerm: '医者',
          compareReading: 'いしゃ',
          diff: [
            '医師 adalah sebutan resmi/profesional (sering di papan rumah sakit dan berita), sedangkan 医者 / お医者さん lebih hangat dan umum dalam percakapan sehari-hari.',
            '医師 is the formal professional title (on hospital notices and news), whereas 医者 / お医者さん is warmer and more common in everyday speech.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '医', meaning: ['kedokteran', 'medicine'] },
        { character: '師', meaning: ['ahli; guru; profesi', 'master; specialist'] },
      ],
    },
    examples: [
      {
        context: ['Petunjuk obat', 'Medicine instructions'],
        ja: '症状[しょうじょう]が続[つづ]くときは、早[はや]めに医師[いし]に相談[そうだん]してください。',
        translation: ['Jika gejala terus berlanjut, segeralah berkonsultasi dengan dokter.', 'If symptoms persist, please consult a physician promptly.'],
      },
      {
        context: ['Di rumah sakit', 'At the hospital'],
        ja: '優[やさ]しい医師[いし]が丁寧[ていねい]に診察[しんさつ]してくれて、安心[あんしん]しました。',
        translation: ['Dokter yang ramah memeriksa dengan teliti sehingga saya merasa tenang.', 'A kind doctor examined me thoroughly, which put me at ease.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 医師[いし].', 'Choose the right meaning for 医師[いし].'],
        '医師[いし]',
        [
          ['dokter', 'doctor; physician'],
          ['dokter gigi', 'dentist'],
          ['apotek', 'pharmacy'],
          ['obat minum', 'oral medicine'],
        ],
        0,
        [
          ['Benar! 医師[いし] berarti dokter (istilah resmi).', 'Correct! 医師[いし] means doctor or physician.'],
          ['Dokter gigi adalah 歯医者[はいしゃ].', 'Dentist is 歯医者[はいしゃ].'],
          ['Apotek adalah 薬局[やっきょく].', 'Pharmacy is 薬局[やっきょく].'],
          ['Obat minum adalah 飲[の]み薬[ぐすり].', 'Oral medicine is 飲[の]み薬[ぐすり].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan pada brosur kesehatan berikut.', 'Complete this notice on a health leaflet.'],
        '高[たか]い熱[ねつ]が三日[みっか]以上[いじょう]続[つづ]く場合[ばあい]は、（　）の診察[しんさつ]を受[う]けてください。',
        [
          ['医師[いし]', '医師[いし]'],
          ['くしゃみ', 'くしゃみ'],
          ['疲[つか]れ', '疲[つか]れ'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
        ],
        0,
        [
          ['Tepat! 医師の診察を受ける berarti menjalani pemeriksaan dokter.', 'Correct! 医師の診察を受ける means to be examined by a physician.'],
          ['くしゃみ berarti bersin.', 'くしゃみ means sneeze.'],
          ['疲れ berarti kelelahan.', '疲れ means fatigue.'],
          ['休憩 berarti istirahat.', '休憩 means rest/break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V744',
    meaning: ['dokter gigi; klinik gigi', 'dentist; dental clinic'],
    usage: [
      'Menyebut baik profesinya (dokter gigi) maupun tempatnya (klinik gigi: 歯医者へ行く = pergi ke dokter gigi). Sering ditambah さん menjadi 歯医者さん.',
      'Refers both to the dentist and the dental clinic (歯医者へ行く = to go to the dentist). Often softened to 歯医者さん.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '歯医者[はいしゃ]へ行[い]く', translation: ['pergi ke dokter gigi', 'to go to the dentist'] },
        { ja: '歯医者[はいしゃ]を予約[よやく]する', translation: ['membuat janji dokter gigi', 'to book a dentist appointment'] },
      ],
      kanjiLinks: [
        { character: '歯', meaning: ['gigi', 'tooth'] },
        { character: '医', meaning: ['medis', 'medicine'] },
        { character: '者', meaning: ['orang; pelaku', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Jadwal sore', 'Afternoon errand'],
        ja: '今日[きょう]の夕方[ゆうがた]は、駅前[えきまえ]の歯医者[はいしゃ]を予約[よやく]しています。',
        translation: ['Sore ini saya punya janji di dokter gigi depan stasiun.', 'I have an appointment at the dentist in front of the station this evening.'],
      },
      {
        context: ['Perawatan rutin', 'Routine checkup'],
        ja: '半年[はんとし]に一度[いちど]、歯医者[はいしゃ]で歯[は]のチェックをしてもらっています。',
        translation: ['Setengah tahun sekali saya memeriksakan gigi di dokter gigi.', 'Once every six months I have my teeth checked at the dentist.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 歯医者[はいしゃ].', 'Choose the right meaning for 歯医者[はいしゃ].'],
        '歯医者[はいしゃ]',
        [
          ['dokter gigi', 'dentist'],
          ['dokter umum', 'physician'],
          ['apotek', 'pharmacy'],
          ['pemeriksaan', 'examination'],
        ],
        0,
        [
          ['Benar! 歯医者[はいしゃ] berarti dokter gigi (atau klinik gigi).', 'Correct! 歯医者[はいしゃ] means dentist or dental clinic.'],
          ['Dokter umum/resmi adalah 医師[いし].', 'Physician is 医師[いし].'],
          ['Apotek adalah 薬局[やっきょく].', 'Pharmacy is 薬局[やっきょく].'],
          ['Pemeriksaan medis adalah 診察[しんさつ].', 'Medical examination is 診察[しんさつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi saran teman saat gigi terasa ngilu.', 'Complete a friend’s advice for a toothache.'],
        '冷[つめ]たい水[みず]を飲[の]むと歯[は]が痛[いた]いなら、早[はや]く（　）へ行[い]った方[ほう]がいいですよ。',
        [
          ['歯医者[はいしゃ]', '歯医者[はいしゃ]'],
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
          ['風邪[かぜ]', '風邪[かぜ]'],
        ],
        0,
        [
          ['Tepat! Jika gigi sakit (歯が痛い), tempat yang tepat adalah 歯医者 (dokter gigi).', 'Correct! When your tooth hurts (歯が痛い), you should go to a 歯医者 (dentist).'],
          ['薬局 berarti apotek.', '薬局 means pharmacy.'],
          ['休憩 berarti istirahat.', '休憩 means rest.'],
          ['風邪 berarti pilek.', '風邪 means a cold.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V745',
    meaning: ['apotek', 'pharmacy; drugstore'],
    usage: [
      'Tempat menebus resep dokter maupun membeli obat bebas. Di Jepang, apotek resep biasanya berada tepat di sebelah klinik atau rumah sakit.',
      'A place to fill prescriptions or buy over-the-counter medicine. In Japan, dispensing pharmacies are usually right next to clinics and hospitals.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '薬局[やっきょく]で薬[くすり]を買[か]う', translation: ['membeli obat di apotek', 'to buy medicine at a pharmacy'] },
        { ja: '近[ちか]くの薬局[やっきょく]', translation: ['apotek terdekat', 'a nearby pharmacy'] },
      ],
      kanjiLinks: [
        { character: '薬', meaning: ['obat', 'medicine'] },
        { character: '局', meaning: ['kantor; gerai', 'office; bureau'] },
      ],
    },
    examples: [
      {
        context: ['Mencari obat flu', 'Buying cold medicine'],
        ja: '駅[えき]の近[ちか]くの薬局[やっきょく]で、のどの薬[くすり]を買[か]って帰[かえ]りました。',
        translation: ['Saya membeli obat tenggorokan di apotek dekat stasiun lalu pulang.', 'I bought throat medicine at the pharmacy near the station on my way home.'],
      },
      {
        context: ['Bertanya arah', 'Asking for directions'],
        ja: 'すみません、この辺[あた]りに夜[よる]遅[おそ]くまで開[あ]いている薬局[やっきょく]はありますか。',
        translation: ['Permisi, apakah di sekitar sini ada apotek yang buka sampai larut malam?', 'Excuse me, is there a pharmacy around here open late at night?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 薬局[やっきょく].', 'Choose the right meaning for 薬局[やっきょく].'],
        '薬局[やっきょく]',
        [
          ['apotek', 'pharmacy; drugstore'],
          ['dokter gigi', 'dentist'],
          ['layanan medis', 'medical services'],
          ['penyakit', 'illness'],
        ],
        0,
        [
          ['Benar! 薬局[やっきょく] berarti apotek.', 'Correct! 薬局[やっきょく] means pharmacy or drugstore.'],
          ['Dokter gigi adalah 歯医者[はいしゃ].', 'Dentist is 歯医者[はいしゃ].'],
          ['Layanan medis adalah 医療[いりょう].', 'Medical services are 医療[いりょう].'],
          ['Penyakit adalah 病気[びょうき].', 'Illness is 病気[びょうき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk resepsionis klinik setelah pasien selesai diperiksa.', 'Complete the clinic receptionist’s directions after an exam.'],
        'この処方[しょほう]せんを隣[となり]の（　）へ持[も]って行[い]ってください。',
        [
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['歯医者[はいしゃ]', '歯医者[はいしゃ]'],
          ['頭[あたま]', '頭[あたま]'],
          ['背中[せなか]', '背中[せなか]'],
        ],
        0,
        [
          ['Tepat! Resep obat (処方せん) dibawa ke 薬局 (apotek).', 'Correct! A prescription (処方せん) is taken to a 薬局 (pharmacy).'],
          ['歯医者 berarti dokter gigi.', '歯医者 means dentist.'],
          ['頭 berarti kepala.', '頭 means head.'],
          ['背中 berarti punggung.', '背中 means back.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V746',
    meaning: ['pemeriksaan medis; konsultasi dokter', 'medical examination; consultation'],
    usage: [
      'Pemeriksaan kesehatan oleh dokter di klinik atau rumah sakit. Sering muncul pada papan 診察時間 (jam praktik/pemeriksaan) dan 診察券 (kartu pasien).',
      'A doctor’s examination at a clinic or hospital. Commonly seen in 診察時間 (consultation hours) and 診察券 (patient registration card).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '診察[しんさつ]を受[う]ける', translation: ['menjalani pemeriksaan dokter', 'to have a medical exam'] },
        { ja: '診察時間[しんさつじかん]', translation: ['jam pemeriksaan / praktik', 'consultation hours'] },
      ],
      kanjiLinks: [
        { character: '診', meaning: ['memeriksa pasien', 'examine medically'] },
        { character: '察', meaning: ['mengamati; mendiagnosis', 'inspect; diagnose'] },
      ],
    },
    examples: [
      {
        context: ['Di loket klinik', 'At a clinic reception'],
        ja: '午前[ごぜん]の診察[しんさつ]は九時[くじ]から十二時[じゅうにじ]までです。',
        translation: ['Jam pemeriksaan pagi berlangsung dari pukul 9 sampai pukul 12.', 'Morning consultation hours are from nine to twelve.'],
      },
      {
        context: ['Menunggu giliran', 'In the waiting room'],
        ja: '名前[なまえ]を呼[よ]ばれたら、二番[にばん]の診察室[しんさつしつ]へお入[はい]りください。',
        translation: ['Jika nama Anda dipanggil, silakan masuk ke ruang periksa nomor 2.', 'When your name is called, please enter examination room number two.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 診察[しんさつ].', 'Choose the right meaning for 診察[しんさつ].'],
        '診察[しんさつ]',
        [
          ['pemeriksaan medis', 'medical examination'],
          ['istirahat', 'rest'],
          ['obat minum', 'oral medicine'],
          ['kelelahan', 'fatigue'],
        ],
        0,
        [
          ['Benar! 診察[しんさつ] berarti pemeriksaan medis oleh dokter.', 'Correct! 診察[しんさつ] means medical examination.'],
          ['Istirahat adalah 休憩[きゅうけい].', 'Rest is 休憩[きゅうけい].'],
          ['Obat minum adalah 飲[の]み薬[ぐすり].', 'Oral medicine is 飲[の]み薬[ぐすり].'],
          ['Kelelahan adalah 疲[つか]れ.', 'Fatigue is 疲[つか]れ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat pasien yang pertama kali berkunjung ke klinik.', 'Complete this sentence from a first-time clinic visitor.'],
        '熱[ねつ]が下[さ]がらないので、今日[きょう]は病院[びょういん]で（　）を受[う]けます。',
        [
          ['診察[しんさつ]', '診察[しんさつ]'],
          ['くしゃみ', 'くしゃみ'],
          ['風邪[かぜ]', '風邪[かぜ]'],
          ['肩[かた]', '肩[かた]'],
        ],
        0,
        [
          ['Tepat! 病院で診察を受ける berarti menjalani pemeriksaan medis di rumah sakit.', 'Correct! 病院で診察を受ける means to get a medical examination at the hospital.'],
          ['くしゃみ berarti bersin.', 'くしゃみ means sneeze.'],
          ['風邪 berarti pilek.', '風邪 means a cold.'],
          ['肩 berarti bahu.', '肩 means shoulder.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V747',
    meaning: ['berat; melelahkan; gawat', 'tough; hard; serious'],
    usage: [
      'Kata sifat -na untuk situasi yang melelahkan, sulit, atau darurat (大変な仕事 = pekerjaan berat; それは大変ですね = wah, berat sekali ya / kasihan). Juga dipakai sebagai kata keterangan "sangat" dalam ragam resmi.',
      'A na-adjective for tough, demanding, or serious situations (大変な仕事 = hard work; それは大変ですね = that sounds rough). Also used formally as an adverb meaning "very".',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '大変[たいへん]な仕事[しごと]', translation: ['pekerjaan yang berat', 'a tough job'] },
        { ja: 'それは大変[たいへん]ですね', translation: ['wah, berat sekali ya', 'that must be really hard'] },
      ],
      kanjiLinks: [
        { character: '大', meaning: ['besar', 'big'] },
        { character: '変', meaning: ['berubah; luar biasa', 'change; extraordinary'] },
      ],
    },
    examples: [
      {
        context: ['Bersimpati pada teman sakit', 'Sympathizing with a sick friend'],
        ja: '試験[しけん]の前[まえ]に風邪[かぜ]をひいたんですか。それは大変[たいへん]ですね。',
        translation: ['Kamu kena pilek tepat sebelum ujian? Wah, berat sekali ya.', 'You caught a cold right before the exam? That is really tough.'],
      },
      {
        context: ['Bercerita tentang pindahan', 'Talking about moving'],
        ja: '一人[ひとり]で引[ひ]っ越[こ]しの準備[じゅんび]をするのはとても大変[たいへん]でした。',
        translation: ['Menyiapkan pindahan sendirian itu sangat melelahkan.', 'Preparing to move house all by myself was really hard work.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 大変[たいへん].', 'Choose the right meaning for 大変[たいへん].'],
        '大変[たいへん]',
        [
          ['berat; melelahkan; gawat', 'tough; hard; serious'],
          ['khawatir', 'worried'],
          ['mengantuk', 'sleepy'],
          ['perlahan', 'slowly'],
        ],
        0,
        [
          ['Benar! 大変[たいへん] berarti berat, melelahkan, atau gawat.', 'Correct! 大変[たいへん] means tough, hard, or serious.'],
          ['Khawatir adalah 心配[しんぱい].', 'Worried is 心配[しんぱい].'],
          ['Mengantuk adalah 眠[ねむ]い.', 'Sleepy is 眠[ねむ]い.'],
          ['Perlahan adalah ゆっくり.', 'Slowly is ゆっくり.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi seruan kaget saat menyadari dompet hilang.', 'Complete this exclamation upon realizing a wallet is missing.'],
        '（　）だ！電車[でんしゃ]の中[なか]にかばんを忘[わす]れてしまいました。',
        [
          ['大変[たいへん]', '大変[たいへん]'],
          ['ゆっくり', 'ゆっくり'],
          ['早[はや]く', '早[はや]く'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
        ],
        0,
        [
          ['Benar! 大変だ！ dipakai untuk berseru "Gawat! Celaka!"', 'Correct! 大変だ！ is used to exclaim "Oh no! This is serious!"'],
          ['ゆっくり berarti pelan-pelan.', 'ゆっくり means slowly.'],
          ['早く berarti cepat-cepat.', '早く means quickly/early.'],
          ['休憩 berarti istirahat.', '休憩 means break.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V748',
    meaning: ['khawatir; cemas', 'worry; concern; anxious'],
    usage: [
      'Berfungsi sebagai kata sifat -na (心配なこと = hal yang mengkhawatirkan) sekaligus kata kerja suru (心配する = mengkhawatirkan; 心配しないでください = jangan khawatir).',
      'Works both as a na-adjective (心配なこと = something worrying) and a suru verb (心配する = to worry; 心配しないでください = please do not worry).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '心配[しんぱい]しないでください', translation: ['jangan khawatir', 'please do not worry'] },
        { ja: '体[からだ]が心配[しんぱい]だ', translation: ['khawatir akan kesehatan', 'worried about someone’s health'] },
      ],
      kanjiLinks: [
        { character: '心', meaning: ['hati', 'heart; mind'] },
        { character: '配', meaning: ['membagi; mencurahkan perhatian', 'distribute; attend to'] },
      ],
    },
    examples: [
      {
        context: ['Menenangkan orang tua', 'Reassuring parents'],
        ja: '日本[にほん]での生活[せいかつ]にもう慣[な]れましたから、心配[しんぱい]しないでください。',
        translation: ['Saya sudah terbiasa hidup di Jepang, jadi tolong jangan khawatir.', 'I have already gotten used to life in Japan, so please do not worry.'],
      },
      {
        context: ['Mengkhawatirkan teman', 'Worrying about a friend'],
        ja: 'ケンさんが三日[みっか]も学校[がっこう]を休[やす]んでいて、とても心配[しんぱい]です。',
        translation: ['Ken sudah tiga hari tidak masuk sekolah sehingga saya sangat khawatir.', 'Ken has missed school for three days, so I am very worried.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 心配[しんぱい].', 'Choose the right meaning for 心配[しんぱい].'],
        '心配[しんぱい]',
        [
          ['khawatir; cemas', 'worry; concern'],
          ['berat; gawat', 'tough; serious'],
          ['kelelahan', 'fatigue'],
          ['istirahat', 'rest'],
        ],
        0,
        [
          ['Benar! 心配[しんぱい] berarti khawatir atau cemas.', 'Correct! 心配[しんぱい] means worry or concern.'],
          ['Berat/gawat adalah 大変[たいへん].', 'Tough/serious is 大変[たいへん].'],
          ['Kelelahan adalah 疲[つか]れ.', 'Fatigue is 疲[つか]れ.'],
          ['Istirahat adalah 休憩[きゅうけい].', 'Rest is 休憩[きゅうけい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ucapan menenangkan teman sebelum ujian.', 'Complete this reassuring remark to a friend before a test.'],
        'たくさん練習[れんしゅう]したから大丈夫[だいじょうぶ]ですよ。あまり（　）しないでね。',
        [
          ['心配[しんぱい]', '心配[しんぱい]'],
          ['診察[しんさつ]', '診察[しんさつ]'],
          ['医療[いりょう]', '医療[いりょう]'],
          ['病気[びょうき]', '病気[びょうき]'],
        ],
        0,
        [
          ['Tepat! あまり心配しないでね berarti "Jangan terlalu khawatir ya."', 'Correct! あまり心配しないでね means "Don’t worry too much."'],
          ['診察 berarti pemeriksaan dokter.', '診察 means medical exam.'],
          ['医療 berarti layanan medis.', '医療 means medical care.'],
          ['病気 berarti penyakit.', '病気 means illness.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V749',
    meaning: ['mengantuk', 'sleepy; drowsy'],
    usage: [
      'Kata sifat -i untuk rasa kantuk (すごく眠い = sangat mengantuk; 眠くなる = mulai mengantuk). Perhatikan efek samping obat flu yang sering ditulis 眠くなることがあります ("dapat menyebabkan kantuk").',
      'An i-adjective for feeling sleepy (すごく眠い = super sleepy; 眠くなる = to get drowsy). Often appears on cold medicine warnings: 眠くなることがあります ("may cause drowsiness").',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '眠[ねむ]くなる', translation: ['mulai mengantuk', 'to get sleepy'] },
        { ja: 'すごく眠[ねむ]い', translation: ['sangat mengantuk', 'really sleepy'] },
      ],
      kanjiLinks: [{ character: '眠', meaning: ['tidur; kantuk', 'sleep'] }],
    },
    examples: [
      {
        context: ['Efek obat flu', 'Medicine side effect'],
        ja: 'この風邪[かぜ]薬[ぐすり]を飲[の]むと、少[すこ]し眠[ねむ]くなります。',
        translation: ['Kalau minum obat flu ini, badan jadi agak mengantuk.', 'Taking this cold medicine makes me a little drowsy.'],
      },
      {
        context: ['Setelah makan siang', 'After lunch'],
        ja: 'おなかがいっぱいになって、午後[ごご]の授業[じゅぎょう]はちょっと眠[ねむ]かったです。',
        translation: ['Karena kekenyangan, pelajaran siang terasa agak bikin mengantuk.', 'Being full made me a little sleepy during afternoon class.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 眠[ねむ]い.', 'Choose the right meaning for 眠[ねむ]い.'],
        '眠[ねむ]い',
        [
          ['mengantuk', 'sleepy'],
          ['sakit; nyeri', 'painful'],
          ['khawatir', 'worried'],
          ['cepat', 'fast'],
        ],
        0,
        [
          ['Benar! 眠[ねむ]い berarti mengantuk.', 'Correct! 眠[ねむ]い means sleepy.'],
          ['Sakit/nyeri adalah 痛[いた]い.', 'Painful is 痛[いた]い.'],
          ['Khawatir adalah 心配[しんぱい].', 'Worried is 心配[しんぱい].'],
          ['Cepat adalah 早[はや]い / 速[はや]い.', 'Fast is 早[はや]い / 速[はや]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat orang yang begadang semalam.', 'Complete this sentence from someone who stayed up late.'],
        'きのう夜中[よなか]の二時[にじ]まで勉強[べんきょう]していたので、今[いま]とても（　）です。',
        [
          ['眠[ねむ]い', '眠[ねむ]い'],
          ['痛[いた]い', '痛[いた]い'],
          ['涼[すず]しい', '涼[すず]しい'],
          ['軽[かる]い', '軽[かる]い'],
        ],
        0,
        [
          ['Tepat! Belajar sampai jam 2 malam membuat sekarang sangat 眠い (mengantuk).', 'Correct! Studying until 2 a.m. makes you very 眠い (sleepy).'],
          ['痛い berarti sakit/nyeri.', '痛い means painful.'],
          ['涼しい berarti sejuk.', '涼しい means cool.'],
          ['軽い berarti ringan.', '軽い means light.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V750',
    meaning: ['kelelahan; rasa letih', 'fatigue; tiredness'],
    usage: [
      'Kata benda dari kata kerja 疲れる (lelah). Pasangan alaminya adalah 疲れがとれる (rasa lelah hilang/pulih) dan 疲れがたまる (kelelahan menumpuk).',
      'Noun derived from the verb 疲れる (to get tired). Natural pairs include 疲れがとれる (fatigue goes away) and 疲れがたまる (fatigue builds up).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '疲[つか]れがとれる', translation: ['rasa lelah hilang / pulih', 'to recover from fatigue'] },
        { ja: '疲[つか]れがたまる', translation: ['kelelahan menumpuk', 'fatigue builds up'] },
      ],
      kanjiLinks: [{ character: '疲', meaning: ['lelah; letih', 'tired; exhausted'] }],
    },
    examples: [
      {
        context: ['Berendam air hangat', 'Soaking in a warm bath'],
        ja: 'あたたかいお風呂[ふろ]に入[はい]ると、一日[いちにち]の疲[つか]れがとれます。',
        translation: ['Kalau berendam di bak air hangat, rasa lelah seharian hilang.', 'Soaking in a warm bath washes away the day’s fatigue.'],
      },
      {
        context: ['Akhir pekan santai', 'Relaxing weekend'],
        ja: '今週[こんしゅう]は仕事[しごと]の疲[つか]れがたまっているので、家[いえ]でゆっくりします。',
        translation: ['Minggu ini kelelahan kerja menumpuk, jadi saya mau bersantai di rumah.', 'Work fatigue has built up this week, so I will take it easy at home.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 疲[つか]れ.', 'Choose the right meaning for 疲[つか]れ.'],
        '疲[つか]れ',
        [
          ['kelelahan; rasa letih', 'fatigue; tiredness'],
          ['istirahat', 'rest'],
          ['demam', 'fever'],
          ['bersin', 'sneeze'],
        ],
        0,
        [
          ['Benar! 疲[つか]れ berarti kelelahan atau rasa letih (kata benda).', 'Correct! 疲[つか]れ means fatigue or tiredness (noun).'],
          ['Istirahat adalah 休憩[きゅうけい].', 'Rest is 休憩[きゅうけい].'],
          ['Demam adalah 熱[ねつ].', 'Fever is 熱[ねつ].'],
          ['Bersin adalah くしゃみ.', 'Sneeze is くしゃみ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang manfaat tidur cukup.', 'Complete this sentence about the benefit of getting good sleep.'],
        '八時間[はちじかん]ぐっすり眠[ねむ]ったら、体[からだ]の（　）がすっかりとれました。',
        [
          ['疲[つか]れ', '疲[つか]れ'],
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['医師[いし]', '医師[いし]'],
          ['咳[せき]', '咳[せき]'],
        ],
        0,
        [
          ['Tepat! 体の疲れがとれる berarti kelelahan tubuh pulih sepenuhnya.', 'Correct! 体の疲れがとれる means physical fatigue completely lifts.'],
          ['薬局 berarti apotek.', '薬局 means pharmacy.'],
          ['医師 berarti dokter.', '医師 means doctor.'],
          ['咳 berarti batuk.', '咳 means cough.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V751',
    meaning: ['terasa sakit; nyeri; berdenyut', 'to ache; to hurt'],
    usage: [
      'Kata kerja golongan 1 (godan) yang mendeskripsikan bagian tubuh terasa nyeri/ngilu (胃が痛む = lambung terasa nyeri; 傷が痛む = luka terasa sakit).',
      'Godan (Group 1) verb describing a body part aching or hurting (胃が痛む = stomach aches; 傷が痛む = wound hurts).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      conjugations: { masu: '痛[いた]みます', te: '痛[いた]んで', nai: '痛[いた]まない' },
      collocations: [
        { ja: '頭[あたま]が痛[いた]む', translation: ['kepala terasa nyeri', 'head aches'] },
        { ja: '歯[は]が痛[いた]む', translation: ['gigi terasa ngilu/sakit', 'tooth aches'] },
      ],
      kanjiLinks: [{ character: '痛', meaning: ['sakit; nyeri', 'ache; pain'] }],
    },
    examples: [
      {
        context: ['Menceritakan gejala', 'Describing symptoms'],
        ja: '冷[つめ]たいものを飲[の]むと、左[ひだり]の奥歯[おくば]が少[すこ]し痛[いた]みます。',
        translation: ['Kalau minum yang dingin, gigi geraham kiri saya terasa agak ngilu.', 'When I drink something cold, my left back tooth aches a little.'],
      },
      {
        context: ['Saat cuaca berubah', 'When weather changes'],
        ja: '雨[あめ]の前[まえ]になると、昔[むかし]けがをした足[あし]が痛[いた]むことがあります。',
        translation: ['Menjelang hujan, kaki yang dulu pernah cedera kadang terasa nyeri.', 'Before it rains, the leg I injured long ago sometimes aches.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 痛[いた]む.', 'Choose the right meaning for 痛[いた]む.'],
        '痛[いた]む',
        [
          ['terasa sakit; nyeri', 'to ache; to hurt'],
          ['sembuh', 'to heal'],
          ['menolong', 'to help'],
          ['kesulitan', 'to be troubled'],
        ],
        0,
        [
          ['Benar! 痛[いた]む berarti terasa sakit atau nyeri.', 'Correct! 痛[いた]む means to ache or hurt.'],
          ['Sembuh adalah 治[なお]る.', 'To heal is 治[なお]る.'],
          ['Menolong adalah 助[たす]ける.', 'To help is 助[たす]ける.'],
          ['Kesulitan adalah 困[こま]る.', 'To be troubled is 困[こま]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih bentuk -te yang benar untuk kata kerja golongan 1 痛[いた]む.', 'Choose the correct te-form of the Godan verb 痛[いた]む.'],
        'きのうから腰[こし]が（　）、長[なが]く立[た]っていられません。',
        [
          ['痛[いた]んで', '痛[いた]んで'],
          ['痛[いた]って', '痛[いた]って'],
          ['痛[いた]いて', '痛[いた]いて'],
          ['痛[いた]みて', '痛[いた]みて'],
        ],
        0,
        [
          ['Tepat! Kata kerja godan berakhiran む berubah menjadi んで: 痛む → 痛んで.', 'Correct! Godan verbs ending in む take んで: 痛む → 痛んで.'],
          ['って dipakai untuk akhiran う/つ/る.', 'って is for う/つ/る endings.'],
          ['いて dipakai untuk akhiran く.', 'いて is for く endings.'],
          ['痛みて adalah bentuk yang salah.', '痛みて is incorrect.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V752',
    meaning: ['bersin', 'sneeze'],
    usage: [
      'Menyebut bersin; berpasangan alami dengan 出る (くしゃみが出る = bersin-bersin) atau する (くしゃみをする = bersin). Biasanya ditulis dengan hiragana.',
      'A sneeze; pairs naturally with 出る (くしゃみが出る = to sneeze / keep sneezing) or する (くしゃみをする = to sneeze). Usually written in hiragana.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'くしゃみが出[で]る', translation: ['bersin-bersin', 'to sneeze'] },
        { ja: 'くしゃみが止[と]まらない', translation: ['bersin tidak berhenti', 'cannot stop sneezing'] },
      ],
    },
    examples: [
      {
        context: ['Alergi debu', 'Dust allergy'],
        ja: '部屋[へや]を掃除[そうじ]していたら、ほこりでくしゃみが何回[なんかい]も出[で]ました。',
        translation: ['Saat membersihkan kamar, saya bersin berkali-kali karena debu.', 'While cleaning my room, I sneezed several times from the dust.'],
      },
      {
        context: ['Gejala awal pilek', 'Early cold'],
        ja: '今朝[けさ]からくしゃみと鼻水[はなみず]が止[と]まりません。',
        translation: ['Sejak pagi ini bersin dan ingus saya tidak berhenti.', 'Since this morning I cannot stop sneezing and my nose keeps running.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk くしゃみ.', 'Choose the right meaning for くしゃみ.'],
        'くしゃみ',
        [
          ['bersin', 'sneeze'],
          ['batuk', 'cough'],
          ['demam', 'fever'],
          ['kelelahan', 'fatigue'],
        ],
        0,
        [
          ['Benar! くしゃみ berarti bersin.', 'Correct! くしゃみ means sneeze.'],
          ['Batuk adalah 咳[せき].', 'Cough is 咳[せき].'],
          ['Demam adalah 熱[ねつ].', 'Fever is 熱[ねつ].'],
          ['Kelelahan adalah 疲[つか]れ.', 'Fatigue is 疲[つか]れ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi percakapan saat teman tiba-tiba bersin di tempat dingin.', 'Complete this remark when a friend suddenly sneezes in the cold.'],
        'あっ、大[おお]きな（　）が出[で]ましたね。寒[さむ]いですか。',
        [
          ['くしゃみ', 'くしゃみ'],
          ['薬局[やっきょく]', '薬局[やっきょく]'],
          ['診察[しんさつ]', '診察[しんさつ]'],
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
        ],
        0,
        [
          ['Tepat! 大きなくしゃみが出る berarti bersin dengan keras.', 'Correct! 大きなくしゃみが出る means to let out a big sneeze.'],
          ['薬局 berarti apotek.', '薬局 means pharmacy.'],
          ['診察 berarti pemeriksaan medis.', '診察 means medical exam.'],
          ['休憩 berarti istirahat.', '休憩 means rest.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V753',
    meaning: ['sembuh; pulih', 'to heal; to recover; to get well'],
    usage: [
      'Kata kerja intransitif golongan 1 khusus untuk penyakit, luka, atau gejala tubuh yang sembuh (風邪が治る = pilek sembuh). Pasangan transitifnya adalah 治す (menyembuhkan). Untuk benda rusak yang diperbaiki, pakai kanji 直る.',
      'Intransitive Godan verb specifically for illnesses, wounds, or symptoms healing (風邪が治る = the cold gets better). Transitive pair: 治す (to cure). For broken objects getting fixed, use 直る.',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      transitivity: 'intransitive',
      pair: { term: '治す', reading: 'なおす', role: 'transitive', note: ['transitif: menyembuhkan penyakit/luka', 'transitive: to cure an illness/injury'] },
      conjugations: { masu: '治[なお]ります', te: '治[なお]って', nai: '治[なお]らない' },
      collocations: [
        { ja: '風邪[かぜ]が治[なお]る', translation: ['pileknya sembuh', 'to recover from a cold'] },
        { ja: 'すっかり治[なお]る', translation: ['sembuh total', 'to heal completely'] },
      ],
      nuance: [
        {
          compareTerm: '直る',
          compareReading: 'なおる',
          diff: [
            '治る (dengan radikal air 氵) dipakai untuk penyakit dan luka yang sembuh; 直る dipakai untuk mesin, jam, atau kebiasaan yang diperbaiki.',
            '治る is for illnesses and injuries healing; 直る is for broken machines, clocks, or habits getting fixed.',
          ],
        },
      ],
      kanjiLinks: [{ character: '治', meaning: ['sembuh; mengobati', 'heal; cure'] }],
    },
    examples: [
      {
        context: ['Kembali sehat', 'Feeling better'],
        ja: '三日[みっか]休[やす]んだら、やっと風邪[かぜ]が治[なお]りました。',
        translation: ['Setelah istirahat tiga hari, akhirnya pilek saya sembuh.', 'After resting for three days, my cold finally went away.'],
      },
      {
        context: ['Pesan semangat', 'Get-well wish'],
        ja: '早[はや]くけがが治[なお]るといいですね。お大事[だいじ]に。',
        translation: ['Semoga lukanya cepat sembuh ya. Lekas membaik.', 'I hope your injury heals soon. Take care.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 治[なお]る.', 'Choose the right meaning for 治[なお]る.'],
        '治[なお]る',
        [
          ['sembuh; pulih', 'to heal; to recover'],
          ['terasa sakit', 'to ache'],
          ['menolong', 'to help'],
          ['berhati-hati', 'to be careful'],
        ],
        0,
        [
          ['Benar! 治[なお]る berarti sembuh atau pulih (dari sakit/luka).', 'Correct! 治[なお]る means to heal or recover.'],
          ['Terasa sakit adalah 痛[いた]む.', 'To ache is 痛[いた]む.'],
          ['Menolong adalah 助[たす]ける.', 'To help is 助[たす]ける.'],
          ['Berhati-hati adalah 気[き]をつける.', 'To be careful is 気[き]をつける.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih kanji yang tepat untuk menyembuhkan/pulih dari sakit perut.', 'Choose the right verb kanji for recovering from a stomachache.'],
        '薬[くすり]を飲[の]んで少[すこ]し寝[ね]たら、おなかの痛[いた]みがすっかり（　）。',
        [
          ['治[なお]りました', '治[なお]りました'],
          ['痛[いた]みました', '痛[いた]みました'],
          ['困[こま]りました', '困[こま]りました'],
          ['助[たす]けました', '助[たす]けました'],
        ],
        0,
        [
          ['Tepat! おなかの痛みがすっかり治りました berarti sakit perutnya sudah sembuh total.', 'Correct! おなかの痛みがすっかり治りました means the stomachache healed completely.'],
          ['痛みました berarti terasa sakit.', '痛みました means ached.'],
          ['困りました berarti kesulitan.', '困りました means was troubled.'],
          ['助けました berarti menolong.', '助けました means helped.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V754',
    meaning: ['obat minum; obat oral', 'oral medicine'],
    usage: [
      'Obat yang dikonsumsi lewat mulut (tablet, kapsul, puyer, atau sirop), dibedakan dari 塗り薬 (ぬりぐすり = obat oles/salep) dan 目薬 (めぐすり = obat tetes mata).',
      'Medicine taken by mouth (tablets, capsules, powder, or syrup), contrasted with 塗り薬 (ぬりぐすり = ointment) and 目薬 (めぐすり = eye drops).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '飲[の]み薬[ぐすり]をもらう', translation: ['mendapat obat minum', 'to receive oral medicine'] },
        { ja: '飲[の]み薬[ぐすり]と塗[ぬ]り薬[ぐすり]', translation: ['obat minum dan obat oles', 'oral medicine and ointment'] },
      ],
      kanjiLinks: [
        { character: '飲', meaning: ['minum', 'drink; take orally'] },
        { character: '薬', meaning: ['obat', 'medicine'] },
      ],
    },
    examples: [
      {
        context: ['Di apotek', 'At the pharmacy'],
        ja: '医師[いし]から三日分[みっかぶん]の飲[の]み薬[ぐすり]を出[だ]してもらいました。',
        translation: ['Dokter meresepkan obat minum untuk tiga hari kepada saya.', 'The doctor prescribed three days’ worth of oral medicine for me.'],
      },
      {
        context: ['Penjelasan apoteker', 'Pharmacist’s explanation'],
        ja: 'こちらは飲[の]み薬[ぐすり]で、あちらはのどに塗[ぬ]る薬[くすり]です。',
        translation: ['Ini obat minum, sedangkan yang itu obat oles untuk tenggorokan.', 'This one is oral medicine, and that one is topical medicine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 飲[の]み薬[ぐすり].', 'Choose the right meaning for 飲[の]み薬[ぐすり].'],
        '飲[の]み薬[ぐすり]',
        [
          ['obat minum; obat oral', 'oral medicine'],
          ['apotek', 'pharmacy'],
          ['pemeriksaan medis', 'medical exam'],
          ['layanan medis', 'medical services'],
        ],
        0,
        [
          ['Benar! 飲[の]み薬[ぐすり] berarti obat minum (obat oral).', 'Correct! 飲[の]み薬[ぐすり] means oral medicine.'],
          ['Apotek adalah 薬局[やっきょく].', 'Pharmacy is 薬局[やっきょく].'],
          ['Pemeriksaan medis adalah 診察[しんさつ].', 'Medical exam is 診察[しんさつ].'],
          ['Layanan medis adalah 医療[いりょう].', 'Medical services are 医療[いりょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk apoteker tentang obat tablet dan sirop.', 'Complete the pharmacist’s instruction for oral tablets.'],
        'この（　）は朝[あさ]と夜[よる]の食後[しょくご]に飲[の]んでください。',
        [
          ['飲[の]み薬[ぐすり]', '飲[の]み薬[ぐすり]'],
          ['歯医者[はいしゃ]', '歯医者[はいしゃ]'],
          ['くしゃみ', 'くしゃみ'],
          ['背中[せなか]', '背中[せなか]'],
        ],
        0,
        [
          ['Tepat! 飲み薬 adalah obat yang diminum setelah makan.', 'Correct! 飲み薬 is oral medicine taken after meals.'],
          ['歯医者 berarti dokter gigi.', '歯医者 means dentist.'],
          ['くしゃみ berarti bersin.', 'くしゃみ means sneeze.'],
          ['背中 berarti punggung.', '背中 means back.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V755',
    meaning: ['istirahat; jeda', 'break; rest; intermission'],
    usage: [
      'Rehat sejenak di tengah pekerjaan, belajar, atau perjalanan (休憩する = beristirahat sejenak; 休憩室 = ruang istirahat).',
      'A short rest or break in the middle of work, study, or travel (休憩する = to take a break; 休憩室 = break room).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '少[すこ]し休憩[きゅうけい]する', translation: ['beristirahat sebentar', 'to take a short break'] },
        { ja: '休憩[きゅうけい]をとる', translation: ['mengambil waktu istirahat', 'to take a break'] },
      ],
      kanjiLinks: [
        { character: '休', meaning: ['beristirahat', 'rest'] },
        { character: '憩', meaning: ['rehat; melepas penat', 'relax; repose'] },
      ],
    },
    examples: [
      {
        context: ['Belajar kelompok', 'Study group'],
        ja: '二時間[にじかん]も続[つづ]けて勉強[べんきょう]したので、そろそろ休憩[きゅうけい]しましょう。',
        translation: ['Kita sudah belajar dua jam berturut-turut, mari istirahat sebentar.', 'We have been studying for two hours straight, so let us take a break soon.'],
      },
      {
        context: ['Menyetir jarak jauh', 'Long drive'],
        ja: '安全[あんぜん]のため、高速道路[こうそくどうろ]では二時間[にじかん]ごとに休憩[きゅうけい]をとります。',
        translation: ['Demi keselamatan, di jalan tol kami mengambil istirahat setiap dua jam.', 'For safety, we take a break every two hours on the expressway.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 休憩[きゅうけい].', 'Choose the right meaning for 休憩[きゅうけい].'],
        '休憩[きゅうけい]',
        [
          ['istirahat; jeda', 'break; rest'],
          ['kelelahan', 'fatigue'],
          ['pemeriksaan', 'examination'],
          ['khawatir', 'worry'],
        ],
        0,
        [
          ['Benar! 休憩[きゅうけい] berarti istirahat atau jeda sejenak.', 'Correct! 休憩[きゅうけい] means a break or rest.'],
          ['Kelelahan adalah 疲[つか]れ.', 'Fatigue is 疲[つか]れ.'],
          ['Pemeriksaan medis adalah 診察[しんさつ].', 'Medical exam is 診察[しんさつ].'],
          ['Khawatir adalah 心配[しんぱい].', 'Worry is 心配[しんぱい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ajakan rekan kerja saat mata mulai lelah.', 'Complete a coworker’s suggestion when eyes get tired.'],
        '目[め]が疲[つか]れましたね。コーヒーでも飲[の]んで十分[じゅっぷん]（　）しませんか。',
        [
          ['休憩[きゅうけい]', '休憩[きゅうけい]'],
          ['病気[びょうき]', '病気[びょうき]'],
          ['診察[しんさつ]', '診察[しんさつ]'],
          ['医療[いりょう]', '医療[いりょう]'],
        ],
        0,
        [
          ['Tepat! 十分休憩しませんか berarti "Bagaimana kalau kita istirahat 10 menit?"', 'Correct! 十分休憩しませんか means "Shall we take a 10-minute break?"'],
          ['病気 berarti penyakit.', '病気 means illness.'],
          ['診察 berarti pemeriksaan medis.', '診察 means medical exam.'],
          ['医療 berarti layanan medis.', '医療 means medical care.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V756',
    meaning: ['perlahan; santai; tanpa terburu-buru', 'slowly; leisurely; at ease'],
    usage: [
      'Memiliki dua nuansa penting: kecepatan yang pelan (ゆっくり話す = berbicara pelan) dan istirahat/santai tanpa buru-buru (ゆっくり休む = istirahat dengan tenang).',
      'Has two key uses: slow speed (ゆっくり話す = speak slowly) and unhurried relaxation (ゆっくり休む = get plenty of rest).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'ゆっくり休[やす]む', translation: ['beristirahat dengan tenang', 'to rest well / take it easy'] },
        { ja: 'ゆっくり話[はな]す', translation: ['berbicara pelan-pelan', 'to speak slowly'] },
      ],
    },
    examples: [
      {
        context: ['Menjenguk teman sakit', 'Checking on a sick friend'],
        ja: '今日[きょう]は無理[むり]をしないで、家[いえ]でゆっくり休[やす]んでくださいね。',
        translation: ['Hari ini jangan memaksakan diri, istirahatlah dengan tenang di rumah ya.', 'Do not push yourself today—please get plenty of rest at home.'],
      },
      {
        context: ['Meminta lawan bicara memperlambat', 'Asking someone to slow down'],
        ja: 'すみません、もう少[すこ]しゆっくり話[はな]していただけますか。',
        translation: ['Maaf, bisakah Anda berbicara sedikit lebih pelan?', 'Excuse me, could you speak a little more slowly?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ゆっくり.', 'Choose the right meaning for ゆっくり.'],
        'ゆっくり',
        [
          ['perlahan; santai', 'slowly; at ease'],
          ['lebih awal; cepat', 'early; quickly'],
          ['berat; gawat', 'tough; serious'],
          ['mengantuk', 'sleepy'],
        ],
        0,
        [
          ['Benar! ゆっくり berarti perlahan atau dengan santai/tenang.', 'Correct! ゆっくり means slowly or leisurely.'],
          ['Lebih awal/cepat adalah 早[はや]く.', 'Early/quickly is 早[はや]く.'],
          ['Berat/gawat adalah 大変[たいへん].', 'Tough/serious is 大変[たいへん].'],
          ['Mengantuk adalah 眠[ねむ]い.', 'Sleepy is 眠[ねむ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ucapan hangat kepada tamu di rumah.', 'Complete a warm greeting to a guest at home.'],
        'どうぞ、時間[じかん]を気[き]にしないで（　）していってください。',
        [
          ['ゆっくり', 'ゆっくり'],
          ['早[はや]く', '早[はや]く'],
          ['大変[たいへん]', '大変[たいへん]'],
          ['痛[いた]く', '痛[いた]く'],
        ],
        0,
        [
          ['Tepat! ゆっくりしていってください berarti "Silakan bersantai tanpa buru-buru."', 'Correct! ゆっくりしていってください means "Please make yourself at home and stay as long as you like."'],
          ['早く berarti cepat-cepat.', '早く means quickly.'],
          ['大変 berarti berat/gawat.', '大変 means tough.'],
          ['痛く berarti terasa sakit.', '痛く means painfully.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V757',
    meaning: ['lebih awal; segera; cepat', 'early; soon; quickly'],
    usage: [
      'Bentuk kata keterangan dari 早い (cepat dalam waktu / awal). Sering dipakai dalam 早く寝る (tidur lebih awal) dan 早く治る (cepat sembuh). Untuk kecepatan gerak (berlari cepat), biasanya memakai kanji 速く.',
      'Adverbial form of 早い (early/soon in time). Commonly used in 早く寝る (to go to bed early) and 早く治る (to heal quickly). For physical speed (running fast), 速く is typically used.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '早[はや]く寝[ね]る', translation: ['tidur lebih awal', 'to go to bed early'] },
        { ja: '早[はや]く治[なお]る', translation: ['cepat sembuh', 'to recover quickly'] },
      ],
      nuance: [
        {
          compareTerm: '速く',
          compareReading: 'はやく',
          diff: [
            '早く berkaitan dengan waktu (lebih awal, segera: 早く起きる, 早く治る); 速く berkaitan dengan kecepatan fisik (速く走る = berlari kencang).',
            '早く relates to time (early/soon: 早く起きる, 早く治る); 速く relates to physical speed (速く走る = to run fast).',
          ],
        },
      ],
      kanjiLinks: [{ character: '早', meaning: ['awal; segera', 'early; prompt'] }],
    },
    examples: [
      {
        context: ['Saat tidak enak badan', 'When feeling under the weather'],
        ja: '少[すこ]し頭[あたま]が痛[いた]いので、今夜[こんや]は早[はや]く寝[ね]ます。',
        translation: ['Karena kepala agak sakit, malam ini saya mau tidur lebih awal.', 'My head hurts a little, so I will go to bed early tonight.'],
      },
      {
        context: ['Mendoakan teman', 'Wishing recovery'],
        ja: '風邪[かぜ]が一日[いちにち]も早[はや]く治[なお]りますように。',
        translation: ['Semoga pilekmu sembuh secepat mungkin.', 'I hope your cold gets better as soon as possible.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 早[はや]く.', 'Choose the right meaning for 早[はや]く.'],
        '早[はや]く',
        [
          ['lebih awal; segera', 'early; soon'],
          ['perlahan; santai', 'slowly'],
          ['khawatir', 'worried'],
          ['mengantuk', 'sleepy'],
        ],
        0,
        [
          ['Benar! 早[はや]く berarti lebih awal atau segera.', 'Correct! 早[はや]く means early or soon.'],
          ['Perlahan adalah ゆっくり.', 'Slowly is ゆっくり.'],
          ['Khawatir adalah 心配[しんぱい].', 'Worried is 心配[しんぱい].'],
          ['Mengantuk adalah 眠[ねむ]い.', 'Sleepy is 眠[ねむ]い.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat sebelum perjalanan pagi besok.', 'Complete this sentence before an early trip tomorrow.'],
        '明日[あした]は六時[ろくじ]の電車[でんしゃ]に乗[の]るので、朝[あさ]（　）起[お]きなければなりません。',
        [
          ['早[はや]く', '早[はや]く'],
          ['ゆっくり', 'ゆっくり'],
          ['大変[たいへん]', '大変[たいへん]'],
          ['眠[ねむ]く', '眠[ねむ]く'],
        ],
        0,
        [
          ['Tepat! 朝早く起きる berarti bangun pagi lebih awal.', 'Correct! 朝早く起きる means to wake up early in the morning.'],
          ['ゆっくり berarti santai/perlahan.', 'ゆっくり means slowly/leisurely.'],
          ['大変 berarti berat/gawat.', '大変 means tough.'],
          ['眠く berarti menjadi mengantuk.', '眠く means getting sleepy.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V758',
    meaning: ['berhati-hati; waspada', 'to be careful; to pay attention'],
    usage: [
      'Ungkapan kata kerja golongan 2 (ichidan). Hal yang harus diwaspadai ditandai dengan partikel に (車に気をつける = hati-hati terhadap mobil; 体に気をつける = jaga kesehatan).',
      'Ichidan (Group 2) verb phrase. What you are being careful about is marked with に (車に気をつける = watch out for cars; 体に気をつける = take care of your health).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      conjugations: { masu: '気[き]をつけます', te: '気[き]をつけて', nai: '気[き]をつけない' },
      collocations: [
        { ja: '車[くるま]に気[き]をつける', translation: ['berhati-hati terhadap mobil', 'to watch out for cars'] },
        { ja: '気[き]をつけて帰[かえ]ってね', translation: ['hati-hati di jalan pulang ya', 'get home safely'] },
      ],
      trap: {
        wrong: '車を気をつける',
        right: '車に気をつける',
        note: [
          'Karena 気をつける sudah memiliki objek を (気), hal yang diwaspadai wajib ditandai dengan partikel に (bukan を ganda).',
          'Because 気をつける already contains を (気), the thing to watch out for takes に (never a double を).',
        ],
      },
      kanjiLinks: [{ character: '気', meaning: ['perhatian; kesadaran', 'attention; spirit'] }],
    },
    examples: [
      {
        context: ['Melepas teman pulang', 'Seeing a friend off'],
        ja: '道[みち]がすべりやすいですから、気[き]をつけて帰[かえ]ってくださいね。',
        translation: ['Jalannya licin, jadi hati-hati di jalan pulang ya.', 'The road is slippery, so please be careful on your way home.'],
      },
      {
        context: ['Menjaga kesehatan', 'Staying healthy'],
        ja: '最近[さいきん]インフルエンザがはやっているので、手洗[てあら]いに気[き]をつけています。',
        translation: ['Akhir-akhir ini flu sedang mewabah, jadi saya memperhatikan cuci tangan.', 'Flu has been going around lately, so I am careful about washing my hands.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 気[き]をつける.', 'Choose the right meaning for 気[き]をつける.'],
        '気[き]をつける',
        [
          ['berhati-hati; waspada', 'to be careful; to pay attention'],
          ['menolong', 'to help'],
          ['kesulitan', 'to be troubled'],
          ['sembuh', 'to heal'],
        ],
        0,
        [
          ['Benar! 気[き]をつける berarti berhati-hati atau memperhatikan.', 'Correct! 気[き]をつける means to be careful or pay attention.'],
          ['Menolong adalah 助[たす]ける.', 'To help is 助[たす]ける.'],
          ['Kesulitan adalah 困[こま]る.', 'To be troubled is 困[こま]る.'],
          ['Sembuh adalah 治[なお]る.', 'To heal is 治[なお]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Pilih partikel yang tepat untuk melengkapi peringatan berikut.', 'Choose the right particle to complete this warning.'],
        '夜[よる]は暗[くら]いので、自転車[じてんしゃ]（　）気[き]をつけて歩[ある]きましょう。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['で', 'で'],
          ['の', 'の'],
        ],
        0,
        [
          ['Tepat! Pola bakunya adalah 〈hal yang diwaspadai〉に気をつける.', 'Correct! The standard pattern is 〈thing to watch out for〉に気をつける.'],
          ['Jangan pakai を ganda sebelum 気をつける.', 'Do not use a double を before 気をつける.'],
          ['で tidak dipakai untuk objek kewaspadaan.', 'で does not mark the target of 気をつける.'],
          ['の tidak menghubungkan kata benda langsung ke 気をつける.', 'の does not connect directly to 気をつける here.'],
        ],
        { skill: 'application' },
      ),
    ],
  },
  {
    id: 'V759',
    meaning: ['menolong; menyelamatkan', 'to help; to rescue; to save'],
    usage: [
      'Kata kerja transitif golongan 2 (ichidan) untuk menolong orang yang sedang kesusahan atau dalam bahaya (困っている人を助ける; 助けて！ = Tolong!). Pasangan intransitifnya adalah 助かる (tertolong/terbantu).',
      'Transitive Ichidan verb for helping or rescuing someone in trouble or danger (困っている人を助ける; 助けて！ = Help!). Intransitive pair: 助かる (to be helped/saved).',
    ],
    guide: {
      pos: 'verb-2',
      register: 'neutral',
      transitivity: 'transitive',
      pair: { term: '助かる', reading: 'たすかる', role: 'intransitive', note: ['intransitif: tertolong / sangat terbantu', 'intransitive: to be helped/saved'] },
      conjugations: { masu: '助[たす]けます', te: '助[たす]けて', nai: '助[たす]けない' },
      collocations: [
        { ja: '困[こま]っている人[ひと]を助[たす]ける', translation: ['menolong orang yang kesusahan', 'to help someone in trouble'] },
        { ja: '命[いのち]を助[たす]ける', translation: ['menyelamatkan nyawa', 'to save a life'] },
      ],
      kanjiLinks: [{ character: '助', meaning: ['menolong; membantu', 'help; rescue'] }],
    },
    examples: [
      {
        context: ['Saling tolong', 'Helping each other'],
        ja: '道[みち]に迷[まよ]っていた旅行者[りょこうしゃ]を駅[えき]まで案内[あんない]して助[たす]けました。',
        translation: ['Saya menolong wisatawan yang tersesat dengan memandunya sampai stasiun.', 'I helped a lost traveler by guiding them to the station.'],
      },
      {
        context: ['Saat kerja sama', 'Teamwork'],
        ja: '仕事[しごと]が大変[たいへん]なときは、みんなで助[たす]け合[あ]っています。',
        translation: ['Saat pekerjaan sedang berat, kami semua saling membantu.', 'When work gets tough, we all help one another out.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 助[たす]ける.', 'Choose the right meaning for 助[たす]ける.'],
        '助[たす]ける',
        [
          ['menolong; menyelamatkan', 'to help; to rescue'],
          ['kesulitan', 'to be troubled'],
          ['terasa sakit', 'to ache'],
          ['sembuh', 'to heal'],
        ],
        0,
        [
          ['Benar! 助[たす]ける berarti menolong atau menyelamatkan.', 'Correct! 助[たす]ける means to help or rescue.'],
          ['Kesulitan adalah 困[こま]る.', 'To be troubled is 困[こま]る.'],
          ['Terasa sakit adalah 痛[いた]む.', 'To ache is 痛[いた]む.'],
          ['Sembuh adalah 治[なお]る.', 'To heal is 治[なお]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menolong anak kecil yang terjatuh.', 'Complete this sentence about helping a child who fell.'],
        '転[ころ]んで泣[な]いていた子[こ]どもを起[お]こして（　）あげました。',
        [
          ['助[たす]けて', '助[たす]けて'],
          ['困[こま]って', '困[こま]って'],
          ['治[なお]って', '治[なお]って'],
          ['痛[いた]んで', '痛[いた]んで'],
        ],
        0,
        [
          ['Tepat! 助けてあげる berarti menolong seseorang.', 'Correct! 助けてあげる means to help someone out.'],
          ['困って berarti kebingungan/kesulitan.', '困って means being troubled.'],
          ['治って berarti sembuh.', '治って means healed.'],
          ['痛んで berarti terasa nyeri.', '痛んで means aching.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V760',
    meaning: ['kesulitan; kebingungan; repot', 'to be troubled; to be in a bind'],
    usage: [
      'Kata kerja golongan 1 (godan) saat menghadapi masalah yang membuat bingung atau repot (道が分からなくて困っている = sedang kebingungan karena tidak tahu jalan; 困ったなあ = wah, repot nih).',
      'Godan (Group 1) verb for being in trouble or at a loss (道が分からなくて困っている = stuck not knowing the way; 困ったなあ = what a bind).',
    ],
    guide: {
      pos: 'verb-1',
      register: 'neutral',
      conjugations: { masu: '困[こま]ります', te: '困[こま]って', nai: '困[こま]らない' },
      collocations: [
        { ja: '困[こま]っている人[ひと]', translation: ['orang yang sedang kesulitan', 'someone in trouble'] },
        { ja: '道[みち]に迷[まよ]って困[こま]る', translation: ['kebingungan karena tersesat', 'to be stuck after getting lost'] },
      ],
      kanjiLinks: [{ character: '困', meaning: ['kesulitan; terjepit', 'be troubled; stuck'] }],
    },
    examples: [
      {
        context: ['Ketinggalan dompet', 'Forgot wallet'],
        ja: '財布[さいふ]を家[いえ]に忘[わす]れてしまい、切符[きっぷ]が買[か]えなくて困[こま]りました。',
        translation: ['Saya lupa membawa dompet dari rumah sehingga kesulitan tidak bisa membeli tiket.', 'I left my wallet at home and was in a bind unable to buy a ticket.'],
      },
      {
        context: ['Menawarkan bantuan', 'Offering help'],
        ja: '何[なに]か困[こま]ったことがあったら、いつでも連絡[れんらく]してくださいね。',
        translation: ['Kalau ada kesulitan apa pun, silakan hubungi saya kapan saja ya.', 'If you ever run into trouble, please get in touch anytime.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 困[こま]る.', 'Choose the right meaning for 困[こま]る.'],
        '困[こま]る',
        [
          ['kesulitan; kebingungan', 'to be troubled; to be in a bind'],
          ['menolong', 'to help'],
          ['sembuh', 'to recover'],
          ['berhati-hati', 'to be careful'],
        ],
        0,
        [
          ['Benar! 困[こま]る berarti merasa kesulitan atau kebingungan.', 'Correct! 困[こま]る means to be troubled or in a bind.'],
          ['Menolong adalah 助[たす]ける.', 'To help is 助[たす]ける.'],
          ['Sembuh adalah 治[なお]る.', 'To recover is 治[なお]る.'],
          ['Berhati-hati adalah 気[き]をつける.', 'To be careful is 気[き]をつける.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang gangguan kereta saat pagi hari.', 'Complete this sentence about a morning train stoppage.'],
        '朝[あさ]から電車[でんしゃ]が止[と]まって、会社[かいしゃ]へ行[い]けなくて（　）います。',
        [
          ['困[こま]って', '困[こま]って'],
          ['治[なお]って', '治[なお]って'],
          ['痛[いた]んで', '痛[いた]んで'],
          ['助[たす]けて', '助[たす]けて'],
        ],
        0,
        [
          ['Tepat! 行けなくて困っています berarti sedang kesulitan karena tidak bisa berangkat.', 'Correct! 行けなくて困っています means I am in a bind because I cannot get to work.'],
          ['治って berarti sembuh.', '治って means healed.'],
          ['痛んで berarti nyeri.', '痛んで means aching.'],
          ['助けて berarti menolong.', '助けて means helping.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
