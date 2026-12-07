// JLPT N4 Unit 18 — Keluarga, pengasuhan, pendidikan, tempat kerja & kausatif (Family, Upbringing, Education & Workplace)
// Single-source bilingual authored module (35 items: V596–V630).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V596',
    meaning: ['ibu (netral / objektif)', 'mother (neutral / objective)'],
    usage: [
      'Menyebut seorang ibu secara objektif dalam narasi, berita, atau dokumen (tidak terikat hubungan pembicara seperti 母 atau お母さん).',
      'Refers objectively to a mother in narration, news, or formal writing, without the in-group/out-group distinction of 母 or お母さん.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '母親[ははおや]が子供[こども]を迎[むか]えに行[い]く', translation: ['seorang ibu pergi menjemput anaknya', 'a mother goes to pick up her child'] },
        { ja: '母親[ははおや]の立場[たちば]から意見[いけん]を述[の]べる', translation: ['menyampaikan pendapat dari sudut pandang seorang ibu', 'to share an opinion from a mother’s perspective'] },
      ],
      nuance: [
        {
          compareTerm: '母',
          diff: [
            '母 dipakai saat menyebut ibu sendiri kepada orang lain; お母さん dipakai saat memanggil ibu sendiri atau menyebut ibu orang lain; 母親 bersifat objektif/umum.',
            '母 refers to one’s own mother to outsiders; お母さん addresses one’s own mother or refers to someone else’s; 母親 is objective and general.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '母', meaning: ['ibu', 'mother'] },
        { character: '親', meaning: ['orang tua', 'parent'] },
      ],
    },
    examples: [
      {
        context: ['Di sekolah dasar', 'At elementary school'],
        ja: '放課後[ほうかご]、母親[ははおや]が迎[むか]えに来[く]るまで子供[こども]は図書室[としょしつ]で本[ほん]を読[よ]んでいました。',
        translation: ['Sepulang sekolah, anak itu membaca buku di perpustakaan sampai ibunya datang menjemput.', 'After school, the child read in the library until their mother came to pick them up.'],
      },
      {
        context: ['Wawancara majalah', 'Magazine interview'],
        ja: '仕事[しごと]と育児[いくじ]を両立[りょうりつ]する母親[ははおや]の声[こえ]が記事[きじ]にまとめられています。',
        translation: ['Suara para ibu yang menyeimbangkan pekerjaan dan pengasuhan anak dirangkum dalam artikel itu.', 'Voices of mothers balancing work and parenting are compiled in the article.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 母親[ははおや].', 'Choose the correct reading for 母親[ははおや].'],
        '母親[ははおや]',
        [
          ['ははおや', 'ははおや'],
          ['ぼしん', 'ぼしん'],
          ['ちちおや', 'ちちおや'],
          ['おかあさん', 'おかあさん'],
        ],
        0,
        [
          ['Benar! 母親 dibaca ははおや.', 'Correct! 母親 is read ははおや.'],
          ['母親 memakai bacaan kun-yomi ははおや, bukan ぼしん.', '母親 uses the kun-yomi reading ははおや, not ぼしん.'],
          ['ちちおや adalah 父親 (ayah).', 'ちちおや is 父親 (father).'],
          ['おかあさん ditulis お母さん.', 'おかあさん is written お母さん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam artikel berita tentang pendidikan anak, reporter menyebut seorang ibu secara netral. Pilih kata yang paling tepat.', 'In a news article on child education, the reporter refers to a mother objectively. Choose the best word.'],
        'アンケートでは、小学生[しょうがくせい]を持[も]つ（　）の多[おお]くが通学路[つうがくろ]の安全[あんぜん]を心配[しんぱい]していました。',
        [
          ['母親[ははおや]', '母親[ははおや]'],
          ['児童[じどう]', '児童[じどう]'],
          ['部下[ぶか]', '部下[ぶか]'],
          ['当番[とうばん]', '当番[とうばん]'],
        ],
        0,
        [
          ['Benar! 母親 cocok untuk menyebut ibu secara objektif dalam survei dan berita.', 'Correct! 母親 fits an objective reference to mothers in surveys and news.'],
          ['児童 berarti anak usia SD.', '児童 means elementary-school child.'],
          ['部下 berarti bawahan di kantor.', '部下 means subordinate at work.'],
          ['当番 berarti petugas piket.', '当番 means person on duty.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V597',
    meaning: ['ayah (netral / objektif)', 'father (neutral / objective)'],
    usage: [
      'Menyebut seorang ayah secara objektif dalam tulisan, laporan, atau pembicaraan umum tanpa membedakan sudut pandang dalam/luar keluarga.',
      'Refers objectively to a father in writing, reports, or general discussion without the in-group/out-group contrast of 父 and お父さん.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '父親[ちちおや]として子供[こども]と過[す]ごす時間[じかん]を作[つく]る', translation: ['meluangkan waktu bersama anak sebagai seorang ayah', 'to make time to spend with one’s child as a father'] },
        { ja: '父親[ちちおや]の背中[せなか]を見[み]て育[そだ]つ', translation: ['tumbuh dengan melihat teladan ayahnya', 'to grow up watching one’s father’s example'] },
      ],
      nuance: [
        {
          compareTerm: '父',
          diff: [
            '父 dipakai untuk ayah sendiri kepada orang luar, お父さん untuk menyapa ayah atau menyebut ayah orang lain, sedangkan 父親 bersifat objektif.',
            '父 refers to one’s own father to outsiders, お父さん addresses one’s father or refers to someone else’s, while 父親 is objective.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '父', meaning: ['ayah', 'father'] },
        { character: '親', meaning: ['orang tua', 'parent'] },
      ],
    },
    examples: [
      {
        context: ['Acara sekolah', 'School event'],
        ja: '最近[さいきん]は平日[へいじつ]の授業[じゅぎょう]参観[さんかん]に参加[さんか]する父親[ちちおや]も増[ふ]えています。',
        translation: ['Belakangan ini semakin banyak ayah yang ikut kunjungan kelas pada hari kerja.', 'Recently more fathers have been attending weekday open-class days too.'],
      },
      {
        context: ['Percakapan keluarga', 'Family talk'],
        ja: '彼[かれ]は二[ふた]り目[め]の子[こ]が生[う]まれてから、父親[ちちおや]らしい落[お]ち着[つ]きが出[で]てきました。',
        translation: ['Sejak anak keduanya lahir, ia tampak makin tenang layaknya seorang ayah.', 'Since his second child was born, he has developed a calm, fatherly poise.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 父親[ちちおや].', 'Choose the correct reading for 父親[ちちおや].'],
        '父親[ちちおや]',
        [
          ['ちちおや', 'ちちおや'],
          ['ははおや', 'ははおや'],
          ['ふしん', 'ふしん'],
          ['おやじ', 'おやじ'],
        ],
        0,
        [
          ['Benar! 父親 dibaca ちちおや.', 'Correct! 父親 is read ちちおや.'],
          ['ははおや adalah 母親 (ibu).', 'ははおや is 母親 (mother).'],
          ['父親 memakai bacaan kun-yomi ちちおや.', '父親 uses the kun-yomi reading ちちおや.'],
          ['おやじ adalah sebutan informal/kasar untuk ayah.', 'おやじ is a rough informal word for father.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang pria mengambil cuti pengasuhan anak setelah bayinya lahir. Pilih kata yang tepat untuk melengkapi kalimat.', 'A man takes parental leave after his baby is born. Choose the right word to complete the sentence.'],
        '育児[いくじ]休暇[きゅうか]を取[と]る（　）が年々[ねんねん]増[ふ]えているそうです。',
        [
          ['父親[ちちおや]', '父親[ちちおや]'],
          ['教え子[おしえご]', '教え子[おしえご]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['上司[じょうし]', '上司[じょうし]'],
        ],
        0,
        [
          ['Benar! 育児休暇を取る父親 berarti para ayah yang mengambil cuti pengasuhan.', 'Correct! 育児休暇を取る父親 means fathers who take parental leave.'],
          ['教え子 berarti mantan murid.', '教え子 means former student.'],
          ['赤ちゃん berarti bayi.', '赤ちゃん means baby.'],
          ['上司 berarti atasan.', '上司 means supervisor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V598',
    meaning: ['orang tua / wali (resmi)', 'parent or guardian'],
    usage: [
      'Istilah resmi di sekolah, rumah sakit, atau formulir untuk menyebut orang tua maupun wali sah yang bertanggung jawab atas anak di bawah umur.',
      'Formal term used at schools, clinics, and on forms for a parent or legal guardian responsible for a minor.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '保護者[ほごしゃ]の同意[どうい]を得[え]る', translation: ['memperoleh persetujuan orang tua/wali', 'to obtain a parent or guardian’s consent'] },
        { ja: '保護者[ほごしゃ]説明会[せつめいかい]に出席[しゅっせき]する', translation: ['menghadiri rapat penjelasan untuk orang tua/wali', 'to attend a parent-guardian briefing'] },
      ],
      kanjiLinks: [
        { character: '保', meaning: ['menjaga', 'protect'] },
        { character: '護', meaning: ['melindungi', 'guard'] },
        { character: '者', meaning: ['orang', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Surat edaran sekolah', 'School notice'],
        ja: '修学[しゅうがく]旅行[りょこう]の申込書[もうしこみしょ]には、保護者[ほごしゃ]の署名[しょめい]が必要[ひつよう]です。',
        translation: ['Formulir pendaftaran karyawisata sekolah memerlukan tanda tangan orang tua atau wali.', 'The school trip application form requires a parent or guardian’s signature.'],
      },
      {
        context: ['Pendaftaran klub', 'Club registration'],
        ja: '欠席[けっせき]や遅刻[ちこく]の連絡[れんらく]は、必[かなら]ず保護者[ほごしゃ]の方[かた]から直接[ちょくせつ]お願[ねが]いします。',
        translation: ['Mohon pemberitahuan absen atau keterlambatan selalu disampaikan langsung oleh orang tua atau wali.', 'Please have a parent or guardian report any absences or tardiness directly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 保護者[ほごしゃ].', 'Choose the correct reading for 保護者[ほごしゃ].'],
        '保護者[ほごしゃ]',
        [
          ['ほごしゃ', 'ほごしゃ'],
          ['ほこしゃ', 'ほこしゃ'],
          ['ぼごしゃ', 'ぼごしゃ'],
          ['ほごじゃ', 'ほごじゃ'],
        ],
        0,
        [
          ['Benar! 保護者 dibaca ほごしゃ.', 'Correct! 保護者 is read ほごしゃ.'],
          ['護 dibaca bersuara ご, bukan こ.', '護 is voiced ご, not こ.'],
          ['保 dibaca tanpa dakuten ほ.', '保 is unvoiced ほ.'],
          ['者 pada akhiran ini dibaca しゃ.', '者 here is read しゃ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di gerbang taman hiburan tertulis aturan bahwa anak kecil harus didampingi orang tua atau wali. Lengkapi kalimatnya.', 'A theme park sign states that young children must be accompanied by a parent or guardian. Complete the sentence.'],
        '小学生[しょうがくせい]未満[みまん]のお子様[こさま]は、（　）と一緒[いっしょ]に入場[にゅうじょう]してください。',
        [
          ['保護者[ほごしゃ]', '保護者[ほごしゃ]'],
          ['監督[かんとく]', '監督[かんとく]'],
          ['部下[ぶか]', '部下[ぶか]'],
          ['本人[ほんにん]', '本人[ほんにん]'],
        ],
        0,
        [
          ['Benar! 保護者 adalah istilah resmi untuk orang tua atau wali pendamping anak.', 'Correct! 保護者 is the standard official term for an accompanying parent or guardian.'],
          ['監督 berarti pengawas atau pelatih.', '監督 means supervisor or director/coach.'],
          ['部下 berarti bawahan.', '部下 means subordinate.'],
          ['本人 berarti orang yang bersangkutan sendiri.', '本人 means the person themselves.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V599',
    meaning: ['anak usia sekolah dasar; anak-anak (formal)', 'elementary-school child; child (formal)'],
    usage: [
      'Menyebut anak usia SD (sekitar 6–12 tahun) dalam konteks pendidikan, peraturan sekolah, atau kebijakan publik.',
      'Refers to elementary-school-aged children in educational, school-rule, or public-policy contexts.',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '児童[じどう]の登下校[とうげこう]を見守[みまも]る', translation: ['mengawasi perjalanan pergi-pulang anak SD', 'to watch over schoolchildren commuting to and from school'] },
        { ja: '児童[じどう]館[かん]で工作[こうさく]をする', translation: ['membuat kerajinan di balai anak', 'to do crafts at a children’s center'] },
      ],
      nuance: [
        {
          compareTerm: '生徒',
          diff: [
            'Di sistem sekolah Jepang, 児童 dipakai untuk murid SD, 生徒 untuk murid SMP/SMA, dan 学生 untuk mahasiswa.',
            'In Japanese schools, 児童 refers to elementary pupils, 生徒 to middle/high school students, and 学生 to university students.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '児', meaning: ['anak kecil', 'child'] },
        { character: '童', meaning: ['kanak-kanak', 'juvenile'] },
      ],
    },
    examples: [
      {
        context: ['Kegiatan relawan', 'Volunteer activity'],
        ja: '毎朝[まいあさ]、地域[ちいき]の人[ひと]たちが交差点[こうさてん]に立[た]って児童[じどう]の安全[あんぜん]を守[まも]っています。',
        translation: ['Setiap pagi warga setempat berdiri di persimpangan untuk menjaga keselamatan anak-anak SD.', 'Every morning local residents stand at the intersection to keep schoolchildren safe.'],
      },
      {
        context: ['Pengumuman perpustakaan', 'Library notice'],
        ja: '二階[にかい]の児童[じどう]コーナーには、絵本[えほん]や伝記[でんき]がたくさん並[なら]んでいます。',
        translation: ['Di pojok anak lantai dua, berjejer banyak buku bergambar dan biografi.', 'In the children’s section on the second floor, many picture books and biographies are lined up.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 児童[じどう].', 'Choose the correct reading for 児童[じどう].'],
        '児童[じどう]',
        [
          ['じどう', 'じどう'],
          ['しどう', 'しどう'],
          ['じとう', 'じとう'],
          ['ちどう', 'ちどう'],
        ],
        0,
        [
          ['Benar! 児童 dibaca じどう.', 'Correct! 児童 is read じどう.'],
          ['しどう adalah 指導 (bimbingan).', 'しどう is 指導 (guidance).'],
          ['童 dibaca bersuara どう, bukan とう.', '童 is voiced どう, not とう.'],
          ['児 dibaca じ, bukan ち.', '児 is read じ, not ち.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Pengumuman balai kota membahas kelas renang khusus untuk murid SD. Pilih istilah yang tepat.', 'A city hall notice announces a swimming class for elementary school pupils. Choose the right term.'],
        '夏休[なつやす]みに市内[しない]の小学校[しょうがっこう]の（　）を対象[たいしょう]にした水泳[すいえい]教室[きょうしつ]が開[ひら]かれます。',
        [
          ['児童[じどう]', '児童[じどう]'],
          ['上司[じょうし]', '上司[じょうし]'],
          ['保護者[ほごしゃ]', '保護者[ほごしゃ]'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Benar! Murid sekolah dasar disebut 児童.', 'Correct! Elementary school pupils are referred to as 児童.'],
          ['上司 berarti atasan.', '上司 means supervisor.'],
          ['保護者 berarti orang tua atau wali.', '保護者 means parent or guardian.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V600',
    meaning: ['bayi', 'baby; infant'],
    usage: [
      'Kata sehari-hari yang lembut dan ramah untuk menyebut bayi. Cocok baik dalam percakapan biasa maupun pengumuman umum (mis. ruang menyusui).',
      'Warm, everyday word for a baby, used naturally in both casual speech and public notices (e.g., nursing rooms).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '赤[あか]ちゃんを抱[だ]っこする', translation: ['menggendong bayi', 'to hold a baby in one’s arms'] },
        { ja: '赤[あか]ちゃんがすやすや眠[ねむ]る', translation: ['bayi tidur pulas', 'a baby sleeps peacefully'] },
      ],
      kanjiLinks: [
        { character: '赤', meaning: ['merah', 'red'] },
      ],
    },
    examples: [
      {
        context: ['Di dalam kereta', 'On the train'],
        ja: '優先[ゆうせん]席[せき]の近[ちか]くで、赤[あか]ちゃんを抱[だ]いたお母[かあ]さんに席[せき]を譲[ゆず]りました。',
        translation: ['Di dekat kursi prioritas, saya memberikan tempat duduk kepada seorang ibu yang menggendong bayi.', 'Near the priority seats, I gave up my seat to a mother holding a baby.'],
      },
      {
        context: ['Kabar gembira', 'Good news'],
        ja: '姉[あね]の家[いえ]に元気[げんき]な赤[あか]ちゃんが生[う]まれたので、お祝[いわ]いを買[か]いに行[い]きました。',
        translation: ['Karena di rumah kakak perempuan lahir bayi yang sehat, saya pergi membeli kado selamat.', 'A healthy baby was born to my older sister’s family, so I went to buy a celebratory gift.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 赤[あか]ちゃん.', 'Choose the correct meaning of 赤[あか]ちゃん.'],
        '赤[あか]ちゃん',
        [
          ['bayi', 'baby'],
          ['remaja', 'teenager'],
          ['orang tua', 'parent'],
          ['pengasuh', 'babysitter'],
        ],
        0,
        [
          ['Benar! 赤ちゃん berarti bayi.', 'Correct! 赤ちゃん means baby.'],
          ['Remaja bukan arti 赤ちゃん.', 'Teenager is not the meaning of 赤ちゃん.'],
          ['Orang tua adalah 親 atau 保護者.', 'Parent is 親 or 保護者.'],
          ['Pengasuh bukan arti 赤ちゃん.', 'Babysitter is not the meaning of 赤ちゃん.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Di pusat perbelanjaan ada ruangan khusus untuk mengganti popok dan menyusui. Lengkapi kalimatnya.', 'At the shopping mall there is a room for changing diapers and nursing. Complete the sentence.'],
        '三階[さんがい]には、（　）のおむつを替[か]えられる専用[せんよう]の部屋[へや]があります。',
        [
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['教え子[おしえご]', '教え子[おしえご]'],
          ['当番[とうばん]', '当番[とうばん]'],
          ['任務[にんむ]', '任務[にんむ]'],
        ],
        0,
        [
          ['Benar! おむつを替える (mengganti popok) berkaitan dengan 赤ちゃん.', 'Correct! Changing diapers (おむつを替える) relates to 赤ちゃん.'],
          ['教え子 berarti mantan murid.', '教え子 means former student.'],
          ['当番 berarti petugas piket.', '当番 means person on duty.'],
          ['任務 berarti tugas resmi.', '任務 means mission or duty.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V601',
    meaning: ['anak laki-laki (sendiri)', 'son (one’s own)'],
    usage: [
      'Menyebut putra sendiri ketika berbicara dengan orang luar. Untuk menyebut putra lawan bicara atau orang lain, tambahkan さん (息子さん).',
      'Refers to one’s own son when speaking to others. Add さん (息子さん) when referring to someone else’s son.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '息子[むすこ]が大学[だいがく]に合格[ごうかく]する', translation: ['anak laki-laki saya lulus masuk universitas', 'my son passes the university entrance exam'] },
        { ja: '息子[むすこ]に弁当[べんとう]を作[つく]って持[も]たせる', translation: ['membuatkan bekal untuk dibawa anak laki-laki', 'to make a boxed lunch for one’s son to take'] },
      ],
      trap: {
        wrong: ['田中さんの息子は元気ですか。', '田中さんの息子は元気ですか。'],
        right: ['田中さんの息子さんは元気ですか。', '田中さんの息子さんは元気ですか。'],
        note: [
          'Jangan memakai 息子 tanpa さん untuk menyebut anak laki-laki orang lain; selalu tambahkan さん (息子さん).',
          'Do not use bare 息子 for someone else’s son; add さん (息子さん) to be polite.',
        ],
      },
      kanjiLinks: [
        { character: '息', meaning: ['napas; keturunan', 'breath; son'] },
        { character: '子', meaning: ['anak', 'child'] },
      ],
    },
    examples: [
      {
        context: ['Obrolan tetangga', 'Chatting with a neighbor'],
        ja: 'うちの下[した]の息子[むすこ]は、今年[ことし]からサッカー部[ぶ]に入[はい]りました。',
        translation: ['Anak laki-laki bungsu saya mulai tahun ini masuk klub sepak bola.', 'My younger son joined the soccer club this year.'],
      },
      {
        context: ['Menanyakan kabar', 'Asking after family'],
        ja: 'そちらの息子[むすこ]さんは、もう一人暮[ひとりぐ]らしに慣[な]れましたか。',
        translation: ['Apakah putra Anda sudah terbiasa tinggal sendiri?', 'Has your son gotten used to living on his own yet?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 息子[むすこ].', 'Choose the correct reading for 息子[むすこ].'],
        '息子[むすこ]',
        [
          ['むすこ', 'むすこ'],
          ['そくし', 'そくし'],
          ['むすめ', 'むすめ'],
          ['いきこ', 'いきこ'],
        ],
        0,
        [
          ['Benar! 息子 memakai bacaan khusus むすこ.', 'Correct! 息子 uses the special reading むすこ.'],
          ['息子 tidak dibaca そくし dalam bahasa sehari-hari.', '息子 is not read そくし in everyday speech.'],
          ['むすめ adalah 娘 (anak perempuan).', 'むすめ is 娘 (daughter).'],
          ['息 memang dibaca いき, tetapi 息子 dibaca むすこ.', '息 can be read いき, but 息子 is read むすこ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda berbicara dengan rekan kerja dan ingin menanyakan kabar putra rekan Anda dengan sopan. Pilih bentuk yang tepat.', 'You want to politely ask a coworker how their son is doing. Choose the right form.'],
        '佐藤[さとう]さんの（　）は、今年[ことし]高校[こうこう]を卒業[そつぎょう]されるそうですね。',
        [
          ['息子[むすこ]さん', '息子[むすこ]さん'],
          ['息子[むすこ]', '息子[むすこ]'],
          ['娘[むすめ]', '娘[むすめ]'],
          ['部下[ぶか]', '部下[ぶか]'],
        ],
        0,
        [
          ['Benar! Untuk putra orang lain gunakan 息子さん.', 'Correct! Use 息子さん for someone else’s son.'],
          ['息子 tanpa さん hanya untuk anak laki-laki sendiri.', 'Bare 息子 is used for one’s own son.'],
          ['娘 tanpa さん untuk anak perempuan sendiri.', 'Bare 娘 is for one’s own daughter.'],
          ['部下 berarti bawahan di kantor.', '部下 means subordinate at work.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V602',
    meaning: ['anak perempuan (sendiri)', 'daughter (one’s own)'],
    usage: [
      'Menyebut putri sendiri saat berbicara kepada orang lain. Untuk putri orang lain, gunakan 娘さん atau yang lebih hormat お嬢さん.',
      'Refers to one’s own daughter when speaking to others. For someone else’s daughter, use 娘さん or the more polite お嬢さん.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '娘[むすめ]のピアノの発表会[はっぴょうかい]に行[い]く', translation: ['pergi ke resital piano anak perempuan saya', 'to go to my daughter’s piano recital'] },
        { ja: '娘[むすめ]と一緒[いっしょ]にクッキーを焼[や]く', translation: ['memanggang kue kering bersama anak perempuan', 'to bake cookies with my daughter'] },
      ],
      trap: {
        wrong: ['先生の娘は大学生ですか。', '先生の娘は大学生ですか。'],
        right: ['先生の娘さんは大学生ですか。', '先生の娘さんは大学生ですか。'],
        note: [
          'Saat menyebut putri orang lain, tambahkan さん (娘さん) atau pakai お嬢さん agar tetap sopan.',
          'When referring to someone else’s daughter, add さん (娘さん) or use お嬢さん to stay polite.',
        ],
      },
      kanjiLinks: [
        { character: '娘', meaning: ['anak perempuan; gadis', 'daughter; girl'] },
      ],
    },
    examples: [
      {
        context: ['Hobi anak', 'Child’s hobby'],
        ja: 'うちの娘[むすめ]は料理[りょうり]が好[す]きで、週末[しゅうまつ]によくカレーを作[つく]ってくれます。',
        translation: ['Anak perempuan saya suka memasak dan sering membuatkan kari di akhir pekan.', 'My daughter loves cooking and often makes curry for us on weekends.'],
      },
      {
        context: ['Keluarga', 'Family'],
        ja: '来月[らいげつ]、海外[かいがい]に留学[りゅうがく]している娘[むすめ]が一時[いちじ]帰国[きこく]します。',
        translation: ['Bulan depan anak perempuan saya yang kuliah di luar negeri akan pulang sementara.', 'Next month my daughter who is studying abroad will return home temporarily.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 娘[むすめ].', 'Choose the correct reading for 娘[むすめ].'],
        '娘[むすめ]',
        [
          ['むすめ', 'むすめ'],
          ['むすこ', 'むすこ'],
          ['おんな', 'おんな'],
          ['はは', 'はは'],
        ],
        0,
        [
          ['Benar! 娘 dibaca むすめ.', 'Correct! 娘 is read むすめ.'],
          ['むすこ adalah 息子 (anak laki-laki).', 'むすこ is 息子 (son).'],
          ['おんな adalah 女.', 'おんな is 女.'],
          ['はは adalah 母.', 'はは is 母.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang ibu bercerita tentang anak perempuannya sendiri yang baru masuk SD. Pilih kata yang tepat.', 'A mother tells a friend about her own daughter starting elementary school. Choose the right word.'],
        'この春[はる]、うちの（　）が小学校[しょうがっこう]に入学[にゅうがく]しました。',
        [
          ['娘[むすめ]', '娘[むすめ]'],
          ['母親[ははおや]', '母親[ははおや]'],
          ['教え子[おしえご]', '教え子[おしえご]'],
          ['保護者[ほごしゃ]', '保護者[ほごしゃ]'],
        ],
        0,
        [
          ['Benar! うちの娘 berarti anak perempuan saya sendiri.', 'Correct! うちの娘 means my own daughter.'],
          ['母親 berarti ibu.', '母親 means mother.'],
          ['教え子 berarti mantan murid.', '教え子 means former student.'],
          ['保護者 berarti orang tua/wali.', '保護者 means parent or guardian.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V603',
    meaning: ['membesarkan; merawat hingga tumbuh; membina', 'to raise; to bring up; to cultivate; to train'],
    usage: [
      'Verba transitif (〜を育てる): merawat dan membesarkan anak, hewan, atau tanaman, serta membina bakat/pegawai baru.',
      'Transitive verb (〜を育てる): to raise children, pets, or plants, as well as to nurture talent or train junior staff.',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      pair: { term: '育つ', reading: 'そだつ', role: 'intransitive', itemId: 'V604' },
      collocations: [
        { ja: '庭[にわ]で野菜[やさい]を育[そだ]てる', translation: ['menanam dan merawat sayuran di kebun', 'to grow vegetables in the garden'] },
        { ja: '若[わか]い人材[じんざい]を育[そだ]てる', translation: ['membina tenaga kerja muda', 'to train and develop young talent'] },
      ],
      kanjiLinks: [
        { character: '育', meaning: ['membesarkan; mendidik', 'bring up; grow'] },
      ],
    },
    examples: [
      {
        context: ['Berkebun di balkon', 'Balcony gardening'],
        ja: 'ベランダの鉢[はち]でミニトマトを育[そだ]てるのが毎朝[まいあさ]の楽[たの]しみです。',
        translation: ['Merawat tomat ceri di pot balkon menjadi kesenangan saya setiap pagi.', 'Growing cherry tomatoes in pots on the balcony is my morning joy.'],
      },
      {
        context: ['Di tempat kerja', 'At the workplace'],
        ja: '後輩[こうはい]を育[そだ]てるには、すぐに答[こた]えを教[おし]えず考[かんが]えさせることも大切[たいせつ]です。',
        translation: ['Untuk membina junior, penting juga membiarkan mereka berpikir tanpa langsung memberi jawaban.', 'To develop junior staff, it is also important to let them think rather than giving the answer right away.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih pasangan intransitif dari 育[そだ]てる.', 'Choose the intransitive counterpart of 育[そだ]てる.'],
        '育[そだ]てる',
        [
          ['育[そだ]つ', '育[そだ]つ'],
          ['学[まな]ぶ', '学[まな]ぶ'],
          ['任[まか]せる', '任[まか]せる'],
          ['さぼる', 'さぼる'],
        ],
        0,
        [
          ['Benar! 育つ (tumbuh) adalah pasangan intransitif dari 育てる (membesarkan).', 'Correct! 育つ (to grow) is the intransitive counterpart of 育てる (to raise).'],
          ['学ぶ berarti belajar.', '学ぶ means to learn.'],
          ['任せる berarti memercayakan.', '任せる means to entrust.'],
          ['さぼる berarti membolos.', 'さぼる means to skip or slack off.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Pasangan ini berencana membesarkan anak-anak mereka di lingkungan yang dekat dengan alam. Lengkapi kalimatnya.', 'The couple plans to raise their children close to nature. Complete the sentence.'],
        '自然[しぜん]が豊[ゆた]かな田舎[いなか]で子供[こども]を（　）たいと思[おも]っています。',
        [
          ['育[そだ]て', '育[そだ]て'],
          ['育[そだ]ち', '育[そだ]ち'],
          ['任[まか]せ', '任[まか]せ'],
          ['学[まな]び', '学[まな]び'],
        ],
        0,
        [
          ['Benar! Objek 子供を memerlukan bentuk transitif 育て(たい).', 'Correct! The を-marked object 子供を requires transitive 育て(たい).'],
          ['育つ adalah bentuk intransitif (anak yang tumbuh).', '育つ is intransitive (the child grows).'],
          ['任せる berarti memercayakan.', '任せる means to entrust.'],
          ['学ぶ berarti mempelajari.', '学ぶ means to learn.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V604',
    meaning: ['tumbuh; berkembang; dibesarkan', 'to grow up; to be raised; to thrive'],
    usage: [
      'Verba intransitif (〜が育つ): menyatakan anak, tanaman, atau kemampuan tumbuh dan berkembang (sering diikuti tempat asal: 海の近くで育つ).',
      'Intransitive verb (〜が育つ): expresses that a child, plant, or skill grows and develops (often with birthplace/upbringing: 海の近くで育つ).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      pair: { term: '育てる', reading: 'そだてる', role: 'transitive', itemId: 'V603' },
      collocations: [
        { ja: '雪国[ゆきぐに]で生[う]まれ育[そだ]つ', translation: ['lahir dan besar di daerah bersalju', 'to be born and raised in snow country'] },
        { ja: '花[はな]がぐんぐん育[そだ]つ', translation: ['bunga tumbuh subur dengan cepat', 'flowers grow rapidly'] },
      ],
      kanjiLinks: [
        { character: '育', meaning: ['tumbuh; mendidik', 'grow; raise'] },
      ],
    },
    examples: [
      {
        context: ['Perkenalan diri', 'Self-introduction'],
        ja: '私[わたし]は北海道[ほっかいどう]の小[ちい]さな港町[みなとまち]で育[そだ]ったので、魚[さかな]が好[す]きです。',
        translation: ['Karena tumbuh besar di kota pelabuhan kecil di Hokkaido, saya suka ikan.', 'I grew up in a small port town in Hokkaido, so I love fish.'],
      },
      {
        context: ['Merawat tanaman', 'Plant care'],
        ja: '水[みず]をやり過[す]ぎると根[ね]が腐[くさ]って、観葉[かんよう]植物[しょくぶつ]がうまく育[そだ]ちません。',
        translation: ['Jika terlalu banyak disiram, akarnya membusuk dan tanaman hias tidak tumbuh dengan baik.', 'If you overwater them, the roots rot and houseplants will not grow well.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て yang tepat untuk 育[そだ]つ.', 'Choose the correct te-form of 育[そだ]つ.'],
        '育[そだ]つ',
        [
          ['育[そだ]って', '育[そだ]って'],
          ['育[そだ]て', '育[そだ]て'],
          ['育[そだ]いて', '育[そだ]いて'],
          ['育[そだ]んで', '育[そだ]んで'],
        ],
        0,
        [
          ['Benar! Verba Godan berakhiran つ berubah menjadi って: 育って.', 'Correct! Godan verbs ending in つ change to って: 育って.'],
          ['育て adalah bentuk sambung/te dari 育てる, bukan 育つ.', '育て is the stem of 育てる, not the te-form of 育つ.'],
          ['Akhiran いて untuk verba く, bukan つ.', 'いて is for く verbs, not つ.'],
          ['Akhiran んで untuk ぶ・む・ぬ.', 'んで is for ぶ, む, and ぬ verbs.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Setelah diberi pupuk dan cukup sinar matahari, bibit stroberi tumbuh dengan sehat. Lengkapi kalimatnya.', 'Given fertilizer and plenty of sunlight, the strawberry seedlings grow briskly. Complete the sentence.'],
        '毎日[まいにち]日[ひ]に当[あ]てていたら、イチゴの苗[なえ]が元気[げんき]に（　）。',
        [
          ['育[そだ]ちました', '育[そだ]ちました'],
          ['育[そだ]てました', '育[そだ]てました'],
          ['学[まな]びました', '学[まな]びました'],
          ['さぼりました', 'さぼりました'],
        ],
        0,
        [
          ['Benar! Subjek イチゴの苗が memerlukan bentuk intransitif 育ちました.', 'Correct! The が-marked subject イチゴの苗が takes intransitive 育ちました.'],
          ['育てました adalah bentuk transitif dan memerlukan objek を.', '育てました is transitive and expects an を-marked object.'],
          ['学びました berarti mempelajari.', '学びました means learned.'],
          ['さぼりました berarti membolos.', 'さぼりました means slacked off.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V605',
    meaning: ['perawatan; pengurusan; bantuan', 'care; looking after; help'],
    usage: [
      'Menyebut tindakan merawat atau mengurus sesuatu/seseorang (〜の世話をする), atau ungkapan terima kasih karena dibantu/diasuh orang lain (〜にお世話になる).',
      'Refers to taking care of someone or something (〜の世話をする), or expressing gratitude for someone’s help and kindness (〜にお世話になる).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'ペットの世話[せわ]を頼[たの]む', translation: ['meminta tolong merawat hewan peliharaan', 'to ask someone to look after a pet'] },
        { ja: '先輩[せんぱい]にいつもお世話[せわ]になる', translation: ['selalu banyak dibantu oleh senior', 'to always be indebted to one’s senior for their help'] },
      ],
      trap: {
        wrong: ['先生、いつも世話をしています。', '先生、いつも世話をしています。'],
        right: ['先生、いつもお世話になっています。', '先生、いつもお世話になっています。'],
        note: [
          '世話をする berarti “merawat/mengurus (pihak lain)”, sedangkan お世話になる berarti “menerima kebaikan/bantuan dari orang lain”. Jangan tertukar!',
          '世話をする means “to take care of someone,” whereas お世話になる means “to be in someone’s care / receive their help.” Do not mix them up!',
        ],
      },
      kanjiLinks: [
        { character: '世', meaning: ['dunia; generasi', 'world'] },
        { character: '話', meaning: ['bicara; urusan', 'talk; affair'] },
      ],
    },
    examples: [
      {
        context: ['Merawat kakek', 'Caring for grandfather'],
        ja: '祖父[そふ]が退院[たいいん]してから、家族[かぞく]みんなで交代[こうたい]して世話[せわ]を続けています。',
        translation: ['Sejak kakek keluar dari rumah sakit, seluruh keluarga bergantian merawatnya.', 'Since grandfather left the hospital, the whole family has been taking turns looking after him.'],
      },
      {
        context: ['Salam bisnis', 'Business greeting'],
        ja: '先月[せんげつ]の研修[けんしゅう]では、本当[ほんとう]にお世話[せわ]になりました。',
        translation: ['Terima kasih banyak atas segala bantuan Anda selama pelatihan bulan lalu.', 'Thank you very much for all your help during last month’s training.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 世話[せわ].', 'Choose the correct reading for 世話[せわ].'],
        '世話[せわ]',
        [
          ['せわ', 'せわ'],
          ['よばなし', 'よばなし'],
          ['せいわ', 'せいわ'],
          ['せは', 'せは'],
        ],
        0,
        [
          ['Benar! 世話 dibaca せわ.', 'Correct! 世話 is read せわ.'],
          ['よばなし bukan bacaan 世話.', 'よばなし is not the reading of 世話.'],
          ['世 di sini pendek せ, bukan せい.', '世 here is short せ, not せい.'],
          ['話 dibaca わ, bukan は.', '話 is read わ, not は.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anda ingin berterima kasih kepada tuan rumah homestay karena sudah banyak merawat Anda selama di Jepang. Pilih ungkapan yang tepat.', 'You want to thank your homestay host for taking such good care of you in Japan. Choose the right phrase.'],
        '日本[にほん]にいる間[あいだ]、ホストファミリーに大変[たいへん]お（　）になりました。',
        [
          ['世話[せわ]', '世話[せわ]'],
          ['家事[かじ]', '家事[かじ]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
          ['監督[かんとく]', '監督[かんとく]'],
        ],
        0,
        [
          ['Benar! お世話になる adalah ungkapan baku untuk berterima kasih atas kebaikan/perawatan orang lain.', 'Correct! お世話になる is the set phrase for being looked after / grateful for someone’s help.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
          ['監督 berarti pengawasan.', '監督 means supervision.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V606',
    meaning: ['pendidikan tata krama / disiplin (anak atau hewan)', 'discipline; upbringing; training in manners'],
    usage: [
      'Menyebut pembiasaan sopan santun, aturan sehari-hari, dan kebiasaan baik pada anak (atau melatih hewan peliharaan seperti anjing).',
      'Refers to instilling good manners, daily habits, and discipline in children (or house-training pets such as dogs).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '子供[こども]のしつけを厳[きび]しくする', translation: ['mendidik disiplin anak dengan tegas', 'to be strict about raising a child with good manners'] },
        { ja: '子犬[こいぬ]のしつけ教室[きょうしつ]に通[かよ]う', translation: ['mengikuti kelas pelatihan anak anjing', 'to attend a puppy obedience class'] },
      ],
    },
    examples: [
      {
        context: ['Pola asuh keluarga', 'Parenting'],
        ja: '食事[しょくじ]の前[まえ]にきちんとあいさつするのは、うちの基本[きほん]的[てき]なしつけです。',
        translation: ['Mengucapkan salam sebelum makan dengan rapi adalah pendidikan tata krama dasar di rumah kami.', 'Saying grace properly before meals is basic discipline in our household.'],
      },
      {
        context: ['Memelihara anjing', 'Raising a dog'],
        ja: '子犬[こいぬ]を飼[か]い始[はじ]めたら、まずトイレのしつけから丁寧[ていねい]に教[おし]えます。',
        translation: ['Saat mulai memelihara anak anjing, pertama-tama kita latih kebiasaan buang airnya dengan sabar.', 'When you start keeping a puppy, you first patiently work on house-training.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk しつけ.', 'Choose the correct meaning of しつけ.'],
        'しつけ',
        [
          ['pembiasaan tata krama dan disiplin', 'discipline and training in manners'],
          ['jadwal piket kelas', 'class duty roster'],
          ['tugas pekerjaan kantor', 'office assignment'],
          ['peraturan perusahaan', 'company regulations'],
        ],
        0,
        [
          ['Benar! しつけ berarti pendidikan tata krama/disiplin pada anak atau hewan peliharaan.', 'Correct! しつけ means discipline and training in manners for children or pets.'],
          ['Jadwal piket adalah 当番.', 'Duty roster is 当番.'],
          ['Tugas kantor lebih dekat ke 任務 atau 仕事.', 'Office assignment is closer to 任務 or 仕事.'],
          ['Peraturan perusahaan adalah 会社の規則.', 'Company regulations is 会社の規則.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Dua orang tua berdiskusi bahwa cara mendidik sopan santun anak sebaiknya disepakati bersama. Lengkapi kalimatnya.', 'Two parents discuss agreeing on how to instill good manners in their child. Complete the sentence.'],
        '夫婦[ふうふ]で子供[こども]の（　）の方針[ほうしん]を合[あ]わせておくと安心[あんしん]です。',
        [
          ['しつけ', 'しつけ'],
          ['職場[しょくば]', '職場[しょくば]'],
          ['任務[にんむ]', '任務[にんむ]'],
          ['当番[とうばん]', '当番[とうばん]'],
        ],
        0,
        [
          ['Benar! 子供のしつけの方針 berarti prinsip pendidikan tata krama anak.', 'Correct! 子供のしつけの方針 means a policy for raising and disciplining children.'],
          ['職場 berarti tempat kerja.', '職場 means workplace.'],
          ['任務 berarti tugas resmi.', '任務 means duty or mission.'],
          ['当番 berarti petugas piket.', '当番 means person on duty.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V607',
    meaning: ['mantan murid; anak didik', 'former student; one’s pupil'],
    usage: [
      'Dipakai dari sudut pandang guru atau pelatih untuk menyebut murid yang pernah diajar secara langsung, biasanya setelah lulus.',
      'Used from a teacher’s or coach’s perspective to refer to a student they personally taught, especially after graduation.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '教[おし]え子[ご]の結婚式[けっこんしき]に招[まね]かれる', translation: ['diundang ke pernikahan mantan murid', 'to be invited to a former student’s wedding'] },
        { ja: '教[おし]え子[ご]の活躍[かつやく]を喜[よろこ]ぶ', translation: ['gembira melihat kiprah anak didik', 'to rejoice in a former pupil’s success'] },
      ],
      kanjiLinks: [
        { character: '教', meaning: ['mengajar', 'teach'] },
        { character: '子', meaning: ['anak', 'child'] },
      ],
    },
    examples: [
      {
        context: ['Reuni guru', 'Teacher’s reunion'],
        ja: '定年[ていねん]退職[たいしょく]した先生[せんせい]のもとに、毎年[まいとし]たくさんの教[おし]え子[ご]から年賀状[ねんがじょう]が届[とど]きます。',
        translation: ['Setiap tahun banyak kartu Tahun Baru datang dari para mantan murid kepada guru yang sudah pensiun itu.', 'Every year many New Year’s cards arrive from former students for the retired teacher.'],
      },
      {
        context: ['Di sekolah', 'At school'],
        ja: 'かつての教[おし]え子[ご]が今[いま]は同[おな]じ学校[がっこう]の同僚[どうりょう]として働[はたら]いています。',
        translation: ['Mantan murid saya dahulu kini bekerja sebagai rekan kerja di sekolah yang sama.', 'A former student of mine now works as a colleague at the same school.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 教[おし]え子[ご].', 'Choose the correct reading for 教[おし]え子[ご].'],
        '教[おし]え子[ご]',
        [
          ['おしえご', 'おしえご'],
          ['おしえこ', 'おしえこ'],
          ['きょうし', 'きょうし'],
          ['おしこ', 'おしこ'],
        ],
        0,
        [
          ['Benar! 子 mengalami rendaku menjadi ご: おしえご.', 'Correct! 子 undergoes rendaku to ご: おしえご.'],
          ['子 pada kata majemuk ini bersuara ご, bukan こ.', '子 is voiced ご here, not こ.'],
          ['きょうし adalah 教師 (guru).', 'きょうし is 教師 (teacher).'],
          ['え tidak dihilangkan: おしえご.', 'The え is not dropped: おしえご.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang pelatih bola basket merasa bangga karena anak didiknya terpilih masuk tim nasional. Lengkapi kalimatnya.', 'A basketball coach feels proud that their former pupil was selected for the national team. Complete the sentence.'],
        '自分[じぶん]の（　）が代表[だいひょう]選手[せんしゅ]に選[えら]ばれ、監督[かんとく]は涙[なみだ]を流[なが]して喜[よろこ]びました。',
        [
          ['教[おし]え子[ご]', '教[おし]え子[ご]'],
          ['保護者[ほごしゃ]', '保護者[ほごしゃ]'],
          ['上司[じょうし]', '上司[じょうし]'],
          ['父親[ちちおや]', '父親[ちちおや]'],
        ],
        0,
        [
          ['Benar! 教え子 adalah murid yang pernah dilatih/diajar oleh guru atau pelatih.', 'Correct! 教え子 refers to a student one has taught or coached.'],
          ['保護者 berarti orang tua/wali.', '保護者 means parent or guardian.'],
          ['上司 berarti atasan.', '上司 means supervisor.'],
          ['父親 berarti ayah.', '父親 means father.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V608',
    meaning: ['mempelajari; belajar (mendalam / dari pengalaman)', 'to learn; to study (in depth / from experience)'],
    usage: [
      'Menyatakan belajar secara lebih dalam—baik disiplin ilmu di universitas maupun pelajaran hidup dari pengalaman dan kegagalan (経験から学ぶ).',
      'Expresses learning more deeply—from academic subjects at university to life lessons drawn from experience or failure (経験から学ぶ).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      collocations: [
        { ja: '歴史[れきし]から教訓[きょうくん]を学[まな]ぶ', translation: ['memetik pelajaran dari sejarah', 'to learn lessons from history'] },
        { ja: '大学[だいがく]で経済学[けいざいがく]を学[まな]ぶ', translation: ['mempelajari ilmu ekonomi di universitas', 'to study economics at university'] },
      ],
      nuance: [
        {
          compareTerm: '勉強する',
          diff: [
            '勉強する fokus pada kegiatan belajar rutin/ujian, 習う pada belajar keterampilan dari guru, sedangkan 学ぶ mencakup penyerapan ilmu mendalam maupun pelajaran dari pengalaman.',
            '勉強する focuses on routine study/exams and 習う on taking lessons from an instructor, while 学ぶ covers deeper study and learning from experience.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '学', meaning: ['belajar; ilmu', 'study; learning'] },
      ],
    },
    examples: [
      {
        context: ['Refleksi kerja', 'Work reflection'],
        ja: 'アルバイトを通[とお]して、チームで協力[きょうりょく]する大切[たいせつ]さを学[まな]びました。',
        translation: ['Melalui kerja paruh waktu, saya belajar betapa pentingnya bekerja sama dalam tim.', 'Through my part-time job, I learned the importance of working together as a team.'],
      },
      {
        context: ['Studi lanjut', 'Further study'],
        ja: '日本[にほん]の建築[けんちく]を本格[ほんかく]的[てき]に学[まな]ぶため、京都[きょうと]の大学[だいがく]へ進学[しんがく]しました。',
        translation: ['Untuk mempelajari arsitektur Jepang secara serius, ia melanjutkan kuliah ke universitas di Kyoto.', 'To study Japanese architecture in earnest, they enrolled at a university in Kyoto.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て yang tepat untuk 学[まな]ぶ.', 'Choose the correct te-form of 学[まな]ぶ.'],
        '学[まな]ぶ',
        [
          ['学[まな]んで', '学[まな]んで'],
          ['学[まな]って', '学[まな]って'],
          ['学[まな]べて', '学[まな]べて'],
          ['学[まな]いて', '学[まな]いて'],
        ],
        0,
        [
          ['Benar! Verba Godan berakhiran ぶ berubah menjadi んで: 学んで.', 'Correct! Godan verbs ending in ぶ change to んで: 学んで.'],
          ['Akhiran って untuk う・つ・る.', 'って is for う, つ, and る verbs.'],
          ['学ぶ adalah Godan, bukan Ichidan.', '学ぶ is a Godan verb, not Ichidan.'],
          ['Akhiran いて untuk く.', 'いて is for く verbs.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Dari perjalanan ke luar negeri, ia banyak menyerap cara pandang baru. Pilih kata kerja yang paling alami.', 'From traveling abroad, she gained many new perspectives. Choose the most natural verb.'],
        '海外[かいがい]生活[せいかつ]の経験[けいけん]から、異[こと]なる文化[ぶんか]を尊重[そんちょう]する姿勢[しせい]を（　）。',
        [
          ['学[まな]びました', '学[まな]びました'],
          ['さぼりました', 'さぼりました'],
          ['育[そだ]ちました', '育[そだ]ちました'],
          ['任[まか]せました', '任[まか]せました'],
        ],
        0,
        [
          ['Benar! 経験から〜を学ぶ adalah kolokasi alami untuk belajar dari pengalaman.', 'Correct! 経験から〜を学ぶ is the natural collocation for learning from experience.'],
          ['さぼりました berarti membolos.', 'さぼりました means slacked off.'],
          ['育ちました adalah intransitif (tumbuh).', '育ちました is intransitive (grew).'],
          ['任せました berarti memercayakan.', '任せました means entrusted.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V609',
    meaning: ['instruksi; arahan; perintah kerja', 'instruction; direction; order'],
    usage: [
      'Menyebut petunjuk konkret mengenai apa yang harus dilakukan saat itu (指示を出す = memberi instruksi, 指示に従う = mengikuti instruksi). Dapat ditambah する.',
      'Refers to specific directions on what to do (指示を出す = give instructions, 指示に従う = follow instructions). Can also take する.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '係員[かかりいん]の指示[しじ]に従[したが]って移動[いどう]する', translation: ['berpindah mengikuti instruksi petugas', 'to move according to the attendant’s instructions'] },
        { ja: '現場[げんば]で的確[てきかく]な指示[しじ]を出[だ]す', translation: ['memberi instruksi yang tepat di lapangan', 'to give clear instructions on site'] },
      ],
      nuance: [
        {
          compareTerm: '指導',
          diff: [
            '指示 adalah arahan konkret atas langkah kerja saat itu, sedangkan 指導 adalah bimbingan atau pembinaan agar seseorang berkembang.',
            '指示 means concrete directions for a task, whereas 指導 means ongoing guidance or coaching to help someone improve.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '指', meaning: ['menunjuk; jari', 'point; finger'] },
        { character: '示', meaning: ['menunjukkan', 'show; indicate'] },
      ],
    },
    examples: [
      {
        context: ['Latihan evakuasi', 'Evacuation drill'],
        ja: '非常時[ひじょうじ]は慌[あわ]てず、放送[ほうそう]の指示[しじ]をよく聞[き]いて行動[こうどう]してください。',
        translation: ['Dalam keadaan darurat jangan panik; dengarkan instruksi pengeras suara baik-baik lalu bertindak.', 'In an emergency, do not panic—listen carefully to the broadcast instructions and act accordingly.'],
      },
      {
        context: ['Di kantor', 'At the office'],
        ja: '上司[じょうし]の指示[しじ]どおりに資料[しりょう]を修正[しゅうせい]して、夕方[ゆうがた]までに提出[ていしゅつ]しました。',
        translation: ['Saya merevisi materi sesuai instruksi atasan dan menyerahkannya sebelum sore.', 'I revised the materials according to my manager’s instructions and submitted them by evening.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 指示[しじ].', 'Choose the correct reading for 指示[しじ].'],
        '指示[しじ]',
        [
          ['しじ', 'しじ'],
          ['ゆびし', 'ゆびし'],
          ['しし', 'しし'],
          ['じじ', 'じじ'],
        ],
        0,
        [
          ['Benar! 指示 dibaca しじ.', 'Correct! 指示 is read しじ.'],
          ['指示 memakai on-yomi しじ.', '指示 uses the on-yomi reading しじ.'],
          ['示 dibaca bersuara じ, bukan し.', '示 is voiced じ, not し.'],
          ['指 dibaca tanpa dakuten し.', '指 is unvoiced し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum alat laboratorium dinyalakan, mahasiswa harus menunggu arahan dosen. Lengkapi kalimatnya.', 'Before turning on the lab equipment, students must wait for the professor’s instructions. Complete the sentence.'],
        '先生[せんせい]の（　）があるまで、実験[じっけん]器具[きぐ]には触[さわ]らないでください。',
        [
          ['指示[しじ]', '指示[しじ]'],
          ['家事[かじ]', '家事[かじ]'],
          ['しつけ', 'しつけ'],
          ['自由[じゆう]', '自由[じゆう]'],
        ],
        0,
        [
          ['Benar! 先生の指示があるまで berarti sampai ada instruksi dari guru/dosen.', 'Correct! 先生の指示があるまで means until the instructor gives instructions.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['しつけ berarti pendidikan tata krama.', 'しつけ means discipline/upbringing.'],
          ['自由 berarti kebebasan.', '自由 means freedom.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V610',
    meaning: ['bimbingan; pembinaan; pengarahan', 'guidance; coaching; leadership'],
    usage: [
      'Menyebut kegiatan membimbing, melatih, atau mengarahkan seseorang secara bertahap dalam belajar, olahraga, atau pekerjaan (〜を指導する / 指導を受ける).',
      'Refers to guiding, coaching, or mentoring someone toward improvement in study, sports, or work (〜を指導する / 指導を受ける).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '新人[しんじん]社員[しゃいん]を丁寧[ていねい]に指導[しどう]する', translation: ['membimbing karyawan baru dengan telaten', 'to carefully mentor new employees'] },
        { ja: 'コーチの指導[しどう]を受[う]けて上達[じょうたつ]する', translation: ['berkembang pesat berkat bimbingan pelatih', 'to improve under a coach’s guidance'] },
      ],
      kanjiLinks: [
        { character: '指', meaning: ['menunjuk', 'point'] },
        { character: '導', meaning: ['memandu', 'guide; lead'] },
      ],
    },
    examples: [
      {
        context: ['Skripsi universitas', 'University thesis'],
        ja: '教授[きょうじゅ]の熱心[ねっしん]な指導[しどう]のおかげで、無事[ぶじ]に卒業[そつぎょう]論文[ろんぶん]を書[か]き上[あ]げました。',
        translation: ['Berkat bimbingan profesor yang tekun, saya berhasil menyelesaikan skripsi dengan lancar.', 'Thanks to the professor’s dedicated guidance, I successfully finished my graduation thesis.'],
      },
      {
        context: ['Klub olahraga', 'Sports club'],
        ja: '元[もと]プロ選手[せんしゅ]が週末[しゅうまつ]に地元[じもと]の中学生[ちゅうがくせい]を指導[しどう]しています。',
        translation: ['Mantan atlet profesional itu melatih siswa SMP setempat pada akhir pekan.', 'A former pro athlete coaches local junior high students on weekends.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 指導[しどう].', 'Choose the correct reading for 指導[しどう].'],
        '指導[しどう]',
        [
          ['しどう', 'しどう'],
          ['じどう', 'じどう'],
          ['しとう', 'しとう'],
          ['しじ', 'しじ'],
        ],
        0,
        [
          ['Benar! 指導 dibaca しどう.', 'Correct! 指導 is read しどう.'],
          ['じどう adalah 児童 (anak SD) atau 自動 (otomatis).', 'じどう is 児童 (schoolchild) or 自動 (automatic).'],
          ['導 dibaca bersuara どう.', '導 is voiced どう.'],
          ['しじ adalah 指示 (instruksi).', 'しじ is 指示 (instruction).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum lomba pidato, murid mendapat pembinaan pelafalan dari guru. Lengkapi kalimatnya.', 'Before the speech contest, the student received pronunciation coaching from the teacher. Complete the sentence.'],
        'スピーチ大会[たいかい]に向[む]けて、放課後[ほうかご]に先生[せんせい]の（　）を受[う]けました。',
        [
          ['指導[しどう]', '指導[しどう]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
          ['家事[かじ]', '家事[かじ]'],
          ['同意[どうい]', '同意[どうい]'],
        ],
        0,
        [
          ['Benar! 指導を受ける berarti menerima bimbingan/pembinaan.', 'Correct! 指導を受ける means to receive guidance or coaching.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['同意 berarti persetujuan.', '同意 means consent.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V611',
    meaning: ['bantuan; pertolongan (pekerjaan ringan / persiapan)', 'help; assistance (with chores / tasks)'],
    usage: [
      'Bentuk nomina dari verba 手伝う (membantu). Sangat umum dipakai untuk membantu pekerjaan rumah, acara, atau toko keluarga (手伝いをする / お手伝い).',
      'Noun form of 手伝う (to help). Commonly used for pitching in with chores, event prep, or a family shop (手伝いをする / お手伝い).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '引[ひ]っ越[こ]しの手伝[てつだ]いを頼[たの]む', translation: ['meminta bantuan pindahan rumah', 'to ask for help with moving house'] },
        { ja: '店[みせ]の手伝[てつだ]いをする', translation: ['membantu di toko', 'to help out at the shop'] },
      ],
      kanjiLinks: [
        { character: '手', meaning: ['tangan', 'hand'] },
        { character: '伝', meaning: ['meneruskan; membantu', 'transmit; assist'] },
      ],
    },
    examples: [
      {
        context: ['Liburan sekolah', 'School break'],
        ja: '夏休[なつやす]みは毎日[まいにち]、実家[じっか]のパン屋[や]の手伝[てつだ]いをしていました。',
        translation: ['Selama liburan musim panas, setiap hari saya membantu di toko roti keluarga.', 'During summer break, I helped out at my family’s bakery every day.'],
      },
      {
        context: ['Persiapan festival', 'Festival prep'],
        ja: '会場[かいじょう]の片付[かたづ]けの手伝[てつだ]いをしてくれて、本当[ほんとう]に助[たす]かりました。',
        translation: ['Saya sangat terbantu karena kamu ikut membantu membereskan lokasi acara.', 'I’m really grateful you helped clean up the venue.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 手伝[てつだ]い.', 'Choose the correct reading for 手伝[てつだ]い.'],
        '手伝[てつだ]い',
        [
          ['てつだい', 'てつだい'],
          ['てでんい', 'てでんい'],
          ['てつたい', 'てつたい'],
          ['しゅでんい', 'しゅでんい'],
        ],
        0,
        [
          ['Benar! 手伝い dibaca てつだい.', 'Correct! 手伝い is read てつだい.'],
          ['伝 di sini dibaca つだ, bukan でん.', '伝 here is read つだ, not でん.'],
          ['Suku kata ketiga bersuara だ: てつだい.', 'The third syllable is voiced だ: てつだい.'],
          ['Kata ini memakai bacaan kun-yomi てつだい.', 'This word uses the kun-yomi reading てつだい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Anak kecil membantu ibunya menyiapkan piring di meja makan. Lengkapi kalimatnya.', 'A young child helps their mother set plates on the dining table. Complete the sentence.'],
        '夕食[ゆうしょく]の前[まえ]に、お皿[さら]を並[なら]べる（　）をしました。',
        [
          ['手伝[てつだ]い', '手伝[てつだ]い'],
          ['任務[にんむ]', '任務[にんむ]'],
          ['教育[きょういく]', '教育[きょういく]'],
          ['監督[かんとく]', '監督[かんとく]'],
        ],
        0,
        [
          ['Benar! お手伝い／手伝いをする sangat alami untuk membantu pekerjaan ringan di rumah.', 'Correct! 手伝いをする fits helping with everyday tasks at home.'],
          ['任務 terlalu resmi untuk menata piring.', '任務 is far too formal for setting plates.'],
          ['教育 berarti pendidikan.', '教育 means education.'],
          ['監督 berarti pengawasan.', '監督 means supervision.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V612',
    meaning: ['pekerjaan rumah tangga', 'housework; domestic chores'],
    usage: [
      'Mencakup seluruh pekerjaan rumah tangga seperti memasak, mencuci pakaian, dan membersihkan rumah (家事を分担する = berbagi pekerjaan rumah).',
      'Encompasses everyday household chores such as cooking, laundry, and cleaning (家事を分担する = share the housework).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '夫婦[ふうふ]で家事[かじ]を分担[ぶんたん]する', translation: ['berbagi pekerjaan rumah tangga antar suami istri', 'to divide housework between spouses'] },
        { ja: '家事[かじ]と仕事[しごと]を両立[りょうりつ]させる', translation: ['menyeimbangkan pekerjaan rumah tangga dan karier', 'to balance housework and a job'] },
      ],
      trap: {
        wrong: ['火事を手伝いました。', '火事を手伝いました。'],
        right: ['家事を手伝いました。', '家事を手伝いました。'],
        note: [
          'Hati-hati homofon かじ: 家事 (か↓じ) berarti pekerjaan rumah tangga, sedangkan 火事 (か↓じ) berarti kebakaran! Perhatikan kanji 家 vs 火.',
          'Watch out for the homophone かじ: 家事 means housework, while 火事 means a fire! Check the kanji 家 vs. 火.',
        ],
      },
      kanjiLinks: [
        { character: '家', meaning: ['rumah; keluarga', 'house; family'] },
        { character: '事', meaning: ['urusan; hal', 'matter; affair'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan sehari-hari', 'Daily life'],
        ja: '食洗機[しょくせんき]を買[か]ってから、毎日[まいにち]の家事[かじ]にかかる時間[じかん]がずいぶん短[みじか]くなりました。',
        translation: ['Sejak membeli mesin pencuci piring, waktu untuk pekerjaan rumah tangga harian berkurang drastis.', 'Since buying a dishwasher, the time spent on daily housework has dropped considerably.'],
      },
      {
        context: ['Hari libur', 'Day off'],
        ja: '母[はは]が風邪[かぜ]で寝込[ねこ]んだので、週末[しゅうまつ]は私[わたし]が代[か]わりに家事[かじ]を引[ひ]き受[う]けました。',
        translation: ['Karena ibu terbaring sakit flu, akhir pekan ini saya menggantikannya mengurus pekerjaan rumah.', 'My mother was down with a cold, so I took over the housework over the weekend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih kanji yang tepat untuk “pekerjaan rumah tangga” (かじ).', 'Choose the right kanji for “housework” (かじ).'],
        'かじ (pekerjaan rumah tangga / housework)',
        [
          ['家事[かじ]', '家事[かじ]'],
          ['火事[かじ]', '火事[かじ]'],
          ['食事[しょくじ]', '食事[しょくじ]'],
          ['返事[へんじ]', '返事[へんじ]'],
        ],
        0,
        [
          ['Benar! 家事 memakai kanji 家 (rumah) + 事 (urusan).', 'Correct! 家事 uses 家 (house) + 事 (matters).'],
          ['火事 berarti kebakaran.', '火事 means a fire.'],
          ['食事 dibaca しょくじ (makan).', '食事 is read しょくじ (meal).'],
          ['返事 dibaca へんじ (balasan).', '返事 is read へんじ (reply).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang mahasiswa yang baru tinggal sendiri merasa mencuci dan memasak setiap hari cukup melelahkan. Lengkapi kalimatnya.', 'A student newly living alone finds daily laundry and cooking tiring. Complete the sentence.'],
        '一人暮[ひとりぐ]らしを始[はじ]めてみて、毎日[まいにち]の（　）の大変[たいへん]さがよくわかりました。',
        [
          ['家事[かじ]', '家事[かじ]'],
          ['指示[しじ]', '指示[しじ]'],
          ['指導[しどう]', '指導[しどう]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
        ],
        0,
        [
          ['Benar! 毎日の家事 merujuk pada pekerjaan rumah tangga sehari-hari.', 'Correct! 毎日の家事 refers to daily household chores.'],
          ['指示 berarti instruksi.', '指示 means instruction.'],
          ['指導 berarti bimbingan.', '指導 means guidance.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V613',
    meaning: ['petugas piket; giliran tugas', 'being on duty; rotating turn / monitor'],
    usage: [
      'Menyebut giliran tugas yang dilakukan secara bergantian di sekolah, asrama, atau kantor (掃除当番 = piket bersih-bersih, 給食当番 = piket makan siang).',
      'Refers to a rotating duty shift at school, a dorm, or work (掃除当番 = cleaning duty, 給食当番 = lunch duty).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '掃除[そうじ]の当番[とうばん]を交代[こうたい]する', translation: ['bertukar giliran piket bersih-bersih', 'to swap cleaning duty turns'] },
        { ja: '今日[きょう]の当番[とうばん]が黒板[こくばん]を消[け]す', translation: ['petugas piket hari ini menghapus papan tulis', 'today’s monitor erases the blackboard'] },
      ],
      kanjiLinks: [
        { character: '当', meaning: ['kena giliran; tepat', 'hit; be assigned'] },
        { character: '番', meaning: ['giliran; nomor', 'turn; number'] },
      ],
    },
    examples: [
      {
        context: ['Di sekolah', 'At school'],
        ja: '今週[こんしゅう]は花[はな]の水[みず]やり当番[とうばん]なので、毎朝[まいあさ]早[はや]めに登校[とうこう]しています。',
        translation: ['Pekan ini giliran saya piket menyiram bunga, jadi setiap pagi saya berangkat ke sekolah lebih awal.', 'I’m on flower-watering duty this week, so I go to school early every morning.'],
      },
      {
        context: ['Di asrama', 'In a dormitory'],
        ja: 'ごみ出[だ]しの当番[とうばん]表[ひょう]がキッチンのかべに貼[は]ってあります。',
        translation: ['Jadwal piket membuang sampah ditempel di dinding dapur.', 'The garbage-duty roster is posted on the kitchen wall.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 当番[とうばん].', 'Choose the correct reading for 当番[とうばん].'],
        '当番[とうばん]',
        [
          ['とうばん', 'とうばん'],
          ['あてばん', 'あてばん'],
          ['どうばん', 'どうばん'],
          ['とうぱん', 'とうぱん'],
        ],
        0,
        [
          ['Benar! 当番 dibaca とうばん.', 'Correct! 当番 is read とうばん.'],
          ['当番 memakai bacaan on-yomi とうばん.', '当番 uses the on-yomi reading とうばん.'],
          ['当 dibaca tanpa dakuten とう.', '当 is unvoiced とう.'],
          ['番 dibaca bersuara ばん, bukan ぱん.', '番 is voiced ばん, not ぱん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di kelas, setiap siswa mendapat giliran menjaga kebersihan ruangan. Lengkapi kalimatnya.', 'In class, students take turns keeping the room tidy. Complete the sentence.'],
        '今週[こんしゅう]の掃除[そうじ]（　）は、田中[たなか]さんと鈴木[すずき]さんです。',
        [
          ['当番[とうばん]', '当番[とうばん]'],
          ['職場[しょくば]', '職場[しょくば]'],
          ['児童[じどう]', '児童[じどう]'],
          ['同意[どうい]', '同意[どうい]'],
        ],
        0,
        [
          ['Benar! 掃除当番 adalah petugas piket bersih-bersih.', 'Correct! 掃除当番 means cleaning-duty monitor.'],
          ['職場 berarti tempat kerja.', '職場 means workplace.'],
          ['児童 berarti anak usia SD.', '児童 means schoolchild.'],
          ['同意 berarti persetujuan.', '同意 means consent.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V614',
    meaning: ['peran; tugas bagian', 'role; part; function'],
    usage: [
      'Menyebut peran atau bagian tanggung jawab seseorang dalam tim, acara, atau masyarakat (役割を分担する = membagi peran, 重要な役割を果たす = memainkan peran penting).',
      'Refers to a person’s role or share of responsibility within a team, project, or society (役割を分担する = divide roles, 重要な役割を果たす = play an important role).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'チーム内[ない]で役割[やくわり]を分担[ぶんたん]する', translation: ['membagi peran di dalam tim', 'to divide roles within the team'] },
        { ja: '地域[ちいき]社会[しゃかい]で大[おお]きな役割[やくわり]を果[は]たす', translation: ['memainkan peran besar di masyarakat setempat', 'to play a major role in the local community'] },
      ],
      kanjiLinks: [
        { character: '役', meaning: ['peran; dinas', 'role; service'] },
        { character: '割', meaning: ['membagi', 'divide; allot'] },
      ],
    },
    examples: [
      {
        context: ['Kerja kelompok', 'Group project'],
        ja: '資料[しりょう]作成[さくせい]と発表[はっぴょう]の役割[やくわり]を最初[さいしょ]に決[き]めてから作業[さぎょう]を始[はじ]めました。',
        translation: ['Kami menentukan peran pembuat materi dan penyaji terlebih dahulu sebelum mulai bekerja.', 'We decided the roles for preparing slides and presenting before starting the work.'],
      },
      {
        context: ['Pementasan sekolah', 'School play'],
        ja: '表舞台[おもてぶたい]だけでなく、照明[しょうめい]や音響[おんきょう]の裏方[うらかた]も大切[たいせつ]な役割[やくわり]です。',
        translation: ['Bukan hanya di atas panggung, kru pencahayaan dan tata suara di balik layar juga memegang peran penting.', 'Not just onstage—the backstage lighting and sound crew play vital roles too.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 役割[やくわり].', 'Choose the correct reading for 役割[やくわり].'],
        '役割[やくわり]',
        [
          ['やくわり', 'やくわり'],
          ['えきわり', 'えきわり'],
          ['やくかつ', 'やくかつ'],
          ['やきわり', 'やきわり'],
        ],
        0,
        [
          ['Benar! 役割 dibaca やくわり.', 'Correct! 役割 is read やくわり.'],
          ['役 di sini dibaca やく, bukan えき.', '役 here is read やく, not えき.'],
          ['割 di sini memakai kun-yomi わり.', '割 uses the kun-yomi わり here.'],
          ['役 dibaca やく, bukan やき.', '役 is read やく, not やき.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam panitia festival, setiap anggota mendapat bagian tugas masing-masing agar tidak tumpang tindih. Lengkapi kalimatnya.', 'On the festival committee, each member gets a clear role so duties do not overlap. Complete the sentence.'],
        '準備[じゅんび]をスムーズに進[すす]めるため、メンバー全員[ぜんいん]の（　）をはっきり決[き]めました。',
        [
          ['役割[やくわり]', '役割[やくわり]'],
          ['家事[かじ]', '家事[かじ]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['しつけ', 'しつけ'],
        ],
        0,
        [
          ['Benar! 役割を決める berarti menentukan peran masing-masing.', 'Correct! 役割を決める means to assign roles.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['赤ちゃん berarti bayi.', '赤ちゃん means baby.'],
          ['しつけ berarti pendidikan tata krama.', 'しつけ means discipline/upbringing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V615',
    meaning: ['memercayakan; menyerahkan tanggung jawab kepada', 'to entrust; to leave (a task) to someone'],
    usage: [
      'Pola baku: (orang) に (pekerjaan/urusan) を任せる. Sering juga dipakai dalam bentuk santun お任せください (serahkan saja pada kami).',
      'Standard pattern: (person) に (task) を任せる. Frequently heard in polite service speech as お任せください (“leave it to us”).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      collocations: [
        { ja: '大切[たいせつ]な仕事[しごと]を後輩[こうはい]に任[まか]せる', translation: ['memercayakan pekerjaan penting kepada junior', 'to entrust an important task to a junior colleague'] },
        { ja: 'メニュー選[えら]びはシェフにお任[まか]せする', translation: ['menyerahkan pilihan menu kepada koki', 'to leave the menu selection up to the chef'] },
      ],
      kanjiLinks: [
        { character: '任', meaning: ['memercayakan; tugas', 'entrust; duty'] },
      ],
    },
    examples: [
      {
        context: ['Di tempat kerja', 'At work'],
        ja: '部長[ぶちょう]から新[あたら]しいプロジェクトの進行[しんこう]を任[まか]されて、身[み]が引[ひ]き締[し]まる思[おも]いです。',
        translation: ['Dipercaya kepala bagian mengelola jalannya proyek baru membuat saya merasa makin bertanggung jawab.', 'Being entrusted by the department manager with running the new project makes me brace myself with responsibility.'],
      },
      {
        context: ['Di restoran sushi', 'At a sushi bar'],
        ja: '何[なに]を頼[たの]むか迷[まよ]ったので、今夜[こんや]は板前[いたまえ]さんにすべてお任[まか]せにしました。',
        translation: ['Karena bingung mau memesan apa, malam ini saya menyerahkan seluruh pilihan kepada koki.', 'I couldn’t decide what to order, so tonight I left everything up to the chef (omakase).'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 任[まか]せる.', 'Choose the correct reading for 任[まか]せる.'],
        '任[まか]せる',
        [
          ['まかせる', 'まかせる'],
          ['にんせる', 'にんせる'],
          ['まかする', 'まかする'],
          ['まげる', 'まげる'],
        ],
        0,
        [
          ['Benar! 任せる dibaca まかせる.', 'Correct! 任せる is read まかせる.'],
          ['にん adalah on-yomi 任 (seperti 任務), bukan bacaan verba 任せる.', 'にん is the on-yomi of 任 (as in 任務), not the verb 任せる.'],
          ['Bentuk baku kamusnya adalah まかせる.', 'The standard dictionary form is まかせる.'],
          ['まげる adalah 曲げる (membengkokkan).', 'まげる is 曲げる (to bend).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Saat pergi dinas, manajer menyerahkan urusan klien kepada staf yang berpengalaman. Lengkapi kalimatnya.', 'While away on a business trip, the manager leaves client inquiries to an experienced staff member. Complete the sentence.'],
        '出張[しゅっちょう]中[ちゅう]のお客様[きゃくさま]対応[たいおう]は、信頼[しんらい]できる部下[ぶか]に（　）ことにしました。',
        [
          ['任[まか]せる', '任[まか]せる'],
          ['さぼる', 'さぼる'],
          ['育[そだ]つ', '育[そだ]つ'],
          ['学[まな]ぶ', '学[まな]ぶ'],
        ],
        0,
        [
          ['Benar! 部下に任せる berarti memercayakan kepada bawahan.', 'Correct! 部下に任せる means to entrust to a subordinate.'],
          ['さぼる berarti membolos.', 'さぼる means to slack off.'],
          ['育つ berarti tumbuh.', '育つ means to grow up.'],
          ['学ぶ berarti mempelajari.', '学ぶ means to learn.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V616',
    meaning: ['tugas resmi; misi; kewajiban yang diemban', 'duty; mission; official assignment'],
    usage: [
      'Menyebut tugas yang lebih formal, berat, atau mengandung tanggung jawab organisasi (任務を果たす = menunaikan tugas, 任務に就く = mulai bertugas).',
      'Refers to a formal duty, mission, or official responsibility assigned by an organization (任務を果たす = fulfill one’s duty, 任務に就く = take up a post).',
    ],
    guide: {
      pos: 'noun',
      register: 'formal',
      collocations: [
        { ja: '与[あた]えられた任務[にんむ]を最後[さいご]まで果[は]たす', translation: ['menunaikan tugas yang diberikan hingga tuntas', 'to fulfill one’s assigned mission to the end'] },
        { ja: '重要[じゅうよう]な任務[にんむ]を任[まか]される', translation: ['dipercaya mengemban misi penting', 'to be entrusted with an important duty'] },
      ],
      nuance: [
        {
          compareTerm: '役割',
          diff: [
            '役割 bisa dipakai santai untuk pembagian peran sehari-hari, sedangkan 任務 bernuansa resmi seperti tugas pengamanan, penyelamatan, atau misi organisasi.',
            '役割 works casually for everyday team roles, whereas 任務 sounds formal—such as security, rescue, or official organizational missions.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '任', meaning: ['tugas; tanggung jawab', 'duty; charge'] },
        { character: '務', meaning: ['kewajiban; dinas', 'task; service'] },
      ],
    },
    examples: [
      {
        context: ['Tim penyelamat', 'Rescue team'],
        ja: '救助[きゅうじょ]隊[たい]は悪天候[あくてんこう]の中[なか]、無事[ぶじ]に捜索[そうさく]の任務[にんむ]を完了[かんりょう]しました。',
        translation: ['Di tengah cuaca buruk, tim penyelamat berhasil menuntaskan misi pencarian dengan selamat.', 'Amid bad weather, the rescue team safely completed its search mission.'],
      },
      {
        context: ['Pengamanan acara', 'Event security'],
        ja: '会場[かいじょう]の案内[あんない]と警備[けいび]が、今日[きょう]私[わたし]たちに与[あた]えられた任務[にんむ]です。',
        translation: ['Memandu dan menjaga keamanan lokasi acara adalah tugas yang diberikan kepada kami hari ini.', 'Guiding visitors and keeping the venue secure are the duties assigned to us today.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 任務[にんむ].', 'Choose the correct reading for 任務[にんむ].'],
        '任務[にんむ]',
        [
          ['にんむ', 'にんむ'],
          ['まかむ', 'まかむ'],
          ['じんむ', 'じんむ'],
          ['にんぶ', 'にんぶ'],
        ],
        0,
        [
          ['Benar! 任務 dibaca にんむ.', 'Correct! 任務 is read にんむ.'],
          ['任 pada kata majemuk on-yomi dibaca にん.', '任 takes the on-yomi にん in compounds.'],
          ['任 dibaca にん, bukan じん.', '任 is read にん, not じん.'],
          ['務 dibaca む, bukan ぶ.', '務 is read む, not ぶ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Petugas pemadam kebakaran menyelesaikan misi penyelamatan di gedung bertingkat. Lengkapi kalimatnya.', 'Firefighters complete their rescue mission at a high-rise building. Complete the sentence.'],
        '隊員[たいいん]たちは最後[さいご]まで責任[せきにん]を持[も]って（　）を果[は]たしました。',
        [
          ['任務[にんむ]', '任務[にんむ]'],
          ['手伝[てつだ]い', '手伝[てつだ]い'],
          ['しつけ', 'しつけ'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Benar! 任務を果たす adalah kolokasi baku untuk menunaikan tugas resmi/misi.', 'Correct! 任務を果たす is the standard collocation for fulfilling an official duty/mission.'],
          ['手伝い berarti bantuan ringan.', '手伝い means casual help.'],
          ['しつけ berarti pendidikan tata krama.', 'しつけ means upbringing/discipline.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V617',
    meaning: ['membolos; bermalas-malasan / mangkir', 'to skip (class/work); to slack off; to play hooky'],
    usage: [
      'Kata percakapan santai (berasal dari kata Prancis sabotage) untuk membolos kelas/latihan atau bermalas-malasan saat seharusnya bekerja (授業をさぼる).',
      'Colloquial verb (from French sabotage) meaning to skip class/practice or slack off when supposed to be working (授業をさぼる).',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'casual',
      collocations: [
        { ja: '学校[がっこう]の授業[じゅぎょう]をさぼる', translation: ['membolos pelajaran sekolah', 'to skip a school class'] },
        { ja: '掃除[そうじ]をさぼって怒[おこ]られる', translation: ['dimarahi karena mangkir dari bersih-bersih', 'to get scolded for slacking off on cleaning'] },
      ],
      trap: {
        wrong: ['昨日、練習をさぼてしまいました。', '昨日、練習をさぼてしまいました。'],
        right: ['昨日、練習をさぼってしまいました。', '昨日、練習をさぼってしまいました。'],
        note: [
          'Meski berakhiran る, さぼる adalah verba Golongan 1 (Godan), bukan Golongan 2! Bentuknya: さぼります・さぼって・さぼらない.',
          'Although it ends in る, さぼる is a Group 1 (Godan) verb, not Ichidan! Its forms are さぼります, さぼって, and さぼらない.',
        ],
      },
    },
    examples: [
      {
        context: ['Obrolan mahasiswa', 'College chat'],
        ja: '朝[あさ]一限[いちげん]の講義[こうぎ]をさぼってカフェにいたら、友達[ともだち]に見[み]つかってしまいました。',
        translation: ['Saat membolos kuliah jam pertama dan nongkrong di kafe, saya malah ketahuan teman.', 'When I skipped my first-period lecture to hang out at a café, a friend spotted me.'],
      },
      {
        context: ['Latihan olahraga', 'Sports practice'],
        ja: '一週間[いっしゅうかん]も筋[きん]トレをさぼったせいで、体[からだ]がすっかりなまってしまいました。',
        translation: ['Gara-gara mangkir latihan beban selama seminggu, badan saya jadi kaku semua.', 'Because I slacked off on strength training for a whole week, I got completely out of shape.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bentuk て yang tepat untuk さぼる.', 'Choose the correct te-form of さぼる.'],
        'さぼる',
        [
          ['さぼって', 'さぼって'],
          ['さぼて', 'さぼて'],
          ['さぼんで', 'さぼんで'],
          ['さぼいて', 'さぼいて'],
        ],
        0,
        [
          ['Benar! さぼる adalah verba Godan sehingga berubah menjadi さぼって.', 'Correct! さぼる is a Godan verb, so its te-form is さぼって.'],
          ['さぼる bukan verba Ichidan, jadi tidak menjadi さぼて.', 'さぼる is not Ichidan, so it does not become さぼて.'],
          ['Akhiran んで untuk ぶ・む・ぬ.', 'んで is for ぶ, む, and ぬ verbs.'],
          ['Akhiran いて untuk く.', 'いて is for く verbs.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Karena terlalu mengantuk, seorang siswa tidak masuk latihan klub musik tanpa izin dan pergi bermain game. Lengkapi kalimatnya.', 'Too sleepy to go, a student skips music club practice without permission to play games. Complete the sentence.'],
        '部活[ぶかつ]を（　）と、先輩[せんぱい]に厳[きび]しく注意[ちゅうい]されますよ。',
        [
          ['さぼる', 'さぼる'],
          ['学[まな]ぶ', '学[まな]ぶ'],
          ['育[そだ]てる', '育[そだ]てる'],
          ['任[まか]せる', '任[まか]せる'],
        ],
        0,
        [
          ['Benar! 部活をさぼる berarti membolos kegiatan klub.', 'Correct! 部活をさぼる means to skip club practice.'],
          ['学ぶ berarti mempelajari.', '学ぶ means to learn.'],
          ['育てる berarti membesarkan.', '育てる means to raise.'],
          ['任せる berarti memercayakan.', '任せる means to entrust.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V618',
    meaning: ['pengelolaan; manajemen; pengaturan', 'management; administration; control'],
    usage: [
      'Menyebut pengelolaan agar sesuatu tetap terjaga dan teratur—mulai dari kesehatan diri (体調管理), jadwal, data, hingga gedung (管理人 = pengelola/penjaga gedung).',
      'Refers to managing or maintaining something in good order—from personal health (体調管理) and schedules to data or buildings (管理人 = caretaker/manager).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '試験[しけん]前[まえ]は体調[たいちょう]管理[かんり]に気[き]をつける', translation: ['menjaga pengelolaan kondisi tubuh menjelang ujian', 'to pay attention to health management before an exam'] },
        { ja: 'パスワードを厳重[げんじゅう]に管理[かんり]する', translation: ['mengelola kata sandi secara ketat', 'to manage passwords securely'] },
      ],
      kanjiLinks: [
        { character: '管', meaning: ['mengatur; mengurus', 'control; manage'] },
        { character: '理', meaning: ['aturan; prinsip', 'reason; order'] },
      ],
    },
    examples: [
      {
        context: ['Kehidupan apartemen', 'Apartment life'],
        ja: '水漏[みずも]れが起[お]きたときは、すぐにマンションの管理[かんり]会社[がいしゃ]へ連絡[れんらく]してください。',
        translation: ['Jika terjadi kebocoran air, segera hubungi perusahaan pengelola apartemen.', 'If a water leak occurs, please contact the apartment management company right away.'],
      },
      {
        context: ['Kesehatan kerja', 'Workplace health'],
        ja: '忙[いそが]しい時期[じき]ほど、睡眠[すいみん]や食事[しょくじ]の自己[じこ]管理[かんり]が欠かせません。',
        translation: ['Semakin sibuk waktunya, semakin penting pengelolaan diri atas tidur dan pola makan.', 'The busier the season gets, the more essential self-management of sleep and meals becomes.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 管理[かんり].', 'Choose the correct reading for 管理[かんり].'],
        '管理[かんり]',
        [
          ['かんり', 'かんり'],
          ['かんれい', 'かんれい'],
          ['がんり', 'がんり'],
          ['くだり', 'くだり'],
        ],
        0,
        [
          ['Benar! 管理 dibaca かんり.', 'Correct! 管理 is read かんり.'],
          ['理 dibaca り, bukan れい.', '理 is read り, not れい.'],
          ['管 dibaca tanpa dakuten かん.', '管 is unvoiced かん.'],
          ['くだり adalah 下り (jalur keluar kota / turunan).', 'くだり is 下り (outbound / downhill).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Perusahaan menggunakan aplikasi khusus untuk mengatur jadwal lembur dan cuti pegawai. Lengkapi kalimatnya.', 'The company uses a dedicated app to manage employee overtime and leave schedules. Complete the sentence.'],
        '社員[しゃいん]の勤務[きんむ]時間[じかん]を正確[せいかく]に（　）するためのシステムを導入[どうにゅう]しました。',
        [
          ['管理[かんり]する', '管理[かんり]する'],
          ['強制[きょうせい]する', '強制[きょうせい]する'],
          ['同意[どうい]する', '同意[どうい]する'],
          ['協力[きょうりょく]する', '協力[きょうりょく]する'],
        ],
        0,
        [
          ['Benar! 勤務時間を管理する berarti mengelola jam kerja.', 'Correct! 勤務時間を管理する means to manage working hours.'],
          ['強制する berarti memaksakan.', '強制する means to force.'],
          ['同意する berarti menyetujui.', '同意する means to consent.'],
          ['協力する berarti bekerja sama.', '協力する means to cooperate.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V619',
    meaning: ['pengawasan; sutradara; pelatih kepala', 'supervision; director (film); manager / head coach (sports)'],
    usage: [
      'Memiliki dua pemakaian utama: (1) mengawasi jalannya pekerjaan/ujian (〜を監督する), dan (2) orang yang memimpin tim olahraga atau pembuatan film (映画監督 = sutradara film, 野球の監督 = pelatih bisbol).',
      'Has two major uses: (1) supervising work or exams (〜を監督する), and (2) the leader of a film or sports team (映画監督 = film director, 野球の監督 = baseball manager).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '工事[こうじ]現場[げんば]の安全[あんぜん]を監督[かんとく]する', translation: ['mengawasi keselamatan di lokasi konstruksi', 'to supervise safety at a construction site'] },
        { ja: '有名[ゆうめい]な映画[えいが]監督[かんとく]の新作[しんさく]', translation: ['karya terbaru sutradara film terkenal', 'the latest work by a famous film director'] },
      ],
      kanjiLinks: [
        { character: '監', meaning: ['mengawasi', 'oversee'] },
        { character: '督', meaning: ['memimpin; mendorong', 'supervise; direct'] },
      ],
    },
    examples: [
      {
        context: ['Ujian sertifikasi', 'Certification exam'],
        ja: '試験[しけん]監督[かんとく]の合図[あいず]で、受験生[じゅけんせい]たちは一斉[いっせい]に問題[もんだい]用紙[ようし]を開[ひら]きました。',
        translation: ['Atas aba-aba pengawas ujian, para peserta serentak membuka lembar soal.', 'At the exam proctor’s signal, the examinees opened their test booklets all at once.'],
      },
      {
        context: ['Olahraga', 'Sports'],
        ja: '試合[しあい]のあと、監督[かんとく]は選手[せんしゅ]一人[ひとり]ひとりのがんばりをたたえました。',
        translation: ['Seusai pertandingan, pelatih kepala memuji kerja keras masing-masing pemain.', 'After the match, the head coach praised each player’s effort.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 監督[かんとく].', 'Choose the correct reading for 監督[かんとく].'],
        '監督[かんとく]',
        [
          ['かんとく', 'かんとく'],
          ['かんどく', 'かんどく'],
          ['がんとく', 'がんとく'],
          ['かんとつ', 'かんとつ'],
        ],
        0,
        [
          ['Benar! 監督 dibaca かんとく.', 'Correct! 監督 is read かんとく.'],
          ['督 dibaca tanpa dakuten とく, bukan どく.', '督 is unvoiced とく, not どく.'],
          ['監 dibaca tanpa dakuten かん.', '監 is unvoiced かん.'],
          ['督 dibaca とく, bukan とつ.', '督 is read とく, not とつ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang pembuat film terkenal memenangkan penghargaan internasional atas film dokumenternya. Lengkapi kalimatnya.', 'A renowned filmmaker wins an international award for their documentary. Complete the sentence.'],
        'この映画[えいが]の（　）は、十年[じゅうねん]かけて撮影[さつえい]を続[つづ]けたそうです。',
        [
          ['監督[かんとく]', '監督[かんとく]'],
          ['当番[とうばん]', '当番[とうばん]'],
          ['児童[じどう]', '児童[じどう]'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Benar! 映画の監督 berarti sutradara film.', 'Correct! 映画の監督 means film director.'],
          ['当番 berarti petugas piket.', '当番 means person on duty.'],
          ['児童 berarti anak SD.', '児童 means schoolchild.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V620',
    meaning: ['tempat kerja; lingkungan kerja', 'workplace; place of employment'],
    usage: [
      'Menyebut lokasi fisik tempat seseorang bekerja maupun suasana lingkungan kerjanya (職場が近い, 職場の雰囲気 = suasana tempat kerja).',
      'Refers both to the physical location where one works and the work environment itself (職場が近い, 職場の雰囲気 = workplace atmosphere).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '風通[かぜとお]しのよい職場[しょくば]を作[つく]る', translation: ['menciptakan lingkungan kerja yang terbuka', 'to build an open, communicative workplace'] },
        { ja: '職場[しょくば]の同僚[どうりょう]と昼食[ちゅうしょく]をとる', translation: ['makan siang bersama rekan kerja sekantor', 'to have lunch with colleagues from work'] },
      ],
      kanjiLinks: [
        { character: '職', meaning: ['pekerjaan; jabatan', 'employment; post'] },
        { character: '場', meaning: ['tempat', 'place'] },
      ],
    },
    examples: [
      {
        context: ['Pindah kerja', 'Changing jobs'],
        ja: '転職[てんしょく]してから職場[しょくば]まで自転車[じてんしゃ]で十五分[じゅうごふん]になり、通勤[つうきん]がとても楽[らく]です。',
        translation: ['Sejak pindah kerja, jarak ke tempat kerja jadi 15 menit bersepeda sehingga perjalanan kerja sangat nyaman.', 'Since changing jobs, my workplace is a 15-minute bike ride away, making the commute much easier.'],
      },
      {
        context: ['Lingkungan kerja', 'Work atmosphere'],
        ja: '困[こま]ったときにすぐ相談[そうだん]できる、温[あたた]かい雰囲気[ふんいき]の職場[しょくば]です。',
        translation: ['Ini tempat kerja bersuasana hangat di mana kita bisa langsung berkonsultasi saat kesulitan.', 'It’s a warm workplace where you can immediately ask for advice whenever you run into trouble.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 職場[しょくば].', 'Choose the correct reading for 職場[しょくば].'],
        '職場[しょくば]',
        [
          ['しょくば', 'しょくば'],
          ['しょくじょう', 'しょくじょう'],
          ['しよくば', 'しよくば'],
          ['しょくは', 'しょくは'],
        ],
        0,
        [
          ['Benar! 職場 dibaca しょくば.', 'Correct! 職場 is read しょくば.'],
          ['場 di sini dibaca ば, bukan じょう.', '場 is read ば here, not じょう.'],
          ['よ kecil: しょくば, bukan しよくば.', 'Use small よ: しょくば, not しよくば.'],
          ['場 bersuara ば.', '場 is voiced ば.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang pegawai membawa oleh-oleh liburan untuk dibagikan kepada rekan-rekan di tempat kerjanya. Lengkapi kalimatnya.', 'An employee brings back vacation souvenirs to share at their workplace. Complete the sentence.'],
        '旅行[りょこう]のお土産[みやげ]を（　）のみんなに配[くば]りました。',
        [
          ['職場[しょくば]', '職場[しょくば]'],
          ['任務[にんむ]', '任務[にんむ]'],
          ['同意[どうい]', '同意[どうい]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
        ],
        0,
        [
          ['Benar! 職場のみんな berarti semua orang di tempat kerja.', 'Correct! 職場のみんな means everyone at the workplace.'],
          ['任務 berarti misi/tugas.', '任務 means duty/mission.'],
          ['同意 berarti persetujuan.', '同意 means consent.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V621',
    meaning: ['bawahan; staf di bawah pimpinan seseorang', 'subordinate; staff under one’s supervision'],
    usage: [
      'Menyebut anggota tim yang posisinya berada di bawah seorang atasan (kebalikan dari 上司). Jangan dipakai untuk menyapa langsung seseorang.',
      'Refers to team members reporting to a manager (antonym of 上司). Used descriptively, never as a direct form of address.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '部下[ぶか]の意見[いけん]にしっかり耳[みみ]を傾[かたむ]ける', translation: ['mendengarkan pendapat bawahan dengan sungguh-sungguh', 'to listen carefully to one’s subordinates’ opinions'] },
        { ja: '部下[ぶか]の成長[せいちょう]を見守[みまも]る', translation: ['mengawal perkembangan bawahan', 'to watch over the growth of one’s staff'] },
      ],
      kanjiLinks: [
        { character: '部', meaning: ['bagian; divisi', 'department; section'] },
        { character: '下', meaning: ['bawah', 'below; under'] },
      ],
    },
    examples: [
      {
        context: ['Kepemimpinan kantor', 'Office leadership'],
        ja: '良[よ]いリーダーは、部下[ぶか]が失敗[しっぱい]したときも頭[あたま]ごなしに怒[おこ]らず、一緒[いっしょ]に原因[げんいん]を考[かんが]えます。',
        translation: ['Pemimpin yang baik tidak langsung memarahi saat bawahan salah, melainkan mencari penyebabnya bersama.', 'A good leader doesn’t scold staff out of hand when they err, but looks into the cause together.'],
      },
      {
        context: ['Promosi jabatan', 'Promotion'],
        ja: '課長[かちょう]になって初[はじ]めて部下[ぶか]を持[も]ち、チームをまとめる難[むずか]しさを実感[じっかん]しました。',
        translation: ['Setelah menjadi kepala seksi dan pertama kali punya bawahan, saya merasakan sulitnya memimpin tim.', 'Becoming section chief and having subordinates for the first time showed me how challenging leading a team is.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 部下[ぶか].', 'Choose the correct reading for 部下[ぶか].'],
        '部下[ぶか]',
        [
          ['ぶか', 'ぶか'],
          ['ぶした', 'ぶした'],
          ['ふか', 'ふか'],
          ['ぶげ', 'ぶげ'],
        ],
        0,
        [
          ['Benar! 部下 dibaca ぶか.', 'Correct! 部下 is read ぶか.'],
          ['下 di sini memakai on-yomi か, bukan した.', '下 uses the on-yomi か here, not した.'],
          ['部 dibaca bersuara ぶ.', '部 is voiced ぶ.'],
          ['下 pada kata ini dibaca か, bukan げ.', '下 is read か here, not げ.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Seorang kepala bagian memuji tim yang berada di bawah pimpinannya karena proyek selesai tepat waktu. Lengkapi kalimatnya.', 'A department manager praises the staff reporting to them for finishing the project on time. Complete the sentence.'],
        '田中[たなか]部長[ぶちょう]は、期限[きげん]どおりに企画[きかく]を仕上げた（　）たちをねぎらいました。',
        [
          ['部下[ぶか]', '部下[ぶか]'],
          ['母親[ははおや]', '母親[ははおや]'],
          ['保護者[ほごしゃ]', '保護者[ほごしゃ]'],
          ['児童[じどう]', '児童[じどう]'],
        ],
        0,
        [
          ['Benar! Staf di bawah pimpinan 部長 disebut 部下.', 'Correct! Staff under a 部長 are referred to as 部下.'],
          ['母親 berarti ibu.', '母親 means mother.'],
          ['保護者 berarti orang tua/wali.', '保護者 means parent or guardian.'],
          ['児童 berarti anak SD.', '児童 means schoolchild.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V622',
    meaning: ['atasan (di tempat kerja)', 'boss; supervisor; superior'],
    usage: [
      'Menyebut atasan di tempat kerja secara umum saat membicarakannya dengan orang lain (上司に報告する). Tidak dipakai untuk memanggil langsung.',
      'Refers generally to one’s workplace boss or supervisor when speaking about them (上司に報告する). Never used to address them directly.',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'トラブルが起[お]きたらすぐ上司[じょうし]に報告[ほうこく]する', translation: ['segera melapor ke atasan bila terjadi masalah', 'to report to one’s supervisor immediately when trouble arises'] },
        { ja: '上司[じょうし]の許可[きょか]を得[え]て有給[ゆうきゅう]を取[と]る', translation: ['mengambil cuti berbayar atas izin atasan', 'to take paid leave with a manager’s approval'] },
      ],
      trap: {
        wrong: ['上司さん、ちょっと相談してもいいですか。', '上司さん、ちょっと相談してもいいですか。'],
        right: ['課長、ちょっと相談してもいいですか。', '課長、ちょっと相談してもいいですか。'],
        note: [
          'Jangan memanggil atasan dengan 「上司さん」! Saat menyapa langsung, gunakan nama jabatan (課長・部長) atau nama keluarga + jabatan (佐藤課長).',
          'Never address your boss as 「上司さん」! Address them directly by title (課長, 部長) or surname + title (佐藤課長).',
        ],
      },
      kanjiLinks: [
        { character: '上', meaning: ['atas', 'above; upper'] },
        { character: '司', meaning: ['memimpin; mengatur', 'director; official'] },
      ],
    },
    examples: [
      {
        context: ['Etika kerja', 'Workplace etiquette'],
        ja: '自分[じぶん]だけで判断[はんだん]できない案件[あんけん]は、必[かなら]ず上司[じょうし]に相談[そうだん]してから決[き]めます。',
        translation: ['Untuk perkara yang tidak bisa saya putuskan sendiri, saya selalu berkonsultasi dulu dengan atasan.', 'For matters I cannot judge alone, I always consult my supervisor before deciding.'],
      },
      {
        context: ['Makan siang tim', 'Team lunch'],
        ja: '今度[こんど]の新[あたら]しい上司[じょうし]はとても気[き]さくな方[かた]で、話[はな]しかけやすいです。',
        translation: ['Atasan baru kami orangnya sangat ramah dan mudah diajak bicara.', 'Our new supervisor is very approachable and easy to talk to.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 上司[じょうし].', 'Choose the correct reading for 上司[じょうし].'],
        '上司[じょうし]',
        [
          ['じょうし', 'じょうし'],
          ['うえし', 'うえし'],
          ['しょうし', 'しょうし'],
          ['じょうじ', 'じょうじ'],
        ],
        0,
        [
          ['Benar! 上司 dibaca じょうし.', 'Correct! 上司 is read じょうし.'],
          ['上 di sini memakai on-yomi じょう.', '上 uses the on-yomi じょう here.'],
          ['上 dibaca bersuara じょう, bukan しょう.', '上 is voiced じょう, not しょう.'],
          ['司 dibaca tanpa dakuten し.', '司 is unvoiced し.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum mengajukan cuti dua hari, karyawan baru perlu memberi tahu atasannya terlebih dahulu. Lengkapi kalimatnya.', 'Before requesting two days off, a new employee needs to inform their supervisor first. Complete the sentence.'],
        '来週[らいしゅう]休[やす]みを取[と]りたいので、今日[きょう]のうちに（　）へ相談[そうだん]しておきます。',
        [
          ['上司[じょうし]', '上司[じょうし]'],
          ['児童[じどう]', '児童[じどう]'],
          ['赤[あか]ちゃん', '赤[あか]ちゃん'],
          ['教[おし]え子[ご]', '教[おし]え子[ご]'],
        ],
        0,
        [
          ['Benar! 上司へ相談する berarti berkonsultasi kepada atasan.', 'Correct! 上司へ相談する means to consult one’s supervisor.'],
          ['児童 berarti anak SD.', '児童 means schoolchild.'],
          ['赤ちゃん berarti bayi.', '赤ちゃん means baby.'],
          ['教え子 berarti mantan murid.', '教え子 means former student.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V623',
    meaning: ['persetujuan; kesepakatan; izin resmi', 'consent; agreement; approval'],
    usage: [
      'Menyatakan kesepakatan atas pendapat orang lain (意見に同意する) atau izin resmi dari pihak terkait/wali (同意書 = surat persetujuan, 同意を得る = mendapat izin).',
      'Expresses agreeing with someone’s view (意見に同意する) or formal consent from a person/guardian (同意書 = consent form, 同意を得る = obtain consent).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '利用[りよう]規約[きやく]に同意[どうい]して登録[とうろく]する', translation: ['menyetujui syarat penggunaan lalu mendaftar', 'to agree to the terms of use and register'] },
        { ja: '保護者[ほごしゃ]の同意[どうい]書[しょ]を提出[ていしゅつ]する', translation: ['menyerahkan surat persetujuan orang tua/wali', 'to submit a guardian’s consent form'] },
      ],
      kanjiLinks: [
        { character: '同', meaning: ['sama', 'same'] },
        { character: '意', meaning: ['maksud; pikiran', 'mind; intent'] },
      ],
    },
    examples: [
      {
        context: ['Pendaftaran daring', 'Online registration'],
        ja: '個人[こじん]情報[じょうほう]の取[と]り扱[あつか]いに同意[どうい]するチェック欄[らん]を押[お]してから次[つぎ]へ進[すす]みます。',
        translation: ['Centang kotak persetujuan penanganan data pribadi sebelum lanjut ke langkah berikutnya.', 'Check the box consenting to the handling of personal data before moving on.'],
      },
      {
        context: ['Diskusi rapat', 'Meeting discussion'],
        ja: '山田[やまだ]さんの提案[ていあん]には、出席者[しゅっせきしゃ]のほとんどが同意[どうい]しました。',
        translation: ['Hampir semua peserta rapat menyetujui usulan Saudara Yamada.', 'Almost all attendees agreed with Yamada’s proposal.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 同意[どうい].', 'Choose the correct reading for 同意[どうい].'],
        '同意[どうい]',
        [
          ['どうい', 'どうい'],
          ['とうい', 'とうい'],
          ['おなじい', 'おなじい'],
          ['どい', 'どい'],
        ],
        0,
        [
          ['Benar! 同意 dibaca どうい.', 'Correct! 同意 is read どうい.'],
          ['同 dibaca bersuara どう, bukan とう.', '同 is voiced どう, not とう.'],
          ['Kata majemuk ini memakai on-yomi どうい.', 'This compound uses the on-yomi reading どうい.'],
          ['Vokal panjang どう diperlukan: どうい.', 'The long vowel どう is required: どうい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Sebelum mengunggah foto wajah peserta ke situs web, panitia meminta izin tertulis terlebih dahulu. Lengkapi kalimatnya.', 'Before posting participants’ photos on the website, organizers ask for written consent. Complete the sentence.'],
        'ホームページに写真[しゃしん]を載[の]せる前[まえ]に、必[かなら]ず本人[ほんにん]の（　）を得[え]てください。',
        [
          ['同意[どうい]', '同意[どうい]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
          ['当番[とうばん]', '当番[とうばん]'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Benar! 本人の同意を得る berarti memperoleh persetujuan orang yang bersangkutan.', 'Correct! 本人の同意を得る means to obtain the consent of the person concerned.'],
          ['強制 berarti pemaksaan (maknanya berlawanan).', '強制 means coercion (the opposite meaning).'],
          ['当番 berarti petugas piket.', '当番 means duty monitor.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V624',
    meaning: ['bebas; kebebasan', 'free; freedom; liberty'],
    usage: [
      'Berfungsi sebagai kata sifat な (自由な時間 = waktu bebas, 自由に選ぶ = memilih dengan bebas) sekaligus nomina (自由を守る = menjaga kebebasan).',
      'Works both as a na-adjective (自由な時間 = free time, 自由に選ぶ = choose freely) and as a noun (自由を守る = protect freedom).',
    ],
    guide: {
      pos: 'na-adj',
      collocations: [
        { ja: '席[せき]は自由[じゆう]にお選[えら]びください', translation: ['silakan memilih kursi dengan bebas', 'please feel free to choose any seat'] },
        { ja: '自由[じゆう]な発想[はっそう]でアイデアを出[だ]す', translation: ['mengajukan ide dengan pemikiran bebas', 'to come up with ideas through free thinking'] },
      ],
      kanjiLinks: [
        { character: '自', meaning: ['diri sendiri', 'self'] },
        { character: '由', meaning: ['asal; alasan', 'reason; cause'] },
      ],
    },
    examples: [
      {
        context: ['Tur wisata', 'Sightseeing tour'],
        ja: '午後[ごご]三時[さんじ]までは自由[じゆう]行動[こうどう]ですので、好[す]きな店[みせ]を回[まわ]ってください。',
        translation: ['Sampai pukul tiga sore adalah waktu bebas, jadi silakan kunjungi toko yang Anda suka.', 'We have free time until 3 p.m., so please explore any shops you like.'],
      },
      {
        context: ['Kelas seni', 'Art class'],
        ja: '今日[きょう]のテーマも使[つか]う色[いろ]も自由[じゆう]ですから、思[おも]うままに描[か]いてみましょう。',
        translation: ['Tema maupun warna hari ini bebas, jadi mari menggambar sesuka hati.', 'Both today’s theme and colors are up to you, so try drawing however you like.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 自由[じゆう].', 'Choose the correct reading for 自由[じゆう].'],
        '自由[じゆう]',
        [
          ['じゆう', 'じゆう'],
          ['しゆう', 'しゆう'],
          ['じゆ', 'じゆ'],
          ['りゆう', 'りゆう'],
        ],
        0,
        [
          ['Benar! 自由 dibaca じゆう.', 'Correct! 自由 is read じゆう.'],
          ['自 dibaca bersuara じ, bukan し.', '自 is voiced じ, not し.'],
          ['Vokal panjang ゆう diperlukan: じゆう.', 'The long vowel ゆう is required: じゆう.'],
          ['りゆう adalah 理由 (alasan).', 'りゆう is 理由 (reason).'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di perpustakaan universitas, mahasiswa boleh mengambil brosur acara di rak pintu masuk tanpa perlu izin. Lengkapi kalimatnya.', 'At the university library, students may take event flyers freely from the entrance rack. Complete the sentence.'],
        'こちらのパンフレットはご（　）にお持[も]ち帰[かえ]りください。',
        [
          ['自由[じゆう]', '自由[じゆう]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
          ['指導[しどう]', '指導[しどう]'],
          ['管理[かんり]', '管理[かんり]'],
        ],
        0,
        [
          ['Benar! ご自由にお持ち帰りください adalah ungkapan sopan yang sangat sering ditemui pada papan pemberitahuan.', 'Correct! ご自由にお持ち帰りください (“please feel free to take one”) is a classic Japanese sign phrase.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
          ['指導 berarti bimbingan.', '指導 means guidance.'],
          ['管理 berarti pengelolaan.', '管理 means management.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V625',
    meaning: ['dengan paksa; memaksakan diri secara tidak wajar', 'forcibly; against one’s will; by force'],
    usage: [
      'Adverbia yang menyatakan memaksa seseorang melakukan sesuatu di luar kehendaknya—sangat sering berpasangan dengan bentuk kausatif (〜させる) seperti 無理やり食べさせる.',
      'Adverb describing forcing someone to do something against their will—very commonly paired with the causative form (〜させる), such as 無理やり食べさせる.',
    ],
    guide: {
      pos: 'adverb',
      collocations: [
        { ja: '嫌[いや]がる子[こ]に無理[むり]やり食[た]べさせる', translation: ['memaksa anak yang menolak untuk makan', 'to force a reluctant child to eat'] },
        { ja: '荷物[にもつ]をスーツケースに無理[むり]やり詰[つ]め込[こ]む', translation: ['menjejalkan barang secara paksa ke dalam koper', 'to cram luggage forcibly into a suitcase'] },
      ],
      kanjiLinks: [
        { character: '無', meaning: ['tidak ada', 'none'] },
        { character: '理', meaning: ['nalar; kewajaran', 'reason; logic'] },
      ],
    },
    examples: [
      {
        context: ['Mendidik anak', 'Parenting'],
        ja: '習[なら]い事[ごと]を無理[むり]やり続[つづ]けさせても、子供[こども]は楽[たの]しめません。',
        translation: ['Walaupun anak dipaksa terus ikut les, ia tidak akan bisa menikmatinya.', 'Even if you force a child to keep taking lessons, they won’t enjoy them.'],
      },
      {
        context: ['Persiapan berangkat', 'Packing'],
        ja: 'ファスナーが閉[し]まらないのに無理[むり]やり引[ひ]っ張[ぱ]ったら、壊[こわ]れてしまいました。',
        translation: ['Ritsleting tidak mau tertutup, lalu saya tarik paksa sampai akhirnya rusak.', 'The zipper wouldn’t close, and when I pulled it by force, it broke.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 無理[むり]やり.', 'Choose the correct meaning of 無理[むり]やり.'],
        '無理[むり]やり',
        [
          ['secara paksa / di luar kehendak', 'forcibly / against one’s will'],
          ['dengan sukarela', 'voluntarily'],
          ['secara perlahan dan hati-hati', 'slowly and carefully'],
          ['dengan gratis', 'for free'],
        ],
        0,
        [
          ['Benar! 無理やり berarti secara paksa.', 'Correct! 無理やり means forcibly or against one’s will.'],
          ['Sukarela berlawanan dengan 無理やり.', 'Voluntarily is the opposite of 無理やり.'],
          ['Perlahan/hati-hati adalah ゆっくり atau 丁寧に.', 'Slowly/carefully is ゆっくり or 丁寧に.'],
          ['Gratis adalah 無料.', 'Free of charge is 無料.'],
        ],
        { skill: 'meaning' },
      ),
      bilingualQ(
        ['Teman Anda menolak minum kopi malam hari, jadi Anda tidak memaksanya. Lengkapi kalimat dengan adverbia yang tepat.', 'Your friend turns down coffee at night, so you do not force them. Complete the sentence with the right adverb.'],
        '欲[ほ]しくない人[ひと]に（　）飲[の]ませるのはよくありません。',
        [
          ['無理[むり]やり', '無理[むり]やり'],
          ['自由[じゆう]に', '自由[じゆう]に'],
          ['元気[げんき]に', '元気[げんき]に'],
          ['丁寧[ていねい]に', '丁寧[ていねい]に'],
        ],
        0,
        [
          ['Benar! 無理やり飲ませる berarti memaksa minum (kausatif).', 'Correct! 無理やり飲ませる means to force someone to drink (causative).'],
          ['自由に berarti dengan bebas.', '自由に means freely.'],
          ['元気に berarti dengan semangat/sehat.', '元気に means energetically.'],
          ['丁寧に berarti dengan sopan/teliti.', '丁寧に means politely/carefully.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V626',
    meaning: ['pemaksaan; kewajiban mutlak', 'compulsion; coercion; forcing'],
    usage: [
      'Menyebut tindakan memaksa seseorang mematuhi aturan atau mengikuti kegiatan (参加を強制する = mewajibkan/memaksa ikut). Sering muncul dalam bentuk negatif 強制ではありません (tidak wajib/tidak memaksa).',
      'Refers to compelling or forcing someone to obey or participate (参加を強制する = force participation). Often seen in the negative: 強制ではありません (it is not mandatory).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '飲[の]み会[かい]への参加[さんか]を強制[きょうせい]しない', translation: ['tidak memaksa ikut acara kumpul minum', 'not to force attendance at a drinking party'] },
        { ja: '寄付[きふ]はあくまで任意[にんい]で強制[きょうせい]ではない', translation: ['donasi murni sukarela dan bukan paksaan', 'donations are purely voluntary and not compulsory'] },
      ],
      kanjiLinks: [
        { character: '強', meaning: ['kuat; memaksa', 'strong; force'] },
        { character: '制', meaning: ['mengendalikan; aturan', 'control; system'] },
      ],
    },
    examples: [
      {
        context: ['Undangan kantor', 'Office invitation'],
        ja: '今週末[こんしゅうまつ]のバーベキューは自由[じゆう]参加[さんか]ですので、強制[きょうせい]ではありません。',
        translation: ['Acara barbeku akhir pekan ini bersifat bebas; tidak ada paksaan untuk ikut.', 'This weekend’s barbecue is optional, so attendance is not forced.'],
      },
      {
        context: ['Aplikasi komputer', 'Computer software'],
        ja: '画面[がめん]が固[かた]まって動[うご]かなくなったため、アプリを強制[きょうせい]終了[しゅうりょう]しました。',
        translation: ['Karena layar macet tidak bergerak, saya menutup paksa aplikasinya.', 'The screen froze and stopped responding, so I force-quit the app.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 強制[きょうせい].', 'Choose the correct reading for 強制[きょうせい].'],
        '強制[きょうせい]',
        [
          ['きょうせい', 'きょうせい'],
          ['つよせい', 'つよせい'],
          ['ぎょうせい', 'ぎょうせい'],
          ['きょうぜい', 'きょうぜい'],
        ],
        0,
        [
          ['Benar! 強制 dibaca きょうせい.', 'Correct! 強制 is read きょうせい.'],
          ['強 memakai on-yomi きょう dalam kata majemuk ini.', '強 uses the on-yomi きょう in this compound.'],
          ['ぎょうせい adalah 行政 (administrasi pemerintahan).', 'ぎょうせい is 行政 (public administration).'],
          ['制 dibaca tanpa dakuten せい.', '制 is unvoiced せい.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Dalam pengumuman klub relawan tertulis bahwa peserta boleh ikut sesuai waktu luang dan tidak ada paksaan. Lengkapi kalimatnya.', 'A volunteer club notice clarifies that members may join when free and attendance is not forced. Complete the sentence.'],
        'ボランティア活動[かつどう]への参加[さんか]は（　）ではありませんので、都合[つごう]のよい日[ひ]だけで構[かま]いません。',
        [
          ['強制[きょうせい]', '強制[きょうせい]'],
          ['協力[きょうりょく]', '協力[きょうりょく]'],
          ['同意[どうい]', '同意[どうい]'],
          ['教育[きょういく]', '教育[きょういく]'],
        ],
        0,
        [
          ['Benar! 強制ではありません berarti bukan paksaan / tidak diwajibkan.', 'Correct! 強制ではありません means it is not compulsory/forced.'],
          ['協力 berarti kerja sama.', '協力 means cooperation.'],
          ['同意 berarti persetujuan.', '同意 means consent.'],
          ['教育 berarti pendidikan.', '教育 means education.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V627',
    meaning: ['orang yang bersangkutan (sendiri)', 'the person themselves; the person concerned'],
    usage: [
      'Menunjuk langsung kepada individu yang berkepentingan dalam suatu urusan, kontrak, atau verifikasi identitas (本人確認 = verifikasi identitas diri).',
      'Points directly to the specific individual involved in a matter, contract, or identity check (本人確認 = identity verification).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: '窓口[まどぐち]で本人[ほんにん]確認[かくにん]の書類[しょるい]を見[み]せる', translation: ['menunjukkan dokumen verifikasi identitas diri di loket', 'to show ID for identity verification at the counter'] },
        { ja: '最終[さいしゅう]決定[けってい]は本人[ほんにん]の意思[いし]を尊重[そんちょう]する', translation: ['menghormati kehendak orang yang bersangkutan dalam keputusan akhir', 'to respect the wishes of the person concerned in the final decision'] },
      ],
      nuance: [
        {
          compareTerm: '自分',
          diff: [
            '自分 biasanya merujuk pada “diri sendiri” dari sudut pandang subjek, sedangkan 本人 menekankan “orang yang benar-benar bersangkutan” (bukan wakil atau orang lain).',
            '自分 refers to “oneself,” while 本人 emphasizes “the actual person concerned” as opposed to a proxy or third party.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '本', meaning: ['asal; inti; sebenarnya', 'main; actual'] },
        { character: '人', meaning: ['orang', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Di bank', 'At the bank'],
        ja: '口座[こうざ]を開[ひら]く手続[てつづ]きには、ご本人[ほんにん]の顔[かお]写真[しゃしん]つき身分[みぶん]証明書[しょうめいしょ]が必要[ひつよう]です。',
        translation: ['Prosedur pembukaan rekening memerlukan kartu identitas berfoto milik orang yang bersangkutan sendiri.', 'Opening an account requires a photo ID belonging to the applicant themselves.'],
      },
      {
        context: ['Memilih jurusan', 'Choosing a major'],
        ja: '進路[しんろ]については親[おや]が決[き]めるのではなく、本人[ほんにん]の希望[きぼう]を一番[いちばん]に考[かんが]えたいです。',
        translation: ['Soal pilihan masa depan, bukan orang tua yang menentukan; kami ingin mengutamakan harapan anak yang bersangkutan.', 'Rather than parents deciding their path, we want to put the student’s own wishes first.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 本人[ほんにん].', 'Choose the correct reading for 本人[ほんにん].'],
        '本人[ほんにん]',
        [
          ['ほんにん', 'ほんにん'],
          ['ほんじん', 'ほんじん'],
          ['もとひと', 'もとひと'],
          ['ぼんにん', 'ぼんにん'],
        ],
        0,
        [
          ['Benar! 本人 dibaca ほんにん.', 'Correct! 本人 is read ほんにん.'],
          ['人 pada kata ini dibaca にん, bukan じん.', '人 is read にん here, not じん.'],
          ['Kata ini memakai on-yomi ほんにん.', 'This word uses the on-yomi reading ほんにん.'],
          ['本 dibaca tanpa dakuten ほん.', '本 is unvoiced ほん.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Paket pos tercatat hanya boleh diserahkan langsung kepada penerima yang namanya tertera, bukan diwakilkan. Lengkapi kalimatnya.', 'Registered mail can only be handed directly to the named recipient, not a representative. Complete the sentence.'],
        '大切[たいせつ]な書留[かきとめ]郵便[ゆうびん]なので、（　）以外[いがい]にはお渡[わた]しできません。',
        [
          ['本人[ほんにん]', '本人[ほんにん]'],
          ['職場[しょくば]', '職場[しょくば]'],
          ['役割[やくわり]', '役割[やくわり]'],
          ['当番[とうばん]', '当番[とうばん]'],
        ],
        0,
        [
          ['Benar! 本人以外には berarti selain orang yang bersangkutan sendiri.', 'Correct! 本人以外には means to anyone other than the person themselves.'],
          ['職場 berarti tempat kerja.', '職場 means workplace.'],
          ['役割 berarti peran.', '役割 means role.'],
          ['当番 berarti petugas piket.', '当番 means duty monitor.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V628',
    meaning: ['kerja sama; bantuan kolaboratif', 'cooperation; collaboration'],
    usage: [
      'Menyatakan saling membantu demi tujuan bersama (〜に協力する = bekerja sama dalam ..., ご協力ありがとうございます = terima kasih atas kerja samanya).',
      'Expresses working together toward a shared goal (〜に協力する = cooperate in ..., ご協力ありがとうございます = thank you for your cooperation).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'アンケート調査[ちょうさ]に協力[きょうりょく]する', translation: ['berpartisipasi/bekerja sama mengisi survei', 'to cooperate with a questionnaire survey'] },
        { ja: '節電[せつでん]へのご協力[きょうりょく]をお願[ねが]いする', translation: ['memohon kerja sama penghematan listrik', 'to ask for cooperation in saving electricity'] },
      ],
      kanjiLinks: [
        { character: '協', meaning: ['bekerja sama', 'cooperate'] },
        { character: '力', meaning: ['tenaga; daya', 'power; strength'] },
      ],
    },
    examples: [
      {
        context: ['Pengumuman stasiun', 'Station announcement'],
        ja: 'ホームの安全[あんぜん]のため、歩[ある]きスマホを控[ひか]えるようご協力[きょうりょく]をお願[ねが]いします。',
        translation: ['Demi keselamatan peron, mohon kerja samanya untuk tidak berjalan sambil melihat ponsel.', 'For platform safety, we ask for your cooperation in refraining from walking while looking at your phone.'],
      },
      {
        context: ['Bakti sosial', 'Community cleanup'],
        ja: '近所[きんじょ]の住民[じゅうみん]がみんなで協力[きょうりょく]して、公園[こうえん]の落[お]ち葉[ば]をきれいに掃除[そうじ]しました。',
        translation: ['Warga sekitar bekerja sama membersihkan daun-daun gugur di taman sampai bersih.', 'Neighbors all worked together to sweep the fallen leaves in the park clean.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 協力[きょうりょく].', 'Choose the correct reading for 協力[きょうりょく].'],
        '協力[きょうりょく]',
        [
          ['きょうりょく', 'きょうりょく'],
          ['きょうりき', 'きょうりき'],
          ['ごうりょく', 'ごうりょく'],
          ['きょうちから', 'きょうちから'],
        ],
        0,
        [
          ['Benar! 協力 dibaca きょうりょく.', 'Correct! 協力 is read きょうりょく.'],
          ['力 pada kata ini dibaca りょく, bukan りき.', '力 is read りょく here, not りき.'],
          ['協 dibaca きょう, bukan ごう.', '協 is read きょう, not ごう.'],
          ['Kata majemuk ini memakai on-yomi りょく.', 'This compound uses the on-yomi りょく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Di papan tempat sampah gedung tertulis ucapan terima kasih kepada pengunjung atas kerja sama memilah sampah. Lengkapi kalimatnya.', 'A sign above the recycling bins thanks visitors for cooperating with trash sorting. Complete the sentence.'],
        'いつもごみの分別[ぶんべつ]にご（　）いただき、ありがとうございます。',
        [
          ['協力[きょうりょく]', '協力[きょうりょく]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
          ['監督[かんとく]', '監督[かんとく]'],
          ['教育[きょういく]', '教育[きょういく]'],
        ],
        0,
        [
          ['Benar! ご協力いただきありがとうございます adalah ungkapan sopan baku untuk berterima kasih atas kerja sama.', 'Correct! ご協力いただきありがとうございます is the standard polite way to thank people for their cooperation.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
          ['監督 berarti pengawasan.', '監督 means supervision.'],
          ['教育 berarti pendidikan.', '教育 means education.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V629',
    meaning: ['merawat; mengurus (hewan, tanaman, anak, orang sakit)', 'to look after; to take care of (pets, plants, children, the sick)'],
    usage: [
      'Frasa verba berpartikel の (〜の世話をする): merawat kebutuhan sehari-hari anak kecil, lansia, hewan peliharaan, atau tanaman secara langsung.',
      'Verb phrase taking の (〜の世話をする): directly looking after the daily needs of young children, elderly relatives, pets, or plants.',
    ],
    guide: {
      pos: 'verb-3',
      transitivity: 'transitive',
      conjugations: {
        masu: '世話[せわ]をします',
        te: '世話[せわ]をして',
        nai: '世話[せわ]をしない',
      },
      collocations: [
        { ja: '幼[おさな]い弟[おとうと]の世話[せわ]をする', translation: ['mengurus adik laki-laki yang masih kecil', 'to look after a young brother'] },
        { ja: '飼[か]っている金魚[きんぎょ]の世話[せわ]をする', translation: ['merawat ikan mas peliharaan', 'to take care of pet goldfish'] },
      ],
      kanjiLinks: [
        { character: '世', meaning: ['dunia; kehidupan', 'world'] },
        { character: '話', meaning: ['urusan; bicara', 'affair; talk'] },
      ],
    },
    examples: [
      {
        context: ['Peliharaan kelas', 'Class pet'],
        ja: '小学生[しょうがくせい]のころ、教室[きょうしつ]で飼[か]っていたウサギの世話[せわ]をするのが好[す]きでした。',
        translation: ['Waktu SD, saya suka merawat kelinci yang dipelihara di kelas.', 'In elementary school, I loved taking care of the rabbit kept in our classroom.'],
      },
      {
        context: ['Merawat orang sakit', 'Caring for someone sick'],
        ja: '熱[ねつ]を出[だ]して寝[ね]ている妹[いもうと]の世話[せわ]をして、おかゆを作[つく]ってあげました。',
        translation: ['Saya merawat adik perempuan yang terbaring demam dan membuatkannya bubur.', 'I took care of my younger sister who was in bed with a fever and made rice porridge for her.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih partikel yang tepat untuk menghubungkan objek dengan 世話[せわ]をする.', 'Choose the right particle to link the recipient of care with 世話[せわ]をする.'],
        '留守[るす]の間[あいだ]、犬[いぬ]（　）世話[せわ]をします。',
        [
          ['の', 'の'],
          ['を', 'を'],
          ['で', 'で'],
          ['から', 'から'],
        ],
        0,
        [
          ['Benar! Karena 世話 adalah nomina di dalam frasa 世話をする, gunakan の: 犬の世話をする.', 'Correct! Since 世話 is a noun inside 世話をする, use の: 犬の世話をする.'],
          ['Tidak boleh memakai を dua kali (犬を世話をする salah).', 'You cannot use double を (犬を世話をする is ungrammatical).'],
          ['で menandai tempat atau alat, bukan objek perawatan.', 'で marks location or means, not the one cared for.'],
          ['から menandai titik asal.', 'から marks a starting point.'],
        ],
        { skill: 'form' },
      ),
      bilingualQ(
        ['Tetangga menitipkan tanaman potnya saat ia pergi berlibur selama lima hari. Lengkapi kalimatnya.', 'A neighbor asks you to care for their potted plants while they travel for five days. Complete the sentence.'],
        '隣[となり]の人[ひと]が旅行[りょこう]中[ちゅう]なので、毎日[まいにち]庭[にわ]の花[はな]に水[みず]をやって（　）。',
        [
          ['世話[せわ]をしています', '世話[せわ]をしています'],
          ['さぼっています', 'さぼっています'],
          ['強制[きょうせい]しています', '強制[きょうせい]しています'],
          ['同意[どうい]しています', '同意[どうい]しています'],
        ],
        0,
        [
          ['Benar! 世話をしています menyatakan sedang merawat tanaman.', 'Correct! 世話をしています expresses taking care of the plants.'],
          ['さぼっています berarti sedang membolos.', 'さぼっています means slacking off.'],
          ['強制しています berarti sedang memaksa.', '強制しています means forcing.'],
          ['同意しています berarti menyetujui.', '同意しています means agreeing.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V630',
    meaning: ['pendidikan; pengajaran; pelatihan', 'education; schooling; training'],
    usage: [
      'Menyebut sistem pendidikan formal (義務教育 = wajib belajar, 教育を受ける = mengenyam pendidikan) maupun pelatihan karyawan di perusahaan (新人教育).',
      'Refers both to formal schooling (義務教育 = compulsory education, 教育を受ける = receive an education) and workplace training (新人教育 = new-hire training).',
    ],
    guide: {
      pos: 'noun',
      collocations: [
        { ja: 'すべての子[こ]どもが平等[びょうどう]に教育[きょういく]を受[う]ける', translation: ['semua anak mengenyam pendidikan secara setara', 'all children receive an education equally'] },
        { ja: '社員[しゃいん]教育[きょういく]に力[ちから]を入[い]れる', translation: ['memfokuskan perhatian pada pelatihan karyawan', 'to invest heavily in employee training'] },
      ],
      kanjiLinks: [
        { character: '教', meaning: ['mengajar', 'teach'] },
        { character: '育', meaning: ['membesarkan; membina', 'nurture; raise'] },
      ],
    },
    examples: [
      {
        context: ['Kebijakan publik', 'Public policy'],
        ja: '日本[にほん]では小学校[しょうがっこう]六年間[ろくねんかん]と中学校[ちゅうがっこう]三年間[さんねんかん]が義務[ぎむ]教育[きょういく]です。',
        translation: ['Di Jepang, enam tahun SD dan tiga tahun SMP merupakan pendidikan wajib.', 'In Japan, six years of elementary school and three years of junior high school are compulsory education.'],
      },
      {
        context: ['Pelatihan perusahaan', 'Company training'],
        ja: 'この会社[かいしゃ]は新人[しんじん]教育[きょういく]の制度[せいど]が整[ととの]っているので、未経験[みけいけん]でも安心[あんしん]です。',
        translation: ['Perusahaan ini memiliki sistem pelatihan karyawan baru yang tertata, sehingga pemula pun merasa tenang.', 'This company has a solid new-hire training system, so even beginners can feel at ease.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih bacaan yang tepat untuk 教育[きょういく].', 'Choose the correct reading for 教育[きょういく].'],
        '教育[きょういく]',
        [
          ['きょういく', 'きょういく'],
          ['きょうそだ', 'きょうそだ'],
          ['ぎょういく', 'ぎょういく'],
          ['きょいく', 'きょいく'],
        ],
        0,
        [
          ['Benar! 教育 dibaca きょういく.', 'Correct! 教育 is read きょういく.'],
          ['育 pada kata majemuk ini memakai on-yomi いく.', '育 uses the on-yomi いく in this compound.'],
          ['教 dibaca tanpa dakuten きょう.', '教 is unvoiced きょう.'],
          ['Vokal panjang きょう diperlukan: きょういく.', 'The long vowel きょう is required: きょういく.'],
        ],
        { hideFurigana: true, skill: 'form' },
      ),
      bilingualQ(
        ['Wali kota mengumumkan program beasiswa baru untuk meningkatkan mutu sekolah di daerahnya. Lengkapi kalimatnya.', 'The mayor announces a new scholarship program to improve schooling in the city. Complete the sentence.'],
        '将来[しょうらい]を担[にな]う子供[こども]たちのために、地域[ちいき]の（　）環境[かんきょう]をさらに充実[じゅうじつ]させます。',
        [
          ['教育[きょういく]', '教育[きょういく]'],
          ['家事[かじ]', '家事[かじ]'],
          ['当番[とうばん]', '当番[とうばん]'],
          ['強制[きょうせい]', '強制[きょうせい]'],
        ],
        0,
        [
          ['Benar! 教育環境 berarti lingkungan pendidikan.', 'Correct! 教育環境 means educational environment.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['当番 berarti petugas piket.', '当番 means duty monitor.'],
          ['強制 berarti pemaksaan.', '強制 means coercion.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
