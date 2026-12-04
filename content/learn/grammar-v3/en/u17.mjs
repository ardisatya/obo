export default {
 G109:{
  id:'G109',
  strandLabel:'Noun Modification · V る + Noun',
  meaning:{
   heading:'Describe a noun with a verb clause (“the book I will read”) using V る + N.',
   lead:'English places relative clauses after the noun with “that/which/who” (**“the book that I’ll read tomorrow”**). Japanese has **no “that/who” word**—simply put the **plain-form verb clause** directly **in front of the noun**!',
   beforeAfter:{
    beforeLabel:'English order (Noun + “that” + Verb)',
    beforeText:'The book ==that I will read tomorrow==',
    beforeIsJapanese:false,
    beforeSub:'Noun first, description second.',
    afterLabel:'Japanese order (Plain Verb Clause + Noun)',
    afterJa:'==明日[あした]読[よ]む==本[ほん]です。',
    afterSub:'This is the book that I will read tomorrow.',
   },
   breakdownTitle:'Phrase breakdown · modifier clause on the left, head noun always on the right',
   tokens:[
    {ja:'==明日[あした]読[よ]む==',role:'Modifier clause (dict form)',literal:'will read tomorrow',focus:true},
    {ja:'本[ほん]',role:'Head noun',literal:'book',focus:true},
    {ja:'です',role:'Polite ending',literal:'is'},
   ],
  },
  formation:{
   heading:'Place the plain-form verb directly before the noun.',
   lead:'Two golden rules for noun-modifying clauses: (1) the verb **must be in plain form**, never polite ます; (2) if the clause has its own subject (“curry **Mom** makes”), mark it with **が** (or の), **never は**!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Plain verb clause (V る / V ない / V ている)',label:'Description (“that/who …”)',focus:true},
    {form:'Head noun (N)',label:'Person / object / place',focus:true},
   ],
   workedParts:['==私[わたし]が毎日[まいにち]使[つか]う==','辞書[じしょ]です。'],
   workedTranslation:'This is the dictionary that I use every day.',
   tables:[
    {
     heading:'Everyday examples of plain verb clauses modifying a noun',
     headers:['Clause type','Full phrase','Meaning'],
     rows:[
      {cells:['Dictionary form (V る)','==学校[がっこう]へ行[い]く==バス','the bus that goes to school'],jaCols:[1]},
      {cells:['Ongoing (V ている)','==あそこで話[はな]している==人[ひと]','the person talking over there'],jaCols:[1],badge:{text:'Popular!',tone:'mint'}},
      {cells:['Negative (V ない)','==砂糖[さとう]を入[い]れない==コーヒー','coffee without sugar added'],jaCols:[1]},
      {cells:['With subject が','==母[はは]が作[つく]る==カレー','the curry Mom makes'],jaCols:[1],badge:{text:'Use が!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'あそこで本[ほん]を==読[よ]んでいる==人[ひと]はだれですか。',translation:'Who is the person reading a book over there?'},
    {speaker:'B',ja:'英語[えいご]の先生[せんせい]です。',translation:'That’s the English teacher.'},
   ],
  },
  examples:{
   heading:'Once this clicks, you can pinpoint any person, object, or place effortlessly.',
   lead:'The entire **modifier clause + noun** acts like **one single noun**—so you can drop it right before は, を, が, or に inside a bigger sentence!',
   sentence:{
    label:'Sentence · Pointing someone out',
    ja:'あそこで眼鏡[めがね]を==かけている==人[ひと]が田中[たなか]さんです。',
    translation:'The person wearing glasses over there is Mr. Tanaka.',
    note:'The whole chunk あそこで眼鏡[めがね]をかけている人[ひと] serves as one subject before が.',
   },
   dialogue:{
    label:'Dialogue · Asking about a notebook',
    turns:[
     {speaker:'A',ja:'それは何[なん]のノートですか。',translation:'What kind of notebook is that?'},
     {speaker:'B',ja:'これは漢字[かんじ]を==練習[れんしゅう]する==ノートです。',translation:'This is the notebook I practice kanji in.'},
    ],
    note:'漢字[かんじ]を練習[れんしゅう]する attaches straight to ノート with no の in between!',
   },
   reading:{
    label:'Short reading · Packing for a trip',
    ja:'旅行[りょこう]の前[まえ]に、==持[も]って行[い]く==ものをチェックします。これは空港[くうこう]へ==行[い]く==電[でん]車[しゃ]の切符[きっぷ]です。あそこにあるかばんが、今回[こんかい]==使[つか]う==かばんです。',
    translation:'Before traveling, I check the things I’m taking along. This is the ticket for the train going to the airport. The bag over there is the bag I’ll use this time.',
    note:'Every verb directly before a noun sits cleanly in plain form: 持[も]って行[い]く, 行[い]く, 使[つか]う.',
   },
   comparison:{
    heading:'Subject inside a modifying clause: が (right) vs は (wrong)',
    leftLabel:'Subject + が + V + N',
    rightLabel:'Subject + は + V + N',
    rows:[
     {aspect:'Grammar',left:'**Correct & natural!**',right:'**Incorrect** (は breaks the main clause)'},
     {aspect:'Example',left:'==友達[ともだち]が住[す]んでいる==町[まち]',right:'友達[ともだち]は住[す]んでいる町[まち] (×)',ja:true},
     {aspect:'Meaning',left:'The town where my friend lives',right:'(Splits the sentence topic awkwardly)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use ます before a noun',
     wrong:'毎日[まいにち]使[つか]います辞書[じしょ]です。',
     right:'毎日[まいにち]==使[つか]う==辞書[じしょ]です。',
     reason:'Verbs modifying a noun must always be in **plain form** (使[つか]う), never polite ます.',
    },
    {
     kind:'error',
     badge:'Never insert の after the verb',
     wrong:'明日[あした]読[よ]むの本[ほん]です。',
     right:'明日[あした]==読[よ]む==本[ほん]です。',
     reason:'の connects two nouns; a plain verb attaches **directly** to the noun with no の.',
    },
   ],
  },
  writing:{
   heading:'Try describing two items or people with V る + N.',
   prompt:'Write 2 sentences using V る / V ている + N (such as something you use every day or someone nearby).',
   aids:[
    {ja:'毎日[まいにち]使[つか]う〜',meaning:'… that I use every day'},
    {ja:'よく行[い]く店[みせ]',meaning:'a shop/café I often visit'},
    {ja:'話[はな]している人[ひと]',meaning:'the person who is talking'},
    {ja:'〜です',meaning:'is …'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses plain form (never ます) directly before the noun with no の.',
    'Marks any subject inside the modifying clause with が (never は).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (plain: る / ない / ている) + ==N==',isJa:true},
    {key:'No の',value:'読[よ]む==本[ほん]== (attaches directly!)',isJa:true},
    {key:'Clause subject',value:'Use ==が== (母[はは]==が==作[つく]る料理[りょうり])',isJa:true},
    {key:'Word order',value:'Description first → Head noun on the right'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never use **ます**, insert **の**, or mark an inner clause subject with **は** when modifying a noun.',
   reminder:{ja:'これは私[わたし]が毎日[まいにち]==使[つか]う==辞書[じしょ]です。',translation:'This is the dictionary that I use every day.'},
   relatedTitle:'Noun modification family',
   related:[
    {ja:'V た + N',meaning:'past modifying clause (“that I did”)'},
    {ja:'い-adj + N',meaning:'い-adjective before a noun'},
    {ja:'な-adj な + N',meaning:'な-adjective before a noun'},
   ],
  },
  practiceLead:'Keep every modifying verb in plain form directly before the noun (no の, no ます, and inner subjects marked with が).',
 },

 G110:{
  id:'G110',
  strandLabel:'Noun Modification · Past Clause V た + N',
  meaning:{
   heading:'Describe a noun with a past event (“the book I bought yesterday”) using V た + N.',
   lead:'Same clean rule as G109, now set in the **past**! Put the modifying verb into the **plain past た-form** right in front of the noun: **昨日[きのう]買[か]った本[ほん]** (“the book I bought yesterday”).',
   beforeAfter:{
    beforeLabel:'Standalone past sentence',
    beforeText:'昨日[きのう]、このケーキを作[つく]りました。',
    beforeIsJapanese:true,
    beforeSub:'I made this cake yesterday.',
    afterLabel:'Packed into a noun phrase (V た + N)',
    afterJa:'これは==昨日[きのう]作[つく]った==ケーキです。',
    afterSub:'This is the cake I made yesterday.',
   },
   breakdownTitle:'Phrase breakdown · た-form on the left + head noun on the right',
   tokens:[
    {ja:'==京都[きょうと]で撮[と]った==',role:'Past modifier (た-form)',literal:'taken in Kyoto',focus:true},
    {ja:'写真[しゃしん]',role:'Head noun',literal:'photo',focus:true},
    {ja:'です',role:'Polite ending',literal:'is'},
   ],
  },
  formation:{
   heading:'Place the た-form or なかった directly before the noun.',
   lead:'Keep all three safeguards from G109: **never ました**, **never の**, and mark any inner subject (“the watch **Dad** bought”) with **が** (**父[ちち]が買[か]った時計[とけい]**)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Plain past clause (V た / V なかった)',label:'Description (“that I did …”)',focus:true},
    {form:'Head noun (N)',label:'Object / place / person',focus:true},
   ],
   workedParts:['==友達[ともだち]にもらった==','かばんです。'],
   workedTranslation:'This is the bag I received from a friend.',
   tables:[
    {
     heading:'Natural everyday V た + N phrases',
     headers:['Context','Full phrase','Meaning'],
     rows:[
      {cells:['Trip photo','==海[うみ]で撮[と]った==写真[しゃしん]','a photo taken at the beach'],jaCols:[1]},
      {cells:['Gift / item','==母[はは]が送[おく]ってくれた==お菓子[かし]','sweets Mom sent me'],jaCols:[1],badge:{text:'Use が!',tone:'mint'}},
      {cells:['Just happened','==さっき買[か]った==パン','the bread I just bought'],jaCols:[1]},
      {cells:['Hometown','==私[わたし]が生[う]まれた==町[まち]','the town where I was born'],jaCols:[1],badge:{text:'Origin',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'きれいなネックレスですね！どこで買[か]いましたか。',translation:'What a pretty necklace! Where did you buy it?'},
    {speaker:'B',ja:'これは姉[あね]が==くれた==プレゼントです。',translation:'This is a gift my older sister gave me.'},
   ],
  },
  examples:{
   heading:'Essential for sharing photos, souvenirs, and favorite memories.',
   lead:'See how neatly **V た + N** drops into a larger sentence as an object with を: **昨日[きのう]習[なら]った漢字[かんじ]を復習[ふくしゅう]します** (“I’ll review the kanji we learned yesterday”).',
   sentence:{
    label:'Sentence · Sharing a photo album',
    ja:'これは去年[きょねん]の夏[なつ]に==撮[と]った==写真[しゃしん]です。',
    translation:'This is a photo taken last summer.',
    note:'撮[と]りました → 撮[と]った sits directly in front of 写真[しゃしん].',
   },
   dialogue:{
    label:'Dialogue · Sharing souvenirs at work',
    turns:[
     {speaker:'A',ja:'わあ、おいしそう！これは何[なん]ですか。',translation:'Ooh, looks delicious! What is this?'},
     {speaker:'B',ja:'京都[きょうと]で==買[か]った==抹茶[まっちゃ]クッキーです。どうぞ！',translation:'These are matcha cookies I bought in Kyoto. Help yourself!'},
    ],
    note:'京都[きょうと]で買[か]った + 抹茶[まっちゃ]クッキー = matcha cookies bought in Kyoto.',
   },
   reading:{
    label:'Short reading · A treasured pen on my desk',
    ja:'机[つくえ]の上[うえ]に古[ふる]いペンがあります。これは高校[こうこう]に入[はい]ったとき、父[ちち]が==買[か]った==ペンです。少[すこ]し古[ふる]いですが、一番[いちばん]大切[たいせつ]なペンです。',
    translation:'There is an old pen on my desk. This is the pen my dad bought when I entered high school. It’s a little worn, but it’s my most precious pen.',
    note:'Notice が marking the inner subject (父[ちち]が買[か]ったペン), never は.',
   },
   comparison:{
    heading:'V る + N (habitual / future) vs V た + N (completed / past)',
    leftLabel:'V る + N',
    rightLabel:'V た + N',
    rows:[
     {aspect:'Timing',left:'**Will do / regularly do**',right:'**Already done** (past)'},
     {aspect:'Example',left:'明日[あした]==読[よ]む==本[ほん]',right:'昨日[きのう]==読[よ]んだ==本[ほん]',ja:true},
     {aspect:'Meaning',left:'The book I will read tomorrow',right:'The book I read yesterday'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use ました before a noun',
     wrong:'昨日[きのう]買[か]いました本[ほん]です。',
     right:'昨日[きのう]==買[か]った==本[ほん]です。',
     reason:'Before a noun, always use the **plain past た-form**, never polite ました.',
    },
    {
     kind:'error',
     badge:'Swap は to が for inner clause subjects',
     wrong:'母[はは]は作[つく]ったパンです。',
     right:'母[はは]==が作[つく]った==パンです。',
     reason:'Subjects inside a noun-modifying clause take **が** (or の), never は.',
    },
   ],
  },
  writing:{
   heading:'Try describing two items with a story behind them using V た + N.',
   prompt:'Write 2 sentences using V た + N about something you bought, made, or received from someone.',
   aids:[
    {ja:'昨日[きのう]買[か]った〜',meaning:'… that I bought yesterday'},
    {ja:'撮[と]った写真[しゃしん]',meaning:'photo that I took'},
    {ja:'友達[ともだち]にもらった〜',meaning:'… I got from a friend'},
    {ja:'作[つく]った料理[りょうり]',meaning:'dish that I cooked'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses た-form (never ました) directly before the noun with no の.',
    'Marks any inner clause subject with が (never は).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (た-form) + ==N==',isJa:true},
    {key:'Past negative',value:'V (なかった) + ==N==',isJa:true},
    {key:'Inner subject',value:'Use ==が== (父[ちち]==が==撮[と]った写真[しゃしん])',isJa:true},
    {key:'No の',value:'買[か]った==本[ほん]== (direct link)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **た-form** before a noun (never ました), omit **の**, and mark inner subjects with **が**.',
   reminder:{ja:'これは京都[きょうと]で==撮[と]った==写真[しゃしん]です。',translation:'This is a photo taken in Kyoto.'},
   relatedTitle:'Noun modification family',
   related:[
    {ja:'V る + N',meaning:'non-past / habitual clause'},
    {ja:'V た (普通形[ふつうけい])',meaning:'how to build the た-form'},
    {ja:'V たことがあります',meaning:'have had the experience of V'},
   ],
  },
  practiceLead:'Convert past modifying verbs to た-form directly before the noun (no ました, no の, inner subject takes が).',
 },

 G111:{
  id:'G111',
  strandLabel:'Noun Modification · い-Adjective + Noun',
  meaning:{
   heading:'Describe a noun directly by placing an い-adjective right in front of it (い-adj + N).',
   lead:'Good news: English and Japanese share the exact same order here! Place any **い-adjective directly before a noun** with no extra particle at all: **新[あたら]しいカフェ** (“a new café”), **おいしいパン** (“delicious bread”)!',
   beforeAfter:{
    beforeLabel:'At the end of a sentence (predicate)',
    beforeText:'このカフェは新[あたら]しいです。',
    beforeIsJapanese:true,
    beforeSub:'This café is new.',
    afterLabel:'Right before a noun (い-adj + N)',
    afterJa:'これは==新[あたら]しい==カフェです。',
    afterSub:'This is a new café.',
   },
   breakdownTitle:'Phrase breakdown · keep the い and attach straight to the noun',
   tokens:[
    {ja:'==おいしい==',role:'い-adjective',literal:'delicious',focus:true},
    {ja:'ラーメン',role:'Head noun',literal:'ramen',focus:true},
    {ja:'を食[た]べました',role:'Verb',literal:'ate'},
   ],
  },
  formation:{
   heading:'Keep the final い and place it straight before the noun—no な and no の!',
   lead:'Every い-adjective—even its negative (**高[たか]くない店[みせ]** = “an inexpensive shop”)—attaches straight to the noun. Watch only the famous lookalikes: **きれい** and **有名[ゆうめい]** are **な-adjectives**, not い-adjectives!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'い-adjective (keep い)',label:'大[おお]きい / 高[たか]い / いい',focus:true},
    {form:'Noun (N)',label:'家[いえ] / 山[やま] / 天気[てんき]',focus:true},
   ],
   workedParts:['駅[えき]の前[まえ]に==大[おお]きい==','本屋[ほんや]があります。'],
   workedTranslation:'There is a large bookstore in front of the station.',
   tables:[
    {
     heading:'High-frequency い-adjective + noun phrases',
     headers:['い-adjective','Full phrase','Meaning'],
     rows:[
      {cells:['新[あたら]しい','==新[あたら]しい==パソコン','a new laptop'],jaCols:[0,1]},
      {cells:['いい (good)','==いい==天気[てんき]','nice weather'],jaCols:[0,1],badge:{text:'Stays いい',tone:'mint'}},
      {cells:['面白[おもしろ]い','==面白[おもしろ]い==映画[えいが]','an interesting movie'],jaCols:[0,1]},
      {cells:['Negative (くない)','==辛[から]くない==カレー','mild (not spicy) curry'],jaCols:[0,1],badge:{text:'Negative',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どんな音楽[おんがく]が好[す]きですか。',translation:'What kind of music do you like?'},
    {speaker:'B',ja:'==明[あか]るい==音楽[おんがく]が好[す]きです。',translation:'I like upbeat music.'},
   ],
  },
  examples:{
   heading:'Instantly adds color when describing food, weather, shops, and people.',
   lead:'Its natural question partner is **どんな N** (“what kind of N?”)—for instance, **どんな本[ほん]を読[よ]みますか** → **短[みじか]くて面白[おもしろ]い本[ほん]を読[よ]みます**!',
   sentence:{
    label:'Sentence · Recommending a restaurant',
    ja:'駅[えき]の近[ちか]くに==安[やす]い==レストランがありますよ。',
    translation:'There’s an affordable restaurant near the station.',
    note:'安[やす]い sits directly in front of レストラン with no connecting particle.',
   },
   dialogue:{
    label:'Dialogue · Shopping for clothes',
    turns:[
     {speaker:'A',ja:'どんなシャツを探[さが]していますか。',translation:'What kind of shirt are you looking for?'},
     {speaker:'B',ja:'==白[しろ]い==シャツを探[さが]しています。もう少[すこ]し==小[ちい]さい==サイズはありますか。',translation:'I’m looking for a white shirt. Do you have a slightly smaller size?'},
    ],
    note:'白[しろ]いシャツ and 小[ちい]さいサイズ show effortless い-adj + noun pairing.',
   },
   reading:{
    label:'Short reading · A new kitten at home',
    ja:'昨日[きのう]、==白[しろ]い==子猫[こねこ]がうちに来[き]ました。とても==小[ちい]さい==体[からだ]ですが、==大[おお]きい==声[こえ]で鳴[な]きます。==かわいい==目[め]をしています。',
    translation:'Yesterday a white kitten came to our home. It has a tiny body, yet meows in a big voice. It has adorable eyes.',
    note:'Every い-adjective (白[しろ]い, 小[ちい]さい, 大[おお]きい, かわいい) connects straight to its noun.',
   },
   comparison:{
    heading:'い-adjective + N vs な-adjective + N',
    leftLabel:'い-adjective + N',
    rightLabel:'な-adjective + N',
    rows:[
     {aspect:'Connector',left:'**Direct** (no な or の)',right:'**Requires な** before the noun'},
     {aspect:'Example',left:'==高[たか]い==山[やま]・==いい==人[ひと]',right:'==きれいな==花[はな]・==静[しず]かな==町[まち]',ja:true},
     {aspect:'Watch list',left:'かわいい・おいしい (true い-adj!)',right:'きれい・有名[ゆうめい]・嫌[きら]い (な-adj!)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never add の or な after an い-adjective',
     wrong:'新[あたら]しいのかばんです。',
     right:'==新[あたら]しい==かばんです。',
     reason:'い-adjectives attach **directly** to nouns—never insert の or な between them!',
    },
    {
     kind:'boundary',
     badge:'きれい is a な-adjective, not い',
     wrong:'きれい花[はな]を買[か]いました。',
     right:'==きれいな==花[はな]を買[か]いました。',
     reason:'Despite ending in い, **きれい** is a な-adjective and always requires **な** before a noun (**きれいな花[はな]**).',
    },
   ],
  },
  writing:{
   heading:'Try describing two favorite things using い-adj + N.',
   prompt:'Write 2 sentences using い-adjective + N about food, places, or items around you.',
   aids:[
    {ja:'おいしい料理[りょうり]',meaning:'delicious food'},
    {ja:'新[あたら]しい店[みせ]',meaning:'a new shop'},
    {ja:'大[おお]きい公園[こうえん]',meaning:'a big park'},
    {ja:'いい天気[てんき]',meaning:'nice weather'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places the い-adjective directly before the noun with no の or な.',
    'Does not misclassify い-ending な-adjectives (きれい / 有名[ゆうめい]) as い-adjectives.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Affirmative',value:'い-adj + ==N== (no particle!)',isJa:true},
    {key:'Negative',value:'〜くない + ==N== (高[たか]くない店[みせ])',isJa:true},
    {key:'Ask “what kind”',value:'==どんな== N ですか',isJa:true},
    {key:'な-adj traps',value:'きれい==な== · 有名[ゆうめい]==な== · 嫌[きら]い==な==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never insert **の** or **な** after an い-adjective (**新[あたら]しい本[ほん]**, never 新[あたら]しいの本[ほん]), and memorize the い-ending な-adjectives: **きれい・有名[ゆうめい]・嫌[きら]い**.',
   reminder:{ja:'駅[えき]の近[ちか]くに==おいしい==パン屋[や]があります。',translation:'There is a delicious bakery near the station.'},
   relatedTitle:'Other noun modifiers',
   related:[
    {ja:'な-adj な + N',meaning:'な-adjective before a noun'},
    {ja:'V る / V た + N',meaning:'verb clauses before a noun'},
    {ja:'N₁ の N₂',meaning:'noun modifying a noun'},
   ],
  },
  practiceLead:'Attach い-adjectives directly before nouns with no particle, and spot い-ending な-adjectives (きれい, 有名[ゆうめい]).',
 },

 G112:{
  id:'G112',
  strandLabel:'Noun Modification · な-Adjective + な + Noun',
  meaning:{
   heading:'Describe a noun with a な-adjective by linking them with な (な-adj + な + N).',
   lead:'Ever wondered why they are called **な-adjectives**? Because of this exact rule! Whenever they stand in front of a noun, they require **な** as a bridge (**静[しず]かな町[まち]** = “a quiet town”, **親切[しんせつ]な人[ひと]** = “a kind person”).',
   beforeAfter:{
    beforeLabel:'At the end of a sentence (no な)',
    beforeText:'この町[まち]は静[しず]かです。',
    beforeIsJapanese:true,
    beforeSub:'This town is quiet.',
    afterLabel:'In front of a noun (add な!)',
    afterJa:'ここは==静[しず]かな==町[まち]です。',
    afterSub:'This is a quiet town.',
   },
   breakdownTitle:'Phrase breakdown · な-adjective stem + な + head noun',
   tokens:[
    {ja:'有名[ゆうめい]',role:'な-adjective',literal:'famous'},
    {ja:'==な==',role:'Required link',literal:'(bridge)',focus:true},
    {ja:'お寺[てら]',role:'Head noun',literal:'temple',focus:true},
   ],
  },
  formation:{
   heading:'Insert な between the な-adjective and noun—including きれいな and 有名[ゆうめい]な!',
   lead:'Lock in these high-frequency N5 な-adjectives before nouns: **きれい** (pretty/clean), **有名[ゆうめい]** (famous), **静[しず]か** (quiet), **にぎやか** (lively), **便利[べんり]** (convenient), **親切[しんせつ]** (kind), **元気[げんき]** (energetic), and **好[す]き** (favorite).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'な-adjective',label:'静[しず]か / きれい / 有名[ゆうめい]'},
    {form:'==な==',label:'Required bridge',focus:true},
    {form:'Noun (N)',label:'町[まち] / 花[はな] / 店[みせ]',focus:true},
   ],
   workedParts:['京都[きょうと]には==有名[ゆうめい]==','==な==','お寺[てら]がたくさんあります。'],
   workedTranslation:'There are many famous temples in Kyoto.',
   tables:[
    {
     heading:'Common な-adjectives modifying nouns (always with な)',
     headers:['な-adjective','Full phrase','Meaning'],
     rows:[
      {cells:['きれい','==きれいな==公園[こうえん]','a clean / pretty park'],jaCols:[0,1],badge:{text:'Ends in い!',tone:'sand'}},
      {cells:['有名[ゆうめい]','==有名[ゆうめい]な==歌手[かしゅ]','a famous singer'],jaCols:[0,1],badge:{text:'Ends in い!',tone:'sand'}},
      {cells:['親切[しんせつ]','==親切[しんせつ]な==先生[せんせい]','a kind teacher'],jaCols:[0,1]},
      {cells:['好[す]き','一番[いちばん]==好[す]きな==季節[きせつ]','my favorite season'],jaCols:[0,1],badge:{text:'Favorite',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どんな町[まち]に住[す]みたいですか。',translation:'What kind of town do you want to live in?'},
    {speaker:'B',ja:'==便利[べんり]で静[しず]かな==町[まち]に住[す]みたいです。',translation:'I want to live in a convenient, quiet town.'},
   ],
  },
  examples:{
   heading:'Essential for talking about favorite things, towns, and people’s personalities.',
   lead:'Two phrases you will use constantly: **好[す]きな食[た]べ物[もの]** (“favorite food”) and **大切[たいせつ]な人[ひと]** (“someone important to me”)—both linked with **な**!',
   sentence:{
    label:'Sentence · Asking someone’s favorite',
    ja:'一番[いちばん]==好[す]きな==スポーツは何[なん]ですか。',
    translation:'What is your favorite sport?',
    note:'好[す]き is a な-adjective, so before a noun it is always 好[す]きな + N.',
   },
   dialogue:{
    label:'Dialogue · Describing a new teacher',
    turns:[
     {speaker:'A',ja:'新[あたら]しい先生[せんせい]はどんな人[ひと]ですか。',translation:'What is the new teacher like?'},
     {speaker:'B',ja:'とても==親切[しんせつ]な==人[ひと]ですよ。いつも笑顔[えがお]です。',translation:'They’re a very kind person! Always smiling.'},
    ],
    note:'Answering どんな人[ひと] with a な-adjective always requires な before 人[ひと].',
   },
   reading:{
    label:'Short reading · My hometown',
    ja:'私[わたし]のふるさとには==きれいな==川[かわ]と==有名[ゆうめい]な==山[やま]があります。とても==静[しず]かな==町[まち]です。みんな==親切[しんせつ]な==人[ひと]ですから、大好[だいす]きです。',
    translation:'My hometown has a clean river and a famous mountain. It’s a very quiet town. Everyone is kind, so I love it.',
    note:'Four な-adjectives lined up cleanly with な: きれいな, 有名[ゆうめい]な, 静[しず]かな, 親切[しんせつ]な.',
   },
   comparison:{
    heading:'な-adjective at sentence end vs before a noun',
    leftLabel:'At sentence end (no な)',
    rightLabel:'Before a noun (needs な)',
    rows:[
     {aspect:'Form',left:'**Stem + です** (no な!)',right:'**Stem + な + Noun**'},
     {aspect:'Example 1',left:'この花[はな]は==きれいです==。',right:'これは==きれいな==花[はな]です。',ja:true},
     {aspect:'Example 2',left:'この駅[えき]は==便利[べんり]です==。',right:'ここは==便利[べんり]な==駅[えき]です。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping な before a noun',
     wrong:'静[しず]か部屋[へや]で勉強[べんきょう]します。',
     right:'==静[しず]かな==部屋[へや]で勉強[べんきょう]します。',
     reason:'Before a noun, every な-adjective **must include な** (**静[しず]かな部屋[へや]**).',
    },
    {
     kind:'error',
     badge:'Do not replace な with の',
     wrong:'好[す]きの音楽[おんがく]を聞[き]きます。',
     right:'==好[す]きな==音楽[おんがく]を聞[き]きます。',
     reason:'好[す]き is a な-adjective (not a noun)—always link it with **な** (**好[す]きな音楽[おんがく]**), never の.',
    },
   ],
  },
  writing:{
   heading:'Try describing your town or favorite thing with な-adj + な + N.',
   prompt:'Write 2 sentences using な-adj + な + N (about a famous spot, favorite food, or someone you know).',
   aids:[
    {ja:'きれいな〜',meaning:'pretty / clean …'},
    {ja:'有名[ゆうめい]な〜',meaning:'famous …'},
    {ja:'好[す]きな〜',meaning:'favorite …'},
    {ja:'親切[しんせつ]な人[ひと]',meaning:'a kind person'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Includes な (never の or blank) between the な-adjective and noun.',
    'Does not leave な right before です at the end of a sentence.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Before a noun',value:'な-adj + ==な== + N',isJa:true},
    {key:'Sentence end',value:'な-adj + です (no な!)',isJa:true},
    {key:'い-ending traps',value:'きれい==な== · 有名[ゆうめい]==な== · 嫌[きら]い==な==',isJa:true},
    {key:'Favorite',value:'一番[いちばん]==好[す]きな== N',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always place **な** before a noun (including **きれいな, 有名[ゆうめい]な, 好[す]きな**), and never swap it for **の**.',
   reminder:{ja:'ここは==静[しず]かな==町[まち]です。',translation:'This is a quiet town.'},
   relatedTitle:'Other noun modifiers',
   related:[
    {ja:'い-adj + N',meaning:'い-adjective before a noun'},
    {ja:'V る / V た + N',meaning:'verb clauses before a noun'},
    {ja:'な-adj で',meaning:'linking two な-adjectives'},
   ],
  },
  practiceLead:'Always insert な before nouns for every な-adjective (including きれい, 有名[ゆうめい], and 好[す]き), never の.',
 },

 G113:{
  id:'G113',
  strandLabel:'Skill · Being Good At (上手[じょうず])',
  meaning:{
   heading:'Compliment someone on being skilled at something with N が上手[じょうず]です.',
   lead:'Want to compliment a friend **“Your Japanese is so good!”** or say **“My sister is great at cooking”**? Use the な-adjective **N が上手[じょうず]です**! Key Japanese cultural rule: **上手[じょうず] is for praising OTHERS**, never for bragging about yourself!',
   beforeAfter:{
    beforeLabel:'Plain action statement',
    beforeText:'アリさんは料理[りょうり]を作[つく]ります。',
    beforeIsJapanese:true,
    beforeSub:'Ari cooks.',
    afterLabel:'Praising their skill (N が上手[じょうず]です)',
    afterJa:'アリさんは料理[りょうり]==が上手[じょうず]です==。',
    afterSub:'Ari is good at cooking.',
   },
   breakdownTitle:'Sentence breakdown · skill marked with が + 上手[じょうず]です',
   tokens:[
    {ja:'田中[たなか]さんは',role:'Person praised',literal:'Mr. Tanaka'},
    {ja:'英語[えいご]==が==',role:'Skill (takes が)',literal:'English',focus:true},
    {ja:'==上手[じょうず]です==',role:'“Good at”',literal:'skilled / great at',focus:true},
   ],
  },
  formation:{
   heading:'Pair the skill with が上手[じょうず]です.',
   lead:'Like 好[す]き, **上手[じょうず]** is a **な-adjective** paired with **が** (**ピアノが上手[じょうず]です**, or with a verb: **絵[え]を描[か]くのが上手[じょうず]です**). For yourself, skip 私[わたし]は上手[じょうず]です—use **得意[とくい]です** (“my strong suit”) or reply humbly with **まだまだです** (“still have a ways to go”)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person + は',label:'Someone else you praise'},
    {form:'Skill (N / V るの) + ==が==',label:'Area of skill (always が)',focus:true},
    {form:'==上手[じょうず]です==',label:'Good at (な-adj)',focus:true},
   ],
   workedParts:['姉[あね]は','ピアノ==が==','==上手[じょうず]です==。'],
   workedTranslation:'My older sister is good at piano.',
   tables:[
    {
     heading:'Praising with 上手[じょうず] & replying gracefully',
     headers:['Situation','Example sentence','Note'],
     rows:[
      {cells:['Praising a skill','マリアさんは日本語[にほんご]==が上手[じょうず]です==ね！','Warm and friendly with ね'],jaCols:[1],badge:{text:'Praise',tone:'mint'}},
      {cells:['Praising an action','母[はは]はケーキを作[つく]るの==が上手[じょうず]です==。','Combines with V るのが'],jaCols:[1]},
      {cells:['Humble reply','いいえ、まだまだです。','Classic modest Japanese response'],jaCols:[1],badge:{text:'Etiquette',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'わあ、日本語[にほんご]==が上手[じょうず]です==ね！',translation:'Whoa, your Japanese is really good!'},
    {speaker:'B',ja:'いいえ、まだまだです。ありがとうございます。',translation:'Oh no, I still have a long way to go. Thank you!'},
   ],
  },
  examples:{
   heading:'One of the warmest everyday compliments in Japanese.',
   lead:'Notice the kanji reading: **上[うえ]** (upper) + **手[て]** (hand) is read **じょうず** (not うえて)—literally a “skilled hand”.',
   sentence:{
    label:'Sentence · Complimenting a friend’s talent',
    ja:'リナさんは絵[え]==がとても上手[じょうず]です==。',
    translation:'Rina is really good at drawing.',
    note:'The talent (絵[え]) is marked with が before 上手[じょうず]です.',
   },
   dialogue:{
    label:'Dialogue · Tasting a friend’s cooking',
    turns:[
     {speaker:'A',ja:'うわあ、おいしい！キムさんは本当[ほんとう]に料理[りょうり]==が上手[じょうず]です==ね。',translation:'Mmm, delicious! Kim, you’re really great at cooking!'},
     {speaker:'B',ja:'本当[ほんとう]ですか。うれしいです！',translation:'Really? That makes me so happy!'},
    ],
    note:'Complimenting a friend with 上手[じょうず]ですね immediately brightens the conversation.',
   },
   reading:{
    label:'Short reading · Talents in our class',
    ja:'私[わたし]のクラスにはいろいろな人[ひと]がいます。トムさんはギター==が上手[じょうず]です==。ユキさんはダンス==がとても上手[じょうず]です==。そして、アリさんは漢字[かんじ]を書[か]くの==が上手[じょうず]です==。',
    translation:'There are all kinds of people in my class. Tom is good at guitar. Yuki is great at dancing. And Ari is skilled at writing kanji.',
    note:'Shows both noun skills (ギターが上手[じょうず]) and verb skills (書[か]くのが上手[じょうず]).',
   },
   comparison:{
    heading:'上手[じょうず] (praising others) vs 得意[とくい] (safe for yourself)',
    leftLabel:'N が上手[じょうず]です',
    rightLabel:'N が得意[とくい]です',
    rows:[
     {aspect:'Best used for',left:'**Praising other people** (friends, family)',right:'**Yourself** or others (“strong suit”)'},
     {aspect:'Used on yourself',left:'Sounds boastful',right:'Natural in interviews & introductions'},
     {aspect:'Example',left:'姉[あね]は歌[うた]==が上手[じょうず]です==。',right:'私[わたし]は数学[すうがく]==が得意[とくい]です==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'上手 takes が, never を',
     wrong:'彼[かれ]はテニスを上手[じょうず]です。',
     right:'彼[かれ]はテニス==が上手[じょうず]です==。',
     reason:'Because 上手[じょうず] is a な-adjective, mark the skill with **が**, never を.',
    },
    {
     kind:'boundary',
     badge:'Avoid praising yourself with 上手',
     wrong:'私[わたし]は日本語[にほんご]が上手[じょうず]です。',
     right:'私[わたし]は==少[すこ]し話[はな]せます==。',
     reason:'Calling yourself 上手[じょうず] sounds boastful in Japanese—use 得意[とくい] or describe your ability modestly.',
    },
   ],
  },
  writing:{
   heading:'Try complimenting two people around you with が上手[じょうず]です.',
   prompt:'Write 2 sentences using N が上手[じょうず]です (or V るのが上手[じょうず]です) about friends or family.',
   aids:[
    {ja:'〜が上手[じょうず]です',meaning:'is good at …'},
    {ja:'料理[りょうり]・スポーツ',meaning:'cooking / sports'},
    {ja:'歌[うた]・絵[え]',meaning:'singing / drawing'},
    {ja:'とても上手[じょうず]です',meaning:'very skilled at'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses が (never を) before 上手[じょうず]です.',
    'Uses 上手[じょうず] to praise others rather than boasting about yourself.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'With a noun',value:'Person は N ==が上手[じょうず]です==',isJa:true},
    {key:'With a verb',value:'Person は V るの==が上手[じょうず]です==',isJa:true},
    {key:'Before a noun',value:'==上手[じょうず]な==絵[え] (な-adjective!)',isJa:true},
    {key:'Humble reply',value:'いいえ、まだまだです。',isJa:true},
   ],
   exceptionTitle:'Cultural etiquette',
   exceptionBody:'Always use **が** (**N が上手[じょうず]です**), and reserve **上手[じょうず]** for complimenting **others**, never yourself!',
   reminder:{ja:'アリさんは料理[りょうり]==がとても上手[じょうず]です==。',translation:'Ari is very good at cooking.'},
   relatedTitle:'Skill partners',
   related:[
    {ja:'N が下手[へた]です',meaning:'not good at (opposite)'},
    {ja:'V るのが好[す]きです',meaning:'like doing V'},
    {ja:'N が得意[とくい]です',meaning:'strong suit (safe for self)'},
   ],
  },
  practiceLead:'Use が right before 上手[じょうず]です (な-adjective) and apply it naturally when praising others.',
 },

 G114:{
  id:'G114',
  strandLabel:'Skill · Not Good At (下手[へた])',
  meaning:{
   heading:'Say you are “not good at / bad at …” with N が下手[へた]です.',
   lead:'The direct opposite of 上手[じょうず] is **N が下手[へた]です** (な-adjective, read **へた**). Its social rule flips too: **下手[へた] sounds modest and friendly when talking about yourself**, but **never say it straight to someone else’s face**—it sounds blunt and rude!',
   beforeAfter:{
    beforeLabel:'Praising someone else (上手[じょうず])',
    beforeText:'姉[あね]は歌[うた]が上手[じょうず]です。',
    beforeIsJapanese:true,
    beforeSub:'My older sister is good at singing.',
    afterLabel:'Being modest about yourself (下手[へた])',
    afterJa:'私[わたし]は歌[うた]==が下手[へた]です==。',
    afterSub:'I’m not good at singing.',
   },
   breakdownTitle:'Sentence breakdown · weak area + が + 下手[へた]です',
   tokens:[
    {ja:'私[わたし]は',role:'Yourself',literal:'I'},
    {ja:'絵[え]==が==',role:'Skill (takes が)',literal:'drawing',focus:true},
    {ja:'==下手[へた]です==',role:'“Not good at”',literal:'unskilled / bad at',focus:true},
   ],
  },
  formation:{
   heading:'Pair the skill with が下手[へた]です.',
   lead:'Just like 上手[じょうず], **下手[へた]** is a な-adjective paired with **が** (**スポーツが下手[へた]です**, **歌[うた]うのが下手[へた]です**). If you ever need to describe someone else’s weaker skill politely, use **あまり上手[じょうず]じゃありません** (“not very good”) or **苦手[にがて]です** (“not their strong suit”)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'私[わたし]は (yourself)',label:'Safest subject is yourself'},
    {form:'Skill (N / V るの) + ==が==',label:'Weak area (always が)',focus:true},
    {form:'==下手[へた]です==',label:'Not good at (な-adj)',focus:true},
   ],
   workedParts:['私[わたし]は','料理[りょうり]==が==','==下手[へた]です==。'],
   workedTranslation:'I’m not good at cooking.',
   tables:[
    {
     heading:'Expressing weaknesses with 下手[へた] & softer alternatives',
     headers:['Expression','Tone & target','Example'],
     rows:[
      {cells:['N ==が下手[へた]です==','Modest / honest (yourself)','私[わたし]は字[じ]==が下手[へた]です==。'],jaCols:[0,2],badge:{text:'Yourself',tone:'mint'}},
      {cells:['V るの==が下手[へた]です==','With a verb','私[わたし]は泳[およ]ぐの==が下手[へた]です==。'],jaCols:[0,2]},
      {cells:['あまり==上手[じょうず]じゃありません==','Softer & polite','まだ日本語[にほんご]があまり==上手[じょうず]じゃありません==。'],jaCols:[0,2],badge:{text:'Softer',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'一緒[いっしょ]にカラオケへ行[い]きませんか。',translation:'Want to go to karaoke together?'},
    {speaker:'B',ja:'行[い]きたいです！でも、私[わたし]は歌[うた]==が下手[へた]です==よ。',translation:'I’d love to! Just warning you, I’m bad at singing!'},
   ],
  },
  examples:{
   heading:'Great for casual, lighthearted self-deprecation with friends.',
   lead:'Look at how logical the kanji pair is: **上[じょう]手[ず]** (“upper hand” = skilled) vs **下[へ]手[た]** (“lower hand” = unskilled)!',
   sentence:{
    label:'Sentence · Talking humbly about writing',
    ja:'私[わたし]は漢字[かんじ]を書[か]くの==が下手[へた]です==。',
    translation:'I’m not very good at writing kanji.',
    note:'Combines V るのが (Unit 15) smoothly with 下手[へた]です.',
   },
   dialogue:{
    label:'Dialogue · Cheering a friend up',
    turns:[
     {speaker:'A',ja:'私[わたし]は本当[ほんとう]にスポーツ==が下手[へた]です==…。',translation:'I’m honestly terrible at sports…'},
     {speaker:'B',ja:'そんなことないですよ！でも、絵[え]はとても上手[じょうず]じゃないですか。',translation:'That’s not true! Plus, you’re super good at drawing!'},
    ],
    note:'Using 下手[へた] about yourself sounds relatable and modest in Japanese.',
   },
   reading:{
    label:'Short reading · Enjoying it while still learning',
    ja:'私[わたし]は料理[りょうり]を作[つく]るのが好[す]きですが、まだ少[すこ]し==下手[へた]です==。先週[せんしゅう]もケーキを失敗[しっぱい]しました。でも、毎日[まいにち]練習[れんしゅう]しています。',
    translation:'I like cooking, though I’m still a bit clumsy at it. Last week I even messed up a cake. Still, I practice every day.',
    note:'Pairing 好[す]きです (like) with 下手[へた]です (not great at) via が (“but”) is super common.',
   },
   comparison:{
    heading:'上手[じょうず] vs 下手[へた]: Keep the social direction straight!',
    leftLabel:'N が上手[じょうず]です',
    rightLabel:'N が下手[へた]です',
    rows:[
     {aspect:'About yourself',left:'**Avoid** (sounds boastful)',right:'**Natural & modest**'},
     {aspect:'About others',left:'**Great** (warm compliment)',right:'**Avoid** (sounds blunt / rude)'},
     {aspect:'Kanji reading',left:'==じょうず==',right:'==へた==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'下手 takes が, never を',
     wrong:'私[わたし]はダンスを下手[へた]です。',
     right:'私[わたし]はダンス==が下手[へた]です==。',
     reason:'Just like 上手[じょうず] and 好[す]き, the な-adjective **下手[へた]** always pairs with **が**, never を.',
    },
    {
     kind:'boundary',
     badge:'Never call someone else 下手 to their face',
     wrong:'あなたは英語[えいご]が下手[へた]です。',
     right:'私[わたし]は英語[えいご]==が下手[へた]です==。',
     reason:'Calling another person 下手[へた] sounds harsh—keep **下手[へた]** for talking modestly about yourself.',
    },
   ],
  },
  writing:{
   heading:'Try mentioning two skills you are still working on with が下手[へた]です.',
   prompt:'Write 2 sentences about yourself using N が下手[へた]です or V るのが下手[へた]です.',
   aids:[
    {ja:'〜が下手[へた]です',meaning:'not good at …'},
    {ja:'歌[うた]・絵[え]・料理[りょうり]',meaning:'singing / drawing / cooking'},
    {ja:'〜のが下手[へた]です',meaning:'not good at doing …'},
    {ja:'あまり上手[じょうず]じゃありません',meaning:'not very good (softer)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses が (never を) right before 下手[へた]です.',
    'Applies it politely to yourself rather than calling others 下手[へた].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'With a noun',value:'私[わたし]は N ==が下手[へた]です==',isJa:true},
    {key:'With a verb',value:'私[わたし]は V るの==が下手[へた]です==',isJa:true},
    {key:'Softer',value:'あまり==上手[じょうず]じゃありません==',isJa:true},
    {key:'Reading',value:'下手[へた] = ==へた== (な-adjective)',isJa:true},
   ],
   exceptionTitle:'Cultural etiquette',
   exceptionBody:'Always pair with **が** (**N が下手[へた]です**), and use **下手[へた]** modestly about **yourself**—never bluntly toward someone else!',
   reminder:{ja:'私[わたし]は歌[うた]==が下手[へた]です==。',translation:'I’m not good at singing.'},
   relatedTitle:'Skill partners',
   related:[
    {ja:'N が上手[じょうず]です',meaning:'skilled / good at (others)'},
    {ja:'V るのが好[す]きです',meaning:'like doing V'},
    {ja:'N が苦手[にがて]です',meaning:'not one’s strong suit'},
   ],
  },
  practiceLead:'Pair 下手[へた] (read へた, な-adjective) with が and use it politely for yourself rather than others.',
 },
};
