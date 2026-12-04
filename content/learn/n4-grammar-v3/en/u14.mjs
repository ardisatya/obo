export default {
 G092:{
  id:'G092',
  strandLabel:'Time, Aspect & Change · Change Going Forward (ていく)',
  meaning:{
   heading:'Describe a change, trend, or effort continuing into the future.',
   lead:'Picture a timeline moving **forward away from now into the future** (`今[いま] → これから`): user numbers steadily climbing, technology advancing, or your resolve to keep studying Japanese! That forward-moving feel is ==V-ていく== (**ていきます**).',
   beforeAfter:{
    beforeLabel:'Plain statement of change (no timeline flow)',
    beforeText:'これから利用[りよう]する人[ひと]が増[ふ]えます。',
    beforeIsJapanese:true,
    beforeSub:'From now on, the number of users will increase.',
    afterLabel:'Gradual trend continuing forward (ていく)',
    afterJa:'これから利用[りよう]する人[ひと]が少[すこ]しずつ==増[ふ]えていく==でしょう。',
    afterSub:'From now on, the number of users will likely keep growing little by little.',
   },
   breakdownTitle:'Sentence breakdown · V-て (change) + いく (forward into future)',
   tokens:[
    {ja:'これから',role:'Forward time direction',literal:'from now on'},
    {ja:'少[すこ]しずつ増[ふ]え==て==',role:'Change verb (V-て)',literal:'increasing gradually'},
    {ja:'==いく==でしょう',role:'Continuing into the future',literal:'will keep going forward',focus:true},
   ],
   contextSignals:['これから〜ていく (from now on…)','今後[こんご]〜ていく (going forward)','どんどん〜ていく (more and more)','続[つづ]けていく (keep continuing)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach いく.',
   lead:'Completely regular: **V-て / V-で + **==いく== (`増[ふ]えていく`, `進[すす]んでいく`, `慣[な]れていく`). It pairs naturally with direction and pace cues like **これから** (“from now on”), **今後[こんご]** (“hereafter”), **少[すこ]しずつ** (“bit by bit”), and **どんどん** (“rapidly”)!',
   chainTitle:'Dict V → V-て / V-で → + いく / いきます',
   chainKind:'transform',
   steps:[
    {form:'増[ふ]える · 進[すす]む · 頑張[がんば]る',label:'Change / effort verb'},
    {form:'増[ふ]えて · 進[すす]んで · 頑張[がんば]って',label:'て / で form'},
    {form:'==増[ふ]えていく · 頑張[がんば]っていきます==',label:'Keep growing / keep pushing ahead',focus:true},
   ],
   tables:[
    {
     heading:'Two core flavors of 〜ていく at JLPT N4',
     headers:['Flavor','Example sentence','Meaning'],
     rows:[
      {
       cells:['Future trend','今後[こんご]、リモートワークがもっと==広[ひろ]がっていく==と思[おも]います。','Going forward, I think remote work will continue spreading.'],
       jaCols:[1],
       badge:{text:'Future trend',tone:'mint'},
      },
      {
       cells:['Ongoing resolve','これからも日本語[にほんご]の勉強[べんきょう]を==続[つづ]けていきます==。','From here on, I will keep continuing my Japanese studies.'],
       jaCols:[1],
       badge:{text:'Resolve',tone:'sky'},
      },
      {
       cells:['Opposite arrow! (G093 てくる)','最近[さいきん]、リモートワークが==広[ひろ]がってきました==。','Lately remote work has become more widespread (past → now).'],
       jaCols:[1],
       badge:{text:'Past → Now!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Golden timeline arrow:** Remember one simple picture! **〜てくる** (G093) = arrow from **past → arriving at NOW**. **〜ていく** (G092) = arrow from **NOW → heading into the FUTURE**!',
   qa:[
    {speaker:'A',ja:'来月[らいげつ]から新[あたら]しい仕事[しごと]ですね。大変[たいへん]そうですか。',translation:'Starting your new job next month! Does it look tough?'},
    {speaker:'B',ja:'最初[さいしょ]は緊張[きんちょう]しますが、少[すこ]しずつ==慣[な]れていきたい==と思[おも]います。',translation:'I’ll be nervous at first, but I hope to get used to it little by little going forward.'},
   ],
  },
  examples:{
   heading:'Polished and natural for trend reports, future forecasts, resolutions, and closing talks.',
   lead:'**〜ていく** also describes things fading away from view (`雪[ゆき]が溶[と]けていく` = “the snow gradually melts away”).',
   sentence:{
    label:'Sentence · Forecasting steady growth',
    ja:'これからこのサービスを使[つか]う人[ひと]が、少[すこ]しずつ==増[ふ]えていく==でしょう。',
    translation:'From now on, people using this service will likely keep increasing little by little.',
    note:'これから (forward direction) + 少[すこ]しずつ (pace) + 増[ふ]えていくでしょう (forecast).',
   },
   dialogue:{
    label:'Dialogue · Talking about warming weather',
    turns:[
     {speaker:'A',ja:'今日[きょう]はもう半袖[はんそで]でもいいくらいですね。',translation:'It’s practically warm enough for short sleeves today.'},
     {speaker:'B',ja:'ええ、来週[らいしゅう]からもっと==暑[あつ]くなっていく==そうですよ。',translation:'Yes, they say it’s going to keep getting even hotter starting next week.'},
    ],
    note:'暑[あつ]くなる → 暑[あつ]くなって + いく tracks rising heat from now into next week.',
   },
   reading:{
    label:'Short reading · Town plaza renewal plan',
    ja:'私[わたし]の町[まち]では、今年[ことし]から駅前[えきまえ]の広場[ひろば]を新[あたら]しくする計画[けいかく]が始[はじ]まりました。これから木[き]を植[う]えたりベンチを置[お]いたりして、町[まち]の景色[けしき]がどんどん==変[か]わっていく==予定[よてい]です。子[こ]どもからお年寄[としよ]りまで集[あつ]まりやすい場所[ばしょ]に==なっていく==でしょう。',
    translation:'In my town, a plan to renew the station plaza began this year. From now on, trees will be planted and benches added, so the town’s scenery is slated to keep changing rapidly. It will surely grow into a welcoming place for everyone from kids to seniors.',
    note:'変[か]わっていく and なっていく spotlight development unfolding from now into the future.',
   },
   comparison:{
    heading:'Comparison · 〜ていく (Now → Future) vs 〜てくる (Past → Now)',
    columns:[
     {label:'〜ていく (G092)',tone:'mint'},
     {label:'〜てくる (G093)',tone:'sky'},
    ],
    rows:[
     {aspect:'Timeline arrow',cells:['**Now → into the future**','**Past → up to now**']},
     {aspect:'Cue words',cells:['`これから` · `今後[こんご]` · `〜ていきたい`','`最近[さいきん]` · `今[いま]まで` · `〜てきました`']},
     {aspect:'Example',ja:true,cells:['これから==寒[さむ]くなっていく==。','最近[さいきん]==寒[さむ]くなってきた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use てくる (not ていく) for trends up to now!',
     wrong:'最近[さいきん]、夜[よる]がだんだん涼[すず]しくなっていきました。',
     right:'最近[さいきん]、夜[よる]がだんだん==涼[すず]しくなってきました==。',
     reason:'Changes developing from earlier up to **right now** (`最近[さいきん]`) require **〜てきました**, not ていきました.',
    },
    {
     kind:'boundary',
     badge:'Keep で on で-form verbs!',
     wrong:'これからもみんなで楽[たの]しく学[まな]んていきます。',
     right:'これからもみんなで楽[たの]しく==学[まな]んでいきます==。',
     reason:'学[まな]ぶ takes **学[まな]んで**, giving **学[まな]んでいきます**.',
    },
   ],
  },
  writing:{
   heading:'Write a future trend prediction or personal commitment going forward using 〜ていきます / 〜ていくでしょう!',
   prompt:'Write 1–2 sentences using これから / 今後[こんご] + V-ていく.',
   starter:'これから（topic）が（V-て）==いくでしょう / いきます==。',
   aids:[
    {ja:'これから',meaning:'from now on'},
    {ja:'増[ふ]えていく',meaning:'will keep increasing'},
    {ja:'変[か]わっていく',meaning:'will keep changing'},
    {ja:'続[つづ]けていきます',meaning:'will keep continuing'},
    {ja:'頑張[がんば]っていきます',meaning:'will keep doing my best'},
   ],
   placeholder:'Write your future change or resolve here…',
   rubric:[
    'Accurately builds V-て / V-で + いく.',
    'Describes development or ongoing effort heading from now into the future.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==いく / いきます==',isJa:true},
    {key:'Time arrow',value:'Now → Future (`これから` · `今後[こんご]`)',isJa:true},
    {key:'Resolve',value:'これからも〜==ていきます / ていきたい==',isJa:true},
    {key:'Twin',value:'==〜てくる== = past → now',isJa:true},
   ],
   exceptionTitle:'Check the timeline arrow!',
   exceptionBody:'`これから` (ahead) → **〜ていく**. `最近[さいきん] / 今[いま]まで` (up to now) → **〜てくる**.',
   reminder:{ja:'これからも毎日[まいにち]==頑張[がんば]っていきます==。',translation:'From now on too, I will keep giving my best every day.'},
   relatedTitle:'Time-direction & change family',
   related:[
    {ja:'〜てくる (change)',meaning:'developed up to now'},
    {ja:'〜てくる (go & return)',meaning:'go do something and come back'},
    {ja:'〜ようになる',meaning:'come to be able / accustomed'},
   ],
  },
  practiceLead:'Use V-て/V-で + いく for trends or efforts continuing from now into the future, and keep its direction clear from 〜てくる.',
 },

 G093:{
  id:'G093',
  strandLabel:'Time, Aspect & Change · Change Up to Now (てくる)',
  meaning:{
   heading:'Describe a change, habit, or sensation developing up to now.',
   lead:'The air suddenly turned chilly, your Japanese is starting to click, or the neighborhood has changed since last year? Any process **moving from the past toward right now** takes ==V-てくる== (**〜てきました**)!',
   beforeAfter:{
    beforeLabel:'Simple completed change',
    beforeText:'日本語[にほんご]が分[わ]かるようになりました。',
    beforeIsJapanese:true,
    beforeSub:'I became able to understand Japanese.',
    afterLabel:'Gradual progress arriving at now (てきました)',
    afterJa:'最近[さいきん]、日本語[にほんご]が少[すこ]しずつ==分[わ]かってきました==。',
    afterSub:'Lately I’ve started understanding Japanese little by little.',
   },
   breakdownTitle:'Sentence breakdown · V-て (change) + きました (up to now)',
   tokens:[
    {ja:'最近[さいきん]、',role:'Up-to-now cue',literal:'lately'},
    {ja:'少[すこ]しずつ分[わ]かっ==て==',role:'Gradual process (V-て)',literal:'understanding bit by bit'},
    {ja:'==きました==',role:'Arriving at the present',literal:'has developed up to now',focus:true},
   ],
   contextSignals:['最近[さいきん]〜てきました','だんだん〜てきた (gradually becoming…)','急[きゅう]に〜てきた (suddenly started…)','ずっと〜てきた (kept …ing up to now)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach くる or きました.',
   lead:'When reporting a shift you feel **right now**, Japanese almost always uses the past form ==〜てきた / 〜てきました== (`雨[あめ]が==降[ふ]ってきました==` = “Hey, it’s starting to rain!”, `おなかが==すいてきました==` = “I’m getting hungry!”). Notice that even with past `きた`, it describes a shift **taking effect right now**!',
   chainTitle:'Dict V → V-て / V-で → + きた / きました',
   chainKind:'transform',
   steps:[
    {form:'変[か]わる · 寒[さむ]くなる · 降[ふ]る',label:'Change / emerging verb'},
    {form:'変[か]わって · 寒[さむ]くなって · 降[ふ]って',label:'て-form'},
    {form:'==変[か]わってきました · 降[ふ]ってきました==',label:'Has developed / just started now',focus:true},
   ],
   tables:[
    {
     heading:'Three core nuances of change 〜てくる',
     headers:['Nuance','Example sentence','Meaning'],
     rows:[
      {
       cells:['Gradual shift up to now','最近[さいきん]、町[まち]の景色[けしき]が少[すこ]しずつ==変[か]わってきました==。','Lately the town’s scenery has gradually been changing.'],
       jaCols:[1],
       badge:{text:'Gradual',tone:'mint'},
      },
      {
       cells:['Just starting right now!','あ、急[きゅう]に雨[あめ]が==降[ふ]ってきました==よ！','Oh, it suddenly started raining!'],
       jaCols:[1],
       badge:{text:'Emerging now!',tone:'sky'},
      },
      {
       cells:['Continued from past to now','十年[じゅうねん]ずっとこの仕事[しごと]を==続[つづ]けてきました==。','I have kept doing this work for ten straight years up to now.'],
       jaCols:[1],
       badge:{text:'Past → Now',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Separating G093 from G094 (both てくる!):** In G093, **〜てくる** shows **change developing up to now** (`寒[さむ]くなってきました`, `増[ふ]えてきました`). In G094, **〜てくる** with an action verb means **go do something and return** (`買[か]ってきます`). The verb type and context make the meaning unmistakable!',
   qa:[
    {speaker:'A',ja:'日本[にほん]の生活[せいかつ]にはもう慣[な]れましたか。',translation:'Have you gotten used to life in Japan yet?'},
    {speaker:'B',ja:'はい、半年[はんとし]たって、だいぶ==慣[な]れてきました==！',translation:'Yes, after half a year, I’ve pretty much gotten used to it!'},
   ],
  },
  examples:{
   heading:'One of the liveliest daily Japanese patterns—ideal for weather shifts, hunger, and study progress.',
   lead:'Watch the pace adverbs paired with 〜てきました: **少[すこ]しずつ / だんだん** (gradual) vs **急[きゅう]に** (sudden)!',
   sentence:{
    label:'Sentence · Gradual neighborhood change',
    ja:'最近[さいきん]、駅[えき]の周[まわ]りの様子[ようす]がだいぶ==変[か]わってきました==。',
    translation:'Lately the area around the station has changed quite a bit.',
    note:'変[か]わる → 変[か]わって + きました tracks change developing up to today.',
   },
   dialogue:{
    label:'Dialogue · Feeling the evening chill and hunger',
    turns:[
     {speaker:'A',ja:'夕方[ゆうがた]になって、急[きゅう]に==寒[さむ]くなってきました==ね。',translation:'Now that it’s evening, it’s suddenly gotten chilly.'},
     {speaker:'B',ja:'本当[ほんとう]ですね。そろそろおなかも==すいてきました==。どこか暖[あたた]かいものを食[た]べましょうか。',translation:'It really has. I’m getting hungry too. Want to grab something warm?'},
    ],
    note:'寒[さむ]くなってきました and おなかがすいてきました are two classic everyday Japanese lines!',
   },
   reading:{
    label:'Short reading · Noticing real progress in Japanese',
    ja:'日本語[にほんご]の勉強[べんきょう]を始[はじ]めて一年[いちねん]になります。最初[さいしょ]はニュースを聞[き]いてもほとんど分[わ]かりませんでしたが、最近[さいきん]はキーワードが少[すこ]しずつ==聞[き]き取[と]れるようになってきました==。漢字[かんじ]も前[まえ]より==読[よ]めてきた==ので、勉強[べんきょう]がますます楽[たの]しいです。',
    translation:'It’s been a year since I started studying Japanese. At first I barely understood anything on the news, but lately I’ve gradually become able to catch keywords. I’m starting to read more kanji than before too, making study even more fun.',
    note:'〜ようになってきました (“have gradually become able to…”) is super natural for learning milestones!',
   },
   comparison:{
    heading:'Comparison · 〜てきた (Change up to now · G093) vs 〜てくる (Go & return · G094)',
    columns:[
     {label:'〜てくる (Change · G093)',tone:'mint'},
     {label:'〜てくる (Go & return · G094)',tone:'sky'},
    ],
    rows:[
     {aspect:'Verb type',cells:['**Change / sensation** verbs (`増[ふ]える`, `降[ふ]る`, `なる`, `慣[な]れる`)','**Out-and-back action** verbs (`買[か]う`, `洗[あら]う`, `見[み]る`, `聞[き]く`)']},
     {aspect:'Core meaning',cells:['Developed up to now / just emerging','Go do V elsewhere → return to base']},
     {aspect:'Example',ja:true,cells:['雨[あめ]が==降[ふ]ってきました==。','傘[かさ]を==買[か]ってきます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use てくる (not ていく) for changes arriving at now!',
     wrong:'さっきから急[きゅう]に風[かぜ]が強[つよ]くなっていきました。',
     right:'さっきから急[きゅう]に風[かぜ]が==強[つよ]くなってきました==。',
     reason:'Changes developing from moments ago up to **right now** require **〜てきました**, not ていきました.',
    },
    {
     kind:'boundary',
     badge:'Put politeness only at the end (きました), not on the front verb!',
     wrong:'だんだん暖[あたた]かくなりますきました。',
     right:'だんだん==暖[あたた]かくなってきました==。',
     reason:'Keep the front verb in **て-form** (`暖[あたた]かくなって`), putting politeness and tense on final **きました**.',
    },
   ],
  },
  writing:{
   heading:'Write about a recent change in weather, daily life, or your Japanese progress using 〜てきました!',
   prompt:'Write 1–2 sentences using 最近[さいきん] / だんだん / 急[きゅう]に + V-てきました.',
   starter:'最近[さいきん]、（topic）が（少[すこ]しずつ / だんだん）（V-て）==きました==。',
   aids:[
    {ja:'最近[さいきん]',meaning:'lately'},
    {ja:'だんだん',meaning:'gradually'},
    {ja:'分[わ]かってきました',meaning:'have started understanding'},
    {ja:'慣[な]れてきました',meaning:'have gotten used to'},
    {ja:'寒[さむ]くなってきました',meaning:'has started getting cold'},
   ],
   placeholder:'Write your recent change with 〜てきました here…',
   rubric:[
    'Accurately builds V-て / V-で + きました.',
    'Describes change developing from earlier up to now or a sensation just starting.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==きた / きました==',isJa:true},
    {key:'Time arrow',value:'Past → Now (`最近[さいきん]` · `だんだん`)',isJa:true},
    {key:'Emerging now',value:'雨[あめ]が==降[ふ]ってきた== · おなかが==すいてきた==',isJa:true},
    {key:'Progress',value:'〜ように==なってきました== (starting to be able)',isJa:true},
   ],
   exceptionTitle:'てきました = felt RIGHT NOW!',
   exceptionBody:'Even with past `きました`, sentences like **寒[さむ]くなってきました** report a shift you feel **right at this moment**!',
   reminder:{ja:'日本語[にほんご]が少[すこ]しずつ==分[わ]かってきました==。',translation:'I’ve gradually started understanding Japanese.'},
   relatedTitle:'Time-direction & change family',
   related:[
    {ja:'〜ていく',meaning:'develop into the future'},
    {ja:'〜てくる (go & return)',meaning:'go do something and return'},
    {ja:'〜ようになる',meaning:'come to be able / accustomed'},
   ],
  },
  practiceLead:'Attach きました to て-form verbs to express changes developing up to now or sensations just starting to emerge.',
 },

 G094:{
  id:'G094',
  strandLabel:'Ability, Plans & Intentions · Going and Coming Back (てくる)',
  meaning:{
   heading:'Say that you are stepping out briefly to do something and returning.',
   lead:'Sitting with friends and running out to grab coffee or wash your hands? Instead of plain `コーヒーを買[か]います`, native speakers add ==〜てくる== (**〜てきます**): `ちょっとコーヒーを==買[か]ってきます==` (“I’ll go grab a coffee and be right back”)! That single ending reassures everyone **you are returning here**.',
   visual:{
    mode:'perspective',
    actorRole:'Home base (here now)',
    actorJa:'ここ（席[せき]・家[いえ]）',
    actorSub:'Leave briefly and RETURN here',
    actionJa:'ちょっと==買[か]ってきます==',
    actionLabel:'Go do V → come right back',
    targetRole:'Quick destination',
    targetJa:'コンビニ・受付[うけつけ]',
    targetSub:'Place where you do V',
   },
   breakdownTitle:'Sentence breakdown · V-て (action elsewhere) + きます (return here)',
   tokens:[
    {ja:'ちょっとコンビニで',role:'Quick errand spot',literal:'at the convenience store'},
    {ja:'コーヒーを買[か]っ==て==',role:'Action there (V-て)',literal:'buy coffee'},
    {ja:'==きます==',role:'Guaranteed return here',literal:'and come right back',focus:true},
   ],
   contextSignals:['ちょっと〜てきます (excuse me a sec…)','買[か]ってきます (go buy & return)','見[み]てきます (go check & return)','手[て]を洗[あら]ってきます'],
  },
  formation:{
   heading:'Put the action verb in て-form, then attach くる.',
   lead:'Simple and crisp: **V-て / V-で + **==きます== (heading out and coming back) or ==きました== (went out, did it, and just came back!). Opening with **ちょっと** (“just a sec”) sounds super natural when stepping away from a table or group.',
   chainTitle:'Dict V → V-て / V-で → + きます / きました',
   chainKind:'transform',
   steps:[
    {form:'買[か]う · 見[み]る · 聞[き]く',label:'Action at destination'},
    {form:'買[か]って · 見[み]て · 聞[き]いて',label:'て-form'},
    {form:'==買[か]ってきます · 聞[き]いてきました==',label:'Go buy / Went and asked',focus:true},
   ],
   tables:[
    {
     heading:'Essential daily 〜てくる (go-and-return) phrases',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {
       cells:['Stepping away briefly','ちょっと手[て]を==洗[あら]ってきます==。','I’m going to wash my hands real quick (be right back).'],
       jaCols:[1],
       badge:{text:'Very common!',tone:'mint'},
      },
      {
       cells:['Quick grocery run','スーパーで牛乳[ぎゅうにゅう]を==買[か]ってきます==。','I’ll run to the supermarket and grab some milk.'],
       jaCols:[1],
      },
      {
       cells:['Just returned from errand','受付[うけつけ]で時間[じかん]を==聞[き]いてきました==。','I went to reception to ask the time (and came back).'],
       jaCols:[1],
       badge:{text:'てきました',tone:'sky'},
      },
      {
       cells:['Daily goodbye at home!','==行[い]ってきます==！','I’m heading out! (and I’ll be back!)'],
       jaCols:[1],
       badge:{text:'Origin of いってきます!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Did you know?** The everyday goodbye **いってきます** (`行[い]ってきます`) is literally `行[い]く` + **〜てきます** (“I’ll go and come back home”)! That’s why you don’t say it when moving away permanently.',
   qa:[
    {speaker:'A',ja:'あれ、田中[たなか]さん、どこへ行[い]くんですか。',translation:'Oh, Tanaka-san, where are you heading?'},
    {speaker:'B',ja:'ちょっと郵便局[ゆうびんきょく]で手紙[てがみ]を==出[だ]してきます==。十分[じゅっぷん]で戻[もど]りますね。',translation:'I’m just popping over to the post office to mail a letter. I’ll be back in ten minutes.'},
   ],
  },
  examples:{
   heading:'Used constantly at home, at the office, in class, and while traveling with friends.',
   lead:'Saying `ちょっと見[み]てきます` (“I’ll go take a quick look”) immediately lets everyone know you’re **coming right back**.',
   sentence:{
    label:'Sentence · Stepping out to buy water',
    ja:'ちょっと自販機[じはんき]で水[みず]を==買[か]ってきます==ね。',
    translation:'I’m going to go grab water from the vending machine real quick.',
    note:'買[か]う → 買[か]って + きます (go to machine → buy → come back here).',
   },
   dialogue:{
    label:'Dialogue · Checking a bus schedule while waiting',
    turns:[
     {speaker:'A',ja:'次[つぎ]のバス、何時[なんじ]に出[で]るか分[わ]かる？',translation:'Do you know what time the next bus leaves?'},
     {speaker:'B',ja:'うーん、案内板[あんないばん]をちょっと==見[み]てくる==よ。ここで荷物[にもつ]を見[み]ててくれる？',translation:'Hmm, I’ll go check the info board real quick. Can you watch our bags here?'},
    ],
    note:'見[み]てくるよ (casual) = go check and return to the meeting spot.',
   },
   reading:{
    label:'Short reading · Quick errand before a meeting',
    ja:'会議[かいぎ]の十分前[じゅっぷんまえ]に準備[じゅんび]をしていましたが、資料[しりょう]が三部[さんぶ]足[た]りませんでした。私[わたし]は同僚[どうりょう]に「すぐコピーを==取[と]ってきます==」と言[い]って部屋[へや]を出[で]ました。急[いそ]いで==印刷[いんさつ]してきました==ので、時間[じかん]に間[ま]に合[あ]いました。',
    translation:'Ten minutes before the meeting we were setting up, but we were three handouts short. I told my coworker, “I’ll go make copies right away,” and stepped out. I hurried back with the fresh prints, so we made it in time.',
    note:'取[と]ってきます (stepping out to do it) → 印刷[いんさつ]してきました (reporting back after doing it).',
   },
   comparison:{
    heading:'Comparison · V-てきます (Go & return · G094) vs V-ます (Plain action)',
    columns:[
     {label:'V-てきます (G094)',tone:'mint'},
     {label:'V-ます (Plain)',tone:'sky'},
    ],
    rows:[
     {aspect:'Movement implied',cells:['Explicit: **leave → do V → return here**','States V only (unclear whether you’re coming back)']},
     {aspect:'Social feel',cells:['**Considerate & clear** (“Be right back!”)','Can feel abrupt when stepping away']},
     {aspect:'Example',ja:true,cells:['ちょっと電話[でんわ]を==かけてきます==。','電話[でんわ]を==かけます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Convert to て/で form before きます!',
     wrong:'ちょっと受付[うけつけ]で聞[き]くきます。',
     right:'ちょっと受付[うけつけ]で==聞[き]いてきます==。',
     reason:'Always put the verb in て/で form (`聞[き]く → 聞[き]いて`, `読[よ]む → 読[よ]んで`) before **きます**.',
    },
    {
     kind:'boundary',
     badge:'Don’t use 〜てきます if you aren’t coming back!',
     wrong:'お先[さき]に失礼[しつれい]します。家[いえ]に帰[かえ]ってきます。（leaving work for the day）',
     right:'お先[さき]に失礼[しつれい]します。',
     reason:'`帰[かえ]ってきます` implies going home briefly and **coming right back to the office**! Use a standard farewell when leaving for good.',
    },
   ],
  },
  writing:{
   heading:'Imagine stepping away briefly from friends or your desk—write a quick “be right back” line with 〜てきます!',
   prompt:'Write 1–2 sentences using ちょっと + V-てきます (or V-てきました to report returning).',
   starter:'ちょっと（placeで）（V-て）==きます==。',
   aids:[
    {ja:'ちょっと',meaning:'just a moment'},
    {ja:'買[か]ってきます',meaning:'go buy and come back'},
    {ja:'手[て]を洗[あら]ってきます',meaning:'go wash hands and return'},
    {ja:'見[み]てきます',meaning:'go check and return'},
    {ja:'聞[き]いてきました',meaning:'went and asked'},
   ],
   placeholder:'Write your go-and-return 〜てきます sentence here…',
   rubric:[
    'Converts the verb accurately to て/で form before きます / きました.',
    'Fits a brief round trip returning to the starting point.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Stepping out',value:'ちょっと V-て + ==きます==',isJa:true},
    {key:'Just returned',value:'V-て + ==きました==',isJa:true},
    {key:'Casual',value:'V-て + ==くる==よ',isJa:true},
    {key:'vs G093',value:'G093 = change up to now · ==G094== = go & return'},
   ],
   exceptionTitle:'Must include coming BACK!',
   exceptionBody:'Always implies **returning to your starting spot** (just like `いってきます`). Don’t use it when leaving for good!',
   reminder:{ja:'ちょっとコーヒーを==買[か]ってきます==ね。',translation:'I’m going to go grab a coffee and be right back.'},
   relatedTitle:'Auxiliary てくる / ていく family',
   related:[
    {ja:'〜てくる (change)',meaning:'developed up to now'},
    {ja:'〜ていく',meaning:'develop into the future'},
    {ja:'〜ついでに',meaning:'while you’re at it'},
   ],
  },
  practiceLead:'Convert verbs accurately to て/で form before きます/きました, and use it for going elsewhere to do something and returning to your base.',
 },

 G095:{
  id:'G095',
  strandLabel:'Time, Aspect & Change · Doing Two Things at Once (ながら)',
  meaning:{
   heading:'State that the same person does two activities at the same time.',
   lead:'Studying **while** listening to music, or walking **while** chatting with a friend? Use ==V1-stem + ながら + V2==! Two crisp rules keep it spotless: **(1) BOTH actions MUST have the exact same actor**, and **(2) the MAIN action goes at the end (V2)** while V1 is the secondary backdrop!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'V1 · Secondary action (ます-stem)',
    leftJa:'音楽[おんがく]を聞[き]き',
    leftSub:'While listening to music',
    bridgeJa:'==ながら==',
    bridgeLabel:'“while”',
    rightLabel:'V2 · MAIN action (same subject!)',
    rightJa:'日本語[にほんご]を勉強[べんきょう]します。',
    rightSub:'I study Japanese.',
   },
   breakdownTitle:'Sentence breakdown · V1 ます-stem + ながら + main V2',
   tokens:[
    {ja:'音楽[おんがく]を聞[き]き',role:'Backdrop action (ます-stem)',literal:'listening to music'},
    {ja:'==ながら==、',role:'Simultaneous (“while”)',literal:'while',focus:true},
    {ja:'日本語[にほんご]を勉強[べんきょう]します',role:'Main action (same actor)',literal:'study Japanese'},
   ],
   contextSignals:['Vます-stem＋ながら','話[はな]しながら (while talking)','見[み]ながら (while looking)','働[はたら]きながら (while working)'],
  },
  formation:{
   heading:'Drop ます from the secondary verb, attach ながら, and put the main action last.',
   lead:'One of the cleanest forms in N4: **V1 ます-stem + **==ながら==** + V2** (`飲[の]みます → 飲[の]み==ながら==`, `見[み]ます → 見[み]==ながら==`, `運転[うんてん]します → 運転[うんてん]し==ながら==`). The two activities can overlap right this second OR run in parallel over a life stage (`働[はたら]き==ながら==大学[だいがく]に通[かよ]っています` = “attending university while working”)!',
   chainTitle:'V1 ます → drop ます → + ながら + V2 (main)',
   chainKind:'transform',
   steps:[
    {form:'聞[き]きます · 見[み]ます · 働[はたら]きます',label:'V1 ます-form'},
    {form:'聞[き]き · 見[み] · 働[はたら]き',label:'Drop ます (ます-stem)'},
    {form:'==聞[き]きながら勉強[べんきょう]する==',label:'Backdrop + ながら + Main action',focus:true},
   ],
   tables:[
    {
     heading:'Using 〜ながら (simultaneous moments & parallel periods)',
     headers:['Type','Example sentence','Main action (V2)'],
     rows:[
      {
       cells:['Same moment','コーヒーを==飲[の]みながら==新聞[しんぶん]を読[よ]みます。','**Reading the paper** (coffee = backdrop)'],
       jaCols:[1],
       badge:{text:'V2 = Main!',tone:'mint'},
      },
      {
       cells:['Safety rules','スマホを==見[み]ながら==歩[ある]いてはいけません。','**Walking** (looking at phone = backdrop)'],
       jaCols:[1],
      },
      {
       cells:['Parallel period','アルバイトを==しながら==日本語[にほんご]学校[がっこう]に通[かよ]っています。','**Attending school** (part-time job = parallel)'],
       jaCols:[1],
       badge:{text:'Parallel!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Two golden rules:** **(1)** V1 and V2 **MUST share the same subject**—for two different people (`While Mom cooks, Dad reads`), NEVER use ながら (use **〜間[あいだ]**)! **(2)** Always put the main focus in **V2** (`地図[ちず]を見[み]ながら歩[ある]く` = walking while checking a map).',
   qa:[
    {speaker:'A',ja:'電車[でんしゃ]の中[なか]でよく何[なに]をしていますか。',translation:'What do you usually do on the train?'},
    {speaker:'B',ja:'外[そと]の景色[けしき]を==見[み]ながら==、友達[ともだち]とメッセージのやり取[と]りをしています。',translation:'I text with friends while looking out at the scenery.'},
   ],
  },
  examples:{
   heading:'Everyday workhorse for daily habits, safety notices, and balancing work with study.',
   lead:'Tense and politeness appear solely on **V2** at the end; V1 before ながら always stays a bare ます-stem!',
   sentence:{
    label:'Sentence · Walking and chatting with a friend',
    ja:'友達[ともだち]と==話[はな]しながら==駅[えき]まで歩[ある]きました。',
    translation:'I walked to the station while chatting with a friend.',
    note:'話[はな]します → 話[はな]し + ながら; same subject does both (友達[ともだち]と = companion).',
   },
   dialogue:{
    label:'Dialogue · Fitting study into a busy workday',
    turns:[
     {speaker:'A',ja:'仕事[しごと]が忙[いそが]しいのに、いつ勉強[べんきょう]しているんですか。',translation:'With work so busy, when do you find time to study?'},
     {speaker:'B',ja:'会社[かいしゃ]へ==歩[ある]きながら==、イヤホンで日本語[にほんご]のリスニングを聞[き]いているんです。',translation:'I listen to Japanese audio on earphones while walking to the office.'},
    ],
    note:'歩[ある]きながら (backdrop) + 聞[き]いている (main point of the reply).',
   },
   reading:{
    label:'Short reading · Relaxing Friday nights at a café',
    ja:'金曜日[きんようび]の夜[よる]は、仕事[しごと]の帰[かえ]りに駅[えき]の近[ちか]くのカフェに寄[よ]ります。窓[まど]の席[せき]で温[あたた]かい紅茶[こうちゃ]を==飲[の]みながら==、一週間[いっしゅうかん]の日記[にっき]を書[か]くのが好[す]きです。静[しず]かな音楽[おんがく]を==聞[き]きながら==ゆっくり過[す]ごすと、疲[つか]れが取[と]れます。',
    translation:'On Friday nights I stop by a café near the station on my way home. I love writing my weekly journal at a window seat while sipping hot tea. Unwinding while listening to gentle music melts my fatigue away.',
    note:'飲[の]みながら and 聞[き]きながら set the cozy backdrop around each main activity.',
   },
   comparison:{
    heading:'Comparison · V-stem＋ながら vs 〜間[あいだ]',
    columns:[
     {label:'V1-stem＋ながら V2',tone:'mint'},
     {label:'A間[あいだ]、B',tone:'sky'},
    ],
    rows:[
     {aspect:'Subject rule',cells:['**MUST be the same person**','**Allows two different subjects** (`母[はは]が寝[ね]ている間[あいだ]、私[わたし]は…`)']},
     {aspect:'Nature of V1',cells:['Active, overlapping companion action','Any ongoing span or state']},
     {aspect:'Example',ja:true,cells:['テレビを==見[み]ながら==食事[しょくじ]する。','子[こ]どもが寝[ね]ている==間[あいだ]==、本[ほん]を読[よ]む。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use ます-stem before ながら, never dict V or て-form!',
     wrong:'音楽[おんがく]を聞[き]くながら走[はし]ります。',
     right:'音楽[おんがく]を==聞[き]きながら==走[はし]ります。',
     reason:'ながら always attaches to the **ます-stem** (`聞[き]きます → 聞[き]きながら`), never dictionary or て-form.',
    },
    {
     kind:'boundary',
     badge:'Never use ながら when V1 and V2 have different subjects!',
     wrong:'母[はは]が料理[りょうり]を作[つく]りながら、父[ちち]は新聞[しんぶん]を読[よ]んでいます。',
     right:'母[はは]が料理[りょうり]を作[つく]っている==間[あいだ]==、父[ちち]は新聞[しんぶん]を読[よ]んでいます。',
     reason:'Because Mom and Dad are **two different actors**, ながら is ungrammatical—use **〜間[あいだ]** instead.',
    },
   ],
  },
  writing:{
   heading:'Describe a multitasking habit from your daily life using 〜ながら!',
   prompt:'Write 1–2 sentences using V1-stem + ながら + main V2 (same actor for both!).',
   starter:'（V1 ます-stem）==ながら==、（main activity V2）。',
   aids:[
    {ja:'音楽[おんがく]を聞[き]きながら',meaning:'while listening to music'},
    {ja:'コーヒーを飲[の]みながら',meaning:'while drinking coffee'},
    {ja:'話[はな]しながら',meaning:'while talking'},
    {ja:'メモを取[と]りながら',meaning:'while taking notes'},
    {ja:'働[はたら]きながら',meaning:'while working'},
   ],
   placeholder:'Write your simultaneous activities with 〜ながら here…',
   rubric:[
    'Uses the ます-stem (never dict V or て-form) before ながら.',
    'Both verbs share the same actor with V2 as the main focus.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V1 (ます-stem) + ==ながら== + V2 (main)',isJa:true},
    {key:'Subject',value:'MUST be the same person for V1 and V2'},
    {key:'Focus',value:'V1 = backdrop · ==V2 = main action=='},
    {key:'Diff. subjects',value:'Switch to ==〜間[あいだ]== (G056)',isJa:true},
   ],
   exceptionTitle:'Same subject & main action in V2!',
   exceptionBody:'Never use ながら for two different people. Always place your core activity at the end (`メモを取[と]りながら聞[き]く`).',
   reminder:{ja:'音楽[おんがく]を==聞[き]きながら==ジョギングします。',translation:'I jog while listening to music.'},
   relatedTitle:'Simultaneous activity family',
   related:[
    {ja:'〜間[あいだ]',meaning:'throughout (allows diff. subjects)'},
    {ja:'〜まま',meaning:'leaving a state as is'},
    {ja:'〜ついでに',meaning:'while you’re at it'},
   ],
  },
  practiceLead:'Drop ます from V1 before ながら, ensure both verbs share one actor, and place the primary action in V2.',
 },

 G096:{
  id:'G096',
  strandLabel:'Time, Aspect & Change · Regular Intervals (おきに)',
  meaning:{
   heading:'State that something repeats at regular intervals or physical spacing.',
   lead:'Airport buses leave **every 30 minutes**, or streetlights stand **every 10 meters**? Use ==Number + Counter + おきに==! Rooted in `おく` (leaving a gap), it spotlights the **even spacing between consecutive occurrences**.',
   beforeAfter:{
    beforeLabel:'Single upcoming departure',
    beforeText:'次[つぎ]のバスは三十分後[さんじゅっぷんご]に出[で]ます。',
    beforeIsJapanese:true,
    beforeSub:'The next bus leaves in 30 minutes.',
    afterLabel:'Regular repeating interval (おきに)',
    afterJa:'このバスは==三十分[さんじゅっぷん]おきに==出[で]ます。',
    afterSub:'This bus departs at 30-minute intervals.',
   },
   breakdownTitle:'Sentence breakdown · Number + Counter + おきに',
   tokens:[
    {ja:'このバスは',role:'Schedule topic',literal:'this bus'},
    {ja:'三十分[さんじゅっぷん]==おきに==',role:'Regular interval (30 min)',literal:'every 30 minutes',focus:true},
    {ja:'出[で]ます',role:'Repeating event',literal:'departs'},
   ],
   contextSignals:['三十分[さんじゅっぷん]おきに (every 30 min)','十[じゅう]メートルおきに (every 10 m)','一日[いちにち]おきに (every other day!)','一[ひと]つおきに (every other one)'],
  },
  formation:{
   heading:'Attach おきに directly after a number and counter.',
   lead:'Strict and clean: ==Number + Counter + おきに== (`十五分[じゅうごふん]==おきに==`, `二時間[にじかん]==おきに==`, `百[ひゃく]メートル==おきに==`). **Watch the famous JLPT trap on days and items:** **一日[いちにち]おきに** means **“leaving 1 day in between”** (Mon → Wed → Fri = **every OTHER day**!), and **一[ひと]つおきに** means **“skipping 1 seat between each”**!',
   chainTitle:'Number + Counter (minutes / hours / meters / days) + おきに',
   chainKind:'formula',
   steps:[
    {form:'Number + Counter',label:'三十分[さんじゅっぷん] · 二時間[にじかん] · 一日[いちにち]'},
    {form:'＋ ==おきに==',label:'Even interval / gap',focus:true},
    {form:'Repeating verb',label:'出[で]ます · 並[なら]んでいます · 飲[の]みます'},
   ],
   tables:[
    {
     heading:'Reading 〜おきに accurately (clock/distance vs days/items!)',
     headers:['Expression','Actual pattern','Meaning'],
     rows:[
      {
       cells:['==十五分[じゅうごふん]おきに==','10:00 → 10:15 → 10:30 → 10:45','Every 15 minutes'],
       jaCols:[0],
       badge:{text:'Minutes / Hours',tone:'mint'},
      },
      {
       cells:['==十[じゅう]メートルおきに==','0m → 10m → 20m → 30m','Every 10 meters'],
       jaCols:[0],
      },
      {
       cells:['==一日[いちにち]おきに==','**Mon** · (Tue off) · **Wed** · (Thu off) · **Fri**','**Every OTHER day** (1-day gap!)'],
       jaCols:[0],
       badge:{text:'JLPT trap!',tone:'sand'},
      },
      {
       cells:['==一[ひと]つおきに==','（Occupied） · （Empty） · （Occupied） · （Empty）','Every other seat / skipping one'],
       jaCols:[0],
       badge:{text:'Skip 1!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Connection limit:** **〜おきに ONLY follows Number + Counter!** You cannot attach it to bare nouns (`駅[えき]おきに` ×) or verbs (`会[あ]うおきに` ×)—for “at every station” or “every time we meet,” switch to **〜ごとに** (G097)!',
   qa:[
    {speaker:'A',ja:'すみません、空港[くうこう]行[ゆ]きのバスはどのくらいの間隔[かんかく]で出[で]ますか。',translation:'Excuse me, how often do buses to the airport depart?'},
    {speaker:'B',ja:'昼間[ひるま]は==二十分[にじゅっぷん]おきに==出[で]ていますよ。',translation:'During the day they run every 20 minutes.'},
   ],
  },
  examples:{
   heading:'Vital for reading train/ferry timetables, medicine schedules, and seating instructions.',
   lead:'Read the short passage below to see how **一日[いちにち]おきに** maps straight onto Mon/Wed/Fri schedules!',
   sentence:{
    label:'Sentence · Airport bus frequency',
    ja:'この駅[えき]から空港[くうこう]まで、バスが==三十分[さんじゅっぷん]おきに==出[で]ています。',
    translation:'Buses run from this station to the airport every 30 minutes.',
    note:'三十分[さんじゅっぷん] + おきに = 30-minute spacing between departures.',
   },
   dialogue:{
    label:'Dialogue · Spacing seats in an auditorium',
    turns:[
     {speaker:'A',ja:'会場[かいじょう]のいす、どのくらい間隔[かんかく]をあけましょうか。',translation:'How far apart should we seat people in the hall?'},
     {speaker:'B',ja:'ゆったり座[すわ]れるように、==一[ひと]つおきに==座[すわ]ってもらうことにしましょう。',translation:'So everyone has space, let’s have them sit in every other chair.'},
    ],
    note:'一[ひと]つおきに = sit, leave one empty, sit, leave one empty.',
   },
   reading:{
    label:'Short reading · Ferry timetable & park jogging signs',
    ja:'私[わたし]の住[す]む島[しま]と本土[ほんど]を結[むす]ぶフェリーは、冬[ふゆ]の間[あいだ]は==一日[いちにち]おきに==運航[うんこう]しています。月曜日[げつようび]、水曜日[すいようび]、金曜日[きんようび]に出[で]ます。また、公園[こうえん]のジョギングコースには==百[ひゃく]メートルおきに==距離[きょり]の看板[かんばん]が立[た]っています。',
    translation:'The ferry linking my island with the mainland runs every other day in winter—departing Mondays, Wednesdays, and Fridays. Also, along the park jogging course, distance markers stand every 100 meters.',
    note:'Note how the calendar spells it out: 一日[いちにち]おきに = Mon, Wed, Fri (1 day skipped between)!',
   },
   comparison:{
    heading:'Comparison · 〜おきに vs 〜ごとに (often paired on JLPT!)',
    columns:[
     {label:'〜おきに (G096)',tone:'mint'},
     {label:'〜ごとに (G097)',tone:'sky'},
    ],
    rows:[
     {aspect:'Allowed front words',cells:['**Number + Counter ONLY** (`十分[じゅっぷん]おきに`, `一日[いちにち]おきに`)','**Number+Counter, Nouns, or dict V** (`駅[えき]ごとに`, `会[あ]うごとに`)']},
     {aspect:'Day-count quirk!',cells:['`一日[いちにち]==おきに==` = **every 2nd day** (1-day gap)','`二日[ふつか]==ごとに==` = **every 2 days**']},
     {aspect:'Example',ja:true,cells:['==三十分[さんじゅっぷん]おきに==出[で]る。','==駅[えき]ごとに==止[と]まる。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'一日おきに = every OTHER day (1-day gap), NOT every day!',
     wrong:'私[わたし]は毎日[まいにち]、一日[いちにち]おきにジョギングしています。',
     right:'私[わたし]は==一日[いちにち]おきに==（二日[ふつか]に一度[いちど]）ジョギングしています。',
     reason:'**一日[いちにち]おきに** skips one full day in between (Mon–Wed–Fri). For every single day, say **毎日[まいにち]**.',
    },
    {
     kind:'boundary',
     badge:'おきに cannot attach to bare nouns or verbs!',
     wrong:'この電車[でんしゃ]は駅[えき]おきに止[と]まります。',
     right:'この電車[でんしゃ]は==駅[えき]ごとに==止[と]まります。',
     reason:'駅[えき] has no number + counter. For “at every station,” use **駅[えき]ごとに**.',
    },
   ],
  },
  writing:{
   heading:'Write about a repeating schedule or regular spacing around you using 〜おきに!',
   prompt:'Write 1–2 sentences using Number + Counter (minutes, hours, days, meters) + おきに.',
   starter:'（topic）は（number + counter）==おきに==（repeating event）。',
   aids:[
    {ja:'十分[じゅっぷん]おきに',meaning:'every 10 minutes'},
    {ja:'三十分[さんじゅっぷん]おきに',meaning:'every 30 minutes'},
    {ja:'一日[いちにち]おきに',meaning:'every other day'},
    {ja:'一[ひと]つおきに',meaning:'every other one'},
    {ja:'十[じゅう]メートルおきに',meaning:'every 10 meters'},
   ],
   placeholder:'Write your regular-interval 〜おきに sentence here…',
   rubric:[
    'Uses Number + Counter before おきに (never bare nouns or verbs).',
    'Applies the spacing accurately (especially 一日[いちにち]おきに = every other day).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Number + Counter + ==おきに==',isJa:true},
    {key:'Time / Space',value:'三十分[さんじゅっぷん]==おきに== · 十[じゅう]m==おきに==',isJa:true},
    {key:'Day trap!',value:'一日[いちにち]==おきに== = **every other day** (1-day gap)',isJa:true},
    {key:'Skipping items',value:'一[ひと]つ==おきに== = every other seat/item',isJa:true},
   ],
   exceptionTitle:'一日おきに ≠ every day!',
   exceptionBody:'On JLPT N4 timetables, **一日[いちにち]おきに** skips one day between runs (e.g., Mon, Wed, Fri). For bare nouns or verbs, use **〜ごとに**.',
   reminder:{ja:'このバスは==十五分[じゅうごふん]おきに==来[き]ます。',translation:'This bus comes every 15 minutes.'},
   relatedTitle:'Interval & repetition family',
   related:[
    {ja:'〜ごとに',meaning:'every unit / every time'},
    {ja:'〜たびに',meaning:'whenever (feeling, N3)'},
    {ja:'〜ずつ',meaning:'apiece / bit by bit'},
   ],
  },
  practiceLead:'Attach おきに strictly to Number + Counter for regular spacing, and watch the skip-one pattern in 一日[いちにち]おきに and 一[ひと]つおきに.',
 },

 G097:{
  id:'G097',
  strandLabel:'Time, Aspect & Change · Every Unit / Every Time (ごとに)',
  meaning:{
   heading:'State what happens or varies at each unit, interval, or repetition.',
   lead:'Broader than 〜おきに! With ==〜ごとに==, you can say **“stops at every station”** (`駅[えき]==ごとに==`), **“rest every hour”** (`一時間[いちじかん]==ごとに==`), **“differs by country”** (`国[くに]==ごとに==`), and even **“improves every time we meet”** (`会[あ]う==ごとに==`)!',
   beforeAfter:{
    beforeLabel:'Single stop',
    beforeText:'次[つぎ]の駅[えき]で止[と]まります。',
    beforeIsJapanese:true,
    beforeSub:'It stops at the next station.',
    afterLabel:'Applies at each unit / occasion (ごとに)',
    afterJa:'この電車[でんしゃ]は==駅[えき]ごとに==止[と]まります。',
    afterSub:'This train stops at every single station.',
   },
   breakdownTitle:'Sentence breakdown · (Noun / Number+Counter / dict V) + ごとに',
   tokens:[
    {ja:'この電車[でんしゃ]は',role:'Topic',literal:'this train'},
    {ja:'駅[えき]==ごとに==',role:'Each unit (N + ごとに)',literal:'at every station',focus:true},
    {ja:'止[と]まります',role:'Repeating event',literal:'stops'},
   ],
   contextSignals:['駅[えき]ごとに / 国[くに]ごとに (each N)','一時間[いちじかん]ごとに (every duration)','dict V＋ごとに (every time V)','〜ごとに違[ちが]う (differs by…)'],
  },
  formation:{
   heading:'Attach ごとに directly to a noun, number with counter, or dictionary verb.',
   lead:'Clean and direct: **Noun + **==ごとに== (`国[くに]ごとに`, `グループごとに` — no `の`!), **Number+Counter + **==ごとに== (`三年[さんねん]ごとに`, `五分[ごふん]ごとに`), and **dict V + **==ごとに== (`乗[の]り換[か]えるごとに`, `会[あ]うごとに`)!',
   chainTitle:'(Noun / Number+Counter / Dict V) + ごとに',
   chainKind:'formula',
   steps:[
    {form:'Noun (no の!)',label:'駅[えき] · 国[くに] · 季節[きせつ] · グループ'},
    {form:'Number+Counter / dict V',label:'一時間[いちじかん] · 会[あ]う · 乗[の]り換[か]える'},
    {form:'==＋ ごとに==',label:'駅[えき]ごとに · 会[あ]うごとに',focus:true},
   ],
   tables:[
    {
     heading:'Three core uses of 〜ごとに at JLPT N4',
     headers:['Use','Example sentence','Meaning'],
     rows:[
      {
       cells:['1. Each unit / category','==国[くに]ごとに==あいさつの仕方[しかた]が違[ちが]います。','Ways of greeting differ from country to country.'],
       jaCols:[1],
       badge:{text:'N + ごとに',tone:'mint'},
      },
      {
       cells:['2. Each fixed interval','パソコンを使[つか]うときは、==一時間[いちじかん]ごとに==目[め]を休[やす]めます。','When using a computer, I rest my eyes every hour.'],
       jaCols:[1],
      },
      {
       cells:['3. Every time V happens','あの店[みせ]は==行[い]くごとに==メニューが増[ふ]えています。','Every time I visit that shop, the menu has grown.'],
       jaCols:[1],
       badge:{text:'Dict V + ごとに',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **Never insert の** between a noun and ごとに (`駅[えき]のごとに` × → **駅[えき]ごとに** ✓)! And with verbs, always use **dictionary form** (`会[あ]うごとに`, never `会[あ]いますごとに` or `会[あ]ったごとに`).',
   qa:[
    {speaker:'A',ja:'このイベントの係[かかり]は、どうやって分[わ]けましたか。',translation:'How did you divide up the staff duties for this event?'},
    {speaker:'B',ja:'==チームごとに==担当[たんとう]の場所[ばしょ]を決[き]めました。',translation:'We assigned an area for each team.'},
   ],
  },
  examples:{
   heading:'Versatile for schedules, cultural or regional variety, group divisions, and gradual changes over visits.',
   lead:'Spotlight pattern in N4 reading: **Nごとに違[ちが]う** (“differs by each N,” e.g., `地域[ちいき]ごとに違[ちが]います` = “differs by region”).',
   sentence:{
    label:'Sentence · Local train route',
    ja:'この電車[でんしゃ]は==駅[えき]ごとに==止[と]まります。',
    translation:'This train stops at every station.',
    note:'駅[えき] (bare noun without の) + ごとに; distances between stations may vary.',
   },
   dialogue:{
    label:'Dialogue · Noticing a friend’s child growing fast',
    turns:[
     {speaker:'A',ja:'わあ、ケンタくん、また背[せ]が伸[の]びたね！',translation:'Whoa, Kenta grew taller again!'},
     {speaker:'B',ja:'本当[ほんとう]に、==会[あ]うごとに==大[おお]きくなっていて驚[おどろ]くよ。',translation:'Seriously, every time we see him he’s bigger—it’s amazing.'},
    ],
    note:'会[あ]うごとに (dict V + ごとに) highlights noticeable growth with each meeting.',
   },
   reading:{
    label:'Short reading · Japan’s regional food charm',
    ja:'日本[にほん]では、==地域[ちいき]ごとに==みそ汁[しる]やうどんの味[あじ]が違[ちが]います。また、==季節[きせつ]ごとに==旬[しゅん]の魚[さかな]や野菜[やさい]が変[か]わるのも楽[たの]しみの一[ひと]つです。旅行[りょこう]で新[あたら]しい町[まち]へ==行[い]くごとに==、おいしい発見[はっけん]があります。',
    translation:'In Japan, the flavor of miso soup and udon varies by region. Another delight is how seasonal fish and vegetables shift with each season. Every time you travel to a new town, delicious discoveries await.',
    note:'Combines all three uses smoothly: 地域[ちいき]ごとに, 季節[きせつ]ごとに, and 行[い]くごとに!',
   },
   comparison:{
    heading:'Comparison · 〜ごとに vs 〜おきに',
    columns:[
     {label:'〜ごとに (G097)',tone:'mint'},
     {label:'〜おきに (G096)',tone:'sky'},
    ],
    rows:[
     {aspect:'Works with Nouns & Verbs?',cells:['**Yes!** (`国[くに]ごとに`, `会[あ]うごとに`)','**No** (Number + Counter only)']},
     {aspect:'Core focus',cells:['**Each unit / each time** (including category differences)','**Even gap / repeating spacing**']},
     {aspect:'Example',ja:true,cells:['==季節[きせつ]ごとに==服[ふく]を変[か]える。','==三十分[さんじゅっぷん]おきに==バスが出[で]る。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never insert の before ごとに!',
     wrong:'日本[にほん]は地域[ちいき]のごとに方言[ほうげん]があります。',
     right:'日本[にほん]は==地域[ちいき]ごとに==方言[ほうげん]があります。',
     reason:'Nouns attach directly to **ごとに** without の (`地域[ちいき]ごとに`, `クラスごとに`).',
    },
    {
     kind:'boundary',
     badge:'Verbs before ごとに must be dictionary form, not V-た!',
     wrong:'この歌[うた]は聞[き]いたごとに好[す]きになります。',
     right:'この歌[うた]は==聞[き]くごとに==好[す]きになります。',
     reason:'Always put **dictionary form** (`聞[き]くごとに`) before ごとに, never past `聞[き]いたごとに`.',
    },
   ],
  },
  writing:{
   heading:'Write about something that differs by region/season or changes every time you do it using 〜ごとに!',
   prompt:'Write 1–2 sentences using Nごとに, Number+Counter+ごとに, or dict V + ごとに.',
   starter:'（N / dict V）==ごとに==、（what happens / differs）。',
   aids:[
    {ja:'国[くに]ごとに',meaning:'in each country'},
    {ja:'季節[きせつ]ごとに',meaning:'in each season'},
    {ja:'一時間[いちじかん]ごとに',meaning:'every hour'},
    {ja:'会[あ]うごとに',meaning:'every time we meet'},
    {ja:'違[ちが]います',meaning:'differs'},
   ],
   placeholder:'Write your 〜ごとに sentence here…',
   rubric:[
    'Attaches ごとに directly without の to nouns and uses dictionary form for verbs.',
    'Describes something applying to each unit, interval, or repetition.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun',value:'N (no の!) + ==ごとに== (国[くに]ごとに)',isJa:true},
    {key:'Interval',value:'Number + Counter + ==ごとに== (一時間[いちじかん]ごとに)',isJa:true},
    {key:'Verb',value:'dict V + ==ごとに== (会[あ]うごとに)',isJa:true},
    {key:'Signature',value:'N==ごとに違[ちが]う== (differs by N)',isJa:true},
   ],
   exceptionTitle:'No の & always dict V!',
   exceptionBody:'Write directly **駅[えき]ごとに** (never `駅[えき]のごとに`) and **行[い]くごとに** (never `行[い]ったごとに`).',
   reminder:{ja:'==季節[きせつ]ごとに==公園[こうえん]の景色[けしき]が変[か]わります。',translation:'The park’s scenery changes with each season.'},
   relatedTitle:'Repetition & interval family',
   related:[
    {ja:'〜おきに',meaning:'regular spacing (number+counter only)'},
    {ja:'〜ば〜ほど',meaning:'the more …, the more …'},
    {ja:'〜たびに',meaning:'whenever (N3)'},
   ],
  },
  practiceLead:'Attach ごとに directly to nouns (without の), number+counters, or dictionary verbs to express what happens at each unit or occasion.',
 },

 G098:{
  id:'G098',
  strandLabel:'Time, Aspect & Change · While You’re At It (ついでに)',
  meaning:{
   heading:'Use one main errand as a convenient chance to do another task.',
   lead:'Already heading to the bank and realize you can drop off a letter at the post office next door? Use ==〜ついでに==! The order is crystal clear: your **MAIN purpose goes BEFORE `ついでに`**, and the **bonus side task goes AFTER `ついでに`**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · MAIN purpose (dict V / V-た / Nの)',
    leftJa:'買[か]い物[もの]の',
    leftSub:'Going shopping (main goal)',
    bridgeJa:'==ついでに==',
    bridgeLabel:'“while at it”',
    rightLabel:'Clause 2 · Bonus task done conveniently',
    rightJa:'郵便局[ゆうびんきょく]で手紙[てがみ]を出[だ]しました。',
    rightSub:'I also mailed a letter at the post office.',
   },
   breakdownTitle:'Sentence breakdown · main purpose + ついでに + bonus errand',
   tokens:[
    {ja:'買[か]い物[もの]の',role:'Main purpose (N + の)',literal:'shopping'},
    {ja:'==ついでに==、',role:'Seizing the occasion',literal:'while I was at it,',focus:true},
    {ja:'手紙[てがみ]を出[だ]しました',role:'Bonus errand',literal:'mailed a letter'},
   ],
   contextSignals:['dict V＋ついでに','V-た＋ついでに','N＋のついでに (needs の!)','そのついでに (while at that)'],
  },
  formation:{
   heading:'Attach ついでに to a dictionary verb, た-form, or a noun with の.',
   lead:'Choose the front form by timing: ==dict V＋ついでに== when you do the side errand **on the way to** the main task (`銀行[ぎんこう]へ==行[い]くついでに==パンを買[か]う`); ==V-た＋ついでに== when you do it **once/after** the main task (`銀行[ぎんこう]へ==行[い]ったついでに==ランチを食[た]べる`); and **activity nouns ALWAYS take **==の== (`散歩[さんぽ]==のついでに==`, `出張[しゅっちょう]==のついでに==`)!',
   chainTitle:'(Dict V / V-た / Noun + の) + ついでに + Bonus task',
   chainKind:'formula',
   steps:[
    {form:'dict V / V-た',label:'行[い]く · 出[で]かけた · 掃除[そうじ]した'},
    {form:'Activity noun + ==の==',label:'買[か]い物[もの]の · 散歩[さんぽ]の · 出張[しゅっちょう]の'},
    {form:'==＋ ついでに==',label:'買[か]い物[もの]のついでに · 行[い]ったついでに',focus:true},
   ],
   tables:[
    {
     heading:'Three connection patterns for 〜ついでに',
     headers:['Front form','Example sentence','Timing feel'],
     rows:[
      {
       cells:['dict V + ==ついでに==','コンビニへ==行[い]くついでに==、ごみを捨[す]てました。','Took out trash **on the way to** the store.'],
       jaCols:[1],
       badge:{text:'On the way',tone:'mint'},
      },
      {
       cells:['V-た + ==ついでに==','大阪[おおさか]へ出張[しゅっちょう]==したついでに==、古[ふる]い友達[ともだち]に会[あ]いました。','Saw an old friend **while/after** a business trip to Osaka.'],
       jaCols:[1],
       badge:{text:'While / After',tone:'sky'},
      },
      {
       cells:['Noun + ==のついでに==','==散歩[さんぽ]のついでに==、図書館[としょかん]へ本[ほん]を返[かえ]しました。','Returned a library book **while out for** a walk.'],
       jaCols:[1],
       badge:{text:'Needs の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two smart boundaries:** **(1)** Don’t put a huge, primary event after ついでに (saying “While grabbing milk, I got married” makes no sense!). **(2)** Avoid telling a boss or respected person `〜のついでに会[あ]いに来[き]ました`—it can sound like visiting them was just an afterthought!',
   qa:[
    {speaker:'A',ja:'あ、ちょっとスーパーへ行[い]ってくるね。何[なに]か要[い]るものある？',translation:'Hey, I’m running to the supermarket real quick. Need anything?'},
    {speaker:'B',ja:'ありがとう！じゃあ、==買[か]い物[もの]のついでに==牛乳[ぎゅうにゅう]も一[いっ]本[ぽん]買[か]ってきてくれる？',translation:'Thanks! Then while you’re shopping, could you grab a carton of milk too?'},
   ],
  },
  examples:{
   heading:'Practical everyday favorite for running errands, small favors, and smart time-saving.',
   lead:'Separate it from **〜ながら** (G095): **ながら** = two actions at the **same second** (`歩[ある]きながら話[はな]す`), whereas **ついでに** = using **one trip/occasion** to get a second errand done!',
   sentence:{
    label:'Sentence · Knocking out two errands in one trip',
    ja:'==買[か]い物[もの]のついでに==、郵便局[ゆうびんきょく]で手紙[てがみ]を出[だ]しました。',
    translation:'While out shopping, I also mailed a letter at the post office.',
    note:'買[か]い物[もの] (main trip + の) + ついでに + 手紙[てがみ]を出[だ]しました (bonus errand).',
   },
   dialogue:{
    label:'Dialogue · Asking a coworker for a light favor',
    turns:[
     {speaker:'A',ja:'これから一階[いっかい]の受付[うけつけ]まで行[い]ってきます。',translation:'I’m heading down to the first-floor reception desk.'},
     {speaker:'B',ja:'すみません、==行[い]くついでに==私[わたし]の郵便物[ゆうびんぶつ]も取[と]ってきてくれませんか。',translation:'Sorry to ask, while you’re going down could you grab my mail too?'},
    ],
    note:'行[い]くついでに keeps the favor light since the coworker is already making the trip.',
   },
   reading:{
    label:'Short reading · Productive weekend errands',
    ja:'土曜日[どようび]は、まず台所[だいどころ]を掃除[そうじ]しました。==掃除[そうじ]したついでに==、冷蔵庫[れいぞうこ]の中[なか]も整理[せいり]してすっきりしました。午後[ごご]は==散歩[さんぽ]のついでに==近所[きんじょ]のパン屋[や]さんに寄[よ]って、明日[あした]の朝[あさ]ごはんを買[か]いました。',
    translation:'On Saturday I cleaned the kitchen first. While I was at it cleaning, I organized the fridge too and felt great. In the afternoon, while out for a walk, I stopped by the neighborhood bakery for tomorrow’s breakfast.',
    note:'掃除[そうじ]したついでに (V-た) and 散歩[さんぽ]のついでに (N＋の) showcase smart errand-bundling.',
   },
   comparison:{
    heading:'Comparison · 〜ついでに vs 〜ながら',
    columns:[
     {label:'〜ついでに (While at it)',tone:'mint'},
     {label:'〜ながら (At the exact same time)',tone:'sky'},
    ],
    rows:[
     {aspect:'How actions relate',cells:['**One trip/chance → two errands** (can be sequential)','**Simultaneous** overlapping actions']},
     {aspect:'Where main task sits',cells:['**BEFORE** ついでに (after = bonus)','**AFTER** ながら (before = backdrop)']},
     {aspect:'Example',ja:true,cells:['銀行[ぎんこう]へ==行[い]くついでに==本[ほん]を買[か]う。','音楽[おんがく]を==聞[き]きながら==本[ほん]を読[よ]む。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Activity nouns need の before ついでに!',
     wrong:'出張[しゅっちょう]ついでに、地元[じもと]のラーメンを食[た]べました。',
     right:'==出張[しゅっちょう]のついでに==、地元[じもと]のラーメンを食[た]べました。',
     reason:'Connect activity nouns to ついでに with **の** (`出張[しゅっちょう]のついでに`, `買[か]い物[もの]のついでに`).',
    },
    {
     kind:'boundary',
     badge:'Don’t flip the main purpose and the bonus errand!',
     wrong:'コンビニでペンを買[か]うついでに、京都[きょうと]へ旅行[りょこう]に行[い]きました。',
     right:'京都[きょうと]へ==旅行[りょこう]に行[い]ったついでに==、駅[えき]でペンを買[か]いました。',
     reason:'Put the main goal (Kyoto trip) **before ついでに**, and the small bonus task (buying a pen) **after**!',
    },
   ],
  },
  writing:{
   heading:'Write about a time you bundled a convenient bonus errand onto a main trip using 〜ついでに!',
   prompt:'Write 1–2 sentences using dict V / V-た / Nの + ついでに.',
   starter:'（main goal Nの / V）==ついでに==、（bonus errand）。',
   aids:[
    {ja:'買[か]い物[もの]のついでに',meaning:'while out shopping'},
    {ja:'散歩[さんぽ]のついでに',meaning:'while on a walk'},
    {ja:'行[い]くついでに',meaning:'while heading to…'},
    {ja:'掃除[そうじ]したついでに',meaning:'while cleaning'},
    {ja:'〜に寄[よ]りました',meaning:'stopped by…'},
   ],
   placeholder:'Write your “while at it” 〜ついでに sentence here…',
   rubric:[
    'Uses の after nouns or dict V / V-た before ついでに.',
    'Places the primary errand before ついでに and the convenient side task after.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'On the way',value:'dict V + ==ついでに==',isJa:true},
    {key:'While / After',value:'V-た + ==ついでに==',isJa:true},
    {key:'Noun',value:'N + ==のついでに== (needs の!)',isJa:true},
    {key:'Order',value:'Front = main goal · Back = bonus errand'},
   ],
   exceptionTitle:'Main goal first, bonus task second!',
   exceptionBody:'Put your main trip before **ついでに** and the quick extra errand after. Avoid telling respected people you visited them `ついでに`!',
   reminder:{ja:'==散歩[さんぽ]のついでに==、図書館[としょかん]へ寄[よ]りました。',translation:'While out on a walk, I dropped by the library.'},
   relatedTitle:'Efficiency & parallel action family',
   related:[
    {ja:'〜ながら',meaning:'while (exact same time)'},
    {ja:'〜てくる',meaning:'go do something and return'},
    {ja:'〜間[あいだ]に',meaning:'while / within a span'},
   ],
  },
  practiceLead:'Place your main errand (dict V, V-た, or N＋の) before ついでに and the convenient bonus task after it.',
 },
};
