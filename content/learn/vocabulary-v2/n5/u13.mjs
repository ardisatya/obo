// JLPT N5 Unit 13 — Izin dan aturan (Permissions and Rules)
// Single-source bilingual authored module (40 items: V481–V520).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V481',
    meaning: ['aturan; peraturan', 'rule; regulation'],
    usage: [
      'Menyebut aturan resmi di sekolah, kantor, asrama, atau fasilitas umum. Sering berpasangan dengan kata kerja 守る (mematuhi).',
      'Refers to official rules or regulations at school, work, dormitories, or public facilities. Commonly pairs with the verb 守る (to obey/follow).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '規則[きそく]を守[まも]る', translation: ['mematuhi aturan', 'to follow the rules'] },
        { ja: '学校[がっこう]の規則[きそく]', translation: ['peraturan sekolah', 'school rules'] },
      ],
      nuance: [
        {
          compareTerm: 'ルール',
          compareReading: 'ルール',
          diff: [
            '規則 terasa lebih formal/tertulis (peraturan asrama, perusahaan); ルール lebih luwes dan sering dipakai untuk permainan, etiket, atau kesepakatan sehari-hari.',
            '規則 sounds more formal and institutional; ルール is broader and common for games, etiquette, or everyday guidelines.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '規', meaning: ['patokan; standar', 'standard; measure'] },
        { character: '則', meaning: ['aturan; kaidah', 'rule; law'] },
      ],
    },
    examples: [
      {
        context: ['Orientasi asrama', 'Dorm orientation'],
        ja: '寮[りょう]ではみんなが規則[きそく]を守[まも]って生活[せいかつ]しています。',
        translation: ['Di asrama semua orang hidup dengan mematuhi peraturan.', 'At the dormitory, everyone lives by following the rules.'],
      },
      {
        context: ['Papan pengumuman', 'Notice board'],
        ja: '図書館[としょかん]の規則[きそく]をよく読[よ]んでから使[つか]ってください。',
        translation: ['Silakan baca peraturan perpustakaan baik-baik sebelum menggunakannya.', 'Please read the library regulations carefully before using it.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 規則[きそく].', 'Choose the right meaning for 規則[きそく].'],
        '規則[きそく]',
        [
          ['aturan; peraturan', 'rule; regulation'],
          ['izin', 'permission'],
          ['larangan merokok', 'no smoking'],
          ['tempat parkir', 'parking lot'],
        ],
        0,
        [
          ['Benar! 規則[きそく] berarti aturan atau peraturan.', 'Correct! 規則[きそく] means rule or regulation.'],
          ['Izin adalah 許可[きょか].', 'Permission is 許可[きょか].'],
          ['Larangan merokok adalah 禁煙[きんえん].', 'No smoking is 禁煙[きんえん].'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mematuhi tata tertib perusahaan berikut.', 'Complete this sentence about obeying company regulations.'],
        '会社[かいしゃ]の（　）をきちんと守[まも]らなければなりません。',
        [
          ['規則[きそく]', '規則[きそく]'],
          ['階段[かいだん]', '階段[かいだん]'],
          ['廊下[ろうか]', '廊下[ろうか]'],
          ['ゴミ', 'ゴミ'],
        ],
        0,
        [
          ['Tepat! 規則を守る berarti mematuhi peraturan.', 'Correct! 規則を守る means to follow the rules.'],
          ['階段 berarti tangga.', '階段 means stairs.'],
          ['廊下 berarti lorong.', '廊下 means hallway.'],
          ['ゴミ berarti sampah.', 'ゴミ means trash.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V482',
    meaning: ['larangan; dilarang', 'prohibition; ban'],
    usage: [
      'Banyak muncul di papan tanda fasilitas umum dalam pola 〈tindakan〉 + 禁止, seperti 飲食禁止 (dilarang makan & minum) atau 進入禁止 (dilarang masuk).',
      'Frequently seen on public signs as 〈action〉 + 禁止, such as 飲食禁止 (no food or drink) or 撮影禁止 (no photography).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '撮影[さつえい]禁止[きんし]', translation: ['dilarang memotret / merekam', 'photography prohibited'] },
        { ja: '駐車[ちゅうしゃ]禁止[きんし]', translation: ['dilarang parkir', 'no parking'] },
      ],
      kanjiLinks: [
        { character: '禁', meaning: ['melarang', 'forbid; prohibit'] },
        { character: '止', meaning: ['berhenti', 'stop'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam museum', 'Inside a museum'],
        ja: 'この部屋[へや]では飲食[いんしょく]が禁止[きんし]されています。',
        translation: ['Di ruangan ini makan dan minum dilarang.', 'Eating and drinking are prohibited in this room.'],
      },
      {
        context: ['Tanda di gerbang', 'Gate sign'],
        ja: 'ここは危険[きけん]なので、立[た]ち入[い]り禁止[きんし]です。',
        translation: ['Karena di sini berbahaya, dilarang masuk.', 'Because it is dangerous here, entry is prohibited.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 禁止[きんし].', 'Choose the right meaning for 禁止[きんし].'],
        '禁止[きんし]',
        [
          ['larangan; dilarang', 'prohibition; ban'],
          ['aman', 'safe'],
          ['bebas', 'free'],
          ['perhatian', 'caution'],
        ],
        0,
        [
          ['Benar! 禁止[きんし] berarti larangan.', 'Correct! 禁止[きんし] means prohibition.'],
          ['Aman adalah 安全[あんぜん].', 'Safe is 安全[あんぜん].'],
          ['Bebas adalah 自由[じゆう].', 'Free is 自由[じゆう].'],
          ['Perhatian adalah 注意[ちゅうい].', 'Caution is 注意[ちゅうい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi papan larangan memotret di galeri seni berikut.', 'Complete this no-photography sign at an art gallery.'],
        '美術館[びじゅつかん]の中[なか]は写真撮影[しゃしんさつえい]（　）です。',
        [
          ['禁止[きんし]', '禁止[きんし]'],
          ['自由[じゆう]', '自由[じゆう]'],
          ['安全[あんぜん]', '安全[あんぜん]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
        ],
        0,
        [
          ['Tepat! 写真撮影禁止 berarti dilarang mengambil foto.', 'Correct! 写真撮影禁止 means photography is prohibited.'],
          ['自由 berarti bebas, tidak sesuai dengan konteks larangan.', '自由 means free, which does not match a ban sign.'],
          ['安全 berarti aman.', '安全 means safe.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V483',
    meaning: ['perhatian; peringatan; hati-hati', 'caution; attention; warning'],
    usage: [
      'Dipakai pada rambu peringatan (足元注意 "hati-hati langkah") atau bersama する (注意する = berhati-hati / menegur).',
      'Used on caution signs (足元注意 "watch your step") and with する (注意する = to be careful / to warn someone).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '車[くるま]に注意[ちゅうい]する', translation: ['berhati-hati terhadap mobil', 'to watch out for cars'] },
        { ja: '足元[あしもと]注意[ちゅうい]', translation: ['hati-hati langkah kaki', 'watch your step'] },
      ],
      kanjiLinks: [
        { character: '注', meaning: ['menuang; memusatkan', 'pour; concentrate'] },
        { character: '意', meaning: ['pikiran; maksud', 'mind; meaning'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman kereta', 'Train announcement'],
        ja: 'ドアが閉[し]まります。手荷物[てにもつ]にご注意[ちゅうい]ください。',
        translation: ['Pintu akan tertutup. Harap berhati-hati dengan barang bawaan Anda.', 'The doors are closing. Please watch your belongings.'],
      },
      {
        context: ['Jalan licin', 'Slippery road'],
        ja: '雨[あめ]の日[ひ]は階段[かいだん]が滑[すべ]りやすいので、注意[ちゅうい]してください。',
        translation: ['Saat hujan tangga mudah licin, jadi harap berhati-hati.', 'On rainy days the stairs are slippery, so please be careful.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 注意[ちゅうい].', 'Choose the right meaning for 注意[ちゅうい].'],
        '注意[ちゅうい]',
        [
          ['perhatian; peringatan', 'caution; warning'],
          ['izin resmi', 'official permission'],
          ['tempat sampah', 'trash can'],
          ['bebas', 'free'],
        ],
        0,
        [
          ['Benar! 注意[ちゅうい] berarti perhatian atau peringatan.', 'Correct! 注意[ちゅうい] means caution or warning.'],
          ['Izin adalah 許可[きょか].', 'Permission is 許可[きょか].'],
          ['Tempat sampah adalah ごみ箱[ばこ].', 'Trash can is ごみ箱[ばこ].'],
          ['Bebas adalah 自由[じゆう].', 'Free is 自由[じゆう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan di dekat pintu otomatis berikut.', 'Complete this warning near an automatic door.'],
        '自動[じどう]ドアに指[ゆび]をはさまないように（　）してください。',
        [
          ['注意[ちゅうい]', '注意[ちゅうい]'],
          ['許可[きょか]', '許可[きょか]'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
          ['規則[きそく]', '規則[きそく]'],
        ],
        0,
        [
          ['Tepat! 注意してください berarti harap berhati-hati.', 'Correct! 注意してください means please be careful.'],
          ['許可 berarti izin.', '許可 means permission.'],
          ['禁煙 berarti dilarang merokok.', '禁煙 means no smoking.'],
          ['規則 berarti peraturan.', '規則 means regulation.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V484',
    meaning: ['aman; keselamatan', 'safe; safety'],
    usage: [
      'Kata sifat-na yang juga bisa dipakai sebagai kata benda ("keselamatan"). Lawan katanya adalah 危険 (berbahaya).',
      'A na-adjective meaning "safe" that also works as a noun ("safety"). Its opposite is 危険 (dangerous).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '安全[あんぜん]な場所[ばしょ]', translation: ['tempat yang aman', 'a safe place'] },
        { ja: '安全[あんぜん]に運転[うんてん]する', translation: ['mengemudi dengan aman', 'to drive safely'] },
      ],
      kanjiLinks: [
        { character: '安', meaning: ['tenang; murah', 'peaceful; cheap'] },
        { character: '全', meaning: ['seluruh; utuh', 'whole; complete'] },
      ],
    },
    examples: [
      {
        context: ['Lingkungan tempat tinggal', 'Neighborhood'],
        ja: 'この町[まち]は夜[よる]でも明[あか]るくて安全[あんぜん]です。',
        translation: ['Kota ini terang dan aman bahkan pada malam hari.', 'This town is bright and safe even at night.'],
      },
      {
        context: ['Instruksi darurat', 'Emergency instruction'],
        ja: '地震[じしん]のときは、まず安全[あんぜん]な場所[ばしょ]へ移動[いどう]してください。',
        translation: ['Saat gempa bumi, pertama-tama pindahlah ke tempat yang aman.', 'During an earthquake, please move to a safe place first.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 安全[あんぜん].', 'Choose the right meaning for 安全[あんぜん].'],
        '安全[あんぜん]',
        [
          ['aman; keselamatan', 'safe; safety'],
          ['berbahaya', 'dangerous'],
          ['larangan', 'prohibition'],
          ['merokok', 'smoking'],
        ],
        0,
        [
          ['Benar! 安全[あんぜん] berarti aman atau keselamatan.', 'Correct! 安全[あんぜん] means safe or safety.'],
          ['Berbahaya adalah 危険[きけん].', 'Dangerous is 危険[きけん].'],
          ['Larangan adalah 禁止[きんし].', 'Prohibition is 禁止[きんし].'],
          ['Merokok adalah 喫煙[きつえん].', 'Smoking is 喫煙[きつえん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang jalur pejalan kaki yang aman berikut.', 'Complete this sentence about a safe walkway for children.'],
        '子[こ]どもが歩[ある]く道[みち]は広[ひろ]くて（　）なほうが安心[あんしん]です。',
        [
          ['安全[あんぜん]', '安全[あんぜん]'],
          ['危険[きけん]', '危険[きけん]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['撮影[さつえい]', '撮影[さつえい]'],
        ],
        0,
        [
          ['Tepat! 安全な道 berarti jalan yang aman.', 'Correct! 安全な道 means a safe road.'],
          ['危険 berarti berbahaya, kebalikan dari 安心 (tenang).', '危険 means dangerous, opposite to feeling reassured.'],
          ['禁止 bukan kata sifat-na.', '禁止 is not a na-adjective.'],
          ['撮影 berarti pemotretan.', '撮影 means filming/photography.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V485',
    meaning: ['bahaya; berbahaya', 'dangerous; danger'],
    usage: [
      'Kata sifat-na yang agak resmi dan sering dipakai di rambu keselamatan atau berita. Dalam percakapan santai sehari-hari, 危ない (あぶない) lebih sering diucapkan.',
      'A slightly formal na-adjective common on safety signs and in news. In casual everyday speech, 危ない (あぶない) is heard more often.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '危険[きけん]な場所[ばしょ]', translation: ['tempat yang berbahaya', 'a dangerous place'] },
        { ja: '危険[きけん]を感[かん]じる', translation: ['merasakan bahaya', 'to sense danger'] },
      ],
      nuance: [
        {
          compareTerm: '危ない',
          compareReading: 'あぶない',
          diff: [
            '危ない dipakai spontan saat memperingatkan bahaya langsung ("Awas!"); 危険 lebih objektif/tertulis untuk menilai kondisi atau area berbahaya.',
            '危ない is shouted spontaneously for immediate hazards ("Watch out!"); 危険 is more formal/objective for signs and risk assessments.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '危', meaning: ['bahaya; genting', 'danger; peril'] },
        { character: '険', meaning: ['curam; berbahaya', 'steep; risky'] },
      ],
    },
    examples: [
      {
        context: ['Peringatan di stasiun', 'Station warning'],
        ja: '黄色[きいろ]い線[せん]の外側[そとがわ]を歩[ある]くのは危険[きけん]です。',
        translation: ['Berjalan di luar garis kuning itu berbahaya.', 'Walking outside the yellow line is dangerous.'],
      },
      {
        context: ['Rambu konstruksi', 'Construction sign'],
        ja: '工事中[こうじちゅう]のため、この先[さき]は危険[きけん]です。',
        translation: ['Karena sedang ada pekerjaan konstruksi, area di depan berbahaya.', 'Due to construction, the area ahead is dangerous.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 危険[きけん].', 'Choose the right meaning for 危険[きけん].'],
        '危険[きけん]',
        [
          ['bahaya; berbahaya', 'dangerous; danger'],
          ['aman', 'safe'],
          ['bebas', 'free'],
          ['tenang', 'quiet'],
        ],
        0,
        [
          ['Benar! 危険[きけん] berarti bahaya atau berbahaya.', 'Correct! 危険[きけん] means danger or dangerous.'],
          ['Aman adalah 安全[あんぜん].', 'Safe is 安全[あんぜん].'],
          ['Bebas adalah 自由[じゆう].', 'Free is 自由[じゆう].'],
          ['Dengan tenang adalah 静[しず]かに.', 'Quietly is 静[しず]かに.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan tentang menyeberang saat lampu merah berikut.', 'Complete this warning about crossing on a red light.'],
        '赤信号[あかしんごう]で道[みち]を渡[わた]るのはとても（　）です。',
        [
          ['危険[きけん]', '危険[きけん]'],
          ['安全[あんぜん]', '安全[あんぜん]'],
          ['自由[じゆう]', '自由[じゆう]'],
          ['許可[きょか]', '許可[きょか]'],
        ],
        0,
        [
          ['Tepat! Menyeberang saat lampu merah itu 危険 (berbahaya).', 'Correct! Crossing on a red light is 危険 (dangerous).'],
          ['安全 berarti aman.', '安全 means safe.'],
          ['自由 berarti bebas.', '自由 means free.'],
          ['許可 berarti izin.', '許可 means permission.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V486',
    meaning: ['bebas; kebebasan', 'free; freedom'],
    usage: [
      'Berarti "bebas berbuat/memilih tanpa dibatasi", BUKAN "gratis" (gratis adalah 無料 むりょう). Sering muncul di frasa ご自由にどうぞ ("silakan ambil/gunakan dengan bebas").',
      'Means "free to act or choose" (freedom), NOT "free of charge" (which is 無料). Commonly appears in ご自由にどうぞ ("please help yourself").',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: 'ご自由[じゆう]にどうぞ', translation: ['silakan ambil / pakai sesuka hati', 'please help yourself'] },
        { ja: '自由[じゆう]な時間[じかん]', translation: ['waktu bebas', 'free time'] },
      ],
      trap: {
        wrong: '入場は自由です (= gratis?)',
        right: '入場は無料[むりょう]です (gratis) / 出入[でい]りは自由[じゆう]です (bebas keluar-masuk)',
        note: [
          'Hati-hati: dalam bahasa Inggris keduanya "free", tetapi 自由 artinya "bebas (tanpa aturan mengikat)", sedangkan "gratis" adalah 無料[むりょう] atau ただ.',
          'Careful: 自由 means "free (unrestricted)", NOT "free of charge". Use 無料[むりょう] for "free of charge".',
        ],
      },
      kanjiLinks: [
        { character: '自', meaning: ['diri sendiri', 'self'] },
        { character: '由', meaning: ['alasan; asal', 'reason; cause'] },
      ],
    },
    examples: [
      {
        context: ['Di kafe self-service', 'At a self-service café'],
        ja: 'お水[みず]はあちらにありますので、ご自由[じゆう]にお飲[の]みください。',
        translation: ['Air minumnya ada di sebelah sana, silakan minum dengan bebas.', 'Water is over there, so please help yourself freely.'],
      },
      {
        context: ['Jadwal tur', 'Tour schedule'],
        ja: '午後[ごご]三時[さんじ]からは自由[じゆう]な時間[じかん]です。',
        translation: ['Mulai pukul tiga sore adalah waktu bebas.', 'From 3 p.m. onward is free time.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 自由[じゆう].', 'Choose the right meaning for 自由[じゆう].'],
        '自由[じゆう]',
        [
          ['bebas; kebebasan', 'free; freedom'],
          ['berbahaya', 'dangerous'],
          ['dilarang', 'prohibited'],
          ['peraturan', 'regulation'],
        ],
        0,
        [
          ['Benar! 自由[じゆう] berarti bebas atau kebebasan.', 'Correct! 自由[じゆう] means free or freedom.'],
          ['Berbahaya adalah 危険[きけん].', 'Dangerous is 危険[きけん].'],
          ['Dilarang adalah 禁止[きんし].', 'Prohibited is 禁止[きんし].'],
          ['Peraturan adalah 規則[きそく].', 'Regulation is 規則[きそく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi papan brosur gratis yang boleh diambil sendiri berikut.', 'Complete this sign by a pamphlet rack inviting visitors to take one.'],
        'パンフレットはご（　）にお取[と]りください。',
        [
          ['自由[じゆう]', '自由[じゆう]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['危険[きけん]', '危険[きけん]'],
          ['注意[ちゅうい]', '注意[ちゅうい]'],
        ],
        0,
        [
          ['Tepat! ご自由にお取りください adalah ungkapan baku "silakan ambil dengan bebas".', 'Correct! ご自由にお取りください is the standard phrase for "please take one freely".'],
          ['禁止 berarti larangan.', '禁止 means prohibition.'],
          ['危険 berarti berbahaya.', '危険 means dangerous.'],
          ['注意 berarti perhatian.', '注意 means caution.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V487',
    meaning: ['izin; persetujuan', 'permission; approval'],
    usage: [
      'Menyebut izin resmi dari pihak berwenang, guru, atau atasan. Kolokasi utamanya adalah 許可をもらう (mendapat izin) dan 許可を取る (meminta/mengurus izin).',
      'Refers to official permission or approval from a teacher, manager, or institution. Core collocations are 許可をもらう (receive permission) and 許可を取る (obtain permission).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '許可[きょか]をもらう', translation: ['mendapat izin', 'to get permission'] },
        { ja: '許可[きょか]を取[と]る', translation: ['meminta / mengurus izin', 'to obtain permission'] },
      ],
      kanjiLinks: [
        { character: '許', meaning: ['mengizinkan', 'permit; allow'] },
        { character: '可', meaning: ['boleh; mungkin', 'possible; approved'] },
      ],
    },
    examples: [
      {
        context: ['Memotret di toko', 'Taking photos in a shop'],
        ja: '店[みせ]の中[なか]で写真[しゃしん]を撮[と]る前[まえ]に、店員[てんいん]さんの許可[きょか]をもらいました。',
        translation: ['Sebelum memotret di dalam toko, saya meminta izin kepada pegawai toko.', 'Before taking photos inside the shop, I got permission from the staff.'],
      },
      {
        context: ['Akses ruang lab', 'Lab access'],
        ja: '先生[せんせい]の許可[きょか]がないと、この機械[きかい]は使[つか]えません。',
        translation: ['Tanpa izin guru, mesin ini tidak boleh digunakan.', 'Without the teacher’s permission, you cannot use this machine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 許可[きょか].', 'Choose the right meaning for 許可[きょか].'],
        '許可[きょか]',
        [
          ['izin; persetujuan', 'permission; approval'],
          ['larangan', 'prohibition'],
          ['sampah', 'garbage'],
          ['lorong', 'hallway'],
        ],
        0,
        [
          ['Benar! 許可[きょか] berarti izin atau persetujuan.', 'Correct! 許可[きょか] means permission or approval.'],
          ['Larangan adalah 禁止[きんし].', 'Prohibition is 禁止[きんし].'],
          ['Sampah adalah ゴミ.', 'Garbage is ゴミ.'],
          ['Lorong adalah 廊下[ろうか].', 'Hallway is 廊下[ろうか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meminta izin menggunakan aula sekolah berikut.', 'Complete this sentence about obtaining permission to use the school hall.'],
        '体育館[たいいくかん]を使[つか]うには、学校[がっこう]の（　）が必要[ひつよう]です。',
        [
          ['許可[きょか]', '許可[きょか]'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
          ['危険[きけん]', '危険[きけん]'],
          ['階段[かいだん]', '階段[かいだん]'],
        ],
        0,
        [
          ['Tepat! 学校の許可が必要です berarti diperlukan izin dari sekolah.', 'Correct! 学校の許可が必要です means school permission is required.'],
          ['禁煙 berarti dilarang merokok.', '禁煙 means no smoking.'],
          ['危険 berarti bahaya.', '危険 means danger.'],
          ['階段 berarti tangga.', '階段 means stairs.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V488',
    meaning: ['pengambilan foto; pemotretan', 'taking photos; photography'],
    usage: [
      'Istilah resmi untuk kegiatan mengambil foto, sangat sering terlihat di papan informasi tempat wisata, kuil, dan museum (写真撮影禁止 / 写真撮影可).',
      'Formal term for taking photographs, commonly seen on signs at tourist sites, temples, and museums (写真撮影禁止 "no photography", 写真撮影可 "photos allowed").',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '写真撮影[しゃしんさつえい]禁止[きんし]', translation: ['dilarang mengambil foto', 'no photography'] },
        { ja: '写真撮影[しゃしんさつえい]をする', translation: ['melakukan pemotretan', 'to take photographs'] },
      ],
      kanjiLinks: [
        { character: '写', meaning: ['menyalin; memotret', 'copy; photograph'] },
        { character: '真', meaning: ['nyata; asli', 'true; real'] },
      ],
    },
    examples: [
      {
        context: ['Di pameran lukisan', 'At an art exhibition'],
        ja: 'この展示室[てんじしつ]では写真撮影[しゃしんさつえい]ができません。',
        translation: ['Di ruang pameran ini tidak diperbolehkan mengambil foto.', 'Taking photos is not allowed in this exhibition hall.'],
      },
      {
        context: ['Spot foto', 'Photo spot'],
        ja: '桜[さくら]の前[まえ]は写真撮影[しゃしんさつえい]の人[ひと]でいっぱいです。',
        translation: ['Di depan pohon sakura penuh dengan orang yang berfoto.', 'In front of the cherry blossoms is crowded with people taking photos.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 写真撮影[しゃしんさつえい].', 'Choose the right meaning for 写真撮影[しゃしんさつえい].'],
        '写真撮影[しゃしんさつえい]',
        [
          ['pengambilan foto; pemotretan', 'taking photos; photography'],
          ['tempat parkir', 'parking lot'],
          ['mesin penjual otomatis', 'vending machine'],
          ['area merokok', 'smoking area'],
        ],
        0,
        [
          ['Benar! 写真撮影[しゃしんさつえい] berarti pengambilan foto.', 'Correct! 写真撮影[しゃしんさつえい] means taking photos.'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
          ['Mesin penjual otomatis adalah 自動販売機[じどうはんばいき].', 'Vending machine is 自動販売機[じどうはんばいき].'],
          ['Merokok adalah 喫煙[きつえん].', 'Smoking is 喫煙[きつえん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman tentang izin memotret tanpa lampu kilat berikut.', 'Complete this announcement allowing flash-free photography.'],
        'フラッシュを使[つか]わなければ、（　）をしてもいいです。',
        [
          ['写真撮影[しゃしんさつえい]', '写真撮影[しゃしんさつえい]'],
          ['駐車場[ちゅうしゃじょう]', '駐車場[ちゅうしゃじょう]'],
          ['入口付近[いりぐちふきん]', '入口付近[いりぐちふきん]'],
          ['ごみ箱[ばこ]', 'ごみ箱[ばこ]'],
        ],
        0,
        [
          ['Tepat! Tanpa lampu kilat, boleh melakukan 写真撮影 (pengambilan foto).', 'Correct! Without flash, you may do 写真撮影 (take photos).'],
          ['駐車場 berarti tempat parkir.', '駐車場 means parking lot.'],
          ['入口付近 berarti sekitar pintu masuk.', '入口付近 means near the entrance.'],
          ['ごみ箱 berarti tempat sampah.', 'ごみ箱 means trash can.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V489',
    meaning: ['pemotretan; perekaman video', 'photography; filming; shooting'],
    usage: [
      'Lebih luas daripada 写真撮影 karena mencakup pemotretan foto maupun perekaman film/video. Sering dipakai bersama する (撮影する).',
      'Broader than 写真撮影 because it covers both still photography and video/movie filming. Often used as a suru-verb (撮影する).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '動画[どうが]を撮影[さつえい]する', translation: ['merekam video', 'to film a video'] },
        { ja: '映画[えいが]の撮影[さつえい]', translation: ['syuting film', 'movie filming'] },
      ],
      kanjiLinks: [
        { character: '撮', meaning: ['memotret; mengambil gambar', 'snap; photograph'] },
        { character: '影', meaning: ['bayangan; citra', 'shadow; image'] },
      ],
    },
    examples: [
      {
        context: ['Syuting di taman', 'Filming in a park'],
        ja: '今日[きょう]、公園[こうえん]でドラマの撮影[さつえい]をしていました。',
        translation: ['Hari ini di taman sedang ada syuting drama.', 'Today they were filming a TV drama in the park.'],
      },
      {
        context: ['Aturan konser', 'Concert rule'],
        ja: 'コンサート中[ちゅう]の撮影[さつえい]はご遠慮[えんりょ]ください。',
        translation: ['Harap tidak memotret atau merekam selama konser berlangsung.', 'Please refrain from filming or photography during the concert.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 撮影[さつえい].', 'Choose the right meaning for 撮影[さつえい].'],
        '撮影[さつえい]',
        [
          ['pemotretan; perekaman video', 'photography; filming'],
          ['peraturan', 'rule'],
          ['keselamatan', 'safety'],
          ['tangga berjalan', 'escalator'],
        ],
        0,
        [
          ['Benar! 撮影[さつえい] berarti pemotretan atau perekaman video.', 'Correct! 撮影[さつえい] means photography or filming.'],
          ['Peraturan adalah 規則[きそく].', 'Rule is 規則[きそく].'],
          ['Keselamatan adalah 安全[あんぜん].', 'Safety is 安全[あんぜん].'],
          ['Tangga berjalan adalah エスカレーター.', 'Escalator is エスカレーター.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang merekam pemandangan gunung berikut.', 'Complete this sentence about filming mountain scenery.'],
        'スマートフォンで美[うつく]しい山[やま]の景色[けしき]を（　）しました。',
        [
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
          ['注意[ちゅうい]', '注意[ちゅうい]'],
        ],
        0,
        [
          ['Tepat! 撮影する berarti memotret atau merekam.', 'Correct! 撮影する means to shoot photos or video.'],
          ['禁止 berarti melarang.', '禁止 means to prohibit.'],
          ['禁煙 berarti larangan merokok.', '禁煙 means no smoking.'],
          ['注意 berarti berhati-hati.', '注意 means to be careful.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V490',
    meaning: ['sampah', 'trash; garbage; litter'],
    usage: [
      'Ditulis dengan katakana ゴミ atau hiragana ごみ. Di Jepang, aturan pemilahan sampah (燃えるゴミ "sampah organik/bakar", 燃えないゴミ "sampah tidak terbakar") sangat ketat.',
      'Written as ゴミ or ごみ. In Japan, garbage sorting rules (燃えるゴミ burnable trash, 燃えないゴミ non-burnable trash) are strictly observed.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ゴミを捨[す]てる', translation: ['membuang sampah', 'to throw away trash'] },
        { ja: 'ゴミを出[だ]す', translation: ['mengeluarkan sampah (pada hari pengumpulan)', 'to put out the garbage'] },
      ],
    },
    examples: [
      {
        context: ['Aturan taman', 'Park etiquette'],
        ja: '自分[じぶん]のゴミは家[いえ]まで持[も]って帰[かえ]りましょう。',
        translation: ['Mari bawa pulang sampah sendiri ke rumah.', 'Let’s take our own trash back home with us.'],
      },
      {
        context: ['Jadwal sampah', 'Garbage schedule'],
        ja: '火曜日[かようび]と金曜日[きんようび]の朝[あさ]にゴミを出[だ]します。',
        translation: ['Saya mengeluarkan sampah pada Selasa dan Jumat pagi.', 'I put out the garbage on Tuesday and Friday mornings.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ゴミ.', 'Choose the right meaning for ゴミ.'],
        'ゴミ',
        [
          ['sampah', 'trash; garbage'],
          ['toilet', 'toilet'],
          ['lift', 'elevator'],
          ['izin', 'permission'],
        ],
        0,
        [
          ['Benar! ゴミ berarti sampah.', 'Correct! ゴミ means trash or garbage.'],
          ['Toilet adalah トイレ.', 'Toilet is トイレ.'],
          ['Lift adalah エレベーター.', 'Elevator is エレベーター.'],
          ['Izin adalah 許可[きょか].', 'Permission is 許可[きょか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pengumuman kebersihan di pantai berikut.', 'Complete this beach cleanliness reminder.'],
        '海[うみ]の近[ちか]くに（　）を捨[す]てないでください。',
        [
          ['ゴミ', 'ゴミ'],
          ['規則[きそく]', '規則[きそく]'],
          ['階段[かいだん]', '階段[かいだん]'],
          ['廊下[ろうか]', '廊下[ろうか]'],
        ],
        0,
        [
          ['Tepat! ゴミを捨てる berarti membuang sampah.', 'Correct! ゴミを捨てる means to throw away trash.'],
          ['規則 berarti peraturan.', '規則 means regulation.'],
          ['階段 berarti tangga.', '階段 means stairs.'],
          ['廊下 berarti lorong.', '廊下 means hallway.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V491',
    meaning: ['tempat sampah; tong sampah', 'trash can; garbage bin'],
    usage: [
      'Gabungan ごみ + 箱 (はこ → ばこ karena rendaku). Di jalanan Jepang tempat sampah umum jarang ditemui, biasanya tersedia di dekat mesin penjual otomatis atau minimarket.',
      'Compound of ごみ + 箱 (はこ becomes ばこ via rendaku). Public trash bins are relatively scarce on Japanese streets and are mostly found next to vending machines or convenience stores.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ごみ箱[ばこ]に捨[す]てる', translation: ['membuang ke tempat sampah', 'to throw into the trash can'] },
        { ja: 'ごみ箱[ばこ]を探[さが]す', translation: ['mencari tempat sampah', 'to look for a trash bin'] },
      ],
      kanjiLinks: [{ character: '箱', meaning: ['kotak', 'box'] }],
    },
    examples: [
      {
        context: ['Di stasiun', 'At the station'],
        ja: '自動販売機[じどうはんばいき]の隣[となり]にごみ箱[ばこ]があります。',
        translation: ['Di sebelah mesin penjual otomatis ada tempat sampah.', 'There is a trash bin next to the vending machine.'],
      },
      {
        context: ['Merapikan kelas', 'Tidying the classroom'],
        ja: '使[つか]った紙[かみ]はごみ箱[ばこ]に入[い]れてください。',
        translation: ['Tolong masukkan kertas bekas ke dalam tempat sampah.', 'Please put used paper into the trash can.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ごみ箱[ばこ].', 'Choose the right meaning for ごみ箱[ばこ].'],
        'ごみ箱[ばこ]',
        [
          ['tempat sampah; tong sampah', 'trash can; garbage bin'],
          ['tempat parkir', 'parking lot'],
          ['pintu masuk', 'entrance'],
          ['lorong', 'hallway'],
        ],
        0,
        [
          ['Benar! ごみ箱[ばこ] berarti tempat sampah.', 'Correct! ごみ箱[ばこ] means trash can.'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
          ['Sekitar pintu masuk adalah 入口付近[いりぐちふきん].', 'Near the entrance is 入口付近[いりぐちふきん].'],
          ['Lorong adalah 廊下[ろうか].', 'Hallway is 廊下[ろうか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membuang botol kosong berikut.', 'Complete this sentence about disposing of an empty bottle.'],
        '空[から]のペットボトルをあそこの（　）に捨[す]てましょう。',
        [
          ['ごみ箱[ばこ]', 'ごみ箱[ばこ]'],
          ['駐車場[ちゅうしゃじょう]', '駐車場[ちゅうしゃじょう]'],
          ['トイレ', 'トイレ'],
          ['エレベーター', 'エレベーター'],
        ],
        0,
        [
          ['Tepat! ごみ箱に捨てる berarti membuang ke tempat sampah.', 'Correct! ごみ箱に捨てる means to throw into a trash bin.'],
          ['駐車場 berarti tempat parkir.', '駐車場 means parking lot.'],
          ['トイレ berarti toilet.', 'トイレ means toilet.'],
          ['エレベーター berarti lift.', 'エレベーター means elevator.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V492',
    meaning: ['sekitar pintu masuk', 'near the entrance; entrance area'],
    usage: [
      'Gabungan 入口 (pintu masuk) + 付近 (sekitar/dekat). Sering dipakai pada papan aturan seperti larangan merokok atau parkir sepeda di area sekitar pintu masuk gedung.',
      'Compound of 入口 (entrance) + 付近 (vicinity/around). Commonly used on building notices prohibiting smoking or bicycle parking around the entrance.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '入口付近[いりぐちふきん]で待[ま]つ', translation: ['menunggu di sekitar pintu masuk', 'to wait near the entrance'] },
        { ja: '入口付近[いりぐちふきん]は禁煙[きんえん]', translation: ['sekitar pintu masuk dilarang merokok', 'no smoking near the entrance'] },
      ],
      kanjiLinks: [
        { character: '入', meaning: ['masuk', 'enter'] },
        { character: '口', meaning: ['mulut; pintu', 'mouth; opening'] },
        { character: '近', meaning: ['dekat', 'near'] },
      ],
    },
    examples: [
      {
        context: ['Aturan gedung', 'Building notice'],
        ja: '入口付近[いりぐちふきん]に自転車[じてんしゃ]を止[と]めないでください。',
        translation: ['Jangan memarkir sepeda di sekitar pintu masuk.', 'Please do not park bicycles near the entrance.'],
      },
      {
        context: ['Janji bertemu', 'Meeting up'],
        ja: '映画館[えいがかん]の入口付近[いりぐちふきん]で会[あ]いましょう。',
        translation: ['Mari bertemu di sekitar pintu masuk bioskop.', 'Let’s meet near the cinema entrance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 入口付近[いりぐちふきん].', 'Choose the right meaning for 入口付近[いりぐちふきん].'],
        '入口付近[いりぐちふきん]',
        [
          ['sekitar pintu masuk', 'near the entrance'],
          ['tempat parkir', 'parking lot'],
          ['tangga darurat', 'emergency stairs'],
          ['mesin penjual otomatis', 'vending machine'],
        ],
        0,
        [
          ['Benar! 入口付近[いりぐちふきん] berarti sekitar pintu masuk.', 'Correct! 入口付近[いりぐちふきん] means near the entrance.'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
          ['Tangga adalah 階段[かいだん].', 'Stairs is 階段[かいだん].'],
          ['Mesin penjual otomatis adalah 自動販売機[じどうはんばいき].', 'Vending machine is 自動販売機[じどうはんばいき].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan agar tidak berkerumun di depan pintu toko berikut.', 'Complete this sign asking visitors not to block the store entrance.'],
        '他[ほか]のお客[きゃく]さんのじゃまになるので、（　）に立[た]たないでください。',
        [
          ['入口付近[いりぐちふきん]', '入口付近[いりぐちふきん]'],
          ['写真撮影[しゃしんさつえい]', '写真撮影[しゃしんさつえい]'],
          ['ごみ箱[ばこ]', 'ごみ箱[ばこ]'],
          ['許可[きょか]', '許可[きょか]'],
        ],
        0,
        [
          ['Tepat! Jangan berdiri di 入口付近 (sekitar pintu masuk) agar tidak menghalangi pengunjung lain.', 'Correct! Do not stand in 入口付近 (the entrance area) so you do not block other customers.'],
          ['写真撮影 berarti pengambilan foto.', '写真撮影 means photography.'],
          ['ごみ箱 berarti tempat sampah.', 'ごみ箱 means trash can.'],
          ['許可 berarti izin.', '許可 means permission.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V493',
    meaning: ['tempat parkir; lahan parkir', 'parking lot; car park'],
    usage: [
      'Menyebut area khusus untuk memarkir mobil (駐車 "parkir mobil" + 場 "tempat"). Untuk tempat parkir sepeda, istilah khususnya adalah 駐輪場 (ちゅうりんじょう).',
      'Refers to a parking lot for cars (駐車 "car parking" + 場 "place"). Bicycle parking lots use the distinct word 駐輪場 (ちゅうりんじょう).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '駐車場[ちゅうしゃじょう]に車[くるま]を止[と]める', translation: ['memarkir mobil di tempat parkir', 'to park a car in the parking lot'] },
        { ja: '無料[むりょう]の駐車場[ちゅうしゃじょう]', translation: ['tempat parkir gratis', 'free parking lot'] },
      ],
      kanjiLinks: [
        { character: '車', meaning: ['mobil; kendaraan', 'car; vehicle'] },
        { character: '場', meaning: ['tempat; lapangan', 'place; grounds'] },
      ],
    },
    examples: [
      {
        context: ['Ke supermarket', 'At the supermarket'],
        ja: 'このスーパーには広[ひろ]い駐車場[ちゅうしゃじょう]があります。',
        translation: ['Supermarket ini memiliki tempat parkir yang luas.', 'This supermarket has a spacious parking lot.'],
      },
      {
        context: ['Bertanya ke resepsionis', 'Asking reception'],
        ja: 'すみません、駐車場[ちゅうしゃじょう]はどこにありますか。',
        translation: ['Permisi, di mana letak tempat parkirnya?', 'Excuse me, where is the parking lot?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 駐車場[ちゅうしゃじょう].', 'Choose the right meaning for 駐車場[ちゅうしゃじょう].'],
        '駐車場[ちゅうしゃじょう]',
        [
          ['tempat parkir', 'parking lot'],
          ['lorong', 'hallway'],
          ['toilet', 'restroom'],
          ['tangga', 'stairs'],
        ],
        0,
        [
          ['Benar! 駐車場[ちゅうしゃじょう] berarti tempat parkir.', 'Correct! 駐車場[ちゅうしゃじょう] means parking lot.'],
          ['Lorong adalah 廊下[ろうか].', 'Hallway is 廊下[ろうか].'],
          ['Toilet adalah トイレ.', 'Restroom is トイレ.'],
          ['Tangga adalah 階段[かいだん].', 'Stairs is 階段[かいだん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memarkir mobil di belakang rumah sakit berikut.', 'Complete this sentence about parking behind the hospital.'],
        '病院[びょういん]の裏[うら]の（　）に車[くるま]を止[と]めました。',
        [
          ['駐車場[ちゅうしゃじょう]', '駐車場[ちゅうしゃじょう]'],
          ['自動販売機[じどうはんばいき]', '自動販売機[じどうはんばいき]'],
          ['廊下[ろうか]', '廊下[ろうか]'],
          ['エスカレーター', 'エスカレーター'],
        ],
        0,
        [
          ['Tepat! Mobil diparkir di 駐車場 (tempat parkir).', 'Correct! Cars are parked in a 駐車場 (parking lot).'],
          ['自動販売機 berarti mesin penjual otomatis.', '自動販売機 means vending machine.'],
          ['廊下 berarti lorong.', '廊下 means hallway.'],
          ['エスカレーター berarti eskalator.', 'エスカレーター means escalator.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V494',
    meaning: ['mesin penjual otomatis', 'vending machine'],
    usage: [
      'Sangat umum di seluruh Jepang untuk membeli minuman dingin/panas, karcis, hingga makanan ringan. Dalam percakapan sehari-hari sering disingkat menjadi 自販機 (じはんき).',
      'Ubiquitous across Japan for hot/cold drinks, tickets, and snacks. In everyday conversation it is often shortened to 自販機 (じはんき).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '自動販売機[じどうはんばいき]でお茶[ちゃ]を買[か]う', translation: ['membeli teh di mesin penjual otomatis', 'to buy tea from a vending machine'] },
        { ja: '自動販売機[じどうはんばいき]のボタン', translation: ['tombol mesin penjual otomatis', 'vending machine button'] },
      ],
      kanjiLinks: [
        { character: '自', meaning: ['sendiri', 'self'] },
        { character: '動', meaning: ['bergerak', 'move'] },
        { character: '売', meaning: ['menjual', 'sell'] },
      ],
    },
    examples: [
      {
        context: ['Istirahat berjalan', 'Taking a break'],
        ja: '喉[のど]が渇[かわ]いたので、自動販売機[じどうはんばいき]で水[みず]を買[か]いました。',
        translation: ['Karena haus, saya membeli air di mesin penjual otomatis.', 'Because I was thirsty, I bought water from a vending machine.'],
      },
      {
        context: ['Cara memakai', 'How to use'],
        ja: 'この自動販売機[じどうはんばいき]はＩＣカードでも使[つか]えます。',
        translation: ['Mesin penjual otomatis ini juga bisa digunakan dengan kartu IC.', 'This vending machine also accepts IC cards.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 自動販売機[じどうはんばいき].', 'Choose the right meaning for 自動販売機[じどうはんばいき].'],
        '自動販売機[じどうはんばいき]',
        [
          ['mesin penjual otomatis', 'vending machine'],
          ['lift', 'elevator'],
          ['eskalator', 'escalator'],
          ['tempat sampah', 'trash can'],
        ],
        0,
        [
          ['Benar! 自動販売機[じどうはんばいき] berarti mesin penjual otomatis.', 'Correct! 自動販売機[じどうはんばいき] means vending machine.'],
          ['Lift adalah エレベーター.', 'Elevator is エレベーター.'],
          ['Eskalator adalah エスカレーター.', 'Escalator is エスカレーター.'],
          ['Tempat sampah adalah ごみ箱[ばこ].', 'Trash can is ごみ箱[ばこ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membeli kopi hangat di stasiun berikut.', 'Complete this sentence about buying hot coffee at the station.'],
        'ホームの（　）で温[あたた]かいコーヒーを買[か]いました。',
        [
          ['自動販売機[じどうはんばいき]', '自動販売機[じどうはんばいき]'],
          ['駐車場[ちゅうしゃじょう]', '駐車場[ちゅうしゃじょう]'],
          ['階段[かいだん]', '階段[かいだん]'],
          ['トイレ', 'トイレ'],
        ],
        0,
        [
          ['Tepat! Kopi hangat dibeli di 自動販売機 (mesin penjual otomatis).', 'Correct! Hot coffee is bought from a 自動販売機 (vending machine).'],
          ['駐車場 berarti tempat parkir.', '駐車場 means parking lot.'],
          ['階段 berarti tangga.', '階段 means stairs.'],
          ['トイレ berarti toilet.', 'トイレ means restroom.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V495',
    meaning: ['tangga', 'stairs; staircase'],
    usage: [
      'Menyebut tangga tetap di gedung, stasiun, atau rumah. Kata kerja pasangannya adalah 階段を上る (のぼる, naik tangga) dan 階段を下りる (おりる, turun tangga).',
      'Refers to fixed stairs in a building, station, or house. Pairs naturally with 階段を上る (to go up stairs) and 階段を下りる (to go down stairs).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '階段[かいだん]を上[のぼ]る', translation: ['naik tangga', 'to climb the stairs'] },
        { ja: '階段[かいだん]を使[つか]う', translation: ['menggunakan tangga', 'to take the stairs'] },
      ],
      kanjiLinks: [
        { character: '階', meaning: ['lantai; tingkat', 'floor; story'] },
        { character: '段', meaning: ['anak tangga; tahap', 'step; grade'] },
      ],
    },
    examples: [
      {
        context: ['Olahraga ringan', 'Light exercise'],
        ja: '健康[けんこう]のために、毎日[まいにち]階段[かいだん]を使[つか]っています。',
        translation: ['Demi kesehatan, setiap hari saya menggunakan tangga.', 'For my health, I take the stairs every day.'],
      },
      {
        context: ['Keselamatan saat kebakaran', 'Fire safety'],
        ja: '火事[かじ]のときはエレベーターを使[つか]わず、階段[かいだん]で下[お]りてください。',
        translation: ['Saat kebakaran jangan memakai lift, turunlah lewat tangga.', 'In case of fire, do not use the elevator—go down by the stairs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 階段[かいだん].', 'Choose the right meaning for 階段[かいだん].'],
        '階段[かいだん]',
        [
          ['tangga', 'stairs'],
          ['lorong', 'hallway'],
          ['lift', 'elevator'],
          ['tempat parkir', 'parking lot'],
        ],
        0,
        [
          ['Benar! 階段[かいだん] berarti tangga.', 'Correct! 階段[かいだん] means stairs.'],
          ['Lorong adalah 廊下[ろうか].', 'Hallway is 廊下[ろうか].'],
          ['Lift adalah エレベーター.', 'Elevator is エレベーター.'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang naik ke lantai dua menggunakan tangga berikut.', 'Complete this sentence about going up to the second floor by stairs.'],
        '二階[にかい]まで（　）を上[のぼ]りました。',
        [
          ['階段[かいだん]', '階段[かいだん]'],
          ['駐車場[ちゅうしゃじょう]', '駐車場[ちゅうしゃじょう]'],
          ['ごみ箱[ばこ]', 'ごみ箱[ばこ]'],
          ['規則[きそく]', '規則[きそく]'],
        ],
        0,
        [
          ['Tepat! 階段を上る berarti menaiki tangga.', 'Correct! 階段を上る means to walk up the stairs.'],
          ['駐車場 berarti tempat parkir.', '駐車場 means parking lot.'],
          ['ごみ箱 berarti tempat sampah.', 'ごみ箱 means trash can.'],
          ['規則 berarti peraturan.', '規則 means rule.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V496',
    meaning: ['lift', 'elevator'],
    usage: [
      'Serapan dari bahasa Inggris "elevator". Sering dipakai bersama kata kerja 乗る (naik lift) atau 使う (memakai lift), serta tombol 開ける (buka) dan 閉める (tutup).',
      'Loanword from English "elevator". Commonly pairs with 乗る (to ride/take) or 使う (to use), and the door buttons 開ける (open) and 閉める (close).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'エレベーターに乗[の]る', translation: ['naik lift', 'to take the elevator'] },
        { ja: 'エレベーターを待[ま]つ', translation: ['menunggu lift', 'to wait for the elevator'] },
      ],
    },
    examples: [
      {
        context: ['Membawa koper', 'Carrying luggage'],
        ja: '大[おお]きい荷物[にもつ]があるので、エレベーターに乗[の]りましょう。',
        translation: ['Karena membawa barang besar, mari kita naik lift.', 'Since we have big luggage, let’s take the elevator.'],
      },
      {
        context: ['Di gedung kantor', 'In an office building'],
        ja: 'エレベーターの「閉[し]める」ボタンを押[お]してください。',
        translation: ['Tolong tekan tombol "tutup" pada lift.', 'Please press the "close" button on the elevator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk エレベーター.', 'Choose the right meaning for エレベーター.'],
        'エレベーター',
        [
          ['lift', 'elevator'],
          ['eskalator', 'escalator'],
          ['tangga biasa', 'stairs'],
          ['toilet', 'restroom'],
        ],
        0,
        [
          ['Benar! エレベーター berarti lift.', 'Correct! エレベーター means elevator.'],
          ['Eskalator adalah エスカレーター.', 'Escalator is エスカレーター.'],
          ['Tangga biasa adalah 階段[かいだん].', 'Stairs is 階段[かいだん].'],
          ['Toilet adalah トイレ.', 'Restroom is トイレ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang naik ke lantai delapan dengan lift berikut.', 'Complete this sentence about riding up to the eighth floor.'],
        '八階[はっかい]まで（　）で行[い]きましょう。',
        [
          ['エレベーター', 'エレベーター'],
          ['ゴミ', 'ゴミ'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
          ['許可[きょか]', '許可[きょか]'],
        ],
        0,
        [
          ['Tepat! エレベーターで行く berarti pergi naik lift.', 'Correct! エレベーターで行く means to go by elevator.'],
          ['ゴミ berarti sampah.', 'ゴミ means trash.'],
          ['禁煙 berarti dilarang merokok.', '禁煙 means no smoking.'],
          ['許可 berarti izin.', '許可 means permission.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V497',
    meaning: ['eskalator; tangga berjalan', 'escalator'],
    usage: [
      'Serapan dari bahasa Inggris "escalator". Di Jepang, banyak stasiun dan mal sekarang mengimbau penumpang untuk tidak berjalan di eskalator demi keselamatan (歩かずにお乗りください).',
      'Loanword from English "escalator". Many Japanese stations and malls now post safety notices asking riders to stand still rather than walk on escalators.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'エスカレーターに乗[の]る', translation: ['naik eskalator', 'to ride the escalator'] },
        { ja: '上[のぼ]りのエスカレーター', translation: ['eskalator naik', 'up escalator'] },
      ],
    },
    examples: [
      {
        context: ['Aturan di stasiun', 'Station rule'],
        ja: 'エスカレーターの上[うえ]では歩[ある]かないでください。',
        translation: ['Jangan berjalan di atas eskalator.', 'Please do not walk on the escalator.'],
      },
      {
        context: ['Mencari jalan di mal', 'Navigating a mall'],
        ja: 'あのエスカレーターで三階[さんがい]へ上[あ]がりましょう。',
        translation: ['Mari naik ke lantai tiga lewat eskalator itu.', 'Let’s go up to the third floor on that escalator.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk エスカレーター.', 'Choose the right meaning for エスカレーター.'],
        'エスカレーター',
        [
          ['eskalator; tangga berjalan', 'escalator'],
          ['lift', 'elevator'],
          ['lorong', 'hallway'],
          ['tempat parkir', 'parking lot'],
        ],
        0,
        [
          ['Benar! エスカレーター berarti eskalator atau tangga berjalan.', 'Correct! エスカレーター means escalator.'],
          ['Lift adalah エレベーター.', 'Elevator is エレベーター.'],
          ['Lorong adalah 廊下[ろうか].', 'Hallway is 廊下[ろうか].'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi imbauan keselamatan di pusat perbelanjaan berikut.', 'Complete this safety reminder at a shopping mall.'],
        '危[あぶ]ないので、（　）に乗[の]るときは手[て]すりにつかまってください。',
        [
          ['エスカレーター', 'エスカレーター'],
          ['トイレ', 'トイレ'],
          ['駐車場[ちゅうしゃじょう]', '駐車場[ちゅうしゃじょう]'],
          ['ごみ箱[ばこ]', 'ごみ箱[ばこ]'],
        ],
        0,
        [
          ['Tepat! Saat naik エスカレーター, peganglah pegangan tangan (手すり).', 'Correct! When riding an エスカレーター, hold the handrail.'],
          ['トイレ berarti toilet.', 'トイレ means restroom.'],
          ['駐車場 berarti tempat parkir.', '駐車場 means parking lot.'],
          ['ごみ箱 berarti tempat sampah.', 'ごみ箱 means trash bin.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V498',
    meaning: ['lorong; koridor', 'hallway; corridor'],
    usage: [
      'Menyebut lorong penghubung antar-ruangan di sekolah, rumah sakit, hotel, atau rumah. Aturan klasik sekolah di Jepang adalah 廊下を走らないでください ("jangan berlari di lorong").',
      'Refers to a hallway or corridor connecting rooms in a school, hospital, hotel, or home. A classic school rule in Japan is 廊下を走らないでください ("do not run in the hallway").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '廊下[ろうか]を歩[ある]く', translation: ['berjalan di lorong', 'to walk down the hallway'] },
        { ja: '廊下[ろうか]を走[はし]らない', translation: ['tidak berlari di lorong', 'not to run in the hallway'] },
      ],
      kanjiLinks: [{ character: '下', meaning: ['bawah', 'below; under'] }],
    },
    examples: [
      {
        context: ['Tata tertib sekolah', 'School rule'],
        ja: '学校[がっこう]の廊下[ろうか]では走[はし]ってはいけません。',
        translation: ['Di lorong sekolah tidak boleh berlari.', 'You must not run in the school hallway.'],
      },
      {
        context: ['Di hotel', 'At a hotel'],
        ja: '夜[よる]おそいので、廊下[ろうか]では静[しず]かに話[はな]しましょう。',
        translation: ['Karena sudah larut malam, mari berbicara pelan di lorong.', 'Since it is late at night, let’s talk quietly in the corridor.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 廊下[ろうか].', 'Choose the right meaning for 廊下[ろうか].'],
        '廊下[ろうか]',
        [
          ['lorong; koridor', 'hallway; corridor'],
          ['tangga', 'stairs'],
          ['tempat parkir', 'parking lot'],
          ['pintu masuk', 'entrance'],
        ],
        0,
        [
          ['Benar! 廊下[ろうか] berarti lorong atau koridor.', 'Correct! 廊下[ろうか] means hallway or corridor.'],
          ['Tangga adalah 階段[かいだん].', 'Stairs is 階段[かいだん].'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
          ['Sekitar pintu masuk adalah 入口付近[いりぐちふきん].', 'Near the entrance is 入口付近[いりぐちふきん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk menuju ruang kelas di ujung koridor berikut.', 'Complete these directions to a classroom down the hallway.'],
        'この（　）をまっすぐ行[い]くと、右[みぎ]に教室[きょうしつ]があります。',
        [
          ['廊下[ろうか]', '廊下[ろうか]'],
          ['自動販売機[じどうはんばいき]', '自動販売機[じどうはんばいき]'],
          ['ゴミ', 'ゴミ'],
          ['禁止[きんし]', '禁止[きんし]'],
        ],
        0,
        [
          ['Tepat! この廊下をまっすぐ行く berarti berjalan lurus menyusuri lorong ini.', 'Correct! この廊下をまっすぐ行く means to walk straight down this hallway.'],
          ['自動販売機 berarti mesin penjual otomatis.', '自動販売機 means vending machine.'],
          ['ゴミ berarti sampah.', 'ゴミ means garbage.'],
          ['禁止 berarti larangan.', '禁止 means prohibition.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V499',
    meaning: ['toilet; kamar kecil', 'toilet; restroom'],
    usage: [
      'Kata paling umum sehari-hari untuk toilet. Dalam situasi lebih sopan (misalnya di restoran atau kantor), ungkapan お手洗い (おてあらい) juga sering digunakan.',
      'The most common everyday word for toilet/restroom. In more polite settings such as restaurants or offices, お手洗い (おてあらい) is also widely used.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'トイレに行[い]く', translation: ['pergi ke toilet', 'to go to the restroom'] },
        { ja: 'トイレを借[か]りる', translation: ['meminjam / menumpang toilet', 'to use the restroom'] },
      ],
      nuance: [
        {
          compareTerm: 'お手洗い',
          compareReading: 'おてあらい',
          diff: [
            'トイレ netral dan langsung; お手洗い (harfiah: tempat cuci tangan) terdengar lebih halus saat bertanya kepada pegawai toko, guru, atau tamu.',
            'トイレ is neutral and direct; お手洗い sounds softer and more polite when asking staff, teachers, or hosts.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Bertanya di kafe', 'Asking at a café'],
        ja: 'すみません、トイレを借[か]りてもいいですか。',
        translation: ['Permisi, bolehkah saya menumpang ke toilet?', 'Excuse me, may I use the restroom?'],
      },
      {
        context: ['Papan petunjuk', 'Signpost'],
        ja: 'トイレは階段[かいだん]のすぐ右[みぎ]にあります。',
        translation: ['Toiletnya ada tepat di sebelah kanan tangga.', 'The restroom is right next to the right side of the stairs.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk トイレ.', 'Choose the right meaning for トイレ.'],
        'トイレ',
        [
          ['toilet; kamar kecil', 'toilet; restroom'],
          ['lift', 'elevator'],
          ['sampah', 'trash'],
          ['lorong', 'hallway'],
        ],
        0,
        [
          ['Benar! トイレ berarti toilet atau kamar kecil.', 'Correct! トイレ means toilet or restroom.'],
          ['Lift adalah エレベーター.', 'Elevator is エレベーター.'],
          ['Sampah adalah ゴミ.', 'Trash is ゴミ.'],
          ['Lorong adalah 廊下[ろうか].', 'Hallway is 廊下[ろうか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan sopan sebelum memulai ujian berikut.', 'Complete this polite question before an exam starts.'],
        'テストが始[はじ]まる前[まえ]に、（　）へ行[い]ってもいいですか。',
        [
          ['トイレ', 'トイレ'],
          ['規則[きそく]', '規則[きそく]'],
          ['注意[ちゅうい]', '注意[ちゅうい]'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
        ],
        0,
        [
          ['Tepat! トイレへ行ってもいいですか berarti bolehkah saya pergi ke toilet.', 'Correct! トイレへ行ってもいいですか means may I go to the restroom.'],
          ['規則 berarti peraturan.', '規則 means regulation.'],
          ['注意 berarti perhatian.', '注意 means caution.'],
          ['禁煙 berarti dilarang merokok.', '禁煙 means no smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V500',
    meaning: ['dilarang merokok; bebas asap rokok', 'no smoking; non-smoking'],
    usage: [
      'Gabungan 禁 (larangan) + 煙 (asap). Sangat sering muncul di restoran (禁煙席 "kursi bebas rokok"), kereta, dan hotel. Lawan katanya adalah 喫煙 (きつえん).',
      'Compound of 禁 (forbid) + 煙 (smoke). Frequently seen at restaurants (禁煙席 "non-smoking seats"), trains, and hotels. Its opposite is 喫煙 (smoking).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '禁煙[きんえん]席[せき]', translation: ['tempat duduk bebas rokok', 'non-smoking seat'] },
        { ja: '館内[かんない]禁煙[きんえん]', translation: ['dilarang merokok di dalam gedung', 'no smoking inside the building'] },
      ],
      kanjiLinks: [
        { character: '禁', meaning: ['melarang', 'forbid'] },
        { character: '煙', meaning: ['asap', 'smoke'] },
      ],
    },
    examples: [
      {
        context: ['Memesan meja restoran', 'Requesting a table'],
        ja: '禁煙[きんえん]の席[せき]をお願[ねが]いします。',
        translation: ['Tolong pilihkan meja bebas asap rokok.', 'A non-smoking table, please.'],
      },
      {
        context: ['Di dalam kereta', 'Inside a train'],
        ja: 'この電車[でんしゃ]は全部[ぜんぶ]の車両[しゃりょう]が禁煙[きんえん]です。',
        translation: ['Di kereta ini seluruh gerbong bebas asap rokok.', 'All cars on this train are non-smoking.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 禁煙[きんえん].', 'Choose the right meaning for 禁煙[きんえん].'],
        '禁煙[きんえん]',
        [
          ['dilarang merokok; bebas asap rokok', 'no smoking; non-smoking'],
          ['merokok', 'smoking'],
          ['pemotretan', 'photography'],
          ['tempat parkir', 'parking lot'],
        ],
        0,
        [
          ['Benar! 禁煙[きんえん] berarti dilarang merokok.', 'Correct! 禁煙[きんえん] means no smoking.'],
          ['Merokok adalah 喫煙[きつえん].', 'Smoking is 喫煙[きつえん].'],
          ['Pemotretan adalah 撮影[さつえい].', 'Photography is 撮影[さつえい].'],
          ['Tempat parkir adalah 駐車場[ちゅうしゃじょう].', 'Parking lot is 駐車場[ちゅうしゃじょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan kamar hotel tanpa asap rokok berikut.', 'Complete this request for a non-smoking hotel room.'],
        'たばこのにおいが苦手[にがて]なので、（　）の部屋[へや]を予約[よやく]しました。',
        [
          ['禁煙[きんえん]', '禁煙[きんえん]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['危険[きけん]', '危険[きけん]'],
        ],
        0,
        [
          ['Tepat! 禁煙の部屋 berarti kamar bebas asap rokok.', 'Correct! 禁煙の部屋 means a non-smoking room.'],
          ['喫煙 berarti merokok, kebalikannya.', '喫煙 means smoking, the opposite.'],
          ['撮影 berarti pemotretan.', '撮影 means filming/photography.'],
          ['危険 berarti berbahaya.', '危険 means dangerous.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V501',
    meaning: ['merokok; area merokok', 'smoking'],
    usage: [
      'Menyebut aktivitas merokok dalam konteks aturan/fasilitas umum, seperti 喫煙所 (きつえんじょ, area merokok) atau 喫煙席 (kursi khusus perokok). Lawan katanya 禁煙.',
      'Refers to smoking in public-rule or facility contexts, such as 喫煙所 (smoking area) or 喫煙席 (smoking seats). Opposite of 禁煙.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '喫煙[きつえん]エリア', translation: ['area merokok', 'smoking area'] },
        { ja: '喫煙[きつえん]ルーム', translation: ['ruang merokok', 'smoking room'] },
      ],
      kanjiLinks: [{ character: '煙', meaning: ['asap', 'smoke'] }],
    },
    examples: [
      {
        context: ['Di bandara', 'At the airport'],
        ja: 'たばこは決[き]められた喫煙[きつえん]ルームで吸[す]ってください。',
        translation: ['Harap merokok di ruang merokok yang telah ditentukan.', 'Please smoke in the designated smoking room.'],
      },
      {
        context: ['Papan informasi stasiun', 'Station guide'],
        ja: '駅[えき]のホームでは喫煙[きつえん]が禁止[きんし]されています。',
        translation: ['Di peron stasiun merokok dilarang.', 'Smoking is prohibited on the station platform.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 喫煙[きつえん].', 'Choose the right meaning for 喫煙[きつえん].'],
        '喫煙[きつえん]',
        [
          ['merokok', 'smoking'],
          ['dilarang merokok', 'no smoking'],
          ['aman', 'safe'],
          ['peraturan', 'rule'],
        ],
        0,
        [
          ['Benar! 喫煙[きつえん] berarti merokok.', 'Correct! 喫煙[きつえん] means smoking.'],
          ['Dilarang merokok adalah 禁煙[きんえん].', 'No smoking is 禁煙[きんえん].'],
          ['Aman adalah 安全[あんぜん].', 'Safe is 安全[あんぜん].'],
          ['Peraturan adalah 規則[きそく].', 'Rule is 規則[きそく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk menuju ruang khusus perokok berikut.', 'Complete these directions to the designated smoking area.'],
        'たばこを吸[す]う方[かた]は、外[そと]の（　）コーナーをご利用[りよう]ください。',
        [
          ['喫煙[きつえん]', '喫煙[きつえん]'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
          ['撮影[さつえい]', '撮影[さつえい]'],
          ['安全[あんぜん]', '安全[あんぜん]'],
        ],
        0,
        [
          ['Tepat! 喫煙コーナー berarti sudut/area khusus merokok.', 'Correct! 喫煙コーナー means smoking corner/area.'],
          ['禁煙 berarti bebas rokok.', '禁煙 means non-smoking.'],
          ['撮影 berarti pemotretan.', '撮影 means filming.'],
          ['安全 berarti aman.', '安全 means safe.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V502',
    meaning: ['menggunakan; memakai', 'to use'],
    usage: [
      'Kata kerja transitif paling umum untuk memakai alat, fasilitas, uang, bahasa, atau waktu (alat を + 使う). Bentuk-te-nya adalah 使って (つかって).',
      'The most common transitive verb for using tools, facilities, money, language, or time (object を + 使う). Its te-form is 使って.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'はしを使[つか]う', translation: ['menggunakan sumpit', 'to use chopsticks'] },
        { ja: 'クレジットカードを使[つか]う', translation: ['menggunakan kartu kredit', 'to use a credit card'] },
      ],
      kanjiLinks: [{ character: '使', meaning: ['memakai; mengutus', 'use; envoy'] }],
    },
    examples: [
      {
        context: ['Minta izin di kelas', 'Asking permission in class'],
        ja: '辞書[じしょ]を使[つか]ってもいいですか。',
        translation: ['Bolehkah saya menggunakan kamus?', 'May I use a dictionary?'],
      },
      {
        context: ['Aturan perpustakaan', 'Library rule'],
        ja: 'ここでパソコンを使[つか]うことができます。',
        translation: ['Di sini Anda bisa menggunakan komputer.', 'You can use a computer here.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 使[つか]う.', 'Choose the right meaning for 使[つか]う.'],
        '使[つか]う',
        [
          ['menggunakan; memakai', 'to use'],
          ['menyentuh', 'to touch'],
          ['membuang', 'to throw away'],
          ['mendorong', 'to push'],
        ],
        0,
        [
          ['Benar! 使[つか]う berarti menggunakan atau memakai.', 'Correct! 使[つか]う means to use.'],
          ['Menyentuh adalah 触[さわ]る.', 'To touch is 触[さわ]る.'],
          ['Membuang adalah 捨[す]てる.', 'To throw away is 捨[す]てる.'],
          ['Mendorong adalah 押[お]す.', 'To push is 押[お]す.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi larangan memakai ponsel di dalam bioskop berikut.', 'Complete this rule against using phones in the theater.'],
        '映画[えいが]を見[み]ている間[あいだ]はスマートフォンを（　）はいけません。',
        [
          ['使[つか]って', '使[つか]って'],
          ['座[すわ]って', '座[すわ]って'],
          ['立[た]って', '立[た]って'],
          ['引[ひ]いて', '引[ひ]いて'],
        ],
        0,
        [
          ['Tepat! 使ってはいけません berarti tidak boleh menggunakan.', 'Correct! 使ってはいけません means must not use.'],
          ['座る berarti duduk.', '座る means to sit.'],
          ['立つ berarti berdiri.', '立つ means to stand.'],
          ['引く berarti menarik.', '引く means to pull.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V503',
    meaning: ['menyentuh; memegang', 'to touch'],
    usage: [
      'Perhatikan partikelnya: benda yang disentuh biasanya memakai partikel に (benda に + 触る), bukan を! Sering muncul di museum dalam larangan 触らないでください ("jangan sentuh").',
      'Watch the particle: the thing touched normally takes に (object に + 触る), not を! Very common in museum signs like 触らないでください ("do not touch").',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '作品[さくひん]に触[さわ]る', translation: ['menyentuh karya seni', 'to touch an artwork'] },
        { ja: 'お手を触[ふ]れないで / 触[さわ]らないで', translation: ['jangan disentuh', 'please do not touch'] },
      ],
      trap: {
        wrong: '絵を触らないでください (kurang alami)',
        right: '絵[え]に触[さわ]らないでください',
        note: [
          'Kata kerja 触[さわ]る secara baku mengambil partikel に untuk objek yang disentuh (〜に触る), bukan を.',
          'The verb 触[さわ]る takes the particle に for the thing being touched (〜に触る), rather than を.',
        ],
      },
      kanjiLinks: [{ character: '触', meaning: ['menyentuh', 'touch; contact'] }],
    },
    examples: [
      {
        context: ['Papan di museum', 'Museum sign'],
        ja: '展示品[てんじひん]には触[さわ]らないでください。',
        translation: ['Mohon jangan menyentuh benda pameran.', 'Please do not touch the exhibits.'],
      },
      {
        context: ['Di dapur', 'In the kitchen'],
        ja: 'なべがとても熱[あつ]いので、手[て]で触[さわ]ってはいけません。',
        translation: ['Pancinya sangat panas, jadi tidak boleh disentuh dengan tangan.', 'The pot is very hot, so you must not touch it with your hands.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 触[さわ]る.', 'Choose the right meaning for 触[さわ]る.'],
        '触[さわ]る',
        [
          ['menyentuh', 'to touch'],
          ['membuka', 'to open'],
          ['menutup', 'to close'],
          ['mematuhi', 'to obey'],
        ],
        0,
        [
          ['Benar! 触[さわ]る berarti menyentuh.', 'Correct! 触[さわ]る means to touch.'],
          ['Membuka adalah 開[あ]ける.', 'To open is 開[あ]ける.'],
          ['Menutup adalah 閉[し]める.', 'To close is 閉[し]める.'],
          ['Mematuhi adalah 守[まも]る.', 'To obey is 守[まも]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi peringatan di dekat kaca yang baru dicat berikut.', 'Complete this warning next to freshly painted glass.'],
        'ペンキがまだ乾[かわ]いていないので、壁[かべ]に（　）でください。',
        [
          ['触[さわ]らない', '触[さわ]らない'],
          ['閉[し]めない', '閉[し]めない'],
          ['消[け]さない', '消[け]さない'],
          ['捨[す]てない', '捨[す]てない'],
        ],
        0,
        [
          ['Tepat! 壁に触らないでください berarti jangan menyentuh dinding.', 'Correct! 壁に触らないでください means please do not touch the wall.'],
          ['閉める berarti menutup.', '閉める means to close.'],
          ['消す berarti mematikan/menghapus.', '消す means to turn off/erase.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V504',
    meaning: ['membuka (sesuatu)', 'to open (something)'],
    usage: [
      'Kata kerja transitif (他動詞) yang memerlukan objek berpartikel を (窓を開ける = membuka jendela). Pasangan intransitifnya adalah 開く (あく, terbuka sendiri).',
      'Transitive verb (他動詞) taking an object with を (窓を開ける = to open a window). Its intransitive partner is 開く (あく, to open on its own).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '窓[まど]を開[あ]ける', translation: ['membuka jendela', 'to open a window'] },
        { ja: 'ドアを開[あ]ける', translation: ['membuka pintu', 'to open a door'] },
      ],
      kanjiLinks: [{ character: '開', meaning: ['membuka', 'open'] }],
    },
    examples: [
      {
        context: ['Ruangan pengap', 'Stuffy room'],
        ja: '少[すこ]し暑[あつ]いので、窓[まど]を開[あ]けてもいいですか。',
        translation: ['Karena agak panas, bolehkah saya membuka jendela?', 'It is a bit warm, so may I open the window?'],
      },
      {
        context: ['Menerima paket', 'Receiving a package'],
        ja: '届[とど]いた箱[はこ]をすぐ開[あ]けてみました。',
        translation: ['Saya langsung membuka kotak yang baru tiba.', 'I immediately opened the box that arrived.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 開[あ]ける.', 'Choose the right meaning for 開[あ]ける.'],
        '開[あ]ける',
        [
          ['membuka (sesuatu)', 'to open (something)'],
          ['menutup (sesuatu)', 'to close (something)'],
          ['menyalakan', 'to turn on'],
          ['mematikan', 'to turn off'],
        ],
        0,
        [
          ['Benar! 開[あ]ける berarti membuka sesuatu.', 'Correct! 開[あ]ける means to open something.'],
          ['Menutup adalah 閉[し]める.', 'To close is 閉[し]める.'],
          ['Menyalakan adalah 付[つ]ける.', 'To turn on is 付[つ]ける.'],
          ['Mematikan adalah 消[け]す.', 'To turn off is 消[け]す.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan guru di awal pelajaran berikut.', 'Complete this teacher’s instruction at the start of class.'],
        '教科書[きょうかしょ]の二十[にじゅう]ページを（　）ください。',
        [
          ['開[あ]けて', '開[あ]けて'],
          ['止[と]めて', '止[と]めて'],
          ['押[お]して', '押[お]して'],
          ['捨[す]てて', '捨[す]てて'],
        ],
        0,
        [
          ['Tepat! 教科書を開けてください berarti silakan buka buku pelajaran.', 'Correct! 教科書を開けてください means please open your textbook.'],
          ['止める berarti menghentikan.', '止める means to stop.'],
          ['押す berarti menekan/mendorong.', '押す means to push.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V505',
    meaning: ['menutup (sesuatu)', 'to close; to shut (something)'],
    usage: [
      'Kata kerja transitif (他動詞) lawan kata dari 開ける (ドアを閉める = menutup pintu). Pasangan intransitifnya adalah 閉まる (しまる, tertutup).',
      'Transitive verb (他動詞), opposite of 開ける (ドアを閉める = to close a door). Its intransitive partner is 閉まる (しまる, to close by itself).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'ドアを閉[し]める', translation: ['menutup pintu', 'to close the door'] },
        { ja: 'カーテンを閉[し]める', translation: ['menutup tirai', 'to close the curtains'] },
      ],
      kanjiLinks: [{ character: '閉', meaning: ['menutup', 'close; shut'] }],
    },
    examples: [
      {
        context: ['Angin dingin', 'Cold breeze'],
        ja: '寒[さむ]いので、ドアを閉[し]めてくださいませんか。',
        translation: ['Karena dingin, maukah Anda menutup pintunya?', 'Since it is cold, could you please close the door?'],
      },
      {
        context: ['Pulang kantor', 'Leaving the office'],
        ja: '部屋[へや]を出[で]るときは、必[かなら]ず窓[まど]を閉[し]めます。',
        translation: ['Saat keluar ruangan, saya selalu menutup jendela.', 'Whenever I leave the room, I make sure to close the window.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 閉[し]める.', 'Choose the right meaning for 閉[し]める.'],
        '閉[し]める',
        [
          ['menutup (sesuatu)', 'to close (something)'],
          ['membuka (sesuatu)', 'to open (something)'],
          ['mengeluarkan', 'to take out'],
          ['memasukkan', 'to put in'],
        ],
        0,
        [
          ['Benar! 閉[し]める berarti menutup sesuatu.', 'Correct! 閉[し]める means to close something.'],
          ['Membuka adalah 開[あ]ける.', 'To open is 開[あ]ける.'],
          ['Mengeluarkan adalah 出[だ]す.', 'To take out is 出[だ]す.'],
          ['Memasukkan adalah 入[い]れる.', 'To put in is 入[い]れる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan saat AC dinyalakan berikut.', 'Complete this request when the air conditioner is turned on.'],
        'エアコンを付[つ]けるので、窓[まど]を（　）ください。',
        [
          ['閉[し]めて', '閉[し]めて'],
          ['開[あ]けて', '開[あ]けて'],
          ['触[さわ]って', '触[さわ]って'],
          ['守[まも]って', '守[まも]って'],
        ],
        0,
        [
          ['Tepat! Saat AC dinyalakan, jendela perlu 閉める (ditutup).', 'Correct! When turning on the AC, the window should be closed (閉めて).'],
          ['開ける berarti membuka.', '開ける means to open.'],
          ['触る berarti menyentuh.', '触る means to touch.'],
          ['守る berarti mematuhi.', '守る means to obey.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V506',
    meaning: ['mendorong; menekan', 'to push; to press'],
    usage: [
      'Dipakai untuk mendorong pintu (ドアを押す), menekan tombol (ボタンを押す), maupun mengecap stempel (ハンコを押す). Lawan katanya untuk pintu adalah 引く (menarik).',
      'Used for pushing a door (ドアを押す), pressing a button (ボタンを押す), or stamping a seal (ハンコを押す). Opposite of 引く (to pull) on doors.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'ボタンを押[お]す', translation: ['menekan tombol', 'to press a button'] },
        { ja: 'ドアを押[お]す', translation: ['mendorong pintu', 'to push a door'] },
      ],
      kanjiLinks: [{ character: '押', meaning: ['mendorong; menekan', 'push; press'] }],
    },
    examples: [
      {
        context: ['Di dalam bus', 'On a bus'],
        ja: '次[つぎ]のバス停[てい]で降[お]りるときは、このボタンを押[お]してください。',
        translation: ['Jika ingin turun di halte berikutnya, tekanlah tombol ini.', 'When getting off at the next bus stop, please press this button.'],
      },
      {
        context: ['Pintu bertanda 押す', 'Door labeled "Push"'],
        ja: 'このドアは引[ひ]くのではなく、押[お]して開[あ]けます。',
        translation: ['Pintu ini dibuka bukan dengan ditarik, melainkan didorong.', 'You open this door by pushing, not pulling.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 押[お]す.', 'Choose the right meaning for 押[お]す.'],
        '押[お]す',
        [
          ['mendorong; menekan', 'to push; to press'],
          ['menarik', 'to pull'],
          ['duduk', 'to sit'],
          ['berdiri', 'to stand'],
        ],
        0,
        [
          ['Benar! 押[お]す berarti mendorong atau menekan.', 'Correct! 押[お]す means to push or press.'],
          ['Menarik adalah 引[ひ]く.', 'To pull is 引[ひ]く.'],
          ['Duduk adalah 座[すわ]る.', 'To sit is 座[すわ]る.'],
          ['Berdiri adalah 立[た]つ.', 'To stand is 立[た]つ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi petunjuk memakai mesin penjual otomatis berikut.', 'Complete these vending machine instructions.'],
        'お金[かね]を入[い]れてから、好[す]きな飲[の]み物[もの]のボタンを（　）ください。',
        [
          ['押[お]して', '押[お]して'],
          ['座[すわ]って', '座[すわ]って'],
          ['捨[す]てて', '捨[す]てて'],
          ['立[た]って', '立[た]って'],
        ],
        0,
        [
          ['Tepat! ボタンを押してください berarti silakan tekan tombolnya.', 'Correct! ボタンを押してください means please press the button.'],
          ['座る berarti duduk.', '座る means to sit.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
          ['立つ berarti berdiri.', '立つ means to stand.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V507',
    meaning: ['menarik', 'to pull'],
    usage: [
      'Kata kerja transitif lawan kata dari 押す (ドアを引く = menarik pintu, 線を引く = menarik garis). Jangan tertukar dengan 弾く (ひく, bermain gitar/piano) yang bunyinya sama tetapi kanjinya berbeda.',
      'Transitive verb opposite to 押す (ドアを引く = pull a door, 線を引く = draw a line). Distinct in kanji from homophone 弾く (ひく, to play a stringed/keyboard instrument).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'ドアを引[ひ]く', translation: ['menarik pintu', 'to pull a door'] },
        { ja: '線[せん]を引[ひ]く', translation: ['menarik garis', 'to draw a line'] },
      ],
      nuance: [
        {
          compareTerm: '弾く',
          compareReading: 'ひく',
          diff: [
            '引く berarti menarik secara fisik (pintu, laci, garis) atau mengurangi angka; 弾く khusus untuk memainkan alat musik petik/tuts (gitar, piano).',
            '引く means to physically pull (a door, drawer, line) or subtract; 弾く is specifically for playing stringed or keyboard instruments.',
          ],
        },
      ],
      kanjiLinks: [{ character: '引', meaning: ['menarik', 'pull; draw'] }],
    },
    examples: [
      {
        context: ['Pintu toko', 'Shop door'],
        ja: 'ドアに「引[ひ]く」と書[か]いてあるので、手前[てまえ]に引[ひ]いてください。',
        translation: ['Di pintu tertulis "Tarik", jadi silakan tarik ke arah Anda.', 'The door says "Pull," so please pull it toward you.'],
      },
      {
        context: ['Belajar di kelas', 'Studying in class'],
        ja: '大切[たいせつ]な単語[たんご]の下[した]に赤[あか]い線[せん]を引[ひ]きました。',
        translation: ['Saya menarik garis merah di bawah kosakata penting.', 'I drew a red line under the important words.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 引[ひ]く.', 'Choose the right meaning for 引[ひ]く.'],
        '引[ひ]く',
        [
          ['menarik', 'to pull'],
          ['mendorong', 'to push'],
          ['menyalakan', 'to turn on'],
          ['menggunakan', 'to use'],
        ],
        0,
        [
          ['Benar! 引[ひ]く berarti menarik.', 'Correct! 引[ひ]く means to pull.'],
          ['Mendorong adalah 押[お]す.', 'To push is 押[お]す.'],
          ['Menyalakan adalah 付[つ]ける.', 'To turn on is 付[つ]ける.'],
          ['Menggunakan adalah 使[つか]う.', 'To use is 使[つか]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membuka laci meja berikut.', 'Complete this sentence about pulling open a desk drawer.'],
        '机[つくえ]の引[ひ]き出[だ]しをゆっくり（　）開[あ]けました。',
        [
          ['引[ひ]いて', '引[ひ]いて'],
          ['消[け]して', '消[け]して'],
          ['守[まも]って', '守[まも]って'],
          ['座[すわ]って', '座[すわ]って'],
        ],
        0,
        [
          ['Tepat! Laci dibuka dengan ditarik (引いて).', 'Correct! A drawer is opened by pulling it (引いて).'],
          ['消す berarti mematikan/menghapus.', '消す means to turn off/erase.'],
          ['守る berarti mematuhi.', '守る means to obey.'],
          ['座る berarti duduk.', '座る means to sit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V508',
    meaning: ['membuang', 'to throw away; to discard'],
    usage: [
      'Kata kerja golongan 2 (一段) untuk membuang sampah atau barang tak terpakai. Bentuk sopannya 捨てます dan bentuk negatif sopannya 捨てないでください ("jangan membuang").',
      'Ichidan (verb-2) transitive verb for throwing away trash or unwanted items. Polite negative request: 捨てないでください ("please do not throw away").',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'ゴミを捨[す]てる', translation: ['membuang sampah', 'to throw away trash'] },
        { ja: '古[ふる]い服[ふく]を捨[す]てる', translation: ['membuang baju lama', 'to discard old clothes'] },
      ],
      kanjiLinks: [{ character: '捨', meaning: ['membuang', 'discard; throw away'] }],
    },
    examples: [
      {
        context: ['Etiket jalanan', 'Street etiquette'],
        ja: '道[みち]にゴミを捨[す]ててはいけません。',
        translation: ['Tidak boleh membuang sampah di jalan.', 'You must not throw trash on the street.'],
      },
      {
        context: ['Bersih-bersih kamar', 'Room cleanup'],
        ja: 'もう読[よ]まない古[ふる]い雑誌[ざっし]を捨[す]てました。',
        translation: ['Saya membuang majalah lama yang sudah tidak dibaca lagi.', 'I threw away old magazines I no longer read.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 捨[す]てる.', 'Choose the right meaning for 捨[す]てる.'],
        '捨[す]てる',
        [
          ['membuang', 'to throw away; to discard'],
          ['menyentuh', 'to touch'],
          ['memasukkan', 'to put in'],
          ['menghentikan', 'to stop'],
        ],
        0,
        [
          ['Benar! 捨[す]てる berarti membuang.', 'Correct! 捨[す]てる means to throw away.'],
          ['Menyentuh adalah 触[さわ]る.', 'To touch is 触[さわ]る.'],
          ['Memasukkan adalah 入[い]れる.', 'To put in is 入[い]れる.'],
          ['Menghentikan adalah 止[と]める.', 'To stop is 止[と]める.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pesan agar tidak membuang struk belanja berikut.', 'Complete this note asking not to throw away a receipt.'],
        'このレシートは大切[たいせつ]ですから、まだ（　）でください。',
        [
          ['捨[す]てない', '捨[す]てない'],
          ['開[あ]けない', '開[あ]けない'],
          ['押[お]さない', '押[お]さない'],
          ['立[た]たない', '立[た]たない'],
        ],
        0,
        [
          ['Tepat! 捨てないでください berarti jangan dibuang.', 'Correct! 捨てないでください means please do not throw it away.'],
          ['開ける berarti membuka.', '開ける means to open.'],
          ['押す berarti menekan.', '押す means to press.'],
          ['立つ berarti berdiri.', '立つ means to stand.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V509',
    meaning: ['mematikan (lampu/alat); menghapus; memadamkan', 'to turn off; to erase; to extinguish'],
    usage: [
      'Kata kerja transitif serbaguna: mematikan lampu/TV/AC (電気を消す), menghapus tulisan pensil (字を消す), atau memadamkan api (火を消す). Lawan katanya untuk alat listrik adalah 付ける.',
      'Versatile transitive verb: turning off lights/TV/AC (電気を消す), erasing writing (字を消す), or putting out a fire (火を消す). Opposite of 付ける for electrical appliances.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '電気[でんき]を消[け]す', translation: ['mematikan lampu', 'to turn off the lights'] },
        { ja: 'テレビを消[け]す', translation: ['mematikan TV', 'to turn off the TV'] },
      ],
      kanjiLinks: [{ character: '消', meaning: ['hilang; padam', 'extinguish; disappear'] }],
    },
    examples: [
      {
        context: ['Hemat energi', 'Saving energy'],
        ja: '部屋[へや]を出[で]るときは、電気[でんき]を消[け]してください。',
        translation: ['Saat keluar ruangan, tolong matikan lampunya.', 'When you leave the room, please turn off the light.'],
      },
      {
        context: ['Mengoreksi catatan', 'Fixing notes'],
        ja: '間違[まちが]えた漢字[かんじ]を消[け]しゴムで消[け]しました。',
        translation: ['Saya menghapus kanji yang salah dengan penghapus.', 'I erased the wrong kanji with an eraser.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 消[け]す.', 'Choose the right meaning for 消[け]す.'],
        '消[け]す',
        [
          ['mematikan (lampu/alat); menghapus', 'to turn off; to erase'],
          ['menyalakan', 'to turn on'],
          ['membuka', 'to open'],
          ['menarik', 'to pull'],
        ],
        0,
        [
          ['Benar! 消[け]す berarti mematikan lampu/alat atau menghapus.', 'Correct! 消[け]す means to turn off or erase.'],
          ['Menyalakan adalah 付[つ]ける.', 'To turn on is 付[つ]ける.'],
          ['Membuka adalah 開[あ]ける.', 'To open is 開[あ]ける.'],
          ['Menarik adalah 引[ひ]く.', 'To pull is 引[ひ]く.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan sebelum tidur di kamar asrama berikut.', 'Complete this request before going to sleep in a dorm room.'],
        'もう寝[ね]ますから、エアコンと電気[でんき]を（　）もいいですか。',
        [
          ['消[け]して', '消[け]して'],
          ['付[つ]けて', '付[つ]けて'],
          ['使[つか]って', '使[つか]って'],
          ['入[い]れて', '入[い]れて'],
        ],
        0,
        [
          ['Tepat! 消してもいいですか berarti bolehkah saya mematikannya.', 'Correct! 消してもいいですか means may I turn them off.'],
          ['付ける berarti menyalakan.', '付ける means to turn on.'],
          ['使う berarti menggunakan.', '使う means to use.'],
          ['入れる berarti memasukkan.', '入れる means to put in.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V510',
    meaning: ['menyalakan; memasang; membubuhkan', 'to turn on; to attach; to put on'],
    usage: [
      'Di tingkat N5 paling sering dipakai untuk menyalakan lampu, AC, atau TV (電気を付ける, エアコンを付ける). Dalam tulisan sehari-hari sering ditulis dengan hiragana つける. Lawan katanya 消す.',
      'At N5, most commonly used for turning on lights, AC, or TV (電気を付ける, エアコンを付ける). Frequently written in hiragana (つける). Opposite of 消す.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '電気[でんき]を付[つ]ける', translation: ['menyalakan lampu', 'to turn on the light'] },
        { ja: 'エアコンを付[つ]ける', translation: ['menyalakan AC', 'to turn on the air conditioner'] },
      ],
      kanjiLinks: [{ character: '付', meaning: ['menempel; melekat', 'attach; affix'] }],
    },
    examples: [
      {
        context: ['Sore mulai gelap', 'Getting dark'],
        ja: '暗[くら]くなってきたので、部屋[へや]の電気[でんき]を付[つ]けましょう。',
        translation: ['Karena sudah mulai gelap, mari nyalakan lampu kamar.', 'It is getting dark, so let’s turn on the room light.'],
      },
      {
        context: ['Hari yang panas', 'Hot afternoon'],
        ja: 'とても暑[あつ]いですね。エアコンを付[つ]けてもいいですか。',
        translation: ['Panas sekali ya. Bolehkah saya menyalakan AC?', 'It is really hot. May I turn on the air conditioner?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 付[つ]ける.', 'Choose the right meaning for 付[つ]ける.'],
        '付[つ]ける',
        [
          ['menyalakan; memasang', 'to turn on; to attach'],
          ['mematikan', 'to turn off'],
          ['membuang', 'to throw away'],
          ['menutup', 'to close'],
        ],
        0,
        [
          ['Benar! 付[つ]ける berarti menyalakan (lampu/alat) atau memasang.', 'Correct! 付[つ]ける means to turn on or attach.'],
          ['Mematikan adalah 消[け]す.', 'To turn off is 消[け]す.'],
          ['Membuang adalah 捨[す]てる.', 'To throw away is 捨[す]てる.'],
          ['Menutup adalah 閉[し]める.', 'To close is 閉[し]める.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menyalakan TV untuk menonton berita berikut.', 'Complete this sentence about turning on the TV for the news.'],
        '七時[しちじ]のニュースを見[み]たいので、テレビを（　）ください。',
        [
          ['付[つ]けて', '付[つ]けて'],
          ['消[け]して', '消[け]して'],
          ['閉[し]めて', '閉[し]めて'],
          ['捨[す]てて', '捨[す]てて'],
        ],
        0,
        [
          ['Tepat! テレビを付けてください berarti tolong nyalakan TV-nya.', 'Correct! テレビを付けてください means please turn on the TV.'],
          ['消す berarti mematikan.', '消す means to turn off.'],
          ['閉める berarti menutup.', '閉める means to close.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V511',
    meaning: ['menghentikan; memarkir', 'to stop (something); to park'],
    usage: [
      'Kata kerja transitif (他動詞) untuk menghentikan benda/mesin/kendaraan atau memarkir mobil/sepeda (車を止める). Pasangan intransitifnya adalah 止まる (とまる, berhenti sendiri).',
      'Transitive verb (他動詞) for stopping a vehicle/machine or parking a car/bicycle (車を止める). Its intransitive partner is 止まる (とまる, to come to a stop).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '車[くるま]を止[と]める', translation: ['memarkir / menghentikan mobil', 'to park / stop a car'] },
        { ja: '自転車[じてんしゃ]を止[と]める', translation: ['memarkir sepeda', 'to park a bicycle'] },
      ],
      kanjiLinks: [{ character: '止', meaning: ['berhenti', 'stop'] }],
    },
    examples: [
      {
        context: ['Rambu dilarang parkir', 'No-parking sign'],
        ja: 'ここに車[くるま]を止[と]めてはいけません。',
        translation: ['Tidak boleh memarkir mobil di sini.', 'You must not park your car here.'],
      },
      {
        context: ['Di dalam taksi', 'Inside a taxi'],
        ja: 'すみません、次[つぎ]の角[かど]で止[と]めてください。',
        translation: ['Permisi, tolong berhenti di tikungan berikutnya.', 'Excuse me, please stop at the next corner.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 止[と]める.', 'Choose the right meaning for 止[と]める.'],
        '止[と]める',
        [
          ['menghentikan; memarkir', 'to stop (something); to park'],
          ['mematuhi', 'to obey'],
          ['mengeluarkan', 'to take out'],
          ['menyentuh', 'to touch'],
        ],
        0,
        [
          ['Benar! 止[と]める berarti menghentikan atau memarkir.', 'Correct! 止[と]める means to stop or park.'],
          ['Mematuhi adalah 守[まも]る.', 'To obey is 守[まも]る.'],
          ['Mengeluarkan adalah 出[だ]す.', 'To take out is 出[だ]す.'],
          ['Menyentuh adalah 触[さわ]る.', 'To touch is 触[さわ]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi aturan parkir sepeda di depan stasiun berikut.', 'Complete this bicycle parking rule in front of the station.'],
        '駅[えき]の前[まえ]に自転車[じてんしゃ]を（　）でください。',
        [
          ['止[と]めない', '止[と]めない'],
          ['消[け]さない', '消[け]さない'],
          ['閉[し]めない', '閉[し]めない'],
          ['座[すわ]らない', '座[すわ]らない'],
        ],
        0,
        [
          ['Tepat! 自転車を止めないでください berarti jangan memarkir sepeda.', 'Correct! 自転車を止めないでください means please do not park bicycles.'],
          ['消す berarti mematikan.', '消す means to turn off.'],
          ['閉める berarti menutup.', '閉める means to close.'],
          ['座る berarti duduk.', '座る means to sit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V512',
    meaning: ['mematuhi; menepati; melindungi', 'to obey; to keep (a promise); to protect'],
    usage: [
      'Memiliki dua makna inti: (1) mematuhi aturan, janji, atau waktu (規則を守る, 約束を守る, 時間を守る), dan (2) melindungi seseorang atau keselamatan (安全を守る).',
      'Has two core senses: (1) following rules, promises, or punctuality (規則を守る, 約束を守る, 時間を守る), and (2) protecting someone or safety (安全を守る).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '約束[やくそく]を守[まも]る', translation: ['menepati janji', 'to keep a promise'] },
        { ja: '時間[じかん]を守[まも]る', translation: ['tepat waktu / menaati jadwal', 'to be punctual'] },
      ],
      kanjiLinks: [{ character: '守', meaning: ['menjaga; mematuhi', 'protect; obey'] }],
    },
    examples: [
      {
        context: ['Disiplin waktu', 'Punctuality'],
        ja: '日本[にほん]では会議[かいぎ]の時間[じかん]をしっかり守[まも]ります。',
        translation: ['Di Jepang orang benar-benar menaati waktu rapat.', 'In Japan, people strictly observe meeting times.'],
      },
      {
        context: ['Keselamatan lalu lintas', 'Traffic safety'],
        ja: '交通[こうつう]ルールを守[まも]って安全[あんぜん]に歩[ある]きましょう。',
        translation: ['Mari mematuhi aturan lalu lintas dan berjalan dengan aman.', 'Let’s obey traffic rules and walk safely.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 守[まも]る.', 'Choose the right meaning for 守[まも]る.'],
        '守[まも]る',
        [
          ['mematuhi; menepati; melindungi', 'to obey; to keep; to protect'],
          ['membuang', 'to throw away'],
          ['mendorong', 'to push'],
          ['menyalakan', 'to turn on'],
        ],
        0,
        [
          ['Benar! 守[まも]る berarti mematuhi, menepati, atau melindungi.', 'Correct! 守[まも]る means to obey, keep, or protect.'],
          ['Membuang adalah 捨[す]てる.', 'To throw away is 捨[す]てる.'],
          ['Mendorong adalah 押[お]す.', 'To push is 押[お]す.'],
          ['Menyalakan adalah 付[つ]ける.', 'To turn on is 付[つ]ける.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menepati janji dengan teman berikut.', 'Complete this sentence about keeping a promise to a friend.'],
        '一度[いちど]した約束[やくそく]は必[かなら]ず（　）たいです。',
        [
          ['守[まも]り', '守[まも]り'],
          ['捨[す]て', '捨[す]て'],
          ['消[け]し', '消[け]し'],
          ['押[お]し', '押[お]し'],
        ],
        0,
        [
          ['Tepat! 約束を守りたい berarti ingin menepati janji.', 'Correct! 約束を守りたい means want to keep a promise.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
          ['消す berarti menghapus/mematikan.', '消す means to erase/turn off.'],
          ['押す berarti mendorong.', '押す means to push.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V513',
    meaning: ['memasukkan; menuangkan', 'to put in; to insert; to pour'],
    usage: [
      'Kata kerja transitif (他動詞) dalam pola 〈benda〉 を 〈wadah〉 に入れる. Juga dipakai untuk menyeduh teh/kopi (お茶を入れる) atau memasukkan koin ke mesin. Pasangan intransitifnya 入る (はいる).',
      'Transitive verb (他動詞) used as 〈item〉 を 〈container〉 に入れる. Also used for making tea/coffee (お茶を入れる) or inserting coins. Intransitive partner: 入る (はいる).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'かばんに入[い]れる', translation: ['memasukkan ke dalam tas', 'to put into a bag'] },
        { ja: 'お金[かね]を入[い]れる', translation: ['memasukkan uang / koin', 'to insert money'] },
      ],
      kanjiLinks: [{ character: '入', meaning: ['masuk', 'enter; insert'] }],
    },
    examples: [
      {
        context: ['Di mesin karcis', 'At a ticket machine'],
        ja: 'ここに切符[きっぷ]を入[い]れて通[とお]ってください。',
        translation: ['Masukkan karcis di sini lalu lewatlah.', 'Please insert your ticket here and pass through.'],
      },
      {
        context: ['Membuat kopi', 'Making coffee'],
        ja: 'コーヒーに砂糖[さとう]とミルクを入[い]れますか。',
        translation: ['Apakah Anda menambahkan gula dan susu ke kopi?', 'Do you put sugar and milk in your coffee?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 入[い]れる.', 'Choose the right meaning for 入[い]れる.'],
        '入[い]れる',
        [
          ['memasukkan', 'to put in; to insert'],
          ['mengeluarkan', 'to take out'],
          ['duduk', 'to sit'],
          ['berdiri', 'to stand'],
        ],
        0,
        [
          ['Benar! 入[い]れる berarti memasukkan.', 'Correct! 入[い]れる means to put in or insert.'],
          ['Mengeluarkan adalah 出[だ]す.', 'To take out is 出[だ]す.'],
          ['Duduk adalah 座[すわ]る.', 'To sit is 座[すわ]る.'],
          ['Berdiri adalah 立[た]つ.', 'To stand is 立[た]つ.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memasukkan dompet ke dalam saku berikut.', 'Complete this sentence about putting a wallet into a bag.'],
        '大切[たいせつ]なパスポートをかばんの中[なか]に（　）おきました。',
        [
          ['入[い]れて', '入[い]れて'],
          ['出[だ]して', '出[だ]して'],
          ['消[け]して', '消[け]して'],
          ['止[と]めて', '止[と]めて'],
        ],
        0,
        [
          ['Tepat! かばんの中に入れる berarti memasukkan ke dalam tas.', 'Correct! かばんの中に入れる means to put inside the bag.'],
          ['出す berarti mengeluarkan.', '出す means to take out.'],
          ['消す berarti mematikan.', '消す means to turn off.'],
          ['止める berarti menghentikan.', '止める means to stop.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V514',
    meaning: ['mengeluarkan; mengumpulkan (tugas); mengirim (surat)', 'to take out; to submit; to send'],
    usage: [
      'Kata kerja transitif lawan kata 入れる. Sangat produktif: 宿題を出す (mengumpulkan PR), 手紙を出す (mengirim surat), ゴミを出す (mengeluarkan sampah), dan 声を出す (bersuara).',
      'Transitive counterpart to 入れる. Very productive: 宿題を出す (turn in homework), 手紙を出す (mail a letter), ゴミを出す (put out trash), and 声を出す (speak up).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '宿題[しゅくだい]を出[だ]す', translation: ['mengumpulkan PR', 'to hand in homework'] },
        { ja: '手紙[てがみ]を出[だ]す', translation: ['mengirim surat', 'to mail a letter'] },
      ],
      kanjiLinks: [{ character: '出', meaning: ['keluar', 'exit; put out'] }],
    },
    examples: [
      {
        context: ['Di kelas', 'In class'],
        ja: 'レポートは金曜日[きんようび]までに先生[せんせい]に出[だ]してください。',
        translation: ['Tolong kumpulkan laporan kepada guru paling lambat hari Jumat.', 'Please submit your report to the teacher by Friday.'],
      },
      {
        context: ['Di perpustakaan', 'In the library'],
        ja: '静[しず]かな場所[ばしょ]なので、大[おお]きい声[こえ]を出[だ]さないでください。',
        translation: ['Karena ini tempat yang tenang, jangan bersuara keras.', 'Since this is a quiet place, please do not speak loudly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 出[だ]す.', 'Choose the right meaning for 出[だ]す.'],
        '出[だ]す',
        [
          ['mengeluarkan; mengumpulkan; mengirim', 'to take out; to submit; to send'],
          ['memasukkan', 'to put in'],
          ['menutup', 'to close'],
          ['mematuhi', 'to obey'],
        ],
        0,
        [
          ['Benar! 出[だ]す berarti mengeluarkan, mengumpulkan, atau mengirim.', 'Correct! 出[だ]す means to take out, submit, or send.'],
          ['Memasukkan adalah 入[い]れる.', 'To put in is 入[い]れる.'],
          ['Menutup adalah 閉[し]める.', 'To close is 閉[し]める.'],
          ['Mematuhi adalah 守[まも]る.', 'To obey is 守[まも]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menunjukkan kartu pelajar di loket berikut.', 'Complete this sentence about taking out a student ID at the counter.'],
        '受付[うけつけ]で学生証[がくせいしょう]をかばんから（　）見[み]せました。',
        [
          ['出[だ]して', '出[だ]して'],
          ['入[い]れて', '入[い]れて'],
          ['閉[し]めて', '閉[し]めて'],
          ['付[つ]けて', '付[つ]けて'],
        ],
        0,
        [
          ['Tepat! かばんから出す berarti mengeluarkan dari tas.', 'Correct! かばんから出す means to take out of a bag.'],
          ['入れる berarti memasukkan.', '入れる means to put in.'],
          ['閉める berarti menutup.', '閉める means to close.'],
          ['付ける berarti menyalakan.', '付ける means to turn on.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V515',
    meaning: ['duduk', 'to sit; to sit down'],
    usage: [
      'Tempat duduk ditandai dengan partikel に (椅子に座る = duduk di kursi, ここに座る = duduk di sini). Untuk menyatakan keadaan "sedang duduk", gunakan 座っています.',
      'The seat takes the particle に (椅子に座る = sit on a chair, ここに座る = sit here). Use 座っています to describe the state of being seated.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '椅子[いす]に座[すわ]る', translation: ['duduk di kursi', 'to sit on a chair'] },
        { ja: '席[せき]に座[すわ]る', translation: ['duduk di tempat duduk', 'to take a seat'] },
      ],
      trap: {
        wrong: 'ここで座ってもいいですか (partikel kurang tepat)',
        right: 'ここに座[すわ]ってもいいですか',
        note: [
          'Kata kerja 座[すわ]る menandai titik tujuan/kursi tempat tubuh diletakkan, sehingga memakai partikel に (ここに座る), bukan で.',
          '座[すわ]る marks the destination point where you settle, so it takes に (ここに座る), not で.',
        ],
      },
      kanjiLinks: [{ character: '座', meaning: ['duduk; tempat duduk', 'sit; seat'] }],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On a train'],
        ja: 'すみません、ここに座[すわ]ってもいいですか。',
        translation: ['Permisi, bolehkah saya duduk di sini?', 'Excuse me, may I sit here?'],
      },
      {
        context: ['Mempersilakan tamu', 'Welcoming a guest'],
        ja: 'どうぞ、こちらの椅子[いす]に座[すわ]ってください。',
        translation: ['Silakan duduk di kursi sebelah sini.', 'Please have a seat on this chair.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 座[すわ]る.', 'Choose the right meaning for 座[すわ]る.'],
        '座[すわ]る',
        [
          ['duduk', 'to sit'],
          ['berdiri', 'to stand'],
          ['menarik', 'to pull'],
          ['menyentuh', 'to touch'],
        ],
        0,
        [
          ['Benar! 座[すわ]る berarti duduk.', 'Correct! 座[すわ]る means to sit.'],
          ['Berdiri adalah 立[た]つ.', 'To stand is 立[た]つ.'],
          ['Menarik adalah 引[ひ]く.', 'To pull is 引[ひ]く.'],
          ['Menyentuh adalah 触[さわ]る.', 'To touch is 触[さわ]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang duduk di kursi barisan depan berikut.', 'Complete this sentence about sitting in the front row.'],
        '黒板[こくばん]がよく見[み]えるように、前[まえ]の席[せき]に（　）います。',
        [
          ['座[すわ]って', '座[すわ]って'],
          ['立[た]って', '立[た]って'],
          ['開[あ]けて', '開[あ]けて'],
          ['押[お]して', '押[お]して'],
        ],
        0,
        [
          ['Tepat! 前の席に座っています berarti duduk di kursi depan.', 'Correct! 前の席に座っています means sitting in a front seat.'],
          ['立つ berarti berdiri.', '立つ means to stand.'],
          ['開ける berarti membuka.', '開ける means to open.'],
          ['押す berarti mendorong.', '押す means to push.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V516',
    meaning: ['berdiri', 'to stand; to stand up'],
    usage: [
      'Lawan kata dari 座る. Seperti 座る, lokasi tempat berdiri ditandai dengan に (入口の前に立つ), sedangkan keadaan "sedang berdiri" memakai 立っています.',
      'Opposite of 座る. Like 座る, the spot where someone stands takes に (入口の前に立つ), and the state of standing uses 立っています.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '席[せき]を立[た]つ', translation: ['beranjak berdiri dari kursi', 'to get up from one’s seat'] },
        { ja: 'ドアの前[まえ]に立[た]つ', translation: ['berdiri di depan pintu', 'to stand in front of the door'] },
      ],
      kanjiLinks: [{ character: '立', meaning: ['berdiri', 'stand'] }],
    },
    examples: [
      {
        context: ['Di kereta penuh', 'On a crowded train'],
        ja: '席[せき]が空[あ]いていなかったので、駅[えき]までずっと立[た]っていました。',
        translation: ['Karena tidak ada kursi kosong, saya terus berdiri sampai stasiun.', 'Because there were no open seats, I stood all the way to the station.'],
      },
      {
        context: ['Peringatan di perahu', 'Boat safety rule'],
        ja: '危[あぶ]ないですから、船[ふね]の上[うえ]で立[た]たないでください。',
        translation: ['Karena berbahaya, jangan berdiri di atas perahu.', 'Because it is dangerous, please do not stand up on the boat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 立[た]つ.', 'Choose the right meaning for 立[た]つ.'],
        '立[た]つ',
        [
          ['berdiri', 'to stand'],
          ['duduk', 'to sit'],
          ['membuka', 'to open'],
          ['membuang', 'to throw away'],
        ],
        0,
        [
          ['Benar! 立[た]つ berarti berdiri.', 'Correct! 立[た]つ means to stand.'],
          ['Duduk adalah 座[すわ]る.', 'To sit is 座[すわ]る.'],
          ['Membuka adalah 開[あ]ける.', 'To open is 開[あ]ける.'],
          ['Membuang adalah 捨[す]てる.', 'To throw away is 捨[す]てる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berdiri untuk memberi salam berikut.', 'Complete this sentence about standing up when greeting.'],
        '先生[せんせい]が教室[きょうしつ]に入[はい]ったら、みんな（　）あいさつします。',
        [
          ['立[た]って', '立[た]って'],
          ['消[け]して', '消[け]して'],
          ['閉[し]めて', '閉[し]めて'],
          ['捨[す]てて', '捨[す]てて'],
        ],
        0,
        [
          ['Tepat! 立ってあいさつします berarti berdiri lalu memberi salam.', 'Correct! 立ってあいさつします means stand up and greet.'],
          ['消す berarti mematikan.', '消す means to turn off.'],
          ['閉める berarti menutup.', '閉める means to close.'],
          ['捨てる berarti membuang.', '捨てる means to throw away.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V517',
    meaning: ['dengan tenang; diam-diam; pelan-pelan', 'quietly; silently'],
    usage: [
      'Bentuk keterangan dari kata sifat-na 静か (しずか) + に. Dipakai langsung sebelum kata kerja (静かに話す "berbicara pelan", 静かにする "harap tenang").',
      'Adverbial form of the na-adjective 静か + に. Modifies verbs directly (静かに話す "speak quietly", 静かにする "be quiet").',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '静[しず]かにする', translation: ['bersikap tenang / tidak berisik', 'to be quiet'] },
        { ja: '静[しず]かに話[はな]す', translation: ['berbicara dengan pelan', 'to speak quietly'] },
      ],
      kanjiLinks: [{ character: '静', meaning: ['tenang; sunyi', 'quiet; still'] }],
    },
    examples: [
      {
        context: ['Di ruang baca', 'In a reading room'],
        ja: '図書館[としょかん]では静[しず]かにしてください。',
        translation: ['Harap tenang di dalam perpustakaan.', 'Please be quiet in the library.'],
      },
      {
        context: ['Bayi sedang tidur', 'Sleeping baby'],
        ja: '赤[あか]ちゃんが寝[ね]ているので、静[しず]かにドアを閉[し]めました。',
        translation: ['Karena bayinya sedang tidur, saya menutup pintu pelan-pelan.', 'Because the baby is sleeping, I closed the door quietly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 静[しず]かに.', 'Choose the right meaning for 静[しず]かに.'],
        '静[しず]かに',
        [
          ['dengan tenang; pelan-pelan', 'quietly'],
          ['segera', 'immediately'],
          ['sedikit; sebentar', 'a little; a moment'],
          ['terima kasih', 'thank you'],
        ],
        0,
        [
          ['Benar! 静[しず]かに berarti dengan tenang atau pelan-pelan.', 'Correct! 静[しず]かに means quietly.'],
          ['Segera adalah すぐ.', 'Immediately is すぐ.'],
          ['Sedikit/sebentar adalah ちょっと.', 'A little/a moment is ちょっと.'],
          ['Terima kasih (ringkas) adalah どうも.', 'Thanks (brief) is どうも.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi imbauan di dalam ruang rawat rumah sakit berikut.', 'Complete this reminder in a hospital ward.'],
        '休[やす]んでいる患者[かんじゃ]さんがいるので、（　）歩[ある]いてください。',
        [
          ['静[しず]かに', '静[しず]かに'],
          ['どうも', 'どうも'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['危険[きけん]', '危険[きけん]'],
        ],
        0,
        [
          ['Tepat! 静かに歩いてください berarti berjalanlah dengan tenang/pelan.', 'Correct! 静かに歩いてください means please walk quietly.'],
          ['どうも dipakai untuk berterima kasih/menyapa.', 'どうも is used for thanks or greetings.'],
          ['禁止 berarti larangan.', '禁止 means prohibition.'],
          ['危険 berarti berbahaya.', '危険 means dangerous.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V518',
    meaning: ['terima kasih (singkat); sangat', 'thanks; very much'],
    usage: [
      'Ungkapan serbaguna: berdiri sendiri sebagai sapaan/ucapan "terima kasih" atau "permisi/maaf" yang ringkas, dan juga menguatkan frasa sopan (どうもありがとうございます, どうもすみません).',
      'Versatile expression: on its own it serves as a brief "thanks" or casual greeting, and it also intensifies polite phrases (どうもありがとうございます, どうもすみません).',
    ],
    guide: {
      pos: 'expression',
      register: 'neutral',
      collocations: [
        { ja: 'どうもありがとうございます', translation: ['terima kasih banyak', 'thank you very much'] },
        { ja: 'どうもすみません', translation: ['maaf sekali / terima kasih banyak', 'I am very sorry / thank you so much'] },
      ],
    },
    examples: [
      {
        context: ['Menerima bantuan', 'Receiving help'],
        ja: 'ドアを開[あ]けてくださって、どうもありがとうございます。',
        translation: ['Terima kasih banyak sudah membukakan pintu.', 'Thank you very much for holding the door open.'],
      },
      {
        context: ['Berpapasan di lorong', 'Passing in a hallway'],
        ja: 'あ、佐藤[さとう]さん、どうも。今日[きょう]もお疲[つか]れさまです。',
        translation: ['Oh, Sato-san, halo. Terima kasih atas kerja kerasnya hari ini.', 'Oh, Sato-san, hello. Good work today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk どうも.', 'Choose the right meaning for どうも.'],
        'どうも',
        [
          ['terima kasih (singkat); sangat', 'thanks; very much'],
          ['dengan tenang', 'quietly'],
          ['segera', 'right away'],
          ['dilarang', 'prohibited'],
        ],
        0,
        [
          ['Benar! どうも berarti terima kasih singkat atau "sangat" (dalam ungkapan sopan).', 'Correct! どうも means thanks or "very much" in polite expressions.'],
          ['Dengan tenang adalah 静[しず]かに.', 'Quietly is 静[しず]かに.'],
          ['Segera adalah すぐ.', 'Right away is すぐ.'],
          ['Dilarang adalah 禁止[きんし].', 'Prohibited is 禁止[きんし].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ucapan terima kasih sopan kepada staf stasiun berikut.', 'Complete this polite thank-you to a station attendant.'],
        '道[みち]を教[おし]えていただいて、（　）ありがとうございました。',
        [
          ['どうも', 'どうも'],
          ['静[しず]かに', '静[しず]かに'],
          ['すぐ', 'すぐ'],
          ['ちょっと', 'ちょっと'],
        ],
        0,
        [
          ['Tepat! どうもありがとうございました adalah ucapan terima kasih yang sangat sopan.', 'Correct! どうもありがとうございました is a warm, polite thank-you.'],
          ['静かに berarti dengan tenang.', '静かに means quietly.'],
          ['すぐ berarti segera.', 'すぐ means immediately.'],
          ['ちょっと berarti sedikit/sebentar.', 'ちょっと means a little/a moment.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V519',
    meaning: ['segera; langsung; tepat di dekat', 'immediately; right away; right nearby'],
    usage: [
      'Menyatakan waktu ("segera/langsung": すぐ行きます) sekaligus jarak sangat dekat ("tepat di": 駅のすぐ前 = tepat di depan stasiun). Tidak membutuhkan partikel に, meski すぐに juga lazim.',
      'Expresses both immediate time (すぐ行きます "I will go right away") and close proximity (駅のすぐ前 "right in front of the station"). Works with or without に (すぐ / すぐに).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'すぐ行[い]きます', translation: ['saya segera datang', 'I will be right there'] },
        { ja: '駅[えき]のすぐ近[ちか]く', translation: ['tepat di dekat stasiun', 'right near the station'] },
      ],
    },
    examples: [
      {
        context: ['Menjawab panggilan', 'Responding promptly'],
        ja: 'わかりました。すぐ準備[じゅんび]をして行[い]きます。',
        translation: ['Baik. Saya segera bersiap-siap dan berangkat.', 'Understood. I will get ready and come right away.'],
      },
      {
        context: ['Menunjuk lokasi', 'Giving directions'],
        ja: 'エレベーターは入口[いりぐち]のすぐ左[ひだり]にあります。',
        translation: ['Liftnya ada tepat di sebelah kiri pintu masuk.', 'The elevator is right to the left of the entrance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk すぐ.', 'Choose the right meaning for すぐ.'],
        'すぐ',
        [
          ['segera; langsung; tepat di dekat', 'immediately; right away'],
          ['dengan tenang', 'quietly'],
          ['sedikit; sebentar', 'a little; a moment'],
          ['terima kasih', 'thanks'],
        ],
        0,
        [
          ['Benar! すぐ berarti segera atau tepat di dekat.', 'Correct! すぐ means immediately or right nearby.'],
          ['Dengan tenang adalah 静[しず]かに.', 'Quietly is 静[しず]かに.'],
          ['Sebentar adalah ちょっと.', 'A moment is ちょっと.'],
          ['Terima kasih adalah どうも.', 'Thanks is どうも.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang langsung menjawab pesan berikut.', 'Complete this sentence about replying right away.'],
        '先生[せんせい]からメールが来[き]たので、（　）返事[へんじ]を書[か]きました。',
        [
          ['すぐ', 'すぐ'],
          ['静[しず]かに', '静[しず]かに'],
          ['どうも', 'どうも'],
          ['自由[じゆう]', '自由[じゆう]'],
        ],
        0,
        [
          ['Tepat! すぐ返事を書きました berarti langsung menulis balasan.', 'Correct! すぐ返事を書きました means wrote a reply right away.'],
          ['静かに berarti dengan tenang.', '静かに means quietly.'],
          ['どうも berarti terima kasih.', 'どうも means thanks.'],
          ['自由 berarti bebas.', '自由 means free.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V520',
    meaning: ['sedikit; sebentar; agak (penghalus penolakan)', 'a little; a moment; a bit (softener)'],
    usage: [
      'Selain berarti "sebentar" (ちょっと待ってください) atau "sedikit", dalam budaya Jepang ちょっと sangat penting untuk memperhalus permintaan atau menolak secara halus (明日はちょっと… = "Besok agak susah...").',
      'Beyond "a moment" (ちょっと待ってください) or "a little", ちょっと is an essential Japanese politeness softener for requests and gentle refusals (明日はちょっと… = "Tomorrow is a bit difficult...").',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'ちょっと待[ま]ってください', translation: ['tolong tunggu sebentar', 'please wait a moment'] },
        { ja: 'ちょっとお願[ねが]いがあります', translation: ['boleh minta tolong sebentar?', 'I have a small favor to ask'] },
      ],
      nuance: [
        {
          compareTerm: '少し',
          compareReading: 'すこし',
          diff: [
            '少し lebih netral/formal untuk jumlah atau derajat; ちょっと lebih lisan dan berfungsi kuat sebagai penghalus permintaan/penolakan.',
            '少し is more neutral/formal for quantity or degree; ちょっと is conversational and widely used to soften requests or refusals.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Meminta menunggu', 'Asking someone to wait'],
        ja: 'すみません、ちょっと待[ま]ってください。今[いま]調[しら]べます。',
        translation: ['Permisi, tolong tunggu sebentar. Saya periksa sekarang.', 'Excuse me, please wait a moment. I will check right now.'],
      },
      {
        context: ['Menolak dengan halus', 'Refusing politely'],
        ja: 'すみません、ここでの写真撮影[しゃしんさつえい]はちょっと…。',
        translation: ['Maaf, mengambil foto di sini agak tidak diperbolehkan...', 'I am sorry, taking photos here is a bit difficult...'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk ちょっと.', 'Choose the right meaning for ちょっと.'],
        'ちょっと',
        [
          ['sedikit; sebentar', 'a little; a moment'],
          ['segera', 'immediately'],
          ['dengan tenang', 'quietly'],
          ['berbahaya', 'dangerous'],
        ],
        0,
        [
          ['Benar! ちょっと berarti sedikit atau sebentar.', 'Correct! ちょっと means a little or a moment.'],
          ['Segera adalah すぐ.', 'Immediately is すぐ.'],
          ['Dengan tenang adalah 静[しず]かに.', 'Quietly is 静[しず]かに.'],
          ['Berbahaya adalah 危険[きけん].', 'Dangerous is 危険[きけん].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi permintaan sopan untuk melihat brosur berikut.', 'Complete this polite request to take a quick look at a brochure.'],
        'すみません、その地図[ちず]を（　）見[み]せてもいいですか。',
        [
          ['ちょっと', 'ちょっと'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['安全[あんぜん]', '安全[あんぜん]'],
          ['禁煙[きんえん]', '禁煙[きんえん]'],
        ],
        0,
        [
          ['Tepat! ちょっと memperhalus permintaan "boleh lihat sebentar?".', 'Correct! ちょっと softens the request ("may I take a quick look?").'],
          ['禁止 berarti larangan.', '禁止 means prohibition.'],
          ['安全 berarti aman.', '安全 means safe.'],
          ['禁煙 berarti dilarang merokok.', '禁煙 means no smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
