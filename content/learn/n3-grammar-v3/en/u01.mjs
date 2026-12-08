export default {
  G001: {
    id: 'G001',
    strandLabel: 'Time, Sequence & Aspect',
    meaning: {
      heading: 'Every time event A happens, outcome B is triggered again',
      lead: 'The noun ==度[たび]== means an occurrence or occasion. With ==〜たびに==, you highlight that each time event A repeats (without a rigid schedule), the same reaction, habit, or gradual change B reliably happens along with it.',
      paraphrase: {
        label: 'いいかえ · Simple JP (N4)',
        ja: 'Aをするとき、いつもかならずBになる。',
        translation: 'Whenever doing A, B always happens without fail.',
      },
      beforeAfter: {
        beforeLabel: 'N4 baseline (plain habit)',
        beforeText: '引[ひ]っ越[こ]しをするとき、いつも手続[てつづ]きに時間[じかん]がかかる。',
        beforeIsJapanese: true,
        beforeSub: 'States a general routine using 〜とき、いつも.',
        afterLabel: 'N3 upgrade (triggered every occasion)',
        afterJa: '引[ひ]っ越[こ]しの==たびに==、市役所[しやくしょ]での手続[てつづ]きに時間[じかん]がかかる。',
        afterSub: 'Emphasizes that every time a move happens, the exact same hassle repeats.',
      },
      breakdownTitle: 'Break down the 3 core blocks',
      tokens: [
        {
          ja: '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]く',
          role: 'Trigger event (V-dict)',
          literal: 'walk through the local shopping street',
        },
        {
          ja: '==たびに==',
          role: 'Recurrence marker',
          literal: 'every time (it happens)',
          focus: true,
        },
        {
          ja: '新[あたら]しい店[みせ]を見[み]つける',
          role: 'Recurring outcome',
          literal: 'discover a new shop',
        },
      ],
      contextSignals: [
        '思[おも]い出[だ]す (recall)',
        '増[ふ]える (increase)',
        '慣[な]れる (get used to)',
        '安心[あんしん]する (feel relieved)',
      ],
    },
    formation: {
      heading: 'Always ==V-dictionary== or ==event N + の== before たびに',
      lead: 'Even when telling a past story or ending in polite form, the word directly before ==たびに== never takes past tense (V-た) or polite ます-form.',
      chainTitle: 'Connection flow & worked example',
      chainKind: 'formula',
      steps: [
        { form: 'V-dict ／ Nの', label: 'Trigger event (never V-た)' },
        { form: '==たびに==', label: 'Every time', focus: true },
        { form: '結果[けっか]・変化[へんか]', label: 'Recurring outcome, feeling, or change' },
      ],
      workedParts: [
        '近所[きんじょ]の商店街[しょうてんがい]を歩[ある]く',
        '==たびに==、',
        '新[あたら]しい店[みせ]を見[み]つける。',
      ],
      workedTranslation: 'Every time I walk through the neighborhood shopping street, I find a new shop.',
      tables: [
        {
          heading: 'Two valid connection patterns',
          headers: ['Part of Speech', 'Formula', 'Example', 'Note'],
          rows: [
            {
              cells: ['Verb', 'V-dict + ==たびに==', '大家[おおや]さんに会[あ]う==たびに==', 'Stays dictionary form even if the main clause is past tense'],
              jaCols: [2],
              badge: { text: 'Most common', tone: 'mint' },
            },
            {
              cells: ['Event Noun', 'N + の==たびに==', '引[ひ]っ越[こ]しの==たびに==', 'Must be an event/action noun (旅行[りょこう], 連絡[れんらく], 手続[てつづ]き)'],
              jaCols: [2],
              badge: { text: 'Requires の', tone: 'sand' },
            },
            {
              cells: ['Adjectives / Intervals', 'Not used', '三日[みっか]ごとに', 'Fixed intervals use 〜ごとに'],
              jaCols: [2],
            },
          ],
        },
      ],
      constraintNote: '**Downstream Clause Constraints (N3 Key):** Do not use 〜たびに for **automatic daily routines** (× 毎朝[まいあさ]起[お]きるたびに、歯[は]をみがく → ○ 毎朝[まいあさ]起[お]きたら), **one-off past events**, or **direct commands**. The second clause naturally states a recurring reaction, habit, or gradual change.',
      qa: [
        {
          speaker: 'A',
          ja: '過去[かこ]の話[はなし]でも、前[まえ]は「見[み]た==たびに==」ではなく「見[み]る==たびに==」ですか。',
          translation: 'Even when talking about the past, is it still 見るたびに instead of 見たたびに?',
        },
        {
          speaker: 'B',
          ja: 'はい。前[まえ]はいつも辞書形[じしょけい]で、最後[さいご]だけ過去形[かこけい]にします。例[たと]えば「会[あ]う==たびに==、よく話[はな]した」です。',
          translation: 'Yes. The verb before たびに always stays dictionary form; only the sentence ending becomes past tense, as in 会うたびに、よく話した.',
        },
      ],
    },
    examples: {
      heading: 'See it in a sentence, dialogue, and N3 mini-passage',
      lead: 'Notice how ==〜たびに== naturally pairs with emotional reactions and gradual adaptation across Unit 01’s new-life theme.',
      sentence: {
        label: 'Sentence · Emotional collocation',
        ja: '家族[かぞく]から宅配便[たくはいびん]が届[とど]く==たびに==、一人暮[ひとりぐ]らしでも頑張[がんば]ろうと思[おも]う。',
        translation: 'Every time a parcel arrives from my family, I feel motivated to keep doing my best living alone.',
        note: 'Receiving a parcel is a non-scheduled event; each time it happens, the same wave of encouragement returns.',
      },
      dialogue: {
        label: 'Dialogue · New apartment',
        turns: [
          {
            speaker: 'A',
            ja: '新[あたら]しいアパートの居心地[いごこち]はどう？',
            translation: 'How cozy is your new apartment?',
          },
          {
            speaker: 'B',
            ja: 'すごくいいよ。近所[きんじょ]の商店街[しょうてんがい]に寄[よ]る==たびに==、大家[おおや]さんのおすすめの店[みせ]が増[ふ]えていくんだ。',
            translation: 'Really great. Every time I drop by the local shopping street, my list of the landlord’s recommended shops keeps growing.',
          },
        ],
        note: 'Natural in everyday conversation when paired with gradual accumulation like 増[ふ]えていく.',
      },
      reading: {
        label: 'Mini-Passage · 3 months in a new town',
        ja: 'この町[まち]に引[ひ]っ越[こ]してから、もう三[さん]か月[げつ]になる。最初[さいしょ]はゴミ出[だ]しのルールや市役所[しやくしょ]の手続[てつづ]きでよく困[こま]っていた。でも、近所[きんじょ]の人[ひと]と話[はな]す==たびに==、ここでの暮[く]らしの居心地[いごこち]がよくなっていく気[き]がする。',
        translation: 'It has already been three months since I moved to this town. At first I often struggled with garbage rules and city hall procedures. Yet every time I talk with neighbors, life here feels a little cozier.',
        note: 'In N3 reading passages, 〜たびに often captures an attitude shift built from small repeated moments.',
      },
      comparison: {
        heading: 'Choice Map & Swap Test: 〜たびに vs 〜ごとに vs 〜とき、いつも',
        columns: [
          { label: '〜たびに', tone: 'mint' },
          { label: '〜ごとに', tone: 'sky' },
          { label: '〜とき、いつも', tone: 'neutral' },
        ],
        rows: [
          {
            aspect: 'Primary focus',
            cells: [
              'Recurring trigger occasion + personal reaction or gradual change',
              'Fixed time interval, measured unit, or category-by-category pattern',
              'General everyday habits (most neutral & broad)',
            ],
          },
          {
            aspect: 'Interval test (3 days)',
            cells: [
              '× 三日[みっか]たびに',
              '○ 三日[みっか]ごとに',
              '— (use 三日[みっか]に一回[いっかい])',
            ],
            ja: true,
          },
          {
            aspect: 'Daily routine test',
            cells: [
              '× 毎朝[まいあさ]起[お]きるたびに',
              '× 毎朝[まいあさ]起[お]きるごとに',
              '○ 毎朝[まいあさ]起[お]きるとき、いつも',
            ],
            ja: true,
          },
          {
            aspect: 'Best-fit example',
            cells: [
              '会[あ]う==たびに==仲[なか]がよくなる',
              '駅[えき]ごとに雰囲気[ふんいき]が違[ちが]う',
              '出[で]かけるとき、いつも鍵[かぎ]を確認[かくにん]する',
            ],
            ja: true,
          },
        ],
      },
      traps: [
        {
          kind: 'error',
          badge: 'Form error',
          wrong: '写真[しゃしん]を見[み]たたびに、引[ひ]っ越[こ]した日[ひ]を思[おも]い出[だ]す。',
          right: '写真[しゃしん]を見[み]る==たびに==、引[ひ]っ越[こ]した日[ひ]を思[おも]い出[だ]す。',
          reason: 'Always use dictionary form (見[み]る) before たびに, never past tense V-た. Event nouns also require の (引[ひ]っ越[こ]しのたびに).',
          stacked: true,
        },
        {
          kind: 'boundary',
          badge: 'Boundary mix-up',
          wrong: '一週間[いっしゅうかん]のたびに、生活費[せいかつひ]を計算[けいさん]する。',
          right: '一週間[いっしゅうかん]ごとに、生活費[せいかつひ]を計算[けいさん]する。',
          reason: 'Fixed intervals like 一週間[いっしゅうかん] or 三日[みっか] belong to 〜ごとに, not 〜たびに.',
          stacked: true,
        },
      ],
    },
    writing: {
      heading: 'Write about a small recurring moment in your life',
      prompt: 'Describe one thing in your neighborhood or daily life that reliably triggers the same feeling or outcome every time it happens.',
      starter: '（出来事[できごと]：V-dict / Nの）==たびに==、（いつも起[お]きること・気持[きも]ち）。',
      aids: [
        { ja: '近所[きんじょ]', meaning: 'neighborhood' },
        { ja: '商店街[しょうてんがい]', meaning: 'local shopping street' },
        { ja: '大家[おおや]さん', meaning: 'landlord' },
        { ja: '宅配便[たくはいびん]', meaning: 'parcel delivery' },
        { ja: '手続[てつづ]き', meaning: 'administrative procedure' },
      ],
      placeholder: 'Example: 近所の商店街を歩くたびに、新しい店を見つけます。',
      rubric: [
        'Uses **V-dictionary** or **event Noun + の** before ==たびに== (not V-た and not a fixed interval).',
        'The first clause is not an automatic daily habit like waking up every morning.',
        'The second clause expresses a consistent recurring result, feeling, or gradual change.',
      ],
    },
    cheatSheet: {
      rules: [
        { key: 'Formula', value: 'V-dict ／ Nの + ==たびに==', isJa: false },
        { key: 'いいかえ', value: '〜するとき、いつもかならず〜になる', isJa: true },
        { key: 'Register', value: 'Neutral (everyday speech & N3 writing)' },
        { key: 'N4 Link', value: '〜とき、いつも ／ 〜ごとに' },
      ],
      exceptionTitle: 'Watch the boundary',
      exceptionBody: 'Fixed intervals (**三日[みっか]〜**, **一時間[いちじかん]〜**) or unit-by-unit patterns (**駅[えき]〜**) require **〜ごとに**, not 〜たびに. Also avoid automatic daily routines like waking up.',
      reminder: {
        ja: '会[あ]う==たびに==、少[すこ]しずつ仲[なか]がよくなる。',
        translation: 'Every time we meet, we grow a little closer.',
      },
      relatedTitle: 'Related pattern family',
      related: [
        { ja: '〜ごとに', meaning: 'fixed interval / per unit' },
        { ja: '〜につれて', meaning: 'as A changes, B changes too' },
        { ja: '〜うちに', meaning: 'while a condition still lasts' },
      ],
    },
    practiceLead: 'Test form accuracy, the 〜たびに vs 〜ごとに boundary, ★ sentence ordering, and active sentence production.',
  },
};
