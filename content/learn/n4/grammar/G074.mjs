const currentRide = {
  ja: '今[いま]、子[こ]どもはあの観覧車[かんらんしゃ]に乗[の]りたがっています。',
  translation: [
    'Sekarang anak itu sedang terlihat ingin naik bianglala itu.',
    'Right now the child looks like they want to ride that Ferris wheel.',
  ],
};

const withObjSentence = {
  ja: 'ユイさんはさっきからこの小説[しょうせつ]を買[か]いたがっています。',
  translation: [
    'Dari tadi Yui terlihat ingin membeli novel ini.',
    'Yui has been visibly wanting to buy this novel for a while.',
  ],
};

const withoutObjSentence = {
  ja: '昨日[きのう]の帰[かえ]り道[みち]、弟[おとうと]は公園[こうえん]で遊[あそ]びたがっていました。',
  translation: [
    'Di perjalanan pulang kemarin, adik laki-laki saya terlihat ingin bermain di taman.',
    'On the way home yesterday, my younger brother looked like he wanted to play in the park.',
  ],
};

const forms = [
  {
    label: ['Kelompok 1 (乗[の]る)', 'Group 1 (乗[の]る)'],
    gloss: ['Tampak sedang ingin naik sekarang.', 'Visibly wanting to get on right now.'],
    base: '乗[の]りたい',
    stem: '乗[の]り',
    plain: 'たがっている',
    polite: 'たがっています',
  },
  {
    label: ['Kelompok 1 (遊[あそ]ぶ)', 'Group 1 (遊[あそ]ぶ)'],
    gloss: ['Tampak sedang ingin bermain.', 'Visibly wanting to play right now.'],
    base: '遊[あそ]びたい',
    stem: '遊[あそ]び',
    plain: 'たがっている',
    polite: 'たがっています',
  },
  {
    label: ['Kelompok 2 (見[み]る)', 'Group 2 (見[み]る)'],
    gloss: ['Tampak sedang ingin melihat sesuatu.', 'Visibly wanting to look at something.'],
    base: '見[み]る',
    stem: '見[み]',
    plain: 'たがっている',
    polite: 'たがっています',
  },
  {
    label: ['Kelompok 3 (参加[さんか]する)', 'Group 3 (参加[さんか]する)'],
    gloss: ['Tampak sedang ingin ikut serta.', 'Visibly wanting to participate right now.'],
    base: '参加[さんか]したい',
    stem: '参加[さんか]し',
    plain: 'たがっている',
    polite: 'たがっています',
  },
];

const checklist = [
  {
    label: ['Ada tanda keinginan saat ini?', 'Are signs of desire visible now?'],
    note: [
      'Cocok saat seseorang menunjuk, mendekat, atau berulang kali meminta pada satu momen tertentu.',
      'Fits when someone is pointing, leaning in, or asking repeatedly at a specific moment.',
    ],
  },
  {
    label: ['Objeknya memakai を?', 'Does the object take を?'],
    note: [
      'Sama seperti 〜たがる, objek langsung selalu memakai を (本[ほん]を買[か]いたがっている), bukan が.',
      'Just like 〜たがる, the direct object always takes を (本[ほん]を買[か]いたがっている), not が.',
    ],
  },
  {
    label: ['Sekarang atau lampau?', 'Present scene or past scene?'],
    note: [
      'Gunakan たがっている／たがっています untuk sekarang, dan たがっていた／たがっていました untuk adegan lampau.',
      'Use たがっている／たがっています for now, and たがっていた／たがっていました for a past scene.',
    ],
  },
];

export default {
  id: 'G074',
  unitId: 'U11',
  pattern: '〜たがっている',
  objectiveEn: 'Currently appearing to want to ...',
  strand: 'Feelings & Perception',
  title: [
    'Mengamati keinginan orang lain yang sedang tampak',
    'Observing someone else’s desire visible right now',
  ],
  formation: 'Vます-stem ＋ たがっている',
  explanation: [
    'Pakai Vます-stem ＋ たがっている untuk melaporkan keinginan orang lain melakukan suatu tindakan yang tampak jelas pada saat ini—atau pada satu adegan lampau dengan 〜たがっていた—berdasarkan perilaku nyata di depan mata.',
    'Use verb ます-stem ＋ たがっている to report another person’s desire to do an action that is visibly evident right now—or at a specific past moment with 〜たがっていた—based on observable behavior.',
  ],
  pitfalls: [
    [
      'Objek kata kerja tetap ditandai dengan partikel を (本[ほん]を買[か]いたがっています), bukan が.',
      'The verb’s direct object must take the particle を (本[ほん]を買[か]いたがっています), not が.',
    ],
    [
      'Jangan pakai 〜たがっている untuk menyatakan keinginanmu sendiri; gunakan 〜たい untuk diri sendiri dan 〜たがる untuk kebiasaan umum orang lain.',
      'Do not use 〜たがっている for your own desire; use 〜たい for yourself and 〜たがる for someone else’s recurring habit.',
    ],
  ],
  teaching: {
    goal: [
      'Laporkan keinginan bertindak orang lain yang sedang terlihat pada momen tertentu dengan bentuk 〜たがっている dan partikel を.',
      'Report another person’s desire to act that is visibly evident at a specific moment using 〜たがっている and the object particle を.',
    ],
    situation: [
      'Di taman hiburan, seorang anak kecil terus menunjuk ke arah bianglala besar sambil menarik tangan ayahnya dan berjinjit melihat antrean. Ibu yang berjalan di samping mereka menjelaskan kepada pemandu wisata bahwa anaknya sekarang tampak sangat ingin naik wahana itu.',
      'At an amusement park, a young child keeps pointing at the giant Ferris wheel, tugging at their father’s hand and standing on tiptoe to watch the line. Walking beside them, the mother tells the tour guide that her child clearly wants to ride it right now.',
    ],
    meaning: [
      'Dalam 今[いま]、子[こ]どもはあの観覧車[かんらんしゃ]に乗[の]りたがっています, penanda 今[いま] membingkai adegan yang berlangsung sekarang, sementara 乗[の]りたがっています mengubah gerak tubuh si anak menjadi laporan keinginan pihak ketiga. Tambahan ている pada たがる menekankan bahwa tanda keinginan itu sedang terlihat terus-menerus pada momen ini, bukan sekadar kecenderungan umum.',
      'In 今[いま]、子[こ]どもはあの観覧車[かんらんしゃ]に乗[の]りたがっています, 今[いま] frames the live scene while 乗[の]りたがっています turns the child’s gestures into a third-person report of desire. Adding ている to たがる emphasizes that those outward signs of wanting to act are visibly unfolding right now rather than describing a general habit.',
    ],
    formation: {
      steps: [
        [
          '乗[の]る',
          '乗[の]り',
          [
            'Ubah kata kerja ke pangkal ます (乗[の]ります → 乗[の]り, 見[み]ます → 見[み], します → し).',
            'Change the verb to its ます-stem (乗[の]ります → 乗[の]り, 見[み]ます → 見[み], します → し).',
          ],
        ],
        [
          '乗[の]り',
          '乗[の]りたがる',
          [
            'Sambungkan たがる sehingga terbentuk verba Kelompok 1 untuk keinginan pihak ketiga.',
            'Attach たがる to form a Group 1 verb expressing a third person’s observable desire.',
          ],
        ],
        [
          '乗[の]りたがる',
          '乗[の]りたがっている',
          [
            'Ubah たがる ke bentuk て＋いる (たがっている／たがっています) untuk saat ini, atau たがっていた untuk momen lampau.',
            'Inflect たがる into て＋いる (たがっている／たがっています) for the present scene, or たがっていた for a past moment.',
          ],
        ],
      ],
      rows: [
        [
          '乗[の]る（G1）',
          '乗[の]りたがっている',
          [
            'Kelompok 1: pangkal 乗[の]り ＋ たがっている (sopan: 乗[の]りたがっています).',
            'Group 1: stem 乗[の]り ＋ たがっている (polite: 乗[の]りたがっています).',
          ],
        ],
        [
          '買[か]う（G1）',
          '買[か]いたがっています',
          [
            'Kelompok 1 berakhiran う: 買[か]い ＋ たがっています; objeknya ditandai dengan を.',
            'Group 1 ending in う: 買[か]い ＋ たがっています; its direct object takes を.',
          ],
        ],
        [
          '見[み]る（G2）',
          '見[み]たがっている',
          [
            'Kelompok 2: lepas る lalu tambah たがっている untuk keinginan melihat yang sedang tampak.',
            'Group 2: drop る and attach たがっている for a visible desire to watch or see.',
          ],
        ],
        [
          '来[く]る（G3・lampau）',
          '来[き]たがっていた',
          [
            'Kelompok 3: 来[く]る → 来[き]たがっていた (dan する → したがっていた) untuk adegan lampau.',
            'Group 3: 来[く]る → 来[き]たがっていた (and する → したがっていた) for a past moment.',
          ],
        ],
      ],
      note: [
        'Bentuk 〜たがっている adalah bentuk ている dari verba Kelompok 1 〜たがる, sehingga selalu muncul dengan っ kecil sebelum て (たがる → たがって → たがっている). Untuk menceritakan keinginan orang lain yang terlihat di waktu lampau, cukup ubah akhirannya menjadi たがっていた／たがっていました; objek langsung tetap wajib memakai を.',
        '〜たがっている is the ている form of the Group 1 verb 〜たがる, so it always takes a small っ before て (たがる → たがって → たがっている). To report a desire you noticed in the past, simply change the ending to たがっていた／たがっていました; direct objects must still take を.',
      ],
    },
    examples: [
      [
        '新[あたら]しいメンバーも次[つぎ]の試合[しあい]に出[で]たがっています。',
        ['Menjelang pertandingan klub', 'Before a club match'],
        [
          'Anggota baru itu juga sedang terlihat ingin tampil di pertandingan berikutnya.',
          'The new member also clearly wants to play in the next match.',
        ],
        [
          '出[で]たがっています menunjukkan keinginan yang tampak belakangan ini—misalnya dari latihan ekstra atau ucapan semangat si anggota baru.',
          '出[で]たがっています captures a desire evident right now—for instance from the new member’s extra practice or eager remarks.',
        ],
      ],
      [
        'A：ユイさんがさっきからその写真集[しゃしんしゅう]を何度[なんど]も見[み]ているね。\nB：うん、すごく買[か]いたがっているみたいだよ。',
        ['Mengamati teman di toko buku', 'Watching a friend at a bookstore'],
        [
          'A: Dari tadi Yui bolak-balik melihat buku foto itu, ya.\nB: Iya, sepertinya ia ingin sekali membelinya.',
          'A: Yui has been looking through that photo book over and over.\nB: Yeah, she really looks like she wants to buy it.',
        ],
        [
          'Kalimat A memberi bukti perilaku (何度[なんど]も見[み]ている), lalu 買[か]いたがっている merangkum keinginan Yui pada momen itu.',
          'Speaker A gives the visible clue (何度[なんど]も見[み]ている), and 買[か]いたがっている sums up Yui’s apparent wish at that moment.',
        ],
      ],
      [
        '昨日[きのう]の帰[かえ]り道[みち]、弟[おとうと]は駅前[えきまえ]の公園[こうえん]で遊[あそ]びたがっていました。でも、暗[くら]くなりそうだったので、約束[やくそく]をして家[いえ]に帰[かえ]りました。',
        ['Catatan perjalanan pulang kemarin', 'A note about the walk home yesterday'],
        [
          'Di perjalanan pulang kemarin, adik laki-laki saya terlihat ingin bermain di taman depan stasiun. Namun, karena hari hampir gelap, kami membuat janji lalu pulang ke rumah.',
          'On the way home yesterday, my younger brother looked like he wanted to play at the park by the station. Because it was getting dark, though, we made a promise for later and went home.',
        ],
        [
          '遊[あそ]びたがっていました menempatkan tanda keinginan adik pada adegan sore kemarin yang diceritakan pembicara.',
          '遊[あそ]びたがっていました places the brother’s visible wish in the past scene from yesterday evening.',
        ],
      ],
    ],
    usage: {
      when: [
        'Gunakan 〜たがっている saat tanda keinginan orang lain sedang berlangsung sekarang (sering dengan 今[いま], さっきから, 最近[さいきん], atau bukti visual seperti menunjuk dan meminta). Dalam percakapan sehari-hari, 〜たがっている justru lebih sering muncul daripada 〜たがる karena kita kerap melaporkan keinginan seseorang yang sedang hangat saat ini atau belakangan ini.',
        'Use 〜たがっている when signs of someone else’s desire are visible now or currently ongoing (often with 今[いま], さっきから, 最近[さいきん], or visual clues like pointing and asking). In everyday Japanese, 〜たがっている is actually more frequent than 〜たがる because speakers often report a person’s current or ongoing wish.',
      ],
      nuance: [
        'Sama seperti 〜たがる, pola ini hanya dipakai untuk orang ketiga dan tidak cocok untuk menyatakan keinginanmu sendiri—untuk diri sendiri gunakan 〜たい. Bedanya dengan 〜たがる (G073) terletak pada aspek waktu: 〜たがっている menyoroti satu momen sekarang atau keadaan keinginan yang sedang berlangsung (misalnya seseorang belakangan ini ingin pindah kerja), sedangkan 〜たがる menekankan pola kebiasaan yang berulang (sering bersama よく atau いつも).',
        'Like 〜たがる, this form is restricted to third-person subjects and does not fit your own desire—use 〜たい for yourself. It differs from 〜たがる (G073) in aspect: 〜たがっている spotlights a live moment right now or an ongoing state of wanting (such as someone currently wanting to change jobs), whereas 〜たがる highlights a repeated habitual tendency (often with よく or いつも).',
      ],
    },
    contrast: {
      title: [
        'Keinginan saat ini vs Kebiasaan berulang',
        'Current visible desire vs Habitual tendency',
      ],
      left: [
        '今[いま]、ミカさんは外[そと]へ出[で]たがっています。',
        [
          'Sekarang Mika sedang terlihat ingin keluar.',
          'Mika looks like she wants to go outside right now.',
        ],
        [
          '今[いま] dan 出[で]たがっています menyoroti keinginan Mika pada momen sekarang.',
          '今[いま] and 出[で]たがっています focus on Mika’s desire visible in this exact moment.',
        ],
      ],
      right: [
        'ミカさんは休[やす]み時間[じかん]によく外[そと]へ出[で]たがります。',
        [
          'Saat jam istirahat, Mika sering terlihat ingin keluar.',
          'During breaks, Mika often shows she wants to go outside.',
        ],
        [
          '休[やす]み時間[じかん]によく dan 出[で]たがります menggambarkan kebiasaan yang berulang setiap istirahat.',
          '休[やす]み時間[じかん]によく and 出[で]たがります describe a pattern repeated across breaks.',
        ],
      ],
      takeaway: [
        'Pilih 〜たがっている／たがっています ketika keinginan orang lain sedang terlihat sekarang atau sedang berlangsung belakangan ini. Pilih 〜たがる／たがります (G073) ketika kamu merangkum kecenderungan yang sering berulang pada kondisi tertentu seperti 休[やす]み時間[じかん]によく.',
        'Choose 〜たがっている／たがっています when someone else’s desire is visibly happening right now or ongoing lately. Choose 〜たがる／たがります (G073) when summarizing a tendency that repeats under certain conditions such as 休[やす]み時間[じかん]によく.',
      ],
    },
    mistakes: [
      [
        'ケンさんは今[いま]、新[あたら]しいカメラが買[か]いたがっています。',
        'ケンさんは今[いま]、新[あたら]しいカメラを買[か]いたがっています。',
        [
          'Meskipun カメラが買[か]いたい boleh untuk keinginan diri sendiri, dalam bentuk 〜たがっている objek langsung wajib memakai を (カメラを買[か]いたがっています) karena たがる adalah verba.',
          'Although カメラが買[か]いたい is fine for your own desire, with 〜たがっている the direct object must take を (カメラを買[か]いたがっています) because たがる is a verb.',
        ],
      ],
      [
        '子[こ]どもは公園[こうえん]で遊[あそ]ぶたがっています。',
        '子[こ]どもは公園[こうえん]で遊[あそ]びたがっています。',
        [
          'たがっている tidak dapat disambungkan ke bentuk kamus 遊[あそ]ぶ. Ubah terlebih dahulu ke pangkal ます (遊[あそ]びます → 遊[あそ]び), lalu tambahkan たがっています.',
          'たがっている cannot attach to the dictionary form 遊[あそ]ぶ. First change the verb to its ます-stem (遊[あそ]びます → 遊[あそ]び), then add たがっています.',
        ],
      ],
    ],
    summary: [
      [
        'Pakai 〜たがっている／たがっています untuk keinginan bertindak orang lain yang tampak sekarang atau sedang berlangsung, dan 〜たがっていた untuk adegan lampau.',
        'Use 〜たがっている／たがっています for someone else’s desire to act visible right now or ongoing, and 〜たがっていた for a past scene.',
      ],
      [
        'Sambungkan たがっている ke Vます-stem (乗[の]りたがっている, 見[み]たがっている, 来[き]たがっている) dan selalu gunakan partikel objek を.',
        'Attach たがっている to the verb ます-stem (乗[の]りたがっている, 見[み]たがっている, 来[き]たがっている) and always mark direct objects with を.',
      ],
      [
        'Bedakan ketiganya: 〜たい untuk keinginan diri sendiri, 〜たがる untuk kebiasaan orang lain, dan 〜たがっている untuk keinginan orang lain yang sedang tampak.',
        'Keep the three apart: 〜たい for your own wish, 〜たがる for someone else’s recurring tendency, and 〜たがっている for their current visible wish.',
      ],
    ],
    production: {
      prompt: [
        'Bayangkan temanmu sudah berkemas dan berulang kali melirik jam karena ingin segera pulang sekarang. Tulis satu kalimat sopan untuk melaporkannya.',
        'Imagine your friend has packed up and keeps checking the clock because they want to go home now. Write one polite sentence reporting this.',
      ],
      sample: '友達[ともだち]は今[いま]、早[はや]く帰[かえ]りたがっています。',
      translation: [
        'Teman saya sekarang terlihat ingin cepat pulang.',
        'My friend looks like they want to go home soon right now.',
      ],
      note: [
        '帰[かえ]る berubah ke pangkal 帰[かえ]り＋たがっています untuk melaporkan tanda keinginan pulang saat ini.',
        '帰[かえ]る changes to the stem 帰[かえ]り＋たがっています to report visible signs of wanting to go home now.',
      ],
    },
  },
  wordChange: {
    headings: {
      meaning: ['Sorot tanda keinginan pada momen ini', 'Spot the signs of desire in this moment'],
      formation: ['Ubah pangkal verba menjadi 〜たがっている', 'Turn the verb stem into 〜たがっている'],
      examples: ['Lihat 〜たがっている dalam tiga konteks', 'See 〜たがっている in three contexts'],
      usage: ['Perhatikan objek を dan konteks waktu', 'Notice the object particle を and time context'],
      practice: ['Uji bentuk, partikel, dan aspek waktu', 'Test verb stems, particles, and time aspect'],
      summary: ['Bentuk 〜たがっている untuk laporanmu', 'Build 〜たがっている for your own report'],
    },
    meaning: currentRide,
    contextNote: [
      '今[いま] dan あの観覧車[かんらんしゃ]に mengarahkan perhatian ke keinginan anak pada wahana yang ada di depannya sekarang.',
      '今[いま] and あの観覧車[かんらんしゃ]に point to the child’s desire for the Ferris wheel right in front of them now.',
    ],
    highlights: {
      context: ['今[いま]', 'あの観覧車[かんらんしゃ]に', 'この小説[しょうせつ]を', '昨日[きのう]の帰[かえ]り道[みち]', '休[やす]み時間[じかん]によく'],
      focus: ['乗[の]りたがっています', '買[か]いたがっています', '遊[あそ]びたがっていました', '出[で]たがっています', '出[で]たがります', '買[か]いたがっている'],
    },
    forms,
    withObject: withObjSentence,
    withoutObject: withoutObjSentence,
    usageLabels: [
      ['Dengan objek を saat ini', 'With a direct object を right now'],
      ['Adegan lampau tanpa objek', 'Past scene without an object'],
    ],
    comparisonLabels: [
      ['Momen sekarang', 'Current moment'],
      ['Kebiasaan berulang', 'Recurring habit'],
    ],
    checklist,
    summaryForm: 0,
  },
  questions: [
    {
      number: 1,
      skill: 'form',
      correctOptionId: 'a',
      stem: '田中[たなか]さんはさっきから部長[ぶちょう]に質問[しつもん]を＿＿。',
      prompt: [
        'Tanaka dari tadi mengangkat tangan dan tampak ingin bertanya kepada kepala bagian. Pilih bentuk 〜たがっている yang benar dari する.',
        'Tanaka has been raising their hand and visibly wants to ask the department head a question right now. Choose the correct 〜たがっている form of する.',
      ],
      choices: [
        [
          'したがっています',
          [
            'Tepat. Pangkal ます dari する adalah し, lalu disambung たがっています untuk keinginan yang tampak sekarang.',
            'Correct. The ます-stem of する is し, followed by たがっています for a desire evident right now.',
          ],
        ],
        [
          'するたがっています',
          [
            'たがっています tidak menempel pada bentuk kamus する; gunakan pangkal ます yaitu し.',
            'たがっています cannot attach to the dictionary form する; use the ます-stem し instead.',
          ],
        ],
        [
          'したいがっています',
          [
            'Huruf い pada したい harus dibuang sebelum がっています sehingga menjadi したがっています.',
            'The final い of したい must be dropped before がっています, giving したがっています.',
          ],
        ],
        [
          'しています',
          [
            '質問[しつもん]をしています berarti sedang mengajukan pertanyaan, bukan tampak ingin bertanya.',
            '質問[しつもん]をしています means they are already asking a question, not showing they want to ask one.',
          ],
        ],
      ],
    },
    {
      number: 2,
      skill: 'nuance',
      correctOptionId: 'd',
      stem: '',
      prompt: [
        'Temanmu, Sato, baru saja membaca brosur dan sekarang sedang antusias ingin menonton konser malam ini. Pilih kalimat yang paling tepat.',
        'Your friend Sato just read a flyer and right now is visibly eager to see tonight’s concert. Choose the best sentence.',
      ],
      choices: [
        [
          '佐藤[さとう]さんは今夜[こんや]のコンサートが見[み]たいです。',
          [
            '見[み]たいです menyatakan keinginan pembicara sendiri secara langsung, bukan laporan pengamatan terhadap Sato.',
            '見[み]たいです directly expresses the speaker’s own desire rather than an observation of Sato.',
          ],
        ],
        [
          '佐藤[さとう]さんはよくコンサートを見[み]たがります。',
          [
            'よく dan 見[み]たがります menyatakan kebiasaan berulang, bukan keinginan khusus untuk konser malam ini.',
            'よく and 見[み]たがります state a recurring habit rather than a current wish for tonight’s concert.',
          ],
        ],
        [
          '佐藤[さとう]さんは今夜[こんや]のコンサートが見[み]たがっています。',
          [
            'Bentuk 見[み]たがっています sudah tepat, tetapi objek langsungnya harus memakai を, bukan が.',
            '見[み]たがっています is the right verb form, but its direct object must take を instead of が.',
          ],
        ],
        [
          '佐藤[さとう]さんは今夜[こんや]のコンサートを見[み]たがっています。',
          [
            'Tepat. コンサートを memakai partikel objek を dan 見[み]たがっています melaporkan keinginan Sato yang tampak saat ini.',
            'Correct. コンサートを uses the object particle を and 見[み]たがっています reports Sato’s desire evident right now.',
          ],
        ],
      ],
    },
    {
      number: 3,
      skill: 'application',
      correctOptionId: 'b',
      stem: '去年[きょねん]の旅行[りょこう]のとき、母[はは]はずっと京都[きょうと]のお寺[てら]へ＿＿。',
      prompt: [
        'Kamu mengenang perjalanan tahun lalu saat ibumu terus terlihat ingin pergi ke kuil di Kyoto. Pilih pelengkap yang sesuai.',
        'You are recalling last year’s trip when your mother kept showing she wanted to visit a temple in Kyoto. Choose the right completion.',
      ],
      choices: [
        [
          '行[い]きたがっています',
          [
            'たがっています merujuk pada saat ini, sedangkan 去年[きょねん]の旅行[りょこう]のとき adalah adegan lampau.',
            'たがっています refers to the present, whereas 去年[きょねん]の旅行[りょこう]のとき is a past scene.',
          ],
        ],
        [
          '行[い]きたがっていました',
          [
            'Tepat. 行[い]きたがっていました menggambarkan keinginan ibu yang terus tampak selama perjalanan tahun lalu.',
            'Correct. 行[い]きたがっていました describes your mother’s visible desire throughout that trip last year.',
          ],
        ],
        [
          '行[い]きたがります',
          [
            '行[い]きたがります menyatakan kecenderungan umum di masa kini, tidak sesuai dengan kisah perjalanan tahun lalu.',
            '行[い]きたがります expresses a present habitual tendency and does not fit a story from last year.',
          ],
        ],
        [
          '行[い]きたかったです',
          [
            '行[い]きたかったです menyatakan keinginan pembicara sendiri di masa lalu, bukan keinginan ibu yang diamati.',
            '行[い]きたかったです states the speaker’s own past wish rather than the mother’s observed desire.',
          ],
        ],
      ],
    },
    {
      number: 4,
      skill: 'meaning',
      correctOptionId: 'c',
      stem: 'A：ケンさん、もう帰[かえ]るのかな。\nB：さっきから時計[とけい]ばかり見[み]ているよ。早[はや]く帰[かえ]りたがっているみたいだね。',
      prompt: [
        'Berdasarkan dialog di atas, kalimat mana yang paling tepat merangkum maksud ucapan B?',
        'Based on the dialogue above, which sentence best summarizes what B means?',
      ],
      choices: [
        [
          'Bさんはケンさんに早[はや]く帰[かえ]ってほしいと思[おも]っている。',
          [
            '帰[かえ]ってほしい menyatakan harapan B agar Ken pulang, sedangkan 帰[かえ]りたがっている melaporkan tanda keinginan Ken sendiri.',
            '帰[かえ]ってほしい states B’s wish for Ken to leave, whereas 帰[かえ]りたがっている reports Ken’s own apparent wish.',
          ],
        ],
        [
          'ケンさんは毎日[まいにち]仕事[しごと]のあとすぐ帰[かえ]りたがる。',
          [
            'Dialog ini menyoroti perilaku Ken sekarang (さっきから時計[とけい]ばかり見[み]ている), bukan kebiasaannya setiap hari.',
            'This dialogue focuses on Ken’s behavior right now (さっきから時計[とけい]ばかり見[み]ている), not a daily habit.',
          ],
        ],
        [
          'ケンさんは今[いま]、早[はや]く帰[かえ]りたい様子[ようす]を見[み]せている。',
          [
            'Tepat. 帰[かえ]りたがっている menunjukkan bahwa dari sikapnya melihat jam terus-menerus, Ken tampak ingin segera pulang sekarang.',
            'Correct. 帰[かえ]りたがっている shows that from constantly checking the clock, Ken visibly wants to go home soon right now.',
          ],
        ],
        [
          'Bさんは今[いま]、自分[じぶん]が早[はや]く家[いえ]へ帰[かえ]りたい。',
          [
            'Subjek 帰[かえ]りたがっている adalah Ken yang sedang diamati, bukan keinginan pribadi B untuk pulang.',
            'The subject of 帰[かえ]りたがっている is Ken being observed, not B’s own wish to go home.',
          ],
        ],
      ],
    },
  ],
};
