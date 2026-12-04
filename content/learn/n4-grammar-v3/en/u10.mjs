export default {
 G063:{
  id:'G063',
  strandLabel:'Conditions, Reasons & Purpose · Calm Objective Reason (ので)',
  meaning:{
   heading:'Explain a reason calmly, objectively, and politely.',
   lead:'At N5 you used **〜から** (“because…”). At N4 you upgrade to ==〜ので==! Because it frames the reason as an **objective, understandable fact of the situation**, ==〜ので== sounds much **softer and more polite** when asking permission, requesting favors, or explaining an absence at work.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Objective reason (plain / な)',
    leftJa:'風邪[かぜ]をひいた',
    leftSub:'I caught a cold',
    bridgeJa:'==ので==',
    bridgeLabel:'“since / because”',
    rightLabel:'Clause 2 · Result / polite request',
    rightJa:'今日[きょう]は早退[そうたい]してもいいですか。',
    rightSub:'May I leave early today?',
   },
   breakdownTitle:'Sentence breakdown · objective reason (plain / な) + ので + result',
   tokens:[
    {ja:'風邪[かぜ]をひいた',role:'Objective reason (plain)',literal:'caught a cold'},
    {ja:'==ので==、',role:'Soft reason bridge',literal:'so / since…',focus:true},
    {ja:'今日[きょう]は早退[そうたい]してもいいですか',role:'Polite request',literal:'may I leave early today?'},
   ],
   contextSignals:['〜ので、すみません','〜ので、〜てもいいですか','な-adj＋なので','N＋なので (never だので!)'],
  },
  formation:{
   heading:'Attach ので to plain forms, changing だ to な on な-adjectives and nouns.',
   lead:'The #1 JLPT N4 form trap: before ==ので==, non-past affirmative な-adjectives and nouns **cannot take だ** (`休[やす]みだので` ×)—they require ==な== (`静[しず]か==なので==`, `休[やす]み==なので==`)! Past and negative forms keep normal plain endings (`休[やす]みだった==ので==`, `暇[ひま]じゃない==ので==`).',
   chainTitle:'(Plain V・い / な・N + な) + ので',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'混[こ]んでいる · 寒[さむ]い · 行[い]かなかった'},
    {form:'な-adj / N + ==な==',label:'静[しず]かな · 雨[あめ]な · 休[やす]みな'},
    {form:'==＋ ので==',label:'混[こ]んでいるので · 休[やす]みなので',focus:true},
   ],
   tables:[
    {
     heading:'Connection matrix for 〜ので across word classes',
     headers:['Word class','Non-past (+)','Past / Negative','Example sentence'],
     rows:[
      {
       cells:['Verb (V)','Plain V + ==ので==','V-た / V-ない + ==ので==','電車[でんしゃ]が==遅[おく]れたので==、間[ま]に合[あ]いませんでした。'],
       jaCols:[1,2,3],
      },
      {
       cells:['い-adjective','〜い + ==ので==','〜かった / 〜くない + ==ので==','道[みち]が==暗[くら]いので==、気[き]をつけてください。'],
       jaCols:[1,2,3],
      },
      {
       cells:['な-adjective','Stem + ==なので==','〜だった / 〜じゃない + ==ので==','ここは==静[しず]かなので==、勉強[べんきょう]しやすいです。'],
       jaCols:[1,2,3],
       badge:{text:'Needs な!',tone:'sand'},
      },
      {
       cells:['Noun (N)','N + ==なので==','〜だった / 〜じゃない + ==ので==','明日[あした]は==祝日[しゅくじつ]なので==、銀行[ぎんこう]は休[やす]みです。'],
       jaCols:[1,2,3],
       badge:{text:'Needs な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key nuance rule:** **〜から** is NOT automatically rude or wrong! Use **〜ので** for calm explanations, apologies, and polite requests; use **〜から** for strong invitations, direct warnings (`危[あぶ]ないから止[と]まって！`), or subjective opinions.',
   qa:[
    {speaker:'A',ja:'すみません、ちょっとお願[ねが]いがあるんですが。',translation:'Excuse me, I have a small favor to ask.'},
    {speaker:'B',ja:'はい、どうしましたか。',translation:'Yes, what is it?'},
    {speaker:'A',ja:'明日[あした]は病院[びょういん]へ==行[い]くので==、午前中[ごぜんちゅう]お休[やす]みをいただいてもよろしいでしょうか。',translation:'Since I’m going to the hospital tomorrow, might I take the morning off?'},
   ],
  },
  examples:{
   heading:'The standard choice for offices, campuses, customer service, and polite requests.',
   lead:'Notice how naturally **〜ので** pairs plain form in Clause 1 (`混[こ]んでいるので`) with polite endings in Clause 2 (`遅[おく]れます`).',
   sentence:{
    label:'Sentence · Objective public notice',
    ja:'明日[あした]は祝日[しゅくじつ]==なので==、図書館[としょかん]は休[やす]みです。',
    translation:'Since tomorrow is a public holiday, the library is closed.',
    note:'祝日[しゅくじつ] (noun) + な + ので.',
   },
   dialogue:{
    label:'Dialogue · Apologizing for running late',
    turns:[
     {speaker:'A',ja:'遅[おく]れてすみません！バスがなかなか==来[こ]なかったので==……。',translation:'So sorry I’m late! The bus just wouldn’t come…'},
     {speaker:'B',ja:'大丈夫[だいじょうぶ]ですよ。雨[あめ]==なので==、道[みち]が混[こ]んでいますよね。',translation:'No worries at all. Since it’s raining, traffic is backed up.'},
    ],
    note:'Softly trailing off on 〜ので…… (“since…”) is super idiomatic when explaining yourself.',
   },
   reading:{
    label:'Short reading · Classroom change notice',
    ja:'来週[らいしゅう]の火曜日[かようび]は、三階[さんがい]の教室[きょうしつ]で工事[こうじ]が==あるので==、授業[じゅぎょう]は二階[にかい]の会議室[かいぎしつ]で行[おこな]います。入口[いりぐち]が少[すこ]し==分[わ]かりにくいので==、案内[あんない]のポスターを貼[は]っておきます。',
    translation:'Next Tuesday, because there is construction in the third-floor classroom, class will be held in the second-floor conference room. Since the entrance is a bit hard to spot, we will put up a guide poster.',
    note:'あるので and 分[わ]かりにくいので explain the logistics calmly and clearly.',
   },
   comparison:{
    heading:'Comparison · 〜ので vs 〜から vs 〜のに',
    columns:[
     {label:'〜ので (Calm reason)',tone:'mint'},
     {label:'〜から (Direct reason)',tone:'sky'},
     {label:'〜のに (Contrast)',tone:'sand'},
    ],
    rows:[
     {aspect:'Role',cells:['**Objective & polite** reason','**Personal / directive** reason','**Opposite** of expectations']},
     {aspect:'Noun / な-adj (+)',cells:['**なので** (`雨[あめ]なので`)','**だから** (`雨[あめ]だから`)','**なのに** (`雨[あめ]なのに`)']},
     {aspect:'Example',ja:true,cells:['雨[あめ]==なので==、中止[ちゅうし]します。','雨[あめ]==だから==、傘[かさ]を持[も]って行[い]きなさい！','雨[あめ]==なのに==、傘[かさ]を忘[わす]れた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns & な-adj take なので, never だので!',
     wrong:'今日[きょう]は日曜日[にちようび]だので、道[みち]がすいています。',
     right:'今日[きょう]は==日曜日[にちようび]なので==、道[みち]がすいています。',
     reason:'Swap だ to **な** before ので on non-past affirmative nouns and な-adjectives (**日曜日[にちようび]なので**).',
    },
    {
     kind:'boundary',
     badge:'Don’t confuse ので (reason) with のに (even though)',
     wrong:'たくさん勉強[べんきょう]したので、テストに落[お]ちてしまいました。',
     right:'たくさん勉強[べんきょう]した==のに==、テストに落[お]ちてしまいました。',
     reason:'Studying hard yet failing goes **against expectations**—use **〜のに**, not ので.',
    },
   ],
  },
  writing:{
   heading:'Write a polite reason for asking permission, explaining a delay, or sharing info using 〜ので.',
   prompt:'Write 1–2 sentences using V/い + ので or N/な + なので.',
   starter:'（objective reason）==ので==、（decision / polite request）。',
   aids:[
    {ja:'雨[あめ]なので',meaning:'since it’s raining'},
    {ja:'用事[ようじ]があるので',meaning:'since I have an errand'},
    {ja:'体調[たいちょう]が悪[わる]いので',meaning:'since I feel unwell'},
    {ja:'便利[べんり]なので',meaning:'since it’s convenient'},
    {ja:'〜てもいいですか',meaning:'may I…'},
   ],
   placeholder:'Write your calm 〜ので explanation here…',
   rubric:[
    'Replaces だ with な before ので for non-past affirmative nouns and な-adjectives.',
    'Connects cause and effect smoothly in an explanatory tone.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==ので==',isJa:true},
    {key:'な-adj / N (+)',value:'Stem / N + ==なので== (never だので!)',isJa:true},
    {key:'Past / (−)',value:'〜だった / 〜じゃない + ==ので==',isJa:true},
    {key:'Tone',value:'Calm · Objective · Polite (requests / apologies)'},
   ],
   exceptionTitle:'Always なので, never だので!',
   exceptionBody:'Non-past affirmative nouns and な-adjectives take **なので** (`休[やす]みなので`, `静[しず]かなので`).',
   reminder:{ja:'時間[じかん]が==ないので==、タクシーで行[い]きましょう。',translation:'Since we’re short on time, let’s take a taxi.'},
   relatedTitle:'Reason & contrast family',
   related:[
    {ja:'〜から',meaning:'because (assertive / personal)'},
    {ja:'〜ため',meaning:'due to (formal)'},
    {ja:'〜のに',meaning:'even though (contrast)'},
   ],
  },
  practiceLead:'Use なので for non-past affirmative nouns and な-adjectives, and keep calm reasons (ので) clearly separate from unexpected contrasts (のに).',
 },

 G064:{
  id:'G064',
  strandLabel:'Conditions, Reasons & Purpose · Unexpected Contrast (のに)',
  meaning:{
   heading:'Contrast a real fact with an unexpected or disappointing outcome.',
   lead:'Woke up super early, **and yet** still missed the train! Studied all night, **and yet** none of it was on the test! To express **disappointment, surprise, or frustration** when reality defies expectations, use ==〜のに==! Remember: ==〜のに== **always deals with real facts** (never future “what-ifs”).',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Real fact / effort already made',
    leftJa:'毎日[まいにち]練習[れんしゅう]した',
    leftSub:'Practiced every single day',
    bridgeJa:'==のに==',
    bridgeLabel:'“even though …”',
    rightLabel:'Clause 2 · Surprising / disappointing outcome',
    rightJa:'試合[しあい]に負[ま]けてしまいました。',
    rightSub:'We ended up losing the match.',
   },
   breakdownTitle:'Sentence breakdown · real fact (plain / な) + のに + clashing result',
   tokens:[
    {ja:'毎日[まいにち]練習[れんしゅう]した',role:'Real fact (plain form)',literal:'practiced every day'},
    {ja:'==のに==、',role:'Frustrated / surprised contrast',literal:'even though…',focus:true},
    {ja:'試合[しあい]に負[ま]けてしまいました',role:'Clashing outcome',literal:'ended up losing'},
   ],
   contextSignals:['せっかく〜たのに (went to all the trouble yet…)','〜のに、〜てしまった','な-adj / N + なのに','まだ〜なのに (even though it’s still…)'],
  },
  formation:{
   heading:'Attach のに to plain forms, changing だ to な on な-adjectives and nouns.',
   lead:'100% mirror of G063’s grammar links: **plain V / い-adj + **==のに==, while **non-past affirmative な-adj / nouns require **==なのに== (`日曜日[にちようび]==なのに==`, `元気[げんき]==なのに==`, never `だのに`!). In speech, **〜のに** also trails off at the **end of a sentence** as a sigh of disappointment (`約束[やくそく]した==のに==…` = “Even though you promised…”).',
   chainTitle:'(Plain V・い / な・N + な) + のに',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'頼[たの]んだ · 高[たか]い · 頑張[がんば]った'},
    {form:'な-adj / N + ==な==',label:'静[しず]かな · 休[やす]みな · 春[はる]な'},
    {form:'==＋ のに==',label:'頑張[がんば]ったのに · 休[やす]みなのに',focus:true},
   ],
   tables:[
    {
     heading:'Connecting 〜のに across word classes',
     headers:['Word class','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Verb (V)','Plain V + ==のに==','傘[かさ]を持[も]って来[き]た==のに==、雨[あめ]が降[ふ]りませんでした。','Even though I brought an umbrella, it didn’t rain.'],
       jaCols:[1,2],
       badge:{text:'Real fact',tone:'mint'},
      },
      {
       cells:['い-adjective','〜い + ==のに==','このレストランは安[やす]い==のに==、とてもおいしいです。','Even though it’s cheap, this restaurant is delicious! (pleasant surprise)'],
       jaCols:[1,2],
      },
      {
       cells:['な-adj / Noun','Stem / N + ==なのに==','もう四月[しがつ]==なのに==、まだとても寒[さむ]いです。','Even though it’s already April, it’s still freezing.'],
       jaCols:[1,2],
       badge:{text:'Needs な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key boundary rule:** Because Clause 2 of **〜のに** reports a **surprising reality**, it **CANNOT** end with requests (`〜てください`), commands, invitations (`〜ましょう`), or desires (`〜たい`). For pushing forward with requests or plans despite hurdles, use **〜ても** or **〜が / 〜けれど**!',
   qa:[
    {speaker:'A',ja:'あれ、もう帰[かえ]るんですか。',translation:'Wait, you’re heading home already?'},
    {speaker:'B',ja:'すみません、せっかく誘[さそ]ってくれた==のに==、急[きゅう]な仕事[しごと]が入[はい]ってしまったんです。',translation:'I’m so sorry—even though you kindly invited me, urgent work just came up.'},
   ],
  },
  examples:{
   heading:'Vividly conveys disappointment, frustration, disbelief, or pleasant surprise.',
   lead:'Pair **せっかく** (“went to all the trouble of…”) with 〜のに whenever effort feels wasted!',
   sentence:{
    label:'Sentence · Effort thwarted by bad luck',
    ja:'せっかく早[はや]く起[お]きた==のに==、電車[でんしゃ]に乗[の]り遅[おく]れてしまいました。',
    translation:'Even though I went to the trouble of waking up early, I still missed my train.',
    note:'早[はや]く起[お]きた (real fact) + のに + 乗[の]り遅[おく]れてしまった (frustrating outcome).',
   },
   dialogue:{
    label:'Dialogue · Surprised to see a coworker on their day off',
    turns:[
     {speaker:'A',ja:'鈴木[すずき]さん、今日[きょう]は休[やす]み==なのに==、会社[かいしゃ]に来[き]たんですか。',translation:'Suzuki-san, even though today’s your day off, you came into the office?'},
     {speaker:'B',ja:'ええ、昨日[きのう]のうちに終[お]わらせるつもりだった==のに==、少[すこ]し残[のこ]ってしまったんです。',translation:'Yeah, even though I meant to finish yesterday, a bit was left over.'},
    ],
    note:'休[やす]みなのに (N＋な＋のに) highlights genuine surprise.',
   },
   reading:{
    label:'Short reading · A surprisingly peaceful café',
    ja:'昨日[きのう]、駅[えき]の近[ちか]くに新[あたら]しくできたカフェへ行[い]ってみました。大通[おおどお]りに面[めん]している==のに==、店[みせ]の中[なか]はとても静[しず]かでした。それに、値段[ねだん]も高[たか]くない==のに==、コーヒーの味[あじ]は本格的[ほんかくてき]でした。',
    translation:'Yesterday I tried a newly opened café near the station. Even though it faces a busy avenue, it was super quiet inside. On top of that, even though the prices aren’t high, the coffee tastes genuinely top-notch.',
    note:'〜のに isn’t always negative—it also expresses delightful surprise when reality beats expectations!',
   },
   comparison:{
    heading:'Comparison · 〜のに vs 〜ても vs 〜が / けれど',
    columns:[
     {label:'〜のに',tone:'mint'},
     {label:'〜ても',tone:'sky'},
     {label:'〜が / けれど',tone:'sand'},
    ],
    rows:[
     {aspect:'Clause 1 type',cells:['**Real facts** only','**Hypotheticals** or facts','Neutral facts']},
     {aspect:'Allows requests / invitations?',cells:['**NO!**','**Yes!**','**Yes!**']},
     {aspect:'Example',ja:true,cells:['雨[あめ]==なのに==、傘[かさ]がない。','雨[あめ]==でも==、行[い]きましょう。','雨[あめ]です==が==、行[い]きましょう。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns & な-adj take なのに, never だのに!',
     wrong:'まだ十月[じゅうがつ]だのに、もう雪[ゆき]が降[ふ]っています。',
     right:'まだ==十月[じゅうがつ]なのに==、もう雪[ゆき]が降[ふ]っています。',
     reason:'Just like ので, swap だ to **な** before のに (**十月[じゅうがつ]なのに**).',
    },
    {
     kind:'boundary',
     badge:'Never end 〜のに with an invitation or request',
     wrong:'疲[つか]れているのに、もう少[すこ]し頑張[がんば]りましょう。',
     right:'疲[つか]れています==が==、もう少[すこ]し頑張[がんば]りましょう。',
     reason:'Invitations (`頑張[がんば]りましょう`) cannot follow 〜のに; switch to **〜が / 〜けれど** or **〜ても**.',
    },
   ],
  },
  writing:{
   heading:'Share a real-life moment where the result clashed with your expectation using 〜のに!',
   prompt:'Write 1–2 sentences using V/い + のに or N/な + なのに (no commands or invitations in Clause 2).',
   starter:'（real fact）==のに==、（unexpected clashing result）。',
   aids:[
    {ja:'せっかく〜たのに',meaning:'went to all the trouble yet…'},
    {ja:'休[やす]みなのに',meaning:'even though it’s a day off'},
    {ja:'安[やす]いのに',meaning:'even though it’s cheap'},
    {ja:'約束[やくそく]したのに',meaning:'even though we promised'},
    {ja:'〜てしまいました',meaning:'ended up…'},
   ],
   placeholder:'Write your 〜のに contrast sentence here…',
   rubric:[
    'Uses なのに for non-past affirmative nouns and な-adjectives.',
    'Clause 2 states a real unexpected outcome (never a command, request, or invitation).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'Plain form + ==のに==',isJa:true},
    {key:'な-adj / N (+)',value:'Stem / N + ==なのに== (never だのに!)',isJa:true},
    {key:'Tone',value:'Disappointment · Surprise · Wonder (real facts!)'},
    {key:'Restriction',value:'Clause 2 ≠ commands / requests / invitations'},
   ],
   exceptionTitle:'Check the closing verb!',
   exceptionBody:'Never end **〜のに** with `てください` or `ましょう`. For invitations or requests despite an obstacle, use **〜ても** or **〜が**.',
   reminder:{ja:'たくさん練習[れんしゅう]した==のに==、失敗[しっぱい]してしまいました。',translation:'Even though I practiced a ton, I still messed up.'},
   relatedTitle:'Contrast & reason family',
   related:[
    {ja:'〜ても',meaning:'even if (allows hypotheticals)'},
    {ja:'〜ので',meaning:'since / because (calm)'},
    {ja:'それでも',meaning:'even so (new sentence)'},
   ],
  },
  practiceLead:'Use なのに for non-past affirmative nouns and な-adjectives, and confirm 〜のに contrasts two real facts without commands or invitations.',
 },

 G065:{
  id:'G065',
  strandLabel:'Conditions, Reasons & Purpose · Deliberate Goal (ために)',
  meaning:{
   heading:'Connect a deliberate goal with the effort taken to achieve it.',
   lead:'Saving money **in order to** open your own café, or working out **for the sake of** your health? Use ==〜ために==! The rule is crisp: verbs before ==ために== must be **intentional actions you directly control** (`開[ひら]くために`, `買[か]うために`) with the **EXACT SAME subject** in both clauses.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Deliberate goal (dict V / Nの)',
    leftJa:'自分[じぶん]の店[みせ]を開[ひら]く',
    leftSub:'Open my own shop',
    bridgeJa:'==ために==',
    bridgeLabel:'“in order to / for”',
    rightLabel:'Clause 2 · Concrete effort (same subject!)',
    rightJa:'毎日[まいにち]貯金[ちょきん]しています。',
    rightSub:'I save money every day.',
   },
   breakdownTitle:'Sentence breakdown · goal (dict V / Nの) + ために + effort',
   tokens:[
    {ja:'自分[じぶん]の店[みせ]を開[ひら]く',role:'Intentional goal (dict V)',literal:'open my own shop'},
    {ja:'==ために==、',role:'Purpose bridge',literal:'in order to',focus:true},
    {ja:'毎日[まいにち]貯金[ちょきん]しています',role:'Concrete effort',literal:'saving money every day'},
   ],
   contextSignals:['V辞書形[じしょけい]＋ために (no の!)','N＋のために (needs の!)','健康[けんこう]のために (for health)','家族[かぞく]のために (for family)'],
  },
  formation:{
   heading:'Attach ために to a dictionary verb or a noun with の.',
   lead:'Never insert の after a verb (`開[ひら]くのために` × → **開[ひら]くために** ✓), yet ALWAYS insert の after a noun (`健康[けんこう]==のために==`, `旅行[りょこう]==のために==`)! Watch tense too: switching the verb to **past V-た** flips the meaning into **CAUSE** (G066), not purpose!',
   chainTitle:'Dict V (no の) / Noun + の → + ために',
   chainKind:'formula',
   steps:[
    {form:'dict V (volitional)',label:'買[か]う · 入[はい]る · 開[ひら]く'},
    {form:'Noun + ==の==',label:'健康[けんこう]の · 家族[かぞく]の · 試験[しけん]の'},
    {form:'==＋ ために==',label:'買[か]うために · 健康[けんこう]のために',focus:true},
   ],
   tables:[
    {
     heading:'Two purpose patterns of 〜ために (Verb vs Noun)',
     headers:['Front element','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Volitional verb (same subject)','dict V + ==ために==','日本[にほん]へ==留学[りゅうがく]するために==、お金[かね]を貯[た]めています。','I’m saving money in order to study abroad in Japan.'],
       jaCols:[1,2],
       badge:{text:'Dict V, no の',tone:'mint'},
      },
      {
       cells:['Goal / Event noun','N + ==のために==','==健康[けんこう]のために==、毎日[まいにち]歩[ある]いています。','For my health, I walk every day.'],
       jaCols:[1,2],
       badge:{text:'N + のために',tone:'sky'},
      },
      {
       cells:['Person (for someone’s sake)','Person + ==のために==','==家族[かぞく]のために==、毎日[まいにち]朝[あさ]ごはんを作[つく]ります。','I make breakfast every morning for my family.'],
       jaCols:[1,2],
      },
     ],
    },
   ],
   constraintNote:'**Golden N4 contrast (ために vs ように):** If your goal is a **potential ability** (`話[はな]せる`), a **non-volitional state** (`見[み]える`, `治[なお]る`), a **negative prevention** (`忘[わす]れない`), or has **different subjects** in the two clauses, DO NOT use 〜ために—switch to **〜ように** (G067)!',
   qa:[
    {speaker:'A',ja:'どうして最近[さいきん]、毎日[まいにち]ジムに通[かよ]っているんですか。',translation:'Why have you been going to the gym every day lately?'},
    {speaker:'B',ja:'秋[あき]のマラソン大会[たいかい]に==出[で]るために==、体力[たいりょく]をつけているんです。',translation:'I’m building stamina in order to enter the autumn marathon.'},
   ],
  },
  examples:{
   heading:'Crystal clear for study motivation, savings goals, health routines, and doing things for loved ones.',
   lead:'Notice that in every verb sentence below, the actor in Clause 1 and Clause 2 is the **same person** pursuing a **deliberate action**.',
   sentence:{
    label:'Sentence · Working toward a long-term goal',
    ja:'自分[じぶん]の店[みせ]を==開[ひら]くために==、今[いま]は毎日[まいにち]貯金[ちょきん]しています。',
    translation:'I’m saving money every day in order to open my own shop.',
    note:'開[ひら]く (deliberate action by “I”) + ために + 貯金[ちょきん]しています (“I” save).',
   },
   dialogue:{
    label:'Dialogue · Booking a room ahead of an event',
    turns:[
     {speaker:'A',ja:'わざわざ大[おお]きい会議室[かいぎしつ]を予約[よやく]してくれたんですか。',translation:'Did you go out of your way to book the large meeting room?'},
     {speaker:'B',ja:'ええ、==来週[らいしゅう]の説明会[せつめいかい]のために==準備[じゅんび]しておきました。',translation:'Yes, I set it up for next week’s briefing session.'},
    ],
    note:'説明会[せつめいかい]のために uses N＋のために.',
   },
   reading:{
    label:'Short reading · Morning routine for better health',
    ja:'私[わたし]は==健康[けんこう]のために==、今年[ことし]から生活[せいかつ]習慣[しゅうかん]を見直[みなお]しました。毎朝[まいあさ]ゆっくり朝[あさ]ごはんを==食[た]べるために==、以前[いぜん]より三十分[さんじゅっぷん]早[はや]く起[お]きています。おかげで、午前中[ごぜんちゅう]の仕事[しごと]に集中[しゅうちゅう]できるようになりました。',
    translation:'For my health, I overhauled my daily habits starting this year. In order to eat breakfast unhurriedly every morning, I wake up thirty minutes earlier than before. Thanks to that, I can now focus on my morning work.',
    note:'健康[けんこう]のために (noun) and 食[た]べるために (same-subject deliberate action).',
   },
   comparison:{
    heading:'Comparison · 〜ために vs 〜ように (the two N4 “in order to” patterns!)',
    columns:[
     {label:'〜ために (Deliberate action)',tone:'mint'},
     {label:'〜ように (State / Ability)',tone:'sky'},
    ],
    rows:[
     {aspect:'Front element',cells:['**Volitional verb** (`買[か]う`, `開[ひら]く`) or **Noun＋の**','**Potential** (`話[はな]せる`), **non-volitional** (`分[わ]かる`), **V-ない** (`忘[わす]れない`)']},
     {aspect:'Subjects',cells:['**Must match** (for verbs)','**Can differ** (`みんなが聞[き]こえるように`)']},
     {aspect:'Example',ja:true,cells:['車[くるま]を==買[か]うために==働[はたら]く。','日本語[にほんご]が==話[はな]せるように==練習[れんしゅう]する。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never insert の after a verb!',
     wrong:'日本[にほん]へ行[い]くのために、アルバイトをしています。',
     right:'日本[にほん]へ==行[い]くために==、アルバイトをしています。',
     reason:'**の** only links **nouns** (`旅行[りょこう]のために`), never verbs (`行[い]くために`).',
    },
    {
     kind:'boundary',
     badge:'Potential abilities take ように, not ために',
     wrong:'漢字[かんじ]が読[よ]めるために、毎日[まいにち]練習[れんしゅう]しています。',
     right:'漢字[かんじ]が==読[よ]めるように==、毎日[まいにち]練習[れんしゅう]しています。',
     reason:'読[よ]める (“be able to read”) is a **potential verb**, not a direct volitional action—it requires **〜ように**.',
    },
   ],
  },
  writing:{
   heading:'Write about a personal goal and the concrete steps you’re taking using 〜ために!',
   prompt:'Write 1–2 sentences using dict V＋ために or N＋のために.',
   starter:'（dict V / Nの）==ために==、（concrete effort）。',
   aids:[
    {ja:'健康[けんこう]のために',meaning:'for my health'},
    {ja:'試験[しけん]のために',meaning:'for the exam'},
    {ja:'旅行[りょこう]するために',meaning:'in order to travel'},
    {ja:'貯金[ちょきん]しています',meaning:'am saving money'},
    {ja:'毎日[まいにち]練習[れんしゅう]しています',meaning:'practice every day'},
   ],
   placeholder:'Write your goal and effort with 〜ために here…',
   rubric:[
    'Uses bare dictionary V (no の) or N＋の before ために.',
    'Both clauses share the same subject with a deliberate action goal (not potential / V-ない).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb',value:'dict V (volitional) + ==ために==',isJa:true},
    {key:'Noun',value:'N + ==のために== (needs の!)',isJa:true},
    {key:'Rule',value:'Clause 1 subject = Clause 2 subject'},
    {key:'Potential / ない',value:'Switch to ==〜ように== (G067)',isJa:true},
   ],
   exceptionTitle:'Watch out: V-た＋ため means CAUSE!',
   exceptionBody:'**dict V + ために** = goal (“in order to…”). Switching to **V-た + ため** turns it into a formal cause (“due to…”).',
   reminder:{ja:'==健康[けんこう]のために==、毎日[まいにち]運動[うんどう]しています。',translation:'I exercise every day for my health.'},
   relatedTitle:'Purpose & cause family',
   related:[
    {ja:'〜ように',meaning:'so that (potential / V-ない)'},
    {ja:'〜ため',meaning:'due to (formal cause)'},
    {ja:'〜ようにする',meaning:'make an effort to…'},
   ],
  },
  practiceLead:'Use bare dictionary V (volitional, same subject) or N＋の before ために, and shift potential abilities or V-ない preventions to 〜ように.',
 },

 G066:{
  id:'G066',
  strandLabel:'Conditions, Reasons & Purpose · Formal Cause (ため)',
  meaning:{
   heading:'State the objective cause behind an event or policy formally.',
   lead:'Ever heard a Japanese station announcement: **“Due to strong winds, trains are delayed”** (`強風[きょうふう]のため、電車[でんしゃ]が遅[おく]れています`)? That is ==〜ため== (**〜ために**)! Unlike purpose ために (G065), here ==ため== acts as a **formal, objective cause marker** for news, public notices, and reports.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Objective cause (Nの / な-adjな / plain V)',
    leftJa:'工事[こうじ]の',
    leftSub:'Construction work',
    bridgeJa:'==ため==',
    bridgeLabel:'“due to”',
    rightLabel:'Clause 2 · Official result / measure',
    rightJa:'この道[みち]は通[とお]れません。',
    rightSub:'This road is closed to traffic.',
   },
   breakdownTitle:'Sentence breakdown · objective cause + ため + official outcome',
   tokens:[
    {ja:'工事[こうじ]の',role:'Cause noun (+ の)',literal:'construction'},
    {ja:'==ため==、',role:'Formal cause marker',literal:'due to',focus:true},
    {ja:'この道[みち]は通[とお]れません',role:'Official impact',literal:'cannot pass this road'},
   ],
   contextSignals:['工事[こうじ]のため (due to construction)','台風[たいふう]のため (due to typhoon)','V-たため (past cause)','〜なため (な-adjective)'],
  },
  formation:{
   heading:'Attach ため to plain forms, な-adjectives with な, or nouns with の.',
   lead:'Fastest way to tell **cause ため** apart from **purpose ために**: whenever ため follows a **past verb (`降[ふ]ったため`)**, **negative (`なかったため`)**, **adjective (`古[ふる]いため`, `不便[ふべん]なため`)**, or **incident noun (`事故[じこ]のため`)**, it is 100% **CAUSE**!',
   chainTitle:'(Plain V・い / な＋な / N＋の) + ため（に）',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'故障[こしょう]した · 強[つよ]い · 少[すく]ない'},
    {form:'な-adj＋==な== / N＋==の==',label:'危険[きけん]な · 工事[こうじ]の · 雨[あめ]の'},
    {form:'==＋ ため（に）==',label:'故障[こしょう]したため · 工事[こうじ]のため',focus:true},
   ],
   tables:[
    {
     heading:'Connection matrix for formal cause 〜ため',
     headers:['Word class','Pattern','Example sentence','Meaning'],
     rows:[
      {
       cells:['Noun (N)','N + ==のため==','==台風[たいふう]のため==、明日[あした]の試合[しあい]は中止[ちゅうし]です。','Due to the typhoon, tomorrow’s match is canceled.'],
       jaCols:[1,2],
       badge:{text:'Needs の!',tone:'mint'},
      },
      {
       cells:['Verb (V)','Plain V + ==ため==','システムが==故障[こしょう]したため==、予約[よやく]できません。','Due to a system failure, reservations are unavailable.'],
       jaCols:[1,2],
      },
      {
       cells:['い-adjective','〜い + ==ため==','道[みち]が==狭[せま]いため==、大[おお]きい車[くるま]は入[はい]れません。','Because the road is narrow, large vehicles cannot enter.'],
       jaCols:[1,2],
      },
      {
       cells:['な-adjective','Stem + ==なため==','設備[せつび]が==不十分[ふじゅうぶん]なため==、場所[ばしょ]を変更[へんこう]します。','Because facilities are insufficient, we are changing venues.'],
       jaCols:[1,2],
       badge:{text:'Needs な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Formal **〜ため** works neutrally for negative outcomes (`中止[ちゅうし]です`), policy changes (`場所[ばしょ]を変更[へんこう]します`), and positive outcomes (`人気[にんき]が高[たか]いため、追加[ついか]公演[こうえん]が決[き]まりました`). Avoid using it for emotional complaints (use **〜せいで** instead).',
   qa:[
    {speaker:'A',ja:'すみません、今日[きょう]はプールを使[つか]えますか。',translation:'Excuse me, is the pool open today?'},
    {speaker:'B',ja:'申[もう]し訳[わけ]ありません。清掃[せいそう]==のため==、本日[ほんじつ]は休館[きゅうかん]となっております。',translation:'We apologize—due to cleaning, the facility is closed today.'},
   ],
  },
  examples:{
   heading:'Key to understanding Japanese street signs, train notices, news broadcasts, and business emails.',
   lead:'In written notices and announcements, concise **〜ため** (without に) sounds cleanest and most official.',
   sentence:{
    label:'Sentence · Road closure sign',
    ja:'道路[どうろ]工事[こうじ]==のため==、この道[みち]は通[とお]れません。',
    translation:'Due to road construction, this street is closed.',
    note:'道路[どうろ]工事[こうじ] (noun) + の + ため.',
   },
   dialogue:{
    label:'Dialogue · Station attendant explaining a delay',
    turns:[
     {speaker:'A',ja:'すみません、どうして電車[でんしゃ]が止[と]まっているんですか。',translation:'Excuse me, why is the train stopped?'},
     {speaker:'B',ja:'強風[きょうふう]==のため==、安全[あんぜん]確認[かくにん]を行[おこな]っております。もう少[すこ]しお待[ま]ちください。',translation:'Due to strong winds, we are conducting safety checks. Please wait a little longer.'},
    ],
    note:'強風[きょうふう]のため is classic Japanese transit-announcement phrasing.',
   },
   reading:{
    label:'Short reading · Official store hours notice',
    ja:'お客様[きゃくさま]へ。機材[きざい]の点検[てんけん]==のため==、来週[らいしゅう]の水曜日[すいようび]は午後[ごご]三時[さんじ]で閉店[へいてん]いたします。また、近所[きんじょ]でイベントが==行[おこな]われるため==、駐車場[ちゅうしゃじょう]が混[こ]み合[あ]う見込[みこ]みです。ご理解[りかい]のほどよろしくお願[ねが]いいたします。',
    translation:'Dear customers: Due to equipment inspection, we will close at 3 p.m. next Wednesday. In addition, because a neighborhood event is taking place, the parking lot is expected to be crowded. Thank you for your understanding.',
    note:'Shows both noun (点検[てんけん]のため) and verb (行[おこな]われるため) causes in one formal notice.',
   },
   comparison:{
    heading:'Comparison · 〜ため (formal) vs 〜ので (polite daily) vs 〜せいで (blame)',
    columns:[
     {label:'〜ため',tone:'mint'},
     {label:'〜ので',tone:'sky'},
     {label:'〜せいで',tone:'sand'},
    ],
    rows:[
     {aspect:'Register & Tone',cells:['**Formal / objective** (notices, news)','**Everyday polite** (speech, requests)','**Emotional blame** (bad results)']},
     {aspect:'Noun (+)',cells:['**Nのため** (`工事[こうじ]のため`)','**Nなので** (`工事[こうじ]なので`)','**Nのせいで** (`工事[こうじ]のせいで`)']},
     {aspect:'Example',ja:true,cells:['台風[たいふう]==のため==休校[きゅうこう]です。','台風[たいふう]==なので==休[やす]みます。','台風[たいふう]==のせいで==旅行[りょこう]が台無[だいな]しだ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns need の, な-adj need な before ため!',
     wrong:'大雨[おおあめ]ため、電車[でんしゃ]が止[と]まりました。',
     right:'==大雨[おおあめ]のため==、電車[でんしゃ]が止[と]まりました。',
     reason:'Nouns require **の** (`大雨[おおあめ]のため`) and な-adjectives require **な** (`危険[きけん]なため`), never bare or `だため`.',
    },
    {
     kind:'boundary',
     badge:'Separate cause ため from purpose ために',
     wrong:'試験[しけん]に合格[ごうかく]したために、毎日[まいにち]勉強[べんきょう]します。',
     right:'試験[しけん]に==合格[ごうかく]するために==、毎日[まいにち]勉強[べんきょう]します。',
     reason:'Past `合格[ごうかく]したため` means “because I passed” (cause)! For a goal (“in order to pass”), use dictionary form **合格[ごうかく]するために**.',
    },
   ],
  },
  writing:{
   heading:'Draft a brief official notice for a station, school, or shop using 〜ため!',
   prompt:'Write 1–2 sentences using Nのため / V-たため / な-adjなため.',
   starter:'（formal cause Nの / plain V）==ため==、（notice / policy）。',
   aids:[
    {ja:'工事[こうじ]のため',meaning:'due to construction'},
    {ja:'台風[たいふう]のため',meaning:'due to the typhoon'},
    {ja:'点検[てんけん]のため',meaning:'due to inspection'},
    {ja:'中止[ちゅうし]になります',meaning:'will be canceled'},
    {ja:'変更[へんこう]いたします',meaning:'will change (humble)'},
   ],
   placeholder:'Write your official 〜ため notice here…',
   rubric:[
    'Inserts の after nouns and な after non-past affirmative な-adjectives.',
    'Connects cause and outcome in a calm, informative register.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun',value:'N + ==のため== (工事[こうじ]のため)',isJa:true},
    {key:'な-adj',value:'Stem + ==なため== (危険[きけん]なため)',isJa:true},
    {key:'V / い-adj',value:'Plain form + ==ため==',isJa:true},
    {key:'Register',value:'Formal · Notices · News · Reports'},
   ],
   exceptionTitle:'Separate cause vs purpose!',
   exceptionBody:'**V-た / V-ない / Adj + ため** is always **CAUSE**. Only **volitional dict V + ために** (same subject) means **PURPOSE**.',
   reminder:{ja:'雪[ゆき]==のため==、新幹線[しんかんせん]が遅[おく]れています。',translation:'Due to snow, the Shinkansen is delayed.'},
   relatedTitle:'Cause & reason family',
   related:[
    {ja:'〜ために',meaning:'in order to (goal)'},
    {ja:'〜ので',meaning:'since / because (polite daily)'},
    {ja:'〜せいで',meaning:'because of (blame)'},
   ],
  },
  practiceLead:'Use の for nouns and な for な-adjectives before ため, and distinguish formal cause (ため) from deliberate purpose (ために).',
 },

 G067:{
  id:'G067',
  strandLabel:'Conditions, Reasons & Purpose · So That (ように)',
  meaning:{
   heading:'Connect concrete effort with a desired ability, state, or prevention.',
   lead:'Want to say “I practice daily **so that I can** speak Japanese,” “Speak loudly **so everyone can hear**,” or “Take notes **so I don’t forget**”? None of these take 〜ために—they ALL require ==〜ように==! Use it for **abilities/states**, **negative prevention (`V-ない`)**, or **different subjects** across the two clauses.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Ability / Prevention (non-past)',
    leftJa:'忘[わす]れ==ない==',
    leftSub:'Not forget',
    bridgeJa:'==ように==',
    bridgeLabel:'“so that / lest”',
    rightLabel:'Clause 2 · Supporting action',
    rightJa:'メモに書[か]いておきます。',
    rightSub:'I’ll jot it down in a note.',
   },
   breakdownTitle:'Sentence breakdown · (potential / non-volitional / V-ない) + ように + effort',
   tokens:[
    {ja:'忘[わす]れない',role:'Prevention (V-ない)',literal:'not forget'},
    {ja:'==ように==、',role:'Desired-state purpose',literal:'so that / in order not to',focus:true},
    {ja:'メモに書[か]いておきます',role:'Supporting effort',literal:'jot it down beforehand'},
   ],
   contextSignals:['V可能形[かのうけい]＋ように (so I can)','V-ない＋ように (so I don’t)','見[み]えるように / 聞[き]こえるように','みんなが〜ように (different subjects)'],
  },
  formation:{
   heading:'Attach ように to potential, non-volitional, or ない-form verbs.',
   lead:'Never use past `V-た` before ==ように==! Memorize the **4 clear triggers** that demand ==〜ように== (instead of 〜ために): **(1) Potential verbs** (`話[はな]せる==ように==`), **(2) Non-volitional verbs** (`分[わ]かる==ように==`, `治[なお]る==ように==`), **(3) Prevention V-ない** (`遅[おく]れない==ように==`), and **(4) Different subjects** (`後[うし]ろの人[ひと]にも見[み]える==ように==`).',
   chainTitle:'(Potential V / Non-volitional V / V-ない) + ように + Effort',
   chainKind:'formula',
   steps:[
    {form:'Potential / Non-volitional V',label:'話[はな]せる · 見[み]える · 分[わ]かる'},
    {form:'V-ない (prevention)',label:'忘[わす]れない · 風邪[かぜ]をひかない'},
    {form:'==＋ ように==',label:'話[はな]せるように · 忘[わす]れないように',focus:true},
   ],
   tables:[
    {
     heading:'Four situations that require 〜ように',
     headers:['Trigger','Example sentence','Why ように?'],
     rows:[
      {
       cells:['Ability (Potential)','日本語[にほんご]が==話[はな]せるように==、毎日[まいにち]練習[れんしゅう]しています。','話[はな]せる = potential verb (“be able to speak”)'],
       jaCols:[1],
       badge:{text:'Potential',tone:'mint'},
      },
      {
       cells:['Prevention (V-ない)','==忘[わす]れないように==、カレンダーに書[か]きました。','“So as not to…” always takes V-ない＋ように'],
       jaCols:[1],
       badge:{text:'Prevention!',tone:'sky'},
      },
      {
       cells:['Non-volitional outcome','風邪[かぜ]が早[はや]く==治[なお]るように==、たくさん寝[ね]ます。','治[なお]る (“heal”) happens naturally, not on command'],
       jaCols:[1],
      },
      {
       cells:['Different subjects','みんなが==聞[き]こえるように==、大[おお]きい声[こえ]で話[はな]しました。','Subject 1 = everyone; Subject 2 = I'],
       jaCols:[1],
       badge:{text:'Diff. subjects',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Golden rule:** For **“so as not to …”** (`遅[おく]れないように`, `間違[まちが]えないように`), **ALWAYS use V-ない＋ように**—never `V-ない＋ために`!',
   qa:[
    {speaker:'A',ja:'どうしてスライドの文字[もじ]をそんなに大[おお]きくしたんですか。',translation:'Why did you make the slide font so huge?'},
    {speaker:'B',ja:'後[うし]ろの席[せき]からもよく==見[み]えるように==したんです。',translation:'So that people in the back row can see it clearly too.'},
   ],
  },
  examples:{
   heading:'A top JLPT N4 exam favorite—especially paired against 〜ために.',
   lead:'Check every verb right before **ように**: each one is **potential**, **non-volitional**, or **V-ない**.',
   sentence:{
    label:'Sentence · Taking precautions not to forget',
    ja:'大切[たいせつ]な予定[よてい]を==忘[わす]れないように==、スマホにメモしておきます。',
    translation:'So that I won’t forget important plans, I save a note on my phone.',
    note:'忘[わす]れない (V-ない) + ように + メモしておきます.',
   },
   dialogue:{
    label:'Dialogue · Encouraging a friend’s study routine',
    turns:[
     {speaker:'A',ja:'毎日[まいにち]コツコツ単語[たんご]を覚[おぼ]えていてすごいね！',translation:'You’re amazing for steadily memorizing vocab every day!'},
     {speaker:'B',ja:'日本[にほん]のニュースが辞書[じしょ]なしで==読[よ]めるように==、頑張[がんば]っているんだ。',translation:'I’m working hard so I can read Japanese news without a dictionary.'},
    ],
    note:'読[よ]める (“be able to read”) is potential → requires ように.',
   },
   reading:{
    label:'Short reading · Preparing for a smooth presentation',
    ja:'来週[らいしゅう]の発表[はっぴょう]では、初[はじ]めて聞[き]く人[ひと]にも==分[わ]かりやすいように==、図[ず]や写真[しゃしん]を多[おお]く入[い]れました。また、本番[ほんばん]で==緊張[きんちょう]しないように==、友達[ともだち]の前[まえ]で三回[さんかい]練習[れんしゅう]しました。',
    translation:'For next week’s talk, I included plenty of charts and photos so that it’s easy even for first-time listeners to follow. Also, so I won’t get nervous on stage, I practiced three times in front of friends.',
    note:'分[わ]かりやすいように (easy for the audience) and 緊張[きんちょう]しないように (negative prevention).',
   },
   comparison:{
    heading:'Quick Choice Map · 〜ように vs 〜ために',
    columns:[
     {label:'〜ように',tone:'mint'},
     {label:'〜ために',tone:'sky'},
    ],
    rows:[
     {aspect:'Potential verbs (`話[はな]せる`)',cells:['**Must use ように**','**Not allowed!**']},
     {aspect:'Prevention (`忘[わす]れない`)',cells:['**Must use ように**','**Not allowed!**']},
     {aspect:'Different subjects',cells:['**Must use ように**','**Not allowed!**']},
     {aspect:'Same-subject deliberate V / Nの',cells:['Unnatural','**Must use ために** (`家[いえ]を買[か]うために`)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'“So as not to…” always uses V-ない＋ように',
     wrong:'電車[でんしゃ]に遅[おく]れないために、早[はや]く家[いえ]を出[で]ました。',
     right:'電車[でんしゃ]に==遅[おく]れないように==、早[はや]く家[いえ]を出[で]ました。',
     reason:'Negative prevention (`遅[おく]れない`, `忘[わす]れない`) always takes **〜ように**, never 〜ために.',
    },
    {
     kind:'boundary',
     badge:'Never use past V-た before ように',
     wrong:'よく見[み]えたように、前[まえ]の席[せき]に座[すわ]りました。',
     right:'よく==見[み]えるように==、前[まえ]の席[せき]に座[すわ]りました。',
     reason:'Even when the main clause is past (`座[すわ]りました`), the verb before ように stays **non-past** (`見[み]えるように`).',
    },
   ],
  },
  writing:{
   heading:'Write about an effort you’re making so you can master a skill or avoid a mistake!',
   prompt:'Write 1–2 sentences using potential V + ように or V-ない + ように.',
   starter:'（potential V / V-ない）==ように==、（supporting effort）。',
   aids:[
    {ja:'話[はな]せるように',meaning:'so I can speak'},
    {ja:'忘[わす]れないように',meaning:'so I don’t forget'},
    {ja:'風邪[かぜ]をひかないように',meaning:'so I don’t catch a cold'},
    {ja:'よく見[み]えるように',meaning:'so it’s clearly visible'},
    {ja:'毎日[まいにち]〜しています',meaning:'do … every day'},
   ],
   placeholder:'Write your 〜ように purpose or prevention sentence here…',
   rubric:[
    'Uses non-past form (potential V, non-volitional V, or V-ない) before ように.',
    'Links it to concrete action supporting that goal.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Potential',value:'Potential V + ==ように== (話[はな]せるように)',isJa:true},
    {key:'Prevention',value:'V-ない + ==ように== (忘[わす]れないように)',isJa:true},
    {key:'Non-volitional',value:'見[み]える · 分[わ]かる · 治[なお]る + ==ように==',isJa:true},
    {key:'Front tense',value:'Always NON-PAST (never V-た!)'},
   ],
   exceptionTitle:'4 instant triggers for ように!',
   exceptionBody:'Whenever you see a **potential verb**, **V-ない**, a **non-volitional verb** (`見[み]える`, `治[なお]る`), or **different subjects**, pick **〜ように**—not 〜ために!',
   reminder:{ja:'遅[おく]れない==ように==、十分[じゅっぷん]早[はや]く出[で]ました。',translation:'I left ten minutes early so I wouldn’t be late.'},
   relatedTitle:'Purpose & habit family',
   related:[
    {ja:'〜ために',meaning:'in order to (volitional, same subject)'},
    {ja:'〜ようにする',meaning:'make an effort to…'},
    {ja:'〜ようになる',meaning:'come to be able to…'},
   ],
  },
  practiceLead:'Pick 〜ように for potential abilities, non-volitional states, V-ない prevention, or different subjects, and always keep the verb before ように non-past.',
 },

 G068:{
  id:'G068',
  strandLabel:'Conditions, Reasons & Purpose · Thanks To (おかげで)',
  meaning:{
   heading:'Credit the cause behind a good outcome with gratitude or relief.',
   lead:'Passed an exam **thanks to** your teacher, or enjoyed a sunny picnic **thanks to** great weather? Use ==〜おかげで==! It carries genuine **gratitude and relief**—and the cause doesn’t have to be a person; it can be medicine, an app, your own effort, or trouble that thankfully never happened!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Appreciated cause (Nの / な / plain)',
    leftJa:'先生[せんせい]の',
    leftSub:'Sensei’s guidance',
    bridgeJa:'==おかげで==',
    bridgeLabel:'“thanks to …”',
    rightLabel:'Clause 2 · GOOD outcome achieved',
    rightJa:'試験[しけん]に合格[ごうかく]できました。',
    rightSub:'I managed to pass the exam.',
   },
   breakdownTitle:'Sentence breakdown · cause + おかげで + positive outcome',
   tokens:[
    {ja:'先生[せんせい]の',role:'Cause (N + の)',literal:'Sensei’s'},
    {ja:'==おかげで==、',role:'Gratitude bridge (“thanks to”)',literal:'thanks to…',focus:true},
    {ja:'試験[しけん]に合格[ごうかく]できました',role:'Positive result',literal:'passed the exam'},
   ],
   contextSignals:['〜のおかげで (thanks to N)','〜たおかげで (thanks to doing…)','〜なかったおかげで (thankfully didn’t…)','おかげさまで (thanks to you)'],
  },
  formation:{
   heading:'Attach おかげで to plain forms, な-adjectives with な, or nouns with の.',
   lead:'Same links as 〜ため: **plain V / い-adj + **==おかげで==, **な-adj + **==なおかげで== (`静[しず]かなおかげで`), **noun + **==のおかげで== (`みんなのおかげで`). Negative causes work great whenever something bad didn’t happen (`雨[あめ]が==降[ふ]らなかったおかげで==` = “thanks to it not raining”)!',
   chainTitle:'(Plain V・い / な＋な / N＋の) + おかげで + Good Outcome',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'手伝[てつだ]ってくれた · 安[やす]い · 降[ふ]らなかった'},
    {form:'な-adj＋==な== / N＋==の==',label:'親切[しんせつ]な · 先生[せんせい]の · 薬[くすり]の'},
    {form:'==＋ おかげで==',label:'先生[せんせい]のおかげで · 降[ふ]らなかったおかげで',focus:true},
   ],
   tables:[
    {
     heading:'Connecting 〜おかげで with positive outcomes',
     headers:['Word class','Example sentence','Meaning'],
     rows:[
      {
       cells:['Noun (N＋の)','==みんなのおかげで==、イベントが大成功[だいせいこう]でした。','Thanks to everyone, the event was a huge success.'],
       jaCols:[1],
       badge:{text:'Needs の!',tone:'mint'},
      },
      {
       cells:['Verb (+)','早[はや]く==出発[しゅっぱつ]したおかげで==、いい席[せき]に座[すわ]れました。','Thanks to leaving early, we got great seats.'],
       jaCols:[1],
      },
      {
       cells:['Verb (−)','雨[あめ]が==降[ふ]らなかったおかげで==、外[そと]でバーベキューができました。','Thanks to it not raining, we could barbecue outside.'],
       jaCols:[1],
       badge:{text:'Neg → good!',tone:'sky'},
      },
      {
       cells:['な-adjective (＋な)','駅[えき]に近[ちか]くて==便利[べんり]なおかげで==、通勤[つうきん]がとても楽[らく]です。','Thanks to being close to the station and convenient, commuting is easy.'],
       jaCols:[1],
       badge:{text:'Needs な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜おかげで** always pairs with a **good, welcome outcome**! When the outcome is unfortunate or frustrating, switch to its opposite **〜せいで** (G069).',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]のスピーチ、本当[ほんとう]に上手[じょうず]でしたね！',translation:'Your Japanese speech was truly impressive!'},
    {speaker:'B',ja:'ありがとうございます。先生[せんせい]が何度[なんど]も発音[はつおん]を==直[なお]してくださったおかげで==す。',translation:'Thank you! It’s all thanks to Sensei correcting my pronunciation so many times.'},
   ],
  },
  examples:{
   heading:'A warm, gracious expression that brightens classrooms, workplaces, and daily conversations.',
   lead:'Also learn the polite greeting born from this pattern: **おかげさまで** (“Thanks to your kind support, I’m doing well”).',
   sentence:{
    label:'Sentence · Thanking a teacher for exam success',
    ja:'先生[せんせい]==のおかげで==、JLPT N4に合格[ごうかく]できました。',
    translation:'Thanks to Sensei, I passed JLPT N4.',
    note:'先生[せんせい] (noun) + の + おかげで + positive outcome (合格[ごうかく]できました).',
   },
   dialogue:{
    label:'Dialogue · Gracious reply about recovering from a cold',
    turns:[
     {speaker:'A',ja:'風邪[かぜ]はもう良[よ]くなりましたか。',translation:'Has your cold gotten better?'},
     {speaker:'B',ja:'はい、==おかげさまで==すっかり元気[げんき]になりました。もらった薬[くすり]==のおかげで==、すぐ熱[ねつ]が下[さ]がりました。',translation:'Yes, thanks to you I’m completely back to normal. Thanks to the medicine I got, my fever dropped right away.'},
    ],
    note:'おかげさまで is an essential polite response whenever someone asks how you’re doing.',
   },
   reading:{
    label:'Short reading · Crediting a daily listening habit',
    ja:'半年前[はんとしまえ]から、毎日[まいにち]十五分[じゅうごふん]ずつ日本語[にほんご]のポッドキャストを聞[き]いています。毎日[まいにち]==続[つづ]けたおかげで==、会話[かいわ]のスピードにだんだん慣[な]れてきました。また、親切[しんせつ]な友達[ともだち]が==いるおかげで==、楽[たの]しく勉強[べんきょう]を続[つづ]けられます。',
    translation:'For the past six months, I’ve listened to a Japanese podcast for fifteen minutes a day. Thanks to keeping it up daily, I’ve gradually gotten used to natural conversation speed. Plus, thanks to having kind friends, I can keep studying happily.',
    note:'続[つづ]けたおかげで (own effort) and いるおかげで (supportive friends).',
   },
   comparison:{
    heading:'Comparison · 〜おかげで (Gratitude) vs 〜せいで (Blame)',
    columns:[
     {label:'〜おかげで (Thanks to)',tone:'mint'},
     {label:'〜せいで (Because of / Blame)',tone:'sky'},
    ],
    rows:[
     {aspect:'Clause 2 outcome',cells:['**GOOD outcome** (gratitude / relief)','**BAD outcome** (complaint / regret)']},
     {aspect:'Front connections',cells:['Identical: plain V/い · な＋な · N＋の','Identical: plain V/い · な＋な · N＋の']},
     {aspect:'Example',ja:true,cells:['雨[あめ]が降[ふ]らなかった==おかげで==、晴[は]れた。','雨[あめ]が降[ふ]った==せいで==、試合[しあい]が中止[ちゅうし]だ。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns need の, な-adj need な before おかげで',
     wrong:'友達[ともだち]おかげで、いい部屋[へや]が見[み]つかりました。',
     right:'==友達[ともだち]のおかげで==、いい部屋[へや]が見[み]つかりました。',
     reason:'Insert **の** after nouns (`友達[ともだち]のおかげで`) and **な** after な-adjectives (`静[しず]かなおかげで`).',
    },
    {
     kind:'boundary',
     badge:'Never use 〜おかげで for undesirable outcomes!',
     wrong:'寝坊[ねぼう]したおかげで、飛行機[ひこうき]に乗[の]り遅[おく]れました。',
     right:'寝坊[ねぼう]した==せいで==、飛行機[ひこうき]に乗[の]り遅[おく]れました。',
     reason:'Missing a flight is an unfavorable outcome—use **〜せいで**, never 〜おかげで.',
    },
   ],
  },
  writing:{
   heading:'Credit someone, a good habit, or a stroke of luck behind a positive result using 〜おかげで!',
   prompt:'Write 1–2 sentences using Nのおかげで or V-たおかげで + a positive outcome.',
   starter:'（good cause Nの / V-た）==おかげで==、（positive outcome）。',
   aids:[
    {ja:'〜のおかげで',meaning:'thanks to …'},
    {ja:'手伝[てつだ]ってくれたおかげで',meaning:'thanks to helping'},
    {ja:'毎日[まいにち]練習[れんしゅう]したおかげで',meaning:'thanks to practicing daily'},
    {ja:'合格[ごうかく]できました',meaning:'managed to pass'},
    {ja:'間[ま]に合[あ]いました',meaning:'made it in time'},
   ],
   placeholder:'Write your grateful 〜おかげで sentence here…',
   rubric:[
    'Uses の after nouns and な after non-past affirmative な-adjectives.',
    'Connects to a genuinely welcome, positive outcome.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun',value:'N + ==のおかげで==',isJa:true},
    {key:'な-adj',value:'Stem + ==なおかげで==',isJa:true},
    {key:'V / い-adj',value:'Plain form + ==おかげで==',isJa:true},
    {key:'Sentence end',value:'〜おかげです (It’s thanks to…)',isJa:true},
   ],
   exceptionTitle:'Strictly for GOOD outcomes!',
   exceptionBody:'Negative causes are fine (**降[ふ]らなかったおかげで**) as long as the end result is good. For bad outcomes, switch to **〜せいで**.',
   reminder:{ja:'みんな==のおかげで==、無事[ぶじ]に終[お]わりました。',translation:'Thanks to everyone, it finished smoothly.'},
   relatedTitle:'Cause & result family',
   related:[
    {ja:'〜せいで',meaning:'because of (bad result)'},
    {ja:'〜ので',meaning:'since / because (calm neutral)'},
    {ja:'〜ため',meaning:'due to (formal)'},
   ],
  },
  practiceLead:'Use の for nouns and な for な-adjectives before おかげで, and confirm Clause 2 expresses a welcome, positive outcome.',
 },

 G069:{
  id:'G069',
  strandLabel:'Conditions, Reasons & Purpose · Blaming a Cause (せいで)',
  meaning:{
   heading:'Point to the cause behind an unwanted or disappointing outcome.',
   lead:'The direct opposite of 〜おかげで! When plans are canceled **because of** heavy rain, you couldn’t sleep **because of** loud construction, or you’re late **because of** your own slip-up, use ==〜せいで==! It carries a clear tone of **complaint, regret, or blame**—whether aimed at weather, someone else, or yourself.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Clause 1 · Culprit cause (Nの / な / plain)',
    leftJa:'工事[こうじ]の',
    leftSub:'Construction noise',
    bridgeJa:'==せいで==',
    bridgeLabel:'“because of (blame)”',
    rightLabel:'Clause 2 · BAD / frustrating outcome',
    rightJa:'全然[ぜんぜん]眠[ねむ]れませんでした。',
    rightSub:'I couldn’t sleep at all.',
   },
   breakdownTitle:'Sentence breakdown · culprit cause + せいで + unfavorable result',
   tokens:[
    {ja:'工事[こうじ]の',role:'Culprit (N + の)',literal:'construction'},
    {ja:'==せいで==、',role:'Blame / complaint bridge',literal:'because of (fault)',focus:true},
    {ja:'全然[ぜんぜん]眠[ねむ]れませんでした',role:'Unfavorable result',literal:'couldn’t sleep at all'},
   ],
   contextSignals:['〜のせいで (because of N)','〜たせいで (because of doing…)','自分[じぶん]のせいで (my fault)','〜せいだ (It’s because of…)'],
  },
  formation:{
   heading:'Attach せいで to plain forms, な-adjectives with な, or nouns with の.',
   lead:'Identical grammar connections to G068: **plain V / い-adj + **==せいで==, **な-adj + **==なせいで== (`不便[ふべん]なせいで`), **noun + **==のせいで== (`台風[たいふう]のせいで`). Put at the end of a sentence as ==〜せいだ / 〜せいです== to name the culprit (`寝不足[ねぶそく]のせいです` = “It’s because of lack of sleep”).',
   chainTitle:'(Plain V・い / な＋な / N＋の) + せいで + Bad Outcome',
   chainKind:'formula',
   steps:[
    {form:'Plain V / い-adj',label:'降[ふ]った · 暑[あつ]い · 忘[わす]れた'},
    {form:'な-adj＋==な== / N＋==の==',label:'不便[ふべん]な · 工事[こうじ]の · 自分[じぶん]の'},
    {form:'==＋ せいで==',label:'工事[こうじ]のせいで · 暑[あつ]いせいで',focus:true},
   ],
   tables:[
    {
     heading:'Connecting 〜せいで with unfavorable outcomes',
     headers:['Word class','Example sentence','Meaning'],
     rows:[
      {
       cells:['Noun (N＋の)','==台風[たいふう]のせいで==、旅行[りょこう]が中止[ちゅうし]になった。','Because of the typhoon, our trip was canceled.'],
       jaCols:[1],
       badge:{text:'Needs の!',tone:'mint'},
      },
      {
       cells:['Verb (plain V)','昨日[きのう]遅[おそ]くまで==起[お]きていたせいで==、今日[きょう]は頭[あたま]が痛[いた]い。','Because I stayed up late last night, my head aches today.'],
       jaCols:[1],
      },
      {
       cells:['い-adjective','最近[さいきん]==暑[あつ]いせいで==、食欲[しょくよく]がないんです。','Because it’s been so hot lately, I have no appetite.'],
       jaCols:[1],
      },
      {
       cells:['な-adjective (＋な)','交通[こうつう]が==不便[ふべん]なせいで==、お客[きゃく]さんが少[すく]ない。','Because transit is inconvenient, there are few customers.'],
       jaCols:[1],
       badge:{text:'Needs な!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key etiquette rule:** Because **〜せいで** sounds **blaming and emotional**, **NEVER use it in official public notices or formal business apologies**. In professional settings, switch to **〜ため** or **〜ので** to stay objective and polite!',
   qa:[
    {speaker:'A',ja:'今日[きょう]、ずいぶん疲[つか]れた顔[かお]をしていますね。大丈夫[だいじょうぶ]ですか。',translation:'You look really worn out today. Are you okay?'},
    {speaker:'B',ja:'昨日[きのう]の夜[よる]、近所[きんじょ]の工事[こうじ]==のせいで==よく眠[ねむ]れなかったんです。',translation:'I couldn’t sleep well last night because of nearby construction.'},
   ],
  },
  examples:{
   heading:'Natural for venting about traffic, weather, noise, or owning up to your own slip-ups.',
   lead:'Saying **私[わたし]のせいで** (“because of my mistake”) is a sincere, everyday way to take responsibility among friends.',
   sentence:{
    label:'Sentence · Complaining about noise',
    ja:'近所[きんじょ]の工事[こうじ]==のせいで==、全然[ぜんぜん]眠[ねむ]れませんでした。',
    translation:'Because of the nearby construction, I couldn’t sleep at all.',
    note:'工事[こうじ] (noun) + の + せいで + negative outcome (眠[ねむ]れませんでした).',
   },
   dialogue:{
    label:'Dialogue · Owning up to a wrong turn',
    turns:[
     {speaker:'A',ja:'ごめん！私[わたし]が地図[ちず]を==間違[まちが]えたせいで==、遠回[とおまわ]りになっちゃった。',translation:'Sorry! Because I misread the map, we ended up taking a huge detour.'},
     {speaker:'B',ja:'気[き]にしないで！きれいな公園[こうえん]が見[み]られたからよかったよ。',translation:'Don’t sweat it! We got to see a lovely park, so it worked out.'},
    ],
    note:'Blaming yourself with 〜たせいで feels honest and warm among friends.',
   },
   reading:{
    label:'Short reading · One unlucky morning',
    ja:'今日[きょう]は朝[あさ]からついていませんでした。目覚[めざ]まし時計[どけい]の電池[でんち]が==切[き]れていたせいで==、三十分[さんじゅっぷん]も寝坊[ねぼう]してしまいました。さらに、大雨[おおあめ]==のせいで==バスが遅[おく]れ、会社[かいしゃ]に着[つ]いたのは始業[しぎょう]ぎりぎりでした。',
    translation:'Today wasn’t my day from the start. Because my alarm clock batteries had died, I overslept by thirty minutes. On top of that, because of heavy rain the bus was delayed, and I reached the office barely in time.',
    note:'切[き]れていたせいで (verb) and 大雨[おおあめ]のせいで (noun) string together a run of bad luck.',
   },
   comparison:{
    heading:'Comparison · 〜せいで vs 〜おかげで vs 〜ため',
    columns:[
     {label:'〜せいで',tone:'mint'},
     {label:'〜おかげで',tone:'sky'},
     {label:'〜ため',tone:'sand'},
    ],
    rows:[
     {aspect:'Speaker attitude',cells:['**Complaint / blame** (bad result)','**Gratitude / relief** (good result)','**Neutral / formal** (notices, news)']},
     {aspect:'Fits official notices?',cells:['**No!** (sounds blaming)','Rare (only thanks)','**Yes, ideal!**']},
     {aspect:'Example',ja:true,cells:['雨[あめ]==のせいで==中止[ちゅうし]になった。','晴[は]れた==おかげで==楽[たの]しかった。','雨天[うてん]==のため==中止[ちゅうし]いたします。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Nouns need の, な-adj need な before せいで',
     wrong:'渋滞[じゅうたい]せいで、会議[かいぎ]に遅[おく]れました。',
     right:'==渋滞[じゅうたい]のせいで==、会議[かいぎ]に遅[おく]れました。',
     reason:'Nouns require **の** (`渋滞[じゅうたい]のせいで`) and な-adjectives require **な** (`不便[ふべん]なせいで`).',
    },
    {
     kind:'boundary',
     badge:'Never use 〜せいで for happy outcomes!',
     wrong:'天気[てんき]がよかったせいで、写真[しゃしん]がきれいに撮[と]れました。',
     right:'天気[てんき]がよかった==おかげで==、写真[しゃしん]がきれいに撮[と]れました。',
     reason:'Great photos are a happy outcome—use **〜おかげで**, never 〜せいで.',
    },
   ],
  },
  writing:{
   heading:'Describe a small mishap or annoyance that messed up your plans using 〜せいで!',
   prompt:'Write 1–2 sentences using Nのせいで or V-たせいで + an undesirable result.',
   starter:'（culprit Nの / V-た）==せいで==、（bad outcome）。',
   aids:[
    {ja:'雨[あめ]のせいで',meaning:'because of the rain'},
    {ja:'寝坊[ねぼう]したせいで',meaning:'because I overslept'},
    {ja:'渋滞[じゅうたい]のせいで',meaning:'because of traffic'},
    {ja:'暑[あつ]いせいで',meaning:'because of the heat'},
    {ja:'遅[おく]れてしまいました',meaning:'ended up late'},
   ],
   placeholder:'Write your 〜せいで sentence here…',
   rubric:[
    'Uses の after nouns and な after non-past affirmative な-adjectives.',
    'Pairs with a genuinely negative or frustrating outcome.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Noun',value:'N + ==のせいで==',isJa:true},
    {key:'な-adj',value:'Stem + ==なせいで==',isJa:true},
    {key:'V / い-adj',value:'Plain form + ==せいで==',isJa:true},
    {key:'Sentence end',value:'〜せいだ / 〜せいです (It’s because of…)',isJa:true},
   ],
   exceptionTitle:'Bad outcomes only—not for formal notices!',
   exceptionBody:'Strictly for undesirable results. In official announcements or business reports, switch to **〜ため** or **〜ので**.',
   reminder:{ja:'台風[たいふう]==のせいで==、飛行機[ひこうき]が欠航[けっこう]になりました。',translation:'Because of the typhoon, the flight was canceled.'},
   relatedTitle:'Cause & result family',
   related:[
    {ja:'〜おかげで',meaning:'thanks to (good result)'},
    {ja:'〜ため',meaning:'due to (formal)'},
    {ja:'〜ので',meaning:'since / because (calm)'},
   ],
  },
  practiceLead:'Use の for nouns and な for な-adjectives before せいで, verify the outcome is undesirable, and switch to 〜ため in formal notices.',
 },

 G070:{
  id:'G070',
  strandLabel:'Information & Sentence Structure · Even So (それでも)',
  meaning:{
   heading:'Acknowledge an obstacle, then open a new sentence showing the result holds.',
   lead:'The work is tough and the rain is pouring—**“Even so, I won’t give up!”** The connector ==それでも== stands boldly at the **start of a new sentence** to flip expectations from Sentence 1 and spotlight **grit, determination, or an unexpected outcome**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Sentence 1 · Obstacle / Tough reality (ends with 。)',
    leftJa:'何度[なんど]も失敗[しっぱい]しました。',
    leftSub:'I failed many times.',
    bridgeJa:'==それでも==',
    bridgeLabel:'“even so”',
    rightLabel:'Sentence 2 · Resolve / Outcome holds anyway',
    rightJa:'あきらめずに続[つづ]けました。',
    rightSub:'I kept going without giving up.',
   },
   breakdownTitle:'Sentence breakdown · Sentence 1 。 + それでも、 + Sentence 2',
   tokens:[
    {ja:'何度[なんど]も失敗[しっぱい]しました。',role:'Sentence 1 (obstacle)',literal:'failed over and over.'},
    {ja:'==それでも==、',role:'Expectation-flipping connector',literal:'even so,',focus:true},
    {ja:'あきらめずに続[つづ]けました',role:'Sentence 2 (perseverance)',literal:'kept going without quitting'},
   ],
   contextSignals:['〜。それでも、〜','〜ました。それでも〜','それで (watch the difference!)','でも / しかし (general contrast)'],
  },
  formation:{
   heading:'End Sentence 1 with a period, then open Sentence 2 with それでも.',
   lead:'Never glue ==それでも== mid-sentence without a period (`雨[あめ]が降[ふ]ったそれでも行[い]った` ×)! **それでも** is a **sentence-initial conjunction** (`接続詞[せつぞくし]`): end Sentence 1 (`。`) → start Sentence 2 (`==それでも==、〜`)—or use it to start your reply in a dialogue!',
   chainTitle:'Sentence 1 (obstacle) 。 → それでも、 + Sentence 2 (holds anyway)',
   chainKind:'formula',
   steps:[
    {form:'Sentence 1 ends (。)',label:'Obstacle / difficult fact'},
    {form:'==それでも==、',label:'“Even so…” (new sentence!)',focus:true},
    {form:'Sentence 2',label:'Action or result defying expectation'},
   ],
   tables:[
    {
     heading:'One-character trap! それでも vs それで vs それから',
     headers:['Connector','Meaning','Logical flow','Example'],
     rows:[
      {
       cells:['==それでも==','**Even so / Still**','**Opposite** (keeps going despite obstacle)','高[たか]かったです。==それでも==買[か]いました。'],
       jaCols:[0,3],
       badge:{text:'G070 focus',tone:'mint'},
      },
      {
       cells:['それで','**So / Because of that**','**Same direction** (expected consequence)','雨[あめ]が降[ふ]りました。それで中止[ちゅうし]になりました。'],
       jaCols:[0,3],
       badge:{text:'Watch out!',tone:'sand'},
      },
      {
       cells:['それから','**And then / Also**','**Sequence / addition**','買[か]い物[もの]をしました。それから帰[かえ]りました。'],
       jaCols:[0,3],
      },
     ],
    },
   ],
   constraintNote:'**Classic JLPT N4 trap:** One single character **も** (`それで` vs `それでも`) flips the logic 180°! When Sentence 2 is the **expected result** (“It rained. So we stayed home”), use **それで / だから**. When Sentence 2 **defies the obstacle** (“It rained. Even so, we went”), use **それでも**!',
   qa:[
    {speaker:'A',ja:'日本語[にほんご]の漢字[かんじ]は覚[おぼ]えるのが大変[たいへん]ですよね。',translation:'Japanese kanji are really hard to memorize, aren’t they?'},
    {speaker:'B',ja:'ええ、難[むずか]しいです。==それでも==、毎日[まいにち]少[すこ]しずつ書[か]くのが楽[たの]しいんです。',translation:'Yes, they’re tough. Even so, practicing a little every day is fun.'},
   ],
  },
  examples:{
   heading:'A prime reading-comprehension signpost in JLPT N4—often marking the writer’s main point or grit.',
   lead:'Whenever you spot **それでも** in a reading passage, pay close attention: the sentence right after it almost always reveals the **author’s true stance or final decision**!',
   sentence:{
    label:'Sentence · Persevering through setbacks',
    ja:'何度[なんど]も失敗[しっぱい]しました。==それでも==、あきらめずに続[つづ]けました。',
    translation:'I failed many times. Even so, I kept going without giving up.',
    note:'Sentence 1 ends with a period (。), and それでも launches Sentence 2 against expectations.',
   },
   dialogue:{
    label:'Dialogue · Pushing back gently on a friend’s concern',
    turns:[
     {speaker:'A',ja:'その店[みせ]、駅[えき]から二十分[にじゅっぷん]も歩[ある]くんだよ。遠[とお]くない？',translation:'That shop is a 20-minute walk from the station. Isn’t it too far?'},
     {speaker:'B',ja:'==それでも==行[い]く価値[かち]があるよ！焼[や]きたてのパンが本当[ほんとう]においしいんだ。',translation:'Even so, it’s totally worth going! Their fresh-baked bread is amazing.'},
    ],
    note:'それでも also opens a speaker’s turn cleanly in response to someone else’s point.',
   },
   reading:{
    label:'Short reading · Adjusting to life abroad',
    ja:'日本[にほん]に来[き]たばかりのころは、言葉[ことば]がうまく通[つう]じなくて寂[さび]しい日[ひ]もありました。==それでも==、近所[きんじょ]の人[ひと]に挨拶[あいさつ]を続[つづ]けたり、地域[ちいき]の行事[ぎょうじ]に参加[さんか]したりしました。そのおかげで、今[いま]はたくさん友達[ともだち]ができました。',
    translation:'When I first arrived in Japan, there were lonely days when I couldn’t make myself understood well. Even so, I kept greeting my neighbors and joining community events. Thanks to that, I have made lots of friends now.',
    note:'それでも pivots the story from struggle to active perseverance.',
   },
   comparison:{
    heading:'Comparison · それでも vs 〜ても vs それで',
    columns:[
     {label:'それでも (New sentence)',tone:'mint'},
     {label:'〜ても (One sentence)',tone:'sky'},
     {label:'それで (Expected result)',tone:'sand'},
    ],
    rows:[
     {aspect:'Position',cells:['**Starts Sentence 2** after `。`','**Links 2 clauses** inside 1 sentence','**Starts Sentence 2** after `。`']},
     {aspect:'Logic direction',cells:['**Reverses** Sentence 1','**Reverses** Clause 1','**Follows** Sentence 1 naturally']},
     {aspect:'Example',ja:true,cells:['雨[あめ]だ。==それでも==行[い]く。','雨[あめ]==でも==行[い]く。','雨[あめ]だ。==それで==やめた。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not stick それでも mid-sentence without a period',
     wrong:'テストは難[むずか]しかったそれでも合格[ごうかく]しました。',
     right:'テストは難[むずか]しかったです。==それでも==、合格[ごうかく]しました。',
     reason:'それでも is a sentence-initial connector—close Sentence 1 with `。`, then begin with **それでも** (or use `難[むずか]しかったですが` in one sentence).',
    },
    {
     kind:'boundary',
     badge:'Mixing up それでも (even so) vs それで (therefore)',
     wrong:'朝[あさ]から熱[ねつ]がありました。それでも会社[かいしゃ]を休[やす]みました。',
     right:'朝[あさ]から熱[ねつ]がありました。==それで==会社[かいしゃ]を休[やす]みました。',
     reason:'Having a fever and taking sick leave is an expected consequence—use **それで / だから**! (`それでも` would fit only if they went to work **despite** the fever.)',
    },
   ],
  },
  writing:{
   heading:'Write a two-sentence story of perseverance (Sentence 1 hurdle + それでも + Sentence 2 outcome)!',
   prompt:'Write two sentences separated by a period: Sentence 1 states an obstacle, Sentence 2 opens with それでも.',
   starter:'（obstacle sentence）。==それでも==、（decision / outcome that defied it）。',
   aids:[
    {ja:'大変[たいへん]でした。',meaning:'it was tough.'},
    {ja:'雨[あめ]が降[ふ]っていました。',meaning:'it was raining.'},
    {ja:'それでも、',meaning:'even so,'},
    {ja:'あきらめませんでした',meaning:'did not give up'},
    {ja:'続[つづ]けました',meaning:'kept going'},
   ],
   placeholder:'Write your two-sentence それでも story here…',
   rubric:[
    'Places それでも at the start of a new sentence after a period (。).',
    'Sentence 2 genuinely pushes back against the obstacle in Sentence 1.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Position',value:'Sentence 1 。 + ==それでも==、 + Sentence 2',isJa:true},
    {key:'Meaning',value:'“Even so / Still / All the same”'},
    {key:'vs それで',value:'それで = so (expected) · ==それでも== = even so (opposite)'},
    {key:'In 1 sentence',value:'Use 〜ても / 〜が / 〜のに'},
   ],
   exceptionTitle:'Watch that single も!',
   exceptionBody:'**それで** = logical consequence. **それでも** = holding firm against an obstacle. Always start a new sentence after `。`!',
   reminder:{ja:'道[みち]はとても遠[とお]いです。==それでも==、歩[ある]いて行[い]きます。',translation:'It’s a very long way. Even so, I will walk there.'},
   relatedTitle:'Discourse connector family',
   related:[
    {ja:'それで',meaning:'so / because of that'},
    {ja:'〜ても',meaning:'even if (1 sentence)'},
    {ja:'しかし / でも',meaning:'however / but'},
   ],
  },
  practiceLead:'Place それでも at the start of a new sentence after a period to reverse expectations, and keep it distinct from cause-effect それで.',
 },
};
