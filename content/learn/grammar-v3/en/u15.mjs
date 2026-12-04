export default {
 G096:{
  id:'G096',
  strandLabel:'Verb Aspect · Action in Progress',
  meaning:{
   heading:'Describe what is “happening right now” with V ています.',
   lead:'While **～ます** covers habits and future plans, **V ています** (て-form + います) captures an action **unfolding right this second**—like “It is raining” or “I’m eating lunch right now”.',
   beforeAfter:{
    beforeLabel:'Future plan / habit (～ます)',
    beforeText:'コーヒーを飲[の]みます。',
    beforeIsJapanese:true,
    beforeSub:'I will drink coffee / I drink coffee.',
    afterLabel:'In progress right now (V ています)',
    afterJa:'今[いま]、コーヒーを==飲[の]んでいます==。',
    afterSub:'I am drinking coffee right now.',
   },
   breakdownTitle:'Sentence breakdown · て/で-form + います',
   tokens:[
    {ja:'今[いま]、',role:'Present cue',literal:'right now'},
    {ja:'コーヒーを飲[の]ん==で==',role:'て/で-form',literal:'drinking'},
    {ja:'==います==',role:'In progress',literal:'am …-ing',focus:true},
   ],
  },
  formation:{
   heading:'Convert the verb into て/で-form and attach います.',
   lead:'The #1 everyday question using this pattern is **今[いま]、何[なに]をしていますか** (“What are you doing right now?”). In casual speech い often drops (食[た]べてる), but standard polite Japanese always keeps **ています**.',
   chainTitle:'Dictionary form → V ています',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'食[た]べる / 降[ふ]る'},
    {form:'て-form',label:'食[た]べて / 降[ふ]って'},
    {form:'V ==ています==',label:'食[た]べています / 降[ふ]っています',focus:true},
   ],
   tables:[
    {
     heading:'Everyday actions in progress with V ています',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Eating / drinking','今[いま]、昼[ひる]ごはんを==食[た]べています==。','I am eating lunch right now.'],jaCols:[1]},
      {cells:['Current weather','外[そと]は雨[あめ]が==降[ふ]っています==。','It is raining outside.'],jaCols:[1],badge:{text:'Weather',tone:'mint'}},
      {cells:['On the phone','田中[たなか]さんは今[いま]、電話[でんわ]を==かけています==。','Mr. Tanaka is making a phone call right now.'],jaCols:[1]},
      {cells:['Past progressive','昨日[きのう]の八時[はちじ]はテレビを==見[み]ていました==。','I was watching TV at 8 yesterday.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'今[いま]、何[なに]を==していますか==。',translation:'What are you doing right now?'},
    {speaker:'B',ja:'日本語[にほんご]のレポートを==書[か]いています==。',translation:'I’m writing a Japanese report.'},
   ],
  },
  examples:{
   heading:'Ideal for reporting what is happening live over the phone or text.',
   lead:'Remember the past form too: **V ていました** means **“was …-ing”**—great for explaining what you were in the middle of doing earlier.',
   sentence:{
    label:'Sentence · Reporting where someone is busy',
    ja:'ミラーさんは今[いま]、会議室[かいぎしつ]で==話[はな]しています==。',
    translation:'Mr. Miller is talking in the conference room right now.',
    note:'Because talking is an active action in the room, the location takes で.',
   },
   dialogue:{
    label:'Dialogue · Quick phone check-in',
    turns:[
     {speaker:'A',ja:'もしもし、今[いま]、どこですか。何[なに]を==していますか==。',translation:'Hello, where are you right now? What are you doing?'},
     {speaker:'B',ja:'今[いま]、駅[えき]の前[まえ]でバスを==待[ま]っています==。',translation:'Right now I’m waiting for the bus in front of the station.'},
    ],
    note:'待[ま]つ → 待[ま]って → 待[ま]っています (“am waiting”).',
   },
   reading:{
    label:'Short reading · A quiet rainy afternoon',
    ja:'今[いま]、午後[ごご]四時[よじ]です。外[そと]は静[しず]かに雨[あめ]が==降[ふ]っています==。父[ちち]は新聞[しんぶん]を==読[よ]んでいます==。母[はは]はキッチンで晩[ばん]ごはんを==作[つく]っています==。',
    translation:'It is 4 p.m. right now. Outside, rain is falling quietly. Dad is reading the newspaper. Mom is making dinner in the kitchen.',
    note:'V ています brings simultaneous live scenes vividly to life.',
   },
   comparison:{
    heading:'V ます vs V ています with 今[いま]',
    leftLabel:'V ます',
    rightLabel:'V ています',
    rows:[
     {aspect:'Meaning',left:'**About to do / will do** (future) or habit',right:'**Doing right now** (in progress)'},
     {aspect:'Example',left:'今[いま]から昼[ひる]ごはんを==食[た]べます==。',right:'今[いま]、昼[ひる]ごはんを==食[た]べています==。',ja:true},
     {aspect:'Translation',left:'I’m going to eat lunch now.',right:'I am eating lunch right now.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ～ます for an ongoing action',
     wrong:'今[いま]、雨[あめ]が降[ふ]ります。',
     right:'今[いま]、雨[あめ]が==降[ふ]っています==。',
     reason:'To say it is currently raining, you must use **降[ふ]っています**, not 降[ふ]ります.',
    },
    {
     kind:'boundary',
     badge:'Keep the い in polite writing',
     wrong:'今[いま]、本[ほん]を読[よ]んでます。',
     right:'今[いま]、本[ほん]を==読[よ]んでいます==。',
     reason:'Although い is often clipped in fast speech (読[よ]んでます), standard polite Japanese and N5 tests always keep full **ています / でいます**.',
    },
   ],
  },
  writing:{
   heading:'Try reporting what is happening around you right now.',
   prompt:'Write 2 sentences using V ています about what you or people nearby are doing at this moment.',
   aids:[
    {ja:'今[いま]、',meaning:'right now,'},
    {ja:'勉強[べんきょう]しています',meaning:'am studying'},
    {ja:'降[ふ]っています',meaning:'is falling (rain)'},
    {ja:'飲[の]んでいます',meaning:'am drinking'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses accurate て/で-form followed by full います.',
    'Describes an action genuinely happening right now.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (て/で-form) + ==います==',isJa:true},
    {key:'Question',value:'今[いま]、何[なに]を==していますか==',isJa:true},
    {key:'Past ongoing',value:'V ==ていました== (“was …-ing”)',isJa:true},
    {key:'Contrast',value:'今[いま]から〜ます (about to) vs 今[いま]〜==ています== (doing)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always write full **ています / でいます** in polite Japanese (don’t clip the い to てます).',
   reminder:{ja:'今[いま]、外[そと]は雨[あめ]が==降[ふ]っています==。',translation:'It is raining outside right now.'},
   relatedTitle:'Other roles of V ています',
   related:[
    {ja:'V ています (習慣[しゅうかん])',meaning:'routines & occupations'},
    {ja:'V ています (結果状態[けっかじょうたい])',meaning:'resulting state (married, living)'},
    {ja:'V ていません',meaning:'not doing / not yet'},
   ],
  },
  practiceLead:'Convert verbs into て/で-form + います for actions currently underway.',
 },

 G097:{
  id:'G097',
  strandLabel:'Verb Aspect · Routines & Occupations',
  meaning:{
   heading:'Describe jobs, residence, and habits with V ています.',
   lead:'**V ています** does more than “right this second”! Paired with occupations, studies, or routine markers like **毎日[まいにち]** (“every day”), it describes **what you do regularly in your current phase of life**.',
   beforeAfter:{
    beforeLabel:'Sounds like a future plan (～ます)',
    beforeText:'ITの会社[かいしゃ]で働[はたら]きます。',
    beforeIsJapanese:true,
    beforeSub:'I will work at an IT company.',
    afterLabel:'States your current occupation (V ています)',
    afterJa:'ITの会社[かいしゃ]で==働[はたら]いています==。',
    afterSub:'I work at an IT company (my current job).',
   },
   breakdownTitle:'Sentence breakdown · repeated activity ongoing in daily life',
   tokens:[
    {ja:'毎朝[まいあさ]、',role:'Routine marker',literal:'every morning'},
    {ja:'三十分[さんじゅっぷん]',role:'Duration',literal:'30 minutes'},
    {ja:'==走[はし]っています==',role:'Ongoing habit',literal:'run regularly',focus:true},
   ],
  },
  formation:{
   heading:'The form stays V ています; context signals the ongoing habit.',
   lead:'This is the natural choice for **jobs** (**銀行[ぎんこう]で働[はたら]いています**), **studies** (**大学[だいがく]で経済[けいざい]を勉強[べんきょう]しています**), **active habits** (**毎日[まいにち]日記[にっき]を書[か]いています**), and **what a store sells**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Routine / Workplace',label:'毎日[まいにち] / 銀行[ぎんこう]で / 大学[だいがく]で'},
    {form:'V ==ています==',label:'Current job / ongoing habit',focus:true},
   ],
   workedParts:['私[わたし]は東京[とうきょう]の会社[かいしゃ]で','==働[はたら]いています==。'],
   workedTranslation:'I work at a company in Tokyo.',
   tables:[
    {
     heading:'Where V ています (routine / occupation) shines naturally',
     headers:['Topic','Example sentence','Meaning'],
     rows:[
      {cells:['Occupation','高校[こうこう]で英語[えいご]を==教[おし]えています==。','I teach English at a high school.'],jaCols:[1],badge:{text:'Job',tone:'mint'}},
      {cells:['Studies','大学[だいがく]で日本語[にほんご]を==勉強[べんきょう]しています==。','I study Japanese at university.'],jaCols:[1]},
      {cells:['Healthy habit','毎朝[まいあさ]、ヨガを==しています==。','I do yoga every morning.'],jaCols:[1]},
      {cells:['Shop inventory','あの店[みせ]は古[ふる]い本[ほん]を==売[う]っています==。','That shop sells used books.'],jaCols:[1],badge:{text:'Business',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お仕事[しごと]は何[なに]を==していますか==。',translation:'What kind of work do you do?'},
    {speaker:'B',ja:'病院[びょういん]で==働[はたら]いています==。',translation:'I work at a hospital.'},
   ],
  },
  examples:{
   heading:'The idiomatic way to answer “Where do you work?” or “What are you studying?”.',
   lead:'Even while chatting off the clock at a café, when someone asks about your job you still say **銀行[ぎんこう]で働[はたら]いています** (“I work at a bank”)!',
   sentence:{
    label:'Sentence · Introducing a family member’s job',
    ja:'父[ちち]は車[くるま]の会社[かいしゃ]で==働[はたら]いています==。',
    translation:'My father works at a car company.',
    note:'Expresses his ongoing, regular employment.',
   },
   dialogue:{
    label:'Dialogue · Sharing healthy habits',
    turns:[
     {speaker:'A',ja:'健康[けんこう]のために何[なに]か==していますか==。',translation:'Do you do anything regularly for your health?'},
     {speaker:'B',ja:'はい、毎晩[まいばん]、公園[こうえん]を==歩[ある]いています==。',translation:'Yes, I walk in the park every evening.'},
    ],
    note:'毎晩[まいばん] + 歩[ある]いています conveys an active routine they keep up these days.',
   },
   reading:{
    label:'Short reading · About my older sister',
    ja:'姉[あね]は大阪[おおさか]で==働[はたら]いています==。大[おお]きいスーパーでパンを==作[つく]っています==。休[やす]みの日[ひ]はフランス語[ご]を==習[なら]っています==。',
    translation:'My older sister works in Osaka. She bakes bread at a big supermarket. On her days off she takes French lessons.',
    note:'All three V ています verbs (働[はたら]いています, 作[つく]っています, 習[なら]っています) describe ongoing routines and work.',
   },
   comparison:{
    heading:'毎日[まいにち] V ます vs 毎日[まいにち] V ています',
    leftLabel:'毎日[まいにち] V ます',
    rightLabel:'毎日[まいにち] V ています',
    rows:[
     {aspect:'Feel',left:'Neutral statement of schedule',right:'**Active habit or ongoing work** in your life now'},
     {aspect:'For jobs / school',left:'Sounds like a future plan (“will work”)',right:'**Natural default** (会社[かいしゃ]で==働[はたら]いています==)'},
     {aspect:'What a shop sells',left:'Unnatural',right:'**Required** (ここでパンを==売[う]っています==)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'働きます sounds like future (“will work”)',
     wrong:'今[いま]、銀行[ぎんこう]で働[はたら]きます。',
     right:'今[いま]、銀行[ぎんこう]で==働[はたら]いています==。',
     reason:'To state your current job, always use **働[はたら]いています**, not 働[はたら]きます.',
    },
    {
     kind:'boundary',
     badge:'Shop inventory requires 売っています',
     wrong:'あの店[みせ]はカメラを売[う]ります。',
     right:'あの店[みせ]はカメラを==売[う]っています==。',
     reason:'To say what products a shop carries, Japanese always uses **売[う]っています**.',
    },
   ],
  },
  writing:{
   heading:'Try describing your work, studies, or active habits.',
   prompt:'Write 2 sentences using V ています about your job/studies and one habit you keep up regularly.',
   aids:[
    {ja:'働[はたら]いています',meaning:'work (current job)'},
    {ja:'勉強[べんきょう]しています',meaning:'am studying (major/course)'},
    {ja:'毎日[まいにち]・毎朝[まいあさ]',meaning:'every day / morning'},
    {ja:'〜ています',meaning:'do regularly'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses V ています for current employment, study, or an ongoing habit.',
    'Forms the て/で-form cleanly before います.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Job',value:'会社[かいしゃ]で==働[はたら]いています==',isJa:true},
    {key:'Studies',value:'大学[だいがく]で==勉強[べんきょう]しています==',isJa:true},
    {key:'Active habit',value:'毎朝[まいあさ]、==走[はし]っています==',isJa:true},
    {key:'Store carries',value:'この店[みせ]でパンを==売[う]っています==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Don’t hesitate to use **V ています** even when not acting at this exact second—for **jobs, studies, ongoing habits, and shop offerings**, **ています** is the natural choice!',
   reminder:{ja:'姉[あね]は東京[とうきょう]の会社[かいしゃ]で==働[はたら]いています==。',translation:'My older sister works at a company in Tokyo.'},
   relatedTitle:'Three uses of V ています',
   related:[
    {ja:'V ています (進行[しんこう])',meaning:'happening right now'},
    {ja:'V ています (結果状態[けっかじょうたい])',meaning:'resulting state'},
    {ja:'V ていません',meaning:'not doing / not yet'},
   ],
  },
  practiceLead:'Choose V ています when expressing ongoing jobs, studies, store offerings, and active daily habits.',
 },

 G098:{
  id:'G098',
  strandLabel:'Verb Aspect · Resulting State',
  meaning:{
   heading:'Express a lasting state after a change with V ています.',
   lead:'Here is the third—and most eye-opening—role of **V ています**: with change-of-state verbs like **結婚[けっこん]する** (marry), **住[す]む** (live), **知[し]る** (come to know), **持[も]つ** (hold/own), and **着[き]る** (put on), **V ています** means **“currently in that state”** (“is married”, “lives in”, “knows”, “wears”)!',
   beforeAfter:{
    beforeLabel:'One-time event (past)',
    beforeText:'去年[きょねん]、結婚[けっこん]しました。',
    beforeIsJapanese:true,
    beforeSub:'I got married last year. (The wedding event)',
    afterLabel:'Current lasting status (V ています)',
    afterJa:'私[わたし]は==結婚[けっこん]しています==。',
    afterSub:'I am married (current marital status).',
   },
   breakdownTitle:'Top N5 verbs expressing current status with ています',
   tokens:[
    {ja:'==住[す]んでいます==',role:'Residence',literal:'live in…',focus:true},
    {ja:'==結婚[けっこん]しています==',role:'Status',literal:'am married',focus:true},
    {ja:'==知[し]っています==',role:'Knowledge',literal:'know',focus:true},
    {ja:'==持[も]っています==',role:'Possession',literal:'have / own / carry',focus:true},
   ],
  },
  formation:{
   heading:'Change-of-state verbs use V ています for the resulting state.',
   lead:'One legendary JLPT N5 exception: affirmative “I know” is **知[し]っています**, yet negative “I don’t know” is **知[し]りません** (NEVER 知[し]っていません)!',
   chainTitle:'Change verb → current state',
   chainKind:'transform',
   steps:[
    {form:'Change verb',label:'住[す]む / 知[し]る / 眼鏡[めがね]をかける'},
    {form:'V ==ています==',label:'住[す]んでいます / 知[し]っています / かけています',focus:true},
   ],
   tables:[
    {
     heading:'Must-know N5 state verbs using V ています',
     headers:['Verb','て-form + います','Current meaning (not “in the middle of”)'],
     rows:[
      {cells:['住[す]む','東京[とうきょう]に==住[す]んでいます==。','I live in Tokyo.'],jaCols:[0,1]},
      {cells:['結婚[けっこん]する','兄[あに]は==結婚[けっこん]しています==。','My older brother is married.'],jaCols:[0,1]},
      {cells:['持[も]つ','車[くるま]を==持[も]っています==。','I own a car / I have it on me.'],jaCols:[0,1]},
      {cells:['着[き]る・かける','白[しろ]いシャツを==着[き]ています==。','Is wearing a white shirt.'],jaCols:[0,1],badge:{text:'Clothing',tone:'mint'}},
      {cells:['知[し]る','電話番号[でんわばんごう]を==知[し]っています==。','I know the phone number. (Neg: ==知[し]りません==)'],jaCols:[0,1],badge:{text:'Special!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'山田[やまだ]さんの住所[じゅうしょ]を==知[し]っていますか==。',translation:'Do you know Yamada’s address?'},
    {speaker:'B',ja:'いいえ、==知[し]りません==。',translation:'No, I don’t know.'},
   ],
  },
  examples:{
   heading:'Essential for talking about residence, ownership, and what people are wearing.',
   lead:'When pointing someone out by what they have on (“the person wearing glasses and a blue shirt”), Japanese always uses **V ています** (眼鏡[めがね]をかけています, 青[あお]いシャツを着[き]ています).',
   sentence:{
    label:'Sentence · Saying where you live',
    ja:'私[わたし]は今[いま]、横浜[よこはま]に==住[す]んでいます==。',
    translation:'Right now I live in Yokohama.',
    note:'住[す]みます means “will move to live”; for where you currently live, always use 住[す]んでいます.',
   },
   dialogue:{
    label:'Dialogue · Identifying someone by appearance',
    turns:[
     {speaker:'A',ja:'あの、佐藤[さとう]さんはどの人[ひと]ですか。',translation:'Um, which person is Mr. Sato?'},
     {speaker:'B',ja:'あそこで眼鏡[めがね]を==かけている==人[ひと]ですよ。',translation:'That person wearing glasses over there.'},
    ],
    note:'かける (glasses), 着[き]る (tops), はく (pants/shoes), and かぶる (hats) all use ています to describe what someone is wearing.',
   },
   reading:{
    label:'Short reading · About my older sister',
    ja:'私[わたし]の姉[あね]は==結婚[けっこん]しています==。今[いま]、名古屋[なごや]に==住[す]んでいます==。大[おお]きい車[くるま]を一台[いちだい]==持[も]っています==。',
    translation:'My older sister is married. She currently lives in Nagoya. She owns one large car.',
    note:'Three classic resulting-state verbs (結婚[けっこん]しています, 住[す]んでいます, 持[も]っています) that appear everywhere on N5.',
   },
   comparison:{
    heading:'Instant event (ました) vs Lasting state (ています)',
    leftLabel:'V ました',
    rightLabel:'V ています',
    rows:[
     {aspect:'Focus',left:'**The moment it happened** in the past',right:'**The resulting status** still true now'},
     {aspect:'Example',left:'去年[きょねん]、==結婚[けっこん]しました==。',right:'私[わたし]は==結婚[けっこん]しています==。',ja:true},
     {aspect:'Clothing',left:'シャツを==着[き]ました== (put on a shirt)',right:'シャツを==着[き]ています== (is wearing a shirt)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negative of 知っています is 知りません!',
     wrong:'いいえ、知[し]っていません。',
     right:'いいえ、==知[し]りません==。',
     reason:'Mandatory JLPT exception: “I know” is **知[し]っています**, but “I don’t know” is always **知[し]りません**.',
    },
    {
     kind:'error',
     badge:'“Live in …” requires 住んでいます',
     wrong:'大阪[おおさか]に住[す]みます。',
     right:'大阪[おおさか]に==住[す]んでいます==。',
     reason:'住[す]みます means “will move to live there”. To say where you currently live, always use **住[す]んでいます**.',
    },
   ],
  },
  writing:{
   heading:'Try stating where you live and what you own or wear.',
   prompt:'Write 2 sentences using resulting-state V ています (such as 住[す]んでいます, 持[も]っています, 知[し]っています, or 着[き]ています).',
   aids:[
    {ja:'住[す]んでいます',meaning:'live in…'},
    {ja:'持[も]っています',meaning:'own / have on me'},
    {ja:'知[し]っています',meaning:'know'},
    {ja:'着[き]ています',meaning:'am wearing (top)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses V ています for current states rather than plain ます.',
    'If negating 知[し]っています, uses 知[し]りません (never 知[し]っていません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Live in',value:'Place に==住[す]んでいます==',isJa:true},
    {key:'Married / Own',value:'==結婚[けっこん]しています== · ==持[も]っています==',isJa:true},
    {key:'Know (special!)',value:'+ ==知[し]っています== / − ==知[し]りません==',isJa:true},
    {key:'Wearing',value:'シャツを==着[き]ています== · 眼鏡[めがね]を==かけています==',isJa:true},
   ],
   exceptionTitle:'Must-know exception',
   exceptionBody:'The negative reply to **知[し]っていますか** is always **いいえ、知[し]りません** (never 知[し]っていません)!',
   reminder:{ja:'私[わたし]は東京[とうきょう]に==住[す]んでいます==。',translation:'I live in Tokyo.'},
   relatedTitle:'Other roles of V ています',
   related:[
    {ja:'V ています (進行[しんこう])',meaning:'action in progress'},
    {ja:'V ています (習慣[しゅうかん])',meaning:'routines / jobs'},
    {ja:'まだ V ていません',meaning:'still haven’t …'},
   ],
  },
  practiceLead:'Recognize resulting-state verbs (住[す]む, 結婚[けっこん]する, 持[も]つ, 知[し]る, 着[き]る) and remember 知[し]りません.',
 },

 G099:{
  id:'G099',
  strandLabel:'Verb Aspect · Negative ていません',
  meaning:{
   heading:'Say an action is not currently happening or a state does not hold with V ていません.',
   lead:'Simply change **います** in V ています to **いません** (**V ていません**) to negate ongoing actions, routines, or current states (“it isn’t raining”, “I don’t have a car”, “not married”).',
   beforeAfter:{
    beforeLabel:'Affirmative (V ています)',
    beforeText:'雨[あめ]が降[ふ]っています。',
    beforeIsJapanese:true,
    beforeSub:'It is raining.',
    afterLabel:'Negative (います → いません)',
    afterJa:'今[いま]、雨[あめ]は==降[ふ]っていません==。',
    afterSub:'It is not raining right now.',
   },
   breakdownTitle:'Sentence breakdown · all three roles of ています negate to ていません',
   tokens:[
    {ja:'雨[あめ]は',role:'Negated topic',literal:'rain'},
    {ja:'降[ふ]っ==て==',role:'て-form',literal:'falling'},
    {ja:'==いません==',role:'Polite negative',literal:'is not …-ing',focus:true},
   ],
  },
  formation:{
   heading:'Change います to いません for the negative form.',
   lead:'One single clean switch covers every verb except the one outlier from G098: the negative of 知[し]っています remains **知[し]りません**.',
   chainTitle:'V ています → V ていません',
   chainKind:'transform',
   steps:[
    {form:'V ています',label:'持[も]っています / 降[ふ]っています'},
    {form:'V ==ていません==',label:'持[も]っていません / 降[ふ]っていません',focus:true},
    {form:'V ==ていませんでした==',label:'Past negative'},
   ],
   tables:[
    {
     heading:'Core meanings of V ていません',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Not happening now','今[いま]、テレビは==見[み]ていません==。','I’m not watching TV right now.'],jaCols:[1]},
      {cells:['Not currently doing','今[いま]はアルバイトを==していません==。','I don’t have a part-time job right now.'],jaCols:[1]},
      {cells:['Negative state','私[わたし]は車[くるま]を==持[も]っていません==。','I don’t own a car.'],jaCols:[1],badge:{text:'State',tone:'mint'}},
      {cells:['Not yet married','まだ==結婚[けっこん]していません==。','I’m not married yet.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'傘[かさ]を持[も]っていますか。',translation:'Do you have an umbrella with you?'},
    {speaker:'B',ja:'いいえ、==持[も]っていません==。',translation:'No, I don’t.'},
   ],
  },
  examples:{
   heading:'Handy for saying “I don’t have it on me”, “it stopped raining”, or “I don’t own one”.',
   lead:'Notice how が naturally shifts to **は** in negative sentences (雨[あめ]==は==降[ふ]っていません) for smooth Japanese rhythm.',
   sentence:{
    label:'Sentence · Checking what you have on you',
    ja:'すみません、今[いま]、現金[げんきん]を==持[も]っていません==。',
    translation:'I’m sorry, I don’t have any cash on me right now.',
    note:'持[も]っていません covers both “don’t own” and “don’t have with me right now”.',
   },
   dialogue:{
    label:'Dialogue · Checking the weather before heading out',
    turns:[
     {speaker:'A',ja:'外[そと]、まだ雨[あめ]が降[ふ]っていますか。',translation:'Is it still raining outside?'},
     {speaker:'B',ja:'いいえ、もう==降[ふ]っていません==よ。晴[は]れてきました。',translation:'No, it’s not raining anymore! It’s clearing up.'},
    ],
    note:'もう + V ていません means “not …-ing anymore”.',
   },
   reading:{
    label:'Short reading · A classmate’s lifestyle',
    ja:'アリさんは大学[だいがく]の近[ちか]くに住[す]んでいますから、自転車[じてんしゃ]も車[くるま]も==持[も]っていません==。今[いま]はアルバイトも==していません==。毎日[まいにち]、勉強[べんきょう]に集中[しゅうちゅう]しています。',
    translation:'Since Ari lives near campus, he doesn’t own a bike or a car. He doesn’t have a part-time job right now either. Every day he focuses on his studies.',
    note:'Compare 住[す]んでいます / 集中[しゅうちゅう]しています (affirmative) with 持[も]っていません / していません (negative).',
   },
   comparison:{
    heading:'V ていません vs V ません',
    leftLabel:'V ていません',
    rightLabel:'V ません',
    rows:[
     {aspect:'Meaning',left:'**Not currently happening / not in that state**',right:'**Will not / does not habitually**'},
     {aspect:'Example',left:'今[いま]、雨[あめ]は==降[ふ]っていません==。',right:'明日[あした]、雨[あめ]は==降[ふ]りません==。',ja:true},
     {aspect:'Translation',left:'It is not raining right now.',right:'It won’t rain tomorrow.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use 持ちません for “don’t own/carry”',
     wrong:'今[いま]、ペンを持[も]ちません。',
     right:'今[いま]、ペンを==持[も]っていません==。',
     reason:'To say you don’t own or aren’t carrying something right now, always use **持[も]っていません**.',
    },
    {
     kind:'boundary',
     badge:'Exception: 知っています → 知りません',
     wrong:'その人[ひと]を知[し]っていません。',
     right:'その人[ひと]を==知[し]りません==。',
     reason:'For 知[し]る (“know”), the standard negative is always **知[し]りません**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two negative sentences with V ていません.',
   prompt:'Write 2 sentences using V ていません (about something you don’t own/carry or aren’t doing right now).',
   aids:[
    {ja:'持[も]っていません',meaning:'don’t own / don’t have on me'},
    {ja:'降[ふ]っていません',meaning:'isn’t raining'},
    {ja:'結婚[けっこん]していません',meaning:'not married'},
    {ja:'〜ていません',meaning:'not …-ing'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts います cleanly to いません after the て/で-form.',
    'Does not apply ていません to 知[し]る (which takes 知[し]りません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (て/で-form) + ==いません==',isJa:true},
    {key:'Don’t have/carry',value:'N を==持[も]っていません==',isJa:true},
    {key:'Not anymore',value:'もう V ==ていません==',isJa:true},
    {key:'Exception',value:'知[し]っています → ==知[し]りません==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **持[も]っていません** (not 持[も]ちません) for “don’t own/have with me”, and keep **知[し]りません** as the one exception.',
   reminder:{ja:'今[いま]、雨[あめ]は==降[ふ]っていません==。',translation:'It is not raining right now.'},
   relatedTitle:'Related aspect patterns',
   related:[
    {ja:'まだ V ていません',meaning:'haven’t … yet'},
    {ja:'V ています',meaning:'in progress / state'},
    {ja:'V ません',meaning:'do not / will not'},
   ],
  },
  practiceLead:'Use V ていません to negate ongoing actions or current states (keeping 知[し]りません as the single exception).',
 },

 G100:{
  id:'G100',
  strandLabel:'Nominalization · Liking Actions',
  meaning:{
   heading:'Turn a verb into “doing …” so you can talk about hobbies: V るのが好[す]きです.',
   lead:'In Unit 7 you learned to say you like nouns (**音楽[おんがく]が好[す]きです**). To say you like **doing an activity** (“cooking”, “watching movies”), place **の** right after a **dictionary-form verb** → **V るのが好[す]きです**!',
   beforeAfter:{
    beforeLabel:'Liking a noun (N が好[す]きです)',
    beforeText:'音楽[おんがく]が好[す]きです。',
    beforeIsJapanese:true,
    beforeSub:'I like music.',
    afterLabel:'Liking an activity (V るのが好[す]きです)',
    afterJa:'音楽[おんがく]を==聞[き]くのが好[す]きです==。',
    afterSub:'I like listening to music.',
   },
   breakdownTitle:'Sentence breakdown · の wraps a verb into a noun phrase (“-ing”)',
   tokens:[
    {ja:'料理[りょうり]を作[つく]る',role:'Dictionary verb',literal:'cook'},
    {ja:'==の==',role:'Nominalizer',literal:'-ing / the act of',focus:true},
    {ja:'==が好[す]きです==',role:'Like predicate',literal:'like',focus:true},
   ],
  },
  formation:{
   heading:'Add の after the dictionary form before が好[す]きです.',
   lead:'Attaching **の** to a dictionary verb acts just like English “-ing”. Once bundled into **V るの**, you can pair it with **が好[す]きです**, **が嫌[きら]いです**, **が上手[じょうず]です** (good at), or **が下手[へた]です** (bad at)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V (dictionary form)',label:'作[つく]る / 読[よ]む / 泳[およ]ぐ'},
    {form:'==のが==',label:'Nominalizer + が',focus:true},
    {form:'==好[す]きです== / 上手[じょうず]です',label:'Like / good at / etc.',focus:true},
   ],
   workedParts:['写真[しゃしん]を撮[と]る','==のが==','==好[す]きです==。'],
   workedTranslation:'I like taking photos.',
   tables:[
    {
     heading:'Predicates that pair cleanly with V るのが…',
     headers:['Meaning','Example sentence','Translation'],
     rows:[
      {cells:['Like','絵[え]を==描[か]くのが好[す]きです==。','I like drawing pictures.'],jaCols:[1]},
      {cells:['Love','友達[ともだち]と==話[はな]すのが大好[だいす]きです==。','I love chatting with friends.'],jaCols:[1],badge:{text:'Favorite',tone:'mint'}},
      {cells:['Good at','姉[あね]はケーキを==作[つく]るのが上手[じょうず]です==。','My older sister is good at making cakes.'],jaCols:[1]},
      {cells:['Fast / slow','弟[おとうと]は==走[はし]るのが速[はや]いです==。','My younger brother is fast at running.'],jaCols:[1],badge:{text:'い-adj',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'趣味[しゅみ]は何[なん]ですか。',translation:'What are your hobbies?'},
    {speaker:'B',ja:'おいしい店[みせ]を==探[さが]すのが好[す]きです==。',translation:'I like hunting for delicious restaurants.'},
   ],
  },
  examples:{
   heading:'The most vivid, natural way to talk about what you enjoy doing.',
   lead:'Rather than naming a bare noun (“I like books”), **V るのが好[す]きです** paints the whole scene (“I like reading books at cafés”).',
   sentence:{
    label:'Sentence · Specific hobby',
    ja:'カフェで本[ほん]を==読[よ]むのが好[す]きです==。',
    translation:'I like reading books at cafés.',
    note:'The whole phrase カフェで本[ほん]を読[よ]む is wrapped by の into one single subject for が好[す]きです.',
   },
   dialogue:{
    label:'Dialogue · Getting to know someone',
    turns:[
     {speaker:'A',ja:'休[やす]みの日[ひ]は何[なに]をするのが好[す]きですか。',translation:'What do you like doing on your days off?'},
     {speaker:'B',ja:'家[いえ]で映画[えいが]を==見[み]るのが好[す]きです==。でも、掃除[そうじ]を==するのはあまり好[す]きじゃありません==。',translation:'I like watching movies at home. Cleaning, though, I don’t really like.'},
    ],
    note:'Notice が shifting to contrastive は in the negative half (掃除[そうじ]をするのは…).',
   },
   reading:{
    label:'Short reading · Family hobbies',
    ja:'父[ちち]は庭[にわ]で花[はな]を==育[そだ]てるのが好[す]きです==。母[はは]は新[あたら]しい料理[りょうり]を==作[つく]るのが好[す]きです==。私[わたし]は家族[かぞく]の料理[りょうり]を==食[た]べるのが大好[だいす]きです==！',
    translation:'Dad likes growing flowers in the yard. Mom likes trying new recipes. And I love eating my family’s cooking!',
    note:'Every verb before のが sits cleanly in dictionary form (育[そだ]てる, 作[つく]る, 食[た]べる).',
   },
   comparison:{
    heading:'N が好[す]きです vs V るのが好[す]きです',
    leftLabel:'N が好[す]きです',
    rightLabel:'V るのが好[す]きです',
    rows:[
     {aspect:'What you like',left:'**A noun / thing** (コーヒー, サッカー)',right:'**Doing an action** (飲[の]む, 見[み]る, 作[つく]る)'},
     {aspect:'Needs の?',left:'**No** (straight N が好[す]きです)',right:'**Required の** (V る==の==が好[す]きです)'},
     {aspect:'Example',left:'サッカー==が好[す]きです==。',right:'サッカーを==見[み]るのが好[す]きです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping the nominalizer の',
     wrong:'泳[およ]ぐが好[す]きです。',
     right:'==泳[およ]ぐのが好[す]きです==。',
     reason:'A verb cannot sit straight before が好[す]きです—turn it into a noun phrase with **の** (**泳[およ]ぐのが好[す]きです**).',
    },
    {
     kind:'error',
     badge:'Never use ます-form before のが',
     wrong:'歌[うた]いますのが好[す]きです。',
     right:'==歌[うた]うのが好[す]きです==。',
     reason:'Always use **dictionary form** (歌[うた]う) before のが, never polite ます.',
    },
   ],
  },
  writing:{
   heading:'Try sharing two activities you love doing with V るのが好[す]きです.',
   prompt:'Write 2 sentences using V るのが好[す]きです / 大好[だいす]きです (or 上手[じょうず]です) about your hobbies.',
   aids:[
    {ja:'作[つく]るのが好[す]きです',meaning:'like making / cooking'},
    {ja:'見[み]るのが好[す]きです',meaning:'like watching'},
    {ja:'撮[と]るのが好[す]きです',meaning:'like taking photos'},
    {ja:'聞[き]くのが好[す]きです',meaning:'like listening'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses dictionary form (never ます) before のが.',
    'Includes の directly before が好[す]きです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (dict) + ==のが好[す]きです==',isJa:true},
    {key:'Love doing',value:'V (dict) + ==のが大好[だいす]きです==',isJa:true},
    {key:'Good / bad at',value:'V (dict) + ==のが上手[じょうず]です / 下手[へた]です==',isJa:true},
    {key:'Question',value:'何[なに]を==するのが好[す]きですか==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always pair **dictionary form + の** before が好[す]きです (**泳[およ]ぐのが好[す]きです**, never 泳[およ]ぐが好[す]き or 泳[およ]ぎますのが好[す]き).',
   reminder:{ja:'カフェで本[ほん]を==読[よ]むのが好[す]きです==。',translation:'I like reading books at cafés.'},
   relatedTitle:'Other nominalizing patterns',
   related:[
    {ja:'N が好[す]きです',meaning:'like noun N'},
    {ja:'V ることができます',meaning:'can do V'},
    {ja:'趣味[しゅみ]は V ることです',meaning:'my hobby is doing V'},
   ],
  },
  practiceLead:'Put the verb in dictionary form and wrap it with の before が好[す]きです.',
 },

 G101:{
  id:'G101',
  strandLabel:'Time Aspect · Not Yet (まだ)',
  meaning:{
   heading:'Say you “still haven’t done” something with まだ + V ていません.',
   lead:'When someone asks **“Have you eaten lunch yet?”** and you **haven’t yet**, do NOT use ませんでした! In Japanese, “not yet (as of now)” always pairs **まだ** with **V ていません**.',
   beforeAfter:{
    beforeLabel:'Simple past negative (finished past fact)',
    beforeText:'昼[ひる]ごはんを食[た]べませんでした。',
    beforeIsJapanese:true,
    beforeSub:'I didn’t eat lunch. (Sounds settled and over)',
    afterLabel:'Still not done yet (まだ〜ていません)',
    afterJa:'==まだ==昼[ひる]ごはんを==食[た]べていません==。',
    afterSub:'I haven’t eaten lunch yet. (Still open to do it)',
   },
   breakdownTitle:'Sentence breakdown · まだ (“still/yet”) + V ていません (“haven’t done”)',
   tokens:[
    {ja:'==まだ==',role:'“Not yet” cue',literal:'still / yet',focus:true},
    {ja:'昼[ひる]ごはんを',role:'Direct object',literal:'lunch'},
    {ja:'==食[た]べていません==',role:'Unfinished state',literal:'haven’t eaten',focus:true},
   ],
  },
  formation:{
   heading:'Pair まだ with V ていません.',
   lead:'Golden JLPT N5 pair: **もう V ましたか** (“Have you already …?”) is answered either **はい、もう V ました** (“Yes, I have”) or **いいえ、まだです / いいえ、まだ V ていません** (“Not yet / I haven’t … yet”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==まだ==',label:'Not yet',focus:true},
    {form:'Object + V (て/で-form)',label:'Unfinished action'},
    {form:'==いません==。',label:'State up to now',focus:true},
   ],
   workedParts:['==まだ==','宿題[しゅくだい]を終[お]わらせて','==いません==。'],
   workedTranslation:'I haven’t finished my homework yet.',
   tables:[
    {
     heading:'Standard Q&A pair: もう〜ましたか ↔ まだ〜ていません',
     headers:['Question (already?)','Full “not yet” reply','Short reply'],
     rows:[
      {cells:['もう昼[ひる]ごはんを食[た]べましたか。','いいえ、==まだ食[た]べていません==。','いいえ、==まだです==。'],jaCols:[0,1,2],badge:{text:'Must know!',tone:'mint'}},
      {cells:['もうレポートを出[だ]しましたか。','いいえ、==まだ出[だ]していません==。','いいえ、==まだです==。'],jaCols:[0,1,2]},
      {cells:['もう荷造[にづく]りをしましたか。','いいえ、==まだしていません==。','いいえ、==まだです==。'],jaCols:[0,1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'もうその映画[えいが]を見[み]ましたか。',translation:'Have you seen that movie yet?'},
    {speaker:'B',ja:'いいえ、==まだ見[み]ていません==。今週末[こんしゅうまつ]見[み]る予定[よてい]です。',translation:'No, I haven’t seen it yet. I plan to watch it this weekend.'},
   ],
  },
  examples:{
   heading:'Implies “not yet up to now, though it’s still on my list”.',
   lead:'Why **ていません** instead of **ませんでした**? Because **ていません** expresses your **current state right up to this moment**—leaving room to still do it later!',
   sentence:{
    label:'Sentence · Travel checklist',
    ja:'ホテルは==まだ予約[よやく]していません==。',
    translation:'I haven’t booked the hotel yet.',
    note:'Very natural when checking off a to-do list before a trip.',
   },
   dialogue:{
    label:'Dialogue · Checking if someone arrived',
    turns:[
     {speaker:'A',ja:'田中[たなか]さんはもう来[き]ましたか。',translation:'Has Mr. Tanaka arrived yet?'},
     {speaker:'B',ja:'いいえ、==まだ来[き]ていません==。もうすぐ着[つ]くと思[おも]います。',translation:'No, he hasn’t arrived yet. I think he’ll be here soon.'},
    ],
    note:'Watch 来[く]る → 来[き]て → まだ来[き]ていません (“hasn’t come yet”).',
   },
   reading:{
    label:'Short reading · Getting ready to move',
    ja:'来週[らいしゅう]、新[あたら]しいアパートへ引[ひ]っ越[こ]します。家具[かぐ]はもう買[か]いました。でも、カーテンは==まだ買[か]っていません==。荷物[にもつ]も==まだ片付[かたづ]けていません==。',
    translation:'Next week I’m moving into a new apartment. I’ve already bought furniture. However, I haven’t bought curtains yet. I haven’t packed my boxes yet either.',
    note:'Compare what is done (もう買[か]いました) against what remains unfinished (まだ買[か]っていません).',
   },
   comparison:{
    heading:'まだ V ていません vs V ませんでした',
    leftLabel:'まだ V ていません',
    rightLabel:'V ませんでした',
    rows:[
     {aspect:'Meaning',left:'**Haven’t … yet** (still open up to now)',right:'**Didn’t do** (closed past event)'},
     {aspect:'Example',left:'==まだ==手紙[てがみ]を==書[か]いていません==。',right:'昨日[きのう]、手紙[てがみ]を==書[か]きませんでした==。',ja:true},
     {aspect:'Answering もう〜ましたか',left:'**Correct match!**',right:'**Wrong** when paired with まだ'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never pair まだ with ませんでした!',
     wrong:'いいえ、まだ食[た]べませんでした。',
     right:'いいえ、==まだ食[た]べていません==。',
     reason:'One of the #1 JLPT N5 traps: **まだ** (“not yet”) always takes **V ていません**, never V ませんでした!',
    },
    {
     kind:'boundary',
     badge:'Do not use まだ + V ません',
     wrong:'まだ宿題[しゅくだい]をしません。',
     right:'==まだ==宿題[しゅくだい]を==していません==。',
     reason:'To say a task hasn’t been done yet up to now, always use **まだ + V ていません**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you haven’t done yet today.',
   prompt:'Write 2 sentences using まだ + V ていません about tasks, meals, or plans you haven’t completed yet.',
   aids:[
    {ja:'まだ〜ていません',meaning:'haven’t … yet'},
    {ja:'食[た]べていません',meaning:'haven’t eaten'},
    {ja:'買[か]っていません',meaning:'haven’t bought'},
    {ja:'決[き]めていません',meaning:'haven’t decided'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Pairs まだ strictly with V ていません (never V ませんでした or V ません).',
    'Uses accurate て/で-forms before いません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'==まだ== + V ==ていません==',isJa:true},
    {key:'Short reply',value:'いいえ、==まだです==。',isJa:true},
    {key:'Q&A pair',value:'もう V ましたか → いいえ、==まだ V ていません==',isJa:true},
    {key:'Never write',value:'まだ V ませんでした!'},
   ],
   exceptionTitle:'#1 JLPT N5 trap',
   exceptionBody:'After **まだ** (“not yet”), **always use V ていません**—never pair it with **V ませんでした**!',
   reminder:{ja:'いいえ、==まだ==昼[ひる]ごはんを==食[た]べていません==。',translation:'No, I haven’t eaten lunch yet.'},
   relatedTitle:'Time-aspect partners',
   related:[
    {ja:'もう V ました',meaning:'already did V'},
    {ja:'V ていません',meaning:'not doing / not in state'},
    {ja:'もうすぐ',meaning:'very soon'},
   ],
  },
  practiceLead:'Always lock まだ to V ていません (or short まだです), never to V ませんでした.',
 },

 G102:{
  id:'G102',
  strandLabel:'Time Aspect · Already Done (もう)',
  meaning:{
   heading:'Confirm an action is “already completed” with もう + V ました.',
   lead:'The partner to まだ〜ていません is **もう + V ました** (“already …”). Adding **もう** highlights that the task is **finished and checked off**.',
   beforeAfter:{
    beforeLabel:'Plain past report',
    beforeText:'宿題[しゅくだい]をしました。',
    beforeIsJapanese:true,
    beforeSub:'I did my homework.',
    afterLabel:'Emphasizing completion (もう + V ました)',
    afterJa:'==もう==宿題[しゅくだい]を==しました==。',
    afterSub:'I have already done my homework.',
   },
   breakdownTitle:'Sentence breakdown · もう (“already”) + V ました (completed)',
   tokens:[
    {ja:'==もう==',role:'Completion marker',literal:'already',focus:true},
    {ja:'切符[きっぷ]を',role:'Direct object',literal:'tickets'},
    {ja:'==買[か]いました==',role:'Completed past',literal:'bought',focus:true},
   ],
  },
  formation:{
   heading:'Pair もう with V ました.',
   lead:'The core exchange is effortless: ask **もう V ましたか** (“Have you already …?”) and confirm **はい、もう V ました** (“Yes, I already have”). Handy bonus: before a negative verb (**もう行[い]きません**), **もう** shifts to **“not … anymore”**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==もう==',label:'Already',focus:true},
    {form:'Object + V ==ました==',label:'Completed action',focus:true},
   ],
   workedParts:['==もう==','ホテルを==予約[よやく]しました==。'],
   workedTranslation:'I have already booked the hotel.',
   tables:[
    {
     heading:'Using もう in questions, completed actions, and negatives',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Ask “already?”','==もう==昼[ひる]ごはんを==食[た]べましたか==。','Have you eaten lunch yet?'],jaCols:[1]},
      {cells:['Confirm done','はい、==もう食[た]べました==。','Yes, I’ve already eaten.'],jaCols:[1],badge:{text:'Done',tone:'mint'}},
      {cells:['Task finished','準備[じゅんび]は==もう終[お]わりました==。','Preparations are already finished.'],jaCols:[1]},
      {cells:['With negative','==もう==おなかがいっぱいですから、==食[た]べません==。','I’m already full, so I won’t eat anymore.'],jaCols:[1],badge:{text:'No more',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==もう==国[くに]の家族[かぞく]に電話[でんわ]を==かけましたか==。',translation:'Have you called your family back home yet?'},
    {speaker:'B',ja:'はい、さっき==もうかけました==。',translation:'Yes, I already called them a little while ago.'},
   ],
  },
  examples:{
   heading:'Keeps progress updates and travel check-ins crisp and clear.',
   lead:'Placement is flexible: put **もう** near the start or right before the verb (**もうメールを送[おく]りました** or **メールはもう送[おく]りました**).',
   sentence:{
    label:'Sentence · Reporting a finished assignment',
    ja:'先生[せんせい]、レポートは==もう出[だ]しました==。',
    translation:'Teacher, I’ve already turned in the report.',
    note:'Polite and gives clear confirmation that the task is complete.',
   },
   dialogue:{
    label:'Dialogue · Pre-departure checklist',
    turns:[
     {speaker:'A',ja:'パスポートは==もう==かばんに入[い]れ==ましたか==。',translation:'Have you put your passport in your bag yet?'},
     {speaker:'B',ja:'はい、==もう入[い]れました==よ。大丈夫[だいじょうぶ]です。',translation:'Yep, I already put it in! All set.'},
    ],
    note:'もう + ましたか ↔ はい、もう + ました is the universal check-in pair in daily Japanese.',
   },
   reading:{
    label:'Short reading · Wrapping up work',
    ja:'今日[きょう]の仕事[しごと]は==もう終[お]わりました==。メールの返事[へんじ]も==もう書[か]きました==。でも、明日[あした]の会議[かいぎ]の資料[しりょう]はまだ作[つく]っていません。あと十分[じゅっぷん]で終[お]わらせます。',
    translation:'Today’s work is already done. I’ve already written my email replies too. However, I haven’t made tomorrow’s meeting slides yet. I’ll finish them in ten minutes.',
    note:'Pairing もう〜ました (done) with まだ〜ていません (not yet) makes status updates effortless.',
   },
   comparison:{
    heading:'もう + V ました (“already”) vs まだ + V ていません (“not yet”)',
    leftLabel:'もう + V ました',
    rightLabel:'まだ + V ていません',
    rows:[
     {aspect:'Status',left:'**Already completed**',right:'**Still unfinished** as of now'},
     {aspect:'Verb form',left:'**Past affirmative (ました)**',right:'**Negative progressive (ていません)**'},
     {aspect:'Example',left:'==もう==切符[きっぷ]を==買[か]いました==。',right:'==まだ==切符[きっぷ]を==買[か]っていません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not pair もう (“already”) with V ます',
     wrong:'はい、もうご飯[はん]を食[た]べます。',
     right:'はい、==もう==ご飯[はん]を==食[た]べました==。',
     reason:'To state that an action is already finished, pair **もう** with past tense **V ました**.',
    },
    {
     kind:'boundary',
     badge:'Negative reply swaps もう → まだ〜ていません',
     wrong:'いいえ、もう食[た]べませんでした。',
     right:'いいえ、==まだ食[た]べていません==。',
     reason:'To reply “not yet”, switch もう to **まだ** and change the verb to **V ていません**!',
    },
   ],
  },
  writing:{
   heading:'Try reporting two tasks you have already finished today.',
   prompt:'Write 2 sentences using もう + V ました (and optionally add 1 contrast using まだ〜ていません).',
   aids:[
    {ja:'もう〜ました',meaning:'already …'},
    {ja:'終[お]わりました',meaning:'finished'},
    {ja:'買[か]いました',meaning:'bought'},
    {ja:'まだ〜ていません',meaning:'haven’t … yet'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Pairs もう cleanly with past affirmative V ました.',
    'Switches to まだ + V ていません if adding a “not yet” sentence.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Already',value:'==もう== + V ==ました==',isJa:true},
    {key:'Question',value:'==もう== + V ==ましたか== (“Have you … yet?”)',isJa:true},
    {key:'Reply “not yet”',value:'いいえ、==まだです== / ==まだ V ていません==',isJa:true},
    {key:'With negative',value:'==もう== + V ません (“not … anymore”)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Pair **もう** (“already”) with **V ました**, and switch to **まだ + V ていません** (never もう〜ませんでした) to answer “not yet”.',
   reminder:{ja:'はい、==もう==宿題[しゅくだい]を==しました==。',translation:'Yes, I have already done my homework.'},
   relatedTitle:'Time-aspect partners',
   related:[
    {ja:'まだ V ていません',meaning:'haven’t … yet'},
    {ja:'V ました',meaning:'polite past'},
    {ja:'もうすぐ',meaning:'very soon'},
   ],
  },
  practiceLead:'Match もう with V ました for completed actions, and switch to まだ + V ていません for “not yet”.',
 },
};
