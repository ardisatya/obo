export default {
 G115:{
  id:'G115',
  strandLabel:'Comparison · More Than (より)',
  meaning:{
   heading:'Compare two things with A は B より Adjective.',
   lead:'Japanese doesn’t add “-er” or “more” to adjectives—simply place **より** right after the item you are comparing against (**B より** = “than B”)! The sentence stays super clean: **新幹線[しんかんせん]はバスより速[はや]いです** (“The Shinkansen is faster than the bus”).',
   beforeAfter:{
    beforeLabel:'Describing a single item',
    beforeText:'新幹線[しんかんせん]は速[はや]いです。',
    beforeIsJapanese:true,
    beforeSub:'The Shinkansen is fast.',
    afterLabel:'Comparing against B with より',
    afterJa:'新幹線[しんかんせん]はバス==より==速[はや]いです。',
    afterSub:'The Shinkansen is faster than the bus.',
   },
   breakdownTitle:'Sentence breakdown · topic (A は) + benchmark (B より) + adjective',
   tokens:[
    {ja:'今日[きょう]は',role:'Item compared (A)',literal:'today'},
    {ja:'昨日[きのう]==より==',role:'Benchmark (B)',literal:'than yesterday',focus:true},
    {ja:'涼[すず]しいです',role:'Adjective',literal:'is cooler'},
   ],
  },
  formation:{
   heading:'Place より directly after the baseline item.',
   lead:'Keep your eye on **より**: it always clings directly to **B** (the baseline). You can also slide in **ずっと** (“far more”) or **少[すこ]し** (“a bit more”) right before the adjective!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'A + は',label:'The “more …” item'},
    {form:'B + ==より==',label:'“Than B”',focus:true},
    {form:'(ずっと) Adjective です',label:'Compared quality'},
   ],
   workedParts:['東京[とうきょう]は','大阪[おおさか]==より==','人[ひと]が多[おお]いです。'],
   workedTranslation:'Tokyo has more people than Osaka.',
   tables:[
    {
     heading:'Comparing everyday topics with A は B より',
     headers:['Topic','Example sentence','Meaning'],
     rows:[
      {cells:['Weather','今日[きょう]は昨日[きのう]==より==温[あたた]かいです。','Today is warmer than yesterday.'],jaCols:[1]},
      {cells:['Much more (ずっと)','飛行機[ひこうき]は電車[でんしゃ]==より==ずっと速[はや]いです。','Airplanes are much faster than trains.'],jaCols:[1],badge:{text:'Emphasis',tone:'mint'}},
      {cells:['Not as … (ほど〜ない)','今年[ことし]の冬[ふゆ]は去年[きょねん]==ほど==寒[さむ]くないです。','This winter isn’t as cold as last year.'],jaCols:[1],badge:{text:'Bonus',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'中国語[ちゅうごくご]は日本語[にほんご]==より==難[むずか]しいですか。',translation:'Is Chinese harder than Japanese?'},
    {speaker:'B',ja:'発音[はつおん]は日本語[にほんご]==より==難[むずか]しいと思[おも]います。',translation:'I think the pronunciation is harder than Japanese.'},
   ],
  },
  examples:{
   heading:'The cleanest way to compare weather, prices, sizes, and experiences.',
   lead:'Remember the direction: in **A は B より Adjective**, **A** is always the one with MORE of that quality, measured against B!',
   sentence:{
    label:'Sentence · Comparing prices',
    ja:'この店[みせ]はあの店[みせ]==より==安[やす]いです。',
    translation:'This shop is cheaper than that shop.',
    note:'この店[みせ] (A) is cheaper when measured against あの店[みせ] (B).',
   },
   dialogue:{
    label:'Dialogue · Comparing regions',
    turns:[
     {speaker:'A',ja:'北海道[ほっかいどう]は東京[とうきょう]==より==涼[すず]しいですか。',translation:'Is Hokkaido cooler than Tokyo?'},
     {speaker:'B',ja:'はい、夏[なつ]は東京[とうきょう]==より==ずっと涼[すず]しいですよ。',translation:'Yes, in summer it’s way cooler than Tokyo!'},
    ],
    note:'Adding ずっと right before the adjective highlights a dramatic difference.',
   },
   reading:{
    label:'Short reading · Old apartment vs new apartment',
    ja:'新[あたら]しいアパートは前[まえ]の部屋[へや]==より==少[すこ]し狭[せま]いです。でも、駅[えき]に近[ちか]いですから、前[まえ]==より==ずっと便利[べんり]です。家賃[やちん]も前[まえ]==より==安[やす]いです。',
    translation:'My new apartment is a bit smaller than my old room. However, because it’s near the station, it’s much more convenient than before. The rent is cheaper than before too.',
    note:'Notice how 少[すこ]し (“a bit”) and ずっと (“much”) fine-tune より comparisons.',
   },
   comparison:{
    heading:'A は B より Adj vs B より A のほうが Adj',
    leftLabel:'A は B より Adj',
    rightLabel:'B より A のほうが Adj',
    rows:[
     {aspect:'Which is more …?',left:'**A** (marked with は)',right:'**A** (marked with のほうが)'},
     {aspect:'Example',left:'犬[いぬ]は猫[ねこ]==より==大[おお]きいです。',right:'猫[ねこ]==より==犬[いぬ]==のほうが==大[おお]きいです。',ja:true},
     {aspect:'Best when',left:'General statement comparing A to B',right:'Highlighting A as the choice (e.g. replying to どちらが)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Flipping A and B around より',
     wrong:'バスは新幹線[しんかんせん]より速[はや]いです。',
     right:'新幹線[しんかんせん]はバス==より==速[はや]いです。',
     reason:'The noun before **は** is the one that is **more**; the noun before **より** is the baseline (“than …”).',
    },
    {
     kind:'boundary',
     badge:'Do not place B より before A は',
     wrong:'夏[なつ]より冬[ふゆ]は寒[さむ]いです。',
     right:'冬[ふゆ]は夏[なつ]==より==寒[さむ]いです。',
     reason:'Stick to the clean standard order **A は B より Adjective** (or B より A のほうが).',
    },
   ],
  },
  writing:{
   heading:'Try comparing two things around you with A は B より.',
   prompt:'Write 2 comparison sentences using A は B より + Adjective (about weather, cities, or transport).',
   aids:[
    {ja:'〜は〜より',meaning:'… is more … than …'},
    {ja:'ずっと',meaning:'much more'},
    {ja:'速[はや]い・安[やす]い',meaning:'fast / cheap'},
    {ja:'暑[あつ]い・寒[さむ]い',meaning:'hot / cold'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places the “more …” noun before は and the benchmark right before より.',
    'Closes cleanly with an い- or な-adjective + です.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Basic',value:'A は B ==より== Adjective です',isJa:true},
    {key:'Much more',value:'A は B ==より== ずっと Adjective です',isJa:true},
    {key:'A bit more',value:'A は B ==より== 少[すこ]し Adjective です',isJa:true},
    {key:'Role of より',value:'“Than B” (always attaches to B)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Check the order carefully: **A は** has more of the quality, while **B より** is the baseline (“than B”).',
   reminder:{ja:'新幹線[しんかんせん]はバス==より==速[はや]いです。',translation:'The Shinkansen is faster than the bus.'},
   relatedTitle:'Unit 18 comparison trio',
   related:[
    {ja:'A と B とどちらが〜',meaning:'between A and B, which is more …?'},
    {ja:'〜が一番[いちばん]〜',meaning:'the most … (3+ options)'},
    {ja:'A のほうが〜',meaning:'A is more … (answering どちらが)'},
   ],
  },
  practiceLead:'Put the winning item before は and the comparison baseline directly before より.',
 },

 G116:{
  id:'G116',
  strandLabel:'Comparison · Choosing Between Two',
  meaning:{
   heading:'Ask “Between A and B, which is more …?” with A と B とどちらが〜.',
   lead:'Whenever you are choosing between exactly **two options**—coffee vs tea, summer vs winter—ask **A と B とどちらが Adjective ですか**! And lock in its matching answer frame right away: **A のほうが Adjective です** (“A is more …”).',
   beforeAfter:{
    beforeLabel:'Asking about one option only',
    beforeText:'コーヒーが好[す]きですか。',
    beforeIsJapanese:true,
    beforeSub:'Do you like coffee?',
    afterLabel:'Comparing two options (A と B とどちらが)',
    afterJa:'コーヒー==と==紅茶[こうちゃ]==とどちらが==好[す]きですか。',
    afterSub:'Between coffee and black tea, which do you like better?',
   },
   breakdownTitle:'Q&A pair · ask with どちらが, answer with のほうが',
   tokens:[
    {ja:'A ==と== B ==と==',role:'Two options',literal:'between A and B',focus:true},
    {ja:'==どちらが==',role:'“Which is more”',literal:'which (of two)',focus:true},
    {ja:'A ==のほうが==…',role:'Matching reply',literal:'A is more …',focus:true},
   ],
  },
  formation:{
   heading:'Ask with どちらが and answer with のほうが.',
   lead:'In casual chat, **どちら** shortens to **どっち** and the second **と** often drops (**A と B、どっちが好[す]き？**). In polite Japanese and N5 exams, use the full **A と B とどちらが〜ですか**! If you like both equally, reply **どちらも好[す]きです**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'A ==と== B ==と==',label:'Two compared options',focus:true},
    {form:'==どちらが==',label:'Which (strictly 2 options)',focus:true},
    {form:'Adjective ですか。',label:'Compared quality'},
   ],
   workedParts:['夏[なつ]==と==冬[ふゆ]==と==','==どちらが==','好[す]きですか。'],
   workedTranslation:'Between summer and winter, which do you like better?',
   tables:[
    {
     heading:'Complete Q&A toolkit for two choices',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Polite question','犬[いぬ]==と==猫[ねこ]==とどちらが==好[す]きですか。','Between dogs and cats, which do you like better?'],jaCols:[1]},
      {cells:['Pick one (のほうが)','猫[ねこ]==のほうが==好[す]きです。','I like cats better.'],jaCols:[1],badge:{text:'Must know!',tone:'mint'}},
      {cells:['Pick both','==どちらも==好[す]きです。','I like both.'],jaCols:[1],badge:{text:'Both',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'肉[にく]==と==魚[さかな]==とどちらが==好[す]きですか。',translation:'Between meat and fish, which do you prefer?'},
    {speaker:'B',ja:'魚[さかな]==のほうが==好[す]きです。',translation:'I like fish better.'},
   ],
  },
  examples:{
   heading:'Works for any pair: items, places, seasons, or even people.',
   lead:'Handy fact: **どちら** covers things, places, foods, and people alike—even “Between you and your older brother, who is taller?” still uses **どちらが背[せ]が高[たか]いですか**!',
   sentence:{
    label:'Sentence · Comparing commute options',
    ja:'電車[でんしゃ]==と==バス==とどちらが==早[はや]いですか。',
    translation:'Between the train and the bus, which is faster?',
    note:'Natural reply: 電車[でんしゃ]のほうが早[はや]いです (“The train is faster”).',
   },
   dialogue:{
    label:'Dialogue · Picking a drink',
    turns:[
     {speaker:'A',ja:'温[あたた]かいコーヒー==と==冷[つめ]たいコーヒー==とどちらが==いいですか。',translation:'Between hot coffee and iced coffee, which would you prefer?'},
     {speaker:'B',ja:'今日[きょう]は寒[さむ]いですから、温[あたた]かいコーヒー==のほうが==いいです。',translation:'It’s cold today, so hot coffee sounds better.'},
    ],
    note:'〜のほうがいいです (“… is better / I’d prefer …”) is the most natural way to pick between two offers.',
   },
   reading:{
    label:'Short reading · Picking a vacation spot',
    ja:'A：「今度[こんど]の旅行[りょこう]、海[うみ]==と==山[やま]==とどちらが==いいですか。」\nB：「うーん、私[わたし]は海[うみ]==のほうが==好[す]きです。泳[およ]ぎたいですから。」\nA：「いいですね！じゃあ、海[うみ]にしましょう。」',
    translation:'A: “For our next trip, between the ocean and the mountains, which sounds better?”\nB: “Hmm, I like the ocean better, because I want to swim.”\nA: “Sounds great! Let’s go with the ocean then.”',
    note:'Notice the smooth chain: ask with どちらが → answer with のほうが → lock in the choice with にしましょう!',
   },
   comparison:{
    heading:'2 options (どちらが) vs 3 or more options (どれが / どこが / だれが)',
    leftLabel:'Exactly 2 options',
    rightLabel:'3+ options',
    rows:[
     {aspect:'Question word',left:'**どちらが** (casual: どっちが)',right:'**どれが / 何[なに]が / どこが / だれが**'},
     {aspect:'Answer frame',left:'A **のほうが** 〜です',right:'A **が一番[いちばん]** 〜です'},
     {aspect:'Example',left:'赤[あか]==と==青[あお]==とどちらが==いいですか。',right:'この中[なか]で==どれが一番[いちばん]==いいですか。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use どれが for 2 options',
     wrong:'犬[いぬ]と猫[ねこ]とどれが好[す]きですか。',
     right:'犬[いぬ]と猫[ねこ]と==どちらが==好[す]きですか。',
     reason:'When choosing between exactly **two items**, Japanese always uses **どちらが**, never どれが.',
    },
    {
     kind:'error',
     badge:'Never drop の before ほうが',
     wrong:'魚[さかな]ほうが好[す]きです。',
     right:'魚[さかな]==のほうが==好[す]きです。',
     reason:'After a noun, always include **の** right before ほうが (**魚[さかな]のほうが**).',
    },
   ],
  },
  writing:{
   heading:'Try writing a two-choice Q&A pair with どちらが and のほうが.',
   prompt:'Write 2 questions using A と B とどちらが〜ですか along with replies using A のほうが〜です.',
   aids:[
    {ja:'〜と〜とどちらが',meaning:'between … and … which is more'},
    {ja:'〜のほうが',meaning:'… is more …'},
    {ja:'どちらも',meaning:'both'},
    {ja:'好[す]きです・いいです',meaning:'like / good'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses どちらが (never どれが) strictly for two options.',
    'Replies with N + のほうが (keeping の before ほうが).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Question',value:'A ==と== B ==とどちらが== Adj ですか',isJa:true},
    {key:'Pick one',value:'A ==のほうが== Adj です',isJa:true},
    {key:'Pick both',value:'==どちらも== Adj です',isJa:true},
    {key:'Casual',value:'A と B、==どっちが==〜？',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'For **2 options**, always ask with **どちらが** (never どれが), and never drop **の** in **N のほうが**!',
   reminder:{ja:'コーヒー==と==紅茶[こうちゃ]==とどちらが==好[す]きですか。',translation:'Between coffee and black tea, which do you like better?'},
   relatedTitle:'Unit 18 comparison trio',
   related:[
    {ja:'A は B より〜',meaning:'A is more … than B'},
    {ja:'〜が一番[いちばん]〜',meaning:'the most … (3+ options)'},
    {ja:'N にします',meaning:'lock in choice N'},
   ],
  },
  practiceLead:'Use A と B とどちらが〜ですか for two options and pair replies with A のほうが〜です or どちらも.',
 },

 G117:{
  id:'G117',
  strandLabel:'Comparison · Superlative (一番[いちばん])',
  meaning:{
   heading:'Express the highest degree (“the most …”) in a group with 〜が一番[いちばん]〜.',
   lead:'When picking the #1 standout out of **three or more options** (seasons of the year, classmates, Japanese foods), use **一番[いちばん]** (“number one / most”)! Name the group with **で**, then spotlight the winner with **が一番[いちばん]**: **日本[にほん]料理[りょうり]で、すしが一番[いちばん]好[す]きです**.',
   beforeAfter:{
    beforeLabel:'Comparing just two items',
    beforeText:'秋[あき]は夏[なつ]より涼[すず]しいです。',
    beforeIsJapanese:true,
    beforeSub:'Autumn is cooler than summer.',
    afterLabel:'Naming #1 in a group (一番[いちばん])',
    afterJa:'一年[いちねん]で秋[あき]==が一番[いちばん]==好[す]きです。',
    afterSub:'Out of the whole year, I like autumn the most.',
   },
   breakdownTitle:'Sentence breakdown · group (で) + winner (が) + 一番[いちばん] + adjective',
   tokens:[
    {ja:'スポーツ==の中[なか]で==',role:'Group (3+)',literal:'among sports'},
    {ja:'サッカー==が==',role:'Top choice',literal:'soccer',focus:true},
    {ja:'==一番[いちばん]==好[す]きです',role:'“The most …”',literal:'like the most',focus:true},
   ],
  },
  formation:{
   heading:'Group (の中[なか]で / で) + Winner + が + 一番[いちばん] + Adjective.',
   lead:'Match the question word to the category when asking “Which/who/where/when is the most …?”: things → **何[なに]が / どれが**, people → **だれが**, places → **どこが**, times → **いつが** + **一番[いちばん]**!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Group + (の中[なか])==で==',label:'Scope (3+ choices)'},
    {form:'Winner / Question word + ==が==',label:'Standout (always が)',focus:true},
    {form:'==一番[いちばん]== + Adjective',label:'“The most …”',focus:true},
   ],
   workedParts:['日本[にほん]==で==','富士山[ふじさん]==が==','==一番[いちばん]==高[たか]いです。'],
   workedTranslation:'In Japan, Mount Fuji is the tallest.',
   tables:[
    {
     heading:'Question words + 一番[いちばん] by category',
     headers:['Category','Question','Sample answer'],
     rows:[
      {cells:['Thing / dish','日本[にほん]料理[りょうり]で==何[なに]が一番[いちばん]==好[す]きですか。','ラーメン==が一番[いちばん]==好[す]きです。'],jaCols:[1,2],badge:{text:'Favorite',tone:'mint'}},
      {cells:['Person','クラスで==だれが一番[いちばん]==背[せ]が高[たか]いですか。','トムさん==が一番[いちばん]==高[たか]いです。'],jaCols:[1,2]},
      {cells:['Time','一年[いちねん]で==いつが一番[いちばん]==寒[さむ]いですか。','二月[にがつ]==が一番[いちばん]==寒[さむ]いです。'],jaCols:[1,2]},
      {cells:['Place','日本[にほん]で==どこが一番[いちばん]==きれいでしたか。','京都[きょうと]==が一番[いちばん]==きれいでした。'],jaCols:[1,2],badge:{text:'Place',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'果物[くだもの]の中[なか]で==何[なに]が一番[いちばん]==好[す]きですか。',translation:'Among fruits, which do you like the most?'},
    {speaker:'B',ja:'いちご==が一番[いちばん]==好[す]きです。',translation:'I like strawberries the most.'},
   ],
  },
  examples:{
   heading:'Go-to pattern for favorites, travel highlights, and superlatives.',
   lead:'Always mark the group boundary with **で** (or **の中[なか]で** = “among …”): **世界[せかい]で** (in the world), **クラスで** (in class), **家族[かぞく]の中[なか]で** (in the family).',
   sentence:{
    label:'Sentence · World facts',
    ja:'世界[せかい]でエベレスト==が一番[いちばん]==高[たか]い山[やま]です。',
    translation:'Everest is the tallest mountain in the world.',
    note:'一番[いちばん] can also modify an adjective + noun phrase directly (一番[いちばん]高[たか]い山[やま]).',
   },
   dialogue:{
    label:'Dialogue · Chatting about favorite seasons',
    turns:[
     {speaker:'A',ja:'季節[きせつ]の中[なか]で==いつが一番[いちばん]==好[す]きですか。',translation:'Out of all the seasons, which time of year do you like best?'},
     {speaker:'B',ja:'私[わたし]は春[はる]==が一番[いちばん]==好[す]きです。桜[さくら]がきれいですから。',translation:'I like spring the best, because the cherry blossoms are gorgeous.'},
    ],
    note:'Following an 一番[いちばん] answer with a quick から reason keeps conversation flowing naturally.',
   },
   reading:{
    label:'Short reading · Favorite stop in Japan',
    ja:'先月[せんげつ]、日本[にほん]のいろいろな町[まち]へ行[い]きました。東京[とうきょう]も大阪[おおさか]も楽[たの]しかったです。でも、私[わたし]は奈良[なら]==が一番[いちばん]==好[す]きでした。公園[こうえん]の鹿[しか]がとてもかわいかったです。',
    translation:'Last month I visited several towns in Japan. Both Tokyo and Osaka were fun. Still, I liked Nara the most. The deer in the park were adorable.',
    note:'Past tense only conjugates the final adjective (好[す]きでした); 一番[いちばん] itself never changes.',
   },
   comparison:{
    heading:'のほうが (2 options) vs 一番[いちばん] (3+ options)',
    leftLabel:'〜のほうが (2 items)',
    rightLabel:'〜が一番[いちばん] (3+ items)',
    rows:[
     {aspect:'Options',left:'Exactly **2 choices**',right:'**3 or more choices** (a group)'},
     {aspect:'Question word',left:'**どちらが**',right:'**何[なに]が / どれが / だれが / どこが / いつが**'},
     {aspect:'Example',left:'犬[いぬ]==のほうが==好[す]きです。',right:'動物[どうぶつ]で犬[いぬ]==が一番[いちばん]==好[す]きです。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Mark the group with で, not に',
     wrong:'クラスに彼[かれ]が一番[いちばん]早[はや]いです。',
     right:'クラス==で==彼[かれ]が一番[いちばん]早[はや]いです。',
     reason:'The scope or group being compared always takes **で** (or の中[なか]で), never に.',
    },
    {
     kind:'error',
     badge:'Question words + 一番 take が, never は',
     wrong:'スポーツで何[なに]は一番[いちばん]好[す]きですか。',
     right:'スポーツで==何[なに]が一番[いちばん]==好[す]きですか。',
     reason:'Question words (何[なに], だれ, どこ, いつ) never take は—always use **が** (**何[なに]が一番[いちばん]**).',
    },
   ],
  },
  writing:{
   heading:'Try naming two personal #1 favorites with 一番[いちばん].',
   prompt:'Write 2 sentences using Group で + X が一番[いちばん]〜 (about food, seasons, places, or movies).',
   aids:[
    {ja:'〜の中[なか]で',meaning:'among …'},
    {ja:'〜が一番[いちばん]好[す]きです',meaning:'like … the most'},
    {ja:'一年[いちねん]で',meaning:'in a year'},
    {ja:'一番[いちばん]有名[ゆうめい]です',meaning:'the most famous'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Marks the comparison group with で (or の中[なか]で), never に.',
    'Marks the top standout with が right before 一番[いちばん].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Group ==で== X ==が一番[いちばん]== Adj です',isJa:true},
    {key:'Ask thing',value:'==何[なに]が== / ==どれが一番[いちばん]==〜ですか',isJa:true},
    {key:'Ask who/where',value:'==だれが== / ==どこが一番[いちばん]==〜ですか',isJa:true},
    {key:'Before noun',value:'==一番[いちばん]==好[す]きな N / 高[たか]い山[やま]',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Mark the group with **で** (or の中[なか]で), and always follow question words with **が** (never は) before 一番[いちばん].',
   reminder:{ja:'日本[にほん]料理[りょうり]で、すし==が一番[いちばん]==好[す]きです。',translation:'Among Japanese dishes, I like sushi the most.'},
   relatedTitle:'Unit 18 comparison trio',
   related:[
    {ja:'A は B より〜',meaning:'A is more … than B'},
    {ja:'A と B とどちらが〜',meaning:'which of two is more …?'},
    {ja:'い-adj くなる / な-adj になる',meaning:'become more …'},
   ],
  },
  practiceLead:'Mark the comparison scope with で (or の中[なか]で) and place が right before 一番[いちばん].',
 },

 G118:{
  id:'G118',
  strandLabel:'Change of State · い-Adjective + くなる',
  meaning:{
   heading:'Describe a change of state (“become …”) with い-adj くなります.',
   lead:'Cold weather turning warm, or a bright room getting dark—Japanese captures any natural change with an **い-adjective** by changing the final **い → くなります** (**温[あたた]かい → 温[あたた]かくなります** = “becomes warm”)!',
   beforeAfter:{
    beforeLabel:'Static state right now',
    beforeText:'部屋[へや]が暗[くら]いです。',
    beforeIsJapanese:true,
    beforeSub:'The room is dark.',
    afterLabel:'Change into a new state (い → くなります)',
    afterJa:'部屋[へや]が==暗[くら]くなりました==。',
    afterSub:'The room got dark.',
   },
   breakdownTitle:'Form breakdown · い-adj (い → く) + なります / なりました',
   tokens:[
    {ja:'最近[さいきん]、',role:'Timeframe',literal:'lately'},
    {ja:'暖[あたた]か==く==',role:'い-adj (い → く)',literal:'warm',focus:true},
    {ja:'==なりました==',role:'“Has become”',literal:'has become',focus:true},
   ],
  },
  formation:{
   heading:'Change the final い to くなります.',
   lead:'This rule is **100% regular** for every い-adjective except our familiar friend **いい** (“good”), which returns to its **よい** root → **よくなります** (“gets better / improves”)!',
   chainTitle:'い-adjective → くなります',
   chainKind:'transform',
   steps:[
    {form:'い-adjective',label:'寒[さむ]い / いい'},
    {form:'Swap い → く',label:'寒[さむ]==く== / よ==く=='},
    {form:'〜==くなります / くなりました==',label:'寒[さむ]くなりました / よくなりました',focus:true},
   ],
   tables:[
    {
     heading:'Everyday い-adjective changes with くなります',
     headers:['い-adj','Becomes …','Example sentence'],
     rows:[
      {cells:['寒[さむ]い','寒[さむ]==くなります==','十一月[じゅういちがつ]は寒[さむ]==くなります==。'],jaCols:[0,1,2]},
      {cells:['大[おお]きい','大[おお]き==くなりました==','弟[おとうと]の背[せ]が高[たか]==くなりました==。'],jaCols:[0,1,2]},
      {cells:['いい (special!)','==よくなります==','薬[くすり]を飲[の]んで、体[からだ]が==よくなりました==。'],jaCols:[0,1,2],badge:{text:'Must know!',tone:'sand'}},
      {cells:['In progress','==暗[くら]くなっています==','外[そと]がだんだん暗[くら]==くなっています==。'],jaCols:[1,2],badge:{text:'Gradual',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'風邪[かぜ]はどうですか。',translation:'How is your cold?'},
    {speaker:'B',ja:'おかげさまで、もう==よくなりました==。',translation:'Thanks for asking, I’m all better now!'},
   ],
  },
  examples:{
   heading:'Vivid and natural for shifting seasons, recovery, and growth.',
   lead:'Pair with **だんだん** (“gradually / little by little”) to make transitions sound effortlessly native: **だんだん暖[あたた]かくなりましたね** (“It’s been getting warmer and warmer, hasn’t it?”).',
   sentence:{
    label:'Sentence · Seasonal shift',
    ja:'春[はる]になって、だんだん==暖[あたた]かくなりました==。',
    translation:'Spring arrived and it gradually got warmer.',
    note:'Shows both patterns side by side: 春[はる]になって (noun + になる) and 暖[あたた]かくなりました (い-adj + くなる).',
   },
   dialogue:{
    label:'Dialogue · Catching up with an old friend',
    turns:[
     {speaker:'A',ja:'わあ、お嬢[じょう]さん、すっかり==大[おお]きくなりました==ね！',translation:'Whoa, your daughter has grown so big!'},
     {speaker:'B',ja:'ええ、今年[ことし]もう中学生[ちゅうがくせい]なんです。',translation:'Yes, she’s already in middle school this year.'},
    ],
    note:'大[おお]きくなりました (“has grown big”) is a warm, classic remark when greeting friends’ kids.',
   },
   reading:{
    label:'Short reading · Autumn in Japan',
    ja:'十月[じゅうがつ]に入[はい]って、毎日[まいにち]とても==涼[すず]しくなりました==。夕方[ゆうがた]は五時[ごじ]ごろにもう==暗[くら]くなります==。木[き]の葉[は]も==赤[あか]くなりました==。',
    translation:'Once October arrived, every day became really cool. In the evening it already gets dark around five. The tree leaves turned red too.',
    note:'涼[すず]しい → 涼[すず]しくなりました, 暗[くら]い → 暗[くら]くなります, 赤[あか]い → 赤[あか]くなりました.',
   },
   comparison:{
    heading:'い-adj + くなる vs な-adj / Noun + になる',
    leftLabel:'い-adj → くなります',
    rightLabel:'な-adj / Noun → になります',
    rows:[
     {aspect:'Connector',left:'Swap い → **く** + なります',right:'Attach **に** + なります directly'},
     {aspect:'Example',left:'暖[あたた]か==くなります==・==よくなります==',right:'きれい==になります==・春[はる]==になります==',ja:true},
     {aspect:'Watch out',left:'いい → **よくなります** (never いく!)',right:'きれい → **きれいになります** (な-adj!)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'いい becomes よくなります, never いくなります',
     wrong:'天気[てんき]がいくなりました。',
     right:'天気[てんき]が==よくなりました==。',
     reason:'Just like its negative and past forms, **いい** shifts from **よい** → **よくなります / よくなりました**.',
    },
    {
     kind:'error',
     badge:'い-adjectives never take になります',
     wrong:'最近[さいきん]、寒[さむ]いになりました。',
     right:'最近[さいきん]、==寒[さむ]くなりました==。',
     reason:'Always swap **い → く** before なります (**寒[さむ]くなりました**), never attach になります.',
    },
   ],
  },
  writing:{
   heading:'Try describing two changes in weather or daily life with くなります.',
   prompt:'Write 2 sentences using い-adjective + くなります / くなりました (about weather, health, or everyday items).',
   aids:[
    {ja:'暖[あたた]かくなりました',meaning:'got warm'},
    {ja:'涼[すず]しくなりました',meaning:'got cool'},
    {ja:'よくなりました',meaning:'got better / improved'},
    {ja:'だんだん',meaning:'gradually'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts the final い into く cleanly before なります / なりました.',
    'Uses よくなります if conjugating いい.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'い-adj (drop い) + ==くなります==',isJa:true},
    {key:'Past',value:'い-adj (drop い) + ==くなりました==',isJa:true},
    {key:'Exception',value:'いい → ==よくなります / よくなりました==',isJa:true},
    {key:'Gradual',value:'だんだん + 〜==くなります==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always conjugate **いい → よくなります** (never いくなります), and never attach **になります** to い-adjectives.',
   reminder:{ja:'最近[さいきん]、だんだん==暖[あたた]かくなりました==ね。',translation:'Lately it’s gradually gotten warmer, hasn’t it?'},
   relatedTitle:'Change-of-state partners',
   related:[
    {ja:'な-adj / N になります',meaning:'become (な-adj & nouns)'},
    {ja:'N にします',meaning:'actively choose / decide on'},
    {ja:'〜でしょう',meaning:'predicting weather changes'},
   ],
  },
  practiceLead:'Change the final い of any い-adjective to く before なります, and remember いい → よくなります.',
 },

 G119:{
  id:'G119',
  strandLabel:'Change of State · な-Adjective & Noun + になる',
  meaning:{
   heading:'Describe a change (“become …”) for な-adjectives and nouns with になります.',
   lead:'While い-adjectives use **くなる**, **な-adjectives** and **nouns** take **になります**! Use it for career goals (**医者[いしゃ]になります** = “become a doctor”), birthdays (**二十歳[はたち]になります**), and skill progress (**日本語[にほんご]が上手[じょうず]になりました** = “became skilled”)!',
   beforeAfter:{
    beforeLabel:'Static state',
    beforeText:'この部屋[へや]はきれいです。',
    beforeIsJapanese:true,
    beforeSub:'This room is clean.',
    afterLabel:'Changed into a new state (な-adj + になります)',
    afterJa:'掃除[そうじ]をして、部屋[へや]が==きれいになりました==。',
    afterSub:'After cleaning, the room became spotless.',
   },
   breakdownTitle:'Sentence breakdown · な-adj stem / noun + に + なります',
   tokens:[
    {ja:'部屋[へや]が',role:'What changed',literal:'the room'},
    {ja:'静[しず]か==に==',role:'New state (な-adj + に)',literal:'quiet',focus:true},
    {ja:'==なりました==',role:'“Became”',literal:'became',focus:true},
   ],
  },
  formation:{
   heading:'Add になります after a な-adjective stem or noun.',
   lead:'Super clean rule: **never include な** before になります (**静[しず]かになります**, never 静[しず]かなになります)! And remember **きれい** is a な-adjective, so it is **きれいになります** (never きれくなります)!',
   chainTitle:'な-adjective / Noun → になります',
   chainKind:'transform',
   steps:[
    {form:'な-adj / Noun',label:'静[しず]か / きれい / 医者[いしゃ]'},
    {form:'Add に',label:'静[しず]か==に== / きれい==に== / 医者[いしゃ]==に=='},
    {form:'〜==になります / なりました==',label:'静[しず]かになりました / 医者[いしゃ]になります',focus:true},
   ],
   tables:[
    {
     heading:'Everyday uses of な-adj / N + になります',
     headers:['Type','Example sentence','Meaning'],
     rows:[
      {cells:['な-adjective','たくさん練習[れんしゅう]して、==上手[じょうず]になりました==。','With lots of practice, I got good at it.'],jaCols:[1],badge:{text:'Progress',tone:'mint'}},
      {cells:['い-ending な-adj!','花[はな]を飾[かざ]って、部屋[へや]が==きれいになりました==。','With flowers up, the room became lovely.'],jaCols:[1],badge:{text:'きれい!',tone:'sand'}},
      {cells:['Goal (Noun)','将来[しょうらい]、先生[せんせい]==になりたいです==。','In the future I want to become a teacher.'],jaCols:[1]},
      {cells:['Time / season','もうすぐ十二月[じゅうにがつ]==になります==。','It will soon be December.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'将来[しょうらい]、何[なに]==になりたいですか==。',translation:'What do you want to become in the future?'},
    {speaker:'B',ja:'日本語[にほんご]の先生[せんせい]==になりたいです==。',translation:'I want to become a Japanese teacher.'},
   ],
  },
  examples:{
   heading:'Essential for dreams, birthdays, recoveries, and how places change.',
   lead:'Pairing this with たい gives **N になりたいです** (“I want to become …”)—one of the most heartfelt expressions for talking about future ambitions.',
   sentence:{
    label:'Sentence · Neighborhood improvements',
    ja:'新[あたら]しい駅[えき]ができて、この町[まち]は==便利[べんり]になりました==。',
    translation:'With the new station built, this town became convenient.',
    note:'便利[べんり] (な-adj) + になりました = became convenient.',
   },
   dialogue:{
    label:'Dialogue · Checking on a friend’s recovery',
    turns:[
     {speaker:'A',ja:'もうすっかり==元気[げんき]になりました==か。',translation:'Are you completely back to full health now?'},
     {speaker:'B',ja:'はい、昨日[きのう]からとても==元気[げんき]になりました==！',translation:'Yes, I’ve been feeling totally fine since yesterday!'},
    ],
    note:'元気[げんき]になりました (“recovered / feeling well again”) is warm and reassuring.',
   },
   reading:{
    label:'Short reading · One year in Japan',
    ja:'日本[にほん]へ来[き]て一年[いちねん]==になりました==。初[はじ]めは少[すこ]し不安[ふあん]でしたが、今[いま]は日本[にほん]の生活[せいかつ]が大好[だいす]き==になりました==。日本語[にほんご]も前[まえ]より==上手[じょうず]になりました==。',
    translation:'It has been one year since I came to Japan. At first I was a little anxious, but now I’ve come to love life in Japan. My Japanese has gotten better than before too.',
    note:'A whole paragraph showcasing になります with nouns (一年[いちねん]) and な-adjectives (大好[だいす]き, 上手[じょうず]).',
   },
   comparison:{
    heading:'きれい (な-adj) vs 寒[さむ]い (い-adj) with なる',
    leftLabel:'な-adj → になります',
    rightLabel:'い-adj → くなります',
    rows:[
     {aspect:'Form',left:'Stem + **に** + なります',right:'Drop い + **く** + なります'},
     {aspect:'Example',left:'==きれいになります==・==元気[げんき]になります==',right:'==寒[さむ]くなります==・==よくなります==',ja:true},
     {aspect:'Common slip',left:'きれくなります (×)',right:'寒[さむ]いになります (×)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい is a な-adj → きれいになります',
     wrong:'部屋[へや]がきれくなりました。',
     right:'部屋[へや]が==きれいになりました==。',
     reason:'Even though it ends in い, **きれい** is a な-adjective and always takes **きれいになりました**.',
    },
    {
     kind:'error',
     badge:'Never leave な before になります',
     wrong:'町[まち]が静[しず]かなになりました。',
     right:'町[まち]が==静[しず]かになりました==。',
     reason:'Attach **になります** directly to the な-adjective stem (no な).',
    },
   ],
  },
  writing:{
   heading:'Try writing one goal and one positive change with になります.',
   prompt:'Write 2 sentences using な-adj / N + になります / なりました / になりたいです.',
   aids:[
    {ja:'〜になりたいです',meaning:'want to become …'},
    {ja:'元気[げんき]になりました',meaning:'got well / energetic again'},
    {ja:'上手[じょうず]になりました',meaning:'got skilled at'},
    {ja:'きれいになりました',meaning:'became clean / pretty'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses になります cleanly without inserting な for な-adjectives and nouns.',
    'Treats きれい / 有名[ゆうめい] as な-adjectives (になります, not くなる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'な-adjective',value:'な-adj (no な) + ==になります==',isJa:true},
    {key:'Noun',value:'N + ==になります==',isJa:true},
    {key:'Future goal',value:'N + ==になりたいです==',isJa:true},
    {key:'い-ending traps',value:'きれい==になります== · 有名[ゆうめい]==になります==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never write **きれくなる** or **静[しず]かなになる**—every な-adjective stem and noun connects straight to **になります**.',
   reminder:{ja:'将来[しょうらい]、日本語[にほんご]の先生[せんせい]==になりたいです==。',translation:'In the future I want to become a Japanese teacher.'},
   relatedTitle:'Change-of-state partners',
   related:[
    {ja:'い-adj くなります',meaning:'become (for い-adjectives)'},
    {ja:'N にします',meaning:'choose / decide on N'},
    {ja:'〜でしょう',meaning:'prediction / forecast'},
   ],
  },
  practiceLead:'Attach な-adjective stems and nouns directly to になります (no な), including きれい and 有名[ゆうめい].',
 },

 G120:{
  id:'G120',
  strandLabel:'Prediction · Probably (でしょう)',
  meaning:{
   heading:'Express a polite prediction (“probably”) with でしょう.',
   lead:'Turn on a Japanese weather forecast and you’ll hear this every few seconds: **明日[あした]は晴[は]れるでしょう** (“Tomorrow will probably be sunny”)! **でしょう** expresses a **polite prediction**—or, with rising intonation, a warm **“… right?”** seeking agreement.',
   beforeAfter:{
    beforeLabel:'Definite statement (～ます)',
    beforeText:'明日[あした]、雨[あめ]が降[ふ]ります。',
    beforeIsJapanese:true,
    beforeSub:'It will rain tomorrow. (Stated as fact)',
    afterLabel:'Polite prediction (plain form + でしょう)',
    afterJa:'明日[あした]、雨[あめ]が==降[ふ]るでしょう==。',
    afterSub:'It will probably rain tomorrow.',
   },
   breakdownTitle:'Sentence breakdown · plain form (drop だ for nouns/な-adj) + でしょう',
   tokens:[
    {ja:'明日[あした]は',role:'Time',literal:'tomorrow'},
    {ja:'暖[あたた]かい',role:'Plain い-adjective',literal:'warm'},
    {ja:'==でしょう==',role:'Polite prediction',literal:'probably / likely',focus:true},
   ],
  },
  formation:{
   heading:'Attach でしょう after the plain form.',
   lead:'One golden link rule: **Plain Verb + でしょう**, **い-adj + でしょう**, and for **nouns & な-adjectives drop だ** (**雨[あめ]でしょう**, **暇[ひま]でしょう**—never 雨[あめ]だでしょう)! The casual twin among friends is **だろう**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Plain form (V / い-adj / N without だ)',label:'降[ふ]る / 寒[さむ]い / 晴[は]れ'},
    {form:'==でしょう==。',label:'“Probably / likely …”',focus:true},
   ],
   workedParts:['午後[ごご]から風[かぜ]が強[つよ]く','==なるでしょう==。'],
   workedTranslation:'From the afternoon, the wind will probably pick up.',
   tables:[
    {
     heading:'Linking でしょう to every word type',
     headers:['Word type','Form + でしょう','Meaning'],
     rows:[
      {cells:['Verbs','明日[あした]は雪[ゆき]が==降[ふ]るでしょう==。','It will probably snow tomorrow.'],jaCols:[1]},
      {cells:['い-adjectives','今夜[こんや]はとても==寒[さむ]いでしょう==。','Tonight will probably be very cold.'],jaCols:[1]},
      {cells:['な-adj (no だ!)','あの店[みせ]は今[いま]==暇[ひま]でしょう==。','That shop is probably quiet right now.'],jaCols:[1],badge:{text:'Drop だ!',tone:'sand'}},
      {cells:['Nouns (no だ!)','明日[あした]はたぶん==晴[は]れでしょう==。','Tomorrow will probably be clear.'],jaCols:[1],badge:{text:'Weather',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]の天気[てんき]はどうですか。',translation:'How’s tomorrow’s weather looking?'},
    {speaker:'B',ja:'いい天気[てんき]==でしょう==。たぶん晴[は]れますよ。',translation:'It’ll probably be nice! Likely sunny.'},
   ],
  },
  examples:{
   heading:'Two handy uses: prediction (falling tone) and “… right?” (rising tone).',
   lead:'Listening tip: with **falling intonation**, **でしょう** makes a polite prediction (“probably …”). With **rising intonation** (**このケーキ、おいしいでしょう？**), it means **“… delicious, right?”** when you expect the listener to agree!',
   sentence:{
    label:'Sentence · TV weather forecast',
    ja:'明日[あした]の朝[あさ]は少[すこ]し==寒[さむ]いでしょう==。',
    translation:'Tomorrow morning will probably be a bit chilly.',
    note:'Plain form + でしょう is the signature style of Japanese weather forecasts.',
   },
   dialogue:{
    label:'Dialogue · Seeking warm agreement (rising tone)',
    turns:[
     {speaker:'A',ja:'ほら、あのカフェのパンケーキ、おいしい==でしょう==？',translation:'See? That café’s pancakes are delicious, right?'},
     {speaker:'B',ja:'うん、本当[ほんとう]においしい！教[おし]えてくれてありがとう。',translation:'Yeah, they really are! Thanks for telling me about it.'},
    ],
    note:'With a rising tone, でしょう? feels friendly and engaging when sharing something you expect them to enjoy.',
   },
   reading:{
    label:'Short reading · Weekend forecast',
    ja:'土曜日[どようび]は全国[ぜんこく]的[てき]に==晴[は]れるでしょう==。昼間[ひるま]は二十度[にじゅうど]ぐらいまで==暖[あたた]かくなるでしょう==。でも、日曜日[にちようび]の夜[よる]は雨[あめ]==でしょう==。',
    translation:'Saturday will likely be sunny nationwide. During the day it will probably warm up to around 20 degrees. However, Sunday night will likely bring rain.',
    note:'See all three links cleanly: 晴[は]れるでしょう (verb), 暖[あたた]かくなるでしょう (verb), 雨[あめ]でしょう (noun without だ).',
   },
   comparison:{
    heading:'〜でしょう (strong likelihood) vs 〜かもしれません (50/50 possibility)',
    leftLabel:'〜でしょう',
    rightLabel:'〜かもしれません (N4/bonus)',
    rows:[
     {aspect:'Certainty',left:'**Fairly confident / evidence-based** (“probably”)',right:'**Uncertain** (“might / maybe”)'},
     {aspect:'Typical adverb',left:'Often paired with **たぶん** (“probably”)',right:'Often paired with **もしかしたら** (“perhaps”)'},
     {aspect:'Example',left:'明日[あした]は==雨[あめ]でしょう==。',right:'明日[あした]は雨[あめ]かもしれません。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never put だ before でしょう',
     wrong:'明日[あした]は雨[あめ]だでしょう。',
     right:'明日[あした]は==雨[あめ]でしょう==。',
     reason:'After nouns and な-adjectives, **drop だ** and attach **でしょう** straight on (**雨[あめ]でしょう**, **静[しず]かでしょう**).',
    },
    {
     kind:'error',
     badge:'Never use ます / です before でしょう',
     wrong:'明日[あした]、降[ふ]りますでしょう。',
     right:'明日[あした]、==降[ふ]るでしょう==。',
     reason:'Always use **plain form** (降[ふ]る, 寒[さむ]い, 降[ふ]らない) before でしょう, never ます or です.',
    },
   ],
  },
  writing:{
   heading:'Try making two weather or everyday predictions with でしょう.',
   prompt:'Write 2 prediction sentences using plain form + でしょう (about tomorrow’s weather or a familiar place).',
   aids:[
    {ja:'降[ふ]るでしょう',meaning:'will probably fall (rain)'},
    {ja:'晴[は]れでしょう',meaning:'will probably be sunny'},
    {ja:'寒[さむ]いでしょう',meaning:'will probably be cold'},
    {ja:'たぶん',meaning:'probably'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses plain form (never ます/です) right before でしょう.',
    'Omits だ after nouns and な-adjectives before でしょう.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb / い-adj',value:'V (plain) / い-adj + ==でしょう==',isJa:true},
    {key:'Noun / な-adj',value:'N / な-adj (no だ!) + ==でしょう==',isJa:true},
    {key:'Falling tone',value:'Polite prediction (“probably …”)'},
    {key:'Rising tone',value:'Warm confirmation (“… right?”)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always place **plain forms** before でしょう (never ます/です) and **drop だ** after nouns and な-adjectives (**雨[あめ]でしょう**).',
   reminder:{ja:'明日[あした]、雨[あめ]が==降[ふ]るでしょう==。',translation:'It will probably rain tomorrow.'},
   relatedTitle:'Weather & change partners',
   related:[
    {ja:'い-adj くなります',meaning:'become (い-adjectives)'},
    {ja:'な-adj / N になります',meaning:'become (な-adj / nouns)'},
    {ja:'普通形[ふつうけい]',meaning:'plain form (base for でしょう)'},
   ],
  },
  practiceLead:'Attach でしょう cleanly to plain forms—dropping だ after nouns/な-adjectives and avoiding ます/です.',
 },
};
