export default {
 G134:{
  id:'G134',
  strandLabel:'Information & Sentence Structure · Logical Expectation (はずだ)',
  meaning:{
   heading:'Express a logical expectation backed by evidence, schedules, or facts.',
   lead:'Your parcel was sent by express courier two days ago, so **it should arrive today**! Or you know Tanaka’s train schedule, so **he ought to be at the station by now**! A confident expectation grounded in **objective evidence or reasoning** uses ==〜はずだ== (**はずですよ**)!',
   beforeAfter:{
    beforeLabel:'Casual guess without strong objective evidence (〜と思います)',
    beforeText:'荷物[にもつ]は今日[きょう]届[とど]くと思[おも]います。',
    beforeIsJapanese:true,
    beforeSub:'I think the package will arrive today.',
    afterLabel:'Logical expectation backed by evidence/schedule (はずだ)',
    afterJa:'二日前[ふつかまえ]に送[おく]ったので、荷物[にもつ]は今日[きょう]==届[とど]くはずです==。',
    afterSub:'Since it was sent two days ago, the package should logically arrive today.',
   },
   breakdownTitle:'Breakdown · objective reason + noun-modifying clause + はずだ',
   tokens:[
    {ja:'二日前[ふつかまえ]に送[おく]ったので、',role:'Evidence / logical basis',literal:'since sent two days ago'},
    {ja:'今日[きょう]届[とど]く',role:'Noun-modifying form',literal:'arrive today'},
    {ja:'==はずです==',role:'Expected by logic',literal:'ought to be so',focus:true},
   ],
   contextSignals:['V普通形[ふつうけい]＋はずだ','な-adj＋な＋はずだ','N＋の＋はずだ (never だ!)','NOT moral advice!'],
  },
  formation:{
   heading:'Attach はずだ to plain forms, な-adjectives with な, or nouns with の.',
   lead:'Because **はず** functions as a **formal noun** (“an expected outcome”), whatever precedes it follows standard noun-modification rules 100%: **V普通形[ふつうけい]** (`届[とど]く==はずだ==`, `着[つ]いた==はずだ==`), **い-adj** (`おいしい==はずだ==`), **な-adj + **==な== (`静[しず]か==なはずだ==`), and **Noun + **==の== (`休[やす]み==のはずだ==`)! Never put `だ` or polite `ます/です` before `はず`!',
   chainTitle:'(V普通形 / い-adj / な-adj＋な / N＋の) + はずだ / はずです',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'届[とど]く · 着[つ]いた · 安[やす]い (no ます/です!)'},
    {form:'な-adj + ==な== · Noun + ==の==',label:'静[しず]かな · 休[やす]みの (NEVER だ!)'},
    {form:'==＋ はずだ / はずです==',label:'Should logically hold from evidence',focus:true},
   ],
   tables:[
    {
     heading:'Complete connection table for 〜はずだ (watch な and の!)',
     headers:['Word type','Example sentence','Connection rule'],
     rows:[
      {
       cells:['Verb (普通形[ふつうけい])','約束[やくそく]したから、彼[かれ]はもうすぐ==来[く]るはずです==。','Past works too: `もう着[つ]いたはずです` (should have arrived).'],
       jaCols:[1],
       badge:{text:'V普通形',tone:'mint'},
      },
      {
       cells:['い-adjective','ここは人気[にんき]の店[みせ]なので、==おいしいはずです==。','Attaches directly with no `だ`.'],
       jaCols:[1],
       badge:{text:'い-adj',tone:'mint'},
      },
      {
       cells:['な-adjective (+ ==な==)','住宅街[じゅうたくがい]だから、夜[よる]は==静[しず]かなはずです==。','Must take **な** (never `静[しず]かだはず` ×)!'],
       jaCols:[1],
       badge:{text:'Keep な!',tone:'sky'},
      },
      {
       cells:['Noun (+ ==の==)','今日[きょう]は月曜日[げつようび]なので、美術館[びじゅつかん]は==休[やす]みのはずです==。','Must take **の** (never `休[やす]みだはず` ×)!'],
       jaCols:[1],
       badge:{text:'Keep の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Watch the English “should” trap!** Although `〜はずだ` translates as “should,” it is **NEVER moral advice or obligation**! Never say `もっと勉強[べんきょう]するはずです` to mean “You should study harder” (use **〜たほうがいい** or **〜なければなりません**)! Also note past **〜はずだった** = “was supposed to (but didn’t turn out that way)”!',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さん、まだ会議室[かいぎしつ]にいませんね。',translation:'Wait, Yamada-san isn’t in the meeting room yet.'},
    {speaker:'B',ja:'さっき駅[えき]に着[つ]いたと連絡[れんらく]があったから、もうすぐ==来[く]るはずですよ==。',translation:'He just texted that he reached the station, so he should be here any minute.'},
   ],
  },
  examples:{
   heading:'Everyday go-to for verifying schedules, tracking deliveries, checking memory, and making reasoned deductions.',
   lead:'Watch for the disappointed past frame **〜はずだったのに** (“was supposed to…, yet!”): `今日[きょう]は晴[は]れるはずだったのに、雨[あめ]が降[ふ]ってきた` = “It was supposed to be sunny today, yet it started raining!”',
   sentence:{
    label:'Sentence · Deducing where your keys are from memory',
    ja:'さっき机[つくえ]の上[うえ]に置[お]いたので、鍵[かぎ]はここに==あるはずです==。',
    translation:'Since I put them on the desk a moment ago, the keys should be right here.',
    note:'ある (dictionary form) + はずです deduces location from a concrete recent action.',
   },
   dialogue:{
    label:'Dialogue · Deducing a friend’s English skill from experience',
    turns:[
     {speaker:'A',ja:'この英語[えいご]のメール、ケンさんに聞[き]いてみようかな。',translation:'Maybe I’ll ask Ken about this English email.'},
     {speaker:'B',ja:'いいね！ケンさんはロンドンに三年[さんねん]住[す]んでいたから、英語[えいご]が==上手[じょうず]なはず==だよ。',translation:'Great idea! Ken lived in London for three years, so his English should be great.'},
    ],
    note:'上手[じょうず]な (な-adj + な!) + はずだよ backed by his three years in London.',
   },
   reading:{
    label:'Short reading · Planning a coworker’s birthday surprise',
    ja:'今日[きょう]は鈴木[すずき]さんの誕生日[たんじょうび]です。五時[ごじ]に会議[かいぎ]が終[お]わる==はず==なので、その前[まえ]にみんなでケーキを準備[じゅんび]しておきました。鈴木[すずき]さんは甘[あま]いものが大好[だいす]きなので、きっと==喜[よろこ]ぶはずです==。今[いま]のところ、まだ計画[けいかく]には気[き]づいていない==はず==です。',
    translation:'Today is Suzuki-san’s birthday. Since the meeting is supposed to end at five, everyone prepared a cake beforehand. Because Suzuki-san loves sweets, they should definitely be delighted. So far, they shouldn’t have noticed our plan yet.',
    note:'終[お]わるはず (schedule), 喜[よろこ]ぶはずです (known preference), and 気[き]づいていないはず (current state).',
   },
   comparison:{
    heading:'Comparison · 〜はずだ (Evidence) vs 〜たほうがいい (Advice) vs 〜だろう (General guess)',
    columns:[
     {label:'〜はずだ (G134)',tone:'mint'},
     {label:'〜たほうがいい (Advice)',tone:'sky'},
     {label:'〜だろう (Guess)',tone:'sand'},
    ],
    rows:[
     {aspect:'Basis',cells:['**Objective evidence, schedules, rules, facts**','**Recommendation / advice** to listener','**General conjecture** (even without hard proof)']},
     {aspect:'Example',ja:true,cells:['もう駅[えき]に==着[つ]いたはずだ==。','早[はや]く==帰[かえ]ったほうがいい==。','明日[あした]は==晴[は]れるだろう==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use の for nouns and な for な-adjectives before はず (NEVER だ)!',
     wrong:'今日[きょう]は祝日[しゅくじつ]だから、銀行[ぎんこう]は休[やす]みだはずです。',
     right:'今日[きょう]は祝日[しゅくじつ]だから、銀行[ぎんこう]は==休[やす]みのはずです==。',
     reason:'`はず` behaves as a noun—nouns require **の** (`休[やす]みのはず`) and な-adjectives require **な** (`静[しず]かなはず`), never `だ`!',
    },
    {
     kind:'boundary',
     badge:'Never use 〜はずだ to give advice—use 〜たほうがいい!',
     wrong:'風邪[かぜ]をひいているから、今日[きょう]は早[はや]く寝[ね]るはずですよ。',
     right:'風邪[かぜ]をひいているから、今日[きょう]は早[はや]く==寝[ね]たほうがいい==ですよ。',
     reason:'`〜はずだ` expresses logical expectation, never advice! To recommend going to bed early, use **寝[ね]たほうがいい**.',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 logical expectations backed by a schedule, rule, or fact using 〜はずです!',
   prompt:'Write 1–2 sentences using （reason）ので / から + （V普通形[ふつうけい] / い-adj / な-adjな / Nの）+ はずです.',
   starter:'（evidence / reason）ので、（logical expectation）==はずです==。',
   aids:[
    {ja:'届[とど]くはずです',meaning:'should arrive'},
    {ja:'間[ま]に合[あ]うはずです',meaning:'should make it in time'},
    {ja:'静[しず]かなはずです',meaning:'should be quiet'},
    {ja:'休[やす]みのはずです',meaning:'should be closed/off'},
    {ja:'大丈夫[だいじょうぶ]なはずです',meaning:'should be fine'},
   ],
   placeholder:'Write your logical expectation with 〜はずです…',
   rubric:[
    'Uses accurate noun-modifying forms (N＋の, な-adj＋な, plain V without ます/です).',
    'Expresses an evidence-based expectation rather than moral advice.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==はずだ / はずです==',isJa:true},
    {key:'な-adj / N',value:'な-adj＋==な== · N＋==の== + ==はずだ== (NEVER だ!)',isJa:true},
    {key:'Unmet past',value:'〜==はずだった==のに (was supposed to, yet…)',isJa:true},
    {key:'Not advice!',value:'For “you should (do X)”, use ==〜たほうがいい==!'},
   ],
   exceptionTitle:'Use の & な, never だ and never advice!',
   exceptionBody:'`休[やす]みのはずだ` ✓ · `静[しず]かなはずだ` ✓ · `休[やす]みだはずだ` ×. Always grounded in objective evidence!',
   reminder:{ja:'十分[じゅっぷん]前[まえ]に出[で]たから、もうすぐ==着[つ]くはずです==。',translation:'Since they left ten minutes ago, they should arrive very soon.'},
   relatedTitle:'Expectation & deduction family',
   related:[
    {ja:'〜はずがない',meaning:'logically impossible (G135)'},
    {ja:'〜にちがいない',meaning:'must surely be (N3)'},
    {ja:'〜たほうがいい',meaning:'advice / recommendation'},
   ],
  },
  practiceLead:'Use V普通形[ふつうけい], い-adj, な-adj＋な, or N＋の before はずだ to express logical expectations grounded in facts or schedules—never for advice.',
 },

 G135:{
  id:'G135',
  strandLabel:'Information & Sentence Structure · Ruling Out Possibility (はずがない)',
  meaning:{
   heading:'Firmly rule out a possibility that contradicts known facts or logic.',
   lead:'The sharp negative twin of G134 (`〜はずだ`)! Someone claims a 1,000-yen designer watch is genuine, or that your most diligent friend forgot an important meeting? Based on clear facts you know, rule it out decisively with ==〜はずがない== (**はずがありません**) — “There’s logically no way that’s true!”',
   beforeAfter:{
    beforeLabel:'Soft personal doubt',
    beforeText:'彼[かれ]が約束[やくそく]を忘[わす]れるとは思[おも]いません。',
    beforeIsJapanese:true,
    beforeSub:'I don’t think he’ll forget our appointment.',
    afterLabel:'Firmly ruling out the possibility on logical grounds (はずがない)',
    afterJa:'まじめな彼[かれ]が約束[やくそく]を==忘[わす]れるはずがありません==。',
    afterSub:'Someone as conscientious as him couldn’t possibly forget our appointment!',
   },
   breakdownTitle:'Breakdown · known fact + noun-modifying clause + はずがない',
   tokens:[
    {ja:'まじめな彼[かれ]が',role:'Logical basis (fact)',literal:'conscientious as he is'},
    {ja:'約束[やくそく]を忘[わす]れる',role:'Noun-modifying form',literal:'forget the promise'},
    {ja:'==はずがありません==',role:'Logically impossible',literal:'there is no way',focus:true},
   ],
   contextSignals:['V普通形[ふつうけい]＋はずがない','な-adj＋な＋はずがない','N＋の＋はずがない','そんなはずがない！(No way!)'],
  },
  formation:{
   heading:'Attach はずがない to plain forms, な-adjectives with な, or nouns with の.',
   lead:'Because it attaches to the same formal noun `はず`, the rules match G134 word-for-word: **V普通形[ふつうけい]** (`できる==はずがない==`, `知[し]っている==はずがない==`), **い-adj** (`安[やす]い==はずがない==`), **な-adj + **==な== (`簡単[かんたん]==なはずがない==`), and **Noun + **==の== (`本物[ほんもの]==のはずがない==`)! Never use `だ` or polite `ます/です` before `はずがない`!',
   chainTitle:'(V普通形 / い-adj / な-adj＋な / N＋の) + はずがない / はずがありません',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'忘[わす]れる · 来[く]る · 高[たか]い (no ます/です!)'},
    {form:'な-adj + ==な== · Noun + ==の==',label:'簡単[かんたん]な · 本物[ほんもの]の (NEVER だ!)'},
    {form:'==＋ はずがない / はずがありません==',label:'Cannot possibly be true by logic',focus:true},
   ],
   tables:[
    {
     heading:'Examples of 〜はずがない across word classes',
     headers:['Word type','Example sentence','Logical basis'],
     rows:[
      {
       cells:['Verb (普通形[ふつうけい])','昨日[きのう]始[はじ]めたばかりだから、まだ==話[はな]せるはずがない==。','Just started yesterday → can’t speak fluently yet.'],
       jaCols:[1],
       badge:{text:'V普通形',tone:'mint'},
      },
      {
       cells:['い-adjective','あんなに時間[じかん]をかけたのだから、==悪[わる]いはずがない==。','Put so much care into it → can’t possibly be bad.'],
       jaCols:[1],
       badge:{text:'い-adj',tone:'mint'},
      },
      {
       cells:['な-adjective (+ ==な==)','N1の試験[しけん]がそんなに==簡単[かんたん]なはずがない==。','JLPT N1 → can’t be that easy (keep **な**!).'],
       jaCols:[1],
       badge:{text:'Keep な!',tone:'sky'},
      },
      {
       cells:['Noun (+ ==の==)','千円[せんえん]で売[う]っていたなんて、==本物[ほんもの]のはずがない==。','Sold for ¥1,000 → can’t possibly be authentic (keep **の**!).'],
       jaCols:[1],
       badge:{text:'Keep の!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two key usage & politeness limits:** **(1)** Never use `〜はずがない` for **mere wishful thinking without evidence** (“I hope it doesn’t rain” without checking the forecast!). **(2)** Because it sounds emphatic and dismissive, **avoid saying `〜はずがありません` straight to a boss, teacher, or customer to contradict them**—soften it with `もう少[すこ]し確認[かくにん]してみます`!',
   qa:[
    {speaker:'A',ja:'ねえ、この時計[とけい]、駅[えき]の前[まえ]で五百円[ごひゃくえん]だったんだ。有名[ゆうめい]ブランドだよ！',translation:'Hey, this watch was only 500 yen in front of the station. Famous brand too!'},
    {speaker:'B',ja:'五百円[ごひゃくえん]？そんな安[やす]い値段[ねだん]で==本物[ほんもの]のはずがない==よ！',translation:'500 yen? At a price that cheap, there’s no way it’s real!'},
   ],
  },
  examples:{
   heading:'Punchy and natural for dismissing wild rumors, vouching for a friend, and expressing disbelief (`そんなはずがない！`).',
   lead:'Notice the contrast between **〜ないはずだ** (“should not…”, G134 inner negation) and **〜はずがない** (“there is no way…”, G135)—**はずがない** is far stronger and more emphatic!',
   sentence:{
    label:'Sentence · Logically sure someone couldn’t know a secret',
    ja:'誰[だれ]にも話[はな]していないから、彼[かれ]がその秘密[ひみつ]を==知[し]っているはずがない==。',
    translation:'Since I haven’t told anyone, there’s no way he knows that secret.',
    note:'知[し]っている (V普通形[ふつうけい]) + はずがない rules out the possibility logically.',
   },
   dialogue:{
    label:'Dialogue · Reacting to a supposedly missing file',
    turns:[
     {speaker:'A',ja:'あれ、パソコンのファイルが消[き]えちゃったみたい…。',translation:'Huh, looks like the computer file disappeared…. '},
     {speaker:'B',ja:'えっ、そんな==はずがない==よ！さっき保存[ほぞん]ボタンを押[お]したから、別[べつ]のフォルダに入[はい]っているはずだよ。',translation:'Wait, no way! I hit Save just a minute ago, so it should be in another folder.'},
    ],
    note:'そんなはずがないよ (“No way / that can’t be right!”) is an everyday staple!',
   },
   reading:{
    label:'Short reading · Spotting a billing error at the supermarket',
    ja:'スーパーで買[か]い物[もの]をしてレシートを見[み]ると、合計[ごうけい]が五千円[ごせんえん]になっていました。パンと牛乳[ぎゅうにゅう]と野菜[やさい]しか買[か]っていないのに、そんなに==高[たか]いはずがありません==。よく確認[かくにん]すると、店員[てんいん]さんがリンゴの値段[ねだん]を二回[にかい]打[う]っていました。丁寧[ていねい]に伝[つた]えて直[なお]してもらいました。',
    translation:'After shopping at the supermarket, I checked my receipt and saw a total of 5,000 yen. I had only bought bread, milk, and vegetables—there was no way it could be that expensive. Looking closely, the cashier had rung up the apples twice. I pointed it out politely and had it fixed.',
    note:'高[たか]いはずがありません is backed by the concrete evidence of a small basket of groceries.',
   },
   comparison:{
    heading:'Comparison · 〜はずがない (No way · G135) vs 〜ないはずだ (Should not · G134)',
    columns:[
     {label:'〜はずがない (G135)',tone:'mint'},
     {label:'〜ないはずだ (G134 negative)',tone:'sky'},
    ],
    rows:[
     {aspect:'Strength',cells:['**Emphatic dismissal** (“There’s no way / impossible!”)','**Calm logical expectation** (“Shouldn’t / probably won’t”)']},
     {aspect:'Tone',cells:['Strong & assertive (avoid contradicting superiors directly!)','Objective & gentler']},
     {aspect:'Example',ja:true,cells:['彼[かれ]がうそを==つくはずがない==！','彼[かれ]は今日[きょう]==来[こ]ないはずだ==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use の for nouns and な for な-adjectives before はずがない (NEVER だ)!',
     wrong:'そんなに難[むずか]しい仕事[しごと]が簡単[かんたん]だはずがありません。',
     right:'そんなに難[むずか]しい仕事[しごと]が==簡単[かんたん]なはずがありません==。',
     reason:'Just like `はずだ`, before **はずがない** use **な** for な-adjectives (`簡単[かんたん]なはずがない`) and **の** for nouns (`本物[ほんもの]のはずがない`)!',
    },
    {
     kind:'boundary',
     badge:'Do not use 〜はずがない for wishful thinking with no factual basis!',
     wrong:'明日[あした]はピクニックだから、雨[あめ]が降[ふ]るはずがありません。（without checking the forecast）',
     right:'天気予報[てんきよほう]は晴[は]れだから、明日[あした]は雨[あめ]が==降[ふ]らないはずです==。',
     reason:'`〜はずがない` requires **concrete facts or logic**, not wishful thinking. Without evidence, express a wish (`降[ふ]らないといいな`) or cite a forecast!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences ruling out an unlikely possibility based on clear facts using 〜はずがない / はずがありません!',
   prompt:'Write 1–2 sentences using （fact）から / のに + （V普通形[ふつうけい] / い-adj / な-adjな / Nの）+ はずがない.',
   starter:'（known fact）のに / から、（impossible claim）==はずがありません==。',
   aids:[
    {ja:'そんなはずがない',meaning:'there is no way!'},
    {ja:'忘[わす]れるはずがない',meaning:'couldn’t possibly forget'},
    {ja:'知[し]っているはずがない',meaning:'couldn’t possibly know'},
    {ja:'簡単[かんたん]なはずがない',meaning:'couldn’t possibly be easy'},
    {ja:'本物[ほんもの]のはずがない',meaning:'couldn’t possibly be real'},
   ],
   placeholder:'Write your logical dismissal with 〜はずがない…',
   rubric:[
    'Uses accurate noun-modifying forms (N＋の, な-adj＋な, no だ or ます/です).',
    'Provides factual or logical grounds that rule out the possibility.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==はずがない / はずがありません==',isJa:true},
    {key:'な-adj / N',value:'な-adj＋==な== · N＋==の== + ==はずがない== (NEVER だ!)',isJa:true},
    {key:'Key phrase',value:'==そんなはずがない==！(No way / impossible!)',isJa:true},
    {key:'Politeness',value:'Strong tone—avoid contradicting bosses/customers directly!'},
   ],
   exceptionTitle:'Needs real evidence & soften with superiors!',
   exceptionBody:'Not for baseless wishes, and too blunt to throw directly at a boss or client.',
   reminder:{ja:'昨日[きのう]習[なら]ったばかりだから、まだ完璧[かんぺき]に==できるはずがありません==。',translation:'Since I just learned it yesterday, there’s no way I can do it perfectly yet.'},
   relatedTitle:'Expectation & logical denial family',
   related:[
    {ja:'〜はずだ',meaning:'should logically be (G134)'},
    {ja:'〜わけがない',meaning:'no reason/way (even stronger · N3)'},
    {ja:'〜かもしれない',meaning:'might / maybe (low certainty)'},
   ],
  },
  practiceLead:'Use noun-modifying forms (N＋の, な-adj＋な, V普通形[ふつうけい]) + はずがない to rule out a possibility on solid factual or logical grounds.',
 },

 G136:{
  id:'G136',
  strandLabel:'Conditions, Reasons & Purpose · Specific-Case Rules (場合は)',
  meaning:{
   heading:'Specify the official rule or procedure that applies in a given case.',
   lead:'Open any Japanese train notice, application form, exam booklet, or emergency manual and you’ll spot ==〜場合[ばあい]は== (`雨[あめ]==の場合[ばあい]は==中止[ちゅうし]です`, `住所[じゅうしょ]が変[か]わった==場合[ばあい]は==連絡[れんらく]してください`)! It is Japanese’s clean, **formal procedural conditional**: “In case X arises → follow procedure Y.”',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Possible case / scenario',
    leftJa:'雨[あめ]の · 遅[おく]れる',
    leftSub:'In case of rain · In case of lateness',
    bridgeJa:'==場合[ばあい]は==',
    bridgeLabel:'“in the event of / if”',
    rightLabel:'Applicable rule / procedure',
    rightJa:'体育館[たいいくかん]で行[おこな]います。',
    rightSub:'It will be held in the gymnasium.',
   },
   breakdownTitle:'Breakdown · noun-modifying form + 場合は + official procedure',
   tokens:[
    {ja:'雨[あめ]==の==',role:'Noun + の (keep の!)',literal:'rain'},
    {ja:'==場合[ばあい]は==、',role:'Case / scenario marker',literal:'in the case of',focus:true},
    {ja:'体育館[たいいくかん]で行[おこな]います',role:'Official rule / step',literal:'held in the gym'},
   ],
   contextSignals:['V辞書形[じしょけい] / Vた / Vない＋場合[ばあい]は','な-adj＋な＋場合[ばあい]は','N＋の＋場合[ばあい]は','場合[ばあい] (case) ≠ 場所[ばしょ] (place)!'],
  },
  formation:{
   heading:'Attach 場合[ばあい]は to plain forms, な-adjectives with な, or nouns with の.',
   lead:'It follows the exact same noun-modification rules as `はず` and `とき`: **V辞書形[じしょけい] / Vた / Vない**, **い-adj**, **な-adj + **==な== (`必要[ひつよう]==な場合[ばあい]は==`), and **Noun + **==の== (`雨[あめ]==の場合[ばあい]は==`, `未成年[みせいねん]==の場合[ばあい]は==`)! Watch **V-た + 場合[ばあい]は**: it does **NOT** mean the event has already happened—it states the rule that kicks in **once that change or event occurs** (`住所[じゅうしょ]が==変[か]わった場合[ばあい]は==`, `カードが==見[み]つかった場合[ばあい]は==`)!',
   chainTitle:'(Vる / Vた / Vない / い-adj / な-adj＋な / N＋の) + 場合は + Rule / Procedure',
   chainKind:'formula',
   steps:[
    {form:'V辞書形[じしょけい] · V-た · V-ない',label:'遅[おく]れる · 変[か]わった · 間[ま]に合[あ]わない'},
    {form:'い-adj · な-adj＋==な== · N＋==の==',label:'高[たか]い · 必要[ひつよう]な · 雨[あめ]の'},
    {form:'==＋ 場合[ばあい]は== + procedure',label:'雨[あめ]の場合[ばあい]は中止[ちゅうし]になります',focus:true},
   ],
   tables:[
    {
     heading:'Complete guide to 〜場合[ばあい]は in Japanese signs & forms',
     headers:['Connection','Example sentence','Procedural meaning'],
     rows:[
      {
       cells:['N + ==の場合[ばあい]は==','==雨[あめ]の場合[ばあい]は==、イベントを中止[ちゅうし]します。','In case of rain, the event will be canceled.'],
       jaCols:[1],
       badge:{text:'Keep の!',tone:'mint'},
      },
      {
       cells:['な-adj + ==な場合[ばあい]は==','領収書[りょうしゅうしょ]が==必要[ひつよう]な場合[ばあい]は==、受付[うけつけ]へどうぞ。','In case you need a receipt, please visit reception.'],
       jaCols:[1],
       badge:{text:'Keep な!',tone:'sky'},
      },
      {
       cells:['V-た + ==場合[ばあい]は==','==住所[じゅうしょ]が変[か]わった場合[ばあい]は==、一週間[いっしゅうかん]以内[いない]に連絡[れんらく]してください。','If/once your address changes, please notify us within a week.'],
       jaCols:[1],
       badge:{text:'Once it happens!',tone:'sand'},
      },
      {
       cells:['V-ない + ==場合[ばあい]は==','時間[じかん]に==間[ま]に合[あ]わない場合[ばあい]は==、電話[でんわ]をお願[ねが]いします。','In case you won’t make it on time, please call.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Two classic pitfalls:** **(1) Never confuse `場合[ばあい]` (“case / situation”) with `場所[ばしょ]` (“place / location”)!** **(2) Avoid `〜場合[ばあい]は` in casual chats or for guaranteed events** like seasons (`春[はる]が来[く]る場合[ばあい]は…` ×) or friendly texts (`家[いえ]に着[つ]いた場合[ばあい]は電話[でんわ]してね` → use **着[つ]いたら**)!',
   qa:[
    {speaker:'A',ja:'すみません、当日[とうじつ]キャンセルしたい==場合[ばあい]は==どうすればいいですか。',translation:'Excuse me, what should I do if I need to cancel on the day of the event?'},
    {speaker:'B',ja:'朝[あさ]九時[くじ]までにこちらの番号[ばんごう]へお電話[でんわ]ください。',translation:'Please call this number by nine o’clock in the morning.'},
   ],
  },
  examples:{
   heading:'Essential for reading brochures, manuals, exam instructions, bank forms, and emergency guidance across Japan!',
   lead:'You’ll also see **〜場合[ばあい]に** (`緊急[きんきゅう]の==場合[ばあい]に==使[つか]う` = “used in emergencies”) or concise signs dropping `は` (`雨天[うてん]の場合[ばあい]、中止[ちゅうし]`).',
   sentence:{
    label:'Sentence · Standard instruction on a registration form',
    ja:'欠席[けっせき]する==場合[ばあい]は==、前日[ぜんじつ]までにメールでご連絡[れんらく]ください。',
    translation:'In case you will be absent, please contact us by email by the day before.',
    note:'欠席[けっせき]する (dictionary form) + 場合[ばあい]は lays out the absence procedure.',
   },
   dialogue:{
    label:'Dialogue · Asking a librarian about lost-book policy',
    turns:[
     {speaker:'A',ja:'借[か]りた本[ほん]をなくしてしまった==場合[ばあい]は==、どうなりますか。',translation:'What happens in the event that I lose a borrowed book?'},
     {speaker:'B',ja:'同[おな]じ本[ほん]を弁償[べんしょう]していただくことになりますので、すぐカウンターにお知[し]らせください。',translation:'You will be asked to replace it with the same book, so please notify the counter right away.'},
    ],
    note:'なくしてしまった場合[ばあい]は uses V-た because the policy applies once a book has been lost.',
   },
   reading:{
    label:'Short reading · Office earthquake safety manual',
    ja:'地震[じしん]が==起[お]きた場合[ばあい]は==、あわてずまず机[つくえ]の下[した]に入[はい]って頭[あたま]を守[まも]ってください。揺[ゆ]れが収[おさ]まった後[あと]、エレベーターは使[つか]わず階段[かいだん]で外[そと]へ出[で]ます。けが人[にん]が==いる場合[ばあい]は==、近[ちか]くの避難[ひなん]係[がかり]にすぐ伝[つた]えてください。',
    translation:'In the event of an earthquake, do not panic—first get under your desk and protect your head. After the shaking stops, go outside using the stairs without taking the elevator. If anyone is injured, inform the nearest evacuation warden immediately.',
    note:'起[お]きた場合[ばあい]は (once an event occurs) and いる場合[ばあい]は (if a condition holds) model authentic Japanese safety manuals.',
   },
   comparison:{
    heading:'Comparison · 〜場合[ばあい]は (Formal/Procedural) vs 〜たら (Everyday/Flexible)',
    columns:[
     {label:'〜場合[ばあい]は (G136)',tone:'mint'},
     {label:'〜たら (Everyday conditional)',tone:'sky'},
    ],
    rows:[
     {aspect:'Tone & context',cells:['**Formal, written, rules, notices, manuals**','**Everyday speech**, casual plans, normal sequences']},
     {aspect:'Guaranteed events?',cells:['**No** (only hypothetical cases/scenarios)','**Yes** (“Call me once you get home!”)']},
     {aspect:'Example',ja:true,cells:['雨[あめ]==の場合[ばあい]は==中止[ちゅうし]となります。','家[いえ]に==着[つ]いたら==電話[でんわ]してね。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep の after nouns (雨の場合は) and な after な-adjectives (必要な場合は)!',
     wrong:'未成年[みせいねん]場合[ばあい]は、保護者[ほごしゃ]の同意[どうい]が必要[ひつよう]です。',
     right:'==未成年[みせいねん]の場合[ばあい]は==、保護者[ほごしゃ]の同意[どうい]が必要[ひつよう]です。',
     reason:'Since `場合[ばあい]` is a noun, preceding nouns require **の** (`未成年[みせいねん]の場合[ばあい]は`) and な-adjectives require **な** (`必要[ひつよう]な場合[ばあい]は`)!',
    },
    {
     kind:'boundary',
     badge:'Never mix up 場合 (“case”) with 場所 (“place”)!',
     wrong:'遅[おく]れる場所[ばしょ]は、先生[せんせい]に連絡[れんらく]してください。',
     right:'遅[おく]れる==場合[ばあい]は==、先生[せんせい]に連絡[れんらく]してください。',
     reason:'Both start with `場[ば]`, yet `場所[ばしょ]` means **place/location**, while **場合[ばあい]** means **case/situation**!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 official rules or procedures (e.g., in case of rain, lateness, or needing help) using 〜場合[ばあい]は!',
   prompt:'Write 1–2 sentences using Nの / な-adjな / V辞書形[じしょけい] / Vた + 場合[ばあい]は.',
   starter:'（scenario: Nの / V）==場合[ばあい]は==、（official procedure / rule）。',
   aids:[
    {ja:'雨[あめ]の場合[ばあい]は',meaning:'in case of rain'},
    {ja:'遅[おく]れる場合[ばあい]は',meaning:'in case of being late'},
    {ja:'必要[ひつよう]な場合[ばあい]は',meaning:'in case it is needed'},
    {ja:'変[か]わった場合[ばあい]は',meaning:'in case it changes'},
    {ja:'ご連絡[れんらく]ください',meaning:'please contact us'},
   ],
   placeholder:'Write your procedural rule with 〜場合[ばあい]は…',
   rubric:[
    'Connects N＋の, な-adj＋な, or V普通形[ふつうけい] accurately before 場合[ばあい]は.',
    'Fits a formal/procedural context and does not confuse 場合[ばあい] with 場所[ばしょ].',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Verb / い-adj',value:'Vる / Vた / Vない / い-adj + ==場合[ばあい]は==',isJa:true},
    {key:'な-adj / N',value:'な-adj＋==な== · N＋==の== + ==場合[ばあい]は==',isJa:true},
    {key:'Vた場合は',value:'Rule that applies **once** a change/event has occurred'},
    {key:'Watch kanji!',value:'==場合[ばあい]== (case) ≠ 場所[ばしょ] (place)!',isJa:true},
   ],
   exceptionTitle:'For formal rules/procedures, not casual chats!',
   exceptionBody:'Skip it for guaranteed events or casual texts (`着[つ]いたら` sounds natural). Always keep `Nの` and `な-adjな`!',
   reminder:{ja:'遅[おく]れる==場合[ばあい]は==、必[かなら]ず電話[でんわ]で連絡[れんらく]してください。',translation:'In case you will be late, please be sure to contact us by phone.'},
   relatedTitle:'Condition & procedure family',
   related:[
    {ja:'〜たら',meaning:'versatile everyday conditional'},
    {ja:'〜なら',meaning:'conditional based on listener’s topic'},
    {ja:'〜について',meaning:'about / regarding a topic (G137)'},
   ],
  },
  practiceLead:'Attach noun-modifying forms (N＋の, な-adj＋な, V普通形[ふつうけい]) to 場合[ばあい]は to state official rules or procedures for specific scenarios.',
 },

 G137:{
  id:'G137',
  strandLabel:'Information & Sentence Structure · Topic of Discussion (について)',
  meaning:{
   heading:'Mark the topic of a discussion, piece of writing, or question.',
   lead:'“Today we’re discussing **about** our vacation plan,” or “I’m reading a book **about** Japanese culture”! To spotlight a subject of discussion cleanly, attach ==N + について== directly to the topic noun! And whenever that topic phrase modifies a following noun (`本[ほん]`, `レポート`, `質問[しつもん]`), add `の` to form ==N + についての + N2==!',
   beforeAfter:{
    beforeLabel:'Simple direct object (less explicit as a study/discussion topic)',
    beforeText:'日本[にほん]の文化[ぶんか]を調[しら]べています。',
    beforeIsJapanese:true,
    beforeSub:'I am researching Japanese culture.',
    afterLabel:'Highlighting the topic of inquiry cleanly (について)',
    afterJa:'日本[にほん]の文化[ぶんか]==について==調[しら]べています。',
    afterSub:'I am researching about/regarding Japanese culture.',
   },
   breakdownTitle:'Formula breakdown · Topic noun (directly!) + について（＋の＋N2）',
   tokens:[
    {ja:'日本[にほん]の文化[ぶんか]',role:'Topic noun (no を/の!)',literal:'Japanese culture'},
    {ja:'==について==',role:'Topic marker',literal:'about / regarding',focus:true},
    {ja:'調[しら]べています',role:'Inquiry verb (talk/write/study)',literal:'am researching'},
   ],
   contextSignals:['N＋について＋話[はな]す/書[か]く/調[しら]べる','N＋についての＋本[ほん]/質問[しつもん]','Directly on N (no を/の!)','について ≠ によると ≠ によって'],
  },
  formation:{
   heading:'Attach について directly to a noun, or についての before another noun.',
   lead:'Only two clean frames to remember: **(1) Before a verb** (`話[はな]す`, `書[か]く`, `調[しら]べる`, `考[かんが]える`, `質問[しつもん]する`, `相談[そうだん]する`): **N + **==について==** + V** (`新[あたら]しい規則[きそく]==について==説明[せつめい]します`); **(2) Before a noun** (`本[ほん]`, `レポート`, `質問[しつもん]`, `ニュース`): **N + **==についての==** + N2** (`環境[かんきょう]問題[もんだい]==についての==レポート`)!',
   chainTitle:'N + について + V（talk/write/study） ／ N + についての + N2（book/report/question）',
   chainKind:'formula',
   steps:[
    {form:'Topic noun (directly, no を/の!)',label:'日本[にほん]の文化[ぶんか] · 将来[しょうらい]の夢[ゆめ] · 規則[きそく]'},
    {form:'Before a verb: ==＋ について==',label:'規則[きそく]について説明[せつめい]する'},
    {form:'Before a noun: ==＋ についての ＋ N2==',label:'日本[にほん]の文化[ぶんか]についての本[ほん]',focus:true},
   ],
   tables:[
    {
     heading:'The N4 compound-particle trio — never mix them up!',
     headers:['Pattern','Core job','Example sentence'],
     rows:[
      {
       cells:['==〜について== (G137)','**Topic** (“about / regarding”)','日本[にほん]の料理[りょうり]==について==発表[はっぴょう]します。'],
       jaCols:[0,2],
       badge:{text:'Topic',tone:'mint'},
      },
      {
       cells:['==〜によると== (G138)','**Information source** (“according to”)','天気予報[てんきよほう]==によると==、明日[あした]は晴[は]れだそうです。'],
       jaCols:[0,2],
       badge:{text:'Source',tone:'sky'},
      },
      {
       cells:['==〜によって== (G116/N4)','**Creator / cause / depending on**','国[くに]==によって==食文化[しょくぶんか]が違[ちが]います。'],
       jaCols:[0,2],
       badge:{text:'Creator/Varies',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Never insert a particle before について!** Write `規則[きそく]==について==` directly (NEVER `規則[きそく]をについて` × or `規則[きそく]のについて` ×)! And before a noun, never drop **の**: `文化[ぶんか]==についての==本[ほん]` ✓ (NEVER `文化[ぶんか]について本[ほん]` ×)!',
   qa:[
    {speaker:'A',ja:'次[つぎ]のゼミでは、何[なに]==について==発表[はっぴょう]する予定[よてい]ですか。',translation:'What do you plan to present on in the next seminar?'},
    {speaker:'B',ja:'地方[ちほう]の観光[かんこう]==について==調[しら]べたことを発表[はっぴょう]します。',translation:'I’ll present what I researched regarding regional tourism.'},
   ],
  },
  examples:{
   heading:'The backbone of class presentations, workplace meetings, essays, and focused questions.',
   lead:'To politely ask “Are there any questions regarding this matter?”, say: **この件[けん]**==について==**、何[なに]かご質問[しつもん]はありますか** (or `この件[けん]==についての==ご質問[しつもん]`)!',
   sentence:{
    label:'Sentence · Modifying a noun with についての',
    ja:'図書館[としょかん]で、日本[にほん]の歴史[れきし]==についての==本[ほん]を借[か]りました。',
    translation:'I borrowed a book about Japanese history at the library.',
    note:'Because it modifies the noun 本[ほん], it MUST take についての (not について本[ほん]!).',
   },
   dialogue:{
    label:'Dialogue · Asking a coworker to discuss an upcoming event',
    turns:[
     {speaker:'A',ja:'ちょっと今[いま]、お時間[じかん]ありますか。来月[らいげつ]のイベント==について==相談[そうだん]したいんですが。',translation:'Do you have a quick minute? I’d like to consult with you about next month’s event.'},
     {speaker:'B',ja:'いいですよ！会場[かいじょう]の予約[よやく]==について==ですね。話[はな]しましょう。',translation:'Sure! About booking the venue, right? Let’s talk.'},
    ],
    note:'〜について相談[そうだん]する (“consult about…”) is super natural at school and work.',
   },
   reading:{
    label:'Short reading · Writing a cultural essay for Japanese class',
    ja:'今週[こんしゅう]の宿題[しゅくだい]は、自分[じぶん]の国[くに]の伝統[でんとう]行事[ぎょうじ]==について==作文[さくぶん]を書[か]くことです。私[わたし]は家族[かぞく]が集[あつ]まるお祭[まつ]り==について==書[か]くことにしました。資料[しりょう]を集[あつ]めるために、そのお祭[まつ]り==についての==記事[きじ]をインターネットで読[よ]んでいます。',
    translation:'This week’s homework is to write an essay about a traditional event in our home country. I decided to write about a festival where families gather. To collect material, I’m reading articles about that festival online.',
    note:'Smoothly combines について (before verb 書[か]く) and についての (before noun 記事[きじ]).',
   },
   comparison:{
    heading:'Comparison · 〜について (+ Verb) vs 〜についての (+ Noun)',
    columns:[
     {label:'N＋について＋V',tone:'mint'},
     {label:'N＋についての＋N2',tone:'sky'},
    ],
    rows:[
     {aspect:'Followed by',cells:['**A verb** (`話[はな]す`, `書[か]く`, `調[しら]べる`, `質問[しつもん]する`)','**A noun** (`本[ほん]`, `レポート`, `記事[きじ]`, `質問[しつもん]`)']},
     {aspect:'Example',ja:true,cells:['環境[かんきょう]==について==考[かんが]えます。','環境[かんきょう]==についての==レポートを書[か]きます。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Attach について directly to the noun—never insert を or の before に!',
     wrong:'新[あたら]しいルールをについて説明[せつめい]します。',
     right:'新[あたら]しいルール==について==説明[せつめい]します。',
     reason:'`について` attaches straight onto the topic noun (`ルールについて`), with no preceding `を` or `の`!',
    },
    {
     kind:'boundary',
     badge:'Always add の (についての) when modifying a following noun!',
     wrong:'日本[にほん]のアニメについて本[ほん]を読[よ]みました。',
     right:'日本[にほん]のアニメ==についての==本[ほん]を読[よ]みました。',
     reason:'Before a noun (`本[ほん]`, `質問[しつもん]`, `レポート`), you MUST use **についての**!',
    },
   ],
  },
  writing:{
   heading:'Write 2 sentences using 〜について (before a verb) and 〜についての (before a noun) on a topic you enjoy studying!',
   prompt:'Write 1–2 sentences using Nについて + V and/or Nについての + N2.',
   starter:'（topic）==について==（調[しら]べています / 話[はな]します）。／（topic）==についての==（本[ほん] / 質問[しつもん]）…',
   aids:[
    {ja:'〜について話[はな]します',meaning:'talk about…'},
    {ja:'〜について調[しら]べています',meaning:'researching about…'},
    {ja:'〜について相談[そうだん]します',meaning:'consult about…'},
    {ja:'〜についての本[ほん]',meaning:'a book about…'},
    {ja:'〜についての質問[しつもん]',meaning:'a question about…'},
   ],
   placeholder:'Write your topic sentence with 〜について…',
   rubric:[
    'Attaches について directly to the noun with no を/の beforehand.',
    'Adds の (についての) whenever modifying a following noun.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Before verb',value:'N (directly!) + ==について== + 話[はな]す / 書[か]く / 調[しら]べる',isJa:true},
    {key:'Before noun',value:'N + ==についての== + 本[ほん] / 質問[しつもん] / レポート',isJa:true},
    {key:'Avoid!',value:'`ルールをについて` × · `アニメについて本[ほん]` ×',isJa:true},
    {key:'N4 trio',value:'==について== (topic) · によると (source) · によって (creator/varies)'},
   ],
   exceptionTitle:'No particle before に; keep の before a noun!',
   exceptionBody:'Always `Nについて + V` and `Nについての + N2`—and don’t confuse it with `〜によると` (information source, G138)!',
   reminder:{ja:'日本[にほん]の文化[ぶんか]==について==もっと知[し]りたいです。',translation:'I want to learn more about Japanese culture.'},
   relatedTitle:'N4 information particle family',
   related:[
    {ja:'〜によると',meaning:'according to a source (G138)'},
    {ja:'〜によってVられる',meaning:'creator / agent passive (G116)'},
    {ja:'〜ということ',meaning:'packaging facts/meanings (G112)'},
   ],
  },
  practiceLead:'Attach について directly to a topic noun (no を/の beforehand), use についての before another noun, and keep it distinct from によると and によって.',
 },

 G138:{
  id:'G138',
  strandLabel:'Information & Sentence Structure · Citing a Source (によると)',
  meaning:{
   heading:'Cite an explicit external information source such as news or a forecast.',
   lead:'“**According to the weather forecast**, it’s going to snow tomorrow,” or “**According to what the teacher said**, next week’s exam focuses on reading”! To cite an outside source cleanly, place ==N + によると== upfront and typically close with a hearsay marker like **〜そうだ**, **〜らしい**, or direct survey figures!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'External source (bare N!)',
    leftJa:'天気予報[てんきよほう]',
    leftSub:'Weather forecast (NEVER 私[わたし]!)',
    bridgeJa:'==によると==',
    bridgeLabel:'“according to”',
    rightLabel:'Relayed info (often + 〜そうだ / 〜らしい)',
    rightJa:'明日[あした]は雨[あめ]だそうです。',
    rightSub:'It will reportedly rain tomorrow.',
   },
   breakdownTitle:'Breakdown · External source N (directly!) + によると + relayed info (〜そうだ)',
   tokens:[
    {ja:'天気予報[てんきよほう]',role:'External source (no を/の!)',literal:'weather forecast'},
    {ja:'==によると==、',role:'Source citation',literal:'according to',focus:true},
    {ja:'明日[あした]は雨[あめ]だそうです',role:'Relayed info (keep だそうだ!)',literal:'reportedly rain tomorrow'},
   ],
   contextSignals:['天気予報[てんきよほう]によると〜そうだ','ニュースによると〜らしい','〜の話[はなし]によると (person source!)','NEVER 私[わたし]によると!'],
  },
  formation:{
   heading:'Attach によると directly to the source noun and pair it with a hearsay ending.',
   lead:'Three crisp rules for ==〜によると==: **(1)** Attach directly to the source noun with no `を` or `の` (`ニュース==によると==`, `調査[ちょうさ]==によると==`); **(2)** When citing a **person**, prefer ==Nの話[はなし]によると== (`先生[せんせい]の話[はなし]==によると==`, `友達[ともだち]の話[はなし]==によると==`); **(3)** When closing with hearsay **〜そうだ** (G073) after a noun or な-adjective, **keep **==だ== (`雨[あめ]==だそうです==`, never `雨[あめ]そうです` ×)!',
   chainTitle:'Source N（person → Nの話）+ によると + …（〜そうだ / 〜らしい / survey fact）',
   chainKind:'formula',
   steps:[
    {form:'Media/document source: 天気予報[てんきよほう] · 新聞[しんぶん] · 調査[ちょうさ]',label:'Attach directly + によると'},
    {form:'Person source: 先生[せんせい]の話[はなし] · 田中[たなか]さんのメール',label:'Most natural with 〜の話[はなし] / メール!'},
    {form:'==＋ によると、〜そうだ / 〜らしい==',label:'Cite an external information source',focus:true},
   ],
   tables:[
    {
     heading:'Three natural pairings with 〜によると in JLPT N4',
     headers:['Source type','Example sentence','Closing form'],
     rows:[
      {
       cells:['Forecast / News','==天気予報[てんきよほう]によると==、午後[ごご]から雨[あめ]==だそうです==。','**〜そうだ** (remember `雨[あめ]だそうだ`!)'],
       jaCols:[1],
       badge:{text:'〜そうだ',tone:'mint'},
      },
      {
       cells:['Someone’s account','==先生[せんせい]の話[はなし]によると==、来月[らいげつ]新[あたら]しい先生[せんせい]が来[く]る==らしいです==。','**〜らしい** (or `〜そうだ` / `〜とのことだ`)'],
       jaCols:[1],
       badge:{text:'Nの話[はなし]によると',tone:'sky'},
      },
      {
       cells:['Survey / Data','==最近[さいきん]の調査[ちょうさ]によると==、参加者[さんかしゃ]の七割[ななわり]が満足[まんぞく]しています。','**Direct factual/numeric statement** (common with surveys!).'],
       jaCols:[1],
       badge:{text:'Facts/Numbers',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**NEVER cite yourself with `私[わたし]によると`!** Because **によると** strictly cites an **external source**, express your own view with **私[わたし]の考[かんが]えでは** or **〜と思[おも]います** (G106)!',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]のハイキング、天気[てんき]は大丈夫[だいじょうぶ]そうですか。',translation:'Does the weather look okay for this weekend’s hike?'},
    {speaker:'B',ja:'今朝[けさ]の==ニュースによると==、土曜日[どようび]は一日中[いちにちじゅう]晴[は]れる==そうですよ==。',translation:'According to this morning’s news, Saturday is supposed to be sunny all day.'},
   ],
  },
  examples:{
   heading:'Everywhere in news reports, survey articles, weather chats, and relaying reliable updates.',
   lead:'In formal writing or news, you’ll also see `〜によると、〜とのことだ`—another crisp hearsay closing pairing seamlessly with `によると`!',
   sentence:{
    label:'Sentence · Citing an official city website notice',
    ja:'市[し]のホームページ==によると==、図書館[としょかん]は来週[らいしゅう]から工事[こうじ]で休[やす]み==だそうです==。',
    translation:'According to the city’s website, the library will be closed for renovations starting next week.',
    note:'ホームページによると (bare noun + によると) + 休[やす]みだそうです (noun + だ + そうです!).',
   },
   dialogue:{
    label:'Dialogue · Citing a friend’s review of a new restaurant',
    turns:[
     {speaker:'A',ja:'駅[えき]の前[まえ]にできたイタリアン、もう行[い]った？',translation:'Have you tried the new Italian place by the station yet?'},
     {speaker:'B',ja:'まだなんだ。でも==友達[ともだち]の話[はなし]によると==、パスタがすごくおいしい==らしいよ==。',translation:'Not yet. According to what my friend told me, though, the pasta is supposed to be amazing.'},
    ],
    note:'友達[ともだち]の話[はなし]によると sounds far more natural than bare 友達[ともだち]によると!',
   },
   reading:{
    label:'Short reading · Survey results on modern reading habits',
    ja:'ある新聞社[しんぶんしゃ]の==調査[ちょうさ]によると==、最近[さいきん]は紙[かみ]の本[ほん]だけでなく、スマホで電子[でんし]書籍[しょせき]を読[よ]む人[ひと]が増[ふ]えている==そうです==。また、==アンケートによると==、通勤[つうきん]や通学[つうがく]の時間[じかん]に読書[どくしょ]をする人[ひと]が一番[いちばん]多[おお]いとのことです。',
    translation:'According to a newspaper company’s survey, the number of people reading e-books on smartphones—not only paper books—has been rising lately. In addition, according to the questionnaire, the largest group reads during their commute to work or school.',
    note:'調査[ちょうさ]によると〜そうです and アンケートによると〜とのことです model objective N4 reporting style.',
   },
   comparison:{
    heading:'Comparison · 〜によると (Source) vs 〜について (Topic) vs 〜と思[おも]う (Own opinion)',
    columns:[
     {label:'〜によると (G138)',tone:'mint'},
     {label:'〜について (G137)',tone:'sky'},
     {label:'〜と思[おも]う (G106)',tone:'sand'},
    ],
    rows:[
     {aspect:'Role',cells:['Cites an **external source** (“according to”)','Introduces a **topic** (“about”)','States **your own opinion**']},
     {aspect:'Example',ja:true,cells:['==ニュースによると==雨[あめ]だそうだ。','==ニュースについて==話[はな]します。','明日[あした]は雨[あめ]だ==と思[おも]います==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'NEVER cite yourself as a source (私によると ×)!',
     wrong:'私[わたし]によると、このアプリはとても便利[べんり]です。',
     right:'私[わたし]は、このアプリはとても==便利[べんり]だと思[おも]います==。',
     reason:'**によると** strictly cites **outside sources**! For your own opinion, use **〜と思[おも]います** or **私[わたし]の考[かんが]えでは**.',
    },
    {
     kind:'boundary',
     badge:'Attach によると directly to the noun & keep だ in Nだそうです!',
     wrong:'天気予報[てんきよほう]のによると、明日[あした]は雨[あめ]そうです。',
     right:'==天気予報[てんきよほう]によると==、明日[あした]は==雨[あめ]だそうです==。',
     reason:'Two fixes: **(1)** drop `の` before `によると`, and **(2)** hearsay `そうだ` after a noun requires **だ** (`雨[あめ]だそうです`)!',
    },
   ],
  },
  writing:{
   heading:'Cite one piece of information from a forecast, news story, survey, or friend’s account using 〜によると + 〜そうです / 〜らしいです!',
   prompt:'Write 1–2 sentences using Nによると（or Nの話[はなし]によると）+ 〜そうです / 〜らしいです.',
   starter:'（external source）==によると==、（information）==そうです / らしいです==。',
   aids:[
    {ja:'天気予報[てんきよほう]によると',meaning:'according to the weather forecast'},
    {ja:'ニュースによると',meaning:'according to the news'},
    {ja:'先生[せんせい]の話[はなし]によると',meaning:'according to what the teacher said'},
    {ja:'調査[ちょうさ]によると',meaning:'according to a survey'},
    {ja:'〜だそうです',meaning:'I heard it is… (noun/な-adj)'},
   ],
   placeholder:'Write your source-cited sentence with 〜によると…',
   rubric:[
    'Attaches によると directly to an external source (or Nの話[はなし]によると for people) and never uses 私[わたし]によると.',
    'Closes accurately with a hearsay marker (keeping だ before そうだ for nouns/な-adjectives) or direct survey facts.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Media source',value:'N (directly!) + ==によると== (`天気予報[てんきよほう]によると`)',isJa:true},
    {key:'Person source',value:'N + ==の話[はなし]によると== (`先生[せんせい]の話[はなし]によると`)',isJa:true},
    {key:'Typical close',value:'〜==そうだ== (`雨[あめ]だそうだ`!) · 〜==らしい== · survey data',isJa:true},
    {key:'Never!',value:'`私[わたし]によると` × → use ==〜と思[おも]います==!',isJa:true},
   ],
   exceptionTitle:'External sources only & keep だ in Nだそうだ!',
   exceptionBody:'Never write `私[わたし]によると` or put `を/の` before `によると`. For nouns before hearsay `そうだ`, keep **だ** (`雨[あめ]だそうです`)!',
   reminder:{ja:'天気予報[てんきよほう]==によると==、明日[あした]は暖[あたた]かくなる==そうです==。',translation:'According to the weather forecast, it will get warm tomorrow.'},
   relatedTitle:'Quoting & source family',
   related:[
    {ja:'〜について',meaning:'about / regarding a topic (G137)'},
    {ja:'〜そうだ (hearsay)',meaning:'I heard that… (G073)'},
    {ja:'〜と言[い]われている',meaning:'it is widely said that… (G117)'},
   ],
  },
  practiceLead:'Attach によると directly to an external source noun (or Nの話[はなし]によると for people), never cite yourself, and pair with 〜そうだ/〜らしい or factual data.',
 },

 G139:{
  id:'G139',
  strandLabel:'Interaction & Politeness · Polite Requests for Help (ていただけませんか)',
  meaning:{
   heading:'Ask politely and humbly for help from the recipient’s viewpoint.',
   lead:'Need to ask a manager to review a report, a professor to write a letter, or a colleague to resend a file? Plain `〜てください` feels too abrupt for superiors—switch to ==V-て / V-で + いただけませんか==! Built on the negative potential of humble **いただく** (“receive”), it casts you humbly as the receiver of a favor while giving the listener comfortable room to answer!',
   visual:{
    mode:'perspective',
    actorRole:'Person you ask ↑ (boss / teacher / client)',
    actorJa:'先生[せんせい]・部長[ぶちょう]',
    actorSub:'Performs the helpful action (V-て)',
    actionJa:'確認[かくにん]して==いただけませんか==',
    actionLabel:'Humble request for help (recipient’s viewpoint ↓)',
    targetRole:'Speaker receiving help ↓',
    targetJa:'私[わたし]',
    targetSub:'Humbly receives the favor (いただく)',
   },
   breakdownTitle:'Breakdown · V-て / V-で (requested action) + いただけませんか (might I receive?)',
   tokens:[
    {ja:'この書類[しょるい]を',role:'Object of help',literal:'this document'},
    {ja:'確認[かくにん]し==て==',role:'て / で form (listener’s action)',literal:'checking'},
    {ja:'==いただけませんか==',role:'Humble negative potential',literal:'might you kindly?',focus:true},
   ],
   contextSignals:['V-て / V-で＋いただけませんか','確認[かくにん]していただけませんか','教[おし]えていただけませんか','vs 〜てもいいですか (own permission!)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach いただけませんか.',
   lead:'The connection couldn’t be cleaner: **V-て / V-で + **==いただけませんか== (`送[おく]って==いただけませんか==`, `読[よ]んで==いただけませんか==`, `確認[かくにん]して==いただけませんか==`). The negative question **いただけませんか** feels one notch softer and more considerate than **いただけますか**, making it the gold standard for business emails, professors, and strangers!',
   chainTitle:'Dictionary V → V-て / V-で → + いただけませんか（or いただけますか）',
   chainKind:'transform',
   steps:[
    {form:'送[おく]る · 読[よ]む · 確認[かくにん]する · 教[おし]える',label:'Favor you are asking the listener to do'},
    {form:'送[おく]って · 読[よ]んで · 確認[かくにん]して · 教[おし]えて',label:'Convert to て / で form'},
    {form:'==送[おく]っていただけませんか · 確認[かくにん]していただけませんか==',label:'Polite, humble request for help!',focus:true},
   ],
   tables:[
    {
     heading:'Politeness ladder for requesting favors (casual → formal)',
     headers:['Tier','Pattern','Best for'],
     rows:[
      {
       cells:['1. Casual / Friends','〜て==くれる？== / 〜て==もらえる？==','Close friends, family.'],
       jaCols:[1],
      },
      {
       cells:['2. Standard polite','〜て==もらえますか== / ==もらえませんか==','Peer coworkers, acquaintances.'],
       jaCols:[1],
       badge:{text:'Everyday polite',tone:'sky'},
      },
      {
       cells:['3. Very polite (G139)','〜て==いただけますか== / ==いただけませんか==','**Bosses, teachers, clients, strangers, work emails!**'],
       jaCols:[1],
       badge:{text:'Business standard!',tone:'mint'},
      },
      {
       cells:['4. Ultra-soft','〜て==いただけないでしょうか==','Big favors from senior executives or VIP clients.'],
       jaCols:[1],
       badge:{text:'Softest',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Keep the direction of action clear!** **(1)** `確認[かくにん]していただけませんか` asks **THE LISTENER** to check; to ask permission to act **YOURSELF**, use **〜てもいいですか** or **〜させていただけますか** (G125)! **(2)** Compare with **〜てくださいませんか** (G140): equally polite, yet `いただけませんか` frames it from **your humble receiving (`いただく`)**, while `くださいませんか` frames it from **their gracious giving (`くださる`)**!',
   qa:[
    {speaker:'A',ja:'お忙[いそが]しいところすみませんが、このレポートを少[すこ]し==見[み]ていただけませんか==。',translation:'I’m sorry to bother you while you’re busy, but could you possibly take a quick look at this report?'},
    {speaker:'B',ja:'いいですよ。今日[きょう]の夕方[ゆうがた]までに目[め]を通[とお]しておきますね。',translation:'Sure thing. I’ll look it over by this evening.'},
   ],
  },
  examples:{
   heading:'One of the single most valuable phrases for living, studying, and working in Japan—graciously opens almost any door!',
   lead:'Pro tip: cushion `〜ていただけませんか` with a gentle opener like **すみませんが…** (“Excuse me, but…”) or **お忙[いそが]しいところ恐縮[きょうしゅく]ですが…** (“I hate to trouble you when you’re busy, but…”)!',
   sentence:{
    label:'Sentence · Politely asking a colleague to resend a file',
    ja:'お手数[てすう]をおかけしますが、資料[しりょう]をもう一度[いちど]==送[おく]っていただけませんか==。',
    translation:'Sorry for the trouble, but could you possibly send the materials once more?',
    note:'送[おく]る → 送[おく]って + いただけませんか (asking the other party to send it).',
   },
   dialogue:{
    label:'Dialogue · Politely asking someone how to read a kanji',
    turns:[
     {speaker:'A',ja:'すみません、この漢字[かんじ]の読[よ]み方[かた]を==教[おし]えていただけませんか==。',translation:'Excuse me, could you possibly tell me how to read this kanji?'},
     {speaker:'B',ja:'はい、これは「うけつけ」と読[よ]みますよ。',translation:'Of course—this is read “uketsuke.”'},
    ],
    note:'教[おし]えていただけませんか sounds considerate and unassuming to anyone you ask.',
   },
   reading:{
    label:'Short reading · Student emailing a professor for feedback',
    ja:'佐藤[さとう]先生[せんせい]。いつもご指導[しどう]ありがとうございます。来週[らいしゅう]の発表[はっぴょう]のスライドができたので、添付[てんぷ]いたしました。お時間[じかん]のあるときに==確認[かくにん]していただけませんか==。もし直[なお]したほうがいい点[てん]があれば、アドバイスを==いただけると==うれしいです。',
    translation:'Dear Professor Sato, Thank you for your continued guidance. I’ve finished the slides for next week’s presentation and attached them here. Whenever you have a spare moment, could you possibly look them over? If there is anything I should revise, I would greatly appreciate your advice.',
    note:'確認[かくにん]していただけませんか is the quintessential polite Japanese campus/work email request.',
   },
   comparison:{
    heading:'Comparison · 〜ていただけませんか (Asking someone else to V) vs 〜てもいいですか (Asking permission to V myself)',
    columns:[
     {label:'〜ていただけませんか (G139)',tone:'mint'},
     {label:'〜てもいいですか (Permission)',tone:'sky'},
    ],
    rows:[
     {aspect:'Who performs V?',cells:['**The listener** (you ask for their help)','**The speaker** (you ask permission to act)']},
     {aspect:'Example',ja:true,cells:['窓[まど]を==開[あ]けていただけませんか==。(Could you open it?)','窓[まど]を==開[あ]けてもいいですか==。(May I open it?)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Convert the verb accurately to て/で form before いただけませんか!',
     wrong:'明日[あした]までにメールを送[おく]るいただけませんか。',
     right:'明日[あした]までにメールを==送[おく]っていただけませんか==。',
     reason:'Before **いただけませんか**, the verb must take **て / で form** (`送[おく]って`, `読[よ]んで`, `確認[かくにん]して`), never dictionary form!',
    },
    {
     kind:'boundary',
     badge:'Use 〜てもいいですか (or 〜させていただけますか) when asking permission to act yourself!',
     wrong:'ここで写真[しゃしん]を撮[と]っていただけませんか。（when YOU want to take a photo!）',
     right:'ここで写真[しゃしん]を==撮[と]ってもいいですか==。',
     reason:'`撮[と]っていただけませんか` asks **the other person** to take a photo for you! If you yourself want to take a picture, use **撮[と]ってもいいですか** (or `撮[と]らせていただけますか`).',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 polite requests for help to a teacher, boss, or stranger using 〜ていただけませんか!',
   prompt:'Write 1–2 sentences using （polite cushion）+ V-て / V-で + いただけませんか.',
   starter:'すみませんが、（object）を（V-て / V-で）==いただけませんか==。',
   aids:[
    {ja:'確認[かくにん]していただけませんか',meaning:'could you check?'},
    {ja:'教[おし]えていただけませんか',meaning:'could you tell/teach me?'},
    {ja:'送[おく]っていただけませんか',meaning:'could you send?'},
    {ja:'見[み]ていただけませんか',meaning:'could you take a look?'},
    {ja:'手伝[てつだ]っていただけませんか',meaning:'could you help?'},
   ],
   placeholder:'Write your polite request 〜ていただけませんか…',
   rubric:[
    'Converts the verb accurately to て/で form before いただけませんか.',
    'Requests an action from the listener (not permission for the speaker’s own action).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core pattern',value:'V-て / V-で + ==いただけませんか== (very polite!)',isJa:true},
    {key:'Variants',value:'V-て + ==いただけますか== · ==いただけないでしょうか==',isJa:true},
    {key:'Viewpoint',value:'**いただく** = speaker humbly receiving a favor ↓'},
    {key:'vs Permission',value:'Asking to act yourself → ==〜てもいいですか / させていただけますか=='},
   ],
   exceptionTitle:'Check て/で form & who performs V!',
   exceptionBody:'`送[おく]っていただけませんか` = you send it for me. For your own action, switch to `〜てもいいですか` or `〜させていただけますか`!',
   reminder:{ja:'すみませんが、もう一度[いちど]==説明[せつめい]していただけませんか==。',translation:'Excuse me, could you possibly explain that once more?'},
   relatedTitle:'Polite request family',
   related:[
    {ja:'〜てくださいませんか',meaning:'respectful request (giver’s view · G140)'},
    {ja:'〜させていただく',meaning:'humble permission for own action (G125)'},
    {ja:'お／ご〜ください',meaning:'respectful guidance (G129)'},
   ],
  },
  practiceLead:'Use V-て/V-で + いただけませんか to politely ask someone for help from your humble recipient viewpoint (いただく), distinct from asking permission to act yourself.',
 },

 G140:{
  id:'G140',
  strandLabel:'Interaction & Politeness · Respectful Requests (てくださいませんか)',
  meaning:{
   heading:'Make a respectful, gentle request honoring the helper’s willingness.',
   lead:'Your JLPT N4 capstone lesson—and the direct mirror partner of G139 (`〜ていただけませんか`)! Combining `V-て` with the negative question form of respectful **くださる** (`くれる`’s respectful form, G130) gives ==V-て / V-で + くださいませんか==! Because it honors the listener’s willingness as a gentle question, it feels warm, gracious, and never pushy compared to direct `〜てください`!',
   visual:{
    mode:'perspective',
    actorRole:'Respected helper ↑ (くださる)',
    actorJa:'先生[せんせい]・あなた',
    actorSub:'Viewpoint of the helper’s kind willingness',
    actionJa:'少[すこ]し==見[み]てくださいませんか==',
    actionLabel:'Respectful question request (V-て + くださいませんか)',
    targetRole:'Speaker requesting help',
    targetJa:'私[わたし]',
    targetSub:'Asking gently without commanding',
   },
   breakdownTitle:'Breakdown · V-て / V-で + くださいません + か (MUST keep か!)',
   tokens:[
    {ja:'ここに名前[なまえ]を',role:'Object of request',literal:'your name here'},
    {ja:'書[か]い==て==',role:'MUST be て / で form',literal:'writing'},
    {ja:'==くださいませんか==',role:'Respectful negative question (くださる + か!)',literal:'would you kindly?',focus:true},
   ],
   contextSignals:['V-て / V-で＋くださいませんか','MUST end with か!','くださる (giver’s viewpoint ↑)','vs いただけませんか (recipient ↓)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach くださいませんか.',
   lead:'From `くださる` (G130: `くださいます` → negative `くださいません` + question `か`), we build ==V-て / V-で + くださいませんか== (`見[み]て==くださいませんか==`, `書[か]いて==くださいませんか==`, `読[よ]んで==くださいませんか==`)! Watch one vital detail: **you MUST keep question particle **==か==! Without `か`, `〜てくださいません` flips into a negative statement complaining that “they **won’t** help me”!',
   chainTitle:'Dictionary V → V-て / V-で → + くださいません + か (MUST keep か!)',
   chainKind:'transform',
   steps:[
    {form:'見[み]る · 書[か]く · 教[おし]える · 手伝[てつだ]う',label:'Helpful action requested'},
    {form:'見[み]て · 書[か]いて · 教[おし]えて · 手伝[てつだ]って',label:'MUST be て / で form (never dictionary or ます-stem!)'},
    {form:'==見[み]てくださいませんか · 書[か]いてくださいませんか==',label:'“Would you kindly …?”',focus:true},
   ],
   tables:[
    {
     heading:'N4 Capstone Map · 〜てくださいませんか (G140) vs 〜ていただけませんか (G139) vs 〜てください',
     headers:['Pattern','Viewpoint & Feel','When to choose it'],
     rows:[
      {
       cells:['==〜てくださいませんか== (G140)','**くださる ↑** (giver’s kindness) · Warm & respectful','Asking teachers, seniors, or respected people gently and warmly.'],
       jaCols:[0],
       badge:{text:'Giver ↑',tone:'mint'},
      },
      {
       cells:['==〜ていただけませんか== (G139)','**いただく ↓** (recipient’s humility) · Slightly more humble/formal','Go-to for business emails, clients, and formal requests.'],
       jaCols:[0],
       badge:{text:'Recipient ↓',tone:'sky'},
      },
      {
       cells:['〜てください (N5)','Direct instruction (not a question)','Class instructions, forms, simple requests—avoid for big favors from superiors!'],
       jaCols:[0],
       badge:{text:'Direct',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**One syllable changes everything: `〜てくださいませんか` vs `〜てくださいません`!** With **か** at the end, it’s a **respectful request** (“Would you kindly help?”). Without **か** (`先生[せんせい]は教[おし]えてくださいません`), it becomes a **negative statement** (“The teacher won’t teach me”)! Never forget `か` when making a request!',
   qa:[
    {speaker:'A',ja:'すみません、荷物[にもつ]が多[おお]いので、ドアを==開[あ]けてくださいませんか==。',translation:'Excuse me, my hands are full—would you kindly open the door for me?'},
    {speaker:'B',ja:'はい、もちろんです！どうぞお通[とお]りください。',translation:'Of course! Please go right through.'},
   ],
  },
  examples:{
   heading:'Ideal for respectful yet warm requests—in classrooms, community events, travel, and daily office life.',
   lead:'Watch the form contrast with `お〜ください` (G129): **お〜ください** takes the **ます-stem** (`お書[か]きください`), whereas **〜てくださいませんか** MUST take the **て-form** (`書[か]いてくださいませんか`)!',
   sentence:{
    label:'Sentence · Respectfully asking a teacher to check an essay',
    ja:'先生[せんせい]、この作文[さくぶん]の表現[ひょうげん]を少[すこ]し==見[み]てくださいませんか==。',
    translation:'Teacher, would you kindly take a quick look at the phrasing in this essay?',
    note:'見[み]る → 見[み]て + くださいませんか honors the teacher’s willingness warmly.',
   },
   dialogue:{
    label:'Dialogue · Politely asking a guest to fill out a survey',
    turns:[
     {speaker:'A',ja:'お時間[じかん]がございましたら、こちらのアンケートに==答[こた]えてくださいませんか==。',translation:'If you have a moment, would you kindly answer this questionnaire?'},
     {speaker:'B',ja:'はい、いいですよ。ペンをお借[か]りできますか。',translation:'Sure, happy to. May I borrow a pen?'},
    ],
    note:'お時間[じかん]がございましたら + 答[こた]えてくださいませんか feels gracious and unhurried.',
   },
   reading:{
    label:'Short reading · Thank-you note & request at the end of N4',
    ja:'一年間[いちねんかん]、日本語[にほんご]を丁寧[ていねい]に教[おし]えてくださり、ありがとうございました。おかげさまでN4の文法[ぶんぽう]を最後[さいご]まで学[まな]び終[お]えました。これからも勉強[べんきょう]を続[つづ]けますので、分[わ]からないことがあったときは、また==相談[そうだん]に乗[の]ってくださいませんか==。',
    translation:'Thank you so much for teaching me Japanese so carefully over this past year. Thanks to you, I’ve finished studying JLPT N4 grammar all the way to the end. Since I’ll keep studying going forward, whenever there’s something I don’t understand, would you kindly advise me again?',
    note:'相談[そうだん]に乗[の]ってくださいませんか closes your entire N4 journey with heartfelt respect!',
   },
   comparison:{
    heading:'Comparison · 〜てくださいませんか (G140) vs 〜ていただけませんか (G139)',
    columns:[
     {label:'〜てくださいませんか (G140)',tone:'mint'},
     {label:'〜ていただけませんか (G139)',tone:'sky'},
    ],
    rows:[
     {aspect:'Core verb',cells:['**くださる** (respectful — giver’s viewpoint ↑)','**いただく** (humble — recipient’s viewpoint ↓)']},
     {aspect:'Feel',cells:['Respectful, gentle, and **warmly personal**','Very humble and slightly **more formal/businesslike**']},
     {aspect:'Example',ja:true,cells:['こちらに名前[なまえ]を==書[か]いてくださいませんか==。','こちらに名前[なまえ]を==書[か]いていただけませんか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use て/で form before くださいませんか (never dictionary form or ます-stem)!',
     wrong:'こちらに住所[じゅうしょ]を書[か]きくださいませんか。',
     right:'こちらに住所[じゅうしょ]を==書[か]いてくださいませんか==。',
     reason:'`お書[か]きください` uses the ます-stem, YET **〜てくださいませんか** strictly requires **て / で form** (`書[か]いてくださいませんか`, `見[み]てくださいませんか`)!',
    },
    {
     kind:'boundary',
     badge:'NEVER drop the question particle か at the end!',
     wrong:'すみません、もう少[すこ]しゆっくり話[はな]してくださいません。',
     right:'すみません、もう少[すこ]しゆっくり==話[はな]してくださいませんか==。',
     reason:'Without **か**, `話[はな]してくださいません` stops being a request and means “you won’t speak slowly”! Always close with **か**!',
    },
   ],
  },
  writing:{
   heading:'Celebrate reaching the JLPT N4 finish line by writing 1–2 respectful requests using 〜てくださいませんか!',
   prompt:'Write 1–2 sentences using V-て / V-で + くださいませんか (keep both て-form and final か!).',
   starter:'すみませんが、（object）を（V-て / V-で）==くださいませんか==。',
   aids:[
    {ja:'見[み]てくださいませんか',meaning:'would you kindly look?'},
    {ja:'書[か]いてくださいませんか',meaning:'would you kindly write?'},
    {ja:'教[おし]えてくださいませんか',meaning:'would you kindly tell me?'},
    {ja:'手伝[てつだ]ってくださいませんか',meaning:'would you kindly help?'},
    {ja:'もう少[すこ]しゆっくり話[はな]してくださいませんか',meaning:'would you kindly speak a little slower?'},
   ],
   placeholder:'Write your respectful request 〜てくださいませんか…',
   rubric:[
    'Uses accurate て/で form (not dictionary or ます-stem) before くださいませんか.',
    'Includes final question particle か to respectfully invite the listener’s help.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==くださいませんか==',isJa:true},
    {key:'Keep か!',value:'Without `か` → negative statement (“won’t help”)!'},
    {key:'Viewpoint',value:'**くださる ↑** (giver’s kindness) · vs **いただく ↓** (G139)'},
    {key:'Verb form',value:'Always **て/で form** (`書[か]いてくださいませんか`), never ます-stem!'},
   ],
   exceptionTitle:'Keep V-て AND keep final か!',
   exceptionBody:'`書[か]きくださいませんか` × → **書[か]いてくださいませんか** ✓. Always close with **か** so it stays a gracious request!',
   reminder:{ja:'すみませんが、ここにもう一度[いちど]==書[か]いてくださいませんか==。',translation:'Excuse me, would you kindly write it here once more?'},
   relatedTitle:'Respectful request family',
   related:[
    {ja:'〜ていただけませんか',meaning:'polite request (recipient’s view · G139)'},
    {ja:'お／ご〜ください',meaning:'respectful guidance (G129)'},
    {ja:'Special respectful verbs',meaning:'くださる · いらっしゃる (G130)'},
   ],
  },
  practiceLead:'Use V-て/V-で + くださいませんか (keeping both て-form and final か!) to make respectful requests from the helper’s viewpoint (くださる).',
 },
};
