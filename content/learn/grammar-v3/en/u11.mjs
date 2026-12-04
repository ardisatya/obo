export default {
 G068:{
  id:'G068',
  strandLabel:'Verbs · Dictionary Form',
  meaning:{
   heading:'Use the dictionary (plain) form for casual speech and core grammar patterns.',
   lead:'The **dictionary form** (辞書形[じしょけい]) is the base verb form that always ends in a **-u sound** (食[た]べる, 飲[の]む, 行[い]く). It works in casual talk with friends and unlocks key N5 structures like **前[まえ]に**, **ことができる**, and **のが好[す]きです**.',
   beforeAfter:{
    beforeLabel:'Polite form (～ます)',
    beforeText:'明日[あした]、京都[きょうと]へ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'I will go to Kyoto tomorrow. (Polite)',
    afterLabel:'Dictionary form (plain / casual)',
    afterJa:'明日[あした]、京都[きょうと]へ==行[い]く==。',
    afterSub:'I’m going to Kyoto tomorrow. (Casual with friends)',
   },
   breakdownTitle:'Every dictionary form ends on the u-vowel row',
   tokens:[
    {ja:'飲[の]==む== / 行[い]==く==',role:'Group 1 (i → u)',literal:'drink / go',focus:true},
    {ja:'食[た]べ==る== / 見[み]==る==',role:'Group 2 (+ る)',literal:'eat / watch',focus:true},
    {ja:'==する== / ==来[く]る==',role:'Group 3 (memorize)',literal:'do / come',focus:true},
   ],
  },
  formation:{
   heading:'Convert ～ます back to dictionary form by verb group.',
   lead:'Drop **ます**: for **Group 1** shift the final **i-sound to u-sound** (き→く, み→む, ち→つ, い→う); for **Group 2** simply attach **る**; for **Group 3** memorize the two irregulars.',
   chainTitle:'～ます form → dictionary form',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます / 食[た]べます'},
    {form:'Drop ます',label:'書[か]き / 食[た]べ'},
    {form:'==Dictionary form==',label:'書[か]く / 食[た]べる',focus:true},
   ],
   tables:[
    {
     heading:'Converting ～ます → dictionary form',
     headers:['Group','Rule','Examples','Meaning'],
     rows:[
      {cells:['Group 1 (Godan)','i-row → u-row (い→う, き→く, み→む, り→る)','買[か]います → ==買[か]う== / 飲[の]みます → ==飲[の]む==','buy / drink'],jaCols:[2]},
      {cells:['Group 2 (Ichidan)','Drop ます + ==る==','食[た]べます → ==食[た]べる== / 見[み]ます → ==見[み]る==','eat / watch'],jaCols:[2]},
      {cells:['Group 3 (Irregular)','Memorize two verbs','します → ==する== / 来[き]ます → ==来[く]る==','do / come'],jaCols:[2],badge:{text:'Memorize!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、何[なに]==する==？',translation:'What are you up to this weekend?'},
    {speaker:'B',ja:'友達[ともだち]と海[うみ]へ==行[い]く==よ。',translation:'I’m going to the beach with friends.'},
   ],
  },
  examples:{
   heading:'Not just for casual chat—it powers polite sentences too.',
   lead:'Even when speaking politely, you constantly need the dictionary form inside patterns like **前[まえ]に** (“before …”), **とき** (“when …”), and **と思[おも]います** (“I think …”).',
   sentence:{
    label:'Sentence · Casual chat with a friend',
    ja:'明日[あした]は早[はや]く==起[お]きる==よ。',
    translation:'I’m waking up early tomorrow.',
    note:'起[お]きます (Group 2) → 起[お]きる.',
   },
   dialogue:{
    label:'Dialogue · After-class plans',
    turns:[
     {speaker:'A',ja:'今日[きょう]、図書館[としょかん]へ==行[い]く==？',translation:'Heading to the library today?'},
     {speaker:'B',ja:'うん、レポートを==書[か]く==から==行[い]く==よ。',translation:'Yeah, I’ve got a report to write so I’m going.'},
    ],
    note:'In casual speech, simply raise your intonation for a question—no か needed.',
   },
   reading:{
    label:'Short reading · Dictionary form inside polite Japanese',
    ja:'私[わたし]は料理[りょうり]を==作[つく]る==のが好[す]きです。週末[しゅうまつ]によくカレーを==作[つく]る==ことがあります。寝[ね]==る==前[まえ]にレシピを==見[み]る==のも楽[たの]しいです。',
    translation:'I like cooking. On weekends I often make curry. Looking at recipes before bed is fun too.',
    note:'Notice that even though the sentences end politely in です, the embedded verbs stay in dictionary form!',
   },
   comparison:{
    heading:'Polite form (～ます) vs Dictionary form (Plain)',
    leftLabel:'V ます (Polite)',
    rightLabel:'Dictionary form (Plain)',
    rows:[
     {aspect:'Audience',left:'Teachers, coworkers, strangers',right:'Close friends, family, peers'},
     {aspect:'Inside grammar',left:'Rarely used inside subordinate clauses',right:'**Required** inside patterns (Vる前[まえ]に, Vる時[とき])'},
     {aspect:'Example',left:'行[い]きます / 食[た]べます',right:'==行[い]く== / ==食[た]べる==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'い becomes う, not いる',
     wrong:'買[か]い / 会[あ]い',
     right:'==買[か]う== / ==会[あ]う==',
     reason:'In Group 1, 買[か]います shifts from **い → う** (**買[か]う**), never adding る.',
    },
    {
     kind:'error',
     badge:'来ます shifts reading to くる',
     wrong:'来[き]る',
     right:'==来[く]る==',
     reason:'When 来[き]ます returns to dictionary form, the kanji reading changes to **くる** (来[く]る).',
    },
   ],
  },
  writing:{
   heading:'Try converting everyday actions into dictionary form.',
   prompt:'Write 2 casual sentences for a friend using dictionary-form verbs (about plans for tomorrow or the weekend).',
   aids:[
    {ja:'行[い]く・帰[かえ]る',meaning:'go / go home'},
    {ja:'食[た]べる・飲[の]む',meaning:'eat / drink'},
    {ja:'する・来[く]る',meaning:'do / come'},
    {ja:'明日[あした]',meaning:'tomorrow'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts each verb accurately by verb group.',
    'Never attaches です after a dictionary-form verb.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'i → u (書[か]き→==書[か]く==, 買[か]い→==買[か]う==)',isJa:true},
    {key:'Group 2',value:'stem + ==る== (食[た]べ→==食[た]べる==)',isJa:true},
    {key:'Group 3',value:'します→==する== · 来[き]ます→==来[く]る==',isJa:true},
    {key:'Used in',value:'Vる前[まえ]に · Vるのが好[す]き · ことができる',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never put **です** right after dictionary form (**行[い]くです** is wrong!), and remember **来[き]ます → 来[く]る**.',
   reminder:{ja:'明日[あした]、友達[ともだち]と海[うみ]へ==行[い]く==よ。',translation:'I’m going to the beach with friends tomorrow.'},
   relatedTitle:'Plain-form family (普通形[ふつうけい])',
   related:[
    {ja:'V ない',meaning:'plain negative'},
    {ja:'V た',meaning:'plain past'},
    {ja:'V る前[まえ]に',meaning:'before doing V'},
   ],
  },
  practiceLead:'Identify the verb group (1: i→u, 2: +る, 3: する/来[く]る) and never attach です after dictionary form.',
 },

 G069:{
  id:'G069',
  strandLabel:'Verbs · ない-Form',
  meaning:{
   heading:'Use the plain negative (V ない) for casual talk and key N5 grammar.',
   lead:'The **ない-form** is the plain counterpart to **～ません** (“do not / will not”). Beyond casual speech with friends, it is the required base for **ないでください**, **なければなりません**, and **なくてもいいです**!',
   beforeAfter:{
    beforeLabel:'Polite negative (～ません)',
    beforeText:'今日[きょう]はテレビを見[み]ません。',
    beforeIsJapanese:true,
    beforeSub:'I won’t watch TV today. (Polite)',
    afterLabel:'ない-form (plain negative)',
    afterJa:'今日[きょう]はテレビを==見[み]ない==。',
    afterSub:'I’m not watching TV today. (Casual)',
   },
   breakdownTitle:'Three paths into the ない-form',
   tokens:[
    {ja:'飲[の]==まない==',role:'Group 1 (i → a + ない)',literal:'don’t drink',focus:true},
    {ja:'食[た]べ==ない==',role:'Group 2 (stem + ない)',literal:'don’t eat',focus:true},
    {ja:'==しない== / ==来[こ]ない==',role:'Group 3 (memorize!)',literal:'don’t do / come',focus:true},
   ],
  },
  formation:{
   heading:'How all three verb groups form ない.',
   lead:'Three must-know exam catches: (1) verbs ending in い/う like 買[か]う become **買[か]わない** (never 買[か]あない); (2) 来[く]る shifts reading to **来[こ]ない**; (3) ある becomes simply **ない** (never あらない).',
   chainTitle:'～ます form → ない-form',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'書[か]きます / 買[か]います'},
    {form:'a-row (Group 1)',label:'書[か]か / 買[か]わ'},
    {form:'==V ない==',label:'書[か]かない / 買[か]わない',focus:true},
   ],
   tables:[
    {
     heading:'Complete ない-form rules across all 3 groups',
     headers:['Group','Rule','Examples'],
     rows:[
      {cells:['Group 1 regular','i-row → a-row + ==ない==','書[か]きます→==書[か]かない== / 飲[の]みます→==飲[の]まない=='],jaCols:[2]},
      {cells:['Group 1 ending い/う','い → ==わ== + ない','買[か]います→==買[か]わない== / 会[あ]います→==会[あ]わない=='],jaCols:[2],badge:{text:'Must be わ!',tone:'sand'}},
      {cells:['Group 2','Drop ます + ==ない==','食[た]べます→==食[た]べない== / 見[み]ます→==見[み]ない=='],jaCols:[2]},
      {cells:['Group 3 & ある','Memorize!','する→==しない== / 来[く]る→==来[こ]ない== / ある→==ない=='],jaCols:[2],badge:{text:'Exceptions',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、パーティーに==行[い]く==？',translation:'Are you going to the party tomorrow?'},
    {speaker:'B',ja:'ううん、仕事[しごと]があるから==行[い]かない==。',translation:'Nope, I have work so I’m not going.'},
   ],
  },
  examples:{
   heading:'Natural with friends—and the engine behind polite rules and obligations.',
   lead:'Once the **ない-form** is automatic, Unit 13 patterns like “please don’t” (**ないでください**) and “must” (**なければなりません**) click into place immediately.',
   sentence:{
    label:'Sentence · Casual everyday talk',
    ja:'私[わたし]はコーヒーをあまり==飲[の]まない==よ。',
    translation:'I don’t really drink coffee.',
    note:'飲[の]みます (Group 1) → み shifts to ま → 飲[の]まない.',
   },
   dialogue:{
    label:'Dialogue · Making casual dinner plans',
    turns:[
     {speaker:'A',ja:'今日[きょう]、一緒[いっしょ]にご飯[はん]を食[た]べ==ない==？',translation:'Wanna grab food together today?'},
     {speaker:'B',ja:'いいね！でも、お金[かね]があまり==ない==から安[やす]い店[みせ]にしよう。',translation:'Sounds good! I don’t have much money though, so let’s pick a cheap place.'},
    ],
    note:'Notice ある becomes plain ない (お金[かね]がない), never あらない.',
   },
   reading:{
    label:'Short reading · Casual text to a friend',
    ja:'ごめん、明日[あした]はちょっと忙[いそが]しいから、カラオケには==行[い]かない==。でも、来週[らいしゅう]は暇[ひま]だよ。来週[らいしゅう]また会[あ]おうね。',
    translation:'Sorry, I’m a bit busy tomorrow so I won’t go to karaoke. Next week I’m free though! Let’s hang out next week.',
    note:'Plain style (行[い]かない) keeps texts to close friends warm and natural.',
   },
   comparison:{
    heading:'V ません (polite) vs V ない (plain)',
    leftLabel:'V ません',
    rightLabel:'V ない',
    rows:[
     {aspect:'Role',left:'Polite endings (teachers, office, strangers)',right:'Casual talk & **building block for grammar**'},
     {aspect:'Example',left:'買[か]いません / 来[き]ません',right:'==買[か]わない== / ==来[こ]ない==',ja:true},
     {aspect:'Unlocks',left:'Sentence-final only',right:'ないでください · なければなりません · なくてもいい'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'買います → 買わない (never 買あない)',
     wrong:'買[か]あない / 話[はな]わない',
     right:'==買[か]わない== / ==話[はな]さない==',
     reason:'Only pure **い / う** verbs (買[か]う, 会[あ]う, 使[つか]う) take **わ**; し/す verbs shift to さ (**話[はな]さない**).',
    },
    {
     kind:'error',
     badge:'来ます → 来[こ]ない & あります → ない',
     wrong:'来[き]ない / あらない',
     right:'==来[こ]ない== / ==ない==',
     reason:'来[く]る (“come”) changes reading to **こない**, and ある (“exist”) becomes **ない**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two casual negative sentences with ない.',
   prompt:'Write 2 plain negative sentences using the ない-form (try including an う-verb like 買[か]う or 使[つか]う).',
   aids:[
    {ja:'買[か]わない',meaning:'don’t buy'},
    {ja:'行[い]かない',meaning:'don’t go'},
    {ja:'食[た]べない',meaning:'don’t eat'},
    {ja:'来[こ]ない',meaning:'don’t come'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Group 1 shifts cleanly to the a-row (including う → わない).',
    'Exceptions 来[こ]ない, しない, and ない are formed accurately.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'i → a + ==ない== (飲[の]み→==飲[の]まない==)',isJa:true},
    {key:'Group 1 (い/う)',value:'い → ==わ== + ない (買[か]い→==買[か]わない==)',isJa:true},
    {key:'Group 2',value:'stem + ==ない== (食[た]べ→==食[た]べない==)',isJa:true},
    {key:'Exceptions',value:'する→==しない== · 来[く]る→==来[こ]ない== · ある→==ない==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Lock in the three top exam exceptions: **買[か]わない** (uses わ), **来[こ]ない** (read こない), and **ない** (from ある).',
   reminder:{ja:'今日[きょう]はテレビを==見[み]ない==よ。',translation:'I’m not watching TV today.'},
   relatedTitle:'Grammar built on ない',
   related:[
    {ja:'V ないでください',meaning:'please don’t …'},
    {ja:'V なければなりません',meaning:'must …'},
    {ja:'V なくてもいいです',meaning:'don’t have to …'},
   ],
  },
  practiceLead:'Watch the Group 1 a-row shift (especially う → わない) along with the exceptions 来[こ]ない and ない.',
 },

 G070:{
  id:'G070',
  strandLabel:'Particles · Purpose of Movement',
  meaning:{
   heading:'Say you “go/come in order to do something” with に + 行[い]く・来[く]る・帰[かえ]る.',
   lead:'To say **“I’m going to the department store to shop”** or **“I came to Japan to study”**, place the purpose right before **に**, followed by a movement verb (**行[い]きます・来[き]ます・帰[かえ]ります**).',
   beforeAfter:{
    beforeLabel:'Destination only',
    beforeText:'デパートへ行[い]きます。',
    beforeIsJapanese:true,
    beforeSub:'I go to the department store. (Why?)',
    afterLabel:'Add the purpose with に',
    afterJa:'デパートへ買[か]い物[もの]==に行[い]きます==。',
    afterSub:'I go to the department store to shop.',
   },
   breakdownTitle:'Sentence breakdown · destination (へ) + purpose (に) + movement verb',
   tokens:[
    {ja:'デパートへ',role:'Destination',literal:'to the department store'},
    {ja:'買[か]い物[もの]==に==',role:'Purpose',literal:'to shop',focus:true},
    {ja:'行[い]きます',role:'Movement verb',literal:'go'},
   ],
  },
  formation:{
   heading:'Use either an Action Noun + に, or a V ます-stem + に.',
   lead:'Two clean options: attach **に** straight to **action nouns** (買[か]い物[もの], 勉強[べんきょう], 旅行[りょこう]) without し; or drop ます from **any verb** and attach **に** (**映画[えいが]を見[み]に行[い]きます** = “go to watch a movie”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Place + へ',label:'Destination (optional)'},
    {form:'Action Noun / V ます-stem + ==に==',label:'In order to …',focus:true},
    {form:'行[い]く・来[く]る・帰[かえ]る',label:'Movement verb'},
   ],
   workedParts:['日本[にほん]へ','経済[けいざい]の勉強[べんきょう]==に==','来[き]ました。'],
   workedTranslation:'I came to Japan to study economics.',
   tables:[
    {
     heading:'Two ways to fill the purpose slot before に',
     headers:['Purpose type','Pattern','Example sentence','Meaning'],
     rows:[
      {cells:['Action noun','N + ==に== 行[い]く','デパートへ買[か]い物[もの]==に行[い]きます==。','Go shopping at the mall.'],jaCols:[1,2]},
      {cells:['N₁ の + action noun','N₁ の N₂ + ==に== 来[く]る','日本語[にほんご]の勉強[べんきょう]==に来[き]ました==。','Came to study Japanese.'],jaCols:[1,2]},
      {cells:['Verb ます-stem','V ます-stem + ==に== 行[い]く','カフェへコーヒーを飲[の]み==に行[い]きます==。','Go to a café to drink coffee.'],jaCols:[1,2],badge:{text:'Verb',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、どこへ行[い]きましたか。',translation:'Where did you go over the weekend?'},
    {speaker:'B',ja:'京都[きょうと]へ桜[さくら]を見[み]==に行[い]きました==。',translation:'I went to Kyoto to see the cherry blossoms.'},
   ],
  },
  examples:{
   heading:'Turns basic travel sentences into specific, natural plans.',
   lead:'Pro tip to avoid two に particles in a row: mark the **destination with へ** and the **purpose with に** (**海[うみ]へ泳[およ]ぎに行[い]きます**).',
   sentence:{
    label:'Sentence · Going out to eat',
    ja:'駅[えき]の前[まえ]へラーメンを食[た]べ==に行[い]きましょう==。',
    translation:'Let’s go eat ramen in front of the station.',
    note:'Drop ます from 食[た]べます → 食[た]べ, then attach に行[い]きましょう.',
   },
   dialogue:{
    label:'Dialogue · Why you came to Japan',
    turns:[
     {speaker:'A',ja:'何[なに]の勉強[べんきょう]==に==日本[にほん]へ来[き]ましたか。',translation:'What did you come to Japan to study?'},
     {speaker:'B',ja:'デザインの勉強[べんきょう]==に==来[き]ました。',translation:'I came to study design.'},
    ],
    note:'Notice 勉強[べんきょう] attaches straight to に with no します (勉強[べんきょう]に来[き]ました).',
   },
   reading:{
    label:'Short reading · Saturday plans',
    ja:'土曜日[どようび]、友達[ともだち]と渋谷[しぶや]へ買[か]い物[もの]==に行[い]きます==。新[あたら]しい靴[くつ]を買[か]い==に行[い]く==予定[よてい]です。その後[あと]、映画[えいが]も見[み]==に行[い]きます==。',
    translation:'On Saturday I’m going shopping in Shibuya with a friend. I plan to go buy new shoes. Afterward, we’ll also go watch a movie.',
    note:'Both structures mix smoothly: 買[か]い物[もの]に行[い]きます (action noun) and 買[か]いに行[い]く / 見[み]に行[い]きます (verb stems).',
   },
   comparison:{
    heading:'Action Noun + に vs V ます-stem + に',
    leftLabel:'Action Noun + に',
    rightLabel:'V ます-stem + に',
    rows:[
     {aspect:'Examples',left:'買[か]い物[もの]・勉強[べんきょう]・散歩[さんぽ]・食事[しょくじ]',right:'食[た]べ・飲[の]み・見[み]・買[か]い・泳[およ]ぎ',ja:true},
     {aspect:'With an object',left:'日本語[にほんご]==の==勉強[べんきょう]に (uses の)',right:'日本語[にほんご]==を==勉強[べんきょう]しに (uses を)',ja:true},
     {aspect:'Ending verb',left:'Only 行[い]く・来[く]る・帰[かえ]る',right:'Only 行[い]く・来[く]る・帰[かえ]る'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use dictionary form before に',
     wrong:'映画[えいが]を見[み]るに行[い]きます。',
     right:'映画[えいが]を==見[み]に行[い]きます==。',
     reason:'Before purpose に, always use the **V ます-stem** (見[み]ます → 見[み]), never dictionary form 見[み]る.',
    },
    {
     kind:'boundary',
     badge:'Match の vs を to noun vs verb',
     wrong:'日本語[にほんご]を勉強[べんきょう]に来[き]ました。',
     right:'日本語[にほんご]==の==勉強[べんきょう]==に==来[き]ました。',
     reason:'With the noun 勉強[べんきょう] (no し), link the object using **の** (日本語[にほんご]の勉強[べんきょう]に); if you use **を**, make it a verb stem (勉強[べんきょう]しに).',
    },
   ],
  },
  writing:{
   heading:'Try writing where you are going and why.',
   prompt:'Write 2 sentences using Place へ + Purpose に + 行[い]きます/来[き]ます (one with an action noun and one with a V ます-stem).',
   aids:[
    {ja:'買[か]い物[もの]に',meaning:'to shop'},
    {ja:'食[た]べに',meaning:'to eat'},
    {ja:'見[み]に',meaning:'to see / watch'},
    {ja:'行[い]きます',meaning:'go'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses an action noun or V ます-stem (never dictionary form) before に.',
    'Closes with a movement verb (行[い]く・来[く]る・帰[かえ]る).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Action noun',value:'N + ==に== + 行[い]く/来[く]る/帰[かえ]る',isJa:true},
    {key:'Verb',value:'V ます-stem + ==に== + 行[い]く/来[く]る/帰[かえ]る',isJa:true},
    {key:'Avoid double に',value:'Mark place with へ (京都[きょうと]へ見[み]==に==)',isJa:true},
    {key:'Ask purpose',value:'何[なに]をし==に==行[い]きますか',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never put **dictionary form** before purpose に (**見[み]に行[い]きます**, not 見[み]るに行[い]きます), and only end with **行[い]く・来[く]る・帰[かえ]る**.',
   reminder:{ja:'デパートへ買[か]い物[もの]==に行[い]きます==。',translation:'I am going to the department store to shop.'},
   relatedTitle:'Related sequence & travel patterns',
   related:[
    {ja:'N へ / N に 行[い]く',meaning:'go to place N'},
    {ja:'V る前[まえ]に',meaning:'before doing V'},
    {ja:'V てから',meaning:'after doing V'},
   ],
  },
  practiceLead:'Check that an action noun or V ます-stem (never dictionary form) sits directly before に + 行[い]く/来[く]る/帰[かえ]る.',
 },

 G071:{
  id:'G071',
  strandLabel:'Time Sequence · Before an Action',
  meaning:{
   heading:'Say “before doing V₁, do V₂” with V₁る前[まえ]に.',
   lead:'To say **“Before sleeping, I read a book”** or **“Before leaving, check your passport”**, always put the first verb in **dictionary form** right before **前[まえ]に**—even when talking about the past!',
   beforeAfter:{
    beforeLabel:'Two separate sentences',
    beforeText:'本[ほん]を読[よ]みます。それから、寝[ね]ます。',
    beforeIsJapanese:true,
    beforeSub:'I read a book. After that, I sleep.',
    afterLabel:'Combine with Vる前[まえ]に',
    afterJa:'寝[ね]==る前[まえ]に==、本[ほん]を読[よ]みます。',
    afterSub:'Before going to bed, I read a book.',
   },
   breakdownTitle:'Sentence breakdown · the verb before 前[まえ]に is ALWAYS dictionary form',
   tokens:[
    {ja:'寝[ね]る',role:'Dictionary form (always!)',literal:'sleep'},
    {ja:'==前[まえ]に==、',role:'Sequence marker',literal:'before',focus:true},
    {ja:'本[ほん]を読[よ]みます',role:'Action done first',literal:'read a book'},
   ],
  },
  formation:{
   heading:'Keep V₁ in dictionary form; only V₂ at the end shows tense.',
   lead:'Golden N5 exam rule: even in a past-tense story (**昨日[きのう]、寝[ね]る前[まえ]に本[ほん]を読[よ]みました**), the verb right before 前[まえ]に **stays in dictionary form (寝[ね]る)**—NEVER past tense (寝[ね]た)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V₁ (dictionary form)',label:'Later action'},
    {form:'==前[まえ]に==、',label:'“Before …”',focus:true},
    {form:'V₂ (present / past)',label:'Action done first'},
   ],
   workedParts:['日本[にほん]へ来[く]る','==前[まえ]に==、','日本語[にほんご]を勉強[べんきょう]しました。'],
   workedTranslation:'Before coming to Japan, I studied Japanese.',
   tables:[
    {
     heading:'Vる前[まえ]に across habits, past events, and requests',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['Habit','ご飯[はん]を食[た]べ==る前[まえ]に==、手[て]を洗[あら]います。','Before eating, I wash my hands.'],jaCols:[1]},
      {cells:['Past event','出[で]かけ==る前[まえ]に==、鍵[かぎ]を閉[し]めました。','Before going out, I locked the door.'],jaCols:[1],badge:{text:'Still dict form!',tone:'sand'}},
      {cells:['Request','入[はい]==る前[まえ]に==、靴[くつ]を脱[ぬ]いでください。','Before entering, please take off your shoes.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'寝[ね]==る前[まえ]に==、いつも何[なに]をしますか。',translation:'What do you usually do before going to bed?'},
    {speaker:'B',ja:'音楽[おんがく]を聞[き]きます。',translation:'I listen to music.'},
   ],
  },
  examples:{
   heading:'Crystal clear for travel checklists and daily routines.',
   lead:'Check the timeline: **V₂ happens first**, followed by **V₁**. (寝[ね]る前[まえ]に歯[は]を磨[みが]きます = brush teeth first, then go to sleep.)',
   sentence:{
    label:'Sentence · Trip preparation',
    ja:'旅行[りょこう]に行[い]==く前[まえ]に==、ホテルを予約[よやく]します。',
    translation:'Before going on a trip, I book a hotel.',
    note:'行[い]く (dictionary form) attaches directly to 前[まえ]に with no の.',
   },
   dialogue:{
    label:'Dialogue · Checking before leaving',
    turns:[
     {speaker:'A',ja:'出[で]かけ==る前[まえ]に==、電気[でんき]を消[け]しましたか。',translation:'Did you turn off the lights before going out?'},
     {speaker:'B',ja:'はい、ちゃんと消[け]しましたよ。',translation:'Yes, I made sure to turn them off.'},
    ],
    note:'Even though the action happened in the past (消[け]しました), 出[で]かける stays in dictionary form.',
   },
   reading:{
    label:'Short reading · Night and morning habits',
    ja:'私[わたし]は毎晩[まいばん]、寝[ね]==る前[まえ]に==日記[にっき]を書[か]きます。それから、部屋[へや]を片付[かたづ]けます。朝[あさ]も、会社[かいしゃ]へ行[い]==く前[まえ]に==ニュースを見[み]ます。',
    translation:'Every night before bed I write in my journal. After that I tidy my room. In the morning too, before heading to work I watch the news.',
    note:'寝[ね]る前[まえ]に and 行[い]く前[まえ]に anchor each routine cleanly in time.',
   },
   comparison:{
    heading:'Vる前[まえ]に (“before”) vs Vてから (“after”)',
    leftLabel:'V₁る + 前[まえ]に、V₂',
    rightLabel:'V₁て + から、V₂',
    rows:[
     {aspect:'Form of V₁',left:'**Dictionary form** (always!)',right:'**て-form** (always!)'},
     {aspect:'What happens first',left:'**V₂ first**, then V₁',right:'**V₁ first**, then V₂'},
     {aspect:'Example',left:'食[た]べ==る前[まえ]に==、洗[あら]います。',right:'洗[あら]==ってから==、食[た]べます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use た-form before 前に',
     wrong:'日本[にほん]へ来[き]た前[まえ]に勉強[べんきょう]しました。',
     right:'日本[にほん]へ==来[く]る前[まえ]に==勉強[べんきょう]しました。',
     reason:'Even in a past-tense sentence, the verb before 前[まえ]に **always stays in dictionary form** (来[く]る前[まえ]に).',
    },
    {
     kind:'boundary',
     badge:'No の after a verb',
     wrong:'寝[ね]るの前[まえ]に歯[は]を磨[みが]きます。',
     right:'寝[ね]==る前[まえ]に==歯[は]を磨[みが]きます。',
     reason:'Dictionary-form verbs connect straight to 前[まえ]に without の. Reserve **の** for nouns (食事[しょくじ]==の==前[まえ]に).',
    },
   ],
  },
  writing:{
   heading:'Try writing two routines using Vる前[まえ]に.',
   prompt:'Write 2 sentences with Vる前[まえ]に: one about a daily habit and one about something you did in the past.',
   aids:[
    {ja:'寝[ね]る前[まえ]に',meaning:'before sleeping'},
    {ja:'出[で]かける前[まえ]に',meaning:'before going out'},
    {ja:'食[た]べる前[まえ]に',meaning:'before eating'},
    {ja:'手[て]を洗[あら]います',meaning:'wash hands'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses dictionary form (never た-form or ます-form) with no の before 前[まえ]に.',
    'Shows present or past tense only on the final verb V₂.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V₁ (dict) + ==前[まえ]に==、V₂',isJa:true},
    {key:'Order',value:'V₂ happens first → then V₁'},
    {key:'Past tense',value:'V₁ stays dict form! Only V₂ becomes ました'},
    {key:'With nouns',value:'N + ==の前[まえ]に== (uses の)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'The verb before **前[まえ]に** is **always dictionary form**—never た-form and never with の.',
   reminder:{ja:'寝[ね]==る前[まえ]に==、本[ほん]を読[よ]みます。',translation:'Before sleeping, I read a book.'},
   relatedTitle:'Other time-order patterns',
   related:[
    {ja:'N の前[まえ]に',meaning:'before an event / noun'},
    {ja:'V てから',meaning:'after doing V'},
    {ja:'V た後[あと]で',meaning:'after doing V'},
   ],
  },
  practiceLead:'Keep the verb right before 前[まえ]に in dictionary form (no の), even when the main clause is past tense.',
 },

 G072:{
  id:'G072',
  strandLabel:'Time Sequence · Before an Event',
  meaning:{
   heading:'Say “before an event or meal” with N の前[まえ]に.',
   lead:'When your time benchmark is an **event noun**—like a test (テスト), meal (食事[しょくじ]), meeting (会議[かいぎ]), or trip (旅行[りょこう])—link it with **の前[まえ]に**.',
   beforeAfter:{
    beforeLabel:'Using a verb (Vる前[まえ]に)',
    beforeText:'食事[しょくじ]する前[まえ]に、手[て]を洗[あら]います。',
    beforeIsJapanese:true,
    beforeSub:'Before having a meal, wash hands.',
    afterLabel:'Crisper with a noun (N の前[まえ]に)',
    afterJa:'食事[しょくじ]==の前[まえ]に==、手[て]を洗[あら]います。',
    afterSub:'Before the meal, I wash my hands.',
   },
   breakdownTitle:'Sentence breakdown · event nouns require の before 前[まえ]に',
   tokens:[
    {ja:'食事[しょくじ]',role:'Event noun (N)',literal:'meal'},
    {ja:'==の前[まえ]に==、',role:'“Before …” (for N)',literal:'before',focus:true},
    {ja:'手[て]を洗[あら]います',role:'Action',literal:'wash hands'},
   ],
  },
  formation:{
   heading:'Distinguishing N の前[まえ]に from Duration + 前[まえ]に.',
   lead:'Watch this neat split: **event nouns require の** (**会議[かいぎ]の前[まえ]に** = “before the meeting”), whereas **time durations drop の** (**三年[さんねん]前[まえ]に** = “three years ago”)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N (Event / Schedule)',label:'テスト / 会議[かいぎ] / 食事[しょくじ]'},
    {form:'==の前[まえ]に==、',label:'“Before …”',focus:true},
    {form:'Action (V)',label:'What you do'},
   ],
   workedParts:['会議[かいぎ]','==の前[まえ]に==、','資料[しりょう]をコピーします。'],
   workedTranslation:'Before the meeting, I make copies of the handouts.',
   tables:[
    {
     heading:'Comparing N の前[まえ]に vs Duration + 前[まえ]に',
     headers:['Type','Pattern','Example sentence','Meaning'],
     rows:[
      {cells:['Event noun','N + ==の前[まえ]に==','テスト==の前[まえ]に==、復習[ふくしゅう]します。','Before the test, I review.'],jaCols:[1,2],badge:{text:'Needs の',tone:'mint'}},
      {cells:['Meal / schedule','N + ==の前[まえ]に==','食事[しょくじ]==の前[まえ]に==、薬[くすり]を飲[の]みます。','Before meals, I take medicine.'],jaCols:[1,2]},
      {cells:['Time duration','Duration + ==前[まえ]に==','三年前[さんねんまえ]==に==日本[にほん]へ来[き]ました。','I came to Japan three years ago.'],jaCols:[1,2],badge:{text:'No の!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつこの薬[くすり]を飲[の]みますか。',translation:'When do I take this medicine?'},
    {speaker:'B',ja:'食事[しょくじ]==の前[まえ]に==飲[の]んでください。',translation:'Please take it before meals.'},
   ],
  },
  examples:{
   heading:'Clean and concise for instructions, office routines, and prep.',
   lead:'Using **授業[じゅぎょう]の前[まえ]に** (“before class”) or **旅行[りょこう]の前[まえ]に** (“before the trip”) is often smoother and shorter than building a full verb phrase.',
   sentence:{
    label:'Sentence · Study prep',
    ja:'授業[じゅぎょう]==の前[まえ]に==、新[あたら]しい言葉[ことば]を覚[おぼ]えます。',
    translation:'Before class, I memorize the new vocabulary.',
    note:'授業[じゅぎょう] (“class”) is a noun, so it connects via の前[まえ]に.',
   },
   dialogue:{
    label:'Dialogue · Office prep',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]==の前[まえ]に==、会議室[かいぎしつ]を準備[じゅんび]しましょうか。',translation:'Before the meeting, shall I set up the conference room?'},
     {speaker:'B',ja:'はい、お願[ねが]いします。十時[じゅうじ]までにお願[ねが]いします。',translation:'Yes, please. By ten o’clock if you can.'},
    ],
    note:'会議[かいぎ]の前[まえ]に sounds crisp and natural in workplace Japanese.',
   },
   reading:{
    label:'Short reading · Getting ready for a trip',
    ja:'来週[らいしゅう]、北海道[ほっかいどう]へ旅行[りょこう]に行[い]きます。旅行[りょこう]==の前[まえ]に==、暖[あたた]かいコートを買[か]います。出発[しゅっぱつ]==の前[まえ]に==、パスポートとチケットも確認[かくにん]します。',
    translation:'Next week I’m going on a trip to Hokkaido. Before the trip, I’ll buy a warm coat. Before departure, I’ll double-check my passport and tickets too.',
    note:'Both 旅行[りょこう] and 出発[しゅっぱつ] are event nouns, so both take の前[まえ]に.',
   },
   comparison:{
    heading:'N の前[まえ]に (event) vs Vる前[まえ]に (verb) vs Duration 前[まえ]に',
    leftLabel:'Uses の (N の前[まえ]に)',
    rightLabel:'No の (Vる / Duration 前[まえ]に)',
    rows:[
     {aspect:'Form',left:'Event nouns (**テストの前[まえ]に**)',right:'Dict verbs (**寝[ね]る前[まえ]に**) / Durations (**二時間[にじかん]前[まえ]に**)'},
     {aspect:'Example',left:'仕事[しごと]==の前[まえ]に==コーヒーを飲[の]みます。',right:'三日[みっか]==前[まえ]に==着[つ]きました。',ja:true},
     {aspect:'Meaning',left:'I drink coffee before work.',right:'I arrived three days ago.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping の after an event noun',
     wrong:'テスト前[まえ]に勉強[べんきょう]します。',
     right:'テスト==の前[まえ]に==勉強[べんきょう]します。',
     reason:'In standard N5 Japanese, link event nouns like テスト, 食事[しょくじ], and 会議[かいぎ] with **の** (**テストの前[まえ]に**).',
    },
    {
     kind:'boundary',
     badge:'Do not add の after durations',
     wrong:'三時間[さんじかん]の前[まえ]に出[で]ました。',
     right:'三時間[さんじかん]==前[まえ]に==出[で]ました。',
     reason:'For “… hours/days/years ago”, attach 前[まえ]に straight onto the duration with **no の**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two preparations with N の前[まえ]に.',
   prompt:'Write 2 sentences using N の前[まえ]に about things you do before a test, meal, class, or trip.',
   aids:[
    {ja:'食事[しょくじ]の前[まえ]に',meaning:'before meals'},
    {ja:'テストの前[まえ]に',meaning:'before the test'},
    {ja:'旅行[りょこう]の前[まえ]に',meaning:'before the trip'},
    {ja:'準備[じゅんび]します',meaning:'prepare'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses の前[まえ]に after event nouns (does not drop の).',
    'Does not insert の after a time duration (“… ago”).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Event (N)',value:'N + ==の前[まえ]に==、V',isJa:true},
    {key:'Examples',value:'食事[しょくじ]==の前[まえ]に== · 会議[かいぎ]==の前[まえ]に==',isJa:true},
    {key:'Verb',value:'V (dict) + ==前[まえ]に== (no の)',isJa:true},
    {key:'“… ago”',value:'三日[みっか]==前[まえ]に== (no の!)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**Event nouns take の** (**テストの前[まえ]に**), while **dictionary verbs** and **durations** (**三年前[さんねんまえ]に**) take **no の**.',
   reminder:{ja:'食事[しょくじ]==の前[まえ]に==、手[て]を洗[あら]います。',translation:'Before meals, I wash my hands.'},
   relatedTitle:'Related sequence patterns',
   related:[
    {ja:'V る前[まえ]に',meaning:'before doing V'},
    {ja:'N の後[あと]で',meaning:'after event N'},
    {ja:'〜のとき',meaning:'at the time of …'},
   ],
  },
  practiceLead:'Check what precedes 前[まえ]に: event nouns require の前[まえ]に, while verbs and time durations omit の.',
 },

 G073:{
  id:'G073',
  strandLabel:'Verbs · た-Form (Plain Past)',
  meaning:{
   heading:'Use the plain past (V た) for casual stories and experiences.',
   lead:'The **た-form** is the plain counterpart to **～ました** (“did …”). Best shortcut in Japanese: **it uses the exact same rules as the て-form!** Just swap **て → た** and **で → だ**.',
   beforeAfter:{
    beforeLabel:'Polite past (～ました)',
    beforeText:'昨日[きのう]、すしを食[た]べました。',
    beforeIsJapanese:true,
    beforeSub:'I ate sushi yesterday. (Polite)',
    afterLabel:'た-form (plain past)',
    afterJa:'昨日[きのう]、すしを==食[た]べた==よ。',
    afterSub:'I ate sushi yesterday. (Casual)',
   },
   breakdownTitle:'Instant shortcut · た-form mirrors て-form 1-to-1',
   tokens:[
    {ja:'食[た]べ==て== → 食[た]べ==た==',role:'Group 2',literal:'ate',focus:true},
    {ja:'飲[の]==んで== → 飲[の]==んだ==',role:'Group 1 (んで → んだ)',literal:'drank',focus:true},
    {ja:'行[い]==って== → 行[い]==った==',role:'行[い]く exception',literal:'went',focus:true},
   ],
  },
  formation:{
   heading:'Swap て → た and で → だ from any verb’s て-form.',
   lead:'Learn one sound-change system and you get both forms free! The た-form also unlocks essential N5 patterns like **V たことがある** (“have done before”) and **V た後[あと]で** (“after doing”).',
   chainTitle:'て-form → た-form',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'買[か]う / 書[か]く / 読[よ]む'},
    {form:'て-form',label:'買[か]って / 書[か]いて / 読[よ]んで'},
    {form:'==た-form==',label:'買[か]った / 書[か]いた / 読[よ]んだ',focus:true},
   ],
   tables:[
    {
     heading:'Complete た-form conversion chart',
     headers:['Group / Ending','Rule','Examples'],
     rows:[
      {cells:['Group 1: う・つ・る','→ ==った==','買[か]う→==買[か]った== / 待[ま]つ→==待[ま]った=='],jaCols:[2]},
      {cells:['Group 1: む・ぶ・ぬ','→ ==んだ==','飲[の]む→==飲[の]んだ== / 遊[あそ]ぶ→==遊[あそ]んだ=='],jaCols:[2]},
      {cells:['Group 1: く / ぐ','く→==いた== · ぐ→==いだ==','書[か]く→==書[か]いた== / 泳[およ]ぐ→==泳[およ]いだ=='],jaCols:[2]},
      {cells:['Group 1: す & 行[い]く','す→==した== · 行[い]く→==行[い]った==','話[はな]す→==話[はな]した== / 行[い]く→==行[い]った=='],jaCols:[2],badge:{text:'行[い]った!',tone:'sand'}},
      {cells:['Group 2 & Group 3','る→==た== · する→==した== · 来[く]る→==来[き]た==','見[み]る→==見[み]た== / 来[く]る→==来[き]た=='],jaCols:[2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'もう昼[ひる]ごはん==食[た]べた==？',translation:'Have you eaten lunch yet?'},
    {speaker:'B',ja:'うん、さっきラーメン==食[た]べた==よ。',translation:'Yeah, I ate ramen a little while ago.'},
   ],
  },
  examples:{
   heading:'Everyday casual past—plus key building block for polite grammar.',
   lead:'In casual chat, simply raise your pitch on a た-form verb to ask a past question (**もう見[み]た？** = “Already seen it?”).',
   sentence:{
    label:'Sentence · Casual chat with a friend',
    ja:'昨日[きのう]、新[あたら]しいスニーカーを==買[か]った==んだ。',
    translation:'I bought new sneakers yesterday.',
    note:'買[か]う (ends in う) → 買[か]った.',
   },
   dialogue:{
    label:'Dialogue · Weekend catch-up',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、どこか==行[い]った==？',translation:'Go anywhere on Sunday?'},
     {speaker:'B',ja:'うん、友達[ともだち]とカフェに==行[い]って==、ケーキを==食[た]べた==よ。',translation:'Yeah, I went to a café with a friend and had cake.'},
    ],
    note:'Notice the smooth pair: 行[い]って (て-form to chain) ending with 食[た]べた (た-form).',
   },
   reading:{
    label:'Short reading · た-form inside polite sentences',
    ja:'日本[にほん]へ==来[き]た==あとで、富士山[ふじさん]を見[み]ました。とてもきれいでした。まだ登[のぼ]==った==ことはありませんが、いつか登[のぼ]りたいです。',
    translation:'After coming to Japan, I saw Mount Fuji. It was breathtaking. I haven’t climbed it yet, but I want to climb it someday.',
    note:'Just like dictionary form, the た-form appears constantly inside polite patterns (Vたあとで, Vたことがある).',
   },
   comparison:{
    heading:'V ました (polite) vs V た (plain)',
    leftLabel:'V ました',
    rightLabel:'V た',
    rows:[
     {aspect:'Usage',left:'Polite sentence endings',right:'Casual talk & **inside grammar patterns**'},
     {aspect:'Example',left:'読[よ]みました / 行[い]きました',right:'==読[よ]んだ== / ==行[い]った==',ja:true},
     {aspect:'Unlocks',left:'End of sentence only',right:'Vたことがある · Vたあとで · VたりVたり'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'行く becomes 行った (not 行いた)',
     wrong:'京都[きょうと]へ行[い]いた。',
     right:'京都[きょうと]へ==行[い]った==。',
     reason:'Just like its て-form (行[い]って), **行[い]く → 行[い]った** is the one irregular く-verb.',
    },
    {
     kind:'error',
     badge:'Keep voiced だ for む・ぶ・ぬ・ぐ',
     wrong:'水[みず]を飲[の]んた / 泳[およ]ぎた',
     right:'水[みず]を==飲[の]んだ== / ==泳[およ]いだ==',
     reason:'Verbs ending in む・ぶ・ぬ take **んだ** (飲[の]んだ) and ぐ verbs take **いだ** (泳[およ]いだ)—voiced **だ**, not た.',
    },
   ],
  },
  writing:{
   heading:'Try writing two casual past sentences using the た-form.',
   prompt:'Write 2 casual past sentences for a friend using the た-form (try using む/ぶ/く/う/行[い]く verbs).',
   aids:[
    {ja:'行[い]った',meaning:'went'},
    {ja:'買[か]った',meaning:'bought'},
    {ja:'飲[の]んだ',meaning:'drank'},
    {ja:'食[た]べた',meaning:'ate'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Forms た accurately across sound groups (った/んだ/いた/いだ/した).',
    'Applies the exceptions 行[い]った and 来[き]た cleanly.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Shortcut',value:'From て-form: て→==た== · で→==だ==',isJa:true},
    {key:'う/つ/る',value:'→ ==った== (買[か]った) · 行[い]く→==行[い]った==',isJa:true},
    {key:'む/ぶ/ぬ',value:'→ ==んだ== (飲[の]んだ・読[よ]んだ)',isJa:true},
    {key:'く / ぐ / す',value:'==いた== · ==いだ== · ==した==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Watch **行[い]く → 行[い]った** (never 行[い]いた), **来[く]る → 来[き]た**, and voiced **だ** in **飲[の]んだ / 泳[およ]いだ**.',
   reminder:{ja:'昨日[きのう]、友達[ともだち]とすしを==食[た]べた==よ。',translation:'I ate sushi with a friend yesterday.'},
   relatedTitle:'Grammar built on た',
   related:[
    {ja:'V たことがある',meaning:'have done V before'},
    {ja:'V たり、V たりする',meaning:'do things like … and …'},
    {ja:'V た後[あと]で',meaning:'after doing V'},
   ],
  },
  practiceLead:'Mirror the て-form rules (て→た, で→だ), watching 行[い]った and the voiced んだ/いだ endings.',
 },

 G074:{
  id:'G074',
  strandLabel:'Sentence Patterns · Plain Copula だ',
  meaning:{
   heading:'Close plain-style noun and な-adjective sentences with だ.',
   lead:'**だ** is the plain equivalent of **です** for **nouns** and **な-adjectives**. You will use it with close friends, in diaries, and inside key polite patterns like **〜だと思[おも]います** (“I think that …”).',
   beforeAfter:{
    beforeLabel:'Polite style (N です)',
    beforeText:'明日[あした]は休[やす]みです。',
    beforeIsJapanese:true,
    beforeSub:'Tomorrow is a day off. (Polite)',
    afterLabel:'Plain style (です → だ)',
    afterJa:'明日[あした]は休[やす]み==だ==。',
    afterSub:'Tomorrow’s a day off! (Casual / diary)',
   },
   breakdownTitle:'All four plain forms (普通形[ふつうけい]) for nouns & な-adjectives',
   tokens:[
    {ja:'休[やす]み==だ==',role:'Present +',literal:'is a day off',focus:true},
    {ja:'休[やす]み==じゃない==',role:'Present −',literal:'is not a day off'},
    {ja:'休[やす]み==だった==',role:'Past +',literal:'was a day off'},
    {ja:'休[やす]み==じゃなかった==',role:'Past −',literal:'was not a day off'},
   ],
  },
  formation:{
   heading:'Change です to だ only for nouns and な-adjectives.',
   lead:'This is the #1 beginner slip: **い-adjectives never take だ!** The plain form of 高[たか]いです is simply **高[たか]い** on its own (never 高[たか]いだ).',
   chainTitle:'Polite → plain (Nouns & な-adjectives)',
   chainKind:'transform',
   steps:[
    {form:'N / な-adj + です',label:'雨[あめ]です / 静[しず]かです'},
    {form:'N / な-adj + ==だ==',label:'雨[あめ]だ / 静[しず]かだ',focus:true},
   ],
   tables:[
    {
     heading:'4-form chart: Polite vs Plain (Nouns & な-adjectives)',
     headers:['Form','Polite','Plain (普通形[ふつうけい])'],
     rows:[
      {cells:['Present affirmative','休[やす]みです','休[やす]み==だ=='],jaCols:[1,2]},
      {cells:['Present negative','休[やす]みじゃありません','休[やす]み==じゃない=='],jaCols:[1,2]},
      {cells:['Past affirmative','休[やす]みでした','休[やす]み==だった=='],jaCols:[1,2]},
      {cells:['Past negative','休[やす]みじゃありませんでした','休[やす]み==じゃなかった=='],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、暇[ひま]？',translation:'Free tomorrow?'},
    {speaker:'B',ja:'うん、明日[あした]は休[やす]み==だ==よ！',translation:'Yep, tomorrow’s my day off!'},
   ],
  },
  examples:{
   heading:'When to keep だ and when to drop it in conversation.',
   lead:'In casual questions, **drop だ** and just raise your tone (**明日[あした]、休[やす]み？**, never 休[やす]みだか？). Inside **〜だと思[おも]います** (“I think …”), however, **だ is required**!',
   sentence:{
    label:'Sentence · Inside a polite opinion',
    ja:'明日[あした]は雨[あめ]==だ==と思[おも]います。',
    translation:'I think it will rain tomorrow.',
    note:'Even though the full sentence ends politely (思[おも]います), the noun right before と takes plain だ.',
   },
   dialogue:{
    label:'Dialogue · Casual chat',
    turns:[
     {speaker:'A',ja:'あ、これ、山田[やまだ]さんの傘[かさ]？',translation:'Oh, is this Yamada’s umbrella?'},
     {speaker:'B',ja:'ううん、それ、私[わたし]の==だ==よ。',translation:'Nope, that one’s mine.'},
    ],
    note:'Adding よ after だ (だよ) softens the ending so it sounds friendly and conversational.',
   },
   reading:{
    label:'Short reading · Diary entry',
    ja:'今日[きょう]は日曜日[にちようび]==だ==。天気[てんき]もいいし、公園[こうえん]も静[しず]か==だ==。明日[あした]からまた仕事[しごと]==だ==から、今日[きょう]はゆっくり休[やす]もう。',
    translation:'Today is Sunday. The weather is nice and the park is quiet too. Since work starts again tomorrow, I’ll take it easy today.',
    note:'Diaries, notes, and articles routinely use plain style with だ.',
   },
   comparison:{
    heading:'Plain style: Nouns / な-adjectives (uses だ) vs い-adjectives (no だ)',
    leftLabel:'Nouns & な-adjectives',
    rightLabel:'い-adjectives',
    rows:[
     {aspect:'Present +',left:'学生[がくせい]==だ== / 静[しず]か==だ==',right:'高[たか]い（**no だ!**）',ja:true},
     {aspect:'Present −',left:'学生[がくせい]==じゃない==',right:'高[たか]==くない==',ja:true},
     {aspect:'Past +',left:'学生[がくせい]==だった==',right:'高[たか]==かった==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'い-adjectives never take だ!',
     wrong:'このケーキはおいしいだ。',
     right:'このケーキは==おいしい==。',
     reason:'Never place だ after an い-adjective—plain style simply drops です (**おいしい**).',
    },
    {
     kind:'boundary',
     badge:'Drop だ in casual questions',
     wrong:'明日[あした]は休[やす]みだ？',
     right:'明日[あした]は==休[やす]み？==',
     reason:'When asking a casual question with a noun or な-adjective, drop **だ** and raise your intonation (**休[やす]み？** / **暇[ひま]？**).',
    },
   ],
  },
  writing:{
   heading:'Try writing a short diary entry in plain style with だ.',
   prompt:'Write 2 plain-style sentences using だ (try 1 noun and 1 な-adjective, or use 〜だと思[おも]います).',
   aids:[
    {ja:'〜だ',meaning:'is (plain)'},
    {ja:'〜だよ',meaning:'is … you know (casual)'},
    {ja:'〜じゃない',meaning:'is not (plain)'},
    {ja:'〜だと思[おも]います',meaning:'I think …'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses だ strictly with nouns or な-adjectives.',
    'Does not attach だ to い-adjectives or casual questions.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Present +',value:'N / な-adj + ==だ==',isJa:true},
    {key:'Present −',value:'N / な-adj + ==じゃない==',isJa:true},
    {key:'Past + / −',value:'==だった== / ==じゃなかった==',isJa:true},
    {key:'With 思[おも]う',value:'N / な-adj + ==だ==と思[おも]います',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**だ is only for nouns and な-adjectives**—never attach だ to an **い-adjective** (**おいしいだ** is wrong!) or a verb.',
   reminder:{ja:'明日[あした]は雨[あめ]==だ==と思[おも]います。',translation:'I think it will rain tomorrow.'},
   relatedTitle:'Patterns using plain style',
   related:[
    {ja:'〜と思[おも]います',meaning:'I think that …'},
    {ja:'〜と言[い]いました',meaning:'said that …'},
    {ja:'V る / V ない / V た',meaning:'plain verb forms'},
   ],
  },
  practiceLead:'Use だ only for plain nouns and な-adjectives, and keep い-adjectives and casual questions free of だ.',
 },
};
