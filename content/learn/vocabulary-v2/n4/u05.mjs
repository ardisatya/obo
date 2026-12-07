// JLPT N4 Unit 05 — Aturan dan kewajiban (Rules and Obligations)
// Single-source bilingual authored module (35 items: V141–V175).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V141',
    meaning: ['peraturan; tata tertib', 'rule; regulation'],
    usage: [
      'Menyatakan peraturan tertulis dan resmi yang berlaku di sekolah, asrama, perusahaan, atau lalu lintas (交通規則 = peraturan lalu lintas, 規則を守る = mematuhi peraturan). Lebih formal daripada ルール.',
      'Refers to formal, codified regulations at a school, dormitory, company, or on the road (交通規則 = traffic regulations, 規則を守る = follow regulations). More formal than ルール.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '規則[きそく]を守[まも]る', translation: ['mematuhi peraturan', 'to obey the rules'] },
        { ja: '規則[きそく]正[ただ]しい生活[せいかつ]', translation: ['pola hidup yang teratur', 'a regular, disciplined lifestyle'] },
      ],
      nuance: [
        {
          compareTerm: 'ルール',
          compareReading: 'ルール',
          diff: [
            '規則[きそく] dipakai untuk tata tertib resmi lembaga/lalu lintas, sedangkan ルール lebih santai untuk olahraga, permainan, dan tata krama harian.',
            '規則[きそく] fits official institutional or traffic regulations, while ルール is broader and more casual (sports, games, social norms).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '規', meaning: ['standar; ukuran', 'standard; compass'] },
        { character: '則', meaning: ['aturan', 'rule'] },
      ],
    },
    examples: [
      {
        context: ['Di asrama mahasiswa', 'At a student dorm'],
        ja: '寮[りょう]には夜[よる]十一時[じゅういちじ]以降[いこう]は静[しず]かにするという規則[きそく]があります。',
        translation: ['Di asrama ada peraturan untuk menjaga ketenangan setelah pukul sebelas malam.', 'The dorm has a regulation to keep quiet after 11:00 p.m.'],
      },
      {
        context: ['Kesehatan harian', 'Daily health'],
        ja: '健康[けんこう]のために、毎日[まいにち]規則[きそく]正[ただ]しい生活[せいかつ]を心[こころ]がけています。',
        translation: ['Demi kesehatan, saya berusaha menjalani pola hidup teratur setiap hari.', 'For my health, I try to maintain a regular daily routine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 規則[きそく].', 'Choose the correct reading for 規則[きそく].'],
        '規則[きそく]',
        [
          ['きそく', 'きそく'],
          ['きぞく', 'きぞく'],
          ['けいそく', 'けいそく'],
          ['きっそく', 'きっそく'],
        ],
        0,
        [
          ['Benar! 規則 dibaca きそく.', 'Correct! 規則 is read きそく.'],
          ['きぞく adalah 貴族 (kaum bangsawan)! Jangan tertukar.', 'きぞく is 貴族 (aristocracy)—be careful!'],
          ['けいそく adalah 計測 (pengukuran).', 'けいそく is 計測 (measurement).'],
          ['Tidak ada konsonan ganda っ.', 'There is no double consonant っ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Karyawan baru membaca buku panduan tata tertib perusahaan. Lengkapi kalimatnya.', 'A new employee reads the company’s rulebook. Complete the sentence.'],
        '入社[にゅうしゃ]した日[ひ]に、会社[かいしゃ]の（　）について説明[せつめい]を受[う]けました。',
        [
          ['規則[きそく]', '規則[きそく]'],
          ['標識[ひょうしき]', '標識[ひょうしき]'],
          ['締切[しめきり]', '締切[しめきり]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
        ],
        0,
        [
          ['Tepat! 会社の規則 berarti peraturan/tata tertib perusahaan.', 'Right! 会社の規則 means company regulations.'],
          ['標識 berarti rambu jalan.', '標識 means road sign.'],
          ['締切 berarti tenggat waktu.', '締切 means deadline.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V142',
    meaning: ['aturan; aturan main', 'rule (in games, sports, or daily life)'],
    usage: [
      'Kata serapan dari “rule”, sangat luwes dipakai untuk aturan permainan/olahraga (サッカーのルール), tata cara memilah sampah (ゴミ出しのルール), maupun kesepakatan bersama di rumah/tim.',
      'Loanword from “rule,” versatile across sports and games (サッカーのルール), recycling guidelines (ゴミ出しのルール), and shared household or team agreements.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: 'ルールを守[まも]る', translation: ['menaati aturan', 'to follow the rules'] },
        { ja: 'ゴミ出[だ]しのルール', translation: ['aturan membuang/memilah sampah', 'trash disposal rules'] },
      ],
    },
    examples: [
      {
        context: ['Tinggal di Jepang', 'Living in Japan'],
        ja: '日本[にほん]では町[まち]によってゴミ分別[ぶんべつ]のルールが少[すこ]し違[ちが]います。',
        translation: ['Di Jepang, aturan pemilahan sampah sedikit berbeda-beda tergantung kotanya.', 'In Japan, trash-sorting rules differ slightly depending on the municipality.'],
      },
      {
        context: ['Olahraga', 'Sports'],
        ja: 'まだ野球[やきゅう]のルールをよく知[し]らないので、見[み]ながら教[おし]えてください。',
        translation: ['Karena saya belum terlalu paham aturan bisbol, tolong jelaskan sambil menonton ya.', 'I do not know baseball rules well yet, so please explain them as we watch.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kolokasi yang paling alami untuk “melanggar aturan permainan”.', 'Choose the most natural collocation for “breaking the rules of a game.”'],
        'ゲームのルールを（　）',
        [
          ['破[やぶ]る', '破[やぶ]る'],
          ['点検[てんけん]する', '点検[てんけん]する'],
          ['申請[しんせい]する', '申請[しんせい]する'],
          ['駐車[ちゅうしゃ]する', '駐車[ちゅうしゃ]する'],
        ],
        0,
        [
          ['Benar! ルールを破る berarti melanggar aturan.', 'Correct! ルールを破る means breaking the rules.'],
          ['点検する berarti memeriksa alat.', '点検する means to inspect equipment.'],
          ['申請する berarti mengajukan permohonan.', '申請する means to apply formally.'],
          ['駐車する berarti memarkir mobil.', '駐車する means to park a car.'],
        ],
        { skill: 'context' },
      ),
      bilingualQ(
        ['Warga kompleks menyepakati tata cara pemakaian ruang bersama. Lengkapi kalimatnya.', 'Apartment residents agree on guidelines for using the shared lounge. Complete the sentence.'],
        'みんなが気持[きも]ちよく使[つか]えるように、共有[きょうゆう]スペースの（　）を決[き]めました。',
        [
          ['ルール', 'ルール'],
          ['法律[ほうりつ]', '法律[ほうりつ]'],
          ['命令[めいれい]', '命令[めいれい]'],
          ['警告[けいこく]', '警告[けいこく]'],
        ],
        0,
        [
          ['Tepat! 共有スペースのルール berarti aturan pemakaian ruang bersama.', 'Right! 共有スペースのルール means shared-space rules.'],
          ['法律 adalah undang-undang negara.', '法律 is national law.'],
          ['命令 berarti perintah keras.', '命令 means order/command.'],
          ['警告 berarti peringatan keras.', '警告 means warning.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V143',
    meaning: ['larangan; melarang', 'prohibition; ban; to prohibit'],
    usage: [
      'Muncul di hampir semua papan rambu di Jepang: 撮影禁止 (dilarang memotret), 飲食禁止 (dilarang makan dan minum), 駐車禁止 (dilarang parkir). Juga bisa dipakai sebagai verba 禁止する.',
      'Appears on countless signs across Japan: 撮影禁止 (no photography), 飲食禁止 (no food or drink), 駐車禁止 (no parking). Also used as the verb 禁止する.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '撮影[さつえい]禁止[きんし]', translation: ['dilarang mengambil foto/video', 'no photography'] },
        { ja: '飲食[いんしょく]禁止[きんし]', translation: ['dilarang makan dan minum', 'no eating or drinking'] },
      ],
      kanjiLinks: [
        { character: '禁', meaning: ['melarang', 'forbid; ban'] },
        { character: '止', meaning: ['menghentikan', 'stop'] },
      ],
    },
    examples: [
      {
        context: ['Di museum seni', 'At an art museum'],
        ja: '美術館[びじゅつかん]の中[なか]は写真[しゃしん]撮影[さつえい]が禁止[きんし]されています。',
        translation: ['Di dalam museum seni, pengambilan foto dilarang.', 'Taking photographs is prohibited inside the art museum.'],
      },
      {
        context: ['Aturan ujian', 'Exam rules'],
        ja: '試験[しけん]中[ちゅう]のスマートフォン使用[しよう]は厳[きび]しく禁止[きんし]されています。',
        translation: ['Penggunaan ponsel pintar selama ujian dilarang keras.', 'Use of smartphones during the exam is strictly prohibited.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 禁止[きんし].', 'Choose the correct reading for 禁止[きんし].'],
        '禁止[きんし]',
        [
          ['きんし', 'きんし'],
          ['きんじ', 'きんじ'],
          ['ぎんし', 'ぎんし'],
          ['きんとめ', 'きんとめ'],
        ],
        0,
        [
          ['Benar! 禁止 dibaca きんし.', 'Correct! 禁止 is read きんし.'],
          ['止 tidak bersuara (し) di kata ini.', '止 is unvoiced (し) here.'],
          ['禁 tidak bersuara (きん).', '禁 is unvoiced (きん).'],
          ['Kata majemuk ini memakai bacaan on きん・し.', 'This compound uses on readings きん・し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Papan di dalam kereta melarang menelepon di dekat kursi prioritas. Lengkapi kalimatnya.', 'A train sign forbids phone calls near priority seats. Complete the sentence.'],
        '優先席[ゆうせんせき]の付近[ふきん]では、携帯[けいたい]電話[でんわ]での通話[つうわ]が（　）されています。',
        [
          ['禁止[きんし]', '禁止[きんし]'],
          ['許可[きょか]', '許可[きょか]'],
          ['申請[しんせい]', '申請[しんせい]'],
          ['提出[ていしゅつ]', '提出[ていしゅつ]'],
        ],
        0,
        [
          ['Tepat! 通話が禁止されています berarti menelepon dilarang.', 'Right! 通話が禁止されています means phone calls are prohibited.'],
          ['許可 berarti diizinkan.', '許可 means permitted.'],
          ['申請 berarti permohonan.', '申請 means application.'],
          ['提出 berarti pengumpulan/penyerahan.', '提出 means submission.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V144',
    meaning: ['kewaspadaan; berjaga-jaga', 'vigilance; alert; to be on guard'],
    usage: [
      'Menyatakan sikap waspada tinggi terhadap bahaya seperti topan, banjir, kebakaran, atau kejahatan (厳重に警戒する = waspada ketat, 警戒レベル = tingkat kewaspadaan bencana).',
      'Expresses staying on high alert for hazards like typhoons, floods, fires, or crime (警戒レベル = disaster alert level, 厳重に警戒する = to stay strictly vigilant).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '台風[たいふう]に警戒[けいかい]する', translation: ['mewaspadai topan', 'to stay on alert for a typhoon'] },
        { ja: '警戒[けいかい]レベル', translation: ['tingkat siaga / kewaspadaan', 'alert level'] },
      ],
      kanjiLinks: [
        { character: '警', meaning: ['memperingatkan; berjaga', 'warn; guard'] },
        { character: '戒', meaning: ['waspada; pantangan', 'caution; admonish'] },
      ],
    },
    examples: [
      {
        context: ['Berita cuaca', 'Weather news'],
        ja: '今夜[こんや]から大雨[おおあめ]の予報[よほう]なので、川[かわ]の増水[ぞうすい]に警戒[けいかい]してください。',
        translation: ['Karena diprakirakan hujan lebat mulai malam ini, harap waspada terhadap luapan sungai.', 'Heavy rain is forecast from tonight, so please stay alert for rising river levels.'],
      },
      {
        context: ['Keamanan siber', 'Cybersecurity'],
        ja: '不審[ふしん]なメールや詐欺[さぎ]電話[でんわ]には常[つね]に警戒[けいかい]が必要[ひつよう]です。',
        translation: ['Kewaspadaan selalu diperlukan terhadap email mencurigakan dan telepon penipuan.', 'Constant vigilance is needed against suspicious emails and scam calls.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 警戒[けいかい].', 'Choose the correct reading for 警戒[けいかい].'],
        '警戒[けいかい]',
        [
          ['けいかい', 'けいかい'],
          ['けいこく', 'けいこく'],
          ['けいが', 'けいが'],
          ['きょうかい', 'きょうかい'],
        ],
        0,
        [
          ['Benar! 警戒 dibaca けいかい.', 'Correct! 警戒 is read けいかい.'],
          ['けいこく adalah 警告 (peringatan keras).', 'けいこく is 警告 (warning).'],
          ['戒 dibaca かい.', '戒 is read かい.'],
          ['きょうかい adalah 協会 atau 教会.', 'きょうかい is 協会 (association) or 教会 (church).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Siaran berita meminta penduduk pesisir bersiaga menghadapi angin kencang. Lengkapi kalimatnya.', 'A news broadcast urges coastal residents to remain on guard for strong winds. Complete the sentence.'],
        '気象庁[きしょうちょう]は、強風[きょうふう]と高波[たかなみ]への（　）を呼[よ]びかけています。',
        [
          ['警戒[けいかい]', '警戒[けいかい]'],
          ['許可[きょか]', '許可[きょか]'],
          ['無償[むしょう]', '無償[むしょう]'],
          ['締切[しめきり]', '締切[しめきり]'],
        ],
        0,
        [
          ['Tepat! 警戒を呼びかける berarti mengimbau kewaspadaan.', 'Right! 警戒を呼びかける means calling for vigilance/alertness.'],
          ['許可 berarti izin.', '許可 means permission.'],
          ['無償 berarti tanpa bayaran.', '無償 means unpaid/free.'],
          ['締切 berarti tenggat.', '締切 means deadline.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V145',
    meaning: ['perintah; instruksi tegas', 'order; command'],
    usage: [
      'Menyatakan perintah tegas dari pihak berwenang atau atasan kepada bawahan (避難命令 = perintah evakuasi, 命令に従う = mematuhi perintah). Bernuansa sangat keras, jadi jangan dipakai untuk permintaan sopan biasa.',
      'Denotes an authoritative command from a superior or authority (避難命令 = evacuation order, 命令に従う = obey an order). Too strong for ordinary polite requests.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '命令[めいれい]に従[したが]う', translation: ['mematuhi perintah', 'to obey an order'] },
        { ja: '命令[めいれい]形[けい]', translation: ['bentuk perintah (tata bahasa)', 'imperative form (grammar)'] },
      ],
      kanjiLinks: [
        { character: '命', meaning: ['memerintah; nyawa', 'order; life'] },
        { character: '令', meaning: ['titah; perintah', 'command; decree'] },
      ],
    },
    examples: [
      {
        context: ['Pelatihan tata bahasa', 'Grammar class'],
        ja: '「止[と]まれ」のような命令[めいれい]形[けい]は、緊急[きんきゅう]のときや標識[ひょうしき]で使[つか]われます。',
        translation: ['Bentuk perintah seperti “Tomare!” dipakai pada situasi darurat atau rambu jalan.', 'Imperative forms like “Tomare!” are used in emergencies or on traffic signs.'],
      },
      {
        context: ['Kabar mutasi kantor', 'Office transfer'],
        ja: '会社[かいしゃ]から来月[らいげつ]大阪[おおさか]支社[ししゃ]へ異動[いどう]するよう命令[めいれい]が出[で]ました。',
        translation: ['Keluar perintah dari perusahaan untuk pindah ke kantor cabang Osaka bulan depan.', 'An order came down from the company to transfer to the Osaka branch next month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 命令[めいれい].', 'Choose the correct reading for 命令[めいれい].'],
        '命令[めいれい]',
        [
          ['めいれい', 'めいれい'],
          ['みょうれい', 'みょうれい'],
          ['めいねい', 'めいねい'],
          ['めれい', 'めれい'],
        ],
        0,
        [
          ['Benar! 命令 dibaca めいれい.', 'Correct! 命令 is read めいれい.'],
          ['命 memakai bacaan めい di kata ini.', '命 uses the reading めい here.'],
          ['令 dibaca れい, bukan ねい.', '令 is read れい, not ねい.'],
          ['Perhatikan vokal panjang めい.', 'Note the long vowel めい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Petugas pemadam kebakaran mengeluarkan perintah agar semua warga segera keluar gedung. Lengkapi kalimatnya.', 'Firefighters issue an order for everyone to evacuate the building immediately. Complete the sentence.'],
        '安全[あんぜん]のため、消防士[しょうぼうし]の（　）に従[したが]ってすぐ外[そと]へ出[で]てください。',
        [
          ['命令[めいれい]', '命令[めいれい]'],
          ['申請[しんせい]', '申請[しんせい]'],
          ['期限[きげん]', '期限[きげん]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
        ],
        0,
        [
          ['Tepat! 命令に従う berarti mematuhi perintah resmi.', 'Right! 命令に従う means obeying an official order.'],
          ['申請 berarti permohonan.', '申請 means application.'],
          ['期限 berarti tenggat/masa berlaku.', '期限 means time limit.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V146',
    meaning: ['izin resmi; persetujuan', 'permission; approval; authorization'],
    usage: [
      'Menyatakan izin resmi dari pihak yang berwenang seperti sekolah, imigrasi, atau pemilik properti (許可を得る = memperoleh izin, 許可なく入らない = jangan masuk tanpa izin).',
      'Denotes official permission or authorization from a school, immigration office, or property owner (許可を得る = obtain permission, 許可なく = without permission).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '許可[きょか]を得[え]る', translation: ['memperoleh izin resmi', 'to obtain permission'] },
        { ja: '許可[きょか]なく撮影[さつえい]しない', translation: ['tidak memotret tanpa izin', 'not to film without permission'] },
      ],
      kanjiLinks: [
        { character: '許', meaning: ['mengizinkan', 'permit'] },
        { character: '可', meaning: ['boleh; disetujui', 'allowable; approve'] },
      ],
    },
    examples: [
      {
        context: ['Kerja paruh waktu pelajar', 'Student part-time work'],
        ja: '留学生[りゅうがくせい]がアルバイトをするには、入国[にゅうこく]管理局[かんりきょく]の許可[きょか]が必要[ひつよう]です。',
        translation: ['Agar pelajar asing bisa bekerja paruh waktu, diperlukan izin dari kantor imigrasi.', 'To work part-time, international students need permission from the immigration bureau.'],
      },
      {
        context: ['Di tempat kerja', 'At work'],
        ja: '社内[しゃない]の資料[しりょう]は、上司[じょうし]の許可[きょか]なく外[そと]へ持[も]ち出[だ]せません。',
        translation: ['Dokumen internal kantor tidak boleh dibawa keluar tanpa izin atasan.', 'Internal company documents cannot be taken off-site without a supervisor’s permission.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 許可[きょか].', 'Choose the correct reading for 許可[きょか].'],
        '許可[きょか]',
        [
          ['きょか', 'きょか'],
          ['きょうか', 'きょうか'],
          ['ゆるか', 'ゆるか'],
          ['きょが', 'きょが'],
        ],
        0,
        [
          ['Benar! 許可 dibaca きょか (pendek きょ).', 'Correct! 許可 is read きょか (short きょ).'],
          ['きょうか adalah 教科 (mata pelajaran) atau 強化 (penguatan).', 'きょうか is 教科 (school subject) or 強化 (strengthening).'],
          ['許 memakai bacaan on きょ di kata ini.', '許 uses the on reading きょ here.'],
          ['可 tidak bersuara (か).', '可 is unvoiced (か).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda meminta persetujuan pemilik toko terlebih dahulu sebelum merekam video ulasan. Lengkapi kalimatnya.', 'You obtain the shop owner’s approval before filming a review video. Complete the sentence.'],
        '店内[てんない]で動画を撮[と]る前[まえ]に、店長[てんちょう]の（　）をもらいました。',
        [
          ['許可[きょか]', '許可[きょか]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['警告[けいこく]', '警告[けいこく]'],
          ['責任[せきにん]', '責任[せきにん]'],
        ],
        0,
        [
          ['Tepat! 店長の許可をもらう berarti mendapatkan izin dari manajer toko.', 'Right! 店長の許可をもらう means getting the store manager’s permission.'],
          ['禁止 berarti larangan.', '禁止 means prohibition.'],
          ['警告 berarti peringatan.', '警告 means warning.'],
          ['責任 berarti tanggung jawab.', '責任 means responsibility.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V147',
    meaning: ['perlu; dibutuhkan; keharusan', 'necessary; needed; necessity'],
    usage: [
      'Kata sifat-な dan kata benda yang sangat sering muncul pada prosedur dan syarat (パスポートが必要 = perlu paspor, 必要な書類 = dokumen yang dibutuhkan, ～する必要がある = perlu melakukan ~).',
      'High-frequency na-adjective and noun for requirements and procedures (パスポートが必要, 必要な書類 = required documents, ～する必要がある = need to do ~).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '必要[ひつよう]な書類[しょるい]', translation: ['dokumen yang diperlukan', 'required documents'] },
        { ja: '確認[かくにん]する必要[ひつよう]がある', translation: ['perlu memeriksa', 'it is necessary to check'] },
      ],
      kanjiLinks: [
        { character: '必', meaning: ['pasti; wajib', 'certain; inevitable'] },
        { character: '要', meaning: ['perlu; pokok', 'need; essential'] },
      ],
    },
    examples: [
      {
        context: ['Membuat rekening bank', 'Opening a bank account'],
        ja: '口座[こうざ]を開[ひら]くには、在留[ざいりゅう]カードと印鑑[いんかん]が必要[ひつよう]です。',
        translation: ['Untuk membuka rekening, diperlukan kartu izin tinggal dan stempel.', 'To open a bank account, you need your residence card and a personal seal.'],
      },
      {
        context: ['Syarat pendaftaran', 'Application checklist'],
        ja: '申込書[もうしこみしょ]に必要[ひつよう]な事項[じこう]を全[すべ]て記入[きにゅう]してください。',
        translation: ['Silakan isi semua bagian yang diperlukan pada formulir pendaftaran.', 'Please fill in all required fields on the application form.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk penggabungan yang tepat sebelum kata benda 書類[しょるい] (dokumen).', 'Choose the right modifier form before the noun 書類[しょるい] (documents).'],
        '申請[しんせい]に（　）書類[しょるい]をそろえました。',
        [
          ['必要[ひつよう]な', '必要[ひつよう]な'],
          ['必要[ひつよう]い', '必要[ひつよう]い'],
          ['必要[ひつよう]く', '必要[ひつよう]く'],
          ['必要[ひつよう]に', '必要[ひつよう]に'],
        ],
        0,
        [
          ['Benar! 必要 adalah kata sifat-な, jadi memakai な sebelum kata benda → 必要な書類.', 'Correct! 必要 is a na-adjective, so it takes な before nouns → 必要な書類.'],
          ['必要 bukan kata sifat-い.', '必要 is not an i-adjective.'],
          ['Akhiran ～く khusus kata sifat-い.', '～く is for i-adjectives.'],
          ['必要に dipakai sebelum kata kerja, bukan kata benda.', '必要に precedes verbs, not nouns.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Untuk mendaftar kartu anggota perpustakaan, kartu identitas wajib dibawa. Lengkapi kalimatnya.', 'An ID card is required to register for a library card. Complete the sentence.'],
        '図書館[としょかん]のカードを作[つく]るときは、住所[じゅうしょ]がわかる身分証[みぶんしょう]が（　）です。',
        [
          ['必要[ひつよう]', '必要[ひつよう]'],
          ['危険[きけん]', '危険[きけん]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['無償[むしょう]', '無償[むしょう]'],
        ],
        0,
        [
          ['Tepat! 身分証が必要です berarti kartu identitas diperlukan.', 'Right! 身分証が必要です means an ID card is required.'],
          ['危険 berarti berbahaya.', '危険 means dangerous.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
          ['無償 berarti gratis/tanpa imbalan.', '無償 means free/unpaid.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V148',
    meaning: ['tanggung jawab', 'responsibility; accountability'],
    usage: [
      'Menyatakan kewajiban menanggung tugas atau akibat dari suatu tindakan (責任を持つ = bertanggung jawab, 責任を取る = memikul tanggung jawab atas kesalahan, 責任感 = rasa tanggung jawab).',
      'Expresses accountability for a role or the consequences of an action (責任を持つ = take responsibility for a task, 責任を取る = take the blame/responsibility).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '責任[せきにん]を持[も]つ', translation: ['memiliki rasa tanggung jawab', 'to take responsibility'] },
        { ja: '責任[せきにん]者[しゃ]', translation: ['penanggung jawab / manajer', 'person in charge'] },
      ],
      kanjiLinks: [
        { character: '責', meaning: ['tanggung jawab; menegur', 'blame; duty'] },
        { character: '任', meaning: ['tugas; amanah', 'entrust; duty'] },
      ],
    },
    examples: [
      {
        context: ['Etos kerja', 'Work ethic'],
        ja: '引[ひ]き受[う]けた仕事[しごと]は、最後[さいご]まで責任[せきにん]を持[も]ってやり遂[と]げます。',
        translation: ['Pekerjaan yang sudah saya terima akan saya selesaikan sampai tuntas dengan penuh tanggung jawab.', 'I will carry out the job I accepted responsibly all the way to the end.'],
      },
      {
        context: ['Papan pengumuman loker', 'Locker notice'],
        ja: '貴重品[きちょうひん]はご自身[じしん]の責任[せきにん]で管理[かんり]してください。',
        translation: ['Harap kelola barang berharga di bawah tanggung jawab Anda sendiri.', 'Please look after your valuables at your own responsibility.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 責任[せきにん].', 'Choose the correct reading for 責任[せきにん].'],
        '責任[せきにん]',
        [
          ['せきにん', 'せきにん'],
          ['せきじん', 'せきじん'],
          ['ぜきにん', 'ぜきにん'],
          ['せにん', 'せにん'],
        ],
        0,
        [
          ['Benar! 責任 dibaca せきにん.', 'Correct! 責任 is read せきにん.'],
          ['任 di kata ini dibaca にん, bukan じん.', '任 is read にん here, not じん.'],
          ['責 tidak bersuara (せき).', '責 is unvoiced (せき).'],
          ['Jangan hilangkan き (せきにん).', 'Do not drop き in せきにん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebagai ketua panitia, ia merasa harus memikul amanah kelancaran acara. Lengkapi kalimatnya.', 'As event chair, she feels a strong sense of responsibility for the festival. Complete the sentence.'],
        'リーダーとして、イベントの安全[あんぜん]に重[おも]い（　）を感[かん]じています。',
        [
          ['責任[せきにん]', '責任[せきにん]'],
          ['許可[きょか]', '許可[きょか]'],
          ['標識[ひょうしき]', '標識[ひょうしき]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
        ],
        0,
        [
          ['Tepat! 重い責任を感じる berarti merasakan tanggung jawab yang besar.', 'Right! 重い責任を感じる means feeling a heavy responsibility.'],
          ['許可 berarti izin.', '許可 means permission.'],
          ['標識 berarti rambu.', '標識 means sign.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V149',
    meaning: ['kewajiban', 'duty; obligation'],
    usage: [
      'Menyatakan kewajiban hukum, sosial, atau moral yang harus dijalankan oleh warga atau anggota (義務教育 = wajib belajar, 納税の義務 = kewajiban membayar pajak, 権利と義務 = hak dan kewajiban).',
      'Denotes a legal, civic, or moral obligation (義務教育 = compulsory education, 権利と義務 = rights and duties, 義務を果たす = fulfill one’s duty).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '義務[ぎむ]教育[きょういく]', translation: ['pendidikan wajib belajar', 'compulsory education'] },
        { ja: '権利[けんり]と義務[ぎむ]', translation: ['hak dan kewajiban', 'rights and obligations'] },
      ],
      nuance: [
        {
          compareTerm: '責任[せきにん]',
          compareReading: 'せきにん',
          diff: [
            '義務[ぎむ] adalah keharusan yang ditetapkan hukum/aturan (mis. membayar pajak, wajib belajar), sedangkan 責任[せきにん] adalah beban pertanggungjawaban atas tugas atau hasil tindakan.',
            '義務[ぎむ] is a duty mandated by law or rules (taxes, schooling), while 責任[せきにん] is accountability for a task or outcome.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '義', meaning: ['kebenaran; kewajiban moral', 'righteousness; duty'] },
        { character: '務', meaning: ['tugas', 'task; duty'] },
      ],
    },
    examples: [
      {
        context: ['Pendidikan di Jepang', 'Education in Japan'],
        ja: '日本[にほん]の義務[ぎむ]教育[きょういく]は小学校[しょうがっこう]六年[ろくねん]と中学校[ちゅうがっこう]三年[さんねん]です。',
        translation: ['Wajib belajar di Jepang terdiri atas enam tahun SD dan tiga tahun SMP.', 'Compulsory education in Japan consists of six years of elementary school and three years of junior high.'],
      },
      {
        context: ['Keselamatan berkendara', 'Road safety'],
        ja: '車[くるま]に乗[の]るときは、後部[こうぶ]座席[ざせき]でもシートベルトを着[つ]ける義務[ぎむ]があります。',
        translation: ['Saat naik mobil, ada kewajiban memakai sabuk pengaman bahkan di kursi belakang.', 'When riding in a car, wearing a seatbelt is obligatory even in the back seat.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 義務[ぎむ].', 'Choose the correct reading for 義務[ぎむ].'],
        '義務[ぎむ]',
        [
          ['ぎむ', 'ぎむ'],
          ['きむ', 'きむ'],
          ['ぎぶ', 'ぎぶ'],
          ['ぎょうむ', 'ぎょうむ'],
        ],
        0,
        [
          ['Benar! 義務 dibaca ぎむ.', 'Correct! 義務 is read ぎむ.'],
          ['義 dibaca bersuara ぎ.', '義 is voiced: ぎ.'],
          ['務 dibaca む, bukan ぶ.', '務 is read む, not ぶ.'],
          ['ぎょうむ adalah 業務 (operasional bisnis).', 'ぎょうむ is 業務 (business operations).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Semua warga negara memiliki hak sekaligus kewajiban membayar pajak. Lengkapi kalimatnya.', 'Every citizen has both rights and the obligation to pay taxes. Complete the sentence.'],
        '国民[こくみん]には税金[ぜいきん]を納[おさ]める（　）があります。',
        [
          ['義務[ぎむ]', '義務[ぎむ]'],
          ['許可[きょか]', '許可[きょか]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['案内[あんない]', '案内[あんない]'],
        ],
        0,
        [
          ['Tepat! 税金を納める義務 berarti kewajiban membayar pajak.', 'Right! 税金を納める義務 means the duty to pay taxes.'],
          ['許可 berarti izin.', '許可 means permission.'],
          ['禁止 berarti larangan.', '禁止 means prohibition.'],
          ['案内 berarti panduan.', '案内 means guidance.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V150',
    meaning: ['aman; keselamatan', 'safe; safety'],
    usage: [
      'Kata sifat-な dan kata benda untuk kondisi bebas bahaya (安全な場所 = tempat aman, 安全運転 = mengemudi dengan aman, 安全第一 = keselamatan nomor satu). Lawan katanya 危険.',
      'na-adjective and noun denoting freedom from danger (安全な場所 = a safe place, 安全運転 = safe driving, 安全第一 = safety first). Antonym of 危険.',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '安全[あんぜん]運転[うんてん]', translation: ['mengemudi dengan aman', 'safe driving'] },
        { ja: '安全[あんぜん]を確認[かくにん]する', translation: ['memastikan keselamatan', 'to verify safety'] },
      ],
      kanjiLinks: [
        { character: '安', meaning: ['tenang; aman', 'peaceful; safe'] },
        { character: '全', meaning: ['utuh; selamat', 'whole; intact'] },
      ],
    },
    examples: [
      {
        context: ['Latihan gempa', 'Earthquake drill'],
        ja: '地震[じしん]が起[お]きたら、慌[あわ]てずにまず安全[あんぜん]な場所[ばしょ]へ避難[ひなん]しましょう。',
        translation: ['Jika terjadi gempa, jangan panik dan segera mengungsi ke tempat yang aman terlebih dahulu.', 'If an earthquake strikes, do not panic—first evacuate to a safe location.'],
      },
      {
        context: ['Keselamatan kerja', 'Workplace safety'],
        ja: '機械[きかい]を動[うご]かす前[まえ]に、必[かなら]ず周囲[しゅうい]の安全[あんぜん]を確[たし]かめます。',
        translation: ['Sebelum menyalakan mesin, saya selalu memastikan keamanan di sekeliling.', 'Before starting the machine, I always check the safety of the surrounding area.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 安全[あんぜん].', 'Choose the right meaning for 安全[あんぜん].'],
        '安全[あんぜん]',
        [
          ['aman; keselamatan', 'safe; safety'],
          ['berbahaya; bahaya', 'dangerous; danger'],
          ['murah meriah', 'inexpensive'],
          ['wajib hukum', 'legally required'],
        ],
        0,
        [
          ['Benar! 安全 berarti aman atau keselamatan.', 'Correct! 安全 means safe or safety.'],
          ['Berbahaya adalah 危険[きけん].', 'Dangerous is 危険[きけん].'],
          ['Murah adalah 安い (meski berbagi kanji 安).', 'Cheap is 安い (though sharing the kanji 安).'],
          ['Kewajiban adalah 義務[ぎむ].', 'Obligation is 義務[ぎむ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lingkungan ini penerangannya bagus sehingga aman untuk berjalan kaki pada malam hari. Lengkapi kalimatnya.', 'This neighborhood is well-lit and safe to walk at night. Complete the sentence.'],
        'この辺[あた]りは街灯[がいとう]が多[おお]く、夜[よる]でも（　）歩[ある]けます。',
        [
          ['安全[あんぜん]に', '安全[あんぜん]に'],
          ['危険[きけん]に', '危険[きけん]に'],
          ['重要[じゅうよう]に', '重要[じゅうよう]に'],
          ['必要[ひつよう]に', '必要[ひつよう]に'],
        ],
        0,
        [
          ['Tepat! 安全に歩ける berarti dapat berjalan dengan aman.', 'Right! 安全に歩ける means being able to walk safely.'],
          ['危険に berarti secara berbahaya.', '危険に means dangerously.'],
          ['重要に tidak cocok dengan 歩ける.', '重要に does not fit 歩ける.'],
          ['必要に tidak tepat di sini.', '必要に does not fit here.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V151',
    meaning: ['berbahaya; bahaya', 'dangerous; danger; hazard'],
    usage: [
      'Kata sifat-な dan kata benda, lawan kata dari 安全. Sedikit lebih formal dan serius daripada 危ない (sering tertulis di papan peringatan: 危険！立ち入り禁止 = Bahaya! Dilarang masuk).',
      'na-adjective and noun, antonym of 安全. More formal and serious than 危ない, frequently printed on warning signs (危険！ = Danger!).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'neutral',
      collocations: [
        { ja: '危険[きけん]な場所[ばしょ]', translation: ['tempat berbahaya', 'dangerous place'] },
        { ja: '命[いのち]の危険[きけん]', translation: ['bahaya yang mengancam nyawa', 'mortal danger'] },
      ],
      nuance: [
        {
          compareTerm: '危[あぶ]ない',
          compareReading: 'あぶない',
          diff: [
            '危[あぶ]ない dipakai spontan saat melihat bahaya seketika (“Awas!”); 危険[きけん] lebih objektif/resmi untuk menilai risiko, rambu peringatan, atau berita.',
            '危[あぶ]ない is spontaneous in speech (“Watch out!”); 危険[きけん] is more objective/formal for hazard signs, risk assessments, and news.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '危', meaning: ['bahaya', 'danger'] },
        { character: '険', meaning: ['terjal; berbahaya', 'steep; risky'] },
      ],
    },
    examples: [
      {
        context: ['Peringatan di stasiun', 'Station warning'],
        ja: '黄色[きいろ]い線[せん]の外側[そとがわ]を歩[ある]くのは大変[たいへん]危険[きけん]ですのでおやめください。',
        translation: ['Berjalan di luar garis kuning sangat berbahaya, jadi harap hentikan.', 'Walking outside the yellow line is extremely dangerous, so please refrain.'],
      },
      {
        context: ['Pendakian gunung', 'Mountain hiking'],
        ja: '悪天候[あくてんこう]のときに山[やま]へ登[のぼ]るのは危険[きけん]が伴[ともな]います。',
        translation: ['Mendaki gunung saat cuaca buruk mengandung bahaya.', 'Climbing a mountain in bad weather involves real danger.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 危険[きけん].', 'Choose the correct reading for 危険[きけん].'],
        '危険[きけん]',
        [
          ['きけん', 'きけん'],
          ['あぶけん', 'あぶけん'],
          ['きげん', 'きげん'],
          ['ぎけん', 'ぎけん'],
        ],
        0,
        [
          ['Benar! 危険 dibaca きけん.', 'Correct! 危険 is read きけん.'],
          ['Kata majemuk ini memakai bacaan on き・けん.', 'This compound uses on readings き・けん.'],
          ['きげん adalah 期限 (batas waktu) atau 機嫌 (suasana hati)! Hati-hati.', 'きげん is 期限 (deadline) or 機嫌 (mood)—watch the voicing!'],
          ['危 tidak bersuara (き).', '危 is unvoiced (き).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Mengendarai sepeda sambil melihat layar ponsel sangat membahayakan. Lengkapi kalimatnya.', 'Riding a bicycle while looking at your phone is very dangerous. Complete the sentence.'],
        'スマホを見[み]ながら自転車[じてんしゃ]に乗[の]るのはとても（　）行為[こうい]です。',
        [
          ['危険[きけん]な', '危険[きけん]な'],
          ['安全[あんぜん]な', '安全[あんぜん]な'],
          ['重要[じゅうよう]な', '重要[じゅうよう]な'],
          ['必要[ひつよう]な', '必要[ひつよう]な'],
        ],
        0,
        [
          ['Tepat! 危険な行為 berarti tindakan berbahaya.', 'Right! 危険な行為 means a dangerous act.'],
          ['安全な berarti aman.', '安全な means safe.'],
          ['重要な berarti penting.', '重要な means important.'],
          ['必要な berarti diperlukan.', '必要な means necessary.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V152',
    meaning: ['penting; krusial', 'important; crucial; significant'],
    usage: [
      'Kata sifat-な untuk hal yang memiliki bobot besar secara objektif—informasi, dokumen, peran, atau keputusan (重要な書類 = dokumen penting, 重要なポイント = poin kunci). Lebih formal/objektif dibanding 大切 (yang bernuansa kasih/nilai emosional).',
      'na-adjective for objectively critical matters—documents, roles, facts, or decisions (重要な書類, 重要なポイント). More formal/objective than 大切 (which often carries emotional value).',
    ],
    guide: {
      pos: 'na-adj',
      register: 'formal',
      collocations: [
        { ja: '重要[じゅうよう]なポイント', translation: ['poin penting / kunci', 'key point'] },
        { ja: '重要[じゅうよう]事項[じこう]', translation: ['hal-hal penting (pada kontrak)', 'important matters / terms'] },
      ],
      nuance: [
        {
          compareTerm: '大切[たいせつ]',
          compareReading: 'たいせつ',
          diff: [
            '大切[たいせつ] bisa dipakai untuk orang atau barang kesayangan (大切な家族); 重要[じゅうよう] khusus untuk hal penting secara objektif/strategis (重要な会議, 重要な書類) dan tidak dipakai untuk “teman tersayang”.',
            '大切[たいせつ] works for cherished people and keepsakes (大切な家族); 重要[じゅうよう] is for objectively critical matters (重要な会議, 重要な書類) and not used for loved ones.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '重', meaning: ['berat; berbobot', 'heavy; weighty'] },
        { character: '要', meaning: ['pokok; inti', 'vital; essential'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman penting', 'Important notice'],
        ja: '明日[あした]の試験[しけん]に関[かん]する重要[じゅうよう]なお知[し]らせがありますので、必[かなら]ず読[よ]んでください。',
        translation: ['Ada pengumuman penting terkait ujian besok, jadi pastikan Anda membacanya.', 'There is an important notice regarding tomorrow’s exam, so please be sure to read it.'],
      },
      {
        context: ['Rapat proyek', 'Project meeting'],
        ja: '品質[ひんしつ]を守[まも]るうえで、定期的[ていきてき]な点検[てんけん]がとても重要[じゅうよう]です。',
        translation: ['Dalam menjaga kualitas, pemeriksaan berkala sangatlah krusial.', 'Regular inspections are crucial for maintaining quality.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 重要[じゅうよう].', 'Choose the correct reading for 重要[じゅうよう].'],
        '重要[じゅうよう]',
        [
          ['じゅうよう', 'じゅうよう'],
          ['じゅよう', 'じゅよう'],
          ['おもよう', 'おもよう'],
          ['ちょうよう', 'ちょうよう'],
        ],
        0,
        [
          ['Benar! 重要 dibaca じゅうよう (kedua suku kata bervokal panjang).', 'Correct! 重要 is read じゅうよう (both syllables have long vowels).'],
          ['じゅよう adalah 需要 (permintaan pasar)! Jangan tertukar.', 'じゅよう is 需要 (market demand)—watch the long vowel!'],
          ['重 memakai bacaan on じゅう di kata ini.', '重 uses the on reading じゅう here.'],
          ['重 dibaca じゅう di kata ini.', '重 is read じゅう here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dokumen kontrak ini krusial sehingga disimpan di brankas kantor. Lengkapi kalimatnya.', 'These contract documents are critical and kept in the office safe. Complete the sentence.'],
        'このファイルには会社[かいしゃ]の（　）データが入[はい]っています。',
        [
          ['重要[じゅうよう]な', '重要[じゅうよう]な'],
          ['危険[きけん]な', '危険[きけん]な'],
          ['有料[ゆうりょう]な', '有料[ゆうりょう]な'],
          ['無償[むしょう]な', '無償[むしょう]な'],
        ],
        0,
        [
          ['Tepat! 重要なデータ berarti data penting/krusial.', 'Right! 重要なデータ means critical data.'],
          ['危険な berarti berbahaya.', '危険な means dangerous.'],
          ['有料 biasanya memakai の (有料の), bukan な.', '有料 takes の (有料の), not な.'],
          ['無償 biasanya memakai の (無償の), bukan な.', '無償 takes の (無償の), not な.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V153',
    meaning: ['mematuhi (aturan/janji); melindungi', 'to obey / keep (rules/promises); to protect'],
    usage: [
      'Verba transitif Golongan 1 dengan dua arti besar: mematuhi/menepati (ルールを守る, 約束を守る, 時間を守る) dan melindungi (自然を守る, 安全を守る). Lawan katanya untuk aturan adalah 破る.',
      'Group 1 transitive verb with two major senses: keeping/obeying (ルールを守る, 約束を守る, 時間を守る) and protecting (自然を守る, 安全を守る). Antonym for rules: 破る.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '時間[じかん]を守[まも]る', translation: ['tepat waktu / menaati waktu', 'to be punctual'] },
        { ja: '約束[やくそく]を守[まも]る', translation: ['menepati janji', 'to keep a promise'] },
      ],
      kanjiLinks: [{ character: '守', meaning: ['menjaga; mematuhi', 'guard; obey'] }],
    },
    examples: [
      {
        context: ['Ketepatan waktu', 'Punctuality'],
        ja: '仕事[しごと]で信頼[しんらい]を得[え]るには、まず締切[しめきり]と時間[じかん]を守[まも]ることが基本[きほん]です。',
        translation: ['Untuk mendapat kepercayaan dalam pekerjaan, dasarnya adalah menaati tenggat dan waktu.', 'To earn trust at work, keeping deadlines and being punctual are fundamental.'],
      },
      {
        context: ['Pelestarian alam', 'Nature conservation'],
        ja: 'この森[もり]の自然[しぜん]を守[まも]るため、ゴミは必[かなら]ず持[も]ち帰[かえ]りましょう。',
        translation: ['Demi melindungi alam hutan ini, pastikan membawa pulang sampah Anda.', 'To protect the nature of this forest, always take your trash home with you.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 守[まも]る.', 'Choose the correct reading for 守[まも]る.'],
        '守[まも]る',
        [
          ['まもる', 'まもる'],
          ['しゅる', 'しゅる'],
          ['まめる', 'まめる'],
          ['るする', 'るする'],
        ],
        0,
        [
          ['Benar! 守る dibaca まもる.', 'Correct! 守る is read まもる.'],
          ['しゅ adalah bacaan on pada 留守 atau 保守.', 'しゅ is the on reading in 留守 or 保守.'],
          ['Vokal kedua adalah も, bukan め.', 'The second syllable is も, not め.'],
          ['るす ditulis 留守 (tidak ada di rumah).', 'るす is written 留守 (away from home).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda selalu menepati janji yang sudah dibuat dengan teman. Lengkapi kalimatnya.', 'You always keep the promises you make to friends. Complete the sentence.'],
        '一度[いちど]した約束[やくそく]は、どんなことがあっても（　）ようにしています。',
        [
          ['守[まも]る', '守[まも]る'],
          ['破[やぶ]る', '破[やぶ]る'],
          ['従[したが]う', '従[したが]う'],
          ['申請[しんせい]する', '申請[しんせい]する'],
        ],
        0,
        [
          ['Tepat! 約束を守る berarti menepati janji.', 'Right! 約束を守る means keeping a promise.'],
          ['破る berarti melanggar/mengingkari.', '破る means to break (a promise).'],
          ['従う memakai partikel に, bukan を.', '従う takes に, not を.'],
          ['申請する berarti mengajukan permohonan.', '申請する means to apply formally.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V154',
    meaning: ['melanggar (aturan/janji); merobek', 'to break (a rule/promise); to tear'],
    usage: [
      'Verba transitif Golongan 1 yang bermakna merobek kertas/kain (紙を破る) sekaligus makna kiasan melanggar aturan/janji (規則を破る, 約束を破る) atau memecahkan rekor (記録を破る).',
      'Group 1 transitive verb meaning literally to tear paper/cloth (紙を破る) and figuratively to break rules/promises (規則を破る, 約束を破る) or break a record (記録を破る).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      pair: {
        term: '破れる',
        reading: 'やぶれる',
        role: 'intransitive',
        note: [
          'Pasangan intransitifnya adalah 破[やぶ]れる (robek dengan sendirinya, mis. 袋が破れる).',
          'Its intransitive counterpart is 破[やぶ]れる (to tear/rip on its own, e.g., 袋が破れる).',
        ],
      },
      collocations: [
        { ja: '規則[きそく]を破[やぶ]る', translation: ['melanggar peraturan', 'to break a regulation'] },
        { ja: '約束[やくそく]を破[やぶ]る', translation: ['mengingkari janji', 'to break a promise'] },
      ],
      kanjiLinks: [{ character: '破', meaning: ['merobek; melanggar', 'tear; break'] }],
    },
    examples: [
      {
        context: ['Disiplin sekolah', 'School discipline'],
        ja: '何度[なんど]もルールを破[やぶ]ると、施設[しせつ]を利用[りよう]できなくなります。',
        translation: ['Jika berulang kali melanggar aturan, Anda tidak akan diperbolehkan memakai fasilitas ini lagi.', 'If you repeatedly break the rules, you will lose access to the facility.'],
      },
      {
        context: ['Membuka amplop', 'Opening an envelope'],
        ja: '慌[あわ]てて封筒[ふうとう]を開[あ]けたら、中[なか]の紙[かみ]まで少[すこ]し破[やぶ]ってしまいました。',
        translation: ['Karena membuka amplop terburu-buru, saya tidak sengaja ikut merobek sedikit kertas di dalamnya.', 'Opening the envelope in a rush, I accidentally tore the paper inside a little.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 破[やぶ]る.', 'Choose the correct reading for 破[やぶ]る.'],
        '破[やぶ]る',
        [
          ['やぶる', 'やぶる'],
          ['はぶる', 'はぶる'],
          ['やふる', 'やふる'],
          ['やむる', 'やむる'],
        ],
        0,
        [
          ['Benar! 破る dibaca やぶる.', 'Correct! 破る is read やぶる.'],
          ['は adalah bacaan on pada 破壊 (penghancuran).', 'は is the on reading in 破壊 (destruction).'],
          ['Suku kata kedua bersuara ぶ (やぶる).', 'The second syllable is voiced ぶ (やぶる).'],
          ['Suku kata kedua ぶ, bukan む.', 'The second syllable is ぶ, not む.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Teman Anda mengingkari janji bertemu dua kali berturut-turut. Lengkapi kalimatnya.', 'Your friend broke their promise to meet twice in a row. Complete the sentence.'],
        '理由[りゆう]も言[い]わずに約束[やくそく]を（　）のはよくありません。',
        [
          ['破[やぶ]る', '破[やぶ]る'],
          ['守[まも]る', '守[まも]る'],
          ['点検[てんけん]する', '点検[てんけん]する'],
          ['提出[ていしゅつ]する', '提出[ていしゅつ]する'],
        ],
        0,
        [
          ['Tepat! 約束を破る berarti mengingkari janji.', 'Right! 約束を破る means breaking a promise.'],
          ['守る berarti menepati janji.', '守る means keeping a promise.'],
          ['点検する berarti memeriksa alat.', '点検する means inspecting equipment.'],
          ['提出する berarti menyerahkan dokumen.', '提出する means submitting documents.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V155',
    meaning: ['mengikuti; mematuhi (instruksi/aturan)', 'to follow; to obey; to comply with'],
    usage: [
      'Verba intransitif Golongan 1 untuk tunduk dan bertindak sesuai instruksi, aturan, hukum, atau arahan petugas (指示に従う = mengikuti instruksi). WAJIB memakai partikel に, bukan を.',
      'Intransitive Group 1 verb meaning to comply with instructions, rules, laws, or staff guidance (指示に従う). Always takes the particle に, never を.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'formal',
      collocations: [
        { ja: '指示[しじ]に従[したが]う', translation: ['mengikuti arahan/instruksi', 'to follow instructions'] },
        { ja: '法律[ほうりつ]に従[したが]う', translation: ['mematuhi hukum', 'to abide by the law'] },
      ],
      trap: {
        wrong: ['係員[かかりいん]の指示[しじ]を従[したが]ってください', '係員[かかりいん]の指示[しじ]を従[したが]ってください'],
        right: ['係員[かかりいん]の指示[しじ]に従[したが]ってください', '係員[かかりいん]の指示[しじ]に従[したが]ってください'],
        note: [
          'Bandingkan partikelnya: ルールを守[まも]る (pakai を) vs ルールに従[したが]う (pakai に)!',
          'Contrast the particles: ルールを守[まも]る (takes を) vs. ルールに従[したが]う (takes に)!',
        ],
      },
      kanjiLinks: [{ character: '従', meaning: ['mengikuti; patuh', 'follow; obey'] }],
    },
    examples: [
      {
        context: ['Evakuasi darurat', 'Emergency evacuation'],
        ja: '非常時[ひじょうじ]には、案内係[あんないがかり]の指示[しじ]に従[したが]って行動[こうどう]してください。',
        translation: ['Dalam keadaan darurat, harap bertindak mengikuti arahan petugas pemandu.', 'In an emergency, please act according to the guide attendant’s instructions.'],
      },
      {
        context: ['Rambu lalu lintas', 'Traffic signs'],
        ja: '標識[ひょうしき]に従[したが]って、この先[さき]は右[みぎ]へ曲[ま]がってください。',
        translation: ['Ikuti rambu jalan dan beloklah ke kanan di depan sana.', 'Follow the road signs and turn right up ahead.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk melengkapi kalimat dengan 従[したが]う.', 'Choose the right particle to pair with 従[したが]う.'],
        '会場[かいじょう]ではスタッフの案内[あんない]（　）従[したが]ってください。',
        [
          ['に', 'に'],
          ['を', 'を'],
          ['が', 'が'],
          ['で', 'で'],
        ],
        0,
        [
          ['Benar! 従う selalu memakai partikel に (～に従う).', 'Correct! 従う always takes the particle に (～に従う).'],
          ['を dipakai bersama 守る, bukan 従う.', 'を pairs with 守る, not 従う.'],
          ['が bukan penanda instruksi yang diikuti.', 'が does not mark the instruction being followed.'],
          ['で bukan pasangan 従う.', 'で does not pair with 従う.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 従[したが]う.', 'Choose the correct reading for 従[したが]う.'],
        '従[したが]う',
        [
          ['したがう', 'したがう'],
          ['じゅうう', 'じゅうう'],
          ['したかう', 'したかう'],
          ['ちたがう', 'ちたがう'],
        ],
        0,
        [
          ['Benar! 従う dibaca したがう.', 'Correct! 従う is read したがう.'],
          ['じゅう adalah bacaan on pada 従業員 (karyawan).', 'じゅう is the on reading in 従業員 (employee).'],
          ['Suku kata ketiga bersuara が (したがう).', 'The third syllable is voiced が (したがう).'],
          ['Suku kata pertama adalah し, bukan ち.', 'The first syllable is し, not ち.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V156',
    meaning: ['pemeriksaan teknis; inspeksi alat', 'inspection; checking equipment'],
    usage: [
      'Menyatakan pemeriksaan keselamatan atau kelayakan pada mesin, lift, kereta, kendaraan, atau fasilitas (定期点検 = inspeksi berkala, 安全点検 = pemeriksaan keselamatan).',
      'Refers to technical safety inspections of machinery, elevators, trains, vehicles, or facilities (定期点検 = periodic inspection, 安全点検 = safety check).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '定期[ていき]点検[てんけん]', translation: ['inspeksi berkala', 'regular maintenance inspection'] },
        { ja: '点検[てんけん]中[ちゅう]', translation: ['sedang dalam pemeriksaan/perawatan', 'under inspection'] },
      ],
      kanjiLinks: [
        { character: '点', meaning: ['poin; satu per satu', 'point; item'] },
        { character: '検', meaning: ['memeriksa', 'examine; inspect'] },
      ],
    },
    examples: [
      {
        context: ['Papan pengumuman lift', 'Elevator notice'],
        ja: '明日[あした]の午前[ごぜん]九時[くじ]から十時[じゅうじ]まで、エレベーターの定期[ていき]点検[てんけん]を行[おこな]います。',
        translation: ['Besok dari pukul sembilan hingga sepuluh pagi akan dilakukan inspeksi berkala lift.', 'A routine elevator inspection will be carried out tomorrow from 9:00 to 10:00 a.m.'],
      },
      {
        context: ['Perawatan sepeda', 'Bicycle check'],
        ja: '長距離[ちょうきょり]を走[はし]る前[まえ]に、自転車[じてんしゃ]のブレーキを点検[てんけん]しました。',
        translation: ['Sebelum menempuh jarak jauh, saya memeriksa rem sepeda terlebih dahulu.', 'Before a long ride, I inspected my bicycle brakes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 点検[てんけん].', 'Choose the correct reading for 点検[てんけん].'],
        '点検[てんけん]',
        [
          ['てんけん', 'てんけん'],
          ['てんげん', 'てんげん'],
          ['でんけん', 'でんけん'],
          ['てんきょん', 'てんきょん'],
        ],
        0,
        [
          ['Benar! 点検 dibaca てんけん.', 'Correct! 点検 is read てんけん.'],
          ['検 tidak bersuara (けん).', '検 is unvoiced (けん).'],
          ['点 tidak bersuara (てん).', '点 is unvoiced (てん).'],
          ['検 dibaca けん, bukan きょん.', '検 is read けん, not きょん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Eskalator stasiun ditutup sementara karena petugas sedang mengecek mesinnya. Lengkapi kalimatnya.', 'The station escalator is temporarily closed while technicians inspect it. Complete the sentence.'],
        'ただいまエスカレーターは（　）中[ちゅう]のため、階段[かいだん]をご利用[りよう]ください。',
        [
          ['点検[てんけん]', '点検[てんけん]'],
          ['申請[しんせい]', '申請[しんせい]'],
          ['提出[ていしゅつ]', '提出[ていしゅつ]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
        ],
        0,
        [
          ['Tepat! 点検中 berarti sedang dalam inspeksi/perawatan.', 'Right! 点検中 means under inspection.'],
          ['申請 berarti permohonan.', '申請 means application.'],
          ['提出 berarti penyerahan dokumen.', '提出 means submission.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V157',
    meaning: ['hukum; undang-undang', 'law; statute'],
    usage: [
      'Menyatakan peraturan hukum resmi tingkat negara yang wajib dipatuhi seluruh penduduk (法律を守る = menaati hukum, 法律で決まっている = ditetapkan oleh undang-undang).',
      'Refers to official statutory law enacted by the state that everyone must follow (法律を守る = obey the law, 法律で決まっている = stipulated by law).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '法律[ほうりつ]を守[まも]る', translation: ['mematuhi hukum', 'to obey the law'] },
        { ja: '法律[ほうりつ]で禁止[きんし]されている', translation: ['dilarang oleh undang-undang', 'prohibited by law'] },
      ],
      kanjiLinks: [
        { character: '法', meaning: ['hukum; aturan', 'law'] },
        { character: '律', meaning: ['ketetapan; norma', 'statute; rhythm'] },
      ],
    },
    examples: [
      {
        context: ['Aturan usia di Jepang', 'Age laws in Japan'],
        ja: '日本[にほん]では、二十歳[はたち]未満[みまん]の飲酒[いんしゅ]や喫煙[きつえん]は法律[ほうりつ]で禁止[きんし]されています。',
        translation: ['Di Jepang, minum alkohol dan merokok di bawah usia dua puluh tahun dilarang oleh hukum.', 'In Japan, drinking alcohol and smoking under age twenty are prohibited by law.'],
      },
      {
        context: ['Studi hukum', 'Law studies'],
        ja: '大学[だいがく]では国際[こくさい]関係[かんけい]と法律[ほうりつ]を専攻[せんこう]しています。',
        translation: ['Di universitas saya mengambil jurusan hubungan internasional dan hukum.', 'At university I am majoring in international relations and law.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 法律[ほうりつ].', 'Choose the correct reading for 法律[ほうりつ].'],
        '法律[ほうりつ]',
        [
          ['ほうりつ', 'ほうりつ'],
          ['ほりつ', 'ほりつ'],
          ['ぼうりつ', 'ぼうりつ'],
          ['ほうれつ', 'ほうれつ'],
        ],
        0,
        [
          ['Benar! 法律 dibaca ほうりつ.', 'Correct! 法律 is read ほうりつ.'],
          ['法 memiliki vokal panjang ほう.', '法 has a long vowel: ほう.'],
          ['法 tidak bersuara (ほう).', '法 is unvoiced (ほう).'],
          ['律 dibaca りつ, bukan れつ.', '律 is read りつ, not れつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Parlemen mengesahkan undang-undang baru tentang perlindungan data pribadi. Lengkapi kalimatnya.', 'Parliament passed a new law protecting personal data. Complete the sentence.'],
        '個人[こじん]情報[じょうほう]を守[まも]るための新[あたら]しい（　）が来年[らいねん]から始[はじ]まります。',
        [
          ['法律[ほうりつ]', '法律[ほうりつ]'],
          ['標識[ひょうしき]', '標識[ひょうしき]'],
          ['案内係[あんないがかり]', '案内係[あんないがかり]'],
          ['禁煙席[きんえんせき]', '禁煙席[きんえんせき]'],
        ],
        0,
        [
          ['Tepat! 新しい法律 berarti undang-undang baru.', 'Right! 新しい法律 means a new law.'],
          ['標識 berarti rambu jalan.', '標識 means road sign.'],
          ['案内係 berarti petugas informasi.', '案内係 means guide attendant.'],
          ['禁煙席 berarti area bebas rokok.', '禁煙席 means non-smoking section.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V158',
    meaning: ['peringatan keras; teguran resmi', 'warning; formal caution; to warn'],
    usage: [
      'Menyatakan peringatan serius atau resmi dari sistem, wasit, pemerintah, atau papan bahaya (警告メッセージ = pesan peringatan sistem, 警告を出す = mengeluarkan peringatan resmi). Lebih keras daripada 注意.',
      'Denotes a serious or official warning from a system, referee, government, or hazard sign (警告メッセージ, 警告を出す). Stronger than 注意.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '警告[けいこく]を出[だ]す', translation: ['mengeluarkan peringatan keras', 'to issue a warning'] },
        { ja: '警告[けいこく]を無視[むし]する', translation: ['mengabaikan peringatan', 'to ignore a warning'] },
      ],
      nuance: [
        {
          compareTerm: '注意[ちゅうい]',
          compareReading: 'ちゅうい',
          diff: [
            '注意[ちゅうい] adalah imbauan hati-hati atau teguran ringan sehari-hari, sedangkan 警告[けいこく] adalah peringatan keras atas pelanggaran serius atau bahaya nyata.',
            '注意[ちゅうい] is everyday caution or a mild reminder, while 警告[けいこく] is a stern warning of serious danger or misconduct.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '警', meaning: ['memperingatkan', 'warn'] },
        { character: '告', meaning: ['memberitahukan', 'announce; notify'] },
      ],
    },
    examples: [
      {
        context: ['Keamanan komputer', 'Computer security'],
        ja: '怪[あや]しいサイトを開[ひら]こうとしたら、画面[がめん]に警告[けいこく]が表示[ひょうじ]されました。',
        translation: ['Saat mencoba membuka situs mencurigakan, muncul peringatan di layar.', 'When I tried to open a suspicious site, a warning popped up on the screen.'],
      },
      {
        context: ['Pertandingan sepak bola', 'Soccer match'],
        ja: '危[あぶ]ない反則[はんそく]をした選手[せんしゅ]に、審判[しんぱん]が警告[けいこく]を与[あた]えました。',
        translation: ['Wasit memberikan peringatan kepada pemain yang melakukan pelanggaran berbahaya.', 'The referee gave a formal warning to the player who committed a dangerous foul.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 警告[けいこく].', 'Choose the right meaning for 警告[けいこく].'],
        '警告[けいこく]',
        [
          ['peringatan keras; teguran resmi', 'warning; formal caution'],
          ['izin masuk resmi', 'official entry permit'],
          ['inspeksi peralatan', 'equipment inspection'],
          ['pengumpulan berkas', 'document submission'],
        ],
        0,
        [
          ['Benar! 警告 berarti peringatan keras atau teguran resmi.', 'Correct! 警告 means a serious or formal warning.'],
          ['Izin resmi adalah 許可.', 'Official permission is 許可.'],
          ['Inspeksi adalah 点検.', 'Inspection is 点検.'],
          ['Pengumpulan adalah 提出.', 'Submission is 提出.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Layar ponsel memunculkan notifikasi bahaya karena baterai terlalu panas. Lengkapi kalimatnya.', 'Your phone displays a warning alert because the battery is overheating. Complete the sentence.'],
        'バッテリーの温度[おんど]が上[あ]がり過[す]ぎて、スマホに（　）が出[で]ました。',
        [
          ['警告[けいこく]', '警告[けいこく]'],
          ['義務[ぎむ]', '義務[ぎむ]'],
          ['許可[きょか]', '許可[きょか]'],
          ['無償[むしょう]', '無償[むしょう]'],
        ],
        0,
        [
          ['Tepat! 警告が出る berarti pesan/tanda peringatan muncul.', 'Right! 警告が出る means a warning alert appears.'],
          ['義務 berarti kewajiban.', '義務 means obligation.'],
          ['許可 berarti izin.', '許可 means permission.'],
          ['無償 berarti gratis.', '無償 means unpaid/free.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V159',
    meaning: ['rambu (jalan/area); tanda penunjuk', 'sign; road sign; marker'],
    usage: [
      'Menyebut rambu resmi seperti rambu lalu lintas (道路標識), penunjuk jalan, atau tanda peringatan di ruang publik. Berbeda dengan 看板 (papan nama toko/iklan).',
      'Refers to official road signs (道路標識), traffic markers, or public safety signs. Distinct from 看板 (shop signboards or billboards).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '道路[どうろ]標識[ひょうしき]', translation: ['rambu lalu lintas', 'road / traffic sign'] },
        { ja: '標識[ひょうしき]を見[み]る', translation: ['melihat rambu jalan', 'to watch the road signs'] },
      ],
      kanjiLinks: [
        { character: '標', meaning: ['tanda; patokan', 'mark; sign'] },
        { character: '識', meaning: ['mengenali', 'recognize; know'] },
      ],
    },
    examples: [
      {
        context: ['Belajar SIM', 'Driving school'],
        ja: '免許[めんきょ]を取[と]るために、道路[どうろ]標識[ひょうしき]の意味[いみ]を全部[ぜんぶ]覚[おぼ]えました。',
        translation: ['Untuk mendapatkan SIM, saya menghafal arti semua rambu lalu lintas.', 'To get my driver’s license, I memorized the meaning of every traffic sign.'],
      },
      {
        context: ['Mengemudi', 'Driving'],
        ja: 'そこに「一時[いちじ]停止[ていし]」の標識[ひょうしき]がありますから、必[かなら]ず止[と]まってください。',
        translation: ['Di sana ada rambu “Berhenti Sejenak”, jadi pastikan Anda berhenti.', 'There is a “Stop” sign right there, so make sure you come to a full stop.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 標識[ひょうしき].', 'Choose the correct reading for 標識[ひょうしき].'],
        '標識[ひょうしき]',
        [
          ['ひょうしき', 'ひょうしき'],
          ['びょうしき', 'びょうしき'],
          ['ひょしき', 'ひょしき'],
          ['ひょうじき', 'ひょうじき'],
        ],
        0,
        [
          ['Benar! 標識 dibaca ひょうしき.', 'Correct! 標識 is read ひょうしき.'],
          ['標 tidak bersuara (ひょう).', '標 is unvoiced (ひょう).'],
          ['標 memiliki vokal panjang ひょう.', '標 has a long vowel: ひょう.'],
          ['識 tidak bersuara (しき).', '識 is unvoiced (しき).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di depan sekolah terpasang rambu batas kecepatan 30 km/jam. Lengkapi kalimatnya.', 'A 30 km/h speed limit sign is posted in front of the school. Complete the sentence.'],
        '学校[がっこう]の前[まえ]には「速度[そくど]制限[せいげん]30キロ」の（　）が立[た]っています。',
        [
          ['標識[ひょうしき]', '標識[ひょうしき]'],
          ['法律[ほうりつ]', '法律[ほうりつ]'],
          ['締切[しめきり]', '締切[しめきり]'],
          ['受付係[うけつけがかり]', '受付係[うけつけがかり]'],
        ],
        0,
        [
          ['Tepat! 標識が立っている berarti rambu jalan berdiri/terpasang.', 'Right! 標識が立っている means a traffic sign is posted.'],
          ['法律 berarti undang-undang.', '法律 means law.'],
          ['締切 berarti tenggat.', '締切 means deadline.'],
          ['受付係 berarti petugas resepsionis.', '受付係 means reception attendant.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V160',
    meaning: ['petugas informasi; pemandu pengunjung', 'guide attendant; information staff; usher'],
    usage: [
      'Menyebut petugas yang memandu arah, tempat duduk, atau memberi informasi di stasiun, gedung konser, pameran, atau pusat perbelanjaan. Akhiran 係[がかり] menandai orang yang bertugas pada bagian tertentu.',
      'Refers to staff who direct visitors, seat guests, or give information at stations, concert halls, expos, or malls. The suffix 係[がかり] denotes the person assigned to a specific duty.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '案内係[あんないがかり]に聞[き]く', translation: ['bertanya kepada petugas informasi', 'to ask the guide attendant'] },
        { ja: '会場[かいじょう]の案内係[あんないがかり]', translation: ['petugas pemandu di lokasi acara', 'event venue usher'] },
      ],
      kanjiLinks: [
        { character: '案', meaning: ['rencana; panduan', 'plan; guide'] },
        { character: '内', meaning: ['dalam', 'inside'] },
        { character: '係', meaning: ['petugas; penanggung jawab bagian', 'person in charge'] },
      ],
    },
    examples: [
      {
        context: ['Di gedung konser', 'At a concert hall'],
        ja: '席[せき]の場所[ばしょ]がわからなかったので、案内係[あんないがかり]にチケットを見[み]せました。',
        translation: ['Karena tidak tahu letak kursi saya, saya menunjukkan tiket kepada petugas pemandu.', 'Not knowing where my seat was, I showed my ticket to the usher.'],
      },
      {
        context: ['Di pameran', 'At an exhibition'],
        ja: '文化祭[ぶんかさい]では、入口[いりぐち]で来客[らいきゃく]を誘導[ゆうどう]する案内係[あんないがかり]を担当[たんとう]しました。',
        translation: ['Di festival budaya, saya bertugas sebagai pemandu tamu di pintu masuk.', 'At the school festival, I was in charge of ushering visitors at the entrance.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 案内係[あんないがかり].', 'Choose the correct reading for 案内係[あんないがかり].'],
        '案内係[あんないがかり]',
        [
          ['あんないがかり', 'あんないがかり'],
          ['あんないかかり', 'あんないかかり'],
          ['あんないけい', 'あんないけい'],
          ['あないがかり', 'あないがかり'],
        ],
        0,
        [
          ['Benar! 係 mengalami rendaku menjadi がかり → あんないがかり.', 'Correct! 係 voices to がかり → あんないがかり.'],
          ['Perhatikan rendaku: かかり berubah menjadi がかり di akhir kata majemuk.', 'Watch the rendaku: かかり voices to がかり in compounds.'],
          ['係 sebagai “petugas” dibaca がかり, bukan けい.', '係 meaning “attendant” is read がかり, not けい.'],
          ['案内 dibaca あんない (jangan hilangkan ん).', '案内 is read あんない (keep the ん).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di lokasi festival besar, petugas berjaket hijau mengarahkan pengunjung menuju pintu keluar. Lengkapi kalimatnya.', 'At a busy festival, staff in green vests guide crowds toward the exit. Complete the sentence.'],
        '出口[でぐち]までの道[みち]は、緑[みどり]のベストを着[き]た（　）が教[おし]えてくれます。',
        [
          ['案内係[あんないがかり]', '案内係[あんないがかり]'],
          ['標識[ひょうしき]', '標識[ひょうしき]'],
          ['立入禁止[たちいりきんし]', '立入禁止[たちいりきんし]'],
          ['禁煙席[きんえんせき]', '禁煙席[きんえんせき]'],
        ],
        0,
        [
          ['Tepat! 案内係 adalah petugas yang memandu arah pengunjung.', 'Right! 案内係 is the staff member guiding visitors.'],
          ['標識 berarti rambu.', '標識 means sign.'],
          ['立入禁止 berarti dilarang masuk.', '立入禁止 means no entry.'],
          ['禁煙席 berarti kursi bebas rokok.', '禁煙席 means non-smoking seat.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V161',
    meaning: ['petugas resepsionis; petugas pendaftaran', 'reception attendant; registration clerk'],
    usage: [
      'Menyebut orang yang bertugas di meja pendaftaran/resepsionis untuk menerima tamu, mengecek daftar hadir, atau membagikan kartu peserta di seminar, kantor, atau acara.',
      'Refers to the person staffing the reception or registration desk who welcomes guests, checks names off the roster, or hands out badges at seminars and events.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '受付係[うけつけがかり]に名前[なまえ]を言[い]う', translation: ['menyebutkan nama kepada petugas resepsionis', 'to give one’s name to the reception clerk'] },
        { ja: '受付係[うけつけがかり]を担当[たんとう]する', translation: ['bertugas menjaga meja pendaftaran', 'to staff the reception desk'] },
      ],
      kanjiLinks: [
        { character: '受', meaning: ['menerima', 'receive'] },
        { character: '付', meaning: ['mencatat; melayani', 'attach; attend'] },
        { character: '係', meaning: ['petugas', 'attendant'] },
      ],
    },
    examples: [
      {
        context: ['Seminar internasional', 'International seminar'],
        ja: '会場[かいじょう]に着[つ]いたら、まず受付係[うけつけがかり]に招待状[しょうたいじょう]を見[み]せてください。',
        translation: ['Setibanya di lokasi, pertama-tama tunjukkan surat undangan kepada petugas resepsionis.', 'When you arrive at the venue, first show your invitation to the reception attendant.'],
      },
      {
        context: ['Pesta pernikahan', 'Wedding reception'],
        ja: '友達[ともだち]の結婚式[けっこんしき]で、受付係[うけつけがかり]を頼[たの]まれました。',
        translation: ['Saya diminta menjadi petugas meja penerima tamu di pernikahan teman.', 'I was asked to serve as a reception attendant at my friend’s wedding.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 受付係[うけつけがかり].', 'Choose the correct reading for 受付係[うけつけがかり].'],
        '受付係[うけつけがかり]',
        [
          ['うけつけがかり', 'うけつけがかり'],
          ['うけつけかかり', 'うけつけかかり'],
          ['うけつがかり', 'うけつがかり'],
          ['じゅふがかり', 'じゅふがかり'],
        ],
        0,
        [
          ['Benar! 受付係 dibaca うけつけがかり (dengan rendaku がかり).', 'Correct! 受付係 is read うけつけがかり (with rendaku がかり).'],
          ['係 mengalami rendaku menjadi がかり.', '係 voices to がかり here.'],
          ['受付 dibaca うけつけ.', '受付 is read うけつけ.'],
          ['受付 memakai bacaan kun うけつけ.', '受付 uses kun readings うけつけ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda menyerahkan kartu peserta kepada petugas meja pendaftaran di lobi. Lengkapi kalimatnya.', 'You hand your registration slip to the reception clerk in the lobby. Complete the sentence.'],
        'ロビーの（　）に名前[なまえ]を伝[つた]えて、資料[しりょう]を受[う]け取[と]りました。',
        [
          ['受付係[うけつけがかり]', '受付係[うけつけがかり]'],
          ['規則[きそく]', '規則[きそく]'],
          ['警告[けいこく]', '警告[けいこく]'],
          ['期限[きげん]', '期限[きげん]'],
        ],
        0,
        [
          ['Tepat! ロビーの受付係 berarti petugas resepsionis di lobi.', 'Right! ロビーの受付係 means the reception attendant in the lobby.'],
          ['規則 berarti peraturan.', '規則 means regulation.'],
          ['警告 berarti peringatan.', '警告 means warning.'],
          ['期限 berarti batas waktu.', '期限 means time limit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V162',
    meaning: ['pengajuan permohonan resmi; aplikasi', 'formal application; to apply formally'],
    usage: [
      'Menyatakan pengajuan resmi kepada instansi pemerintah, universitas, atau perusahaan seperti visa, beasiswa, cuti, atau izin kerja (ビザを申請する, 奨学金を申請する). Lebih resmi dibandingkan 申し込む.',
      'Denotes submitting an official application to a government office, university, or company for a visa, scholarship, leave, or permit (ビザを申請する). More official than 申し込む.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'ビザを申請[しんせい]する', translation: ['mengajukan permohonan visa', 'to apply for a visa'] },
        { ja: '申請[しんせい]書[しょ]', translation: ['formulir permohonan resmi', 'official application form'] },
      ],
      nuance: [
        {
          compareTerm: '申[もう]し込[こ]む',
          compareReading: 'もうしこむ',
          diff: [
            '申[もう]し込[こ]む dipakai untuk mendaftar kursus, tur, ujian, atau layanan umum; 申請[しんせい]する khusus untuk permohonan resmi yang memerlukan persetujuan instansi (visa, paspor, beasiswa, cuti).',
            '申[もう]し込[こ]む is for signing up for classes, tours, or exams; 申請[しんせい]する is for formal requests requiring institutional approval (visas, passports, grants, leave).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '申', meaning: ['mengajukan', 'submit; state'] },
        { character: '請', meaning: ['memohon', 'request'] },
      ],
    },
    examples: [
      {
        context: ['Urusan imigrasi', 'Immigration procedure'],
        ja: 'ビザの更新[こうしん]は、期限[きげん]の三か月[さんかげつ]前[まえ]から申請[しんせい]できます。',
        translation: ['Perpanjangan visa dapat diajukan mulai tiga bulan sebelum masa berlakunya habis.', 'You can apply for a visa renewal starting three months before it expires.'],
      },
      {
        context: ['Cuti kerja', 'Paid leave'],
        ja: '来月[らいげつ]の有給[ゆうきゅう]休暇[きゅうか]を、社内[しゃない]システムから申請[しんせい]しました。',
        translation: ['Saya mengajukan cuti berbayar untuk bulan depan melalui sistem internal kantor.', 'I applied for next month’s paid leave through the company portal.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 申請[しんせい].', 'Choose the correct reading for 申請[しんせい].'],
        '申請[しんせい]',
        [
          ['しんせい', 'しんせい'],
          ['もうしせい', 'もうしせい'],
          ['しんしょう', 'しんしょう'],
          ['じんせい', 'じんせい'],
        ],
        0,
        [
          ['Benar! 申請 dibaca しんせい.', 'Correct! 申請 is read しんせい.'],
          ['申 memakai bacaan on しん di kata majemuk ini.', '申 uses the on reading しん in this compound.'],
          ['請 dibaca せい di kata ini.', '請 is read せい here.'],
          ['じんせい adalah 人生 (kehidupan manusia).', 'じんせい is 人生 (human life).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengajukan permohonan paspor baru di kantor pemerintah kota. Lengkapi kalimatnya.', 'You file a formal application for a new passport at the municipal office. Complete the sentence.'],
        '市役所[しやくしょ]の窓口[まどぐち]で、新[あたら]しいパスポートを（　）しました。',
        [
          ['申請[しんせい]', '申請[しんせい]'],
          ['点検[てんけん]', '点検[てんけん]'],
          ['警告[けいこく]', '警告[けいこく]'],
          ['駐車[ちゅうしゃ]', '駐車[ちゅうしゃ]'],
        ],
        0,
        [
          ['Tepat! パスポートを申請する berarti mengajukan permohonan resmi pembuatan paspor.', 'Right! パスポートを申請する means formally applying for a passport.'],
          ['点検 berarti inspeksi.', '点検 means inspection.'],
          ['警告 berarti peringatan.', '警告 means warning.'],
          ['駐車 berarti parkir.', '駐車 means parking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V163',
    meaning: ['penyerahan; pengumpulan (tugas/berkas)', 'submission; to hand in; to submit'],
    usage: [
      'Menyatakan penyerahan resmi tugas, laporan, berkas lamaran, atau formulir kepada guru, kantor, atau instansi (レポートを提出する = mengumpulkan makalah, 提出期限 = tenggat pengumpulan).',
      'Refers to formally turning in assignments, reports, or paperwork to a teacher, office, or institution (レポートを提出する, 提出期限 = submission deadline).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: 'レポートを提出[ていしゅつ]する', translation: ['mengumpulkan laporan/makalah', 'to submit a report'] },
        { ja: '提出[ていしゅつ]期限[きげん]', translation: ['batas waktu pengumpulan', 'submission deadline'] },
      ],
      kanjiLinks: [
        { character: '提', meaning: ['menyodorkan; mengajukan', 'present; bring forward'] },
        { character: '出', meaning: ['mengeluarkan; menyerahkan', 'put out; submit'] },
      ],
    },
    examples: [
      {
        context: ['Tugas kuliah', 'University coursework'],
        ja: '今学期[こんがっき]のレポートは、金曜日[きんようび]の午後[ごご]五時[ごじ]までに提出[ていしゅつ]してください。',
        translation: ['Harap kumpulkan makalah semester ini paling lambat hari Jumat pukul lima sore.', 'Please submit this semester’s paper by 5:00 p.m. on Friday.'],
      },
      {
        context: ['Melamar kerja', 'Job application'],
        ja: '面接[めんせつ]の前日[ぜんじつ]までに、履歴書[りれきしょ]をPDFで提出[ていしゅつ]しました。',
        translation: ['Saya menyerahkan CV dalam format PDF sebelum hari wawancara.', 'I submitted my résumé as a PDF the day before the interview.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 提出[ていしゅつ].', 'Choose the correct reading for 提出[ていしゅつ].'],
        '提出[ていしゅつ]',
        [
          ['ていしゅつ', 'ていしゅつ'],
          ['だいしゅつ', 'だいしゅつ'],
          ['ていで', 'ていで'],
          ['ていじゅつ', 'ていじゅつ'],
        ],
        0,
        [
          ['Benar! 提出 dibaca ていしゅつ.', 'Correct! 提出 is read ていしゅつ.'],
          ['提 dibaca tidak bersuara てい.', '提 is unvoiced: てい.'],
          ['出 memakai bacaan on しゅつ di kata ini.', '出 uses the on reading しゅつ here.'],
          ['出 tidak bersuara (しゅつ).', '出 is unvoiced (しゅつ).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Semua formulir kesehatan harus sudah dikumpulkan ke ruang administrasi minggu ini. Lengkapi kalimatnya.', 'All health forms must be turned in to the administration office this week. Complete the sentence.'],
        '健康[けんこう]診断[しんだん]の書類[しょるい]を、今週[こんしゅう]中[じゅう]に事務室[じむしつ]へ（　）しなければなりません。',
        [
          ['提出[ていしゅつ]', '提出[ていしゅつ]'],
          ['警戒[けいかい]', '警戒[けいかい]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
        ],
        0,
        [
          ['Tepat! 書類を提出する berarti menyerahkan/mengumpulkan berkas.', 'Right! 書類を提出する means submitting documents.'],
          ['警戒 berarti waspada.', '警戒 means vigilance.'],
          ['禁止 berarti melarang.', '禁止 means prohibition.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V164',
    meaning: ['tenggat waktu; batas akhir pendaftaran/pengumpulan', 'deadline; closing date; cutoff'],
    usage: [
      'Menyatakan titik penutupan pendaftaran, pengiriman naskah, atau pengumpulan tugas (応募締切 = batas akhir pendaftaran, 締切に間に合う = sempat sebelum tenggat). Bisa juga ditulis 締め切り.',
      'Denotes the cutoff point for applications, submissions, or orders (応募締切, 締切に間に合う = make the deadline). Also written 締め切り.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '締切[しめきり]を守[まも]る', translation: ['menaati tenggat waktu', 'to meet a deadline'] },
        { ja: '締切[しめきり]に間[ま]に合[あ]う', translation: ['sempat sebelum tenggat', 'to make the deadline'] },
      ],
      nuance: [
        {
          compareTerm: '期限[きげん]',
          compareReading: 'きげん',
          diff: [
            '締切[しめきり] khusus untuk titik penutupan pengumpulan/pendaftaran (laporan, lomba, artikel), sedangkan 期限[きげん] lebih luas mencakup masa berlaku makanan, visa, kupon, atau pengembalian buku.',
            '締切[しめきり] is the closing cutoff for submissions or applications, whereas 期限[きげん] also covers expiration dates (food, visas, coupons, library books).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '締', meaning: ['menutup; mengikat', 'tighten; close'] },
        { character: '切', meaning: ['memutus batas', 'cut off'] },
      ],
    },
    examples: [
      {
        context: ['Pendaftaran lomba', 'Contest entry'],
        ja: '写真[しゃしん]コンテストの応募[おうぼ]締切[しめきり]は今月[こんげつ]の三十日[さんじゅうにち]です。',
        translation: ['Batas akhir pendaftaran lomba foto adalah tanggal 30 bulan ini.', 'The entry deadline for the photo contest is the 30th of this month.'],
      },
      {
        context: ['Mengejar tenggat', 'Meeting a deadline'],
        ja: '締切[しめきり]ぎりぎりになりましたが、なんとか原稿[げんこう]を出[だ]せました。',
        translation: ['Meski mepet sekali dengan tenggat, syukurlah naskahnya tetap bisa saya kirim.', 'It was right down to the wire before the deadline, but I managed to submit the manuscript.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 締切[しめきり].', 'Choose the correct reading for 締切[しめきり].'],
        '締切[しめきり]',
        [
          ['しめきり', 'しめきり'],
          ['ていせつ', 'ていせつ'],
          ['しめぎり', 'しめぎり'],
          ['しまきり', 'しまきり'],
        ],
        0,
        [
          ['Benar! 締切 dibaca しめきり.', 'Correct! 締切 is read しめきり.'],
          ['Kata ini memakai bacaan kun しめ・きり.', 'This compound uses kun readings しめ・きり.'],
          ['切 tidak bersuara (きり) di kata 締切.', '切 stays unvoiced (きり) in 締切.'],
          ['締める → batang ます adalah しめ, bukan しま.', 'From 締める, the stem is しめ, not しま.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda buru-buru mengirim berkas pendaftaran sebelum loket ditutup pukul lima sore. Lengkapi kalimatnya.', 'You rush to send your entry before the 5:00 p.m. cutoff. Complete the sentence.'],
        '（　）に遅[おく]れないように、一日[いちにち]早[はや]くレポートを出[だ]しました。',
        [
          ['締切[しめきり]', '締切[しめきり]'],
          ['標識[ひょうしき]', '標識[ひょうしき]'],
          ['点検[てんけん]', '点検[てんけん]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
        ],
        0,
        [
          ['Tepat! 締切に遅れないように berarti agar tidak terlambat dari tenggat waktu.', 'Right! 締切に遅れないように means so as not to miss the deadline.'],
          ['標識 berarti rambu.', '標識 means sign.'],
          ['点検 berarti inspeksi.', '点検 means inspection.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V165',
    meaning: ['batas waktu; masa berlaku', 'time limit; expiration date; deadline'],
    usage: [
      'Menyatakan jangka waktu atau tanggal berakhirnya masa berlaku sesuatu: makanan (消費期限 = tanggal kedaluwarsa), kupon (有効期限), peminjaman buku (返却期限), maupun pembayaran (支払期限).',
      'Indicates the validity period or expiration date of something: food (消費期限), coupons/passports (有効期限), library loans (返却期限), or bills (支払期限).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '有効[ゆうこう]期限[きげん]', translation: ['masa berlaku (paspor/kupon)', 'expiration date / validity'] },
        { ja: '期限[きげん]が切[き]れる', translation: ['masa berlakunya habis / kedaluwarsa', 'to expire'] },
      ],
      kanjiLinks: [
        { character: '期', meaning: ['periode; jangka waktu', 'period; term'] },
        { character: '限', meaning: ['batas', 'limit'] },
      ],
    },
    examples: [
      {
        context: ['Belanja di supermarket', 'Grocery shopping'],
        ja: '牛乳[ぎゅうにゅう]を買[か]うときは、必[かなら]ず賞味[しょうみ]期限[きげん]を確[たし]かめます。',
        translation: ['Saat membeli susu, saya selalu memeriksa tanggal terbaik sebelum dikonsumsi.', 'Whenever I buy milk, I always check the best-by date.'],
      },
      {
        context: ['Perjalanan ke luar negeri', 'International travel'],
        ja: 'パスポートの有効[ゆうこう]期限[きげん]が来月[らいげつ]で切[き]れることに気[き]がつきました。',
        translation: ['Saya baru sadar bahwa masa berlaku paspor saya akan habis bulan depan.', 'I realized my passport expires next month.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 期限[きげん].', 'Choose the correct reading for 期限[きげん].'],
        '期限[きげん]',
        [
          ['きげん', 'きげん'],
          ['きけん', 'きけん'],
          ['ぎげん', 'ぎげん'],
          ['きかん', 'きかん'],
        ],
        0,
        [
          ['Benar! 期限 dibaca きげん (限 bersuara げん).', 'Correct! 期限 is read きげん (限 is voiced げん).'],
          ['きけん adalah 危険 (bahaya)! Hati-hati tertukar dengan 期限.', 'きけん is 危険 (danger)—watch the voicing!'],
          ['期 tidak bersuara (き).', '期 is unvoiced (き).'],
          ['きかん adalah 期間 (durasi/rentang waktu).', 'きかん is 期間 (period/duration).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Kupon diskon restoran ini masa berlakunya sampai akhir bulan ini. Lengkapi kalimatnya.', 'This restaurant discount coupon is valid until the end of this month. Complete the sentence.'],
        'この割引券[わりびきけん]の有効[ゆうこう]（　）は今月末[こんげつまつ]までです。',
        [
          ['期限[きげん]', '期限[きげん]'],
          ['危険[きけん]', '危険[きけん]'],
          ['規則[きそく]', '規則[きそく]'],
          ['責任[せきにん]', '責任[せきにん]'],
        ],
        0,
        [
          ['Tepat! 有効期限 berarti masa berlaku.', 'Right! 有効期限 means expiration date / period of validity.'],
          ['危険 berarti bahaya.', '危険 means danger.'],
          ['規則 berarti peraturan.', '規則 means regulation.'],
          ['責任 berarti tanggung jawab.', '責任 means responsibility.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V166',
    meaning: ['tanpa bayaran; cuma-cuma (formal)', 'without compensation; unpaid; free of charge (formal)'],
    usage: [
      'Istilah formal/hukum untuk barang, perbaikan garansi, atau bantuan yang diberikan tanpa imbalan uang (無償修理 = perbaikan garansi tanpa biaya, 無償ボランティア = relawan tanpa bayaran). Lebih formal dari 無料.',
      'Formal/legal term for goods, warranty repairs, or work provided without payment or compensation (無償修理, 無償提供). More formal than 無料.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '無償[むしょう]で提供[ていきょう]する', translation: ['menyediakan secara cuma-cuma', 'to provide free of charge'] },
        { ja: '無償[むしょう]修理[しゅうり]', translation: ['perbaikan garansi gratis', 'free warranty repair'] },
      ],
      nuance: [
        {
          compareTerm: '無料[むりょう]',
          compareReading: 'むりょう',
          diff: [
            '無料[むりょう] dipakai sehari-hari untuk tiket masuk, Wi-Fi, atau ongkir gratis; 無償[むしょう] lebih formal untuk garansi perbaikan, donasi, atau kerja sukarela tanpa upah.',
            '無料[むりょう] is everyday “free” (admission, Wi-Fi, shipping); 無償[むしょう] is formal/legal for uncompensated work, donations, or warranty service.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '無', meaning: ['tanpa; tiada', 'none; without'] },
        { character: '償', meaning: ['imbalan; ganti rugi', 'recompense; pay back'] },
      ],
    },
    examples: [
      {
        context: ['Garansi elektronik', 'Electronics warranty'],
        ja: '保証[ほしょう]期間[きかん]内[ない]であれば、故障[こしょう]した製品[せいひん]は無償[むしょう]で修理[しゅうり]いたします。',
        translation: ['Selama dalam masa garansi, produk yang rusak akan kami perbaiki tanpa biaya.', 'Within the warranty period, defective products will be repaired at no cost.'],
      },
      {
        context: ['Kegiatan sosial', 'Community service'],
        ja: '地域[ちいき]の日本語[にほんご]教室[きょうしつ]で、無償[むしょう]のボランティアとして教[おし]えています。',
        translation: ['Saya mengajar sebagai relawan tanpa bayaran di kelas bahasa Jepang lingkungan setempat.', 'I teach as an unpaid volunteer at a local community Japanese class.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 無償[むしょう].', 'Choose the correct reading for 無償[むしょう].'],
        '無償[むしょう]',
        [
          ['むしょう', 'むしょう'],
          ['ぶしょう', 'ぶしょう'],
          ['むりょう', 'むりょう'],
          ['むしょ', 'むしょ'],
        ],
        0,
        [
          ['Benar! 無償 dibaca むしょう.', 'Correct! 無償 is read むしょう.'],
          ['無 dibaca む di kata ini.', '無 is read む here.'],
          ['むりょう adalah 無料 (gratis sehari-hari).', 'むりょう is 無料 (everyday free).'],
          ['償 memiliki vokal panjang しょう.', '償 has a long vowel: しょう.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pemerintah daerah membagikan buku teks sekolah kepada siswa tanpa memungut bayaran. Lengkapi kalimatnya.', 'The municipality distributes school textbooks to students free of charge. Complete the sentence.'],
        '義務[ぎむ]教育[きょういく]の教科書[きょうかしょ]は、生徒[せいと]に（　）で配[くば]られます。',
        [
          ['無償[むしょう]', '無償[むしょう]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['禁止[きんし]', '禁止[きんし]'],
          ['危険[きけん]', '危険[きけん]'],
        ],
        0,
        [
          ['Tepat! 無償で配られる berarti dibagikan secara cuma-cuma/tanpa biaya.', 'Right! 無償で配られる means distributed free of charge.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
          ['禁止 berarti larangan.', '禁止 means prohibited.'],
          ['危険 berarti berbahaya.', '危険 means dangerous.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V167',
    meaning: ['berbayar; dikenai biaya', 'paid; fee-based; with a charge'],
    usage: [
      'Lawan kata dari 無料 (gratis). Dipakai di seluruh ruang publik Jepang: 有料道路 (jalan tol), 有料駐車場 (parkir berbayar), レジ袋有料 (kantong belanja berbayar). Menghubungkan kata benda dengan の (有料のサービス).',
      'Antonym of 無料 (free). Seen everywhere in Japan: 有料道路 (toll road), 有料駐車場 (paid parking), レジ袋有料 (paid shopping bags). Links to nouns with の (有料のサービス).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '有料[ゆうりょう]道路[どうろ]', translation: ['jalan tol / jalan berbayar', 'toll road'] },
        { ja: '有料[ゆうりょう]のサービス', translation: ['layanan berbayar', 'paid service'] },
      ],
      kanjiLinks: [
        { character: '有', meaning: ['ada', 'have; exist'] },
        { character: '料', meaning: ['biaya; tarif', 'fee; charge'] },
      ],
    },
    examples: [
      {
        context: ['Di kasir supermarket', 'At the supermarket checkout'],
        ja: 'レジ袋[ぶくろ]は有料[ゆうりょう]になりますが、ご利用[りよう]になりますか。',
        translation: ['Kantong belanjanya berbayar, apakah Anda ingin menggunakannya?', 'Shopping bags carry a fee—would you like one?'],
      },
      {
        context: ['Aplikasi belajar', 'Study app'],
        ja: '基本[きほん]機能[きのう]は無料[むりょう]ですが、音声[おんせい]添削[てんさく]は有料[ゆうりょう]プランに含[ふく]まれます。',
        translation: ['Fitur dasarnya gratis, tetapi koreksi suara termasuk dalam paket berbayar.', 'Basic features are free, while voice feedback is included in the paid plan.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 有料[ゆうりょう].', 'Choose the correct reading for 有料[ゆうりょう].'],
        '有料[ゆうりょう]',
        [
          ['ゆうりょう', 'ゆうりょう'],
          ['ゆりょう', 'ゆりょう'],
          ['ありりょう', 'ありりょう'],
          ['むりょう', 'むりょう'],
        ],
        0,
        [
          ['Benar! 有料 dibaca ゆうりょう (keduanya vokal panjang).', 'Correct! 有料 is read ゆうりょう (both long vowels).'],
          ['有 memiliki vokal panjang ゆう.', '有 has a long vowel: ゆう.'],
          ['Kata majemuk ini memakai bacaan on ゆう・りょう.', 'This compound uses on readings ゆう・りょう.'],
          ['むりょう adalah 無料 (gratis), lawan katanya.', 'むりょう is 無料 (free), the antonym.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Taman kota ini gratis, tetapi ruang pameran khususnya memerlukan tiket masuk berbayar. Lengkapi kalimatnya.', 'The city park is free, but the special exhibit requires a paid ticket. Complete the sentence.'],
        '公園[こうえん]の入園[にゅうえん]は無料[むりょう]ですが、特別[とくべつ]展示室[てんじしつ]は（　）です。',
        [
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['無償[むしょう]', '無償[むしょう]'],
          ['立入禁止[たちいりきんし]', '立入禁止[たちいりきんし]'],
          ['安全[あんぜん]', '安全[あんぜん]'],
        ],
        0,
        [
          ['Tepat! 有料です kontras langsung dengan 無料 (gratis).', 'Right! 有料です contrasts directly with 無料 (free).'],
          ['無償 berarti tanpa bayaran.', '無償 means unpaid/free.'],
          ['立入禁止 berarti dilarang masuk.', '立入禁止 means no entry.'],
          ['安全 berarti aman.', '安全 means safe.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V168',
    meaning: ['memanfaatkan; menggunakan (fasilitas/layanan)', 'use; utilization (of a facility/service)'],
    usage: [
      'Menyatakan pemakaian fasilitas publik, transportasi, layanan, atau kesempatan (電車を利用する = naik/memakai kereta, 図書館を利用する, ご利用ありがとうございます). Bedakan dari 使用 yang lebih untuk alat/benda konkret!',
      'Used for taking advantage of public facilities, transport, services, or opportunities (電車を利用する, 図書館を利用する). Contrast with 使用, which fits concrete tools or devices!',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '施設[しせつ]を利用[りよう]する', translation: ['menggunakan fasilitas', 'to use a facility'] },
        { ja: 'ご利用[りよう]ありがとうございます', translation: ['terima kasih telah menggunakan layanan kami', 'thank you for using our service'] },
      ],
      nuance: [
        {
          compareTerm: '使用[しよう]',
          compareReading: 'しよう',
          diff: [
            '利用[りよう] dipakai untuk fasilitas, transportasi, layanan, atau waktu luang (図書館を利用する, 時間を利用する); 使用[しよう] dipakai untuk mengoperasikan alat, mesin, atau bahan konkret (パソコンを使用する).',
            '利用[りよう] is for facilities, transit, services, or leveraging time (図書館を利用する); 使用[しよう] is for operating tools, machines, or materials (パソコンを使用する).',
          ],
        },
      ],
      kanjiLinks: [
        { character: '利', meaning: ['manfaat; keuntungan', 'benefit; advantage'] },
        { character: '用', meaning: ['memakai', 'use'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman stasiun', 'Station announcement'],
        ja: '本日[ほんじつ]もJR東日本[ひがしにほん]をご利用[りよう]いただき、ありがとうございます。',
        translation: ['Terima kasih telah menggunakan layanan JR East hari ini.', 'Thank you for riding with JR East today.'],
      },
      {
        context: ['Memanfaatkan waktu', 'Using spare time'],
        ja: '通勤[つうきん]時間[じかん]を利用[りよう]して、毎日[まいにち]単語[たんご]を復習[ふくしゅう]しています。',
        translation: ['Saya memanfaatkan waktu perjalanan ke kantor untuk mengulas kosakata tiap hari.', 'I make use of my commute time to review vocabulary every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kata yang paling alami untuk “memakai transportasi umum daripada mobil pribadi”.', 'Choose the most natural word for “using public transit instead of a private car.”'],
        '週末[しゅうまつ]は道[みち]が込[こ]むので、電車[でんしゃ]やバスを（　）しています。',
        [
          ['利用[りよう]', '利用[りよう]'],
          ['点検[てんけん]', '点検[てんけん]'],
          ['申請[しんせい]', '申請[しんせい]'],
          ['警告[けいこく]', '警告[けいこく]'],
        ],
        0,
        [
          ['Benar! 電車やバスを利用する adalah kolokasi baku untuk memakai layanan transportasi.', 'Correct! 電車やバスを利用する is the standard collocation for using transit services.'],
          ['点検 berarti inspeksi.', '点検 means inspection.'],
          ['申請 berarti mengajukan permohonan.', '申請 means application.'],
          ['警告 berarti peringatan.', '警告 means warning.'],
        ],
        { skill: 'nuance' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 利用[りよう].', 'Choose the correct reading for 利用[りよう].'],
        '利用[りよう]',
        [
          ['りよう', 'りよう'],
          ['しよう', 'しよう'],
          ['りよ', 'りよ'],
          ['りゅう', 'りゅう'],
        ],
        0,
        [
          ['Benar! 利用 dibaca りよう.', 'Correct! 利用 is read りよう.'],
          ['しよう adalah 使用 (pemakaian alat/benda).', 'しよう is 使用 (use of an object/tool).'],
          ['用 memiliki vokal panjang よう.', '用 has a long vowel: よう.'],
          ['りゅう adalah 理由 (りゆう) atau 龍.', 'りゅう is not the reading of 利用.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V169',
    meaning: ['pemakaian; menggunakan (alat/benda/bahan)', 'use (of an object, device, or material)'],
    usage: [
      'Bentuk formal dari 使う untuk mengoperasikan alat, mesin, obat, ruangan, atau bahan (火気使用厳禁 = dilarang keras menyalakan api, 使用中 = sedang digunakan). Sangat sering muncul di panduan dan rambu.',
      'Formal counterpart of 使う for operating tools, devices, materials, or rooms (使用中 = in use / occupied, 使用方法 = instructions for use). Ubiquitous on signs and labels.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '使用[しよう]中[ちゅう]', translation: ['sedang digunakan / terisi', 'in use / occupied'] },
        { ja: '使用[しよう]方法[ほうほう]', translation: ['cara pemakaian (produk/alat)', 'directions for use'] },
      ],
      nuance: [
        {
          compareTerm: '利用[りよう]',
          compareReading: 'りよう',
          diff: [
            '使用[しよう] fokus pada pemakaian langsung benda/alat/bahan (エレベーターを使用, 材料を使用); 利用[りよう] fokus pada pemanfaatan layanan, fasilitas, atau kesempatan.',
            '使用[しよう] focuses on operating a physical object, device, or material; 利用[りよう] focuses on availing oneself of a service, facility, or opportunity.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '使', meaning: ['memakai', 'use'] },
        { character: '用', meaning: ['kegunaan', 'use; purpose'] },
      ],
    },
    examples: [
      {
        context: ['Di ruang rapat', 'At a meeting room'],
        ja: '第一[だいいち]会議室[かいぎしつ]はただいま使用[しよう]中[ちゅう]です。',
        translation: ['Ruang Rapat 1 saat ini sedang digunakan.', 'Meeting Room 1 is currently in use.'],
      },
      {
        context: ['Di pesawat', 'On an airplane'],
        ja: '離陸[りりく]と着陸[ちゃくりく]の間[あいだ]、電波[でんぱ]の出[で]る機器[きき]の使用[しよう]はご遠慮[えんりょ]ください。',
        translation: ['Selama lepas landas dan mendarat, mohon tidak menggunakan perangkat pemancar sinyal.', 'Please refrain from using radio-emitting devices during takeoff and landing.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 使用[しよう].', 'Choose the correct reading for 使用[しよう].'],
        '使用[しよう]',
        [
          ['しよう', 'しよう'],
          ['つかいよう', 'つかいよう'],
          ['しよ', 'しよ'],
          ['じよう', 'じよう'],
        ],
        0,
        [
          ['Benar! 使用 dibaca しよう.', 'Correct! 使用 is read しよう.'],
          ['Kata majemuk ini memakai bacaan on し・よう.', 'This compound uses on readings し・よう.'],
          ['用 memiliki vokal panjang よう.', '用 has a long vowel: よう.'],
          ['使 tidak bersuara (し).', '使 is unvoiced (し).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Label di belakang botol obat menjelaskan dosis dan cara pemakaiannya. Lengkapi kalimatnya.', 'The label on the medicine bottle explains the dosage and directions for use. Complete the sentence.'],
        '薬[くすり]を飲[の]む前[まえ]に、箱[はこ]に書[か]かれた（　）方法[ほうほう]をよく読[よ]んでください。',
        [
          ['使用[しよう]', '使用[しよう]'],
          ['駐車[ちゅうしゃ]', '駐車[ちゅうしゃ]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
          ['警戒[けいかい]', '警戒[けいかい]'],
        ],
        0,
        [
          ['Tepat! 使用方法 berarti petunjuk pemakaian produk/obat.', 'Right! 使用方法 means directions for use.'],
          ['駐車 berarti parkir.', '駐車 means parking.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
          ['警戒 berarti kewaspadaan.', '警戒 means vigilance.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V170',
    meaning: ['parkir; memarkir kendaraan', 'parking; to park'],
    usage: [
      'Khusus untuk memarkir kendaraan bermotor seperti mobil atau truk (駐車場 = tempat parkir, 駐車禁止 = dilarang parkir, 駐車する). Untuk sepeda biasanya dipakai 駐輪[ちゅうりん].',
      'Specifically for parking cars or motor vehicles (駐車場 = parking lot, 駐車禁止 = no parking). For bicycles, Japanese uses 駐輪[ちゅうりん].',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '駐車[ちゅうしゃ]禁止[きんし]', translation: ['dilarang parkir', 'no parking'] },
        { ja: '駐車[ちゅうしゃ]場[じょう]', translation: ['area / tempat parkir', 'parking lot'] },
      ],
      kanjiLinks: [
        { character: '駐', meaning: ['berhenti; menetap sementara', 'stop; station'] },
        { character: '車', meaning: ['mobil; kendaraan', 'car; vehicle'] },
      ],
    },
    examples: [
      {
        context: ['Di pusat perbelanjaan', 'At a shopping mall'],
        ja: '三千円[さんぜんえん]以上[いじょう]お買[か]い物[もの]をすると、二時間[にじかん]まで無料[むりょう]で駐車[ちゅうしゃ]できます。',
        translation: ['Jika berbelanja di atas tiga ribu yen, Anda bisa parkir gratis hingga dua jam.', 'If you spend 3,000 yen or more, you get up to two hours of free parking.'],
      },
      {
        context: ['Rambu jalan', 'Street sign'],
        ja: 'この通[とお]りは道幅[みちはば]が狭[せま]いので、路上[ろじょう]駐車[ちゅうしゃ]が禁止[きんし]されています。',
        translation: ['Karena jalan ini sempit, parkir di pinggir jalan dilarang.', 'This street is narrow, so street parking is prohibited.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 駐車[ちゅうしゃ].', 'Choose the correct reading for 駐車[ちゅうしゃ].'],
        '駐車[ちゅうしゃ]',
        [
          ['ちゅうしゃ', 'ちゅうしゃ'],
          ['ちゅしゃ', 'ちゅしゃ'],
          ['じゅうしゃ', 'じゅうしゃ'],
          ['ちゅうくるま', 'ちゅうくるま'],
        ],
        0,
        [
          ['Benar! 駐車 dibaca ちゅうしゃ (hati-hati homofon dengan 注射 = suntikan).', 'Correct! 駐車 is read ちゅうしゃ (homophone of 注射 = injection).'],
          ['駐 memiliki vokal panjang ちゅう.', '駐 has a long vowel: ちゅう.'],
          ['駐 tidak bersuara (ちゅう).', '駐 is unvoiced (ちゅう).'],
          ['車 memakai bacaan on しゃ di kata ini.', '車 uses the on reading しゃ here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mencari lahan parkir kosong di dekat rumah sakit. Lengkapi kalimatnya.', 'You look for an open spot to park near the hospital. Complete the sentence.'],
        '病院[びょういん]の正面[しょうめん]がいっぱいだったので、裏[うら]のコインパーキングに（　）しました。',
        [
          ['駐車[ちゅうしゃ]', '駐車[ちゅうしゃ]'],
          ['喫煙[きつえん]', '喫煙[きつえん]'],
          ['提出[ていしゅつ]', '提出[ていしゅつ]'],
          ['申請[しんせい]', '申請[しんせい]'],
        ],
        0,
        [
          ['Tepat! コインパーキングに駐車する berarti memarkir mobil di tempat parkir koin.', 'Right! コインパーキングに駐車する means parking at a metered lot.'],
          ['喫煙 berarti merokok.', '喫煙 means smoking.'],
          ['提出 berarti mengumpulkan dokumen.', '提出 means submitting documents.'],
          ['申請 berarti mengajukan permohonan.', '申請 means applying formally.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V171',
    meaning: ['merokok (formal/rambu)', 'smoking'],
    usage: [
      'Istilah resmi untuk tindakan merokok pada papan tanda, restoran, dan aturan publik (喫煙所 = area khusus merokok, 喫煙室 = ruang merokok, 喫煙席 = kursi merokok). Lawan katanya adalah 禁煙.',
      'Formal/signage term for smoking in public places, restaurants, and regulations (喫煙所 = smoking area, 喫煙室 = smoking room). Antonym of 禁煙 (non-smoking).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '喫煙[きつえん]所[じょ]', translation: ['area khusus merokok', 'designated smoking area'] },
        { ja: '路上[ろじょう]喫煙[きつえん]禁止[きんし]', translation: ['dilarang merokok di jalanan', 'no smoking on the street'] },
      ],
      kanjiLinks: [
        { character: '喫', meaning: ['menghisap; menikmati', 'inhale; partake'] },
        { character: '煙', meaning: ['asap', 'smoke'] },
      ],
    },
    examples: [
      {
        context: ['Di bandara', 'At the airport'],
        ja: 'ターミナル内[ない]での喫煙[きつえん]は、指定[してい]の喫煙室[きつえんしつ]のみでお願いしています。',
        translation: ['Merokok di dalam terminal hanya diperbolehkan di ruang merokok yang telah ditentukan.', 'Smoking inside the terminal is permitted only in designated smoking rooms.'],
      },
      {
        context: ['Aturan kota', 'City ordinance'],
        ja: 'このエリアは歩[ある]きながらの喫煙[きつえん]が禁止[きんし]されています。',
        translation: ['Di kawasan ini dilarang merokok sambil berjalan.', 'Smoking while walking is prohibited in this area.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 喫煙[きつえん].', 'Choose the correct reading for 喫煙[きつえん].'],
        '喫煙[きつえん]',
        [
          ['きつえん', 'きつえん'],
          ['きんえん', 'きんえん'],
          ['きっえん', 'きっえん'],
          ['きつけむり', 'きつけむり'],
        ],
        0,
        [
          ['Benar! 喫煙 dibaca きつえん.', 'Correct! 喫煙 is read きつえん.'],
          ['きんえん adalah 禁煙 (dilarang merokok), lawan katanya!', 'きんえん is 禁煙 (no smoking), the exact opposite!'],
          ['つ di sini dibaca penuh きつえん, bukan konsonan ganda.', 'つ is pronounced in full: きつえん.'],
          ['煙 memakai bacaan on えん di kata ini.', '煙 uses the on reading えん here.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di taman kota terdapat ruang tertutup khusus bagi perokok. Lengkapi kalimatnya.', 'The park has a designated booth for smokers. Complete the sentence.'],
        'たばこを吸[す]う方[かた]は、公園[こうえん]の隅[すみ]にある（　）所[じょ]をご利用[りよう]ください。',
        [
          ['喫煙[きつえん]', '喫煙[きつえん]'],
          ['駐車[ちゅうしゃ]', '駐車[ちゅうしゃ]'],
          ['立入禁止[たちいりきんし]', '立入禁止[たちいりきんし]'],
          ['点検[てんけん]', '点検[てんけん]'],
        ],
        0,
        [
          ['Tepat! 喫煙所 berarti area khusus merokok.', 'Right! 喫煙所 means a designated smoking area.'],
          ['駐車 berarti parkir.', '駐車 means parking.'],
          ['立入禁止 berarti dilarang masuk.', '立入禁止 means no entry.'],
          ['点検 berarti inspeksi.', '点検 means inspection.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V172',
    meaning: ['kursi / area bebas rokok', 'non-smoking seat; non-smoking section'],
    usage: [
      'Sangat berguna saat masuk restoran, kafe, atau memesan kamar/kursi di Jepang (禁煙席をお願いします = minta kursi bebas rokok ya). Lawan katanya 喫煙席.',
      'Super practical when entering a restaurant or café in Japan (禁煙席をお願いします = A non-smoking table, please). Antonym of 喫煙席.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '禁煙席[きんえんせき]をお願[ねが]いします', translation: ['minta kursi bebas rokok', 'non-smoking seating, please'] },
        { ja: '全席[ぜんせき]禁煙[きんえん]', translation: ['seluruh kursi bebas rokok', 'entirely non-smoking'] },
      ],
      kanjiLinks: [
        { character: '禁', meaning: ['larang', 'forbid'] },
        { character: '煙', meaning: ['asap', 'smoke'] },
        { character: '席', meaning: ['tempat duduk', 'seat'] },
      ],
    },
    examples: [
      {
        context: ['Masuk kafe', 'Entering a café'],
        ja: 'いらっしゃいませ。禁煙席[きんえんせき]と喫煙席[きつえんせき]、どちらがよろしいですか。',
        translation: ['Selamat datang. Anda ingin kursi bebas rokok atau area merokok?', 'Welcome. Would you prefer a non-smoking seat or a smoking seat?'],
      },
      {
        context: ['Memesan meja', 'Booking a table'],
        ja: '子[こ]ども連[づ]れなので、禁煙席[きんえんせき]を予約[よやく]しておきました。',
        translation: ['Karena membawa anak-anak, saya sudah memesan kursi di area bebas rokok.', 'Since we are bringing children, I reserved a table in the non-smoking section.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pelayan menanyakan pilihan tempat duduk dan Anda ingin area bebas asap rokok. Pilih jawaban yang tepat.', 'The host asks your seating preference and you want smoke-free seating. Choose the right phrase.'],
        '「（　）をお願[ねが]いします。」',
        [
          ['禁煙席[きんえんせき]', '禁煙席[きんえんせき]'],
          ['喫煙席[きつえんせき]', '喫煙席[きつえんせき]'],
          ['立入禁止[たちいりきんし]', '立入禁止[たちいりきんし]'],
          ['案内係[あんないがかり]', '案内係[あんないがかり]'],
        ],
        0,
        [
          ['Benar! 禁煙席 berarti kursi bebas rokok.', 'Correct! 禁煙席 means non-smoking seat.'],
          ['喫煙席 justru area yang memperbolehkan merokok.', '喫煙席 is the smoking section.'],
          ['立入禁止 berarti dilarang masuk.', '立入禁止 means no entry.'],
          ['案内係 berarti petugas informasi.', '案内係 means guide attendant.'],
        ],
        { skill: 'context' },
      ),
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 禁煙席[きんえんせき].', 'Choose the correct reading for 禁煙席[きんえんせき].'],
        '禁煙席[きんえんせき]',
        [
          ['きんえんせき', 'きんえんせき'],
          ['きつえんせき', 'きつえんせき'],
          ['きんけむせき', 'きんけむせき'],
          ['ぎんえんせき', 'ぎんえんせき'],
        ],
        0,
        [
          ['Benar! 禁煙席 dibaca きんえんせき.', 'Correct! 禁煙席 is read きんえんせき.'],
          ['きつえんせき adalah 喫煙席 (area merokok)!', 'きつえんせき is 喫煙席 (smoking section)!'],
          ['煙 memakai bacaan on えん di kata ini.', '煙 uses the on reading えん here.'],
          ['禁 tidak bersuara (きん).', '禁 is unvoiced (きん).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
    ],
  },
  {
    id: 'V173',
    meaning: ['dilarang masuk (papan rambu)', 'no entry; keep out; entry prohibited'],
    usage: [
      'Papan larangan standar di lokasi konstruksi, ruang staf, area berbahaya, atau kawasan cagar alam (関係者以外立入禁止 = selain pihak berkepentingan dilarang masuk).',
      'Standard four-character warning sign at construction sites, staff-only rooms, and hazard zones (関係者以外立入禁止 = Authorized Personnel Only).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '関係者[かんけいしゃ]以外[いがい]立入禁止[たちいりきんし]', translation: ['selain staf/pihak terkait dilarang masuk', 'authorized personnel only / no entry'] },
        { ja: '立入禁止[たちいりきんし]区域[くいき]', translation: ['zona terlarang dimasuki', 'off-limits / restricted zone'] },
      ],
      kanjiLinks: [
        { character: '立', meaning: ['berdiri; melangkah', 'stand; step'] },
        { character: '入', meaning: ['masuk', 'enter'] },
        { character: '禁', meaning: ['melarang', 'forbid'] },
        { character: '止', meaning: ['berhenti', 'stop'] },
      ],
    },
    examples: [
      {
        context: ['Lokasi proyek', 'Construction site'],
        ja: '工事[こうじ]現場[げんば]の周[まわ]りには、「危険[きけん]・立入禁止[たちいりきんし]」の看板[かんばん]が出ています。',
        translation: ['Di sekeliling lokasi proyek terpasang papan “Bahaya · Dilarang Masuk”.', 'Signs reading “Danger — Keep Out” are posted around the construction site.'],
      },
      {
        context: ['Di belakang toko', 'Staff-only door'],
        ja: 'このドアの先[さき]は従業員[じゅうぎょういん]専用[せんよう]のため、立入禁止[たちいりきんし]になっています。',
        translation: ['Di balik pintu ini khusus karyawan sehingga pengunjung dilarang masuk.', 'Beyond this door is staff-only, so entry is prohibited.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 立入禁止[たちいりきんし].', 'Choose the correct reading for 立入禁止[たちいりきんし].'],
        '立入禁止[たちいりきんし]',
        [
          ['たちいりきんし', 'たちいりきんし'],
          ['りつにゅうきんし', 'りつにゅうきんし'],
          ['たていりきんし', 'たていりきんし'],
          ['たちはいりきんし', 'たちはいりきんし'],
        ],
        0,
        [
          ['Benar! 立入 dibaca たちいり → たちいりきんし.', 'Correct! 立入 is read たちいり → たちいりきんし.'],
          ['立入 memakai bacaan kun たちいり, bukan bacaan on.', '立入 uses kun readings たちいり, not on readings.'],
          ['立 di sini dari 立つ → たち, bukan たて.', '立 comes from 立つ → たち, not たて.'],
          ['入 di sini dibaca いり, bukan はいり.', '入 is read いり here, not はいり.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Jembatan tua sedang rusak berat sehingga dipasang rambu larangan masuk. Lengkapi kalimatnya.', 'The old bridge is badly damaged, so a no-entry sign is put up. Complete the sentence.'],
        '橋[はし]が壊[こわ]れて危[あぶ]ないため、現在[げんざい]（　）区域[くいき]に指定[してい]されています。',
        [
          ['立入禁止[たちいりきんし]', '立入禁止[たちいりきんし]'],
          ['禁煙席[きんえんせき]', '禁煙席[きんえんせき]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['無償[むしょう]', '無償[むしょう]'],
        ],
        0,
        [
          ['Tepat! 立入禁止区域 berarti zona terlarang untuk dimasuki.', 'Right! 立入禁止区域 means an off-limits / restricted zone.'],
          ['禁煙席 berarti kursi bebas rokok.', '禁煙席 means non-smoking seat.'],
          ['有料 berarti berbayar.', '有料 means fee-based.'],
          ['無償 berarti tanpa bayaran.', '無償 means unpaid/free.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V174',
    meaning: ['pasti; tanpa gagal; wajib (jangan sampai lupa)', 'without fail; certainly; be sure to'],
    usage: [
      'Kata keterangan yang menyatakan kepastian mutlak (太陽は必ず東から昇る) atau keharusan yang tidak boleh terlewat (必ず確認してください = pastikan untuk selalu memeriksa).',
      'Adverb expressing certainty without exception (太陽は必ず東から昇る) or an essential requirement (必ず確認してください = be sure to check without fail).',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: '必[かなら]ず確認[かくにん]する', translation: ['selalu memastikan tanpa gagal', 'to be sure to check'] },
        { ja: '必[かなら]ず間[ま]に合[あ]う', translation: ['pasti sempat tepat waktu', 'will definitely make it on time'] },
      ],
      nuance: [
        {
          compareTerm: '絶対[ぜったい]（に）',
          compareReading: 'ぜったい（に）',
          diff: [
            '必[かなら]ず bernuansa objektif dan sopan (cocok untuk instruksi resmi: 必ずご持参ください); 絶対[ぜったい]（に） lebih emosional/tegas dan sangat kuat dalam larangan (絶対にしないでください = sekali-kali jangan!).',
            '必[かなら]ず is objective and polite (ideal for official instructions); 絶対[ぜったい]（に） carries strong personal conviction and is intense in prohibitions (絶対にしないで = never ever do it).',
          ],
        },
      ],
      kanjiLinks: [{ character: '必', meaning: ['pasti; tak gagal', 'certainly; inevitably'] }],
    },
    examples: [
      {
        context: ['Instruksi ujian', 'Exam instruction'],
        ja: '受験票[じゅけんひょう]と鉛筆[えんぴつ]を必[かなら]ず持[も]ってきてください。',
        translation: ['Pastikan untuk selalu membawa kartu peserta ujian dan pensil.', 'Be sure to bring your exam voucher and pencils without fail.'],
      },
      {
        context: ['Kebiasaan setiap hari', 'Daily routine'],
        ja: '外[そと]から帰[かえ]ったら、必[かなら]ず手洗[てあら]いとうがいをします。',
        translation: ['Setiap pulang dari luar, saya selalu mencuci tangan dan berkumur tanpa pernah lupa.', 'Whenever I come home from outside, I never fail to wash my hands and gargle.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 必[かなら]ず.', 'Choose the correct reading for 必[かなら]ず.'],
        '必[かなら]ず',
        [
          ['かならず', 'かならず'],
          ['ひつず', 'ひつず'],
          ['かならす', 'かならす'],
          ['からなず', 'からなず'],
        ],
        0,
        [
          ['Benar! 必ず dibaca かならず.', 'Correct! 必ず is read かならず.'],
          ['ひつ adalah bacaan on pada 必要.', 'ひつ is the on reading in 必要.'],
          ['Akhirannya bersuara ず (かならず).', 'The ending is voiced ず (かならず).'],
          ['Urutan suku katanya か・な・ら・ず.', 'The syllable order is か・な・ら・ず.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pengumuman kampus mengingatkan mahasiswa agar tidak lupa membawa kartu mahasiswa saat ujian. Lengkapi kalimatnya.', 'A university notice reminds students to be sure to bring their student ID to the exam. Complete the sentence.'],
        '試験[しけん]当日[とうじつ]は、学生証[がくせいしょう]を（　）お持[も]ちください。',
        [
          ['必[かなら]ず', '必[かなら]ず'],
          ['無償[むしょう]', '無償[むしょう]'],
          ['有料[ゆうりょう]', '有料[ゆうりょう]'],
          ['安全[あんぜん]', '安全[あんぜん]'],
        ],
        0,
        [
          ['Tepat! 必ずお持ちください adalah instruksi resmi yang sopan untuk “pastikan membawa”.', 'Right! 必ずお持ちください is the polite formal instruction for “please be sure to bring.”'],
          ['無償 berarti tanpa bayaran.', '無償 means unpaid.'],
          ['有料 berarti berbayar.', '有料 means paid.'],
          ['安全 berarti aman.', '安全 means safe.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V175',
    meaning: ['mutlak; sama sekali (jangan); pasti sekali', 'absolute; absolutely; never (with negative)'],
    usage: [
      'Menyatakan tekad, keyakinan penuh, atau larangan keras tanpa kompromi. Sangat sering dipakai bersama bentuk negatif untuk larangan tegas (絶対に開けないでください = sekali-kali jangan dibuka!) atau keyakinan pribadi (絶対合格したい!).',
      'Expresses unshakable conviction or an uncompromising prohibition. Very frequently pairs with negatives (絶対に開けないで = never open it!) or strong personal determination (絶対合格したい!).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '絶対[ぜったい]に忘[わす]れない', translation: ['sama sekali tidak akan melupakan', 'will never forget'] },
        { ja: '絶対[ぜったい]にダメ', translation: ['sama sekali tidak boleh', 'absolutely forbidden / no way'] },
      ],
      trap: {
        wrong: ['絶対[ぜったい]に必要[ひつよう]書類[しょるい]をお持[も]ちください (kurang tepat ke tamu/klien)', '絶対[ぜったい]に必要[ひつよう]書類[しょるい]をお持[も]ちください (too blunt for clients)'],
        right: ['必[かなら]ず必要[ひつよう]書類[しょるい]をお持[も]ちください', '必[かなら]ず必要[ひつよう]書類[しょるい]をお持[も]ちください'],
        note: [
          'Untuk instruksi sopan kepada tamu atau pelanggan, gunakan 必[かなら]ず; 絶対[ぜったい]（に） terasa terlalu keras/personal kecuali untuk larangan keselamatan ekstrem.',
          'For polite instructions to guests or clients, use 必[かなら]ず; 絶対[ぜったい]（に） sounds overly blunt/emotional unless stressing a strict safety ban.',
        ],
      },
      kanjiLinks: [
        { character: '絶', meaning: ['putus; mutlak', 'sever; utter'] },
        { character: '対', meaning: ['lawan; banding', 'opposite; versus'] },
      ],
    },
    examples: [
      {
        context: ['Keamanan sandi', 'Password security'],
        ja: '暗証[あんしょう]番号[ばんごう]は他人[たにん]に絶対[ぜったい]教[おし]えないでください。',
        translation: ['Jangan sekali-kali memberitahukan nomor PIN Anda kepada orang lain.', 'Never, under any circumstances, tell your PIN number to anyone else.'],
      },
      {
        context: ['Tekad kuat', 'Strong determination'],
        ja: '次[つぎ]のJLPTには絶対[ぜったい]に合格[ごうかく]してみせます。',
        translation: ['Saya bertekad pasti akan lulus ujian JLPT berikutnya.', 'I am determined to definitely pass the next JLPT.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 絶対[ぜったい].', 'Choose the correct reading for 絶対[ぜったい].'],
        '絶対[ぜったい]',
        [
          ['ぜったい', 'ぜったい'],
          ['せったい', 'せったい'],
          ['ぜつたい', 'ぜつたい'],
          ['ぜっだい', 'ぜっだい'],
        ],
        0,
        [
          ['Benar! 絶対 dibaca ぜったい.', 'Correct! 絶対 is read ぜったい.'],
          ['せったい adalah 接待 (menjamu tamu bisnis)! Jangan tertukar.', 'せったい is 接待 (entertaining business clients)!'],
          ['ぜつ + たい mengalami asimilasi menjadi ぜったい.', 'ぜつ + たい contracts to ぜったい.'],
          ['対 tidak bersuara (たい).', '対 is unvoiced (たい).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda mengingatkan adik dengan sangat tegas agar sekali-kali tidak masuk ke sungai yang arusnya deras. Lengkapi kalimatnya.', 'You sternly warn your younger sibling never to enter the fast-flowing river. Complete the sentence.'],
        '流[なが]れが速[はや]くて危[あぶ]ないから、この川[かわ]には（　）入[はい]らないでね。',
        [
          ['絶対[ぜったい]に', '絶対[ぜったい]に'],
          ['無償[むしょう]に', '無償[むしょう]に'],
          ['有料[ゆうりょう]に', '有料[ゆうりょう]に'],
          ['義務[ぎむ]に', '義務[ぎむ]に'],
        ],
        0,
        [
          ['Tepat! 絶対に入らないで berarti jangan sekali-kali masuk.', 'Right! 絶対に入らないで means never ever go in.'],
          ['無償に tidak tepat di sini.', '無償に does not fit here.'],
          ['有料に tidak tepat di sini.', '有料に does not fit here.'],
          ['義務に tidak tepat di sini.', '義務に does not fit here.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
