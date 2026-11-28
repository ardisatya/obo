const windy = '風[かぜ]が強[つよ]い日[ひ]によく';
const scene = [
  'Saat angin kencang, Ken sering melihat Mika merapatkan jaketnya dan menggosok tangan.',
  'When the wind is strong, Ken often sees Mika pull her jacket tighter and rub her hands together.',
];
const habitual = {
  ja: `ミカさんは${windy}寒[さむ]がります。`,
  translation: ['Pada hari yang berangin kencang, Mika sering terlihat kedinginan.', 'On windy days, Mika often shows signs of feeling cold.'],
};
const rightNow = {
  ja: 'ミカさんは今[いま]、寒[さむ]がっています。',
  translation: ['Mika terlihat kedinginan sekarang.', 'Mika looks cold right now.'],
};
const injection = 'あの子[こ]は注射[ちゅうしゃ]を嫌[いや]がります。';
const dog = '弟[おとうと]は大[おお]きな犬[いぬ]を怖[こわ]がります。';
const knee = '妹[いもうと]はひざを痛[いた]がります。';
const self = '私[わたし]は風[かぜ]が強[つよ]い日[ひ]に寒[さむ]いです。';
const forms = [
  { label: ['Rasa dingin', 'Feeling cold'], base: '寒[さむ]い', stem: '寒[さむ]', plain: 'がる', polite: 'がります',
    gloss: ['Terlihat kedinginan', 'Show signs of feeling cold'] },
  { label: ['Ketakutan', 'Fear'], base: '怖[こわ]い', stem: '怖[こわ]', plain: 'がる', polite: 'がります',
    gloss: ['Menunjukkan rasa takut', 'Show signs of fear'] },
  { label: ['Rasa sakit', 'Pain'], base: '痛[いた]い', stem: '痛[いた]', plain: 'がる', polite: 'がります',
    gloss: ['Menunjukkan rasa sakit', 'Show signs of pain'] },
  { label: ['Keengganan', 'Reluctance'], base: '嫌[いや]だ', stem: '嫌[いや]', plain: 'がる', polite: 'がります',
    gloss: ['Menunjukkan keengganan', 'Show reluctance'] },
];
const polite = [
  'Gunakan 寒[さむ]がる sebagai bentuk kamus dan 寒[さむ]がります sebagai bentuk sopan.',
  'Use 寒[さむ]がる as the dictionary form and 寒[さむ]がります as the polite form.',
];
const checklist = [
  { label: ['Siapa yang kamu amati?', 'Who are you observing?'], note: ['Sebutkan orang yang menunjukkan reaksinya.', 'Name the person who shows the reaction.'] },
  { label: ['Apa tandanya?', 'What signs do you see?'], note: ['Pilih kata perasaan yang sesuai dengan tanda yang terlihat.', 'Choose a word for the feeling that fits the visible signs.'] },
  { label: ['Bentuk apa yang cocok?', 'Which form fits?'], note: ['Pakai bentuk biasa atau sopan sesuai situasi.', 'Choose the plain or polite form to suit the situation.'] },
];

export default {
  id: 'G071',
  unitId: 'U11',
  pattern: '〜がる',
  objectiveEn: 'Showing signs of a feeling',
  strand: 'Feelings & Perception',
  title: ['Menggambarkan reaksi yang terlihat', 'Describing visible signs of a feeling'],
  formation: '寒[さむ]い → 寒[さむ]がる → 寒[さむ]がります',
  explanation: [
    'Pakai 〜がる dengan kata tertentu, seperti 寒[さむ]い dan 怖[こわ]い, untuk menggambarkan tanda perasaan yang terlihat dari luar.',
    'Use 〜がる with words such as 寒[さむ]い and 怖[こわ]い to describe how someone shows a feeling outwardly.',
  ],
  pitfalls: [
    ['Lepas い dari 寒[さむ]い, atau だ dari 嫌[いや]だ, sebelum menambahkan がる.', 'Drop い from 寒[さむ]い or だ from 嫌[いや]だ before adding がる.'],
    ['Pakai 寒[さむ]いです untuk menyatakan rasa dingin yang kamu rasakan sendiri secara langsung.', 'Use 寒[さむ]いです to say directly that you feel cold.'],
  ],
  teaching: {
    goal: ['Hubungkan reaksi yang terlihat dengan bentuk kata yang sesuai.', 'Connect a visible reaction to the form that describes it.'],
    situation: scene,
    meaning: ['寒[さむ]がります menggambarkan reaksi terhadap dingin yang bisa diamati.', '寒[さむ]がります describes observable signs of feeling cold.'],
    formation: {
      steps: [
        [forms[0].base, forms[0].stem, ['Lepas い dari kata sifat 寒[さむ]い.', 'Drop い from the adjective 寒[さむ]い.']],
        [forms[0].stem, forms[0].stem + forms[0].plain, ['Tambahkan がる pada bagian yang tersisa.', 'Add がる to the remaining stem.']],
        [forms[0].stem + forms[0].plain, forms[0].stem + forms[0].polite, polite],
      ],
      rows: forms.map(({base,stem,plain,gloss})=>[base,stem+plain,gloss]),
      note: polite,
    },
    examples: [
      [injection, ['Anak yang enggan disuntik', 'A child who resists getting a shot'],
        ['Anak itu menunjukkan keengganan saat akan disuntik.', 'That child shows reluctance about getting shots.'],
        ['注射[ちゅうしゃ]を menyebut hal yang dihindari si anak.', '注射[ちゅうしゃ]を names what the child resists.']],
      [`A：ミカさんは外[そと]で待[ま]ちますか。\nB：${habitual.ja} 中[なか]で待[ま]ちましょう。`,
        ['Menentukan tempat menunggu', 'Deciding where to wait'],
        ['A: Apakah Mika akan menunggu di luar?\nB: Pada hari berangin kencang Mika sering terlihat kedinginan. Ayo tunggu di dalam.',
          'A: Will Mika wait outside?\nB: She often shows signs of feeling cold on windy days. Let’s wait inside.'],
        ['Ken memakai pengamatan yang berulang untuk menyarankan menunggu di dalam.', 'Ken draws on what he has seen before to suggest waiting inside.']],
      [`${dog}\n犬[いぬ]が近[ちか]づくと、私[わたし]の後[うし]ろに隠[かく]れます。`,
        ['Reaksi ketika anjing mendekat', 'A reaction when a dog approaches'],
        ['Adik laki-laki saya terlihat takut pada anjing besar. Saat anjing mendekat, ia bersembunyi di belakang saya.',
          'My younger brother shows signs of being afraid of large dogs. When a dog approaches, he hides behind me.'],
        ['Kalimat kedua memberi contoh perilaku yang mendasari 怖[こわ]がります.', 'The second sentence shows the behavior behind 怖[こわ]がります.']],
    ],
    usage: {
      when: ['Telusuri perubahan katanya, lalu lihat apa yang bisa disebut sebelum bentuk 〜がる.', 'Trace the change in the word, then look at what can come before the 〜がる form.'],
      nuance: ['Kata sebelum を dapat menyebut sasaran perasaan atau bagian tubuh yang terasa sakit, bergantung pada kata yang dipakai.',
        'Depending on the verb, the phrase with を can name the object of a feeling or the body part that hurts.'],
    },
    contrast: {
      title: ['Bandingkan akhiran untuk kebiasaan dan kejadian saat ini', 'Compare endings for usual and current reactions'],
      left: [habitual.ja, habitual.translation, ['よく menandai reaksi yang sering terlihat.', 'よく marks a reaction often observed.']],
      right: [rightNow.ja, rightNow.translation, ['今[いま] dan がっています menempatkan pengamatan pada saat ini.', '今[いま] and がっています place the observation in the present.']],
      takeaway: ['Dalam contoh ini, よく dan がります menggambarkan kebiasaan. 今[いま] dan がっています menggambarkan reaksi yang sedang terlihat.',
        'In these examples, よく and がります describe a usual reaction. 今[いま] and がっています describe one visible right now.'],
    },
    mistakes: [
      ['寒[さむ]いがります', '寒[さむ]がります', ['Lepas い dari 寒[さむ]い sebelum menambahkan がります.', 'Drop い from 寒[さむ]い before adding がります.']],
    ],
    summary: checklist.map(({note})=>note),
    production: {
      prompt: ['Bayangkan seorang teman mundur ketika anjing mendekat. Ceritakan reaksinya dalam satu kalimat.',
        'Imagine a friend backing away as a dog approaches. Describe the reaction in one sentence.'],
      sample: '友達[ともだち]は犬[いぬ]を怖[こわ]がります。',
      translation: ['Teman saya terlihat takut pada anjing.', 'My friend shows signs of being afraid of dogs.'],
      note: ['犬[いぬ]を menunjukkan sasaran rasa takut pada contoh ini.', '犬[いぬ]を names what the person is afraid of in this example.'],
    },
  },
  wordChange: {
    headings: {
      meaning: ['Temukan bagian kata yang menandai reaksi', 'Find the form that shows the reaction'],
      formation: ['Perhatikan apa yang dipertahankan dan ditambahkan', 'See what stays and what gets added'],
      examples: ['Sorot がる dalam tiga jenis teks', 'Spot がる in three kinds of text'],
      usage: ['Cocokkan bentuk dengan reaksi yang kamu maksud', 'Match the form to the reaction you mean'],
      practice: ['Setelah memilih, telusuri bagian jawabannya', 'After choosing, examine the parts of your answer'],
      summary: ['Susun kata, lalu pakai di kalimatmu', 'Build the word, then use it in your sentence'],
    },
    meaning: habitual,
    contextNote: ['風[かぜ]が強[つよ]い日[ひ]によく menjelaskan kapan Ken sering melihat reaksi itu.', '風[かぜ]が強[つよ]い日[ひ]によく tells us when Ken often sees this reaction.'],
    highlights: {
      context: [windy, '風[かぜ]が強[つよ]い日[ひ]に', '風[かぜ]が強[つよ]い日[ひ]を', '今[いま]', '昨日[きのう]', '注射[ちゅうしゃ]を', '大[おお]きな犬[いぬ]を', 'ひざを'],
      focus: ['寒[さむ]がっています', '寒[さむ]がります', '寒[さむ]がりました', '寒[さむ]がる', '怖[こわ]がります', '痛[いた]がります', '嫌[いや]がります', '寒[さむ]いです', '寒[さむ]いがります', '好[す]きです'],
    },
    forms,
    withObject: { ja: dog, translation: ['Adik laki-laki saya terlihat takut pada anjing besar.', 'My younger brother shows signs of being afraid of large dogs.'] },
    withoutObject: habitual,
    checklist,
    summaryForm: 1,
  },
  questions: [
    {
      number: 1, skill: 'meaning', correctOptionId: 'b', stem: '',
      prompt: [
        `${scene[0]}\n\nPilih kalimat dengan 〜がる yang menggambarkan reaksi dingin Mika yang biasa terlihat.`,
        `${scene[1]}\n\nChoose the sentence with 〜がる that describes Mika’s usual reaction to the cold.`,
      ],
      choices: [
        [self, ['私[わたし]は dan 寒[さむ]いです menyampaikan perasaan pembicara sendiri.', '私[わたし]は and 寒[さむ]いです describe the speaker’s own feeling.']],
        [habitual.ja, ['よく寒[さむ]がります menggambarkan reaksi terhadap dingin yang sering Ken amati pada Mika.', 'よく寒[さむ]がります describes a reaction to the cold that Ken often sees in Mika.']],
        [rightNow.ja, ['今[いま] dan がっています menunjukkan reaksi yang terlihat sekarang.', '今[いま] and がっています describe a reaction visible now.']],
        ['ミカさんは風[かぜ]が強[つよ]い日[ひ]を嫌[いや]がります。', ['嫌[いや]がります menggambarkan keengganan terhadap hari berangin. Kalimat tentang dingin memakai 寒[さむ]がります.', '嫌[いや]がります shows that Mika dislikes windy days. To describe her feeling cold, use 寒[さむ]がります.']],
      ],
    },
    {
      number: 2, skill: 'form', correctOptionId: 'd', stem: '',
      prompt: ['Ubah 寒[さむ]い menjadi bentuk sopan dengan 〜がる.', 'Turn 寒[さむ]い into the polite form with 〜がる.'],
      choices: [
        ['寒[さむ]いがります', ['Lepas い sebelum menambahkan がります.', 'Drop い before adding がります.']],
        ['寒[さむ]がる', ['寒[さむ]がる adalah bentuk kamus. Bentuk sopannya berakhir dengan がります.', '寒[さむ]がる is the dictionary form. The polite form ends in がります.']],
        ['寒[さむ]いです', ['寒[さむ]いです adalah bentuk sopan dari kata sifat yang mendeskripsikan rasa dingin secara langsung.', '寒[さむ]いです is the polite adjective form that describes feeling cold directly.']],
        ['寒[さむ]がります', polite],
      ],
    },
    {
      number: 3, skill: 'application', correctOptionId: 'a', stem: '',
      prompt: ['Adik laki-laki saya biasa bersembunyi saat anjing besar mendekat. Pilih kalimat yang menyebut sasaran rasa takutnya.', 'My younger brother usually hides when a large dog approaches. Choose the sentence that names what he is afraid of.'],
      choices: [
        [dog, ['大[おお]きな犬[いぬ]を menyebut hal yang membuatnya takut. 怖[こわ]がります menggambarkan reaksinya.', '大[おお]きな犬[いぬ]を names what he fears. 怖[こわ]がります describes his reaction.']],
        [injection, ['注射[ちゅうしゃ]を menyebut suntikan, dan 嫌[いや]がります menunjukkan keengganan.', '注射[ちゅうしゃ]を refers to a shot, and 嫌[いや]がります shows reluctance.']],
        [knee, ['ひざを痛[いた]がります menggambarkan rasa sakit di lutut.', 'ひざを痛[いた]がります describes signs of knee pain.']],
        ['弟[おとうと]は犬[いぬ]が好[す]きです。', ['好[す]きです menyatakan bahwa ia menyukai anjing.', '好[す]きです says that he likes dogs.']],
      ],
    },
    {
      number: 4, skill: 'context', correctOptionId: 'c', stem: '',
      prompt: ['Ken baru melihat Mika menggigil. Pilih kalimat yang menyoroti reaksi Mika saat ini.', 'Ken has just seen Mika start shivering. Choose the sentence that focuses on her reaction now.'],
      choices: [
        [habitual.ja, ['よく dan がります menggambarkan kebiasaan pada hari berangin.', 'よく and がります describe her usual reaction on windy days.']],
        ['ミカさんは昨日[きのう]、寒[さむ]がりました。', ['昨日[きのう] dan がりました menempatkan reaksinya pada hari kemarin.', '昨日[きのう] and がりました place the reaction yesterday.']],
        [rightNow.ja, ['今[いま] dan がっています menunjukkan reaksi yang sedang terlihat.', '今[いま] and がっています highlight the reaction visible right now.']],
        [self, ['Kalimat ini menyatakan perasaan pembicara sendiri pada hari berangin.', 'This describes how the speaker personally feels on windy days.']],
      ],
    },
  ],
};
