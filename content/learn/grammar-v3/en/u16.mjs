export default {
 G103:{
  id:'G103',
  strandLabel:'Desire · Want to Do (たい)',
  meaning:{
   heading:'Express “I want to do …” with V たいです.',
   lead:'Want to say **“I want to go to Japan”** or **“I want to eat ramen”**? Drop **ます** from any verb and attach **たいです**! Once formed, **V たい** conjugates just like an **い-adjective** (past: たかったです).',
   beforeAfter:{
    beforeLabel:'Ordinary action (～ます)',
    beforeText:'日本[にほん]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'I go to Japan.',
    afterLabel:'Expressing desire (ます → たいです)',
    afterJa:'日本[にほん]へ==行[い]きたいです==。',
    afterSub:'I want to go to Japan.',
   },
   breakdownTitle:'Sentence breakdown · V ます-stem + たいです (object takes を or が)',
   tokens:[
    {ja:'冷[つめ]たい水[みず]を / が',role:'Desired object',literal:'cold water'},
    {ja:'飲[の]み',role:'V ます-stem',literal:'drink'},
    {ja:'==たいです==',role:'“Want to”',literal:'want to …',focus:true},
   ],
  },
  formation:{
   heading:'Drop ます → add たいです; the object can take either を or が!',
   lead:'Natural nuance: switching the object particle from **を** to **が** puts a spotlight on what you’re craving (**コーヒーが飲[の]みたいです** = “I’d love some coffee”). For someone else’s desire, don’t use bare たいです—report it with **と言[い]っています** (“says they want to…”).',
   chainTitle:'V ます → V たいです',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'食[た]べます / 飲[の]みます'},
    {form:'Drop ます',label:'食[た]べ / 飲[の]み'},
    {form:'V ==たいです==',label:'食[た]べたいです / 飲[の]みたいです',focus:true},
   ],
   tables:[
    {
     heading:'Affirmative, past, and question forms of V たいです',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {cells:['Present affirmative','すしを==食[た]べたいです==。','I want to eat sushi.'],jaCols:[1]},
      {cells:['Object focus が','冷[つめ]たいビール==が飲[の]みたいです==。','I really want a cold beer.'],jaCols:[1],badge:{text:'を / が',tone:'mint'}},
      {cells:['Past (たかった)','ずっとこの映画[えいが]を==見[み]たかったです==。','I had wanted to see this movie for ages.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
      {cells:['Asking desire','休[やす]みの日[ひ]、何[なに]を==したいですか==。','What do you want to do on your day off?'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'おなかがすきましたね。何[なに]が==食[た]べたいですか==。',translation:'Getting hungry, huh? What do you feel like eating?'},
    {speaker:'B',ja:'温[あたた]かいラーメンが==食[た]べたいです==。',translation:'I want to eat hot ramen.'},
   ],
  },
  examples:{
   heading:'Warm, everyday Japanese for travel plans, cravings, and future dreams.',
   lead:'Polite etiquette tip: avoid asking a guest or boss directly “Do you want to drink coffee?” with **コーヒーを飲[の]みたいですか** (a bit blunt)—offer with **コーヒーはいかがですか** (“Would you care for some coffee?”) instead.',
   sentence:{
    label:'Sentence · Future goal',
    ja:'将来[しょうらい]、日本[にほん]で==働[はたら]きたいです==。',
    translation:'In the future, I want to work in Japan.',
    note:'働[はたら]きます → 働[はたら]き + たいです.',
   },
   dialogue:{
    label:'Dialogue · Planning a trip with a friend',
    turns:[
     {speaker:'A',ja:'夏休[なつやす]みにどこへ==行[い]きたいですか==。',translation:'Where do you want to go over summer break?'},
     {speaker:'B',ja:'北海道[ほっかいどう]へ==行[い]きたいです==。おいしい海鮮[かいせん]を==食[た]べたいです==！',translation:'I want to go to Hokkaido! I want to eat delicious seafood!'},
    ],
    note:'Among friends, asking with 〜たいですか feels open, friendly, and natural.',
   },
   reading:{
    label:'Short reading · Weekend wishlist',
    ja:'今週[こんしゅう]はとても忙[いそが]しかったです。土曜日[どようび]はゆっくり==寝[ね]たいです==。午後[ごご]はカフェで本[ほん]を==読[よ]みたいです==。それから、新[あたら]しい靴[くつ]も==買[か]いたいです==。',
    translation:'This week was super busy. On Saturday I want to sleep in. In the afternoon I want to read a book at a café. After that, I want to buy new shoes too.',
    note:'寝[ね]ます → 寝[ね]たいです, 読[よ]みます → 読[よ]みたいです, 買[か]います → 買[か]いたいです.',
   },
   comparison:{
    heading:'V たいです (want to do) vs N がほしいです (want an item)',
    leftLabel:'V たいです',
    rightLabel:'N がほしいです',
    rows:[
     {aspect:'Target',left:'**Doing an action** (eat, go, buy)',right:'**Having a thing** (bag, time, friends)'},
     {aspect:'Structure',left:'V ます-stem + **たいです**',right:'Noun + **がほしいです**'},
     {aspect:'Example',left:'カメラを==買[か]いたいです==。',right:'カメラ==がほしいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never attach たい to dictionary form',
     wrong:'日本[にほん]へ行[い]くたいです。',
     right:'日本[にほん]へ==行[い]きたいです==。',
     reason:'たい always attaches to the **V ます-stem** (行[い]きます → 行[い]きたいです), never dictionary form 行[い]く.',
    },
    {
     kind:'boundary',
     badge:'Do not use bare たいです for third parties',
     wrong:'兄[あに]は京都[きょうと]へ行[い]きたいです。',
     right:'兄[あに]は==行[い]きたいと言[い]っています==。',
     reason:'たいです reports the speaker’s own feeling. For someone else’s wish, quote it with **と言[い]っています** (“says they want to…”).',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you want to do this year.',
   prompt:'Write 2 sentences using V たいです about places you want to visit or foods you want to try.',
   aids:[
    {ja:'行[い]きたいです',meaning:'want to go'},
    {ja:'食[た]べたいです',meaning:'want to eat'},
    {ja:'見[み]たいです',meaning:'want to see/watch'},
    {ja:'買[か]いたいです',meaning:'want to buy'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Attaches たいです cleanly to the V ます-stem (never dictionary form).',
    'Expresses personal desire or quotes a third party with と言[い]っています.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (V ます-stem) + ==たいです==',isJa:true},
    {key:'Object particle',value:'N ==を== / N ==が== + V たいです',isJa:true},
    {key:'Past desire',value:'V ==たかったです== (“wanted to …”)',isJa:true},
    {key:'Negative',value:'V ==たくないです== (“don’t want to …”)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Attach **たい** strictly to the **V ます-stem**, and avoid bare **たいです** for third-person wishes (add **と言[い]っています**).',
   reminder:{ja:'いつか日本[にほん]へ==行[い]きたいです==。',translation:'Someday I want to go to Japan.'},
   relatedTitle:'Related desire patterns',
   related:[
    {ja:'V たくないです',meaning:'don’t want to do V'},
    {ja:'N がほしいです',meaning:'want item N'},
    {ja:'N にします',meaning:'choose / decide on N'},
   ],
  },
  practiceLead:'Build V ます-stem + たいです cleanly and check object particles (を/が) as well as speaker perspective.',
 },

 G104:{
  id:'G104',
  strandLabel:'Desire · Don’t Want to Do (たくない)',
  meaning:{
   heading:'Say “I don’t want to do …” with V たくないです.',
   lead:'Because **V たい** conjugates just like an **い-adjective**, making it negative is effortless: swap the final **い** of たい to **くないです** → **V たくないです** (“don’t want to …” / “don’t feel like …”)!',
   beforeAfter:{
    beforeLabel:'Want to do (V たいです)',
    beforeText:'今日[きょう]は出[で]かけたいです。',
    beforeIsJapanese:true,
    beforeSub:'I want to go out today.',
    afterLabel:'Don’t want to do (い → くないです)',
    afterJa:'今日[きょう]はあまり==出[で]かけたくないです==。',
    afterSub:'I don’t really feel like going out today.',
   },
   breakdownTitle:'Form breakdown · たい shifts just like an い-adjective (い → くない)',
   tokens:[
    {ja:'雨[あめ]の日[ひ]は',role:'Condition',literal:'on rainy days'},
    {ja:'外[そと]へ出[で]',role:'V ます-stem',literal:'go outside'},
    {ja:'==たくないです==',role:'Negative desire',literal:'don’t want to',focus:true},
   ],
  },
  formation:{
   heading:'Change たい to たくないです.',
   lead:'It follows the exact い-adjective rules from Unit 6: **たい** (want) → **たくない** (don’t want) → **たかった** (wanted) → **たくなかった** (didn’t want). Add **あまり** (“not very much”) to soften any refusal!',
   chainTitle:'V たい → V たくないです',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'食[た]べます / 行[い]きます'},
    {form:'V たい',label:'食[た]べたい / 行[い]きたい'},
    {form:'V ==たくないです==',label:'食[た]べたくないです / 行[い]きたくないです',focus:true},
   ],
   tables:[
    {
     heading:'Complete four-way conjugation of V たい',
     headers:['Form','Example (行[い]く)','Meaning'],
     rows:[
      {cells:['Present affirmative','行[い]==きたいです==','want to go'],jaCols:[1]},
      {cells:['Present negative','行[い]==きたくないです==','don’t want to go'],jaCols:[1],badge:{text:'Focus',tone:'mint'}},
      {cells:['Past affirmative','行[い]==きたかったです==','wanted to go'],jaCols:[1]},
      {cells:['Past negative','行[い]==きたくなかったです==','didn’t want to go'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'おなか、大丈夫[だいじょうぶ]ですか。何[なに]か食[た]べますか。',translation:'Is your stomach okay? Want to eat something?'},
    {speaker:'B',ja:'ううん、今[いま]は何[なに]も==食[た]べたくないです==。',translation:'No, I don’t feel like eating anything right now.'},
   ],
  },
  examples:{
   heading:'Honest and clear—soften it with あまり when declining politely.',
   lead:'Just like V たい, avoid turning down someone’s hospitality bluntly with **食[た]べたくないです** (“I don’t want to eat that!”)—prefer **今[いま]はおなかがいっぱいです** (“I’m full right now”) or soften with **あまり…**.',
   sentence:{
    label:'Sentence · Staying cozy indoors',
    ja:'とても寒[さむ]いですから、今日[きょう]はどこへも==行[い]きたくないです==。',
    translation:'Since it’s freezing, I don’t want to go anywhere today.',
    note:'どこへも + negative (行[い]きたくないです) = “don’t want to go anywhere”.',
   },
   dialogue:{
    label:'Dialogue · Too tired to cook',
    turns:[
     {speaker:'A',ja:'今晩[こんばん]、料理[りょうり]を作[つく]りますか。',translation:'Are you cooking dinner tonight?'},
     {speaker:'B',ja:'疲[つか]れましたから、今日[きょう]は==作[つく]りたくないです==。外[そと]で食[た]べましょう。',translation:'I’m tired, so I don’t feel like cooking today. Let’s eat out.'},
    ],
    note:'Pairing a short reason (疲[つか]れましたから) with V たくないです sounds totally natural.',
   },
   reading:{
    label:'Short reading · Childhood picky eating',
    ja:'子[こ]どものとき、私[わたし]は野菜[やさい]が大嫌[だいきら]いでした。毎日[まいにち]、ピーマンを==食[た]べたくなかったです==。でも、今[いま]は好[す]きになりました。',
    translation:'As a kid I hated vegetables. Every day I didn’t want to eat green peppers. Now, though, I’ve grown to like them.',
    note:'Notice the past negative: 食[た]べたくない → 食[た]べたくなかったです.',
   },
   comparison:{
    heading:'V たくないです (“don’t want to”) vs V ません (“don’t / won’t”)',
    leftLabel:'V たくないです',
    rightLabel:'V ません',
    rows:[
     {aspect:'Focus',left:'**Personal feeling** (“don’t want to”)',right:'**Fact or decision** (“won’t / don’t do”)'},
     {aspect:'Example',left:'薬[くすり]を==飲[の]みたくないです==。',right:'薬[くすり]を==飲[の]みません==。',ja:true},
     {aspect:'Meaning',left:'I don’t want to take medicine (even if I must)',right:'I am not taking the medicine'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use じゃありません with たい',
     wrong:'そこへ行[い]きたいじゃありません。',
     right:'そこへ==行[い]きたくないです==。',
     reason:'Because たい conjugates as an **い-adjective**, its negative is always **たくないです** (or たくありません), never たいじゃありません.',
    },
    {
     kind:'error',
     badge:'Do not put ない before たい',
     wrong:'早[はや]く起[お]きないたいです。',
     right:'早[はや]く==起[お]きたくないです==。',
     reason:'Negate **たい → たくない**, never the verb itself before たい!',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you don’t feel like doing today.',
   prompt:'Write 2 sentences using V たくないです (or past V たくなかったです) with a short reason.',
   aids:[
    {ja:'行[い]きたくないです',meaning:'don’t want to go'},
    {ja:'食[た]べたくないです',meaning:'don’t want to eat'},
    {ja:'作[つく]りたくないです',meaning:'don’t feel like cooking'},
    {ja:'あまり〜たくないです',meaning:'don’t really want to …'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Conjugates V たい cleanly into V たくないです (never たいじゃありません).',
    'Attaches たくない to the V ます-stem.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Negative',value:'V (V ます-stem) + ==たくないです==',isJa:true},
    {key:'Past negative',value:'V (V ます-stem) + ==たくなかったです==',isJa:true},
    {key:'Softener',value:'あまり V ==たくないです==',isJa:true},
    {key:'Formal polite',value:'V ==たくありません==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Treat **たい** strictly as an **い-adjective**: negative is **たくないです**, never たいじゃありません or ないたいです.',
   reminder:{ja:'今日[きょう]は疲[つか]れましたから、何[なに]も==したくないです==。',translation:'I’m tired today, so I don’t want to do anything.'},
   relatedTitle:'Desire family',
   related:[
    {ja:'V たいです',meaning:'want to do V'},
    {ja:'N がほしいです',meaning:'want item N'},
    {ja:'V ません',meaning:'do not / will not do V'},
   ],
  },
  practiceLead:'Shift V ます-stem + たい into たくないです (and たくなかったです for past) just like any い-adjective.',
 },

 G105:{
  id:'G105',
  strandLabel:'Desire · Wanting Things',
  meaning:{
   heading:'Say you want an item, time, or something tangible with N がほしいです.',
   lead:'While **V たい** expresses wanting to **do an action**, wanting a **thing or noun** (“I want a new laptop”, “I want more time”, “I want friends”) uses its own special い-adjective: **N がほしいです**!',
   beforeAfter:{
    beforeLabel:'Wanting to do an action (V たい)',
    beforeText:'新[あたら]しいパソコンを買[か]いたいです。',
    beforeIsJapanese:true,
    beforeSub:'I want to buy a new laptop.',
    afterLabel:'Wanting the thing itself (N がほしいです)',
    afterJa:'新[あたら]しいパソコン==がほしいです==。',
    afterSub:'I want a new laptop.',
   },
   breakdownTitle:'Sentence breakdown · desired noun marked by が + ほしいです',
   tokens:[
    {ja:'新[あたら]しい車[くるま]',role:'Desired thing',literal:'a new car'},
    {ja:'==が==',role:'Object particle',literal:'(marker)',focus:true},
    {ja:'==ほしいです==',role:'い-adj “want”',literal:'want (to have)',focus:true},
   ],
  },
  formation:{
   heading:'Pair the noun with がほしいです.',
   lead:'Watch the particle closely: the desired noun **always takes が**, never を (**時間[じかん]がほしいです**, never 時間[じかん]をほしいです)! And just like たい, negative is **ほしくないです**, past is **ほしかったです**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Thing / Noun (N)',label:'カメラ / 時間[じかん] / 友達[ともだち]'},
    {form:'==が==',label:'Always takes が',focus:true},
    {form:'==ほしいです==',label:'Want (い-adjective)',focus:true},
   ],
   workedParts:['もっと自由[じゆう]な時間[じかん]','==が==','==ほしいです==。'],
   workedTranslation:'I want more free time.',
   tables:[
    {
     heading:'Core forms of N がほしいです',
     headers:['Form','Example sentence','Meaning'],
     rows:[
      {cells:['Affirmative','かわいい猫[ねこ]==がほしいです==。','I want a cute cat.'],jaCols:[1]},
      {cells:['Abstract / time','今[いま]、一番[いちばん]休[やす]み==がほしいです==。','Right now what I want most is a day off.'],jaCols:[1],badge:{text:'Abstract',tone:'mint'}},
      {cells:['Negative','今[いま]は何[なに]も==ほしくないです==。','I don’t want anything right now.'],jaCols:[1]},
      {cells:['Past','ずっとこの時計[とけい]==がほしかったです==。','I’ve wanted this watch for a long time.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'誕生日[たんじょうび]に何[なに]==がほしいですか==。',translation:'What do you want for your birthday?'},
    {speaker:'B',ja:'新[あたら]しいイヤホン==がほしいです==。',translation:'I want new earbuds.'},
   ],
  },
  examples:{
   heading:'Natural for wishlists, birthday gifts, and everyday needs.',
   lead:'Just like V たい, **ほしいです** expresses the speaker’s own wishes (or asks a close friend). For a third party’s wish, quote it with **ほしいと言[い]っています**.',
   sentence:{
    label:'Sentence · Seasonal wishlist',
    ja:'冬[ふゆ]の前[まえ]に、温[あたた]かいコート==がほしいです==。',
    translation:'Before winter arrives, I want a warm coat.',
    note:'Any adjective modifier (温[あたた]かいコート) slots cleanly before がほしいです.',
   },
   dialogue:{
    label:'Dialogue · Birthday gift chat',
    turns:[
     {speaker:'A',ja:'もうすぐ誕生日[たんじょうび]ですね。何[なに]==がほしいですか==。',translation:'Your birthday is coming up! What do you want?'},
     {speaker:'B',ja:'うーん、今[いま]は特[とく]に何[なに]も==ほしくないです==。一緒[いっしょ]にケーキを食[た]べましょう！',translation:'Hmm, I don’t really want any stuff right now. Let’s eat cake together!'},
    ],
    note:'何[なに]も + ほしくないです = “don’t want anything”.',
   },
   reading:{
    label:'Short reading · New Year wishes',
    ja:'今年[ことし]、私[わたし]は日本語[にほんご]の友達[ともだち]==がほしいです==。それから、もっと勉強[べんきょう]する時間[じかん]==がほしいです==。高[たか]いものは==ほしくないです==。',
    translation:'This year I want Japanese-speaking friends. I also want more time to study. I don’t want expensive things.',
    note:'Notice ほしいです works for objects, time, and even friends (友達[ともだち]がほしいです)!',
   },
   comparison:{
    heading:'N がほしいです vs N を買[か]いたいです',
    leftLabel:'N がほしいです',
    rightLabel:'N を買[か]いたいです',
    rows:[
     {aspect:'Particle',left:'**Always が** (N ==が==ほしいです)',right:'**を** (or が) + 買[か]いたいです'},
     {aspect:'Scope',left:'Things, time, friends, vacations, etc.',right:'Items you specifically plan to **buy**'},
     {aspect:'Example',left:'時間[じかん]==がほしいです==。',right:'車[くるま]==を買[か]いたいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'ほしい takes が, never を',
     wrong:'新[あたら]しい靴[くつ]をほしいです。',
     right:'新[あたら]しい靴[くつ]==がほしいです==。',
     reason:'ほしい is an い-adjective (not a transitive verb), so the thing you want is always marked with **が**, never を.',
    },
    {
     kind:'error',
     badge:'Do not use ほしい with verbs',
     wrong:'日本[にほん]へ行[い]くがほしいです。',
     right:'日本[にほん]へ==行[い]きたいです==。',
     reason:'ほしい only pairs with **nouns**. To want to perform an action, use **V たいです**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you currently want.',
   prompt:'Write 2 sentences using N がほしいです (or ほしくないです) about an item, time, or dream gift.',
   aids:[
    {ja:'〜がほしいです',meaning:'want (a thing)'},
    {ja:'時間[じかん]・休[やす]み',meaning:'time / day off'},
    {ja:'新[あたら]しいかばん',meaning:'a new bag'},
    {ja:'ほしくないです',meaning:'don’t want'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses が (never を) directly before ほしいです.',
    'Pairs ほしい strictly with nouns (not verbs).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Affirmative',value:'N + ==がほしいです==',isJa:true},
    {key:'Negative',value:'N + ==がほしくないです==',isJa:true},
    {key:'Past',value:'N + ==がほしかったです==',isJa:true},
    {key:'Question',value:'何[なに]==がほしいですか==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always mark the desired noun with **が** (never を), and use **ほしい** only for **nouns** (actions take **V たいです**).',
   reminder:{ja:'新[あたら]しいカメラ==がほしいです==。',translation:'I want a new camera.'},
   relatedTitle:'Desire partners',
   related:[
    {ja:'V たいです',meaning:'want to do an action'},
    {ja:'V たくないです',meaning:'don’t want to do'},
    {ja:'N にします',meaning:'choose / order N'},
   ],
  },
  practiceLead:'Always pair N がほしいです with が and reserve it for nouns (using V たいです for actions).',
 },

 G106:{
  id:'G106',
  strandLabel:'Decisions · Making a Choice (にする)',
  meaning:{
   heading:'Lock in a choice or order off a menu with N にします.',
   lead:'When the server arrives or you settle on one option out of several—**“I’ll have the coffee!”**, **“Let’s make the meeting Friday”**—use this crisp, idiomatic Japanese expression: **N にします**!',
   beforeAfter:{
    beforeLabel:'Just expressing a wish (たい)',
    beforeText:'コーヒーを飲[の]みたいです。',
    beforeIsJapanese:true,
    beforeSub:'I want to drink coffee. (Still unspoken)',
    afterLabel:'Making the decision / ordering (N にします)',
    afterJa:'私[わたし]はコーヒー==にします==。',
    afterSub:'I’ll have coffee / I’ll go with coffee.',
   },
   breakdownTitle:'Sentence breakdown · chosen option + にします',
   tokens:[
    {ja:'私[わたし]は',role:'Decision maker',literal:'for me'},
    {ja:'カレー',role:'Chosen option',literal:'curry'},
    {ja:'==にします==',role:'“I’ll go with”',literal:'decide on / order',focus:true},
   ],
  },
  formation:{
   heading:'Add にします after the chosen noun.',
   lead:'Match **します** to the moment: deciding right now takes **にします**; reporting a settled decision takes **にしました**; proposing a choice together takes **にしましょう**!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Chosen option (N)',label:'コーヒー / 青[あお]いの / 来週[らいしゅう]'},
    {form:'==にします / にしました==',label:'Decide on / go with',focus:true},
   ],
   workedParts:['じゃあ、私[わたし]は紅茶[こうちゃ]','==にします==。'],
   workedTranslation:'In that case, I’ll go with black tea.',
   tables:[
    {
     heading:'Three classic moments for N にする',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Ordering food','私[わたし]は天[てん]ぷら定食[ていしょく]==にします==。','I’ll have the tempura set meal.'],jaCols:[1],badge:{text:'Restaurant',tone:'mint'}},
      {cells:['Picking an item','赤[あか]いのと白[しろ]いの、白[しろ]いの==にしました==。','Between red and white, I went with the white one.'],jaCols:[1]},
      {cells:['Setting a date','会議[かいぎ]は金曜日[きんようび]==にしましょう==。','Let’s set the meeting for Friday.'],jaCols:[1],badge:{text:'Schedule',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お飲[の]み物[もの]は何[なに]==にしますか==。',translation:'What will you have to drink?'},
    {speaker:'B',ja:'アイスコーヒー==にします==。',translation:'I’ll have an iced coffee.'},
   ],
  },
  examples:{
   heading:'Sounds effortlessly native in cafés, shops, and scheduling chats.',
   lead:'In Japanese restaurants, rather than saying literally “I will eat curry”, native speakers almost always say **私[わたし]はカレーにします** (“I’ll have the curry”)!',
   sentence:{
    label:'Sentence · Picking a souvenir',
    ja:'家族[かぞく]へのお土産[みやげ]は、このお菓子[かし]==にします==。',
    translation:'For my family’s souvenir, I’ll go with these sweets.',
    note:'Clean and natural for settling on one choice among many.',
   },
   dialogue:{
    label:'Dialogue · Ordering at a café with a friend',
    turns:[
     {speaker:'A',ja:'うーん、抹茶[まっちゃ]ラテとカフェラテ、どっちにしようかな…。',translation:'Hmm, matcha latte or café latte—which should I get…'},
     {speaker:'B',ja:'私[わたし]は抹茶[まっちゃ]ラテ==にします==。',translation:'I’m going with the matcha latte.'},
    ],
    note:'Ask someone’s choice cleanly with 何[なに]にしますか (“What are you going with?”).',
   },
   reading:{
    label:'Short reading · Deciding a trip destination',
    ja:'来月[らいげつ]の旅行[りょこう]は、京都[きょうと]と大阪[おおさか]で迷[まよ]いました。でも、お寺[てら]を見[み]たいですから、京都[きょうと]==にしました==。ホテルも駅[えき]の近[ちか]く==にしました==。',
    translation:'For next month’s trip I was torn between Kyoto and Osaka. Since I want to see temples, I settled on Kyoto. I chose a hotel near the station too.',
    note:'When reporting a decision already made, use past tense にしました.',
   },
   comparison:{
    heading:'N にします (active choice) vs N になります (natural change)',
    leftLabel:'N にします',
    rightLabel:'N になります',
    rows:[
     {aspect:'Meaning',left:'**Deliberately choose / decide on** N',right:'**Become / turn into** N (result)'},
     {aspect:'Example',left:'コーヒー==にします==。',right:'来月[らいげつ]、二十歳[はたち]==になります==。',ja:true},
     {aspect:'Translation',left:'I’ll go with coffee.',right:'Next month I turn twenty.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use にします, not をします',
     wrong:'私[わたし]はラーメンをします。',
     right:'私[わたし]はラーメン==にします==。',
     reason:'Making a choice or placing a menu order always uses **に** (**N にします**), never を.',
    },
    {
     kind:'boundary',
     badge:'Do not mix up にします and なります',
     wrong:'会議[かいぎ]は明日[あした]になりますか。',
     right:'会議[かいぎ]は明日[あした]==にしますか==。',
     reason:'When you are actively deciding the schedule or choice yourselves, use **にします** (not なります).',
    },
   ],
  },
  writing:{
   heading:'Try stating two choices with N にします / にしました.',
   prompt:'Write 2 sentences using N にします or N にしました (such as ordering at a café or picking a date/destination).',
   aids:[
    {ja:'〜にします',meaning:'I’ll go with …'},
    {ja:'〜にしました',meaning:'I decided on …'},
    {ja:'〜にしましょう',meaning:'let’s go with …'},
    {ja:'コーヒー・カレー',meaning:'coffee / curry'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses に before します (never を).',
    'Matches tense to context (にします / にしました / にしましょう).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Order / choose',value:'N + ==にします==',isJa:true},
    {key:'Already decided',value:'N + ==にしました==',isJa:true},
    {key:'Propose choice',value:'N + ==にしましょう==',isJa:true},
    {key:'Ask choice',value:'何[なに]==にしますか==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **に** (**N にします**, never をします), and keep it distinct from **になります** (“become”).',
   reminder:{ja:'私[わたし]はアイスコーヒー==にします==。',translation:'I’ll have an iced coffee.'},
   relatedTitle:'Choice & change patterns',
   related:[
    {ja:'N になります',meaning:'become N'},
    {ja:'N をください',meaning:'please give me N'},
    {ja:'V たいです',meaning:'want to do V'},
   ],
  },
  practiceLead:'Use N にします / にしました / にしましょう whenever a speaker actively selects an option or menu item.',
 },

 G107:{
  id:'G107',
  strandLabel:'Cause & Effect · Giving Reasons (から)',
  meaning:{
   heading:'Explain a reason (“because …”) with Clause + から.',
   lead:'Once you add **から** (“because / so”), your Japanese instantly sounds clearer and more considerate! Put the **reason + から** first and the result second: **時間[じかん]がありませんから、タクシーで行[い]きます** (“Because I have no time, I’ll take a taxi”).',
   beforeAfter:{
    beforeLabel:'Two choppy sentences with no link',
    beforeText:'今日[きょう]は暑[あつ]いです。窓[まど]を開[あ]けます。',
    beforeIsJapanese:true,
    beforeSub:'It’s hot today. I open the window.',
    afterLabel:'Link cause → effect with から',
    afterJa:'今日[きょう]は暑[あつ]いです==から==、窓[まど]を開[あ]けます。',
    afterSub:'Because it’s hot today, I’m opening the window.',
   },
   breakdownTitle:'Word order · REASON first (+ から), RESULT second',
   tokens:[
    {ja:'雨[あめ]が降[ふ]っています',role:'Reason clause',literal:'it is raining'},
    {ja:'==から==、',role:'“Because” link',literal:'because / so',focus:true},
    {ja:'傘[かさ]を持[も]って行[い]きます',role:'Result clause',literal:'I’ll bring an umbrella'},
   ],
  },
  formation:{
   heading:'Place から right at the end of the reason clause—works with polite or plain forms!',
   lead:'Great N5 perk: **から** attaches directly after polite forms (**行[い]きますから**, **暑[あつ]いですから**, **雨[あめ]ですから**) as well as plain forms (**行[い]くから**, **暑[あつ]いから**, **雨[あめ]だから**). Always keep **Reason → から → Result** in that order!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Reason (Polite / Plain)',label:'疲[つか]れました / 暑[あつ]いです'},
    {form:'==から==、',label:'“Because”',focus:true},
    {form:'Result / Action',label:'早[はや]く寝[ね]ます'},
   ],
   workedParts:['明日[あした]、テストがあります','==から==、','今晩[こんばん]勉強[べんきょう]します。'],
   workedTranslation:'Because I have a test tomorrow, I’ll study tonight.',
   tables:[
    {
     heading:'Attaching から to every word type (polite & plain)',
     headers:['Word type','Polite + から','Plain + から'],
     rows:[
      {cells:['Verbs','時間[じかん]がありません==から==、…','時間[じかん]がない==から==、…'],jaCols:[1,2]},
      {cells:['い-adjectives','安[やす]いです==から==、買[か]います。','安[やす]い==から==、買[か]います。'],jaCols:[1,2]},
      {cells:['な-adj / Nouns','雨[あめ]です==から==、うちにいます。','雨[あめ]==だから==、うちにいます。'],jaCols:[1,2],badge:{text:'Needs だ!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どうして昨日[きのう]休[やす]みましたか。',translation:'Why were you absent yesterday?'},
    {speaker:'B',ja:'熱[ねつ]がありました==から==。',translation:'Because I had a fever.'},
   ],
  },
  examples:{
   heading:'Also works cleanly at the end of a standalone reply to “Why?”.',
   lead:'In real conversation you don’t need to repeat the result—just close your reason with **〜から。** or **〜からです** (for example, **電車[でんしゃ]が遅[おく]れましたから** = “Because the train was delayed”).',
   sentence:{
    label:'Sentence · Politely excusing yourself',
    ja:'今日[きょう]は用事[ようじ]があります==から==、先[さき]に帰[かえ]ります。',
    translation:'I have an errand today, so I’ll head home first.',
    note:'Adding a quick reason with から makes leaving early or declining sound far more polite.',
   },
   dialogue:{
    label:'Dialogue · Talking about a popular spot',
    turns:[
     {speaker:'A',ja:'あの店[みせ]はいつも混[こ]んでいますね。',translation:'That restaurant is always crowded, isn’t it?'},
     {speaker:'B',ja:'ええ、安[やす]くておいしいです==から==、とても人気[にんき]がありますよ。',translation:'Yes—because it’s cheap and delicious, it’s super popular!'},
    ],
    note:'You can link two adjectives (安[やす]くておいしいです) and cap both with one から.',
   },
   reading:{
    label:'Short reading · Sending an absence message',
    ja:'先生[せんせい]、すみません。今朝[けさ]から頭[あたま]が痛[いた]いです==から==、今日[きょう]の授業[じゅぎょう]を休[やす]みます。病院[びょういん]へ行[い]きます==から==、宿題[しゅくだい]は明日[あした]出[だ]します。',
    translation:'Teacher, I’m sorry. Because I’ve had a headache since this morning, I will miss today’s class. Because I’m going to the clinic, I’ll submit my homework tomorrow.',
    note:'Notice the consistent Japanese flow: reason (+ から) always precedes the action.',
   },
   comparison:{
    heading:'〜から (“because”) vs 〜から (“from”)',
    leftLabel:'Clause + から (“because”)',
    rightLabel:'Time / Place + から (“from”)',
    rows:[
     {aspect:'Preceded by',left:'**A full clause** (暑[あつ]いですから)',right:'**A time or place noun** (九時[くじ]から)'},
     {aspect:'Meaning',left:'Gives a **reason / cause**',right:'Marks a **starting point**'},
     {aspect:'Example',left:'雨[あめ]です==から==、行[い]きません。',right:'九時[くじ]==から==始[はじ]まります。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Putting から on the result instead of reason',
     wrong:'傘[かさ]を持[も]ちますから、雨[あめ]です。',
     right:'雨[あめ]です==から==、傘[かさ]を持[も]ちます。',
     reason:'**から** always attaches right after the **reason**, never after the result!',
    },
    {
     kind:'error',
     badge:'Plain nouns / な-adj require だ before から',
     wrong:'暇[ひま]から、行[い]きます。',
     right:'暇[ひま]==だから==、行[い]きます。',
     reason:'In plain style, nouns and な-adjectives require **だ** before から (**暇[ひま]だから**, **雨[あめ]だから**).',
    },
   ],
  },
  writing:{
   heading:'Try connecting two reasons and actions with から.',
   prompt:'Write 2 sentences following Reason + から、Result about your habits or plans today.',
   aids:[
    {ja:'〜ですから',meaning:'because … (polite)'},
    {ja:'〜ますから',meaning:'because … (polite verb)'},
    {ja:'時間[じかん]がありませんから',meaning:'because there’s no time'},
    {ja:'安[やす]いですから',meaning:'because it’s cheap'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Attaches から at the end of the REASON clause (before the result).',
    'Uses です or だ accurately after nouns and な-adjectives.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Order',value:'Reason + ==から==、Result',isJa:true},
    {key:'Polite',value:'V ます / い-adj です / N です + ==から==',isJa:true},
    {key:'Plain',value:'V る / い-adj / N ==だ== + ==から==',isJa:true},
    {key:'Answering “why?”',value:'Reason + ==から== (です)。',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always place **から** directly after the **reason** (never the result), and keep **だから** after plain nouns and な-adjectives.',
   reminder:{ja:'時間[じかん]がありません==から==、タクシーで行[い]きます。',translation:'Because I have no time, I’ll take a taxi.'},
   relatedTitle:'Cause & effect partners',
   related:[
    {ja:'どうして / なぜ',meaning:'asking “why?”'},
    {ja:'V てから',meaning:'after doing V (time order)'},
    {ja:'〜が',meaning:'but (contrast)'},
   ],
  },
  practiceLead:'Attach から directly to the end of the reason clause (reason first → result second) with accurate linking forms.',
 },

 G108:{
  id:'G108',
  strandLabel:'Cause & Effect · Asking Why',
  meaning:{
   heading:'Ask “Why?” naturally with どうして (everyday) or なぜ (formal).',
   lead:'Curious why a friend is studying Japanese or why someone arrived early? Put **どうして** at the start of your question—it is the friendliest, most versatile “why?” in spoken Japanese! For formal writing or speeches, switch to **なぜ**.',
   beforeAfter:{
    beforeLabel:'Simple yes/no question',
    beforeText:'日本語[にほんご]を勉強[べんきょう]していますか。',
    beforeIsJapanese:true,
    beforeSub:'Are you studying Japanese?',
    afterLabel:'Asking the reason (どうして)',
    afterJa:'==どうして==日本語[にほんご]を勉強[べんきょう]していますか。',
    afterSub:'Why are you studying Japanese?',
   },
   breakdownTitle:'Dialogue pair · ask with どうして, answer with 〜から',
   tokens:[
    {ja:'==どうして==',role:'“Why?” cue',literal:'why?',focus:true},
    {ja:'昨日[きのう]休[やす]みましたか',role:'Event asked about',literal:'were absent yesterday?'},
    {ja:'… ==から==。',role:'Matching reply',literal:'because …',focus:true},
   ],
  },
  formation:{
   heading:'Place どうして or なぜ at the start of the question.',
   lead:'Three registers for “why?”: **なんで** (casual with friends), **どうして** (standard polite & go-to N5 default), and **なぜ** (formal, articles, presentations, or slightly serious tone).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==どうして== / ==なぜ==',label:'Why',focus:true},
    {form:'Question clause + か。',label:'What you are asking about'},
   ],
   workedParts:['==どうして==','今日[きょう]、早[はや]く帰[かえ]りますか。'],
   workedTranslation:'Why are you going home early today?',
   tables:[
    {
     heading:'Choosing どうして vs なぜ vs なんで by tone',
     headers:['Word','Register','Example sentence'],
     rows:[
      {cells:['==どうして==','Everyday polite & warm','==どうして==この仕事[しごと]を選[えら]びましたか。'],jaCols:[0,2],badge:{text:'Core N5',tone:'mint'}},
      {cells:['==なぜ==','Formal / written / news','==なぜ==その店[みせ]は人気[にんき]がありますか。'],jaCols:[0,2],badge:{text:'Formal',tone:'sand'}},
      {cells:['なんで','Casual with close friends','なんで来[こ]なかったの？'],jaCols:[0,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==どうして==傘[かさ]を持[も]っていますか。',translation:'Why are you carrying an umbrella?'},
    {speaker:'B',ja:'午後[ごご]から雨[あめ]が降[ふ]ります==から==。',translation:'Because it’s going to rain this afternoon.'},
   ],
  },
  examples:{
   heading:'Classic pair: a どうして / なぜ question invites a 〜から reply.',
   lead:'If someone asks briefly **どうしてですか** (“Why is that?”), simply give a one-clause reason capped with **から** (**安[やす]いですから** = “Because it’s cheap”).',
   sentence:{
    label:'Sentence · Friendly curiosity',
    ja:'==どうして==日本[にほん]の料理[りょうり]が好[す]きですか。',
    translation:'Why do you like Japanese food?',
    note:'どうして sounds warm and genuinely interested rather than interrogating.',
   },
   dialogue:{
    label:'Dialogue · Asking why someone picked a city',
    turns:[
     {speaker:'A',ja:'==どうして==京都[きょうと]に住[す]みたいですか。',translation:'Why do you want to live in Kyoto?'},
     {speaker:'B',ja:'古[ふる]いお寺[てら]が多[おお]くて、静[しず]かです==から==。',translation:'Because there are lots of old temples and it’s peaceful.'},
    ],
    note:'Clean match: question opens with どうして, reply closes with から.',
   },
   reading:{
    label:'Short reading · Quick class survey',
    ja:'先生[せんせい]がみんなに聞[き]きました。「==どうして==日本語[にほんご]を勉強[べんきょう]していますか。」アリさんは「アニメが好[す]きです==から==」と答[こた]えました。リナさんは「日本[にほん]で働[はたら]きたいです==から==」と答[こた]えました。',
    translation:'The teacher asked everyone, “Why are you studying Japanese?” Ari answered, “Because I love anime.” Rina answered, “Because I want to work in Japan.”',
    note:'Every reply to どうして wraps up neatly with から.',
   },
   comparison:{
    heading:'どうして (“why?”) vs どう (“how?”)',
    leftLabel:'どうして',
    rightLabel:'どう / いかが',
    rows:[
     {aspect:'Asks about',left:'**Reason / cause** (“why?”)',right:'**Impression / opinion / manner** (“how?”)'},
     {aspect:'Example',left:'==どうして==遅[おく]れましたか。',right:'日本[にほん]の生活[せいかつ]は==どうですか==。',ja:true},
     {aspect:'Typical reply',left:'Reason + **から**',right:'Adjective (楽[たの]しいです, etc.)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not confuse どうして with どう',
     wrong:'どう遅[おく]れましたか。',
     right:'==どうして==遅[おく]れましたか。',
     reason:'To ask “why?”, use **どうして** (or なぜ), never どう (“how?”).',
    },
    {
     kind:'boundary',
     badge:'Close direct answers to どうして with から',
     wrong:'熱[ねつ]がありました。',
     right:'熱[ねつ]がありました==から==。',
     reason:'When answering どうして directly, adding **から** at the end (“because…”) sounds far more complete and natural.',
    },
   ],
  },
  writing:{
   heading:'Try writing a mini “Why? → Because…” pair with どうして and から.',
   prompt:'Write 2 questions using どうして (or なぜ) along with brief replies ending in から.',
   aids:[
    {ja:'どうして〜ですか',meaning:'why …?'},
    {ja:'なぜ〜ですか',meaning:'why …? (formal)'},
    {ja:'〜ですから',meaning:'because …'},
    {ja:'好[す]きですから',meaning:'because I like it'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses どうして or なぜ (not どう) to ask for a reason.',
    'Closes the matching answer naturally with から.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Everyday',value:'==どうして== 〜ますか / ですか',isJa:true},
    {key:'Formal',value:'==なぜ== 〜ますか / ですか',isJa:true},
    {key:'Short “Why?”',value:'==どうしてですか==。',isJa:true},
    {key:'Reply pair',value:'Reason + ==から==。',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never mix up **どうして** (“why?”) with **どう** (“how?”), and close direct answers to “why?” with **から**.',
   reminder:{ja:'==どうして==日本語[にほんご]を勉強[べんきょう]していますか。',translation:'Why are you studying Japanese?'},
   relatedTitle:'Cause & effect partners',
   related:[
    {ja:'〜から (理由[りゆう])',meaning:'because … (giving a reason)'},
    {ja:'どうですか',meaning:'how is it? (opinion)'},
    {ja:'どうでしたか',meaning:'how was it? (past)'},
   ],
  },
  practiceLead:'Choose どうして (everyday) or なぜ (formal) to ask for reasons, and pair replies smoothly with から.',
 },
};
