export default {
 G113:{
  id:'G113',
  strandLabel:'Verb Forms & Voice · Forming Passive Verbs (受身形)',
  meaning:{
   heading:'Convert verbs into the passive form to focus on the recipient.',
   lead:'An active sentence puts the doer in the spotlight (`先生[せんせい]が私[わたし]をほめました`), whereas ==受身形[うけみけい]== swings the camera to **the recipient of the action** (`私[わたし]は先生[せんせい]に==ほめられました==`)! Best of all, once formed, **EVERY passive verb conjugates cleanly like a Group 2 (ichidan) verb** (`〜れます / 〜れません / 〜れました`)!',
   beforeAfter:{
    beforeLabel:'Active sentence (focus on the doer)',
    beforeText:'先生[せんせい]が私[わたし]をほめました。',
    beforeIsJapanese:true,
    beforeSub:'The teacher praised me.',
    afterLabel:'Passive sentence (focus on the recipient · 受身形)',
    afterJa:'私[わたし]は先生[せんせい]に==ほめられました==。',
    afterSub:'I was praised by the teacher.',
   },
   breakdownTitle:'Formation map · Dictionary V → 受身形 (all become Group 2!)',
   tokens:[
    {ja:'書[か]く → ==書[か]かれる==',role:'Group 1 (あ-row + れる)',literal:'be written',focus:true},
    {ja:'見[み]る → ==見[み]られる==',role:'Group 2 (drop る + られる)',literal:'be seen',focus:true},
    {ja:'する → ==される== · 来[く]る → ==来[こ]られる==',role:'Group 3 (memorize!)',literal:'be done · be visited',focus:true},
   ],
   contextSignals:['Group 1: あ-row＋れる (う→わ!)','Group 2: る → られる','する → される','来[く]る → 来[こ]られる'],
  },
  formation:{
   heading:'Change the verb ending to ～れる or ～られる.',
   lead:'The stem shift mirrors the negative ない-form: **(1) Group 1** shifts final `う` to the **あ-row + **==れる== (with bare `う` becoming ==わ==: `使[つか]う → 使[つか]==われる==`, `言[い]う → 言[い]==われる==`); **(2) Group 2** drops `る` + ==られる== (`食[た]べる → 食[た]べ==られる==`); **(3) Group 3**: `する → ==される==`, `来[く]る → ==来[こ]られる==`!',
   chainTitle:'Dictionary V → Apply Group 1 / 2 / 3 rule → 受身形 (conjugates like Group 2)',
   chainKind:'transform',
   steps:[
    {form:'書[か]く · 使[つか]う · 読[よ]む',label:'Group 1 → あ-row + れる (う → わ!)'},
    {form:'食[た]べる · 見[み]る · ほめる',label:'Group 2 → drop る + られる'},
    {form:'==書[か]かれる · 使[つか]われる · 見[み]られる · される · 来[こ]られる==',label:'Complete 受身形[うけみけい]',focus:true},
   ],
   tables:[
    {
     heading:'Complete 受身形[うけみけい] conjugation table (Groups 1, 2, 3)',
     headers:['Verb group','Dictionary → Passive','Polite form (ます)'],
     rows:[
      {
       cells:['Group 1 (regular)','書[か]く → ==書[か]かれる== · 読[よ]む → ==読[よ]まれる==','書[か]かれます · 読[よ]まれます'],
       jaCols:[1,2],
       badge:{text:'あ-row＋れる',tone:'mint'},
      },
      {
       cells:['Group 1 (ends in う!)','使[つか]う → ==使[つか]われる== · 言[い]う → ==言[い]われる==','使[つか]われます · 言[い]われます'],
       jaCols:[1,2],
       badge:{text:'う → わ!',tone:'sand'},
      },
      {
       cells:['Group 2 (ichidan)','見[み]る → ==見[み]られる== · ほめる → ==ほめられる==','見[み]られます · ほめられます'],
       jaCols:[1,2],
       badge:{text:'る → られる',tone:'sky'},
      },
      {
       cells:['Group 3 (irregular)','する → ==される== · 来[く]る → ==来[こ]られる==','されます · 来[こ]られます'],
       jaCols:[1,2],
       badge:{text:'Memorize!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Never confuse Passive vs Potential!** For Group 1 verbs, the vowel separates them cleanly: **Passive = あ-row + れる** (`読[よ]まれる` = be read), whereas **Potential = え-row + る** (`読[よ]める` = can read)! For Group 2 (`見[み]られる`) and `来[く]る` (`来[こ]られる`), the two forms look identical—let particles and context (`人[ひと]に〜られる` = passive) guide you!',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の漢字[かんじ]は、海外[かいがい]でも使[つか]われていますか。',translation:'Are Japanese kanji used overseas as well?'},
    {speaker:'B',ja:'はい、国[くに]によって少[すこ]し形[かたち]が違[ちが]いますが、広[ひろ]く==使[つか]われています==。',translation:'Yes—while the shapes vary slightly by country, they are widely used.'},
   ],
  },
  examples:{
   heading:'The foundation of all Unit 17—used for news, creations, lived experiences, and general facts.',
   lead:'Remember: once you have `〜れる / 〜られる`, making `〜れます / 〜れた / 〜れない / 〜れている` is effortless—just drop `る` like any Group 2 verb!',
   sentence:{
    label:'Sentence · General fact in passive progressive',
    ja:'この歌[うた]は、世界[せかい]のたくさんの国[くに]で==歌[うた]われています==。',
    translation:'This song is sung in many countries around the world.',
    note:'歌[うた]う (final う → わ!) → 歌[うた]われる → 歌[うた]われています.',
   },
   dialogue:{
    label:'Dialogue · Asking about an annual school event',
    turns:[
     {speaker:'A',ja:'今年[ことし]の文化祭[ぶんかさい]は、いつ==開[ひら]かれます==か。',translation:'When is this year’s culture festival being held?'},
     {speaker:'B',ja:'十一月[じゅういちがつ]の最初[さいしょ]の日曜日[にちようび]に==行[おこな]われます==よ。',translation:'It will be held on the first Sunday of November.'},
    ],
    note:'開[ひら]く → 開[ひら]かれる and 行[おこな]う → 行[おこな]われる (both Group 1!).',
   },
   reading:{
    label:'Short reading · Traditional pottery in a small town',
    ja:'この町[まち]では、昔[むかし]からきれいなお皿[さら]や茶碗[ちゃわん]が==作[つく]られています==。自然[しぜん]の土[つち]が==使[つか]われ==、一[ひと]つ一[ひと]つ手[て]で丁寧[ていねい]に==焼[や]かれます==。毎年[まいとし]、全国[ぜんこく]からたくさんの観光客[かんこうきゃく]が訪[おとず]れ、おみやげとして==買[か]われています==。',
    translation:'In this town, beautiful plates and bowls have long been made. Natural clay is used, and each piece is carefully fired by hand. Every year many tourists visit from across the country, and the pieces are bought as souvenirs.',
    note:'作[つく]られる, 使[つか]われる, 焼[や]かれる, and 買[か]われる describe the craft process smoothly without naming specific makers.',
   },
   comparison:{
    heading:'Comparison · 受身形[うけみけい] (Passive) vs 可能形[かのうけい] (Potential) in Group 1',
    columns:[
     {label:'受身形[うけみけい] (Passive · あ-row)',tone:'mint'},
     {label:'可能形[かのうけい] (Potential · え-row)',tone:'sky'},
    ],
    rows:[
     {aspect:'Group 1 rule',cells:['**あ-row + れる** (`う → われる`)','**え-row + る**']},
     {aspect:'読[よ]む',ja:true,cells:['==読[よ]まれる== (be read)','==読[よ]める== (can read)']},
     {aspect:'書[か]く',ja:true,cells:['==書[か]かれる== (be written)','==書[か]ける== (can write)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Final う becomes わ (never あ!) before れる!',
     wrong:'このアプリは世界[せかい]で広[ひろ]く使[つか]あれています。',
     right:'このアプリは世界[せかい]で広[ひろ]く==使[つか]われています==。',
     reason:'Group 1 verbs ending in `う` (`使[つか]う`, `買[か]う`, `言[い]う`) always shift to **わ + れる** (`使[つか]われる`, `買[か]われる`, `言[い]われる`).',
    },
    {
     kind:'boundary',
     badge:'Memorize irregular 来る → 来られる (never 来られる)!',
     wrong:'急[きゅう]に友達[ともだち]に来[き]られて、部屋[へや]を片付[かたづ]けられませんでした。',
     right:'急[きゅう]に友達[ともだち]に==来[こ]られて==、部屋[へや]を片付[かたづ]けられませんでした。',
     reason:'The passive of `来[く]る` is read **来[こ]られる** (stem `こ`), not `来[き]られる` (`着[き]られる` = can be worn)!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences about an event, product, or language widely used around the world using the passive form (〜れています / 〜れます)!',
   prompt:'Write 1–2 sentences using Group 1, Group 2, or Group 3 passive verbs.',
   starter:'（thing / event）は（place / time）で（V受身形[うけみけい]）==ています / ます==。',
   aids:[
    {ja:'使[つか]われています',meaning:'is used'},
    {ja:'作[つく]られています',meaning:'is made / produced'},
    {ja:'開[ひら]かれます',meaning:'is held / opened'},
    {ja:'見[み]られています',meaning:'is watched / viewed'},
    {ja:'行[おこな]われます',meaning:'is held / conducted'},
   ],
   placeholder:'Write your passive verb sentence with 受身形[うけみけい]…',
   rubric:[
    'Forms 受身形[うけみけい] accurately for Group 1 (う→わ), Group 2, or Group 3 verbs.',
    'Conjugates the resulting passive verb like a Group 2 (ichidan) verb.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'あ-row + ==れる== · special `う → われる` (`使[つか]われる`)',isJa:true},
    {key:'Group 2',value:'drop る + ==られる== (`見[み]られる` · `食[た]べられる`)',isJa:true},
    {key:'Group 3',value:'する → ==される== · 来[く]る → ==来[こ]られる==',isJa:true},
    {key:'Afterward',value:'Once passive, ALL conjugate like **Group 2** (`〜れます`)',isJa:true},
   ],
   exceptionTitle:'Watch う → わ and 来られる!',
   exceptionBody:'`使[つか]う → 使[つか]われる` (not `使[つか]あれる`) and `来[く]る → 来[こ]られる` (not `来[き]られる`)!',
   reminder:{ja:'この言葉[ことば]は毎日[まいにち]よく==使[つか]われています==。',translation:'This word is used very often every day.'},
   relatedTitle:'Passive voice family',
   related:[
    {ja:'AはBにVられる',meaning:'direct passive (G114)'},
    {ja:'AはBに物[もの]をVられる',meaning:'affected-person passive (G115)'},
    {ja:'使役形[しえきけい]',meaning:'causative form (G120)'},
   ],
  },
  practiceLead:'Form 受身形[うけみけい] by verb group (remember う→わ in Group 1, する→される, and 来[く]る→来[こ]られる), then conjugate it like a Group 2 verb.',
 },

 G114:{
  id:'G114',
  strandLabel:'Verb Forms & Voice · Direct Passive (AはBにVられる)',
  meaning:{
   heading:'Describe an event where someone is directly acted upon by another person.',
   lead:'Mika was praised by her teacher, or you were invited to dinner by a friend? To tell the event from **the recipient’s viewpoint (A)**, use Unit 17’s core particle map: ==Aは Bに V受身形[うけみけい]==! **は** marks the recipient, and **に** marks **the doer** (“by B”).',
   visual:{
    mode:'perspective',
    actorRole:'Doer / Agent (Bに)',
    actorJa:'先生[せんせい]に',
    actorSub:'The one performing the action (by the teacher)',
    actionJa:'==ほめられました==',
    actionLabel:'Passive verb (受身形[うけみけい])',
    targetRole:'Topic / Recipient (Aは)',
    targetJa:'ミカさんは',
    targetSub:'The one receiving the action (Mika)',
   },
   breakdownTitle:'Sentence breakdown · Aは (recipient) + Bに (agent) + V受身形',
   tokens:[
    {ja:'ミカさんは',role:'Recipient / Topic (Aは)',literal:'Mika'},
    {ja:'先生[せんせい]==に==',role:'Doer / Agent (Bに)',literal:'by the teacher',focus:true},
    {ja:'==ほめられました==',role:'Past passive verb',literal:'was praised',focus:true},
   ],
   contextSignals:['Aは Bに Vられる','先生[せんせい]にほめられました','友達[ともだち]に誘[さそ]われました','母[はは]にしかられました'],
  },
  formation:{
   heading:'Mark the recipient with は, the agent with に, and use a passive verb.',
   lead:'Anti-flip rule for JLPT N4: whenever you see ==Aは Bに V受身形[うけみけい]==, read **A = acted UPON**, **B = the DOER**! Example: `ミカさんは先生[せんせい]に==ほめられました==` = **Mika** was praised, **the teacher** did the praising! Swapping `は` and `に` flips the meaning completely!',
   chainTitle:'Active: Bが Aを V → Passive: Aは Bに V受身形',
   chainKind:'transform',
   steps:[
    {form:'Active: 先生[せんせい]が ミカさんを ほめました',label:'Doer = 先生[せんせい] · Recipient = ミカさん'},
    {form:'Flip viewpoint: ミカさんは + 先生[せんせい]に',label:'Recipient takes は · Doer takes に'},
    {form:'==ミカさんは先生[せんせい]にほめられました==',label:'Convert to passive first, then adjust tense!',focus:true},
   ],
   tables:[
    {
     heading:'Most common direct passive verbs in JLPT N4',
     headers:['Active → Passive','Example sentence','Meaning'],
     rows:[
      {
       cells:['ほめる → ==ほめられる==','私[わたし]は先生[せんせい]に==ほめられました==。','I **was praised** by the teacher.'],
       jaCols:[0,1],
       badge:{text:'Positive',tone:'mint'},
      },
      {
       cells:['誘[さそ]う → ==誘[さそ]われる==','友達[ともだち]に映画[えいが]に==誘[さそ]われました==。','I **was invited** to a movie by a friend.'],
       jaCols:[0,1],
       badge:{text:'Neutral/Happy',tone:'sky'},
      },
      {
       cells:['しかる → ==しかられる==','宿題[しゅくだい]を忘[わす]れて、先生[せんせい]に==しかられました==。','I forgot my homework and **was scolded** by the teacher.'],
       jaCols:[0,1],
       badge:{text:'Scolded',tone:'sand'},
      },
      {
       cells:['呼[よ]ぶ → ==呼[よ]ばれる==','受付[うけつけ]で名前[なまえ]を==呼[よ]ばれました==。','My name **was called** at the reception desk.'],
       jaCols:[0,1],
      },
     ],
    },
   ],
   constraintNote:'**Convert to passive BEFORE setting tense!** Learners often write `Aは Bに` correctly yet leave the verb in active past (`ほめました`)! Follow the strict order: **passive first (`ほめられる`) → then polite/past (`ほめられました`)**!',
   qa:[
    {speaker:'A',ja:'きょうの発表[はっぴょう]、とても上手[じょうず]でしたね！',translation:'Your presentation today was fantastic!'},
    {speaker:'B',ja:'ありがとうございます！部長[ぶちょう]にも==ほめられて==、本当[ほんとう]にうれしかったです。',translation:'Thank you! I was praised by the department manager too, so I was really happy.'},
   ],
  },
  examples:{
   heading:'Natural for personal stories where you (or one main character) stay the consistent center of the narrative.',
   lead:'In Japanese, bouncing subjects back and forth mid-paragraph sounds choppy—use **AはBにVられる** so `私[わたし]` remains the smooth topic from start to finish!',
   sentence:{
    label:'Sentence · Being invited by a coworker',
    ja:'先月[せんげつ]、同僚[どうりょう]に登山[とざん]に==誘[さそ]われました==。',
    translation:'Last month I was invited to go hiking by a coworker.',
    note:'同僚[どうりょう]に (agent) + 誘[さそ]う → 誘[さそ]われました (う → わ + れる!).',
   },
   dialogue:{
    label:'Dialogue · Being asked for directions by a traveler',
    turns:[
     {speaker:'A',ja:'昨日[きのう]、駅[えき]で外国人[がいこくじん]に道[みち]を==聞[き]かれた==んだよ。',translation:'Yesterday a foreign visitor asked me for directions at the station.'},
     {speaker:'B',ja:'へえ、ちゃんと教[おし]えてあげられた？',translation:'Oh nice—were you able to explain the way?'},
    ],
    note:'外国人[がいこくじん]に (agent) + 聞[き]く → 聞[き]かれた (casual past passive).',
   },
   reading:{
    label:'Short reading · A memorable first day at a new company',
    ja:'今日[きょう]は新[あたら]しい会社[かいしゃ]での最初[さいしょ]の日[ひ]でした。朝[あさ]はとても緊張[きんちょう]していましたが、先輩[せんぱい]に笑顔[えがお]で==迎[むか]えられて==安心[あんしん]しました。昼休[ひるやす]みにはチームのみんなにランチに==誘[さそ]われ==、夕方[ゆうがた]には上司[じょうし]に「丁寧[ていねい]な仕事[しごと]だね」と==ほめられました==。',
    translation:'Today was my first day at my new company. I was really nervous in the morning, yet felt relieved when I was welcomed with a smile by my senior colleague. At lunchtime I was invited to lunch by the whole team, and in the evening I was praised by my boss: “Careful work!”',
    note:'迎[むか]えられて, 誘[さそ]われ, and ほめられました keep the entire story flowing from “my” perspective!',
   },
   comparison:{
    heading:'Comparison · Active vs Direct Passive (AはBにVられる)',
    columns:[
     {label:'Passive (Aは Bに Vられる)',tone:'mint'},
     {label:'Active (Bが Aを V)',tone:'sky'},
    ],
    rows:[
     {aspect:'Topic focus',cells:['**A** (recipient of the action)','**B** (performer of the action)']},
     {aspect:'Doer marker',cells:['**Bに** (`先生[せんせい]に`)','**Bが / は** (`先生[せんせい]が`)']},
     {aspect:'Example',ja:true,cells:['ミカさんは先生[せんせい]==にほめられました==。','先生[せんせい]がミカさん==をほめました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Don’t forget to put the verb into passive after writing Aは Bに!',
     wrong:'ミカさんは先生[せんせい]にほめました。',
     right:'ミカさんは先生[せんせい]に==ほめられました==。',
     reason:'`ほめました` is **active**! Once Mika is the recipient (`は`) and the teacher is the agent (`に`), the verb must be **ほめられました**.',
    },
    {
     kind:'boundary',
     badge:'Don’t swap は and に—Aは receives the action, Bに performs it!',
     wrong:'先生[せんせい]はミカさんにほめられました。（when meaning Mika was praised by the teacher）',
     right:'==ミカさんは==先生[せんせい]==に==ほめられました。',
     reason:'`先生[せんせい]はミカさんにほめられました` means **the teacher** was praised by Mika! Always double-check who gets `は` and who gets `に`.',
    },
   ],
  },
  writing:{
   heading:'Describe a time when you were praised, invited, scolded, or asked something by someone using AはBにVられました!',
   prompt:'Write 1–2 sentences using （私[わたし]は） + （agent）に + V受身形[うけみけい]ました.',
   starter:'（time）、（agent）==に==（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'先生[せんせい]にほめられました',meaning:'was praised by the teacher'},
    {ja:'友達[ともだち]に誘[さそ]われました',meaning:'was invited by a friend'},
    {ja:'母[はは]にしかられました',meaning:'was scolded by Mom'},
    {ja:'先輩[せんぱい]に頼[たの]まれました',meaning:'was asked by a senior'},
    {ja:'道[みち]を聞[き]かれました',meaning:'was asked for directions'},
   ],
   placeholder:'Write your direct passive sentence AはBにVられる…',
   rubric:[
    'Marks the recipient as topic (は) and the agent with に.',
    'Converts the verb to passive form before adding polite/past endings.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Aは（recipient）+ B==に==（doer）+ ==V受身形[うけみけい]==',isJa:true},
    {key:'Who did it?',value:'Always **Bに** (“by B”)!'},
    {key:'Order',value:'Dictionary → **Passive (`〜られる`)** → Tense (`〜られました`)'},
    {key:'Key verbs',value:'ほめられる · しかられる · 誘[さそ]われる · 頼[たの]まれる',isJa:true},
   ],
   exceptionTitle:'Verify who gets は and who gets に!',
   exceptionBody:'`Aは Bに ほめられました` = **A** was praised by **B**. Don’t swap `は`/`に` or leave the verb active (`ほめました`)!',
   reminder:{ja:'昨日[きのう]、友達[ともだち]==に==映画[えいが]に==誘[さそ]われました==。',translation:'Yesterday I was invited to a movie by a friend.'},
   relatedTitle:'Passive pattern family',
   related:[
    {ja:'受身形[うけみけい]',meaning:'forming passive verbs (G113)'},
    {ja:'AはBに物[もの]をVられる',meaning:'affected-person passive (G115)'},
    {ja:'受身[うけみ] vs 〜てもらう',meaning:'passive vs receiving help (G119)'},
   ],
  },
  practiceLead:'Mark the recipient with は, the agent with に, and convert the verb to passive before adjusting tense.',
 },

 G115:{
  id:'G115',
  strandLabel:'Verb Forms & Voice · Affected-Person Passive (AはBに物をVられる)',
  meaning:{
   heading:'Express being negatively affected when someone acts on your belongings or around you.',
   lead:'Had your foot stepped on in a packed train, your cake eaten by your sibling, or your umbrella taken? In Japanese, **YOU stay the topic (`私[わたし]は`)** and your belonging keeps **を**: ==Aは Bに 物[もの]を V受身形[うけみけい]==! This signature Japanese pattern (indirect / adversative passive) instantly conveys **“ugh, I got hit with the consequences!”**',
   visual:{
    mode:'perspective',
    actorRole:'Doer (Bに)',
    actorJa:'弟[おとうと]に',
    actorSub:'Acts on A’s belonging',
    actionJa:'ケーキを==食[た]べられました==',
    actionLabel:'A’s belonging (を!) + passive V',
    targetRole:'Affected person (Aは)',
    targetJa:'私[わたし]は',
    targetSub:'Feels the annoyance / loss',
   },
   breakdownTitle:'Sentence breakdown · Aは (affected) + Bに (doer) + 物を + V受身形',
   tokens:[
    {ja:'私[わたし]は',role:'Affected person (Aは)',literal:'I'},
    {ja:'弟[おとうと]==に==',role:'Doer (Bに)',literal:'by my younger brother',focus:true},
    {ja:'ケーキ==を==食[た]べられました',role:'Belonging (を!) + passive',literal:'had my cake eaten',focus:true},
   ],
   contextSignals:['Aは Bに 物[もの]を Vられる','足[あし]を踏[ふ]まれました (had foot stepped on)','雨[あめ]に降[ふ]られました (got rained on!)','ケーキを食[た]べられました'],
  },
  formation:{
   heading:'Combine affected person は, doer に, affected item を, and a passive verb.',
   lead:'Two unique features of ==the affected-person passive== that English lacks: **(1)** Your belonging or body part **KEEPS particle **==を== (`足[あし]==を==踏[ふ]まれた`, `傘[かさ]==を==取[と]られた`)—do NOT change it to `が` when A is the topic! **(2)** Even **intransitive verbs** can become passive when they inconvenience you (`雨[あめ]に==降[ふ]られた==` = “got caught in the rain”, `赤[あか]ちゃんに==泣[な]かれた==` = “had a baby cry on me all night”)!',
   chainTitle:'Aは（affected）+ Bに（doer）+ 物を（keep を!）+ V受身形',
   chainKind:'formula',
   steps:[
    {form:'私[わたし]は（Aは）',label:'Person feeling the impact / trouble'},
    {form:'Bに（doer）+ 物[もの]を（A’s item）',label:'に = doer · を = item/body part affected'},
    {form:'==＋ V受身形[うけみけい]==',label:'足[あし]を踏[ふ]まれた · 傘[かさ]を取[と]られた',focus:true},
   ],
   tables:[
    {
     heading:'Variations of the affected-person passive in JLPT N4',
     headers:['Type','Example sentence','Nuance'],
     rows:[
      {
       cells:['1. Body part / item (を!)','満員[まんいん]電車[でんしゃ]で、隣[となり]の人[ひと]に==足[あし]を踏[ふ]まれました==。','I had my foot stepped on by the person next to me on a crowded train.'],
       jaCols:[1],
       badge:{text:'物[もの]を Vられる',tone:'mint'},
      },
      {
       cells:['2. Privacy / belonging touched','妹[いもうと]に私[わたし]の日記[にっき]を==読[よ]まれてしまいました==。','My little sister ended up reading my diary (annoyed!).'],
       jaCols:[1],
       badge:{text:'Bothered!',tone:'sky'},
      },
      {
       cells:['3. Intransitive passive (N4 bonus!)','傘[かさ]を持[も]っていないときに、急[きゅう]に==雨[あめ]に降[ふ]られました==。','I got caught in a sudden downpour without an umbrella (inconvenienced!).'],
       jaCols:[1],
       badge:{text:'雨[あめ]に降[ふ]られる',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Do NOT use this pattern for favors you are grateful for!** Because `Aは Bに 物[もの]を Vられる` carries an **annoyed / inconvenienced** edge, if a friend kindly fixed your bike, NEVER say `自転車[じてんしゃ]を直[なお]されました` (sounds irritated!)—use **〜てもらいました** (`自転車[じてんしゃ]を==直[なお]してもらいました==`, G119)!',
   qa:[
    {speaker:'A',ja:'あれ、すごく濡[ぬ]れていますね。大丈夫[だいじょうぶ]ですか。',translation:'Whoa, you’re soaked! Are you okay?'},
    {speaker:'B',ja:'駅[えき]から歩[ある]いている途中[とちゅう]で、急[きゅう]に==雨[あめ]に降[ふ]られてしまった==んです。',translation:'On my walk back from the station, I got caught in a sudden rainstorm.'},
   ],
  },
  examples:{
   heading:'Vivid and expressive for venting about everyday bad luck—commutes, siblings, and sudden weather.',
   lead:'This pattern frequently teams up with **〜てしまいました** (`傘[かさ]を取[と]られてしまいました`) to highlight the “what rotten luck!” feeling.',
   sentence:{
    label:'Sentence · Having your umbrella taken',
    ja:'コンビニの前[まえ]で、誰[だれ]かに==傘[かさ]を取[と]られてしまいました==。',
    translation:'Someone took my umbrella right in front of the convenience store.',
    note:'誰[だれ]かに (doer) + 傘[かさ]を (keeps を!) + 取[と]られる → 取[と]られてしまいました.',
   },
   dialogue:{
    label:'Dialogue · Losing sleep because of a noisy neighbor',
    turns:[
     {speaker:'A',ja:'今日[きょう]、眠[ねむ]そうだね。ゆうべ遅[おそ]かったの？',translation:'You look super sleepy today. Stay up late last night?'},
     {speaker:'B',ja:'うん、夜中[よなか]に隣[となり]の部屋[へや]の人[ひと]に大[おお]きい声[こえ]で==騒[さわ]がれて==、全然[ぜんぜん]眠[ねむ]れなかったんだ。',translation:'Yeah, the person in the next room was making a racket in the middle of the night, so I couldn’t sleep at all.'},
    ],
    note:'隣[となり]の人[ひと]に騒[さわ]がれて (intransitive passive) instantly expresses being bothered!',
   },
   reading:{
    label:'Short reading · A string of bad luck on the morning commute',
    ja:'今朝[けさ]は本当[ほんとう]にツイていませんでした。家[いえ]を出[で]たすぐ後[あと]で==雨[あめ]に降[ふ]られ==、急[いそ]いで乗[の]った電車[でんしゃ]では前[まえ]の人[ひと]に==足[あし]を踏[ふ]まれました==。さらに会社[かいしゃ]の近[ちか]くで、車[くるま]に水[みず]を==かけられてしまいました==。こんな日[ひ]は早[はや]く帰[かえ]って休[やす]みたいです。',
    translation:'I had the worst luck this morning. Right after leaving home I got caught in the rain, and on the train I rushed onto, the person in front of me stepped on my foot. On top of that, near the office a car splashed water on me. On a day like this I just want to go home early and rest.',
    note:'Three adversative passives in a row (`雨[あめ]に降[ふ]られ`, `足[あし]を踏[ふ]まれました`, `水[みず]をかけられてしまいました`) keep the story anchored on “me.”',
   },
   comparison:{
    heading:'Comparison · AはBに物[もの]をVられる (Inconvenienced) vs AはBに物[もの]をVてもらう (Helped)',
    columns:[
     {label:'AはBに物[もの]をVられる (G115)',tone:'mint'},
     {label:'AはBに物[もの]をVてもらう (G119)',tone:'sky'},
    ],
    rows:[
     {aspect:'A’s feeling',cells:['**Annoyed / inconvenienced / unwanted**','**Grateful / helped / benefited**']},
     {aspect:'Typical scenes',cells:['Foot stepped on, cake eaten, umbrella taken, rained on','Bike repaired, photo taken, essay corrected']},
     {aspect:'Example',ja:true,cells:['弟[おとうと]にパソコンを==壊[こわ]されました==。','兄[あに]にパソコンを==直[なお]してもらいました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'A’s belonging MUST keep particle を (don’t change it to が when A is topic)!',
     wrong:'私[わたし]は満員[まんいん]電車[でんしゃ]で足[あし]が踏[ふ]まれました。',
     right:'私[わたし]は満員[まんいん]電車[でんしゃ]で==足[あし]を踏[ふ]まれました==。',
     reason:'When **私[わたし]は** is the topic, your body part or item (`足[あし]`, `傘[かさ]`, `財布[さいふ]`) keeps **を** (`足[あし]を踏[ふ]まれました`).',
    },
    {
     kind:'boundary',
     badge:'Don’t swap the agent particle に and object particle を!',
     wrong:'私[わたし]はケーキに弟[おとうと]を食[た]べられました。',
     right:'私[わたし]は==弟[おとうと]にケーキを==食[た]べられました。',
     reason:'The doer always takes **に** (`弟[おとうと]に`) and the affected belonging takes **を** (`ケーキを`)—swapping them means “my brother got eaten by a cake”!',
    },
   ],
  },
  writing:{
   heading:'Share one small piece of bad luck you’ve experienced (getting rained on, having an item taken, getting stepped on) using AはBに物[もの]をVられました!',
   prompt:'Write 1–2 sentences using （doer）に（your belonging）を + V受身形[うけみけい]ました.',
   starter:'（place / time）、（doer）==に==（物[もの]）==を==（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'足[あし]を踏[ふ]まれました',meaning:'had my foot stepped on'},
    {ja:'傘[かさ]を取[と]られました',meaning:'had my umbrella taken'},
    {ja:'ケーキを食[た]べられました',meaning:'had my cake eaten'},
    {ja:'雨[あめ]に降[ふ]られました',meaning:'got caught in the rain'},
    {ja:'名前[なまえ]を間違[まちが]えられました',meaning:'had my name misstated'},
   ],
   placeholder:'Write your affected-person passive sentence…',
   rubric:[
    'Marks the doer with に and the affected belonging/body part with を.',
    'Used for an annoying or inconvenient event (not a grateful favor).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Aは + B==に== + 物[もの]==を== + ==V受身形[うけみけい]==',isJa:true},
    {key:'Object marker',value:'A’s belonging **MUST keep を** (`傘[かさ]を取[と]られた`)',isJa:true},
    {key:'Intransitive',value:'==雨[あめ]に降[ふ]られた== (rained on) · 赤[あか]ちゃんに泣[な]かれた',isJa:true},
    {key:'Not favors!',value:'For helpful favors → use ==〜てもらう== (G119)',isJa:true},
   ],
   exceptionTitle:'Never use for favors you appreciate!',
   exceptionBody:'`友達[ともだち]に自転車[じてんしゃ]を直[なお]されました` sounds annoyed! When grateful, say **直[なお]してもらいました**.',
   reminder:{ja:'満員[まんいん]電車[でんしゃ]で隣[となり]の人[ひと]==に足[あし]を踏[ふ]まれました==。',translation:'On the crowded train, the person next to me stepped on my foot.'},
   relatedTitle:'Passive & viewpoint family',
   related:[
    {ja:'AはBにVられる',meaning:'direct passive (G114)'},
    {ja:'受身[うけみ] vs 〜てもらう',meaning:'choosing passive vs help (G119)'},
    {ja:'〜てしまう',meaning:'unintended / unfortunate result'},
   ],
  },
  practiceLead:'Use Aは Bに 物[もの]を V受身形[うけみけい] (keeping を on A’s item!) when someone’s action on your belonging or around you affects you negatively.',
 },

 G116:{
  id:'G116',
  strandLabel:'Verb Forms & Voice · Creators & Agents (によってVられる)',
  meaning:{
   heading:'Credit the creator, designer, or inventor of a work in the passive voice.',
   lead:'“This famous painting **was painted by** a legendary artist,” or “This bridge **was designed by** a Japanese architect”! When a **work or creation** is the topic (`この絵[え]は`), Japanese credits its creator with ==Bによって V受身形[うけみけい]== rather than plain `に`, keeping the tone formal and objective!',
   visual:{
    mode:'perspective',
    actorRole:'Creator / Designer (Bによって)',
    actorJa:'有名[ゆうめい]な建築家[けんちくか]によって',
    actorSub:'The person who created or designed it',
    actionJa:'==設計[せっけい]されました==',
    actionLabel:'Creation passive verb (受身形[うけみけい])',
    targetRole:'Work / Creation (Aは)',
    targetJa:'この美術館[びじゅつかん]は',
    targetSub:'Spotlighted topic of the sentence',
   },
   breakdownTitle:'Sentence breakdown · Aは (work) + Bによって (creator) + V受身形',
   tokens:[
    {ja:'この美術館[びじゅつかん]は',role:'Work / Building (Aは)',literal:'this art museum'},
    {ja:'有名[ゆうめい]な建築家[けんちくか]==によって==',role:'Creator / Architect',literal:'by a famous architect',focus:true},
    {ja:'==設計[せっけい]されました==',role:'Passive verb (never active!)',literal:'was designed',focus:true},
   ],
   contextSignals:['Aは Bによって V受身形[うけみけい]','〜によって書[か]かれました','〜によって作[つく]られました','〜によって発見[はっけん]されました'],
  },
  formation:{
   heading:'Mark the work with は, credit the creator with によって, and use a passive verb.',
   lead:'Why ==によって== instead of `に`? Because `この本[ほん]は田中[たなか]さんに書[か]かれました` can sound oddly personal or emotional, whereas ==によって== cleanly and objectively credits a **creator, author, inventor, architect, or organizer** (`書[か]かれる`, `描[か]かれる`, `設計[せっけい]される`, `発明[はつめい]される`, `建[た]てられる`)!',
   chainTitle:'Aは（work/discovery）+ B（creator）+ によって + V受身形',
   chainKind:'formula',
   steps:[
    {form:'この絵[え]は · この橋[はし]は · 電球[でんきゅう]は',label:'Artwork, building, invention, or rule'},
    {form:'有名[ゆうめい]な画家[がか] · 科学者[かがくしゃ] + ==によって==',label:'Creator / inventor / architect'},
    {form:'==描[か]かれました · 発明[はつめい]されました==',label:'Verb must be in passive form!',focus:true},
   ],
   tables:[
    {
     heading:'Classic work + passive verb pairs with 〜によって',
     headers:['Domain','Example sentence','Passive verb'],
     rows:[
      {
       cells:['Literature / Books','この小説[しょうせつ]は百年[ひゃくねん]前[まえ]に有名[ゆうめい]な作家[さっか]==によって書[か]かれました==。','書[か]く → ==書[か]かれる=='],
       jaCols:[1,2],
       badge:{text:'Writing',tone:'mint'},
      },
      {
       cells:['Architecture / Art','この公園[こうえん]は市民[しみん]の協力[きょうりょく]==によって作[つく]られました==。','作[つく]る → ==作[つく]られる=='],
       jaCols:[1,2],
       badge:{text:'Architecture',tone:'sky'},
      },
      {
       cells:['Science / History','この薬[くすり]は多[おお]くの学者[がくしゃ]==によって開発[かいはつ]されました==。','開発[かいはつ]する → ==開発[かいはつ]される=='],
       jaCols:[1,2],
       badge:{text:'Discovery',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Never use によって for everyday personal interactions!** Being praised by a teacher, invited by a friend, or stepped on in a train MUST use **に** (`先生[せんせい]==に==ほめられました`, NEVER `先生[せんせい]によってほめられました` ×)! Reserve **によって** for **creators of works, buildings, inventions, or large-scale historical changes**!',
   qa:[
    {speaker:'A',ja:'わあ、とてもユニークな形[かたち]の図書館[としょかん]ですね！',translation:'Wow, what a unique-looking library!'},
    {speaker:'B',ja:'ええ、世界[せかい]的[てき]な建築家[けんちくか]==によって設計[せっけい]された==んですよ。',translation:'Yes, it was designed by a world-famous architect.'},
   ],
  },
  examples:{
   heading:'Seen everywhere on museum plaques, historic travel guides, encyclopedias, and formal news articles.',
   lead:'Note that outside passive clauses, `によって` can also mean “depending on” (`国[くに]によって違[ちが]う`) or “by means of”—here, its hallmark is pairing directly with **V受身形[うけみけい]**!',
   sentence:{
    label:'Sentence · Reading a gallery plaque',
    ja:'この絵[え]は、十九[じゅうきゅう]世紀[せいき]のフランス人[じん]画家[がか]==によって描[か]かれました==。',
    translation:'This painting was painted by a 19th-century French artist.',
    note:'この絵[え]は (work topic) + 画家[がか]によって (creator) + 描[か]く → 描[か]かれました (passive!).',
   },
   dialogue:{
    label:'Dialogue · A tour guide explaining a historic bridge',
    turns:[
     {speaker:'A',ja:'この古[ふる]い石[いし]の橋[はし]は、いつごろできたんですか。',translation:'Around when was this old stone bridge built?'},
     {speaker:'B',ja:'江戸[えど]時代[じだい]に地元[じもと]の職人[しょくにん]たち==によって建[た]てられた==そうですよ。',translation:'I heard it was built in the Edo period by local craftspeople.'},
    ],
    note:'建[た]てる (Group 2) → 建[た]てられた pairs cleanly with 職人[しょくにん]たちによって.',
   },
   reading:{
    label:'Short reading · Visiting a science museum',
    ja:'先週[せんしゅう]の土曜日[どようび]、科学[かがく]博物館[はくぶつかん]へ行[い]きました。展示[てんじ]コーナーには、私[わたし]たちの生活[せいかつ]を変[か]えたたくさんの道具[どうぐ]が紹介[しょうかい]されていました。電話[でんわ]や飛行機[ひこうき]がどんな人[ひと]==によって発明[はつめい]された==のかを知[し]ることができ、とても勉強[べんきょう]になりました。',
    translation:'Last Saturday I visited the science museum. In the exhibition hall, many tools that changed our lives were on display. I got to learn what kinds of people invented the telephone and the airplane, and it was deeply educational.',
    note:'どんな人[ひと]によって発明[はつめい]されたのか shows an embedded question with によって＋passive.',
   },
   comparison:{
    heading:'Comparison · Bによって Vられる (Creator of a work) vs Bに Vられる (Personal interaction)',
    columns:[
     {label:'Bによって Vられる (G116)',tone:'mint'},
     {label:'Bに Vられる (G114 / G115)',tone:'sky'},
    ],
    rows:[
     {aspect:'Topic (Aは)',cells:['**Artwork, building, invention, book, system**','**Person directly experiencing an event**']},
     {aspect:'Role of B',cells:['**Creator, designer, inventor, organizer**','Everyday personal doer']},
     {aspect:'Example',ja:true,cells:['この曲[きょく]はモーツァルト==によって作[つく]られた==。','私[わたし]は先生[せんせい]==にほめられた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'When the creation is topic (この小説は), the verb MUST be passive (never active)!',
     wrong:'この小説[しょうせつ]は夏目[なつめ]漱石[そうせき]によって書[か]きました。',
     right:'この小説[しょうせつ]は夏目[なつめ]漱石[そうせき]==によって書[か]かれました==。',
     reason:'Because `この小説[しょうせつ]` was **written** (it didn’t write itself!), the verb must be passive **書[か]かれました**, not active `書[か]きました`!',
    },
    {
     kind:'boundary',
     badge:'Never use によって for everyday personal events—use に!',
     wrong:'私[わたし]は母[はは]によってしかられました。',
     right:'私[わたし]は母[はは]==に==しかられました。',
     reason:'Being praised, scolded, invited, or stepped on is personal everyday interaction—always use **に**, not `によって`!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences about a famous book, movie, song, or landmark and who created it using AはBによってVられました!',
   prompt:'Write 1–2 sentences using （work）は（creator）によって + V受身形[うけみけい]ました.',
   starter:'この（work / landmark）は（creator）==によって==（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'〜によって書[か]かれました',meaning:'was written by…'},
    {ja:'〜によって作[つく]られました',meaning:'was made by…'},
    {ja:'〜によって描[か]かれました',meaning:'was painted by…'},
    {ja:'〜によって建[た]てられました',meaning:'was built by…'},
    {ja:'〜によって発明[はつめい]されました',meaning:'was invented by…'},
   ],
   placeholder:'Write your creation & creator sentence with 〜によってVられる…',
   rubric:[
    'Places the work/result as topic (は) and credits the creator with によって.',
    'Uses an accurate passive verb form (never active).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Aは（work）+ B==によって==（creator）+ ==V受身形[うけみけい]==',isJa:true},
    {key:'Key verbs',value:'書[か]かれる · 描[か]かれる · 作[つく]られる · 建[た]てられる · 発明[はつめい]される',isJa:true},
    {key:'Work = passive!',value:'この絵[え]は〜によって==描[か]かれた== (never 描[か]いた!)',isJa:true},
    {key:'vs に',value:'Personal events (`ほめられる`) always stay ==に==!'},
   ],
   exceptionTitle:'For creators/inventors, not personal chats!',
   exceptionBody:'Use **によって** for artworks, buildings, and discoveries. For being praised, scolded, or stepped on, always use **に**!',
   reminder:{ja:'この映画[えいが]は有名[ゆうめい]な監督[かんとく]==によって作[つく]られました==。',translation:'This movie was directed/made by a famous director.'},
   relatedTitle:'Passive & agent family',
   related:[
    {ja:'AはBにVられる',meaning:'direct personal passive (G114)'},
    {ja:'〜と言[い]われている',meaning:'widely said that… (G117)'},
    {ja:'〜について',meaning:'about / regarding a topic (G137)'},
   ],
  },
  practiceLead:'Use Aは Bによって V受身形[うけみけい] to credit the creator, designer, or inventor of a work or achievement, keeping the verb strictly in passive form.',
 },

 G117:{
  id:'G117',
  strandLabel:'Information & Sentence Structure · Widely Held Beliefs (と言われている)',
  meaning:{
   heading:'Report widely held beliefs, reputations, or traditions.',
   lead:'“It is said that drinking water in the morning is good for your health,” or “This mountain is said to be the prettiest in autumn”! When reporting **general public opinion or tradition** rather than one specific person’s words, pair a plain clause with passive-progressive ==〜と言[い]われている== (**と言[い]われています**)!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Widely held belief (普通形)',
    leftJa:'朝[あさ]ごはんは健康[けんこう]にいい',
    leftSub:'Breakfast is good for health',
    bridgeJa:'==と==',
    bridgeLabel:'Quotation particle',
    rightLabel:'General passive state',
    rightJa:'==言[い]われています==。',
    rightSub:'It is widely said.',
   },
   breakdownTitle:'Sentence breakdown · 普通形 clause + と + 言われています',
   tokens:[
    {ja:'朝[あさ]ごはんは健康[けんこう]にいい',role:'General belief (普通形[ふつうけい])',literal:'breakfast is good for health'},
    {ja:'==と==',role:'Quotation marker',literal:'that'},
    {ja:'==言[い]われています==',role:'Passive-progressive (言[い]う → 言[い]われる)',literal:'is widely said',focus:true},
   ],
   contextSignals:['普通形[ふつうけい]＋と言[い]われている','N / な-adj だ＋と言[い]われている','昔[むかし]から〜と言[い]われている','日本[にほん]では〜と言[い]われている'],
  },
  formation:{
   heading:'Attach と言[い]われている to the complete plain form.',
   lead:'Watch two common form traps: **(1)** `言[い]う` is a Group 1 verb ending in `う`, so its passive is ==言[い]われる== (`う → わ`, NEVER `言[い]うれる` or `言[い]いられる`!), followed by `ている` to make ==言[い]われている== (“continues to be said”); **(2)** Before `と`, non-past affirmative nouns and な-adjectives **MUST keep **==だ== (`大切[たいせつ]==だ==と言[い]われている`, `有名[ゆうめい]==だ==と言[い]われている`)!',
   chainTitle:'Clause (普通形 · N/な-adj keep だ) + と + 言われている / 言われています',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'体[からだ]にいい · 運[うん]がよくなる'},
    {form:'N / な-adj + ==だ== (non-past)',label:'大切[たいせつ]だ · 有名[ゆうめい]だ (never な!)'},
    {form:'==＋ と言[い]われています==',label:'Is widely said / believed',focus:true},
   ],
   tables:[
    {
     heading:'Three favorite domains of 〜と言[い]われている in JLPT N4 reading',
     headers:['Domain','Example sentence','Meaning'],
     rows:[
      {
       cells:['Health & popular science','睡眠[すいみん]は勉強[べんきょう]にも==大切[たいせつ]だと言[い]われています==。','Sleep is also said to be important for studying.'],
       jaCols:[1],
       badge:{text:'Common wisdom',tone:'mint'},
      },
      {
       cells:['Tradition & folklore','昔[むかし]から、この泉[いずみ]の水[みず]を飲[の]むと==元気[げんき]になると言[い]われています==。','Since olden times, it is said that drinking from this spring brings good health.'],
       jaCols:[1],
       badge:{text:'Tradition',tone:'sky'},
      },
      {
       cells:['Regional reputation','この地域[ちいき]は温泉[おんせん]が==有名[ゆうめい]だと言[い]われています==。','This region is widely said to be famous for its hot springs.'],
       jaCols:[1],
       badge:{text:'Reputation',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Don’t confuse with `〜と言[い]っていた` (G108)!** When relaying what **one specific person** (`田中[たなか]さん`, `先生[せんせい]`) told you earlier, use **〜と言[い]っていました** (G108). Use **〜と言[い]われています** only for **general public beliefs, reputations, or traditions** with no single named speaker!',
   qa:[
    {speaker:'A',ja:'日本[にほん]では、お正月[しょうがつ]にどうしてそばを食[た]べるんですか。',translation:'Why do people in Japan eat soba noodles around New Year’s?'},
    {speaker:'B',ja:'細[ほそ]く長[なが]いそばのように、==長生[ながい]きできると言[い]われている==んですよ。',translation:'It’s said that, like the long thin noodles, you’ll be able to live a long life.'},
   ],
  },
  examples:{
   heading:'A staple of culture essays, health columns, travel guides, and JLPT N4 reading comprehension.',
   lead:'It pairs naturally with framing openers like **昔[むかし]から** (“since long ago”), **一般[いっぱん]的[てき]に** (“in general”), and **日本[にほん]では** (“in Japan…”).',
   sentence:{
    label:'Sentence · Common health belief',
    ja:'緑茶[りょくちゃ]を毎日[まいにち]飲[の]むのは、体[からだ]に==いいと言[い]われています==。',
    translation:'Drinking green tea every day is said to be good for your body.',
    note:'いい (い-adj, no だ) + と言[い]われています expresses popular wisdom.',
   },
   dialogue:{
    label:'Dialogue · Chatting about a local legend while sightseeing',
    turns:[
     {speaker:'A',ja:'この古[ふる]い木[き]の前[まえ]で、みんな写真[しゃしん]を撮[と]っていますね。',translation:'Everyone is taking photos in front of this old tree.'},
     {speaker:'B',ja:'ええ、この木[き]にさわると==幸[しあわ]せになれると言[い]われている==そうですよ。',translation:'Yes—I heard it’s said that touching this tree brings you happiness.'},
    ],
    note:'幸[しあわ]せになれると言[い]われている introduces a local legend.',
   },
   reading:{
    label:'Short reading · Good bedtime habits',
    ja:'よく眠[ねむ]るためには、寝[ね]る一時間[いちじかん]前[まえ]からスマホを見[み]ないほうが==いいと言[い]われています==。また、ぬるめのおふろにゆっくり入[はい]ることも==効果[こうか]的[てき]だと言[い]われています==。私[わたし]も先週[せんしゅう]から試[ため]してみたら、朝[あさ]すっきり起[お]きられるようになりました。',
    translation:'To sleep well, it is said to be better not to look at your phone starting an hour before bed. Taking a slow bath in lukewarm water is also said to be effective. I tried it myself starting last week, and now I can wake up feeling refreshed in the morning.',
    note:'いいと言[い]われています (い-adj) and 効果[こうか]的[てき]だと言[い]われています (な-adj keeping だ!).',
   },
   comparison:{
    heading:'Comparison · 〜と言[い]われている (General belief · G117) vs 〜と言[い]っていた (One person · G108)',
    columns:[
     {label:'〜と言[い]われている (G117)',tone:'mint'},
     {label:'〜と言[い]っていた (G108)',tone:'sky'},
    ],
    rows:[
     {aspect:'Source',cells:['**Society at large / tradition / reputation**','**One specific speaker** (`田中[たなか]さん`, `母[はは]`)']},
     {aspect:'Verb form',cells:['Passive progressive **言[い]われている** (“is said”)','Active past progressive **言[い]っていた** (“said earlier”)']},
     {aspect:'Example',ja:true,cells:['日本[にほん]は安全[あんぜん]だ==と言[い]われている==。','田中[たなか]さんは安全[あんぜん]だ==と言[い]っていた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Passive of 言う is 言われる—and keep だ on N/な-adj!',
     wrong:'朝[あさ]の散歩[さんぽ]は健康[けんこう]に大切[たいせつ]なと言[い]いられています。',
     right:'朝[あさ]の散歩[さんぽ]は健康[けんこう]に==大切[たいせつ]だと言[い]われています==。',
     reason:'Two fixes: **(1)** use `大切[たいせつ]だ` (not `な`!) before `と`, and **(2)** passive of `言[い]う` is **言[い]われる** (う→わ!), never `言[い]いられる`!',
    },
    {
     kind:'boundary',
     badge:'Do not use と言われている to relay one specific person’s words!',
     wrong:'さっき山田[やまだ]さんは明日[あした]休[やす]むと言[い]われています。',
     right:'さっき山田[やまだ]さんは明日[あした]休[やす]む==と言[い]っていました==。',
     reason:'Because a specific individual (`山田[やまだ]さん`) said it, use **と言[い]っていました** (G108), not `と言[い]われている`!',
    },
   ],
  },
  writing:{
   heading:'Write one piece of popular wisdom, a health tip, or a local tradition using 〜と言[い]われています!',
   prompt:'Write 1–2 sentences using 普通形[ふつうけい] (with だ on N/な-adj) + と言[い]われています.',
   starter:'（place / 昔[むかし]から）、（general belief 普通形[ふつうけい]）==と言[い]われています==。',
   aids:[
    {ja:'昔[むかし]から',meaning:'since olden times'},
    {ja:'体[からだ]にいいと言[い]われています',meaning:'is said to be good for the body'},
    {ja:'大切[たいせつ]だと言[い]われています',meaning:'is said to be important'},
    {ja:'有名[ゆうめい]だと言[い]われています',meaning:'is said to be famous'},
    {ja:'幸[しあわ]せになると言[い]われています',meaning:'is said to bring happiness'},
   ],
   placeholder:'Write a general belief or tradition with 〜と言[い]われています…',
   rubric:[
    'Uses complete plain form (including だ on N/な-adj) before と言[い]われている.',
    'Reports a widely held belief, reputation, or tradition (not one specific person’s speech).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==と言[い]われている==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だと言[い]われている== (keep だ!)',isJa:true},
    {key:'Passive form',value:'言[い]う → ==言[い]われる== → ==言[い]われている==',isJa:true},
    {key:'Scope',value:'General belief / tradition (1 speaker → ==と言[い]っていた==)'},
   ],
   exceptionTitle:'Check 言われている & だ!',
   exceptionBody:'Passive of `言[い]う` is **言[い]われる** (う→わ!), and before `と` keep **だ** (`大切[たいせつ]だと言[い]われています`), not `な`!',
   reminder:{ja:'早起[はやお]きは健康[けんこう]に==いいと言[い]われています==。',translation:'Waking up early is said to be good for your health.'},
   relatedTitle:'Passive & general reporting family',
   related:[
    {ja:'〜と言[い]っていた',meaning:'relaying 1 person’s words (G108)'},
    {ja:'〜によってVられる',meaning:'creator passive (G116)'},
    {ja:'〜によると',meaning:'according to a source (G138)'},
   ],
  },
  practiceLead:'Use complete plain form (including だ on N/な-adj) + と言[い]われている to report widely held beliefs, reputations, or traditions.',
 },

 G118:{
  id:'G118',
  strandLabel:'Verb Forms & Voice · Passive Negative & Past (〜られない／〜られた)',
  meaning:{
   heading:'Make passive verbs negative and past in plain or polite style.',
   lead:'“I **wasn’t chosen** as team rep,” or “That proposal **wasn’t accepted** yesterday” — once a verb is in passive form (`選[えら]ばれる`, `見[み]られる`), the best news in N4 is that **100% of passive verbs conjugate like Group 2 (ichidan) verbs**! Simply drop `る` and attach `ない / た / なかった / ません / ませんでした`!',
   beforeAfter:{
    beforeLabel:'Positive non-past passive (選ばれます)',
    beforeText:'代表[だいひょう]に選[えら]ばれます。',
    beforeIsJapanese:true,
    beforeSub:'Will be selected as representative.',
    afterLabel:'Negative past passive (選ばれませんでした)',
    afterJa:'残念[ざんねん]ながら、今回[こんかい]は代表[だいひょう]に==選[えら]ばれませんでした==。',
    afterSub:'Unfortunately, I wasn’t selected as representative this time.',
   },
   breakdownTitle:'Step breakdown · passive verb (drop る!) + Group 2 endings',
   tokens:[
    {ja:'選[えら]ばれ',role:'Passive stem (drop る!)',literal:'be selected (stem)'},
    {ja:'==ません==',role:'Polite negative',literal:'not',focus:true},
    {ja:'==でした==',role:'Past tense',literal:'(past)',focus:true},
   ],
   contextSignals:['〜られない / 〜られません','〜られた / 〜られました','〜られなかった / 〜られませんでした','Drop る like Group 2!'],
  },
  formation:{
   heading:'Drop the final る from the passive verb, then add negative or past endings.',
   lead:'No matter whether the base verb was Group 1 (`選[えら]ぶ`), Group 2 (`見[み]る`), or Group 3 (`する / 来[く]る`), **once it is passive, simply strip off the final `る`**! Never leave `る` stranded inside (`選[えら]ばれるなかった` × → **選[えら]ばれなかった** ✓)!',
   chainTitle:'Passive V (〜れる / 〜られる) → drop る → + ない / た / なかった / ませんでした',
   chainKind:'transform',
   steps:[
    {form:'選[えら]ばれる · 使[つか]われる · 開催[かいさい]される',label:'Plain dictionary passive'},
    {form:'選[えら]ばれ · 使[つか]われ · 開催[かいさい]され',label:'Drop る (pure Group 2!)'},
    {form:'==選[えら]ばれない · 選[えら]ばれた · 選[えら]ばれなかった==',label:'Negative · Past · Negative past',focus:true},
   ],
   tables:[
    {
     heading:'4-cell passive matrix (`選[えら]ばれる` · plain & polite)',
     headers:['Tense & Polarity','Plain form','Polite form'],
     rows:[
      {
       cells:['Non-past (+)','==選[えら]ばれる==','==選[えら]ばれます=='],
       jaCols:[1,2],
       badge:{text:'(+) Present/Future',tone:'mint'},
      },
      {
       cells:['Non-past (−)','==選[えら]ばれない==','==選[えら]ばれません=='],
       jaCols:[1,2],
       badge:{text:'(−) Not / Won’t be',tone:'sky'},
      },
      {
       cells:['Past (+)','==選[えら]ばれた==','==選[えら]ばれました=='],
       jaCols:[1,2],
       badge:{text:'(+) Was',tone:'mint'},
      },
      {
       cells:['Past (−)','==選[えら]ばれなかった==','==選[えら]ばれませんでした=='],
       jaCols:[1,2],
       badge:{text:'(−) Wasn’t',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Classic JLPT N4 distinction — Active (−) vs Passive (−)!** Don’t misread **選[えら]びませんでした** (“I **didn’t choose**” — active!) for **選[えら]ばれませんでした** (“I **wasn’t chosen**” — passive!). Also track tense: **使[つか]われない** (isn’t used) vs **使[つか]われなかった** (wasn’t used)!',
   qa:[
    {speaker:'A',ja:'昨日[きのう]の雨[あめ]で、試合[しあい]はどうなりましたか。',translation:'What happened to the match with yesterday’s rain?'},
    {speaker:'B',ja:'グラウンドが使[つか]えなくて、昨日[きのう]は==行[おこな]われませんでした==。来週[らいしゅう]に延期[えんき]です。',translation:'The field wasn’t usable, so it wasn’t held yesterday. It’s postponed to next week.'},
   ],
  },
  examples:{
   heading:'Essential for reading selection results, changing customs, and event cancellation reports.',
   lead:'Notice how frequently passive negatives (`もう使[つか]われていません` = “no longer used”, `誰[だれ]にも見[み]られなかった` = “wasn’t seen by anyone”) show up in N4 reading!',
   sentence:{
    label:'Sentence · Old items that are rarely used now',
    ja:'この駅[えき]では、古[ふる]い紙[かみ]の切符[きっぷ]はあまり==使[つか]われなくなりました==。',
    translation:'At this station, old-fashioned paper tickets have become rarely used.',
    note:'使[つか]われる → 使[つか]われない → 使[つか]われなくなる (“came to no longer be used”).',
   },
   dialogue:{
    label:'Dialogue · Relieved a surprise wasn’t spotted',
    turns:[
     {speaker:'A',ja:'誕生日[たんじょうび]のケーキ、うまく隠[かく]せた？',translation:'Did you manage to hide the birthday cake okay?'},
     {speaker:'B',ja:'うん、大丈夫[だいじょうぶ]！まだ誰[だれ]にも==見[み]つからなかった==し、==見[み]られませんでした==よ。',translation:'Yeah, all good! Nobody found it yet, and it wasn’t seen by anyone.'},
    ],
    note:'見[み]られる (drop る!) + ませんでした = “wasn’t seen.”',
   },
   reading:{
    label:'Short reading · Results of a city poster contest',
    ja:'先月[せんげつ]、市[し]のポスターコンテストに応募[おうぼ]しました。結果[けっか]が出[で]ましたが、私[わたし]の作品[さくひん]は残念[ざんねん]ながら==選[えら]ばれませんでした==。でも、審査員[しんさいん]のコメントで色[いろ]づかいを==ほめられた==ので、来年[らいねん]もまた挑戦[ちょうせん]しようと思[おも]います。',
    translation:'Last month I entered the city poster contest. The results came out, and unfortunately my entry wasn’t selected. Still, the judges praised my use of color in their feedback, so I think I’ll try again next year.',
    note:'選[えら]ばれませんでした (negative past passive) contrasts neatly with ほめられた (positive past passive).',
   },
   comparison:{
    heading:'Comparison · Negative Past Passive vs Negative Past Active',
    columns:[
     {label:'Passive (−) Past (G118)',tone:'mint'},
     {label:'Active (−) Past (Plain)',tone:'sky'},
    ],
    rows:[
     {aspect:'Meaning',cells:['Subject **was not acted upon**','Subject **did not perform** the action']},
     {aspect:'選[えら]ぶ',ja:true,cells:['==選[えら]ばれませんでした== (wasn’t chosen)','==選[えら]びませんでした== (didn’t choose)']},
     {aspect:'呼[よ]ぶ',ja:true,cells:['==呼[よ]ばれなかった== (wasn’t invited)','==呼[よ]ばなかった== (didn’t invite)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always drop る from the passive verb before ない / なかった / た!',
     wrong:'私[わたし]の案[あん]は会議[かいぎ]で選[えら]ばれるなかった。',
     right:'私[わたし]の案[あん]は会議[かいぎ]で==選[えら]ばれなかった==。',
     reason:'Once you have `選[えら]ばれる`, treat it 100% as Group 2—drop `る` and add `なかった` (`選[えら]ばれなかった`)!',
    },
    {
     kind:'boundary',
     badge:'Don’t mix up 呼ばれませんでした (wasn’t invited) vs 呼びませんでした (didn’t invite)!',
     wrong:'パーティーに呼[よ]びませんでしたから、行[い]きませんでした。（meaning: because I wasn’t invited）',
     right:'パーティーに==呼[よ]ばれませんでした==から、行[い]きませんでした。',
     reason:'`呼[よ]びませんでした` means “I didn’t invite (anyone).” For “I wasn’t invited,” use passive **呼[よ]ばれませんでした**!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences using negative or negative-past passive verbs (〜られません / 〜られませんでした / 〜られなかった)!',
   prompt:'Write 1–2 sentences by dropping る from the passive verb and adding negative/past endings.',
   starter:'（topic）は（time / place）で（passive V drop る）==ませんでした / なかった==。',
   aids:[
    {ja:'選[えら]ばれませんでした',meaning:'wasn’t chosen'},
    {ja:'行[おこな]われませんでした',meaning:'wasn’t held'},
    {ja:'使[つか]われません',meaning:'isn’t used'},
    {ja:'見[み]られませんでした',meaning:'wasn’t seen'},
    {ja:'しかられませんでした',meaning:'wasn’t scolded'},
   ],
   placeholder:'Write your negative or past passive sentence…',
   rubric:[
    'Drops る from the passive form before attaching ない / た / なかった / ませんでした.',
    'Clearly distinguishes negative passive (wasn’t done to) from negative active (didn’t do).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Golden rule',value:'Every passive verb → **drop る** like Group 2!'},
    {key:'Negative',value:'〜れ==ない== / 〜れ==ません== (is not done to)',isJa:true},
    {key:'Past (+)',value:'〜れ==た== / 〜れ==ました== (was done to)',isJa:true},
    {key:'Past (−)',value:'〜れ==なかった== / 〜れ==ませんでした== (wasn’t done to)',isJa:true},
   ],
   exceptionTitle:'Drop る & check active vs passive!',
   exceptionBody:'`選[えら]ばれるなかった` × → **選[えら]ばれなかった** ✓. Distinguish **選[えら]ばれませんでした** (wasn’t chosen) vs **選[えら]びませんでした** (didn’t choose)!',
   reminder:{ja:'昨日[きのう]のイベントは雨[あめ]で==行[おこな]われませんでした==。',translation:'Yesterday’s event was not held because of rain.'},
   relatedTitle:'Passive conjugation family',
   related:[
    {ja:'受身形[うけみけい]',meaning:'building the base passive (G113)'},
    {ja:'AはBにVられる',meaning:'direct passive (G114)'},
    {ja:'受身[うけみ] vs 〜てもらう',meaning:'passive vs receiving help (G119)'},
   ],
  },
  practiceLead:'Drop る from the passive form to add negative and past endings like a Group 2 verb, and keep negative passive distinct from negative active.',
 },

 G119:{
  id:'G119',
  strandLabel:'Verb Forms & Voice · Passive vs Receiving Help (受身 vs てもらう)',
  meaning:{
   heading:'Choose naturally between passive reports and gratefully receiving help.',
   lead:'Both share the exact same **Aは Bに …** frame, yet the emotional feel can be night and day! When a friend kindly **fixes your bike**, saying `自転車[じてんしゃ]を直[なお]されました` sounds chilly or annoyed (“they went and messed with my bike”)—use ==〜てもらいました== (`直[なお]してもらいました`) to express **gratitude for someone’s help**!',
   beforeAfter:{
    beforeLabel:'Passive (sounds cold / irritated when someone helped you!)',
    beforeText:'私[わたし]は兄[あに]にパソコンを直[なお]されました。',
    beforeIsJapanese:true,
    beforeSub:'My older brother fixed my computer (sounds awkward/unwanted).',
    afterLabel:'Receiving help with gratitude (〜てもらいました)',
    afterJa:'私[わたし]は兄[あに]にパソコンを==直[なお]してもらいました==。',
    afterSub:'I had my older brother fix my computer for me (grateful!).',
   },
   breakdownTitle:'Choice breakdown · Aは Bに + 受身 (objective/annoyed) vs V-てもらう (grateful)',
   tokens:[
    {ja:'私[わたし]は兄[あに]に',role:'Aは（recipient）+ Bに（helper）',literal:'I … from older brother'},
    {ja:'パソコンを直[なお]し==て==',role:'て-form (never dictionary!)',literal:'fix the computer'},
    {ja:'==もらいました==',role:'Receiving a favor',literal:'received the favor',focus:true},
   ],
   contextSignals:['Grateful/helped → V-てもらう','Annoyed/harmed → 受身[うけみ]','Routine/inanimate → 受身[うけみ]','て-form + もらう (not dictionary!)'],
  },
  formation:{
   heading:'Use passive verbs for neutral or unwanted events, and V-てもらう for favors.',
   lead:'Grammatically the split is simple: **passive** uses **V受身形[うけみけい]** (`直[なお]された`), while **receiving help** uses **V-て / V-で + **==もらう== (`直[なお]してもらった`, `教[おし]えてもらった`—never glue `もらう` straight to a dictionary form like `直[なお]すもらう` ×!). Use the 4-way decision table below to choose accurately every time!',
   chainTitle:'Aは Bに … → Helped: V-てもらう · Objective / Procedure / Annoyed: V受身形',
   chainKind:'formula',
   steps:[
    {form:'B helps A & A appreciates it',label:'Use ==V-てもらう== (`直[なお]してもらった`)'},
    {form:'B bothers / inconveniences A',label:'Use ==受身[うけみ]== (`壊[こわ]された` · `踏[ふ]まれた`)'},
    {form:'Routine procedure / inanimate object',label:'Use ==受身[うけみ]== (`写真[しゃしん]がチェックされた`)',focus:true},
   ],
   tables:[
    {
     heading:'4-situation choice map · 受身[うけみ] vs 〜てもらう',
     headers:['Situation','Natural choice','Example sentence'],
     rows:[
      {
       cells:['1. Appreciated favor','==〜てもらう==','友達[ともだち]に引[ひ]っ越[こ]しを==手伝[てつだ]ってもらいました==。'],
       jaCols:[2],
       badge:{text:'Grateful!',tone:'mint'},
      },
      {
       cells:['2. Unwanted / unlucky event','==受身[うけみ]==','電車[でんしゃ]で足[あし]を==踏[ふ]まれました==。'],
       jaCols:[2],
       badge:{text:'Bothered',tone:'sand'},
      },
      {
       cells:['3. Procedure / inspecting objects','==受身[うけみ]==','空港[くうこう]でパスポートを==確認[かくにん]されました==。'],
       jaCols:[2],
       badge:{text:'Objective',tone:'sky'},
      },
      {
       cells:['4. Praised / invited (both work!)','Subtle shift!','先生[せんせい]に==ほめられた== (fact) vs ==ほめてもらった== (warm appreciation)'],
       jaCols:[2],
       badge:{text:'Nuance',tone:'mint'},
      },
     ],
    },
   ],
   constraintNote:'**Inanimate objects & routine checks stay passive:** Don’t use `〜てもらう` when an inanimate item undergoes a routine check (`書類[しょるい]が係員[かかりいん]に==確認[かくにん]された==` ✓), or when an official performs a standard procedure you didn’t personally ask for as a favor!',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の作文[さくぶん]、とても自然[しぜん]ですね！',translation:'Your Japanese essay sounds so natural!'},
    {speaker:'B',ja:'ありがとうございます。提出[ていしゅつ]の前[まえ]に、先生[せんせい]に==チェックしてもらった==んです。',translation:'Thank you! Before turning it in, I had my teacher check it for me.'},
   ],
  },
  examples:{
   heading:'Crucial for sounding genuinely warm and appreciative instead of accidentally sounding annoyed at someone who helped you!',
   lead:'Note that when expressing gratitude toward a teacher, boss, or client, you can elevate `〜てもらう` to its humble counterpart **〜ていただく** (`先生[せんせい]に直[なお]していただきました`)!',
   sentence:{
    label:'Sentence · Appreciating someone correcting your report',
    ja:'レポートを出[だ]す前[まえ]に、先輩[せんぱい]に間違[まちが]いを==直[なお]してもらいました==。',
    translation:'Before submitting the report, my senior kindly corrected my mistakes for me.',
    note:'直[なお]す → 直[なお]して + もらいました expresses gratitude for the senior’s help.',
   },
   dialogue:{
    label:'Dialogue · Contrasting a kind favor and bad luck on the same trip',
    turns:[
     {speaker:'A',ja:'きのう旅行[りょこう]はどうだった？',translation:'How was your trip yesterday?'},
     {speaker:'B',ja:'道[みち]に迷[まよ]ったけど、地元[じもと]の人[ひと]に駅[えき]まで==案内[あんない]してもらった==んだ。ただ、最後[さいご]に急[きゅう]に==雨[あめ]に降[ふ]られて==大変[たいへん]だったよ。',translation:'I got lost, but a local kindly guided me to the station. Though at the end I got caught in a sudden downpour, which was rough.'},
    ],
    note:'案内[あんない]してもらった (grateful for help) sits right beside 雨[あめ]に降[ふ]られて (inconvenienced by rain)!',
   },
   reading:{
    label:'Short reading · Moving into a new apartment',
    ja:'先週[せんしゅう]の日曜日[にちようび]に引[ひ]っ越[こ]しをしました。重[おも]い家具[かぐ]がたくさんあったので、大学[だいがく]の友達[ともだち]二人[ふたり]に==手伝[てつだ]ってもらいました==。途中[とちゅう]でエレベーターが点検[てんけん]で止[と]まってしまい、管理人[かんりにん]さんに階段[かいだん]を使[つか]うように==言[い]われました==が、みんなで力[ちから]を合[あ]わせて無事[ぶじ]に終[お]わらせました。',
    translation:'Last Sunday I moved apartments. Since I had lots of heavy furniture, I had two college friends help me out. Halfway through, the elevator stopped for inspection and we were told by the building manager to use the stairs, yet working together we finished safely.',
    note:'手伝[てつだ]ってもらいました (appreciated help) vs 言[い]われました (matter-of-fact instruction received).',
   },
   comparison:{
    heading:'Comparison · V受身形[うけみけい] vs V-てもらう',
    columns:[
     {label:'V-てもらう (Favor)',tone:'mint'},
     {label:'V受身形[うけみけい] (Passive)',tone:'sky'},
    ],
    rows:[
     {aspect:'Verb form',cells:['**V-て / V-で + もらう**','**V受身形[うけみけい]** (`〜れる / 〜られる`)']},
     {aspect:'Speaker’s attitude',cells:['**Grateful, helped, requested a favor**','**Neutral/procedural** or **bothered/inconvenienced**']},
     {aspect:'Example',ja:true,cells:['友達[ともだち]に写真[しゃしん]を==撮[と]ってもらった==。','知[し]らない人[ひと]に写真[しゃしん]を==撮[と]られた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always put the verb into て/で form before もらう (never dictionary form)!',
     wrong:'友達[ともだち]に自転車[じてんしゃ]を直[なお]すもらいました。',
     right:'友達[ともだち]に自転車[じてんしゃ]を==直[なお]してもらいました==。',
     reason:'Before **もらう**, the verb must take **て / で form** (`直[なお]して`, `読[よ]んで`), never the dictionary form!',
    },
    {
     kind:'boundary',
     badge:'Use 〜てもらう (not passive!) when you are grateful for someone’s help!',
     wrong:'親切[しんせつ]な人[ひと]に駅[えき]まで送[おく]られて、とても助[たす]かりました。',
     right:'親切[しんせつ]な人[ひと]に駅[えき]まで==送[おく]ってもらって==、とても助[たす]かりました。',
     reason:'Because you feel grateful for that person’s kindness, **送[おく]ってもらって** sounds warm and natural—whereas passive `送[おく]られて` sounds awkward!',
    },
   ],
  },
  writing:{
   heading:'Write 2 contrasting sentences: one favor you appreciated (〜てもらいました) and one neutral or inconvenient event (受身[うけみ])!',
   prompt:'Write 2 sentences using Aは Bに V-てもらいました and Aは Bに V受身形[うけみけい]ました.',
   starter:'（person）に（favor V-て）==もらいました==。／（agent）に（V受身形[うけみけい]）==ました==。',
   aids:[
    {ja:'手伝[てつだ]ってもらいました',meaning:'had someone help me'},
    {ja:'教[おし]えてもらいました',meaning:'had someone teach/tell me'},
    {ja:'直[なお]してもらいました',meaning:'had someone fix it (grateful)'},
    {ja:'確認[かくにん]されました',meaning:'was checked (procedure)'},
    {ja:'踏[ふ]まれました',meaning:'got stepped on (annoyed)'},
   ],
   placeholder:'Write your contrasting 〜てもらう and 受身[うけみ] sentences…',
   rubric:[
    'Uses V-て + もらう for appreciated help and V受身形[うけみけい] for neutral procedures or annoyances.',
    'Accurately converts verbs to て-form before もらう.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Helped / Grateful',value:'Aは Bに ==V-てもらう== (`直[なお]してもらった`)',isJa:true},
    {key:'Bothered / Unlucky',value:'Aは Bに ==V受身形[うけみけい]== (`壊[こわ]された`)',isJa:true},
    {key:'Procedure / Object',value:'Nは ==V受身形[うけみけい]== (`確認[かくにん]された`)',isJa:true},
    {key:'More humble',value:'V-てもらう → ==V-ていただく==',isJa:true},
   ],
   exceptionTitle:'Compare: 写真を撮られた vs 撮ってもらった!',
   exceptionBody:'`写真[しゃしん]を撮[と]られた` = snapped without asking/surprised. `写真[しゃしん]を撮[と]ってもらった` = kindly had someone take my photo!',
   reminder:{ja:'親切[しんせつ]な友達[ともだち]に日本語[にほんご]を==教[おし]えてもらいました==。',translation:'A kind friend taught me Japanese.'},
   relatedTitle:'Voice & viewpoint family',
   related:[
    {ja:'AはBに物[もの]をVられる',meaning:'affected-person passive (G115)'},
    {ja:'〜させてもらう',meaning:'receiving permission to act (G124)'},
    {ja:'〜ていただけませんか',meaning:'polite request for help (G139)'},
   ],
  },
  practiceLead:'Choose 〜てもらう (with て-form!) to highlight help and gratitude, and choose 受身[うけみ] for objective reports, routine procedures, or inconveniences.',
 },
};
