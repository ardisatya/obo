export default {
 G099:{
  id:'G099',
  strandLabel:'Time, Aspect & Change · Doing Ahead of Time (ておく)',
  meaning:{
   heading:'Do something ahead of time in preparation for a future need.',
   lead:'Guests are arriving this afternoon, so you tidy the room **now so it is ready later**? That forward-looking nuance is ==V-ておく== (**ておきます**)! Literally coming from `おく` (“to put/place”), you perform an action now and “put its result in place” for whatever comes next.',
   beforeAfter:{
    beforeLabel:'Plain action (no preparation nuance)',
    beforeText:'会議室[かいぎしつ]を片付[かたづ]けます。',
    beforeIsJapanese:true,
    beforeSub:'I tidy the meeting room.',
    afterLabel:'Highlighting advance preparation for later (ておきます)',
    afterJa:'会議[かいぎ]の前[まえ]に、会議室[かいぎしつ]を==片付[かたづ]けておきます==。',
    afterSub:'Before the meeting, I’ll tidy up the meeting room ahead of time (so it’s ready).',
   },
   breakdownTitle:'Sentence breakdown · V-て (action) + おく (put in place for later)',
   tokens:[
    {ja:'会議[かいぎ]の前[まえ]に、',role:'Upcoming purpose',literal:'before the meeting'},
    {ja:'会議室[かいぎしつ]を片付[かたづ]け==て==',role:'Prep action (V-て)',literal:'tidy the meeting room'},
    {ja:'==おきます==',role:'Done ahead of time',literal:'set the result in place',focus:true},
   ],
   contextSignals:['〜前[まえ]に〜ておく','準備[じゅんび]しておく (prepare in advance)','予約[よやく]しておく (book ahead)','そのままにしておく (leave as-is)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach おく.',
   lead:'The rule is completely uniform: **V-て / V-で + **==おく== (`買[か]っておく`, `読[よ]んでおく`, `調[しら]べておく`). In casual spoken Japanese, **ておく** very frequently contracts to ==とく==, and **でおく** contracts to ==どく== (`買[か]っとく`, `飲[の]んどく`, `やっとく`)—a must-know for N4 listening!',
   chainTitle:'Dictionary V → V-て / V-で → + おく / おきます (casual: とく / どく)',
   chainKind:'transform',
   steps:[
    {form:'予約[よやく]する · 買[か]う · 読[よ]む',label:'Intentional action verb'},
    {form:'予約[よやく]して · 買[か]って · 読[よ]んで',label:'て / で form'},
    {form:'==予約[よやく]しておく · 読[よ]んでおきます==',label:'Do in advance (casual: 予約[よやく]しとく)',focus:true},
   ],
   tables:[
    {
     heading:'Three core uses of 〜ておく in JLPT N4',
     headers:['Use','Example sentence','Meaning'],
     rows:[
      {
       cells:['1. Advance preparation','旅行[りょこう]の前[まえ]に、ホテルを==予約[よやく]しておきました==。','Before the trip, I booked a hotel ahead of time.'],
       jaCols:[1],
       badge:{text:'Preparation',tone:'mint'},
      },
      {
       cells:['2. Restoring for future use','使[つか]った道具[どうぐ]は元[もと]の場所[ばしょ]に==戻[もど]しておいて==ください。','Please put the tools you used back in their place (for next time).'],
       jaCols:[1],
       badge:{text:'For next time',tone:'sky'},
      },
      {
       cells:['3. Leaving a state as-is','窓[まど]は暑[あつ]いので、==開[あ]けておいて==ください。','Since it’s hot, please leave the window open for now.'],
       jaCols:[1],
       badge:{text:'Leave as-is',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Volitional verbs only!** Because **〜ておく** means doing something purposefully for a future need, it requires a controllable action (`買[か]っておく`, `調[しら]べておく`), not an accidental event (`雨[あめ]が降[ふ]っておく` ×). Also compare it with **〜てある** (G100): **〜ておく** focuses on the **act of preparing**, while **〜てある** reports the **visible prepared state** now!',
   qa:[
    {speaker:'A',ja:'明日[あした]のプレゼンの資料[しりょう]、もうできているんですか。',translation:'Are the handouts for tomorrow’s presentation ready already?'},
    {speaker:'B',ja:'はい、朝[あさ]あわてないように、今日[きょう]のうちに==印刷[いんさつ]しておきました==。',translation:'Yes, so I wouldn’t rush in the morning, I printed them out ahead of time today.'},
   ],
  },
  examples:{
   heading:'Everyday essential for workplace prep, travel planning, cooking, and polite advance instructions.',
   lead:'Notice the polite request **〜ておいてください** (“please get … done ahead of time / leave … as-is”)—one of the most frequent workplace and classroom phrases!',
   sentence:{
    label:'Sentence · Preparing before guests arrive',
    ja:'お客様[きゃくさま]が来[く]る前[まえ]に、冷[つめ]たいお茶[ちゃ]を==用意[ようい]しておきました==。',
    translation:'Before the guests arrived, I prepared cold tea ahead of time.',
    note:'用意[ようい]する → 用意[ようい]して + おきました (anticipating the guests’ arrival).',
   },
   dialogue:{
    label:'Dialogue · Helping each other set up before class',
    turns:[
     {speaker:'A',ja:'次[つぎ]の授業[じゅぎょう]で使[つか]うプリント、机[つくえ]の上[うえ]に==置[お]いておきます==ね。',translation:'I’ll leave the handouts for the next class on the desk ahead of time.'},
     {speaker:'B',ja:'ありがとうございます。助[たす]かります！窓[まど]も少[すこ]し==開[あ]けておきましょう==か。',translation:'Thank you, that’s a big help! Shall we open the window a bit in advance too?'},
    ],
    note:'置[お]いておきます (set out for later) and 開[あ]けておきましょう (offering to prep the room).',
   },
   reading:{
    label:'Short reading · Getting ready the night before an early trip',
    ja:'明日[あした]は朝[あさ]早[はや]く出張[しゅっちょう]に出[で]かける予定[よてい]です。寝坊[ねぼう]しても大丈夫[だいじょうぶ]なように、今夜[こんや]のうちに荷物[にもつ]をかばんに==入[い]れておきました==。駅[えき]までの電車[でんしゃ]の時間[じかん]も==調[しら]べておいた==ので、安心[あんしん]して眠[ねむ]れます。',
    translation:'Tomorrow I’m scheduled to leave early on a business trip. Just in case I oversleep, I packed my things into my bag tonight ahead of time. I also checked the train times to the station beforehand, so I can sleep with peace of mind.',
    note:'入[い]れておきました and 調[しら]べておいた highlight concrete advance preparation for tomorrow morning.',
   },
   comparison:{
    heading:'Comparison · 〜ておく (G099) vs 〜てある (G100)',
    columns:[
     {label:'〜ておく (Do ahead of time)',tone:'mint'},
     {label:'〜てある (Already in prepared state)',tone:'sky'},
    ],
    rows:[
     {aspect:'Focus',cells:['The **actor’s action** of preparing for later','The **visible state** of an object resulting from prep']},
     {aspect:'Object particle',cells:['Uses **を** (`いすを並[なら]べておく`)','Uses **が / は** (`いすが並[なら]べてある`)']},
     {aspect:'Example',ja:true,cells:['会議[かいぎ]の前[まえ]に資料[しりょう]を==コピーしておきます==。','机[つくえ]の上[うえ]に資料[しりょう]が==コピーしてあります==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep the voiced で on で-form verbs (読んでおく)!',
     wrong:'授業[じゅぎょう]の前[まえ]に、教科書[きょうかしょ]を読[よ]んておきます。',
     right:'授業[じゅぎょう]の前[まえ]に、教科書[きょうかしょ]を==読[よ]んでおきます==。',
     reason:'The て-form of 読[よ]む is **読[よ]んで**, so it must be **読[よ]んでおきます** (not 読[よ]んておきます).',
    },
    {
     kind:'boundary',
     badge:'Never use 〜ておく for accidental or regrettable mistakes!',
     wrong:'うっかり財布[さいふ]を忘[わす]れておきました。',
     right:'うっかり財布[さいふ]を==忘[わす]れてしまいました==。',
     reason:'**〜ておく** is strictly for **deliberate preparation**. For accidental mishaps, use **〜てしまいました** (G102)!',
    },
   ],
  },
  writing:{
   heading:'Write one thing you usually prepare in advance before an exam, meeting, or trip using 〜ておきます / 〜ておきました!',
   prompt:'Write 1–2 sentences using 〜前[まえ]に + V-ておく.',
   starter:'（event）の前[まえ]に、（object）を（V-て）==おきます / おきました==。',
   aids:[
    {ja:'予約[よやく]しておく',meaning:'book ahead of time'},
    {ja:'調[しら]べておく',meaning:'look up in advance'},
    {ja:'買[か]っておく',meaning:'buy ahead of time'},
    {ja:'片付[かたづ]けておく',meaning:'tidy up beforehand'},
    {ja:'読[よ]んでおく',meaning:'read ahead of time'},
   ],
   placeholder:'Write your advance-prep sentence with 〜ておく here…',
   rubric:[
    'Converts an intentional verb to its accurate て/で form before おく.',
    'Shows advance preparation for a future need or deliberately leaving a state in place.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==おく / おきます==',isJa:true},
    {key:'Advance prep',value:'〜前[まえ]に〜==ておく== (do ahead of time)',isJa:true},
    {key:'Leave as-is',value:'そのままに==しておく== / 開[あ]けておく',isJa:true},
    {key:'Casual speech',value:'ておく → ==とく== · でおく → ==どく==',isJa:true},
   ],
   exceptionTitle:'Intentional actions only!',
   exceptionBody:'Use **〜ておく** for deliberate preparation (object takes **を**). To report the resulting state already visible now, use **〜てある** (G100).',
   reminder:{ja:'旅行[りょこう]の前[まえ]に切符[きっぷ]を==買[か]っておきます==。',translation:'I buy the tickets ahead of time before a trip.'},
   relatedTitle:'Preparation & resultant state family',
   related:[
    {ja:'〜てある',meaning:'prepared state that still holds'},
    {ja:'〜てしまう',meaning:'finish completely / by mistake'},
    {ja:'〜てみる',meaning:'try doing something'},
   ],
  },
  practiceLead:'Use V-て/V-で + おく for actions done ahead of time for a future need or leaving a useful state in place, and recognize casual とく/どく.',
 },

 G100:{
  id:'G100',
  strandLabel:'Time, Aspect & Change · Prepared State (てある)',
  meaning:{
   heading:'Report a visible state that still holds after deliberate preparation.',
   lead:'You open the conference room door and see chairs neatly lined up and drinks arranged on the table—someone clearly **set them up on purpose**, and the result is still right in front of you! To describe an intentionally prepared state like this, use ==Nが / は + 他動詞[たどうし]て形[けい] + ある== (**てあります**)!',
   beforeAfter:{
    beforeLabel:'Reporting a past action by someone',
    beforeText:'スタッフがいすを並[なら]べました。',
    beforeIsJapanese:true,
    beforeSub:'The staff arranged the chairs.',
    afterLabel:'Reporting the prepared state still visible now (てあります)',
    afterJa:'部屋[へや]にいすがきれいに==並[なら]べてあります==。',
    afterSub:'Chairs have been neatly arranged in the room (and are ready now).',
   },
   breakdownTitle:'Sentence breakdown · Nが (object) + transitive V-て + あります',
   tokens:[
    {ja:'部屋[へや]に',role:'Location',literal:'in the room'},
    {ja:'いすが',role:'Focus object (takes が!)',literal:'the chairs'},
    {ja:'きれいに並[なら]べ==てあります==',role:'Intentional prepared state',literal:'have been neatly arranged',focus:true},
   ],
   contextSignals:['Nが＋他動詞[たどうし]てある','書[か]いてある (is written)','並[なら]べてある (is arranged)','用意[ようい]してある (is prepared)'],
  },
  formation:{
   heading:'Mark the object with が or は, then attach ある to a transitive て-form.',
   lead:'Two golden rules of ==〜てある== are tested constantly on JLPT N4: **(1)** The verb must be **transitive (他動詞[たどうし])**—one that normally takes `を` (`開[あ]ける`, `並[なら]べる`, `書[か]く`, `飾[かざ]る`, `入[い]れる`); **(2)** Its object particle `を` shifts to ==が== (or ==は== if already known): `机[つくえ]を拭[ふ]く → 机[つくえ]==が==拭[ふ]いてある`!',
   chainTitle:'Nを + transitive V → Nが / は + transitive V-て + ある',
   chainKind:'transform',
   steps:[
    {form:'窓[まど]を開[あ]ける · 名前[なまえ]を書[か]く',label:'Transitive verb (他動詞[たどうし]) + を'},
    {form:'窓[まど]が + 開[あ]けて · 名前[なまえ]が + 書[か]いて',label:'Switch を → が + て-form'},
    {form:'==窓[まど]が開[あ]けてある · 名前[なまえ]が書[か]いてある==',label:'Prepared state that still holds',focus:true},
   ],
   tables:[
    {
     heading:'Classic N4 contrast · 〜てある (Transitive + intent) vs 〜ている (Intransitive + neutral state)',
     headers:['〜てある (intentionally prepared)','〜ている (neutral observation)','Difference in feel'],
     rows:[
      {
       cells:['窓[まど]が==開[あ]けてあります==。','窓[まど]が==開[あ]いています==。','`開[あ]けてある` feels someone opened it on purpose (e.g. for air); `開[あ]いている` neutrally states it is open.'],
       jaCols:[0,1],
       badge:{text:'開ける vs 開く',tone:'mint'},
      },
      {
       cells:['電気[でんき]が==つけてあります==。','電気[でんき]が==ついています==。','`つけてある` = deliberately turned on (e.g. for guests); `ついている` = simply on.'],
       jaCols:[0,1],
       badge:{text:'つける vs つく',tone:'sky'},
      },
      {
       cells:['いすが==並[なら]べてあります==。','いすが==並[なら]んでいます==。','`並[なら]べてある` = arranged by someone; `並[なら]んでいる` = visual description of chairs in a row.'],
       jaCols:[0,1],
       badge:{text:'並べる vs 並ぶ',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Reading note on を:** When emphasizing advance prep that has already been completed (`ビールを冷蔵庫[れいぞうこ]に==冷[ひ]やしてあります==`), native speakers occasionally keep **を**—however, in standard N4 grammar questions describing objects placed in a scene (`壁[かべ]にカレンダー==が==かけてあります`), **が / は** is the canonical choice!',
   qa:[
    {speaker:'A',ja:'会議室[かいぎしつ]の準備[じゅんび]、もう誰[だれ]かやってくれましたか。',translation:'Has someone already set up the meeting room?'},
    {speaker:'B',ja:'はい、さっき見[み]たら、資料[しりょう]も飲[の]み物[もの]もきれいに==並[なら]べてありました==よ。',translation:'Yes, when I checked a moment ago, the handouts and drinks were already neatly arranged.'},
   ],
  },
  examples:{
   heading:'Indispensable for reading signs, describing room setups, and checking whether preparations are in place.',
   lead:'One of the most useful phrases in Japan is **「〜」と**==書[か]いてあります== (“It says ‘…’ / ‘…’ is written”)—because text on a sign was deliberately written by someone!',
   sentence:{
    label:'Sentence · Reading a notice on an entrance sign',
    ja:'入口[いりぐち]の看板[かんばん]に「土足[どそく]厳禁[げんきん]」と==書[か]いてあります==。',
    translation:'“No shoes allowed” is written on the sign at the entrance.',
    note:'書[か]く (transitive) → 書[か]いて + あります reports the written message still displayed.',
   },
   dialogue:{
    label:'Dialogue · Coming home on a hot day',
    turns:[
     {speaker:'A',ja:'ただいま！あー、暑[あつ]かった！',translation:'I’m home! Whew, it was so hot!'},
     {speaker:'B',ja:'おかえり！冷蔵庫[れいぞうこ]に麦茶[むぎちゃ]が==冷[ひ]やしてある==から、飲[の]んでね。',translation:'Welcome back! There’s chilled barley tea ready in the fridge, so help yourself.'},
    ],
    note:'冷[ひ]やす (transitive: to chill) → 冷[ひ]やしてある (deliberately chilled and ready to drink).',
   },
   reading:{
    label:'Short reading · Checking the room before a welcome party',
    ja:'新入生[しんにゅうせい]の歓迎会[かんげいかい]の会場[かいじょう]に入[はい]ると、準備[じゅんび]はもう終[お]わっていました。黒板[こくばん]には「ようこそ」と大[おお]きく==書[か]いてあり==、壁[かべ]にはきれいな花[はな]の写真[しゃしん]が==飾[かざ]ってありました==。テーブルの上[うえ]にお菓子[かし]も==用意[ようい]してあった==ので、すぐ始[はじ]められました。',
    translation:'When I walked into the venue for the new-student welcome party, setup was already complete. “Welcome” was written big across the chalkboard, and pretty flower photos were hung on the wall. Snacks had also been laid out on the tables, so we could start right away.',
    note:'書[か]いてあり, 飾[かざ]ってありました, and 用意[ようい]してあった all capture intentional prep results still in place.',
   },
   comparison:{
    heading:'Comparison · 〜てある (Transitive) vs 〜ている (Intransitive)',
    columns:[
     {label:'Nが＋他動詞[たどうし]てある',tone:'mint'},
     {label:'Nが＋自動詞[じどうし]ている',tone:'sky'},
    ],
    rows:[
     {aspect:'Verb type',cells:['**Transitive verb** (`開[あ]ける`, `消[け]す`, `並[なら]べる`)','**Intransitive verb** (`開[あ]く`, `消[き]える`, `並[なら]ぶ`)']},
     {aspect:'Implied intent',cells:['Clearly **done on purpose** by someone','**Neutral** — simply describes the visible condition']},
     {aspect:'Example',ja:true,cells:['窓[まど]が==開[あ]けてあります==。','窓[まど]が==開[あ]いています==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not pair an INTRANSITIVE verb with てある!',
     wrong:'部屋[へや]の電気[でんき]がついてあります。',
     right:'部屋[へや]の電気[でんき]が==つけてあります==。',
     reason:'`つく` is intransitive (use **ついています**). With **〜てあります**, you must use its transitive partner (**つける → つけてあります**)!',
    },
    {
     kind:'boundary',
     badge:'Use が or は (not を) when reporting an object’s state in a location!',
     wrong:'壁[かべ]に世界[せかい]地図[ちず]を貼[は]ってあります。',
     right:'壁[かべ]に世界[せかい]地図[ちず]==が==貼[は]ってあります。',
     reason:'In **〜てあります**, the item whose state you observe (`世界[せかい]地図[ちず]`) is marked with **が** (or **は**), not を.',
    },
   ],
  },
  writing:{
   heading:'Look around your room or desk right now and report 1–2 things that have been deliberately placed or set up using 〜てあります!',
   prompt:'Write 1–2 sentences using （place）に（object）が + transitive V-て + あります.',
   starter:'（place）に（object）が（transitive V-て）==あります==。',
   aids:[
    {ja:'書[か]いてあります',meaning:'is written'},
    {ja:'置[お]いてあります',meaning:'is placed / set out'},
    {ja:'貼[は]ってあります',meaning:'is posted / stuck up'},
    {ja:'並[なら]べてあります',meaning:'is neatly arranged'},
    {ja:'用意[ようい]してあります',meaning:'is prepared'},
   ],
   placeholder:'Describe a prepared state around you with 〜てあります…',
   rubric:[
    'Chooses a transitive verb (他動詞[たどうし]) in て/で form before あります.',
    'Marks the observed item with が or は and reports a state that still holds.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Nが / は + 他動詞[たどうし]て形[けい] + ==ある / あります==',isJa:true},
    {key:'Verb rule',value:'Transitive only (`開[あ]ける` · `並[なら]べる` · `書[か]く` · `飾[かざ]る`)',isJa:true},
    {key:'Must-know',value:'「〜」と==書[か]いてあります== (“…” is written)',isJa:true},
    {key:'vs ている',value:'==てある== = prepared on purpose · ている = neutral state'},
   ],
   exceptionTitle:'Check transitive vs intransitive!',
   exceptionBody:'`開[あ]いてある` × → **開[あ]けてある** ✓ (`開[あ]ける` = transitive). If you use intransitive `開[あ]く`, pair it with **開[あ]いている**!',
   reminder:{ja:'テーブルの上[うえ]にお茶[ちゃ]が==用意[ようい]してあります==。',translation:'Tea has been prepared on the table.'},
   relatedTitle:'State & preparation family',
   related:[
    {ja:'〜ておく',meaning:'prepare ahead of time (action focus)'},
    {ja:'〜ている',meaning:'neutral state (with intransitive verbs)'},
    {ja:'〜まま',meaning:'left unchanged as-is'},
   ],
  },
  practiceLead:'Use Nが/は + transitive V-て + ある to report a state that still holds because someone intentionally prepared it earlier.',
 },

 G101:{
  id:'G101',
  strandLabel:'Time, Aspect & Change · Finishing Completely (てしまう)',
  meaning:{
   heading:'Emphasize carrying a task or action all the way to completion.',
   lead:'Not just “reading a book,” but **finishing it cover to cover**, or wanting to **knock out the whole report today so you can relax**! That satisfying sense of seeing something through to the very end is the first core meaning of ==V-てしまう== (**てしまいます**)—rooted in `しまう` (“to put away / wrap up”).',
   beforeAfter:{
    beforeLabel:'Plain past statement',
    beforeText:'その小説[しょうせつ]を読[よ]みました。',
    beforeIsJapanese:true,
    beforeSub:'I read that novel.',
    afterLabel:'Emphasizing finishing it completely (てしまいました)',
    afterJa:'面白[おもしろ]かったので、その小説[しょうせつ]を一日[いちにち]で==読[よ]んでしまいました==。',
    afterSub:'It was so good that I finished reading the whole novel in one day!',
   },
   breakdownTitle:'Sentence breakdown · V-て / V-で + しまう (all the way to completion)',
   tokens:[
    {ja:'一日[いちにち]で',role:'Timeframe to finish',literal:'in a single day'},
    {ja:'読[よ]ん==で==',role:'Action (V-で)',literal:'reading'},
    {ja:'==しまいました==',role:'Finished completely',literal:'wrapped up to the end',focus:true},
   ],
   contextSignals:['全部[ぜんぶ]〜てしまう (finish all of it)','今日[きょう]のうちに〜てしまう (wrap up today)','〜てしまおう (let’s get it done!)','〜ちゃう / 〜じゃう (casual)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach しまう.',
   lead:'The connection matches `ておく`: **V-て / V-で + **==しまう== (`食[た]べてしまう`, `書[か]いてしまう`, `飲[の]んでしまう`). In casual everyday speech, **てしまう** contracts to ==ちゃう== (`食[た]べちゃう`, `やっちゃう`) and **でしまう** contracts to ==じゃう== (`読[よ]んじゃう`, `飲[の]んじゃう`)!',
   chainTitle:'Dictionary V → V-て / V-で → + しまう / しまいます (casual: ちゃう / じゃう)',
   chainKind:'transform',
   steps:[
    {form:'食[た]べる · 書[か]く · 読[よ]む',label:'Completable action verb'},
    {form:'食[た]べて · 書[か]いて · 読[よ]んで',label:'て / で form'},
    {form:'==食[た]べてしまう · 読[よ]んでしまいました==',label:'Finish completely (casual: 読[よ]んじゃった)',focus:true},
   ],
   tables:[
    {
     heading:'Two favorite frames for 〜てしまう (completion)',
     headers:['Frame','Example sentence','Nuance'],
     rows:[
      {
       cells:['Past (==〜てしまった==)','宿題[しゅくだい]はもう全部[ぜんぶ]==やってしまいました==！','**Relief of completion!** (“I’ve already knocked out all my homework!”)'],
       jaCols:[1],
       badge:{text:'All done!',tone:'mint'},
      },
      {
       cells:['Volitional (==〜てしまおう / ましょう==)','疲[つか]れる前[まえ]に、このレポートを==書[か]いてしまいましょう==。','**Let’s get it over with** before we get tired!'],
       jaCols:[1],
       badge:{text:'Let’s finish!',tone:'sky'},
      },
      {
       cells:['Casual speech (==ちゃう / じゃう==)','ケーキ、おいしくて全部[ぜんぶ]==食[た]べちゃった==！','Exact same meaning—super common among friends!'],
       jaCols:[1],
       badge:{text:'ちゃう / じゃう',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Distinguishing G101 vs G102:** The form is 100% identical (`V-てしまう`), so **context and speaker goal** decide! When the result matches the speaker’s **goal or brings relief** (`全部[ぜんぶ]終[お]わらせてしまった`, `一日[いちにち]で読[よ]んでしまった`), it means **completion (G101)**. When it is **unwanted or regrettable** (`財布[さいふ]を忘[わす]れてしまった`), it expresses **regret/accident (G102)**!',
   qa:[
    {speaker:'A',ja:'今週[こんしゅう]のレポート、まだ残[のこ]っていますか。',translation:'Do you still have any of this week’s report left?'},
    {speaker:'B',ja:'いいえ、昨日[きのう]のうちに全部[ぜんぶ]==書[か]いてしまいました==。もうすっきりです！',translation:'No, I finished writing all of it yesterday. What a relief!'},
   ],
  },
  examples:{
   heading:'Natural whenever you want to convey the satisfaction of finishing a big chore, meal, or long book.',
   lead:'Completion often teams up with intensifiers like **全部[ぜんぶ]** (“all of it”), **もう** (“already”), and **〜のうちに** (“while it’s still…”).',
   sentence:{
    label:'Sentence · Clearing the desk before heading home',
    ja:'帰[かえ]る前[まえ]に、机[つくえ]の上[うえ]の書類[しょるい]を全部[ぜんぶ]==片付[かたづ]けてしまいました==。',
    translation:'Before going home, I completely cleared away all the papers on my desk.',
    note:'全部[ぜんぶ] + 片付[かたづ]けてしまいました stresses that nothing was left unfinished.',
   },
   dialogue:{
    label:'Dialogue · Rallying to wrap up a task before the weekend',
    turns:[
     {speaker:'A',ja:'このデータ入力[にゅうりょく]、あと少[すこ]しで終[お]わりそうだね。',translation:'Looks like this data entry is almost done.'},
     {speaker:'B',ja:'うん、今日[きょう]のうちに==やってしまおう==！そうすれば明日[あした]はゆっくり休[やす]めるよ。',translation:'Yeah, let’s finish it off today! Then we can take it easy tomorrow.'},
    ],
    note:'やってしまおう (casual volitional of やってしまう) suggests getting the task completely done.',
   },
   reading:{
    label:'Short reading · Devouring a mystery novel on a day off',
    ja:'図書館[としょかん]で借[か]りたミステリー小説[しょうせつ]は三百[さんびゃく]ページもありましたが、最初[さいしょ]からわくわくする展開[てんかい]でした。休[やす]みの日[ひ]の午後[ごご]に読[よ]み始[はじ]めたら止[と]まらなくなって、夕方[ゆうがた]までに==読[よ]んでしまいました==。来週[らいしゅう]は続[つづ]きの巻[まき]を借[か]りるつもりです。',
    translation:'The mystery novel I borrowed from the library was 300 pages long, yet gripping from the very start. Once I began reading on the afternoon of my day off, I couldn’t put it down and finished the whole thing before evening. Next week I plan to borrow the sequel.',
    note:'読[よ]んでしまいました underscores finishing all 300 pages cleanly.',
   },
   comparison:{
    heading:'Comparison · 〜てしまう (Completion · G101) vs 〜てしまう (Regret · G102)',
    columns:[
     {label:'〜てしまう (Completion · G101)',tone:'mint'},
     {label:'〜てしまう (Regret · G102)',tone:'sky'},
    ],
    rows:[
     {aspect:'Goal & feeling',cells:['**Intentional / meets goal** → relief or completeness','**Unwanted / accidental** → regret or shock']},
     {aspect:'Clue words',cells:['`全部[ぜんぶ]` · `今日[きょう]のうちに` · `〜てしまおう`','`うっかり` · `間違[まちが]えて` · `忘[わす]れて`']},
     {aspect:'Example',ja:true,cells:['宿題[しゅくだい]を全部[ぜんぶ]==やってしまいました==。','傘[かさ]を電車[でんしゃ]に==忘[わす]れてしまいました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep voiced で on む・ぶ・ぬ・ぐ verbs (読んでしまう)!',
     wrong:'買[か]った本[ほん]を一晩[ひとばん]で読[よ]んてしまいました。',
     right:'買[か]った本[ほん]を一晩[ひとばん]で==読[よ]んでしまいました==。',
     reason:'The て-form of 読[よ]む is **読[よ]んで** (not 読[よ]んて), and its casual contraction is **読[よ]んじゃった**!',
    },
    {
     kind:'boundary',
     badge:'Completion 〜てしまいました requires the task to actually be 100% done!',
     wrong:'まだ半分[はんぶん]しか読[よ]んでいませんが、全部[ぜんぶ]読[よ]んでしまいました。',
     right:'きのうの夜[よる]、最後[さいご]のページまで==読[よ]んでしまいました==。',
     reason:'Completion **〜てしまいました** asserts that nothing remains—it contradicts still being halfway through.',
    },
   ],
  },
  writing:{
   heading:'Write about one task, book, or chore you recently finished all the way through (or want to knock out soon) using 〜てしまいました / 〜てしまおう!',
   prompt:'Write 1–2 sentences using 全部[ぜんぶ] / 今日[きょう]のうちに + V-てしまう.',
   starter:'（time）に、（object）を全部[ぜんぶ]（V-て）==しまいました / しまいたいです==。',
   aids:[
    {ja:'全部[ぜんぶ]',meaning:'all of it'},
    {ja:'今日[きょう]のうちに',meaning:'before today is over'},
    {ja:'やってしまいました',meaning:'finished doing it all'},
    {ja:'読[よ]んでしまいました',meaning:'finished reading it all'},
    {ja:'片付[かたづ]けてしまいましょう',meaning:'let’s tidy it all up'},
   ],
   placeholder:'Write your completion sentence with 〜てしまう here…',
   rubric:[
    'Converts the verb accurately to て/で form before しまう.',
    'Highlights finishing a task completely or resolving to wrap it up.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==しまう / しまいます==',isJa:true},
    {key:'Completed',value:'全部[ぜんぶ]〜==てしまいました== (finished 100%)',isJa:true},
    {key:'Resolve',value:'今日[きょう]のうちに〜==てしまおう== (let’s wrap it up!)',isJa:true},
    {key:'Casual speech',value:'てしまう → ==ちゃう== · でしまう → ==じゃう==',isJa:true},
   ],
   exceptionTitle:'Check context: completion or regret?',
   exceptionBody:'The form is identical to G102. Cues like **全部[ぜんぶ]** and achieving a planned goal point to **completion**!',
   reminder:{ja:'難[むずか]しい本[ほん]を最後[さいご]まで==読[よ]んでしまいました==。',translation:'I finished reading the difficult book all the way to the end.'},
   relatedTitle:'Completion & aspect family',
   related:[
    {ja:'〜てしまう (regret)',meaning:'accidental / regrettable result (G102)'},
    {ja:'〜ておく',meaning:'prepare ahead of time'},
    {ja:'〜終[お]わる',meaning:'finish doing (neutral)'},
   ],
  },
  practiceLead:'Use V-て/V-で + しまう to emphasize carrying a task all the way to completion (or resolving to finish it), and recognize casual ちゃう/じゃう.',
 },

 G102:{
  id:'G102',
  strandLabel:'Time, Aspect & Change · Regret & Mishaps (てしまう)',
  meaning:{
   heading:'Express an accidental mistake, unwanted event, or regrettable outcome.',
   lead:'Left your umbrella on the train, sent the wrong file, or dropped your favorite mug? Simply attach ==V-てしまう== (**〜てしまいました**): `電車[でんしゃ]に傘[かさ]を==忘[わす]れてしまいました==`! Even without adding “oh no,” this ending instantly conveys **regret, embarrassment, or an unintended slip**.',
   beforeAfter:{
    beforeLabel:'Flat factual report (no emotion)',
    beforeText:'電車[でんしゃ]に傘[かさ]を忘[わす]れました。',
    beforeIsJapanese:true,
    beforeSub:'I left my umbrella on the train.',
    afterLabel:'Expressing regret / accidental slip (てしまいました)',
    afterJa:'急[いそ]いでいたので、電車[でんしゃ]に傘[かさ]を==忘[わす]れてしまいました==。',
    afterSub:'Because I was rushing, I ended up leaving my umbrella on the train (oh no!).',
   },
   breakdownTitle:'Sentence breakdown · V-て / V-で + しまいました (unwanted / regret)',
   tokens:[
    {ja:'急[いそ]いでいたので、',role:'Trigger of slip',literal:'because I was rushing'},
    {ja:'傘[かさ]を忘[わす]れ==て==',role:'Unwanted event (V-て)',literal:'forgetting the umbrella'},
    {ja:'==しまいました==',role:'Regret / unintended result',literal:'ended up happening',focus:true},
   ],
   contextSignals:['うっかり〜てしまった (carelessly)','間違[まちが]えて〜てしまった (by mistake)','忘[わす]れてしまった (ended up forgetting)','〜ちゃった / 〜じゃった (casual)'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach しまう or しまいました.',
   lead:'Formally identical to G101: **V-て / V-で + **==しまう== (`落[お]としてしまった`, `壊[こわ]してしまった`, `飲[の]んでしまった`). In casual conversation, **〜てしまった → **==〜ちゃった== (`忘[わす]れちゃった！` = “Oops, I forgot!”) and **〜でしまった → **==〜じゃった== (`飲[の]んじゃった`) are what native speakers reach for almost every time!',
   chainTitle:'Dictionary V → V-て / V-で → + しまった / しまいました (casual: ちゃった / じゃった)',
   chainKind:'transform',
   steps:[
    {form:'忘[わす]れる · 間違[まちが]える · 飲[の]む',label:'Unwanted or mistaken action'},
    {form:'忘[わす]れて · 間違[まちが]えて · 飲[の]んで',label:'て / で form'},
    {form:'==忘[わす]れてしまった · 飲[の]んでしまいました==',label:'Ended up / regret (casual: 忘[わす]れちゃった)',focus:true},
   ],
   tables:[
    {
     heading:'Classic JLPT N4 situations for 〜てしまう (regret & mishaps)',
     headers:['Situation','Example sentence','Nuance'],
     rows:[
      {
       cells:['Apologizing for a mistake','すみません、名前[なまえ]を==間違[まちが]えてしまいました==。','Sounds far more sincere than a bare `間違[まちが]えました`.'],
       jaCols:[1],
       badge:{text:'Apology!',tone:'mint'},
      },
      {
       cells:['Unfortunate accident','大切[たいせつ]なカップを落[お]として==割[わ]ってしまいました==。','Adds genuine sadness/dismay beyond stating it broke.'],
       jaCols:[1],
       badge:{text:'Regret',tone:'sky'},
      },
      {
       cells:['Warning about a bad result','走[はし]らないと、終電[しゅうでん]に==乗[の]り遅[おく]れてしまいます==よ！','Works in non-past too: “If we don’t run, we’ll end up missing the last train!”'],
       jaCols:[1],
       badge:{text:'Warning!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**A Japanese politeness secret:** When apologizing for a slip at work or school (`遅[おく]れる`, `忘[わす]れる`, `間違[まちが]える`), adding **〜てしまいました** (`遅[おく]れてしまってすみません`) sounds noticeably warmer and more remorseful than a blunt `遅[おく]れました`, signaling clearly that you feel bad about what happened!',
   qa:[
    {speaker:'A',ja:'あれ、パソコンが動[うご]かなくなったんですか。',translation:'Huh, did your computer stop working?'},
    {speaker:'B',ja:'そうなんです。コーヒーをこぼして、==壊[こわ]してしまった==かもしれません…。',translation:'Yeah… I spilled coffee on it, and I might have ended up breaking it.'},
   ],
  },
  examples:{
   heading:'One of the most expressive N4 patterns—essential for sincere apologies, mishaps, and friendly warnings.',
   lead:'Watch out for the non-past warning frame (`〜ないと、〜てしまいます` = “if you don’t…, you’ll end up…”), which is a classic listening and reading pattern!',
   sentence:{
    label:'Sentence · Accidentally drinking someone else’s drink',
    ja:'よく見[み]なかったので、友達[ともだち]のお茶[ちゃ]を==飲[の]んでしまいました==。',
    translation:'Because I didn’t look closely, I accidentally drank my friend’s tea.',
    note:'飲[の]む → 飲[の]んで + しまいました (voiced で-form + oops/regret nuance).',
   },
   dialogue:{
    label:'Dialogue · Falling back asleep after the alarm',
    turns:[
     {speaker:'A',ja:'おはよう！目覚[めざ]ましが鳴[な]ったのに、また==寝[ね]てしまった==よ。',translation:'Morning! My alarm went off, yet I ended up falling back asleep.'},
     {speaker:'B',ja:'あはは、疲[つか]れていたんだね。でもまだ約束[やくそく]には間[ま]に合[あ]うから大丈夫[だいじょうぶ]だよ！',translation:'Haha, you must’ve been tired. We’ll still make our plans on time, so don’t worry!'},
    ],
    note:'寝[ね]てしまった captures “didn’t mean to sleep in, yet did anyway.”',
   },
   reading:{
    label:'Short reading · Boarding the wrong train in a rush',
    ja:'今朝[けさ]、急[いそ]いで駅[えき]に向[む]かい、ホームに止[と]まっていた電車[でんしゃ]に飛[と]び乗[の]りました。ところが、行[い]き先[さき]をよく確認[かくにん]しなかったせいで、反対[はんたい]方向[ほうこう]の電車[でんしゃ]に==乗[の]ってしまいました==。次[つぎ]の駅[えき]で乗[の]り換[か]えましたが、会議[かいぎ]に五分[ごふん]==遅[おく]れてしまい==、上司[じょうし]に謝[あやま]りました。',
    translation:'This morning I hurried to the station and hopped onto a train stopped at the platform. Because I didn’t check the destination carefully, however, I ended up boarding a train going the opposite way. I transferred at the next stop, yet still ended up five minutes late to the meeting and apologized to my boss.',
    note:'乗[の]ってしまいました and 遅[おく]れてしまい give the story a natural, apologetic tone.',
   },
   comparison:{
    heading:'Comparison · V-てしまいました (Regret · G102) vs V-ました (Neutral past)',
    columns:[
     {label:'V-てしまいました (G102)',tone:'mint'},
     {label:'V-ました (Neutral past)',tone:'sky'},
    ],
    rows:[
     {aspect:'Speaker emotion',cells:['**Clearly regrettable / accidental / dismayed**','**Neutral** — plain factual report']},
     {aspect:'Feel in apologies',cells:['Sounds **sincere and remorseful**','Can sound overly blunt for your own mistake']},
     {aspect:'Example',ja:true,cells:['すみません、==遅[おく]れてしまいました==。','五分[ごふん]==遅[おく]れました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use voiced で for む・ぶ・ぬ・ぐ verbs (飲んでしまう)!',
     wrong:'間違[まちが]えて妹[いもうと]のジュースを飲[の]んてしまいました。',
     right:'間違[まちが]えて妹[いもうと]のジュースを==飲[の]んでしまいました==。',
     reason:'`飲[の]む` conjugates to **飲[の]んで**, giving **飲[の]んでしまいました** (casual: `飲[の]んじゃった`).',
    },
    {
     kind:'boundary',
     badge:'Avoid 〜てしまいました for happy news without a completion nuance!',
     wrong:'テストに合格[ごうかく]してしまいました！うれしいです！',
     right:'テストに==合格[ごうかく]しました==！うれしいです！',
     reason:'`合格[ごうかく]してしまいました` sounds like “ugh, I accidentally passed…”! For good news, use plain past `合格[ごうかく]しました`.',
    },
   ],
  },
  writing:{
   heading:'Share one funny slip-up or accidental mishap you’ve experienced using 〜てしまいました!',
   prompt:'Write 1–2 sentences using うっかり / 間違[まちが]えて + V-てしまいました.',
   starter:'（cause）ので、（object）を（V-て）==しまいました==。',
   aids:[
    {ja:'うっかり',meaning:'carelessly / without thinking'},
    {ja:'間違[まちが]えて',meaning:'by mistake'},
    {ja:'忘[わす]れてしまいました',meaning:'ended up forgetting'},
    {ja:'落[お]としてしまいました',meaning:'accidentally dropped'},
    {ja:'寝過[ねす]ごしてしまいました',meaning:'ended up oversleeping'},
   ],
   placeholder:'Write your mishap or regret sentence with 〜てしまいました…',
   rubric:[
    'Uses the accurate V-て/V-で + しまう form.',
    'Expresses an accidental mistake, unwanted outcome, or warning of a bad result.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==しまう / しまいました==',isJa:true},
    {key:'Regret',value:'うっかり / 間違[まちが]えて〜==てしまいました==',isJa:true},
    {key:'Warning',value:'〜ないと、〜==てしまいます==よ',isJa:true},
    {key:'Casual speech',value:'てしまった → ==ちゃった== · でしまった → ==じゃった==',isJa:true},
   ],
   exceptionTitle:'Not for happy milestones!',
   exceptionBody:'Avoid `合格[ごうかく]してしまいました` (sounds like regretting passing!). Reserve this nuance for slips, losses, lateness, or warnings.',
   reminder:{ja:'すみません、約束[やくそく]の時間[じかん]に==遅[おく]れてしまいました==。',translation:'I’m sorry, I ended up being late for our appointment.'},
   relatedTitle:'Emotion & outcome family',
   related:[
    {ja:'〜てしまう (completion)',meaning:'finish 100% completely (G101)'},
    {ja:'〜てよかった',meaning:'glad that…'},
    {ja:'〜ておく',meaning:'prepare deliberately ahead'},
   ],
  },
  practiceLead:'Use V-て/V-で + しまう for accidental mistakes, regretted outcomes, or warnings of unwanted results, and recognize casual ちゃった/じゃった.',
 },

 G103:{
  id:'G103',
  strandLabel:'Time, Aspect & Change · Past Progressive & State (ていた)',
  meaning:{
   heading:'Describe an ongoing action, state, or habit at a past time.',
   lead:'“What **were you doing** at 8 p.m. last night?” In Japanese, distinguish a one-off event (`本[ほん]を読[よ]みました` = “I read a book”) from a scene that **was underway or holding true at that past moment**: ==V-ていた== (**ていました**)!',
   beforeAfter:{
    beforeLabel:'Single past event (V-ました)',
    beforeText:'昨日[きのう]の夜[よる]、本[ほん]を読[よ]みました。',
    beforeIsJapanese:true,
    beforeSub:'I read a book last night.',
    afterLabel:'Action in progress at that past reference point (ていました)',
    afterJa:'友達[ともだち]から電話[でんわ]があったとき、本[ほん]を==読[よ]んでいました==。',
    afterSub:'When my friend called, I was reading a book.',
   },
   breakdownTitle:'Sentence breakdown · past reference point + V-て + いました',
   tokens:[
    {ja:'電話[でんわ]があったとき、',role:'Past reference point',literal:'when the phone rang'},
    {ja:'本[ほん]を読[よ]ん==で==',role:'Activity / state (V-で)',literal:'reading a book'},
    {ja:'==いました==',role:'In progress then',literal:'was in the state of',focus:true},
   ],
   contextSignals:['〜とき、〜ていた (when…, was …ing)','昨日[きのう]の八時[はちじ]は〜ていた','昔[むかし]は〜ていた (used to…)','住[す]んでいた / 知[し]っていた'],
  },
  formation:{
   heading:'Keep the verb in て-form, then change いる to past いた.',
   lead:'Simply put N5’s **〜ている** into the past: **V-て / V-で + **==いた / いました== (`話[はな]していました`, `降[ふ]っていました`, `住[す]んでいました`). At N4, make sure you recognize **all three faces of 〜ていた** so reading passages feel crystal clear!',
   chainTitle:'V-ている → change いる to past → V-ていた / V-ていました',
   chainKind:'transform',
   steps:[
    {form:'読[よ]む · 開[あ]く · 住[す]む',label:'Action / state / habit verb'},
    {form:'読[よ]んでいる · 開[あ]いている · 住[す]んでいる',label:'Present ている form'},
    {form:'==読[よ]んでいた · 開[あ]いていた · 住[す]んでいました==',label:'Ongoing / holding in the past',focus:true},
   ],
   tables:[
    {
     heading:'Three core faces of 〜ていた in JLPT N4',
     headers:['Meaning','Example sentence','Translation'],
     rows:[
      {
       cells:['1. Action in progress then','朝[あさ]七時[しちじ]に家[いえ]を出[で]たとき、雨[あめ]が==降[ふ]っていました==。','When I left home at 7 a.m., it **was raining**.'],
       jaCols:[1],
       badge:{text:'In progress',tone:'mint'},
      },
      {
       cells:['2. Resultant state holding then','部屋[へや]に戻[もど]ったら、窓[まど]が==開[あ]いていました==。','When I got back to my room, the window **was open**.'],
       jaCols:[1],
       badge:{text:'Past state',tone:'sky'},
      },
      {
       cells:['3. Past habit / period','高校[こうこう]のころ、毎日[まいにち]テニスを==していました==。','Back in high school, I **used to play** tennis every day.'],
       jaCols:[1],
       badge:{text:'Past habit',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Watch state verbs (`住[す]む`, `知[し]る`, `持[も]つ`, `結婚[けっこん]する`):** To say “I used to live in Osaka” or “I knew that news,” Japanese requires **〜ていました** (`大阪[おおさか]に==住[す]んでいました==`, `そのニュースは==知[し]っていました==`), NOT bare `住[す]みました` or `知[し]りました`!',
   qa:[
    {speaker:'A',ja:'昨日[きのう]の夕方[ゆうがた]、電話[でんわ]したのに出[で]ませんでしたね。',translation:'I called yesterday evening, but you didn’t pick up.'},
    {speaker:'B',ja:'ごめんなさい！その時間[じかん]、ちょうどシャワーを==浴[あ]びていました==。',translation:'So sorry! Right at that time I was taking a shower.'},
   ],
  },
  examples:{
   heading:'The backbone of storytelling in Japanese—setting the background scene like a film camera.',
   lead:'Notice the golden storytelling frames: **「Aとき、B**==ていた==**」** (“When A happened, B was underway”) and **「Aたら、B**==ていた==**」** (“When I did A, I discovered B was already in that state”).',
   sentence:{
    label:'Sentence · Background action at a past arrival',
    ja:'駅[えき]に着[つ]いたとき、友達[ともだち]はもう改札[かいさつ]の前[まえ]で==待[ま]っていました==。',
    translation:'When I reached the station, my friend was already waiting in front of the ticket gate.',
    note:'待[ま]つ → 待[ま]って + いました captures waiting already in progress at arrival.',
   },
   dialogue:{
    label:'Dialogue · Looking back on college days',
    turns:[
     {speaker:'A',ja:'大学[だいがく]のとき、どんなアルバイトをしていたんですか。',translation:'What kind of part-time job did you do during college?'},
     {speaker:'B',ja:'駅[えき]の近[ちか]くの本屋[ほんや]で==働[はたら]いていました==よ。本[ほん]が好[す]きだったので楽[たの]しかったです。',translation:'I used to work at a bookstore near the station. I loved books, so it was fun.'},
    ],
    note:'働[はたら]いていました describes an ongoing job during that past period.',
   },
   reading:{
    label:'Short reading · Returning to the office after lunch',
    ja:'一時[いちじ]にオフィスへ戻[もど]ったとき、会議室[かいぎしつ]の電気[でんき]がもう==ついていました==。中[なか]をのぞくと、田中[たなか]さんが一人[ひとり]でスライドの最終[さいしゅう]チェックを==していました==。「早[はや]いですね」と声[こえ]をかけると、笑顔[えがお]でうなずきました。',
    translation:'When I returned to the office at one o’clock, the meeting room lights were already on. Peeking inside, Tanaka-san was doing a final check of the slides by himself. When I said, “You’re early,” he nodded with a smile.',
    note:'ついていました (state holding at 1 p.m.) and していました (action in progress at that moment).',
   },
   comparison:{
    heading:'Comparison · V-ていました (Ongoing/State) vs V-ました (Completed event)',
    columns:[
     {label:'V-ていました (G103)',tone:'mint'},
     {label:'V-ました (Simple past)',tone:'sky'},
    ],
    rows:[
     {aspect:'Time image',cells:['**In progress / holding** at a past reference point','**Single completed event**']},
     {aspect:'Best for',cells:['Background scenes, past states, past routines','Event sequences (`起[お]きて、ごはんを食[た]べました`)']},
     {aspect:'Example',ja:true,cells:['八時[はちじ]にはごはんを==食[た]べていました==。','八時[はちじ]にごはんを==食[た]べました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep て/で before いました—never attach いました to V-ます!',
     wrong:'その時間[じかん]、会議[かいぎ]の資料[しりょう]を作[つく]りますいました。',
     right:'その時間[じかん]、会議[かいぎ]の資料[しりょう]を==作[つく]っていました==。',
     reason:'The main verb stays in **て/で form** (`作[つく]って`), and polite past tense sits on **いました**.',
    },
    {
     kind:'boundary',
     badge:'Use 住んでいました (not 住みました) for where you used to live!',
     wrong:'三年[さんねん]前[まえ]まで、京都[きょうと]に住[す]みました。',
     right:'三年[さんねん]前[まえ]まで、京都[きょうと]に==住[す]んでいました==。',
     reason:'Ongoing past residence or status (`住[す]む`, `働[はたら]く`, `通[かよ]う`) requires **〜ていました**.',
    },
   ],
  },
  writing:{
   heading:'Describe what you were doing at 8 p.m. last night, or one habit you had in school using 〜ていました!',
   prompt:'Write 1–2 sentences using 昨日[きのう]の〜時[じ]は / 子[こ]どものころは + V-ていました.',
   starter:'（past time / period）、（activity V-て）==いました==。',
   aids:[
    {ja:'勉強[べんきょう]していました',meaning:'was studying'},
    {ja:'雨[あめ]が降[ふ]っていました',meaning:'it was raining'},
    {ja:'住[す]んでいました',meaning:'used to live'},
    {ja:'知[し]っていました',meaning:'knew at the time'},
    {ja:'待[ま]っていました',meaning:'was waiting'},
   ],
   placeholder:'Describe a past scene or routine with 〜ていました…',
   rubric:[
    'Keeps the main verb in accurate て/で form before いた / いました.',
    'Describes an action in progress, an ongoing state, or a habit in the past.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==いた / いました==',isJa:true},
    {key:'In progress',value:'〜とき、〜==ていた== (was …ing then)',isJa:true},
    {key:'Past state',value:'窓[まど]が==開[あ]いていた== (was open then)',isJa:true},
    {key:'Habit / Status',value:'昔[むかし]〜==ていた== · 大阪[おおさか]に==住[す]んでいた==',isJa:true},
   ],
   exceptionTitle:'Remember past state verbs!',
   exceptionBody:'For “used to live / used to work / knew then,” use **住[す]んでいた · 働[はたら]いていた · 知[し]っていた**, not simple past!',
   reminder:{ja:'電話[でんわ]が鳴[な]ったとき、ちょうど料理[りょうり]を==していました==。',translation:'When the phone rang, I was right in the middle of cooking.'},
   relatedTitle:'Past aspect family',
   related:[
    {ja:'〜ていなかった',meaning:'was not happening / not yet true (G104)'},
    {ja:'〜たばかり',meaning:'just finished doing'},
    {ja:'〜てばかりいる',meaning:'doing nothing but…'},
   ],
  },
  practiceLead:'Keep the て/で form and change いる to いた/いました to describe actions in progress, ongoing states, or routines at a past reference point.',
 },

 G104:{
  id:'G104',
  strandLabel:'Time, Aspect & Change · Not Happening / Not Yet True (ていなかった)',
  meaning:{
   heading:'Show that an activity was not happening or a state did not hold yet.',
   lead:'The direct negative partner of G103 (`〜ていた`)! When the guest arrived, the computer **still wasn’t on**; when you got to the shop, it **hadn’t opened yet**; or you **weren’t listening** a second ago—every negative state at a past anchor point uses ==V-ていなかった== (**ていませんでした**)!',
   beforeAfter:{
    beforeLabel:'State holding when the guest arrived (ていました)',
    beforeText:'お客様[きゃくさま]が来[き]たとき、パソコンはついていました。',
    beforeIsJapanese:true,
    beforeSub:'When the guest arrived, the computer was on.',
    afterLabel:'State not holding yet at that moment (ていませんでした)',
    afterJa:'お客様[きゃくさま]が来[き]たとき、パソコンはまだ==ついていませんでした==。',
    afterSub:'When the guest arrived, the computer still wasn’t turned on.',
   },
   breakdownTitle:'Sentence breakdown · past reference point + V-て + いなかった / いませんでした',
   tokens:[
    {ja:'お客様[きゃくさま]が来[き]たとき、',role:'Past reference point',literal:'when the guest arrived'},
    {ja:'パソコンはまだつい==て==',role:'Observed state (V-て)',literal:'being turned on'},
    {ja:'==いませんでした==',role:'Not / not yet true then',literal:'was not in that state',focus:true},
   ],
   contextSignals:['まだ〜ていなかった (still hadn’t… then)','〜とき、〜ていませんでした','知[し]らなかった (key exception!)','見[み]ていなかった / 聞[き]いていなかった'],
  },
  formation:{
   heading:'Keep the verb in て-form, then change いた to いなかった.',
   lead:'Both negation and past tense live at the end in ==いなかった== (plain) or ==いませんでした== (polite): `降[ふ]っていた → 降[ふ]って==いなかった==`, `開[あ]いていました → 開[あ]いて==いませんでした==`. Pairing it with **まだ** (“still not yet”) is the signature way to say something hadn’t happened yet at that past moment!',
   chainTitle:'V-ていた → change いた to negative past → V-ていなかった / V-ていませんでした',
   chainKind:'transform',
   steps:[
    {form:'つく · 降[ふ]る · 届[とど]く',label:'Action / state verb'},
    {form:'ついて · 降[ふ]って · 届[とど]いて',label:'Keep て / で form'},
    {form:'==ついていなかった · 届[とど]いていませんでした==',label:'Was not happening / not yet true',focus:true},
   ],
   tables:[
    {
     heading:'Three core situations for 〜ていなかった in JLPT N4',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {
       cells:['1. Not in progress then','すみません、今[いま]よく==聞[き]いていませんでした==。','Sorry, I wasn’t listening closely just now.'],
       jaCols:[1],
       badge:{text:'Wasn’t …ing',tone:'mint'},
      },
      {
       cells:['2. Not yet true at that point','八時[はちじ]に店[みせ]へ行[い]きましたが、まだ==開[あ]いていませんでした==。','I went to the shop at eight, but it still wasn’t open yet.'],
       jaCols:[1],
       badge:{text:'まだ＋ていなかった',tone:'sky'},
      },
      {
       cells:['3. Famous exception: 知[し]る!','その予定[よてい]が変[か]わったことを、私[わたし]は==知[し]りませんでした==。','For `知[し]る` (“didn’t know”), standard Japanese uses **知[し]らなかった / 知[し]りませんでした** (NOT 知[し]っていなかった)!'],
       jaCols:[1],
       badge:{text:'Watch 知る!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**JLPT N4’s most famous asymmetry (`知[し]る`):** Positive “knew” is **知[し]っていました**, YET negative “didn’t know” is **知[し]りませんでした / 知[し]らなかった** (NOT `知[し]っていませんでした`)! Burn that asymmetric pair into memory!',
   qa:[
    {speaker:'A',ja:'さっき届[とど]いたメール、もう読[よ]みましたか。',translation:'Have you read the email that just arrived?'},
    {speaker:'B',ja:'あ、すみません。会議中[かいぎちゅう]だったので、まだパソコンを==見[み]ていませんでした==。すぐ確認[かくにん]します！',translation:'Oh, sorry. I was in a meeting, so I hadn’t looked at my computer yet. I’ll check right away!'},
   ],
  },
  examples:{
   heading:'Great for clearing up small misunderstandings, reporting places that weren’t open yet, or checking past status.',
   lead:'Compare with plain `V-なかった`: **まだ〜ていなかった** emphasizes that **at that past checkpoint, the result still didn’t hold** (even if it changed later).',
   sentence:{
    label:'Sentence · Checking the room before class starts',
    ja:'教室[きょうしつ]に入[はい]ったとき、エアコンはまだ==ついていませんでした==。',
    translation:'When I walked into the classroom, the air conditioner still wasn’t on.',
    note:'つく (intransitive: turn on) → ついて + いませんでした (negative state upon entering).',
   },
   dialogue:{
    label:'Dialogue · Checking the weather when leaving home',
    turns:[
     {speaker:'A',ja:'今朝[けさ]、家[いえ]を出[で]たとき雨[あめ]は降[ふ]っていた？',translation:'Was it raining when you left home this morning?'},
     {speaker:'B',ja:'ううん、そのときはまだ==降[ふ]っていなかった==よ。駅[えき]に着[つ]いてから降[ふ]り出[だ]したんだ。',translation:'No, it still wasn’t raining then. It only started after I reached the station.'},
    ],
    note:'降[ふ]っていなかった captures the sky’s condition at departure time (before rain began).',
   },
   reading:{
    label:'Short reading · Arriving too early at a popular bakery',
    ja:'昨日[きのう]の朝[あさ]、人気[にんき]のパン屋[や]さんへ行[い]きました。八時[はちじ]に着[つ]きましたが、シャッターが閉[し]まっていて、お店[みせ]はまだ==開[あ]いていませんでした==。看板[かんばん]をよく見[み]ると九時[くじ]開店[かいてん]でした。時間[じかん]をよく==調[しら]べていなかった==ので、近[ちか]くの公園[こうえん]で少[すこ]し散歩[さんぽ]して待[ま]ちました。',
    translation:'Yesterday morning I went to a popular bakery. I arrived at eight, but the shutters were down and the shop still wasn’t open. Looking closely at the sign, it opened at nine. Since I hadn’t checked the hours carefully, I took a short walk in a nearby park while waiting.',
    note:'開[あ]いていませんでした (shop state at 8 a.m.) and 調[しら]べていなかった (hadn’t checked beforehand).',
   },
   comparison:{
    heading:'Comparison · V-ていなかった (Not happening/not yet true) vs V-なかった (Didn’t do)',
    columns:[
     {label:'V-ていなかった (G104)',tone:'mint'},
     {label:'V-なかった (Simple negative past)',tone:'sky'},
    ],
    rows:[
     {aspect:'Core focus',cells:['**Not in progress / not yet holding** at a past moment','**Did not perform** an event (single fact)']},
     {aspect:'Typical cues',cells:['`まだ〜ていなかった` · `そのとき〜ていなかった`','`昨日[きのう]〜なかった` · `全然[ぜんぜん]〜なかった`']},
     {aspect:'Example',ja:true,cells:['八時[はちじ]にはまだ店[みせ]が==開[あ]いていなかった==。','昨日[きのう]、その店[みせ]へ==行[い]かなかった==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Negative past of 知っている is 知らなかった (not 知っていなかった)!',
     wrong:'明日[あした]が休[やす]みだということを知[し]っていませんでした。',
     right:'明日[あした]が休[やす]みだということを==知[し]りませんでした==。',
     reason:'Specifically for `知[し]る`, positive is `知[し]っていました`, while standard negative is **知[し]りませんでした / 知[し]らなかった**!',
    },
    {
     kind:'boundary',
     badge:'Don’t drop て/で before いなかった!',
     wrong:'電話[でんわ]が鳴[な]ったとき、私[わたし]はまだ寝[ね]いなかった。',
     right:'電話[でんわ]が鳴[な]ったとき、私[わたし]はまだ==寝[ね]ていませんでした==。',
     reason:'Keep the first verb in **て/で form** (`寝[ね]て`), followed by **いませんでした / いなかった**.',
    },
   ],
  },
  writing:{
   heading:'Describe a moment when you arrived somewhere or checked something and it wasn’t open, ready, or happening yet using 〜ていませんでした!',
   prompt:'Write 1–2 sentences using 〜とき、まだ + V-ていませんでした.',
   starter:'（past event）とき、（subject）はまだ（V-て）==いませんでした==。',
   aids:[
    {ja:'まだ〜ていませんでした',meaning:'still wasn’t / hadn’t… yet'},
    {ja:'開[あ]いていませんでした',meaning:'still wasn’t open'},
    {ja:'降[ふ]っていませんでした',meaning:'still wasn’t raining'},
    {ja:'聞[き]いていませんでした',meaning:'wasn’t listening'},
    {ja:'届[とど]いていませんでした',meaning:'still hadn’t arrived'},
   ],
   placeholder:'Describe a past negative state with 〜ていませんでした…',
   rubric:[
    'Keeps the て/で form before いなかった / いませんでした.',
    'Includes a past reference point where the action or state did not hold.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Polite',value:'V-て / V-で + ==いませんでした==',isJa:true},
    {key:'Plain',value:'V-て / V-で + ==いなかった==',isJa:true},
    {key:'Not yet then',value:'〜とき、まだ〜==ていませんでした==',isJa:true},
    {key:'Key exception',value:'知[し]っていた ↔ ==知[し]らなかった / 知[し]りませんでした==',isJa:true},
   ],
   exceptionTitle:'Remember the asymmetric 知る pair!',
   exceptionBody:'Positive: **知[し]っていました** (“knew”). Negative: **知[し]りませんでした** (“didn’t know”), NOT `知[し]っていませんでした`!',
   reminder:{ja:'駅[えき]に着[つ]いたとき、雨[あめ]はまだ==降[ふ]っていませんでした==。',translation:'When I reached the station, it still wasn’t raining yet.'},
   relatedTitle:'Past aspect family',
   related:[
    {ja:'〜ていた',meaning:'was happening / holding (G103)'},
    {ja:'〜てある',meaning:'intentionally prepared state'},
    {ja:'〜たところ',meaning:'just finished doing'},
   ],
  },
  practiceLead:'Keep the て/で form before いなかった/いませんでした to show what wasn’t happening or didn’t hold yet at a past moment (remember 知[し]りませんでした!).',
 },

 G105:{
  id:'G105',
  strandLabel:'Time, Aspect & Change · Doing Nothing But (てばかりいる)',
  meaning:{
   heading:'Express that someone does one activity over and over to excess.',
   lead:'Your younger brother comes home and **does nothing but** play games instead of homework, or you catch yourself **snacking on sweets all day**? Reach for ==V-てばかりいる== (**てばかりいます**)! It doesn’t literally mean 100% of their life is that one thing—rather, in the speaker’s eyes, that one habit is **way too dominant**!',
   beforeAfter:{
    beforeLabel:'Neutral statement of habit',
    beforeText:'弟[おとうと]は毎日[まいにち]ゲームをします。',
    beforeIsJapanese:true,
    beforeSub:'My younger brother plays video games every day.',
    afterLabel:'Highlighting excess / doing nothing but games (てばかりいます)',
    afterJa:'弟[おとうと]は勉強[べんきょう]もしないで、ゲームを==してばかりいます==。',
    afterSub:'My brother doesn’t study at all—he does nothing but play games.',
   },
   breakdownTitle:'Sentence breakdown · V-て (action) + ばかり (nothing but) + いる (ongoing)',
   tokens:[
    {ja:'勉強[べんきょう]もしないで、',role:'Neglected activity',literal:'without even studying'},
    {ja:'ゲームをし==て==',role:'Dominant habit (V-て)',literal:'playing games'},
    {ja:'==ばかりいます==',role:'Over and over / nothing but',literal:'doing only that',focus:true},
   ],
   contextSignals:['V-てばかりいる','遊[あそ]んでばかりいる (only playing around)','スマホを見[み]てばかりいる','〜ないで〜てばかりいる'],
  },
  formation:{
   heading:'Put the verb in て-form, then attach ばかりいる.',
   lead:'Watch out for **JLPT N4’s classic look-alike trap**: ==V-てばかりいる== (**て**-form = “does nothing but…”) vs ==V-たばかり== (G088, **た**-form = “just finished doing”)! One single character (`て` vs `た`) completely transforms the meaning!',
   chainTitle:'Dictionary V → V-て / V-で → + ばかりいる / ばかりいます',
   chainKind:'transform',
   steps:[
    {form:'見[み]る · 遊[あそ]ぶ · 寝[ね]る',label:'Overdone activity'},
    {form:'見[み]て · 遊[あそ]んで · 寝[ね]て',label:'MUST be て / で form (never た!)'},
    {form:'==見[み]てばかりいる · 遊[あそ]んでばかりいます==',label:'Doing nothing but…',focus:true},
   ],
   tables:[
    {
     heading:'Forms of 〜てばかりいる & its noun cousin Nばかり',
     headers:['Form','Example sentence','Nuance'],
     rows:[
      {
       cells:['V-て + ==ばかりいる==','最近[さいきん]、仕事[しごと]でミスを==してばかりいます==。','Works great for **self-reflection** (“Lately I keep making nothing but mistakes at work…”).'],
       jaCols:[1],
       badge:{text:'Verb (V-て)',tone:'mint'},
      },
      {
       cells:['Past (==〜てばかりいた==)','夏休[なつやす]みは家[いえ]でごろごろ==してばかりいました==。','Looking back: “Over summer break I did nothing but lounge around at home.”'],
       jaCols:[1],
       badge:{text:'Past',tone:'sky'},
      },
      {
       cells:['Noun + ==ばかり== (N4 bonus!)','うちの子[こ]は野菜[やさい]を食[た]べないで、==お肉[にく]ばかり==食[た]べます。','With a noun, attach directly as **Nばかり** (“eats nothing but meat”)!'],
       jaCols:[1],
       badge:{text:'Nばかり',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Mildly critical nuance:** Because **〜てばかりいる** carries the speaker’s judgment that an activity is “too much / unbalanced,” **avoid using it as sincere praise for a boss or others** (`部長[ぶちょう]は働[はたら]いてばかりいます` sounds like complaining they overwork!). It fits light complaints, teasing, or poking fun at your own habits.',
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、どこかへ出[で]かけましたか。',translation:'Did you go out anywhere over the weekend?'},
    {speaker:'B',ja:'いいえ、ずっと雨[あめ]だったので、部屋[へや]で動画[どうが]を==見[み]てばかりいました==。',translation:'No, it rained the whole time, so I did nothing but watch videos in my room.'},
   ],
  },
  examples:{
   heading:'Lively and relatable for confessing lazy habits, gently scolding family, or laughing at yourself.',
   lead:'It pairs effortlessly with **〜ないで** (“without doing X, doing nothing but Y”), as in `宿題[しゅくだい]をしないで、スマホを見[み]てばかりいる`!',
   sentence:{
    label:'Sentence · Confessing a late-night phone habit',
    ja:'最近[さいきん]、夜[よる]遅[おそ]くまでスマホを==見[み]てばかりいます==。',
    translation:'Lately I’ve been doing nothing but staring at my phone until late at night.',
    note:'見[み]る → 見[み]て + ばかりいます (self-critique of an overdone habit).',
   },
   dialogue:{
    label:'Dialogue · Parents chatting about their son’s study habits',
    turns:[
     {speaker:'A',ja:'ケンくん、試験[しけん]の前[まえ]なのに勉強[べんきょう]してる？',translation:'Is Ken studying? His exams are right around the corner.'},
     {speaker:'B',ja:'それが全然[ぜんぜん]！部屋[へや]でマンガを==読[よ]んでばかりいる==んだよ。',translation:'Not at all! He’s in his room doing nothing but reading manga.'},
    ],
    note:'読[よ]む → 読[よ]んで + ばかりいる (voiced で-form + mild exasperation).',
   },
   reading:{
    label:'Short reading · Turning around lazy weekends',
    ja:'先月[せんげつ]まで、私[わたし]は休[やす]みの日[ひ]になると昼[ひる]まで==寝[ね]てばかりいました==。午後[ごご]はソファで甘[あま]いものを==食[た]べてばかりいた==ので、体[からだ]が重[おも]くなってしまいました。今月[こんげつ]からは朝[あさ]早[はや]く起[お]きて、少[すこ]しずつ散歩[さんぽ]をするようにしています。',
    translation:'Up until last month, whenever I had a day off I did nothing but sleep until noon. In the afternoons I did nothing but eat sweets on the sofa, so my body started feeling sluggish. Starting this month, I’m trying to wake up early and go for short walks bit by bit.',
    note:'寝[ね]てばかりいました and 食[た]べてばかりいた spotlight overdone habits the writer wants to change.',
   },
   comparison:{
    heading:'Comparison · V-てばかりいる (Nothing but · G105) vs V-たばかり (Just did · G088)',
    columns:[
     {label:'V-てばかりいる (G105)',tone:'mint'},
     {label:'V-たばかり (G088)',tone:'sky'},
    ],
    rows:[
     {aspect:'Verb form',cells:['**て / で form** (`遊[あそ]んでばかりいる`)','**た / だ form** (`食[た]べたばかり`)']},
     {aspect:'Core meaning',cells:['**Doing one thing excessively** (critical nuance)','**Just finished** doing (feels recent to speaker)']},
     {aspect:'Example',ja:true,cells:['マンガを==読[よ]んでばかりいます==。','マンガを==読[よ]んだばかりです==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use て-form (never た-form!) to mean “doing nothing but”!',
     wrong:'弟[おとうと]は毎日[まいにち]ゲームをしたばかりいます。',
     right:'弟[おとうと]は毎日[まいにち]ゲームを==してばかりいます==。',
     reason:'`したばかり` means “just played” (and doesn’t take `います`). For “does nothing but play,” you must use **て-form + ばかりいます**!',
    },
    {
     kind:'boundary',
     badge:'Keep voiced で on む・ぶ・ぬ・ぐ verbs (遊んでばかりいる)!',
     wrong:'テストの前[まえ]なのに、遊[あそ]んてばかりいてはいけません。',
     right:'テストの前[まえ]なのに、==遊[あそ]んでばかり==いてはいけません。',
     reason:'`遊[あそ]ぶ` conjugates to **遊[あそ]んで**, giving **遊[あそ]んでばかりいる**.',
    },
   ],
  },
  writing:{
   heading:'Confess one habit you’ve been overdoing lately (scrolling, snacking, sleeping in) using 〜てばかりいます!',
   prompt:'Write 1–2 sentences using 最近[さいきん] / 休[やす]みの日[ひ]は + V-てばかりいます.',
   starter:'最近[さいきん]、（neglected thing）ないで、（activity V-て）==ばかりいます==。',
   aids:[
    {ja:'スマホを見[み]てばかりいます',meaning:'staring at my phone nonstop'},
    {ja:'寝[ね]てばかりいます',meaning:'doing nothing but sleeping'},
    {ja:'遊[あそ]んでばかりいます',meaning:'doing nothing but playing'},
    {ja:'動画[どうが]を見[み]てばかりいます',meaning:'watching videos nonstop'},
    {ja:'文句[もんく]を言[い]ってばかりいます',meaning:'doing nothing but complaining'},
   ],
   placeholder:'Confess an overdone habit with 〜てばかりいます…',
   rubric:[
    'Uses the て/で form (not た) before ばかりいる.',
    'Shows one activity dominating time or attention with a mildly critical tone.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V-て / V-で + ==ばかりいる / ばかりいます==',isJa:true},
    {key:'Past',value:'V-て / V-で + ==ばかりいた / ばかりいました==',isJa:true},
    {key:'Classic pair',value:'〜ないで、〜==てばかりいる== (not doing X, only Y)',isJa:true},
    {key:'Look-alike!',value:'==てばかりいる== (nothing but) vs たばかり (just did · G088)',isJa:true},
   ],
   exceptionTitle:'One letter apart: て vs た!',
   exceptionBody:'`読[よ]んでばかりいる` = does nothing but read. `読[よ]んだばかり` = just finished reading. Also avoid for sincere praise due to its critical edge!',
   reminder:{ja:'勉強[べんきょう]しないで、ゲームを==してばかりいます==。',translation:'Without studying, he does nothing but play video games.'},
   relatedTitle:'Aspect & frequency family',
   related:[
    {ja:'〜たばかり',meaning:'just finished doing (G088)'},
    {ja:'〜ている',meaning:'ongoing / neutral habit'},
    {ja:'〜てしまう',meaning:'ended up / regret'},
   ],
  },
  practiceLead:'Use V-て/V-で + ばかりいる when one activity dominates someone’s time or attention, and never confuse it with V-たばかり (G088).',
 },
};
