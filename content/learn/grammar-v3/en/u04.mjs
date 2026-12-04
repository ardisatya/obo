export default {
 G019:{
  id:'G019',
  strandLabel:'Verbs · Polite Form',
  meaning:{
   heading:'Express habits and future plans politely with ～ます.',
   lead:'The **～ます** form is the everyday polite verb ending in Japanese. One single form covers both **regular habits** (“I study every day”) and **future actions** (“I will go tomorrow”).',
   beforeAfter:{
    beforeLabel:'Dictionary form (casual)',
    beforeText:'毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]する。',
    beforeIsJapanese:true,
    beforeSub:'I study Japanese every day. (Casual / with friends)',
    afterLabel:'Polite form (～ます)',
    afterJa:'毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]==します==。',
    afterSub:'I study Japanese every day. (Polite & clear)',
   },
   breakdownTitle:'One form, two time frames · time words clarify which',
   tokens:[
    {ja:'毎朝[まいあさ]、走[はし]==ります==',role:'Habit / routine',literal:'run every morning',focus:true},
    {ja:'明日[あした]、行[い]==きます==',role:'Future plan',literal:'will go tomorrow',focus:true},
   ],
  },
  formation:{
   heading:'Learn how the three verb groups step into ～ます.',
   lead:'Most beginner materials teach verbs straight in their **～ます** form so you can speak right away. When converting from dictionary form, follow the three clean rules below.',
   chainTitle:'Dictionary form → ～ます form',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'食[た]べる / 飲[の]む'},
    {form:'～ます stem',label:'食[た]べ / 飲[の]み'},
    {form:'==〜ます==',label:'Polite non-past',focus:true},
   ],
   tables:[
    {
     heading:'Three verb groups into ～ます',
     headers:['Group','Rule','Examples','Meaning'],
     rows:[
      {cells:['Group 1 (Godan)','u-sound → i-sound + ==ます==','飲[の]む → 飲[の]み==ます== / 書[か]く → 書[か]き==ます==','drink / write'],jaCols:[2]},
      {cells:['Group 2 (Ichidan)','Drop る + ==ます==','食[た]べる → 食[た]べ==ます== / 見[み]る → 見[み]==ます==','eat / watch'],jaCols:[2]},
      {cells:['Group 3 (Irregular)','Memorize two verbs','する → ==します== / 来[く]る → ==来[き]ます==','do / come'],jaCols:[2],badge:{text:'Memorize',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、学校[がっこう]へ行[い]==きます==か。',translation:'Are you going to school tomorrow?'},
    {speaker:'B',ja:'はい、行[い]==きます==。',translation:'Yes, I am.'},
   ],
  },
  examples:{
   heading:'Time context separates habits from upcoming plans.',
   lead:'Japanese has no separate helper word for “will”—context words like **毎日[まいにち]** (“every day”) or **明日[あした]** (“tomorrow”) instantly tell the listener which you mean.',
   sentence:{
    label:'Sentence · Daily habit',
    ja:'毎朝[まいあさ]、六時[ろくじ]に起[お]==きます==。',
    translation:'I wake up at six every morning.',
    note:'毎朝[まいあさ] signals that 起[お]きます describes an ongoing daily habit.',
   },
   dialogue:{
    label:'Dialogue · Weekend plans',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]は何[なに]を==します==か。',translation:'What will you do on Sunday?'},
     {speaker:'B',ja:'友達[ともだち]と映画[えいが]を見[み]==ます==。',translation:'I’ll watch a movie with a friend.'},
    ],
    note:'Here 見[み]ます expresses a future plan (“will watch”).',
   },
   reading:{
    label:'Short reading · A workday routine',
    ja:'私[わたし]は朝[あさ]七時[しちじ]に家[いえ]を出[で]==ます==。九時[くじ]から五時[ごじ]まで会社[かいしゃ]で働[はたら]==きます==。夜[よる]は家[いえ]で本[ほん]を読[よ]==みます==。',
    translation:'I leave home at seven in the morning. I work at the office from nine to five. At night I read books at home.',
    note:'Every polite verb sits firmly at the very end of its sentence.',
   },
   comparison:{
    heading:'Habit / Future (～ます) vs Happening right now (～ています)',
    leftLabel:'V ます',
    rightLabel:'V ています',
    rows:[
     {aspect:'Meaning',left:'**Routine habit** or **future plan**',right:'Action **in progress right now**'},
     {aspect:'Example',left:'今[いま]からコーヒーを飲[の]==みます==。',right:'今[いま]、コーヒーを飲[の]==んでいます==。',ja:true},
     {aspect:'Translation',left:'I’m about to drink coffee.',right:'I am drinking coffee right now.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never add です after ～ます',
     wrong:'本[ほん]を読[よ]みますです。',
     right:'本[ほん]を読[よ]==みます==。',
     reason:'～ます already makes the verb polite—never stack です behind it.',
    },
    {
     kind:'boundary',
     badge:'Watch deceptive Group 1 verbs (帰る)',
     wrong:'家[いえ]へ帰[かえ]ます。',
     right:'家[いえ]へ帰[かえ]==ります==。',
     reason:'Even though 帰[かえ]る (“return home”) ends in る, it is a Group 1 verb, so its polite form is **帰[かえ]ります**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two polite sentences with ～ます.',
   prompt:'Write 1 sentence about a daily habit and 1 sentence about a plan for tomorrow or the weekend using ～ます.',
   aids:[
    {ja:'毎朝[まいあさ]',meaning:'every morning'},
    {ja:'明日[あした]',meaning:'tomorrow'},
    {ja:'勉強[べんきょう]します',meaning:'study'},
    {ja:'行[い]きます',meaning:'go'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Each sentence ends cleanly with a ～ます verb and no extra です.',
    'Includes clear time context showing habit or future plan.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Meaning',value:'Daily habits & future plans'},
    {key:'Group 1',value:'u → i + ==ます== (飲[の]み==ます==)',isJa:true},
    {key:'Group 2',value:'drop る + ==ます== (食[た]べ==ます==)',isJa:true},
    {key:'Group 3',value:'する→==します== · 来[く]る→==来[き]ます==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never put **です** after ～ます, and use **～ています** (not ～ます) for actions happening right this second.',
   reminder:{ja:'毎日[まいにち]、日本語[にほんご]を勉強[べんきょう]==します==。',translation:'I study Japanese every day.'},
   relatedTitle:'Core ～ます family',
   related:[
    {ja:'V ません',meaning:'polite negative'},
    {ja:'V ました',meaning:'polite past'},
    {ja:'V ませんでした',meaning:'polite past negative'},
   ],
  },
  practiceLead:'Verify the verb group conversion into ～ます and make sure です is never stacked after it.',
 },

 G020:{
  id:'G020',
  strandLabel:'Verbs · Polite Negative',
  meaning:{
   heading:'Say you “do not” or “will not” do something politely.',
   lead:'To make any polite verb negative, simply swap **ます** at the end for **ません**. It works identically across every verb group with zero exceptions.',
   beforeAfter:{
    beforeLabel:'Polite affirmative (～ます)',
    beforeText:'お酒[さけ]を飲[の]みます。',
    beforeIsJapanese:true,
    beforeSub:'I drink alcohol.',
    afterLabel:'Swap ます → ません',
    afterJa:'お酒[さけ]を飲[の]==みません==。',
    afterSub:'I do not drink alcohol.',
   },
   breakdownTitle:'Sentence breakdown · the verb stem stays untouched',
   tokens:[
    {ja:'お酒[さけ]を',role:'Direct object',literal:'alcohol'},
    {ja:'飲[の]み',role:'Verb stem (unchanged)',literal:'drink'},
    {ja:'==ません==',role:'Polite negative',literal:'do not / will not',focus:true},
   ],
  },
  formation:{
   heading:'Just replace ます with ません at the end.',
   lead:'Group 1, Group 2, or Group 3—once you know the **～ます** form, the negative is 100% regular: **ます → ません**.',
   chainTitle:'Affirmative → negative',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'Polite affirmative'},
    {form:'V ==ません==',label:'Polite negative',focus:true},
   ],
   tables:[
    {
     heading:'Converting ～ます → ～ません',
     headers:['Affirmative','Negative','Negative meaning'],
     rows:[
      {cells:['食[た]べます','食[た]べ==ません==','do not eat'],jaCols:[0,1]},
      {cells:['行[い]きます','行[い]き==ません==','do not go'],jaCols:[0,1]},
      {cells:['します','し==ません==','do not do'],jaCols:[0,1]},
      {cells:['来[き]ます','来[き]==ません==','do not come'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'朝[あさ]ごはんを食[た]べますか。',translation:'Do you eat breakfast?'},
    {speaker:'B',ja:'いいえ、あまり食[た]べ==ません==。',translation:'No, I don’t really eat breakfast.'},
   ],
  },
  examples:{
   heading:'Natural for personal habits and polite declines.',
   lead:'Pair **～ません** with adverbs like **あまり** (“not very much / rarely”) or **全然[ぜんぜん]** (“not at all”) to sound natural and nuanced.',
   sentence:{
    label:'Sentence · Personal habit',
    ja:'私[わたし]はたばこを吸[す]==いません==。',
    translation:'I do not smoke.',
    note:'Clean, polite, and direct for stating personal habits.',
   },
   dialogue:{
    label:'Dialogue · Turning down an invitation',
    turns:[
     {speaker:'A',ja:'明日[あした]、パーティーに行[い]きますか。',translation:'Are you going to the party tomorrow?'},
     {speaker:'B',ja:'すみません、仕事[しごと]がありますから、行[い]き==ません==。',translation:'Sorry, I have work, so I won’t be going.'},
    ],
    note:'Giving a short reason before ～ません softens a refusal naturally.',
   },
   reading:{
    label:'Short reading · Healthy habits',
    ja:'私[わたし]は夜[よる]おそくに甘[あま]い物[もの]を食[た]べ==ません==。テレビもあまり見[み]==ません==。そのかわり、毎日[まいにち]三十分[さんじゅっぷん]歩[ある]きます。',
    translation:'I don’t eat sweets late at night. I don’t watch much TV either. Instead, I walk for 30 minutes every day.',
    note:'Notice how あまり always pairs with a negative ending (～ません).',
   },
   comparison:{
    heading:'V ません (verbs) vs N ではありません (nouns)',
    leftLabel:'V ません',
    rightLabel:'N ではありません',
    rows:[
     {aspect:'Negates',left:'**Actions / verbs** (don’t eat, won’t go)',right:'**Nouns / identity** (not a teacher, not a book)'},
     {aspect:'Example',left:'肉[にく]を食[た]べ==ません==。',right:'先生[せんせい]==ではありません==。',ja:true},
     {aspect:'Do not mix',left:'Never 食[た]べではありません',right:'Never 先生[せんせい]ません'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ありません for verbs',
     wrong:'コーヒーを飲[の]みありません。',
     right:'コーヒーを飲[の]==みません==。',
     reason:'Action verbs always negate with **～ません**, not ありません (except あります itself → ありません).',
    },
    {
     kind:'boundary',
     badge:'あまり requires a negative verb',
     wrong:'テレビをあまり見[み]ます。',
     right:'テレビをあまり見[み]==ません==。',
     reason:'あまり (“not much / rarely”) must always close with a negative predicate like **～ません**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you don’t do.',
   prompt:'Write 2 sentences with ～ません: one habit you avoid and one thing you rarely do (using あまり).',
   aids:[
    {ja:'あまり',meaning:'not much / rarely'},
    {ja:'全然[ぜんぜん]',meaning:'not at all'},
    {ja:'飲[の]みません',meaning:'do not drink'},
    {ja:'見[み]ません',meaning:'do not watch'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Replaces ます with ません cleanly with no extra です.',
    'When using あまり or 全然[ぜんぜん], closes with negative ～ません.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Change',value:'V ます → V ==ません==',isJa:true},
    {key:'Meaning',value:'“Do not …” / “Will not …”'},
    {key:'Common pairs',value:'あまり / 全然[ぜんぜん] + V ==ません==',isJa:true},
    {key:'As question',value:'V ==ません==か (polite invitation)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never attach **です** after ～ません, and always pair **あまり / 全然[ぜんぜん]** with a negative verb ending.',
   reminder:{ja:'お酒[さけ]を飲[の]==みません==。',translation:'I do not drink alcohol.'},
   relatedTitle:'Other negative forms',
   related:[
    {ja:'V ませんでした',meaning:'did not (past)'},
    {ja:'N ではありません',meaning:'is not (nouns)'},
    {ja:'V ませんか',meaning:'won’t you …? (invite)'},
   ],
  },
  practiceLead:'Make sure polite verb negations cleanly change ます → ません and pair correctly with adverbs like あまり.',
 },

 G021:{
  id:'G021',
  strandLabel:'Particles',
  meaning:{
   heading:'Mark the direct object of an action.',
   lead:'While English puts the verb first (“drink coffee”), Japanese flips the order: **name the object first**, tag it with **the particle を**, and put the verb at the very end.',
   beforeAfter:{
    beforeLabel:'English word order',
    beforeText:'Drink ==coffee== at a cafe',
    beforeIsJapanese:false,
    beforeSub:'Verb first, direct object right after it.',
    afterLabel:'Japanese word order (with を)',
    afterJa:'カフェで==コーヒーを==飲[の]みます。',
    afterSub:'Object + を comes first; the verb always closes the sentence.',
   },
   breakdownTitle:'Where を sits alongside other particles',
   tokens:[
    {ja:'毎朝[まいあさ]',role:'Time',literal:'every morning'},
    {ja:'カフェで',role:'Place of action',literal:'at a cafe'},
    {ja:'コーヒーを',role:'Direct object · を',literal:'coffee',focus:true},
    {ja:'飲[の]みます。',role:'Verb',literal:'drink'},
   ],
  },
  formation:{
   heading:'Attach を right after the full object phrase.',
   lead:'Whether the object is a single word or a longer phrase like “a Japanese book”, **を always sits at the end of the object** right before the verb.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N (Object)',label:'Thing / target'},
    {form:'を',label:'Object marker',focus:true},
    {form:'V',label:'Action verb'},
   ],
   workedParts:['日本[にほん]語[ご]の本[ほん]','を','読[よ]みます。'],
   workedTranslation:'I read a Japanese book.',
   tables:[
    {
     heading:'Common N5 object + verb pairs',
     headers:['Activity','Example','Meaning'],
     rows:[
      {cells:['Eating / drinking','パン==を==食[た]べます','eat bread'],jaCols:[1]},
      {cells:['Reading / study','新聞[しんぶん]==を==読[よ]みます','read the newspaper'],jaCols:[1]},
      {cells:['Watching / music','音楽[おんがく]==を==聞[き]きます','listen to music'],jaCols:[1]},
      {cells:['Asking what','何[なに]==を==買[か]いますか','what will you buy?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昼[ひる]ごはんに何[なに]==を==食[た]べますか。',translation:'What are you eating for lunch?'},
    {speaker:'B',ja:'カレー==を==食[た]べます。',translation:'I’m eating curry.'},
   ],
  },
  examples:{
   heading:'See を in real sentences & keep particles straight.',
   lead:'Train your eye to spot the phrase right before を and connect it to the verb at the end. Also notice how it differs from で (place) and へ (destination) below.',
   sentence:{
    label:'Sentence · Object vs place',
    ja:'駅[えき]で新聞[しんぶん]==を==買[か]います。',
    translation:'I buy a newspaper at the station.',
    note:'駅[えき]で marks where the action happens; 新聞[しんぶん]を marks what gets bought.',
   },
   dialogue:{
    label:'Dialogue · Evening routine',
    turns:[
     {speaker:'A',ja:'いつも夜[よる]は何[なに]==を==しますか。',translation:'What do you usually do at night?'},
     {speaker:'B',ja:'テレビ==を==見[み]ます。それから、本[ほん]==を==読[よ]みます。',translation:'I watch TV. After that, I read a book.'},
    ],
    note:'Even the question word 何[なに] (“what”) takes を when asking for an object.',
   },
   reading:{
    label:'Short reading · Sunday plans',
    ja:'日曜日[にちようび]は公園[こうえん]で写真[しゃしん]==を==撮[と]ります。帰[かえ]りにスーパーで果物[くだもの]==を==買[か]います。',
    translation:'On Sundays I take photos in the park. On the way home, I buy fruit at the supermarket.',
    note:'Each action verb (撮[と]ります and 買[か]います) pairs with its own を-marked object.',
   },
   comparison:{
    heading:'Don’t mix them up · N + を vs N + で',
    leftLabel:'N + を',
    rightLabel:'N + で',
    rows:[
     {aspect:'Role',left:'**Object** receiving the action',right:'**Location** where the action happens'},
     {aspect:'Example',left:'コーヒー==を==飲[の]みます。',right:'喫茶店[きっさてん]==で==飲[の]みます。',ja:true},
     {aspect:'Meaning',left:'Drink coffee.',right:'Drink at a cafe.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong hiragana',
     wrong:'水[みず]お飲[の]みます。',
     right:'水[みず]==を==飲[の]みます。',
     reason:'Even though both are pronounced “o”, the object particle is always written **を**, never お.',
    },
    {
     kind:'boundary',
     badge:'Not for destinations',
     wrong:'学校[がっこう]を行[い]きます。',
     right:'学校[がっこう]==へ==行[い]きます。',
     reason:'Movement verbs like 行[い]きます and 来[き]ます take **へ** or **に** for destinations, not を.',
    },
   ],
  },
  writing:{
   heading:'Now try writing your own sentence.',
   prompt:'Describe one morning or evening habit using the particle を.',
   aids:[
    {ja:'本[ほん]',meaning:'book'},
    {ja:'音楽[おんがく]',meaning:'music'},
    {ja:'読[よ]みます',meaning:'read'},
    {ja:'聞[き]きます',meaning:'listen'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The object comes before the verb and is marked with を.',
    'The particle is written を (not お).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Formula',value:'N + ==を== + V',isJa:true},
    {key:'Reading',value:'pronounced “o” (written ==を==)'},
    {key:'Question',value:'何[なに]==を== V ますか',isJa:true},
   ],
   exceptionTitle:'Keep the boundary clear',
   exceptionBody:'Use を only for **direct objects**. Destinations take へ/に (**学校[がっこう]へ行[い]きます**), and places of action take で (**駅[えき]で買[か]います**).',
   reminder:{ja:'毎朝[まいあさ]コーヒー==を==飲[の]みます。',translation:'I drink coffee every morning.'},
   relatedTitle:'Particles that pair often with を',
   related:[
    {ja:'N で',meaning:'place of action'},
    {ja:'N に',meaning:'time / recipient'},
    {ja:'N へ',meaning:'destination'},
   ],
  },
  practiceLead:'Spot which noun is the direct object and make sure を sits right before the verb.',
 },

 G022:{
  id:'G022',
  strandLabel:'Particles · Place of Action',
  meaning:{
   heading:'Mark the location where an activity takes place with で.',
   lead:'The particle **で** means **“at / in”** specifically for **where an action happens**—studying at the library, eating at a restaurant, or buying bread at a shop.',
   beforeAfter:{
    beforeLabel:'Action with no location',
    beforeText:'日本語[にほんご]を勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'I study Japanese. (Where?)',
    afterLabel:'Add the place of action with で',
    afterJa:'図書館[としょかん]==で==日本語[にほんご]を勉強[べんきょう]します。',
    afterSub:'I study Japanese at the library.',
   },
   breakdownTitle:'Sentence breakdown · place of action comes before the object',
   tokens:[
    {ja:'図書館[としょかん]==で==',role:'Place of action',literal:'at the library',focus:true},
    {ja:'日本語[にほんご]を',role:'Direct object',literal:'Japanese'},
    {ja:'勉強[べんきょう]します',role:'Activity',literal:'study'},
   ],
  },
  formation:{
   heading:'Attach で right after the place name.',
   lead:'Whenever an **active event** (eating, reading, buying, working, playing, meeting) unfolds somewhere, mark that location with **で**—not に.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Place',label:'Where it happens'},
    {form:'==で==',label:'“At / in” (action)',focus:true},
    {form:'Object + V',label:'Activity'},
   ],
   workedParts:['デパート','==で==','シャツを買[か]いました。'],
   workedTranslation:'I bought a shirt at the department store.',
   tables:[
    {
     heading:'Everyday activities using Place + で',
     headers:['Activity','Example sentence','Meaning'],
     rows:[
      {cells:['Eating / drinking','食堂[しょくどう]==で==昼[ひる]ごはんを食[た]べます。','Eat lunch at the cafeteria.'],jaCols:[1]},
      {cells:['Studying / working','カフェ==で==仕事[しごと]をします。','Work at a café.'],jaCols:[1]},
      {cells:['Shopping','スーパー==で==牛乳[ぎゅうにゅう]を買[か]います。','Buy milk at the supermarket.'],jaCols:[1]},
      {cells:['Asking where','どこ==で==カメラを買[か]いましたか。','Where did you buy the camera?'],jaCols:[1],badge:{text:'Question',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつもどこ==で==勉強[べんきょう]しますか。',translation:'Where do you usually study?'},
    {speaker:'B',ja:'うち==で==勉強[べんきょう]します。',translation:'I study at home.'},
   ],
  },
  examples:{
   heading:'Picture the place as the “stage” where the action happens.',
   lead:'One easy mental check for **で**: if something is **actively happening** there (not just “existing” or “living”), pick **で**.',
   sentence:{
    label:'Sentence · Sports at the park',
    ja:'日曜日[にちようび]、公園[こうえん]==で==サッカーをします。',
    translation:'On Sundays I play soccer in the park.',
    note:'The park is the stage where soccer is played → 公園[こうえん]で.',
   },
   dialogue:{
    label:'Dialogue · Picking a lunch spot',
    turns:[
     {speaker:'A',ja:'今日[きょう]、どこ==で==昼[ひる]ごはんを食[た]べますか。',translation:'Where are you eating lunch today?'},
     {speaker:'B',ja:'駅[えき]の前[まえ]のレストラン==で==食[た]べましょう。',translation:'Let’s eat at the restaurant in front of the station.'},
    ],
    note:'To ask where an activity takes place, use どこ==で==.',
   },
   reading:{
    label:'Short reading · A relaxed Saturday',
    ja:'土曜日[どようび]は家[いえ]==で==映画[えいが]を見[み]ます。夕方[ゆうがた]は駅[えき]のスーパー==で==野菜[やさい]を買[か]って、キッチン==で==カレーを作[つく]ります。',
    translation:'On Saturday I watch movies at home. In the evening I buy vegetables at the station supermarket and make curry in the kitchen.',
    note:'All three places (家[いえ], スーパー, キッチン) host an activity → all take で.',
   },
   comparison:{
    heading:'Place + で (action) vs Place + に (existence / dwelling)',
    leftLabel:'Place + で',
    rightLabel:'Place + に',
    rows:[
     {aspect:'Verb type',left:'**Active verbs** (eat, buy, work, study)',right:'**Existence / residing** (います, あります, 住[す]みます)'},
     {aspect:'Example',left:'図書館[としょかん]==で==本[ほん]を読[よ]みます。',right:'図書館[としょかん]==に==本[ほん]があります。',ja:true},
     {aspect:'Meaning',left:'Read a book at the library.',right:'There are books in the library.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use で for actions, not に',
     wrong:'カフェに勉強[べんきょう]します。',
     right:'カフェ==で==勉強[べんきょう]します。',
     reason:'Studying is an activity happening in a place—it requires **で**, not に.',
    },
    {
     kind:'boundary',
     badge:'Existence still takes に',
     wrong:'部屋[へや]で猫[ねこ]がいます。',
     right:'部屋[へや]==に==猫[ねこ]がいます。',
     reason:'います and あります simply state existence (not an activity), so their location takes **に**.',
    },
   ],
  },
  writing:{
   heading:'Try describing where you do your daily activities.',
   prompt:'Write 2 sentences using Place + で about where you usually study, eat, or shop.',
   aids:[
    {ja:'家[いえ]で',meaning:'at home'},
    {ja:'カフェで',meaning:'at a café'},
    {ja:'スーパーで',meaning:'at the supermarket'},
    {ja:'買[か]います',meaning:'buy'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Each active location is marked with で (not に).',
    'Natural word order: Place で → Object を → Verb.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Place + ==で== + Action (V)',isJa:true},
    {key:'Role',value:'“At / in” (stage for an activity)'},
    {key:'Question',value:'どこ==で== 〜ますか',isJa:true},
    {key:'Contrast',value:'Existence (います/あります) → use に'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**で = where an action happens** (カフェで飲[の]みます), while **に = where something exists/lives** (東京[とうきょう]に住[す]みます / 部屋[へや]にいます).',
   reminder:{ja:'図書館[としょかん]==で==日本語[にほんご]を勉強[べんきょう]します。',translation:'I study Japanese at the library.'},
   relatedTitle:'Other roles of で',
   related:[
    {ja:'乗[の]り物[もの]で',meaning:'by vehicle / transport'},
    {ja:'道具[どうぐ]で',meaning:'using a tool'},
    {ja:'N に あります',meaning:'exists at location'},
   ],
  },
  practiceLead:'Check the verb: if an activity happens at the location, choose で; if it is existence or destination, choose に.',
 },

 G023:{
  id:'G023',
  strandLabel:'Particles · Recipient & Target',
  meaning:{
   heading:'Mark the recipient or target person of an action with に.',
   lead:'When you **give**, **call**, **teach**, **lend**, or **meet** someone, the person your action is directed toward is tagged with **に** (“to”).',
   beforeAfter:{
    beforeLabel:'Only the object is named',
    beforeText:'花[はな]をあげました。',
    beforeIsJapanese:true,
    beforeSub:'I gave flowers. (To whom?)',
    afterLabel:'Mark the recipient with に',
    afterJa:'母[はは]==に==花[はな]をあげました。',
    afterSub:'I gave flowers to my mother.',
   },
   breakdownTitle:'Sentence breakdown · recipient (に) + object (を) + verb',
   tokens:[
    {ja:'母[はは]==に==',role:'Recipient / target',literal:'to my mother',focus:true},
    {ja:'花[はな]を',role:'Thing given',literal:'flowers'},
    {ja:'あげました',role:'Directed verb',literal:'gave'},
   ],
  },
  formation:{
   heading:'Place Person + に before the direct object and verb.',
   lead:'Follow the arrow of the action: for verbs **aimed toward another person** (giving, teaching, calling, sending, meeting), that person always takes **に**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person (Target)',label:'Recipient / contact'},
    {form:'==に==',label:'“To”',focus:true},
    {form:'Object を + V',label:'Action'},
   ],
   workedParts:['友達[ともだち]','==に==','メールを送[おく]ります。'],
   workedTranslation:'I send an email to my friend.',
   tables:[
    {
     heading:'High-frequency N5 verbs paired with Person + に',
     headers:['Verb','Example','Meaning'],
     rows:[
      {cells:['あげます (give)','妹[いもうと]==に==プレゼントをあげます。','Give a present to my younger sister.'],jaCols:[1]},
      {cells:['教[おし]えます (teach/tell)','学生[がくせい]==に==日本語[にほんご]を教[おし]えます。','Teach Japanese to students.'],jaCols:[1]},
      {cells:['電話[でんわ]をかけます (call)','父[ちち]==に==電話[でんわ]をかけます。','Call my father.'],jaCols:[1]},
      {cells:['会[あ]います (meet)','駅[えき]で友達[ともだち]==に==会[あ]います。','Meet a friend at the station.'],jaCols:[1],badge:{text:'Watch out!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'誰[だれ]==に==手紙[てがみ]を書[か]きますか。',translation:'Who are you writing a letter to?'},
    {speaker:'B',ja:'国[くに]の家族[かぞく]==に==書[か]きます。',translation:'To my family back home.'},
   ],
  },
  examples:{
   heading:'Watch 会[あ]います and 電話[でんわ]します—both take に!',
   lead:'In English we say “meet a friend” or “call my dad” without a preposition, so learners often reach for を—but in Japanese, the target person always takes **に**.',
   sentence:{
    label:'Sentence · Meeting someone',
    ja:'明日[あした]、渋谷[しぶや]で友達[ともだち]==に==会[あ]います。',
    translation:'Tomorrow I’m meeting a friend in Shibuya.',
    note:'会[あ]います always marks the person you meet with **に** (never を).',
   },
   dialogue:{
    label:'Dialogue · Lending an item',
    turns:[
     {speaker:'A',ja:'その辞書[じしょ]、誰[だれ]==に==貸[か]しましたか。',translation:'Who did you lend that dictionary to?'},
     {speaker:'B',ja:'クラスメートのキムさん==に==貸[か]しました。',translation:'I lent it to my classmate Kim.'},
    ],
    note:'貸[か]します (“lend”) moves toward the recipient → キムさんに.',
   },
   reading:{
    label:'Short reading · Mother’s Day',
    ja:'昨日[きのう]は母[はは]の日[ひ]でした。私[わたし]は母[はは]==に==赤[あか]いカーネーションをあげました。夜[よる]は祖母[そぼ]==に==電話[でんわ]をかけました。',
    translation:'Yesterday was Mother’s Day. I gave my mother red carnations. At night I called my grandmother.',
    note:'Both giving a gift and making a call are directed toward a person → marked with に.',
   },
   comparison:{
    heading:'Person + に (directed to) vs Person + と (together with)',
    leftLabel:'Person + に',
    rightLabel:'Person + と',
    rows:[
     {aspect:'Direction',left:'Action **aimed at** that person',right:'Doing an action **together with** them'},
     {aspect:'Example',left:'友達[ともだち]==に==会[あ]います。',right:'友達[ともだち]==と==映画[えいが]を見[み]ます。',ja:true},
     {aspect:'Meaning',left:'Meet a friend.',right:'Watch a movie with a friend.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'会います takes に, never を',
     wrong:'友達[ともだち]を会[あ]います。',
     right:'友達[ともだち]==に==会[あ]います。',
     reason:'In Japanese, the person you meet is marked with **に** (or と), never を.',
    },
    {
     kind:'boundary',
     badge:'Calling someone takes に',
     wrong:'母[はは]を電話[でんわ]します。',
     right:'母[はは]==に==電話[でんわ]します。',
     reason:'電話[でんわ]します already carries “phone call”; the person you reach is the target, so use **に**.',
    },
   ],
  },
  writing:{
   heading:'Try writing about interacting with someone.',
   prompt:'Write 2 sentences using Person + に with verbs like あげます, 送[おく]ります, 電話[でんわ]します, or 会[あ]います.',
   aids:[
    {ja:'友達[ともだち]に',meaning:'to a friend'},
    {ja:'家族[かぞく]に',meaning:'to family'},
    {ja:'会[あ]います',meaning:'meet'},
    {ja:'メールを送[おく]ります',meaning:'send an email'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The recipient or contact person is marked with に (not を).',
    'Any physical item given or sent is marked with を.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Person + ==に== + (Object を) + V',isJa:true},
    {key:'Core verbs',value:'あげます・教[おし]えます・貸[か]します・送[おく]ります',isJa:true},
    {key:'Must remember',value:'==に==会[あ]います · ==に==電話[でんわ]します',isJa:true},
    {key:'Question',value:'誰[だれ]==に== 〜ますか',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never use **を** for people with **会[あ]います** or **電話[でんわ]します**—directed person targets always take **に**.',
   reminder:{ja:'友達[ともだち]==に==メールを送[おく]ります。',translation:'I send an email to my friend.'},
   relatedTitle:'Related person markers',
   related:[
    {ja:'Person に もらいます',meaning:'receive from (opposite direction)'},
    {ja:'Person と',meaning:'together with'},
    {ja:'N を',meaning:'direct object'},
   ],
  },
  practiceLead:'Spot who receives or is targeted by the action and mark them with に—especially with 会[あ]います, 電話[でんわ]します, あげます, and 教[おし]えます.',
 },

 G024:{
  id:'G024',
  strandLabel:'Particles · Frequency',
  meaning:{
   heading:'State how many times you do something per time period.',
   lead:'To say **“twice a week”** or **“three times a day”**, attach **に** right after the time span: **Period + に + Number of times**.',
   beforeAfter:{
    beforeLabel:'Count with no time period',
    beforeText:'映画[えいが]を二回[にかい]見[み]ます。',
    beforeIsJapanese:true,
    beforeSub:'I watch movies twice. (Over how long?)',
    afterLabel:'Add the period with に',
    afterJa:'一[いっ]か月[げつ]==に==二回[にかい]、映画[えいが]を見[み]ます。',
    afterSub:'I watch movies twice a month.',
   },
   breakdownTitle:'Sentence breakdown · period first (に), count second',
   tokens:[
    {ja:'一[いっ]か月[げつ]==に==',role:'Time period',literal:'per one month',focus:true},
    {ja:'二回[にかい]、',role:'Frequency (no particle)',literal:'twice',focus:true},
    {ja:'映画[えいが]を見[み]ます',role:'Activity',literal:'watch movies'},
   ],
  },
  formation:{
   heading:'Reverse English order: Period に first, count second.',
   lead:'English says “3 times a day”, but Japanese puts the **period first**, tags it with **に**, and puts the count right after (with no extra particle after 回[かい]).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Period (span)',label:'一日[いちにち] / 一週間[いっしゅうかん] / 一[いっ]か月[げつ]'},
    {form:'==に==',label:'“Per / in”',focus:true},
    {form:'Number + 回[かい]',label:'How many times'},
   ],
   workedParts:['一週間[いっしゅうかん]','==に==','三回[さんかい]泳[およ]ぎます。'],
   workedTranslation:'I swim three times a week.',
   tables:[
    {
     heading:'Everyday frequency phrases',
     headers:['Period','Frequency phrase','Meaning'],
     rows:[
      {cells:['Per day','一日[いちにち]==に==三回[さんかい]','three times a day'],jaCols:[1]},
      {cells:['Per week','一週間[いっしゅうかん]==に==二回[にかい]','twice a week'],jaCols:[1]},
      {cells:['Per month','一[いっ]か月[げつ]==に==一回[いっかい]','once a month'],jaCols:[1]},
      {cells:['Per year','一年[いちねん]==に==二回[にかい]','twice a year'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'一週間[いっしゅうかん]==に==何回[なんかい]運動[うんどう]しますか。',translation:'How many times a week do you exercise?'},
    {speaker:'B',ja:'一週間[いっしゅうかん]==に==三回[さんかい]ぐらいします。',translation:'About three times a week.'},
   ],
  },
  examples:{
   heading:'Useful for hobbies, medicine labels, and routines.',
   lead:'Beyond **〜回[かい]** (“times”), **Period + に** works with any counter—like “three books a month” (一[いっ]か月[げつ]==に==三冊[さんさつ]).',
   sentence:{
    label:'Sentence · Medicine dosage',
    ja:'この薬[くすり]は一日[いちにち]==に==三回[さんかい]飲[の]みます。',
    translation:'Take this medicine three times a day.',
    note:'A classic phrase you will see at every pharmacy and clinic in Japan.',
   },
   dialogue:{
    label:'Dialogue · Visiting home',
    turns:[
     {speaker:'A',ja:'一年[いちねん]==に==何回[なんかい]国[くに]へ帰[かえ]りますか。',translation:'How many times a year do you go back to your home country?'},
     {speaker:'B',ja:'一年[いちねん]==に==一回[いっかい]帰[かえ]ります。',translation:'I go back once a year.'},
    ],
    note:'The question form is completely regular: Period + に + 何回[なんかい].',
   },
   reading:{
    label:'Short reading · Fitness & reading routine',
    ja:'私[わたし]は一週間[いっしゅうかん]==に==二回[にかい]、ジムへ行[い]きます。そして、一[いっ]か月[げつ]==に==三冊[さんさつ]ぐらい本[ほん]を読[よ]みます。',
    translation:'I go to the gym twice a week. And I read about three books a month.',
    note:'Notice that counters like 二回[にかい] and 三冊[さんさつ] need no particle (no を or に) after them.',
   },
   comparison:{
    heading:'English order vs Japanese order',
    leftLabel:'English (Count first)',
    rightLabel:'Japanese (Period first)',
    rows:[
     {aspect:'Order',left:'Count first → then “per period”',right:'**Period + に first → then count**'},
     {aspect:'Example 1',left:'3 times a day',right:'一日[いちにち]==に==三回[さんかい]',ja:false},
     {aspect:'Example 2',left:'2 times a week',right:'一週間[いっしゅうかん]==に==二回[にかい]',ja:false},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Reversed order',
     wrong:'三回[さんかい]に一日[いちにち]飲[の]みます。',
     right:'一日[いちにち]==に==三回[さんかい]飲[の]みます。',
     reason:'The time span (一日[いちにち]) always comes before **に**, and the count (三回[さんかい]) comes after **に**.',
    },
    {
     kind:'boundary',
     badge:'No を after 回',
     wrong:'一週間[いっしゅうかん]に二回[にかい]を走[はし]ります。',
     right:'一週間[いっしゅうかん]==に==二回[にかい]走[はし]ります。',
     reason:'Frequency counters like 二回[にかい] act like adverbs—connect them straight to the verb without を.',
    },
   ],
  },
  writing:{
   heading:'Try describing how often you do your hobbies.',
   prompt:'Write 2 sentences using Period + に + Number回[かい] about how often you exercise, study, or call family.',
   aids:[
    {ja:'一日[いちにち]に',meaning:'per day'},
    {ja:'一週間[いっしゅうかん]に',meaning:'per week'},
    {ja:'一[いっ]か月[げつ]に',meaning:'per month'},
    {ja:'〜回[かい]',meaning:'… times'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places Period + に first, followed by the count.',
    'Does not insert を after the frequency counter (〜回[かい]).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Period + ==に== + Number回[かい]',isJa:true},
    {key:'Daily',value:'一日[いちにち]==に==三回[さんかい] (3x a day)',isJa:true},
    {key:'Weekly',value:'一週間[いっしゅうかん]==に==二回[にかい]',isJa:true},
    {key:'Question',value:'一週間[いっしゅうかん]==に==何回[なんかい]',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always put the **period first** (**一日[いちにち]に三回[さんかい]**), and never place **を** after 回[かい].',
   reminder:{ja:'一週間[いっしゅうかん]==に==二回[にかい]、ジムへ行[い]きます。',translation:'I go to the gym twice a week.'},
   relatedTitle:'Other frequency words',
   related:[
    {ja:'毎日[まいにち]・毎週[まいしゅう]',meaning:'every day / every week'},
    {ja:'ときどき',meaning:'sometimes'},
    {ja:'あまり 〜ません',meaning:'rarely'},
   ],
  },
  practiceLead:'Check that the order is always Period + に + Count, with no extra particle after the counter.',
 },

 G025:{
  id:'G025',
  strandLabel:'Question Words · Time',
  meaning:{
   heading:'Separate いつ (“when”) from 何時[なんじ] (“what time”).',
   lead:'Both ask about time, but at different zoom levels: **いつ** asks broadly (day, date, month, season) and **never takes に**, while **何時[なんじ]** asks for the **exact clock hour** and takes **に** before an action verb.',
   beforeAfter:{
    beforeLabel:'Broad time question (いつ)',
    beforeText:'==いつ==日本[にほん]へ来[き]ましたか。',
    beforeIsJapanese:true,
    beforeSub:'When did you come to Japan? (Month/year works)',
    afterLabel:'Specific clock-time question (何時[なんじ]に)',
    afterJa:'明日[あした]、==何時[なんじ]に==会[あ]いますか。',
    afterSub:'What time are we meeting tomorrow?',
   },
   breakdownTitle:'Core contrast · time scale & particle に',
   tokens:[
    {ja:'==いつ== (no に)',role:'Broad time',literal:'when?',focus:true},
    {ja:'==何時[なんじ]に== + V',role:'Action clock time',literal:'at what time?',focus:true},
    {ja:'今[いま]、==何時[なんじ]==ですか',role:'Current clock time',literal:'what time is it now?'},
   ],
  },
  formation:{
   heading:'Remember the particle split: いつ takes no に; 何時[なんじ] takes に before verbs.',
   lead:'Simple rule to lock in: **いつ never takes に**, though it pairs freely with **から** or **まで** (いつから = from when). **何時[なんじ]**, on the other hand, requires **に** when asking what time an action happens.',
   chainTitle:'Pattern comparison & aligned example',
   chainKind:'compare',
   steps:[
    {form:'==いつ== + V ますか',label:'When (no に)',focus:true},
    {form:'==何時[なんじ]に== + V ますか',label:'At what time (with に)',focus:true},
   ],
   workedParts:['==いつ==東京[とうきょう]へ行[い]きますか。','==何時[なんじ]に==出[で]ますか。'],
   workedTranslation:'When are you going to Tokyo? What time are you leaving?',
   tables:[
    {
     heading:'Picking the right time question word',
     headers:['What you want to know','Question word','Example','Sample answer'],
     rows:[
      {cells:['General time (date/month/year)','==いつ==','誕生日[たんじょうび]は==いつ==ですか。','五月[ごがつ]三日[みっか]です。'],jaCols:[1,2,3]},
      {cells:['Clock time of an action','==何時[なんじ]に==','==何時[なんじ]に==起[お]きますか。','七時[しちじ]に起[お]きます。'],jaCols:[1,2,3],badge:{text:'Use に',tone:'mint'}},
      {cells:['Day of the week','何曜日[なんようび]','テストは==何曜日[なんようび]==ですか。','金曜日[きんようび]です。'],jaCols:[1,2,3]},
      {cells:['From / until when','==いつから / いつまで==','休[やす]みは==いつまで==ですか。','日曜日[にちようび]までです。'],jaCols:[1,2,3]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==いつ==京都[きょうと]へ行[い]きますか。',translation:'When are you going to Kyoto?'},
    {speaker:'B',ja:'来週[らいしゅう]の土曜日[どようび]に行[い]きます。朝[あさ]八時[はちじ]に出[で]ます。',translation:'Next Saturday. I leave at 8 in the morning.'},
   ],
  },
  examples:{
   heading:'They often work as a pair when making plans.',
   lead:'First you ask **いつ** to pick the day, then you follow up with **何時[なんじ]に** to lock in the exact hour.',
   sentence:{
    label:'Sentence · Asking a general start time',
    ja:'夏休[なつやす]みは==いつ==から始[はじ]まりますか。',
    translation:'When does summer vacation start?',
    note:'While いつ never takes に, いつから and いつまで are completely natural.',
   },
   dialogue:{
    label:'Dialogue · Making dinner plans',
    turns:[
     {speaker:'A',ja:'==いつ==食事[しょくじ]に行[い]きましょうか。',translation:'When should we go out to eat?'},
     {speaker:'B',ja:'金曜日[きんようび]はどうですか。==何時[なんじ]に==会[あ]いましょうか。',translation:'How about Friday? What time shall we meet?'},
    ],
    note:'First question picks the day (いつ); second question narrows down the clock time (何時[なんじ]に).',
   },
   reading:{
    label:'Short reading · Quick interview',
    ja:'A：「==いつ==日本[にほん]へ来[き]ましたか。」\nB：「去年[きょねん]の四月[しがつ]に来[き]ました。」\nA：「毎日[まいにち]、==何時[なんじ]に==学校[がっこう]へ行[い]きますか。」\nB：「八時[はちじ]半[はん]に行[い]きます。」',
    translation:'A: “When did you come to Japan?”\nB: “Last April.”\nA: “What time do you go to school every day?”\nB: “At 8:30.”',
    note:'Compare いつ (no に) with 何時[なんじ]に (takes に right before the action).',
   },
   comparison:{
    heading:'いつ vs 何時[なんじ]',
    leftLabel:'いつ (“when”)',
    rightLabel:'何時[なんじ] (“what time”)',
    rows:[
     {aspect:'Expected answer',left:'Day, date, month, year, or season',right:'**A specific clock hour**'},
     {aspect:'Particle に',left:'**Never** (never say いつに)',right:'**Required に** before verbs (何時[なんじ]==に==)'},
     {aspect:'Example',left:'==いつ==帰[かえ]りますか。',right:'==何時[なんじ]に==帰[かえ]りますか。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never say いつに',
     wrong:'いつに東京[とうきょう]へ行[い]きますか。',
     right:'==いつ==東京[とうきょう]へ行[い]きますか。',
     reason:'いつ never takes the particle に—connect it straight to the rest of the sentence.',
    },
    {
     kind:'error',
     badge:'Missing に after 何時 + verb',
     wrong:'何時[なんじ]寝[ね]ますか。',
     right:'==何時[なんじ]に==寝[ね]ますか。',
     reason:'When asking what time an action happens, attach **に** after 何時[なんじ] (unlike asking current time: 今[いま]何時[なんじ]ですか).',
    },
   ],
  },
  writing:{
   heading:'Try writing two complementary time questions.',
   prompt:'Write 1 broad question using いつ and 1 clock-time question using 何時[なんじ]に.',
   aids:[
    {ja:'いつ',meaning:'when (no に)'},
    {ja:'何時[なんじ]に',meaning:'at what time'},
    {ja:'行[い]きますか',meaning:'go?'},
    {ja:'起[お]きますか',meaning:'wake up?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'いつ appears without the particle に.',
    '何時[なんじ] includes に when paired with an action verb.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'When (broad)',value:'==いつ== (never with に)',isJa:true},
    {key:'Action time',value:'==何時[なんじ]に== + V ますか',isJa:true},
    {key:'Current time',value:'今[いま]、==何時[なんじ]==ですか',isJa:true},
    {key:'Boundaries',value:'==いつから== / ==いつまで== (OK)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**いつ** never takes **に** (**いつ来[き]ましたか**), whereas **何時[なんじ]** requires **に** before an action verb (**何時[なんじ]に起[お]きますか**).',
   reminder:{ja:'==いつ==日本[にほん]へ来[き]ましたか。',translation:'When did you come to Japan?'},
   relatedTitle:'Other time question words',
   related:[
    {ja:'何曜日[なんようび]',meaning:'what day of the week'},
    {ja:'何月[なんがつ]何日[なんにち]',meaning:'what month and date'},
    {ja:'何時[なんじ]ごろ',meaning:'around what time'},
   ],
  },
  practiceLead:'Check whether the question asks broadly (いつ without に) or for an exact clock hour of an action (何時[なんじ]に).',
 },
};
