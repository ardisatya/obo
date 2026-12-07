// JLPT N5 Unit 16 — Keinginan dan tujuan (Wishes and Goals)
// Single-source bilingual authored module (40 items: V601–V640).
import { bilingualQ } from '../bilingual-unit.mjs';

export default [
  {
    id: 'V601',
    meaning: ['mimpi; cita-cita', 'dream; aspiration'],
    usage: [
      'Memiliki dua arti: cita-cita masa depan (将来の夢 = cita-cita masa depan) dan mimpi saat tidur (夢を見る = bermimpi waktu tidur).',
      'Means both a future aspiration (将来の夢 = dream for the future) and a dream while sleeping (夢を見る = to have a dream).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '将来[しょうらい]の夢[ゆめ]', translation: ['cita-cita masa depan', 'dream for the future'] },
        { ja: '夢[ゆめ]をかなえる', translation: ['mewujudkan mimpi', 'to make a dream come true'] },
      ],
      kanjiLinks: [{ character: '夢', meaning: ['mimpi', 'dream'] }],
    },
    examples: [
      {
        context: ['Berbicara tentang masa depan', 'Talking about the future'],
        ja: '私[わたし]の夢[ゆめ]は、いつか自分[じぶん]のカフェを開[ひら]くことです。',
        translation: ['Cita-cita saya adalah membuka kafe sendiri suatu hari nanti.', 'My dream is to open my own café someday.'],
      },
      {
        context: ['Mimpi saat tidur', 'Dreaming at night'],
        ja: 'きのうの夜[よる]、空[そら]を飛[と]ぶおもしろい夢[ゆめ]を見[み]ました。',
        translation: ['Semalam saya bermimpi seru sedang terbang di langit.', 'Last night I had a fun dream about flying in the sky.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 夢[ゆめ].', 'Choose the right meaning for 夢[ゆめ].'],
        '夢[ゆめ]',
        [
          ['mimpi; cita-cita', 'dream'],
          ['alasan', 'reason'],
          ['budaya', 'culture'],
          ['dunia', 'world'],
        ],
        0,
        [
          ['Benar! 夢[ゆめ] berarti mimpi atau cita-cita.', 'Correct! 夢[ゆめ] means dream.'],
          ['Alasan adalah 理由[りゆう].', 'Reason is 理由[りゆう].'],
          ['Budaya adalah 文化[ぶんか].', 'Culture is 文化[ぶんか].'],
          ['Dunia adalah 世界[せかい].', 'World is 世界[せかい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang cita-cita sejak kecil berikut.', 'Complete this sentence about a childhood dream.'],
        '小[ちい]さいころからの（　）だった医者[いしゃ]になるために勉強[べんきょう]しています。',
        [
          ['夢[ゆめ]', '夢[ゆめ]'],
          ['家事[かじ]', '家事[かじ]'],
          ['理由[りゆう]', '理由[りゆう]'],
          ['習慣[しゅうかん]', '習慣[しゅうかん]'],
        ],
        0,
        [
          ['Tepat! 小さいころからの夢 berarti cita-cita sejak kecil.', 'Correct! 小さいころからの夢 means childhood dream.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['理由 berarti alasan.', '理由 means reason.'],
          ['習慣 berarti kebiasaan.', '習慣 means custom/habit.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V602',
    meaning: ['harapan; keinginan', 'hope; wish; preference'],
    usage: [
      'Menyebut harapan akan masa depan yang cerah (希望を持つ) maupun pilihan yang diinginkan dalam formulir/wawancara (ご希望の時間 "waktu yang diinginkan").',
      'Refers both to hope for the future (希望を持つ) and a requested preference on forms or in interviews (ご希望の時間 "preferred time").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '希望[きぼう]を持[も]つ', translation: ['memiliki harapan', 'to have hope'] },
        { ja: 'ご希望[きぼう]の日時[にちじ]', translation: ['tanggal & waktu yang diinginkan', 'preferred date and time'] },
      ],
      kanjiLinks: [
        { character: '希', meaning: ['harapan; langka', 'hope; rare'] },
        { character: '望', meaning: ['mengharapkan; memandang', 'wish; look toward'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara kerja', 'Job interview'],
        ja: '希望[きぼう]の会社[かいしゃ]に就職[しゅうしょく]できて、とてもうれしいです。',
        translation: ['Saya sangat senang bisa diterima bekerja di perusahaan yang saya harapkan.', 'I am very happy that I got a job at the company I hoped for.'],
      },
      {
        context: ['Mengisi formulir', 'Filling out a form'],
        ja: 'もしご希望[きぼう]があれば、こちらに書[か]いてください。',
        translation: ['Jika ada permintaan atau keinginan khusus, silakan tulis di sini.', 'If you have any preferences, please write them here.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 希望[きぼう].', 'Choose the right meaning for 希望[きぼう].'],
        '希望[きぼう]',
        [
          ['harapan; keinginan', 'hope; wish'],
          ['target; sasaran', 'goal; target'],
          ['alasan', 'reason'],
          ['kehidupan', 'life'],
        ],
        0,
        [
          ['Benar! 希望[きぼう] berarti harapan atau keinginan.', 'Correct! 希望[きぼう] means hope or wish.'],
          ['Target adalah 目標[もくひょう].', 'Goal/target is 目標[もくひょう].'],
          ['Alasan adalah 理由[りゆう].', 'Reason is 理由[りゆう].'],
          ['Kehidupan adalah 生活[せいかつ].', 'Life is 生活[せいかつ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang melangkah ke tahun baru dengan penuh harapan berikut.', 'Complete this sentence about starting a new year with hope.'],
        '新[あたら]しい年[とし]を大[おお]きな（　）を持[も]って迎[むか]えたいです。',
        [
          ['希望[きぼう]', '希望[きぼう]'],
          ['家事[かじ]', '家事[かじ]'],
          ['英語[えいご]', '英語[えいご]'],
          ['外国[がいこく]', '外国[がいこく]'],
        ],
        0,
        [
          ['Tepat! 希望を持つ berarti menyimpan/memiliki harapan.', 'Correct! 希望を持つ means to hold hope.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['英語 berarti bahasa Inggris.', '英語 means English.'],
          ['外国 berarti luar negeri.', '外国 means foreign country.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V603',
    meaning: ['target; tujuan; sasaran', 'goal; target; objective'],
    usage: [
      'Menyebut target konkret yang ingin dicapai (misalnya lulus JLPT N4 atau menabung jumlah tertentu), bukan tujuan lokasi wisata (tujuan wisata adalah 目的地 もくてきち).',
      'Refers to a concrete goal or target you aim to achieve (e.g., passing an exam), NOT a travel destination (which is 目的地).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '今年[ことし]の目標[もくひょう]', translation: ['target tahun ini', 'this year’s goal'] },
        { ja: '目標[もくひょう]を決[き]める', translation: ['menentukan target', 'to set a goal'] },
      ],
      kanjiLinks: [
        { character: '目', meaning: ['mata; sasaran', 'eye; aim'] },
        { character: '標', meaning: ['tanda; patokan', 'mark; target'] },
      ],
    },
    examples: [
      {
        context: ['Target belajar', 'Study goal'],
        ja: '今年[ことし]の目標[もくひょう]はＪＬＰＴのＮ５に合格[ごうかく]することです。',
        translation: ['Target saya tahun ini adalah lulus ujian JLPT N5.', 'My goal this year is to pass JLPT N5.'],
      },
      {
        context: ['Menjaga semangat', 'Staying motivated'],
        ja: '高[たか]い目標[もくひょう]に向[む]かって毎日[まいにち]頑張[がんば]っています。',
        translation: ['Saya berusaha keras setiap hari menuju target yang tinggi.', 'I am working hard every day toward a high goal.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 目標[もくひょう].', 'Choose the right meaning for 目標[もくひょう].'],
        '目標[もくひょう]',
        [
          ['target; sasaran; tujuan', 'goal; target; objective'],
          ['alasan', 'reason'],
          ['kebiasaan', 'custom'],
          ['studi di luar negeri', 'study abroad'],
        ],
        0,
        [
          ['Benar! 目標[もくひょう] berarti target atau sasaran.', 'Correct! 目標[もくひょう] means goal or target.'],
          ['Alasan adalah 理由[りゆう].', 'Reason is 理由[りゆう].'],
          ['Kebiasaan adalah 習慣[しゅうかん].', 'Custom is 習慣[しゅうかん].'],
          ['Studi di luar negeri adalah 留学[りゅうがく].', 'Study abroad is 留学[りゅうがく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menetapkan target belajar setiap bulan berikut.', 'Complete this sentence about setting monthly study goals.'],
        '毎月[まいつき]のはじめに、小[ちい]さい（　）を三[みっ]つ決[き]めています。',
        [
          ['目標[もくひょう]', '目標[もくひょう]'],
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['世界[せかい]', '世界[せかい]'],
          ['一日[いちにち]', '一日[いちにち]'],
        ],
        0,
        [
          ['Tepat! 目標を決める berarti menetapkan target/tujuan.', 'Correct! 目標を決める means to set a goal.'],
          ['文化 berarti budaya.', '文化 means culture.'],
          ['世界 berarti dunia.', '世界 means world.'],
          ['一日 berarti satu hari.', '一日 means one day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V604',
    meaning: ['alasan; sebab', 'reason; cause'],
    usage: [
      'Menyebut alasan mengapa melakukan sesuatu (日本語を勉強する理由 = alasan belajar bahasa Jepang). Sering muncul bersama 聞く (menanyakan alasan) atau 説明する (menjelaskan alasan).',
      'Refers to the reason for doing something (日本語を勉強する理由 = reason for studying Japanese). Pairs with 聞く (ask the reason) and 説明する (explain the reason).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '理由[りゆう]を聞[き]く', translation: ['menanyakan alasannya', 'to ask the reason'] },
        { ja: '遅[おく]れた理由[りゆう]', translation: ['alasan terlambat', 'reason for being late'] },
      ],
      kanjiLinks: [
        { character: '理', meaning: ['logika; prinsip', 'reason; logic'] },
        { character: '由', meaning: ['asal; sebab', 'cause; origin'] },
      ],
    },
    examples: [
      {
        context: ['Motivasi belajar', 'Study motivation'],
        ja: '日本[にほん]へ留学[りゅうがく]したい理由[りゆう]を先生[せんせい]に話[はな]しました。',
        translation: ['Saya menceritakan kepada guru alasan saya ingin kuliah di Jepang.', 'I told my teacher the reason I want to study abroad in Japan.'],
      },
      {
        context: ['Keterlambatan', 'Explaining lateness'],
        ja: '電車[でんしゃ]が止[と]まったのが、遅[おく]れた理由[りゆう]です。',
        translation: ['Kereta berhenti adalah alasan saya terlambat.', 'The train stopping is the reason I was late.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 理由[りゆう].', 'Choose the right meaning for 理由[りゆう].'],
        '理由[りゆう]',
        [
          ['alasan; sebab', 'reason'],
          ['masa depan', 'future'],
          ['harapan', 'hope'],
          ['mimpi', 'dream'],
        ],
        0,
        [
          ['Benar! 理由[りゆう] berarti alasan atau sebab.', 'Correct! 理由[りゆう] means reason.'],
          ['Masa depan adalah 将来[しょうらい] / 未来[みらい].', 'Future is 将来[しょうらい] / 未来[みらい].'],
          ['Harapan adalah 希望[きぼう].', 'Hope is 希望[きぼう].'],
          ['Mimpi adalah 夢[ゆめ].', 'Dream is 夢[ゆめ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang alasan memilih jurusan tersebut berikut.', 'Complete this question asking why someone chose that university.'],
        'その大学[だいがく]を選[えら]んだ（　）を教[おし]えてください。',
        [
          ['理由[りゆう]', '理由[りゆう]'],
          ['生活[せいかつ]', '生活[せいかつ]'],
          ['習慣[しゅうかん]', '習慣[しゅうかん]'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Tepat! 選んだ理由 berarti alasan memilih.', 'Correct! 選んだ理由 means the reason for choosing.'],
          ['生活 berarti kehidupan.', '生活 means daily life.'],
          ['習慣 berarti kebiasaan.', '習慣 means custom.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V605',
    meaning: ['masa depan (pribadi / karier)', 'future (personal / foreseeable future)'],
    usage: [
      'Menyebut masa depan diri sendiri, karier, keluarga, atau rencana beberapa tahun ke depan (将来の夢, 将来日本に住みたい). Untuk masa depan yang sangat jauh atau berskala dunia/teknologi, 未来 lebih umum.',
      'Refers to one’s personal future, career, or the foreseeable years ahead (将来の夢, 将来日本に住みたい). For the distant future or humanity/technology, 未来 is preferred.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '将来[しょうらい]の仕事[しごと]', translation: ['pekerjaan di masa depan', 'future job / career'] },
        { ja: '将来[しょうらい]について考[かんが]える', translation: ['memikirkan masa depan', 'to think about the future'] },
      ],
      nuance: [
        {
          compareTerm: '未来',
          compareReading: 'みらい',
          diff: [
            '将来 merujuk pada masa depan pribadi yang realistis dan dapat direncanakan (karier, tempat tinggal); 未来 merujuk pada masa depan jauh, generasi mendatang, atau dunia/teknologi.',
            '将来 is your personal, plannable future (career, life); 未来 is the broader or distant future (the world, society, sci-fi).',
          ],
        },
      ],
      kanjiLinks: [{ character: '来', meaning: ['datang', 'come'] }],
    },
    examples: [
      {
        context: ['Cita-cita karier', 'Career plan'],
        ja: '将来[しょうらい]、日本[にほん]の会社[かいしゃ]で働[はたら]きたいと思[おも]っています。',
        translation: ['Di masa depan, saya ingin bekerja di perusahaan Jepang.', 'In the future, I want to work at a Japanese company.'],
      },
      {
        context: ['Berdiskusi dengan orang tua', 'Talking with parents'],
        ja: '大学[だいがく]を卒業[そつぎょう]したあとの将来[しょうらい]について両親[りょうしん]と話[はな]しました。',
        translation: ['Saya berbicara dengan orang tua tentang masa depan setelah lulus kuliah.', 'I talked with my parents about my future after graduating from university.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 将来[しょうらい].', 'Choose the right meaning for 将来[しょうらい].'],
        '将来[しょうらい]',
        [
          ['masa depan (pribadi/karier)', 'future (personal/career)'],
          ['alasan', 'reason'],
          ['mahasiswa', 'university student'],
          ['dunia', 'world'],
        ],
        0,
        [
          ['Benar! 将来[しょうらい] berarti masa depan pribadi/karier.', 'Correct! 将来[しょうらい] means one’s future.'],
          ['Alasan adalah 理由[りゆう].', 'Reason is 理由[りゆう].'],
          ['Mahasiswa adalah 大学生[だいがくせい].', 'University student is 大学生[だいがくせい].'],
          ['Dunia adalah 世界[せかい].', 'World is 世界[せかい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang profesi impian di masa depan berikut.', 'Complete this question asking what someone wants to become in the future.'],
        '（　）は何[なに]になりたいですか。',
        [
          ['将来[しょうらい]', '将来[しょうらい]'],
          ['一日[いちにち]', '一日[いちにち]'],
          ['家事[かじ]', '家事[かじ]'],
          ['中国語[ちゅうごくご]', '中国語[ちゅうごくご]'],
        ],
        0,
        [
          ['Tepat! 将来は何になりたいですか berarti di masa depan ingin menjadi apa.', 'Correct! 将来は何になりたいですか means what do you want to be in the future.'],
          ['一日 berarti satu hari.', '一日 means one day.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['中国語 berarti bahasa Mandarin.', '中国語 means Chinese language.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V606',
    meaning: ['masa depan (jauh / dunia)', 'the future; distant future'],
    usage: [
      'Gabungan 未 (belum) + 来 (datang). Dipakai untuk masa depan umat manusia, teknologi, anak-anak, atau harapan besar yang membentang jauh ke depan (明るい未来 "masa depan cerah").',
      'Compound of 未 (not yet) + 来 (come). Used for the future of humanity, technology, children, or a bright abstract future (明るい未来 "a bright future").',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '明[あか]るい未来[みらい]', translation: ['masa depan yang cerah', 'a bright future'] },
        { ja: '未来[みらい]の世界[せかい]', translation: ['dunia masa depan', 'the world of the future'] },
      ],
      kanjiLinks: [
        { character: '未', meaning: ['belum', 'not yet'] },
        { character: '来', meaning: ['datang', 'come'] },
      ],
    },
    examples: [
      {
        context: ['Film fiksi ilmiah', 'Sci-fi movie'],
        ja: '百年後[ひゃくねんご]の未来[みらい]を描[えが]いた映画[えいが]を見[み]ました。',
        translation: ['Saya menonton film yang menggambarkan masa depan seratus tahun mendatang.', 'I watched a movie depicting the future a hundred years from now.'],
      },
      {
        context: ['Harapan untuk generasi muda', 'For the next generation'],
        ja: '子[こ]どもたちの明[あか]るい未来[みらい]を願[ねが]っています。',
        translation: ['Saya mendoakan masa depan yang cerah bagi anak-anak.', 'I wish for a bright future for the children.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 未来[みらい].', 'Choose the right meaning for 未来[みらい].'],
        '未来[みらい]',
        [
          ['masa depan (jauh/dunia)', 'the future; distant future'],
          ['kebiasaan', 'custom'],
          ['bahasa asing', 'foreign language'],
          ['pekerjaan rumah', 'housework'],
        ],
        0,
        [
          ['Benar! 未来[みらい] berarti masa depan (khususnya yang luas/jauh).', 'Correct! 未来[みらい] means the future / distant future.'],
          ['Kebiasaan adalah 習慣[しゅうかん].', 'Custom is 習慣[しゅうかん].'],
          ['Bahasa asing adalah 外国語[がいこくご].', 'Foreign language is 外国語[がいこくご].'],
          ['Pekerjaan rumah adalah 家事[かじ].', 'Housework is 家事[かじ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang teknologi kota masa depan berikut.', 'Complete this sentence about futuristic city technology.'],
        'ロボットと人[ひと]が一緒[いっしょ]に暮[く]らす（　）の町[まち]を想像[そうぞう]してみました。',
        [
          ['未来[みらい]', '未来[みらい]'],
          ['理由[りゆう]', '理由[りゆう]'],
          ['就職[しゅうしょく]', '就職[しゅうしょく]'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Tepat! 未来の町 berarti kota masa depan.', 'Correct! 未来の町 means a city of the future.'],
          ['理由 berarti alasan.', '理由 means reason.'],
          ['就職 berarti mulai bekerja.', '就職 means getting a job.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V607',
    meaning: ['bahasa Jepang', 'Japanese language'],
    usage: [
      'Pola pembentukan nama bahasa dalam bahasa Jepang sangat teratur: 〈nama negara〉 + 語 (ご). Contoh: 日本語 (bahasa Jepang), インドネシア語 (bahasa Indonesia).',
      'Language names follow the regular pattern 〈country〉 + 語 (ご), such as 日本語 (Japanese) and フランス語 (French).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]が上手[じょうず]', translation: ['pandai berbahasa Jepang', 'good at Japanese'] },
        { ja: '日本語[にほんご]で話[はな]す', translation: ['berbicara dalam bahasa Jepang', 'to speak in Japanese'] },
      ],
      kanjiLinks: [
        { character: '日', meaning: ['matahari; hari', 'sun; day'] },
        { character: '本', meaning: ['asal; buku', 'origin; book'] },
        { character: '語', meaning: ['bahasa', 'language'] },
      ],
    },
    examples: [
      {
        context: ['Target belajar', 'Learning goal'],
        ja: 'もっと自然[しぜん]な日本語[にほんご]が話[はな]せるようになりたいです。',
        translation: ['Saya ingin bisa berbicara bahasa Jepang dengan lebih alami.', 'I want to become able to speak more natural Japanese.'],
      },
      {
        context: ['Di kelas', 'In class'],
        ja: '毎日[まいにち]三十分[さんじゅっぷん]ずつ日本語[にほんご]の勉強[べんきょう]を続[つづ]けています。',
        translation: ['Setiap hari saya terus belajar bahasa Jepang tiga puluh menit.', 'I continue studying Japanese for thirty minutes every day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 日本語[にほんご].', 'Choose the right meaning for 日本語[にほんご].'],
        '日本語[にほんご]',
        [
          ['bahasa Jepang', 'Japanese language'],
          ['bahasa Inggris', 'English language'],
          ['bahasa Mandarin', 'Chinese language'],
          ['luar negeri', 'foreign country'],
        ],
        0,
        [
          ['Benar! 日本語[にほんご] berarti bahasa Jepang.', 'Correct! 日本語[にほんご] means the Japanese language.'],
          ['Bahasa Inggris adalah 英語[えいご].', 'English is 英語[えいご].'],
          ['Bahasa Mandarin adalah 中国語[ちゅうごくご].', 'Chinese is 中国語[ちゅうごくご].'],
          ['Luar negeri adalah 外国[がいこく].', 'Foreign country is 外国[がいこく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menulis buku harian dalam bahasa Jepang berikut.', 'Complete this sentence about keeping a diary in Japanese.'],
        '語彙[ごい]を増[ふ]やすために、毎晩[まいばん]（　）で日記[にっき]を書[か]いています。',
        [
          ['日本語[にほんご]', '日本語[にほんご]'],
          ['外国[がいこく]', '外国[がいこく]'],
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['目標[もくひょう]', '目標[もくひょう]'],
        ],
        0,
        [
          ['Tepat! 日本語で日記を書く berarti menulis buku harian dalam bahasa Jepang.', 'Correct! 日本語で日記を書く means to write a diary in Japanese.'],
          ['外国 berarti luar negeri.', '外国 means foreign country.'],
          ['文化 berarti budaya.', '文化 means culture.'],
          ['目標 berarti target.', '目標 means goal.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V608',
    meaning: ['bahasa Inggris', 'English language'],
    usage: [
      'Gabungan 英 (singkatan tradisional untuk Inggris) + 語 (bahasa). Perhatikan: negara Inggris disebut イギリス, tetapi bahasanya adalah 英語 (えいご), bukan イギリス語.',
      'Compound of 英 (traditional kanji for England) + 語 (language). Note that the country is イギリス, while the language is 英語 (えいご).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '英語[えいご]を話[はな]す', translation: ['berbicara bahasa Inggris', 'to speak English'] },
        { ja: '英語[えいご]の辞書[じしょ]', translation: ['kamus bahasa Inggris', 'English dictionary'] },
      ],
      kanjiLinks: [
        { character: '英', meaning: ['Inggris; unggul', 'England; distinguished'] },
        { character: '語', meaning: ['bahasa', 'language'] },
      ],
    },
    examples: [
      {
        context: ['Di pekerjaan', 'At work'],
        ja: '仕事[しごと]で英語[えいご]のメールを書[か]くことが増[ふ]えました。',
        translation: ['Kesempatan menulis surel berbahasa Inggris di kantor semakin banyak.', 'I have been writing more emails in English at work.'],
      },
      {
        context: ['Belajar bahasa', 'Studying languages'],
        ja: '彼[かれ]は英語[えいご]も日本語[にほんご]も上手[じょうず]に話[はな]せます。',
        translation: ['Dia bisa berbicara bahasa Inggris dan bahasa Jepang dengan lancar.', 'He can speak both English and Japanese fluently.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 英語[えいご].', 'Choose the right meaning for 英語[えいご].'],
        '英語[えいご]',
        [
          ['bahasa Inggris', 'English language'],
          ['bahasa Jepang', 'Japanese language'],
          ['bahasa Mandarin', 'Chinese language'],
          ['bahasa asing', 'foreign language'],
        ],
        0,
        [
          ['Benar! 英語[えいご] berarti bahasa Inggris.', 'Correct! 英語[えいご] means English.'],
          ['Bahasa Jepang adalah 日本語[にほんご].', 'Japanese is 日本語[にほんご].'],
          ['Bahasa Mandarin adalah 中国語[ちゅうごくご].', 'Chinese is 中国語[ちゅうごくご].'],
          ['Bahasa asing adalah 外国語[がいこくご].', 'Foreign language is 外国語[がいこくご].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menonton film Hollywood tanpa teks terjemahan berikut.', 'Complete this sentence about watching movies in English.'],
        '字幕[じまく]なしで（　）の映画[えいが]を分[わ]かるようになりたいです。',
        [
          ['英語[えいご]', '英語[えいご]'],
          ['留学[りゅうがく]', '留学[りゅうがく]'],
          ['社会人[しゃかいじん]', '社会人[しゃかいじん]'],
          ['世界[せかい]', '世界[せかい]'],
        ],
        0,
        [
          ['Tepat! 英語の映画 berarti film berbahasa Inggris.', 'Correct! 英語の映画 means English-language movies.'],
          ['留学 berarti studi di luar negeri.', '留学 means study abroad.'],
          ['社会人 berarti pekerja dewasa.', '社会人 means working adult.'],
          ['世界 berarti dunia.', '世界 means world.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V609',
    meaning: ['bahasa Mandarin; bahasa Tionghoa', 'Chinese language; Mandarin'],
    usage: [
      'Gabungan 中国 (Tiongkok) + 語 (bahasa). Mengikuti pola teratur 〈negara〉 + 語. Dipakai untuk menyebut bahasa Tionghoa/Mandarin secara umum.',
      'Compound of 中国 (China) + 語 (language), following the regular 〈country〉 + 語 pattern for Chinese/Mandarin.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '中国語[ちゅうごくご]を習[なら]う', translation: ['belajar bahasa Mandarin', 'to learn Chinese'] },
        { ja: '中国語[ちゅうごくご]の先生[せんせい]', translation: ['guru bahasa Mandarin', 'Chinese teacher'] },
      ],
      kanjiLinks: [
        { character: '中', meaning: ['tengah', 'middle'] },
        { character: '国', meaning: ['negara', 'country'] },
        { character: '語', meaning: ['bahasa', 'language'] },
      ],
    },
    examples: [
      {
        context: ['Kuliah bahasa', 'University course'],
        ja: '大学[だいがく]で第二[だいに]外国語[がいこくご]として中国語[ちゅうごくご]を選[えら]びました。',
        translation: ['Di universitas saya memilih bahasa Mandarin sebagai bahasa asing kedua.', 'I chose Chinese as my second foreign language at university.'],
      },
      {
        context: ['Bertanya kemampuan', 'Asking about ability'],
        ja: '彼女[かのじょ]は中国語[ちゅうごくご]が少[すこ]しできます。',
        translation: ['Dia bisa berbahasa Mandarin sedikit.', 'She knows a little Chinese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 中国語[ちゅうごくご].', 'Choose the right meaning for 中国語[ちゅうごくご].'],
        '中国語[ちゅうごくご]',
        [
          ['bahasa Mandarin; bahasa Tionghoa', 'Chinese language'],
          ['bahasa Inggris', 'English language'],
          ['bahasa Jepang', 'Japanese language'],
          ['dunia', 'world'],
        ],
        0,
        [
          ['Benar! 中国語[ちゅうごくご] berarti bahasa Mandarin/Tionghoa.', 'Correct! 中国語[ちゅうごくご] means Chinese.'],
          ['Bahasa Inggris adalah 英語[えいご].', 'English is 英語[えいご].'],
          ['Bahasa Jepang adalah 日本語[にほんご].', 'Japanese is 日本語[にほんご].'],
          ['Dunia adalah 世界[せかい].', 'World is 世界[せかい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang berlatih nada pelafalan bahasa Mandarin berikut.', 'Complete this sentence about practicing Chinese pronunciation.'],
        '発音[はつおん]が難[むずか]しいですが、（　）の勉強[べんきょう]はとてもおもしろいです。',
        [
          ['中国語[ちゅうごくご]', '中国語[ちゅうごくご]'],
          ['家事[かじ]', '家事[かじ]'],
          ['大学生[だいがくせい]', '大学生[だいがくせい]'],
          ['夢[ゆめ]', '夢[ゆめ]'],
        ],
        0,
        [
          ['Tepat! Pelafalan (発音) berkaitan dengan bahasa seperti 中国語.', 'Correct! Pronunciation (発音) naturally refers to a language like 中国語.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['大学生 berarti mahasiswa.', '大学生 means university student.'],
          ['夢 berarti mimpi.', '夢 means dream.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V610',
    meaning: ['luar negeri; negara asing', 'foreign country; abroad'],
    usage: [
      'Gabungan 外 (luar) + 国 (negara). Dipakai dalam pola 外国へ行く (pergi ke luar negeri), 外国の文化 (budaya negara asing), dan 外国人 (orang asing). Dalam konteks wisata/bisnis modern, 海外 (かいがい) juga populer.',
      'Compound of 外 (outside) + 国 (country). Used in 外国へ行く (go abroad) and 外国の文化 (foreign culture). In modern travel/business contexts, 海外 (かいがい) is also widely used.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '外国[がいこく]へ留学[りゅうがく]する', translation: ['kuliah di luar negeri', 'to study abroad in a foreign country'] },
        { ja: '外国[がいこく]の料理[りょうり]', translation: ['masakan luar negeri', 'foreign cuisine'] },
      ],
      kanjiLinks: [
        { character: '外', meaning: ['luar', 'outside'] },
        { character: '国', meaning: ['negara', 'country'] },
      ],
    },
    examples: [
      {
        context: ['Rencana masa depan', 'Future plan'],
        ja: 'いつか外国[がいこく]に住[す]んで働[はたら]いてみたいです。',
        translation: ['Suatu hari nanti saya ingin mencoba tinggal dan bekerja di luar negeri.', 'Someday I want to try living and working in a foreign country.'],
      },
      {
        context: ['Ketertarikan', 'Personal interest'],
        ja: 'いろいろな外国[がいこく]の文化[ぶんか]や習慣[しゅうかん]を知[し]りたいです。',
        translation: ['Saya ingin mengenal budaya dan kebiasaan berbagai negara asing.', 'I want to learn about the cultures and customs of various foreign countries.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 外国[がいこく].', 'Choose the right meaning for 外国[がいこく].'],
        '外国[がいこく]',
        [
          ['luar negeri; negara asing', 'foreign country'],
          ['bahasa asing', 'foreign language'],
          ['dunia', 'world'],
          ['budaya', 'culture'],
        ],
        0,
        [
          ['Benar! 外国[がいこく] berarti luar negeri atau negara asing.', 'Correct! 外国[がいこく] means foreign country.'],
          ['Bahasa asing adalah 外国語[がいこくご].', 'Foreign language is 外国語[がいこくご].'],
          ['Dunia adalah 世界[せかい].', 'World is 世界[せかい].'],
          ['Budaya adalah 文化[ぶんか].', 'Culture is 文化[ぶんか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang pengalaman pertama pergi ke luar negeri berikut.', 'Complete this sentence about traveling to a foreign country for the first time.'],
        '来年[らいねん]、初[はじ]めて（　）へ旅行[りょこう]に行[い]く予定[よてい]です。',
        [
          ['外国[がいこく]', '外国[がいこく]'],
          ['外国語[がいこくご]', '外国語[がいこくご]'],
          ['理由[りゆう]', '理由[りゆう]'],
          ['希望[きぼう]', '希望[きぼう]'],
        ],
        0,
        [
          ['Tepat! 外国へ旅行に行く berarti pergi berwisata ke luar negeri.', 'Correct! 外国へ旅行に行く means to travel to a foreign country.'],
          ['外国語 berarti bahasa asing.', '外国語 means foreign language.'],
          ['理由 berarti alasan.', '理由 means reason.'],
          ['希望 berarti harapan.', '希望 means hope.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V611',
    meaning: ['bahasa asing', 'foreign language'],
    usage: [
      'Gabungan 外国 (negara asing) + 語 (bahasa). Dipakai untuk menyebut bahasa mana pun selain bahasa ibu penuturnya.',
      'Compound of 外国 (foreign country) + 語 (language), referring to any language other than one’s native tongue.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '外国語[がいこくご]を勉強[べんきょう]する', translation: ['belajar bahasa asing', 'to study a foreign language'] },
        { ja: '外国語[がいこくご]学部[がくぶ]', translation: ['fakultas bahasa asing', 'faculty of foreign languages'] },
      ],
      kanjiLinks: [
        { character: '外', meaning: ['luar', 'outside'] },
        { character: '国', meaning: ['negara', 'country'] },
        { character: '語', meaning: ['bahasa', 'language'] },
      ],
    },
    examples: [
      {
        context: ['Manfaat belajar bahasa', 'Benefits of language study'],
        ja: '外国語[がいこくご]ができると、世界[せかい]の友達[ともだち]が増[ふ]えます。',
        translation: ['Jika bisa berbahasa asing, teman dari seluruh dunia akan bertambah.', 'When you know a foreign language, you make more friends around the world.'],
      },
      {
        context: ['Tips belajar', 'Study advice'],
        ja: '外国語[がいこくご]は毎日[まいにち]少[すこ]しずつ続[つづ]けることが大切[たいせつ]です。',
        translation: ['Dalam belajar bahasa asing, penting untuk terus berlatih sedikit demi sedikit setiap hari.', 'With a foreign language, continuing little by little every day is important.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 外国語[がいこくご].', 'Choose the right meaning for 外国語[がいこくご].'],
        '外国語[がいこくご]',
        [
          ['bahasa asing', 'foreign language'],
          ['luar negeri', 'foreign country'],
          ['budaya', 'culture'],
          ['studi luar negeri', 'study abroad'],
        ],
        0,
        [
          ['Benar! 外国語[がいこくご] berarti bahasa asing.', 'Correct! 外国語[がいこくご] means foreign language.'],
          ['Luar negeri adalah 外国[がいこく].', 'Foreign country is 外国[がいこく].'],
          ['Budaya adalah 文化[ぶんか].', 'Culture is 文化[ぶんか].'],
          ['Studi luar negeri adalah 留学[りゅうがく].', 'Study abroad is 留学[りゅうがく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang keinginan menguasai satu bahasa asing lagi berikut.', 'Complete this sentence about wanting to learn one more foreign language.'],
        '日本語[にほんご]のほかに、もう一[ひと]つ（　）を話[はな]せるようになりたいです。',
        [
          ['外国語[がいこくご]', '外国語[がいこくご]'],
          ['外国[がいこく]', '外国[がいこく]'],
          ['就職[しゅうしょく]', '就職[しゅうしょく]'],
          ['生活[せいかつ]', '生活[せいかつ]'],
        ],
        0,
        [
          ['Tepat! もう一つ外国語を話せる berarti bisa berbicara satu bahasa asing lagi.', 'Correct! もう一つ外国語を話せる means able to speak one more foreign language.'],
          ['外国 berarti negara asing.', '外国 means foreign country.'],
          ['就職 berarti bekerja di perusahaan.', '就職 means getting a job.'],
          ['生活 berarti kehidupan.', '生活 means daily life.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V612',
    meaning: ['budaya; kebudayaan', 'culture'],
    usage: [
      'Menyebut kebudayaan suatu bangsa, daerah, atau bidang tertentu (日本の文化 "budaya Jepang", 食文化 "budaya kuliner", 文化祭 "festival budaya sekolah").',
      'Refers to the culture of a country, region, or domain (日本の文化 Japanese culture, 食文化 food culture, 文化祭 school cultural festival).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]の文化[ぶんか]', translation: ['budaya Jepang', 'Japanese culture'] },
        { ja: '文化[ぶんか]を学[まな]ぶ', translation: ['mempelajari budaya', 'to learn about culture'] },
      ],
      kanjiLinks: [
        { character: '文', meaning: ['tulisan; peradaban', 'writing; civilization'] },
        { character: '化', meaning: ['berubah; membentuk', 'change; transform'] },
      ],
    },
    examples: [
      {
        context: ['Alasan ke Jepang', 'Reason for visiting Japan'],
        ja: '日本[にほん]の伝統[でんとう]文化[ぶんか]に興味[きょうみ]があって留学[りゅうがく]を決[き]めました。',
        translation: ['Karena tertarik pada budaya tradisional Jepang, saya memutuskan kuliah di sana.', 'Interested in traditional Japanese culture, I decided to study abroad there.'],
      },
      {
        context: ['Pertukaran pelajar', 'Student exchange'],
        ja: 'お互[たが]いの国[くに]の文化[ぶんか]を紹介[しょうかい]し合[あ]いました。',
        translation: ['Kami saling memperkenalkan budaya negara masing-masing.', 'We introduced each other’s countries’ cultures.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 文化[ぶんか].', 'Choose the right meaning for 文化[ぶんか].'],
        '文化[ぶんか]',
        [
          ['budaya; kebudayaan', 'culture'],
          ['kebiasaan', 'custom; habit'],
          ['kehidupan', 'life'],
          ['dunia', 'world'],
        ],
        0,
        [
          ['Benar! 文化[ぶんか] berarti budaya atau kebudayaan.', 'Correct! 文化[ぶんか] means culture.'],
          ['Kebiasaan adalah 習慣[しゅうかん].', 'Custom/habit is 習慣[しゅうかん].'],
          ['Kehidupan adalah 生活[せいかつ].', 'Life is 生活[せいかつ].'],
          ['Dunia adalah 世界[せかい].', 'World is 世界[せかい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang mempelajari budaya kuliner berbagai daerah berikut.', 'Complete this sentence about studying regional culture at university.'],
        '大学[だいがく]ではアジアの歴史[れきし]と（　）について研究[けんきゅう]しています。',
        [
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['家事[かじ]', '家事[かじ]'],
          ['一日[いちにち]', '一日[いちにち]'],
          ['彼[かれ]', '彼[かれ]'],
        ],
        0,
        [
          ['Tepat! 歴史と文化 berarti sejarah dan budaya.', 'Correct! 歴史と文化 means history and culture.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['一日 berarti satu hari.', '一日 means one day.'],
          ['彼 berarti dia (laki-laki).', '彼 means he.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V613',
    meaning: ['kebiasaan; adat istiadat', 'custom; habit'],
    usage: [
      'Menyebut adat/kebiasaan sosial suatu masyarakat (日本の習慣 = kebiasaan di Jepang) maupun kebiasaan pribadi sehari-hari (早起きの習慣 = kebiasaan bangun pagi). Jangan tertukar dengan 週間 (しゅうかん, durasi minggu)!',
      'Refers both to cultural customs (日本の習慣) and personal habits (早起きの習慣 = habit of waking up early). Do not confuse with homophone 週間 (weeks duration)!',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]の習慣[しゅうかん]', translation: ['adat / kebiasaan di Jepang', 'Japanese customs'] },
        { ja: 'よい習慣[しゅうかん]を続[つづ]ける', translation: ['meneruskan kebiasaan baik', 'to keep up a good habit'] },
      ],
      kanjiLinks: [
        { character: '習', meaning: ['belajar; berlatih', 'learn; practice'] },
        { character: '慣', meaning: ['terbiasa', 'get used to'] },
      ],
    },
    examples: [
      {
        context: ['Adaptasi budaya', 'Cultural adaptation'],
        ja: '日本[にほん]では玄関[げんかん]で靴[くつ]を脱[ぬ]ぐ習慣[しゅうかん]があります。',
        translation: ['Di Jepang ada kebiasaan melepas sepatu di area pintu masuk.', 'In Japan there is a custom of taking off shoes at the entranceway.'],
      },
      {
        context: ['Rutinitas sehat', 'Healthy habit'],
        ja: '毎朝[まいあさ]コップ一杯[いっぱい]の水[みず]を飲[の]むのが私[わたし]の習慣[しゅうかん]です。',
        translation: ['Minum segelas air setiap pagi adalah kebiasaan saya.', 'Drinking a glass of water every morning is my habit.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 習慣[しゅうかん].', 'Choose the right meaning for 習慣[しゅうかん].'],
        '習慣[しゅうかん]',
        [
          ['kebiasaan; adat istiadat', 'custom; habit'],
          ['budaya', 'culture'],
          ['harapan', 'hope'],
          ['target', 'goal'],
        ],
        0,
        [
          ['Benar! 習慣[しゅうかん] berarti kebiasaan atau adat istiadat.', 'Correct! 習慣[しゅうかん] means custom or habit.'],
          ['Budaya adalah 文化[ぶんか].', 'Culture is 文化[ぶんか].'],
          ['Harapan adalah 希望[きぼう].', 'Hope is 希望[きぼう].'],
          ['Target adalah 目標[もくひょう].', 'Goal is 目標[もくひょう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kebiasaan membaca sepuluh menit sebelum tidur berikut.', 'Complete this sentence about making nightly reading a habit.'],
        '寝[ね]る前[まえ]に十分[じゅっぷん]本[ほん]を読[よ]む（　）をつけたいです。',
        [
          ['習慣[しゅうかん]', '習慣[しゅうかん]'],
          ['留学[りゅうがく]', '留学[りゅうがく]'],
          ['就職[しゅうしょく]', '就職[しゅうしょく]'],
          ['世界[せかい]', '世界[せかい]'],
        ],
        0,
        [
          ['Tepat! 習慣をつける berarti membangun kebiasaan.', 'Correct! 習慣をつける means to build a habit.'],
          ['留学 berarti studi luar negeri.', '留学 means study abroad.'],
          ['就職 berarti mendapat pekerjaan.', '就職 means finding employment.'],
          ['世界 berarti dunia.', '世界 means world.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V614',
    meaning: ['kehidupan; hidup sehari-hari', 'life; daily living; lifestyle'],
    usage: [
      'Menyebut pola hidup dan keseharian seseorang (日本での生活 "kehidupan di Jepang", 大学生活 "kehidupan kampus"). Juga bisa menjadi kata kerja 生活する ("menjalani hidup / tinggal").',
      'Refers to everyday living and lifestyle (日本での生活 "life in Japan", 大学生活 "university life"). Also works as a suru-verb 生活する (to live/make a living).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]での生活[せいかつ]', translation: ['kehidupan di Jepang', 'life in Japan'] },
        { ja: '毎日[まいにち]の生活[せいかつ]', translation: ['kehidupan sehari-hari', 'daily life'] },
      ],
      kanjiLinks: [
        { character: '生', meaning: ['hidup; lahir', 'life; live'] },
        { character: '活', meaning: ['aktif; hidup', 'active; lively'] },
      ],
    },
    examples: [
      {
        context: ['Tinggal di Jepang', 'Living in Japan'],
        ja: '最初[さいしょ]は大変[たいへん]でしたが、もう日本[にほん]の生活[せいかつ]に慣[な]れました。',
        translation: ['Awalnya berat, tetapi saya sekarang sudah terbiasa dengan kehidupan di Jepang.', 'It was tough at first, but I have gotten used to life in Japan now.'],
      },
      {
        context: ['Hidup mandiri', 'Independent living'],
        ja: '春[はる]から東京[とうきょう]で一人[ひとり]の生活[せいかつ]が始[はじ]まります。',
        translation: ['Mulai musim semi, kehidupan mandiri saya di Tokyo akan dimulai.', 'From spring, my life living alone in Tokyo begins.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 生活[せいかつ].', 'Choose the right meaning for 生活[せいかつ].'],
        '生活[せいかつ]',
        [
          ['kehidupan; hidup sehari-hari', 'life; daily living'],
          ['budaya', 'culture'],
          ['alasan', 'reason'],
          ['mimpi', 'dream'],
        ],
        0,
        [
          ['Benar! 生活[せいかつ] berarti kehidupan atau hidup sehari-hari.', 'Correct! 生活[せいかつ] means life or daily living.'],
          ['Budaya adalah 文化[ぶんか].', 'Culture is 文化[ぶんか].'],
          ['Alasan adalah 理由[りゆう].', 'Reason is 理由[りゆう].'],
          ['Mimpi adalah 夢[ゆめ].', 'Dream is 夢[ゆめ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kehidupan sehat dengan tidur cukup berikut.', 'Complete this sentence about leading a healthy daily life.'],
        '早寝[はやね]早起[はやお]きをして、規則正[きそくただ]しい（　）を送[おく]りたいです。',
        [
          ['生活[せいかつ]', '生活[せいかつ]'],
          ['外国[がいこく]', '外国[がいこく]'],
          ['英語[えいご]', '英語[えいご]'],
          ['彼女[かのじょ]', '彼女[かのじょ]'],
        ],
        0,
        [
          ['Tepat! 規則正しい生活を送る berarti menjalani kehidupan yang teratur.', 'Correct! 規則正しい生活を送る means to lead a well-regulated life.'],
          ['外国 berarti luar negeri.', '外国 means foreign country.'],
          ['英語 berarti bahasa Inggris.', '英語 means English.'],
          ['彼女 berarti dia (perempuan).', '彼女 means she/girlfriend.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V615',
    meaning: ['studi di luar negeri; belajar ke luar negeri', 'study abroad'],
    usage: [
      'Menyebut kegiatan sekolah atau kuliah di negara lain (日本へ留学する = studi ke Jepang). Pelajar yang studi di luar negeri disebut 留学生 (りゅうがくせい).',
      'Refers to studying in another country (日本へ留学する = to study abroad in Japan). An international student is 留学生 (りゅうがくせい).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '日本[にほん]に留学[りゅうがく]する', translation: ['studi ke Jepang', 'to study abroad in Japan'] },
        { ja: '留学[りゅうがく]の目標[もくひょう]', translation: ['tujuan studi di luar negeri', 'study-abroad goal'] },
      ],
      kanjiLinks: [
        { character: '留', meaning: ['tinggal; menetap sementara', 'stay; remain'] },
        { character: '学', meaning: ['belajar', 'study'] },
      ],
    },
    examples: [
      {
        context: ['Rencana kuliah', 'Study plan'],
        ja: '来年[らいねん]の秋[あき]、一年間[いちねんかん]大阪[おおさか]へ留学[りゅうがく]したいです。',
        translation: ['Musim gugur tahun depan saya ingin studi ke Osaka selama satu tahun.', 'Next autumn I want to study abroad in Osaka for one year.'],
      },
      {
        context: ['Menabung', 'Saving up'],
        ja: '留学[りゅうがく]のためにお金[かね]をためています。',
        translation: ['Saya sedang menabung uang untuk studi ke luar negeri.', 'I am saving money in order to study abroad.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 留学[りゅうがく].', 'Choose the right meaning for 留学[りゅうがく].'],
        '留学[りゅうがく]',
        [
          ['studi di luar negeri', 'study abroad'],
          ['mendapat pekerjaan', 'finding employment'],
          ['mahasiswa', 'university student'],
          ['pekerjaan rumah', 'housework'],
        ],
        0,
        [
          ['Benar! 留学[りゅうがく] berarti studi di luar negeri.', 'Correct! 留学[りゅうがく] means study abroad.'],
          ['Mendapat pekerjaan adalah 就職[しゅうしょく].', 'Finding employment is 就職[しゅうしょく].'],
          ['Mahasiswa adalah 大学生[だいがくせい].', 'University student is 大学生[だいがくせい].'],
          ['Pekerjaan rumah adalah 家事[かじ].', 'Housework is 家事[かじ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang persiapan beasiswa ke luar negeri berikut.', 'Complete this sentence about preparing to study abroad in France.'],
        'フランスへ（　）するために、フランス語[ご]を一生懸命[いっしょうけんめい]勉強[べんきょう]しています。',
        [
          ['留学[りゅうがく]', '留学[りゅうがく]'],
          ['家事[かじ]', '家事[かじ]'],
          ['習慣[しゅうかん]', '習慣[しゅうかん]'],
          ['理由[りゆう]', '理由[りゆう]'],
        ],
        0,
        [
          ['Tepat! フランスへ留学する berarti belajar/kuliah ke Prancis.', 'Correct! フランスへ留学する means to study abroad in France.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['習慣 berarti kebiasaan.', '習慣 means custom.'],
          ['理由 berarti alasan.', '理由 means reason.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V616',
    meaning: ['mendapat pekerjaan; memasuki dunia kerja', 'finding employment; getting a job'],
    usage: [
      'Menyebut proses mencari dan diterima bekerja tetap di perusahaan/instansi (biasanya bagi lulusan universitas). Dipakai dengan する (就職する = mulai bekerja di perusahaan).',
      'Refers to securing regular employment at a company or organization (commonly upon graduation). Used as a suru-verb (就職する = to get a job / enter employment).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '会社[かいしゃ]に就職[しゅうしょく]する', translation: ['bekerja / diterima di perusahaan', 'to get a job at a company'] },
        { ja: '就職[しゅうしょく]活動[かつどう]', translation: ['aktivitas mencari kerja (shūkatsu)', 'job hunting'] },
      ],
      kanjiLinks: [{ character: '職', meaning: ['pekerjaan; profesi', 'employment; job'] }],
    },
    examples: [
      {
        context: ['Lulus kuliah', 'After graduation'],
        ja: '兄[あに]は大学[だいがく]を卒業[そつぎょう]して、ＩＴの会社[かいしゃ]に就職[しゅうしょく]しました。',
        translation: ['Kakak laki-laki saya lulus kuliah dan mulai bekerja di perusahaan IT.', 'My older brother graduated from university and got a job at an IT company.'],
      },
      {
        context: ['Mahasiswa tingkat akhir', 'Senior student'],
        ja: '大学[だいがく]四年生[よねんせい]なので、今[いま]就職[しゅうしょく]の準備[じゅんび]をしています。',
        translation: ['Karena saya mahasiswa tingkat empat, sekarang sedang mempersiapkan lamaran kerja.', 'Since I am a fourth-year student, I am preparing for job hunting now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 就職[しゅうしょく].', 'Choose the right meaning for 就職[しゅうしょく].'],
        '就職[しゅうしょく]',
        [
          ['mendapat pekerjaan; mulai bekerja', 'finding employment; getting a job'],
          ['studi di luar negeri', 'study abroad'],
          ['kehidupan', 'life'],
          ['harapan', 'hope'],
        ],
        0,
        [
          ['Benar! 就職[しゅうしょく] berarti mendapat pekerjaan / memasuki dunia kerja.', 'Correct! 就職[しゅうしょく] means finding employment / getting a job.'],
          ['Studi di luar negeri adalah 留学[りゅうがく].', 'Study abroad is 留学[りゅうがく].'],
          ['Kehidupan adalah 生活[せいかつ].', 'Life is 生活[せいかつ].'],
          ['Harapan adalah 希望[きぼう].', 'Hope is 希望[きぼう].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang keinginan bekerja di hotel setelah lulus berikut.', 'Complete this sentence about wanting to get a job at a hotel.'],
        '卒業[そつぎょう]したら、京都[きょうと]のホテルに（　）したいと考[かんが]えています。',
        [
          ['就職[しゅうしょく]', '就職[しゅうしょく]'],
          ['家事[かじ]', '家事[かじ]'],
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['未来[みらい]', '未来[みらい]'],
        ],
        0,
        [
          ['Tepat! ホテルに就職したい berarti ingin bekerja di hotel.', 'Correct! ホテルに就職したい means want to get a job at a hotel.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['文化 berarti budaya.', '文化 means culture.'],
          ['未来 berarti masa depan.', '未来 means future.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V617',
    meaning: ['mahasiswa; mahasiswi', 'university student; college student'],
    usage: [
      'Gabungan 大学 (universitas) + 生 (pelajar/siswa). Pola yang sama dipakai untuk jenjang lain: 小学生 (siswa SD), 中学生 (siswa SMP), 高校生 (siswa SMA).',
      'Compound of 大学 (university) + 生 (student), parallel to 小学生 (elementary), 中学生 (middle school), and 高校生 (high school student).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '大学生[だいがくせい]になる', translation: ['menjadi mahasiswa', 'to become a university student'] },
        { ja: '大学生[だいがくせい]のアルバイト', translation: ['kerja paruh waktu mahasiswa', 'college student’s part-time job'] },
      ],
      kanjiLinks: [
        { character: '大', meaning: ['besar', 'big'] },
        { character: '学', meaning: ['belajar', 'study'] },
        { character: '生', meaning: ['pelajar; hidup', 'student; life'] },
      ],
    },
    examples: [
      {
        context: ['Memperkenalkan diri', 'Self-introduction'],
        ja: '私[わたし]は東京[とうきょう]の大学生[だいがくせい]で、経済[けいざい]を勉強[べんきょう]しています。',
        translation: ['Saya mahasiswa di Tokyo dan sedang belajar ekonomi.', 'I am a university student in Tokyo studying economics.'],
      },
      {
        context: ['Rencana setelah SMA', 'After high school'],
        ja: '大学生[だいがくせい]になったら、いろいろな国[くに]へ旅[たび]をしたいです。',
        translation: ['Kalau sudah menjadi mahasiswa, saya ingin bepergian ke berbagai negara.', 'Once I become a college student, I want to travel to many countries.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 大学生[だいがくせい].', 'Choose the right meaning for 大学生[だいがくせい].'],
        '大学生[だいがくせい]',
        [
          ['mahasiswa; mahasiswi', 'university student'],
          ['orang yang sudah bekerja', 'working adult'],
          ['semua orang', 'everyone'],
          ['studi luar negeri', 'study abroad'],
        ],
        0,
        [
          ['Benar! 大学生[だいがくせい] berarti mahasiswa/mahasiswi.', 'Correct! 大学生[だいがくせい] means university student.'],
          ['Orang yang sudah bekerja adalah 社会人[しゃかいじん].', 'Working adult is 社会人[しゃかいじん].'],
          ['Semua orang adalah みんな.', 'Everyone is みんな.'],
          ['Studi luar negeri adalah 留学[りゅうがく].', 'Study abroad is 留学[りゅうがく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang adik yang baru masuk kuliah musim semi ini berikut.', 'Complete this sentence about a younger sister starting college.'],
        '妹[いもうと]はこの四月[しがつ]から（　）になりました。',
        [
          ['大学生[だいがくせい]', '大学生[だいがくせい]'],
          ['外国語[がいこくご]', '外国語[がいこくご]'],
          ['目標[もくひょう]', '目標[もくひょう]'],
          ['家事[かじ]', '家事[かじ]'],
        ],
        0,
        [
          ['Tepat! 大学生になりました berarti telah menjadi mahasiswa.', 'Correct! 大学生になりました means became a university student.'],
          ['外国語 berarti bahasa asing.', '外国語 means foreign language.'],
          ['目標 berarti target.', '目標 means goal.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V618',
    meaning: ['orang yang sudah bekerja; anggota masyarakat dewasa', 'working adult; member of society'],
    usage: [
      'Konsep khas Jepang untuk orang dewasa (laki-laki maupun perempuan) yang sudah lulus sekolah/kuliah dan mandiri bekerja di masyarakat. Sering dikontraskan dengan 学生 (pelajar/mahasiswa).',
      'A key Japanese social concept for a full-fledged working adult (regardless of gender) who has finished schooling and joined the workforce. Often contrasted with 学生 (student).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '社会人[しゃかいじん]になる', translation: ['menjadi pekerja dewasa / terjun ke masyarakat', 'to become a working adult'] },
        { ja: '新[しん]社会人[しゃかいじん]', translation: ['pekerja baru (lulusan baru)', 'new graduate / newly minted working adult'] },
      ],
      kanjiLinks: [
        { character: '社', meaning: ['masyarakat; perusahaan', 'society; company'] },
        { character: '会', meaning: ['perkumpulan', 'association'] },
        { character: '人', meaning: ['orang', 'person'] },
      ],
    },
    examples: [
      {
        context: ['Memasuki dunia kerja', 'Entering the workforce'],
        ja: '来年[らいねん]の春[はる]から社会人[しゃかいじん]になるので、スーツを買[か]いました。',
        translation: ['Karena mulai musim semi tahun depan saya masuk dunia kerja, saya membeli setelan jas.', 'Since I will become a working adult next spring, I bought a suit.'],
      },
      {
        context: ['Belajar setelah bekerja', 'Studying while working'],
        ja: '社会人[しゃかいじん]になってからも、英語[えいご]の勉強[べんきょう]を続[つづ]けています。',
        translation: ['Bahkan setelah bekerja pun, saya tetap melanjutkan belajar bahasa Inggris.', 'Even after becoming a working adult, I have continued studying English.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 社会人[しゃかいじん].', 'Choose the right meaning for 社会人[しゃかいじん].'],
        '社会人[しゃかいじん]',
        [
          ['orang yang sudah bekerja; pekerja dewasa', 'working adult; member of society'],
          ['mahasiswa', 'university student'],
          ['pacar laki-laki', 'boyfriend'],
          ['kami; kita', 'we; us'],
        ],
        0,
        [
          ['Benar! 社会人[しゃかいじん] berarti pekerja dewasa / anggota masyarakat yang sudah bekerja.', 'Correct! 社会人[しゃかいじん] means a working adult.'],
          ['Mahasiswa adalah 大学生[だいがくせい].', 'University student is 大学生[だいがくせい].'],
          ['Dia/pacar laki-laki adalah 彼[かれ].', 'He/boyfriend is 彼[かれ].'],
          ['Kami/kita adalah 私[わたし]たち.', 'We/us is 私[わたし]たち.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang perbedaan jadwal pelajar dan pekerja dewasa berikut.', 'Complete this sentence contrasting student days with working adulthood.'],
        '（　）になって、学生[がくせい]のときより時間[じかん]を大切[たいせつ]にするようになりました。',
        [
          ['社会人[しゃかいじん]', '社会人[しゃかいじん]'],
          ['一日[いちにち]', '一日[いちにち]'],
          ['理由[りゆう]', '理由[りゆう]'],
          ['中国語[ちゅうごくご]', '中国語[ちゅうごくご]'],
        ],
        0,
        [
          ['Tepat! 社会人になって berarti setelah menjadi pekerja dewasa.', 'Correct! 社会人になって means after becoming a working adult.'],
          ['一日 berarti satu hari.', '一日 means one day.'],
          ['理由 berarti alasan.', '理由 means reason.'],
          ['中国語 berarti bahasa Mandarin.', '中国語 means Chinese.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V619',
    meaning: ['satu hari; seharian penuh', 'one day; a full day'],
    usage: [
      'Menyatakan durasi satu hari penuh (一日中 = seharian penuh, 一日に二時間 = dua jam dalam sehari). Perhatikan perbedaan bacaan: 一日 dibaca いちにち untuk DURASI, sedangkan ついたち untuk TANGGAL 1!',
      'Expresses a duration of one full day (一日中 = all day long, 一日に二時間 = two hours a day). Careful: 一日 is read いちにち for duration, but ついたち for the 1st of the month!',
    ],
    guide: {
      pos: 'counter',
      register: 'neutral',
      collocations: [
        { ja: '一日中[いちにちじゅう]', translation: ['seharian penuh', 'all day long'] },
        { ja: '一日[いちにち]に一時間[いちじかん]', translation: ['satu jam dalam sehari', 'one hour a day'] },
      ],
      trap: {
        wrong: '四月いちにち (= 1 April?)',
        right: '四月[しがつ]一日[ついたち] (tanggal 1 April) vs 一日[いちにち]休[やす]む (libur satu hari)',
        note: [
          'Kanji 一日 dibaca ついたち untuk tanggal 1 dalam kalender, dan dibaca いちにち untuk durasi "satu hari penuh".',
          '一日 is read ついたち for the 1st day of a month, and いちにち for the duration "one day / all day".',
        ],
      },
      kanjiLinks: [
        { character: '一', meaning: ['satu', 'one'] },
        { character: '日', meaning: ['hari', 'day'] },
      ],
    },
    examples: [
      {
        context: ['Rutinitas belajar', 'Study routine'],
        ja: '一日[いちにち]に少[すこ]しだけでも、毎日[まいにち]日本語[にほんご]を聞[き]くようにしています。',
        translation: ['Walau hanya sebentar dalam sehari, saya usahakan mendengarkan bahasa Jepang setiap hari.', 'Even if just a little in one day, I try to listen to Japanese every day.'],
      },
      {
        context: ['Hari libur', 'Day off'],
        ja: '昨日[きのう]は一日[いちにち]ずっと家[いえ]でのんびりしました。',
        translation: ['Kemarin saya bersantai di rumah seharian penuh.', 'Yesterday I relaxed at home for the entire day.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 一日[いちにち].', 'Choose the right meaning for 一日[いちにち].'],
        '一日[いちにち]',
        [
          ['satu hari; seharian penuh', 'one day; a full day'],
          ['masa depan', 'future'],
          ['pekerjaan rumah', 'housework'],
          ['suatu hari nanti', 'someday'],
        ],
        0,
        [
          ['Benar! 一日[いちにち] berarti satu hari / seharian penuh.', 'Correct! 一日[いちにち] means one day / a full day.'],
          ['Masa depan adalah 将来[しょうらい] / 未来[みらい].', 'Future is 将来[しょうらい] / 未来[みらい].'],
          ['Pekerjaan rumah adalah 家事[かじ].', 'Housework is 家事[かじ].'],
          ['Suatu hari nanti adalah いつか.', 'Someday is いつか.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meluangkan waktu belajar setiap harinya berikut.', 'Complete this sentence about studying thirty minutes per day.'],
        '（　）に三十分[さんじゅっぷん]ずつ漢字[かんじ]を覚[おぼ]えるのが目標[もくひょう]です。',
        [
          ['一日[いちにち]', '一日[いちにち]'],
          ['世界[せかい]', '世界[せかい]'],
          ['文化[ぶんか]', '文化[ぶんか]'],
          ['留学[りゅうがく]', '留学[りゅうがく]'],
        ],
        0,
        [
          ['Tepat! 一日に三十分ずつ berarti tiga puluh menit per hari.', 'Correct! 一日に三十分ずつ means thirty minutes per day.'],
          ['世界 berarti dunia.', '世界 means world.'],
          ['文化 berarti budaya.', '文化 means culture.'],
          ['留学 berarti studi luar negeri.', '留学 means study abroad.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V620',
    meaning: ['pekerjaan rumah tangga', 'housework; household chores'],
    usage: [
      'Mencakup memasak, mencuci, membersihkan rumah, dan belanja harian (家事をする / 家事を手伝う). Hati-hati homofon dengan 火事 (かじ = kebakaran) — aksennya sama-sama Atamadaka (1), jadi konteks sangat menentukan!',
      'Covers cooking, laundry, cleaning, and daily chores (家事をする / 家事を手伝う). Homophone of 火事 (かじ = fire) — context clarifies which is meant.',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '家事[かじ]を手伝[てつだ]う', translation: ['membantu pekerjaan rumah tangga', 'to help with housework'] },
        { ja: '家事[かじ]と仕事[しごと]', translation: ['pekerjaan rumah dan pekerjaan kantor', 'housework and work'] },
      ],
      nuance: [
        {
          compareTerm: '火事',
          compareReading: 'かじ',
          diff: [
            '家事 (家 rumah + 事 urusan) berarti pekerjaan rumah tangga; 火事 (火 api + 事 kejadian) berarti kebakaran.',
            '家事 (家 home + 事 tasks) means household chores; 火事 (火 fire + 事 incident) means a fire.',
          ],
        },
      ],
      kanjiLinks: [
        { character: '家', meaning: ['rumah', 'house; home'] },
        { character: '事', meaning: ['urusan; hal', 'matter; task'] },
      ],
    },
    examples: [
      {
        context: ['Berbagi tugas di rumah', 'Sharing chores'],
        ja: '週末[しゅうまつ]は家族[かぞく]みんなで家事[かじ]を分担[ぶんたん]しています。',
        translation: ['Saat akhir pekan seluruh keluarga berbagi pekerjaan rumah tangga.', 'On weekends the whole family divides up the household chores.'],
      },
      {
        context: ['Mandiri', 'Living alone'],
        ja: '一人暮[ひとりぐ]らしを始[はじ]めて、毎日[まいにち]の家事[かじ]の大変[たいへん]さが分[わ]かりました。',
        translation: ['Setelah mulai tinggal sendiri, saya baru paham beratnya pekerjaan rumah tangga setiap hari.', 'After I started living alone, I realized how much work daily housework is.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 家事[かじ].', 'Choose the right meaning for 家事[かじ].'],
        '家事[かじ]',
        [
          ['pekerjaan rumah tangga', 'housework; household chores'],
          ['kebakaran', 'fire (conflagration)'],
          ['kehidupan', 'daily life'],
          ['studi luar negeri', 'study abroad'],
        ],
        0,
        [
          ['Benar! 家事[かじ] berarti pekerjaan rumah tangga.', 'Correct! 家事[かじ] means housework.'],
          ['Kebakaran adalah 火事[かじ].', 'A fire is 火事[かじ].'],
          ['Kehidupan adalah 生活[せいかつ].', 'Daily life is 生活[せいかつ].'],
          ['Studi luar negeri adalah 留学[りゅうがく].', 'Study abroad is 留学[りゅうがく].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang membantu orang tua membereskan rumah berikut.', 'Complete this sentence about helping one’s parents with chores.'],
        '母[はは]が忙[いそが]しいときは、私[わたし]が料理[りょうり]や洗濯[せんたく]などの（　）をします。',
        [
          ['家事[かじ]', '家事[かじ]'],
          ['就職[しゅうしょく]', '就職[しゅうしょく]'],
          ['希望[きぼう]', '希望[きぼう]'],
          ['未来[みらい]', '未来[みらい]'],
        ],
        0,
        [
          ['Tepat! Memasak dan mencuci termasuk 家事 (pekerjaan rumah tangga).', 'Correct! Cooking and laundry are part of 家事 (housework).'],
          ['就職 berarti mendapat pekerjaan.', '就職 means getting a job.'],
          ['希望 berarti harapan.', '希望 means hope.'],
          ['未来 berarti masa depan.', '未来 means future.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V621',
    meaning: ['dia (laki-laki); pacar laki-laki', 'he; boyfriend'],
    usage: [
      'Kata ganti orang ketiga laki-laki ("dia"). Dalam konteks hubungan asmara juga berarti "pacar laki-laki" (lebih sering 彼氏 かれし). Hindari memakai 彼 untuk atasan atau orang yang lebih dihormati (gunakan nama + さん).',
      'Third-person masculine pronoun ("he"). In romantic contexts it can also mean "boyfriend" (often 彼氏). Avoid using 彼 for superiors—use their name + さん instead.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '彼[かれ]の夢[ゆめ]', translation: ['mimpi / cita-citanya (laki-laki)', 'his dream'] },
        { ja: '彼[かれ]と一緒[いっしょ]に', translation: ['bersama dia (laki-laki)', 'together with him'] },
      ],
      kanjiLinks: [{ character: '彼', meaning: ['dia (laki-laki)', 'he'] }],
    },
    examples: [
      {
        context: ['Menceritakan teman', 'Talking about a friend'],
        ja: '彼[かれ]は来年[らいねん]日本[にほん]の大学[だいがく]へ留学[りゅうがく]する予定[よてい]です。',
        translation: ['Dia (laki-laki) berencana kuliah ke universitas di Jepang tahun depan.', 'He plans to study abroad at a Japanese university next year.'],
      },
      {
        context: ['Bakat teman', 'Friend’s ability'],
        ja: '彼[かれ]は英語[えいご]も中国語[ちゅうごくご]もできるので、すごいと思[おも]います。',
        translation: ['Saya pikir dia hebat karena bisa bahasa Inggris dan Mandarin sekaligus.', 'I think he is amazing because he knows both English and Chinese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 彼[かれ].', 'Choose the right meaning for 彼[かれ].'],
        '彼[かれ]',
        [
          ['dia (laki-laki); pacar laki-laki', 'he; boyfriend'],
          ['dia (perempuan)', 'she; girlfriend'],
          ['kami; kita', 'we; us'],
          ['semua orang', 'everyone'],
        ],
        0,
        [
          ['Benar! 彼[かれ] berarti dia (laki-laki) atau pacar laki-laki.', 'Correct! 彼[かれ] means he or boyfriend.'],
          ['Dia (perempuan) adalah 彼女[かのじょ].', 'She/girlfriend is 彼女[かのじょ].'],
          ['Kami/kita adalah 私[わたし]たち.', 'We/us is 私[わたし]たち.'],
          ['Semua orang adalah みんな.', 'Everyone is みんな.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang cita-cita seorang teman laki-laki berikut.', 'Complete this sentence about a male friend’s goal.'],
        'ケンさんは親切[しんせつ]な人[ひと]です。（　）は将来[しょうらい]、教師[きょうし]になりたいそうです。',
        [
          ['彼[かれ]', '彼[かれ]'],
          ['彼女[かのじょ]', '彼女[かのじょ]'],
          ['世界[せかい]', '世界[せかい]'],
          ['理由[りゆう]', '理由[りゆう]'],
        ],
        0,
        [
          ['Tepat! 彼 merujuk kembali kepada Ken-san (laki-laki).', 'Correct! 彼 refers back to Ken (he).'],
          ['彼女 untuk perempuan.', '彼女 is for females.'],
          ['世界 berarti dunia.', '世界 means world.'],
          ['理由 berarti alasan.', '理由 means reason.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V622',
    meaning: ['dia (perempuan); pacar perempuan', 'she; girlfriend'],
    usage: [
      'Kata ganti orang ketiga perempuan ("dia") sekaligus dapat berarti "pacar perempuan" (彼女がいる = punya pacar perempuan). Sama seperti 彼, jangan dipakai untuk guru atau atasan.',
      'Third-person feminine pronoun ("she") and also "girlfriend" (彼女がいる = to have a girlfriend). As with 彼, use name + さん for teachers or superiors.',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '彼女[かのじょ]の声[こえ]', translation: ['suaranya (perempuan)', 'her voice'] },
        { ja: '彼女[かのじょ]がいる', translation: ['punya pacar perempuan', 'to have a girlfriend'] },
      ],
      kanjiLinks: [
        { character: '彼', meaning: ['itu; dia', 'that; he'] },
        { character: '女', meaning: ['perempuan', 'woman; female'] },
      ],
    },
    examples: [
      {
        context: ['Memuji teman', 'Praising a friend'],
        ja: '彼女[かのじょ]は毎日[まいにち]頑張[がんば]って日本語[にほんご]を勉強[べんきょう]しています。',
        translation: ['Dia (perempuan) berusaha keras belajar bahasa Jepang setiap hari.', 'She works hard studying Japanese every day.'],
      },
      {
        context: ['Obrolan santai', 'Casual chat'],
        ja: '日曜日[にちようび]は彼女[かのじょ]と映画[えいが]を見[み]に行[い]きます。',
        translation: ['Hari Minggu saya akan pergi menonton film bersama pacar saya.', 'On Sunday I am going to see a movie with my girlfriend.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 彼女[かのじょ].', 'Choose the right meaning for 彼女[かのじょ].'],
        '彼女[かのじょ]',
        [
          ['dia (perempuan); pacar perempuan', 'she; girlfriend'],
          ['dia (laki-laki)', 'he; boyfriend'],
          ['kami; kita', 'we; us'],
          ['mahasiswa', 'university student'],
        ],
        0,
        [
          ['Benar! 彼女[かのじょ] berarti dia (perempuan) atau pacar perempuan.', 'Correct! 彼女[かのじょ] means she or girlfriend.'],
          ['Dia (laki-laki) adalah 彼[かれ].', 'He/boyfriend is 彼[かれ].'],
          ['Kami/kita adalah 私[わたし]たち.', 'We/us is 私[わたし]たち.'],
          ['Mahasiswa adalah 大学生[だいがくせい].', 'University student is 大学生[だいがくせい].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang teman perempuan yang pandai bermain piano berikut.', 'Complete this sentence about a female friend’s dream.'],
        'ユキさんは音楽[おんがく]が好[す]きです。（　）はピアニストになりたいと言[い]っています。',
        [
          ['彼女[かのじょ]', '彼女[かのじょ]'],
          ['彼[かれ]', '彼[かれ]'],
          ['家事[かじ]', '家事[かじ]'],
          ['一日[いちにち]', '一日[いちにち]'],
        ],
        0,
        [
          ['Tepat! 彼女 merujuk kepada Yuki-san (perempuan).', 'Correct! 彼女 refers back to Yuki (she).'],
          ['彼 untuk laki-laki.', '彼 is for males.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['一日 berarti satu hari.', '一日 means one day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V623',
    meaning: ['kami; kita', 'we; us'],
    usage: [
      'Bentuk jamak dari 私 (わたし) dengan akhiran たち. Berbeda dengan bahasa Indonesia, 私たち mencakup baik "kami" (tanpa pendengar) maupun "kita" (termasuk pendengar).',
      'Plural of 私 (I) formed with たち. Covers both inclusive and exclusive "we / us".',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: '私[わたし]たちの学校[がっこう]', translation: ['sekolah kami / kita', 'our school'] },
        { ja: '私[わたし]たちの目標[もくひょう]', translation: ['target kami / kita', 'our goal'] },
      ],
      kanjiLinks: [{ character: '私', meaning: ['saya; pribadi', 'I; private'] }],
    },
    examples: [
      {
        context: ['Kerja kelompok', 'Team project'],
        ja: '私[わたし]たちは来月[らいげつ]の発表[はっぴょう]のために毎日[まいにち]練習[れんしゅう]しています。',
        translation: ['Kami berlatih setiap hari untuk presentasi bulan depan.', 'We are practicing every day for next month’s presentation.'],
      },
      {
        context: ['Berbagi mimpi', 'Shared dream'],
        ja: 'いつか私[わたし]たちみんな一緒[いっしょ]に日本[にほん]へ行[い]きたいですね。',
        translation: ['Suatu hari nanti kita semua ingin pergi ke Jepang bersama-sama ya.', 'Someday I hope we can all go to Japan together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 私[わたし]たち.', 'Choose the right meaning for 私[わたし]たち.'],
        '私[わたし]たち',
        [
          ['kami; kita', 'we; us'],
          ['semua orang', 'everyone'],
          ['dia (laki-laki)', 'he'],
          ['dia (perempuan)', 'she'],
        ],
        0,
        [
          ['Benar! 私[わたし]たち berarti kami atau kita.', 'Correct! 私[わたし]たち means we or us.'],
          ['Semua orang adalah みんな.', 'Everyone is みんな.'],
          ['Dia (laki-laki) adalah 彼[かれ].', 'He is 彼[かれ].'],
          ['Dia (perempuan) adalah 彼女[かのじょ].', 'She is 彼女[かのじょ].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kelas kami di sekolah bahasa berikut.', 'Complete this sentence about our class at language school.'],
        '（　）のクラスには五[いつ]つの国[くに]から来[き]た学生[がくせい]がいます。',
        [
          ['私[わたし]たち', '私[わたし]たち'],
          ['どうして', 'どうして'],
          ['きっと', 'きっと'],
          ['いつか', 'いつか'],
        ],
        0,
        [
          ['Tepat! 私たちのクラス berarti kelas kami.', 'Correct! 私たちのクラス means our class.'],
          ['どうして berarti mengapa.', 'どうして means why.'],
          ['きっと berarti pasti.', 'きっと means surely.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V624',
    meaning: ['semua orang; semuanya', 'everyone; everybody; all'],
    usage: [
      'Kata sehari-hari yang hangat untuk "semua orang" (みんなで頑張ろう "ayo semua berjuang bersama!"). Dalam situasi formal atau pidato, bentuk sopannya adalah 皆さん (みなさん).',
      'Warm everyday word for "everyone" (みんなで頑張ろう "let’s all do our best!"). In formal speech or addressing an audience, use 皆さん (みなさん).',
    ],
    guide: {
      pos: 'pronoun',
      register: 'neutral',
      collocations: [
        { ja: 'みんなで頑張[がんば]る', translation: ['berjuang bersama-sama', 'to work hard together'] },
        { ja: 'みんなの夢[ゆめ]', translation: ['mimpi semua orang', 'everyone’s dream'] },
      ],
      nuance: [
        {
          compareTerm: '皆さん',
          compareReading: 'みなさん',
          diff: [
            'みんな akrab/santai untuk teman, keluarga, atau kelompok sendiri; 皆さん sopan untuk menyapa hadirin, tamu, atau rekan kerja.',
            'みんな is friendly/casual for friends, family, or one’s own group; 皆さん is polite when addressing audiences, guests, or colleagues.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Semangat tim', 'Team spirit'],
        ja: '試合[しあい]に勝[か]てるように、みんなで力[ちから]を合[あ]わせて頑張[がんば]りましょう。',
        translation: ['Agar bisa menang bertanding, ayo semuanya bekerja sama dan berusaha keras.', 'Let’s all join forces and do our best so we can win the match.'],
      },
      {
        context: ['Di kelas', 'In class'],
        ja: 'クラスの友達[ともだち]はみんな優[やさ]しくて親切[しんせつ]です。',
        translation: ['Teman-teman sekelas semuanya baik hati dan ramah.', 'My classmates are all kind and friendly.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk みんな.', 'Choose the right meaning for みんな.'],
        'みんな',
        [
          ['semua orang; semuanya', 'everyone; all'],
          ['kami; kita', 'we; us'],
          ['suatu hari nanti', 'someday'],
          ['pasti', 'surely'],
        ],
        0,
        [
          ['Benar! みんな berarti semua orang atau semuanya.', 'Correct! みんな means everyone or all.'],
          ['Kami/kita adalah 私[わたし]たち.', 'We/us is 私[わたし]たち.'],
          ['Suatu hari nanti adalah いつか.', 'Someday is いつか.'],
          ['Pasti adalah きっと.', 'Surely is きっと.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang merayakan kelulusan bersama semua teman berikut.', 'Complete this sentence about celebrating together with everyone.'],
        'テストが終[お]わったら、（　）でおいしいご飯[はん]を食[た]べに行[い]きましょう。',
        [
          ['みんな', 'みんな'],
          ['なぜ', 'なぜ'],
          ['きっと', 'きっと'],
          ['いつか', 'いつか'],
        ],
        0,
        [
          ['Tepat! みんなで berarti bersama-sama semuanya.', 'Correct! みんなで means all together as a group.'],
          ['なぜ berarti mengapa.', 'なぜ means why.'],
          ['きっと berarti pasti.', 'きっと means surely.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V625',
    meaning: ['dunia', 'world'],
    usage: [
      'Menyebut seluruh bumi/dunia (世界中の人々 = orang-orang di seluruh dunia) maupun lingkup bidang tertentu (音楽の世界 = dunia musik).',
      'Refers to the globe/world (世界中 = all around the world) as well as a specific sphere or realm (音楽の世界 = the world of music).',
    ],
    guide: {
      pos: 'noun',
      register: 'neutral',
      collocations: [
        { ja: '世界中[せかいじゅう]を旅[たび]する', translation: ['berkeliling dunia', 'to travel around the world'] },
        { ja: '世界[せかい]で一番[いちばん]', translation: ['nomor satu di dunia', 'number one in the world'] },
      ],
      kanjiLinks: [
        { character: '世', meaning: ['zaman; dunia', 'era; world'] },
        { character: '界', meaning: ['batas; wilayah', 'boundary; realm'] },
      ],
    },
    examples: [
      {
        context: ['Mimpi besar', 'Big dream'],
        ja: '将来[しょうらい]、世界中[せかいじゅう]のいろいろな国[くに]を旅行[りょこう]したいです。',
        translation: ['Di masa depan, saya ingin berwisata ke berbagai negara di seluruh dunia.', 'In the future, I want to travel to various countries around the world.'],
      },
      {
        context: ['Karya terkenal', 'Global popularity'],
        ja: '日本[にほん]のアニメは世界[せかい]のたくさんの人[ひと]に愛[あい]されています。',
        translation: ['Anime Jepang dicintai oleh banyak orang di seluruh dunia.', 'Japanese anime is loved by many people around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 世界[せかい].', 'Choose the right meaning for 世界[せかい].'],
        '世界[せかい]',
        [
          ['dunia', 'world'],
          ['luar negeri', 'foreign country'],
          ['masa depan', 'future'],
          ['budaya', 'culture'],
        ],
        0,
        [
          ['Benar! 世界[せかい] berarti dunia.', 'Correct! 世界[せかい] means world.'],
          ['Luar negeri adalah 外国[がいこく].', 'Foreign country is 外国[がいこく].'],
          ['Masa depan adalah 将来[しょうらい] / 未来[みらい].', 'Future is 将来[しょうらい] / 未来[みらい].'],
          ['Budaya adalah 文化[ぶんか].', 'Culture is 文化[ぶんか].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang harapan perdamaian bagi seluruh dunia berikut.', 'Complete this sentence about wishing for peace in the world.'],
        '（　）の人々[ひとびと]が平和[へいわ]に暮[く]らせることを願[ねが]っています。',
        [
          ['世界[せかい]', '世界[せかい]'],
          ['家事[かじ]', '家事[かじ]'],
          ['一日[いちにち]', '一日[いちにち]'],
          ['理由[りゆう]', '理由[りゆう]'],
        ],
        0,
        [
          ['Tepat! 世界の人々 berarti orang-orang di dunia.', 'Correct! 世界の人々 means people of the world.'],
          ['家事 berarti pekerjaan rumah tangga.', '家事 means housework.'],
          ['一日 berarti satu hari.', '一日 means one day.'],
          ['理由 berarti alasan.', '理由 means reason.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V626',
    meaning: ['ingin (memiliki benda)', 'to want (an object / thing)'],
    usage: [
      'Kata sifat-i untuk menginginkan BENDA/HAL, dengan partikel が (カメラが欲しい = saya ingin kamera). Untuk menginginkan TINDAKAN, jangan pakai 欲しい — pakai bentuk 〜たい!',
      'An i-adjective for wanting a THING, taking the particle が (カメラが欲しい = I want a camera). For wanting to DO an action, use 〜たい instead!',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '新[あたら]しいパソコンが欲[ほ]しい', translation: ['ingin komputer baru', 'to want a new computer'] },
        { ja: '時間[じかん]が欲[ほ]しい', translation: ['ingin punya waktu', 'to want more time'] },
      ],
      trap: {
        wrong: '新しい靴を欲しいです',
        right: '新[あたら]しい靴[くつ]が欲[ほ]しいです',
        note: [
          '欲[ほ]しい adalah kata sifat-i, sehingga benda yang diinginkan wajib memakai partikel が (bukan を)!',
          '欲[ほ]しい is an i-adjective, so the desired object takes が, not を!',
        ],
      },
      kanjiLinks: [{ character: '欲', meaning: ['keinginan; hasrat', 'desire; want'] }],
    },
    examples: [
      {
        context: ['Keinginan belanja', 'Wish list'],
        ja: '写真[しゃしん]をきれいに撮[と]りたいので、いいカメラが欲[ほ]しいです。',
        translation: ['Karena ingin memotret dengan bagus, saya ingin sebuah kamera yang bagus.', 'I want to take great photos, so I want a good camera.'],
      },
      {
        context: ['Hadiah ulang tahun', 'Birthday wish'],
        ja: '誕生日[たんじょうび]に何[なに]が一番[いちばん]欲[ほ]しいですか。',
        translation: ['Apa yang paling kamu inginkan untuk ulang tahunmu?', 'What do you want most for your birthday?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 欲[ほ]しい.', 'Choose the right meaning for 欲[ほ]しい.'],
        '欲[ほ]しい',
        [
          ['ingin (memiliki benda)', 'to want (a thing)'],
          ['ingin melakukan', 'want to do'],
          ['ingin menjadi', 'want to become'],
          ['bisa; mampu', 'can; to be able to'],
        ],
        0,
        [
          ['Benar! 欲[ほ]しい dipakai untuk menginginkan benda/hal.', 'Correct! 欲[ほ]しい is used to express wanting a thing.'],
          ['Ingin melakukan adalah やりたい.', 'Want to do is やりたい.'],
          ['Ingin menjadi adalah なりたい.', 'Want to become is なりたい.'],
          ['Bisa/mampu adalah できる.', 'Can/to be able to is できる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang keinginan memiliki kamus elektronik berikut.', 'Complete this sentence about wanting a bicycle.'],
        '駅[えき]まで毎日[まいにち]歩[ある]くのが大変[たいへん]なので、自転車[じてんしゃ]が（　）です。',
        [
          ['欲[ほ]しい', '欲[ほ]しい'],
          ['なりたい', 'なりたい'],
          ['やりたい', 'やりたい'],
          ['きっと', 'きっと'],
        ],
        0,
        [
          ['Tepat! 自転車が欲しいです berarti saya ingin (memiliki) sepeda.', 'Correct! 自転車が欲しいです means I want a bicycle.'],
          ['なりたい berarti ingin menjadi (bukan memiliki benda).', 'なりたい means want to become.'],
          ['やりたい berarti ingin melakukan.', 'やりたい means want to do.'],
          ['きっと berarti pasti.', 'きっと means surely.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V627',
    meaning: ['ingin melakukan', 'want to do'],
    usage: [
      'Bentuk 〜たい dari kata kerja やる (melakukan, lebih lisan/energik daripada する). Berkonjugasi seperti kata sifat-i (やりたくない "tidak ingin melakukan", やりたかった "dulu ingin melakukan").',
      'The 〜たい desiderative form of やる (a lively/spoken synonym of する). Conjugates like an i-adjective (やりたくない "do not want to do").',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: 'やりたいこと', translation: ['hal yang ingin dilakukan', 'something one wants to do'] },
        { ja: 'いつかやってみたい / やりたい', translation: ['ingin melakukannya suatu hari', 'want to do it someday'] },
      ],
    },
    examples: [
      {
        context: ['Merencanakan liburan', 'Holiday plans'],
        ja: '夏休[なつやす]みにやりたいことがたくさんあります。',
        translation: ['Ada banyak sekali hal yang ingin saya lakukan pada liburan musim panas.', 'There are lots of things I want to do during summer vacation.'],
      },
      {
        context: ['Memilih pekerjaan', 'Choosing a job'],
        ja: '将来[しょうらい]、本当[ほんとう]にやりたい仕事[しごと]を見[み]つけたいです。',
        translation: ['Di masa depan saya ingin menemukan pekerjaan yang benar-benar ingin saya tekuni.', 'In the future, I want to find work that I genuinely want to do.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk やりたい.', 'Choose the right meaning for やりたい.'],
        'やりたい',
        [
          ['ingin melakukan', 'want to do'],
          ['ingin menjadi', 'want to become'],
          ['ingin (benda)', 'want (thing)'],
          ['berusaha keras', 'to do one’s best'],
        ],
        0,
        [
          ['Benar! やりたい berarti ingin melakukan.', 'Correct! やりたい means want to do.'],
          ['Ingin menjadi adalah なりたい.', 'Want to become is なりたい.'],
          ['Ingin benda adalah 欲[ほ]しい.', 'Want a thing is 欲[ほ]しい.'],
          ['Berusaha keras adalah 頑張[がんば]る.', 'To do one’s best is 頑張[がんば]る.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan tentang kegiatan yang ingin dilakukan di Jepang berikut.', 'Complete this question asking what someone wants to do in Japan.'],
        '日本[にほん]へ行[い]ったら、一番[いちばん]（　）ことは何[なん]ですか。',
        [
          ['やりたい', 'やりたい'],
          ['欲[ほ]しい', '欲[ほ]しい'],
          ['なぜ', 'なぜ'],
          ['いつか', 'いつか'],
        ],
        0,
        [
          ['Tepat! 一番やりたいこと berarti hal yang paling ingin dilakukan.', 'Correct! 一番やりたいこと means the thing you most want to do.'],
          ['欲しい dipakai untuk benda, bukan kata kerja こと (melakukan).', '欲しい is for wanting objects, not actions.'],
          ['なぜ berarti mengapa.', 'なぜ means why.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V628',
    meaning: ['ingin menjadi', 'want to become; want to be'],
    usage: [
      'Bentuk 〜たい dari kata kerja なる (menjadi). Profesi atau keadaan yang diinginkan wajib memakai partikel に (〈kata benda〉 になりたい: 先生になりたい = ingin menjadi guru), BUKAN を!',
      'The 〜たい form of なる (to become). The desired profession or state ALWAYS takes に (〈noun〉 になりたい: 先生になりたい = want to become a teacher), NEVER を!',
    ],
    guide: {
      pos: 'i-adj',
      register: 'neutral',
      collocations: [
        { ja: '先生[せんせい]になりたい', translation: ['ingin menjadi guru', 'want to become a teacher'] },
        { ja: '上手[じょうず]になりたい', translation: ['ingin menjadi mahir', 'want to become skilled'] },
      ],
      trap: {
        wrong: '医者をなりたいです',
        right: '医者[いしゃ]になりたいです',
        note: [
          'Kata kerja なる dan bentuk なりたい menandai hasil perubahan dengan partikel に (医者になりたい), bukan を.',
          'なる and なりたい always mark the resulting state or role with に (医者になりたい), never を.',
        ],
      },
    },
    examples: [
      {
        context: ['Cita-cita profesi', 'Career aspiration'],
        ja: '将来[しょうらい]、人[ひと]の役[やく]に立[た]つ看護師[かんごし]になりたいです。',
        translation: ['Di masa depan saya ingin menjadi perawat yang berguna bagi orang lain.', 'In the future I want to become a nurse who helps people.'],
      },
      {
        context: ['Belajar bahasa', 'Language goal'],
        ja: '一年後[いちねんご]には日本語[にほんご]がもっと上手[じょうず]になりたいです。',
        translation: ['Setahun lagi saya ingin menjadi lebih mahir berbahasa Jepang.', 'A year from now I want to become much better at Japanese.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk なりたい.', 'Choose the right meaning for なりたい.'],
        'なりたい',
        [
          ['ingin menjadi', 'want to become'],
          ['ingin melakukan', 'want to do'],
          ['ingin (benda)', 'want (thing)'],
          ['memutuskan', 'to decide'],
        ],
        0,
        [
          ['Benar! なりたい berarti ingin menjadi.', 'Correct! なりたい means want to become.'],
          ['Ingin melakukan adalah やりたい.', 'Want to do is やりたい.'],
          ['Ingin benda adalah 欲[ほ]しい.', 'Want a thing is 欲[ほ]しい.'],
          ['Memutuskan adalah 決[き]める.', 'To decide is 決[き]める.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang cita-cita menjadi koki berikut.', 'Complete this sentence about wanting to become a chef.'],
        '料理[りょうり]が好[す]きなので、いつか有名[ゆうめい]なシェフに（　）です。',
        [
          ['なりたい', 'なりたい'],
          ['欲[ほ]しい', '欲[ほ]しい'],
          ['やりたい', 'やりたい'],
          ['どうして', 'どうして'],
        ],
        0,
        [
          ['Tepat! シェフになりたいです berarti ingin menjadi koki.', 'Correct! シェフになりたいです means I want to become a chef.'],
          ['欲しい berarti ingin benda.', '欲しい means to want an object.'],
          ['やりたい berarti ingin melakukan.', 'やりたい means want to do.'],
          ['どうして berarti mengapa.', 'どうして means why.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V629',
    meaning: ['berusaha keras; berjuang; semangat', 'to do one’s best; to work hard'],
    usage: [
      'Salah satu kata paling dicintai dalam budaya Jepang. Dipakai untuk menyemangati orang lain (頑張ってください! "Semangat ya!") maupun menyatakan tekad sendiri (頑張ります! "Saya akan berusaha sebaik mungkin!").',
      'One of the most iconic Japanese verbs. Used to encourage others (頑張ってください "Do your best!") and to declare your own determination (頑張ります "I will work hard!").',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: 'テストを頑張[がんば]る', translation: ['berjuang mengerjakan ujian', 'to do one’s best on the test'] },
        { ja: '頑張[がんば]ってください', translation: ['semangat! / semoga berhasil!', 'do your best! / good luck!'] },
      ],
      kanjiLinks: [{ character: '張', meaning: ['meregangkan; mengerahkan tenaga', 'stretch; exert'] }],
    },
    examples: [
      {
        context: ['Menyemangati teman', 'Cheering on a friend'],
        ja: '明後日[あさって]の面接[めんせつ]、頑張[がんば]ってくださいね。応援[おうえん]しています。',
        translation: ['Semangat ya untuk wawancara lusa. Aku mendukungmu.', 'Good luck with your interview the day after tomorrow. I am rooting for you.'],
      },
      {
        context: ['Tekad diri', 'Personal resolve'],
        ja: '合格[ごうかく]できるように、最後[さいご]まで諦[あきら]めないで頑張[がんば]ります。',
        translation: ['Agar bisa lulus, saya akan berusaha keras tanpa menyerah sampai akhir.', 'I will work hard without giving up until the end so I can pass.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 頑張[がんば]る.', 'Choose the right meaning for 頑張[がんば]る.'],
        '頑張[がんば]る',
        [
          ['berusaha keras; berjuang', 'to do one’s best; to work hard'],
          ['melanjutkan', 'to continue'],
          ['memilih', 'to choose'],
          ['memutuskan', 'to decide'],
        ],
        0,
        [
          ['Benar! 頑張[がんば]る berarti berusaha keras atau berjuang.', 'Correct! 頑張[がんば]る means to do one’s best or work hard.'],
          ['Melanjutkan adalah 続[つづ]ける.', 'To continue is 続[つづ]ける.'],
          ['Memilih adalah 選[えら]ぶ.', 'To choose is 選[えら]ぶ.'],
          ['Memutuskan adalah 決[き]める.', 'To decide is 決[き]める.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ungkapan tekad di hari pertama bekerja berikut.', 'Complete this expression of determination on the first day at a new job.'],
        '今日[きょう]から新[あたら]しい仕事[しごと]が始[はじ]まります。一生懸命[いっしょうけんめい]（　）！',
        [
          ['頑張[がんば]ります', '頑張[がんば]ります'],
          ['選[えら]びます', '選[えら]びます'],
          ['願[ねが]います', '願[ねが]います'],
          ['思[おも]います', '思[おも]います'],
        ],
        0,
        [
          ['Tepat! 一生懸命頑張ります berarti saya akan berusaha sekuat tenaga.', 'Correct! 一生懸命頑張ります means I will work as hard as I can.'],
          ['選ぶ berarti memilih.', '選ぶ means to choose.'],
          ['願う berarti berharap/memohon.', '願う means to wish.'],
          ['思う berarti berpikir/merasa.', '思う means to think.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V630',
    meaning: ['melanjutkan; meneruskan', 'to continue (something); to keep up'],
    usage: [
      'Kata kerja transitif golongan 2 (他動詞: 勉強を続ける = melanjutkan belajar). Bisa juga ditempel langsung setelah bentuk-masu kata kerja lain (走り続ける = terus berlari). Pasangan intransitifnya 続く (つづく).',
      'Transitive ichidan verb (勉強を続ける = continue studying). Also attaches to verb masu-stems (走り続ける = keep running). Intransitive partner: 続く (つづく).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '勉強[べんきょう]を続[つづ]ける', translation: ['melanjutkan belajar', 'to continue studying'] },
        { ja: '仕事[しごと]を続[つづ]ける', translation: ['meneruskan pekerjaan', 'to continue working'] },
      ],
      kanjiLinks: [{ character: '続', meaning: ['berlanjut; meneruskan', 'continue'] }],
    },
    examples: [
      {
        context: ['Konsistensi', 'Consistency'],
        ja: '難[むずか]しくても、日本語[にほんご]の勉強[べんきょう]をずっと続[つづ]けたいです。',
        translation: ['Meskipun sulit, saya ingin terus melanjutkan belajar bahasa Jepang.', 'Even when it is difficult, I want to keep continuing my Japanese studies.'],
      },
      {
        context: ['Olahraga rutin', 'Regular exercise'],
        ja: '毎朝[まいあさ]のジョギングをもう一年[いちねん]続[つづ]けています。',
        translation: ['Saya sudah meneruskan joging setiap pagi selama satu tahun.', 'I have kept up my morning jogging for a whole year now.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 続[つづ]ける.', 'Choose the right meaning for 続[つづ]ける.'],
        '続[つづ]ける',
        [
          ['melanjutkan; meneruskan', 'to continue'],
          ['memutuskan', 'to decide'],
          ['memilih', 'to choose'],
          ['mempertimbangkan', 'to consider'],
        ],
        0,
        [
          ['Benar! 続[つづ]ける berarti melanjutkan atau meneruskan.', 'Correct! 続[つづ]ける means to continue.'],
          ['Memutuskan adalah 決[き]める.', 'To decide is 決[き]める.'],
          ['Memilih adalah 選[えら]ぶ.', 'To choose is 選[えら]ぶ.'],
          ['Mempertimbangkan adalah 考[かんが]える.', 'To consider is 考[かんが]える.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang meneruskan kebiasaan menulis catatan harian berikut.', 'Complete this sentence about keeping up a daily journal.'],
        '大学[だいがく]を卒業[そつぎょう]しても、ピアノの練習[れんしゅう]は（　）つもりです。',
        [
          ['続[つづ]ける', '続[つづ]ける'],
          ['選[えら]ぶ', '選[えら]ぶ'],
          ['決[き]める', '決[き]める'],
          ['できる', 'できる'],
        ],
        0,
        [
          ['Tepat! 練習を続けるつもりです berarti berniat meneruskan latihan.', 'Correct! 練習を続けるつもりです means I intend to keep practicing.'],
          ['選ぶ berarti memilih.', '選ぶ means to choose.'],
          ['決める berarti memutuskan.', '決める means to decide.'],
          ['できる berarti bisa.', 'できる means to be able to.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V631',
    meaning: ['memilih', 'to choose; to select'],
    usage: [
      'Kata kerja golongan 1 transitif untuk memilih satu atau beberapa opsi dari berbagai pilihan (好きな色を選ぶ = memilih warna kesukaan). Bentuk-te-nya adalah 選んで (えらんで).',
      'Transitive godan verb for choosing from options (好きな色を選ぶ = choose a favorite color). Its te-form is 選んで.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '好[す]きなものを選[えら]ぶ', translation: ['memilih yang disukai', 'to choose what one likes'] },
        { ja: 'プレゼントを選[えら]ぶ', translation: ['memilih hadiah', 'to pick out a gift'] },
      ],
      kanjiLinks: [{ character: '選', meaning: ['memilih', 'choose; select'] }],
    },
    examples: [
      {
        context: ['Memilih jurusan', 'Choosing a major'],
        ja: '将来[しょうらい]の仕事[しごと]を考[かんが]えて、この大学[だいがく]を選[えら]びました。',
        translation: ['Dengan mempertimbangkan karier masa depan, saya memilih universitas ini.', 'Thinking about my future career, I chose this university.'],
      },
      {
        context: ['Mengerjakan soal ujian', 'Taking a quiz'],
        ja: '四[よっ]つの中[なか]から正[ただ]しい答[こた]えを一[ひと]つ選[えら]んでください。',
        translation: ['Pilihlah satu jawaban yang benar dari empat pilihan.', 'Please choose one correct answer from the four options.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 選[えら]ぶ.', 'Choose the right meaning for 選[えら]ぶ.'],
        '選[えら]ぶ',
        [
          ['memilih', 'to choose; to select'],
          ['memutuskan', 'to decide'],
          ['berharap', 'to wish'],
          ['berpikir', 'to think'],
        ],
        0,
        [
          ['Benar! 選[えら]ぶ berarti memilih.', 'Correct! 選[えら]ぶ means to choose or select.'],
          ['Memutuskan adalah 決[き]める.', 'To decide is 決[き]める.'],
          ['Berharap/memohon adalah 願[ねが]う.', 'To wish is 願[ねが]う.'],
          ['Berpikir adalah 思[おも]う / 考[かんが]える.', 'To think is 思[おも]う / 考[かんが]える.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memilih hadiah ulang tahun untuk ibu berikut.', 'Complete this sentence about picking out a birthday gift for mom.'],
        'デパートで母[はは]の誕生日[たんじょうび]プレゼントを（　）います。',
        [
          ['選[えら]んで', '選[えら]んで'],
          ['続[つづ]けて', '続[つづ]けて'],
          ['頑張[がんば]って', '頑張[がんば]って'],
          ['できて', 'できて'],
        ],
        0,
        [
          ['Tepat! プレゼントを選んでいます berarti sedang memilih hadiah.', 'Correct! プレゼントを選んでいます means picking out a gift.'],
          ['続ける berarti melanjutkan.', '続ける means to continue.'],
          ['頑張る berarti berusaha keras.', '頑張る means to work hard.'],
          ['できる berarti bisa.', 'できる means to be able to.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V632',
    meaning: ['memutuskan; menentukan', 'to decide; to set'],
    usage: [
      'Kata kerja transitif golongan 2 (他動詞) untuk mengambil keputusan sendiri (予定を決める "menentukan jadwal", 行くことに決める "memutuskan untuk pergi"). Pasangan intransitifnya adalah 決まる (きまる, telah diputuskan).',
      'Transitive ichidan verb for making a decision (予定を決める "set a schedule", 行くことに決める "decide to go"). Intransitive partner: 決まる (きまる, to be decided).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '予定[よてい]を決[き]める', translation: ['menentukan jadwal', 'to decide the schedule'] },
        { ja: '進路[しんろ]を決[き]める', translation: ['menentukan jalur masa depan', 'to decide one’s future path'] },
      ],
      kanjiLinks: [{ character: '決', meaning: ['memutuskan', 'decide'] }],
    },
    examples: [
      {
        context: ['Keputusan besar', 'Big decision'],
        ja: 'よく考[かんが]えて、来年[らいねん]日本[にほん]へ留学[りゅうがく]することに決[き]めました。',
        translation: ['Setelah berpikir matang, saya memutuskan untuk kuliah di Jepang tahun depan.', 'After thinking carefully, I decided to study abroad in Japan next year.'],
      },
      {
        context: ['Membuat janji', 'Making plans'],
        ja: 'みんなで旅行[りょこう]の日[ひ]と場所[ばしょ]を決[き]めましょう。',
        translation: ['Mari kita tentukan tanggal dan tempat wisata bersama-sama.', 'Let’s decide the date and destination of our trip together.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 決[き]める.', 'Choose the right meaning for 決[き]める.'],
        '決[き]める',
        [
          ['memutuskan; menentukan', 'to decide; to set'],
          ['memilih', 'to choose'],
          ['melanjutkan', 'to continue'],
          ['bisa', 'to be able to'],
        ],
        0,
        [
          ['Benar! 決[き]める berarti memutuskan atau menentukan.', 'Correct! 決[き]める means to decide.'],
          ['Memilih adalah 選[えら]ぶ.', 'To choose is 選[えら]ぶ.'],
          ['Melanjutkan adalah 続[つづ]ける.', 'To continue is 続[つづ]ける.'],
          ['Bisa adalah できる.', 'To be able to is できる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang menetapkan aturan kelas bersama berikut.', 'Complete this sentence about deciding on a meeting time.'],
        'まだ何[なに]を食[た]べるか（　）いません。メニューを見[み]ましょう。',
        [
          ['決[き]めて', '決[き]めて'],
          ['願[ねが]って', '願[ねが]って'],
          ['頑張[がんば]って', '頑張[がんば]って'],
          ['続[つづ]けて', '続[つづ]けて'],
        ],
        0,
        [
          ['Tepat! まだ決めていません berarti saya belum memutuskan.', 'Correct! まだ決めていません means I have not decided yet.'],
          ['願う berarti berharap/memohon.', '願う means to wish.'],
          ['頑張る berarti berusaha keras.', '頑張る means to do one’s best.'],
          ['続ける berarti melanjutkan.', '続ける means to continue.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V633',
    meaning: ['berpikir (mendalam); mempertimbangkan', 'to think (carefully); to consider'],
    usage: [
      'Menekankan proses berpikir secara sadar, logis, atau menimbang keputusan (将来のことを考える = memikirkan masa depan, よく考える = berpikir matang-matang). Bandingkan dengan 思う yang lebih intuitif/emosional.',
      'Emphasizes deliberate, analytical thought or weighing a decision (将来のことを考える "think about the future", よく考える "think carefully"). Contrast with 思う (more intuitive/opinion-based).',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: 'よく考[かんが]える', translation: ['berpikir matang-matang', 'to think carefully'] },
        { ja: '将来[しょうらい]のことを考[かんが]える', translation: ['memikirkan soal masa depan', 'to think about the future'] },
      ],
      nuance: [
        {
          compareTerm: '思う',
          compareReading: 'おもう',
          diff: [
            '考える = memeras otak, mempertimbangkan opsi, atau mencari solusi; 思う = merasa, berpendapat spontan, atau mengira (〜と思います).',
            '考える = deliberate reasoning, planning, or considering options; 思う = intuitive feeling, impression, or stating an opinion (〜と思います).',
          ],
        },
      ],
      kanjiLinks: [{ character: '考', meaning: ['berpikir; menimbang', 'think; consider'] }],
    },
    examples: [
      {
        context: ['Mempertimbangkan tawaran', 'Weighing an offer'],
        ja: '大切[たいせつ]なことなので、少[すこ]し時間[じかん]をもらって考[かんが]えます。',
        translation: ['Karena ini hal penting, saya minta sedikit waktu untuk mempertimbangkannya.', 'Because this is important, I will take a little time to think it over.'],
      },
      {
        context: ['Memecahkan soal', 'Solving a problem'],
        ja: '自分[じぶん]でよく考[かんが]えてから答[こた]えを書[か]いてください。',
        translation: ['Berpikirlah baik-baik sendiri dulu, baru tulis jawabannya.', 'Please think carefully for yourself before writing the answer.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 考[かんが]える.', 'Choose the right meaning for 考[かんが]える.'],
        '考[かんが]える',
        [
          ['berpikir (mendalam); mempertimbangkan', 'to think carefully; to consider'],
          ['memilih', 'to choose'],
          ['melanjutkan', 'to continue'],
          ['berharap', 'to wish'],
        ],
        0,
        [
          ['Benar! 考[かんが]える berarti berpikir mendalam atau mempertimbangkan.', 'Correct! 考[かんが]える means to think carefully or consider.'],
          ['Memilih adalah 選[えら]ぶ.', 'To choose is 選[えら]ぶ.'],
          ['Melanjutkan adalah 続[つづ]ける.', 'To continue is 続[つづ]ける.'],
          ['Berharap/memohon adalah 願[ねが]う.', 'To wish is 願[ねが]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang memikirkan ide presentasi baru berikut.', 'Complete this sentence about coming up with ideas for a project.'],
        '文化祭[ぶんかさい]で何[なに]をするか、みんなでアイデアを（　）います。',
        [
          ['考[かんが]えて', '考[かんが]えて'],
          ['できて', 'できて'],
          ['頑張[がんば]って', '頑張[がんば]って'],
          ['願[ねが]って', '願[ねが]って'],
        ],
        0,
        [
          ['Tepat! アイデアを考える berarti memikirkan / merancang ide.', 'Correct! アイデアを考える means to brainstorm/think up ideas.'],
          ['できる berarti bisa.', 'できる means to be able to.'],
          ['頑張る berarti berusaha keras.', '頑張る means to work hard.'],
          ['願う berarti berharap.', '願う means to wish.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V634',
    meaning: ['berpendapat; merasa; mengira', 'to think; to feel; to believe'],
    usage: [
      'Paling sering dipakai dalam pola tata bahasa 〈bentuk biasa〉 + と思います ("menurut saya / saya rasa..."). Untuk menyatakan pendapat yang menetap atau rencana pribadi, bentuk と思っています sangat alami.',
      'Most commonly used in the grammar pattern 〈plain form〉 + と思います ("I think that..."). For ongoing thoughts or personal intentions, と思っています sounds very natural.',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '〜と思[おも]います', translation: ['saya pikir / menurut saya...', 'I think that...'] },
        { ja: '行[い]きたいと思[おも]っています', translation: ['saya berpikir ingin pergi', 'I am thinking of going'] },
      ],
      kanjiLinks: [{ character: '思', meaning: ['berpikir; merasa', 'think; feel'] }],
    },
    examples: [
      {
        context: ['Menyatakan pendapat', 'Giving an opinion'],
        ja: '日本[にほん]の生活[せいかつ]はとても便利[べんり]だと思[おも]います。',
        translation: ['Menurut saya, kehidupan di Jepang sangat praktis.', 'I think life in Japan is very convenient.'],
      },
      {
        context: ['Rencana belajar', 'Study intention'],
        ja: '来年[らいねん]はＮ４のテストを受[う]けようと思[おも]っています。',
        translation: ['Tahun depan saya berencana mengikuti ujian N4.', 'Next year I am thinking of taking the N4 exam.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 思[おも]う.', 'Choose the right meaning for 思[おも]う.'],
        '思[おも]う',
        [
          ['berpendapat; merasa; berpikir', 'to think; to feel'],
          ['memutuskan', 'to decide'],
          ['berusaha keras', 'to work hard'],
          ['bisa', 'to be able to'],
        ],
        0,
        [
          ['Benar! 思[おも]う berarti berpendapat, merasa, atau berpikir.', 'Correct! 思[おも]う means to think or feel.'],
          ['Memutuskan adalah 決[き]める.', 'To decide is 決[き]める.'],
          ['Berusaha keras adalah 頑張[がんば]る.', 'To work hard is 頑張[がんば]る.'],
          ['Bisa adalah できる.', 'To be able to is できる.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi ungkapan pendapat tentang ramalan cuaca besok berikut.', 'Complete this sentence expressing an opinion about tomorrow’s weather.'],
        '雲[くも]が多[おお]いので、あしたは雨[あめ]が降[ふ]ると（　）。',
        [
          ['思[おも]います', '思[おも]います'],
          ['選[えら]びます', '選[えら]びます'],
          ['続[つづ]けます', '続[つづ]けます'],
          ['できます', 'できます'],
        ],
        0,
        [
          ['Tepat! Pola 〜と思います berarti "saya rasa / menurut saya...".', 'Correct! The pattern 〜と思います means "I think that...".'],
          ['選ぶ berarti memilih.', '選ぶ means to choose.'],
          ['続ける berarti melanjutkan.', '続ける means to continue.'],
          ['できる berarti bisa.', 'できる means to be able to.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V635',
    meaning: ['berharap; memohon; mendoakan', 'to wish; to hope for; to pray'],
    usage: [
      'Menyatakan harapan tulus dari hati (kesehatan, keberhasilan, kedamaian). Juga menjadi akar kata dari ungkapan sopan yang sangat terkenal: お願いします ("tolong / mohon bantuannya").',
      'Expresses a heartfelt wish or prayer (for health, success, or peace). It is also the root of the ubiquitous polite phrase お願いします ("please").',
    ],
    guide: {
      pos: 'verb-1',
      transitivity: 'transitive',
      register: 'neutral',
      collocations: [
        { ja: '成功[せいこう]を願[ねが]う', translation: ['mendoakan / mengharapkan kesuksesan', 'to wish for success'] },
        { ja: '家族[かぞく]の健康[けんこう]を願[ねが]う', translation: ['mendoakan kesehatan keluarga', 'to wish for one’s family’s health'] },
      ],
      kanjiLinks: [{ character: '願', meaning: ['berharap; memohon', 'wish; request'] }],
    },
    examples: [
      {
        context: ['Ucapan perpisahan', 'Farewell wish'],
        ja: 'これからもずっと元気[げんき]でいることを心[こころ]から願[ねが]っています。',
        translation: ['Saya berharap dari lubuk hati agar Anda selalu sehat seterusnya.', 'I sincerely wish for you to always stay healthy from now on.'],
      },
      {
        context: ['Di kuil Tahun Baru', 'New Year’s shrine visit'],
        ja: '神社[じんじゃ]でテストの合格[ごうかく]を願[ねが]いました。',
        translation: ['Di kuil Shinto saya berdoa agar lulus ujian.', 'I wished for exam success at the shrine.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk 願[ねが]う.', 'Choose the right meaning for 願[ねが]う.'],
        '願[ねが]う',
        [
          ['berharap; memohon; mendoakan', 'to wish; to pray for'],
          ['memilih', 'to choose'],
          ['melanjutkan', 'to continue'],
          ['mempertimbangkan', 'to consider'],
        ],
        0,
        [
          ['Benar! 願[ねが]う berarti berharap, memohon, atau mendoakan.', 'Correct! 願[ねが]う means to wish or pray for.'],
          ['Memilih adalah 選[えら]ぶ.', 'To choose is 選[えら]ぶ.'],
          ['Melanjutkan adalah 続[つづ]ける.', 'To continue is 続[つづ]ける.'],
          ['Mempertimbangkan adalah 考[かんが]える.', 'To consider is 考[かんが]える.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi doa untuk kesuksesan teman yang akan berangkat ke luar negeri berikut.', 'Complete this wish for a friend’s happiness and success.'],
        '友達[ともだち]の夢[ゆめ]がかなうように、いつも（　）います。',
        [
          ['願[ねが]って', '願[ねが]って'],
          ['選[えら]んで', '選[えら]んで'],
          ['決[き]めて', '決[き]めて'],
          ['できて', 'できて'],
        ],
        0,
        [
          ['Tepat! いつも願っています berarti saya selalu berharap/mendoakan.', 'Correct! いつも願っています means I am always wishing/hoping.'],
          ['選ぶ berarti memilih.', '選ぶ means to choose.'],
          ['決める berarti memutuskan.', '決める means to decide.'],
          ['できる berarti bisa.', 'できる means to be able to.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V636',
    meaning: ['bisa; mampu; selesai / jadi', 'to be able to; can; to be ready / completed'],
    usage: [
      'Kata kerja golongan 2 yang sangat penting: (1) menyatakan kemampuan (〈keterampilan / bentuk kamus + こと〉 ができる), dan (2) menyatakan sesuatu selesai dibuat atau baru dibuka (料理ができた "masakan sudah jadi", 新しい店ができた "toko baru telah buka"). Wajib memakai partikel が!',
      'Essential ichidan verb: (1) ability (〈skill / dictionary verb + こと〉 ができる), and (2) completion or creation (料理ができた "dinner is ready", 新しい店ができた "a new shop opened"). Always takes が, not を!',
    ],
    guide: {
      pos: 'verb-2',
      transitivity: 'intransitive',
      register: 'neutral',
      collocations: [
        { ja: '日本語[にほんご]ができる', translation: ['bisa berbahasa Jepang', 'to know / speak Japanese'] },
        { ja: '料理[りょうり]ができる', translation: ['bisa memasak / masakan sudah jadi', 'can cook / the food is ready'] },
      ],
      trap: {
        wrong: 'ピアノをできます',
        right: 'ピアノができます / ピアノを弾[ひ]くことができます',
        note: [
          'できる adalah kata kerja potensial/intransitif sehingga objek kemampuannya WAJIB memakai partikel が (ピアノができます), bukan を!',
          'できる is intransitive/potential, so the skill or object ALWAYS takes が (ピアノができます), never を!',
        ],
      },
    },
    examples: [
      {
        context: ['Kemampuan diri', 'Personal ability'],
        ja: '私[わたし]は簡単[かんたん]な日本料理[にほんりょうり]を作[つく]ることができます。',
        translation: ['Saya bisa membuat masakan Jepang yang sederhana.', 'I can cook simple Japanese dishes.'],
      },
      {
        context: ['Kabar baru', 'New opening'],
        ja: '駅[えき]の前[まえ]に大[おお]きい図書館[としょかん]ができました。',
        translation: ['Di depan stasiun baru saja berdiri perpustakaan besar.', 'A large library was just built in front of the station.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk できる.', 'Choose the right meaning for できる.'],
        'できる',
        [
          ['bisa; mampu; selesai/jadi', 'to be able to; can; to be ready'],
          ['memutuskan', 'to decide'],
          ['berusaha keras', 'to do one’s best'],
          ['berpendapat', 'to think'],
        ],
        0,
        [
          ['Benar! できる berarti bisa/mampu atau selesai/jadi.', 'Correct! できる means to be able to or to be completed.'],
          ['Memutuskan adalah 決[き]める.', 'To decide is 決[き]める.'],
          ['Berusaha keras adalah 頑張[がんば]る.', 'To do one’s best is 頑張[がんば]る.'],
          ['Berpendapat adalah 思[おも]う.', 'To think is 思[おも]う.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang kemampuan berenang berikut.', 'Complete this sentence about being able to swim.'],
        '練習[れんしゅう]したおかげで、二十五[にじゅうご]メートル泳[およ]ぐことが（　）ようになりました。',
        [
          ['できる', 'できる'],
          ['選[えら]ぶ', '選[えら]ぶ'],
          ['決[き]める', '決[き]める'],
          ['願[ねが]う', '願[ねが]う'],
        ],
        0,
        [
          ['Tepat! 泳ぐことができるようになりました berarti sudah menjadi bisa berenang.', 'Correct! 泳ぐことができるようになりました means became able to swim.'],
          ['選ぶ berarti memilih.', '選ぶ means to choose.'],
          ['決める berarti memutuskan.', '決める means to decide.'],
          ['願う berarti berharap.', '願う means to wish.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V637',
    meaning: ['mengapa; kenapa', 'why'],
    usage: [
      'Kata tanya "mengapa" yang paling sopan dan alami dalam percakapan sehari-hari (sering diakhiri 〜んですか untuk menanyakan alasan dengan halus). Lebih lembut daripada なぜ dan lebih sopan daripada なんで.',
      'The most natural, polite everyday word for "why" in conversation (commonly paired with 〜んですか). Softer than なぜ and more polite than casual なんで.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'どうしてですか', translation: ['mengapa begitu?', 'why is that?'] },
        { ja: 'どうして日本語[にほんご]を勉強[べんきょう]しますか', translation: ['mengapa kamu belajar bahasa Jepang?', 'why do you study Japanese?'] },
      ],
      nuance: [
        {
          compareTerm: 'なぜ',
          compareReading: 'なぜ',
          diff: [
            'どうして paling hangat dan lazim dalam percakapan sopan sehari-hari; なぜ terasa lebih formal/tulisan dan kadang terdengar terlalu tajam jika diucapkan langsung tanpa penghalus.',
            'どうして is the warm, everyday spoken word for "why"; なぜ sounds more formal/written and can feel blunt in casual speech.',
          ],
        },
      ],
    },
    examples: [
      {
        context: ['Bertanya motivasi', 'Asking about motivation'],
        ja: 'どうして日本[にほん]へ留学[りゅうがく]しようと思[おも]ったんですか。',
        translation: ['Mengapa kamu terpikir untuk studi ke Jepang?', 'Why did you decide to study abroad in Japan?'],
      },
      {
        context: ['Keterlambatan teman', 'Asking why someone is late'],
        ja: 'きょうはどうしてそんなにおそくなったんですか。',
        translation: ['Hari ini kenapa bisa terlambat sampai semalam ini?', 'Why were you so late today?'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk どうして.', 'Choose the right meaning for どうして.'],
        'どうして',
        [
          ['mengapa; kenapa', 'why'],
          ['pasti', 'surely'],
          ['suatu hari nanti', 'someday'],
          ['semua orang', 'everyone'],
        ],
        0,
        [
          ['Benar! どうして berarti mengapa atau kenapa.', 'Correct! どうして means why.'],
          ['Pasti adalah きっと.', 'Surely is きっと.'],
          ['Suatu hari nanti adalah いつか.', 'Someday is いつか.'],
          ['Semua orang adalah みんな.', 'Everyone is みんな.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan ramah tentang alasan menyukai kota Kyoto berikut.', 'Complete this friendly question asking why someone loves Kyoto.'],
        '（　）京都[きょうと]が一番[いちばん]好[す]きなんですか。',
        [
          ['どうして', 'どうして'],
          ['きっと', 'きっと'],
          ['いつか', 'いつか'],
          ['みんな', 'みんな'],
        ],
        0,
        [
          ['Tepat! どうして menanyakan alasan dengan nada percakapan yang ramah.', 'Correct! どうして asks "why" in a friendly conversational tone.'],
          ['きっと berarti pasti.', 'きっと means surely.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['みんな berarti semua orang.', 'みんな means everyone.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V638',
    meaning: ['mengapa (lebih formal / bahasa tulis)', 'why (more formal / written)'],
    usage: [
      'Sinonim lebih formal dari どうして. Sangat sering muncul di buku, berita, esai, dan wawancara resmi (なぜその会社を選びましたか = "Mengapa Anda memilih perusahaan tersebut?").',
      'More formal synonym of どうして. Common in books, news, essays, and formal interviews (なぜその会社を選びましたか = "Why did you choose that company?").',
    ],
    guide: {
      pos: 'adverb',
      register: 'formal',
      collocations: [
        { ja: 'なぜならば', translation: ['karena; sebabnya adalah (formal)', 'the reason is that (formal)'] },
        { ja: 'なぜその仕事[しごと]を選[えら]んだのか', translation: ['mengapa memilih pekerjaan itu', 'why one chose that job'] },
      ],
    },
    examples: [
      {
        context: ['Wawancara beasiswa', 'Scholarship interview'],
        ja: 'なぜこの大学[だいがく]で研究[けんきゅう]したいのか、理由[りゆう]を教[おし]えてください。',
        translation: ['Tolong jelaskan alasan mengapa Anda ingin meneliti di universitas ini.', 'Please tell us why you wish to conduct research at this university.'],
      },
      {
        context: ['Judul buku populer', 'Book title / article'],
        ja: 'なぜ世界[せかい]で日本[にほん]の文化[ぶんか]が人気[にんき]なのか考[かんが]えてみました。',
        translation: ['Saya mencoba memikirkan mengapa budaya Jepang populer di dunia.', 'I thought about why Japanese culture is popular around the world.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk なぜ.', 'Choose the right meaning for なぜ.'],
        'なぜ',
        [
          ['mengapa (formal)', 'why (formal)'],
          ['pasti', 'surely'],
          ['suatu hari nanti', 'someday'],
          ['kami; kita', 'we; us'],
        ],
        0,
        [
          ['Benar! なぜ berarti mengapa (bernuansa lebih formal/tertulis).', 'Correct! なぜ means why (more formal/written).'],
          ['Pasti adalah きっと.', 'Surely is きっと.'],
          ['Suatu hari nanti adalah いつか.', 'Someday is いつか.'],
          ['Kami/kita adalah 私[わたし]たち.', 'We/us is 私[わたし]たち.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi pertanyaan dalam esai tentang pentingnya bahasa asing berikut.', 'Complete this essay question asking why learning foreign languages matters.'],
        '（　）外国語[がいこくご]を学[まな]ぶことが大切[たいせつ]なのでしょうか。',
        [
          ['なぜ', 'なぜ'],
          ['きっと', 'きっと'],
          ['いつか', 'いつか'],
          ['欲[ほ]しい', '欲[ほ]しい'],
        ],
        0,
        [
          ['Tepat! なぜ sangat cocok untuk kalimat tanya bernada esai atau formal.', 'Correct! なぜ fits an analytical or formal question.'],
          ['きっと berarti pasti.', 'きっと means surely.'],
          ['いつか berarti suatu hari nanti.', 'いつか means someday.'],
          ['欲しい berarti ingin (benda).', '欲しい means to want (a thing).'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V639',
    meaning: ['pasti; tentu saja; niscaya', 'surely; certainly; definitely'],
    usage: [
      'Menyatakan keyakinan kuat penutur terhadap hal yang belum pasti secara faktual, sering untuk menyemangati (きっと合格できるよ = "Kamu pasti bisa lulus!") dan sering berpasangan dengan 〜と思います atau 〜でしょう.',
      'Expresses strong personal conviction or encouragement about the future (きっと合格できるよ = "You will surely pass!"), often paired with 〜と思います or 〜でしょう.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'きっとうまくいく', translation: ['pasti akan berjalan lancar', 'it will surely go well'] },
        { ja: 'きっと大丈夫[だいじょうぶ]', translation: ['pasti tidak apa-apa / pasti berhasil', 'it will surely be fine'] },
      ],
    },
    examples: [
      {
        context: ['Menyemangati teman', 'Encouraging a friend'],
        ja: '毎日[まいにち]あんなに頑張[がんば]ったから、きっと合格[ごうかく]できますよ。',
        translation: ['Karena kamu sudah berusaha sekeras itu tiap hari, pasti bisa lulus kok.', 'Because you worked so hard every day, you will surely pass.'],
      },
      {
        context: ['Optimisme', 'Optimism'],
        ja: 'あしたはきっと晴[は]れると思[おも]います。',
        translation: ['Saya yakin besok pasti cerah.', 'I am sure it will be sunny tomorrow.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk きっと.', 'Choose the right meaning for きっと.'],
        'きっと',
        [
          ['pasti; tentu saja', 'surely; definitely'],
          ['suatu hari nanti', 'someday'],
          ['mengapa', 'why'],
          ['semua orang', 'everyone'],
        ],
        0,
        [
          ['Benar! きっと berarti pasti atau niscaya.', 'Correct! きっと means surely or definitely.'],
          ['Suatu hari nanti adalah いつか.', 'Someday is いつか.'],
          ['Mengapa adalah どうして / なぜ.', 'Why is どうして / なぜ.'],
          ['Semua orang adalah みんな.', 'Everyone is みんな.'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat penyemangat agar tidak cemas sebelum ujian berikut.', 'Complete this encouraging reassurance before an interview.'],
        'たくさん練習[れんしゅう]したから、本番[ほんばん]も（　）大丈夫[だいじょうぶ]ですよ。',
        [
          ['きっと', 'きっと'],
          ['どうして', 'どうして'],
          ['なぜ', 'なぜ'],
          ['一日[いちにち]', '一日[いちにち]'],
        ],
        0,
        [
          ['Tepat! きっと大丈夫ですよ berarti pasti akan baik-baik saja kok.', 'Correct! きっと大丈夫ですよ means it will surely be fine.'],
          ['どうして berarti mengapa.', 'どうして means why.'],
          ['なぜ berarti mengapa (formal).', 'なぜ means why (formal).'],
          ['一日 berarti satu hari.', '一日 means one day.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
  {
    id: 'V640',
    meaning: ['suatu hari nanti; kapan-kapan', 'someday; one day'],
    usage: [
      'Gabungan いつ (kapan) + か (ketidaktentuan). Paling sering merujuk pada waktu yang belum ditentukan di masa depan (いつか日本へ行きたい = "Suatu hari nanti ingin pergi ke Jepang"), tetapi kadang juga berarti "pernah suatu ketika" di masa lalu.',
      'Compound of いつ (when) + か (uncertainty). Usually refers to an unspecified time in the future (いつか日本へ行きたい "I want to go to Japan someday"), and occasionally "once upon a time" in the past.',
    ],
    guide: {
      pos: 'adverb',
      register: 'neutral',
      collocations: [
        { ja: 'いつか日本[にほん]へ行[い]きたい', translation: ['suatu hari nanti ingin pergi ke Jepang', 'I want to go to Japan someday'] },
        { ja: 'いつかまた会[あ]いましょう', translation: ['mari bertemu lagi suatu hari nanti', 'let’s meet again someday'] },
      ],
    },
    examples: [
      {
        context: ['Impian wisata', 'Travel dream'],
        ja: 'いつか北海道[ほっかいどう]で雪[ゆき]まつりを見[み]てみたいです。',
        translation: ['Suatu hari nanti saya ingin melihat festival salju di Hokkaido.', 'Someday I want to see the Snow Festival in Hokkaido.'],
      },
      {
        context: ['Berpamitan dengan teman', 'Saying goodbye'],
        ja: '国[くに]へ帰[かえ]っても、いつかまた東京[とうきょう]で会[あ]いましょうね。',
        translation: ['Meskipun sudah pulang ke negara asal, suatu hari nanti mari bertemu lagi di Tokyo ya.', 'Even after going back home, let’s meet again in Tokyo someday.'],
      },
    ],
    questions: [
      bilingualQ(
        ['Pilih arti yang tepat untuk いつか.', 'Choose the right meaning for いつか.'],
        'いつか',
        [
          ['suatu hari nanti; kapan-kapan', 'someday; one day'],
          ['pasti', 'surely'],
          ['mengapa', 'why'],
          ['satu hari penuh', 'a full day'],
        ],
        0,
        [
          ['Benar! いつか berarti suatu hari nanti atau kapan-kapan.', 'Correct! いつか means someday or one day.'],
          ['Pasti adalah きっと.', 'Surely is きっと.'],
          ['Mengapa adalah どうして / なぜ.', 'Why is どうして / なぜ.'],
          ['Satu hari penuh adalah 一日[いちにち].', 'A full day is 一日[いちにち].'],
        ],
        { hideFurigana: true, skill: 'meaning' },
      ),
      bilingualQ(
        ['Lengkapi kalimat tentang impian menulis buku sendiri di masa depan berikut.', 'Complete this sentence about dreaming of writing a book someday.'],
        '（　）自分[じぶん]の旅行[りょこう]の本[ほん]を書[か]いてみたいと思[おも]っています。',
        [
          ['いつか', 'いつか'],
          ['なぜ', 'なぜ'],
          ['どうして', 'どうして'],
          ['みんな', 'みんな'],
        ],
        0,
        [
          ['Tepat! いつか menyatakan impian di waktu yang belum ditentukan di masa depan.', 'Correct! いつか expresses a hope for some unspecified day in the future.'],
          ['なぜ berarti mengapa.', 'なぜ means why.'],
          ['どうして berarti mengapa.', 'どうして means why.'],
          ['みんな berarti semua orang.', 'みんな means everyone.'],
        ],
        { skill: 'context' },
      ),
    ],
  },
];
