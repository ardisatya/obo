export default {
 G026:{
  id:'G026',
  strandLabel:'Particles · Direction & Travel',
  meaning:{
   heading:'Show the direction you are heading with へ (“to / toward”).',
   lead:'With movement verbs like **行[い]きます** (go), **来[き]ます** (come), and **帰[かえ]ります** (return home), mark where you are headed using **へ**—spelled へ, always pronounced **“e”** as a particle.',
   beforeAfter:{
    beforeLabel:'Verb with no destination',
    beforeText:'明日[あした]、行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'I’m going tomorrow. (Where to?)',
    afterLabel:'Add the direction with へ',
    afterJa:'明日[あした]、京都[きょうと]==へ==行[い]きます。',
    afterSub:'Tomorrow I’m going to Kyoto.',
   },
   breakdownTitle:'Sentence breakdown · destination + へ before the motion verb',
   tokens:[
    {ja:'明日[あした]、',role:'Time (no に)',literal:'tomorrow'},
    {ja:'京都[きょうと]==へ==',role:'Destination (read “e”)',literal:'to Kyoto',focus:true},
    {ja:'行[い]きます',role:'Motion verb',literal:'go'},
   ],
  },
  formation:{
   heading:'Attach へ straight after the destination.',
   lead:'**へ** pairs primarily with three core verbs of movement: **行[い]きます** (go), **来[き]ます** (come), and **帰[かえ]ります** (go home/back).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Destination',label:'City / building / home'},
    {form:'==へ==',label:'“To” (read “e”)',focus:true},
    {form:'行[い]く・来[く]る・帰[かえ]る',label:'Motion verb'},
   ],
   workedParts:['日本[にほん]','==へ==','来[き]ました。'],
   workedTranslation:'I came to Japan.',
   tables:[
    {
     heading:'Three core movement verbs with へ',
     headers:['Verb','Example sentence','Meaning'],
     rows:[
      {cells:['行[い]きます (go)','毎日[まいにち]、学校[がっこう]==へ==行[い]きます。','I go to school every day.'],jaCols:[1]},
      {cells:['来[き]ます (come)','友達[ともだち]が家[いえ]==へ==来[き]ます。','A friend is coming to my house.'],jaCols:[1]},
      {cells:['帰[かえ]ります (go home)','六時[ろくじ]にうち==へ==帰[かえ]ります。','I go home at six.'],jaCols:[1]},
      {cells:['Ask where','どこ==へ==行[い]きますか。','Where are you going?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日曜日[にちようび]、どこ==へ==行[い]きましたか。',translation:'Where did you go on Sunday?'},
    {speaker:'B',ja:'どこ==へ==も行[い]きませんでした。',translation:'I didn’t go anywhere.'},
   ],
  },
  examples:{
   heading:'Used constantly whenever talking about coming, going, or heading home.',
   lead:'Also note the handy phrase **どこへも行[い]きません** (“I’m not going anywhere”)—you can keep へ or shorten it to どこも行[い]きません.',
   sentence:{
    label:'Sentence · Returning home',
    ja:'来月[らいげつ]、国[くに]==へ==帰[かえ]ります。',
    translation:'Next month I am returning to my home country.',
    note:'帰[かえ]ります is specifically for going back to your home, hometown, or home country.',
   },
   dialogue:{
    label:'Dialogue · Vacation plans',
    turns:[
     {speaker:'A',ja:'夏休[なつやす]みにどこ==へ==行[い]きますか。',translation:'Where are you going during summer break?'},
     {speaker:'B',ja:'北海道[ほっかいどう]==へ==行[い]きます。',translation:'I’m going to Hokkaido.'},
    ],
    note:'へ highlights the direction of travel (“heading toward …”).',
   },
   reading:{
    label:'Short reading · Today’s route',
    ja:'朝[あさ]、八時[はちじ]に会社[かいしゃ]==へ==行[い]きます。午後[ごご]は駅[えき]の近[ちか]くの銀行[ぎんこう]==へ==行[い]きます。七時[しちじ]ごろ家[いえ]==へ==帰[かえ]ります。',
    translation:'At eight in the morning I go to the office. In the afternoon I go to the bank near the station. Around seven I go home.',
    note:'Every destination is cleanly marked with へ right before its movement verb.',
   },
   comparison:{
    heading:'へ (direction of movement) vs で (place of action)',
    leftLabel:'Place + へ',
    rightLabel:'Place + で',
    rows:[
     {aspect:'Verbs',left:'**Movement** (行[い]く・来[く]る・帰[かえ]る)',right:'**Activity at a spot** (食[た]べる・買[か]う・勉強[べんきょう]する)'},
     {aspect:'Example',left:'スーパー==へ==行[い]きます。',right:'スーパー==で==買[か]います。',ja:true},
     {aspect:'Meaning',left:'Go to the supermarket.',right:'Buy at the supermarket.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Write へ, not え',
     wrong:'東京[とうきょう]え行[い]きます。',
     right:'東京[とうきょう]==へ==行[い]きます。',
     reason:'Even though it sounds like “e”, the direction particle is always spelled **へ**, never え.',
    },
    {
     kind:'boundary',
     badge:'Not for stationary actions',
     wrong:'図書館[としょかん]へ勉強[べんきょう]します。',
     right:'図書館[としょかん]==で==勉強[べんきょう]します。',
     reason:'勉強[べんきょう]します is not a movement verb—use **で** to mark where an activity takes place.',
    },
   ],
  },
  writing:{
   heading:'Try writing about where you are going this week.',
   prompt:'Write 2 sentences using Place + へ with 行[い]きます, 来[き]ます, or 帰[かえ]ります.',
   aids:[
    {ja:'学校[がっこう]へ',meaning:'to school'},
    {ja:'スーパーへ',meaning:'to the supermarket'},
    {ja:'行[い]きます',meaning:'go'},
    {ja:'帰[かえ]ります',meaning:'return home'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Spells the particle へ (not え) right after each destination.',
    'Pairs with a movement verb (行[い]く・来[く]る・帰[かえ]る).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Place + ==へ== + 行[い]く / 来[く]る / 帰[かえ]る',isJa:true},
    {key:'Spelling',value:'Write ==へ==, read “e”',isJa:true},
    {key:'Question',value:'どこ==へ==行[い]きますか',isJa:true},
    {key:'Nowhere',value:'どこ（==へ==）も行[い]きません',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always write **へ** (never え), and reserve it for **direction of movement**—not places where actions occur (**図書館[としょかん]で勉強[べんきょう]します**).',
   reminder:{ja:'明日[あした]、京都[きょうと]==へ==行[い]きます。',translation:'Tomorrow I am going to Kyoto.'},
   relatedTitle:'Other travel particles',
   related:[
    {ja:'Place に 行[い]く',meaning:'destination point'},
    {ja:'Place から',meaning:'starting point'},
    {ja:'Place で',meaning:'place of activity'},
   ],
  },
  practiceLead:'Make sure へ (read “e”) marks the destination of a movement verb and never replaces で for stationary activities.',
 },

 G027:{
  id:'G027',
  strandLabel:'Particles · Destination Point',
  meaning:{
   heading:'Pinpoint your arrival destination with に.',
   lead:'Alongside へ, **に** is used constantly with **行[い]きます・来[き]ます・帰[かえ]ります**. Whereas へ emphasizes the **direction** of travel, **に** spotlights the **exact destination point reached**.',
   beforeAfter:{
    beforeLabel:'Direction focus (へ)',
    beforeText:'駅[えき]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'Head toward the station.',
    afterLabel:'Destination-point focus (に)',
    afterJa:'駅[えき]==に==行[い]きます。',
    afterSub:'Go to the station (pinpointing the endpoint).',
   },
   breakdownTitle:'Sentence breakdown · に tags the destination point',
   tokens:[
    {ja:'午後[ごご]、',role:'Time',literal:'in the afternoon'},
    {ja:'郵便局[ゆうびんきょく]==に==',role:'Destination point',literal:'to the post office',focus:true},
    {ja:'行[い]きます',role:'Motion verb',literal:'go'},
   ],
  },
  formation:{
   heading:'Attach に directly after the target place before the verb.',
   lead:'With 行[い]きます・来[き]ます・帰[かえ]ります, both **に** and **へ** work well. However, with verbs like **着[つ]きます** (arrive), **入[はい]ります** (enter), and **乗[の]ります** (board), **に is mandatory**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Target place',label:'Point reached'},
    {form:'==に==',label:'Destination particle',focus:true},
    {form:'行[い]く・来[く]る・着[つ]く',label:'Motion / arrival verb'},
   ],
   workedParts:['三時[さんじ]に空港[くうこう]','==に==','着[つ]きます。'],
   workedTranslation:'We arrive at the airport at three.',
   tables:[
    {
     heading:'Verbs that pair with (or require) Place + に',
     headers:['Verb','Can use へ?','Example sentence'],
     rows:[
      {cells:['行[い]きます・来[き]ます・帰[かえ]ります','Either へ or ==に==','明日[あした]、大阪[おおさか]==に==行[い]きます。'],jaCols:[2]},
      {cells:['着[つ]きます (arrive)','**Must use に**','九時[くじ]に駅[えき]==に==着[つ]きました。'],jaCols:[2],badge:{text:'Must use に',tone:'mint'}},
      {cells:['入[はい]ります (enter)','**Must use に**','部屋[へや]==に==入[はい]ります。'],jaCols:[2],badge:{text:'Must use に',tone:'mint'}},
      {cells:['乗[の]ります (board)','**Must use に**','電車[でんしゃ]==に==乗[の]ります。'],jaCols:[2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'何時[なんじ]にホテル==に==着[つ]きますか。',translation:'What time do we arrive at the hotel?'},
    {speaker:'B',ja:'五時[ごじ]ごろ着[つ]きます。',translation:'Around five o’clock.'},
   ],
  },
  examples:{
   heading:'The everyday favorite in natural spoken Japanese.',
   lead:'In modern conversation, speakers actually say **学校[がっこう]に行[い]きます** or **日本[にほん]に来[き]ました** with **に** even more often than with へ.',
   sentence:{
    label:'Sentence · Weekend outing',
    ja:'週末[しゅうまつ]、友達[ともだち]と海[うみ]==に==行[い]きます。',
    translation:'This weekend I’m going to the beach with friends.',
    note:'海[うみ]に行[い]きます sounds relaxed and completely natural in everyday speech.',
   },
   dialogue:{
    label:'Dialogue · Coming to Japan',
    turns:[
     {speaker:'A',ja:'いつ日本[にほん]==に==来[き]ましたか。',translation:'When did you come to Japan?'},
     {speaker:'B',ja:'去年[きょねん]の九月[くがつ]に来[き]ました。',translation:'I came last September.'},
    ],
    note:'Both 日本[にほん]に来[き]ました and 日本[にほん]へ来[き]ました are idiomatic and interchangeable.',
   },
   reading:{
    label:'Short reading · Morning commute',
    ja:'朝[あさ]七時[しちじ]にバス==に==乗[の]ります。七時[しちじ]半[はん]に駅[えき]==に==着[つ]きます。それから、会社[かいしゃ]==に==行[い]きます。',
    translation:'At seven in the morning I get on the bus. At 7:30 I arrive at the station. After that, I go to the office.',
    note:'Notice how 乗[の]ります (board) and 着[つ]きます (arrive) strictly require に, and 行[い]きます flows smoothly with に too.',
   },
   comparison:{
    heading:'Place + に vs Place + へ',
    leftLabel:'Place + に',
    rightLabel:'Place + へ',
    rows:[
     {aspect:'Nuance',left:'Focuses on the **endpoint / arrival**',right:'Focuses on **heading in a direction**'},
     {aspect:'With 着[つ]く / 入[はい]る / 乗[の]る',left:'**Required に**',right:'**Cannot** use へ'},
     {aspect:'Example',left:'駅[えき]==に==着[つ]きます。',right:'駅[えき]==へ==行[い]きます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'着きます cannot take へ',
     wrong:'空港[くうこう]へ着[つ]きました。',
     right:'空港[くうこう]==に==着[つ]きました。',
     reason:'着[つ]きます (“arrive”) pinpoints the arrival spot, so it strictly requires **に**, never へ.',
    },
    {
     kind:'boundary',
     badge:'Activities still take で',
     wrong:'レストランに食[た]べます。',
     right:'レストラン==で==食[た]べます。',
     reason:'Use に for going to a restaurant (レストランに行[い]きます), but **で** for eating at one (レストランで食[た]べます).',
    },
   ],
  },
  writing:{
   heading:'Try writing sentences about destinations and arrivals with に.',
   prompt:'Write 2 sentences with Place + に: one using 行[い]きます/来[き]ます and one using 着[つ]きます or 入[はい]ります.',
   aids:[
    {ja:'駅[えき]に',meaning:'at/to the station'},
    {ja:'日本[にほん]に',meaning:'to Japan'},
    {ja:'着[つ]きます',meaning:'arrive'},
    {ja:'行[い]きます',meaning:'go'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places に directly after each destination or arrival spot.',
    'Does not use に for active actions like eating or shopping.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Movement',value:'Place + ==に== + 行[い]く / 来[く]る / 帰[かえ]る',isJa:true},
    {key:'Must use に',value:'==に==着[つ]く (arrive) · ==に==入[はい]る (enter) · ==に==乗[の]る (board)',isJa:true},
    {key:'Nuance',value:'Pinpoints the final destination'},
    {key:'Contrast',value:'Place of action → use で'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**着[つ]きます, 入[はい]ります, and 乗[の]ります** always take **に** (never へ), and keep it distinct from **で** for activities.',
   reminder:{ja:'三時[さんじ]に駅[えき]==に==着[つ]きます。',translation:'I arrive at the station at three.'},
   relatedTitle:'Related travel particles',
   related:[
    {ja:'Place へ',meaning:'direction of travel'},
    {ja:'Place で',meaning:'location of activity'},
    {ja:'乗[の]り物[もの]で',meaning:'by transport (means)'},
   ],
  },
  practiceLead:'Check the verb: destinations, arrivals, and boarding take に, while actions performed at a location take で.',
 },

 G028:{
  id:'G028',
  strandLabel:'Particles · Means & Transport',
  meaning:{
   heading:'State how you travel using Vehicle + で (“by train / bus / bike”).',
   lead:'To say you go **“by train”**, **“by bus”**, or **“by bicycle”**, simply attach **で** to the vehicle name. The one exception: **on foot** does not use で—use **歩[ある]いて** instead.',
   beforeAfter:{
    beforeLabel:'Destination only',
    beforeText:'毎日[まいにち]、会社[かいしゃ]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'I go to the office every day. (How?)',
    afterLabel:'Add the transport with で',
    afterJa:'毎日[まいにち]、電車[でんしゃ]==で==会社[かいしゃ]へ行[い]きます。',
    afterSub:'I go to the office by train every day.',
   },
   breakdownTitle:'Sentence breakdown · vehicle (で) usually sits before the destination',
   tokens:[
    {ja:'毎日[まいにち]、',role:'Time',literal:'every day'},
    {ja:'電車[でんしゃ]==で==',role:'Means of transport',literal:'by train',focus:true},
    {ja:'会社[かいしゃ]へ',role:'Destination',literal:'to the office'},
    {ja:'行[い]きます',role:'Motion verb',literal:'go'},
   ],
  },
  formation:{
   heading:'Attach で right after any vehicle—use 歩[ある]いて for walking.',
   lead:'Here **で** means **“by means of”**. Because walking is not a vehicle, Japanese uses the て-form of “walk” (**歩[ある]いて**) on its own with no で.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Vehicle',label:'電車[でんしゃ] / バス / 自転車[じてんしゃ]'},
    {form:'==で==',label:'“By” (means)',focus:true},
    {form:'Destination + 行[い]く・来[く]る',label:'Travel'},
   ],
   workedParts:['自転車[じてんしゃ]','==で==','学校[がっこう]へ行[い]きます。'],
   workedTranslation:'I go to school by bicycle.',
   tables:[
    {
     heading:'Common transport phrases & the walking exception',
     headers:['Method','Japanese expression','Meaning'],
     rows:[
      {cells:['Train','電車[でんしゃ]==で==行[い]きます。','Go by train.'],jaCols:[1]},
      {cells:['Bus / taxi','バス==で==行[い]きます。 / タクシー==で==帰[かえ]ります。','Go by bus / go home by taxi.'],jaCols:[1]},
      {cells:['Airplane','飛行機[ひこうき]==で==日本[にほん]へ来[き]ました。','Came to Japan by plane.'],jaCols:[1]},
      {cells:['On foot','==歩[ある]いて==駅[えき]へ行[い]きます。','Go to the station on foot.'],jaCols:[1],badge:{text:'No で',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'何[なん]==で==会社[かいしゃ]へ行[い]きますか。',translation:'How (by what) do you go to the office?'},
    {speaker:'B',ja:'地下鉄[ちかてつ]==で==行[い]きます。',translation:'I go by subway.'},
   ],
  },
  examples:{
   heading:'Essential for talking about commutes and trips.',
   lead:'To ask “by what transport?”, use **何[なん]で** (pronounced **nande**, not nanide).',
   sentence:{
    label:'Sentence · Intercity travel',
    ja:'新幹線[しんかんせん]==で==大阪[おおさか]へ行[い]きました。',
    translation:'I went to Osaka by Shinkansen.',
    note:'Any vehicle—from bicycle to bullet train—takes で.',
   },
   dialogue:{
    label:'Dialogue · Daily commute',
    turns:[
     {speaker:'A',ja:'いつも何[なん]==で==大学[だいがく]へ来[き]ますか。',translation:'How do you usually come to campus?'},
     {speaker:'B',ja:'バス==で==来[き]ます。でも、天気[てんき]がいい日[ひ]は==歩[ある]いて==来[き]ます。',translation:'By bus. On sunny days, though, I walk.'},
    ],
    note:'Notice the crisp contrast between バスで (with で) and 歩[ある]いて (no で).',
   },
   reading:{
    label:'Short reading · Trip to Okinawa',
    ja:'先週[せんしゅう]、飛行機[ひこうき]==で==沖縄[おきなわ]へ行[い]きました。空港[くうこう]からホテルまでタクシー==で==行[い]きました。海[うみ]までは==歩[ある]いて==五分[ごふん]でした。',
    translation:'Last week I went to Okinawa by plane. From the airport to the hotel I went by taxi. To the beach it was a five-minute walk.',
    note:'で for planes and taxis, and 歩[ある]いて for going on foot.',
   },
   comparison:{
    heading:'Vehicle + で + 行[い]く vs Vehicle + に + 乗[の]る',
    leftLabel:'Vehicle + で + 行[い]きます',
    rightLabel:'Vehicle + に + 乗[の]ります',
    rows:[
     {aspect:'Focus',left:'**Means of travel** to a destination',right:'The **act of getting on** the vehicle'},
     {aspect:'Example',left:'バス==で==学校[がっこう]へ行[い]きます。',right:'駅[えき]でバス==に==乗[の]ります。',ja:true},
     {aspect:'Meaning',left:'Go to school by bus.',right:'Get on the bus at the station.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use で for walking',
     wrong:'足[あし]で学校[がっこう]へ行[い]きます。',
     right:'==歩[ある]いて==学校[がっこう]へ行[い]きます。',
     reason:'Japanese never says 足[あし]で for “on foot”—always use **歩[ある]いて** (without で).',
    },
    {
     kind:'boundary',
     badge:'乗ります takes に, not で',
     wrong:'電車[でんしゃ]で乗[の]ります。',
     right:'電車[でんしゃ]==に==乗[の]ります。',
     reason:'で pairs with 行[い]きます・来[き]ます・帰[かえ]ります, whereas 乗[の]ります (“board”) always takes **に**.',
    },
   ],
  },
  writing:{
   heading:'Try describing how you get around every day.',
   prompt:'Write 2 sentences: one about a vehicle you take to school or work (using で) and one place you go on foot (歩[ある]いて).',
   aids:[
    {ja:'電車[でんしゃ]で',meaning:'by train'},
    {ja:'バスで',meaning:'by bus'},
    {ja:'バイクで',meaning:'by motorbike'},
    {ja:'歩[ある]いて',meaning:'on foot'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Each vehicle takes で before 行[い]く・来[く]る・帰[かえ]る.',
    'Walking uses 歩[ある]いて with no で attached.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Vehicle',value:'Vehicle + ==で== + 行[い]く / 来[く]る / 帰[かえ]る',isJa:true},
    {key:'On foot',value:'==歩[ある]いて== + 行[い]く (no で)',isJa:true},
    {key:'Ask “by what”',value:'何[なん]==で==行[い]きますか',isJa:true},
    {key:'Board a vehicle',value:'Vehicle + に 乗[の]ります',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **歩[ある]いて** (never 足[あし]で or 歩[ある]いてで) for walking, and remember **乗[の]ります** always pairs with **に**.',
   reminder:{ja:'毎日[まいにち]、電車[でんしゃ]==で==会社[かいしゃ]へ行[い]きます。',translation:'I go to the office by train every day.'},
   relatedTitle:'Related travel expressions',
   related:[
    {ja:'どうやって',meaning:'how to get there (steps)'},
    {ja:'道具[どうぐ]で',meaning:'using a tool (はしで)'},
    {ja:'〜から〜まで',meaning:'from A to B'},
   ],
  },
  practiceLead:'Use で after vehicles with movement verbs, and remember the walking exception 歩[ある]いて.',
 },

 G029:{
  id:'G029',
  strandLabel:'Particles · Companion',
  meaning:{
   heading:'Say who you do an activity with using と.',
   lead:'Placed after a person, **と** means **“with / together with”**. If you do something alone, do not use と—use **一人[ひとり]で** (“alone / by myself”).',
   beforeAfter:{
    beforeLabel:'No companion mentioned',
    beforeText:'日本[にほん]へ来[き]ました。',
    beforeIsJapanese:true,
    beforeSub:'I came to Japan. (With whom?)',
    afterLabel:'Add the companion with と',
    afterJa:'家族[かぞく]==と==日本[にほん]へ来[き]ました。',
    afterSub:'I came to Japan with my family.',
   },
   breakdownTitle:'Sentence breakdown · Person + と (optionally + 一緒[いっしょ]に)',
   tokens:[
    {ja:'家族[かぞく]==と==',role:'Companion',literal:'with family',focus:true},
    {ja:'（一緒[いっしょ]に）',role:'Emphasis (optional)',literal:'together'},
    {ja:'日本[にほん]へ来[き]ました',role:'Action',literal:'came to Japan'},
   ],
  },
  formation:{
   heading:'Attach と to the companion; use 一人[ひとり]で when alone.',
   lead:'You can add **一緒[いっしょ]に** after Person + と to emphasize “together” (**友達[ともだち]と一緒[いっしょ]に**). Watch the solo exception: **一人[ひとり]で** (“alone”) uses で, never と.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person',label:'友達[ともだち] / 家族[かぞく] / 田中[たなか]さん'},
    {form:'==と==',label:'“With”',focus:true},
    {form:'(一緒[いっしょ]に) + V',label:'Shared activity'},
   ],
   workedParts:['友達[ともだち]','==と==','映画[えいが]を見[み]ます。'],
   workedTranslation:'I watch a movie with a friend.',
   tables:[
    {
     heading:'Companion expressions vs doing something alone',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['With someone','彼女[かのじょ]==と==買[か]い物[もの]をします。','Go shopping with my girlfriend.'],jaCols:[1]},
      {cells:['Emphasizing “together”','同僚[どうりょう]==と一緒[いっしょ]に==昼[ひる]ごはんを食[た]べます。','Eat lunch together with coworkers.'],jaCols:[1]},
      {cells:['Alone','==一人[ひとり]で==図書館[としょかん]へ行[い]きます。','Go to the library alone.'],jaCols:[1],badge:{text:'Use で',tone:'sand'}},
      {cells:['Asking with whom','誰[だれ]==と==日本[にほん]へ来[き]ましたか。','Who did you come to Japan with?'],jaCols:[1],badge:{text:'Question',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日曜日[にちようび]、誰[だれ]==と==買[か]い物[もの]に行[い]きましたか。',translation:'Who did you go shopping with on Sunday?'},
    {speaker:'B',ja:'姉[あね]==と==行[い]きました。',translation:'I went with my older sister.'},
   ],
  },
  examples:{
   heading:'Brings people into your everyday stories.',
   lead:'Beyond travel verbs, **Person + と** works with virtually any shared activity—eating, studying, playing sports, watching movies, or chatting.',
   sentence:{
    label:'Sentence · Weekend activity',
    ja:'土曜日[どようび]、友達[ともだち]==と==テニスをします。',
    translation:'On Saturday I play tennis with a friend.',
    note:'Even without 一緒[いっしょ]に, 友達[ともだち]と clearly means “with a friend”.',
   },
   dialogue:{
    label:'Dialogue · Solo vs with friends',
    turns:[
     {speaker:'A',ja:'一人[ひとり]で旅行[りょこう]に行[い]きますか。',translation:'Are you traveling alone?'},
     {speaker:'B',ja:'いいえ、大学[だいがく]の友達[ともだち]==と一緒[いっしょ]に==行[い]きます。',translation:'No, I’m going together with university friends.'},
    ],
    note:'Notice the clean pair: 一人[ひとり]で (alone) vs 友達[ともだち]と一緒[いっしょ]に (together with friends).',
   },
   reading:{
    label:'Short reading · Year-end trip',
    ja:'いつもは一人[ひとり]で京都[きょうと]へ行[い]きます。でも、今年[ことし]は家族[かぞく]==と==行[い]きます。両親[りょうしん]==と==おいしい京料理[きょうりょうり]を食[た]べたいです。',
    translation:'Usually I go to Kyoto by myself. This year, though, I am going with my family. I want to eat delicious Kyoto cuisine with my parents.',
    note:'と cleanly marks each companion sharing the trip or meal.',
   },
   comparison:{
    heading:'Person + と (with someone) vs 一人[ひとり]で (alone)',
    leftLabel:'Person + と',
    rightLabel:'一人[ひとり]で',
    rows:[
     {aspect:'Context',left:'Done **with another person**',right:'Done **alone / by yourself**'},
     {aspect:'Particle',left:'Always uses **と**',right:'Uses **で** (never と)'},
     {aspect:'Example',left:'友達[ともだち]==と==食[た]べます。',right:'==一人[ひとり]で==食[た]べます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Alone is 一人で, not 一人と',
     wrong:'一人[ひとり]と映画[えいが]を見[み]ます。',
     right:'==一人[ひとり]で==映画[えいが]を見[み]ます。',
     reason:'一人[ひとり]で expresses doing something solo—there is no companion, so never use と.',
    },
    {
     kind:'boundary',
     badge:'Keep と before 一緒に',
     wrong:'友達[ともだち]一緒[いっしょ]に行[い]きます。',
     right:'友達[ともだち]==と一緒[いっしょ]に==行[い]きます。',
     reason:'一緒[いっしょ]に does not replace **と**—always keep **と** right after the person.',
    },
   ],
  },
  writing:{
   heading:'Try writing about who you share activities with.',
   prompt:'Write 2 sentences: one activity you do with someone (using と) and one you do by yourself (一人[ひとり]で).',
   aids:[
    {ja:'友達[ともだち]と',meaning:'with a friend'},
    {ja:'家族[かぞく]と',meaning:'with family'},
    {ja:'一緒[いっしょ]に',meaning:'together'},
    {ja:'一人[ひとり]で',meaning:'alone'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Each companion takes と (including right before 一緒[いっしょ]に).',
    'Solo activities use 一人[ひとり]で, never 一人[ひとり]と.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Together with',value:'Person + ==と== + (一緒[いっしょ]に) + V',isJa:true},
    {key:'Question',value:'誰[だれ]==と== 〜ますか',isJa:true},
    {key:'By oneself',value:'==一人[ひとり]で== + V (uses で!)',isJa:true},
    {key:'Listing nouns',value:'N₁ ==と== N₂ (“and”)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always keep **と** before 一緒[いっしょ]に (**友達[ともだち]と一緒[いっしょ]に**), and use **一人[ひとり]で** when doing something alone.',
   reminder:{ja:'週末[しゅうまつ]、友達[ともだち]==と==映画[えいが]を見[み]ます。',translation:'On the weekend I watch a movie with a friend.'},
   relatedTitle:'Other person particles',
   related:[
    {ja:'Person に',meaning:'to (recipient / target)'},
    {ja:'N₁ と N₂',meaning:'N₁ and N₂'},
    {ja:'一人[ひとり]で',meaning:'alone / solo'},
   ],
  },
  practiceLead:'Use と for companions sharing an activity, keep と before 一緒[いっしょ]に, and switch to 一人[ひとり]で when alone.',
 },

 G030:{
  id:'G030',
  strandLabel:'Particles · Starting Point',
  meaning:{
   heading:'Name where you come from or where a trip begins with から.',
   lead:'Just as から marks “starting from” for time, after a **place name** it means **“from …”**—for your hometown/country, your departure point, or the start of a distance.',
   beforeAfter:{
    beforeLabel:'Arrival only',
    beforeText:'日本[にほん]へ来[き]ました。',
    beforeIsJapanese:true,
    beforeSub:'I came to Japan. (From where?)',
    afterLabel:'Add the origin with から',
    afterJa:'インドネシア==から==来[き]ました。',
    afterSub:'I came from Indonesia.',
   },
   breakdownTitle:'Sentence breakdown · origin + から + verb',
   tokens:[
    {ja:'インドネシア',role:'Origin / start',literal:'Indonesia'},
    {ja:'==から==',role:'Origin particle',literal:'from',focus:true},
    {ja:'来[き]ました',role:'Motion verb',literal:'came'},
   ],
  },
  formation:{
   heading:'Attach から directly after the origin or departure point.',
   lead:'You will use it constantly when introducing where you are from (**〜から来[き]ました**), stating where a trip starts, or opening a route pair **A から B まで**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Starting place',label:'Country / city / station'},
    {form:'==から==',label:'“From”',focus:true},
    {form:'来[く]る / 出[で]る / B まで',label:'Verb / route span'},
   ],
   workedParts:['東京[とうきょう]駅[えき]','==から==','バスに乗[の]ります。'],
   workedTranslation:'I get on the bus from Tokyo Station.',
   tables:[
    {
     heading:'Everyday uses of Place + から',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Hometown / country','バンドン==から==来[き]ました。','I came from Bandung.'],jaCols:[1]},
      {cells:['Start of a route','家[いえ]==から==駅[えき]まで歩[ある]きます。','Walk from home to the station.'],jaCols:[1]},
      {cells:['Sender of mail/package','母[はは]==から==荷物[にもつ]が届[とど]きました。','A package arrived from my mother.'],jaCols:[1]},
      {cells:['Asking origin','どこ==から==来[き]ましたか。','Where are you from?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お国[くに]はどちらですか。どこ==から==来[き]ましたか。',translation:'What country are you from? Where did you come from?'},
    {speaker:'B',ja:'インドネシアのジャカルタ==から==来[き]ました。',translation:'I came from Jakarta, Indonesia.'},
   ],
  },
  examples:{
   heading:'A cornerstone for introductions and route explanations.',
   lead:'When saying where you are from, **〜から来[き]ました** (“I came from …”) sounds far warmer and more idiomatic than just naming a city.',
   sentence:{
    label:'Sentence · Introducing origin',
    ja:'ミラーさんはアメリカ==から==来[き]ました。',
    translation:'Mr. Miller came from America.',
    note:'Always use the past tense 来[き]ました when stating where someone comes from.',
   },
   dialogue:{
    label:'Dialogue · Directions from the station',
    turns:[
     {speaker:'A',ja:'駅[えき]==から==学校[がっこう]までどのぐらいかかりますか。',translation:'How long does it take from the station to the school?'},
     {speaker:'B',ja:'駅[えき]==から==歩[ある]いて十分[じゅっぷん]ぐらいです。',translation:'It’s about a ten-minute walk from the station.'},
    ],
    note:'から immediately anchors the starting landmark when explaining distance or directions.',
   },
   reading:{
    label:'Short reading · A new classmate',
    ja:'今日[きょう]、新[あたら]しいクラスメートが来[き]ました。ナムさんはベトナム==から==来[き]ました。ハノイ==から==飛行機[ひこうき]で五時間[ごじかん]ぐらいかかるそうです。',
    translation:'Today a new classmate arrived. Nam came from Vietnam. Apparently it takes about five hours by plane from Hanoi.',
    note:'から serves smoothly for both personal origin and flight departure points.',
   },
   comparison:{
    heading:'Place + から (“from”) vs Place + へ / に (“to”)',
    leftLabel:'Place + から',
    rightLabel:'Place + へ / に',
    rows:[
     {aspect:'Direction',left:'**Starting point / origin** (“from …”)',right:'**Destination** (“to …”)'},
     {aspect:'Example',left:'東京[とうきょう]==から==来[き]ました。',right:'東京[とうきょう]==へ==行[い]きます。',ja:true},
     {aspect:'Meaning',left:'Came from Tokyo.',right:'Go to Tokyo.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use の before 来ました',
     wrong:'インドネシアの来[き]ました。',
     right:'インドネシア==から==来[き]ました。',
     reason:'の only links two nouns. To show origin before the verb 来[き]ました, you must use **から**.',
    },
    {
     kind:'boundary',
     badge:'Use past 来ました for origin',
     wrong:'ジャカルタから来[き]ます。',
     right:'ジャカルタ==から==来[き]ました。',
     reason:'Because you are already here, stating where you are from always uses past tense **来[き]ました**.',
    },
   ],
  },
  writing:{
   heading:'Try introducing where you are from and where your route starts.',
   prompt:'Write 2 sentences using Place + から: one about your city/country (〜から来[き]ました) and one about your daily starting point.',
   aids:[
    {ja:'〜から来[き]ました',meaning:'came from …'},
    {ja:'家[いえ]から',meaning:'from home'},
    {ja:'駅[えき]から',meaning:'from the station'},
    {ja:'歩[ある]きます',meaning:'walk'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'から attaches directly to the origin place.',
    'Origin introductions use past tense 来[き]ました.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Origin',value:'Place + ==から== + 来[き]ました',isJa:true},
    {key:'Route start',value:'Place A + ==から== + Place B まで',isJa:true},
    {key:'Ask origin',value:'どこ==から==来[き]ましたか',isJa:true},
    {key:'Also for time',value:'Time + ==から== (starting from)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use past tense **〜から来[き]ました** when telling people where you are from (never の来[き]ました or present 来[き]ます).',
   reminder:{ja:'インドネシア==から==来[き]ました。',translation:'I came from Indonesia.'},
   relatedTitle:'Related direction markers',
   related:[
    {ja:'Place まで',meaning:'up to / as far as'},
    {ja:'Place へ / に',meaning:'toward / to'},
    {ja:'時間[じかん]から',meaning:'starting at (time)'},
   ],
  },
  practiceLead:'Mark the starting point or origin with から, and use past tense 来[き]ました when stating where someone is from.',
 },

 G031:{
  id:'G031',
  strandLabel:'Particles · Route Endpoint',
  meaning:{
   heading:'Mark how far a trip or distance goes with まで (“as far as / to”).',
   lead:'Right after a place name, **まで** means **“all the way to / as far as …”**. It is the exact particle you need for travel times, fares, taxi destinations, and route endpoints.',
   beforeAfter:{
    beforeLabel:'Simple direction (へ)',
    beforeText:'駅[えき]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'I go to the station.',
    afterLabel:'Measuring distance / endpoint (まで)',
    afterJa:'うちから駅[えき]==まで==十分[じゅっぷん]です。',
    afterSub:'It is ten minutes from home to the station.',
   },
   breakdownTitle:'Sentence breakdown · まで pins down the far end of a route',
   tokens:[
    {ja:'うちから',role:'Start point',literal:'from home'},
    {ja:'駅[えき]==まで==',role:'Endpoint of distance',literal:'to the station',focus:true},
    {ja:'十分[じゅっぷん]です',role:'Travel time',literal:'ten minutes'},
   ],
  },
  formation:{
   heading:'Use Place + まで for travel times, fares, and taxi destinations.',
   lead:'You can use **まで** on its own (**空港[くうこう]までお願[ねが]いします** = “To the airport, please”) or paired with から (**A から B まで**).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'(Place A から)',label:'Start point (optional)'},
    {form:'Place B + ==まで==',label:'Endpoint',focus:true},
    {form:'Duration / Fare / V',label:'Route detail'},
   ],
   workedParts:['ここ','から駅[えき]==まで==','歩[ある]いて五分[ごふん]です。'],
   workedTranslation:'It is a five-minute walk from here to the station.',
   tables:[
    {
     heading:'Real-world situations for Place + まで',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Travel time','うちから会社[かいしゃ]==まで==一時間[いちじかん]かかります。','It takes 1 hour from home to the office.'],jaCols:[1]},
      {cells:['In a taxi','すみません、東京[とうきょう]駅[えき]==まで==お願[ねが]いします。','Excuse me, to Tokyo Station, please.'],jaCols:[1],badge:{text:'Useful!',tone:'mint'}},
      {cells:['Walking together','公園[こうえん]==まで==一緒[いっしょ]に歩[ある]きましょう。','Let’s walk together as far as the park.'],jaCols:[1]},
      {cells:['Checking fares','空港[くうこう]==まで==いくらですか。','How much is it to the airport?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ここから空港[くうこう]==まで==どのぐらいかかりますか。',translation:'About how long does it take from here to the airport?'},
    {speaker:'B',ja:'バスで一時間[いちじかん]ぐらいかかります。',translation:'About an hour by bus.'},
   ],
  },
  examples:{
   heading:'Indispensable for taxis, train tickets, and distance checks.',
   lead:'Step into any Japanese taxi and the single phrase you need is **Destination + までお願[ねが]いします** (“To that place, please”).',
   sentence:{
    label:'Sentence · Talking to a taxi driver',
    ja:'すみません、さくらホテル==まで==お願[ねが]いします。',
    translation:'Excuse me, to the Sakura Hotel, please.',
    note:'Polite, crisp, and immediately clear.',
   },
   dialogue:{
    label:'Dialogue · Buying train tickets',
    turns:[
     {speaker:'A',ja:'新宿[しんじゅく]==まで==切符[きっぷ]を二枚[にまい]ください。',translation:'Two tickets to Shinjuku, please.'},
     {speaker:'B',ja:'はい、全部[ぜんぶ]で四百円[よんひゃくえん]です。',translation:'Certainly, 400 yen in total.'},
    ],
    note:'When buying tickets or checking fares, the destination station always takes まで.',
   },
   reading:{
    label:'Short reading · Commute to university',
    ja:'うちから駅[えき]==まで==自転車[じてんしゃ]で十分[じゅっぷん]です。駅[えき]から大学[だいがく]==まで==電車[でんしゃ]で二十分[にじゅっぷん]かかります。全部[ぜんぶ]で三十分[さんじゅっぷん]ぐらいです。',
    translation:'From home to the station is ten minutes by bike. From the station to campus takes twenty minutes by train. Altogether it is about thirty minutes.',
    note:'Each leg of the trip stays crystal clear with A から B まで.',
   },
   comparison:{
    heading:'Place + へ / に vs Place + まで',
    leftLabel:'Place + へ / に',
    rightLabel:'Place + まで',
    rows:[
     {aspect:'Focus',left:'General **direction / destination**',right:'**Endpoint of a distance / route** (“as far as”)'},
     {aspect:'With time / fares',left:'Not used to measure distance',right:'**Required まで** (駅[えき]==まで==十分[じゅっぷん])'},
     {aspect:'Example',left:'駅[えき]==へ==行[い]きます。',right:'駅[えき]==まで==歩[ある]きます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Distances need まで, not へ',
     wrong:'うちから駅[えき]へ十分[じゅっぷん]です。',
     right:'うちから駅[えき]==まで==十分[じゅっぷん]です。',
     reason:'When stating travel duration or fares from A to B, the endpoint must be **まで**, never へ or に.',
    },
    {
     kind:'boundary',
     badge:'Never stack までへ',
     wrong:'学校[がっこう]までへ行[い]きます。',
     right:'学校[がっこう]==まで==行[い]きます。',
     reason:'まで already marks the trip endpoint—do not stack へ or に behind it.',
    },
   ],
  },
  writing:{
   heading:'Try describing the distance of your daily commute.',
   prompt:'Write 2 sentences using Place + まで: one stating how long it takes from home to a destination, and one polite taxi request.',
   aids:[
    {ja:'うちから〜まで',meaning:'from home to …'},
    {ja:'〜分[ふん]かかります',meaning:'takes … minutes'},
    {ja:'〜までお願[ねが]いします',meaning:'to …, please'},
    {ja:'歩[ある]きます',meaning:'walk'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses まで cleanly without stacking へ or に.',
    'Route spans follow the order A から B まで.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Route / span',value:'A から B ==まで== + time / fare',isJa:true},
    {key:'Taxi phrase',value:'Place + ==まで==お願[ねが]いします',isJa:true},
    {key:'Ticket fare',value:'Place + ==まで==いくらですか',isJa:true},
    {key:'Rule',value:'Never stack までへ'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **まで** (not へ or に) for travel times, distances, and fares, and never stack **までへ**.',
   reminder:{ja:'うちから駅[えき]==まで==歩[ある]いて十分[じゅっぷん]です。',translation:'It is a ten-minute walk from home to the station.'},
   relatedTitle:'Related route patterns',
   related:[
    {ja:'Place から',meaning:'starting point'},
    {ja:'どのぐらいかかりますか',meaning:'how long does it take?'},
    {ja:'Place へ / に',meaning:'direction / destination'},
   ],
  },
  practiceLead:'Pick まで when focusing on distance, fare, or route endpoint, and never stack へ/に behind it.',
 },

 G032:{
  id:'G032',
  strandLabel:'Question Words · Method & Route',
  meaning:{
   heading:'Ask “how” to get somewhere or do something with どうやって.',
   lead:'While **何[なん]で** asks which single vehicle you take (“by what?”), **どうやって** asks for the **method or step-by-step route** (“how do I get there?”, “how do you make it?”).',
   beforeAfter:{
    beforeLabel:'Asking only the vehicle (何で)',
    beforeText:'何[なん]で大学[だいがく]へ行[い]きますか。',
    beforeIsJapanese:true,
    beforeSub:'By what vehicle do you go to campus? (“By bus”)',
    afterLabel:'Asking the full route / way (どうやって)',
    afterJa:'==どうやって==大学[だいがく]へ行[い]きますか。',
    afterSub:'How do you get to campus? (Invites route steps)',
   },
   breakdownTitle:'Sentence breakdown · どうやって goes right before the verb',
   tokens:[
    {ja:'学校[がっこう]まで',role:'Destination',literal:'to school'},
    {ja:'==どうやって==',role:'Method question word',literal:'how (by what steps)',focus:true},
    {ja:'行[い]きますか',role:'Verb',literal:'do you go?'},
   ],
  },
  formation:{
   heading:'Drop どうやって directly before the verb with no extra particles.',
   lead:'Because **どうやって** already works as an adverb, **never attach で or に after it**. Beyond directions, it works for asking how to use a machine, cook a dish, or read a kanji.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Destination / Topic',label:'Context (optional)'},
    {form:'==どうやって==',label:'How / in what way',focus:true},
    {form:'V ますか',label:'Question verb'},
   ],
   workedParts:['この漢字[かんじ]は','==どうやって==','読[よ]みますか。'],
   workedTranslation:'How do you read this kanji?',
   tables:[
    {
     heading:'Everyday questions powered by どうやって',
     headers:['Situation','Example question','Sample answer'],
     rows:[
      {cells:['Directions','駅[えき]まで==どうやって==行[い]きますか。','まずバスに乗[の]って、次[つぎ]に歩[ある]きます。'],jaCols:[1,2]},
      {cells:['Using a machine','この機械[きかい]は==どうやって==使[つか]いますか。','ここのボタンを押[お]します。'],jaCols:[1,2],badge:{text:'Handy',tone:'mint'}},
      {cells:['Cooking','おにぎりは==どうやって==作[つく]りますか。','手[て]に塩[しお]をつけて握[にぎ]ります。'],jaCols:[1,2]},
      {cells:['Writing / reading','これは==どうやって==書[か]きますか。','こう書[か]きます。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'うちから駅[えき]まで==どうやって==行[い]きますか。',translation:'How do you get from your house to the station?'},
    {speaker:'B',ja:'バスで十分[じゅっぷん]行[い]って、それから少[すこ]し歩[ある]きます。',translation:'I take the bus for ten minutes, then walk a little.'},
   ],
  },
  examples:{
   heading:'Your go-to question when asking directions or learning how things work.',
   lead:'Once you have **どうやって** in your pocket, you can ask how to reach a landmark, buy a ticket at a machine, or prepare a Japanese dish.',
   sentence:{
    label:'Sentence · Asking directions',
    ja:'すみません、東京[とうきょう]タワーまで==どうやって==行[い]きますか。',
    translation:'Excuse me, how do I get to Tokyo Tower?',
    note:'Invites step-by-step route guidance rather than just a single vehicle name.',
   },
   dialogue:{
    label:'Dialogue · At a ticket machine',
    turns:[
     {speaker:'A',ja:'すみません、この切符[きっぷ]は==どうやって==買[か]いますか。',translation:'Excuse me, how do I buy this ticket?'},
     {speaker:'B',ja:'まずお金[かね]を入[い]れて、行[い]きたい駅[えき]のボタンを押[お]します。',translation:'First put in your money, then press the button for your station.'},
    ],
    note:'どうやって + 買[か]いますか / 使[つか]いますか is a lifesaver while traveling in Japan.',
   },
   reading:{
    label:'Short reading · Getting to a friend’s place',
    ja:'A：「田中[たなか]さんの家[いえ]まで==どうやって==行[い]きますか。」\nB：「新宿[しんじゅく]から電車[でんしゃ]で十五分[じゅうごふん]です。西口[にしぐち]を出[で]て、まっすぐ五分[ごふん]歩[ある]きます。」',
    translation:'A: “How do I get to Tanaka’s house?”\nB: “It’s 15 minutes by train from Shinjuku. Go out the West Exit and walk straight for five minutes.”',
    note:'Answers to どうやって naturally lay out a sequence of steps.',
   },
   comparison:{
    heading:'どうやって (how / method) vs どう (opinion / impression)',
    leftLabel:'どうやって + V',
    rightLabel:'どうですか',
    rows:[
     {aspect:'Asks about',left:'**Steps / method** to do an action',right:'**Impression / opinion / state** (“How is it?”)'},
     {aspect:'Example',left:'==どうやって==作[つく]りますか。',right:'日本[にほん]の生活[せいかつ]は==どう==ですか。',ja:true},
     {aspect:'Expected reply',left:'Instructions / steps',right:'An adjective (楽[たの]しいです, おいしいです)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Mixing up どう and どうやって',
     wrong:'日本[にほん]の生活[せいかつ]はどうやってですか。',
     right:'日本[にほん]の生活[せいかつ]は==どう==ですか。',
     reason:'Asking how something feels or seems uses **どうですか**. Reserve **どうやって** for how to perform a verb.',
    },
    {
     kind:'boundary',
     badge:'No で after どうやって',
     wrong:'どうやってで駅[えき]へ行[い]きますか。',
     right:'==どうやって==駅[えき]へ行[い]きますか。',
     reason:'どうやって already means “by what way/method”—never attach で or に after it.',
    },
   ],
  },
  writing:{
   heading:'Try asking two “how to” questions.',
   prompt:'Write 2 questions using どうやって: one asking how to get somewhere and one asking how to use or make something.',
   aids:[
    {ja:'どうやって',meaning:'how (by what method)'},
    {ja:'行[い]きますか',meaning:'go?'},
    {ja:'使[つか]いますか',meaning:'use?'},
    {ja:'作[つく]りますか',meaning:'make?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'どうやって sits cleanly before the verb with no extra で or に.',
    'Used for methods/routes, not opinions or impressions (どうですか).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'==どうやって== + V ますか',isJa:true},
    {key:'Directions',value:'〜まで==どうやって==行[い]きますか',isJa:true},
    {key:'How-to',value:'==どうやって==使[つか]う / 作[つく]る / 読[よ]む',isJa:true},
    {key:'Contrast',value:'Opinion / state → ==どうですか==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never attach particles after **どうやって**, and do not confuse it with **どうですか** (asking for opinions or impressions).',
   reminder:{ja:'駅[えき]まで==どうやって==行[い]きますか。',translation:'How do I get to the station?'},
   relatedTitle:'Other “how” questions',
   related:[
    {ja:'何[なん]で',meaning:'by what transport / tool'},
    {ja:'どうですか',meaning:'how is it? (opinion)'},
    {ja:'どのぐらい',meaning:'how long / how much'},
   ],
  },
  practiceLead:'Distinguish step-by-step method questions (どうやって + verb) from vehicle-only questions (何[なん]で) and impressions (どうですか).',
 },
};
