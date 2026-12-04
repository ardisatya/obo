export default {
 G040:{
  id:'G040',
  strandLabel:'Adjectives · い-Adjectives',
  meaning:{
   heading:'Describe things, weather, and feelings with い-adjectives.',
   lead:'This first adjective group always ends in the hiragana **い** (like 高[たか]い, 大[おお]きい, 暑[あつ]い, おいしい). To make a polite sentence, simply attach **です** right after it.',
   beforeAfter:{
    beforeLabel:'Plain adjective',
    beforeText:'おいしい',
    beforeIsJapanese:true,
    beforeSub:'Delicious (plain / casual form)',
    afterLabel:'Add です to make it polite',
    afterJa:'このラーメンはとても==おいしいです==。',
    afterSub:'This ramen is very delicious.',
   },
   breakdownTitle:'Two positions for い-adjectives · sentence end & before nouns',
   tokens:[
    {ja:'高[たか]い==です==',role:'Polite predicate',literal:'is expensive',focus:true},
    {ja:'==高[たか]い==かばん',role:'Modifies noun directly',literal:'an expensive bag',focus:true},
   ],
  },
  formation:{
   heading:'Add です at the end, or place it straight in front of a noun.',
   lead:'Unlike な-adjectives, **い-adjectives never take な or の** before a noun—they attach straight on (**新[あたら]しい車[くるま]** = a new car).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Topic + は',label:'What you describe'},
    {form:'==い-adjective==',label:'Ends in い',focus:true},
    {form:'==です==',label:'Polite ending',focus:true},
   ],
   workedParts:['今日[きょう]は','==暑[あつ]い==','==です==。'],
   workedTranslation:'Today is hot.',
   tables:[
    {
     heading:'Two ways to use い-adjectives',
     headers:['Position','Pattern','Example','Meaning'],
     rows:[
      {cells:['Predicate','N は ==〜い==です','東京[とうきょう]は==大[おお]きい==です。','Tokyo is big.'],jaCols:[1,2]},
      {cells:['Before a noun','==〜い== + N','==大[おお]きい==公園[こうえん]です。','It is a big park.'],jaCols:[1,2],badge:{text:'No な/の',tone:'mint'}},
      {cells:['With degree word','とても + ==〜い==です','この映画[えいが]はとても==面白[おもしろ]い==です。','This movie is very interesting.'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日本[にほん]の夏[なつ]はどうですか。',translation:'How is summer in Japan?'},
    {speaker:'B',ja:'とても==暑[あつ]いです==。',translation:'It’s very hot.'},
   ],
  },
  examples:{
   heading:'Adds color, flavor, size, and emotion to everyday Japanese.',
   lead:'You can use い-adjectives both directly before a noun and at the end of a sentence within the same breath.',
   sentence:{
    label:'Sentence · Modifying a noun',
    ja:'私[わたし]は==新[あたら]しい==スマホが欲[ほ]しいです。',
    translation:'I want a new smartphone.',
    note:'新[あたら]しい attaches directly to スマホ with no な or の.',
   },
   dialogue:{
    label:'Dialogue · Commenting on food',
    turns:[
     {speaker:'A',ja:'そのケーキはどうですか。',translation:'How is that cake?'},
     {speaker:'B',ja:'少[すこ]し==甘[あま]いです==が、とても==おいしいです==よ。',translation:'It’s a little sweet, but very delicious!'},
    ],
    note:'Pair with 少[すこ]し (“a little”) or とても (“very”) right in front to fine-tune the degree.',
   },
   reading:{
    label:'Short reading · My favorite café',
    ja:'駅[えき]の近[ちか]くに==小[ちい]さい==カフェがあります。そこのコーヒーは==安[やす]いです==。ケーキもとても==おいしいです==。',
    translation:'Near the station there is a small café. The coffee there is cheap. The cake is very delicious too.',
    note:'See both roles in action: 小[ちい]さいカフェ (before noun) and 安[やす]いです (predicate).',
   },
   comparison:{
    heading:'い-adjectives vs な-adjectives before a noun',
    leftLabel:'い-adjective + N',
    rightLabel:'な-adjective + な + N',
    rows:[
     {aspect:'Linker',left:'**Attaches directly** (no な)',right:'**Requires な** before the noun'},
     {aspect:'Example',left:'==高[たか]い==山[やま]',right:'==きれい==な山[やま]',ja:true},
     {aspect:'Watch out',left:'きれい & 有名[ゆうめい] are な-adjectives',right:'Never add な after 高[たか]い or 新[あたら]しい'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not insert な or の',
     wrong:'おいしいなケーキです。',
     right:'==おいしい==ケーキです。',
     reason:'い-adjectives connect straight to the noun with no な or の in between.',
    },
    {
     kind:'boundary',
     badge:'きれい is a な-adjective',
     wrong:'きれい花[はな]ですね。',
     right:'==きれいな==花[はな]ですね。',
     reason:'Even though きれい (pretty/clean) and 有名[ゆうめい] (famous) end in an “i” sound, they are な-adjectives and need な before a noun.',
    },
   ],
  },
  writing:{
   heading:'Try describing two things with い-adjectives.',
   prompt:'Write 2 sentences using い-adjectives: one as a polite predicate (〜いです) and one directly before a noun (〜い + N).',
   aids:[
    {ja:'おいしい',meaning:'delicious'},
    {ja:'新[あたら]しい',meaning:'new'},
    {ja:'面白[おもしろ]い',meaning:'interesting'},
    {ja:'とても',meaning:'very'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Predicate い-adjectives end cleanly with です.',
    'い-adjectives before nouns attach directly with no な or の.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Polite predicate',value:'〜==い== + ==です==',isJa:true},
    {key:'Before a noun',value:'〜==い== + N (no な/の)',isJa:true},
    {key:'Degree words',value:'とても (very) · 少[すこ]し (a little)',isJa:true},
    {key:'Fake い-adj',value:'きれい・有名[ゆうめい]・嫌[きら]い = な-adj!',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never put **な** or **の** after an い-adjective (**高[たか]い本[ほん]**), and memorize the look-alike な-adjectives (**きれい, 有名[ゆうめい], 嫌[きら]い**).',
   reminder:{ja:'このラーメンはとても==おいしいです==。',translation:'This ramen is very delicious.'},
   relatedTitle:'Other い-adjective forms',
   related:[
    {ja:'〜くないです',meaning:'not … (negative)'},
    {ja:'〜かったです',meaning:'past affirmative'},
    {ja:'な形容詞[けいようし]',meaning:'な-adjectives'},
   ],
  },
  practiceLead:'Keep い-adjectives free of な/の before nouns, and watch out for な-adjectives ending in い like きれい.',
 },

 G041:{
  id:'G041',
  strandLabel:'Adjectives',
  meaning:{
   heading:'Say “not…” with い-adjectives.',
   lead:'To say **“not expensive”** or **“not hot”**, い-adjectives **do not use ではありません**. Instead, swap the final い for **くない**, then close politely with です.',
   beforeAfter:{
    beforeLabel:'Positive form',
    beforeText:'このかばんは高[たか]==い==です。',
    beforeIsJapanese:true,
    beforeSub:'This bag is expensive.',
    afterLabel:'Negative form (い → くないです)',
    afterJa:'このかばんは高[たか]==くない==です。',
    afterSub:'This bag is not expensive.',
   },
   breakdownTitle:'Breakdown of a negative い-adjective',
   tokens:[
    {ja:'このかばんは',role:'Topic',literal:'this bag'},
    {ja:'高[たか]くない',role:'Negative い-adj',literal:'not expensive',focus:true},
    {ja:'です。',role:'Polite ending',literal:'(polite)'},
   ],
  },
  formation:{
   heading:'Drop the final い and add くないです.',
   lead:'Every い-adjective follows this single clean rule—with **just one must-know exception**: **いい** (“good”) always becomes **よくないです**.',
   chainTitle:'Negative conjugation step by step',
   chainKind:'transform',
   steps:[
    {form:'暑[あつ]==い==',label:'Positive (hot)'},
    {form:'暑[あつ] + ==くない==',label:'Swap い → くない'},
    {form:'暑[あつ]くないです',label:'Not hot',focus:true},
   ],
   tables:[
    {
     heading:'Negative い-adjective table',
     headers:['Type','Positive','Polite negative','Meaning'],
     rows:[
      {cells:['Regular','高[たか]い','高[たか]==くない==です','not expensive'],jaCols:[1,2]},
      {cells:['Regular','難[むずか]しい','難[むずか]し==くない==です','not difficult'],jaCols:[1,2]},
      {cells:['Regular','大[おお]きい','大[おお]き==くない==です','not big'],jaCols:[1,2]},
      {cells:['Exception','いい','==よくない==です','not good'],jaCols:[1,2],badge:{text:'Exception',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'今日[きょう]は暑[あつ]いですか。',translation:'Is it hot today?'},
    {speaker:'B',ja:'いいえ、あまり暑[あつ]==くない==です。',translation:'No, it’s not very hot.'},
   ],
  },
  examples:{
   heading:'See it in real speech & watch the classic traps.',
   lead:'Notice the くないです ending—and see how pairing it with あまり (“not very”) softens a negative reply.',
   sentence:{
    label:'Sentence · Words ending in しい',
    ja:'この問題[もんだい]は難[むずか]し==くない==です。',
    translation:'This question is not difficult.',
    note:'Even when a word ends in two いs (しい), only drop the very last い.',
   },
   dialogue:{
    label:'Dialogue · Natural polite reply',
    turns:[
     {speaker:'A',ja:'その料理[りょうり]は辛[から]いですか。',translation:'Is that dish spicy?'},
     {speaker:'B',ja:'いいえ、辛[から]==くない==です。おいしいですよ。',translation:'No, it’s not spicy. It’s delicious!'},
    ],
    note:'Simply turn the adjective from the question (辛[から]い → 辛[から]くないです) to answer negatively.',
   },
   reading:{
    label:'Short reading · Describing a room',
    ja:'私[わたし]の部屋[へや]は広[ひろ]==くない==です。でも、駅[えき]から遠[とお]==くない==ですから、便利[べんり]です。',
    translation:'My room isn’t spacious. Still, since it’s not far from the station, it’s convenient.',
    note:'Two negative い-adjectives (広[ひろ]くない and 遠[とお]くない) give a balanced, natural description.',
   },
   comparison:{
    heading:'Negative い-adjectives vs な-adjectives',
    leftLabel:'い-adjectives',
    rightLabel:'な-adjectives',
    rows:[
     {aspect:'How to negate',left:'swap い → **くないです**',right:'add **ではありません**'},
     {aspect:'Example',left:'高[たか]==くない==です。',right:'静[しず]か==ではありません==。',ja:true},
     {aspect:'Watch out',left:'いい → **よくないです**',right:'きれい → **きれいではありません**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Wrong negation pattern',
     wrong:'この本[ほん]は高[たか]いではありません。',
     right:'この本[ほん]は高[たか]==くない==です。',
     reason:'い-adjectives never take ではありません. Always change the final い to **くないです**.',
    },
    {
     kind:'boundary',
     badge:'いい & きれい exceptions',
     wrong:'今日[きょう]の天気[てんき]はいくないです。',
     right:'今日[きょう]の天気[てんき]は==よくない==です。',
     reason:'いい always becomes **よくないです**. Also remember きれい (pretty/clean) is a な-adjective, so it uses きれいではありません.',
    },
   ],
  },
  writing:{
   heading:'Now try writing your own sentence.',
   prompt:'Describe one object or today’s weather using a negative い-adjective.',
   aids:[
    {ja:'今日[きょう]',meaning:'today'},
    {ja:'暑[あつ]い',meaning:'hot'},
    {ja:'高[たか]い',meaning:'expensive'},
    {ja:'遠[とお]い',meaning:'far'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The final い has been replaced with くないです.',
    'If you used いい, it is written よくないです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Regular',value:'〜い → 〜==くない==です',isJa:true},
    {key:'Exception',value:'いい → ==よくない==です',isJa:true},
    {key:'More formal',value:'〜==くありません==',isJa:true},
   ],
   exceptionTitle:'Must-know exceptions',
   exceptionBody:'**いい → よくないです** (never いくない). Watch out: **きれい** and **ゆうめい** are な-adjectives.',
   reminder:{ja:'このかばんは高[たか]==くない==です。',translation:'This bag is not expensive.'},
   relatedTitle:'Other い-adjective forms',
   related:[
    {ja:'〜かったです',meaning:'past positive'},
    {ja:'〜くなかったです',meaning:'past negative'},
    {ja:'あまり〜くない',meaning:'not very'},
   ],
  },
  practiceLead:'Confirm the word is an い-adjective, then check the くないです ending and the いい exception.',
 },

 G042:{
  id:'G042',
  strandLabel:'Adjectives · な-Adjectives',
  meaning:{
   heading:'Describe atmosphere, places, and personality with な-adjectives.',
   lead:'な-adjectives (like 静[しず]か, 便利[べんり], 元気[げんき], きれい, 有名[ゆうめい]) follow one clean toggle: **drop な before です**, and **bring な back right before a noun**.',
   beforeAfter:{
    beforeLabel:'As a predicate (no な)',
    beforeText:'この町[まち]は静[しず]かです。',
    beforeIsJapanese:true,
    beforeSub:'This town is quiet.',
    afterLabel:'Before a noun (bring back な)',
    afterJa:'ここは==静[しず]かな==町[まち]です。',
    afterSub:'This is a quiet town.',
   },
   breakdownTitle:'When な disappears vs when な appears',
   tokens:[
    {ja:'静[しず]か==です==',role:'Sentence end (no な)',literal:'is quiet',focus:true},
    {ja:'==静[しず]かな==町[まち]',role:'Before a noun (needs な)',literal:'a quiet town',focus:true},
   ],
  },
  formation:{
   heading:'Use stem + です at the end; use stem + な + N before a noun.',
   lead:'A classic beginner slip is leaving な in front of です (静[しず]かなです — wrong!). Just remember: **な only acts as the glue attaching the adjective to a following noun**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'な-adj stem',label:'静[しず]か / 便利[べんり] / きれい'},
    {form:'==な== (before N) / ==です== (end)',label:'Depends on position',focus:true},
   ],
   workedParts:['親切[しんせつ]==な==人[ひと]です。','この人[ひと]は親切[しんせつ]==です==。'],
   workedTranslation:'A kind person. / This person is kind.',
   tables:[
    {
     heading:'Essential N5 な-adjectives in both positions',
     headers:['Stem','As predicate','Before a noun','Meaning'],
     rows:[
      {cells:['静[しず]か','静[しず]か==です==','静[しず]か==な==部屋[へや]','quiet'],jaCols:[0,1,2]},
      {cells:['便利[べんり]','便利[べんり]==です==','便利[べんり]==な==店[みせ]','convenient'],jaCols:[0,1,2]},
      {cells:['きれい','きれい==です==','きれい==な==花[はな]','pretty / clean'],jaCols:[0,1,2],badge:{text:'Ends in い!',tone:'sand'}},
      {cells:['有名[ゆうめい]','有名[ゆうめい]==です==','有名[ゆうめい]==な==寺[てら]','famous'],jaCols:[0,1,2],badge:{text:'Ends in い!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'京都[きょうと]はどんな町[まち]ですか。',translation:'What kind of city is Kyoto?'},
    {speaker:'B',ja:'とても==きれいな==町[まち]です。',translation:'It’s a very pretty city.'},
   ],
  },
  examples:{
   heading:'Watch for な-adjectives disguised with an い ending.',
   lead:'Several super common な-adjectives happen to end in the kana い—**きれい** (pretty/clean), **有名[ゆうめい]** (famous), **嫌[きら]い** (disliked)—yet all behave 100% as な-adjectives.',
   sentence:{
    label:'Sentence · Describing a person',
    ja:'田中[たなか]さんはとても==親切[しんせつ]な==先生[せんせい]です。',
    translation:'Mr. Tanaka is a very kind teacher.',
    note:'Because 先生[せんせい] follows, insert な to make 親切[しんせつ]な先生[せんせい].',
   },
   dialogue:{
    label:'Dialogue · Talking about a new place',
    turns:[
     {speaker:'A',ja:'新[あたら]しいアパートはどうですか。',translation:'How is your new apartment?'},
     {speaker:'B',ja:'駅[えき]に近[ちか]くて、とても==便利[べんり]です==よ。',translation:'It’s close to the station and super convenient.'},
    ],
    note:'At the end of the sentence, 便利[べんり] connects straight to です with no な.',
   },
   reading:{
    label:'Short reading · Visiting Nara',
    ja:'奈良[なら]は==有名[ゆうめい]な==観光地[かんこうち]です。公園[こうえん]はとても==静[しず]かです==。秋[あき]はもみじが==きれいです==。',
    translation:'Nara is a famous sightseeing spot. The park is very quiet. In autumn the maple leaves are beautiful.',
    note:'Notice the toggle: 有名[ゆうめい]な観光地[かんこうち] (with な) vs 静[しず]かです & きれいです (without な).',
   },
   comparison:{
    heading:'Predicate position vs Noun-modifier position (な-adj)',
    leftLabel:'Sentence end (Predicate)',
    rightLabel:'Directly before a noun',
    rows:[
     {aspect:'Form',left:'Stem + **です** (no な)',right:'Stem + **な** + N'},
     {aspect:'Example',left:'この町[まち]は==にぎやかです==。',right:'==にぎやかな==町[まち]です。',ja:true},
     {aspect:'Common slip',left:'Never say にぎやかなです',right:'Never drop な (not にぎやか町[まち])'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never put な before です',
     wrong:'この部屋[へや]は静[しず]かなです。',
     right:'この部屋[へや]は==静[しず]かです==。',
     reason:'な never sits before です—end the sentence cleanly with 静[しず]かです.',
    },
    {
     kind:'error',
     badge:'Dropping な before a noun',
     wrong:'有名[ゆうめい]レストランです。',
     right:'==有名[ゆうめい]な==レストランです。',
     reason:'有名[ゆうめい] is a な-adjective, so it must take **な** right before the noun レストラン.',
    },
   ],
  },
  writing:{
   heading:'Try describing a place or person with な-adjectives.',
   prompt:'Write 2 sentences using な-adjectives: one as a predicate (〜です) and one modifying a noun (〜な + N).',
   aids:[
    {ja:'静[しず]か',meaning:'quiet'},
    {ja:'便利[べんり]',meaning:'convenient'},
    {ja:'きれい',meaning:'pretty / clean'},
    {ja:'有名[ゆうめい]',meaning:'famous'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Does not place な before です.',
    'Inserts な between the な-adjective and the noun it modifies.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Predicate',value:'Stem + ==です== (no な)',isJa:true},
    {key:'Before noun',value:'Stem + ==な== + N',isJa:true},
    {key:'Negative',value:'Stem + ==じゃありません==',isJa:true},
    {key:'Ends in い',value:'きれい・有名[ゆうめい]・嫌[きら]い',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**な appears only before a noun** (**きれいな花[はな]**), and **never** right before です (**きれいです**).',
   reminder:{ja:'ここは==静[しず]かな==町[まち]です。',translation:'This is a quiet town.'},
   relatedTitle:'Other な-adjective forms',
   related:[
    {ja:'な形容詞[けいようし]じゃありません',meaning:'polite negative'},
    {ja:'な形容詞[けいようし]でした',meaning:'polite past'},
    {ja:'い形容詞[けいようし]',meaning:'い-adjectives'},
   ],
  },
  practiceLead:'Check the position of each な-adjective: drop な before です, and include な right before a noun.',
 },

 G043:{
  id:'G043',
  strandLabel:'Adjectives · Negative な-Adjectives',
  meaning:{
   heading:'Negate な-adjectives politely with stem + じゃありません.',
   lead:'Good news: な-adjectives negate **the exact same way nouns do**! Swap です for **じゃありません** (natural spoken polite) or **ではありません** (formal polite).',
   beforeAfter:{
    beforeLabel:'Affirmative form',
    beforeText:'今日[きょう]は暇[ひま]です。',
    beforeIsJapanese:true,
    beforeSub:'I am free today.',
    afterLabel:'Negative form (じゃありません)',
    afterJa:'今日[きょう]は暇[ひま]==じゃありません==。',
    afterSub:'I am not free today.',
   },
   breakdownTitle:'Sentence breakdown · identical to noun negation',
   tokens:[
    {ja:'今日[きょう]は',role:'Topic',literal:'today'},
    {ja:'暇[ひま]',role:'な-adj stem (no な)',literal:'free'},
    {ja:'==じゃありません==',role:'Polite negative',literal:'am not',focus:true},
   ],
  },
  formation:{
   heading:'Replace です with じゃありません or ではありません.',
   lead:'Never use **くないです** on a な-adjective—even on words ending in い like **きれい** (**きれいじゃありません**) and **有名[ゆうめい]** (**有名[ゆうめい]じゃありません**).',
   chainTitle:'Affirmative → negative な-adjective',
   chainKind:'transform',
   steps:[
    {form:'Stem + です',label:'静[しず]かです'},
    {form:'Stem + ==じゃありません==',label:'Spoken polite',focus:true},
    {form:'Stem + ==ではありません==',label:'Formal polite'},
   ],
   tables:[
    {
     heading:'Negating everyday な-adjectives',
     headers:['Affirmative','Spoken polite negative','Meaning'],
     rows:[
      {cells:['静[しず]かです','静[しず]か==じゃありません==','not quiet'],jaCols:[0,1]},
      {cells:['便利[べんり]です','便利[べんり]==じゃありません==','not convenient'],jaCols:[0,1]},
      {cells:['きれいです','きれい==じゃありません==','not clean / not pretty'],jaCols:[0,1],badge:{text:'Ends in い!',tone:'sand'}},
      {cells:['有名[ゆうめい]です','有名[ゆうめい]==じゃありません==','not famous'],jaCols:[0,1],badge:{text:'Ends in い!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'その町[まち]はにぎやかですか。',translation:'Is that town lively?'},
    {speaker:'B',ja:'いいえ、あまりにぎやか==じゃありません==。静[しず]かです。',translation:'No, it’s not very lively. It’s quiet.'},
   ],
  },
  examples:{
   heading:'Pair with あまり to keep negative comments polite and gentle.',
   lead:'Adding **あまり** (“not very”) before a negative な-adjective softens opinions about places, food, or people naturally.',
   sentence:{
    label:'Sentence · Commenting on a location',
    ja:'この駅[えき]はあまり便利[べんり]==じゃありません==。',
    translation:'This station is not very convenient.',
    note:'A natural, diplomatic way to share a mild critique.',
   },
   dialogue:{
    label:'Dialogue · Turning down plans politely',
    turns:[
     {speaker:'A',ja:'土曜日[どようび]は暇[ひま]ですか。',translation:'Are you free on Saturday?'},
     {speaker:'B',ja:'すみません、土曜日[どようび]は暇[ひま]==じゃありません==。アルバイトがあります。',translation:'Sorry, I’m not free on Saturday. I have my part-time job.'},
    ],
    note:'じゃありません fits spoken conversation smoothly; use ではありません in essays or formal emails.',
   },
   reading:{
    label:'Short reading · A hidden gem',
    ja:'あの店[みせ]はあまり有名[ゆうめい]==ではありません==。建物[たてもの]もきれい==ではありません==。でも、ラーメンがとてもおいしいです。',
    translation:'That shop over there isn’t very famous. The building isn’t nice either. Still, the ramen is delicious.',
    note:'Notice both い-ending な-adjectives (有名[ゆうめい] and きれい) take ではありません.',
   },
   comparison:{
    heading:'Negative な-adjectives vs Negative い-adjectives',
    leftLabel:'な-adjectives',
    rightLabel:'い-adjectives',
    rows:[
     {aspect:'Rule',left:'Stem + **じゃありません / ではありません**',right:'Swap い → **くないです**'},
     {aspect:'Example',left:'きれい==じゃありません==。',right:'高[たか]==くないです==。',ja:true},
     {aspect:'Memory hook',left:'Same ending as nouns',right:'Unique to true い-adjectives'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい is a な-adjective!',
     wrong:'この部屋[へや]はきれくないです。',
     right:'この部屋[へや]はきれい==じゃありません==。',
     reason:'きれい is a な-adjective—never turn it into きれくない. Always use **きれいじゃありません**.',
    },
    {
     kind:'error',
     badge:'Do not keep な',
     wrong:'静[しず]かなじゃありません。',
     right:'静[しず]か==じゃありません==。',
     reason:'Never place な before じゃありません—attach it directly to the stem (静[しず]か).',
    },
   ],
  },
  writing:{
   heading:'Try writing two negative な-adjective sentences.',
   prompt:'Write 2 sentences using じゃありません / ではありません (try including あまり or a look-alike word like きれい or 有名[ゆうめい]).',
   aids:[
    {ja:'あまり',meaning:'not very'},
    {ja:'静[しず]か',meaning:'quiet'},
    {ja:'便利[べんり]',meaning:'convenient'},
    {ja:'じゃありません',meaning:'is not (polite)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Does not leave な before じゃありません / ではありません.',
    'Does not apply くないです to な-adjectives like きれい or 有名[ゆうめい].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Spoken polite',value:'Stem + ==じゃありません==',isJa:true},
    {key:'Formal',value:'Stem + ==ではありません==',isJa:true},
    {key:'Friendly polite',value:'Stem + ==じゃないです==',isJa:true},
    {key:'Softener',value:'あまり + Stem ==じゃありません==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never use **くないです** on **きれい, 有名[ゆうめい], 元気[げんき]**, and never insert **な** before じゃありません.',
   reminder:{ja:'今日[きょう]は暇[ひま]==じゃありません==。',translation:'I am not free today.'},
   relatedTitle:'Related な-adjective forms',
   related:[
    {ja:'な形容詞[けいようし]でした',meaning:'past affirmative'},
    {ja:'な形容詞[けいようし]じゃありませんでした',meaning:'past negative'},
    {ja:'い形容詞[けいようし]くないです',meaning:'negative い-adj'},
   ],
  },
  practiceLead:'Verify that な-adjectives take じゃありません/ではありません (never くないです), especially きれい and 有名[ゆうめい].',
 },

 G044:{
  id:'G044',
  strandLabel:'Adjectives · Likes',
  meaning:{
   heading:'Express what you like with N が好[す]きです.',
   lead:'In English “like” is a verb, but in Japanese **好[す]き** is a **な-adjective**! Because of that, the thing you like is marked with **が**, never を.',
   beforeAfter:{
    beforeLabel:'Common slip (treating it like a verb)',
    beforeText:'音楽[おんがく]を好[す]きです。',
    beforeIsJapanese:true,
    beforeSub:'Wrong particle (好[す]き is not a transitive verb)',
    afterLabel:'Mark what you like with が',
    afterJa:'私[わたし]は音楽[おんがく]==が好[す]きです==。',
    afterSub:'I like music.',
   },
   breakdownTitle:'Sentence breakdown · person as topic (は), liked item with が',
   tokens:[
    {ja:'私[わたし]は',role:'Person',literal:'as for me'},
    {ja:'音楽[おんがく]==が==',role:'Thing liked',literal:'music',focus:true},
    {ja:'==好[す]きです==',role:'な-adjective',literal:'likeable / like',focus:true},
   ],
  },
  formation:{
   heading:'Put が after what you like—and follow な-adjective rules for 好[す]き.',
   lead:'Because **好[す]き** is a な-adjective, it takes **な** before a noun (**好[す]きな音楽[おんがく]** = favorite music), and upgrades to **大好[だいす]きです** for “love / really like”.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person + は',label:'Who likes it (optional)'},
    {form:'Thing + ==が==',label:'What is liked',focus:true},
    {form:'==好[す]きです==',label:'Like (な-adj)',focus:true},
   ],
   workedParts:['私[わたし]は','日本[にほん]のアニメ==が==','==好[す]きです==。'],
   workedTranslation:'I like Japanese anime.',
   tables:[
    {
     heading:'Degrees & forms of 好[す]き',
     headers:['Meaning','Japanese pattern','Example'],
     rows:[
      {cells:['Like','N ==が好[す]きです==','コーヒー==が好[す]きです==。'],jaCols:[1,2]},
      {cells:['Love / really like','N ==が大好[だいす]きです==','ラーメン==が大好[だいす]きです==。'],jaCols:[1,2],badge:{text:'Favorite',tone:'mint'}},
      {cells:['Don’t really like','N はあまり==好[す]きじゃありません==','納豆[なっとう]はあまり==好[す]きじゃありません==。'],jaCols:[1,2]},
      {cells:['Favorite (before N)','==好[す]きな== + N','==好[す]きな==スポーツは何[なん]ですか。'],jaCols:[1,2],badge:{text:'Use な',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'どんな音楽[おんがく]==が好[す]きです==か。',translation:'What kind of music do you like?'},
    {speaker:'B',ja:'ジャズ==が好[す]きです==。',translation:'I like jazz.'},
   ],
  },
  examples:{
   heading:'The easiest icebreaker in any Japanese conversation.',
   lead:'When you want to say you are not fond of something politely, **あまり好[す]きじゃありません** sounds much softer than saying you hate it.',
   sentence:{
    label:'Sentence · Naming a favorite',
    ja:'私[わたし]は猫[ねこ]==が大好[だいす]きです==。',
    translation:'I love cats.',
    note:'Do not add とても before 大好[だいす]き—the 大[だい] already carries “very much”.',
   },
   dialogue:{
    label:'Dialogue · Bonding over food',
    turns:[
     {speaker:'A',ja:'アリさんの==好[す]きな==食[た]べ物[もの]は何[なん]ですか。',translation:'What is your favorite food, Ari?'},
     {speaker:'B',ja:'寿司[すし]==が好[す]きです==。天[てん]ぷら==も好[す]きです==。',translation:'I like sushi. I like tempura too.'},
    ],
    note:'When adding a second thing you like, replace が with も (天[てん]ぷらも好[す]きです).',
   },
   reading:{
    label:'Short reading · Weekend hobbies',
    ja:'私[わたし]はスポーツ==が好[す]きです==。特[とく]にサッカー==が大好[だいす]きです==。でも、水泳[すいえい]はあまり==好[す]きじゃありません==。',
    translation:'I like sports. I especially love soccer. However, I don’t really like swimming.',
    note:'Notice が in positive statements shifting to contrastive は in the negative clause (水泳[すいえい]は…).',
   },
   comparison:{
    heading:'好[す]きです (な-adj → が) vs 食[た]べます (verb → を)',
    leftLabel:'N が好[す]きです',
    rightLabel:'N を + Action verb',
    rows:[
     {aspect:'Word type',left:'**な-adjective** (feeling / state)',right:'**Action verb**'},
     {aspect:'Particle',left:'Always takes **が**',right:'Takes **を**'},
     {aspect:'Example',left:'すし==が好[す]きです==。',right:'すし==を食[た]べます==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use が, not を',
     wrong:'すしを好[す]きです。',
     right:'すし==が好[す]きです==。',
     reason:'好[す]き is a な-adjective, not a verb—always mark what you like with **が**.',
    },
    {
     kind:'boundary',
     badge:'Skip とても before 大好き',
     wrong:'とても大好[だいす]きです。',
     right:'==大好[だいす]きです==。 / とても==好[す]きです==。',
     reason:'大好[だいす]き already means “like very much”, so do not stack とても in front of it.',
    },
   ],
  },
  writing:{
   heading:'Try sharing your favorite foods or hobbies.',
   prompt:'Write 2 sentences using が好[す]きです or が大好[だいす]きです (optionally add one thing you don’t really like with あまり好[す]きじゃありません).',
   aids:[
    {ja:'〜が好[す]きです',meaning:'like …'},
    {ja:'〜が大好[だいす]きです',meaning:'love …'},
    {ja:'好[す]きな〜',meaning:'favorite …'},
    {ja:'あまり好[す]きじゃありません',meaning:'don’t really like'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Marks the liked item with が (not を).',
    'Uses な before a noun (好[す]きな + N).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Like',value:'N + ==が好[す]きです==',isJa:true},
    {key:'Love',value:'N + ==が大好[だいす]きです==',isJa:true},
    {key:'Not fond of',value:'N はあまり==好[す]きじゃありません==',isJa:true},
    {key:'Favorite',value:'==好[す]きな== + N',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **が** (never を) with **好[す]き**, and avoid stacking **とても** in front of **大好[だいす]き**.',
   reminder:{ja:'私[わたし]は音楽[おんがく]==が好[す]きです==。',translation:'I like music.'},
   relatedTitle:'Other feeling/ability adjectives',
   related:[
    {ja:'N が嫌[きら]いです',meaning:'dislike / hate'},
    {ja:'N が上手[じょうず]です',meaning:'good at …'},
    {ja:'N が欲[ほ]しいです',meaning:'want N'},
   ],
  },
  practiceLead:'Mark what you like with が (never を) and treat 好[す]き as a な-adjective.',
 },

 G045:{
  id:'G045',
  strandLabel:'Adjectives · Dislikes',
  meaning:{
   heading:'State what you dislike with N が嫌[きら]いです.',
   lead:'**嫌[きら]い** is the opposite of 好[す]き—and is also a **な-adjective** (even though it ends in い!). Mark the disliked thing with **が**.',
   beforeAfter:{
    beforeLabel:'Expressing a like',
    beforeText:'辛[から]い料理[りょうり]が好[す]きです。',
    beforeIsJapanese:true,
    beforeSub:'I like spicy food.',
    afterLabel:'Expressing a dislike',
    afterJa:'辛[から]い料理[りょうり]==が嫌[きら]いです==。',
    afterSub:'I dislike spicy food.',
   },
   breakdownTitle:'Sentence breakdown · 嫌[きら]い is a な-adjective (not an い-adj)',
   tokens:[
    {ja:'私[わたし]は',role:'Topic',literal:'as for me'},
    {ja:'虫[むし]==が==',role:'Thing disliked',literal:'bugs',focus:true},
    {ja:'==嫌[きら]いです==',role:'な-adjective',literal:'dislike / hate',focus:true},
   ],
  },
  formation:{
   heading:'Treat 嫌[きら]い as a な-adjective: 嫌[きら]いな + N, 嫌[きら]いじゃありません.',
   lead:'Because **嫌[きら]い** sounds quite strong (“dislike / hate”), native speakers often soften it in polite company with **あまり好[す]きじゃありません** or **苦手[にがて]です** (“not really my thing”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Person + は',label:'Topic (optional)'},
    {form:'Thing + ==が==',label:'What is disliked',focus:true},
    {form:'==嫌[きら]いです==',label:'な-adjective',focus:true},
   ],
   workedParts:['私[わたし]は','雨[あめ]の日[ひ]==が==','==嫌[きら]いです==。'],
   workedTranslation:'I dislike rainy days.',
   tables:[
    {
     heading:'Shades of dislike from soft to strong',
     headers:['Strength','Expression','Tone & best use'],
     rows:[
      {cells:['Soft','N はあまり==好[す]きじゃありません==','Most polite for food & hobbies'],jaCols:[1],badge:{text:'Polite',tone:'mint'}},
      {cells:['Gentle / natural','N ==が苦手[にがて]です==','“Not great with / not a fan of”'],jaCols:[1]},
      {cells:['Direct','N ==が嫌[きら]いです==','Clear dislike (bugs, weather, noise)'],jaCols:[1]},
      {cells:['Very strong','N ==が大嫌[だいきら]いです==','“Can’t stand”—avoid for people'],jaCols:[1],badge:{text:'Strong',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'==嫌[きら]いな==食[た]べ物[もの]がありますか。',translation:'Are there any foods you dislike?'},
    {speaker:'B',ja:'ピーマン==が嫌[きら]いです==。',translation:'I dislike green peppers.'},
   ],
  },
  examples:{
   heading:'Useful and direct—just stay mindful of tone.',
   lead:'**嫌[きら]い** works great when asking about food preferences (**嫌[きら]いな食[た]べ物[もの]**) or complaining about bugs, heat, or traffic.',
   sentence:{
    label:'Sentence · Direct dislike',
    ja:'私[わたし]は虫[むし]==が嫌[きら]いです==。',
    translation:'I hate bugs.',
    note:'For things like insects, bad weather, or loud noise, 嫌[きら]い sounds completely natural.',
   },
   dialogue:{
    label:'Dialogue · Checking food dislikes',
    turns:[
     {speaker:'A',ja:'何[なに]か==嫌[きら]いな==食[た]べ物[もの]はありますか。',translation:'Is there any food you don’t like?'},
     {speaker:'B',ja:'いいえ、特[とく]にありません。何[なん]でも食[た]べます。',translation:'No, nothing in particular. I eat anything.'},
    ],
    note:'Before 食[た]べ物[もの], 嫌[きら]い must take な → 嫌[きら]いな食[た]べ物[もの].',
   },
   reading:{
    label:'Short reading · Talking about seasons',
    ja:'私[わたし]は春[はる]と秋[あき]が好[す]きです。でも、暑[あつ]い夏[なつ]==が嫌[きら]いです==。梅雨[つゆ]の雨[あめ]もあまり好[す]きじゃありません。',
    translation:'I like spring and autumn. However, I dislike hot summers. I’m not very fond of rainy-season rain either.',
    note:'Mixing 好[す]き, 嫌[きら]い, and あまり好[す]きじゃありません gives natural nuance.',
   },
   comparison:{
    heading:'嫌[きら]いです vs あまり好[す]きじゃありません',
    leftLabel:'N が嫌[きら]いです',
    rightLabel:'N はあまり好[す]きじゃありません',
    rows:[
     {aspect:'Tone',left:'**Direct / blunt** (“dislike / hate”)',right:'**Soft / polite** (“not very fond of”)'},
     {aspect:'Safe when served food?',left:'Can sound harsh',right:'**Much more polite** and tactful'},
     {aspect:'Word type',left:'な-adjective (嫌[きら]いな N)',right:'Negative of な-adjective 好[す]き'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'嫌い is a な-adjective!',
     wrong:'嫌[きら]い食[た]べ物[もの] / 嫌[きら]くないです',
     right:'==嫌[きら]いな==食[た]べ物[もの] / 嫌[きら]い==じゃありません==',
     reason:'Despite ending in い, 嫌[きら]い is a **な-adjective**—always use な before nouns and じゃありません when negating.',
    },
    {
     kind:'error',
     badge:'Use が, not を',
     wrong:'ピーマンを嫌[きら]いです。',
     right:'ピーマン==が嫌[きら]いです==。',
     reason:'Just like 好[す]き, the thing you dislike takes **が**, never を.',
    },
   ],
  },
  writing:{
   heading:'Try writing about something you dislike.',
   prompt:'Write 2 sentences using が嫌[きら]いです or 嫌[きら]いな + N (for example, weather, bugs, or a food).',
   aids:[
    {ja:'〜が嫌[きら]いです',meaning:'dislike / hate …'},
    {ja:'嫌[きら]いな〜',meaning:'disliked …'},
    {ja:'虫[むし]',meaning:'bugs'},
    {ja:'辛[から]い料理[りょうり]',meaning:'spicy food'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Marks the disliked item with が (not を).',
    'Follows な-adjective rules (嫌[きら]いな + N, never 嫌[きら]くない).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Dislike',value:'N + ==が嫌[きら]いです==',isJa:true},
    {key:'Really hate',value:'N + ==が大嫌[だいきら]いです==',isJa:true},
    {key:'Before noun',value:'==嫌[きら]いな== + N (needs な!)',isJa:true},
    {key:'Softer options',value:'あまり好[す]きじゃありません / 苦手[にがて]です',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**嫌[きら]い is a な-adjective** (not an い-adj) and takes **が**. In polite situations about food or people, **あまり好[す]きじゃありません** is softer.',
   reminder:{ja:'辛[から]い料理[りょうり]==が嫌[きら]いです==。',translation:'I dislike spicy food.'},
   relatedTitle:'Related feeling adjectives',
   related:[
    {ja:'N が好[す]きです',meaning:'like'},
    {ja:'N が苦手[にがて]です',meaning:'not fond of / weak at'},
    {ja:'N が下手[へた]です',meaning:'bad at (skill)'},
   ],
  },
  practiceLead:'Keep both rules of 嫌[きら]い in mind: mark the target with が and conjugate it as a な-adjective.',
 },

 G046:{
  id:'G046',
  strandLabel:'Question Words · Type & Quality',
  meaning:{
   heading:'Ask “what kind of noun?” with どんな + N.',
   lead:'When you want to ask **“What kind of city is Kyoto?”** or **“What kind of music do you like?”**, put **どんな** right before the noun (**どんな + N**).',
   beforeAfter:{
    beforeLabel:'General impression (どう)',
    beforeText:'京都[きょうと]はどうですか。',
    beforeIsJapanese:true,
    beforeSub:'How is Kyoto? (General impression)',
    afterLabel:'Asking type / qualities (どんな + N)',
    afterJa:'京都[きょうと]は==どんな町[まち]==ですか。',
    afterSub:'What kind of city is Kyoto?',
   },
   breakdownTitle:'Sentence breakdown · どんな must modify a noun',
   tokens:[
    {ja:'京都[きょうと]は',role:'Topic',literal:'Kyoto'},
    {ja:'==どんな==',role:'Type/quality question word',literal:'what kind of',focus:true},
    {ja:'町[まち]ですか',role:'Noun category + question',literal:'city is it?'},
   ],
  },
  formation:{
   heading:'Place どんな directly before the noun—no extra の.',
   lead:'Answers typically describe the noun with **an adjective + N** (静[しず]かな町[まち]です = “a quiet town”) or name a **specific subtype** (ロック音楽[おんがく]です = “rock music”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'==どんな==',label:'What kind of',focus:true},
    {form:'N',label:'Thing / person / place'},
    {form:'ですか / が好[す]きですか',label:'Rest of question'},
   ],
   workedParts:['==どんな==','映画[えいが]','が好[す]きですか。'],
   workedTranslation:'What kind of movies do you like?',
   tables:[
    {
     heading:'Common どんな + N questions and natural replies',
     headers:['Question','Sample answer','Meaning'],
     rows:[
      {cells:['==どんな==人[ひと]ですか。','とても親切[しんせつ]な人[ひと]です。','A very kind person.'],jaCols:[0,1]},
      {cells:['==どんな==町[まち]ですか。','静[しず]かできれいな町[まち]です。','A quiet and pretty town.'],jaCols:[0,1]},
      {cells:['==どんな==音楽[おんがく]が好[す]きですか。','J-POPが好[す]きです。','I like J-POP.'],jaCols:[0,1],badge:{text:'Genre',tone:'mint'}},
      {cells:['==どんな==仕事[しごと]をしていますか。','ITのエンジニアです。','I’m an IT engineer.'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'山田[やまだ]さんは==どんな==人[ひと]ですか。',translation:'What kind of person is Yamada?'},
    {speaker:'B',ja:'明[あか]るくて優[やさ]しい人[ひと]です。',translation:'A cheerful and gentle person.'},
   ],
  },
  examples:{
   heading:'Keeps conversations flowing well past yes/no answers.',
   lead:'Whenever a friend mentions liking movies or moving into a new place, follow up with **どんな映画[えいが]ですか** or **どんな部屋[へや]ですか**—it opens up the whole conversation.',
   sentence:{
    label:'Sentence · Asking about tastes',
    ja:'==どんな==スポーツが好[す]きですか。',
    translation:'What kind of sports do you like?',
    note:'Invites the listener to name a sport or describe what kind they enjoy.',
   },
   dialogue:{
    label:'Dialogue · Asking about a hometown',
    turns:[
     {speaker:'A',ja:'バンドンは==どんな==町[まち]ですか。',translation:'What kind of city is Bandung?'},
     {speaker:'B',ja:'涼[すず]しくて、おいしいカフェが多[おお]い町[まち]です。',translation:'It’s a cool city with lots of great cafés.'},
    ],
    note:'Questions with どんな + N pair naturally with adjective descriptions modifying that noun.',
   },
   reading:{
    label:'Short reading · Apartment hunting',
    ja:'店員[てんいん]：「==どんな==部屋[へや]を探[さが]していますか。」\n客[きゃく]：「駅[えき]から近[ちか]くて、静[しず]かな部屋[へや]がいいです。」',
    translation:'Agent: “What kind of apartment are you looking for?”\nCustomer: “I’d like a quiet room close to the station.”',
    note:'At shops and real estate offices, どんな + N is often the very first question staff ask.',
   },
   comparison:{
    heading:'どんな + N vs どの + N vs どうですか',
    leftLabel:'どんな + N',
    rightLabel:'どの + N / どうですか',
    rows:[
     {aspect:'Asks for',left:'**Type / description** (“what kind of”)',right:'**どの + N** = which one (choice); **どう** = impression'},
     {aspect:'Example',left:'==どんな==本[ほん]が好[す]きですか。',right:'==どの==本[ほん]を買[か]いますか。 / 本[ほん]は==どう==ですか。',ja:true},
     {aspect:'Needs a noun?',left:'**Yes**, always followed by N',right:'**どの** needs N; **どう** stands alone'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Cannot stand alone',
     wrong:'京都[きょうと]はどんなですか。',
     right:'京都[きょうと]は==どう==ですか。',
     reason:'どんな must be followed by a noun (どんな町[まち]ですか). Without a noun, use **どうですか**.',
    },
    {
     kind:'boundary',
     badge:'No の after どんな',
     wrong:'どんなの本[ほん]が好[す]きですか。',
     right:'==どんな==本[ほん]が好[す]きですか。',
     reason:'Just like な-adjectives, どんな attaches straight to the noun with no extra の.',
    },
   ],
  },
  writing:{
   heading:'Try asking two “what kind of” questions.',
   prompt:'Write 2 questions using どんな + noun (for example, asking about a city, a person, food, or music).',
   aids:[
    {ja:'どんな町[まち]',meaning:'what kind of town'},
    {ja:'どんな人[ひと]',meaning:'what kind of person'},
    {ja:'どんな音楽[おんがく]',meaning:'what kind of music'},
    {ja:'が好[す]きですか',meaning:'do you like?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'どんな is followed directly by a noun with no extra の.',
    'Never leaves どんな standing alone right before ですか.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'==どんな== + N + ですか / が好[す]きですか',isJa:true},
    {key:'Meaning',value:'“What kind of N?” (traits/category)'},
    {key:'No noun?',value:'Use ==どうですか== (never どんなですか)',isJa:true},
    {key:'Picking 1 option',value:'Use ==どの== + N',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'**どんな must precede a noun** with no extra **の** (**どんな本[ほん]**). Without a noun, switch to **どうですか**.',
   reminder:{ja:'京都[きょうと]は==どんな町[まち]==ですか。',translation:'What kind of city is Kyoto?'},
   relatedTitle:'Similar question words',
   related:[
    {ja:'どうですか',meaning:'how is it? (standalone)'},
    {ja:'どの + N',meaning:'which N (from choices)'},
    {ja:'何[なん]の + N',meaning:'what topic/material of N'},
   ],
  },
  practiceLead:'Always pair どんな directly with a noun (no の), and keep it distinct from どの + N and どうですか.',
 },
};
