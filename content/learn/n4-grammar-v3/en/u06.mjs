export default {
 G035:{
  id:'G035',
  strandLabel:'Comparison & Quantity · Comparing Two Things (より〜のほうが)',
  meaning:{
   heading:'Compare two items to state which one ranks higher.',
   lead:'Weighing two jackets, two cities, or two commute options? Use ==AよりBのほうが==! One easy anchor keeps you error-free: **より** marks the **baseline (“than A”)**, while **のほうが** marks the **winner (“B is more …”)**.',
   beforeAfter:{
    beforeLabel:'Describing a single item',
    beforeText:'Bのジャケットは高[たか]いです。',
    beforeIsJapanese:true,
    beforeSub:'Jacket B is expensive.',
    afterLabel:'Comparing two items (より〜のほうが)',
    afterJa:'Aのジャケット==より==Bのジャケット==のほうが==高[たか]いです。',
    afterSub:'Jacket B is more expensive than Jacket A.',
   },
   breakdownTitle:'Sentence breakdown · baseline (より) vs winner (のほうが)',
   tokens:[
    {ja:'Aのジャケット==より==',role:'Comparison baseline',literal:'than Jacket A',focus:true},
    {ja:'Bのジャケット==のほうが==',role:'Higher-ranking item',literal:'Jacket B is the one more',focus:true},
    {ja:'高[たか]いです',role:'Quality compared',literal:'expensive'},
   ],
   contextSignals:['AよりBのほうが〜','〜よりずっと〜 (much more)','どちらのほうが〜ですか','BのほうがAより〜'],
  },
  formation:{
   heading:'Attach より to the baseline and のほうが to the higher-ranking item.',
   lead:'You can flip the order to **BのほうがAより〜** with zero change in meaning, as long as **より** stays on the baseline and **のほうが** stays on the winner! When comparing actions (verbs), drop の and attach **ほうが** directly to the dictionary form (**V辞書形[じしょけい] + ほうが**).',
   chainTitle:'A (baseline) + より + B (winner) + のほうが + Quality',
   chainKind:'formula',
   steps:[
    {form:'A + ==より==',label:'“than A”'},
    {form:'B + ==のほうが==',label:'“B is more …”',focus:true},
    {form:'い-adj / な-adj / V',label:'高[たか]い · 静[しず]か · 便利[べんり]'},
   ],
   tables:[
    {
     heading:'Using 〜より〜のほうが with nouns & actions',
     headers:['Comparing','Structure','Example','Meaning'],
     rows:[
      {
       cells:['Nouns (N)','N1==より==N2==のほうが==〜','バス==より==電車[でんしゃ]==のほうが==速[はや]いです。','Trains are faster than buses.'],
       jaCols:[1,2],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['Flipped order','N2==のほうが==N1==より==〜','電車[でんしゃ]==のほうが==バス==より==速[はや]いです。','Trains are faster than buses.'],
       jaCols:[1,2],
      },
      {
       cells:['Actions (V)','V1==より==V2==ほうが==〜','買[か]う==より==作[つく]る==ほうが==安[やす]いです。','Making it yourself is cheaper than buying it.'],
       jaCols:[1,2],
       badge:{text:'Verbs drop の',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** A relative comparison (**より〜のほうが**) does not mean “too expensive” or “the best.” Even if both jackets are cheap (3,000 yen vs. 3,500 yen), Jacket B is still **Aより高[たか]い**!',
   qa:[
    {speaker:'A',ja:'夏[なつ]と冬[ふゆ]と、どちら==のほうが==好[す]きですか。',translation:'Between summer and winter, which do you like better?'},
    {speaker:'B',ja:'夏[なつ]==より==冬[ふゆ]==のほうが==好[す]きです。涼[すず]しいですから。',translation:'I like winter better than summer, because it’s cool.'},
   ],
  },
  examples:{
   heading:'Everyday workhorse for comparing prices, weights, commute times, and personal preferences.',
   lead:'Drop in **ずっと** (“much / far”) right before the adjective when the gap between the two items is huge.',
   sentence:{
    label:'Sentence · Comparing two jackets in a shop',
    ja:'Aのジャケット==より==Bのジャケット==のほうが==高[たか]いです。',
    translation:'Jacket B is more expensive than Jacket A.',
    note:'A = baseline (より), B = more expensive item (のほうが).',
   },
   dialogue:{
    label:'Dialogue · Picking a route to the airport',
    turns:[
     {speaker:'A',ja:'空港[くうこう]へはタクシーと電車[でんしゃ]と、どちら==のほうが==早[はや]いですか。',translation:'To the airport, which is faster—taxi or train?'},
     {speaker:'B',ja:'夕方[ゆうがた]は道[みち]が混[こ]むので、タクシー==より==電車[でんしゃ]==のほうが==ずっと早[はや]いですよ。',translation:'Traffic gets jammed in the evening, so the train is much faster than a taxi.'},
    ],
    note:'ずっと emphasizes a big gap (“far faster”).',
   },
   reading:{
    label:'Short reading · Choosing a new apartment',
    ja:'今[いま]、二[ふた]つのアパートで迷[まよ]っています。駅[えき]の近[ちか]くの部屋[へや]==より==、公園[こうえん]の近[ちか]くの部屋[へや]==のほうが==広[ひろ]くて静[しず]かです。でも、通勤[つうきん]には駅[えき]の近[ちか]く==のほうが==便利[べんり]なので、もう少[すこ]し考[かんが]えます。',
    translation:'Right now I’m torn between two apartments. Compared to the room near the station, the one by the park is bigger and quieter. Still, for commuting, being near the station is more convenient, so I’ll think a little longer.',
    note:'Once the baseline is clear from context, you can drop Aより (駅[えき]の近[ちか]くのほうが便利[べんり]).',
   },
   comparison:{
    heading:'Comparison · AよりBのほうが vs AはBほど〜ない',
    columns:[
     {label:'AよりBのほうが〜',tone:'mint'},
     {label:'AはBほど〜ない',tone:'sky'},
    ],
    rows:[
     {aspect:'Spotlight',cells:['Highlights the **higher-ranking item (B)**','Highlights the **lower-ranking item (A)**']},
     {aspect:'Predicate',cells:['**Affirmative** (`高[たか]いです`)','**Negative** (`高[たか]くありません`)']},
     {aspect:'Equivalent pair',ja:true,cells:['A==より==B==のほうが==軽[かる]いです。','AはB==ほど==軽[かる]==くありません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not flip A and B!',
     wrong:'A（五千円[ごせんえん]）のほうが高[たか]いです。B（八千円[はっせんえん]）より。',
     right:'A（五千円[ごせんえん]）==より==B（八千円[はっせんえん]）==のほうが==高[たか]いです。',
     reason:'**のほうが** must mark whichever item has **more** of the quality (B = 8,000 yen), while **より** marks the baseline (A = 5,000 yen).',
    },
    {
     kind:'boundary',
     badge:'“More expensive” (より) ≠ “too expensive” (すぎる)',
     wrong:'このシャツはあれより高[たか]すぎます。',
     right:'このシャツはあれ==より==少[すこ]し高[たか]いです。',
     reason:'**より** compares two items relatively (“a bit pricier”), whereas **すぎる** judges that something exceeds an acceptable limit.',
    },
   ],
  },
  writing:{
   heading:'Compare two objects, foods, or modes of transport you use often.',
   prompt:'Write 1–2 sentences using AよりBのほうが〜 highlighting one clear difference.',
   starter:'（A）==より==（B）==のほうが==（adjective）です。',
   aids:[
    {ja:'ずっと',meaning:'much / far more'},
    {ja:'便利[べんり]',meaning:'convenient'},
    {ja:'軽[かる]い',meaning:'lightweight'},
    {ja:'静[しず]か',meaning:'quiet'},
    {ja:'安[やす]い',meaning:'inexpensive'},
   ],
   placeholder:'Write your two-item comparison here…',
   rubric:[
    'Attaches より to the baseline and のほうが to the higher-ranking item.',
    'Matches the adjective logically to the two things compared.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Nouns',value:'A==より== B==のほうが== 〜',isJa:true},
    {key:'Actions',value:'V1==より== V2==ほうが== 〜',isJa:true},
    {key:'Emphasis',value:'AよりBのほうが==ずっと==〜',isJa:true},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'The winner always gets のほうが!',
   exceptionBody:'Whether written **AよりBのほうが** or **BのほうがAより**, the item with more of the quality always takes **のほうが**.',
   reminder:{ja:'車[くるま]==より==電車[でんしゃ]==のほうが==速[はや]いです。',translation:'Trains are faster than cars.'},
   relatedTitle:'Comparison family',
   related:[
    {ja:'〜ほど〜ない',meaning:'not as … as'},
    {ja:'〜すぎる',meaning:'too …'},
    {ja:'一番[いちばん]',meaning:'most … (3+ items)'},
   ],
  },
  practiceLead:'Keep より on the baseline and のほうが on the higher-ranking item, and ensure the adjective matches the actual comparison.',
 },

 G036:{
  id:'G036',
  strandLabel:'Comparison & Quantity · Not As … As (ほど〜ない)',
  meaning:{
   heading:'State that something does not reach the level of its benchmark.',
   lead:'Want a softer way to compare—like **“Today isn’t as cold as yesterday”** or **“Jacket A isn’t as light as Jacket B”**? Use ==AはBほど〜ない==! Here **B** sets the **upper benchmark**, and the negative predicate at the end shows A falls short of it.',
   beforeAfter:{
    beforeLabel:'Absolute negative statement',
    beforeText:'Aのジャケットは軽[かる]くありません。',
    beforeIsJapanese:true,
    beforeSub:'Jacket A is not light (it is heavy).',
    afterLabel:'Relative benchmark comparison (ほど〜ない)',
    afterJa:'AのジャケットはBのジャケット==ほど==軽[かる]==くありません==。',
    afterSub:'Jacket A is not as light as Jacket B.',
   },
   breakdownTitle:'Sentence breakdown · topic (は) + benchmark (ほど) + negative predicate',
   tokens:[
    {ja:'Aのジャケットは',role:'Item evaluated',literal:'Jacket A'},
    {ja:'Bのジャケット==ほど==',role:'Upper benchmark',literal:'as much as Jacket B',focus:true},
    {ja:'軽[かる]==くありません==',role:'Negative predicate',literal:'is not light',focus:true},
   ],
   contextSignals:['AはBほど〜ない','思[おも]ったほど〜ない (not as … as expected)','今年[ことし]は去年[きょねん]ほど〜ない','〜ほど〜くありません / ではありません'],
  },
  formation:{
   heading:'Put ほど after the benchmark, then close with a negative predicate.',
   lead:'Match the negative ending to the predicate type: い-adjectives take ==〜くない / 〜くありません==, な-adjectives take ==〜じゃない / 〜ではありません==, and verbs take ==V-ない / V-ません==.',
   chainTitle:'A は + B ほど + Negative Predicate',
   chainKind:'formula',
   steps:[
    {form:'A は',label:'Item evaluated'},
    {form:'B ==ほど==',label:'Upper benchmark'},
    {form:'==〜くない / じゃない / V-ない==',label:'Must be negative!',focus:true},
   ],
   tables:[
    {
     heading:'Closing negative forms for 〜ほど〜ない across word classes',
     headers:['Predicate','Negative ending','Example sentence','Meaning'],
     rows:[
      {
       cells:['い-adjective','〜==くありません== / 〜くない','今日[きょう]は昨日[きのう]==ほど==寒[さむ]==くありません==。','Today is not as cold as yesterday.'],
       jaCols:[1,2],
       badge:{text:'い → く',tone:'mint'},
      },
      {
       cells:['な-adjective','〜==ではありません== / じゃない','この町[まち]は東京[とうきょう]==ほど==にぎやか==ではありません==。','This town is not as lively as Tokyo.'],
       jaCols:[1,2],
      },
      {
       cells:['Verb (V)','V-==ません== / V-ない','今年[ことし]は去年[きょねん]==ほど==雪[ゆき]が==降[ふ]りませんでした==。','It didn’t snow as much this year as last year.'],
       jaCols:[1,2],
      },
      {
       cells:['Must-know phrase','思[おも]った==ほど==〜ない','テストは思[おも]った==ほど==難[むずか]==しくなかった==です。','The test wasn’t as hard as I thought.'],
       jaCols:[1,2],
       badge:{text:'High-frequency!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **AはBほど高[たか]くありません** means **“A is not as expensive as B”**—it does NOT mean A is cheap! A might still be pricey; B is simply even pricier.',
   qa:[
    {speaker:'A',ja:'北海道[ほっかいどう]の夏[なつ]は暑[あつ]いですか。',translation:'Are summers in Hokkaido hot?'},
    {speaker:'B',ja:'いいえ、東京[とうきょう]==ほど==暑[あつ]==くありません==よ。過[す]ごしやすいです。',translation:'No, not as hot as Tokyo. It’s very comfortable.'},
   ],
  },
  examples:{
   heading:'Smooth and idiomatic for comparing weather, prices, cities, and correcting first impressions.',
   lead:'**思[おも]ったほど〜ない** (“not as … as I expected”) is one of the handiest everyday Japanese expressions you can master.',
   sentence:{
    label:'Sentence · Comparing jacket weights',
    ja:'AのジャケットはBのジャケット==ほど==軽[かる]==くありません==。',
    translation:'Jacket A is not as light as Jacket B.',
    note:'Means Jacket B is lighter than Jacket A (same truth as AよりBのほうが軽[かる]い).',
   },
   dialogue:{
    label:'Dialogue · Chatting after a horror movie',
    turns:[
     {speaker:'A',ja:'昨日[きのう]見[み]たホラー映画[えいが]、怖[こわ]かった？',translation:'Was that horror movie you watched yesterday scary?'},
     {speaker:'B',ja:'ううん、予告[よこく]で見[み]た==ほど==怖[こわ]==くなかった==よ。',translation:'Nope, it wasn’t as scary as it looked in the trailer.'},
    ],
    note:'ほど can also follow plain clauses like 見[み]たほど or 思[おも]ったほど.',
   },
   reading:{
    label:'Short reading · Moving to a seaside town',
    ja:'先月[せんげつ]、大[おお]きな都会[とかい]から海[うみ]の近[ちか]くの町[まち]へ引[ひ]っ越[こ]しました。ここは前[まえ]の町[まち]==ほど==お店[みせ]が多[おお]==くありません==が、思[おも]った==ほど==不便[ふべん]==ではありません==。空気[くうき]もきれいで、とても気[き]に入[い]っています。',
    translation:'Last month I moved from a big city to a town by the sea. There aren’t as many shops here as in my previous town, but it’s not as inconvenient as I expected. The air is clean too, and I really love it.',
    note:'Notice い-adjective negative (多[おお]くありません) vs. な-adjective negative (不便[ふべん]ではありません).',
   },
   comparison:{
    heading:'Comparison · AはBほど〜ない vs AよりBのほうが〜',
    columns:[
     {label:'AはBほど〜ない',tone:'mint'},
     {label:'AよりBのほうが〜',tone:'sky'},
    ],
    rows:[
     {aspect:'Which ranks higher?',cells:['**B** (marked by ほど)','**B** (marked by のほうが)']},
     {aspect:'Sentence ending',cells:['**Must be negative**','**Affirmative**']},
     {aspect:'Equivalent pair (B taller)',ja:true,cells:['弟[おとうと]は兄[あに]==ほど==背[せ]が高[たか]==くない==。','弟[おとうと]==より==兄[あに]==のほうが==背[せ]が高[たか]い。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'な-adjectives take ではありません, not くありません',
     wrong:'このホテルは駅[えき]のホテルほど静[しず]かくありません。',
     right:'このホテルは駅[えき]のホテル==ほど==静[しず]か==ではありません==。',
     reason:'静[しず]か is a な-adjective, so its negative is **静[しず]かではありません / 静[しず]かじゃないです**, never くありません.',
    },
    {
     kind:'boundary',
     badge:'Don’t reverse A and B!',
     wrong:'富士山[ふじさん]は高尾山[たかおさん]ほど高[たか]くありません。',
     right:'高尾山[たかおさん]は富士山[ふじさん]==ほど==高[たか]==くありません==。',
     reason:'Put the **lower** item in **A (は)** (Mt. Takao) and the **higher** benchmark in **B (ほど)** (Mt. Fuji).',
    },
   ],
  },
  writing:{
   heading:'Compare a city, season, or study experience using 〜ほど〜ない.',
   prompt:'Write 1–2 sentences using AはBほど〜ない or 思[おも]ったほど〜ない.',
   starter:'（A）は（B / 思[おも]った）==ほど==（negative adjective）。',
   aids:[
    {ja:'思[おも]ったほど',meaning:'as … as I thought'},
    {ja:'高[たか]くありません',meaning:'not as expensive'},
    {ja:'難[むずか]しくありません',meaning:'not as difficult'},
    {ja:'不便[ふべん]ではありません',meaning:'not as inconvenient'},
    {ja:'寒[さむ]くありません',meaning:'not as cold'},
   ],
   placeholder:'Write your ほど〜ない comparison here…',
   rubric:[
    'Places the lower item in A (は) and the higher benchmark in B (ほど).',
    'Closes with the right negative form (くありません / ではありません / ません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'い-adj',value:'AはB==ほど== 〜==くない / くありません==',isJa:true},
    {key:'な-adj',value:'AはB==ほど== 〜==じゃない / ではありません==',isJa:true},
    {key:'Verb',value:'AはB==ほど== V-==ない / ません==',isJa:true},
    {key:'Key phrase',value:'思[おも]った==ほど==〜ない (not as … as expected)',isJa:true},
   ],
   exceptionTitle:'B is the HIGHER benchmark!',
   exceptionBody:'In **AはBほど高[たか]くない**, **B** is pricier than **A**—and A isn’t necessarily cheap, just lower than B.',
   reminder:{ja:'日本語[にほんご]は思[おも]った==ほど==難[むずか]==しくありません==。',translation:'Japanese isn’t as hard as I thought.'},
   relatedTitle:'Comparison family',
   related:[
    {ja:'〜より〜のほうが',meaning:'more … than'},
    {ja:'〜ば〜ほど',meaning:'the more …, the more …'},
    {ja:'〜すぎる',meaning:'too …'},
   ],
  },
  practiceLead:'Keep A as the lower item and B as the upper benchmark, and match the negative ending to い-adjectives, な-adjectives, and verbs.',
 },

 G037:{
  id:'G037',
  strandLabel:'Comparison & Quantity · Excess (すぎる)',
  meaning:{
   heading:'Express that an action or quality goes beyond a reasonable limit.',
   lead:'Want to say a jacket is **too expensive**, a room is **too quiet**, or you **ate too much**? Attach ==〜すぎる== (**〜すぎます**) to a verb or adjective stem! Once combined, the whole word conjugates as a **Group 2 verb** (`すぎます`, `すぎました`, `すぎない`).',
   beforeAfter:{
    beforeLabel:'Ordinary description',
    beforeText:'Aのジャケットは高[たか]いです。',
    beforeIsJapanese:true,
    beforeSub:'Jacket A is expensive.',
    afterLabel:'Beyond your limit / budget (すぎる)',
    afterJa:'Aのジャケットは==高[たか]すぎます==。',
    afterSub:'Jacket A is too expensive.',
   },
   breakdownTitle:'Sentence breakdown · bare stem + すぎる',
   tokens:[
    {ja:'Aのジャケットは',role:'Topic',literal:'Jacket A'},
    {ja:'高[たか]',role:'い-adj stem (drop い)',literal:'expensive'},
    {ja:'==すぎます==',role:'Excess (Group 2 verb)',literal:'too much!',focus:true},
   ],
   contextSignals:['高[たか]すぎる / 安[やす]すぎる','食[た]べすぎる / 飲[の]みすぎる','働[はたら]きすぎる','ちょっと〜すぎます'],
  },
  formation:{
   heading:'Drop ます, い, or な, then attach すぎる.',
   lead:'One clean principle: **take the bare stem** (no ます, no い, no な) and add ==すぎる==. Only **two irregulars to memorize**: **いい → **==よすぎる== (too good) and **ない → **==なさすぎる== (far too little / lacking)!',
   chainTitle:'Bare stem (V / い / な) + すぎる',
   chainKind:'transform',
   steps:[
    {form:'食[た]べます · 高[たか]い · 静[しず]かな',label:'Source form'},
    {form:'Drop ます / い / な',label:'食[た]べ · 高[たか] · 静[しず]か'},
    {form:'==＋ すぎる / すぎます==',label:'食[た]べすぎる · 高[たか]すぎる · 静[しず]かすぎる',focus:true},
   ],
   tables:[
    {
     heading:'Attaching 〜すぎる across word classes',
     headers:['Word class','Rule','Examples','Meaning'],
     rows:[
      {
       cells:['Verb (V)','ます-stem + ==すぎる==','食[た]べ==すぎる== · 働[はたら]き==すぎる==','overeat / overwork'],
       jaCols:[1,2],
      },
      {
       cells:['い-adjective','Drop い + ==すぎる==','高[たか]==すぎる== · 暑[あつ]==すぎる==','too expensive / too hot'],
       jaCols:[1,2],
      },
      {
       cells:['な-adjective','Drop な + ==すぎる==','静[しず]か==すぎる== · 簡単[かんたん]==すぎる==','too quiet / too easy'],
       jaCols:[1,2],
      },
      {
       cells:['Exceptions','Memorize directly!','いい → ==よすぎる== · ない → ==なさすぎる==','too good / far too little'],
       jaCols:[2],
       badge:{text:'Must memorize!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜すぎる** doesn’t always mean “numerically large”—**安[やす]すぎる** (“suspiciously too cheap”) or **小[ちい]さすぎる** (“too small”) also take すぎる whenever something goes past the right fit for the situation.',
   qa:[
    {speaker:'A',ja:'おなか、大丈夫[だいじょうぶ]ですか。顔色[かおいろ]が悪[わる]いですよ。',translation:'Is your stomach okay? You look pale.'},
    {speaker:'B',ja:'すみません、昼[ひる]ごはんを==食[た]べすぎました==。',translation:'Sorry, I ate way too much for lunch.'},
   ],
  },
  examples:{
   heading:'Super versatile for shopping, food, weather, sizing, and overworking.',
   lead:'Because すぎる is a Group 2 verb, you can freely conjugate it into past (`すぎました`), て-form (`すぎて`), or polite advice (`すぎないでください` = “Please don’t overdo…”).',
   sentence:{
    label:'Sentence · Judging price while shopping',
    ja:'Aのジャケットは==高[たか]すぎます==。',
    translation:'Jacket A is too expensive.',
    note:'高[たか]い → drop い → 高[たか]すぎます.',
   },
   dialogue:{
    label:'Dialogue · Coworker checking on someone’s health',
    turns:[
     {speaker:'A',ja:'最近[さいきん]、毎日[まいにち]夜[よる]十時[じゅうじ]まで会社[かいしゃ]にいますね。',translation:'Lately you’ve been at the office until 10 p.m. every day.'},
     {speaker:'B',ja:'はい、少[すこ]し==働[はたら]きすぎている==かもしれません。今週末[こんしゅうまつ]はしっかり休[やす]みます。',translation:'Yeah, I might be overworking a bit. I’ll get proper rest this weekend.'},
    ],
    note:'働[はたら]きすぎている uses ている for an ongoing state of overwork.',
   },
   reading:{
    label:'Short reading · Wrong shoe size ordered online',
    ja:'昨日[きのう]、インターネットで買[か]ったスニーカーが届[とど]きました。デザインはとてもよかったのですが、履[は]いてみたら少[すこ]し==小[ちい]さすぎました==。かといって一[ひと]つ上[うえ]のサイズは==大[おお]きすぎる==気[き]がします。お店[みせ]に相談[そうだん]してみようと思[おも]います。',
    translation:'Yesterday the sneakers I ordered online arrived. The design was great, but when I tried them on they were a little too small. Then again, I feel like one size up would be too big. I think I’ll check with the shop.',
    note:'小[ちい]さすぎました and 大[おお]きすぎる drop い before すぎる.',
   },
   comparison:{
    heading:'Comparison · とても〜 vs 〜すぎる',
    columns:[
     {label:'とても + Adjective',tone:'mint'},
     {label:'Stem + すぎる',tone:'sky'},
    ],
    rows:[
     {aspect:'Judgment',cells:['**Very …** (neutral / often positive)','**Too …** (excessive / causes a problem)']},
     {aspect:'Example',ja:true,cells:['このケーキはとても甘[あま]くておいしいです。','このケーキは==甘[あま]すぎて==食[た]べられません。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never leave い or な attached!',
     wrong:'この問題[もんだい]は難[むずか]しいすぎます。',
     right:'この問題[もんだい]は==難[むずか]しすぎます==。',
     reason:'Always drop final **い** on い-adjectives (**難[むずか]しすぎます**) and **な** on な-adjectives (**簡単[かんたん]すぎます**).',
    },
    {
     kind:'boundary',
     badge:'Watch the irregulars いい and ない',
     wrong:'この条件[じょうけん]はいいすぎます。',
     right:'この条件[じょうけん]は==よすぎます==。',
     reason:'**いい** always becomes **よすぎる** (never いいすぎる), and **ない** becomes **なさすぎる**.',
    },
   ],
  },
  writing:{
   heading:'Describe one thing that felt “too much” this week (prices, weather, work, or food).',
   prompt:'Write 1–2 sentences using 〜すぎます / 〜すぎました with either a verb or an adjective.',
   starter:'（topic）はちょっと（V / い / な stem）==すぎます==。',
   aids:[
    {ja:'食[た]べすぎました',meaning:'ate too much'},
    {ja:'高[たか]すぎます',meaning:'too expensive'},
    {ja:'暑[あつ]すぎます',meaning:'too hot'},
    {ja:'頑張[がんば]りすぎないで',meaning:'don’t push yourself too hard'},
    {ja:'よすぎます',meaning:'too good'},
   ],
   placeholder:'Write your 〜すぎる sentence here…',
   rubric:[
    'Drops ます / い / な before すぎる (and uses いい → よすぎる if needed).',
    'Conveys genuinely going beyond a suitable limit.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'ます-stem + ==すぎる== (食[た]べすぎる)',isJa:true},
    {key:'い-adj',value:'Drop い + ==すぎる== (高[たか]すぎる)',isJa:true},
    {key:'な-adj',value:'Drop な + ==すぎる== (静[しず]かすぎる)',isJa:true},
    {key:'Irregulars',value:'いい→==よすぎる== · ない→==なさすぎる==',isJa:true},
   ],
   exceptionTitle:'Memorize the irregular pair!',
   exceptionBody:'Never write いいすぎる or ないすぎる—the standard forms are **よすぎる** and **なさすぎる**.',
   reminder:{ja:'昨日[きのう]はケーキを==食[た]べすぎました==。',translation:'I ate too much cake yesterday.'},
   relatedTitle:'Degree & comparison family',
   related:[
    {ja:'〜より〜のほうが',meaning:'more … than'},
    {ja:'〜ほど〜ない',meaning:'not as … as'},
    {ja:'〜やすい / にくい',meaning:'easy / hard to …'},
   ],
  },
  practiceLead:'Drop ます / い / な before attaching すぎる, remember よすぎる and なさすぎる, and match the sense of going past a reasonable limit.',
 },

 G038:{
  id:'G038',
  strandLabel:'Time, Aspect & Change · Changing a State (くする / にする)',
  meaning:{
   heading:'State that someone intentionally changes an object or situation.',
   lead:'At N5 you learned **〜くなる / 〜になる** (“become …” naturally). When an **agent intentionally makes that change**—like a clerk making price-tag letters **bigger**, you turning the TV volume **down**, or making your room **clean**—swap `なる` for ==する== and mark the changed object with ==を==!',
   beforeAfter:{
    beforeLabel:'Natural / result focus (〜くなる / 〜になる)',
    beforeText:'値札[ねふだ]の文字[もじ]が大[おお]きくなりました。',
    beforeIsJapanese:true,
    beforeSub:'The price-tag lettering became bigger (focus on result).',
    afterLabel:'Intentional change by someone (〜を〜くする)',
    afterJa:'店員[てんいん]は値札[ねふだ]の文字[もじ]を==大[おお]きくしました==。',
    afterSub:'The store clerk made the price-tag lettering bigger.',
   },
   breakdownTitle:'Sentence breakdown · agent (は) + object (を) + target state (く/に) + する',
   tokens:[
    {ja:'店員[てんいん]は',role:'Agent making change',literal:'the store clerk'},
    {ja:'値札[ねふだ]の文字[もじ]を',role:'Changed object (を)',literal:'price-tag lettering'},
    {ja:'==大[おお]きくしました==',role:'Intentionally made big',literal:'enlarged / made bigger',focus:true},
   ],
   contextSignals:['音[おと]を小[ちい]さくする','部屋[へや]をきれいにする','値段[ねだん]を安[やす]くする','〜を〜く / にします'],
  },
  formation:{
   heading:'Change い-adjectives to くする; add にする to な-adjectives and nouns.',
   lead:'Exact mirror of 〜くなる / 〜になる: **い-adj → **==くする== (安[やす]い → 安[やす]くする), **な-adj / N → **==にする== (きれい → きれいにする, 半分[はんぶん] → 半分[はんぶん]にする). Always mark what gets changed with **を**!',
   chainTitle:'Object + を + (い-adj→く / な-adj・N→に) + する',
   chainKind:'transform',
   steps:[
    {form:'大[おお]きい / きれい',label:'Target state'},
    {form:'い→==く== / な→==に==',label:'大[おお]きく · きれいに'},
    {form:'==＋ する / します==',label:'大[おお]きくする · きれいにする',focus:true},
   ],
   tables:[
    {
     heading:'Connection matrix for 〜くする / 〜にする',
     headers:['Word class','Rule','Example sentence','Meaning'],
     rows:[
      {
       cells:['い-adjective','い → ==くする==','テレビの音[おと]を==小[ちい]さくしました==。','I turned the TV volume down.'],
       jaCols:[1,2],
       badge:{text:'い → く',tone:'mint'},
      },
      {
       cells:['な-adjective','Stem + ==にする==','お客[きゃく]さんが来[く]るので、部屋[へや]を==きれいにしました==。','Guests are coming, so I tidied up the room.'],
       jaCols:[1,2],
       badge:{text:'きれい = な!',tone:'sand'},
      },
      {
       cells:['Noun (N)','N + ==にする==','ケーキを==半分[はんぶん]にして==、二人[ふたり]で分[わ]けました。','I cut the cake in half and shared it between us.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Watch な-adjectives ending in the sound i like **きれい** and **有名[ゆうめい]**! They take **きれいにする** (never `きれいくする`). Also check the object particle: **〜を〜くする**, not `〜が〜くする`.',
   qa:[
    {speaker:'A',ja:'すみません、エアコンの温度[おんど]をもう少[すこ]し==高[たか]くして==もいいですか。',translation:'Excuse me, may I raise the AC temperature a bit?'},
    {speaker:'B',ja:'ええ、どうぞ。寒[さむ]かったら==暖[あたた]かくして==くださいね。',translation:'Yes, go ahead. If it’s cold, please make it warmer.'},
   ],
  },
  examples:{
   heading:'Everyday essential for adjusting temperature, volume, promo prices, font size, and tidying up.',
   lead:'Notice the crisp contrast between **〜が〜くなる** (changes on its own / result) and **〜を〜くする** (someone actively makes it that way).',
   sentence:{
    label:'Sentence · Shop display adjustment',
    ja:'店員[てんいん]は値札[ねふだ]の文字[もじ]を==大[おお]きくしました==。',
    translation:'The clerk made the letters on the price tag bigger.',
    note:'大[おお]きい → 大[おお]きく + しました; を marks what was altered.',
   },
   dialogue:{
    label:'Dialogue · In a meeting room',
    turns:[
     {speaker:'A',ja:'後[うし]ろの席[せき]からスライドが見[み]えにくいんですが……。',translation:'The slides are a little hard to see from the back seats…'},
     {speaker:'B',ja:'すみません！すぐ文字[もじ]を==大[おお]きくします==ね。部屋[へや]も少[すこ]し==暗[くら]くしましょう==か。',translation:'Sorry! I’ll make the text larger right away. Shall I dim the room a bit too?'},
    ],
    note:'Both clauses use 〜くする because the speaker is deliberately making the adjustment.',
   },
   reading:{
    label:'Short reading · Preparing for a weekend sale',
    ja:'今週末[こんしゅうまつ]のセールに向[む]けて、お店[みせ]のスタッフみんなで準備[じゅんび]をしました。まず、人気[にんき]のジャケットの値段[ねだん]を二割引[にわりびき]に==安[やす]くしました==。それから、入口[いりぐち]の周[まわ]りを==きれいにして==、照明[しょうめい]も==明[あか]るくしました==。',
    translation:'Ahead of this weekend’s sale, all the shop staff pitched in to prepare. First, we lowered the price of our popular jacket by 20%. Then we cleaned around the entrance and made the lighting brighter.',
    note:'安[やす]くしました (い), きれいにして (な), and 明[あか]るくしました (い) all show intentional staff actions.',
   },
   comparison:{
    heading:'Comparison · 〜くする / にする vs 〜くなる / になる',
    columns:[
     {label:'Nを 〜くする / にする',tone:'mint'},
     {label:'Nが 〜くなる / になる',tone:'sky'},
    ],
    rows:[
     {aspect:'Agent role',cells:['**Intentionally changed** by someone','**Changes naturally** or focuses on result']},
     {aspect:'Object particle',cells:['**を** (`部屋[へや]をきれいにする`)','**が / は** (`部屋[へや]がきれいになる`)']},
     {aspect:'Example',ja:true,cells:['音[おと]==を==小[ちい]==さくしました==。','音[おと]==が==小[ちい]==さくなりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい is a な-adjective (takes にする)',
     wrong:'来客[らいきゃく]の前[まえ]に机[つくえ]の上[うえ]をきれいくしました。',
     right:'来客[らいきゃく]の前[まえ]に机[つくえ]の上[うえ]を==きれいにしました==。',
     reason:'きれい is a な-adjective, so it must take **きれいにする**, never `きれいくする`.',
    },
    {
     kind:'boundary',
     badge:'Mark the changed item with を, not が',
     wrong:'夜[よる]なので、音楽[おんがく]が小[ちい]さくしてください。',
     right:'夜[よる]なので、音楽[おんがく]==を小[ちい]さくしてください==。',
     reason:'Because you are asking someone to actively lower the music, mark the object with **を** (`音楽[おんがく]を小[ちい]さくして`).',
    },
   ],
  },
  writing:{
   heading:'Write about one adjustment you made recently (room temperature, volume, tidying up, or text size).',
   prompt:'Write 1–2 sentences using Nを + 〜くします / 〜にします.',
   starter:'（object）を（い→く / な→に）==しました==。',
   aids:[
    {ja:'音[おと]を小[ちい]さくする',meaning:'turn down the volume'},
    {ja:'部屋[へや]をきれいにする',meaning:'clean up the room'},
    {ja:'文字[もじ]を大[おお]きくする',meaning:'enlarge the text'},
    {ja:'静[しず]かにする',meaning:'quiet down'},
    {ja:'明[あか]るくする',meaning:'brighten up'},
   ],
   placeholder:'Write your intentional change here…',
   rubric:[
    'Uses くする for い-adjectives and にする for な-adjectives (including きれいにする).',
    'Marks the changed item with を.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'い-adj',value:'Nを + い→==くする== (安[やす]くする)',isJa:true},
    {key:'な-adj',value:'Nを + ==にする== (きれいにする)',isJa:true},
    {key:'Noun',value:'N1を + N2==にする== (半分[はんぶん]にする)',isJa:true},
    {key:'Natural pair',value:'Nが〜くなる / になる',isJa:true},
   ],
   exceptionTitle:'きれい → きれいにする!',
   exceptionBody:'Don’t be fooled by the final い on **きれい** or **嫌[きら]い**—both are な-adjectives and take **にする**.',
   reminder:{ja:'部屋[へや]を==きれいにしました==。',translation:'I cleaned up the room.'},
   relatedTitle:'Change & decision family',
   related:[
    {ja:'〜くなる / になる',meaning:'become (natural)'},
    {ja:'N＋にする',meaning:'choose an option'},
    {ja:'〜ようにする',meaning:'make an effort to'},
   ],
  },
  practiceLead:'Separate い-adjectives (くする) from な-adjectives (にする, including きれい), and mark the altered item with を.',
 },

 G039:{
  id:'G039',
  strandLabel:'Ability, Plans & Intentions · Choosing an Option (N＋にする)',
  meaning:{
   heading:'State your decision to pick one option from alternatives.',
   lead:'Walk into a Japanese café and the server asks what you’d like. Native speakers rarely say `コーヒーを注文[ちゅうもん]します`—they simply say ==コーヒーにします== (“I’ll go with coffee”)! Use ==N＋にする== whenever you **settle on one choice** among available options.',
   beforeAfter:{
    beforeLabel:'Still thinking it over',
    beforeText:'このレインコートを買[か]おうと思[おも]っています。',
    beforeIsJapanese:true,
    beforeSub:'I am thinking about buying this raincoat.',
    afterLabel:'Picking one option decisively (N＋にします)',
    afterJa:'二[ふた]つのレインコートを比[くら]べて、==このレインコートにします==。',
    afterSub:'After comparing the two raincoats, I’ll go with this one.',
   },
   breakdownTitle:'Sentence breakdown · chosen option (N) + にします',
   tokens:[
    {ja:'二[ふた]つのレインコートを比[くら]べて',role:'Comparing options',literal:'comparing two raincoats'},
    {ja:'このレインコート',role:'Chosen option (N)',literal:'this raincoat'},
    {ja:'==にします==',role:'Decision to choose',literal:'I’ll go with this',focus:true},
   ],
   contextSignals:['何[なに]にしますか (What will you have?)','これにしよう！ (Let’s pick this!)','〜サイズにします','カードにします (I’ll pay by card)'],
  },
  formation:{
   heading:'Attach にします directly after the chosen noun.',
   lead:'Super compact: **Noun + **==にします== (deciding now), ==にしました== (already decided), or ==にしましょう== (“Let’s go with …”). Remember: **never swap に for を**—`コーヒーをします` is ungrammatical!',
   chainTitle:'Chosen Noun + に + する',
   chainKind:'formula',
   steps:[
    {form:'Option noun',label:'コーヒー · Mサイズ · 土曜日[どようび]'},
    {form:'＋ ==に==',label:'Choice particle (not を!)'},
    {form:'==します / しました / しよう==',label:'Decide on it',focus:true},
   ],
   tables:[
    {
     heading:'Top everyday situations for N＋にする',
     headers:['Setting','Example sentence','Meaning'],
     rows:[
      {
       cells:['Ordering food / drinks','私[わたし]は==アイスコーヒーにします==。','I’ll have an iced coffee.'],
       jaCols:[1],
       badge:{text:'Cafés',tone:'mint'},
      },
      {
       cells:['Picking size / color','黒[くろ]と青[あお]なら、==青[あお]のMサイズにします==。','Between black and blue, I’ll go with blue in size M.'],
       jaCols:[1],
      },
      {
       cells:['Setting a date / method','会議[かいぎ]は==来週[らいしゅう]の火曜日[かようび]にしましょう==。','Let’s set the meeting for next Tuesday.'],
       jaCols:[1],
       badge:{text:'Scheduling',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Keep two look-alike patterns apart! **Mサイズにします** (no を) = **picking** size M off the rack. **サイズを小[ちい]さくします** (with を) = **altering** the size of an item (like tailoring pants).',
   qa:[
    {speaker:'A',ja:'お飲[の]み物[もの]は==何[なに]にしますか==。',translation:'What would you like to drink?'},
    {speaker:'B',ja:'じゃあ、==緑茶[りょくちゃ]にします==。',translation:'Then I’ll have green tea.'},
   ],
  },
  examples:{
   heading:'The most natural phrase at restaurants, checkout counters, clothing stores, and scheduling chats.',
   lead:'Notice that **N＋にする** also handles **payment methods** (`カードにします`) and **gifts** (`花[はな]にしました`).',
   sentence:{
    label:'Sentence · Making a purchase choice',
    ja:'二[ふた]つのレインコートを比[くら]べて、==このレインコートにします==。',
    translation:'After comparing the two raincoats, I’ll go with this raincoat.',
    note:'に marks the option settled on.',
   },
   dialogue:{
    label:'Dialogue · At a clothing store',
    turns:[
     {speaker:'A',ja:'こちらのシャツ、SサイズとMサイズがありますが、どちらがよろしいですか。',translation:'This shirt comes in S and M—which would you prefer?'},
     {speaker:'B',ja:'少[すこ]しゆったり着[き]たいので、==Mサイズにします==。',translation:'I’d like a slightly looser fit, so I’ll go with size M.'},
    ],
    note:'Mサイズにします sounds completely natural with shop staff.',
   },
   reading:{
    label:'Short reading · Picking a friend’s birthday gift',
    ja:'友達[ともだち]の誕生日[たんじょうび]プレゼントを買[か]いにデパートへ行[い]きました。最初[さいしょ]はマグカップにしようと思[おも]っていましたが、きれいなタオルを見[み]つけたので、==タオルにしました==。ラッピングは==青[あお]いリボンにしました==。',
    translation:'I went to the department store to buy a birthday present for a friend. At first I planned to go with a mug, but I found a lovely towel so I chose the towel instead. For the gift wrap I went with a blue ribbon.',
    note:'マグカップにしよう (initial intent) → タオルにしました (final choice).',
   },
   comparison:{
    heading:'Comparison · N＋にする vs Nを〜く/にする vs Vことにする',
    columns:[
     {label:'N＋にする',tone:'mint'},
     {label:'Nを〜く/にする',tone:'sky'},
     {label:'V辞書形[じしょけい]＋ことにする',tone:'sand'},
    ],
    rows:[
     {aspect:'Function',cells:['**Pick an existing option**','**Alter an item’s property**','**Decide on an action**']},
     {aspect:'Structure',cells:['`N + にする` (no を)','`Nを + adj + く/にする`','`V dict / V-ない + ことにする`']},
     {aspect:'Example',ja:true,cells:['==カレーにします==。','味[あじ]を==辛[から]くします==。','今日[きょう]は==早[はや]く寝[ね]ることにします==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always use に, never を!',
     wrong:'昼[ひる]ごはんはラーメンをします。',
     right:'昼[ひる]ごはんは==ラーメンにします==。',
     reason:'When choosing from a menu or options, always use **Nにします** (`ラーメンにします`), never `ラーメンをします`.',
    },
    {
     kind:'boundary',
     badge:'Choosing an option vs changing a state',
     wrong:'音[おと]を静[しず]かにします（when you mean picking a quiet room）。',
     right:'==静[しず]かな部屋[へや]にします==。',
     reason:'When selecting an already-quiet room from several choices, use **静[しず]かな部屋[へや]にします**.',
    },
   ],
  },
  writing:{
   heading:'Picture yourself at a café or shop—pick your favorite item or menu choice!',
   prompt:'Write 1–2 sentences using Nにします / Nにしました with a brief reason.',
   starter:'（reason）ので、（chosen N）==にします==。',
   aids:[
    {ja:'コーヒーにします',meaning:'I’ll have coffee'},
    {ja:'これにします',meaning:'I’ll take this one'},
    {ja:'Mサイズにします',meaning:'I’ll go with size M'},
    {ja:'日曜日[にちようび]にしましょう',meaning:'let’s make it Sunday'},
    {ja:'カードにします',meaning:'I’ll pay by card'},
   ],
   placeholder:'Write your choice with Nにします here…',
   rubric:[
    'Uses に (not を) right after the chosen noun.',
    'Clearly expresses selecting one option among alternatives.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Decide now',value:'N + ==にします==',isJa:true},
    {key:'Decided',value:'N + ==にしました==',isJa:true},
    {key:'Suggest',value:'N + ==にしましょう==',isJa:true},
    {key:'Ask choice',value:'==何[なに]にしますか==',isJa:true},
   ],
   exceptionTitle:'Always に, never を!',
   exceptionBody:'Picking a noun option takes **Nにします** (`これにします`). Deciding on an **action** (verb) adds こと: **Vことにします**.',
   reminder:{ja:'お飲[の]み物[もの]は==紅茶[こうちゃ]にします==。',translation:'For my drink, I’ll have black tea.'},
   relatedTitle:'Decision & choice family',
   related:[
    {ja:'〜ことにする',meaning:'decide on an action (V)'},
    {ja:'〜くする / にする',meaning:'change an item’s state'},
    {ja:'〜ことにしている',meaning:'make a habit of'},
   ],
  },
  practiceLead:'Use に (not を) after the chosen noun, and separate choosing an existing option (Nにします) from changing a property (Nを〜く/にします).',
 },

 G040:{
  id:'G040',
  strandLabel:'Comparison & Quantity · Sufficiency (だけで)',
  meaning:{
   heading:'Express that a modest amount or simple action is enough.',
   lead:'More than a plain “only”! When **だけ** (limit) teams up with **で** (means) followed by a **positive outcome**, ==〜だけで== conveys pleasant ease or sufficiency: **“With just … alone, you can already …!”**',
   beforeAfter:{
    beforeLabel:'Stating a price neutrally',
    beforeText:'8,000円[えん]でこのジャケットが買[か]えます。',
    beforeIsJapanese:true,
    beforeSub:'You can buy this jacket for 8,000 yen.',
    afterLabel:'Highlighting sufficiency with just that (だけで)',
    afterJa:'8,000円[えん]==だけで==このジャケットが買[か]えます。',
    afterSub:'You can buy this jacket with just 8,000 yen!',
   },
   breakdownTitle:'Sentence breakdown · minimal means (だけで) + achieved outcome',
   tokens:[
    {ja:'8,000円[えん]',role:'Amount / means',literal:'8,000 yen'},
    {ja:'==だけで==',role:'“With just … alone”',literal:'by that alone',focus:true},
    {ja:'このジャケットが買[か]えます',role:'Achieved result',literal:'can buy this jacket'},
   ],
   contextSignals:['〜だけで〜できる / 買[か]える','見[み]るだけで (just by looking)','ボタンを押[お]すだけで','スマホ一[ひと]つだけで'],
  },
  formation:{
   heading:'Attach だけで after a noun, amount, or dictionary-form verb.',
   lead:'Watch verb connections: **always use dictionary form (`V辞書形[じしょけい]`)** before ==だけで== (`見[み]るだけで`, `押[お]すだけで`), never ます-form (`見[み]ますだけで` ×)! Unlike しか〜ない, the predicate after **だけで** is normally **affirmative** (often potential form).',
   chainTitle:'(Noun / Amount / Dict V) + だけで + Result',
   chainKind:'formula',
   steps:[
    {form:'N / Amount / Dict V',label:'8,000円[えん] · 見[み]る · 押[お]す'},
    {form:'＋ ==だけで==',label:'“just with / just by …”',focus:true},
    {form:'Outcome (often potential)',label:'買[か]えます · 分[わ]かります · できます'},
   ],
   tables:[
    {
     heading:'Using 〜だけで with amounts, tools, and actions',
     headers:['Front element','Example sentence','Meaning'],
     rows:[
      {
       cells:['Amount / Time','==五分[ごふん]だけで==駅[えき]まで行[い]けます。','You can reach the station in just five minutes.'],
       jaCols:[1],
       badge:{text:'Amount',tone:'mint'},
      },
      {
       cells:['Tool / Means','==スマートフォンだけで==チケットが買[か]えます。','You can buy tickets with just a smartphone.'],
       jaCols:[1],
      },
      {
       cells:['Action (Dict V)','写真[しゃしん]を==見[み]るだけで==元気[げんき]になります。','Just looking at the photo cheers me up.'],
       jaCols:[1],
       badge:{text:'Dict V!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** The sense of “that’s enough” comes from **means + achieved result**, not from だけで by itself! And for verbs, always use **dictionary form** (`聞[き]くだけで`, never `聞[き]きますだけで`).',
   qa:[
    {speaker:'A',ja:'このコーヒーメーカー、使[つか]い方[かた]は難[むずか]しいですか。',translation:'Is this coffee maker tricky to use?'},
    {speaker:'B',ja:'いいえ、水[みず]と粉[こな]を入[い]れてボタンを==押[お]すだけで==おいしいコーヒーができますよ。',translation:'Not at all—just add water and grounds and press the button, and you get great coffee.'},
   ],
  },
  examples:{
   heading:'Great for showcasing handy gadgets, bargain deals, and effortless emotional lifts.',
   lead:'Contrast it with **しか〜ない**: here the spotlight is on **how little it takes** to achieve a positive outcome.',
   sentence:{
    label:'Sentence · Affordable price while shopping',
    ja:'8,000円[えん]==だけで==このジャケットが買[か]えます。',
    translation:'You can buy this jacket with just 8,000 yen.',
    note:'8,000円[えん]だけで (sufficient means) + 買[か]えます (achieved outcome).',
   },
   dialogue:{
    label:'Dialogue · Recommending a kanji study app',
    turns:[
     {speaker:'A',ja:'毎日[まいにち]忙[いそが]しくて、漢字[かんじ]を勉強[べんきょう]する時間[じかん]がないんです。',translation:'I’m so busy every day that I don’t have time to study kanji.'},
     {speaker:'B',ja:'このアプリなら、一日[いちにち]==十分[じゅっぷん]だけで==復習[ふくしゅう]ができますよ。',translation:'With this app, you can review in just ten minutes a day.'},
    ],
    note:'Highlights how light the required time investment is.',
   },
   reading:{
    label:'Short reading · Automated hotel check-in',
    ja:'最近[さいきん]のホテルはとても便利[べんり]になりました。受付[うけつけ]でQRコードを==見[み]せるだけで==チェックインが終[お]わります。大[おお]きな荷物[にもつ]があっても、==三分[さんぷん]だけで==部屋[へや]のカギを受[う]け取[と]れるので助[たす]かります。',
    translation:'Hotels nowadays have become so convenient. Simply showing a QR code at reception finishes check-in. Even with big luggage, you can get your room key in just three minutes, which is a huge help.',
    note:'見[み]せるだけで (dict V + だけで) and 三分[さんぷん]だけで (duration + だけで).',
   },
   comparison:{
    heading:'Comparison · 〜だけで (enough / affirmative) vs 〜しか〜ない (limited / negative)',
    columns:[
     {label:'〜だけで + Affirmative',tone:'mint'},
     {label:'〜しか + Negative',tone:'sky'},
    ],
    rows:[
     {aspect:'Emotional focus',cells:['**Enough / convenient** with just that','**Limited / scarce** (only that much)']},
     {aspect:'Closing predicate',cells:['Usually **affirmative** (`買[か]えます`, `できます`)','**Must be negative** (`ありません`, `買[か]えません`)']},
     {aspect:'Example',ja:true,cells:['千円[せんえん]==だけで==買[か]えます。','千円[せんえん]==しか==持[も]っていません。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use dictionary form before だけで, not ます',
     wrong:'このアプリは名前[なまえ]を入力[にゅうりょく]しますだけで登録[とうろく]できます。',
     right:'このアプリは名前[なまえ]を==入力[にゅうりょく]するだけで==登録[とうろく]できます。',
     reason:'Verbs before だけで always take **dictionary form** (`入力[にゅうりょく]するだけで`), never ます-form.',
    },
    {
     kind:'boundary',
     badge:'Ensure the outcome makes real-world sense',
     wrong:'8,000円[えん]だけで10,000円[えん]のジャケットが買[か]えます。',
     right:'割引[わりびき]を使[つか]えば、8,000円[えん]==だけで==このジャケットが買[か]えます。',
     reason:'Sufficiency must fit reality—without a discount, 8,000 yen is not enough for a 10,000-yen item.',
    },
   ],
  },
  writing:{
   heading:'Write about something you can accomplish with a simple method, short time, or small budget.',
   prompt:'Write 1–2 sentences using N/amount + だけで or dictionary V + だけで.',
   starter:'（tool / time / dict V）==だけで==、（achievable result）。',
   aids:[
    {ja:'見[み]るだけで',meaning:'just by looking'},
    {ja:'押[お]すだけで',meaning:'just by pressing'},
    {ja:'スマホだけで',meaning:'with just a phone'},
    {ja:'五分[ごふん]だけで',meaning:'in just 5 minutes'},
    {ja:'〜ができます',meaning:'can do …'},
   ],
   placeholder:'Write your 〜だけで sufficiency sentence here…',
   rubric:[
    'Uses a noun/amount or dictionary-form verb (not ます-form) before だけで.',
    'Links that simple means to a concrete result.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun/Amount',value:'N / Amount + ==だけで== + Result',isJa:true},
    {key:'Verb',value:'Dict V + ==だけで== + Result',isJa:true},
    {key:'Predicate',value:'Usually affirmative (potential / outcome)'},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'Always dictionary form!',
   exceptionBody:'Never put ます before だけで (`見[み]るだけで`, never `見[み]ますだけで`).',
   reminder:{ja:'このボタンを押[お]す==だけで==お湯[ゆ]がわきます。',translation:'Just press this button and the water boils.'},
   relatedTitle:'Limitation family',
   related:[
    {ja:'〜しか〜ない',meaning:'only (must be negative)'},
    {ja:'〜だけ',meaning:'only (neutral)'},
    {ja:'〜ばかり',meaning:'nothing but / constantly'},
   ],
  },
  practiceLead:'Use dictionary form for verbs before だけで, and connect the modest means to the positive result it enables.',
 },

 G041:{
  id:'G041',
  strandLabel:'Comparison & Quantity · Restriction (しか〜ない)',
  meaning:{
   heading:'Limit an amount or choice to nothing more than what is named.',
   lead:'Need to say **“I only have 8,000 yen on me”** or **“Only blue is left in stock”**? Use ==〜しか〜ない==! Even though the sentence **must end in a negative**, it does **NOT mean zero**—it means **“only that much (nothing beyond it)”**.',
   beforeAfter:{
    beforeLabel:'Stating a quantity neutrally (だけ)',
    beforeText:'今[いま]、8,000円[えん]だけ持[も]っています。',
    beforeIsJapanese:true,
    beforeSub:'Right now I’m carrying 8,000 yen (neutral fact).',
    afterLabel:'Stressing limitation (しか〜ない)',
    afterJa:'今[いま]、8,000円[えん]==しか==持[も]==っていません==。',
    afterSub:'Right now I only have 8,000 yen on me (no more than that).',
   },
   breakdownTitle:'Sentence breakdown · limited item (しか) + required negative (ない)',
   tokens:[
    {ja:'今[いま]、',role:'Time',literal:'right now'},
    {ja:'8,000円[えん]==しか==',role:'Restricted amount',literal:'only 8,000 yen',focus:true},
    {ja:'持[も]==っていません==',role:'Mandatory negative',literal:'do not have (more)',focus:true},
   ],
   contextSignals:['〜しかありません','〜しかいません','〜しかできない','〜でしか買[か]えない'],
  },
  formation:{
   heading:'Put しか after the noun or amount, then end in the negative.',
   lead:'Particle rules are crisp: **しか replaces は・が・を** (so `水[みず]しか飲[の]みません`, never `水[みず]をしか`), while **stacking after other particles** like `で`, `に`, `から`, `と` (`この店[みせ]==でしか==買[か]えません`).',
   chainTitle:'N / Amount + しか + Negative Predicate',
   chainKind:'formula',
   steps:[
    {form:'N / Amount',label:'8,000円[えん] · 三人[さんにん] · 青[あお]'},
    {form:'＋ ==しか==',label:'Replaces が / を; follows で / に'},
    {form:'==Negative Predicate==',label:'ありません · いません · 買[か]えません',focus:true},
   ],
   tables:[
    {
     heading:'Particle behavior with 〜しか〜ない',
     headers:['Original particle','Combined with しか','Example sentence','Meaning'],
     rows:[
      {
       cells:['が / を (dropped)','N + ==しか== + Negative','冷蔵庫[れいぞうこ]に牛乳[ぎゅうにゅう]==しかありません==。','There is only milk in the fridge.'],
       jaCols:[1,2],
       badge:{text:'Drop が / を',tone:'mint'},
      },
      {
       cells:['で / に / から (kept)','N + で==しか== + Negative','このお菓子[かし]は京都[きょうと]==でしか買[か]えません==。','You can only buy this sweet in Kyoto.'],
       jaCols:[1,2],
       badge:{text:'Keep で / に',tone:'sand'},
      },
      {
       cells:['People / Time counts','Count + ==しか== + Negative','会議[かいぎ]に三人[さんにん]==しか来[き]ませんでした==。','Only three people came to the meeting.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **三人[さんにん]しかいません** means **three people ARE there** (not “three people are absent”!). Also, しか〜ない states a limit without automatically meaning “not enough”—whether 8,000 yen suffices depends on the price.',
   qa:[
    {speaker:'A',ja:'もうすぐ発表[はっぴょう]ですね。時間[じかん]はどのくらい残[のこ]っていますか。',translation:'Our presentation is coming up. How much time is left?'},
    {speaker:'B',ja:'あと五分[ごふん]==しかありません==。急[いそ]いで準備[じゅんび]しましょう！',translation:'We only have five minutes left. Let’s hurry and get ready!'},
   ],
  },
  examples:{
   heading:'Expressive for limited cash, tight time, low stock, and regional exclusives.',
   lead:'**〜でしか〜ない** (“can only … at/in …”) pops up constantly in travel ads, local specialties, and JLPT N4 reading passages.',
   sentence:{
    label:'Sentence · Checking your wallet',
    ja:'今[いま]、8,000円[えん]==しか==持[も]==っていません==。',
    translation:'Right now I only have 8,000 yen on me.',
    note:'しか replaces を (8,000円[えん]を持[も]っている → 8,000円[えん]しか持[も]っていない).',
   },
   dialogue:{
    label:'Dialogue · Asking about color stock in a store',
    turns:[
     {speaker:'A',ja:'すみません、このセーターの白[しろ]はありますか。',translation:'Excuse me, do you have this sweater in white?'},
     {speaker:'B',ja:'申[もう]し訳[わけ]ありません。今[いま]は青[あお]==しか残[のこ]っていません==。',translation:'I’m very sorry. Right now we only have blue left.'},
    ],
    note:'しか isn’t just for numbers—it restricts colors, options, and categories too.',
   },
   reading:{
    label:'Short reading · Local specialty at a train station',
    ja:'旅行[りょこう]の帰[かえ]りに、駅[えき]の売店[ばいてん]でりんごのジャムを買[か]いました。店員[てんいん]さんによると、このジャムはこの町[まち]==でしか作[つく]っていない==そうです。季節[きせつ]限定[げんてい]なので、秋[あき]==しか買[か]えません==。いいお土産[みやげ]が見[み]つかりました。',
    translation:'On the way home from my trip, I bought apple jam at the station kiosk. According to the clerk, this jam is only made in this town. Because it’s seasonal, you can only buy it in autumn. I found a great souvenir.',
    note:'この町[まち]でしか (keeps で) and 秋[あき]しか (restricts the season).',
   },
   comparison:{
    heading:'Comparison · 〜しか〜ない vs 〜だけ',
    columns:[
     {label:'〜しか + Negative',tone:'mint'},
     {label:'〜だけ + Affirmative / Negative',tone:'sky'},
    ],
    rows:[
     {aspect:'Feel',cells:['Emphasizes **scarcity / exclusivity**','**Neutral** statement of a limit']},
     {aspect:'Predicate rule',cells:['**MUST be negative** (`ありません`, `飲[の]みません`)','Either affirmative or negative (`あります`, `ありません`)']},
     {aspect:'Example',ja:true,cells:['水[みず]==しか飲[の]みません==。','水[みず]==だけ飲[の]みます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'しか MUST pair with a negative predicate!',
     wrong:'財布[さいふ]に千円[せんえん]しかあります。',
     right:'財布[さいふ]に千円[せんえん]==しかありません==。',
     reason:'Never end a しか sentence in the affirmative. Change あります to **ありません**.',
    },
    {
     kind:'boundary',
     badge:'Don’t drop で / に before しか',
     wrong:'この切符[きっぷ]は窓口[まどぐち]しか買[か]えません。',
     right:'この切符[きっぷ]は窓口[まどぐち]==でしか買[か]えません==。',
     reason:'しか replaces が and を only. Keep location **で** before しか: **窓口[まどぐち]でしか**.',
    },
   ],
  },
  writing:{
   heading:'Write about a limit on time, supplies, or a place-exclusive item using 〜しか〜ない.',
   prompt:'Write 1–2 sentences using N/amount + しか + negative predicate (or 〜でしか〜ない).',
   starter:'（time / place）は（N / amount）==しか==（negative predicate）。',
   aids:[
    {ja:'〜しかありません',meaning:'there is only …'},
    {ja:'〜しかいません',meaning:'there are only … (people/animals)'},
    {ja:'〜しか持[も]っていません',meaning:'only have …'},
    {ja:'〜でしか買[か]えません',meaning:'can only buy at …'},
    {ja:'〜しかできません',meaning:'can only do …'},
   ],
   placeholder:'Write your 〜しか〜ない sentence here…',
   rubric:[
    'Closes with a negative predicate (ありません / いません / V-ません).',
    'Drops が/を before しか while preserving で/に when required.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'N / Amount + ==しか== + ==Negative==',isJa:true},
    {key:'が / を',value:'Dropped (`水[みず]しか飲[の]まない`)',isJa:true},
    {key:'で / に',value:'Kept (`ここ==でしか==買[か]えない`)',isJa:true},
    {key:'Meaning',value:'“Only that much” (not zero!)'},
   ],
   exceptionTitle:'Negative ≠ Zero!',
   exceptionBody:'**五人[ごにん]しか来[き]ませんでした** means **5 people came** (and no more), NOT that 5 people failed to come!',
   reminder:{ja:'時間[じかん]があと十分[じゅっぷん]==しかありません==。',translation:'There are only ten minutes left.'},
   relatedTitle:'Limitation family',
   related:[
    {ja:'〜だけで',meaning:'with just … alone'},
    {ja:'〜だけ',meaning:'only (neutral)'},
    {ja:'〜ばかり',meaning:'nothing but / constantly'},
   ],
  },
  practiceLead:'Always pair しか with a negative predicate, drop が/を while keeping で/に, and remember it means “only that much,” never absence.',
 },
};
