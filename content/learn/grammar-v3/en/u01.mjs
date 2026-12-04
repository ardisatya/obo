export default {
 G001:{
  id:'G001',
  strandLabel:'Sentence Patterns · Core Sentences',
  meaning:{
   heading:'State who or what something is politely.',
   lead:'In Japanese, a noun becomes a complete polite sentence simply by adding **です** at the end. You do not need a verb in the middle like “am / is / are”.',
   beforeAfter:{
    beforeLabel:'Just a bare noun',
    beforeText:'学生[がくせい]',
    beforeIsJapanese:true,
    beforeSub:'Student (a fragment, not a polite sentence yet)',
    afterLabel:'Add です at the end',
    afterJa:'学生[がくせい]==です==。',
    afterSub:'I am a student. / That is a student. (Complete and polite)',
   },
   breakdownTitle:'Sentence breakdown · just two building blocks',
   tokens:[
    {ja:'私[わたし]は',role:'Topic (optional)',literal:'as for me'},
    {ja:'学生[がくせい]',role:'Identity / predicate',literal:'student'},
    {ja:'==です==',role:'Polite ending',literal:'am / is (polite)',focus:true},
   ],
  },
  formation:{
   heading:'Attach です directly after the noun.',
   lead:'The noun **never changes form**. You can also drop the subject like 私[わたし]は whenever it is obvious from context.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N₁ は',label:'Topic (optional)'},
    {form:'N₂',label:'Name / role / thing'},
    {form:'==です==',label:'Polite ending',focus:true},
   ],
   workedParts:['私[わたし]は','会社員[かいしゃいん]','==です==。'],
   workedTranslation:'I am an office worker.',
   tables:[
    {
     heading:'Everyday N + です patterns',
     headers:['Situation','Sentence','Meaning'],
     rows:[
      {cells:['Giving your name','サントス==です==。','I am Santos.'],jaCols:[1]},
      {cells:['Stating a job','私[わたし]は先生[せんせい]==です==。','I am a teacher.'],jaCols:[1]},
      {cells:['Nationality','インドネシア人[じん]==です==。','I am Indonesian.'],jaCols:[1]},
      {cells:['Identifying an object','これは本[ほん]==です==。','This is a book.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お名前[なまえ]は。',translation:'What is your name?'},
    {speaker:'B',ja:'リナ==です==。よろしくお願[ねが]いします。',translation:'I am Rina. Nice to meet you.'},
   ],
  },
  examples:{
   heading:'Used constantly in introductions and quick answers.',
   lead:'In real speech, **です** carries almost every basic statement—introducing yourself, naming things, or giving short polite replies.',
   sentence:{
    label:'Sentence · Self-introduction',
    ja:'私[わたし]はインドネシア人[じん]==です==。',
    translation:'I am Indonesian.',
    note:'Speakers often omit 私[わたし]は when it is already obvious they are talking about themselves.',
   },
   dialogue:{
    label:'Dialogue · Meeting for the first time',
    turns:[
     {speaker:'A',ja:'はじめまして。田中[たなか]==です==。',translation:'Nice to meet you. I am Tanaka.'},
     {speaker:'B',ja:'はじめまして。アリ==です==。学生[がくせい]==です==。',translation:'Nice to meet you. I am Ari. I am a student.'},
    ],
    note:'Name + です is crisp, natural, and polite for first meetings.',
   },
   reading:{
    label:'Short reading · Mini profile',
    ja:'はじめまして。ユキ==です==。東京[とうきょう]の大学[だいがく]の学生[がくせい]==です==。どうぞよろしくお願[ねが]いします。',
    translation:'Nice to meet you. I am Yuki. I am a university student in Tokyo. Pleased to meet you.',
    note:'Ending each factual sentence with です keeps the tone polite and well-structured.',
   },
   comparison:{
    heading:'N + です (polite) vs N + だ (casual)',
    leftLabel:'N + です',
    rightLabel:'N + だ / bare noun',
    rows:[
     {aspect:'When to use',left:'**Polite**: teachers, coworkers, strangers',right:'**Casual**: close friends and family'},
     {aspect:'Example',left:'学生[がくせい]==です==。',right:'学生[がくせい]==だ==。',ja:true},
     {aspect:'Tone',left:'Safe default in almost any situation',right:'Too blunt for someone you just met'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong word order',
     wrong:'私[わたし]はです学生[がくせい]。',
     right:'私[わたし]は学生[がくせい]==です==。',
     reason:'です always goes at the **very end** of the sentence, never in the middle like English “is/am”.',
    },
    {
     kind:'boundary',
     badge:'Do not add after ～ます',
     wrong:'パンを食[た]べますです。',
     right:'パンを食[た]べます。',
     reason:'A ～ます verb is already polite on its own—never stack です after it.',
    },
   ],
  },
  writing:{
   heading:'Now introduce yourself in Japanese.',
   prompt:'Write 2 short sentences stating your name and your role (student, office worker, or nationality) using です.',
   aids:[
    {ja:'私[わたし]は',meaning:'I'},
    {ja:'学生[がくせい]',meaning:'student'},
    {ja:'会社員[かいしゃいん]',meaning:'office worker'},
    {ja:'〜人[じん]',meaning:'nationality'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Each noun statement ends with です at the very end.',
    'です is never placed in the middle or after a ～ます verb.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core pattern',value:'N + ==です==',isJa:true},
    {key:'With topic',value:'N₁ は N₂ ==です==',isJa:true},
    {key:'Position',value:'Always at the end of the sentence'},
    {key:'Pronunciation',value:'Sounds like “des” (soft final u)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**です** attaches to nouns and adjectives—**never** stack it behind a polite ～ます verb.',
   reminder:{ja:'私[わたし]は学生[がくせい]==です==。',translation:'I am a student.'},
   relatedTitle:'Related forms',
   related:[
    {ja:'ではありません',meaning:'polite negative'},
    {ja:'でした',meaning:'polite past'},
    {ja:'だ',meaning:'casual copula'},
   ],
  },
  practiceLead:'Make sure です always sits right after the noun at the very end of the sentence.',
 },

 G002:{
  id:'G002',
  strandLabel:'Sentence Patterns · Core Sentences',
  meaning:{
   heading:'Politely say that something is NOT the case.',
   lead:'To say **“is not …”** politely, replace です at the end with **ではありません** (or the more conversational yet still polite **じゃありません**).',
   beforeAfter:{
    beforeLabel:'Affirmative (N です)',
    beforeText:'私[わたし]は先生[せんせい]です。',
    beforeIsJapanese:true,
    beforeSub:'I am a teacher.',
    afterLabel:'Change to negative',
    afterJa:'私[わたし]は先生[せんせい]==ではありません==。',
    afterSub:'I am not a teacher.',
   },
   breakdownTitle:'Sentence breakdown · swap only the ending',
   tokens:[
    {ja:'私[わたし]は',role:'Topic',literal:'as for me'},
    {ja:'先生[せんせい]',role:'Noun being negated',literal:'teacher'},
    {ja:'==ではありません==',role:'Polite negative',literal:'am not',focus:true},
   ],
  },
  formation:{
   heading:'Replace です with ではありません.',
   lead:'The noun itself stays unchanged. Notice that **は** inside で**は**ありません is pronounced **wa**, not ha.',
   chainTitle:'Affirmative to negative shift',
   chainKind:'transform',
   steps:[
    {form:'N + です',label:'Polite affirmative'},
    {form:'N + ==ではありません==',label:'Polite negative (formal)',focus:true},
    {form:'N + ==じゃありません==',label:'Polite negative (spoken)'},
   ],
   tables:[
    {
     heading:'Three polite registers for “is not N”',
     headers:['Register','Form','Example','Best used in'],
     rows:[
      {cells:['Formal polite','N + ==ではありません==','学生[がくせい]==ではありません==。','Writing, speeches, formal settings'],jaCols:[1,2]},
      {cells:['Spoken polite','N + ==じゃありません==','学生[がくせい]==じゃありません==。','Everyday polite conversation'],jaCols:[1,2],badge:{text:'Spoken',tone:'mint'}},
      {cells:['Soft polite','N + ==じゃないです==','学生[がくせい]==じゃないです==。','Friendly polite chat'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ミラさんは医者[いしゃ]ですか。',translation:'Are you a doctor, Mira?'},
    {speaker:'B',ja:'いいえ、医者[いしゃ]==ではありません==。会社員[かいしゃいん]です。',translation:'No, I am not a doctor. I am an office worker.'},
   ],
  },
  examples:{
   heading:'Used to gently correct a misunderstanding.',
   lead:'In natural conversation, speakers usually follow **ではありません** with the true detail so the reply sounds warm and helpful.',
   sentence:{
    label:'Sentence · Clarifying ownership',
    ja:'それは私[わたし]の傘[かさ]==ではありません==。',
    translation:'That is not my umbrella.',
    note:'Very handy when two items look similar at school or work.',
   },
   dialogue:{
    label:'Dialogue · Clarifying status',
    turns:[
     {speaker:'A',ja:'リンさんは大学生[だいがくせい]ですか。',translation:'Are you a university student, Lin?'},
     {speaker:'B',ja:'いいえ、大学生[だいがくせい]==じゃありません==。高校生[こうこうせい]です。',translation:'No, I am not a university student. I am a high school student.'},
    ],
    note:'In spoken exchanges, じゃありません sounds smoother and less stiff than ではありません.',
   },
   reading:{
    label:'Short reading · Introducing a friend',
    ja:'こちらはケンさんです。ケンさんは日本[にほん]人[じん]==ではありません==。カナダ人[じん]です。でも、日本[にほん]語[ご]がとても上手[じょうず]です。',
    translation:'This is Ken. Ken is not Japanese. He is Canadian. However, his Japanese is very good.',
    note:'In written profiles and formal introductions, ではありません is the cleanest choice.',
   },
   comparison:{
    heading:'ではありません vs じゃありません',
    leftLabel:'ではありません',
    rightLabel:'じゃありません',
    rows:[
     {aspect:'Style',left:'**More formal**, standard in writing & exams',right:'**More natural** in spoken polite Japanese'},
     {aspect:'Meaning',left:'Identical (“is not”)',right:'Identical (“is not”)'},
     {aspect:'Example',left:'雨[あめ]==ではありません==。',right:'雨[あめ]==じゃありません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Spelled は, read wa',
     wrong:'学生[がくせい]でわありません。',
     right:'学生[がくせい]==ではありません==。',
     reason:'Even though it is pronounced “dewa arimasen”, it is always spelled with **は**, never わ.',
    },
    {
     kind:'error',
     badge:'Never ですません',
     wrong:'学生[がくせい]ですません。',
     right:'学生[がくせい]==ではありません==。',
     reason:'You cannot attach ません to です—replace です completely with ではありません.',
    },
   ],
  },
  writing:{
   heading:'Try correcting a statement politely.',
   prompt:'Write 2 short sentences: state one thing you (or an object nearby) are **not**, then state what is true instead.',
   aids:[
    {ja:'いいえ',meaning:'no'},
    {ja:'先生[せんせい]',meaning:'teacher'},
    {ja:'日本[にほん]人[じん]',meaning:'Japanese person'},
    {ja:'ではありません',meaning:'am/is not (polite)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses ではありません (or じゃありません) with the correct は spelling.',
    'Does not leave です in front of ではありません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Formal',value:'N + ==ではありません==',isJa:true},
    {key:'Spoken polite',value:'N + ==じゃありません==',isJa:true},
    {key:'Spelling',value:'Write は, pronounce “wa”'},
    {key:'Reply frame',value:'いいえ、… ==ではありません==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never spell it **でわありません**, and never leave です attached (**学生[がくせい]ではありません**).',
   reminder:{ja:'私[わたし]は先生[せんせい]==ではありません==。',translation:'I am not a teacher.'},
   relatedTitle:'Related forms',
   related:[
    {ja:'N です',meaning:'polite affirmative'},
    {ja:'N ではありませんでした',meaning:'polite past negative'},
    {ja:'V ません',meaning:'polite verb negative'},
   ],
  },
  practiceLead:'Check whether the sentence negates a noun (ではありません / じゃありません) and watch the は spelling.',
 },

 G003:{
  id:'G003',
  strandLabel:'Particles · Sentence Topic',
  meaning:{
   heading:'Spotlight who or what you are talking about.',
   lead:'The particle **は** (pronounced **wa**) frames the topic of your sentence—like saying **“As for X, …”**. Once は sets the stage, the rest of the sentence describes it.',
   beforeAfter:{
    beforeLabel:'Topic is unclear',
    beforeText:'エンジニアです。',
    beforeIsJapanese:true,
    beforeSub:'Is an engineer. (Who are we talking about?)',
    afterLabel:'Mark the topic with は',
    afterJa:'ミラーさん==は==エンジニアです。',
    afterSub:'As for Mr. Miller, he is an engineer.',
   },
   breakdownTitle:'Sentence breakdown · topic first, comment second',
   tokens:[
    {ja:'ミラーさん',role:'What we are discussing',literal:'Mr. Miller'},
    {ja:'==は==',role:'Topic marker',literal:'as for …',focus:true},
    {ja:'エンジニアです',role:'Comment on the topic',literal:'is an engineer'},
   ],
  },
  formation:{
   heading:'Place は directly after the topic.',
   lead:'Although written with the kana **は**, as a particle it is **always pronounced “wa”**. People, objects, days, and places can all serve as the topic.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Topic'},
    {form:'==は==',label:'Topic particle (wa)',focus:true},
    {form:'N₂ + です',label:'Comment / predicate'},
   ],
   workedParts:['今日[きょう]','==は==','月曜日[げつようび]です。'],
   workedTranslation:'Today is Monday.',
   tables:[
    {
     heading:'Different kinds of topics with は',
     headers:['Topic type','Sentence','Meaning'],
     rows:[
      {cells:['Person','私[わたし]==は==学生[がくせい]です。','I am a student.'],jaCols:[1]},
      {cells:['Object','これ==は==辞書[じしょ]です。','This is a dictionary.'],jaCols:[1]},
      {cells:['Time','明日[あした]==は==休[やす]みです。','Tomorrow is a day off.'],jaCols:[1]},
      {cells:['Place','トイレ==は==あそこです。','The restroom is over there.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'佐藤[さとう]さん==は==会社員[かいしゃいん]ですか。',translation:'Is Sato an office worker?'},
    {speaker:'B',ja:'はい、会社員[かいしゃいん]です。',translation:'Yes, he/she is.'},
   ],
  },
  examples:{
   heading:'は keeps the conversation anchored.',
   lead:'Once a topic is introduced with **は**, you do not need to repeat it in every follow-up sentence until the topic changes.',
   sentence:{
    label:'Sentence · Commenting on an object',
    ja:'このスマホ==は==とても軽[かる]いです。',
    translation:'This smartphone is very light.',
    note:'“This smartphone” is set up as the topic, followed by a description of it.',
   },
   dialogue:{
    label:'Dialogue · Asking about a schedule',
    turns:[
     {speaker:'A',ja:'テスト==は==いつですか。',translation:'When is the test?'},
     {speaker:'B',ja:'テスト==は==金曜日[きんようび]です。',translation:'The test is on Friday.'},
    ],
    note:'Putting は after テスト immediately clarifies what the question is about.',
   },
   reading:{
    label:'Short reading · Two classmates',
    ja:'ワンさん==は==中国[ちゅうごく]人[じん]です。キムさん==は==韓国[かんこく]人[じん]です。二人[ふたり]とも日本語[にほんご]学校[がっこう]の学生[がくせい]です。',
    translation:'Wang is Chinese. Kim is Korean. Both are students at a Japanese language school.',
    note:'Using は on two different people naturally highlights the contrast between them.',
   },
   comparison:{
    heading:'は (topic) vs も (also)',
    leftLabel:'N + は',
    rightLabel:'N + も',
    rows:[
     {aspect:'Role',left:'Introduces a **topic** or **contrast**',right:'Adds someone/something with the **same** predicate'},
     {aspect:'Example',left:'私[わたし]==は==学生[がくせい]です。',right:'アリさん==も==学生[がくせい]です。',ja:true},
     {aspect:'Meaning',left:'I am a student.',right:'Ari is also a student.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Write は, not わ',
     wrong:'私[わたし]わ学生[がくせい]です。',
     right:'私[わたし]==は==学生[がくせい]です。',
     reason:'The topic particle is always written **は**, even though it sounds like “wa”.',
    },
    {
     kind:'boundary',
     badge:'Not after question words',
     wrong:'誰[だれ]は先生[せんせい]ですか。',
     right:'誰[だれ]==が==先生[せんせい]ですか。',
     reason:'Question words like 誰[だれ] or 何[なに] cannot take は—use が instead.',
    },
   ],
  },
  writing:{
   heading:'Try setting two different topics.',
   prompt:'Write 2 short sentences using は—for example, one about yourself and one about today or an item on your desk.',
   aids:[
    {ja:'私[わたし]は',meaning:'as for me'},
    {ja:'今日[きょう]は',meaning:'today'},
    {ja:'この本[ほん]は',meaning:'this book'},
    {ja:'休[やす]み',meaning:'day off'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses the particle は (not わ) directly after each topic.',
    'Ends cleanly with です or another polite predicate.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Role',value:'Marks the topic (“as for …”)'},
    {key:'Spelling',value:'Write ==は==, read “wa”',isJa:true},
    {key:'Core frame',value:'N₁ ==は== N₂ です',isJa:true},
    {key:'Omission',value:'Drop the topic once it is clear'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never write **わ** for the topic particle, and never attach **は** after a question word (**誰[だれ]が**, not 誰[だれ]は).',
   reminder:{ja:'私[わたし]==は==学生[がくせい]です。',translation:'I am a student.'},
   relatedTitle:'Related particles',
   related:[
    {ja:'N も',meaning:'also (replaces は)'},
    {ja:'N が',meaning:'subject / question words'},
    {ja:'N の',meaning:'noun linker'},
   ],
  },
  practiceLead:'Spot what the sentence is about and place は right behind that topic.',
 },

 G004:{
  id:'G004',
  strandLabel:'Sentence Patterns · Questions',
  meaning:{
   heading:'Turn any polite statement into a question with one kana.',
   lead:'Japanese does not scramble word order for questions. Just add **か** to the end of a polite sentence and let your voice rise slightly.',
   beforeAfter:{
    beforeLabel:'Polite statement',
    beforeText:'田中[たなか]さんは先生[せんせい]です。',
    beforeIsJapanese:true,
    beforeSub:'Mr. Tanaka is a teacher.',
    afterLabel:'Add か at the end',
    afterJa:'田中[たなか]さんは先生[せんせい]です==か==。',
    afterSub:'Is Mr. Tanaka a teacher?',
   },
   breakdownTitle:'Sentence breakdown · word order stays identical',
   tokens:[
    {ja:'田中[たなか]さんは',role:'Topic',literal:'Mr. Tanaka'},
    {ja:'先生[せんせい]です',role:'Polite statement',literal:'is a teacher'},
    {ja:'==か==',role:'Question marker',literal:'?',focus:true},
   ],
  },
  formation:{
   heading:'Attach か right after です or ～ます.',
   lead:'Because **か** already works as a spoken question mark, standard Japanese writing still closes the sentence with a period **。** rather than a question mark.',
   chainTitle:'Statement to question',
   chainKind:'transform',
   steps:[
    {form:'Polite sentence (です / ます)',label:'Statement'},
    {form:'Polite sentence + ==か==。',label:'Polite question',focus:true},
   ],
   tables:[
    {
     heading:'Two question types using か',
     headers:['Type','Question example','How to answer'],
     rows:[
      {cells:['Yes / No','学生[がくせい]です==か==。','はい、学生[がくせい]です。 / いいえ、学生[がくせい]ではありません。'],jaCols:[1,2]},
      {cells:['Information','お仕事[しごと]は何[なん]です==か==。','エンジニアです。（no はい / いいえ）'],jaCols:[1,2],badge:{text:'Info',tone:'sand'}},
      {cells:['Polite verb','コーヒーを飲[の]みます==か==。','はい、飲[の]みます。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お国[くに]はどちらです==か==。',translation:'Where are you from?'},
    {speaker:'B',ja:'インドネシアです。',translation:'Indonesia.'},
   ],
  },
  examples:{
   heading:'Used for both yes/no checks and info questions.',
   lead:'Even when a sentence already contains a question word like 何[なに], 誰[だれ], or どこ, polite Japanese still ends with **か**.',
   sentence:{
    label:'Sentence · Yes/No check',
    ja:'あの方[かた]は山田[やまだ]さんです==か==。',
    translation:'Is that person over there Mr./Ms. Yamada?',
    note:'Exact same word order as a statement—only か is added at the end.',
   },
   dialogue:{
    label:'Dialogue · Asking age politely',
    turns:[
     {speaker:'A',ja:'マリアさんは何歳[なんさい]です==か==。',translation:'How old are you, Maria?'},
     {speaker:'B',ja:'22歳[にじゅうにさい]です。',translation:'I am 22.'},
    ],
    note:'Never start your answer to a question word (何歳[なんさい]) with はい or いいえ.',
   },
   reading:{
    label:'Short reading · At the reception desk',
    ja:'すみません、ここは何階[なんがい]です==か==。会議室[かいぎしつ]は3階[さんがい]です==か==。はい、そうです。エレベーターはあちらです。',
    translation:'Excuse me, what floor is this? Is the meeting room on the 3rd floor? Yes, that is right. The elevator is over that way.',
    note:'はい、そうです (“Yes, that is right”) is a natural shortcut for confirming yes/no questions.',
   },
   comparison:{
    heading:'Yes/No questions vs Question-word questions',
    leftLabel:'Yes / No (no question word)',
    rightLabel:'Info (何[なに] / 誰[だれ] / どこ)',
    rows:[
     {aspect:'Example',left:'日本[にほん]人[じん]です==か==。',right:'どこの国[くに]です==か==。',ja:true},
     {aspect:'Answer',left:'Start with **はい** or **いいえ**',right:'**Give the info directly** (no はい/いいえ)'},
     {aspect:'Ending',left:'Still ends with **か**',right:'Still ends with **か**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping か',
     wrong:'それは何[なん]です。',
     right:'それは何[なん]です==か==。',
     reason:'Even with 何[なん] in the sentence, a polite question still needs **か** at the end.',
    },
    {
     kind:'boundary',
     badge:'Never put か at the start',
     wrong:'か、学生[がくせい]ですか。',
     right:'学生[がくせい]です==か==。',
     reason:'か always belongs at the very end of the predicate, never at the start.',
    },
   ],
  },
  writing:{
   heading:'Try asking two polite questions.',
   prompt:'Write 1 yes/no question and 1 question-word question (using 何[なん], 誰[だれ], or どこ) ending with か.',
   aids:[
    {ja:'〜ですか',meaning:'is it …?'},
    {ja:'何[なん]',meaning:'what'},
    {ja:'誰[だれ]',meaning:'who'},
    {ja:'どこ',meaning:'where'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Both questions end cleanly with ですか (or ～ますか).',
    'Word order stays natural with か at the very end.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Question form',value:'Polite sentence + ==か==。',isJa:true},
    {key:'Punctuation',value:'Standard period 。 (no ? needed)'},
    {key:'Intonation',value:'Rising pitch on か'},
    {key:'Quick confirm',value:'はい、そうです。',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Do not answer question-word questions (**何[なん], 誰[だれ], どこ**) with はい or いいえ—state the answer directly.',
   reminder:{ja:'田中[たなか]さんは先生[せんせい]です==か==。',translation:'Is Mr. Tanaka a teacher?'},
   relatedTitle:'Core question words',
   related:[
    {ja:'何[なん]・何[なに]',meaning:'what'},
    {ja:'誰[だれ]',meaning:'who'},
    {ja:'いつ・どこ',meaning:'when / where'},
   ],
  },
  practiceLead:'Check that か sits at the very end of the polite predicate and match your answer style to the question type.',
 },

 G005:{
  id:'G005',
  strandLabel:'Particles · Noun Linker',
  meaning:{
   heading:'Link two nouns to show ownership, category, or origin.',
   lead:'The particle **の** glues two nouns into one neat phrase. The key rule: **the main noun always goes last**, while the noun before の narrows down which one you mean.',
   beforeAfter:{
    beforeLabel:'A bare noun',
    beforeText:'本[ほん]です。',
    beforeIsJapanese:true,
    beforeSub:'It is a book. (What kind? Whose?)',
    afterLabel:'Add a modifier with N₁ の N₂',
    afterJa:'日本語[にほんご]==の==本[ほん]です。',
    afterSub:'It is a Japanese-language book. (Specific and clear)',
   },
   breakdownTitle:'Phrase breakdown · modifier first, main noun last',
   tokens:[
    {ja:'日本語[にほんご]',role:'Modifier (front)',literal:'Japanese language'},
    {ja:'==の==',role:'Noun linker',literal:'of / ’s',focus:true},
    {ja:'本[ほん]',role:'Main noun (back)',literal:'book'},
   ],
  },
  formation:{
   heading:'Put the modifier before の and the main noun after it.',
   lead:'Think of **N₁ の N₂** as “N₁’s N₂” or “N₂ of N₁”. When the main object is already known from context, you can drop N₂ (e.g., 私[わたし]の = mine).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Owner / type / origin'},
    {form:'==の==',label:'Linker',focus:true},
    {form:'N₂',label:'Main noun'},
   ],
   workedParts:['私[わたし]','==の==','かばんです。'],
   workedTranslation:'It is my bag.',
   tables:[
    {
     heading:'Four everyday uses of N₁ の N₂',
     headers:['Relationship','Example','Meaning'],
     rows:[
      {cells:['Possession','私[わたし]==の==傘[かさ]','my umbrella'],jaCols:[1]},
      {cells:['Topic / content','日本語[にほんご]==の==本[ほん]','Japanese book'],jaCols:[1]},
      {cells:['Affiliation','さくら大学[だいがく]==の==学生[がくせい]','student at Sakura University'],jaCols:[1]},
      {cells:['Origin / make','日本[にほん]==の==車[くるま]','Japanese-made car'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'それは誰[だれ]==の==ノートですか。',translation:'Whose notebook is that?'},
    {speaker:'B',ja:'私[わたし]==の==です。',translation:'It is mine.'},
   ],
  },
  examples:{
   heading:'One particle の can chain layered details.',
   lead:'You can even link two **の** phrases in a row when narrowing down step by step—always moving from broader context to the main noun at the end.',
   sentence:{
    label:'Sentence · Workplace affiliation',
    ja:'ミラーさんはIMC==の==社員[しゃいん]です。',
    translation:'Mr. Miller is an employee of IMC.',
    note:'The company name (IMC) comes first before の, and the role (社員[しゃいん]) comes last.',
   },
   dialogue:{
    label:'Dialogue · Asking who owns an item',
    turns:[
     {speaker:'A',ja:'この鍵[かぎ]は誰[だれ]==の==ですか。',translation:'Whose key is this?'},
     {speaker:'B',ja:'あ、佐藤[さとう]さん==の==鍵[かぎ]です。',translation:'Oh, that is Sato’s key.'},
    ],
    note:'Notice 誰[だれ]の (“whose?”): once 鍵[かぎ] is already mentioned, you do not need to repeat it.',
   },
   reading:{
    label:'Short reading · A photo on the desk',
    ja:'これは私[わたし]==の==家族[かぞく]==の==写真[しゃしん]です。左[ひだり]の人[ひと]は私[わたし]==の==兄[あに]です。東京[とうきょう]==の==会社[かいしゃ]で働[はたら]いています。',
    translation:'This is a photo of my family. The person on the left is my older brother. He works at a company in Tokyo.',
    note:'In 私[わたし]の家族[かぞく]の写真[しゃしん], the core thing you are pointing at is always the final noun (写真[しゃしん]).',
   },
   comparison:{
    heading:'Main noun position · “of” vs の',
    leftLabel:'English “A of B”',
    rightLabel:'Japanese “B の A”',
    rows:[
     {aspect:'Possession',left:'my **book**',right:'私[わたし]==の==**本[ほん]**',ja:false},
     {aspect:'Role',left:'**teacher** of Japanese',right:'日本語[にほんご]==の==**先生[せんせい]**',ja:false},
     {aspect:'Rule of thumb',left:'Can put main noun first',right:'**Main noun always comes last**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reversed order',
     wrong:'本[ほん]の私[わたし]です。',
     right:'私[わたし]==の==本[ほん]です。',
     reason:'本[ほん]の私[わたし] would mean “the book’s me”. Always put the main item (本[ほん]) after の.',
    },
    {
     kind:'boundary',
     badge:'No の after この',
     wrong:'このの本[ほん]は高[たか]いです。',
     right:'この本[ほん]は高[たか]いです。',
     reason:'この・その・あの already attach directly to a noun—never insert an extra の.',
    },
   ],
  },
  writing:{
   heading:'Try linking two nouns with の.',
   prompt:'Write 2 short sentences using の—one showing ownership and one showing category or affiliation (like a book, school, or company).',
   aids:[
    {ja:'私[わたし]の',meaning:'my'},
    {ja:'友達[ともだち]の',meaning:'friend’s'},
    {ja:'日本語[にほんご]の本[ほん]',meaning:'Japanese book'},
    {ja:'大学[だいがく]の学生[がくせい]',meaning:'university student'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The main noun is always placed after の.',
    'No extra の is added after この・その・あの.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core order',value:'Modifier + ==の== + Main noun',isJa:true},
    {key:'Ownership',value:'私[わたし]==の==本[ほん]',isJa:true},
    {key:'Shortcut',value:'私[わたし]==の==です (mine)',isJa:true},
    {key:'Mental check',value:'Main noun is always last'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Double-check noun order: **the thing you are actually naming sits after の** (**日本語[にほんご]の先生[せんせい]** = Japanese teacher).',
   reminder:{ja:'これは私[わたし]==の==本[ほん]です。',translation:'This is my book.'},
   relatedTitle:'Other noun linkers',
   related:[
    {ja:'N₁ と N₂',meaning:'and (complete list)'},
    {ja:'この + N',meaning:'no extra の'},
    {ja:'誰[だれ]の',meaning:'whose'},
   ],
  },
  practiceLead:'Always check which noun is the core item and place it right after の.',
 },

 G006:{
  id:'G006',
  strandLabel:'Particles · Inclusion',
  meaning:{
   heading:'Add another person or item that shares the same statement.',
   lead:'The particle **も** means **“also / too”**. Whenever a second sentence shares the exact same predicate as the first, simply swap **は** out for **も**.',
   beforeAfter:{
    beforeLabel:'First sentence (with は)',
    beforeText:'私[わたし]は学生[がくせい]です。',
    beforeIsJapanese:true,
    beforeSub:'I am a student.',
    afterLabel:'Add another person (は becomes も)',
    afterJa:'アリさん==も==学生[がくせい]です。',
    afterSub:'Ari is also a student.',
   },
   breakdownTitle:'Sentence breakdown · も completely replaces は',
   tokens:[
    {ja:'アリさん',role:'Added person',literal:'Ari'},
    {ja:'==も==',role:'“Also” particle',literal:'also / too',focus:true},
    {ja:'学生[がくせい]です',role:'Shared predicate',literal:'is a student'},
   ],
  },
  formation:{
   heading:'Replace は (or が / を) directly with も.',
   lead:'Golden rule: **も never sits next to は**. When you use も, the は disappears completely.',
   chainTitle:'Topic to inclusion shift',
   chainKind:'transform',
   steps:[
    {form:'N₁ は + predicate',label:'First statement'},
    {form:'N₂ ==も== + predicate',label:'Swap は for も',focus:true},
   ],
   tables:[
    {
     heading:'How も works in affirmative and negative pairs',
     headers:['Situation','First sentence','Second sentence with も'],
     rows:[
      {cells:['Same role','私[わたし]は学生[がくせい]です。','田中[たなか]さん==も==学生[がくせい]です。'],jaCols:[1,2]},
      {cells:['Same owner','これは私[わたし]のです。','それ==も==私[わたし]のです。'],jaCols:[1,2]},
      {cells:['Both negative','私[わたし]は先生[せんせい]ではありません。','リンさん==も==先生[せんせい]ではありません。'],jaCols:[1,2],badge:{text:'Negative',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'私[わたし]はインドネシア人[じん]です。',translation:'I am Indonesian.'},
    {speaker:'B',ja:'あ、私[わたし]==も==インドネシア人[じん]です。',translation:'Oh, I am Indonesian too!'},
   ],
  },
  examples:{
   heading:'Makes conversation feel connected and responsive.',
   lead:'Using **も** shows you heard what the other person said and are connecting a shared trait or preference.',
   sentence:{
    label:'Sentence · Shared occupation',
    ja:'ミラーさんは会社員[かいしゃいん]です。グプタさん==も==会社員[かいしゃいん]です。',
    translation:'Mr. Miller is an office worker. Mr. Gupta is also an office worker.',
    note:'Because the predicate (会社員[かいしゃいん]です) matches, the second subject takes も.',
   },
   dialogue:{
    label:'Dialogue · Finding common ground',
    turns:[
     {speaker:'A',ja:'私[わたし]はコーヒーが好[す]きです。',translation:'I like coffee.'},
     {speaker:'B',ja:'私[わたし]==も==好[す]きです。紅茶[こうちゃ]==も==好[す]きです。',translation:'I like it too. I also like black tea.'},
    ],
    note:'Notice how も replaces both は (私[わたし]も) and が (紅茶[こうちゃ]も).',
   },
   reading:{
    label:'Short reading · At the table',
    ja:'このリンゴはおいしいです。あのミカン==も==おいしいです。でも、バナナは好[す]きではありません。',
    translation:'This apple is delicious. That tangerine over there is delicious too. However, I do not like bananas.',
    note:'Use も while the description stays the same, then switch back to は when the statement contrasts.',
   },
   comparison:{
    heading:'は vs も across two sentences',
    leftLabel:'N + は',
    rightLabel:'N + も',
    rows:[
     {aspect:'Predicate',left:'New topic or **different predicate**',right:'**Same predicate** as before'},
     {aspect:'Example',left:'私[わたし]==は==学生[がくせい]です。',right:'弟[おとうと]==も==学生[がくせい]です。',ja:true},
     {aspect:'Can combine?',left:'Never write はも',right:'**も replaces は completely**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never double はも',
     wrong:'アリさんはも学生[がくせい]です。',
     right:'アリさん==も==学生[がくせい]です。',
     reason:'も takes over the slot of は—never write はも or もは.',
    },
    {
     kind:'boundary',
     badge:'Predicates must match',
     wrong:'私[わたし]は学生[がくせい]。姉[あね]も先生[せんせい]。',
     right:'私[わたし]は学生[がくせい]。姉[あね]==は==先生[せんせい]。',
     reason:'When the predicates differ (student vs teacher), use contrastive は instead of も.',
    },
   ],
  },
  writing:{
   heading:'Try linking two matching sentences.',
   prompt:'Write 2 sentences about two people or items that share the same trait—using は in the first sentence and も in the second.',
   aids:[
    {ja:'私[わたし]は',meaning:'I'},
    {ja:'友達[ともだち]も',meaning:'my friend also'},
    {ja:'学生[がくせい]',meaning:'student'},
    {ja:'おいしい',meaning:'delicious'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The second sentence replaces は completely with も (no はも).',
    'Both sentences share the same predicate.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Meaning',value:'“also / too” (matching predicate)'},
    {key:'Replacement',value:'は / が / を → ==も==',isJa:true},
    {key:'Negative',value:'N ==も== 〜ではありません (not … either)',isJa:true},
    {key:'Rule',value:'Never combine はも or もは'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**も replaces は**, rather than sitting beside it. Make sure both sentences actually share the same predicate.',
   reminder:{ja:'アリさん==も==学生[がくせい]です。',translation:'Ari is also a student.'},
   relatedTitle:'Related particles',
   related:[
    {ja:'N は',meaning:'topic / contrast'},
    {ja:'N₁ も N₂ も',meaning:'both N₁ and N₂'},
    {ja:'N₁ と N₂',meaning:'N₁ and N₂'},
   ],
  },
  practiceLead:'Check that the second sentence shares the same predicate and replaces は cleanly with も.',
 },
};
