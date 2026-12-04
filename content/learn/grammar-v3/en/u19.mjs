export default {
 G121:{
  id:'G121',
  strandLabel:'Linking Descriptions · くて & で',
  meaning:{
   heading:'Join two traits in one sentence with くて and で.',
   lead:'Instead of choppy pairs (“This shop is cheap. It’s delicious.”), link descriptions seamlessly! Two simple tracks: **い-adjectives swap い → くて**, while **な-adjectives and nouns add で** (**安[やす]くておいしい** = “cheap and delicious”; **静[しず]かできれい** = “quiet and clean”)!',
   beforeAfter:{
    beforeLabel:'Two choppy sentences',
    beforeText:'この店[みせ]は安[やす]いです。おいしいです。',
    beforeIsJapanese:true,
    beforeSub:'This shop is cheap. It is delicious.',
    afterLabel:'Linked smoothly with くて',
    afterJa:'この店[みせ]は==安[やす]くて==、おいしいです。',
    afterSub:'This shop is cheap and delicious.',
   },
   breakdownTitle:'Rule breakdown · connecting (て-form) endings for adjectives & nouns',
   tokens:[
    {ja:'安[やす]==くて==',role:'い-adj (い → くて)',literal:'cheap and…',focus:true},
    {ja:'静[しず]か==で==',role:'な-adj (+ で)',literal:'quiet and…',focus:true},
    {ja:'日本[にほん]人[じん]==で==',role:'Noun (+ で)',literal:'Japanese and…',focus:true},
   ],
  },
  formation:{
   heading:'Use くて for い-adjectives, and で for な-adjectives and nouns.',
   lead:'One nuance that makes your Japanese sound truly natural: link traits that pull in the **same direction** (both positive or both negative, like “cheap and tasty”). If the traits **contrast** (“expensive yet tasty”), use **が** (“but”) instead of くて/で!',
   chainTitle:'Connecting forms of adjectives & nouns',
   chainKind:'transform',
   steps:[
    {form:'い-adjective',label:'広[ひろ]い → 広[ひろ]==くて== · いい → ==よくて=='},
    {form:'な-adjective',label:'親切[しんせつ] → 親切[しんせつ]==で=='},
    {form:'Noun',label:'学生[がくせい] → 学生[がくせい]==で==',focus:true},
   ],
   tables:[
    {
     heading:'Linking with くて & で (final adjective sets the tense)',
     headers:['First word type','Example sentence','Meaning'],
     rows:[
      {cells:['い-adj → くて','この部屋[へや]は==広[ひろ]くて==、明[あか]るいです。','This room is spacious and bright.'],jaCols:[1]},
      {cells:['いい → よくて','あの先生[せんせい]は頭[あたま]が==よくて==、優[やさ]しいです。','That teacher is smart and kind.'],jaCols:[1],badge:{text:'Special!',tone:'sand'}},
      {cells:['な-adj → で','奈良[なら]は==静[しず]かで==、きれいな町[まち]です。','Nara is a quiet, beautiful town.'],jaCols:[1],badge:{text:'な → で',tone:'mint'}},
      {cells:['Noun → で','アリさんは==大学生[だいがくせい]で==、二十歳[はたち]です。','Ari is a college student and 20 years old.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'京都[きょうと]はどうでしたか。',translation:'How was Kyoto?'},
    {speaker:'B',ja:'とても==きれいで==、楽[たの]しかったです。',translation:'It was gorgeous and so much fun.'},
   ],
  },
  examples:{
   heading:'Only the final adjective shows tense (present or past)!',
   lead:'Even better, you can freely **mix い- and な-adjectives** in one chain—just match the connector to the word right before it (**安[やす]くて便利[べんり]です** = “cheap and convenient”; **親切[しんせつ]で優[やさ]しい人[ひと]** = “a kind, gentle person”).',
   sentence:{
    label:'Sentence · Introducing a friend',
    ja:'ミラーさんは==元気[げんき]で==、とても面白[おもしろ]い人[ひと]です。',
    translation:'Mr. Miller is cheerful and a really fun person.',
    note:'元気[げんき] (な-adj) connects via 元気[げんき]で into 面白[おもしろ]い人[ひと].',
   },
   dialogue:{
    label:'Dialogue · Complimenting a new bag',
    turns:[
     {speaker:'A',ja:'そのかばん、いいですね！',translation:'That bag is awesome!'},
     {speaker:'B',ja:'ありがとう！==軽[かる]くて==、とても丈夫[じょうぶ]ですよ。',translation:'Thanks! It’s light and super sturdy.'},
    ],
    note:'軽[かる]い (い-adj) → 軽[かる]くて + 丈夫[じょうぶ] (な-adj).',
   },
   reading:{
    label:'Short reading · My favorite café',
    ja:'駅[えき]の近[ちか]くに大好[だいす]きなカフェがあります。お店[みせ]は==静[しず]かで==、きれいです。コーヒーは==安[やす]くて==、とてもおいしいです。店員[てんいん]さんも==親切[しんせつ]で==、優[やさ]しいです。',
    translation:'There’s a café I love near the station. The shop is quiet and clean. The coffee is inexpensive and delicious. The staff are kind and gentle too.',
    note:'静[しず]かで, 安[やす]くて, 親切[しんせつ]で—three connectors that let descriptions flow effortlessly.',
   },
   comparison:{
    heading:'Same-tone traits (くて / で) vs Contrasting traits (が / でも)',
    leftLabel:'Same tone → くて / で',
    rightLabel:'Contrast → が (“but”)',
    rows:[
     {aspect:'Direction',left:'Positive + Positive, or Negative + Negative',right:'**Positive ↔ Negative** (contrast)'},
     {aspect:'Example',left:'==安[やす]くて==、おいしいです。',right:'高[たか]いです==が==、おいしいです。',ja:true},
     {aspect:'Meaning',left:'Cheap and delicious.',right:'Expensive, but delicious.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'きれい takes きれいで, never きれくて',
     wrong:'この町[まち]はきれくて、静[しず]かです。',
     right:'この町[まち]は==きれいで==、静[しず]かです。',
     reason:'Because **きれい** is a な-adjective, its linking form is always **きれいで**, never きれくて.',
    },
    {
     kind:'boundary',
     badge:'Use が for contrasting traits, not くて',
     wrong:'高[たか]くておいしいです。',
     right:'高[たか]いです==が==、おいしいです。',
     reason:'Expensive (negative) and delicious (positive) contrast—link them with **が** (“but”), not くて.',
    },
   ],
  },
  writing:{
   heading:'Try linking descriptions of two places or people with くて and で.',
   prompt:'Write 2 sentences using い-adj くて and な-adj / N で about a favorite place or someone you know.',
   aids:[
    {ja:'安[やす]くて',meaning:'cheap and…'},
    {ja:'広[ひろ]くて',meaning:'spacious and…'},
    {ja:'静[しず]かで',meaning:'quiet and…'},
    {ja:'親切[しんせつ]で',meaning:'kind and…'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses くて for い-adjectives (いい → よくて) and で for な-adjectives/nouns (きれい → きれいで).',
    'Connects traits that match in tone (switching to が for contrasts).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'い-adj',value:'い → ==くて== (広[ひろ]==くて== · いい→==よくて==)',isJa:true},
    {key:'な-adj',value:'stem + ==で== (静[しず]か==で== · きれい==で==)',isJa:true},
    {key:'Noun',value:'N + ==で== (学生[がくせい]==で==)',isJa:true},
    {key:'If contrasting',value:'Use ==が== (“but”) instead',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Lock in **いい → よくて** and **きれい → きれいで**, and switch to **が** whenever two traits contrast.',
   reminder:{ja:'この店[みせ]は==安[やす]くて==、とてもおいしいです。',translation:'This shop is cheap and very delicious.'},
   relatedTitle:'Other linking patterns',
   related:[
    {ja:'〜が (逆接[ぎゃくせつ])',meaning:'but (contrasting clauses)'},
    {ja:'V て、V ます',meaning:'chaining two verbs'},
    {ja:'い-adj + N / な-adj な + N',meaning:'adjectives before nouns'},
   ],
  },
  practiceLead:'Match くて (い-adj, いい→よくて) vs で (な-adj & nouns, きれい→きれいで) for same-tone descriptions.',
 },

 G122:{
  id:'G122',
  strandLabel:'Life Experience · Have Done (たことがある)',
  meaning:{
   heading:'Share experiences (“have / have never done”) with V たことがあります.',
   lead:'Want to say **“I’ve been to Japan”** or ask **“Have you ever eaten natto?”**? Take the verb’s **た-form** and attach **ことがあります** (“have the experience of doing”)! For “have never …”, simply switch to **ことがありません**.',
   beforeAfter:{
    beforeLabel:'Single past event (～ました)',
    beforeText:'日本[にほん]へ行[い]きました。',
    beforeIsJapanese:true,
    beforeSub:'I went to Japan. (Specific past trip)',
    afterLabel:'Life experience (V たことがあります)',
    afterJa:'日本[にほん]へ==行[い]ったことがあります==。',
    afterSub:'I have been to Japan (before).',
   },
   breakdownTitle:'Sentence breakdown · た-form + ことがあります (“have done”)',
   tokens:[
    {ja:'富士山[ふじさん]に',role:'Experience target',literal:'Mount Fuji'},
    {ja:'登[のぼ]==った==',role:'た-form (required!)',literal:'climbed'},
    {ja:'==ことがあります==',role:'“Have ever”',literal:'have the experience',focus:true},
   ],
  },
  formation:{
   heading:'Add ことがあります after the た-form.',
   lead:'Two must-remember rules: (1) the verb **must be た-form**, never dictionary form (**V ることがあります** means “sometimes do”, not “have done”! ); (2) **あります** stays present (never ありました for “have experienced”)!',
   chainTitle:'Dictionary form → V たことがあります',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'食[た]べる / 行[い]く'},
    {form:'た-form',label:'食[た]べた / 行[い]った'},
    {form:'V ==たことがあります / ありません==',label:'食[た]べたことがあります / 行[い]ったことがありません',focus:true},
   ],
   tables:[
    {
     heading:'Talking about experiences with V たことがあります',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Have done','すしを==作[つく]ったことがあります==。','I have made sushi before.'],jaCols:[1]},
      {cells:['With count','沖縄[おきなわ]へ二回[にかい]==行[い]ったことがあります==。','I have been to Okinawa twice.'],jaCols:[1],badge:{text:'Frequency',tone:'mint'}},
      {cells:['Not yet / never','まだ雪[ゆき]を==見[み]たことがありません==。','I have never seen snow yet.'],jaCols:[1]},
      {cells:['Not even once','一度[いちど]も==乗[の]ったことがありません==。','I have never ridden it even once.'],jaCols:[1],badge:{text:'一度[いちど]も',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'納豆[なっとう]を==食[た]べたことがありますか==。',translation:'Have you ever eaten natto?'},
    {speaker:'B',ja:'はい、一度[いちど]==食[た]べたことがあります==。',translation:'Yes, I’ve tried it once.'},
   ],
  },
  examples:{
   heading:'A fun conversation starter for travel stories, foods, and bucket lists.',
   lead:'Scope tip: **V たことがあります** is for **notable life experiences** (visiting a country, climbing a mountain, trying a dish)—not for mundane things you just did yesterday (use simple ました for those)!',
   sentence:{
    label:'Sentence · Travel experience',
    ja:'私[わたし]は北海道[ほっかいどう]へ==行[い]ったことがあります==。',
    translation:'I have been to Hokkaido before.',
    note:'行[い]く → 行[い]った + ことがあります.',
   },
   dialogue:{
    label:'Dialogue · Asking about kabuki theater',
    turns:[
     {speaker:'A',ja:'歌舞伎[かぶき]を==見[み]たことがありますか==。',translation:'Have you ever seen kabuki?'},
     {speaker:'B',ja:'いいえ、まだ一度[いちど]も==見[み]たことがありません==。ぜひ見[み]てみたいです！',translation:'No, I’ve never seen it even once. I’d love to try seeing it!'},
    ],
    note:'一度[いちど]も + ことがありません (“not even once”) sounds super natural.',
   },
   reading:{
    label:'Short reading · Japanese food checklist',
    ja:'私[わたし]はすしもラーメンも==食[た]べたことがあります==。去年[きょねん]はたこ焼[や]きも自分[じぶん]で==作[つく]ったことがあります==。でも、まだふぐは==食[た]べたことがありません==。',
    translation:'I’ve tried both sushi and ramen. Last year I even made takoyaki myself once. However, I still haven’t tried fugu yet.',
    note:'Completed experiences use たことがあります; things not yet tried use まだ〜たことがありません.',
   },
   comparison:{
    heading:'V たことがあります (“have ever”) vs V ることがあります (“sometimes”)',
    leftLabel:'V たことがあります',
    rightLabel:'V ることがあります',
    rows:[
     {aspect:'Verb form',left:'**た-form** (行[い]った)',right:'**Dictionary form** (行[い]く)'},
     {aspect:'Meaning',left:'**Have experienced** in life',right:'**Sometimes** happens occasionally'},
     {aspect:'Example',left:'東京[とうきょう]へ==行[い]ったことがあります==。',right:'たまに東京[とうきょう]へ==行[い]くことがあります==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use dictionary form for “have ever”',
     wrong:'馬[うま]に乗[の]ることがあります。',
     right:'馬[うま]に==乗[の]ったことがあります==。',
     reason:'To say “have ever ridden a horse”, you must use the **た-form** (**乗[の]ったことがあります**).',
    },
    {
     kind:'error',
     badge:'Keep the ending あります, not ありました',
     wrong:'日本[にほん]へ行[い]ったことがありました。',
     right:'日本[にほん]へ==行[い]ったことがあります==。',
     reason:'Only the first verb takes past tense (行[い]った); keep **あります** present because you still hold that experience today.',
    },
   ],
  },
  writing:{
   heading:'Try sharing one thing you have done and one you haven’t tried yet.',
   prompt:'Write 2 sentences: one with V たことがあります and one with V たことがありません.',
   aids:[
    {ja:'行[い]ったことがあります',meaning:'have been to'},
    {ja:'食[た]べたことがあります',meaning:'have eaten'},
    {ja:'見[み]たことがありません',meaning:'have never seen'},
    {ja:'一度[いちど]も〜ありません',meaning:'not even once'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses an accurate た-form right before ことがあります / ことがありません.',
    'Keeps the ending あります / ありません in present form (never ありました).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Have done',value:'V (た-form) + ==ことがあります==',isJa:true},
    {key:'Have never',value:'V (た-form) + ==ことがありません==',isJa:true},
    {key:'Question',value:'V (た-form) + ==ことがありますか==',isJa:true},
    {key:'Not once',value:'一度[いちど]も V ==たことがありません==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **た-form** (never dictionary form) and keep **あります / ありません** present (never ありました).',
   reminder:{ja:'日本[にほん]へ==行[い]ったことがありますか==。',translation:'Have you ever been to Japan?'},
   relatedTitle:'Other た-form patterns',
   related:[
    {ja:'V た後[あと]で',meaning:'after doing V'},
    {ja:'V た + N',meaning:'past noun-modifying clause'},
    {ja:'V たり、V たりします',meaning:'listing sample activities'},
   ],
  },
  practiceLead:'Convert verbs to た-form before ことがあります / ことがありません, keeping あります present.',
 },

 G123:{
  id:'G123',
  strandLabel:'Time Sequence · After Doing (V た後[あと]で)',
  meaning:{
   heading:'Express “after doing V₁, do V₂” with V₁た後[あと]で.',
   lead:'Alongside V てから (Unit 12), Japanese has a direct twin to V る前[まえ]に (“before”): **V た後[あと]で** (“after”)! Easy memory pair: “before” uses **dictionary form** (食[た]べる前[まえ]に), “after” uses **た-form** (**食[た]べた後[あと]で**), read **あとで**!',
   beforeAfter:{
    beforeLabel:'Before doing V (V る前[まえ]に)',
    beforeText:'寝[ね]る前[まえ]に、歯[は]を磨[みが]きます。',
    beforeIsJapanese:true,
    beforeSub:'Before sleeping, I brush my teeth.',
    afterLabel:'After doing V (V た後[あと]で)',
    afterJa:'ご飯[はん]を==食[た]べた後[あと]で==、歯[は]を磨[みが]きます。',
    afterSub:'After eating, I brush my teeth.',
   },
   breakdownTitle:'Sentence breakdown · V₁ (た-form) + 後[あと]で + V₂',
   tokens:[
    {ja:'仕事[しごと]が終[お]わ==った==',role:'Action 1 (た-form)',literal:'work finishes'},
    {ja:'==後[あと]で==、',role:'“After” (read: あとで)',literal:'after',focus:true},
    {ja:'友達[ともだち]と会[あ]います',role:'Action 2',literal:'meet a friend'},
   ],
  },
  formation:{
   heading:'Use the た-form or N の right before 後[あと]で.',
   lead:'Super versatile: after a **verb**, always use **た-form** (**見[み]た後[あと]で**); after an **event noun**, simply insert **の** (**授業[じゅぎょう]の後[あと]で** = “after class”, **食事[しょくじ]の後[あと]で** = “after a meal”)!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V (た-form) / N の',label:'食[た]べた / 仕事[しごと]の'},
    {form:'==後[あと]で==、',label:'“After” (あとで)',focus:true},
    {form:'V₂ (next action)',label:'薬[くすり]を飲[の]みます'},
   ],
   workedParts:['運動[うんどう]した','==後[あと]で==、','シャワーを浴[あ]びます。'],
   workedTranslation:'After exercising, I take a shower.',
   tables:[
    {
     heading:'Everyday uses of V た後[あと]で & N の後[あと]で',
     headers:['Before 後[あと]で','Example sentence','Meaning'],
     rows:[
      {cells:['V (た-form)','薬[くすり]はご飯[はん]を==食[た]べた後[あと]で==飲[の]んでください。','Please take the medicine after eating.'],jaCols:[1],badge:{text:'Health',tone:'mint'}},
      {cells:['V (た-form) past','映画[えいが]を==見[み]た後[あと]で==、カフェへ行[い]きました。','After watching the movie, we went to a café.'],jaCols:[1]},
      {cells:['Noun + の','==仕事[しごと]の後[あと]で==、一緒[いっしょ]に飲[の]みに行[い]きませんか。','After work, want to grab a drink together?'],jaCols:[1],badge:{text:'N の後[あと]で',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつこの薬[くすり]を飲[の]みますか。',translation:'When do I take this medicine?'},
    {speaker:'B',ja:'食事[しょくじ]を==した後[あと]で==、飲[の]んでください。',translation:'Please take it after eating a meal.'},
   ],
  },
  examples:{
   heading:'Crystal clear for medicine schedules, post-class plans, and routines.',
   lead:'Remember the reading split from Unit 14: **後[うし]ろ** = behind (location), whereas **後[あと]で** = after (time)!',
   sentence:{
    label:'Sentence · Doctor’s instructions',
    ja:'朝[あさ]ごはんを==食[た]べた後[あと]で==、この薬[くすり]を飲[の]んでください。',
    translation:'After eating breakfast, please take this medicine.',
    note:'Heard constantly on clinic instructions and daily schedules.',
   },
   dialogue:{
    label:'Dialogue · Making plans after class',
    turns:[
     {speaker:'A',ja:'==授業[じゅぎょう]の後[あと]で==、ラーメンを食[た]べに行[い]きませんか。',translation:'Want to go eat ramen after class?'},
     {speaker:'B',ja:'いいですね！図書館[としょかん]に本[ほん]を==返[かえ]した後[あと]で==、行[い]きましょう。',translation:'Sounds great! Let’s go right after I return my book to the library.'},
    ],
    note:'Shows both links side by side: 授業[じゅぎょう]の後[あと]で (noun) and 返[かえ]した後[あと]で (V た).',
   },
   reading:{
    label:'Short reading · After-work routine',
    ja:'毎日[まいにち]、==仕事[しごと]の後[あと]で==ジムへ行[い]きます。一時間[いちじかん]ぐらい==運動[うんどう]した後[あと]で==、うちへ帰[かえ]ります。お風呂[ふろ]に==入[はい]った後[あと]で==、晩[ばん]ごはんを食[た]べます。',
    translation:'Every day after work I go to the gym. After working out for about an hour, I go home. After taking a bath, I eat dinner.',
    note:'Notice the overall tense stays present/habitual on the final verb (帰[かえ]ります, 食[た]べます), even though V₁ is always in た-form!',
   },
   comparison:{
    heading:'V る前[まえ]に (“before”) vs V た後[あと]で (“after”)',
    leftLabel:'V る前[まえ]に',
    rightLabel:'V た後[あと]で',
    rows:[
     {aspect:'Verb form',left:'**Dictionary form** (食[た]べる前[まえ]に)',right:'**た-form** (食[た]べた後[あと]で)',ja:true},
     {aspect:'Particle',left:'Always **に** (前[まえ]==に==)',right:'Always **で** (後[あと]==で==)',ja:true},
     {aspect:'With nouns',left:'N の前[まえ]に (食事[しょくじ]の前[まえ]に)',right:'N の後[あと]で (食事[しょくじ]の後[あと]で)',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use た-form before 後で, never dictionary form',
     wrong:'ご飯[はん]を食[た]べる後[あと]で寝[ね]ます。',
     right:'ご飯[はん]を==食[た]べた後[あと]で==寝[ね]ます。',
     reason:'Unlike 前[まえ]に (dictionary form), **後[あと]で** always requires the **た-form** (**食[た]べた後[あと]で**).',
    },
    {
     kind:'error',
     badge:'Keep の after nouns',
     wrong:'仕事[しごと]後[あと]で会[あ]いましょう。',
     right:'仕事[しごと]==の後[あと]で==会[あ]いましょう。',
     reason:'After an event noun (仕事[しごと], 授業[じゅぎょう], 会議[かいぎ]), always include **の** before 後[あと]で.',
    },
   ],
  },
  writing:{
   heading:'Try describing two after-activity plans with V た後[あと]で / N の後[あと]で.',
   prompt:'Write 2 sentences: one using V た後[あと]で and one using N の後[あと]で.',
   aids:[
    {ja:'食[た]べた後[あと]で',meaning:'after eating'},
    {ja:'終[お]わった後[あと]で',meaning:'after finishing'},
    {ja:'仕事[しごと]の後[あと]で',meaning:'after work'},
    {ja:'授業[じゅぎょう]の後[あと]で',meaning:'after class'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses た-form (never dictionary or ます form) before 後[あと]で.',
    'Includes の after nouns (N の後[あと]で) and keeps で.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'With verb',value:'V (た-form) + ==後[あと]で==',isJa:true},
    {key:'With noun',value:'N + ==の後[あと]で==',isJa:true},
    {key:'Reading',value:'後[あと]で = ==あとで== (not うしろ!)',isJa:true},
    {key:'Opposite',value:'V (dict) + ==前[まえ]に== (“before”)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **た-form** (never dictionary form) before **後[あと]で**, include **の** after nouns, and read it **あとで**.',
   reminder:{ja:'ご飯[はん]を==食[た]べた後[あと]で==、薬[くすり]を飲[の]んでください。',translation:'After eating, please take your medicine.'},
   relatedTitle:'Time-sequence partners',
   related:[
    {ja:'V る前[まえ]に',meaning:'before doing V'},
    {ja:'V てから',meaning:'after finishing V₁, then V₂'},
    {ja:'V て、V ます',meaning:'everyday verb chain'},
   ],
  },
  practiceLead:'Pair 後[あと]で with た-form verbs (or N の後[あと]で) and keep it distinct from V る前[まえ]に.',
 },

 G124:{
  id:'G124',
  strandLabel:'Contrast & Soft Opener · 〜が',
  meaning:{
   heading:'Join contrasting ideas (“… but …”) or soften a request politely with 〜が.',
   lead:'Mid-sentence **〜が** does double duty: first, it links two **contrasting facts** (**高[たか]いですが、おいしいです** = “expensive, yet delicious”); second, it works as a **polite lead-in** before asking a question or favor (**すみませんが、ちょっと…** = “Excuse me, but…”)!',
   beforeAfter:{
    beforeLabel:'Two sentences split with でも',
    beforeText:'この店[みせ]は高[たか]いです。でも、おいしいです。',
    beforeIsJapanese:true,
    beforeSub:'This shop is expensive. However, it’s delicious.',
    afterLabel:'Joined smoothly in one sentence with が',
    afterJa:'この店[みせ]は高[たか]いです==が==、おいしいです。',
    afterSub:'This shop is expensive, yet delicious.',
   },
   breakdownTitle:'Sentence breakdown · Clause 1 + が (“but”) + Clause 2',
   tokens:[
    {ja:'日本語[にほんご]は難[むずか]しいです',role:'Clause 1',literal:'Japanese is hard'},
    {ja:'==が==、',role:'Contrast “but”',literal:'but / yet',focus:true},
    {ja:'とても面白[おもしろ]いです',role:'Clause 2 (contrast)',literal:'is very interesting'},
   ],
  },
  formation:{
   heading:'Add が at the end of the first clause before the next.',
   lead:'Match politeness across both halves: if the end is polite (**ます/です**), keep the first clause polite too (**〜ますが / 〜ですが**). Beyond contrast, **すみませんが、…** and **失礼[しつれい]ですが、…** (“Excuse me, may I ask…”) are gold-standard polite openers!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Clause 1 (Polite / Plain)',label:'高[たか]いです / すみません'},
    {form:'==が==、',label:'“But” / polite cushion',focus:true},
    {form:'Clause 2',label:'おいしいです / 質問[しつもん]があります'},
   ],
   workedParts:['少[すこ]し遠[とお]いです','==が==、','とてもきれいな公園[こうえん]です。'],
   workedTranslation:'It’s a bit far, but it’s a lovely park.',
   tables:[
    {
     heading:'Two essential roles of 〜が',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Contrast (“but”)','体[からだ]は小[ちい]さいです==が==、とても元気[げんき]です。','It’s small, yet full of energy.'],jaCols:[1]},
      {cells:['Polite opener','==すみませんが==、駅[えき]はどこですか。','Excuse me, where is the station?'],jaCols:[1],badge:{text:'Polite',tone:'mint'}},
      {cells:['Softening a question','==失礼[しつれい]ですが==、お名前[なまえ]は何[なん]ですか。','Excuse me for asking, what is your name?'],jaCols:[1],badge:{text:'Courteous',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'日本[にほん]の生活[せいかつ]はどうですか。',translation:'How is life in Japan?'},
    {speaker:'B',ja:'まだ少[すこ]し大変[たいへん]です==が==、毎日[まいにち]楽[たの]しいです。',translation:'It’s still a bit tough, but every day is fun.'},
   ],
  },
  examples:{
   heading:'Far smoother than abrupt stops—the secret to polite conversational Japanese.',
   lead:'Cultural bonus: Japanese speakers often trail off on **〜が…** to turn down an invite gently (**行[い]きたいんですが…** = “I’d love to go, but…”), letting the listener read between the lines gracefully!',
   sentence:{
    label:'Sentence · Softening a polite request',
    ja:'==すみませんが==、この漢字[かんじ]の読[よ]み方[かた]を教[おし]えてください。',
    translation:'Excuse me, could you please tell me how to read this kanji?',
    note:'Opening with すみませんが makes any てください request feel much warmer and more respectful.',
   },
   dialogue:{
    label:'Dialogue · Checking on a cold',
    turns:[
     {speaker:'A',ja:'熱[ねつ]はもう下[さ]がりましたか。',translation:'Has your fever gone down?'},
     {speaker:'B',ja:'はい、熱[ねつ]は下[さ]がりました==が==、まだ少[すこ]しせきが出[で]ます。',translation:'Yes, my fever went down, though I still have a slight cough.'},
    ],
    note:'Smoothly contrasts good news with a lingering symptom using が.',
   },
   reading:{
    label:'Short reading · Impressions of my new town',
    ja:'この町[まち]はとても静[しず]かです==が==、駅[えき]の近[ちか]くはにぎやかです。家賃[やちん]は少[すこ]し高[たか]いです==が==、部屋[へや]が広[ひろ]くて住[す]みやすいです。',
    translation:'This town is very quiet, yet lively near the station. Rent is a little steep, but the room is spacious and comfortable to live in.',
    note:'Notice が linking contrasts cleanly alongside 広[ひろ]くて linking matching positives.',
   },
   comparison:{
    heading:'〜が (inside one sentence) vs でも (starts a new sentence)',
    leftLabel:'Clause 1 + が、Clause 2',
    rightLabel:'Sentence 1。でも、Sentence 2',
    rows:[
     {aspect:'Placement',left:'**End of Clause 1** (one continuous sentence)',right:'**Start of Sentence 2** (after a period)'},
     {aspect:'Feel',left:'Smoother, polite, great for soft lead-ins',right:'Stronger pivot or standalone “However”'},
     {aspect:'Example',left:'高[たか]いです==が==、おいしいです。',right:'高[たか]いです。==でも==、おいしいです。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not double up が and でも',
     wrong:'高[たか]いですが、でもおいしいです。',
     right:'高[たか]いです==が==、おいしいです。',
     reason:'**が** and **でも** both mean “but”—pick one or the other, never stack both together!',
    },
    {
     kind:'error',
     badge:'Nouns / な-adj need です or だ before が',
     wrong:'静[しず]かが、少[すこ]し遠[とお]いです。',
     right:'静[しず]か==ですが==、少[すこ]し遠[とお]いです。',
     reason:'After nouns and な-adjectives, include **です** (polite) or **だ** (plain) before が (**静[しず]かですが**).',
    },
   ],
  },
  writing:{
   heading:'Try writing one contrast and one polite opener with 〜が.',
   prompt:'Write 2 sentences using 〜が: one contrast (“… but …”) and one polite request opening with すみませんが.',
   aids:[
    {ja:'〜ですが、',meaning:'… but,'},
    {ja:'〜ますが、',meaning:'… but, (verb)'},
    {ja:'すみませんが、',meaning:'excuse me, …'},
    {ja:'難[むずか]しいですが、面白[おもしろ]いです',meaning:'hard yet interesting'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Includes です/ます (or complete plain form) right before が.',
    'Does not combine が and でも redundantly in the same bridge.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Contrast',value:'Clause 1 (です/ます) + ==が==、Clause 2',isJa:true},
    {key:'Polite opener',value:'==すみませんが==、… / ==失礼[しつれい]ですが==、…',isJa:true},
    {key:'な-adj / Noun',value:'静[しず]か==ですが== / 雨[あめ]==ですが== (needs です/だ)',isJa:true},
    {key:'No doubling',value:'Use ==が== OR ==でも== (never both!)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never stack **が** and **でも** together, and always keep **です / だ** after nouns and な-adjectives before が.',
   reminder:{ja:'日本語[にほんご]は難[むずか]しいです==が==、とても面白[おもしろ]いです。',translation:'Japanese is difficult, yet very interesting.'},
   relatedTitle:'Clause connectors',
   related:[
    {ja:'い-adj くて / な-adj で',meaning:'linking matching traits'},
    {ja:'〜から (理由[りゆう])',meaning:'because … (cause & effect)'},
    {ja:'V てください',meaning:'polite request after すみませんが'},
   ],
  },
  practiceLead:'Use 〜が smoothly for single-sentence contrasts or polite lead-ins (すみませんが), without doubling it with でも.',
 },

 G125:{
  id:'G125',
  strandLabel:'Limiting Particle · Only (だけ)',
  meaning:{
   heading:'Limit scope or quantity (“only / just …”) with Noun / Number + だけ.',
   lead:'Want to say **“I only drank water”**, **“I’m off on Sundays only”**, or **“I’m just looking”**? Attach **だけ** right after the noun, number, or verb—and keep the verb **affirmative** (unlike しか, which forces a negative)!',
   beforeAfter:{
    beforeLabel:'No limit stated',
    beforeText:'日曜日[にちようび]に休[やす]みます。',
    beforeIsJapanese:true,
    beforeSub:'I take Sunday off.',
    afterLabel:'Limited with だけ (“only”)',
    afterJa:'日曜日[にちようび]==だけ==休[やす]みます。',
    afterSub:'I only take Sunday off.',
   },
   breakdownTitle:'Sentence breakdown · だけ attaches right after the item being limited',
   tokens:[
    {ja:'水[みず]==だけ==',role:'Limited item (“only water”)',literal:'only water',focus:true},
    {ja:'飲[の]みました',role:'Affirmative verb',literal:'drank'},
   ],
  },
  formation:{
   heading:'Attach だけ after nouns, numbers, or verbs.',
   lead:'Particle shortcut: **だけ** readily replaces **は, が, を** (**コーヒーだけ飲[の]みます**), while keeping directional/location particles like **に, で, から** (**東京[とうきょう]だけに行[い]きました** or **東京[とうきょう]にだけ行[い]きました**).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Noun / Number / Plain Verb',label:'一[ひと]つ / 野菜[やさい] / 見[み]る'},
    {form:'==だけ==',label:'“Only / just”',focus:true},
    {form:'Affirmative predicate',label:'食[た]べました / です'},
   ],
   workedParts:['時間[じかん]がありませんから、十分[じゅっぷん]','==だけ==','話[はな]しましょう。'],
   workedTranslation:'Since we’re short on time, let’s talk for just ten minutes.',
   tables:[
    {
     heading:'Everyday uses of だけ',
     headers:['Limited target','Example sentence','Meaning'],
     rows:[
      {cells:['Food / item','朝[あさ]はコーヒー==だけ==飲[の]みます。','In the morning I only drink coffee.'],jaCols:[1]},
      {cells:['Duration','あと五分[ごふん]==だけ==待[ま]ってください。','Please wait just five more minutes.'],jaCols:[1],badge:{text:'Time',tone:'mint'}},
      {cells:['Verb','買[か]いません。見[み]る==だけ==です。','I’m not buying—just looking.'],jaCols:[1],badge:{text:'Shopping',tone:'sand'}},
      {cells:['Single person','クラスでアリさん==だけ==車[くるま]を持[も]っています。','In class, only Ari owns a car.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いらっしゃいませ！何[なに]かお探[さが]しですか。',translation:'Welcome! Are you looking for anything in particular?'},
    {speaker:'B',ja:'ありがとうございます。ちょっと見[み]る==だけ==です。',translation:'Thank you, I’m just browsing for a moment.'},
   ],
  },
  examples:{
   heading:'Clean and neutral—handy for shopping, diets, tight schedules, and exceptions.',
   lead:'Essential survival phrase in Japanese stores: **ちょっと見[み]るだけです** (“Just looking around!”)—polite, warm, and immediately understood.',
   sentence:{
    label:'Sentence · Asking for a tiny bit more time',
    ja:'すみません、もう少[すこ]し==だけ==待[ま]ってください。',
    translation:'I’m sorry, please wait just a little longer.',
    note:'少[すこ]しだけ (“just a little”) softens requests gracefully.',
   },
   dialogue:{
    label:'Dialogue · Feeling under the weather',
    turns:[
     {speaker:'A',ja:'おなかが痛[いた]いんですか。昼[ひる]ごはんは食[た]べましたか。',translation:'Does your stomach hurt? Did you eat lunch?'},
     {speaker:'B',ja:'はい、温[あたた]かいスープ==だけ==飲[の]みました。',translation:'Yes, I only had some warm soup.'},
    ],
    note:'スープだけ飲[の]みました = drank only soup (no を required).',
   },
   reading:{
    label:'Short reading · One precious day off',
    ja:'今週[こんしゅう]は仕事[しごと]が忙[いそが]しくて、日曜日[にちようび]==だけ==休[やす]みです。でも、一日[いちにち]==だけ==でも海[うみ]へ行[い]きたいです。写真[しゃしん]を少[すこ]し==だけ==撮[と]って帰[かえ]ります。',
    translation:'Work is busy this week, so only Sunday is off. Still, even for just one day I want to visit the beach. I’ll snap just a few photos and head home.',
    note:'Shows だけ smoothly on days (日曜日[にちようび]だけ), durations (一日[いちにち]だけ), and amounts (少[すこ]しだけ).',
   },
   comparison:{
    heading:'〜だけ (“only” · neutral) vs 〜しか〜ない (“nothing but / only” · feels scarce)',
    leftLabel:'〜だけ (+ affirmative)',
    rightLabel:'〜しか (+ required negative)',
    rows:[
     {aspect:'Verb polarity',left:'**Affirmative** (or negative if intended)',right:'**Always negative** (〜ません / 〜ない)'},
     {aspect:'Nuance',left:'Neutral / factual (“just this much”)',right:'Feels **small / less than hoped**'},
     {aspect:'Example',left:'百円[ひゃくえん]==だけ==あります。',right:'百円[ひゃくえん]==しか==ありません。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never place だけ before the noun',
     wrong:'だけコーヒーを飲[の]みます。',
     right:'コーヒー==だけ==飲[の]みます。',
     reason:'In Japanese, **だけ** always goes **right after** the word it limits (**コーヒーだけ**), never before it!',
    },
    {
     kind:'boundary',
     badge:'だけ + negative means “only that is NOT done”',
     wrong:'水[みず]だけ飲[の]みません。',
     right:'水[みず]==だけ==飲[の]みます。',
     reason:'水[みず]だけ飲[の]みません means “water is the only thing I don’t drink”! For “I only drink water”, keep the verb affirmative (**飲[の]みます**).',
    },
   ],
  },
  writing:{
   heading:'Try writing two limiting sentences with だけ.',
   prompt:'Write 2 sentences using だけ (about doing something briefly or choosing just one item).',
   aids:[
    {ja:'〜だけ',meaning:'only / just …'},
    {ja:'少[すこ]しだけ',meaning:'just a little'},
    {ja:'見[み]るだけです',meaning:'just looking'},
    {ja:'日曜日[にちようび]だけ',meaning:'only on Sunday'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places だけ right after the limited noun, number, or verb (never before it).',
    'Matches affirmative vs negative polarity to the intended meaning.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun / number',value:'N / Number + ==だけ==',isJa:true},
    {key:'Verb',value:'V (plain) + ==だけ==です (見[み]る==だけ==です)',isJa:true},
    {key:'Just a bit',value:'少[すこ]し==だけ== · ちょっと==だけ==',isJa:true},
    {key:'Verb form',value:'Usually **affirmative** (unlike しか〜ない!)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always put **だけ** **after** the word it limits (**コーヒーだけ**), and keep the verb **affirmative** for “only do X”.',
   reminder:{ja:'すみません、もう五分[ごふん]==だけ==待[ま]ってください。',translation:'Sorry, please wait just five more minutes.'},
   relatedTitle:'Scope & negative patterns',
   related:[
    {ja:'何[なに]も〜ない',meaning:'nothing at all'},
    {ja:'あまり〜ない',meaning:'not very / not often'},
    {ja:'全然[ぜんぜん]〜ない',meaning:'not at all'},
   ],
  },
  practiceLead:'Place だけ right after the limited item and keep the verb affirmative when saying “only do X”.',
 },

 G126:{
  id:'G126',
  strandLabel:'Everyday Obligation · V ないといけません',
  meaning:{
   heading:'Express everyday obligation with V ないといけません.',
   lead:'In Unit 13 you learned the formal **V なければなりません**. In real spoken Japanese—at clinics, with coworkers, or among friends—native speakers overwhelmingly favor this shorter, smoother twin: **V ないといけません**!',
   beforeAfter:{
    beforeLabel:'Formal / textbook style (Unit 13)',
    beforeText:'毎日[まいにち]、薬[くすり]を飲[の]まなければなりません。',
    beforeIsJapanese:true,
    beforeSub:'I must take medicine every day. (Formal/long)',
    afterLabel:'Natural polite spoken style (V ないといけません)',
    afterJa:'毎日[まいにち]、薬[くすり]を==飲[の]まないといけません==。',
    afterSub:'I have to take medicine every day. (Polite & natural)',
   },
   breakdownTitle:'Form breakdown · full ない-form + といけません (“if I don’t, it won’t do”)',
   tokens:[
    {ja:'もう',role:'Time cue',literal:'already'},
    {ja:'帰[かえ]ら==ない==',role:'Full ない-form',literal:'not go home'},
    {ja:'==といけません==',role:'“Have to” (spoken polite)',literal:'have to / must',focus:true},
   ],
  },
  formation:{
   heading:'Add といけません directly after the ない-form.',
   lead:'Here’s why learners love **V ないといけません**: you never have to drop い like なければ! Just take the **complete ない-form** and add **といけません** (past: **といけませんでした**; casual with friends: **ないといけない** / **なきゃ**)!',
   chainTitle:'Dictionary form → V ないといけません',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'休[やす]む / 飲[の]む'},
    {form:'Full ない-form',label:'休[やす]まない / 飲[の]まない'},
    {form:'V ==ないといけません==',label:'休[やす]まないといけません / 飲[の]まないといけません',focus:true},
   ],
   tables:[
    {
     heading:'Using V ないといけません in health, schedules, and past tense',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['Health','早[はや]く病院[びょういん]へ==行[い]かないといけません==。','I have to go to the clinic soon.'],jaCols:[1],badge:{text:'Spoken polite',tone:'mint'}},
      {cells:['Heading home','もう五時[ごじ]です。そろそろ==帰[かえ]らないといけません==。','It’s already five. I’d better get going home.'],jaCols:[1]},
      {cells:['Past (had to)','昨日[きのう]は遅[おそ]くまで==勉強[べんきょう]しないといけませんでした==。','I had to study late yesterday.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'風邪[かぜ]は大丈夫[だいじょうぶ]ですか。',translation:'Is your cold okay?'},
    {speaker:'B',ja:'ありがとうございます。今日[きょう]は早[はや]く==寝[ね]ないといけません==。',translation:'Thanks—I need to get to bed early today.'},
   ],
  },
  examples:{
   heading:'Polite, conversational, and effortless to say in daily life.',
   lead:'Just like Unit 13, if someone asks **“Do I have to …?”** (**〜ないといけませんか**) and the answer is “no, it’s optional”, reply **いいえ、V なくてもいいです** (“No, you don’t have to”)!',
   sentence:{
    label:'Sentence · Health reminder',
    ja:'お水[みず]をもっと==飲[の]まないといけません==。',
    translation:'I have to drink more water.',
    note:'飲[の]む → 飲[の]まない + といけません.',
   },
   dialogue:{
    label:'Dialogue · Talking with a doctor',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、明日[あした]も病院[びょういん]へ==来[こ]ないといけませんか==。',translation:'Doctor, do I have to come back to the clinic tomorrow too?'},
     {speaker:'B',ja:'いいえ、明日[あした]は来[こ]なくてもいいですよ。でも、薬[くすり]は全部[ぜんぶ]==飲[の]まないといけません==。',translation:'No, you don’t need to come tomorrow. You do have to finish all your medicine, though.'},
    ],
    note:'Watch 来[く]る → 来[こ]ない + といけませんか (never きない!).',
   },
   reading:{
    label:'Short reading · Catching a cold',
    ja:'今朝[けさ]からのどが痛[いた]いです。今日[きょう]は暖[あたた]かくして==休[やす]まないといけません==。会社[かいしゃ]にも==連絡[れんらく]しないといけません==。明日[あした]までに元気[げんき]になりたいです。',
    translation:'My throat has been sore since this morning. Today I need to keep warm and rest. I also have to let work know. I want to recover by tomorrow.',
    note:'休[やす]まないといけません and 連絡[れんらく]しないといけません sound like natural, everyday inner thoughts.',
   },
   comparison:{
    heading:'V ないといけません (natural spoken) vs V なければなりません (formal)',
    leftLabel:'V ないといけません',
    rightLabel:'V なければなりません',
    rows:[
     {aspect:'Meaning',left:'**Same: “have to / must …”**',right:'**Same: “have to / must …”**'},
     {aspect:'Register',left:'**Everyday conversation**, polite & smooth',right:'**Formal writing, official rules, speeches**'},
     {aspect:'Base form',left:'**Full ない-form** + といけません',right:'**ない (い→ければ)** + なりません'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never drop と before いけません',
     wrong:'早[はや]く行[い]かないいけません。',
     right:'早[はや]く==行[い]かないといけません==。',
     reason:'Always include **と** (“if”) between the ない-form and いけません (**ないといけません**).',
    },
    {
     kind:'error',
     badge:'Past tense is いけませんでした',
     wrong:'昨日[きのう]行[い]かないといけました。',
     right:'昨日[きのう]==行[い]かないといけませんでした==。',
     reason:'Because いけません is negative, its past form is always **いけませんでした**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you have to do today with V ないといけません.',
   prompt:'Write 2 sentences using V ないといけません (or past V ないといけませんでした).',
   aids:[
    {ja:'飲[の]まないといけません',meaning:'have to drink'},
    {ja:'休[やす]まないといけません',meaning:'have to rest'},
    {ja:'帰[かえ]らないといけません',meaning:'have to go home'},
    {ja:'連絡[れんらく]しないといけません',meaning:'have to contact'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Keeps the full ない-form followed cleanly by といけません.',
    'Closes past obligations with いけませんでした.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ない-form) + ==といけません==',isJa:true},
    {key:'Past',value:'V (ない-form) + ==といけませんでした==',isJa:true},
    {key:'Casual',value:'V ==ないといけない== / V ==なきゃ==',isJa:true},
    {key:'“No need” reply',value:'いいえ、V ==なくてもいいです==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Keep the **full ない-form** + **と** + **いけません** (past: **いけませんでした**), and watch **来[こ]ないといけません**!',
   reminder:{ja:'毎日[まいにち]、薬[くすり]を==飲[の]まないといけません==。',translation:'I have to take medicine every day.'},
   relatedTitle:'Obligation & rule family',
   related:[
    {ja:'V なければなりません',meaning:'must … (formal version)'},
    {ja:'V なくてもいいです',meaning:'don’t have to …'},
    {ja:'V てはいけません',meaning:'must not …'},
   ],
  },
  practiceLead:'Attach といけません straight onto the full ない-form (past: といけませんでした) for natural everyday obligation.',
 },
};
