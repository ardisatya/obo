export default {
 G056:{
  id:'G056',
  strandLabel:'Time, Aspect & Change · Throughout a Period (間)',
  meaning:{
   heading:'State that an activity or condition continues throughout a time span.',
   lead:'Picture staffing the reception desk from the moment an exhibition opens until it closes! To express that **Clause 2 continues across the whole span of Clause 1**, use ==〜間[あいだ]== (without に)! Emphasizers like **ずっと** (“the whole time”) pair with it naturally.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Reference time span',
    leftJa:'展示会[てんじかい]の',
    leftSub:'The exhibition period',
    bridgeJa:'==間[あいだ]==',
    bridgeLabel:'“throughout”',
    rightLabel:'Clause 2 · Continues for the full span',
    rightJa:'ずっと受付[うけつけ]にいました。',
    rightSub:'I stayed at the reception desk the whole time.',
   },
   breakdownTitle:'Sentence breakdown · reference span + 間 (no に) + continuous state',
   tokens:[
    {ja:'会場[かいじょう]が開[あ]いている',role:'Reference span (V-ている)',literal:'while the venue is open'},
    {ja:'==間[あいだ]==、',role:'Across the full span',literal:'throughout',focus:true},
    {ja:'ずっと受付[うけつけ]にいました',role:'Continuous state',literal:'was at reception the whole time'},
   ],
   contextSignals:['V-ている間[あいだ]','Nの間[あいだ] (throughout N)','ずっと〜ている / いた','休[やす]みの間[あいだ]'],
  },
  formation:{
   heading:'Attach 間[あいだ] to ている, adjectives, or a noun with の.',
   lead:'Watch the front form: **action verbs take **==V-ている== (`開[あ]いている間[あいだ]`, `寝[ね]ている間[あいだ]`), stative verbs take **dictionary form** (`いる間[あいだ]`), い-adjectives attach directly (`寒[さむ]い間[あいだ]`), な-adjectives take **な** (`暇[ひま]な間[あいだ]`), and nouns require ==の== (`夏休[なつやす]みの間[あいだ]`).',
   chainTitle:'(V-ている / いる / Nの) + 間 + Continuous action',
   chainKind:'formula',
   steps:[
    {form:'V-ている / V-ない / いる',label:'開[あ]いている · 留守[るす]にしている'},
    {form:'Noun + ==の==',label:'展示会[てんじかい]の · 休[やす]みの'},
    {form:'==＋ 間[あいだ]==（は）',label:'Throughout the entire span',focus:true},
   ],
   tables:[
    {
     heading:'Connecting 〜間[あいだ] & its signature feel',
     headers:['Front element','Example sentence','Meaning'],
     rows:[
      {
       cells:['V-ている + ==間[あいだ]==','赤[あか]ちゃんが==寝[ね]ている間[あいだ]==、ずっと本[ほん]を読[よ]んでいました。','The whole time the baby was sleeping, I kept reading.'],
       jaCols:[1],
       badge:{text:'Continuous',tone:'mint'},
      },
      {
       cells:['Stative verb + ==間[あいだ]==','日本[にほん]に==いる間[あいだ]==、毎日[まいにち]日記[にっき]を書[か]いていました。','Throughout my stay in Japan, I wrote in my journal every day.'],
       jaCols:[1],
      },
      {
       cells:['Noun + ==の間[あいだ]==','==展示会[てんじかい]の間[あいだ]==、ずっと受付[うけつけ]にいました。','Throughout the exhibition, I stayed at the reception desk.'],
       jaCols:[1],
       badge:{text:'Needs の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Golden rule for 間[あいだ] vs 間[あいだ]に:** **〜間[あいだ]** (no に) = Clause 2 lasts **across the whole span** (pairs with `ずっと`, `〜ている`). If Clause 2 is a **single event inside that span**, you must add **に** to make **〜間[あいだ]に** (G057)!',
   qa:[
    {speaker:'A',ja:'夏休[なつやす]みはどのように過[す]ごしましたか。',translation:'How did you spend summer vacation?'},
    {speaker:'B',ja:'==休[やす]みの間[あいだ]==、ずっと実家[じっか]でゆっくり休[やす]んでいました。',translation:'Throughout the break, I relaxed at my parents’ home the whole time.'},
   ],
  },
  examples:{
   heading:'Key to separating continuous full-span activities from single events inside a timeframe.',
   lead:'Look at the main verbs in every example below: all express **ongoing states or continuous activities** (`いました`, `待[ま]っていました`, `練習[れんしゅう]していました`).',
   sentence:{
    label:'Sentence · Staffing an exhibition booth',
    ja:'会場[かいじょう]が開[あ]いている==間[あいだ]==、ずっと受付[うけつけ]にいました。',
    translation:'Throughout the hours the venue was open, I remained at the reception desk.',
    note:'開[あ]いている (ongoing open state) + 間[あいだ] + ずっと〜いました (continuous full span).',
   },
   dialogue:{
    label:'Dialogue · Checking in at home',
    turns:[
     {speaker:'A',ja:'お母[かあ]さんが買[か]い物[もの]に行[い]っている==間[あいだ]==、何[なに]をしてたの？',translation:'What were you doing the whole time Mom was out shopping?'},
     {speaker:'B',ja:'妹[いもうと]とリビングでずっと宿題[しゅくだい]をしていたよ。',translation:'I was doing homework with my little sister in the living room the whole time.'},
    ],
    note:'行[い]っている間[あいだ] = across the whole span Mom was away shopping.',
   },
   reading:{
    label:'Short reading · Routine during exam week',
    ja:'先週[せんしゅう]は期末試験[きまつしけん]がありました。==試験[しけん]の間[あいだ]==、私[わたし]は毎日[まいにち]図書館[としょかん]に通[かよ]っていました。図書館[としょかん]が開[あ]いている==間[あいだ]==はずっと勉強[べんきょう]して、帰[かえ]ってすぐ寝[ね]る生活[せいかつ]でした。',
    translation:'Last week was final exams. Throughout the exam period, I went to the library every day. The entire time the library was open I studied nonstop, then went home and straight to bed.',
    note:'試験[しけん]の間[あいだ] (N＋の) and 開[あ]いている間[あいだ] (V-ている) both highlight full spans.',
   },
   comparison:{
    heading:'Comparison · 〜間[あいだ] (full span) vs 〜間[あいだ]に (point within span)',
    columns:[
     {label:'〜間[あいだ] (no に)',tone:'mint'},
     {label:'〜間[あいだ]に (with に)',tone:'sky'},
    ],
    rows:[
     {aspect:'Clause 2 duration',cells:['**Entire span** (A ═════ / B ═════)','**Happens / finishes at one point** inside span A']},
     {aspect:'Main verb type',cells:['Continuous state / activity (`ずっと〜ている`)','Completed / brief event (`電話[でんわ]が来[き]た`, `買[か]った`)']},
     {aspect:'Example',ja:true,cells:['母[はは]が寝[ね]ている==間[あいだ]==、テレビを見[み]ていた。','母[はは]が寝[ね]ている==間[あいだ]に==、手紙[てがみ]を書[か]いた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns require の before 間',
     wrong:'夏休[なつやす]み間[あいだ]、ずっとアルバイトをしていました。',
     right:'==夏休[なつやす]みの間[あいだ]==、ずっとアルバイトをしていました。',
     reason:'間[あいだ] is a noun, so a preceding noun must connect with **の** (`夏休[なつやす]みの間[あいだ]`).',
    },
    {
     kind:'boundary',
     badge:'One-off events need 間に, not 間',
     wrong:'私[わたし]がシャワーを浴[あ]びている間[あいだ]、宅配便[たくはいびん]が来[き]ました。',
     right:'私[わたし]がシャワーを浴[あ]びている==間[あいだ]に==、宅配便[たくはいびん]が来[き]ました。',
     reason:'A parcel arriving is a momentary event inside your shower—use **間[あいだ]に**.',
    },
   ],
  },
  writing:{
   heading:'Describe something you kept doing throughout a vacation, class, or trip!',
   prompt:'Write 1–2 sentences using V-ている間[あいだ] or Nの間[あいだ] + a continuous activity.',
   starter:'（V-ている / Nの）==間[あいだ]==、ずっと（continuous activity）。',
   aids:[
    {ja:'休[やす]みの間[あいだ]',meaning:'throughout the break'},
    {ja:'日本[にほん]にいる間[あいだ]',meaning:'while staying in Japan'},
    {ja:'雨[あめ]が降[ふ]っている間[あいだ]',meaning:'the whole time it rained'},
    {ja:'ずっと',meaning:'nonstop / the whole time'},
    {ja:'待[ま]っていました',meaning:'was waiting'},
   ],
   placeholder:'Write your full-span 〜間[あいだ] sentence here…',
   rubric:[
    'Adds の after nouns and uses V-ている / stative verbs before 間[あいだ].',
    'Main clause describes an activity or state lasting throughout the entire span.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'V-ている / いる + ==間[あいだ]==',isJa:true},
    {key:'Noun',value:'N + ==の間[あいだ]==',isJa:true},
    {key:'Adj',value:'い + 間[あいだ] · な + ==な間[あいだ]==',isJa:true},
    {key:'Clause 2',value:'Continuous state / action (pairs with ずっと)'},
   ],
   exceptionTitle:'Check the main clause duration!',
   exceptionBody:'Lasts the **whole span** → **間[あいだ]**. Happens or finishes **within** the span → **間[あいだ]に**.',
   reminder:{ja:'電車[でんしゃ]に乗[の]っている==間[あいだ]==、ずっと音楽[おんがく]を聞[き]いています。',translation:'The whole time I’m on the train, I listen to music.'},
   relatedTitle:'Time-span family',
   related:[
    {ja:'〜間[あいだ]に',meaning:'while (event within span)'},
    {ja:'〜とき',meaning:'when / at the time'},
    {ja:'〜うちに',meaning:'while still (N3)'},
   ],
  },
  practiceLead:'Add の after nouns and use V-ている/いる for verbs, and ensure the main clause continues across the entire reference span.',
 },

 G057:{
  id:'G057',
  strandLabel:'Time, Aspect & Change · Within a Time Period (間に)',
  meaning:{
   heading:'Place a brief event or completed task inside an ongoing time span.',
   lead:'The essential twin of 〜間[あいだ]! Adding the time-point particle ==に== to make ==〜間[あいだ]に== pinpoints the scene: **while period A is underway, event B happens or gets finished before period A ends**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Ongoing time window',
    leftJa:'待[ま]っている',
    leftSub:'While waiting',
    bridgeJa:'==間[あいだ]に==',
    bridgeLabel:'“while / during”',
    rightLabel:'Clause 2 · Event / task completed inside it',
    rightJa:'電池[でんち]を交換[こうかん]しました。',
    rightSub:'I replaced the batteries.',
   },
   breakdownTitle:'Sentence breakdown · ongoing span + 間に + completed event',
   tokens:[
    {ja:'待[ま]っている',role:'Time window (V-ている)',literal:'while waiting'},
    {ja:'==間[あいだ]に==、',role:'Point within that window',literal:'during that time',focus:true},
    {ja:'電池[でんち]を交換[こうかん]しました',role:'Completed action inside',literal:'replaced the batteries'},
   ],
   contextSignals:['V-ている間[あいだ]に','Nの間[あいだ]に','留守[るす]の間[あいだ]に (while away)','忘[わす]れない間[あいだ]に'],
  },
  formation:{
   heading:'Use the ～間[あいだ] connection and add に after it.',
   lead:'Take **V-ている / いる / Nの** and finish with ==間[あいだ]に==! Keep the verb before **間[あいだ]に** in **plain form** (`待[ま]っている間[あいだ]に`) and place politeness (`交換[こうかん]しました`) only at the end of the main clause.',
   chainTitle:'(V-ている / いる / Nの) + 間に + Completed event',
   chainKind:'formula',
   steps:[
    {form:'V-ている / いる',label:'待[ま]っている · 家[いえ]にいる'},
    {form:'Noun + ==の==',label:'展示会[てんじかい]の · 昼休[ひるやす]みの'},
    {form:'==＋ 間[あいだ]に==',label:'Happens / finishes inside the span',focus:true},
   ],
   tables:[
    {
     heading:'Everyday uses of 〜間[あいだ]に',
     headers:['Front element','Example sentence','Meaning'],
     rows:[
      {
       cells:['V-ている + ==間[あいだ]に==','お湯[ゆ]をわかしている==間[あいだ]に==、カップを用意[ようい]しました。','While boiling water, I got the mugs ready.'],
       jaCols:[1],
       badge:{text:'Smart multitasking',tone:'mint'},
      },
      {
       cells:['Stative verb + ==間[あいだ]に==','日本[にほん]に==いる間[あいだ]に==、富士山[ふじさん]に登[のぼ]りたいです。','While I’m in Japan, I want to climb Mt. Fuji.'],
       jaCols:[1],
      },
      {
       cells:['Noun + ==の間[あいだ]に==','==留守[るす]の間[あいだ]に==、友達[ともだち]が荷物[にもつ]を届[とど]けてくれました。','While I was out, a friend dropped off a package.'],
       jaCols:[1],
       badge:{text:'N + の間に',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜間[あいだ]に** is also ideal for **seizing a window of opportunity before it closes** (`日本[にほん]にいる間[あいだ]に一度[いちど]京都[きょうと]へ行[い]きたい` = “While I’m in Japan, I want to visit Kyoto at least once”).',
   qa:[
    {speaker:'A',ja:'あれ、いつの間[ま]に部屋[へや]を片付[かたづ]けたんですか。',translation:'Wait, when did you clean up the room?'},
    {speaker:'B',ja:'あなたがシャワーを==浴[あ]びている間[あいだ]に==片付[かたづ]けておきましたよ。',translation:'I tidied it up while you were taking a shower.'},
   ],
  },
  examples:{
   heading:'Ideal for multitasking, unexpected interruptions, and goals to check off during a stay.',
   lead:'Contrast with G056: every main verb here (`交換[こうかん]しました`, `降[ふ]り出[だ]しました`, `買[か]いました`) happens or finishes **within** the time window.',
   sentence:{
    label:'Sentence · Putting wait time to good use',
    ja:'待[ま]っている==間[あいだ]に==、マイクの電池[でんち]を交換[こうかん]しました。',
    translation:'While waiting, I replaced the microphone batteries.',
    note:'待[ま]っている (waiting window) + 間[あいだ]に + 交換[こうかん]しました (completed task inside it).',
   },
   dialogue:{
    label:'Dialogue · Quick errand during lunch break',
    turns:[
     {speaker:'A',ja:'さっき電話[でんわ]をしましたが、席[せき]にいませんでしたね。',translation:'I called earlier, but you weren’t at your desk.'},
     {speaker:'B',ja:'すみません、==昼休[ひるやす]みの間[あいだ]に==銀行[ぎんこう]へ行[い]って来[き]ました。',translation:'Sorry, I ran to the bank during lunch break.'},
    ],
    note:'昼休[ひるやす]みの間[あいだ]に places the bank errand cleanly inside the lunch window.',
   },
   reading:{
    label:'Short reading · Sudden shower at a café',
    ja:'今日[きょう]の午後[ごご]、友達[ともだち]とカフェで話[はな]していました。私[わたし]たちがコーヒーを==飲[の]んでいる間[あいだ]に==、外[そと]は急[きゅう]に暗[くら]くなって雨[あめ]が降[ふ]り出[だ]しました。少[すこ]し==休[やす]んでいる間[あいだ]に==雨[あめ]がやんだので、濡[ぬ]れずに帰[かえ]れました。',
    translation:'This afternoon I was chatting with a friend at a café. While we were drinking coffee, it suddenly grew dark outside and started to rain. While we rested a little longer, the rain stopped, so we made it home dry.',
    note:'飲[の]んでいる間[あいだ]に (rain starts) and 休[やす]んでいる間[あいだ]に (rain stops) are both point events inside ongoing windows.',
   },
   comparison:{
    heading:'Comparison · 〜間[あいだ]に vs 〜間[あいだ] vs 〜とき',
    columns:[
     {label:'〜間[あいだ]に',tone:'mint'},
     {label:'〜間[あいだ]',tone:'sky'},
     {label:'〜とき',tone:'sand'},
    ],
    rows:[
     {aspect:'Timeline image',cells:['**Single event / finished task** inside a span','**Nonstop** throughout the full span','**General moment** (before / during / after)']},
     {aspect:'Example',ja:true,cells:['休[やす]みの==間[あいだ]に==本[ほん]を一冊[いっさつ]読[よ]んだ。','休[やす]みの==間[あいだ]==ずっと本[ほん]を読[よ]んでいた。','暇[ひま]な==とき==、本[ほん]を読[よ]む。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Don’t drop の after a noun!',
     wrong:'旅行[りょこう]間[あいだ]に、たくさん写真[しゃしん]を撮[と]りました。',
     right:'==旅行[りょこう]の間[あいだ]に==、たくさん写真[しゃしん]を撮[と]りました。',
     reason:'Nouns before 間[あいだ]に always require **の** (`旅行[りょこう]の間[あいだ]に`).',
    },
    {
     kind:'boundary',
     badge:'Drop に if Clause 2 continues nonstop with ずっと',
     wrong:'電車[でんしゃ]に乗[の]っている間[あいだ]に、ずっと寝[ね]ていました。',
     right:'電車[でんしゃ]に乗[の]っている==間[あいだ]==、ずっと寝[ね]ていました。',
     reason:'Sleeping **nonstop for the entire ride** (`ずっと`) takes **間[あいだ]** without に.',
    },
   ],
  },
  writing:{
   heading:'Write about something you got done or something that happened while doing another activity using 〜間[あいだ]に.',
   prompt:'Write 1–2 sentences using V-ている間[あいだ]に or Nの間[あいだ]に.',
   starter:'（V-ている / Nの）==間[あいだ]に==、（brief event / completed task）。',
   aids:[
    {ja:'待[ま]っている間[あいだ]に',meaning:'while waiting'},
    {ja:'昼休[ひるやす]みの間[あいだ]に',meaning:'during lunch break'},
    {ja:'日本[にほん]にいる間[あいだ]に',meaning:'while in Japan'},
    {ja:'留守[るす]の間[あいだ]に',meaning:'while away from home'},
    {ja:'〜してしまいました',meaning:'finished / ended up…'},
   ],
   placeholder:'Write your within-span 〜間[あいだ]に sentence here…',
   rubric:[
    'Uses の after nouns and plain V-ている / いる before 間[あいだ]に.',
    'Main clause describes an event or completed task occurring within that window.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'V-ている / いる + ==間[あいだ]に==',isJa:true},
    {key:'Noun',value:'N + ==の間[あいだ]に==',isJa:true},
    {key:'Clause 2',value:'Point event / completed task'},
    {key:'vs 間',value:'間[あいだ] = nonstop · ==間[あいだ]に== = inside window'},
   ],
   exceptionTitle:'Always plain form before 間に!',
   exceptionBody:'Never write `待[ま]っています間[あいだ]に`—keep **plain form** (`待[ま]っている間[あいだ]に`) and put politeness at the very end.',
   reminder:{ja:'子[こ]どもが==寝[ね]ている間[あいだ]に==、夕飯[ゆうはん]を作[つく]りました。',translation:'While the kids were sleeping, I made dinner.'},
   relatedTitle:'Time-span family',
   related:[
    {ja:'〜間[あいだ]',meaning:'throughout the full span'},
    {ja:'〜後[あと]で',meaning:'after finishing'},
    {ja:'〜前[まえ]に',meaning:'before'},
   ],
  },
  practiceLead:'Connect 間[あいだ]に to plain V-ている/いる or Nの, and verify the main event occurs or finishes inside that time window.',
 },

 G058:{
  id:'G058',
  strandLabel:'Time, Aspect & Change · After Finishing (後で)',
  meaning:{
   heading:'Sequence two actions so the second happens after the first finishes.',
   lead:'Planning a clean sequence like **“After the exhibition ends, we’ll clean up and grab dinner”**? Use ==〜後[あと]で==! One rock-solid rule never changes: before ==後[あと]で==, verbs **ALWAYS take past V-た** (`終[お]わった後[あと]で`)—even when you are talking about **future plans**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Finishes first (ALWAYS V-た / Nの)',
    leftJa:'会議[かいぎ]が終[お]わっ==た==',
    leftSub:'The meeting finishes first',
    bridgeJa:'==後[あと]で==',
    bridgeLabel:'“after”',
    rightLabel:'Clause 2 · Next action follows',
    rightJa:'みんなで片付[かたづ]けます。',
    rightSub:'Everyone cleans up together.',
   },
   breakdownTitle:'Sentence breakdown · (V-た / Nの) + 後で + follow-up action',
   tokens:[
    {ja:'会議[かいぎ]が終[お]わった',role:'Completed reference (V-た)',literal:'meeting has ended'},
    {ja:'==後[あと]で==、',role:'Sequence marker “after”',literal:'afterward',focus:true},
    {ja:'みんなで片付[かたづ]けます',role:'Follow-up action (plan)',literal:'clean up together'},
   ],
   contextSignals:['V-た後[あと]で (always V-た!)','Nの後[あと]で (always の!)','仕事[しごと]の後[あと]で','ご飯[はん]を食[た]べた後[あと]で'],
  },
  formation:{
   heading:'Attach 後[あと]で after a た-form verb or a noun with の.',
   lead:'Don’t let future plans fool you! Even if the event is tomorrow, the verb before ==後[あと]で== stays **V-た** (`明日[あした]、仕事[しごと]が==終[お]わった後[あと]で==映画[えいが]を見[み]ます`). Why? Because by the time the movie starts, work is already **done**!',
   chainTitle:'V-た / Noun + の → + 後で',
   chainKind:'transform',
   steps:[
    {form:'Dict V / Noun',label:'終[お]わる · 確認[かくにん]する · 展示会[てんじかい]'},
    {form:'Convert to V-た / Nの',label:'終[お]わった · 確認[かくにん]した · 展示会[てんじかい]の'},
    {form:'==＋ 後[あと]で==',label:'終[お]わった後[あと]で · 展示会[てんじかい]の後[あと]で',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜後[あと]で for both plans and past reports',
     headers:['Type','Example sentence','Timeframe'],
     rows:[
      {
       cells:['Verb (future plan)','仕事[しごと]が==終[お]わった後[あと]で==、買[か]い物[もの]に行[い]きます。','**Future plan** (check end: 行[い]きます)'],
       jaCols:[1],
       badge:{text:'Still V-た!',tone:'mint'},
      },
      {
       cells:['Verb (past report)','メールを==確認[かくにん]した後[あと]で==、返事[へんじ]を書[か]きました。','**Past event** (check end: 書[か]きました)'],
       jaCols:[1],
      },
      {
       cells:['Noun (N＋の後[あと]で)','==展示会[てんじかい]の後[あと]で==、打[う]ち上[あ]げをしましょう。','**Invitation** (needs の after noun)'],
       jaCols:[1],
       badge:{text:'N + の後で',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Pair this mentally with its mirror **〜前[まえ]に** (G059)! **V-た＋後[あと]で** (always **V-た**) vs **dict V＋前[まえ]に** (always **dictionary form**). Read the **final main verb** to tell whether the sentence is a plan or a past story.',
   qa:[
    {speaker:'A',ja:'この資料[しりょう]、いつ印刷[いんさつ]しましょうか。',translation:'When should we print these handouts?'},
    {speaker:'B',ja:'部長[ぶちょう]に==確認[かくにん]してもらった後[あと]で==印刷[いんさつ]してください。',translation:'Please print them after the manager checks them.'},
   ],
  },
  examples:{
   heading:'Indispensable for work procedures, daily routines, and multi-step plans.',
   lead:'No matter if the main clause is an invitation (`しましょう`), request (`してください`), or past report (`しました`), what precedes **後[あと]で** is always **V-た** or **Nの**.',
   sentence:{
    label:'Sentence · Post-event cleanup plan',
    ja:'展示会[てんじかい]が==終[お]わった後[あと]で==、会場[かいじょう]を片付[かたづ]けます。',
    translation:'After the exhibition ends, we will tidy up the venue.',
    note:'終[お]わる → 終[お]わった + 後[あと]で (even with た, 片付[かたづ]けます shows it’s a plan!).',
   },
   dialogue:{
    label:'Dialogue · Making plans after class',
    turns:[
     {speaker:'A',ja:'今日[きょう]、==授業[じゅぎょう]の後[あと]で==時間[じかん]ありますか。',translation:'Are you free after class today?'},
     {speaker:'B',ja:'はい、図書館[としょかん]に本[ほん]を==返[かえ]した後[あと]で==なら大丈夫[だいじょうぶ]ですよ。',translation:'Yes, anytime after I return my books to the library works.'},
    ],
    note:'授業[じゅぎょう]の後[あと]で (N＋の) and 返[かえ]した後[あと]で (V-た).',
   },
   reading:{
    label:'Short reading · Healthy after-work routine',
    ja:'私[わたし]は毎日[まいにち]==仕事[しごと]の後[あと]で==三十分[さんじゅっぷん]ジョギングをしています。家[いえ]に==帰[かえ]った後[あと]で==シャワーを浴[あ]びて、それから晩[ばん]ごはんを作[つく]ります。しっかり==運動[うんどう]した後[あと]で==食[た]べるごはんは、とてもおいしいです。',
    translation:'Every day after work I jog for thirty minutes. After getting home I take a shower, and then I cook dinner. A meal eaten after a solid workout tastes amazing.',
    note:'Combines Nの後[あと]で (仕事[しごと]の後[あと]で) and V-た後[あと]で (帰[かえ]った後[あと]で / 運動[うんどう]した後[あと]で).',
   },
   comparison:{
    heading:'Comparison · V-た後[あと]で vs V-てから',
    columns:[
     {label:'V-た後[あと]で',tone:'mint'},
     {label:'V-てから',tone:'sky'},
    ],
    rows:[
     {aspect:'Front form',cells:['**V-た** or **Noun + の**','**V-て** only (cannot take bare nouns)']},
     {aspect:'Sequence feel',cells:['**Neutral** time order (gaps allowed)','**Strict prerequisite** (“only after doing A first”)']},
     {aspect:'Example',ja:true,cells:['映画[えいが]を==見[み]た後[あと]で==食事[しょくじ]した。','手[て]を==洗[あら]ってから==食[た]べてください。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always V-た before 後で, never dictionary form!',
     wrong:'ごはんを食[た]べる後[あと]で、薬[くすり]を飲[の]みます。',
     right:'ごはんを==食[た]べた後[あと]で==、薬[くすり]を飲[の]みます。',
     reason:'Verbs before 後[あと]で must be **V-た** (`食[た]べた後[あと]で`), never dictionary form `食[た]べる後[あと]で`.',
    },
    {
     kind:'boundary',
     badge:'Don’t omit の after a noun',
     wrong:'テスト後[あと]で、みんなでカラオケに行[い]きましょう。',
     right:'==テストの後[あと]で==、みんなでカラオケに行[い]きましょう。',
     reason:'In standard polite and written Japanese, insert **の** between a noun and 後[あと]で (`テストの後[あと]で`).',
    },
   ],
  },
  writing:{
   heading:'Describe two consecutive steps in your day or weekend using 〜後[あと]で!',
   prompt:'Write 1–2 sentences using V-た後[あと]で or Nの後[あと]で.',
   starter:'（V-た / Nの）==後[あと]で==、（next action）。',
   aids:[
    {ja:'終[お]わった後[あと]で',meaning:'after finishing'},
    {ja:'食[た]べた後[あと]で',meaning:'after eating'},
    {ja:'仕事[しごと]の後[あと]で',meaning:'after work'},
    {ja:'授業[じゅぎょう]の後[あと]で',meaning:'after class'},
    {ja:'片付[かたづ]けます',meaning:'tidy up'},
   ],
   placeholder:'Write your 〜後[あと]で sequence here…',
   rubric:[
    'Uses V-た (not dictionary form) or N＋の before 後[あと]で.',
    'Places the earlier event before 後[あと]で and the follow-up action in the main clause.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'==V-た== + ==後[あと]で== (always た!)',isJa:true},
    {key:'Noun',value:'N + ==の後[あと]で==',isJa:true},
    {key:'Sentence tense',value:'Set by FINAL predicate (plan vs past)'},
    {key:'Opposite',value:'dict V + ==前[まえ]に== (before)',isJa:true},
   ],
   exceptionTitle:'V-た doesn’t mean the plan is in the past!',
   exceptionBody:'Even with **V-た** (`食[た]べた後[あと]で`), the sentence can still be a future plan—always read the final verb!',
   reminder:{ja:'手[て]を==洗[あら]った後[あと]で==、ごはんを食[た]べます。',translation:'After washing my hands, I eat.'},
   relatedTitle:'Time-sequence family',
   related:[
    {ja:'〜前[まえ]に',meaning:'before (always dict V!)'},
    {ja:'〜てから',meaning:'after (prerequisite)'},
    {ja:'〜たら',meaning:'once finished…'},
   ],
  },
  practiceLead:'Always use V-た or N＋の before 後[あと]で (even for future plans!), and read the final predicate to determine the timeframe.',
 },

 G059:{
  id:'G059',
  strandLabel:'Time, Aspect & Change · Before an Activity (前に)',
  meaning:{
   heading:'State that an action is done ahead of a reference event.',
   lead:'The exact mirror of 〜後[あと]で! While 〜後[あと]で always takes V-た, ==〜前[まえ]に== **ALWAYS takes dictionary form (`V辞書形[じしょけい]`)**—even in past-tense stories! Why? Because when the main action happened, the reference event before 前[まえ]に **had not happened yet**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Reference event (ALWAYS dict V / Nの)',
    leftJa:'会議[かいぎ]が始[はじ]ま==る==',
    leftSub:'Before the meeting starts',
    bridgeJa:'==前[まえ]に==',
    bridgeLabel:'“before”',
    rightLabel:'Clause 2 · Action done FIRST',
    rightJa:'資料[しりょう]を配[くば]りました。',
    rightSub:'I handed out the documents first.',
   },
   breakdownTitle:'Sentence breakdown · (dict V / Nの / duration) + 前に + earlier action',
   tokens:[
    {ja:'会議[かいぎ]が始[はじ]まる',role:'Reference event (dict V)',literal:'meeting starts'},
    {ja:'==前[まえ]に==、',role:'Sequence marker “before”',literal:'before that',focus:true},
    {ja:'資料[しりょう]を配[くば]りました',role:'Action done FIRST',literal:'handed out handouts'},
   ],
   contextSignals:['V辞書形[じしょけい]＋前[まえ]に (always dict V!)','N＋の前[まえ]に (needs の!)','三十分[さんじゅっぷん]前[まえ]に (duration without の)','寝[ね]る前[まえ]に / 出[で]かける前[まえ]に'],
  },
  formation:{
   heading:'Attach 前[まえ]に after a dictionary verb, a noun with の, or a duration.',
   lead:'Three clean rules: **verbs → **==dict V＋前[まえ]に== (`寝[ね]る前[まえ]に`, never `寝[ね]た前[まえ]に`!), **nouns → **==N＋の前[まえ]に== (`食事[しょくじ]の前[まえ]に`), and **time durations → direct with NO の** (`三日[みっか]==前[まえ]に==`, `十分[じゅっぷん]==前[まえ]に==`).',
   chainTitle:'Dict V / Nの / Duration → + 前に',
   chainKind:'formula',
   steps:[
    {form:'dict V (never V-た!)',label:'出[で]かける · 寝[ね]る · 始[はじ]まる'},
    {form:'Noun + ==の== / Duration (no の)',label:'食事[しょくじ]の · 五分[ごふん]'},
    {form:'==＋ 前[まえ]に==',label:'出[で]かける前[まえ]に · 五分[ごふん]前[まえ]に',focus:true},
   ],
   tables:[
    {
     heading:'Three connection forms of 〜前[まえ]に',
     headers:['Front element','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (plans & past)','dict V + ==前[まえ]に==','家[いえ]を==出[で]る前[まえ]に==、窓[まど]を閉[し]めました。','Before leaving the house, I closed the windows.'],
       jaCols:[1,2],
       badge:{text:'Always dict V!',tone:'mint'},
      },
      {
       cells:['Event noun','N + ==の前[まえ]に==','==試験[しけん]の前[まえ]に==、もう一度[いちど]単語[たんご]を確認[かくにん]します。','Before the exam, I review vocabulary once more.'],
       jaCols:[1,2],
      },
      {
       cells:['Time duration','Duration + ==前[まえ]に==','出発[しゅっぱつ]の==三十分[さんじゅっぷん]前[まえ]に==集合[しゅうごう]しました。','We gathered 30 minutes before departure.'],
       jaCols:[1,2],
       badge:{text:'No の on durations!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Watch the timeline in JLPT reading!** In `出発[しゅっぱつ]する前[まえ]にチケットを買[か]いました`, `出発[しゅっぱつ]する` appears first in the sentence, yet **チケットを買[か]いました happened FIRST** (buy ticket → then depart)!',
   qa:[
    {speaker:'A',ja:'薬[くすり]はいつ飲[の]みますか。',translation:'When should I take this medicine?'},
    {speaker:'B',ja:'ごはんを==食[た]べる前[まえ]に==飲[の]んでください。',translation:'Please take it before meals.'},
   ],
  },
  examples:{
   heading:'Core pattern for prep checklists, medicine directions, bedtime habits, and reading timelines.',
   lead:'Keep the mirror pair locked together: **V-た＋後[あと]で** vs **dict V＋前[まえ]に**.',
   sentence:{
    label:'Sentence · Pre-meeting preparation',
    ja:'会議[かいぎ]が==始[はじ]まる前[まえ]に==、資料[しりょう]を全員[ぜんいん]に配[くば]りました。',
    translation:'Before the meeting started, I distributed the handouts to everyone.',
    note:'始[はじ]まる stays in dictionary form even though 配[くば]りました is past tense!',
   },
   dialogue:{
    label:'Dialogue · Checking business-trip prep',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]の出張[しゅっちょう]、準備[じゅんび]はもう進[すす]んでいますか。',translation:'How are preparations going for next week’s business trip?'},
     {speaker:'B',ja:'はい、==出発[しゅっぱつ]の前[まえ]に==ホテルと切符[きっぷ]の予約[よやく]を済[す]ませておきます。',translation:'Good—I’ll wrap up the hotel and ticket bookings before departure.'},
    ],
    note:'出発[しゅっぱつ]の前[まえ]に links an event noun with の.',
   },
   reading:{
    label:'Short reading · Bedtime reading habit',
    ja:'私[わたし]は毎晩[まいばん]==寝[ね]る前[まえ]に==、三十分[さんじゅっぷん]くらい本[ほん]を読[よ]むことにしています。以前[いぜん]は寝[ね]る==直前[ちょくぜん]まで==スマートフォンを見[み]ていましたが、一時間[いちじかん]==前[まえ]に==画面[がめん]を閉[と]じるようにしたら、よく眠[ねむ]れるようになりました。',
    translation:'Every night before going to bed, I make it a habit to read for about thirty minutes. I used to look at my phone right up until bedtime, but once I started putting away screens an hour beforehand, I began sleeping much better.',
    note:'寝[ね]る前[まえ]に (dict V + 前[まえ]に) and 一時間[いちじかん]前[まえ]に (duration without の + 前[まえ]に).',
   },
   comparison:{
    heading:'Comparison · dict V＋前[まえ]に vs V-た＋後[あと]で',
    columns:[
     {label:'〜前[まえ]に (Before)',tone:'mint'},
     {label:'〜後[あと]で (After)',tone:'sky'},
    ],
    rows:[
     {aspect:'Verb form',cells:['**ALWAYS dict V** (`食[た]べる前[まえ]に`)','**ALWAYS V-た** (`食[た]べた後[あと]で`)']},
     {aspect:'Real order',cells:['Clause 2 first → then Clause 1','Clause 1 first → then Clause 2']},
     {aspect:'Example',ja:true,cells:['日本[にほん]へ==来[く]る前[まえ]に==日本語[にほんご]を勉強[べんきょう]した。','日本[にほん]へ==来[き]た後[あと]で==友達[ともだち]ができた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use V-た before 前に!',
     wrong:'日本[にほん]へ来[き]た前[まえ]に、ひらがなを覚[おぼ]えました。',
     right:'日本[にほん]へ==来[く]る前[まえ]に==、ひらがなを覚[おぼ]えました。',
     reason:'Even when the main clause is past tense (`覚[おぼ]えました`), the verb before 前[まえ]に **must be dictionary form** (`来[く]る前[まえ]に`).',
    },
    {
     kind:'boundary',
     badge:'Time durations drop の before 前に',
     wrong:'バスは十分[じゅっぷん]の前[まえ]に出[で]ました。',
     right:'バスは==十分[じゅっぷん]前[まえ]に==出[で]ました。',
     reason:'Durations like `十分[じゅっぷん]`, `三日[みっか]`, `二年[にねん]` connect directly to **前[まえ]に** without の.',
    },
   ],
  },
  writing:{
   heading:'Write about a habit or prep step you always do before an important activity using 〜前[まえ]に.',
   prompt:'Write 1–2 sentences using dict V + 前[まえ]に or Nの前[まえ]に (past reports welcome too!).',
   starter:'（dict V / Nの）==前[まえ]に==、（action done first）。',
   aids:[
    {ja:'寝[ね]る前[まえ]に',meaning:'before sleeping'},
    {ja:'家[いえ]を出[で]る前[まえ]に',meaning:'before leaving home'},
    {ja:'食事[しょくじ]の前[まえ]に',meaning:'before meals'},
    {ja:'テストの前[まえ]に',meaning:'before the test'},
    {ja:'十分[じゅっぷん]前[まえ]に',meaning:'ten minutes before'},
   ],
   placeholder:'Write your 〜前[まえ]に sentence here…',
   rubric:[
    'Uses dictionary form V (never V-た), N＋の, or bare duration before 前[まえ]に.',
    'Chronology clearly places Clause 2 before the reference event in Clause 1.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'==dict V== + ==前[まえ]に== (always dict!)',isJa:true},
    {key:'Noun',value:'N + ==の前[まえ]に== (食事[しょくじ]の前[まえ]に)',isJa:true},
    {key:'Duration',value:'Duration + ==前[まえ]に== (no の! 五分[ごふん]前[まえ]に)',isJa:true},
    {key:'Order',value:'Clause 2 happens BEFORE Clause 1'},
   ],
   exceptionTitle:'Still dictionary form in past tense!',
   exceptionBody:'Always write **日本[にほん]へ行[い]く前[まえ]に買[か]いました** (never `行[い]った前[まえ]に`).',
   reminder:{ja:'出[で]かける==前[まえ]に==、電気[でんき]を消[け]しました。',translation:'Before going out, I turned off the lights.'},
   relatedTitle:'Time-sequence family',
   related:[
    {ja:'〜後[あと]で',meaning:'after (always V-た!)'},
    {ja:'〜とき',meaning:'when / at the time'},
    {ja:'〜までに',meaning:'by (deadline)'},
   ],
  },
  practiceLead:'Keep dictionary form before 前[まえ]に (even in past sentences), separate N＋の from bare durations, and track which action came first.',
 },

 G060:{
  id:'G060',
  strandLabel:'Time, Aspect & Change · Deadlines (までに)',
  meaning:{
   heading:'State a final deadline for an action that must be completed.',
   lead:'One of the biggest Japanese learner traps is **まで** vs ==までに==! Picture them clearly: **まで** = continues **nonstop until** the endpoint (`五時[ごじ]まで働[はたら]く`); ==までに== = **deadline**—the action must finish **at or before that cutoff** (`五時[ごじ]までに提出[ていしゅつ]する`), and finishing early counts too!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Cutoff time / deadline',
    leftJa:'金曜日[きんようび]の五時[ごじ]',
    leftSub:'Friday at 5:00 p.m.',
    bridgeJa:'==までに==',
    bridgeLabel:'“by / no later than”',
    rightLabel:'Clause 2 · Action to be completed',
    rightJa:'レポートを提出[ていしゅつ]してください。',
    rightSub:'Please submit the report.',
   },
   breakdownTitle:'Sentence breakdown · deadline / dict V + までに + completed action',
   tokens:[
    {ja:'金曜日[きんようび]の五時[ごじ]',role:'Final cutoff',literal:'Friday at 5 p.m.'},
    {ja:'==までに==',role:'Deadline marker',literal:'by / no later than',focus:true},
    {ja:'レポートを提出[ていしゅつ]してください',role:'One-time completion',literal:'please submit the report'},
   ],
   contextSignals:['五時[ごじ]までに (by 5 o’clock)','明日[あした]までに (by tomorrow)','V辞書形[じしょけい]＋までに (by the time V)','提出[ていしゅつ]する / 返[かえ]す / 着[つ]く'],
  },
  formation:{
   heading:'Attach までに after a time, event noun, or dictionary-form verb.',
   lead:'Not just clock times or dates (`五時[ごじ]までに`, `来週[らいしゅう]までに`)—you can also attach ==までに== straight to a **dictionary-form verb** (`会議[かいぎ]が始[はじ]まる==までに==` = “by the time the meeting begins”)!',
   chainTitle:'(Time / Event / Dict V) + までに + Completed action',
   chainKind:'formula',
   steps:[
    {form:'Time / Date',label:'五時[ごじ] · 明日[あした] · 今月末[こんげつまつ]'},
    {form:'dict V (cutoff event)',label:'始[はじ]まる · 帰[かえ]る · 卒業[そつぎょう]する'},
    {form:'==＋ までに==',label:'No later than that cutoff',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜までに with times & verbs',
     headers:['Cutoff type','Example sentence','Deadline meaning'],
     rows:[
      {
       cells:['Time / Date','レポートは==金曜日[きんようび]までに==出[だ]してください。','Thursday or Friday morning is fine (Friday is the cutoff).'],
       jaCols:[1],
       badge:{text:'Deadline',tone:'mint'},
      },
      {
       cells:['dict V + までに','お客[きゃく]さんが==来[く]るまでに==、部屋[へや]を片付[かたづ]けます。','Finish cleaning before the guests arrive.'],
       jaCols:[1],
       badge:{text:'Dict V + までに',tone:'sky'},
      },
      {
       cells:['Compare: まで (no に!)','今日[きょう]は==五時[ごじ]まで==事務所[じむしょ]にいます。','Stay in the office continuously until 5:00 (not a deadline!).'],
       jaCols:[1],
       badge:{text:'vs まで!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Golden rule for まで vs までに:** Check the verb! Continuous duration verbs (`いる`, `待[ま]つ`, `働[はたら]く`, `勉強[べんきょう]する`) take **まで**. One-time completion verbs (`出[だ]す`, `返[かえ]す`, `着[つ]く`, `終[お]わる`, `連絡[れんらく]する`) take **までに**!',
   qa:[
    {speaker:'A',ja:'この本[ほん]はいつ==までに==返[かえ]せばいいですか。',translation:'By when do I need to return this book?'},
    {speaker:'B',ja:'来週[らいしゅう]の水曜日[すいようび]==までに==返[かえ]してください。早[はや]くても大丈夫[だいじょうぶ]ですよ。',translation:'Please return it by next Wednesday. Earlier is fine too.'},
   ],
  },
  examples:{
   heading:'Indispensable at work, school, libraries, and everyday scheduling in Japan.',
   lead:'Remember: in `五時[ごじ]までに提出[ていしゅつ]する`, submitting at 4:30 is right on time—までに sets the **latest cutoff**, not an exact appointment.',
   sentence:{
    label:'Sentence · Application submission deadline',
    ja:'申込書[もうしこみしょ]は金曜日[きんようび]の五時[ごじ]==までに==提出[ていしゅつ]してください。',
    translation:'Please submit the application form by 5 p.m. on Friday.',
    note:'提出[ていしゅつ]する (submitting = one-time completion) requires までに.',
   },
   dialogue:{
    label:'Dialogue · Coordinating evening return time',
    turns:[
     {speaker:'A',ja:'今日[きょう]の夜[よる]、何時[なんじ]==までに==帰[かえ]って来[こ]られますか。',translation:'What’s the latest you can get home tonight?'},
     {speaker:'B',ja:'七時[しちじ]==までに==は帰[かえ]れると思[おも]います。遅[おく]れるときは連絡[れんらく]しますね。',translation:'I think I can be home by seven at the latest. I’ll text if I run late.'},
    ],
    note:'までに＋は emphasizes aiming to meet that upper limit.',
   },
   reading:{
    label:'Short reading · Volunteer schedule for an exhibition',
    ja:'明日[あした]の展示会[てんじかい]は朝[あさ]十時[じゅうじ]に始[はじ]まります。スタッフは九時[くじ]==までに==会場[かいじょう]に集[あつ]まってください。準備[じゅんび]は九時[くじ]半[はん]==までに==終[お]わらせる予定[よてい]です。なお、受付[うけつけ]は夕方[ゆうがた]五時[ごじ]まで開[あ]いています。',
    translation:'Tomorrow’s exhibition opens at 10 a.m. Staff should gather at the venue by 9:00. We plan to finish setup by 9:30. Please note that the reception desk stays open continuously until 5 p.m.',
    note:'See the crisp contrast in one paragraph: 集[あつ]まる・終[お]わらせる take **までに** (deadlines), while 開[あ]いています takes **まで** (stays open).',
   },
   comparison:{
    heading:'Comparison · 〜までに (by / deadline) vs 〜まで (until / continuous)',
    columns:[
     {label:'〜までに (By / Deadline)',tone:'mint'},
     {label:'〜まで (Until / Nonstop)',tone:'sky'},
    ],
    rows:[
     {aspect:'Picture',cells:['Completed **once** at or before cutoff','Continues **nonstop** up to endpoint']},
     {aspect:'Typical verbs',cells:['`出[だ]す`, `返[かえ]す`, `着[つ]く`, `終[お]わる`, `買[か]う`','`いる`, `働[はたら]く`, `待[ま]つ`, `開[あ]いている`']},
     {aspect:'Example',ja:true,cells:['五時[ごじ]==までに==帰[かえ]ります。','五時[ごじ]==まで==待[ま]っています。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'One-time completion needs までに, not まで!',
     wrong:'明日[あした]までこの本[ほん]を返[かえ]さなければなりません。',
     right:'明日[あした]==までに==この本[ほん]を返[かえ]さなければなりません。',
     reason:'Returning a book (`返[かえ]す`) happens once before the cutoff—use **までに** (not まで, which would mean continuously returning it until tomorrow!).',
    },
    {
     kind:'boundary',
     badge:'Continuous states take まで, not までに',
     wrong:'夕方[ゆうがた]の五時[ごじ]までにずっと事務所[じむしょ]にいます。',
     right:'夕方[ゆうがた]の五時[ごじ]==まで==ずっと事務所[じむしょ]にいます。',
     reason:'Staying continuously at the office (`ずっといます`) is a continuous span—drop に and use **まで**.',
    },
   ],
  },
  writing:{
   heading:'Write a real deadline or goal you need to finish this week using 〜までに.',
   prompt:'Write 1–2 sentences using Time/dict V + までに + a completion verb.',
   starter:'（time / dict V）==までに==、（task to finish）。',
   aids:[
    {ja:'明日[あした]までに',meaning:'by tomorrow'},
    {ja:'来週[らいしゅう]までに',meaning:'by next week'},
    {ja:'始[はじ]まるまでに',meaning:'by the time it starts'},
    {ja:'提出[ていしゅつ]します',meaning:'submit'},
    {ja:'終[お]わらせます',meaning:'finish up'},
   ],
   placeholder:'Write your 〜までに deadline here…',
   rubric:[
    'Uses a time, date, or dictionary-form verb before までに.',
    'Pairs with a completion verb (not a continuous-state verb that needs まで).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Time',value:'五時[ごじ] / 明日[あした] + ==までに==',isJa:true},
    {key:'Verb',value:'dict V + ==までに==',isJa:true},
    {key:'Fitting verbs',value:'出[だ]す · 返[かえ]す · 着[つ]く · 終[お]わる',isJa:true},
    {key:'vs まで',value:'まで = nonstop until · ==までに== = by deadline'},
   ],
   exceptionTitle:'Check the verb type!',
   exceptionBody:'Finished once by a cutoff → **までに**. Continuing nonstop until an endpoint → **まで** (`五時[ごじ]まで待[ま]つ`).',
   reminder:{ja:'この書類[しょるい]は三時[さんじ]==までに==出[だ]してください。',translation:'Please submit this document by three o’clock.'},
   relatedTitle:'Time-limit family',
   related:[
    {ja:'〜まで',meaning:'until (continuous)'},
    {ja:'〜前[まえ]に',meaning:'before'},
    {ja:'〜間[あいだ]に',meaning:'while / within span'},
   ],
  },
  practiceLead:'Keep completion deadlines (までに) strictly separate from continuous spans (まで), and use dictionary form when the cutoff is a verb.',
 },

 G061:{
  id:'G061',
  strandLabel:'Time, Aspect & Change · Just About To (ところだ)',
  meaning:{
   heading:'State that an action is right on the verge of starting now.',
   lead:'Picture your hand already on the doorknob or the print menu open when your phone rings! To say **“Right now I’m just about to leave / just about to print!”**, use ==dict V＋ところだ== (**ところです**)! The action **hasn’t started yet**, but it is seconds away.',
   beforeAfter:{
    beforeLabel:'General plan (could be later)',
    beforeText:'これから家[いえ]を出[で]ます。',
    beforeIsJapanese:true,
    beforeSub:'I will head out of the house soon (general).',
    afterLabel:'Right on the verge this very second (dict V + ところです)',
    afterJa:'ちょうど今[いま]、家[いえ]を==出[で]るところです==。',
    afterSub:'I’m literally just about to step out the door right now.',
   },
   breakdownTitle:'Sentence breakdown · dictionary-form verb + ところです',
   tokens:[
    {ja:'ちょうど今[いま]、',role:'Exact-moment signal',literal:'right at this second'},
    {ja:'家[いえ]を出[で]る',role:'Dictionary form (not yet started)',literal:'leave the house'},
    {ja:'==ところです==',role:'Point right before starting',literal:'just about to…',focus:true},
   ],
   contextSignals:['ちょうど今[いま]〜ところです','これから〜ところです','V辞書形[じしょけい]＋ところです','V-ている / V-た＋ところです'],
  },
  formation:{
   heading:'Attach ところだ directly after a dictionary-form verb.',
   lead:'Think of **ところ** as a time-snapshot camera with **3 crisp stages**: ==dict V＋ところだ== = **just about to start** (not yet begun); **V-ている＋ところだ** = **right in the middle** (G062); **V-た＋ところだ** = **just finished**. Keep plain form before ところ and put **です** at the very end!',
   chainTitle:'3 Stages of the ところだ Time Camera',
   chainKind:'transform',
   steps:[
    {form:'==dict V＋ところだ==',label:'Just about to start (not yet!)',focus:true},
    {form:'V-ている＋ところだ',label:'In the middle right now'},
    {form:'V-た＋ところだ',label:'Just finished'},
   ],
   tables:[
    {
     heading:'All three 〜ところだ stages with the same verb (食[た]べる)',
     headers:['Stage','Form','Example sentence','Action status'],
     rows:[
      {
       cells:['Just about to start','==dict V＋ところです==','これから昼[ひる]ごはんを==食[た]べるところです==。','**Not started yet** (picking up chopsticks)'],
       jaCols:[1,2],
       badge:{text:'G061 focus',tone:'mint'},
      },
      {
       cells:['Right in the middle','V-ている＋ところです','今[いま]、昼[ひる]ごはんを==食[た]べているところです==。','**Midway** through eating'],
       jaCols:[1,2],
       badge:{text:'G062 focus',tone:'sky'},
      },
      {
       cells:['Just finished','V-た＋ところです','ちょうど昼[ひる]ごはんを==食[た]べたところです==。','**Just finished** eating'],
       jaCols:[1,2],
       badge:{text:'Done',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Check what has actually happened! Even if prep is finished (file open, shoes laced), as long as the main action itself **has not started yet**, use **dict V＋ところです**.',
   qa:[
    {speaker:'A',ja:'もしもし、田中[たなか]さん？もう家[いえ]を出[で]ましたか。',translation:'Hello, Tanaka-san? Have you left the house yet?'},
    {speaker:'B',ja:'すみません、ちょうど今[いま]==出[で]るところです==。あと十五分[じゅうごふん]で着[つ]きます。',translation:'Sorry, I’m literally walking out the door right now. I’ll be there in 15 minutes.'},
   ],
  },
  examples:{
   heading:'Natural for phone updates, workplace status checks, and pinpointing split-second timing.',
   lead:'**これから** (“from now”) and **ちょうど今[いま]** (“right this second”) are classic companions of **dict V＋ところです**.',
   sentence:{
    label:'Sentence · About to hit print',
    ja:'ファイルを開[ひら]いて、これから資料[しりょう]を==印刷[いんさつ]するところです==。',
    translation:'I’ve opened the file and I’m just about to print the handouts now.',
    note:'Prep is done, but printing hasn’t started yet → 印刷[いんさつ]するところです.',
   },
   dialogue:{
    label:'Dialogue · Checking if a meeting has started',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]、もう始[はじ]まりましたか。',translation:'Has the meeting started yet?'},
     {speaker:'B',ja:'いいえ、ちょうど今[いま]から==始[はじ]まるところです==。すぐ会議室[かいぎしつ]へどうぞ！',translation:'No, it’s just about to start right now. Head straight into the meeting room!'},
    ],
    note:'始[はじ]まるところです signals the meeting is seconds from beginning.',
   },
   reading:{
    label:'Short reading · Timely message before a talk',
    ja:'発表[はっぴょう]の五分前[ごふんまえ]に、友達[ともだち]から応援[おうえん]のメッセージが届[とど]きました。ちょうどパソコンをつないで、これから発表[はっぴょう]を==始[はじ]めるところでした==。メッセージを読[よ]んで緊張[きんちょう]がほぐれ、落[お]ち着[つ]いて話[はな]すことができました。',
    translation:'Five minutes before my presentation, a friend sent an encouraging message. I had just plugged in my laptop and was right about to start presenting. Reading the message eased my nerves, and I was able to speak calmly.',
    note:'始[はじ]めるところでした uses past でした to frame a “just about to start” moment in the past.',
   },
   comparison:{
    heading:'Comparison · dict V＋ところだ vs V-ている＋ところだ vs V-た＋ところだ',
    columns:[
     {label:'dict V＋ところだ',tone:'mint'},
     {label:'V-ている＋ところだ',tone:'sky'},
     {label:'V-た＋ところだ',tone:'sand'},
    ],
    rows:[
     {aspect:'Action status',cells:['**Not yet started** (seconds away)','**In progress** right now','**Just finished** moments ago']},
     {aspect:'Cue words',cells:['`これから` · `ちょうど今[いま]`','`今[いま]` · `ちょうど`','`たった今[いま]` · `さっき`']},
     {aspect:'Example',ja:true,cells:['==出[で]かけるところ==です。','==調[しら]べているところ==です。','==着[つ]いたところ==です。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use dictionary form before ところ, never ます!',
     wrong:'これからメールを送[おく]りますところです。',
     right:'これからメールを==送[おく]るところです==。',
     reason:'Always put **plain dictionary form** (`送[おく]る`) before ところ, with polite `です` only at the end.',
    },
    {
     kind:'boundary',
     badge:'Not for distant plans (tomorrow / next year)',
     wrong:'来年[らいねん]、日本[にほん]へ行[い]くところです。',
     right:'来年[らいねん]、日本[にほん]へ==行[い]く予定[よてい]です==。',
     reason:'**dict V＋ところだ** is only for actions **on the immediate brink**. Distant plans use `予定[よてい]です` or `つもりです`.',
    },
   ],
  },
  writing:{
   heading:'Imagine a friend calls right as you’re about to start something—reply with dict V＋ところです!',
   prompt:'Write 1–2 sentences using これから / ちょうど今[いま] + dictionary V + ところです.',
   starter:'ちょうど今[いま]、（dict V）==ところです==。',
   aids:[
    {ja:'これから',meaning:'about to / from now'},
    {ja:'ちょうど今[いま]',meaning:'right this second'},
    {ja:'出[で]るところです',meaning:'just about to leave'},
    {ja:'始[はじ]めるところです',meaning:'just about to start'},
    {ja:'食[た]べるところです',meaning:'just about to eat'},
   ],
   placeholder:'Write your “just about to …” sentence here…',
   rubric:[
    'Uses plain dictionary V (never ます) before ところです.',
    'Describes an action seconds away from starting, not a distant plan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'About to start',value:'==dict V== + ==ところです==',isJa:true},
    {key:'Past moment',value:'dict V + ==ところでした==',isJa:true},
    {key:'Cue words',value:'これから · ちょうど今[いま]',isJa:true},
    {key:'Status',value:'NOT started yet (seconds away)'},
   ],
   exceptionTitle:'Immediate moments only, not next week!',
   exceptionBody:'Always use **dictionary V** before ところ, and reserve it for actions **right on the brink of starting**.',
   reminder:{ja:'これから晩[ばん]ごはんを==作[つく]るところです==。',translation:'I’m just about to start cooking dinner now.'},
   relatedTitle:'ところ time-camera family',
   related:[
    {ja:'〜ているところだ',meaning:'right in the middle'},
    {ja:'〜たところだ',meaning:'just finished'},
    {ja:'〜ばかりだ',meaning:'just did (subjective)'},
   ],
  },
  practiceLead:'Put plain dictionary V before ところです (polite です at the end), and confirm the main action hasn’t begun yet but is moments away.',
 },

 G062:{
  id:'G062',
  strandLabel:'Time, Aspect & Change · Right in the Middle (ているところだ)',
  meaning:{
   heading:'Spotlight that an activity is right in the middle of happening now.',
   lead:'Your manager asks if you’ve checked the numbers, and your eyes are literally on the spreadsheet right now! Reply with ==V-ているところだ== (**ているところです**)! Compared with plain 〜ています, adding ==ところ== shines a spotlight on being **right in the thick of the process at that exact moment**.',
   beforeAfter:{
    beforeLabel:'General progressive statement',
    beforeText:'今[いま]、この資料[しりょう]を調[しら]べています。',
    beforeIsJapanese:true,
    beforeSub:'I am checking this document now.',
    afterLabel:'Spotlighting the exact middle of the task (ているところです)',
    afterJa:'ちょうど今[いま]、この資料[しりょう]を==調[しら]べているところです==。',
    afterSub:'Right at this very moment, I’m right in the middle of checking this document.',
   },
   breakdownTitle:'Sentence breakdown · plain V-ている + ところです',
   tokens:[
    {ja:'ちょうど今[いま]、',role:'Exact-moment spotlight',literal:'right this moment'},
    {ja:'この資料[しりょう]を調[しら]べている',role:'Ongoing action (plain)',literal:'checking this document'},
    {ja:'==ところです==',role:'Point mid-process',literal:'right in the middle',focus:true},
   ],
   contextSignals:['今[いま]〜ているところです','ちょうど〜ているところです','〜ているところへ (right when…, suddenly)','〜ているところを (caught in the act)'],
  },
  formation:{
   heading:'Put the verb in plain ている form, then attach ところだ.',
   lead:'Keep **いる** before ところ in **plain form **==ている==, never `ていますところ` (`確認[かくにん]していますところです` × → **確認[かくにん]しているところです** ✓)! For a mid-action scene in the past (“was right in the middle of…”), close with ==ところでした==.',
   chainTitle:'V-て → plain V-ている → + ところです',
   chainKind:'transform',
   steps:[
    {form:'印刷[いんさつ]する / 調[しら]べる',label:'Dictionary form'},
    {form:'印刷[いんさつ]している / 調[しら]べている',label:'Plain ている form'},
    {form:'==印刷[いんさつ]しているところです==',label:'Right in the middle of printing',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜ているところだ for present & past moments',
     headers:['Timeframe','Example sentence','Meaning'],
     rows:[
      {
       cells:['Right now','今[いま]、報告書[ほうこくしょ]を==書[か]いているところです==。','I’m right in the middle of writing the report now.'],
       jaCols:[1],
       badge:{text:'Mid-process',tone:'mint'},
      },
      {
       cells:['Past scene (ところでした)','電話[でんわ]が鳴[な]ったとき、ちょうど料理[りょうり]を==作[つく]っているところでした==。','When the phone rang, I was right in the middle of cooking.'],
       jaCols:[1],
       badge:{text:'Past moment',tone:'sky'},
      },
      {
       cells:['Watch incompatible verbs!','× 知[し]っているところです → ○ 調[しら]べているところです','Cannot be used with static states (知[し]っている, 住[す]んでいる).'],
       jaCols:[1],
       badge:{text:'Active processes only!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜ているところだ** only fits **active, unfolding processes** (`書[か]く`, `調[しら]べる`, `印刷[いんさつ]する`, `作[つく]る`)! Never use it for static, long-term states like `東京[とうきょう]に住[す]んでいるところです` or `結婚[けっこん]しているところです`.',
   qa:[
    {speaker:'A',ja:'山田[やまだ]さん、例[れい]のデータはもう確認[かくにん]しましたか。',translation:'Yamada-san, have you checked that data yet?'},
    {speaker:'B',ja:'はい、今[いま]ちょうど==確認[かくにん]しているところです==。あと五分[ごふん]で終[お]わります。',translation:'Yes, I’m right in the middle of checking it now. I’ll be done in five minutes.'},
   ],
  },
  examples:{
   heading:'Polished and clear for work progress updates and describing live moments.',
   lead:'Unlike G061 (prep done, action not started), here the main action **has genuinely begun** and is actively running.',
   sentence:{
    label:'Sentence · Live printing status',
    ja:'今[いま]、コピー機[き]で資料[しりょう]を==印刷[いんさつ]しているところです==。',
    translation:'Right now I’m in the middle of printing the handouts at the copier.',
    note:'The copier is actively running → 印刷[いんさつ]しているところです.',
   },
   dialogue:{
    label:'Dialogue · Calling a friend during dinner',
    turns:[
     {speaker:'A',ja:'ごめん、今[いま]ちょっと話[はな]せる？',translation:'Sorry, can you talk for a sec?'},
     {speaker:'B',ja:'あ、ごめん！今[いま]ちょうど晩[ばん]ごはんを==食[た]べているところ==なんだ。十分後[じゅっぷんご]にかけ直[なお]してもいい？',translation:'Oh sorry! I’m right in the middle of dinner. Can I call you back in ten minutes?'},
    ],
    note:'In casual speech, ところなんだ sounds totally natural for explaining what you’re caught up in.',
   },
   reading:{
    label:'Short reading · Coordinating exhibition setup',
    ja:'開会[かいかい]の三十分前[さんじゅっぷんまえ]に会場[かいじょう]へ入[はい]ると、スタッフのみんなが忙[いそが]しそうに動[うご]いていました。受付[うけつけ]チームは名札[なふだ]を==並[なら]べているところでした==。私[わたし]もすぐ手伝[てつだ]い、無事[ぶじ]に時間[じかん]どおり始[はじ]めることができました。',
    translation:'When I walked into the hall thirty minutes before opening, all the staff were bustling around. The reception team was right in the middle of laying out name badges. I pitched in right away, and we managed to open on time.',
    note:'並[なら]べているところでした captures the live scene unfolding the moment the speaker walked in.',
   },
   comparison:{
    heading:'Comparison · 〜ている vs 〜ているところだ',
    columns:[
     {label:'V-ている',tone:'mint'},
     {label:'V-ているところだ',tone:'sky'},
    ],
    rows:[
     {aspect:'Scope',cells:['Broad: in progress, habits, **ongoing states** (`住[す]んでいる`)','Focused: **strictly an active process unfolding right now**']},
     {aspect:'Speaker emphasis',cells:['Neutral fact or status','**“Right in the middle of it right now!”**']},
     {aspect:'Example',ja:true,cells:['東京[とうきょう]に==住[す]んでいます==。','今[いま]、荷物[にもつ]を==運[はこ]んでいるところです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Must use plain ている before ところ!',
     wrong:'今[いま]、会議[かいぎ]の資料[しりょう]を作[つく]っていますところです。',
     right:'今[いま]、会議[かいぎ]の資料[しりょう]を==作[つく]っているところです==。',
     reason:'Keep **plain ている** before ところ, putting polite `です` only at the end.',
    },
    {
     kind:'boundary',
     badge:'Do not use ているところだ for permanent states',
     wrong:'私[わたし]は大阪[おおさか]に住[す]んでいるところです。',
     right:'私[わたし]は大阪[おおさか]に==住[す]んでいます==。',
     reason:'Living in a city is a long-term state, not an unfolding action—just say **住[す]んでいます**.',
    },
   ],
  },
  writing:{
   heading:'Write a quick progress update on something you’re right in the middle of using 〜ているところです!',
   prompt:'Write 1–2 sentences using 今[いま] / ちょうど + V-ているところです.',
   starter:'今[いま]ちょうど、（V-ている）==ところです==。',
   aids:[
    {ja:'確認[かくにん]しているところです',meaning:'in the middle of checking'},
    {ja:'準備[じゅんび]しているところです',meaning:'in the middle of preparing'},
    {ja:'勉強[べんきょう]しているところです',meaning:'in the middle of studying'},
    {ja:'作[つく]っているところです',meaning:'in the middle of making'},
    {ja:'片付[かたづ]けているところです',meaning:'in the middle of tidying up'},
   ],
   placeholder:'Write your mid-action progress update here…',
   rubric:[
    'Uses plain V-ている (never ています) before ところです.',
    'Chooses an active, unfolding process verb (not a static state like 住[す]んでいる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Right now',value:'V-==ているところです==',isJa:true},
    {key:'Past scene',value:'V-==ているところでした==',isJa:true},
    {key:'Verb rule',value:'Active process verbs only (not 住[す]む / 知[し]る)'},
    {key:'3 stages',value:'Vる (about to) · ==Vている== (midway) · Vた (just did)',isJa:true},
   ],
   exceptionTitle:'Not for static states!',
   exceptionBody:'Never pair **ているところだ** with `知[し]っている` or `住[す]んでいる`. Reserve it for active tasks **already started and running right now**.',
   reminder:{ja:'今[いま]、メールを==書[か]いているところです==。',translation:'Right now I’m in the middle of writing the email.'},
   relatedTitle:'ところ time-camera family',
   related:[
    {ja:'dict V＋ところだ',meaning:'just about to start'},
    {ja:'V-た＋ところだ',meaning:'just finished'},
    {ja:'〜ている',meaning:'progressive / state (general)'},
   ],
  },
  practiceLead:'Put plain V-ている before ところです, choose an active process verb, and confirm the task has truly begun.',
 },
};
