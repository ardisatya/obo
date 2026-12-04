export default {
 G106:{
  id:'G106',
  strandLabel:'Information & Sentence Structure · Personal Opinions & Inferences (と思う)',
  meaning:{
   heading:'Express a personal opinion, judgment, or inference softly.',
   lead:'In Japanese, stating an opinion bluntly like `これは便利[べんり]です` can sound overly assertive—adding ==〜と思[おも]います== (**と思[おも]う**) makes it warm, thoughtful, and collaborative! Put your entire thought into the **plain form (普通形[ふつうけい])**, seal it with the quotation particle ==と==, and finish with **思[おも]います**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Thought clause (普通形)',
    leftJa:'このアプリはとても便利[べんり]だ',
    leftSub:'This app is very convenient',
    bridgeJa:'==と==',
    bridgeLabel:'Quotation particle',
    rightLabel:'Speaker’s opinion verb',
    rightJa:'==思[おも]います==。',
    rightSub:'I think / I feel.',
   },
   breakdownTitle:'Sentence breakdown · 普通形 clause + と + 思います',
   tokens:[
    {ja:'このアプリは便利[べんり]だ',role:'Opinion content (普通形[ふつうけい])',literal:'this app is convenient'},
    {ja:'==と==',role:'Quotation marker',literal:'that',focus:true},
    {ja:'==思[おも]います==',role:'Speaker’s judgment (polite)',literal:'I think',focus:true},
   ],
   contextSignals:['普通形[ふつうけい]＋と思[おも]います','N / な-adj だ＋と思[おも]う','〜と思[おも]っています (3rd person)','どう思[おも]いますか (what do you think?)'],
  },
  formation:{
   heading:'Put the opinion clause in plain form, then attach と思[おも]います.',
   lead:'Politeness (`ます`) belongs only at the end (`思[おも]います`), so the clause before ==と== always takes the **plain form (普通形[ふつうけい])**. Two golden rules: **(1)** Non-past affirmative nouns and な-adjectives take ==だ== (`便利[べんり]==だ==と思[おも]います`, `雨[あめ]==だ==と思[おも]います`); **(2)** Verbs and い-adjectives **NEVER** take `だ` (`高[たか]いと思[おも]います`, `来[く]ると思[おも]います`)!',
   chainTitle:'Clause (普通形) + と + 思います / 思っています',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'降[ふ]る · 降[ふ]らない · 早[はや]い (no だ!)'},
    {form:'N / な-adj + ==だ== (non-past)',label:'休[やす]みだ · 便利[べんり]だ · 大丈夫[だいじょうぶ]だ'},
    {form:'==＋ と思[おも]います==',label:'Speaker’s personal opinion / guess',focus:true},
   ],
   tables:[
    {
     heading:'Connection table · 普通形[ふつうけい] ＋ と思[おも]います',
     headers:['Predicate type','Example sentence','Key rule'],
     rows:[
      {
       cells:['Verb (普通形[ふつうけい])','明日[あした]は雨[あめ]が==降[ふ]ると思[おも]います==。','Never use polite `降[ふ]りますと思[おも]います`!'],
       jaCols:[1],
       badge:{text:'No だ',tone:'mint'},
      },
      {
       cells:['い-adjective','このカバンは少[すこ]し==高[たか]いと思[おも]います==。','Never add だ (`高[たか]いだ` ×)!'],
       jaCols:[1],
       badge:{text:'No だ',tone:'mint'},
      },
      {
       cells:['Noun & な-adjective','時間[じかん]はまだ==大丈夫[だいじょうぶ]だと思[おも]います==。','Standard form includes **だ** (casual speech sometimes drops it).'],
       jaCols:[1],
       badge:{text:'Include だ!',tone:'sky'},
      },
      {
       cells:['Third-person opinion!','田中[たなか]さんはこの案[あん]が==いいと思[おも]っています==。','For someone else (`田中[たなか]さんは…`), use **と思[おも]っています**!'],
       jaCols:[1],
       badge:{text:'3rd person!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**`と思[おも]います` vs `と思[おも]っています`:** Use **と思[おも]います** for your own current opinion. To report **a third person’s opinion** (`母[はは]は…`, `田中[たなか]さんは…`) or a **long-held belief of your own**, use ==と思[おも]っています==!',
   qa:[
    {speaker:'A',ja:'新[あたら]しいデザインについて、どう思[おも]いますか。',translation:'What do you think of the new design?'},
    {speaker:'B',ja:'色[いろ]が明[あか]るくて、とても==見[み]やすいと思[おも]います==。',translation:'The colors are bright, so I think it’s very easy to read.'},
   ],
  },
  examples:{
   heading:'Your go-to pattern for class discussions, workplace meetings, weather guesses, and polite suggestions.',
   lead:'Notice where negation goes: to say “I don’t think they’ll come,” natural Japanese negates **inside the clause** (`来[こ]==ない==と思[おも]います`), rather than ending with `思[おも]いません`!',
   sentence:{
    label:'Sentence · Estimating arrival time',
    ja:'今[いま]から出[で]れば、三時[さんじ]の電車[でんしゃ]に==間[ま]に合[あ]うと思[おも]います==。',
    translation:'If we leave now, I think we’ll make the three o’clock train.',
    note:'間[ま]に合[あ]う (dictionary form) + と思[おも]います gives a personal estimate.',
   },
   dialogue:{
    label:'Dialogue · Asking a friend’s advice on a gift',
    turns:[
     {speaker:'A',ja:'母[はは]の日[ひ]のプレゼント、このスカーフはどう思[おも]う？',translation:'What do you think of this scarf for Mother’s Day?'},
     {speaker:'B',ja:'すてきだね！お母[かあ]さん、きっと==喜[よろこ]ぶと思[おも]う==よ。',translation:'It’s lovely! I think your mom is sure to love it.'},
    ],
    note:'喜[よろこ]ぶと思[おも]うよ (casual) offers a warm personal prediction.',
   },
   reading:{
    label:'Short reading · Discussing a venue for a team party',
    ja:'来月[らいげつ]の歓迎会[かんげいかい]の場所[ばしょ]について、チームで話[はな]し合[あ]いました。私[わたし]は駅[えき]から近[ちか]い和食[わしょく]の店[みせ]が==便利[べんり]だと思[おも]いました==。一方[いっぽう]、佐藤[さとう]さんは静[しず]かな個室[こしつ]のある店[みせ]のほうが==いいと思[おも]っている==ようです。明日[あした]までに決[き]める予定[よてい]です。',
    translation:'Our team discussed the venue for next month’s welcome party. I thought a Japanese restaurant near the station would be convenient. On the other hand, Sato-san seems to think a place with a quiet private room is better. We plan to decide by tomorrow.',
    note:'便利[べんり]だと思[おも]いました (speaker’s opinion with だ) vs いいと思[おも]っている (third-person opinion).',
   },
   comparison:{
    heading:'Comparison · 〜と思[おも]います (Speaker now) vs 〜と思[おも]っています (3rd person / Long-held)',
    columns:[
     {label:'〜と思[おも]います',tone:'mint'},
     {label:'〜と思[おも]っています',tone:'sky'},
    ],
    rows:[
     {aspect:'Who thinks it',cells:['**The speaker** (“I think / guess right now…”)','**A third person** (`田中[たなか]さんは…`) or a **long-held personal view**']},
     {aspect:'Nuance',cells:['On-the-spot judgment or inference','Ongoing belief / reporting someone else’s view']},
     {aspect:'Example',ja:true,cells:['私[わたし]はこれが==いいと思[おも]います==。','彼[かれ]はそれが==大切[たいせつ]だと思[おも]っています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never add だ after an い-adjective or verb!',
     wrong:'この電車[でんしゃ]のほうが早[はや]いだと思[おも]います。',
     right:'この電車[でんしゃ]のほうが==早[はや]いと思[おも]います==。',
     reason:'**だ** is only for **nouns and な-adjectives** (`便利[べんり]だと思[おも]う`). い-adjectives (`早[はや]い`) and verbs attach straight to **と思[おも]います**!',
    },
    {
     kind:'boundary',
     badge:'Use と思っています for a third person’s present opinion!',
     wrong:'田中[たなか]さんはこの計画[けいかく]が便利[べんり]だと思[おも]います。',
     right:'田中[たなか]さんはこの計画[けいかく]が==便利[べんり]だと思[おも]っています==。',
     reason:'You can’t voice someone else’s instantaneous inner thought directly—report a third person’s current opinion with **〜と思[おも]っています**.',
    },
   ],
  },
  writing:{
   heading:'Share one personal opinion or guess about tomorrow’s weather, food, or studying Japanese using 〜と思[おも]います!',
   prompt:'Write 1–2 sentences using 普通形[ふつうけい] + と思[おも]います (try one with N/な-adj だ!).',
   starter:'（topic）は（普通形[ふつうけい]）==と思[おも]います==。',
   aids:[
    {ja:'便利[べんり]だと思[おも]います',meaning:'I think it’s convenient'},
    {ja:'大丈夫[だいじょうぶ]だと思[おも]います',meaning:'I think it’s fine'},
    {ja:'面白[おもしろ]いと思[おも]います',meaning:'I think it’s interesting'},
    {ja:'〜ないと思[おも]います',meaning:'I don’t think…'},
    {ja:'〜と思[おも]っています',meaning:'(3rd person) thinks…'},
   ],
   placeholder:'Write your opinion or inference with 〜と思[おも]います…',
   rubric:[
    'Uses the plain form (普通形[ふつうけい]) before と思[おも]います.',
    'Includes だ for non-past affirmative nouns/な-adjectives and omits だ after い-adjectives/verbs.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==と思[おも]います== (no だ!)',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だと思[おも]います==',isJa:true},
    {key:'Natural negation',value:'〜==ないと思[おも]います== (negate inside clause)',isJa:true},
    {key:'3rd person',value:'田中[たなか]さんは〜==と思[おも]っています==',isJa:true},
   ],
   exceptionTitle:'Double-check だ before と思う!',
   exceptionBody:'`便利[べんり]だと思[おも]う` ✓ · `早[はや]いだと思[おも]う` × (`早[はや]いと思[おも]う` ✓). For someone else’s opinion, use **と思[おも]っています**!',
   reminder:{ja:'毎日[まいにち]少[すこ]しずつ続[つづ]けるのが==大切[たいせつ]だと思[おも]います==。',translation:'I think it is important to keep going bit by bit every day.'},
   relatedTitle:'Quoting & information family',
   related:[
    {ja:'〜と言[い]う',meaning:'quote direct/indirect speech (G107)'},
    {ja:'〜と言[い]っていた',meaning:'relay earlier speech (G108)'},
    {ja:'〜かもしれない',meaning:'might / maybe (low certainty)'},
   ],
  },
  practiceLead:'Use plain form (with だ on N/な-adj, never on V/い-adj) before と思[おも]います, and switch to と思[おも]っています for a third person’s opinion.',
 },

 G107:{
  id:'G107',
  strandLabel:'Information & Sentence Structure · Quoting Speech (と言う)',
  meaning:{
   heading:'Quote what someone said either directly or indirectly.',
   lead:'Want to report what a teacher, clerk, or friend said? Mark the utterance with the quotation particle ==と== + ==言[い]う== (**と言[い]いました**)! You have two clean modes: **(1) Direct quotes** inside `「…」` keep the original wording intact (including `です/ます`), while **(2) Indirect quotes** without `「」` convert the speech to the **plain form (普通形[ふつうけい])**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Quoted speech (「direct」 or 普通形)',
    leftJa:'明日[あした]は休[やす]みだ',
    leftSub:'“Tomorrow is a day off” (indirect)',
    bridgeJa:'==と==',
    bridgeLabel:'Quotation particle (never を!)',
    rightLabel:'Reporting verb',
    rightJa:'先生[せんせい]が==言[い]いました==。',
    rightSub:'The teacher said.',
   },
   breakdownTitle:'Sentence breakdown · quoted speech + と + 言いました',
   tokens:[
    {ja:'先生[せんせい]は',role:'Original speaker',literal:'the teacher'},
    {ja:'明日[あした]は休[やす]みだ==と==',role:'Quoted content + と',literal:'that tomorrow is off',focus:true},
    {ja:'==言[い]いました==',role:'Reporting verb',literal:'said',focus:true},
   ],
   contextSignals:['「〜」と言[い]いました (direct)','普通形[ふつうけい]＋と言[い]いました','〜と言[い]います (is called / named)','と (never を!)'],
  },
  formation:{
   heading:'Mark the quoted speech with と, then close with 言[い]う.',
   lead:'The distinction is crystal clear: inside quotation marks ==「…」と言[い]う==, keep the original words verbatim (`「ありがとうございます」と言[い]いました`). Without quotation marks (indirect speech), switch to **普通形[ふつうけい] + **==と言[い]う== and **keep だ** on non-past affirmative nouns/な-adjectives (`休[やす]み==だ==と言[い]いました`, `大丈夫[だいじょうぶ]==だ==と言[い]いました`)!',
   chainTitle:'「exact words」 / 普通形 + と + 言う / 言いました',
   chainKind:'formula',
   steps:[
    {form:'Direct quote: 「〜です／ます」',label:'Original wording kept inside 「」'},
    {form:'Indirect quote: 普通形[ふつうけい]',label:'来[く]る · 高[たか]い · 休[やす]みだ (keep だ!)'},
    {form:'==＋ と言[い]いました==',label:'Report the utterance (always と!)',focus:true},
   ],
   tables:[
    {
     heading:'Three core uses of 〜と言[い]う in JLPT N4',
     headers:['Use','Example sentence','Note'],
     rows:[
      {
       cells:['Direct quote','店員[てんいん]は「少々[しょうしょう]お待[ま]ちください」==と言[い]いました==。','Polite endings and greetings stay intact inside `「」`.'],
       jaCols:[1],
       badge:{text:'Direct 「」',tone:'mint'},
      },
      {
       cells:['Indirect quote','先生[せんせい]は来週[らいしゅう]テストがある==と言[い]いました==。','Speech shifts to **普通形[ふつうけい]** (no `ます/です`).'],
       jaCols:[1],
       badge:{text:'Indirect',tone:'sky'},
      },
      {
       cells:['Naming / Calling','日本[にほん]では、これを「おにぎり」==と言[い]います==。','Also means **“is called …”** or introduces your name (`田中[たなか]と言[い]います`).'],
       jaCols:[1],
       badge:{text:'“Is called …”',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**`と言[い]いました` (G107) vs `と言[い]っていました` (G108):** **〜と言[い]いました** reports **a single past act of speaking** (`「おはよう」と言[い]いました` = “She said good morning”). When **relaying a message or info you heard earlier to someone else** (“Yui said she’s coming tomorrow”), Japanese strongly prefers **〜と言[い]っていました** (G108)!',
   qa:[
    {speaker:'A',ja:'お医者[いしゃ]さんは何[なん]と言[い]いましたか。',translation:'What did the doctor say?'},
    {speaker:'B',ja:'二[に]、三日[さんにち]ゆっくり休[やす]めば==大丈夫[だいじょうぶ]だと言[い]いました==。',translation:'The doctor said I’ll be fine if I rest quietly for two or three days.'},
   ],
  },
  examples:{
   heading:'Essential for reporting dialogues, announcements, doctor’s advice, and asking what things are called in Japanese.',
   lead:'Keep these two golden questions handy: **何[なん]と言[い]いましたか** (“What did they say?”) and **日本語[にほんご]で何[なん]と言[い]いますか** (“What is this called in Japanese?”)!',
   sentence:{
    label:'Sentence · Indirect report of an announcement',
    ja:'駅員[えきいん]さんは、電車[でんしゃ]が十分[じゅっぷん]ほど==遅[おく]れると言[い]いました==。',
    translation:'The station attendant said that the train would be about ten minutes late.',
    note:'遅[おく]れる (plain form) + と言[い]いました summarizes the announcement indirectly.',
   },
   dialogue:{
    label:'Dialogue · Asking about mealtime expressions in Japan',
    turns:[
     {speaker:'A',ja:'食事[しょくじ]の前[まえ]に、日本[にほん]では何[なん]と言[い]いますか。',translation:'What do people say before a meal in Japan?'},
     {speaker:'B',ja:'「いただきます」==と言[い]います==よ。食[た]べ終[お]わったら「ごちそうさまでした」==と言[い]います==。',translation:'They say “itadakimasu.” And when they finish eating, they say “gochisousama deshita.”'},
    ],
    note:'Direct quotes inside 「」 preserve set expressions verbatim.',
   },
   reading:{
    label:'Short reading · Encouraging words from a coach',
    ja:'試合[しあい]の前[まえ]、緊張[きんちょう]していた私[わたし]にコーチが近[ちか]づいてきました。コーチは「今[いま]までの練習[れんしゅう]を信[しん]じて、思[おも]い切[き]りやろう」==と言[い]いました==。また、結果[けっか]よりも最後[さいご]まであきらめないことが==大切[たいせつ]だと言[い]いました==。その言葉[ことば]で気持[きも]ちが軽[かる]くなりました。',
    translation:'Before the match, the coach walked over to me as I stood nervously. The coach said, “Trust your training so far and give it everything you’ve got.” He also said that not giving up until the end is more important than the result. Those words put my mind at ease.',
    note:'Pairs a direct quote (`「…」と言[い]いました`) with an indirect quote (`大切[たいせつ]だと言[い]いました`).',
   },
   comparison:{
    heading:'Comparison · Direct Quote 「…」と言[い]う vs Indirect Quote 普通形[ふつうけい]＋と言[い]う',
    columns:[
     {label:'Direct quote 「…」',tone:'mint'},
     {label:'Indirect quote',tone:'sky'},
    ],
    rows:[
     {aspect:'Form before と',cells:['**Exact original words** (including `です/ます`, greetings)','**Plain form (普通形[ふつうけい])** + mandatory `だ` on N/な-adj']},
     {aspect:'Best for',cells:['Exact phrasing, greetings, vivid dialogue','Summarizing announcements, messages, or advice']},
     {aspect:'Example',ja:true,cells:['「明日[あした]は休[やす]みです」==と言[い]いました==。','明日[あした]は==休[やす]みだと言[い]いました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always use particle と before 言う—never を!',
     wrong:'友達[ともだち]は明日[あした]来[く]るを言[い]いました。',
     right:'友達[ともだち]は明日[あした]来[く]る==と言[い]いました==。',
     reason:'Quoted content is always marked by **と**, not を (`を` is only for simple noun objects like `名前[なまえ]を言[い]う`).',
    },
    {
     kind:'boundary',
     badge:'In indirect quotes, change です → だ and do not drop だ!',
     wrong:'先生[せんせい]は明日[あした]は休[やす]みですと言[い]いました。',
     right:'先生[せんせい]は明日[あした]は==休[やす]みだと言[い]いました==。',
     reason:'Without `「」`, change `です` to plain **だ** (`休[やす]みだと言[い]いました`), and don’t omit だ (`休[やす]みと言[い]いました` ×)!',
    },
   ],
  },
  writing:{
   heading:'Report something a friend, teacher, or doctor told you recently (direct or indirect) using 〜と言[い]いました!',
   prompt:'Write 1–2 sentences using 「〜」と言[い]いました or 普通形[ふつうけい] + と言[い]いました.',
   starter:'（person）は（speech 普通形[ふつうけい]）==と言[い]いました==。',
   aids:[
    {ja:'〜と言[い]いました',meaning:'said that…'},
    {ja:'大丈夫[だいじょうぶ]だと言[い]いました',meaning:'said it’s okay'},
    {ja:'「〜」と言[い]います',meaning:'is called “…”'},
    {ja:'明日[あした]来[く]ると言[い]いました',meaning:'said they’ll come tomorrow'},
    {ja:'ありがとうと言[い]いました',meaning:'said thank you'},
   ],
   placeholder:'Write your quoted speech sentence with 〜と言[い]いました…',
   rubric:[
    'Uses particle と (never を) before 言[い]う.',
    'Keeps です/ます only inside 「」, or uses complete plain form (with だ on N/な-adj) for indirect quotes.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Direct',value:'「exact words」 + ==と言[い]いました==',isJa:true},
    {key:'Indirect',value:'普通形[ふつうけい] (N/な-adj だ) + ==と言[い]いました==',isJa:true},
    {key:'Naming',value:'これを「〜」==と言[い]います== (is called “…”)',isJa:true},
    {key:'Particle',value:'Always ==と== (never を!) before 言[い]う',isJa:true},
   ],
   exceptionTitle:'Check 「」 marks and だ!',
   exceptionBody:'With `「」`: `「休[やす]みです」と言[い]った`. Without `「」`: `休[やす]みだと言[い]った` (neither `休[やす]みですと言[い]った` nor `休[やす]みと言[い]った`!).',
   reminder:{ja:'先生[せんせい]は明日[あした]のテストは==簡単[かんたん]だと言[い]いました==。',translation:'The teacher said tomorrow’s test will be easy.'},
   relatedTitle:'Quoting & reporting family',
   related:[
    {ja:'〜と言[い]っていた',meaning:'relay earlier speech (G108)'},
    {ja:'〜と思[おも]う',meaning:'personal opinion (G106)'},
    {ja:'〜という＋N',meaning:'called / with the message… (G111)'},
   ],
  },
  practiceLead:'Use particle と (never を) before 言[い]う; keep original polite wording inside 「」, or use complete plain form (with だ) for indirect quotes.',
 },

 G108:{
  id:'G108',
  strandLabel:'Information & Sentence Structure · Relaying Speech (と言っていた)',
  meaning:{
   heading:'Relay a statement or message you heard earlier to someone else.',
   lead:'Earlier this morning Yui told you she’ll arrive at three, and now a coworker asks about her? In real Japanese, you don’t say `来[く]ると言[い]いました`—you use ==〜と言[い]っていました== (**と言[い]っていた**)! The `ていた` ending acts like a warm bridge: “Yui was saying earlier that… (passing the word along to you).”',
   visual:{
    mode:'perspective',
    actorRole:'Original speaker (earlier)',
    actorJa:'ユイさん',
    actorSub:'Earlier said: 「明日[あした]来[き]ます」',
    actionJa:'明日[あした]来[く]る==と言[い]っていました==',
    actionLabel:'You relay that message to someone else',
    targetRole:'Current listener',
    targetJa:'あなた（同僚[どうりょう]・友達[ともだち]）',
    targetSub:'Receives the relayed update',
   },
   breakdownTitle:'Sentence breakdown · message (普通形) + と言っていました',
   tokens:[
    {ja:'ユイさんは',role:'Original speaker',literal:'Yui-san'},
    {ja:'明日[あした]来[く]る==と==',role:'Message (original tense!)',literal:'will come tomorrow'},
    {ja:'==言[い]っていました==',role:'Relaying earlier speech',literal:'was saying earlier',focus:true},
   ],
   contextSignals:['普通形[ふつうけい]＋と言[い]っていました','N / な-adj だ＋と言[い]っていた','〜と頼[たの]んでいました','Keep original tense! (明日[あした]来[く]る)'],
  },
  formation:{
   heading:'Put the message in plain form in its original tense before と言[い]っていました.',
   lead:'Here is the #1 rule English speakers trip over with ==〜と言[い]っていました==: **DO NOT backshift the verb inside the quote to past tense** just because `言[い]っていました` is past! If Yui said “I’ll come tomorrow,” keep non-past `明日[あした]==来[く]る==と言[い]っていました` (NOT `来[き]たと言[い]っていました`!), and keep ==だ== on nouns/な-adjectives (`大変[たいへん]==だ==と言[い]っていました`)!',
   chainTitle:'Message clause (普通形 · original tense) + と + 言っていた / 言っていました',
   chainKind:'formula',
   steps:[
    {form:'Yui’s words: 「明日[あした]行[い]きます」',label:'Time = future (non-past)'},
    {form:'Convert to 普通形[ふつうけい]: 明日[あした]行[い]く',label:'Keep non-past! (N/な-adj take だ)'},
    {form:'==明日[あした]行[い]くと言[い]っていました==',label:'Relay the message to a listener',focus:true},
   ],
   tables:[
    {
     heading:'Keeping the original tense inside 〜と言[い]っていました',
     headers:['Earlier wording','Relayed with と言[い]っていました','Watch the tense!'],
     rows:[
      {
       cells:['「明日[あした]参加[さんか]します」','明日[あした]==参加[さんか]する==と言[い]っていました。','Keep **参加[さんか]する** (non-past) since the event is tomorrow!'],
       jaCols:[0,1],
       badge:{text:'Keep non-past',tone:'mint'},
      },
      {
       cells:['「昨日[きのう]見[み]ました」','昨日[きのう]==見[み]た==と言[い]っていました。','Use **見[み]た** (past) only when the event itself was already past!'],
       jaCols:[0,1],
       badge:{text:'Actually past',tone:'sky'},
      },
      {
       cells:['「今週[こんしゅう]は大変[たいへん]です」','今週[こんしゅう]は==大変[たいへん]だ==と言[い]っていました。','Nouns and な-adjectives MUST keep **だ** before と!'],
       jaCols:[0,1],
       badge:{text:'Keep だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Never replace `言[い]っていました` with `聞[き]っていました`!** To report what someone else said, make that person the topic + **と言[い]っていました** (`佐藤[さとう]さんは行[い]く==と言[い]っていました==`). If you switch to your own listener viewpoint, use **と聞[き]きました** (`佐藤[さとう]さんから行[い]く==と聞[き]きました==`), never `聞[き]っていました`!',
   qa:[
    {speaker:'A',ja:'あれ、山田[やまだ]さんは今日[きょう]の飲[の]み会[かい]に来[き]ますか。',translation:'Wait, is Yamada-san coming to tonight’s get-together?'},
    {speaker:'B',ja:'さっき話[はな]したら、仕事[しごと]が終[お]わってから少[すこ]し==遅[おく]れて来[く]ると言[い]っていました==よ。',translation:'When I talked to him earlier, he said he’d come a bit late after finishing work.'},
   ],
  },
  examples:{
   heading:'Everyday lifesaver for team coordination, passing on family messages, and sharing updates from friends.',
   lead:'Notice that **〜と言[い]っていました** implies the message **still matters right now as you relay it**—that’s why it sounds far more natural than `言[い]いました` when passing along updates!',
   sentence:{
    label:'Sentence · Relaying a coworker’s schedule update',
    ja:'木村[きむら]さんは、会議[かいぎ]の資料[しりょう]を午後[ごご]までに==送[おく]ると言[い]っていました==。',
    translation:'Kimura-san said earlier that he would send the meeting materials by this afternoon.',
    note:'送[おく]る stays non-past (still upcoming) + と言[い]っていました.',
   },
   dialogue:{
    label:'Dialogue · Passing along Mom’s message at home',
    turns:[
     {speaker:'A',ja:'あれ、お母[かあ]さんはまだ帰[かえ]ってこないの？',translation:'Huh, isn’t Mom home yet?'},
     {speaker:'B',ja:'うん、スーパーに寄[よ]ってから帰[かえ]るから、六時[ろくじ]ごろに==なると言[い]っていた==よ。',translation:'Yeah, she said she’d stop by the supermarket first, so she’ll be back around six.'},
    ],
    note:'なると言[い]っていた (casual) relays Mom’s update so Dad knows when to expect her.',
   },
   reading:{
    label:'Short reading · Relaying a classroom schedule change',
    ja:'今朝[けさ]、教室[きょうしつ]で先生[せんせい]に会[あ]いました。先生[せんせい]は来週[らいしゅう]の火曜日[かようび]の授業[じゅぎょう]は図書館[としょかん]で==行[おこな]うと言[い]っていました==。また、辞書[じしょ]を持[も]ってくるのを忘[わす]れないでほしいとも==言[い]っていました==ので、クラスのグループにも連絡[れんらく]しておきました。',
    translation:'This morning I ran into our teacher in the classroom. The teacher said next Tuesday’s class will be held in the library. They also said they hope we won’t forget to bring our dictionaries, so I posted a note in our class group chat too.',
    note:'行[おこな]うと言[い]っていました passes on an announcement that remains relevant for next week.',
   },
   comparison:{
    heading:'Comparison · 〜と言[い]っていました (G108) vs 〜と言[い]いました (G107)',
    columns:[
     {label:'〜と言[い]っていました (G108)',tone:'mint'},
     {label:'〜と言[い]いました (G107)',tone:'sky'},
    ],
    rows:[
     {aspect:'Core function',cells:['**Relaying a message/info** heard earlier to someone else','**Reporting a single act of speaking** at one moment']},
     {aspect:'Best situation',cells:['“Tanaka told me earlier he’s coming tomorrow”','“As he walked in, he said ‘Excuse me’”']},
     {aspect:'Example',ja:true,cells:['田中[たなか]さんは明日[あした]来[く]る==と言[い]っていました==。','彼[かれ]は「失礼[しつれい]します」==と言[い]いました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do NOT backshift a future plan inside the quote to past tense!',
     wrong:'ユイさんは明日[あした]パーティーに来[き]たと言[い]っていました。',
     right:'ユイさんは明日[あした]パーティーに==来[く]ると言[い]っていました==。',
     reason:'Because the party is **tomorrow** (still future), keep **来[く]る**! Past tense belongs only on **言[い]っていました**.',
    },
    {
     kind:'boundary',
     badge:'Keep だ on nouns/な-adjectives and never substitute 聞っていた!',
     wrong:'鈴木[すずき]さんは今週[こんしゅう]はひまと聞[き]っていました。',
     right:'鈴木[すずき]さんは今週[こんしゅう]は==ひまだと言[い]っていました==。',
     reason:'Use **言[い]っていました** (never `聞[き]っていました`!), and retain **だ** after the な-adjective (`ひまだ`)!',
    },
   ],
  },
  writing:{
   heading:'Relay one message or update you heard recently from a friend, family member, or coworker using 〜と言[い]っていました!',
   prompt:'Write 1–2 sentences using （person）は + 普通形[ふつうけい] + と言[い]っていました (keep the original tense!).',
   starter:'（person）は（message 普通形[ふつうけい]）==と言[い]っていました==。',
   aids:[
    {ja:'明日[あした]来[く]ると言[い]っていました',meaning:'said they’ll come tomorrow'},
    {ja:'少[すこ]し遅[おく]れると言[い]っていました',meaning:'said they’ll be a bit late'},
    {ja:'大変[たいへん]だと言[い]っていました',meaning:'said it’s tough/busy'},
    {ja:'大丈夫[だいじょうぶ]だと言[い]っていました',meaning:'said it’s fine'},
    {ja:'おいしいと言[い]っていました',meaning:'said it’s delicious'},
   ],
   placeholder:'Relay a message using 〜と言[い]っていました…',
   rubric:[
    'Preserves the original tense of the message (non-past for future plans) before と言[い]っていました.',
    'Includes だ on non-past affirmative N/な-adj and uses 言[い]っていました (not 聞[き]っていた).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'普通形[ふつうけい] + ==と言[い]っていた / 言[い]っていました==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だと言[い]っていました== (keep だ!)',isJa:true},
    {key:'Inner tense',value:'Keep **original tense** (`明日[あした]来[く]る`, not 来[き]た!)',isJa:true},
    {key:'Not 聞っていた',value:'They said = ==言[い]っていました== · I heard = 聞[き]きました',isJa:true},
   ],
   exceptionTitle:'Never backshift the inner verb to past!',
   exceptionBody:'If Yui said she’ll come tomorrow, keep **明日[あした]来[く]ると言[い]っていました**—only `言[い]っていました` is past!',
   reminder:{ja:'田中[たなか]さんは午後[ごご]三時[さんじ]に戻[もど]る==と言[い]っていました==。',translation:'Tanaka-san said he’d be back at three in the afternoon.'},
   relatedTitle:'Quoting & relaying family',
   related:[
    {ja:'〜と言[い]う',meaning:'quote a single utterance (G107)'},
    {ja:'〜そうだ (hearsay)',meaning:'I heard that… (G073)'},
    {ja:'〜によると',meaning:'according to a source'},
   ],
  },
  practiceLead:'Put the relayed message in plain form while keeping its original tense (and だ on N/な-adj), then finish with と言[い]っていました.',
 },

 G109:{
  id:'G109',
  strandLabel:'Information & Sentence Structure · Embedded Yes/No Questions (かどうか)',
  meaning:{
   heading:'Embed a yes-or-no question inside a larger sentence.',
   lead:'“I don’t know **whether it will rain tomorrow or not**,” or “Let’s check **whether the shop is open today**”! Whenever you embed a yes/no question before verbs like `分[わ]かる`, `知[し]っている`, `調[しら]べる`, or `確[たし]かめる`, wrap the clause with ==〜かどうか==!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Yes/No question (普通形 · NO だ!)',
    leftJa:'明日[あした]の店[みせ]が開[あ]いている',
    leftSub:'Whether the shop is open tomorrow',
    bridgeJa:'==かどうか==',
    bridgeLabel:'“whether or not”',
    rightLabel:'Main verb (know / check / ask)',
    rightJa:'電話[でんわ]で調[しら]べます。',
    rightSub:'I’ll check by phone.',
   },
   breakdownTitle:'Sentence breakdown · 普通形 clause (no だ!) + かどうか + V',
   tokens:[
    {ja:'店[みせ]が開[あ]いている',role:'Yes/No question (普通形[ふつうけい])',literal:'the shop is open'},
    {ja:'==かどうか==、',role:'Yes/No embedder',literal:'whether or not',focus:true},
    {ja:'電話[でんわ]で調[しら]べます',role:'Main verb (check/know)',literal:'check by phone'},
   ],
   contextSignals:['〜かどうか分[わ]かりません','〜かどうか調[しら]べます','N / な-adj (NO だ!)＋かどうか','No WH question words!'],
  },
  formation:{
   heading:'Attach かどうか to plain forms, dropping だ on nouns and な-adjectives.',
   lead:'Here is the biggest contrast between ==〜かどうか== and `と思[おも]う` (G106): **before かどうか, the copula だ on non-past affirmative nouns and な-adjectives MUST BE DROPPED**! Write `休[やす]み==かどうか==` (never `休[やす]みだかどうか`!) and `便利[べんり]==かどうか==` (never `便利[べんり]だかどうか`!). Polite `ます/です` is also never used inside the embedded clause.',
   chainTitle:'Yes/No question (普通形 without だ) + かどうか + 分かる / 調べる',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'来[く]る · 開[あ]いている · おいしい'},
    {form:'N / な-adj (DROP だ!)',label:'休[やす]み · 便利[べんり] · 本当[ほんとう]'},
    {form:'==＋ かどうか== + main V',label:'休[やす]みかどうか調[しら]べます',focus:true},
   ],
   tables:[
    {
     heading:'Connection table · 普通形[ふつうけい] ＋ かどうか (watch だ!)',
     headers:['Predicate type','Correct (✓)','Wrong (✕)'],
     rows:[
      {
       cells:['Verb','彼[かれ]が==来[く]るかどうか==分[わ]かりません。','来[き]ますかどうか ×'],
       jaCols:[1,2],
       badge:{text:'普通形',tone:'mint'},
      },
      {
       cells:['い-adjective','サイズがあうか、==着[き]やすいかどうか==試[ため]します。','着[き]やすいですかどうか ×'],
       jaCols:[1,2],
       badge:{text:'普通形',tone:'mint'},
      },
      {
       cells:['Noun','明日[あした]が==休[やす]みかどうか==確[たし]かめます。','休[やす]みだかどうか ×'],
       jaCols:[1,2],
       badge:{text:'Drop だ!',tone:'sky'},
      },
      {
       cells:['な-adjective','この辺[あた]りが==静[しず]かかどうか==見[み]に行[い]きます。','静[しず]かだかどうか ×'],
       jaCols:[1,2],
       badge:{text:'Drop だ!',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Unit 16’s #1 anti-collision rule:** **〜かどうか** is strictly for **Yes/No** questions! The moment a question word like **いつ, どこ, だれ, 何時[なんじ], いくら** appears, **NEVER add どうか**—use **か** alone (G110): `何時[なんじ]に始[はじ]まる==か==` ✓ (NEVER `何時[なんじ]に始[はじ]まるかどうか` ×)!',
   qa:[
    {speaker:'A',ja:'今日[きょう]、美術館[びじゅつかん]は開[あ]いていますか。',translation:'Is the art museum open today?'},
    {speaker:'B',ja:'うーん、月曜日[げつようび]だから==開[あ]いているかどうか==分[わ]かりません。ネットで調[しら]べてみますね。',translation:'Hmm, since it’s Monday, I don’t know whether it’s open or not. Let me check online.'},
   ],
  },
  examples:{
   heading:'Everyday workhorse for checking schedules, seat availability, product fit, or whether a rumor is true.',
   lead:'In quick conversation native speakers sometimes shorten `〜かどうか` to `〜か`, but on JLPT N4 full **〜かどうか** is the canonical marker for embedded yes/no questions!',
   sentence:{
    label:'Sentence · Checking availability before booking',
    ja:'週末[しゅうまつ]に席[せき]が空[あ]いている==かどうか==、レストランに電話[でんわ]して聞[き]きました。',
    translation:'I called the restaurant to ask whether they have seats available this weekend.',
    note:'空[あ]いている (plain form) + かどうか embeds the yes/no question cleanly.',
   },
   dialogue:{
    label:'Dialogue · Checking if a friend can join',
    turns:[
     {speaker:'A',ja:'来週[らいしゅう]のバーベキュー、ケンさんも参加[さんか]する？',translation:'Is Ken joining next week’s barbecue too?'},
     {speaker:'B',ja:'まだ仕事[しごと]の予定[よてい]が出[で]ていないから、==行[い]けるかどうか==分[わ]からないんだって。',translation:'He says his work schedule isn’t out yet, so he doesn’t know whether he can go or not.'},
    ],
    note:'行[い]けるかどうか分[わ]からない embeds a potential yes/no question into a report.',
   },
   reading:{
    label:'Short reading · Apartment hunting',
    ja:'引[ひ]っ越[こ]しのために、新[あたら]しいアパートを探[さが]しています。駅[えき]から近[ちか]い==かどうか==も大事[だいじ]ですが、夜[よる]に周[まわ]りが==静[しず]かかどうか==も気[き]になります。今度[こんど]の日曜日[にちようび]に実際[じっさい]に見[み]に行[い]って、住[す]みやすい==かどうか==確[たし]かめるつもりです。',
    translation:'I’m looking for a new apartment to move into. Whether it’s close to the station matters, of course, but I also care about whether the neighborhood is quiet at night. This Sunday I plan to visit in person to check whether it’s comfortable to live in.',
    note:'近[ちか]いかどうか (い-adj), 静[しず]かかどうか (な-adj without だ!), and 住[す]みやすいかどうか (い-adj).',
   },
   comparison:{
    heading:'Comparison · 〜かどうか (Yes/No · G109) vs Question word＋か (WH · G110)',
    columns:[
     {label:'〜かどうか (G109)',tone:'mint'},
     {label:'Question word＋か (G110)',tone:'sky'},
    ],
    rows:[
     {aspect:'Question type',cells:['**Yes / No** question (no WH word)','**Specific info** (`いつ・どこ・何時[なんじ]・だれ・いくら`)']},
     {aspect:'だ rule',cells:['**DROP だ** on N/な-adj (`休[やす]みかどうか`)','**DROP だ** on N/な-adj (`いくらか`)']},
     {aspect:'Example',ja:true,cells:['明日[あした]==雨[あめ]かどうか==分[わ]からない。','==いつ==出発[しゅっぱつ]する==か==分[わ]からない。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'DROP だ after nouns and な-adjectives before かどうか!',
     wrong:'このパソコンが便利[べんり]だかどうか使[つか]ってみないと分[わ]かりません。',
     right:'このパソコンが==便利[べんり]かどうか==使[つか]ってみないと分[わ]かりません。',
     reason:'Unlike `と思[おも]う`, before **かどうか** the copula **だ must be omitted** (`便利[べんり]かどうか`, `休[やす]みかどうか`)!',
    },
    {
     kind:'boundary',
     badge:'NEVER pair かどうか with a WH question word (いつ・どこ・何時)!',
     wrong:'映画[えいが]が何時[なんじ]に始[はじ]まるかどうか知[し]っていますか。',
     right:'映画[えいが]が==何時[なんじ]に始[はじ]まるか==知[し]っていますか。',
     reason:'Once a WH word like **何時[なんじ]** is present, it’s no longer a yes/no question—drop `どうか` and use **か** alone (G110)!',
    },
   ],
  },
  writing:{
   heading:'Write one thing you don’t know yet or want to check (“whether … or not”) using 〜かどうか!',
   prompt:'Write 1–2 sentences using 普通形[ふつうけい] (without だ) + かどうか + 分[わ]かりません / 調[しら]べます.',
   starter:'（yes/no question 普通形[ふつうけい] no だ）==かどうか==、（分[わ]かりません / 調[しら]べます）。',
   aids:[
    {ja:'〜かどうか分[わ]かりません',meaning:'don’t know whether… or not'},
    {ja:'〜かどうか調[しら]べます',meaning:'check whether… or not'},
    {ja:'開[あ]いているかどうか',meaning:'whether it’s open or not'},
    {ja:'休[やす]みかどうか',meaning:'whether it’s a day off or not'},
    {ja:'間[ま]に合[あ]うかどうか',meaning:'whether we’ll make it in time'},
   ],
   placeholder:'Write your embedded yes/no question with 〜かどうか…',
   rubric:[
    'Uses plain form without ます/です and omits だ on N/な-adj before かどうか.',
    'Used strictly for yes/no questions (no WH question words mixed in).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==かどうか==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj (**drop だ!**) + ==かどうか==',isJa:true},
    {key:'Main verbs',value:'分[わ]かる · 知[し]っている · 調[しら]べる · 聞[き]く',isJa:true},
    {key:'No WH words!',value:'With `いつ・どこ` → use ==か== only (G110)',isJa:true},
   ],
   exceptionTitle:'Drop だ & keep WH words out!',
   exceptionBody:'`休[やす]みだかどうか` × → **休[やす]みかどうか** ✓. `どこへ行[い]くかどうか` × → **どこへ行[い]くか** ✓!',
   reminder:{ja:'明日[あした]の会議[かいぎ]に出[で]られる==かどうか==、後[あと]で連絡[れんらく]します。',translation:'I’ll let you know later whether I can attend tomorrow’s meeting or not.'},
   relatedTitle:'Embedded question family',
   related:[
    {ja:'Question word＋か',meaning:'embedded WH-questions (G110)'},
    {ja:'〜と思[おも]う',meaning:'personal opinion (keeps だ!)'},
    {ja:'〜ということ',meaning:'packaging a fact as a noun'},
   ],
  },
  practiceLead:'Put yes/no questions in plain form without ます/です (dropping だ on N/な-adj) before かどうか, and never combine it with WH question words.',
 },

 G110:{
  id:'G110',
  strandLabel:'Information & Sentence Structure · Embedded WH-Questions (Question word＋か)',
  meaning:{
   heading:'Embed a specific-information question inside a larger sentence.',
   lead:'The direct twin of G109! Whenever you want to say “Please tell me **what time the event starts**,” “I forgot **where I put my keys**,” or “Let’s decide **who is in charge**,” wrap the WH-clause in **普通形[ふつうけい] + **==か== (no `どうか`)!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'WH-question clause (WH + 普通形 no だ)',
    leftJa:'会議[かいぎ]が何時[なんじ]に始[はじ]まる',
    leftSub:'What time the meeting starts',
    bridgeJa:'==か==',
    bridgeLabel:'WH embedder (no どうか!)',
    rightLabel:'Main predicate (know / tell / check)',
    rightJa:'教[おし]えてください。',
    rightSub:'Please tell me.',
   },
   breakdownTitle:'Sentence breakdown · question word + 普通形 (no だ) + か + V',
   tokens:[
    {ja:'会議[かいぎ]が何時[なんじ]に',role:'WH question word',literal:'what time the meeting'},
    {ja:'始[はじ]まる==か==、',role:'Plain form + か',literal:'starts (embedded)',focus:true},
    {ja:'教[おし]えてください',role:'Main verb',literal:'please tell me'},
   ],
   contextSignals:['いつ〜か分[わ]かりません','どこに〜か忘[わす]れました','何時[なんじ]に〜か教[おし]えて','いくら＋か (no だ!)'],
  },
  formation:{
   heading:'Attach か alone to a plain WH-question clause without どうか.',
   lead:'The connection mirrors G109 exactly: **(1)** Keep the embedded clause in **plain form (普通形[ふつうけい])**, never `ます/です`; **(2)** After non-past affirmative nouns and な-adjectives (including noun-like question words such as **いくら**, **だれ**, **どれ**, **何[なに]**!), **DROP だ** (`チケットが==いくらか==`, `==誰[だれ]が担当[たんとう]か==`); **(3)** Close with ==か== alone—never attach `どうか`!',
   chainTitle:'WH word (いつ・どこ・だれ・いくら…) + 普通形 (no だ) + か + V',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'どこへ行[い]く · どのくらい遠[とお]い'},
    {form:'N / な-adj / いくら (DROP だ!)',label:'チケットがいくら · 誰[だれ]が担当[たんとう]'},
    {form:'==＋ か== + 分[わ]かる / 教[おし]える',label:'どこへ行[い]くか決[き]めました',focus:true},
   ],
   tables:[
    {
     heading:'Examples of Question word ＋ か across question types',
     headers:['Question word','Example sentence','Form note'],
     rows:[
      {
       cells:['いつ / 何時[なんじ]に','パーティーが==何時[なんじ]に始[はじ]まるか==知[し]っていますか。','Plain verb (`始[はじ]まる`) + `か`.'],
       jaCols:[1],
       badge:{text:'Time',tone:'mint'},
      },
      {
       cells:['どこ / どうやって','駅[えき]まで==どうやって行[い]くか==地図[ちず]で調[しら]べます。','Plain verb (`行[い]く`) + `か`.'],
       jaCols:[1],
       badge:{text:'Place / How',tone:'sky'},
      },
      {
       cells:['いくら / だれ / 何[なに]','このチケットが==いくらか==分[わ]かりません。','Noun / WH word goes straight to **か** (DROP だ!).'],
       jaCols:[1],
       badge:{text:'No だ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Optional を after か:** In slightly clearer or written Japanese, you may place **を** right after `か` (`==何[なに]を買[か]うかを==決[き]めます`, `==誰[だれ]が来[く]るかを==確認[かくにん]します`), or omit `を` (`何[なに]を買[か]うか決[き]めます`)—both are completely natural and common in N4 reading!',
   qa:[
    {speaker:'A',ja:'すみません、この書類[しょるい]を==どこに出[だ]せばいいか==教[おし]えていただけますか。',translation:'Excuse me, could you tell me where I should submit this form?'},
    {speaker:'B',ja:'はい、二階[にかい]の受付[うけつけ]ですよ。',translation:'Sure, it’s at the reception desk on the second floor.'},
   ],
  },
  examples:{
   heading:'A cornerstone pattern for polite questions, trip planning, and saying what you forgot or need to check.',
   lead:'Notice this super handy advice frame: **どこへ〜ばいいか / どうやって〜たらいいか** (“where should I… / how should I…”) + `教[おし]えてください`!',
   sentence:{
    label:'Sentence · Forgetting where you put something',
    ja:'家[いえ]の鍵[かぎ]を==どこに置[お]いたか==、思[おも]い出[だ]せません。',
    translation:'I can’t remember where I put my house keys.',
    note:'どこに置[お]いた (plain past) + か embeds the WH-question before 思[おも]い出[だ]せません.',
   },
   dialogue:{
    label:'Dialogue · Planning a long-weekend trip',
    turns:[
     {speaker:'A',ja:'次[つぎ]の連休[れんきゅう]、もう==どこへ行[い]くか==決[き]めた？',translation:'Have you decided where to go for the next long weekend?'},
     {speaker:'B',ja:'まだなんだ。温泉[おんせん]にしようか海[うみ]にしようか迷[まよ]っていて、まず予算[よさん]が==いくらか==計算[けいさん]してみるよ。',translation:'Not yet. I’m torn between hot springs and the beach, so first I’ll calculate how much the budget will be.'},
    ],
    note:'どこへ行[い]くか (verb) and いくらか (noun WH-word without だ!) appear naturally together.',
   },
   reading:{
    label:'Short reading · Dividing roles at a project meeting',
    ja:'来月[らいげつ]のイベントに向[む]けて、今日[きょう]のミーティングで役割[やくわり]を決[き]めました。まず、==誰[だれ]が司会[しかい]をするか==、そして会場[かいじょう]の準備[じゅんび]を==何時[なんじ]から始[はじ]めるか==を話[はな]し合[あ]いました。参加[さんか]する人[ひと]が==何人[なんにん]いるか==も明日[あした]までに確認[かくにん]する予定[よてい]です。',
    translation:'In preparation for next month’s event, we assigned roles at today’s meeting. First we discussed who will host, and what time to start setting up the venue. We also plan to confirm by tomorrow how many people will attend.',
    note:'Three embedded WH-clauses in one paragraph: 誰[だれ]が〜か, 何時[なんじ]から〜か, and 何人[なんにん]いるか.',
   },
   comparison:{
    heading:'Comparison · Question word＋か (G110) vs 〜かどうか (G109)',
    columns:[
     {label:'Question word＋か (G110)',tone:'mint'},
     {label:'〜かどうか (G109)',tone:'sky'},
    ],
    rows:[
     {aspect:'Has a WH word?',cells:['**YES** (`いつ・どこ・だれ・何[なに]・いくら`)','**NO** (pure Yes / No question)']},
     {aspect:'Clause ending',cells:['**か** alone (never add `どうか`!)','**かどうか**']},
     {aspect:'Example',ja:true,cells:['店[みせ]が==どこにあるか==知[し]っていますか。','店[みせ]が==開[あ]いているかどうか==知[し]っていますか。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'NEVER add どうか when a WH question word is present!',
     wrong:'次[つぎ]のバスがいつ来[く]るかどうか分[わ]かりません。',
     right:'次[つぎ]のバスが==いつ来[く]るか==分[わ]かりません。',
     reason:'Because the WH word **いつ** is there, use **か** alone—adding `どうか` makes the sentence ungrammatical!',
    },
    {
     kind:'boundary',
     badge:'Use plain form without ます/です and omit だ before か!',
     wrong:'パーティーが何時[なんじ]に始[はじ]まりますか教[おし]えてください。',
     right:'パーティーが==何時[なんじ]に始[はじ]まるか==教[おし]えてください。',
     reason:'Inside the embedded clause before **か**, change `始[はじ]まります` to plain **始[はじ]まる**, and drop `だ` on nouns (`いくらか`, not `いくらだか`)!',
    },
   ],
  },
  writing:{
   heading:'Write one thing you want to ask, look up, or decide (when / where / who / how much) using Question word＋か!',
   prompt:'Write 1–2 sentences using a WH word (いつ・どこ・何時[なんじ]・いくら・だれ) + 普通形[ふつうけい] + か + V.',
   starter:'（WH word + 普通形[ふつうけい] no だ）==か==、（教[おし]えてください / 分[わ]かりません / 決[き]めます）。',
   aids:[
    {ja:'何時[なんじ]に始[はじ]まるか',meaning:'what time it starts'},
    {ja:'どこにあるか',meaning:'where it is'},
    {ja:'いくらか',meaning:'how much it costs'},
    {ja:'誰[だれ]が来[く]るか',meaning:'who is coming'},
    {ja:'どうやって行[い]くか',meaning:'how to get there'},
   ],
   placeholder:'Write your embedded WH-question with Question word＋か…',
   rubric:[
    'Uses plain form without ます/です and drops だ on N/な-adj before か.',
    'Does not add どうか when a WH question word is present.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'WH word + V普通形[ふつうけい] / い-adj + ==か==',isJa:true},
    {key:'N / な-adj',value:'WH word + N / な-adj (**drop だ!**) + ==か==',isJa:true},
    {key:'Forbidden!',value:'WH word + ==どうか== × (use ==か== alone!)',isJa:true},
    {key:'Main verbs',value:'分[わ]かる · 教[おし]える · 調[しら]べる · 決[き]める · 忘[わす]れる',isJa:true},
   ],
   exceptionTitle:'No どうか, no ます/です, no だ!',
   exceptionBody:'`何時[なんじ]に始[はじ]まるかどうか` × → **何時[なんじ]に始[はじ]まるか** ✓. `いくらか` ✓ (not `いくらだか`!).',
   reminder:{ja:'駅[えき]まで==どのくらいかかるか==調[しら]べておきます。',translation:'I’ll look up ahead of time how long it takes to get to the station.'},
   relatedTitle:'Embedded question family',
   related:[
    {ja:'〜かどうか',meaning:'embedded yes/no questions (G109)'},
    {ja:'〜と言[い]う',meaning:'quoting speech (G107)'},
    {ja:'〜ということ',meaning:'packaging facts/meanings (G112)'},
   ],
  },
  practiceLead:'Use plain form (no ます/です, no だ on N/な-adj) + か alone—never adding どうか—to embed a WH-question into a larger sentence.',
 },

 G111:{
  id:'G111',
  strandLabel:'Information & Sentence Structure · Naming & Defining Content (という＋N)',
  meaning:{
   heading:'Introduce an unfamiliar name or spell out the content of a notice.',
   lead:'Want to mention a bakery named “Aozora” that your friend hasn’t heard of yet, or talk about **the notice that the venue changed**? Use ==〜という＋Noun==! Before a category noun (`店[みせ]`, `人[ひと]`, `町[まち]`) it means **“called …”**; before an information noun (`連絡[れんらく]`, `ニュース`, `話[はなし]`) it unpacks **“the news/message that …”**!',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Name / Content clause',
    leftJa:'「青空[あおぞら]」',
    leftSub:'An unfamiliar café name',
    bridgeJa:'==という==',
    bridgeLabel:'“called / that says”',
    rightLabel:'Category / Information noun',
    rightJa:'カフェへ行[い]きました。',
    rightSub:'I went to that café.',
   },
   breakdownTitle:'Sentence breakdown · (Name / Clause) + という + Noun',
   tokens:[
    {ja:'「青空[あおぞら]」',role:'Introduced name',literal:'“Aozora”'},
    {ja:'==という==',role:'Noun-modifying linker',literal:'called',focus:true},
    {ja:'カフェ',role:'Category noun',literal:'café'},
   ],
   contextSignals:['「名前[なまえ]」という＋N (called…)','普通形[ふつうけい]＋という＋連絡[れんらく]/ニュース','Direct name: NO だ!','Content clause N/な-adj: KEEP だ!'],
  },
  formation:{
   heading:'Place という between the name or content clause and the following noun.',
   lead:'Here is the crisp rule that catches careless mistakes: **(1) When introducing a DIRECT NAME** (`「さくら」`, `田中[たなか]`, `おにぎり`), **do NOT add だ** (`「さくら」==という==店[みせ]`, NEVER `「さくら」だという店[みせ]`). **(2) When defining the CONTENT OF A MESSAGE** with a full clause ending in a noun or な-adjective, **KEEP だ** (`明日[あした]は休[やす]み==だという==連絡[れんらく]`)!',
   chainTitle:'Name (no だ) / Content clause (普通形 + だ) + という + Noun',
   chainKind:'formula',
   steps:[
    {form:'Use 1 · Name: 「青空[あおぞら]」 · 田中[たなか]',label:'Attach directly + という (NO だ!)'},
    {form:'Use 2 · Content: 会場[かいじょう]が変[か]わる · 休[やす]みだ',label:'Full 普通形[ふつうけい] clause (N/な-adj KEEP だ!)'},
    {form:'==＋ という ＋ Noun==',label:'「青空[あおぞら]」という店[みせ] · 休[やす]みだという連絡[れんらく]',focus:true},
   ],
   tables:[
    {
     heading:'Two golden uses of 〜という＋Noun in JLPT N4',
     headers:['Use','Example sentence','だ rule'],
     rows:[
      {
       cells:['1. Introducing a name / term','駅[えき]の前[まえ]に「さくら」==というレストラン==ができました。','**NO だ!** Straight `Name + という + N`.'],
       jaCols:[1],
       badge:{text:'Name (no だ)',tone:'mint'},
      },
      {
       cells:['2. Defining info content (V / い-adj)','会場[かいじょう]が==変[か]わるという連絡[れんらく]==が来[き]ました。','Plain clause (`変[か]わる`) + `という` + info noun.'],
       jaCols:[1],
       badge:{text:'Info content',tone:'sky'},
      },
      {
       cells:['3. Info content (N / な-adj)','明日[あした]は==休[やす]みだというメール==が届[とど]きました。','**KEEP だ!** Because `明日[あした]は休[やす]みだ` is a full statement clause.'],
       jaCols:[1],
       badge:{text:'Content (keep だ!)',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Don’t mix up with G107 (`〜と言[い]う`)!** **〜と言[い]う** (G107) acts as a **sentence-final predicate** (“said / is called”). **〜という＋Noun** (G111) always sits **before a noun to modify it** (`〜という人[ひと]`, `〜という映画[えいが]`, `〜というニュース`)!',
   qa:[
    {speaker:'A',ja:'さっき、田中[たなか]さん==という方[かた]==からお電話[でんわ]がありましたよ。',translation:'A moment ago there was a phone call from someone named Tanaka-san.'},
    {speaker:'B',ja:'あ、ありがとうございます！折[お]り返[かえ]し電話[でんわ]しますね。',translation:'Oh, thank you! I’ll give them a call back.'},
   ],
  },
  examples:{
   heading:'Everyday staple for office phone messages, recommending shops or movies, and reading news headlines.',
   lead:'Notice that this grammatical `という` is almost always written in **hiragana** (`という`), not kanji `と言[い]う`, since it acts as a noun-modifying linker!',
   sentence:{
    label:'Sentence · Introducing a shop name to a friend',
    ja:'きのう、駅[えき]の近[ちか]くにある「青空[あおぞら]」==というパン屋[や]==へ行[い]きました。',
    translation:'Yesterday I went to a bakery near the station called “Aozora.”',
    note:'「青空[あおぞら]」 (name without だ) + という + パン屋[や] (category noun).',
   },
   dialogue:{
    label:'Dialogue · Passing on the content of a school email',
    turns:[
     {speaker:'A',ja:'さっき学校[がっこう]からメールが来[き]たけど、何[なに]かあったの？',translation:'An email from school just came in—what’s up?'},
     {speaker:'B',ja:'台風[たいふう]が近[ちか]づいているので、明日[あした]の授業[じゅぎょう]は==中止[ちゅうし]だという連絡[れんらく]==だったよ。',translation:'It was a notice that tomorrow’s classes are canceled because a typhoon is approaching.'},
    ],
    note:'中止[ちゅうし]だ (full noun content clause with だ!) + という連絡[れんらく].',
   },
   reading:{
    label:'Short reading · Hearing about a quiet hot-spring town',
    ja:'友達[ともだち]から、静[しず]かな温泉[おんせん]の町[まち]として人気[にんき]のある「白川[しらかわ]」==という町[まち]==を教[おし]えてもらいました。秋[あき]になると山[やま]全体[ぜんたい]が赤[あか]く染[そ]まる==という話[はなし]==を聞[き]いて、ぜひ行[い]ってみたくなりました。来月[らいげつ]の連休[れんきゅう]に予約[よやく]するつもりです。',
    translation:'A friend told me about a town called “Shirakawa,” popular as a quiet hot-spring getaway. Hearing the story that the entire mountain turns red in autumn made me eager to visit. I plan to book a trip for next month’s long weekend.',
    note:'Uses both functions side by side: 「白川[しらかわ]」という町[まち] (name) and 赤[あか]く染[そ]まるという話[はなし] (story content).',
   },
   comparison:{
    heading:'Comparison · 〜という＋Noun (G111) vs 〜ということ (G112)',
    columns:[
     {label:'〜という＋Noun (G111)',tone:'mint'},
     {label:'〜ということ (G112)',tone:'sky'},
    ],
    rows:[
     {aspect:'Following noun',cells:['A **specific noun** (`店[みせ]`, `人[ひと]`, `連絡[れんらく]`, `ニュース`, `話[はなし]`)','Abstract **こと** (the fact/idea itself)']},
     {aspect:'Focus',cells:['A **name** or a **message container** (email, news, story)','The **proposition / fact / meaning** directly']},
     {aspect:'Example',ja:true,cells:['会議[かいぎ]が==中止[ちゅうし]だという連絡[れんらく]==。','会議[かいぎ]が==中止[ちゅうし]だということ==を知[し]った。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use と (never を!) before いう, and omit だ for direct names!',
     wrong:'近所[きんじょ]に「ひまわり」をいう花屋[はなや]があります。',
     right:'近所[きんじょ]に「ひまわり」==という花屋[はなや]==があります。',
     reason:'The linker is always **という** (never `をいう`), and direct names take **no だ** (`「ひまわり」という花屋[はなや]`).',
    },
    {
     kind:'boundary',
     badge:'Keep だ for full content clauses ending in a noun or な-adjective!',
     wrong:'明日[あした]は休[やす]みという連絡[れんらく]が来[き]ました。',
     right:'明日[あした]は==休[やす]みだという連絡[れんらく]==が来[き]ました。',
     reason:'When spelling out the content of a message (`明日[あした]は休[やす]みだ`), retain **だ** before **という連絡[れんらく]**!',
    },
   ],
  },
  writing:{
   heading:'Introduce a favorite shop/movie («name» + という + N) or a piece of news you received (clause + という + 連絡[れんらく]/ニュース)!',
   prompt:'Write 1–2 sentences using 「〜」というN or 普通形[ふつうけい] + という + 連絡[れんらく]/話[はなし]/ニュース.',
   starter:'「（name）」==という==（category N）を（V）。',
   aids:[
    {ja:'「〜」という店[みせ]',meaning:'a shop called “…”'},
    {ja:'〜という映画[えいが]',meaning:'a movie titled…'},
    {ja:'〜という人[ひと]',meaning:'a person named…'},
    {ja:'〜という連絡[れんらく]',meaning:'a notice that…'},
    {ja:'〜というニュース',meaning:'news that…'},
   ],
   placeholder:'Write your 〜という＋Noun sentence here…',
   rubric:[
    'Uses という (not をいう) directly before a noun.',
    'Omits だ for direct names, and retains だ for full content clauses ending in N/な-adj.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Direct name',value:'「Name」 (**no だ!**) + ==という== + N',isJa:true},
    {key:'Info content (V/い)',value:'V普通形[ふつうけい] / い-adj + ==という== + 連絡[れんらく]/ニュース',isJa:true},
    {key:'Info content (N/な)',value:'N / な-adj + ==だという== + 連絡[れんらく]/話[はなし]',isJa:true},
    {key:'Role',value:'Modifies a **noun** mid-sentence (distinct from G107)'},
   ],
   exceptionTitle:'Check the two だ rules!',
   exceptionBody:'Direct name: **「さくら」という店[みせ]** (no だ). Full N/な-adj content clause: **休[やす]みだという連絡[れんらく]** (keep だ!).',
   reminder:{ja:'昨日[きのう]、「みどり」==という喫茶店[きっさてん]==で本[ほん]を読[よ]みました。',translation:'Yesterday I read a book at a coffee shop called “Midori.”'},
   relatedTitle:'Information & noun-modifier family',
   related:[
    {ja:'〜ということ',meaning:'package a fact/meaning (G112)'},
    {ja:'〜と言[い]う',meaning:'say / be called (G107)'},
    {ja:'〜と思[おも]う',meaning:'personal opinion (G106)'},
   ],
  },
  practiceLead:'Use という (never をいう) before a noun: drop だ for direct names, and retain だ for full content clauses ending in a noun or な-adjective.',
 },

 G112:{
  id:'G112',
  strandLabel:'Information & Sentence Structure · Packaging Facts & Meanings (ということ)',
  meaning:{
   heading:'Package a full statement, fact, or takeaway into one noun phrase.',
   lead:'How do you say “I just learned **the fact that admission is free**,” or confirm “So **that means we don’t have to come tomorrow**”? Wrap the whole proposition in ==普通形[ふつうけい] + ということ==! Unlike plain `〜こと` (which nominalizes activities like `泳[およ]ぐこと`), **〜ということ** spotlights **a statement’s factual content or logical takeaway**.',
   visual:{
    mode:'clause-bridge',
    leftLabel:'Fact / Takeaway clause (普通形)',
    leftJa:'入場料[にゅうじょうりょう]が無料[むりょう]だ',
    leftSub:'Admission is free',
    bridgeJa:'==ということ==',
    bridgeLabel:'“the fact that / means that”',
    rightLabel:'Main predicate (learn / hear / mean)',
    rightJa:'を今[いま]知[し]りました。',
    rightSub:'I just found out.',
   },
   breakdownTitle:'Sentence breakdown · 普通形 clause + ということ + particle',
   tokens:[
    {ja:'入場料[にゅうじょうりょう]が無料[むりょう]だ',role:'Fact clause (普通形[ふつうけい] + だ!)',literal:'admission is free'},
    {ja:'==ということ==を',role:'Packaged into one noun object',literal:'the fact that…',focus:true},
    {ja:'今[いま]知[し]りました',role:'Main predicate',literal:'just learned'},
   ],
   contextSignals:['〜ということを知[し]りました','〜ということを聞[き]きました','つまり〜ということです (in short…)','N / な-adj だ＋ということ'],
  },
  formation:{
   heading:'Attach ということ to complete plain forms, keeping だ on nouns and な-adjectives.',
   lead:'The connection matches G111’s content clauses 100%: **普通形[ふつうけい] + **==ということ==. Never leave polite `ます/です` inside (`無料[むりょう]ですということ` ×), and for non-past affirmative nouns and な-adjectives **you MUST keep **==だ== (`無料[むりょう]==だ==ということ`, `便利[べんり]==だ==ということ`)—NEVER replace it with `の` or `な`!',
   chainTitle:'Fact clause (普通形 · N/な-adj keep だ) + ということ (+ は / が / を / です)',
   chainKind:'formula',
   steps:[
    {form:'V普通形[ふつうけい] · い-adj',label:'時間[じかん]が変[か]わった · 難[むずか]しい'},
    {form:'N / な-adj + ==だ== (non-past)',label:'無料[むりょう]だ · 大切[たいせつ]だ (never の/な!)'},
    {form:'==＋ ということ==',label:'無料[むりょう]だということを知[し]った',focus:true},
   ],
   tables:[
    {
     heading:'Two golden uses of 〜ということ in JLPT N4',
     headers:['Use','Example sentence','Meaning'],
     rows:[
      {
       cells:['1. Fact / news as object','来月[らいげつ]から店[みせ]が==閉[し]まるということ==を聞[き]きました。','I heard **the news/fact that** the shop is closing next month.'],
       jaCols:[1],
       badge:{text:'〜ということを',tone:'mint'},
      },
      {
       cells:['2. Summarizing meaning (“means…”)','つまり、明日[あした]は==来[こ]なくてもいいということ==ですね。','In other words, **that means** we don’t have to come tomorrow, right?'],
       jaCols:[1],
       badge:{text:'つまり〜ということだ',tone:'sky'},
      },
      {
       cells:['3. Fact as subject','毎日[まいにち]続[つづ]けるのが==大切[たいせつ]だということ==が分[わ]かりました。','I came to understand **that** keeping at it daily is what matters.'],
       jaCols:[1],
       badge:{text:'〜ということが',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Sharp contrast `〜こと` vs `〜ということ`:** To nominalize an **activity or hobby** (`趣味[しゅみ]は本[ほん]を読[よ]む==こと==です` = “My hobby is reading books”), use plain **〜こと**. To package a **proposition, fact, or conclusion** (`彼[かれ]が転勤[てんきん]する==ということ==を聞[き]いた` = “I heard the fact that he’s transferring”), use **〜ということ**!',
   qa:[
    {speaker:'A',ja:'今週[こんしゅう]の土曜日[どようび]は祝日[しゅくじつ]なので、図書館[としょかん]は閉[し]まっていますよ。',translation:'This Saturday is a national holiday, so the library is closed.'},
    {speaker:'B',ja:'えっ、そうなんですか！==閉[し]まっているということ==を全然[ぜんぜん]知[し]りませんでした。教[おし]えてくれてありがとうございます！',translation:'Oh, really?! I had no idea that it’s closed. Thank you for telling me!'},
   ],
  },
  examples:{
   heading:'A powerhouse in N4 reading comprehension, workplace summaries, confirming takeaways, and personal reflections.',
   lead:'Memorize JLPT N4’s favorite summary signal: **つまり〜ということです** (“In other words, it means that …”)—it appears constantly in the closing line of reading passages!',
   sentence:{
    label:'Sentence · Discovering a helpful fact',
    ja:'この博物館[はくぶつかん]は学生[がくせい]なら==無料[むりょう]だということ==を、今日[きょう]初[はじ]めて知[し]りました。',
    translation:'Today I learned for the first time that this museum is free for students.',
    note:'無料[むりょう]だ (noun + だ!) + ということ + を知[し]りました.',
   },
   dialogue:{
    label:'Dialogue · Confirming the takeaway of a schedule change',
    turns:[
     {speaker:'A',ja:'会議[かいぎ]は一時間[いちじかん]遅[おく]れて、三時[さんじ]からになりましたよ。',translation:'The meeting was pushed back an hour and will start at three.'},
     {speaker:'B',ja:'なるほど、つまり二時[にじ]までに戻[もど]らなくても==大丈夫[だいじょうぶ]だということ==ですね。助[たす]かります！',translation:'Got it—so that means it’s fine even if I don’t get back by two, right? That’s a huge relief!'},
    ],
    note:'つまり〜ということですね is a polite, crystal-clear way to verify your understanding.',
   },
   reading:{
    label:'Short reading · What living alone taught me',
    ja:'一人暮[ひとりぐ]らしを始[はじ]めて半年[はんとし]がたちました。毎日[まいにち]の料理[りょうり]や掃除[そうじ]を自分[じぶん]でやってみて、健康[けんこう]な生活[せいかつ]を続[つづ]けるのは思[おも]ったより==大変[たいへん]だということ==がよく分[わ]かりました。それと同時[どうじ]に、家族[かぞく]の支[ささ]えがどれほど==大切[たいせつ]だったかということ==にも気[き]づきました。',
    translation:'Half a year has passed since I started living on my own. Trying to cook and clean every day myself made me truly understand that maintaining a healthy lifestyle is harder than I imagined. At the same time, I realized how precious my family’s support had been.',
    note:'大変[たいへん]だということ packages an insight realized through personal experience.',
   },
   comparison:{
    heading:'Comparison · 〜ということ (Fact/Proposition) vs 〜こと (Activity nominalizer)',
    columns:[
     {label:'〜ということ (G112)',tone:'mint'},
     {label:'〜こと (N5/N4 basic)',tone:'sky'},
    ],
    rows:[
     {aspect:'What it packages',cells:['A **fact, news, or takeaway** from a full statement','An **activity / action** (`泳[およ]ぐこと`, `食[た]べること`)']},
     {aspect:'N/な-adj form',cells:['Takes **だ** (`無料[むりょう]だということ`)','Not used with `だ`']},
     {aspect:'Example',ja:true,cells:['彼[かれ]が合格[ごうかく]した==ということ==を知[し]った。','私[わたし]の趣味[しゅみ]は写真[しゃしん]を撮[と]る==こと==です。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use だ (never の or な!) after N/な-adj before ということ!',
     wrong:'このアプリが無料[むりょう]のということを知[し]りませんでした。',
     right:'このアプリが==無料[むりょう]だということ==を知[し]りませんでした。',
     reason:'Before **ということ**, non-past affirmative nouns and な-adjectives require **だ** (`無料[むりょう]だということ`, `便利[べんり]だということ`), never `の` or `な`!',
    },
    {
     kind:'boundary',
     badge:'Never use polite ます/です inside the clause before ということ!',
     wrong:'時間[じかん]が変[か]わりますということを聞[き]きました。',
     right:'時間[じかん]が==変[か]わるということ==を聞[き]きました。',
     reason:'The clause before **ということ** must be in **plain form (普通形[ふつうけい])** (`変[か]わる`, `無料[むりょう]だ`), saving politeness for the main ending (`聞[き]きました`).',
    },
   ],
  },
  writing:{
   heading:'Write one fact you recently discovered or one takeaway (`つまり〜ということです`) using 〜ということ!',
   prompt:'Write 1–2 sentences using 普通形[ふつうけい] + ということ (remember だ on N/な-adj!).',
   starter:'（fact 普通形[ふつうけい]）==ということ==を（知[し]りました / 分[わ]かりました）。',
   aids:[
    {ja:'〜ということを知[し]りました',meaning:'learned the fact that…'},
    {ja:'〜ということが分[わ]かりました',meaning:'understood that…'},
    {ja:'つまり〜ということです',meaning:'in short, it means that…'},
    {ja:'無料[むりょう]だということ',meaning:'the fact that it’s free'},
    {ja:'大切[たいせつ]だということ',meaning:'the fact that it’s important'},
   ],
   placeholder:'Write your fact or conclusion with 〜ということ…',
   rubric:[
    'Uses plain form without ます/です before ということ.',
    'Includes だ (not の/な) on non-past affirmative N/な-adj predicates.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'V / い-adj',value:'V普通形[ふつうけい] / い-adj + ==ということ==',isJa:true},
    {key:'N / な-adj',value:'N / な-adj + ==だということ== (keep だ!)',isJa:true},
    {key:'New fact',value:'〜==ということ==を知[し]った / 分[わ]かった',isJa:true},
    {key:'Takeaway',value:'つまり〜==ということです== (in short, it means…)',isJa:true},
   ],
   exceptionTitle:'Must be 普通形 + だ (never の/な)!',
   exceptionBody:'`無料[むりょう]のということ` × · `無料[むりょう]ですということ` × → **無料[むりょう]だということ** ✓!',
   reminder:{ja:'毎日[まいにち]の練習[れんしゅう]が==大切[たいせつ]だということ==がよく分[わ]かりました。',translation:'I really understood that practicing every day is important.'},
   relatedTitle:'Information packaging family',
   related:[
    {ja:'〜という＋N',meaning:'name / specific message noun (G111)'},
    {ja:'〜と思[おも]う',meaning:'personal opinion (G106)'},
    {ja:'〜かどうか',meaning:'embedded yes/no question (G109)'},
   ],
  },
  practiceLead:'Use plain form (with だ on N/な-adj, no ます/です) before ということ to package a fact, news item, or conclusion as a single noun phrase.',
 },
};
