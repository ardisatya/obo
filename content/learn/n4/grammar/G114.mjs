const praise = {
  group: ['Kelompok 2', 'Group 2'], base: 'ほめる', plain: 'ほめられる', polite: 'ほめられます', past: 'ほめられました',
  meaning: ['Memuji', 'Praise'],
};
const call = {
  group: ['Kelompok 1', 'Group 1'], base: '呼[よ]ぶ', plain: '呼[よ]ばれる', polite: '呼[よ]ばれます', past: '呼[よ]ばれました',
  meaning: ['Memanggil', 'Call'],
};
const choose = {
  group: ['Kelompok 1', 'Group 1'], base: '選[えら]ぶ', plain: '選[えら]ばれる', polite: '選[えら]ばれます', past: '選[えら]ばれました',
  meaning: ['Memilih', 'Choose'],
};
const invite = {
  group: ['Tidak beraturan', 'Irregular'], base: '招待[しょうたい]する', plain: '招待[しょうたい]される',
  polite: '招待[しょうたい]されます', past: '招待[しょうたい]されました', meaning: ['Mengundang', 'Invite'],
};
const forms = [praise,call,choose,invite];
const teacher = '先生[せんせい]';
const mika = 'ミカさん';
const ken = 'ケンさん';
const sentence = (topic,actor,verb)=>`${topic}は${actor}に${verb}。`;
const active = `${teacher}が${mika}をほめました。`;
const praised = sentence(mika,teacher,praise.past);
const called = sentence(mika,teacher,call.past);
const selected = sentence(ken,teacher,choose.past);
const activeTranslation = ['Guru memuji Mika.', 'The teacher praised Mika.'];
const passiveTranslation = ['Mika dipuji oleh guru.', 'Mika was praised by the teacher.'];
const situation = [
  'Setelah presentasi, guru memuji Mika di depan kelas.',
  'After the presentation, the teacher praised Mika in front of the class.',
];
const usual = {
  label: ['Kejadian yang biasa terjadi', 'A regular occurrence'],
  context: ['Guru sering memuji Mika setelah presentasi.', 'The teacher often praises Mika after presentations.'],
  ja: 'ミカさんは発表[はっぴょう]のあと、よく先生[せんせい]にほめられます。',
  translation: ['Mika sering dipuji oleh guru setelah presentasi.', 'Mika is often praised by the teacher after presentations.'],
};
const past = {
  label: ['Kejadian yang sudah terjadi', 'An event that already happened'],
  context: ['Mika menceritakan satu kejadian setelah presentasi hari ini.', 'Mika talks about what happened after today’s presentation.'],
  ja: praised,
  translation: passiveTranslation,
};

export default {
  id: 'G114',
  unitId: 'U17',
  pattern: 'AはBにVられる',
  objectiveEn: 'Direct passive',
  strand: 'Verb Forms & Voice',
  title: ['Menceritakan kejadian dengan bentuk pasif', 'Describing an event in the passive voice'],
  formation: 'AはBにほめられました。',
  explanation: [
    'Pada pola pasif langsung ini, A adalah orang yang dikenai tindakan. Gunakan は untuk menandai A sebagai topik dan に untuk menyebut B sebagai pelaku.',
    'In this direct passive pattern, A is the person the action was done to. Use は to mark A as the topic and に to name B as the person who acted.',
  ],
  pitfalls: [
    ['ミカさんは先生[せんせい]にほめられました berarti Mika yang dipuji. Jika kedua nama ditukar, guru yang dipuji.', 'ミカさんは先生[せんせい]にほめられました means Mika was praised. Swap the two names and the teacher is the one praised.'],
    ['Pilih bentuk pasif sebelum menyesuaikan waktu kejadian. ほめました adalah bentuk aktif lampau sopan.', 'Form the passive before choosing the tense. ほめました is the polite past active form.'],
  ],
  teaching: {
    goal: ['Mulai dari kata kerja yang sesuai dengan kejadian, lalu pilih bentuk pasifnya.', 'Start with the verb that describes the event, then choose its passive form.'],
    situation,
    meaning: ['Pakai pola ini ketika cerita berfokus pada orang yang dikenai tindakan, seperti Mika.', 'Use this pattern when the story focuses on the person the action was done to, such as Mika.'],
    formation: {
      steps: [
        [praise.base,praise.plain,['Bentuk pasif Kelompok 2 mengganti る dengan られる.', 'Group 2 verbs form the passive by replacing る with られる.']],
        [praise.plain,praise.past,['Ubah bentuk pasifnya ke bentuk lampau sopan.', 'Put the passive verb in the polite past form.']],
      ],
      rows: forms.map(({base,past,meaning})=>[base,past,meaning]),
      note: [
        'Untuk 呼[よ]ぶ dari Kelompok 1, ubah ぶ menjadi ばれる. Untuk ほめる dari Kelompok 2, ubah る menjadi られる. Pada 招待[しょうたい]する, する berubah menjadi される.',
        'For the Group 1 verb 呼[よ]ぶ, change ぶ to ばれる. For the Group 2 verb ほめる, change る to られる. In 招待[しょうたい]する, する becomes される.',
      ],
    },
    examples: [
      [called,['Guru memanggil Mika','The teacher calls Mika over'],['Mika dipanggil oleh guru.','Mika was called over by the teacher.'],
        ['呼[よ]ばれました berasal dari 呼[よ]ぶ.', '呼[よ]ばれました comes from 呼[よ]ぶ.']],
      ['A：発表[はっぴょう]はどうでしたか。\nB：先生[せんせい]にほめられました。',['Setelah presentasi','After the presentation'],
        ['A: Bagaimana presentasinya?\nB: Saya dipuji oleh guru.','A: How was the presentation?\nB: The teacher praised me.'],
        ['Mika bisa menghilangkan topik karena temannya sudah tahu ia sedang membicarakan dirinya.', 'Mika can leave out the topic because her friend knows she is talking about herself.']],
      ['ミカさんは発表[はっぴょう]のあと、先生[せんせい]にほめられました。\nとてもうれしそうでした。',['Catatan kegiatan kelas','A note about class'],
        ['Setelah presentasi, Mika dipuji oleh guru.\nIa terlihat sangat senang.','After the presentation, Mika was praised by the teacher.\nShe looked very happy.'],
        ['Kedua kalimat berfokus pada Mika.', 'Both sentences focus on Mika.']],
    ],
    usage: {
      when: ['Setelah menentukan perannya, pilih bentuk kata kerja yang cocok dengan waktu dan ragam ucapan.',
        'After identifying the roles, choose the verb form that fits the time and register.'],
      nuance: ['ほめられます dipakai pada contoh nonlampau. ほめられました dipakai pada contoh lampau.',
        'The nonpast example uses ほめられます. The past example uses ほめられました.'],
    },
    contrast: {
      title: ['Bandingkan aktif dan pasif dalam waktu yang sama', 'Compare active and passive in the same tense'],
      left: [active,activeTranslation,['Kalimat menjelaskan apa yang dilakukan guru.','The sentence says what the teacher did.']],
      right: [praised,passiveTranslation,['Kalimat menjelaskan apa yang dialami Mika.','The sentence says what happened to Mika.']],
      takeaway: ['ほめられました mempertahankan bagian pasif ほめられ sebelum ました.', 'ほめられました keeps the passive stem ほめられ before ました.'],
    },
    mistakes: [
      ['ミカさんは先生[せんせい]をほめられました。',praised,
        ['Pakai に setelah 先生[せんせい] untuk menandai guru sebagai pelaku pada pola pasif ini.',
          'Use に after 先生[せんせい] to mark the teacher as the person who acted in this passive pattern.']],
    ],
    summary: [
      ['Jadikan orang yang dikenai tindakan sebagai topik dengan は.', 'Mark the person the action was done to as the topic with は.'],
      ['Gunakan に jika menyebut siapa yang melakukan tindakan.', 'Use に if you name the person who acted.'],
      ['Pilih bentuk pasif dan sesuaikan waktunya.', 'Choose the passive form and put it in the appropriate tense.'],
    ],
    production: {
      prompt: ['Guru memilih Ken. Ceritakan kejadian itu dengan Ken sebagai topik.', 'The teacher chose Ken. Describe the event with Ken as the topic.'],
      sample: selected,
      translation: ['Ken dipilih oleh guru.', 'Ken was chosen by the teacher.'],
      note: ['Gunakan bentuk pasif lampau sopan dari 選[えら]ぶ.', 'Use the polite past passive form of 選[えら]ぶ.'],
    },
  },
  passiveVoice: {
    headings: {
      meaning: ['Satu kejadian, dua sudut pandang', 'One event, two perspectives'],
      formation: ['Bentuk kata kerja pasif, lalu pilih waktunya', 'Form the passive, then choose the tense'],
      examples: ['Temukan bentuk pasif di dalam kalimat', 'Find the passive form in each sentence'],
      usage: ['Sesuaikan bentuk dengan waktunya', 'Match the form to the time of the event'],
      practice: ['Telusuri bentuk kata kerja setelah menjawab', 'Trace the verb form after answering'],
      summary: ['Terapkan perubahan pada kata kerja lain', 'Apply the transformation to another verb'],
    },
    forms,
    uses: [usual,past],
    summaryForm: choose.base,
  },
  questions: [
    {
      number: 1, skill: 'context', correctOptionId: 'b', stem: '',
      prompt: [situation[0]+'\n\nPilih kalimat pasif dengan Mika sebagai topik.',situation[1]+'\n\nChoose the passive sentence with Mika as the topic.'],
      choices: [
        [sentence(teacher,mika,praise.past),['Posisi nama tertukar. Kalimat ini berarti guru dipuji oleh Mika.', 'The roles are reversed. This says the teacher was praised by Mika.']],
        [praised,['ミカさんは menempatkan Mika sebagai topik. 先生[せんせい]に menyebut pelaku. ほめられました menandai tindakan pasif yang sudah terjadi.',
          'ミカさんは makes Mika the topic. 先生[せんせい]に names the person who acted. ほめられました marks the action as past passive.']],
        [`${mika}が${teacher}をほめました。`,['Ini kalimat aktif yang berarti Mika memuji guru.', 'This is an active sentence saying Mika praised the teacher.']],
        [active,['Kalimat ini menceritakan kejadian yang sama dari sisi guru dengan bentuk aktif.', 'This describes the same event from the teacher’s side using the active voice.']],
      ],
    },
    {
      number: 2, skill: 'form', correctOptionId: 'c', stem: '',
      prompt: ['Kemarin Mika dipanggil oleh guru. Pilih kalimat yang memakai bentuk pasif lampau sopan dari 呼[よ]ぶ.',
        'Mika was called over by the teacher yesterday. Choose the sentence with the polite past passive of 呼[よ]ぶ.'],
      choices: [
        [`${teacher}が${mika}を呼[よ]びました。`,['呼[よ]びました adalah bentuk aktif lampau sopan.', '呼[よ]びました is the polite past active form.']],
        [sentence(mika,teacher,call.polite),['呼[よ]ばれます adalah bentuk pasif nonlampau. Soal menyebut kejadian kemarin.', '呼[よ]ばれます is nonpast passive. The prompt describes yesterday.']],
        [called,['呼[よ]ぶ menjadi 呼[よ]ばれる, lalu 呼[よ]ばれました untuk bentuk pasif lampau sopan.', '呼[よ]ぶ becomes 呼[よ]ばれる, then 呼[よ]ばれました in the polite past passive.']],
        [sentence(mika,teacher,'呼[よ]びられました'),['Untuk kata kerja Kelompok 1 呼[よ]ぶ, ぶ berubah menjadi ばれる pada bentuk pasif biasa.', 'For the Group 1 verb 呼[よ]ぶ, ぶ becomes ばれる in the plain passive form.']],
      ],
    },
    {
      number: 3, skill: 'application', correctOptionId: 'd', stem: '',
      prompt: ['Guru memilih Ken. Ceritakan kejadian tersebut dari sudut pandang Ken dengan bentuk pasif.',
        'The teacher chose Ken. Describe the event from Ken’s perspective using the passive.'],
      choices: [
        [sentence(teacher,ken,choose.past),['Kalimat ini berarti guru dipilih oleh Ken.', 'This says the teacher was chosen by Ken.']],
        [`${teacher}が${ken}を選[えら]びました。`,['Kalimat aktif ini memulai cerita dari guru. Soal meminta Ken sebagai topik dalam kalimat pasif.', 'This active sentence starts with the teacher. The prompt asks for a passive sentence with Ken as the topic.']],
        [sentence(mika,teacher,choose.past),['Bentuk kata kerjanya sesuai, tetapi orang yang dipilih adalah Ken.', 'The verb form fits, but Ken is the person chosen.']],
        [selected,['ケンさんは menyebut orang yang dipilih. 選[えら]ばれました adalah bentuk pasif dari 選[えら]ぶ dalam bentuk lampau sopan.', 'ケンさんは names the person chosen. 選[えら]ばれました is the polite past passive of 選[えら]ぶ.']],
      ],
    },
    {
      number: 4, skill: 'meaning', correctOptionId: 'a', stem: '',
      prompt: ['Mika sering dipuji setelah presentasi. Pilih kalimat pasif yang menyatakan kebiasaan.',
        'Mika often gets praised after presentations. Choose the passive sentence that describes a regular occurrence.'],
      choices: [
        [usual.ja,['よく dan bentuk nonlampau ほめられます menyatakan kejadian yang sering terjadi.', 'よく and the nonpast ほめられます describe a regular occurrence.']],
        [praised,['ほめられました menunjukkan bahwa Mika sudah dipuji dalam kejadian itu.', 'ほめられました says that Mika was praised in that event.']],
        [sentence(mika,teacher,'ほめられません'),['ほめられません menyatakan bentuk negatif.', 'ほめられません is the negative form.']],
        [active,['ほめました adalah bentuk aktif lampau sopan.', 'ほめました is the polite past active form.']],
      ],
    },
  ],
};
