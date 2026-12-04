export default {
 G078:{
  id:'G078',
  strandLabel:'Information & Sentence Structure · Immediate Impression (そうだ)',
  meaning:{
   heading:'Express a spontaneous judgment based on what you see right now.',
   lead:'Spotting a glossy chocolate cake before tasting it, or dark storm clouds rolling overhead? Voice your gut impression with ==〜そうだ== (**〜そうです**) for **appearance**! Don’t confuse it with hearsay 〜そうだ (G079): for direct visual impressions, always strip the ending down to the **bare stem** (`おいし==そう==`, `降[ふ]り==そう==`)!',
   beforeAfter:{
    beforeLabel:'Fact after trying / happening',
    beforeText:'このケーキはおいしいです。',
    beforeIsJapanese:true,
    beforeSub:'This cake is delicious. (already tasted)',
    afterLabel:'Spontaneous visual impression (appearance そうだ)',
    afterJa:'このケーキはとても==おいしそうです==。',
    afterSub:'This cake looks super delicious! (just looking)',
   },
   breakdownTitle:'Sentence breakdown · bare stem (V-stem / い−い / な) + そうだ',
   tokens:[
    {ja:'このケーキは',role:'Thing observed',literal:'this cake'},
    {ja:'とてもおいし',role:'い-adj stem (drop い!)',literal:'delicious'},
    {ja:'==そうです==',role:'Visual impression',literal:'looks / seems…',focus:true},
   ],
   contextSignals:['おいしそう (looks delicious)','雨[あめ]が降[ふ]りそう (looks about to rain)','よさそう / なさそう (irregulars!)','〜そうなN (modifying a noun)'],
  },
  formation:{
   heading:'Attach そうだ to a ます-stem, an い-adjective stem, or a bare な-adjective.',
   lead:'Memorize **3 golden rules**: **(1) Verbs** take the **ます-stem** (`降[ふ]り==そう==`, `落[お]ち==そう==` = “looks about to…”). **(2) い-adjectives** drop い (`高[たか]==そう==`), with **2 must-know irregulars**: **いい → **==よさそう== and **ない → **==なさそう==! **(3) な-adjectives** take their bare stem (`元気[げんき]==そう==`). The whole result behaves like a **な-adjective** (`おいし==そうな==ケーキ`, `元気[げんき]==そうに==笑[わら]う`)!',
   chainTitle:'Bare stem (V-stem / い−い / な) + そうだ',
   chainKind:'transform',
   steps:[
    {form:'降[ふ]ります · おいしい · 元気[げんき]な',label:'Source form'},
    {form:'Drop ます / い / な',label:'降[ふ]り · おいし · 元気[げんき]'},
    {form:'==＋ そうです / そうな / そうに==',label:'降[ふ]りそうです · おいしそうなケーキ',focus:true},
   ],
   tables:[
    {
     heading:'Formation table for appearance 〜そうだ & irregulars',
     headers:['Word class','Rule','Example','Meaning'],
     rows:[
      {
       cells:['Verb (V)','ます-stem + ==そう==','今[いま]にも雨[あめ]が==降[ふ]りそうです==。','It looks like it could rain any second.'],
       jaCols:[1,2],
       badge:{text:'About to happen!',tone:'mint'},
      },
      {
       cells:['い-adjective','Drop い + ==そう==','そのかばん、重[おも]==そうですね==。','That bag looks really heavy.'],
       jaCols:[1,2],
      },
      {
       cells:['Must-know irregulars!','いい / ない','この靴[くつ]は歩[ある]き==よさそう==。 / 時間[じかん]が==なさそう==。','Looks comfy to walk in / seems to have no time.'],
       jaCols:[1,2],
       badge:{text:'よさそう · なさそう',tone:'sand'},
      },
      {
       cells:['な-adjective','Bare stem + ==そう==','田中[たなか]さんは今日[きょう]とても==暇[ひま]そうです==。','Tanaka-san looks super free today.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Hard limit:** **Appearance 〜そうだ CANNOT attach directly to nouns** (`雨[あめ]そうだ` ×) or already-obvious colors/shapes (`赤[あか]いそうだ` ×)! To guess a noun from surrounding clues, use **〜ようだ / 〜みたいだ**.',
   qa:[
    {speaker:'A',ja:'外[そと]の空[そら]、ずいぶん暗[くら]くなってきましたね。',translation:'The sky outside has gotten really dark.'},
    {speaker:'B',ja:'本当[ほんとう]ですね。すぐ雨[あめ]が==降[ふ]りそうです==から、傘[かさ]を持[も]って行[い]きましょう。',translation:'It really has. It looks like it’s about to rain, so let’s take umbrellas.'},
   ],
  },
  examples:{
   heading:'Everyday essential for reacting to food, weather, people’s expressions, and things right in front of you.',
   lead:'Watch the one-character gap with G079: **降[ふ]りそう** (dark clouds overhead = looks about to rain) vs **降[ふ]るそう** (weather forecast = I heard it will rain)!',
   sentence:{
    label:'Sentence · Reacting to food by sight',
    ja:'わあ、そのケーキ、とても==おいしそうですね==！',
    translation:'Whoa, that cake looks so delicious!',
    note:'おいしい → drop い → おいしそう (said before taking a bite!).',
   },
   dialogue:{
    label:'Dialogue · Offering help when someone carries heavy items',
    turns:[
     {speaker:'A',ja:'その荷物[にもつ]、とても==重[おも]そうですね==。半分[はんぶん]持[も]ちましょうか。',translation:'That luggage looks really heavy. Shall I carry half?'},
     {speaker:'B',ja:'ありがとうございます！助[たす]かります。',translation:'Thank you so much! That’s a huge help.'},
    ],
    note:'重[おも]そうですね sounds thoughtful and empathetic when noticing someone’s effort.',
   },
   reading:{
    label:'Short reading · Picking a lunch spot while walking',
    ja:'駅[えき]の近[ちか]くを歩[ある]いていたら、新[あたら]しいパン屋[や]さんを見[み]つけました。窓[まど]から==おいしそうな==パンがたくさん見[み]えて、お店[みせ]の中[なか]も==にぎやかそうでした==。ちょっと並[なら]びそうですが、今日[きょう]のお昼[ひる]はそこに決[き]めました。',
    translation:'While walking near the station, I spotted a new bakery. Tons of delicious-looking bread was visible through the window, and it looked lively inside too. It looks like there might be a short line, but I decided on it for lunch today.',
    note:'おいしそうな (noun modifier), にぎやかそうでした (past appearance), 並[なら]びそう (V-stem + そう).',
   },
   comparison:{
    heading:'Comparison · 〜そうだ (Appearance) vs 〜そうだ (Hearsay)',
    columns:[
     {label:'〜そうだ (Appearance · G078)',tone:'mint'},
     {label:'〜そうだ (Hearsay · G079)',tone:'sky'},
    ],
    rows:[
     {aspect:'Source',cells:['**Your own eyes / gut impression**','**Heard / read** from another source']},
     {aspect:'Front form',cells:['**Bare stem** (`降[ふ]りそう`, `おいしそう`)','**Full plain form** (`降[ふ]るそう`, `おいしいそう`)']},
     {aspect:'Takes nouns?',cells:['**No!**','**Yes (+ だ)** (`雨[あめ]だそうだ`)']},
     {aspect:'Example',ja:true,cells:['雨[あめ]が==降[ふ]りそうです==。','天気予報[てんきよほう]によると==降[ふ]るそうです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Must-know irregulars: いい→よさそう, ない→なさそう!',
     wrong:'この本[ほん]はとてもいそうです。問題[もんだい]もなそうです。',
     right:'この本[ほん]はとても==よさそうです==。問題[もんだい]も==なさそうです==。',
     reason:'Never drop the extra **さ** on these two irregulars: **いい → よさそう** and **ない → なさそう** (never `いそう` / `なそう`).',
    },
    {
     kind:'boundary',
     badge:'Never use full dictionary / い form for visual impressions!',
     wrong:'あ、雲[くも]が黒[くろ]い！今[いま]にも雨[あめ]が降[ふ]るそうです。',
     right:'あ、雲[くも]が黒[くろ]い！今[いま]にも雨[あめ]が==降[ふ]りそうです==。',
     reason:'`降[ふ]るそうです` means “I heard it will rain” (hearsay)! Judging from dark clouds overhead requires the ます-stem: **降[ふ]りそうです**.',
    },
   ],
  },
  writing:{
   heading:'Describe a spontaneous impression of food, weather, or someone nearby using 〜そうです!',
   prompt:'Write 1–2 sentences using V-stem / い−い / な + そうです (or 〜そうなN).',
   starter:'（item / weather）は（V-stem / adj stem）==そうです==。',
   aids:[
    {ja:'おいしそうです',meaning:'looks delicious'},
    {ja:'降[ふ]りそうです',meaning:'looks about to rain'},
    {ja:'よさそうです',meaning:'looks good'},
    {ja:'なさそうです',meaning:'seems not to exist'},
    {ja:'大変[たいへん]そうです',meaning:'looks tough'},
   ],
   placeholder:'Write your immediate visual impression here…',
   rubric:[
    'Uses bare stems (dropping ます / い / な) and irregular よさそう / なさそう when applicable.',
    'Expresses a direct visual impression rather than secondhand news.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'ます-stem + ==そうだ== (降[ふ]りそうだ)',isJa:true},
    {key:'い / な-adj',value:'Drop い/な + ==そうだ== (おいしそう)',isJa:true},
    {key:'Irregulars!',value:'いい→==よさそう== · ない→==なさそう==',isJa:true},
    {key:'Modifiers',value:'〜==そうな== + N · 〜==そうに== + V',isJa:true},
   ],
   exceptionTitle:'Never attaches to nouns!',
   exceptionBody:'Never write `雨[あめ]そうだ`! And keep the contrast sharp: **おいしそう** (looks tasty) vs **おいしいそう** (heard it’s tasty).',
   reminder:{ja:'あ、カバンからボタンが==取[と]れそうです==よ。',translation:'Hey, a button looks about to fall off your bag.'},
   relatedTitle:'Inference & hearsay family',
   related:[
    {ja:'〜そうだ (hearsay)',meaning:'I heard… (full plain form)'},
    {ja:'〜ようだ',meaning:'seems (direct clues)'},
    {ja:'〜みたいだ',meaning:'looks/seems (spoken)'},
   ],
  },
  practiceLead:'Build appearance そうだ from bare stems (watch よさそう and なさそう!), avoid bare nouns, and keep it distinct from hearsay 〜そうだ.',
 },

 G079:{
  id:'G079',
  strandLabel:'Information & Sentence Structure · Hearsay / Passing on Info (そうだ)',
  meaning:{
   heading:'Pass along information or news heard or read from another source.',
   lead:'Just checked the forecast, read an article, or heard news from a friend and want to share it? Attach ==そうだ== (**そうです**) to the **FULL plain form**! Its classic partner is **〜によると** (“according to…”): `天気予報[てんきよほう]によると、午後[ごご]は雨[あめ]が==降[ふ]るそうです==`.',
   beforeAfter:{
    beforeLabel:'Own visual guess (stem + そうだ)',
    beforeText:'空[そら]が暗[くら]いです。雨[あめ]が降[ふ]りそうです。',
    beforeIsJapanese:true,
    beforeSub:'The sky is dark. It looks about to rain.',
    afterLabel:'Passing along a source’s report (full plain form + そうだ)',
    afterJa:'天気予報[てんきよほう]によると、午後[ごご]は雨[あめ]が==降[ふ]るそうです==。',
    afterSub:'According to the weather forecast, it’s supposed to rain this afternoon.',
   },
   breakdownTitle:'Sentence breakdown · source (によると) + full plain clause + そうです',
   tokens:[
    {ja:'天気予報[てんきよほう]によると',role:'Information source',literal:'according to the forecast'},
    {ja:'午後[ごご]は雨[あめ]が降[ふ]る',role:'Reported info (full plain!)',literal:'rain falls this afternoon'},
    {ja:'==そうです==',role:'Hearsay marker',literal:'I heard / they say',focus:true},
   ],
   contextSignals:['〜によると、〜そうです','〜の話[はなし]では〜そうです','N / な-adj + だそうだ (MUST keep だ!)','ニュースで聞[き]いたんですが〜そう'],
  },
  formation:{
   heading:'Attach そうだ to the complete plain form, keeping だ on nouns and な-adjectives.',
   lead:'Note the exact opposite rule from 〜かもしれない / 〜らしい: before ==hearsay そうだ==, **non-past affirmative nouns and な-adjectives MUST keep **==だ== (`休[やす]み==だそうです==`, `静[しず]か==だそうです==`, `雨[あめ]==だそうです==`)! Past and negative endings go directly inside the front clause (`行[い]ったそうです`, `安[やす]くなかったそうです`).',
   chainTitle:'Full plain clause (keep だ!) + そうだ / そうです',
   chainKind:'formula',
   steps:[
    {form:'Plain V / full い-adj',label:'降[ふ]る · 降[ふ]った · おいしい'},
    {form:'な-adj / N + ==だ== (REQUIRED!)',label:'静[しず]かだ · 休[やす]みだ · 雨[あめ]だ'},
    {form:'==＋ そうだ / そうです==',label:'降[ふ]るそうです · 休[やす]みだそうです',focus:true},
   ],
   tables:[
    {
     heading:'Complete hearsay 〜そうだ matrix across word classes',
     headers:['Word class','Plain form + そうです','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (V)','Plain V + ==そうです==','田中[たなか]さんは来月[らいげつ]結婚[けっこん]==するそうです==。','I heard Tanaka-san is getting married next month.'],
       jaCols:[1,2],
      },
      {
       cells:['い-adjective','〜い (FULL!) + ==そうです==','あそこのラーメンはとても==おいしいそうです==。','They say the ramen over there is delicious.'],
       jaCols:[1,2],
       badge:{text:'Keep い!',tone:'mint'},
      },
      {
       cells:['な-adjective','Stem + ==だそうです==','新[あたら]しい先生[せんせい]はとても==親切[しんせつ]だそうです==。','I heard the new teacher is really kind.'],
       jaCols:[1,2],
       badge:{text:'Keep だ!',tone:'sand'},
      },
      {
       cells:['Noun (N)','N + ==だそうです==','明日[あした]、その美術館[びじゅつかん]は==休[やす]みだそうです==。','Apparently the museum is closed tomorrow.'],
       jaCols:[1,2],
       badge:{text:'Keep だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Unique feature of hearsay 〜そうだ:** Its ending **cannot be conjugated into negative or past** (`そうじゃない` ×, `そうでした` ×)! Put past or negative tense inside the **front clause** instead (`来[こ]なかったそうです` = “I heard they didn’t come”).',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]の天気[てんき]、どうなりそうですか。',translation:'How is the weekend weather looking?'},
    {speaker:'B',ja:'ニュースによると、土曜日[どようび]はいい天気[てんき]==だそうです==よ。',translation:'According to the news, Saturday is supposed to be nice.'},
   ],
  },
  examples:{
   heading:'Crystal clear for sharing weather forecasts, news updates, restaurant reviews, and office info.',
   lead:'Compare with **〜らしい** (G082): **hearsay 〜そうだ** directly relays info from a clear source (`Aさんによると〜そうです`), while 〜らしい feels more like an objective inference from secondhand clues or rumors.',
   sentence:{
    label:'Sentence · Relaying a weather forecast',
    ja:'天気予報[てんきよほう]によると、午後[ごご]は雨[あめ]が==降[ふ]るそうです==。',
    translation:'According to the weather forecast, it will rain this afternoon.',
    note:'降[ふ]る (full dictionary form) + そうです = relayed from an external source.',
   },
   dialogue:{
    label:'Dialogue · Passing on a friend’s café recommendation',
    turns:[
     {speaker:'A',ja:'駅[えき]の前[まえ]にできたカフェ、もう行[い]きましたか。',translation:'Have you been to the new café by the station yet?'},
     {speaker:'B',ja:'まだなんですけど、友達[ともだち]の話[はなし]では、チーズケーキがすごく==おいしいそうです==よ。',translation:'Not yet, but according to my friend, their cheesecake is supposedly amazing.'},
    ],
    note:'おいしいそうです (い kept intact!) = “I heard it’s delicious” (haven’t seen or tasted it yet).',
   },
   reading:{
    label:'Short reading · News from an old college friend',
    ja:'昨日[きのう]、大学[だいがく]の友達[ともだち]からメールが来[き]ました。来月[らいげつ]から大阪[おおさか]の会社[かいしゃ]で==働[はたら]くそうです==。仕事[しごと]はとても==忙[いそが]しいそうです==が、職場[しょくば]の雰囲気[ふんいき]はいい==そうです==。近[ちか]くに引[ひ]っ越[こ]してくるので、会[あ]うのが楽[たの]しみです。',
    translation:'Yesterday I got an email from a college friend. They’re going to start working at a company in Osaka next month. Apparently the job is very busy, though the workplace atmosphere is great. They’re moving nearby, so I can’t wait to catch up.',
    note:'働[はたら]くそうです, 忙[いそが]しいそうです, and いいそうです all preserve full plain forms before そうです.',
   },
   comparison:{
    heading:'Comparison · 〜そうだ (Hearsay) vs 〜らしい (Secondhand) vs 〜ようだ (Own clues)',
    columns:[
     {label:'〜そうだ (Hearsay)',tone:'mint'},
     {label:'〜らしい (Objective / Info)',tone:'sky'},
     {label:'〜ようだ (Own senses)',tone:'sand'},
    ],
    rows:[
     {aspect:'Noun (+)',cells:['N + **だそうだ** (keep だ!)','N + **らしい** (drop だ)','N + **のようだ** (add の)']},
     {aspect:'Pairs with によると?',cells:['**Ideal!**','**Compatible**','**No!**']},
     {aspect:'Example',ja:true,cells:['明日[あした]は休[やす]み==だそうです==。','明日[あした]は休[やす]み==らしいです==。','外[そと]は雨[あめ]==のようです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep だ on nouns & な-adj before hearsay そうだ!',
     wrong:'友達[ともだち]によると、明日[あした]のパーティーは中止[ちゅうし]そうです。',
     right:'友達[ともだち]によると、明日[あした]のパーティーは==中止[ちゅうし]だそうです==。',
     reason:'Non-past affirmative nouns and な-adjectives require **だ** before hearsay そうだ (**中止[ちゅうし]だそうです**).',
    },
    {
     kind:'boundary',
     badge:'Do not drop い on い-adj when relaying hearsay!',
     wrong:'ガイドブックによると、あの温泉[おんせん]はとても広[ひろ]そうです。',
     right:'ガイドブックによると、あの温泉[おんせん]はとても==広[ひろ]いそうです==。',
     reason:'Because the info comes from a guidebook (`ガイドブックによると`), keep final い intact: **広[ひろ]いそうです** (“they say it’s spacious”).',
    },
   ],
  },
  writing:{
   heading:'Pass along a piece of news you recently heard or read (weather, a new shop, or a friend’s update) using 〜そうです!',
   prompt:'Write 1–2 sentences using 〜によると / 〜の話[はなし]では + full plain form + そうです.',
   starter:'（source）によると、（full plain clause）==そうです==。',
   aids:[
    {ja:'天気予報[てんきよほう]によると',meaning:'according to the forecast'},
    {ja:'ニュースによると',meaning:'according to the news'},
    {ja:'おいしいそうです',meaning:'I heard it’s delicious'},
    {ja:'休[やす]みだそうです',meaning:'I heard it’s closed / off'},
    {ja:'行[い]くそうです',meaning:'I heard they’re going'},
   ],
   placeholder:'Write your hearsay report with 〜そうです here…',
   rubric:[
    'Keeps full plain forms including い on い-adjectives and だ on non-past affirmative nouns/な-adjectives.',
    'Relays information learned from an external source (not your own visual guess).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Full plain form + ==そうです==',isJa:true},
    {key:'な-adj / N (+)',value:'Stem / N + ==だそうです== (KEEP だ!)',isJa:true},
    {key:'Past / (−)',value:'Put inside front clause (`降[ふ]ったそうです`)',isJa:true},
    {key:'Source cues',value:'〜によると / 〜の話[はなし]では',isJa:true},
   ],
   exceptionTitle:'Always keep だ and い!',
   exceptionBody:'Never drop **だ** (`雨[あめ]だそうです`) or **い** (`おいしいそうです`). Dropping them (`おいしそう`) flips the meaning to visual appearance!',
   reminder:{ja:'ニュースによると、明日[あした]は雪[ゆき]==だそうです==。',translation:'According to the news, it’s supposed to snow tomorrow.'},
   relatedTitle:'Hearsay & inference family',
   related:[
    {ja:'〜そうだ (appearance)',meaning:'looks like (bare stem)'},
    {ja:'〜らしい',meaning:'apparently / seems (info)'},
    {ja:'〜によると',meaning:'according to (source)'},
   ],
  },
  practiceLead:'Keep full plain forms (including い and だ on nouns/な-adjectives) before hearsay そうだ, and separate it cleanly from appearance 〜そうだ.',
 },

 G080:{
  id:'G080',
  strandLabel:'Information & Sentence Structure · Inference from Direct Clues (ようだ)',
  meaning:{
   heading:'Draw a measured inference from direct clues or make a vivid simile.',
   lead:'You see the shop lights off and shutters pulled down, hear rain pattering on the roof, or feel a fever coming on—and conclude: **“It seems they’re closed today”** (`今日[きょう]は休[やす]み==のようです==`)! That is ==〜ようだ== (**〜ようです**)—calmer and more formal than spoken 〜みたいだ (G081).',
   beforeAfter:{
    beforeLabel:'Direct statement of fact',
    beforeText:'外[そと]は雨[あめ]が降[ふ]っています。',
    beforeIsJapanese:true,
    beforeSub:'It is raining outside.',
    afterLabel:'Deduction from your own sensory clues (ようだ)',
    afterJa:'みんな傘[かさ]をさしています。外[そと]は雨[あめ]が==降[ふ]っているようです==。',
    afterSub:'Everyone has their umbrellas up. It appears to be raining outside.',
   },
   breakdownTitle:'Sentence breakdown · direct clue → clause + の/な + ようです',
   tokens:[
    {ja:'みんな傘[かさ]をさしています。',role:'Direct visual clue',literal:'everyone holds umbrellas.'},
    {ja:'外[そと]は雨[あめ]が降[ふ]っている',role:'Inferred fact (plain form)',literal:'raining outside'},
    {ja:'==ようです==',role:'Polite sensory deduction',literal:'it seems / appears…',focus:true},
   ],
   contextSignals:['〜のようです (nouns!)','〜なようです (な-adjectives!)','どうやら〜ようだ (it appears…)','まるでNのようだ (just like N)'],
  },
  formation:{
   heading:'Attach ようだ to plain forms, な-adjectives with な, or nouns with の.',
   lead:'Because **よう** behaves grammatically like a **noun**, connections follow noun modification: **plain V / い-adj + **==ようだ==, **な-adj + **==なようだ== (`静[しず]か==なようです==`), and **noun + **==のようだ== (`休[やす]み==のようです==`, `雨[あめ]==のようです==`)! Never write `だようだ` or polite `ますようです`!',
   chainTitle:'(Plain V・い / な＋な / N＋の) + ようだ / ようです',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'降[ふ]っている · 故障[こしょう]した · 寒[さむ]い'},
    {form:'な-adj＋==な== / N＋==の==',label:'静[しず]かな · 休[やす]みの · 風邪[かぜ]の'},
    {form:'==＋ ようだ / ようです==',label:'休[やす]みのようです · 静[しず]かなようです',focus:true},
   ],
   tables:[
    {
     heading:'Two key roles of 〜ようだ (Sensory Deduction & Simile)',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {
       cells:['Deduction from clues (V)','電気[でんき]が消[き]えています。もう==帰[かえ]ったようです==。','The lights are off. It looks like they’ve already gone home.'],
       jaCols:[1],
       badge:{text:'Direct clues',tone:'mint'},
      },
      {
       cells:['Noun deduction (N＋の)','シャッターが閉[し]まっているので、今日[きょう]は==休[やす]みのようです==。','The shutters are down, so it seems they’re closed today.'],
       jaCols:[1],
       badge:{text:'Needs の!',tone:'sand'},
      },
      {
       cells:['Simile (“just like”)','今日[きょう]は暖[あたた]かくて、まるで==春[はる]のようです==。','It’s so warm today, it feels just like spring.'],
       jaCols:[1],
       badge:{text:'まるで〜のようだ',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Evidence boundary:** **〜ようだ** relies on **clues you directly witness or feel yourself**—so **NEVER pair it with hearsay source cues like `天気予報[てんきよほう]によると`**! For secondhand reports, use **〜そうだ (hearsay)** or **〜らしい**.',
   qa:[
    {speaker:'A',ja:'さっきからコピー機[き]が動[うご]かないんですが……。',translation:'The copier hasn’t been working for the past few minutes…'},
    {speaker:'B',ja:'本当[ほんとう]ですね。中[なか]で紙[かみ]が==詰[つ]まっているようです==ね。ちょっと見[み]てみましょう。',translation:'You’re right. Paper seems to be jammed inside. Let’s take a look.'},
   ],
  },
  examples:{
   heading:'Polished and measured for workplace reports, describing symptoms, and descriptive writing.',
   lead:'Also notice its figurative power: paired with **まるで** (“truly like”), **Nのようだ** builds graceful similes (`まるで夢[ゆめ]のようです`).',
   sentence:{
    label:'Sentence · Deducing from a dark shopfront',
    ja:'看板[かんばん]の電気[でんき]が消[き]えているので、今日[きょう]は==休[やす]みのようです==。',
    translation:'Since the sign lights are off, it appears the shop is closed today.',
    note:'休[やす]み (noun) + の + ようです; clue observed directly by the speaker.',
   },
   dialogue:{
    label:'Dialogue · Describing your own symptoms to a doctor',
    turns:[
     {speaker:'A',ja:'どうされましたか。',translation:'What brings you in today?'},
     {speaker:'B',ja:'昨日[きのう]の夜[よる]から少[すこ]し熱[ねつ]があって、風邪[かぜ]を==ひいたようです==。',translation:'I’ve had a slight fever since last night—it seems I caught a cold.'},
    ],
    note:'Ideal for sensing your own bodily condition (〜らしい sounds weirdly detached for your own symptoms!).',
   },
   reading:{
    label:'Short reading · Walking through a cherry blossom park',
    ja:'今日[きょう]は四月[しがつ]に入[はい]って初[はじ]めての晴[は]れの日[ひ]でした。公園[こうえん]の桜[さくら]は満開[まんかい]で、風[かぜ]が吹[ふ]くと花[はな]びらがまるで==雪[ゆき]のように==舞[ま]っていました。みんなとても==楽[たの]しんでいるようでした==。',
    translation:'Today was the first sunny day of April. The park’s cherry blossoms were in full bloom, and when the wind blew, petals swirled just like snow. Everyone seemed to be having a wonderful time.',
    note:'雪[ゆき]のように (simile modifying a verb) and 楽[たの]しんでいるようでした (sensory observation).',
   },
   comparison:{
    heading:'Comparison · 〜ようだ vs 〜みたいだ vs 〜らしい',
    columns:[
     {label:'〜ようだ (Formal / Direct)',tone:'mint'},
     {label:'〜みたいだ (Spoken / Direct)',tone:'sky'},
     {label:'〜らしい (External info)',tone:'sand'},
    ],
    rows:[
     {aspect:'Noun (+)',cells:['N + **のようだ**','N + **みたいだ** (no の!)','N + **らしい** (no だ!)']},
     {aspect:'な-adjective (+)',cells:['Stem + **なようだ**','Stem + **みたいだ** (no な!)','Stem + **らしい** (no だ!)']},
     {aspect:'Register',cells:['Polite · Reports · Writing','Everyday spoken · Casual','Objective · Neutral']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns need の, な-adj need な before ようだ!',
     wrong:'誰[だれ]もいませんね。今日[きょう]は休[やす]みだようです。',
     right:'誰[だれ]もいませんね。今日[きょう]は==休[やす]みのようです==。',
     reason:'Never use だ before ようだ: nouns take **の** (`休[やす]みのようです`) and な-adjectives take **な** (`静[しず]かなようです`).',
    },
    {
     kind:'boundary',
     badge:'Never put polite ます before ようです!',
     wrong:'あのお店[みせ]はもう閉[し]まっていますようです。',
     right:'あのお店[みせ]はもう==閉[し]まっているようです==。',
     reason:'Keep the clause before ようです in **plain form** (`閉[し]まっている`); politeness belongs solely on final `ようです`.',
    },
   ],
  },
  writing:{
   heading:'Write a deduction based on clues you noticed—or a vivid simile—using 〜ようです!',
   prompt:'Write 1–2 sentences using plain V / Nの / な-adjな + ようです (or まるでNのようです).',
   starter:'（observed clue）ので、（deduction Nの / plain V）==ようです==。',
   aids:[
    {ja:'休[やす]みのようです',meaning:'seems to be closed / off'},
    {ja:'雨[あめ]が降[ふ]っているようです',meaning:'seems to be raining'},
    {ja:'風邪[かぜ]をひいたようです',meaning:'seems I caught a cold'},
    {ja:'まるで夢[ゆめ]のようです',meaning:'just like a dream'},
    {ja:'静[しず]かなようです',meaning:'seems quiet'},
   ],
   placeholder:'Write your 〜ようです inference or simile here…',
   rubric:[
    'Uses の after nouns, な after な-adjectives, and plain form (never ます) for verbs.',
    'Grounds the inference in direct clues or forms a clear simile.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==ようだ / ようです==',isJa:true},
    {key:'な-adj',value:'Stem + ==なようだ== (静[しず]かなよう)',isJa:true},
    {key:'Noun',value:'N + ==のようだ== (休[やす]みのよう)',isJa:true},
    {key:'Simile',value:'まるで N==のようだ / のように==',isJa:true},
   ],
   exceptionTitle:'Nouns = の, な-adj = な!',
   exceptionBody:'Never write `だようだ` or `ますようです`. Put politeness only at the end (`ようです`), and don’t pair it with `〜によると`.',
   reminder:{ja:'外[そと]は少[すこ]し==寒[さむ]いようです==。',translation:'It seems a bit chilly outside.'},
   relatedTitle:'Inference & simile family',
   related:[
    {ja:'〜みたいだ',meaning:'looks like (spoken twin)'},
    {ja:'〜らしい',meaning:'apparently (external info)'},
    {ja:'〜そうだ (appearance)',meaning:'looks like (immediate)'},
   ],
  },
  practiceLead:'Use の for nouns, な for な-adjectives, and plain form for verbs before ようです, grounded in clues you observe directly.',
 },

 G081:{
  id:'G081',
  strandLabel:'Information & Sentence Structure · Conversational Inference (みたいだ)',
  meaning:{
   heading:'Express an everyday inference from surrounding clues or a casual simile.',
   lead:'Meet the relaxed, everyday spoken twin of 〜ようだ (G080): ==〜みたいだ== (**〜みたいです**)! Best news of all: its connections are **super streamlined** because **nouns and な-adjectives attach completely bare**—no だ, no の, and no な (`雨[あめ]==みたい==`, `静[しず]か==みたい==`)!',
   beforeAfter:{
    beforeLabel:'Written / slightly formal (〜ようです)',
    beforeText:'外[そと]は雨[あめ]のようです。',
    beforeIsJapanese:true,
    beforeSub:'It appears to be raining outside.',
    afterLabel:'Natural everyday speech (〜みたいです)',
    afterJa:'外[そと]は==雨[あめ]みたいです==よ。',
    afterSub:'Looks like it’s raining outside.',
   },
   breakdownTitle:'Sentence breakdown · (plain V・い / bare N・な!) + みたいだ',
   tokens:[
    {ja:'外[そと]は',role:'Topic',literal:'outside'},
    {ja:'雨[あめ]',role:'Bare noun (NO の / だ!)',literal:'rain'},
    {ja:'==みたいです==よ',role:'Conversational inference',literal:'looks like…',focus:true},
   ],
   contextSignals:['Nみたいだ (no の/だ!)','な-adjみたいだ (no な/だ!)','plain V＋みたいだ','〜みたいなN (like N)'],
  },
  formation:{
   heading:'Attach みたいだ to plain verbs, い-adjectives, or bare nouns and な-adjectives.',
   lead:'Lock in the #1 contrast with ようだ: ==雨[あめ]みたいだ== (never `雨[あめ]のみたいだ` × or `雨[あめ]だみたいだ` ×) and ==静[しず]かみたいだ== (never `静[しず]かなみたいだ` ×)! For **past or negative**, keep `だった` / `じゃない` in front (`休[やす]みだった==みたい==`, `暇[ひま]じゃない==みたい==`).',
   chainTitle:'(Plain V・い / Bare N・な!) + みたいだ / みたいです',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'壊[こわ]れた · 降[ふ]っている · 高[たか]い'},
    {form:'Noun / な-adj (BARE!)',label:'雨[あめ] · 休[やす]み · 静[しず]か · 便利[べんり]'},
    {form:'==＋ みたいだ / みたいです==',label:'雨[あめ]みたいです · 壊[こわ]れたみたい',focus:true},
   ],
   tables:[
    {
     heading:'Streamlined connection table for 〜みたいだ',
     headers:['Word class','Non-past (+)','Past / Negative','Example'],
     rows:[
      {
       cells:['Verb (V)','Plain V + ==みたい==','V-た / V-ない + ==みたい==','電車[でんしゃ]が==遅[おく]れているみたい==ですよ。'],
       jaCols:[1,2,3],
      },
      {
       cells:['い-adjective','〜い + ==みたい==','〜かった / 〜くない + ==みたい==','今日[きょう]は昨日[きのう]より==寒[さむ]いみたい==だね。'],
       jaCols:[1,2,3],
      },
      {
       cells:['な-adjective','BARE stem + ==みたい==','〜だった / 〜じゃない + ==みたい==','田中[たなか]さんは今[いま]==暇[ひま]みたい==だよ。'],
       jaCols:[1,2,3],
       badge:{text:'No な / だ!',tone:'sand'},
      },
      {
       cells:['Noun (N)','BARE N + ==みたい==','〜だった / 〜じゃない + ==みたい==','あの店[みせ]、今日[きょう]は==休[やす]みみたい==です。'],
       jaCols:[1,2,3],
       badge:{text:'No の / だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key register boundary:** **〜みたいだ** is ideal for daily chat, texting, and friendly workplace talk, yet **avoid using it in formal reports, written notices, or essays**—switch to **〜ようだ / 〜ようです** whenever formality matters.',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さん、まだ来[き]てないの？',translation:'Huh, Yamada-san still isn’t here?'},
    {speaker:'B',ja:'うん、さっき連絡[れんらく]があって、道[みち]が==混[こ]んでいるみたい==だよ。',translation:'Yeah, they texted just now—looks like traffic is backed up.'},
   ],
  },
  examples:{
   heading:'The most frequent inference and simile pattern you will hear in everyday Japanese conversation.',
   lead:'Just like ようだ, **みたいだ** conjugates like a な-adjective to modify nouns and verbs: **〜みたいなN** (“an N like…”) and **〜みたいにV** (“do V like…”).',
   sentence:{
    label:'Sentence · Casual guess looking at the sky',
    ja:'外[そと]が暗[くら]くなってきたね。そろそろ==雨[あめ]みたい==だよ。',
    translation:'It’s getting dark outside. Looks like rain soon.',
    note:'雨[あめ] (bare noun without の/だ) + みたいだよ.',
   },
   dialogue:{
    label:'Dialogue · Complimenting a friend’s photo (simile)',
    turns:[
     {speaker:'A',ja:'ねえ、昨日[きのう]海[うみ]で撮[と]った写真[しゃしん]を見[み]て！',translation:'Hey, check out this beach photo I took yesterday!'},
     {speaker:'B',ja:'うわあ、きれい！まるで==絵[え]みたい==だね！プロ==みたい==に撮[と]れてるよ！',translation:'Whoa, gorgeous! It’s just like a painting! You shot it like a pro!'},
    ],
    note:'絵[え]みたい (noun simile) and プロみたいに (modifying verb 撮[と]れてる).',
   },
   reading:{
    label:'Short reading · A friendly visitor in the yard',
    ja:'今朝[けさ]、庭[にわ]に白[しろ]い猫[ねこ]が座[すわ]っていました。とても人[ひと]に慣[な]れている==みたいで==、私[わたし]が近[ちか]づいても逃[に]げませんでした。首輪[くびわ]をしているので、近所[きんじょ]のペット==みたいです==。まるでお人形[にんぎょう]==みたいに==かわいかったです。',
    translation:'This morning a white cat was sitting in our yard. It seemed super used to people and didn’t run away even when I stepped closer. Since it had a collar, it looks like a neighbor’s pet. It was adorable, just like a little doll.',
    note:'慣[な]れているみたいで (verb inference), ペットみたいです (bare noun inference), お人形[にんぎょう]みたいに (simile).',
   },
   comparison:{
    heading:'Comparison · 〜みたいだ vs 〜ようだ (spot the link difference!)',
    columns:[
     {label:'〜みたいだ (Spoken)',tone:'mint'},
     {label:'〜ようだ (Formal / Written)',tone:'sky'},
    ],
    rows:[
     {aspect:'Noun (+)',cells:['`雨[あめ]==みたいだ==` (bare!)','`雨[あめ]==のようだ==` (needs の!)']},
     {aspect:'な-adjective (+)',cells:['`元気[げんき]==みたいだ==` (bare!)','`元気[げんき]==なようだ==` (needs な!)']},
     {aspect:'Modifiers',cells:['`春[はる]==みたいな==日[ひ]` · `プロ==みたいに==`','`春[はる]==のような==日[ひ]` · `プロ==のように==`']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never insert の, な, or だ before みたいだ!',
     wrong:'あのお店[みせ]、今日[きょう]は休[やす]みのみたいです。とても静[しず]かなみたいです。',
     right:'あのお店[みせ]、今日[きょう]は==休[やす]みみたいです==。とても==静[しず]かみたいです==。',
     reason:'Non-past affirmative nouns and な-adjectives attach directly to **みたいだ** with no の, な, or だ.',
    },
    {
     kind:'boundary',
     badge:'Keep だった for past-tense guesses!',
     wrong:'昨日[きのう]は雨[あめ]みたいでした（when meaning “looks like it rained yesterday”）。',
     right:'昨日[きのう]は==雨[あめ]だったみたいです==。',
     reason:'To guess about a past fact, keep past **だった** inside the front clause (`雨[あめ]だったみたいです`).',
    },
   ],
  },
  writing:{
   heading:'Write a casual everyday guess or lively simile using 〜みたいです / 〜みたいな!',
   prompt:'Write 1–2 sentences using bare Nみたいだ / plain Vみたいだ / NみたいなN.',
   starter:'（clue / topic）は（bare N / plain V）==みたいです==。',
   aids:[
    {ja:'雨[あめ]みたいです',meaning:'looks like rain'},
    {ja:'休[やす]みみたいです',meaning:'looks like it’s closed'},
    {ja:'忙[いそが]しいみたいです',meaning:'seems busy'},
    {ja:'まるで絵[え]みたいです',meaning:'just like a painting'},
    {ja:'〜みたいなN',meaning:'an N like…'},
   ],
   placeholder:'Write your conversational 〜みたいだ sentence here…',
   rubric:[
    'Attaches non-past affirmative nouns and な-adjectives completely bare (no の, な, or だ).',
    'Fits a natural conversational register.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==みたいだ / みたいです==',isJa:true},
    {key:'な-adj / N (+)',value:'BARE (no だ/の/な) + ==みたいだ==',isJa:true},
    {key:'Past guess',value:'N / な + ==だったみたい==',isJa:true},
    {key:'Modifiers',value:'〜==みたいな==N · 〜==みたいに==V',isJa:true},
   ],
   exceptionTitle:'No の, no な, no だ!',
   exceptionBody:'Always write **休[やす]みみたい** and **静[しず]かみたい** (never `休[やす]みのみたい`!). For formal writing, switch to **〜ようだ**.',
   reminder:{ja:'外[そと]はもう==暗[くら]いみたい==だよ。',translation:'Looks like it’s already dark outside.'},
   relatedTitle:'Inference & simile family',
   related:[
    {ja:'〜ようだ',meaning:'seems (more formal)'},
    {ja:'〜らしい',meaning:'apparently / seems (info)'},
    {ja:'〜そうだ (appearance)',meaning:'looks like (immediate)'},
   ],
  },
  practiceLead:'Attach non-past affirmative nouns and な-adjectives completely bare (no だ/の/な) before みたいだ, and reserve 〜ようだ for formal writing.',
 },

 G082:{
  id:'G082',
  strandLabel:'Information & Sentence Structure · Secondhand Inference & Typical Traits (らしい)',
  meaning:{
   heading:'Convey an objective inference from external info or a quintessential trait.',
   lead:'==〜らしい== wears **TWO important hats** at JLPT N4! **First (Objective inference):** drawing a neutral, slightly detached conclusion from news, rumors, or outside info (`明日[あした]は休[やす]み==らしい==` = “Apparently tomorrow’s closed”). **Second (`N＋らしい`):** describing something that perfectly embodies N’s true character (`春[はる]==らしい==天気[てんき]` = “Classic spring weather”)!',
   beforeAfter:{
    beforeLabel:'Direct relay from a named source (hearsay そうだ)',
    beforeText:'ニュースによると、明日[あした]は雨[あめ]だそうです。',
    beforeIsJapanese:true,
    beforeSub:'According to the news, it will rain tomorrow.',
    afterLabel:'Objective inference from outside info (らしい)',
    afterJa:'明日[あした]は午後[ごご]から雨[あめ]==らしいです==よ。',
    afterSub:'Apparently it’s going to rain from tomorrow afternoon.',
   },
   breakdownTitle:'Sentence breakdown · (plain V・い / bare N・な without だ) + らしい',
   tokens:[
    {ja:'明日[あした]は午後[ごご]から',role:'Time',literal:'from tomorrow afternoon'},
    {ja:'雨[あめ]',role:'Noun (NO だ!)',literal:'rain'},
    {ja:'==らしいです==よ',role:'Objective external inference',literal:'apparently / seems',focus:true},
   ],
   contextSignals:['〜らしいです (apparently)','N＋らしい (so typical of N!)','春[はる]らしい / 男[おとこ]らしい / 彼[かれ]らしい','N / な-adj without だ!'],
  },
  formation:{
   heading:'Attach らしい to plain verbs, い-adjectives, or bare nouns and な-adjectives.',
   lead:'Just like みたいだ, **drop だ** on non-past affirmative nouns and な-adjectives before ==らしい== (`休[やす]み==らしい==`, `本当[ほんとう]==らしい==`, never `休[やす]みだらしい` ×)! Past and negative stay intact in front (`休[やす]みだった==らしい==`, `来[こ]なかった==らしい==`). Ending in **い**, らしい conjugates like an **い-adjective** (`春[はる]==らしくない==` = “unseasonable for spring”).',
   chainTitle:'(Plain V・い / Bare N・な without だ!) + らしい',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'行[い]く · 終[お]わった · おいしい'},
    {form:'Noun / な-adj (no だ!)',label:'休[やす]み · 本当[ほんとう] · 春[はる] · 彼[かれ]'},
    {form:'==＋ らしい / らしいです==',label:'休[やす]みらしい · 春[はる]らしい天気[てんき]',focus:true},
   ],
   tables:[
    {
     heading:'Both core uses of 〜らしい at JLPT N4',
     headers:['Use','Example sentence','Meaning'],
     rows:[
      {
       cells:['1. External-info inference','駅[えき]の前[まえ]に新[あたら]しい店[みせ]が==できたらしい==ですよ。','Apparently a new shop opened in front of the station.'],
       jaCols:[1],
       badge:{text:'Info / Rumor',tone:'mint'},
      },
      {
       cells:['1. Noun inference (no だ)','あのお店[みせ]、今日[きょう]は==休[やす]みらしい==です。','Apparently that shop is closed today.'],
       jaCols:[1],
       badge:{text:'No だ!',tone:'sand'},
      },
      {
       cells:['2. Quintessential trait (“like N”)','暖[あたた]かくて、やっと==春[はる]らしい==天気[てんき]になりましたね。','It’s warm—finally true spring-like weather!'],
       jaCols:[1],
       badge:{text:'Typical of N!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Two key limits:** **(1)** Do NOT use **〜らしい** to judge food or items **sitting right in front of your eyes** (`このケーキおいしらしい` × → use **おいしそう** or **おいしいみたい**)! **(2)** Never use 〜らしい for your own feelings or symptoms (`私[わたし]は風邪[かぜ]をひいたらしい` sounds strangely detached → use **ようだ / みたいだ**).',
   qa:[
    {speaker:'A',ja:'山田[やまだ]さん、来月[らいげつ]大阪[おおさか]へ転勤[てんきん]するって本当[ほんとう]ですか。',translation:'Is it true Yamada-san is transferring to Osaka next month?'},
    {speaker:'B',ja:'ええ、どうも==本当[ほんとう]らしい==ですよ。さっき総務[そうむ]の人[ひと]から聞[き]きました。',translation:'Yes, it really seems to be true. I just heard from someone in admin.'},
   ],
  },
  examples:{
   heading:'Master both sides: objective secondhand inferences and praising quintessential traits.',
   lead:'Read context carefully: in `彼[かれ]らしい優[やさ]しい言葉[ことば]` (“warm words so typical of him”), **N＋らしい** expresses **fitting character**, not rumor!',
   sentence:{
    label:'Sentence · Objective secondhand info',
    ja:'あの人気[にんき]のパン屋[や]さんは、水曜日[すいようび]が==休[やす]みらしい==です。',
    translation:'Apparently that popular bakery is closed on Wednesdays.',
    note:'休[やす]み (noun without だ) + らしいです.',
   },
   dialogue:{
    label:'Dialogue · Praising a friend’s trademark kindness (N＋らしい)',
    turns:[
     {speaker:'A',ja:'ケンさん、また困[こま]っている後輩[こうはい]を手伝[てつだ]っていたよ。',translation:'Ken was helping out a struggling junior again.'},
     {speaker:'B',ja:'あはは、いかにも==ケンさんらしい==ね！本当[ほんとう]に優[やさ]しい人[ひと]だよね。',translation:'Haha, that is SO Ken! He’s genuinely kind.'},
    ],
    note:'ケンさんらしい = “quintessentially Ken” (not secondhand rumor!).',
   },
   reading:{
    label:'Short reading · Word about the town’s summer festival',
    ja:'今年[ことし]の夏祭[なつまつ]りは、三年[さんねん]ぶりに大[おお]きく==開[ひら]かれるらしい==です。夜[よる]には花火[はなび]も==上[あ]がるらしい==ので、今[いま]から楽[たの]しみです。浴衣[ゆかた]を着[き]て出[で]かければ、==夏[なつ]らしい==いい思[おも]い出[で]ができそうです。',
    translation:'Apparently this year’s summer festival is being held on a grand scale for the first time in three years. Word is there’ll be fireworks at night too, so I’m already excited. Heading out in a yukata looks like it’ll make a quintessential summer memory.',
    note:'Combines both meanings seamlessly: 開[ひら]かれるらしい / 上[あ]がるらしい (outside info) + 夏[なつ]らしい (classic summer)!',
   },
   comparison:{
    heading:'Comparison · 〜らしい (External info) vs 〜ようだ (Direct clues) vs N＋らしい (Typical of N)',
    columns:[
     {label:'〜らしい (External info)',tone:'mint'},
     {label:'〜ようだ (Own clues)',tone:'sky'},
     {label:'N＋らしい (Typical of N)',tone:'sand'},
    ],
    rows:[
     {aspect:'Core meaning',cells:['“Apparently…” (objective distance)','“It seems…” (own sensory clues)','“So typical of N!” (fitting traits)']},
     {aspect:'Example',ja:true,cells:['彼[かれ]は来月[らいげつ]==引[ひ]っ越[こ]すらしい==。','彼[かれ]はもう==帰[かえ]ったようだ==。','今日[きょう]は==秋[あき]らしい==涼[すず]しい風[かぜ]だ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop だ before らしい on nouns & な-adjectives!',
     wrong:'あそこのレストランはいつも満席[まんせき]だらしいです。',
     right:'あそこのレストランはいつも==満席[まんせき]らしいです==。',
     reason:'Non-past affirmative nouns and な-adjectives connect straight to **らしい** without だ (`満席[まんせき]らしいです`, `本当[ほんとう]らしいです`).',
    },
    {
     kind:'boundary',
     badge:'Don’t use 〜らしい for items right in front of your eyes',
     wrong:'わあ、このケーキ、甘[あま]いらしいね！（looking straight at the cake）',
     right:'わあ、このケーキ、==甘[あま]そうだね==！',
     reason:'For a spontaneous visual impression of something right in front of you, use **appearance 〜そうだ** (`甘[あま]そう`), not 〜らしい.',
    },
   ],
  },
  writing:{
   heading:'Write a secondhand update (〜らしいです) OR a “so typical of …” compliment (Nらしい)!',
   prompt:'Write 1–2 sentences using V/い/N + らしいです (or 春[はる]らしい / 彼[かれ]らしい).',
   starter:'（external info / season）==らしい==です。',
   aids:[
    {ja:'休[やす]みらしいです',meaning:'apparently closed / off'},
    {ja:'本当[ほんとう]らしいです',meaning:'apparently true'},
    {ja:'雨[あめ]が降[ふ]るらしいです',meaning:'apparently it’ll rain'},
    {ja:'春[はる]らしい天気[てんき]',meaning:'true spring weather'},
    {ja:'〜さんらしい',meaning:'so typical of …'},
   ],
   placeholder:'Write your 〜らしい sentence here…',
   rubric:[
    'Drops だ before らしい for non-past affirmative nouns and な-adjectives.',
    'Uses it cleanly for secondhand inference or quintessential traits (not immediate sight guesses).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==らしい==',isJa:true},
    {key:'な-adj / N (+)',value:'BARE (no だ!) + ==らしい==',isJa:true},
    {key:'Use 1',value:'Objective inference from outside info / rumors'},
    {key:'Use 2',value:'N + ==らしい== = “quintessentially N” (春[はる]らしい)',isJa:true},
   ],
   exceptionTitle:'No だ & know both meanings!',
   exceptionBody:'Never write `休[やす]みだらしい` → **休[やす]みらしい**. Check context: `彼[かれ]らしい` means “so like him,” not a rumor!',
   reminder:{ja:'暖[あたた]かくて、==春[はる]らしい==一日[いちにち]ですね。',translation:'So warm—a truly spring-like day, isn’t it?'},
   relatedTitle:'Hearsay & inference family',
   related:[
    {ja:'〜そうだ (hearsay)',meaning:'I heard (clear source)'},
    {ja:'〜ようだ / みたいだ',meaning:'seems (own clues)'},
    {ja:'〜かもしれない',meaning:'might / maybe'},
   ],
  },
  practiceLead:'Drop だ on nouns/な-adjectives before らしい, and separate its two roles: objective secondhand inference vs quintessential traits of N.',
 },

 G083:{
  id:'G083',
  strandLabel:'Information & Sentence Structure · Uncertain Possibility (かもしれない)',
  meaning:{
   heading:'Express an open, uncertain possibility.',
   lead:'Clouds are gathering, though it might stay dry—or your friend is late, maybe stuck in traffic? Use ==〜かもしれない== (**〜かもしれません**)! It leaves **both outcomes open** (“maybe yes, maybe no”), and in casual speech it smoothly shortens to ==〜かも== (`今日[きょう]は雨[あめ]==かも==`)!',
   beforeAfter:{
    beforeLabel:'Certain statement',
    beforeText:'午後[ごご]から雨[あめ]が降[ふ]ります。',
    beforeIsJapanese:true,
    beforeSub:'It will rain this afternoon.',
    afterLabel:'Open, uncertain possibility (かもしれない)',
    afterJa:'午後[ごご]から雨[あめ]が==降[ふ]るかもしれません==。',
    afterSub:'It might rain starting this afternoon.',
   },
   breakdownTitle:'Sentence breakdown · plain clause (no だ) + かもしれません',
   tokens:[
    {ja:'午後[ごご]から雨[あめ]が降[ふ]る',role:'Possible event (plain form)',literal:'rain falls this afternoon'},
    {ja:'==かもしれません==',role:'“Might / maybe”',literal:'cannot say it won’t',focus:true},
   ],
   contextSignals:['もしかしたら〜かもしれない','〜かもしれません','〜かも (casual spoken)','N / な-adj without だ!'],
  },
  formation:{
   heading:'Attach かもしれない to plain forms, dropping だ on nouns and な-adjectives.',
   lead:'Clean rules: **drop だ** on non-past affirmative nouns and な-adjectives (`雨[あめ]==かもしれない==`, `暇[ひま]==かもしれない==`, never `雨[あめ]だかもしれない` ×). Keep **だった / じゃない** for past and negative (`雨[あめ]だった==かもしれない==`). Politeness sits only at the end on ==かもしれません==—never `遅[おく]れますかもしれません`!',
   chainTitle:'(Plain V・い / Bare N・な!) + かもしれない / かもしれません',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'遅[おく]れる · 降[ふ]った · 寒[さむ]い'},
    {form:'Noun / な-adj (no だ!)',label:'雨[あめ] · 休[やす]み · 暇[ひま] · 大変[たいへん]'},
    {form:'==＋ かもしれない / かもしれません==',label:'雨[あめ]かもしれません · 降[ふ]ったかも',focus:true},
   ],
   tables:[
    {
     heading:'Connection matrix for 〜かもしれない (present, negative, past)',
     headers:['Type','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (future / present)','電車[でんしゃ]が==遅[おく]れるかもしれません==。','The train might be delayed.'],
       jaCols:[1],
      },
      {
       cells:['Past possibility (V-た!)','昨日[きのう]の夜[よる]、雪[ゆき]が==降[ふ]ったかもしれません==。','It might have snowed last night.'],
       jaCols:[1],
       badge:{text:'Past in front!',tone:'mint'},
      },
      {
       cells:['Noun / な-adj (+)','明日[あした]は==雨[あめ]かもしれません==。','It might rain tomorrow.'],
       jaCols:[1],
       badge:{text:'No だ!',tone:'sand'},
      },
      {
       cells:['Casual shortcut (かも)','あ、傘[かさ]を電車[でんしゃ]に==忘[わす]れたかも==！','Oh no, I might’ve left my umbrella on the train!'],
       jaCols:[1],
       badge:{text:'Casual spoken',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Classic past-tense trap:** To guess something that **might ALREADY have happened**, put past tense on the **front clause** (`忘[わす]れた==かもしれません==`, `休[やす]みだった==かもしれません==`)—**NEVER** conjugate the ending into `かもしれませんでした`!',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さんはもう帰[かえ]りましたか。',translation:'Wait, has Yamada-san already gone home?'},
    {speaker:'B',ja:'かばんがないので、もう==帰[かえ]ったかもしれません==ね。',translation:'Their bag isn’t here, so they might have left already.'},
   ],
  },
  examples:{
   heading:'An indispensable soft, humble pattern for precautions, open guesses, and gentle opinions.',
   lead:'Drop **もしかしたら** (“perhaps / by any chance”) at the front of the sentence to make your guess sound extra natural!',
   sentence:{
    label:'Sentence · Packing just in case',
    ja:'夕方[ゆうがた]から==雨[あめ]かもしれません==から、傘[かさ]を持[も]って行[い]きます。',
    translation:'It might rain from the evening, so I’ll bring an umbrella.',
    note:'雨[あめ] (noun without だ) + かもしれません.',
   },
   dialogue:{
    label:'Dialogue · Looking for a missing folder at work',
    turns:[
     {speaker:'A',ja:'会議室[かいぎしつ]にファイルがなかったんだけど、見[み]なかった？',translation:'The file wasn’t in the meeting room—have you seen it?'},
     {speaker:'B',ja:'うーん、もしかしたら受付[うけつけ]の机[つくえ]の上[うえ]に==あるかも==。見[み]てくるね！',translation:'Hmm, maybe it’s on the reception desk. I’ll go check!'},
    ],
    note:'もしかしたら〜かも is a golden pairing in everyday spoken Japanese.',
   },
   reading:{
    label:'Short reading · Preparing for a weekend hike',
    ja:'今度[こんど]の日曜日[にちようび]は友達[ともだち]と山[やま]へハイキングに行[い]く予定[よてい]です。ただ、天気予報[てんきよほう]によると、午後[ごご]は==雨[あめ]かもしれません==。山[やま]の上[うえ]は==寒[さむ]いかもしれません==から、雨具[あまぐ]と上着[うわぎ]を用意[ようい]しておきます。',
    translation:'This Sunday I plan to go hiking with friends. However, according to the forecast, it might rain in the afternoon. It might also be cold at the summit, so I’ll pack rain gear and a jacket.',
    note:'雨[あめ]かもしれません (bare noun) and 寒[さむ]いかもしれません (い-adjective).',
   },
   comparison:{
    heading:'Comparison · Confidence Scale of JLPT N4 Predictions',
    columns:[
     {label:'〜かもしれない',tone:'mint'},
     {label:'〜でしょう / と思[おも]う',tone:'sky'},
     {label:'きっと〜 / 〜はずだ',tone:'sand'},
    ],
    rows:[
     {aspect:'Certainty',cells:['**Open / uncertain** (“might / maybe”)','**Moderate–high** (“probably / I think”)','**Very confident** (“surely / must be”)']},
     {aspect:'Partner adverb',cells:['`もしかしたら`','`たぶん`','`きっと` · `ぜったい`']},
     {aspect:'Example',ja:true,cells:['雨[あめ]==かもしれない==。','たぶん雨[あめ]==でしょう==。','==きっと==晴[は]れる==でしょう==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop だ before かもしれない (and never use ます!)',
     wrong:'明日[あした]は休[やす]みだかもしれません。少[すこ]し遅[おく]れますかもしれません。',
     right:'明日[あした]は==休[やす]みかもしれません==。少[すこ]し==遅[おく]れるかもしれません==。',
     reason:'Non-past affirmative nouns and な-adjectives drop **だ** (`休[やす]みかもしれません`), and verbs must stay in **plain form** (`遅[おく]れるかもしれません`).',
    },
    {
     kind:'boundary',
     badge:'Put past tense in the FRONT clause, not on かもしれません',
     wrong:'鍵[かぎ]を家[いえ]に忘[わす]れるかもしれませんでした。',
     right:'鍵[かぎ]を家[いえ]に==忘[わす]れたかもしれません==。',
     reason:'To guess about something that may already have happened, put **V-た** in front (`忘[わす]れたかもしれません`).',
    },
   ],
  },
  writing:{
   heading:'Write about one uncertain possibility you want to plan for today or this week using 〜かもしれません!',
   prompt:'Write 1–2 sentences using plain V / い / bare N + かもしれません (optionally with もしかしたら).',
   starter:'もしかしたら、（plain V / bare N）==かもしれません==。',
   aids:[
    {ja:'もしかしたら',meaning:'perhaps / maybe'},
    {ja:'雨[あめ]かもしれません',meaning:'it might rain'},
    {ja:'遅[おく]れるかもしれません',meaning:'might be late'},
    {ja:'忘[わす]れたかもしれません',meaning:'might have forgotten'},
    {ja:'大変[たいへん]かもしれません',meaning:'might be tough'},
   ],
   placeholder:'Write your open possibility with 〜かもしれません here…',
   rubric:[
    'Drops だ on non-past affirmative nouns/な-adjectives and uses plain form for verbs.',
    'Places past tense in the front clause (not on かもしれません) when guessing about the past.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==かもしれない / かもしれません==',isJa:true},
    {key:'な-adj / N (+)',value:'BARE (no だ!) + ==かもしれません==',isJa:true},
    {key:'Past guess',value:'V-た / 〜だった + ==かもしれません==',isJa:true},
    {key:'Casual',value:'〜==かも== (もしかしたら〜かも)',isJa:true},
   ],
   exceptionTitle:'No だ, no ます, past goes in front!',
   exceptionBody:'Never write `雨[あめ]だかもしれません`, `来[き]ますかもしれません`, or `かもしれませんでした`. Put tense inside the **front clause**!',
   reminder:{ja:'道[みち]が混[こ]んでいるので、少[すこ]し==遅[おく]れるかもしれません==。',translation:'Traffic is heavy, so I might be a little late.'},
   relatedTitle:'Possibility & inference family',
   related:[
    {ja:'きっと〜',meaning:'surely… (high confidence)'},
    {ja:'〜はずだ',meaning:'should / bound to (logical)'},
    {ja:'〜ようだ / みたいだ',meaning:'seems (from clues)'},
   ],
  },
  practiceLead:'Use plain form (dropping だ on non-past affirmative nouns/な-adjectives) before かもしれません, and place past tense in the front clause.',
 },

 G084:{
  id:'G084',
  strandLabel:'Information & Sentence Structure · Strong Confidence (きっと〜)',
  meaning:{
   heading:'Express strong personal conviction that a prediction will come true.',
   lead:'Your friend studied nonstop and you want to cheer them on: **“I’m sure you’ll definitely pass!”** (`==きっと==合格[ごうかく]すると思[おも]いますよ！`) The adverb ==きっと== radiates **warm, confident conviction**—pairing seamlessly with predictive endings like **〜でしょう**, **〜と思[おも]います**, and **〜はずです**!',
   beforeAfter:{
    beforeLabel:'Ordinary prediction (moderate)',
    beforeText:'明日[あした]は晴[は]れると思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'I think it will be sunny tomorrow.',
    afterLabel:'Confident conviction (きっと〜)',
    afterJa:'==きっと==明日[あした]は晴[は]れると思[おも]います。',
    afterSub:'I’m sure tomorrow will definitely be sunny!',
   },
   breakdownTitle:'Sentence breakdown · adverb きっと + predicted clause + confident ending',
   tokens:[
    {ja:'==きっと==',role:'High-confidence adverb',literal:'surely / I’m sure',focus:true},
    {ja:'合格[ごうかく]する',role:'Predicted event (plain)',literal:'will pass'},
    {ja:'と思[おも]います',role:'Matching predictive ending',literal:'I strongly believe'},
   ],
   contextSignals:['きっと〜と思[おも]います','きっと〜でしょう','きっと〜はずです','きっと大丈夫[だいじょうぶ]です'],
  },
  formation:{
   heading:'Place きっと before the predicted clause and pair it with a confident ending.',
   lead:'Because ==きっと== is an **adverb**, it **never conjugates** and **never takes です directly** (`きっとです` ×)! Put it ahead of the predicted clause and finish with a matching ending: **〜と思[おも]います**, **〜でしょう**, **〜はずです**, or warm reassurance **きっと大丈夫[だいじょうぶ]です**!',
   chainTitle:'きっと + Predicted clause + (と思います / でしょう / はずです)',
   chainKind:'formula',
   steps:[
    {form:'==きっと==',label:'“surely / undoubtedly” (adverb)',focus:true},
    {form:'Predicted clause',label:'合格[ごうかく]する · 喜[よろこ]ぶ · おいしい'},
    {form:'Confident ending',label:'と思[おも]います · でしょう · はずです'},
   ],
   tables:[
    {
     heading:'Most natural pairings for きっと〜',
     headers:['Pairing','Example sentence','Nuance'],
     rows:[
      {
       cells:['==きっと==〜と思[おも]います','これを見[み]たら、母[はは]は==きっと==喜[よろこ]ぶと思[おも]います。','Warm confidence about someone’s reaction'],
       jaCols:[1],
       badge:{text:'Most common',tone:'mint'},
      },
      {
       cells:['==きっと==〜でしょう','たくさん練習[れんしゅう]したから、==きっと==うまくいくでしょう。','Polite, optimistic prediction'],
       jaCols:[1],
      },
      {
       cells:['==きっと==〜はずです','人気[にんき]の店[みせ]なので、==きっと==おいしいはずです。','Strong expectation backed by logic'],
       jaCols:[1],
       badge:{text:'Reason-backed',tone:'sky'},
      },
      {
       cells:['==きっと==大丈夫[だいじょうぶ]です','心配[しんぱい]しないでください。==きっと==大丈夫[だいじょうぶ]ですよ。','Beloved everyday reassurance!'],
       jaCols:[1],
       badge:{text:'Reassurance',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two key clashes to avoid:** **(1) Never pair きっと with 〜かもしれない**—they contradict each other (`きっと` = high certainty vs `かもしれない` = open doubt)! **(2) Don’t use きっと for facts you directly witnessed yourself** (`昨日[きのう]きっと雨[あめ]が降[ふ]りました` when you yourself got soaked makes no sense!).',
   qa:[
    {speaker:'A',ja:'明日[あした]の面接[めんせつ]、緊張[きんちょう]して眠[ねむ]れそうにありません。',translation:'I’m so nervous about tomorrow’s interview I don’t think I can sleep.'},
    {speaker:'B',ja:'今[いま]までしっかり準備[じゅんび]してきたんだから、==きっと==うまくいきますよ！',translation:'You’ve prepared so thoroughly—I’m sure it’ll go great!'},
   ],
  },
  examples:{
   heading:'Heartwarming for encouraging friends, voicing optimistic predictions, and confident guesses.',
   lead:'Separate it from **必[かなら]ず** (“100% without fail” — for rules, promises, and guarantees): **きっと** expresses **strong personal belief and hopeful conviction**!',
   sentence:{
    label:'Sentence · Cheering on a friend before an exam',
    ja:'毎日[まいにち]頑張[がんば]ったから、==きっと==合格[ごうかく]すると思[おも]いますよ。',
    translation:'You worked hard every single day, so I’m sure you’ll pass!',
    note:'きっと pairs naturally with と思[おも]います.',
   },
   dialogue:{
    label:'Dialogue · Picking out a birthday present',
    turns:[
     {speaker:'A',ja:'このカップ、佐藤[さとう]さん気[き]に入[い]ってくれるかな。',translation:'Do you think Sato-san will like this mug?'},
     {speaker:'B',ja:'佐藤[さとう]さんは青[あお]が好[す]きだから、==きっと==喜[よろこ]ぶよ！',translation:'Sato-san loves blue, so they’re sure to love it!'},
    ],
    note:'In casual chat, きっと＋dict V＋よ sounds warm and reassuring.',
   },
   reading:{
    label:'Short reading · Farewell note to a friend moving away',
    ja:'来月[らいげつ]から新[あたら]しい町[まち]での生活[せいかつ]が始[はじ]まりますね。最初[さいしょ]は慣[な]れないことも多[おお]いでしょうが、あなただから==きっと==すぐ友達[ともだち]ができると思[おも]います。困[こま]ったことがあっても、==きっと==大丈夫[だいじょうぶ]です。応援[おうえん]しています！',
    translation:'Your new life in a new town starts next month! There’ll be plenty to get used to at first, but knowing you, I’m sure you’ll make friends right away. Even if bumps come up, you’ll surely be fine. I’m rooting for you!',
    note:'きっと weaves optimism and warm emotional support naturally into letters and messages.',
   },
   comparison:{
    heading:'Comparison · きっと vs 必[かなら]ず vs たぶん',
    columns:[
     {label:'きっと (Confident guess)',tone:'mint'},
     {label:'必[かなら]ず (Without fail / Rule)',tone:'sky'},
     {label:'たぶん (Probably)',tone:'sand'},
    ],
    rows:[
     {aspect:'Core role',cells:['**Strong personal belief / hope**','**Promises, strict rules, guarantees**','**Moderate-high probability** (~70%)']},
     {aspect:'Fits commands / promises?',cells:['**No** (`きっと守[まも]って` ×)','**Yes, ideal!** (`必[かなら]ず守[まも]って`)','No']},
     {aspect:'Example',ja:true,cells:['==きっと==晴[は]れるでしょう。','明日[あした]==必[かなら]ず==連絡[れんらく]します。','==たぶん==間[ま]に合[あ]うと思[おも]う。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never pair きっと with 〜かもしれない!',
     wrong:'彼[かれ]はきっと今日[きょう]の会議[かいぎ]に来[く]るかもしれません。',
     right:'彼[かれ]は==きっと==今日[きょう]の会議[かいぎ]に==来[く]ると思[おも]います==。',
     reason:'**きっと** (high certainty) clashes with **かもしれない** (open uncertainty). Pair きっと with `と思[おも]います`, `でしょう`, or `はずです`.',
    },
    {
     kind:'boundary',
     badge:'Never attach です straight onto きっと!',
     wrong:'明日[あした]のテストはきっとです。',
     right:'明日[あした]のテストは==きっと大丈夫[だいじょうぶ]です==。',
     reason:'きっと is an adverb, not a noun or adjective—it cannot stand alone with です (`きっとです` ×).',
    },
   ],
  },
  writing:{
   heading:'Write an encouraging message or confident prediction for a friend using きっと〜!',
   prompt:'Write 1–2 sentences using きっと + 〜と思[おも]います / 〜でしょう / 大丈夫[だいじょうぶ]です.',
   starter:'（reason）から、==きっと==（prediction）と思[おも]いますよ。',
   aids:[
    {ja:'きっと大丈夫[だいじょうぶ]です',meaning:'it’ll surely be fine'},
    {ja:'きっと合格[ごうかく]すると思[おも]います',meaning:'I’m sure you’ll pass'},
    {ja:'きっと喜[よろこ]ぶでしょう',meaning:'they’ll surely be thrilled'},
    {ja:'きっとうまくいきます',meaning:'it’ll surely go well'},
    {ja:'きっと晴[は]れるはずです',meaning:'it’s bound to clear up'},
   ],
   placeholder:'Write your confident きっと〜 prediction or cheer here…',
   rubric:[
    'Places きっと as an adverb before the predicate (never きっとです).',
    'Pairs it with a confident ending (と思[おも]います / でしょう / はずです), never かもしれない.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Part of speech',value:'Adverb (never conjugates · never きっとです!)'},
    {key:'Best partners',value:'==きっと== 〜と思[おも]います / でしょう / はずです',isJa:true},
    {key:'Clash to avoid',value:'× ==きっと== 〜かもしれない (contradiction!)',isJa:true},
    {key:'vs 必ず',value:'きっと = confident guess · 必[かなら]ず = rule/promise'},
   ],
   exceptionTitle:'Check the closing predicate!',
   exceptionBody:'Always pair **きっと** with a confident ending (`と思[おも]います`, `でしょう`, `はずです`)—never with `かもしれない`!',
   reminder:{ja:'心配[しんぱい]しないで。==きっと==うまくいきますよ！',translation:'Don’t worry. I’m sure it’ll go great!'},
   relatedTitle:'Inference & certainty family',
   related:[
    {ja:'〜かもしれない',meaning:'might (open doubt)'},
    {ja:'〜はずだ',meaning:'should / bound to (logic)'},
    {ja:'必[かなら]ず',meaning:'without fail (promises/rules)'},
   ],
  },
  practiceLead:'Place きっと as an adverb before a matching confident ending (と思[おも]います / でしょう / はずです), and never combine it with かもしれない.',
 },
};
