export default {
 G061:{
  id:'G061',
  strandLabel:'Verbs · Polite Past',
  meaning:{
   heading:'Report completed actions and past events with V ました.',
   lead:'To talk about yesterday, last weekend, or something you just finished, simply change **ます** at the end of any verb to **ました**. One clean rule covers every single verb in Japanese!',
   beforeAfter:{
    beforeLabel:'Habit / future (～ます)',
    beforeText:'毎日[まいにち]、コーヒーを飲[の]みます。',
    beforeIsJapanese:true,
    beforeSub:'I drink coffee every day.',
    afterLabel:'Completed action (ます → ました)',
    afterJa:'今朝[けさ]、コーヒーを飲[の]==みました==。',
    afterSub:'I drank coffee this morning.',
   },
   breakdownTitle:'Sentence breakdown · verb stem stays intact, swap ます → ました',
   tokens:[
    {ja:'昨日[きのう]、',role:'Past time',literal:'yesterday'},
    {ja:'映画[えいが]を',role:'Direct object',literal:'a movie'},
    {ja:'見[み]==ました==',role:'Polite past',literal:'watched',focus:true},
   ],
  },
  formation:{
   heading:'Swap ます → ました across all verb groups with zero exceptions.',
   lead:'Once you know a verb’s **～ます** form, you immediately know its past tense—Group 1, Group 2, and Group 3 all follow the exact same switch.',
   chainTitle:'Non-past → past',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'食[た]べます / 行[い]きます'},
    {form:'V ==ました==',label:'Completed / past action',focus:true},
   ],
   tables:[
    {
     heading:'Converting ～ます → ～ました & common past time words',
     headers:['Non-past','Polite past','Past time words'],
     rows:[
      {cells:['食[た]べます','食[た]べ==ました==','昨日[きのう] (yesterday)'],jaCols:[0,1]},
      {cells:['行[い]きます','行[い]き==ました==','先週[せんしゅう] (last week)'],jaCols:[0,1]},
      {cells:['します','し==ました==','先月[せんげつ] (last month)'],jaCols:[0,1]},
      {cells:['来[き]ます','来[き]==ました==','去年[きょねん] (last year)'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、何[なに]をし==ました==か。',translation:'What did you do over the weekend?'},
    {speaker:'B',ja:'友達[ともだち]と買[か]い物[もの]をし==ました==。',translation:'I went shopping with a friend.'},
   ],
  },
  examples:{
   heading:'The core building block for sharing weekend and travel stories.',
   lead:'Pair with past time markers like **昨日[きのう]** (yesterday), **今朝[けさ]** (this morning), or **先週[せんしゅう]** (last week) so your timeline is crystal clear.',
   sentence:{
    label:'Sentence · Travel story',
    ja:'先月[せんげつ]、家族[かぞく]と京都[きょうと]へ行[い]==きました==。',
    translation:'Last month I went to Kyoto with my family.',
    note:'Notice 先月[せんげつ] (relative time) takes no に.',
   },
   dialogue:{
    label:'Dialogue · Checking if something is already done',
    turns:[
     {speaker:'A',ja:'もう昼[ひる]ごはんを食[た]べ==ました==か。',translation:'Have you already eaten lunch?'},
     {speaker:'B',ja:'はい、もう食[た]べ==ました==。',translation:'Yes, I’ve already eaten.'},
    ],
    note:'もう + V ました means “already did …”. To say “not yet”, reply いいえ、まだです.',
   },
   reading:{
    label:'Short reading · Last Sunday',
    ja:'昨日[きのう]、朝[あさ]九時[くじ]に起[お]==きました==。公園[こうえん]を散歩[さんぽ]し==ました==。午後[ごご]はカフェで本[ほん]を読[よ]==みました==。',
    translation:'Yesterday I woke up at nine in the morning. I took a walk in the park. In the afternoon I read a book at a café.',
    note:'Every completed action in the sequence closes cleanly with ～ました.',
   },
   comparison:{
    heading:'V ます (habit / future) vs V ました (past / completed)',
    leftLabel:'V ます',
    rightLabel:'V ました',
    rows:[
     {aspect:'Time',left:'**Routine / tomorrow / future**',right:'**Yesterday / earlier / completed**'},
     {aspect:'Time cues',left:'毎日[まいにち]・明日[あした]・来週[らいしゅう]',right:'昨日[きのう]・今朝[けさ]・先週[せんしゅう]・もう',ja:true},
     {aspect:'Example',left:'明日[あした]、勉強[べんきょう]==します==。',right:'昨日[きのう]、勉強[べんきょう]==しました==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Forgetting past tense with 昨日',
     wrong:'昨日[きのう]、すしを食[た]べます。',
     right:'昨日[きのう]、すしを食[た]べ==ました==。',
     reason:'Whenever a past cue like 昨日[きのう], 今朝[けさ], or 先週[せんしゅう] appears, the verb must be in **～ました**.',
    },
    {
     kind:'boundary',
     badge:'Never stack です after ました',
     wrong:'映画[えいが]を見[み]ましたです。',
     right:'映画[えいが]を見[み]==ました==。',
     reason:'～ました is already a complete polite verb ending—never add です behind it.',
    },
   ],
  },
  writing:{
   heading:'Try reporting what you did yesterday or this morning.',
   prompt:'Write 2 sentences using V ました about things you did yesterday or earlier today.',
   aids:[
    {ja:'昨日[きのう]・今朝[けさ]',meaning:'yesterday / this morning'},
    {ja:'行[い]きました',meaning:'went'},
    {ja:'食[た]べました',meaning:'ate'},
    {ja:'買[か]いました',meaning:'bought'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts ます to ました cleanly with no extra です.',
    'Matches a clear past time cue (昨日[きのう], 今朝[けさ], 先週[せんしゅう]).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Change',value:'V ます → V ==ました==',isJa:true},
    {key:'Already did',value:'もう + V ==ました==',isJa:true},
    {key:'Past cues',value:'今朝[けさ]・昨日[きのう]・先週[せんしゅう]・去年[きょねん]',isJa:true},
    {key:'Past negative',value:'V ==ませんでした==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always match past time words with **～ました** (**昨日[きのう]〜ました**), and never add **です** after ました.',
   reminder:{ja:'昨日[きのう]、友達[ともだち]と映画[えいが]を見[み]==ました==。',translation:'Yesterday I watched a movie with a friend.'},
   relatedTitle:'Polite verb tense family',
   related:[
    {ja:'V ませんでした',meaning:'did not … (past)'},
    {ja:'V ます',meaning:'non-past polite'},
    {ja:'まだ〜ていません',meaning:'haven’t … yet'},
   ],
  },
  practiceLead:'Watch the time expression—past events require changing ます to ました with no extra です.',
 },

 G062:{
  id:'G062',
  strandLabel:'Verbs · Polite Past Negative',
  meaning:{
   heading:'Say you “did not” do something with V ませんでした.',
   lead:'To report that yesterday you **didn’t go**, **didn’t study**, or **didn’t buy anything**, simply tack **でした** onto the polite negative **～ません** → **～ませんでした**.',
   beforeAfter:{
    beforeLabel:'Present / habitual negative (～ません)',
    beforeText:'朝[あさ]ごはんを食[た]べません。',
    beforeIsJapanese:true,
    beforeSub:'I don’t eat breakfast (habit).',
    afterLabel:'Add でした (past negative)',
    afterJa:'今朝[けさ]、朝[あさ]ごはんを食[た]べ==ませんでした==。',
    afterSub:'I didn’t eat breakfast this morning.',
   },
   breakdownTitle:'Sentence breakdown · ～ません + でした = did not',
   tokens:[
    {ja:'昨日[きのう]、',role:'Past time',literal:'yesterday'},
    {ja:'どこへも',role:'Nowhere',literal:'anywhere'},
    {ja:'行[い]き==ませんでした==',role:'Polite past negative',literal:'did not go',focus:true},
   ],
  },
  formation:{
   heading:'Attach でした directly after V ません.',
   lead:'Zero exceptions! Every verb across Groups 1, 2, and 3 simply combines **ません + でした** into **ませんでした**.',
   chainTitle:'Present negative → past negative',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'見[み]ます'},
    {form:'V ません',label:'見[み]ません (do not)'},
    {form:'V ==ませんでした==',label:'見[み]ませんでした (did not)',focus:true},
   ],
   tables:[
    {
     heading:'Converting ～ません → ～ませんでした',
     headers:['Non-past negative','Past negative','Past meaning'],
     rows:[
      {cells:['行[い]きません','行[い]き==ませんでした==','did not go'],jaCols:[0,1]},
      {cells:['食[た]べません','食[た]べ==ませんでした==','did not eat'],jaCols:[0,1]},
      {cells:['しません','し==ませんでした==','did not do'],jaCols:[0,1]},
      {cells:['来[き]ません','来[き]==ませんでした==','did not come'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]、テレビを見[み]ましたか。',translation:'Did you watch TV yesterday?'},
    {speaker:'B',ja:'いいえ、見[み]==ませんでした==。早[はや]く寝[ね]ました。',translation:'No, I didn’t. I went to bed early.'},
   ],
  },
  examples:{
   heading:'Using 何[なに]も and どこへも in past negative sentences.',
   lead:'Two classic lines for a quiet weekend at home: **どこへも行[い]きませんでした** (“I didn’t go anywhere”) and **何[なに]もしませんでした** (“I didn’t do anything”).',
   sentence:{
    label:'Sentence · Quiet Sunday at home',
    ja:'日曜日[にちようび]はどこへも行[い]き==ませんでした==。',
    translation:'I didn’t go anywhere on Sunday.',
    note:'どこへも (or どこも) always pairs with a negative verb.',
   },
   dialogue:{
    label:'Dialogue · Shopping check',
    turns:[
     {speaker:'A',ja:'デパートで何[なに]か買[か]いましたか。',translation:'Did you buy anything at the department store?'},
     {speaker:'B',ja:'いいえ、何[なに]も買[か]い==ませんでした==。高[たか]かったですから。',translation:'No, I didn’t buy anything. It was expensive.'},
    ],
    note:'Notice the natural pair: 何[なに]か (“anything”, in the question) → 何[なに]も〜ませんでした (“nothing”, in the negative reply).',
   },
   reading:{
    label:'Short reading · A hectic workday',
    ja:'昨日[きのう]はとても忙[いそが]しかったです。昼[ひる]ごはんも食[た]べ==ませんでした==。夜[よる]は疲[つか]れましたから、勉強[べんきょう]もし==ませんでした==。',
    translation:'Yesterday was super busy. I didn’t even eat lunch. Since I was tired at night, I didn’t study either.',
    note:'～ませんでした clearly marks everything that didn’t happen yesterday.',
   },
   comparison:{
    heading:'V ません (non-past) vs V ませんでした (past)',
    leftLabel:'V ません',
    rightLabel:'V ませんでした',
    rows:[
     {aspect:'Time',left:'**Do not / will not**',right:'**Did not** (in the past)'},
     {aspect:'Example',left:'明日[あした]、行[い]き==ません==。',right:'昨日[きのう]、行[い]き==ませんでした==。',ja:true},
     {aspect:'Answering ましたか',left:'Wrong tense for past questions',right:'**Exact match** for “No” to a ましたか question'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never say ましたません',
     wrong:'昨日[きのう]、勉強[べんきょう]しましたません。',
     right:'昨日[きのう]、勉強[べんきょう]し==ませんでした==。',
     reason:'Past negative is always built from **ません + でした**, never ました + ません.',
    },
    {
     kind:'boundary',
     badge:'Keep past tense in negative replies',
     wrong:'いいえ、買[か]いません。',
     right:'いいえ、買[か]い==ませんでした==。',
     reason:'When answering a past question (買[か]いましたか), keep the negative reply in past tense too (**買[か]いませんでした**).',
    },
   ],
  },
  writing:{
   heading:'Try reporting things you didn’t do yesterday.',
   prompt:'Write 2 sentences using V ませんでした (try including 何[なに]も or どこへも in one of them).',
   aids:[
    {ja:'昨日[きのう]・今朝[けさ]',meaning:'yesterday / this morning'},
    {ja:'どこへも',meaning:'nowhere (with neg)'},
    {ja:'何[なに]も',meaning:'nothing (with neg)'},
    {ja:'〜ませんでした',meaning:'did not …'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses V ませんでした accurately (never ましたません).',
    'Matches a past time context cleanly.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V ません + でした → V ==ませんでした==',isJa:true},
    {key:'Nowhere',value:'どこへも行[い]き==ませんでした==',isJa:true},
    {key:'Nothing',value:'何[なに]もし==ませんでした==',isJa:true},
    {key:'Reply to ましたか',value:'いいえ、V ==ませんでした==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always build it from **ません + でした** (never ましたません), and keep past tense when answering **ましたか** questions.',
   reminder:{ja:'昨日[きのう]はどこへも行[い]き==ませんでした==。',translation:'I didn’t go anywhere yesterday.'},
   relatedTitle:'All four polite verb forms',
   related:[
    {ja:'V ます / V ません',meaning:'non-past affirmative & negative'},
    {ja:'V ました',meaning:'past affirmative'},
    {ja:'N じゃありませんでした',meaning:'past negative for nouns'},
   ],
  },
  practiceLead:'Always negate past actions with V ませんでした, especially when answering ましたか questions.',
 },

 G063:{
  id:'G063',
  strandLabel:'Sentence Patterns · Past Nouns',
  meaning:{
   heading:'State past facts, weather, or former status with N でした.',
   lead:'While present noun sentences close with **です** (“It is rainy today”), past noun sentences simply switch です to **でした** (“It was rainy yesterday”).',
   beforeAfter:{
    beforeLabel:'Present (N です)',
    beforeText:'今日[きょう]は雨[あめ]です。',
    beforeIsJapanese:true,
    beforeSub:'Today is rainy.',
    afterLabel:'Past (です → でした)',
    afterJa:'昨日[きのう]は雨[あめ]==でした==。',
    afterSub:'Yesterday was rainy.',
   },
   breakdownTitle:'Sentence breakdown · the noun stays untouched, swap です → でした',
   tokens:[
    {ja:'昨日[きのう]は',role:'Past time',literal:'yesterday'},
    {ja:'雨[あめ]',role:'Noun',literal:'rain'},
    {ja:'==でした==',role:'Polite past',literal:'was',focus:true},
   ],
  },
  formation:{
   heading:'Replace です with でした directly after the noun.',
   lead:'Used constantly for **yesterday’s weather** (雨[あめ]でした, 晴[は]れでした), **days off** (休[やす]みでした), **former roles** (学生[がくせい]でした), and **past events**.',
   chainTitle:'Present → past noun statement',
   chainKind:'transform',
   steps:[
    {form:'N + です',label:'Present (休[やす]みです)'},
    {form:'N + ==でした==',label:'Past (休[やす]みでした)',focus:true},
   ],
   tables:[
    {
     heading:'Everyday N でした sentences',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Past weather','昨日[きのう]はいい天気[てんき]==でした==。','Yesterday was nice weather.'],jaCols:[1]},
      {cells:['Past day off','日曜日[にちようび]は休[やす]み==でした==。','Sunday was a day off.'],jaCols:[1]},
      {cells:['Former status','去年[きょねん]まで学生[がくせい]==でした==。','I was a student until last year.'],jaCols:[1],badge:{text:'Former',tone:'mint'}},
      {cells:['Past occasion','昨日[きのう]は母[はは]の誕生日[たんじょうび]==でした==。','Yesterday was my mom’s birthday.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'先週[せんしゅう]のテストはどう==でした==か。',translation:'How was last week’s test?'},
    {speaker:'B',ja:'少[すこ]し難[むずか]しかったです。',translation:'It was a bit difficult.'},
   ],
  },
  examples:{
   heading:'Short, crisp, and behind every “How was your weekend?” chat.',
   lead:'Lock in the question **どうでしたか** (“How was it?”)—you will hear and use it every Monday morning in Japan!',
   sentence:{
    label:'Sentence · Trip weather',
    ja:'京都[きょうと]の天気[てんき]は晴[は]れ==でした==。',
    translation:'The weather in Kyoto was sunny.',
    note:'晴[は]れ (sunny), 曇[くも]り (cloudy), and 雨[あめ] (rain) are all nouns, so their past tense takes でした.',
   },
   dialogue:{
    label:'Dialogue · Asking about a trip',
    turns:[
     {speaker:'A',ja:'沖縄[おきなわ]旅行[りょこう]はどう==でした==か。',translation:'How was your trip to Okinawa?'},
     {speaker:'B',ja:'最高[さいこう]==でした==！天気[てんき]も毎日[まいにち]晴[は]れ==でした==。',translation:'It was amazing! The weather was sunny every day too.'},
    ],
    note:'どうでしたか asks for impressions of any finished event or experience.',
   },
   reading:{
    label:'Short reading · Career snapshot',
    ja:'私[わたし]は三年前[さんねんまえ]まで大学生[だいがくせい]==でした==。今[いま]は東京[とうきょう]の会社員[かいしゃいん]です。先週[せんしゅう]は出張[しゅっちょう]==でした==。',
    translation:'Until three years ago I was a university student. Now I am an office worker in Tokyo. Last week I was on a business trip.',
    note:'Contrasting でした (past) against です (present) maps out a timeline clearly.',
   },
   comparison:{
    heading:'N です (present) vs N でした (past)',
    leftLabel:'N + です',
    rightLabel:'N + でした',
    rows:[
     {aspect:'Time',left:'**Present / general fact**',right:'**Past** (yesterday / previously)'},
     {aspect:'Example',left:'今日[きょう]は休[やす]み==です==。',right:'昨日[きのう]は休[やす]み==でした==。',ja:true},
     {aspect:'Negative',left:'じゃありません',right:'==じゃありませんでした==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ました on nouns',
     wrong:'昨日[きのう]は雨[あめ]ました。',
     right:'昨日[きのう]は雨[あめ]==でした==。',
     reason:'雨[あめ] is a noun, not a verb—its polite past is **でした**, never ました.',
    },
    {
     kind:'boundary',
     badge:'Never put でした on い-adjectives',
     wrong:'昨日[きのう]は暑[あつ]いでした。',
     right:'昨日[きのう]は暑[あつ]==かったです==。',
     reason:'い-adjectives have their own past tense (**暑[あつ]かったです**)—never attach でした directly after い.',
    },
   ],
  },
  writing:{
   heading:'Try describing yesterday’s weather or past status with でした.',
   prompt:'Write 2 sentences using N でした about yesterday’s weather, a past holiday, or your status a few years ago.',
   aids:[
    {ja:'昨日[きのう]は',meaning:'yesterday'},
    {ja:'雨[あめ]・晴[は]れ',meaning:'rain / sunny'},
    {ja:'休[やす]みでした',meaning:'was a day off'},
    {ja:'学生[がくせい]でした',meaning:'was a student'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Replaces です with でした for nouns in the past.',
    'Does not attach でした to an い-adjective.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'N + ==でした==',isJa:true},
    {key:'Ask “how was it”',value:'N はどう==でした==か',isJa:true},
    {key:'Past weather',value:'雨[あめ]==でした== · 晴[は]れ==でした== · 曇[くも]り==でした==',isJa:true},
    {key:'Past negative',value:'N + ==じゃありませんでした==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **でした** for **nouns** and **な-adjectives**—not for verbs (ました) or い-adjectives (かったです).',
   reminder:{ja:'昨日[きのう]は雨[あめ]==でした==。',translation:'Yesterday was rainy.'},
   relatedTitle:'Related past forms',
   related:[
    {ja:'N じゃありませんでした',meaning:'was not (nouns)'},
    {ja:'な形容詞[けいようし]でした',meaning:'past な-adjectives'},
    {ja:'い形容詞[けいようし]かったです',meaning:'past い-adjectives'},
   ],
  },
  practiceLead:'Use でした for past noun states and never attach it directly to an い-adjective.',
 },

 G064:{
  id:'G064',
  strandLabel:'Sentence Patterns · Past Negative Nouns',
  meaning:{
   heading:'Say something “was not” a noun with N じゃありませんでした.',
   lead:'To say **“Yesterday wasn’t rainy”** or **“Yesterday wasn’t a holiday”**, simply add **でした** onto **じゃありません** (or the more formal **ではありませんでした**).',
   beforeAfter:{
    beforeLabel:'Past affirmative (N でした)',
    beforeText:'昨日[きのう]は雨[あめ]でした。',
    beforeIsJapanese:true,
    beforeSub:'Yesterday was rainy.',
    afterLabel:'Past negative',
    afterJa:'昨日[きのう]は雨[あめ]==じゃありませんでした==。',
    afterSub:'Yesterday was not rainy.',
   },
   breakdownTitle:'Sentence breakdown · polite negative (じゃありません) + past (でした)',
   tokens:[
    {ja:'昨日[きのう]は',role:'Past time',literal:'yesterday'},
    {ja:'休[やす]み',role:'Noun',literal:'day off'},
    {ja:'==じゃありませんでした==',role:'Polite past negative',literal:'was not',focus:true},
   ],
  },
  formation:{
   heading:'Add でした to the end of the negative form.',
   lead:'Bonus: this exact ending works identically for both **nouns** (雨[あめ]じゃありませんでした) and **な-adjectives** (暇[ひま]じゃありませんでした)!',
   chainTitle:'Polite noun transformations',
   chainKind:'transform',
   steps:[
    {form:'N + です',label:'Present affirmative'},
    {form:'N + じゃありません',label:'Present negative'},
    {form:'N + ==じゃありませんでした==',label:'Past negative',focus:true},
   ],
   tables:[
    {
     heading:'Three polite options for past negative nouns',
     headers:['Register','Form','Example'],
     rows:[
      {cells:['Spoken polite','N + ==じゃありませんでした==','昨日[きのう]は雨[あめ]==じゃありませんでした==。'],jaCols:[1,2],badge:{text:'Spoken',tone:'mint'}},
      {cells:['Formal polite','N + ==ではありませんでした==','昨日[きのう]は雨[あめ]==ではありませんでした==。'],jaCols:[1,2]},
      {cells:['Soft polite','N + ==じゃなかったです==','昨日[きのう]は雨[あめ]==じゃなかったです==。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]は休[やす]みでしたか。',translation:'Was yesterday a day off?'},
    {speaker:'B',ja:'いいえ、休[やす]み==じゃありませんでした==。仕事[しごと]でした。',translation:'No, it wasn’t a day off. I had work.'},
   ],
  },
  examples:{
   heading:'Cleanly corrects assumptions about past days, weather, or roles.',
   lead:'Though it looks long on paper, just hear it as two easy pieces: **じゃありません** + **でした**—it rolls right off the tongue!',
   sentence:{
    label:'Sentence · Clarifying yesterday’s test',
    ja:'昨日[きのう]のテストは漢字[かんじ]のテスト==じゃありませんでした==。',
    translation:'Yesterday’s test was not a kanji test.',
    note:'Clearly anchors the negation in the past.',
   },
   dialogue:{
    label:'Dialogue · Checking trip weather',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、海[うみ]は雨[あめ]でしたか。',translation:'Was it rainy at the beach on Sunday?'},
     {speaker:'B',ja:'いいえ、雨[あめ]==じゃありませんでした==。とてもいい天気[てんき]でしたよ。',translation:'No, it wasn’t rainy. The weather was great!'},
    ],
    note:'Negate with じゃありませんでした, then follow up with what actually happened using でした.',
   },
   reading:{
    label:'Short reading · Looking at an old photo',
    ja:'これは五年前[ごねんまえ]の写真[しゃしん]です。そのとき、私[わたし]はまだ会社員[かいしゃいん]==ではありませんでした==。大学生[だいがくせい]でした。',
    translation:'This is a photo from five years ago. Back then, I was not an office worker yet. I was a university student.',
    note:'In writing or formal speeches, ではありませんでした sounds the most polished.',
   },
   comparison:{
    heading:'N じゃありません (present) vs N じゃありませんでした (past)',
    leftLabel:'N じゃありません',
    rightLabel:'N じゃありませんでした',
    rows:[
     {aspect:'Time',left:'**Present / right now**',right:'**Past** (yesterday / back then)'},
     {aspect:'Example',left:'今日[きょう]は休[やす]み==じゃありません==。',right:'昨日[きのう]は休[やす]み==じゃありませんでした==。',ja:true},
     {aspect:'Marker',left:'No でした',right:'**Always closes with でした**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping でした for past time',
     wrong:'昨日[きのう]は雨[あめ]じゃありません。',
     right:'昨日[きのう]は雨[あめ]==じゃありませんでした==。',
     reason:'Because the topic is 昨日[きのう] (yesterday), you must close with **でした** at the end.',
    },
    {
     kind:'error',
     badge:'Never say でしたじゃありません',
     wrong:'休[やす]みでしたじゃありません。',
     right:'休[やす]み==じゃありませんでした==。',
     reason:'The past ending **でした** always goes at the very end, never before じゃありません.',
    },
   ],
  },
  writing:{
   heading:'Try correcting a past statement politely.',
   prompt:'Write 2 sentences: negate a past fact with じゃありませんでした, then state what was true instead with でした.',
   aids:[
    {ja:'昨日[きのう]は',meaning:'yesterday'},
    {ja:'去年[きょねん]は',meaning:'last year'},
    {ja:'じゃありませんでした',meaning:'was not (polite)'},
    {ja:'〜でした',meaning:'was (polite)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places でした at the very end (じゃありませんでした / ではありませんでした).',
    'Fits a clear past time context.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Spoken polite',value:'N + ==じゃありませんでした==',isJa:true},
    {key:'Formal',value:'N + ==ではありませんでした==',isJa:true},
    {key:'Also works for',value:'な-adjectives (静[しず]か==じゃありませんでした==)',isJa:true},
    {key:'Order',value:'Negative first (じゃありません) → past (でした)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always place **でした at the very end** (**じゃありませんでした**), never でしたじゃありません.',
   reminder:{ja:'昨日[きのう]は雨[あめ]==じゃありませんでした==。',translation:'Yesterday was not rainy.'},
   relatedTitle:'Full polite noun chart',
   related:[
    {ja:'N です / N でした',meaning:'affirmative present & past'},
    {ja:'N じゃありません',meaning:'present negative'},
    {ja:'い形容詞[けいようし]くなかったです',meaning:'past negative い-adj'},
   ],
  },
  practiceLead:'Keep でした at the very end (じゃありませんでした / ではありませんでした) whenever negating a past noun state.',
 },

 G065:{
  id:'G065',
  strandLabel:'Adjectives · Past い-Adjectives',
  meaning:{
   heading:'Describe past impressions with い-adjectives using ～かったです.',
   lead:'Watch closely—い-adjectives **never take でした** for past tense! Instead, drop the final **い** and replace it with **かったです** (“yesterday was hot” = 暑[あつ]==かったです==).',
   beforeAfter:{
    beforeLabel:'Present (～いです)',
    beforeText:'今日[きょう]は暑[あつ]==い==です。',
    beforeIsJapanese:true,
    beforeSub:'Today is hot.',
    afterLabel:'Past (い → かったです)',
    afterJa:'昨日[きのう]は暑[あつ]==かったです==。',
    afterSub:'Yesterday was hot.',
   },
   breakdownTitle:'Sentence breakdown · the adjective itself carries past tense, です stays です',
   tokens:[
    {ja:'旅行[りょこう]は',role:'Past experience',literal:'the trip'},
    {ja:'とても楽[たの]し==かった==',role:'Past い-adjective',literal:'was super fun',focus:true},
    {ja:'です',role:'Stays です (not でした)',literal:'(polite)'},
   ],
  },
  formation:{
   heading:'Change the final い to かったです.',
   lead:'Just like its negative (よくないです), the only irregular い-adjective in Japanese is **いい**, which shifts through よい into **よかったです**.',
   chainTitle:'Present → past い-adjective',
   chainKind:'transform',
   steps:[
    {form:'楽[たの]し==い==',label:'Present (fun)'},
    {form:'楽[たの]し + ==かった==',label:'Swap い → かった'},
    {form:'楽[たの]し==かったです==',label:'Polite past (was fun)',focus:true},
   ],
   tables:[
    {
     heading:'Past tense chart for い-adjectives',
     headers:['Type','Present','Polite past','Meaning'],
     rows:[
      {cells:['Regular','おいし==い==です','おいし==かったです==','was delicious'],jaCols:[1,2]},
      {cells:['Regular','忙[いそが]し==い==です','忙[いそが]し==かったです==','was busy'],jaCols:[1,2]},
      {cells:['Regular','高[たか]==い==です','高[たか]==かったです==','was expensive'],jaCols:[1,2]},
      {cells:['Exception','==いい==です','==よかったです==','was good / I’m glad'],jaCols:[1,2],badge:{text:'Must know!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]の旅行[りょこう]はどうでしたか。',translation:'How was your weekend trip?'},
    {speaker:'B',ja:'とても楽[たの]し==かったです==！天気[てんき]も==よかったです==。',translation:'It was so much fun! The weather was great too.'},
   ],
  },
  examples:{
   heading:'Essential for talking about meals, movies, weather, and trips.',
   lead:'Bonus expression: **よかったです** doesn’t just mean “it was good”—said on its own, it is the everyday way to say **“I’m so glad! / What a relief!”**.',
   sentence:{
    label:'Sentence · Reviewing a movie',
    ja:'昨日[きのう]見[み]た映画[えいが]はとても面白[おもしろ]==かったです==。',
    translation:'The movie I watched yesterday was really interesting.',
    note:'Notice です stays plain です—never でした!',
   },
   dialogue:{
    label:'Dialogue · After a meal',
    turns:[
     {speaker:'A',ja:'お寿司[すし]はどうでしたか。',translation:'How was the sushi?'},
     {speaker:'B',ja:'本当[ほんとう]においし==かったです==！また行[い]きたいです。',translation:'It was genuinely delicious! I want to go again.'},
    ],
    note:'Once a meal is finished, compliments shift naturally from おいしいです to おいしかったです.',
   },
   reading:{
    label:'Short reading · Last Sunday’s hike',
    ja:'先週[せんしゅう]の日曜日[にちようび]、友達[ともだち]と山[やま]へ登[のぼ]りました。朝[あさ]は少[すこ]し寒[さむ]==かったです==が、天気[てんき]が==よかったです==。景色[けしき]がとても美[うつく]し==かったです==。',
    translation:'Last Sunday I climbed a mountain with friends. It was a little chilly in the morning, but the weather was great. The view was gorgeous.',
    note:'Three past い-adjectives (寒[さむ]かった, よかった, 美[うつく]しかった) bring the story to life.',
   },
   comparison:{
    heading:'Past い-adjectives vs Past な-adjectives',
    leftLabel:'い-adjectives',
    rightLabel:'な-adjectives',
    rows:[
     {aspect:'Rule',left:'Drop い → **かったです**',right:'Stem + **でした**'},
     {aspect:'Example',left:'楽[たの]し==かったです==。',right:'静[しず]か==でした==。',ja:true},
     {aspect:'Watch out',left:'いい → **よかったです**',right:'きれい → **きれいでした**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never say 〜いでした',
     wrong:'昨日[きのう]のテストは難[むずか]しいでした。',
     right:'昨日[きのう]のテストは難[むずか]し==かったです==。',
     reason:'い-adjectives never take でした—always replace the final い with **かったです**.',
    },
    {
     kind:'error',
     badge:'いい must become よかったです',
     wrong:'昨日[きのう]は天気[てんき]がいかったです。',
     right:'昨日[きのう]は天気[てんき]が==よかったです==。',
     reason:'いい never conjugates as いかった—always use **よかったです**.',
    },
   ],
  },
  writing:{
   heading:'Try sharing a past experience with ～かったです.',
   prompt:'Write 2 sentences using past い-adjectives about your weekend, a meal, or weather (try using よかったです or 楽[たの]しかったです).',
   aids:[
    {ja:'楽[たの]しかったです',meaning:'was fun'},
    {ja:'おいしかったです',meaning:'was delicious'},
    {ja:'よかったです',meaning:'was good'},
    {ja:'忙[いそが]しかったです',meaning:'was busy'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Replaces final い with かったです (never いでした).',
    'Converts いい accurately to よかったです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Regular',value:'〜い → 〜==かったです==',isJa:true},
    {key:'Exception',value:'いい → ==よかったです==',isJa:true},
    {key:'Polite ending',value:'Stays ==です== (never でした!)',isJa:true},
    {key:'Bonus phrase',value:'==よかったです== = “I’m glad!”',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never write **〜いでした** or **いかったです**—always use **〜かったです** and **よかったです**.',
   reminder:{ja:'昨日[きのう]の映画[えいが]はとても面白[おもしろ]==かったです==。',translation:'Yesterday’s movie was really interesting.'},
   relatedTitle:'All four い-adjective forms',
   related:[
    {ja:'〜いです / 〜くないです',meaning:'present affirmative & negative'},
    {ja:'〜くなかったです',meaning:'past negative'},
    {ja:'な形容詞[けいようし]でした',meaning:'past な-adjectives'},
   ],
  },
  practiceLead:'Drop the final い and attach かったです (with いい → よかったです), never adding でした.',
 },

 G066:{
  id:'G066',
  strandLabel:'Adjectives · Past Negative い-Adjectives',
  meaning:{
   heading:'Negate past impressions with い-adjectives using ～くなかったです.',
   lead:'Want to say **“Yesterday wasn’t hot”** or **“The exam wasn’t hard”**? Start from the negative (**〜くない**) and turn the final い of ない into かった → **〜くなかったです**.',
   beforeAfter:{
    beforeLabel:'Present negative (～くないです)',
    beforeText:'この問題[もんだい]は難[むずか]し==くない==です。',
    beforeIsJapanese:true,
    beforeSub:'This problem is not difficult.',
    afterLabel:'Past negative (ない → なかった)',
    afterJa:'昨日[きのう]のテストは難[むずか]し==くなかったです==。',
    afterSub:'Yesterday’s test was not difficult.',
   },
   breakdownTitle:'Two-step chain · い → くない → くなかった',
   tokens:[
    {ja:'難[むずか]し',role:'Adjective stem',literal:'difficult'},
    {ja:'==くなかった==',role:'Past negative',literal:'was not',focus:true},
    {ja:'です',role:'Polite ending',literal:'(polite)'},
   ],
  },
  formation:{
   heading:'Change the final い to くなかったです.',
   lead:'Easy memory trick: because **ない** itself ends in い, it follows the exact same past-tense rule (**ない → なかった**)! The more formal equivalent is **〜くありませんでした**.',
   chainTitle:'Building past negative い-adjectives',
   chainKind:'transform',
   steps:[
    {form:'寒[さむ]==い==',label:'Affirmative (cold)'},
    {form:'寒[さむ]==くない==',label:'Negative (not cold)'},
    {form:'寒[さむ]==くなかったです==',label:'Past negative (was not cold)',focus:true},
   ],
   tables:[
    {
     heading:'Past negative い-adjective chart',
     headers:['Present','Present negative','Polite past negative','Meaning'],
     rows:[
      {cells:['暑[あつ]い','暑[あつ]くないです','暑[あつ]==くなかったです==','was not hot'],jaCols:[0,1,2]},
      {cells:['高[たか]い','高[たか]くないです','高[たか]==くなかったです==','was not expensive'],jaCols:[0,1,2]},
      {cells:['忙[いそが]しい','忙[いそが]しくないです','忙[いそが]し==くなかったです==','was not busy'],jaCols:[0,1,2]},
      {cells:['いい','よくないです','==よくなかったです==','was not good'],jaCols:[0,1,2],badge:{text:'Exception',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]は寒[さむ]かったですか。',translation:'Was it cold yesterday?'},
    {speaker:'B',ja:'いいえ、あまり寒[さむ]==くなかったです==。',translation:'No, it wasn’t very cold.'},
   ],
  },
  examples:{
   heading:'Pairs smoothly with あまり when giving polite reviews.',
   lead:'Just like in present tense, adding **あまり** (“not very”) before **〜くなかったです** makes reviews of movies, food, or weather sound balanced and considerate.',
   sentence:{
    label:'Sentence · Reviewing a restaurant',
    ja:'あのレストランはあまり高[たか]==くなかったです==。',
    translation:'That restaurant over there wasn’t very expensive.',
    note:'Very natural when sharing impressions after a visit.',
   },
   dialogue:{
    label:'Dialogue · After an exam',
    turns:[
     {speaker:'A',ja:'漢字[かんじ]のテストは難[むずか]しかったですか。',translation:'Was the kanji test hard?'},
     {speaker:'B',ja:'いいえ、思[おも]ったより難[むずか]し==くなかったです==。',translation:'No, it wasn’t as hard as I thought.'},
    ],
    note:'Negatively reply to a 〜かったですか question with 〜くなかったです.',
   },
   reading:{
    label:'Short reading · A short getaway',
    ja:'昨日[きのう]は天気[てんき]があまり==よくなかったです==。でも、道[みち]は混[こ]んでいなくて、ホテルも高[たか]==くなかったです==から、楽[たの]しい旅行[りょこう]でした。',
    translation:'Yesterday the weather wasn’t very good. Still, the roads weren’t crowded and the hotel wasn’t expensive, so it was a fun trip.',
    note:'Notice both よくなかったです (from いい) and 高[たか]くなかったです close with plain です (never でした).',
   },
   comparison:{
    heading:'〜くなかったです vs 〜くありませんでした',
    leftLabel:'〜くなかったです',
    rightLabel:'〜くありませんでした',
    rows:[
     {aspect:'Register',left:'**Natural polite** (default in conversation)',right:'**More formal** (writing, news, speeches)'},
     {aspect:'Meaning',left:'Identical',right:'Identical'},
     {aspect:'Example',left:'高[たか]==くなかったです==。',right:'高[たか]==くありませんでした==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never say 〜くないでした',
     wrong:'昨日[きのう]は暑[あつ]くないでした。',
     right:'昨日[きのう]は暑[あつ]==くなかったです==。',
     reason:'ない conjugates like an い-adjective, so its past form must be **なかったです**, never ないでした.',
    },
    {
     kind:'error',
     badge:'Never say 〜かったくないです',
     wrong:'テストは難[むずか]しかったくないです。',
     right:'テストは難[むずか]し==くなかったです==。',
     reason:'Always make it negative first (くない), then past (くなかったです)—never in reverse!',
    },
   ],
  },
  writing:{
   heading:'Try reviewing a past experience with ～くなかったです.',
   prompt:'Write 2 sentences using 〜くなかったです about weather, a test, a movie, or a place you visited (try including あまり or よくなかったです).',
   aids:[
    {ja:'あまり',meaning:'not very'},
    {ja:'よくなかったです',meaning:'was not good'},
    {ja:'高[たか]くなかったです',meaning:'was not expensive'},
    {ja:'難[むずか]しくなかったです',meaning:'was not difficult'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses 〜くなかったです accurately (never くないでした or かったくない).',
    'Conjugates いい as よくなかったです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Regular',value:'〜い → 〜==くなかったです==',isJa:true},
    {key:'Exception',value:'いい → ==よくなかったです==',isJa:true},
    {key:'Formal',value:'〜==くありませんでした==',isJa:true},
    {key:'Step chain',value:'い → くない → ==くなかった==です',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never write **〜くないでした** or **いくなかった**—shift **ない → なかった** and end with **です** (**よくなかったです**).',
   reminder:{ja:'昨日[きのう]のテストはあまり難[むずか]し==くなかったです==。',translation:'Yesterday’s test was not very difficult.'},
   relatedTitle:'All four い-adjective forms',
   related:[
    {ja:'〜いです / 〜くないです',meaning:'present affirmative & negative'},
    {ja:'〜かったです',meaning:'past affirmative'},
    {ja:'な形容詞[けいようし]じゃありませんでした',meaning:'past negative な-adj'},
   ],
  },
  practiceLead:'Follow い → くない → くなかったです (and いい → よくなかったです), avoiding ないでした.',
 },

 G067:{
  id:'G067',
  strandLabel:'Adjectives · Past な-Adjectives',
  meaning:{
   heading:'Describe past states with な-adjectives using でした.',
   lead:'Good news to close out Unit 10: な-adjectives conjugate in the past **the exact same way nouns do**! Affirmative is **Stem + でした**, and negative is **Stem + じゃありませんでした**.',
   beforeAfter:{
    beforeLabel:'Present (Stem + です)',
    beforeText:'この公園[こうえん]は静[しず]かです。',
    beforeIsJapanese:true,
    beforeSub:'This park is quiet.',
    afterLabel:'Past (です → でした)',
    afterJa:'昨日[きのう]、公園[こうえん]は静[しず]か==でした==。',
    afterSub:'Yesterday the park was quiet.',
   },
   breakdownTitle:'Sentence breakdown · no な, simply swap です → でした',
   tokens:[
    {ja:'昨日[きのう]、',role:'Past time',literal:'yesterday'},
    {ja:'公園[こうえん]は',role:'Topic',literal:'the park'},
    {ja:'静[しず]か==でした==',role:'Past な-adjective',literal:'was quiet',focus:true},
   ],
  },
  formation:{
   heading:'Change です to でした, just like nouns.',
   lead:'Remember the い-ending な-adjectives like **きれい** and **有名[ゆうめい]**: their past forms are **きれいでした** and **有名[ゆうめい]でした** (never きれかったです!).',
   chainTitle:'Polite な-adjective tense shifts',
   chainKind:'transform',
   steps:[
    {form:'Stem + です',label:'静[しず]かです (present)'},
    {form:'Stem + ==でした==',label:'静[しず]かでした (past +)',focus:true},
    {form:'Stem + ==じゃありませんでした==',label:'静[しず]かじゃありませんでした (past −)'},
   ],
   tables:[
    {
     heading:'Past affirmative & negative な-adjectives',
     headers:['Present','Past affirmative','Past negative'],
     rows:[
      {cells:['静[しず]かです','静[しず]か==でした==','静[しず]か==じゃありませんでした=='],jaCols:[0,1,2]},
      {cells:['にぎやかです','にぎやか==でした==','にぎやか==じゃありませんでした=='],jaCols:[0,1,2]},
      {cells:['暇[ひま]です','暇[ひま]==でした==','暇[ひま]==じゃありませんでした=='],jaCols:[0,1,2]},
      {cells:['きれいです','きれい==でした==','きれい==じゃありませんでした=='],jaCols:[0,1,2],badge:{text:'Not かった!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お祭[まつ]りはどうでしたか。',translation:'How was the festival?'},
    {speaker:'B',ja:'とてもにぎやか==でした==！花火[はなび]もきれい==でした==。',translation:'It was super lively! The fireworks were gorgeous too.'},
   ],
  },
  examples:{
   heading:'Essential for recapping sightseeing trips and events.',
   lead:'When recounting a trip, you will naturally mix past い-adjectives (**楽[たの]しかったです**) right alongside past な-adjectives (**きれいでした**, **親切[しんせつ]でした**).',
   sentence:{
    label:'Sentence · Hotel review',
    ja:'ホテルの人[ひと]はとても親切[しんせつ]==でした==。',
    translation:'The hotel staff were very kind.',
    note:'親切[しんせつ] is a な-adjective, so its past form is 親切[しんせつ]でした.',
   },
   dialogue:{
    label:'Dialogue · Checking how yesterday went',
    turns:[
     {speaker:'A',ja:'昨日[きのう]は暇[ひま]==でした==か。',translation:'Were you free yesterday?'},
     {speaker:'B',ja:'いいえ、暇[ひま]==じゃありませんでした==。とても忙[いそが]しかったです。',translation:'No, I wasn’t free. I was very busy.'},
    ],
    note:'See both adjective types side by side in B’s reply: 暇[ひま]じゃありませんでした (な-adj) + 忙[いそが]しかったです (い-adj).',
   },
   reading:{
    label:'Short reading · Trip to Kyoto',
    ja:'先月[せんげつ]、京都[きょうと]へ行[い]きました。お寺[てら]はとても静[しず]か==でした==。町[まち]の景色[けしき]も本当[ほんとう]にきれい==でした==。でも、ホテルはあまり便利[べんり]==じゃありませんでした==。',
    translation:'Last month I went to Kyoto. The temples were very quiet. The city views were truly beautiful too. However, the hotel wasn’t very convenient.',
    note:'All three な-adjectives (静[しず]か, きれい, 便利[べんり]) follow the exact でした / じゃありませんでした pattern.',
   },
   comparison:{
    heading:'Past tense recap: な-adjectives vs い-adjectives',
    leftLabel:'な-adjectives (same as nouns)',
    rightLabel:'い-adjectives',
    rows:[
     {aspect:'Past affirmative',left:'Stem + **でした** (きれい==でした==)',right:'Drop い + **かったです** (高[たか]==かったです==)',ja:true},
     {aspect:'Past negative',left:'Stem + **じゃありませんでした**',right:'Drop い + **くなかったです**',ja:true},
     {aspect:'Watch out',left:'Never use かったです on きれい/有名[ゆうめい]',right:'Never use でした on 高[たか]い/暑[あつ]い'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Past of きれい is きれいでした',
     wrong:'桜[さくら]はとてもきれかったです。',
     right:'桜[さくら]はとてもきれい==でした==。',
     reason:'きれい is a な-adjective—never use かったです on it. Always say **きれいでした**.',
    },
    {
     kind:'error',
     badge:'Do not insert な before でした',
     wrong:'静[しず]かなでした。',
     right:'静[しず]か==でした==。',
     reason:'な appears only before a noun, never before です or でした.',
    },
   ],
  },
  writing:{
   heading:'Try recapping a place you visited with past な-adjectives.',
   prompt:'Write 2 sentences using past な-adjectives (one affirmative with でした and one negative with じゃありませんでした).',
   aids:[
    {ja:'きれいでした',meaning:'was pretty / clean'},
    {ja:'静[しず]かでした',meaning:'was quiet'},
    {ja:'にぎやかでした',meaning:'was lively'},
    {ja:'〜じゃありませんでした',meaning:'was not …'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses Stem + でした / じゃありませんでした with no な inserted.',
    'Does not apply かったです to な-adjectives like きれい or 有名[ゆうめい].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Past +',value:'Stem + ==でした== (no な)',isJa:true},
    {key:'Past −',value:'Stem + ==じゃありませんでした==',isJa:true},
    {key:'Formal −',value:'Stem + ==ではありませんでした==',isJa:true},
    {key:'Ends in い',value:'きれい==でした== · 有名[ゆうめい]==でした==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never insert **な** before でした, and never conjugate **きれい / 有名[ゆうめい]** with かったです!',
   reminder:{ja:'昨日[きのう]の花火[はなび]はとてもきれい==でした==。',translation:'Yesterday’s fireworks were really pretty.'},
   relatedTitle:'Unit 10 past tense recap',
   related:[
    {ja:'V ました / V ませんでした',meaning:'past verbs'},
    {ja:'N でした / N じゃありませんでした',meaning:'past nouns'},
    {ja:'い形容詞[けいようし]かったです',meaning:'past い-adjectives'},
   ],
  },
  practiceLead:'Use でした / じゃありませんでした for な-adjectives (including きれい and 有名[ゆうめい]), with no な and no かったです.',
 },
};
