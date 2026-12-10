export default {
  id: 'G001',
  unitId: 'U01',
  pattern: '〜たびに',
  formation: 'V-kamus / Nの + たびに',
  strand: 'Time, Sequence & Aspect',
  track: 'core',
  prerequisite: '〜ごとに',
  objectiveEn: 'Expressing a recurring outcome every time an event happens',
  title: {
    id: 'Reaksi yang selalu muncul tiap kali terulang',
    en: 'Recurring reactions on every occasion',
  },
  explanation: {
    id: 'Dipakai untuk menyatakan bahwa setiap kali suatu peristiwa atau momen terjadi, hasil, reaksi, atau perubahan yang sama selalu muncul kembali. Berbeda dengan 〜ごとに yang fokus pada interval tetap atau satuan ukur.',
    en: 'Used to express that every time a particular event or occasion happens, the same outcome, feeling, or gradual change occurs again. Distinct from 〜ごとに, which focuses on fixed intervals or unit-by-unit patterns.',
  },
  pitfalls: {
    id: [
      'Memakai bentuk lampau V-た sebelum たびに (× 見たたびに → ○ 見るたびに).',
      'Menghilangkan partikel の setelah kata benda peristiwa (× 引っ越したびに → ○ 引っ越しのたびに).',
      'Memakai 〜たびに untuk interval waktu tetap seperti 三日 atau 一週間 (seharusnya 〜ごとに), atau untuk rutinitas harian otomatis seperti bangun tidur tiap pagi.',
    ],
    en: [
      'Using past tense V-た before たびに (× 見たたびに → ○ 見るたびに).',
      'Dropping の after an event noun (× 引っ越したびに → ○ 引っ越しのたびに).',
      'Using 〜たびに for fixed time intervals like 三日 or 一週間 (use 〜ごとに), or for automatic daily routines like waking up every morning.',
    ],
  },
  examples: {
    id: [
      {
        ja: '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]くたびに、新[あたら]しい店[みせ]を見[み]つける。',
        translation: 'Setiap kali berjalan di kawasan pertokoan dekat rumah, aku selalu menemukan toko baru.',
      },
      {
        ja: '引[ひ]っ越[こ]しのたびに、市役所[しやくしょ]での手続[てつづ]きに時間[じかん]がかかる。',
        translation: 'Setiap kali pindahan, urusan administrasi di balai kota selalu memakan waktu.',
      },
      {
        ja: '家族[かぞく]から宅配便[たくはいびん]が届[とど]くたびに、一人暮[ひとりぐ]らしでも頑張[がんば]ろうと思[おも]う。',
        translation: 'Setiap kali paket dari keluarga datang, aku jadi bertekad tetap semangat meski tinggal sendiri.',
      },
    ],
    en: [
      {
        ja: '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]くたびに、新[あたら]しい店[みせ]を見[み]つける。',
        translation: 'Every time I walk through the neighborhood shopping street, I find a new shop.',
      },
      {
        ja: '引[ひ]っ越[こ]しのたびに、市役所[しやくしょ]での手続[てつづ]きに時間[じかん]がかかる。',
        translation: 'Every time I move house, the paperwork at city hall takes a lot of time.',
      },
      {
        ja: '家族[かぞく]から宅配便[たくはいびん]が届[とど]くたびに、一人暮[ひとりぐ]らしでも頑張[がんば]ろうと思[おも]う。',
        translation: 'Every time a delivery parcel arrives from my family, I feel motivated to keep going even while living alone.',
      },
    ],
  },
  teaching: {
    id: {
      goal: 'Mengungkapkan hasil, perasaan, atau perubahan yang selalu terulang setiap kali suatu peristiwa terjadi, serta membedakannya dari 〜ごとに dan 〜とき、いつも.',
      situation: 'Saat menceritakan kebiasaan berulang, kesan hidup di tempat baru, atau reaksi alami yang selalu muncul tiap suatu momen terulang.',
      meaning: 'Kata 度[たび] berarti hitungan kali atau kesempatan. Dengan 〜たびに, penutur menekankan bahwa setiap kali peristiwa A terjadi (tanpa jadwal kaku), akibat atau perasaan B selalu ikut terpicu kembali.',
      formation: {
        steps: [
          { from: '歩[ある]く（V-kamus）', to: '歩[ある]くたびに', note: 'Kata kerja selalu dalam bentuk kamus, walau klausa belakang lampau.' },
          { from: '引[ひ]っ越[こ]し（N peristiwa）', to: '引[ひ]っ越[こ]しのたびに', note: 'Kata benda peristiwa/aksi disambung dengan の.' },
        ],
        rows: [
          { base: '会[あ]う', formed: '会[あ]うたびに', note: 'Setiap kali bertemu (V-kamus + たびに)' },
          { base: '引[ひ]っ越[こ]し', formed: '引[ひ]っ越[こ]しのたびに', note: 'Setiap kali pindahan (N peristiwa + のたびに)' },
        ],
        note: 'Tidak dipakai untuk kata sifat, interval tetap (三日ごとに), atau rutinitas harian otomatis (毎朝起きるたびに ❌).',
      },
      examples: [
        {
          kind: 'sentence',
          context: 'Kehidupan sehari-hari di lingkungan baru',
          ja: '家族[かぞく]から宅配便[たくはいびん]が届[とど]くたびに、一人暮[ひとりぐ]らしでも頑張[がんば]ろうと思[おも]う。',
          translation: 'Setiap kali paket dari keluarga datang, aku jadi bertekad tetap semangat meski tinggal sendiri.',
          note: 'Datangnya paket memicu reaksi perasaan yang sama secara berulang.',
        },
        {
          kind: 'dialogue',
          context: 'Obrolan dengan teman tentang apartemen baru',
          ja: 'A: 新[あたら]しいアパートの居心地[いごこち]はどう？\nB: すごくいいよ。近所[きんじょ]の商店街[しょうてんがい]に寄[よ]るたびに、大家[おおや]さんのおすすめの店[みせ]が増[ふ]えていくんだ。',
          translation: 'A: Apartemen barumu nyaman nggak?\nB: Nyaman banget. Setiap kali mampir ke kawasan pertokoan dekat rumah, daftar toko rekomendasi pemilik kos jadi makin banyak.',
          note: 'Cocok dipadukan dengan perubahan bertahap seperti 増えていく.',
        },
        {
          kind: 'reading',
          context: 'Catatan setelah 3 bulan di kota baru',
          ja: 'この町[まち]に引[ひ]っ越[こ]してから、もう三[さん]か月[げつ]になる。最初[さいしょ]はゴミ出[だ]しのルールや市役所[しやくしょ]の手続[てつづ]きでよく困[こま]っていた。でも、近所[きんじょ]の人[ひと]と話[はな]すたびに、ここでの暮[く]らしの居心地[いごこち]がよくなっていく気[き]がする。',
          translation: 'Sudah tiga bulan sejak aku pindah ke kota ini. Awalnya aku sering bingung dengan aturan buang sampah dan urusan administrasi di balai kota. Tapi setiap kali mengobrol dengan tetangga, rasanya tinggal di sini jadi makin nyaman.',
          note: 'Dalam bacaan pendek, 〜たびに sering dipakai untuk menggambarkan rasa akrab atau perubahan sikap yang tumbuh sedikit demi sedikit.',
        },
      ],
      usage: {
        when: 'Gunakan saat suatu peristiwa tidak terjadwal tetap terjadi berulang kali dan setiap pengulangannya selalu memicu akibat, reaksi emosi, atau perubahan yang konsisten.',
        nuance: 'Lebih ekspresif dan naratif daripada 〜とき、いつも. Jangan dipakai untuk interval tetap (pakai 〜ごとに) atau rutinitas harian otomatis seperti bangun tidur.',
      },
      mistakes: [
        {
          wrong: 'この写真[しゃしん]を見[み]たたびに、故郷[こきょう]を思[おも]い出[だ]す。',
          right: 'この写真[しゃしん]を見[み]るたびに、故郷[こきょう]を思[おも]い出[だ]す。',
          reason: 'Sebelum たびに wajib V-kamus, tidak pernah memakai bentuk lampau V-た.',
          kind: 'form',
        },
        {
          wrong: '三日[みっか]のたびに、燃[も]えるゴミを出[だ]す。',
          right: '三日[みっか]ごとに、燃[も]えるゴミを出[だ]す。',
          reason: 'Interval waktu tetap memakai 〜ごとに, bukan 〜たびに.',
          kind: 'context',
        },
      ],
      contrast: {
        title: '〜たびに vs 〜ごとに',
        left: {
          ja: '大家[おおや]さんに会[あ]うたびに、近所[きんじょ]の店[みせ]を教[おし]えてくれる。',
          translation: 'Setiap kali bertemu pemilik kos, beliau selalu memberitahu toko di sekitar sini.',
          note: 'Fokus pada peristiwa yang berulang tanpa jadwal kaku.',
        },
        right: {
          ja: '三日[みっか]ごとに、ゴミ出[だ]しの日[ひ]が来[く]る。',
          translation: 'Setiap tiga hari sekali, hari buang sampah tiba.',
          note: 'Fokus pada interval tetap atau satuan ukur (waktu, jarak, jumlah).',
        },
        takeaway: 'Pakai 〜たびに untuk peristiwa/momen pemicu yang terulang; pakai 〜ごとに untuk interval tetap atau satuan (3日ごとに, 駅ごとに).',
      },
      summary: [
        'Rumus wajib: V-kamus + たびに atau N peristiwa + のたびに (tidak pernah V-た).',
        'いいかえ: 〜するとき、いつもかならず〜になる.',
        'Interval tetap (三日〜) pakai 〜ごとに; rutinitas harian otomatis tidak alami memakai 〜たびに.',
      ],
      production: {
        prompt: 'Tulis satu kalimat tentang hal kecil di lingkungan atau kebiasaanmu yang selalu memunculkan reaksi yang sama setiap kali terjadi.',
        sample: '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]くたびに、新[あたら]しい店[みせ]を見[み]つけます。',
        translation: 'Setiap kali berjalan di kawasan pertokoan dekat rumah, saya selalu menemukan toko baru.',
        note: 'Pastikan bentuk sebelum たびに adalah V-kamus atau Nの, dan bagian belakangnya berupa hasil atau reaksi yang berulang.',
      },
    },
    en: {
      goal: 'Express an outcome, feeling, or gradual change that reliably recurs every time an event happens, and distinguish 〜たびに from 〜ごとに and 〜とき、いつも.',
      situation: 'When describing repeated experiences, adjusting to a new neighborhood, or natural reactions triggered every time a moment comes up.',
      meaning: '度[たび] means an occurrence or occasion. With 〜たびに, the speaker highlights that each time event A happens (not on a rigid timer), result or feeling B reliably happens along with it.',
      formation: {
        steps: [
          { from: '歩[ある]く (V-dict)', to: '歩[ある]くたびに', note: 'Always use the dictionary form before たびに, even if the main clause is past tense.' },
          { from: '引[ひ]っ越[こ]し (event N)', to: '引[ひ]っ越[こ]しのたびに', note: 'Connect an event/action noun with の.' },
        ],
        rows: [
          { base: '会[あ]う', formed: '会[あ]うたびに', note: 'Every time we meet (V-dict + たびに)' },
          { base: '引[ひ]っ越[こ]し', formed: '引[ひ]っ越[こ]しのたびに', note: 'Every time I move house (event N + のたびに)' },
        ],
        note: 'Not used with adjectives, fixed intervals (三日ごとに), or automatic daily routines (毎朝起きるたびに ❌).',
      },
      examples: [
        {
          kind: 'sentence',
          context: 'Everyday life in a new home',
          ja: '家族[かぞく]から宅配便[たくはいびん]が届[とど]くたびに、一人暮[ひとりぐ]らしでも頑張[がんば]ろうと思[おも]う。',
          translation: 'Every time a parcel arrives from my family, I feel encouraged to keep doing my best living alone.',
          note: 'A recurring event reliably triggers the same emotional response.',
        },
        {
          kind: 'dialogue',
          context: 'Chatting with a friend about a new apartment',
          ja: 'A: 新[あたら]しいアパートの居心地[いごこち]はどう？\nB: すごくいいよ。近所[きんじょ]の商店街[しょうてんがい]に寄[よ]るたびに、大家[おおや]さんのおすすめの店[みせ]が増[ふ]えていくんだ。',
          translation: 'A: How cozy is your new apartment?\nB: Really great. Every time I drop by the local shopping street, my list of the landlord’s recommended shops keeps growing.',
          note: 'Pairs naturally with gradual change verbs like 増えていく.',
        },
        {
          kind: 'reading',
          context: 'Diary note three months after moving',
          ja: 'この町[まち]に引[ひ]っ越[こ]してから、もう三[さん]か月[げつ]になる。最初[さいしょ]はゴミ出[だ]しのルールや市役所[しやくしょ]の手続[てつづ]きでよく困[こま]っていた。でも、近所[きんじょ]の人[ひと]と話[はな]すたびに、ここでの暮[く]らしの居心地[いごこち]がよくなっていく気[き]がする。',
          translation: 'It has already been three months since I moved to this town. At first I often struggled with garbage rules and city hall procedures. Yet every time I talk with neighbors, life here feels a little cozier.',
          note: 'In N3 reading passages, 〜たびに often highlights gradual adaptation or recurring feelings.',
        },
      ],
      usage: {
        when: 'Use when an occasion repeats naturally and each occurrence triggers the same outcome, feeling, or incremental change.',
        nuance: 'More vivid and narrative than plain 〜とき、いつも. Avoid for fixed intervals (use 〜ごとに) or automatic daily routines like waking up.',
      },
      mistakes: [
        {
          wrong: 'この写真[しゃしん]を見[み]たたびに、故郷[こきょう]を思[おも]い出[だ]す。',
          right: 'この写真[しゃしん]を見[み]るたびに、故郷[こきょう]を思[おも]い出[だ]す。',
          reason: 'Always use V-dictionary before たびに, never past tense V-た.',
          kind: 'form',
        },
        {
          wrong: '三日[みっか]のたびに、燃[も]えるゴミを出[だ]す。',
          right: '三日[みっか]ごとに、燃[も]えるゴミを出[だ]す。',
          reason: 'Fixed intervals require 〜ごとに rather than 〜たびに.',
          kind: 'context',
        },
      ],
      contrast: {
        title: '〜たびに vs 〜ごとに',
        left: {
          ja: '大家[おおや]さんに会[あ]うたびに、近所[きんじょ]の店[みせ]を教[おし]えてくれる。',
          translation: 'Every time I see the landlord, they recommend a neighborhood shop.',
          note: 'Focuses on recurring occasions without a fixed timer.',
        },
        right: {
          ja: '三日[みっか]ごとに、ゴミ出[だ]しの日[ひ]が来[く]る。',
          translation: 'Every three days, garbage collection day comes around.',
          note: 'Focuses on fixed intervals or measured units.',
        },
        takeaway: 'Use 〜たびに for recurring trigger events; use 〜ごとに for fixed intervals or unit-by-unit patterns (三日ごとに, 駅ごとに).',
      },
      summary: [
        'Required form: V-dictionary + たびに or event Noun + のたびに (never V-た).',
        'Simple JP paraphrase: 〜するとき、いつもかならず〜になる.',
        'Use 〜ごとに for fixed intervals (三日ごとに), and avoid 〜たびに for automatic daily habits.',
      ],
      production: {
        prompt: 'Write one sentence about a small recurring moment in your daily life or neighborhood that always triggers the same reaction.',
        sample: '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]くたびに、新[あたら]しい店[みせ]を見[み]つけます。',
        translation: 'Every time I walk through the neighborhood shopping street, I find a new shop.',
        note: 'Make sure the form before たびに is V-dictionary or Nの, followed by a recurring result or feeling.',
      },
    },
  },
  questions: [
    {
      id: 'G001-Q1',
      kind: 'mcq',
      skill: 'form',
      prompt: {
        id: 'Pilih bentuk kata kerja yang tepat sebelum たびに.',
        en: 'Choose the correct verb form before たびに.',
      },
      stem: 'この写真[しゃしん]を（　　）たびに、新生活[しんせいかつ]を始[はじ]めた日[ひ]を思[おも]い出[だ]す。',
      options: [
        { id: 'a', text: '見[み]る' },
        { id: 'b', text: '見[み]た' },
        { id: 'c', text: '見[み]て' },
        { id: 'd', text: '見[み]ている' },
      ],
      correctOptionId: 'a',
      explanation: {
        id: 'Sebelum たびに, kata kerja wajib memakai bentuk kamus (見るたびに), bukan bentuk lampau た, て, atau ている.',
        en: 'Before たびに, a verb must be in dictionary form (見るたびに), never た-form, て-form, or ている.',
      },
      optionFeedback: {
        id: {
          a: 'Tepat! V-kamus + たびに (見るたびに) menyatakan bahwa setiap kali melihat foto ini, kenangan itu selalu teringat lagi.',
          b: 'Jebakan umum: たびに tidak pernah menyambung dengan bentuk lampau V-た. Gunakan bentuk kamus 見る.',
          c: 'Bentuk て tidak dapat langsung disambungkan dengan たびに. Gunakan bentuk kamus 見る.',
          d: 'Untuk pola 〜たびに, gunakan bentuk kamus 見る agar menandai tiap momen melihat foto tersebut.',
        },
        en: {
          a: 'Correct! V-dictionary + たびに (見るたびに) expresses that every time you look at the photo, the memory returns.',
          b: 'Common trap: たびに never attaches to past tense V-た. Use dictionary form 見る.',
          c: 'The て-form cannot attach directly to たびに. Use dictionary form 見る.',
          d: 'Use dictionary form 見る before たびに to mark each occasion of looking at the photo.',
        },
      },
    },
    {
      id: 'G001-Q2',
      kind: 'mcq',
      skill: 'nuance',
      prompt: {
        id: 'Pilih pola yang tepat untuk jadwal interval waktu tetap.',
        en: 'Choose the right pattern for a fixed recurring time interval.',
      },
      stem: 'このマンションでは、燃[も]えるゴミは（　　）出[だ]すことになっている。',
      options: [
        { id: 'a', text: '三日[みっか]ごとに' },
        { id: 'b', text: '三日[みっか]たびに' },
        { id: 'c', text: '三日[みっか]のたびに' },
        { id: 'd', text: '三日[みっか]うちに' },
      ],
      correctOptionId: 'a',
      explanation: {
        id: 'Interval waktu tetap seperti 三日 (tiga hari) wajib memakai 〜ごとに (三日ごとに), bukan 〜たびに.',
        en: 'Fixed time intervals like 三日 (three days) require 〜ごとに (三日ごとに), not 〜たびに.',
      },
      optionFeedback: {
        id: {
          a: 'Benar! 三日ごとに berarti "setiap tiga hari sekali"—ini wilayah 〜ごとに, bukan 〜たびに.',
          b: 'たびに tidak dipakai untuk satuan interval waktu seperti 三日, dan tidak bisa langsung menempel pada kata benda tanpa の.',
          c: 'Meskipun ada の, kata benda sebelum のたびに harus berupa peristiwa/aksi, bukan interval tetap seperti 三日.',
          d: '〜うちに berarti "selagi/sebelum kondisi berubah", tidak cocok untuk jadwal interval tiga hari sekali.',
        },
        en: {
          a: 'Correct! 三日ごとに means "every three days"—fixed intervals belong to 〜ごとに, not 〜たびに.',
          b: 'たびに is not used with fixed time intervals like 三日, and nouns cannot attach to たびに directly.',
          c: 'Even with の, the noun before のたびに must be an event/occasion, not a fixed interval like 三日.',
          d: '〜うちに means "while a condition lasts," which does not express a recurring three-day schedule.',
        },
      },
    },
    {
      id: 'G001-Q3',
      kind: 'star-order',
      skill: 'application',
      prompt: {
        id: 'Susun keempat potongan kalimat dengan tepat dan tentukan bagian pada tanda ★.',
        en: 'Arrange the four sentence parts correctly and identify what goes in the ★ slot.',
      },
      stem: '近所[きんじょ]の　＿＿＿　＿＿＿　★＿＿＿　＿＿＿　増[ふ]える。',
      starOrder: {
        before: '近所[きんじょ]の',
        after: '増[ふ]える。',
        starSlot: 2,
        translation: {
          id: 'Setiap kali berjalan di kawasan pertokoan dekat rumah, toko favoritku selalu bertambah.',
          en: 'Every time I walk through the local shopping street, my favorite shops increase.',
        },
      },
      options: [
        { id: 'a', text: 'たびに' },
        { id: 'b', text: '商店街[しょうてんがい]を' },
        { id: 'c', text: 'お気[き]に入[い]りの店[みせ]が' },
        { id: 'd', text: '歩[ある]く' },
      ],
      correctOrder: ['b', 'd', 'a', 'c'],
      correctOptionId: 'a',
      explanation: {
        id: 'Urutan utuhnya: 近所の [商店街を] [歩く] ★[たびに] [お気に入りの店が] 増える。V-kamus 歩く langsung diikuti たびに.',
        en: 'Full order: 近所の [商店街を] [歩く] ★[たびに] [お気に入りの店が] 増える. Dictionary-form 歩く connects directly to たびに.',
      },
      optionFeedback: {
        id: {
          a: 'Tepat! たびに berada di posisi ★ tepat setelah V-kamus 歩く.',
          b: '商店街を berada di posisi 1 setelah 近所の.',
          c: 'お気に入りの店が berada di posisi 4 sebelum kata kerja 増える.',
          d: '歩く berada di posisi 2 sebagai kata kerja kamus yang disambung ke たびに.',
        },
        en: {
          a: 'Correct! たびに goes in the ★ slot right after dictionary-form 歩く.',
          b: '商店街を goes in slot 1 right after 近所の.',
          c: 'お気に入りの店が goes in slot 4 right before 増える.',
          d: '歩く goes in slot 2 as the dictionary-form verb connecting to たびに.',
        },
      },
    },
    {
      id: 'G001-Q4',
      kind: 'production',
      skill: 'form',
      prompt: {
        id: 'Lengkapi kalimat menggunakan 引[ひ]っ越[こ]し dan 〜たびに: "Setiap kali pindahan, barang kebutuhan sehari-hari selalu bertambah."',
        en: 'Complete the sentence using 引[ひ]っ越[こ]し and 〜たびに: "Every time I move house, daily necessities increase."',
      },
      stem: '',
      options: [],
      correctOptionId: '',
      productionKey: {
        mode: 'cued-completion',
        template: [{ before: '', after: '、日用品[にちようひん]が増[ふ]える。' }],
        cues: ['引[ひ]っ越[こ]し', '〜たびに'],
        hint: {
          id: 'Ingat partikel penghubung untuk kata benda peristiwa sebelum たびに.',
          en: 'Remember the particle needed after an event noun before たびに.',
        },
        accepted: [
          ['引[ひ]っ越[こ]しのたびに'],
          ['ひっこしのたびに'],
          ['引[ひ]っ越[こ]しをするたびに'],
          ['ひっこしをするたびに'],
        ],
        sample: '引[ひ]っ越[こ]しのたびに、日用品[にちようひん]が増[ふ]える。',
        traps: [
          {
            patterns: ['引[ひ]っ越[こ]したびに', 'ひっこしたびに'],
            feedback: {
              id: 'Kata benda peristiwa memerlukan の sebelum たびに → 引[ひ]っ越[こ]しのたびに.',
              en: 'Event nouns require の before たびに → 引[ひ]っ越[こ]しのたびに.',
            },
          },
          {
            patterns: ['引[ひ]っ越[こ]ししたたびに', 'ひっこししたたびに'],
            feedback: {
              id: 'Jangan memakai bentuk lampau した sebelum たびに. Gunakan 引[ひ]っ越[こ]しのたびに atau 引[ひ]っ越[こ]しをするたびに.',
              en: 'Do not use past tense した before たびに. Use 引[ひ]っ越[こ]しのたびに or 引[ひ]っ越[こ]しをするたびに.',
            },
          },
        ],
      },
      explanation: {
        id: 'Kata benda peristiwa 引[ひ]っ越[こ]し disambung dengan のたびに (引[ひ]っ越[こ]しのたびに) atau sebagai kata kerja V-kamus (引[ひ]っ越[こ]しをするたびに).',
        en: 'The event noun 引[ひ]っ越[こ]し connects via のたびに (引[ひ]っ越[こ]しのたびに), or as dictionary-form verb 引[ひ]っ越[こ]しをするたびに.',
      },
    },
    {
      id: 'G001-Q5',
      kind: 'production',
      skill: 'application',
      prompt: {
        id: 'Balas pertanyaan berikut memakai 会[あ]う dan 〜たびに: "Iya, setiap kali bertemu, beliau selalu memberitahu toko yang bagus di sekitar sini."',
        en: 'Reply using 会[あ]う and 〜たびに: "Yes, every time we meet, they tell me about good shops nearby."',
      },
      stem: '',
      options: [],
      correctOptionId: '',
      productionKey: {
        mode: 'dialogue-response',
        dialogue: [
          { speaker: 'A', text: '大家[おおや]さんとよく話[はな]すんですか。' },
        ],
        template: [{ before: 'ええ、', after: '、近所[きんじょ]のいい店[みせ]を教[おし]えてくれます。' }],
        cues: ['会[あ]う', '〜たびに'],
        hint: {
          id: 'Gunakan bentuk kamus 会[あ]う + たびに.',
          en: 'Use dictionary form 会[あ]う + たびに.',
        },
        accepted: [
          ['会[あ]うたびに'],
          ['あうたびに'],
        ],
        sample: 'ええ、会[あ]うたびに、近所[きんじょ]のいい店[みせ]を教[おし]えてくれます。',
        traps: [
          {
            patterns: ['会[あ]ったたびに', 'あったたびに'],
            feedback: {
              id: 'Sebelum たびに selalu bentuk kamus (会[あ]うたびに), bukan bentuk lampau 会[あ]った.',
              en: 'Always use dictionary form (会[あ]うたびに) before たびに, not past tense 会[あ]った.',
            },
          },
          {
            patterns: ['会[あ]いますたびに', 'あいますたびに'],
            feedback: {
              id: 'Di depan たびに gunakan bentuk biasa (kamus) 会[あ]う, bukan bentuk ます.',
              en: 'Use plain dictionary form 会[あ]う before たびに, not polite ます-form.',
            },
          },
        ],
      },
      explanation: {
        id: 'Meskipun kalimat berakhir sopan (教えてくれます), kata kerja sebelum たびに tetap bentuk kamus biasa: 会[あ]うたびに.',
        en: 'Even when the sentence ends politely (教えてくれます), the verb before たびに stays in plain dictionary form: 会[あ]うたびに.',
      },
    },
    {
      id: 'G001-Q6',
      kind: 'mcq',
      skill: 'correction',
      prompt: {
        id: 'Pilih kalimat yang TIDAK alami memakai 〜たびに karena merupakan rutinitas harian otomatis.',
        en: 'Choose the sentence where 〜たびに sounds UNNATURAL because it describes an automatic daily routine.',
      },
      stem: '次[つぎ]のうち、〜たびにの使[つか]い方[かた]として不自然[ふしぜん]なものはどれですか。',
      options: [
        { id: 'a', text: '毎朝[まいあさ]起[お]きるたびに、水[みず]を飲[の]む。' },
        { id: 'b', text: '実家[じっか]から宅配便[たくはいびん]が届[とど]くたびに、うれしくなる。' },
        { id: 'c', text: 'この曲[きょく]を聞[き]くたびに、引[ひ]っ越[こ]した日[ひ]を思[おも]い出[だ]す。' },
        { id: 'd', text: '近所[きんじょ]の人[ひと]と話[はな]すたびに、町[まち]のことが好[す]きになる。' },
      ],
      correctOptionId: 'a',
      explanation: {
        id: 'Bangun tidur setiap pagi (毎朝起きる) adalah rutinitas harian otomatis yang terlalu wajar, sehingga tidak alami memakai 〜たびに. Lebih alami memakai 毎朝起きたら、水を飲む.',
        en: 'Waking up every morning (毎朝起きる) is an automatic daily routine, so 〜たびに sounds unnatural. Use 毎朝起きたら、水を飲む instead.',
      },
      optionFeedback: {
        id: {
          a: 'Tepat! Bangun tidur tiap pagi adalah rutinitas harian tetap—ubah menjadi 毎朝起きたら、水を飲む.',
          b: 'Kalimat ini alami: datangnya paket dari rumah adalah peristiwa pemicu yang tidak terjadwal tiap hari.',
          c: 'Kalimat ini alami: mendengar lagu tertentu selalu memicu nostalgia yang sama.',
          d: 'Kalimat ini alami: tiap kali mengobrol dengan tetangga, rasa suka terhadap kota bertambah sedikit demi sedikit.',
        },
        en: {
          a: 'Correct! Waking up every morning is a fixed daily routine—use 毎朝起きたら、水を飲む instead.',
          b: 'This is natural: receiving a parcel from home is an occasional trigger event.',
          c: 'This is natural: hearing a specific song repeatedly triggers the same memory.',
          d: 'This is natural: each conversation with neighbors gradually deepens fondness for the town.',
        },
      },
    },
  ],
};
