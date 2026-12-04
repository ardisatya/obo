export default {
 G014:{
  id:'G014',
  strandLabel:'Verb Forms & Voice · Potential Form (可能形)',
  meaning:{
   heading:'Express personal ability or an action made possible by circumstances.',
   lead:'In everyday speech, Japanese speakers almost always conjugate verbs directly into the ==可能形[かのうけい]== (potential form) rather than using the longer 〜ことができる! It covers both personal skill (**日本語[にほんご]が話[はな]せる** = can speak Japanese) and external opportunity (**ここで買[か]える** = can be bought here).',
   beforeAfter:{
    beforeLabel:'Plain action',
    beforeText:'日本語[にほんご]を話[はな]します。',
    beforeIsJapanese:true,
    beforeSub:'I speak Japanese.',
    afterLabel:'Expressing ability (可能形 + が)',
    afterJa:'日本語[にほんご]が==話[はな]せます==。',
    afterSub:'I can speak Japanese.',
   },
   breakdownTitle:'Sentence breakdown · object を shifts to が + potential verb',
   tokens:[
    {ja:'私[わたし]は',role:'Topic',literal:'I'},
    {ja:'日本語[にほんご]が',role:'Object of ability (を → が)',literal:'Japanese'},
    {ja:'==話[はな]せます==',role:'Potential form (話[はな]す → 話[はな]せる)',literal:'can speak',focus:true},
   ],
   contextSignals:['〜が話[はな]せる / 読[よ]める','ここで〜できる','まだ〜られない (cannot yet)'],
  },
  formation:{
   heading:'Change the verb ending to the え-row + る or ～られる.',
   lead:'Once converted into potential form, **every verb conjugates just like a Group 2 verb** (話[はな]せる → 話[はな]せます・話[はな]せない・話[はな]せた). Memorize the two irregulars: **する →** ==できる== and **来[く]る →** ==来[こ]られる==!',
   chainTitle:'Quick Group 1 shift (う-row → え-row + る)',
   chainKind:'transform',
   steps:[
    {form:'使[つか]う / 読[よ]む',label:'Dictionary form (u / mu)'},
    {form:'使[つか]え / 読[よ]め',label:'Shift to え-row (e / me)'},
    {form:'==使[つか]える / 読[よ]める==',label:'Add る → can use / can read',focus:true},
   ],
   tables:[
    {
     heading:'Complete 可能形[かのうけい] conjugation table (Groups 1, 2, 3)',
     headers:['Group','Rule','Examples','Polite (ます)'],
     rows:[
      {
       cells:['Group 1','う-row → え-row + ==る==','使[つか]う → ==使[つか]える== · 書[か]く → ==書[か]ける==','使[つか]えます · 書[か]けます'],
       jaCols:[2,3],
       badge:{text:'u → e + る',tone:'mint'},
      },
      {
       cells:['Group 2','Drop る + ==られる==','食[た]べる → ==食[た]べられる== · 見[み]る → ==見[み]られる==','食[た]べられます · 見[み]られます'],
       jaCols:[2,3],
      },
      {
       cells:['Group 3 (irregular)','Memorize directly','する → ==できる== · 来[く]る → ==来[こ]られる==','できます · 来[こ]られます'],
       jaCols:[2,3],
       badge:{text:'Irregular',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** (1) Direct objects marked with **を** usually switch to **が** (`漢字[かんじ]が書[か]けます`). (2) For Group 2 and 来[く]る, **られる** looks identical to the passive form—always check the particles and context! (Casual speech often shortens 食[た]べられる to 食[た]べれる, but use **られる** in exams and formal writing.)',
   qa:[
    {speaker:'A',ja:'辛[から]い料理[りょうり]は==食[た]べられますか==。',translation:'Can you eat spicy food?'},
    {speaker:'B',ja:'はい、少[すこ]しなら==食[た]べられます==よ。',translation:'Yes, if it’s just a little spicy I can eat it.'},
   ],
  },
  examples:{
   heading:'Concise and natural for skills, local facilities, and what is possible.',
   lead:'Notice how **が** naturally takes the place of **を** before potential verbs.',
   sentence:{
    label:'Sentence · Device capability',
    ja:'このタブレットで日本語[にほんご]が==入力[にゅうりょく]できます==。',
    translation:'You can type Japanese on this tablet.',
    note:'入力[にゅうりょく]する (Group 3) becomes 入力[にゅうりょく]できる (polite: 入力[にゅうりょく]できます).',
   },
   dialogue:{
    label:'Dialogue · At the library help desk',
    turns:[
     {speaker:'A',ja:'すみません、ここで本[ほん]のコピーが==取[と]れますか==。',translation:'Excuse me, can I make copies of books here?'},
     {speaker:'B',ja:'はい、二階[にかい]のコピー機[き]で==取[と]れます==よ。',translation:'Yes, you can copy them at the copier on the second floor.'},
    ],
    note:'取[と]る (Group 1) → 取[と]れる expresses an available service/facility.',
   },
   reading:{
    label:'Short reading · Rina’s favorite work café',
    ja:'駅[えき]の近[ちか]くに新[あたら]しいカフェができました。静[しず]かで席[せき]も広[ひろ]いので、パソコンでゆっくり==仕事[しごと]ができます==。Wi-Fiも無料[むりょう]で==使[つか]えます==し、おいしい紅茶[こうちゃ]も==飲[の]めます==。',
    translation:'A new café opened near the station. It’s quiet with spacious seating, so I can work comfortably on my laptop. You can use the Wi-Fi for free, and you can drink great black tea too.',
    note:'仕事[しごと]ができる (Group 3), 使[つか]える, and 飲[の]める (Group 1) all describe what the café makes possible.',
   },
   comparison:{
    heading:'Comparison · 可能形[かのうけい] vs 〜ことができる',
    columns:[
     {label:'可能形[かのうけい] (話[はな]せる)',tone:'mint'},
     {label:'〜ことができる (話[はな]すことができる)',tone:'sky'},
    ],
    rows:[
     {aspect:'Style',cells:['**Concise & natural** in everyday speech','Slightly more **formal / written / neat**']},
     {aspect:'Object particle',cells:['Usually **`N が`** (日本語[にほんご]が話[はな]せる)','Usually **`N を`** (日本語[にほんご]を話[はな]すことができる)']},
     {aspect:'Example',ja:true,cells:['漢字[かんじ]が==読[よ]めます==。','漢字[かんじ]を==読[よ]むことができます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use られる on Group 1 verbs',
     wrong:'このアプリは無料[むりょう]で使[つか]わられます。',
     right:'このアプリは無料[むりょう]で==使[つか]えます==。',
     reason:'使[つか]う is Group 1: simply shift `u → e + る` to get **使[つか]える** (polite: 使[つか]えます), never 使[つか]わられる.',
    },
    {
     kind:'boundary',
     badge:'Potential vs passive look alike in Group 2',
     wrong:'弟[おとうと]にケーキを食[た]べられました。(not potential!)',
     right:'私[わたし]はケーキが==食[た]べられます==。(potential)',
     reason:'Group 2 uses **られる** for both potential and passive. An agent marked with **に** + object **を** signals **passive**, while **が + られる** signals **potential**.',
    },
   ],
  },
  writing:{
   heading:'Share two things you can do or facilities available at your favorite spot.',
   prompt:'Write 1–2 sentences using the potential form (e.g., 話[はな]せる, 読[よ]める, 作[つく]れる, 使[つか]える) with が.',
   starter:'私[わたし]は（object）が（可能形[かのうけい]）ます。',
   aids:[
    {ja:'話[はな]せます',meaning:'can speak'},
    {ja:'作[つく]れます',meaning:'can make'},
    {ja:'使[つか]えます',meaning:'can use'},
    {ja:'食[た]べられます',meaning:'can eat'},
    {ja:'入力[にゅうりょく]できます',meaning:'can type'},
   ],
   placeholder:'Write something you can do here…',
   rubric:[
    'Correctly conjugates Group 1 to え-row+る, Group 2 to られる, and する→できる.',
    'Uses が for the object of ability where natural.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'う-row → え + ==る== (使[つか]える)',isJa:true},
    {key:'Group 2',value:'Drop る + ==られる== (見[み]られる)',isJa:true},
    {key:'Group 3',value:'する→==できる== · 来[く]る→==来[こ]られる==',isJa:true},
    {key:'Object',value:'N を → N ==が== + 可能形[かのうけい]',isJa:true},
   ],
   exceptionTitle:'All become Group 2!',
   exceptionBody:'Once in potential form, every verb conjugates as Group 2 (**話[はな]せない**, **話[はな]せた**). Note that **分[わ]かる** has no potential form.',
   reminder:{ja:'この店[みせ]ではカードが==使[つか]えます==。',translation:'You can use cards at this store.'},
   relatedTitle:'Ability pattern family',
   related:[
    {ja:'〜ことができる',meaning:'can do (more formal)'},
    {ja:'〜が見[み]える',meaning:'naturally visible'},
    {ja:'〜が聞[き]こえる',meaning:'naturally audible'},
   ],
  },
  practiceLead:'Conjugate each verb into its potential form by group, watch for が on direct objects, and distinguish potential from passive on Group 2 verbs.',
 },

 G015:{
  id:'G015',
  strandLabel:'Ability, Plans & Intentions · Ability & Opportunity (ことができる)',
  meaning:{
   heading:'Express a skill or available opportunity in a clean, uniform form.',
   lead:'Alongside the potential form, you can attach ==ことができる== directly to the **dictionary form** of any verb! Its big advantage: **zero verb conjugation required**, making it ideal for polite explanations, public signs, and longer verbs.',
   beforeAfter:{
    beforeLabel:'Plain action',
    beforeText:'日本語[にほんご]で説明[せつめい]します。',
    beforeIsJapanese:true,
    beforeSub:'I explain in Japanese.',
    afterLabel:'Stating ability / opportunity (ことができる)',
    afterJa:'私[わたし]は日本語[にほんご]で==説明[せつめい]することができます==。',
    afterSub:'I am able to explain in Japanese.',
   },
   breakdownTitle:'Sentence breakdown · dictionary V + ことができる',
   tokens:[
    {ja:'私[わたし]は',role:'Topic',literal:'I'},
    {ja:'日本語[にほんご]で説明[せつめい]する',role:'Action (dictionary V)',literal:'explain in Japanese'},
    {ja:'==ことができます==',role:'“Can / is possible”',literal:'is possible to do',focus:true},
   ],
   contextSignals:['ここで〜ことができる','〜することができません','予約[よやく]すれば〜ことができる'],
  },
  formation:{
   heading:'Attach ことができる directly to a dictionary-form verb.',
   lead:'One rule covers Group 1, 2, and 3: take the **dictionary form** and add ==ことができます== (can) or ==ことができません== (cannot). Direct objects keep their original particle (**を**).',
   chainTitle:'Uniform formula · dictionary V + ことができる',
   chainKind:'formula',
   steps:[
    {form:'V 辞書形[じしょけい]',label:'泳[およ]ぐ · 予約[よやく]する · 借[か]りる'},
    {form:'＋ こと',label:'Turns the action into a noun'},
    {form:'==ができます / できません==',label:'Can / cannot be done',focus:true},
   ],
   tables:[
    {
     heading:'Two main uses of 〜ことができる',
     headers:['Use','Example sentence','Meaning'],
     rows:[
      {
       cells:['Personal skill','兄[あに]はピアノを==弾[ひ]くことができます==。','My older brother can play the piano.'],
       jaCols:[1],
       badge:{text:'Skill',tone:'mint'},
      },
      {
       cells:['Opportunity / service','オンラインで切符[きっぷ]を==買[か]うことができます==。','You can purchase tickets online.'],
       jaCols:[1],
       badge:{text:'Facility',tone:'sky'},
      },
      {
       cells:['Unavailable / impossible','パスワードがないと==入[はい]ることができません==。','Without a password, you cannot enter.'],
       jaCols:[1],
       badge:{text:'Negative',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Separate **〜ことができません** (**cannot** because a tool/condition is missing) from **〜てはいけません** (**must not** because of a rule)! E.g., “Cannot use the printer because it’s broken” = **使[つか]うことができません**.',
   qa:[
    {speaker:'A',ja:'この図書館[としょかん]では何冊[なんさつ]まで==借[か]りることができますか==。',translation:'How many books can I borrow at this library?'},
    {speaker:'B',ja:'一度[いちど]に十冊[じゅっさつ]まで==借[か]りることができます==。',translation:'You can borrow up to ten books at a time.'},
   ],
  },
  examples:{
   heading:'Crisp and polite for official guides, service notices, and interviews.',
   lead:'Notice that objects stay marked with **を** (not が) because the entire `N を V` clause is nominalized by **こと**.',
   sentence:{
    label:'Sentence · Workplace language skill',
    ja:'私[わたし]は日本語[にほんご]で==説明[せつめい]することができます==。',
    translation:'I can explain in Japanese.',
    note:'説明[せつめい]する stays in plain dictionary form before ことができます.',
   },
   dialogue:{
    label:'Dialogue · Asking at a museum desk',
    turns:[
     {speaker:'A',ja:'すみません、館内[かんない]で写真[しゃしん]を==撮[と]ることができますか==。',translation:'Excuse me, can I take photos inside the building?'},
     {speaker:'B',ja:'一階[いっかい]のロビーでは==撮[と]ることができます==が、展示室[てんじしつ]ではご遠慮[えんりょ]ください。',translation:'You can take photos in the first-floor lobby, but please refrain in the gallery rooms.'},
    ],
    note:'Sounds courteous and clear in public venues.',
   },
   reading:{
    label:'Short reading · New member card guide',
    ja:'この会員[かいいん]カードがあると、いろいろ便利[べんり]なサービスを==使[つか]うことができます==。アプリから事前[じぜん]に席[せき]を==予約[よやく]することができます==し、ポイントで飲[の]み物[もの]を==交換[こうかん]することもできます==。',
    translation:'With this membership card, you can use many handy services. You can reserve a seat in advance from the app, and you can also exchange points for drinks.',
    note:'こともできます (“can also…”) swaps が for も to list an extra perk.',
   },
   comparison:{
    heading:'Comparison · 〜ことができません vs 〜てはいけません',
    columns:[
     {label:'〜ことができません',tone:'mint'},
     {label:'〜てはいけません',tone:'sky'},
    ],
    rows:[
     {aspect:'Core meaning',cells:['**Cannot** (unable / unavailable)','**Must not** (prohibited by rule)']},
     {aspect:'Tone',cells:['Objective explanation of a limit','Firm statement of a ban']},
     {aspect:'Example',ja:true,cells:['故障中[こしょうちゅう]なので==使[つか]うことができません==。','テスト中[ちゅう]は辞書[じしょ]を==使[つか]ってはいけません==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not double potential form + ことができる',
     wrong:'私[わたし]は漢字[かんじ]を読[よ]めることができます。',
     right:'私[わたし]は漢字[かんじ]を==読[よ]むことができます==。',
     reason:'読[よ]める already means “can read.” Always use the **dictionary form** (読[よ]む) before ことができる—never double up!',
    },
    {
     kind:'boundary',
     badge:'Never use ます-form before こと',
     wrong:'ここでチケットを買[か]いますことができます。',
     right:'ここでチケットを==買[か]うことができます==。',
     reason:'The verb before こと must be plain **dictionary form** (買[か]う), not polite ます.',
    },
   ],
  },
  writing:{
   heading:'Describe two things people can do in your city, school, or favorite app.',
   prompt:'Write 1–2 sentences using dictionary V + ことができます (and/or ことができません).',
   starter:'（place / condition）では、（object）を（dictionary V）==ことができます==。',
   aids:[
    {ja:'予約[よやく]する',meaning:'reserve'},
    {ja:'利用[りよう]する',meaning:'use (a facility)'},
    {ja:'借[か]りる',meaning:'borrow'},
    {ja:'こともできます',meaning:'can also'},
   ],
   placeholder:'Write your ability or facility sentence here…',
   rubric:[
    'Uses plain dictionary form (not ます or potential form) before ことができる.',
    'Distinguishes inability/unavailability (ことができません) from prohibition (てはいけません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'Dictionary V + ==ことができます==',isJa:true},
    {key:'Negative',value:'Dictionary V + ==ことができません==',isJa:true},
    {key:'Also can',value:'Dictionary V + ==こともできます==',isJa:true},
    {key:'Register',value:'Polite / Formal & Written'},
   ],
   exceptionTitle:'Never double “can”',
   exceptionBody:'Avoid `potential V + ことができる` (× 話[はな]せることができる). Always use **dictionary V + ことができる**!',
   reminder:{ja:'ここから富士山[ふじさん]を==見[み]ることができます==。',translation:'You can see Mount Fuji from here.'},
   relatedTitle:'Ability pattern family',
   related:[
    {ja:'可能形[かのうけい]',meaning:'shorter spoken form'},
    {ja:'〜てはいけない',meaning:'prohibition (must not)'},
    {ja:'〜が見[み]える',meaning:'naturally visible'},
   ],
  },
  practiceLead:'Use plain dictionary form (never potential or ます) before ことができる, and distinguish inability (ことができません) from prohibition (てはいけません).',
 },

 G016:{
  id:'G016',
  strandLabel:'Feelings & Perception · Naturally Visible (見える)',
  meaning:{
   heading:'State that an object or view naturally comes into sight.',
   lead:'Open your curtains and the ocean is right there in view—no ticket or effort needed! For this kind of **spontaneous, natural visibility**, Japanese uses ==N が見[み]える== (**見[み]えます**), not 見[み]られる.',
   visual:{
    mode:'perspective',
    actorRole:'Object / View (が)',
    actorJa:'海[うみ]の船[ふね]が',
    actorSub:'What is visible',
    actionJa:'ベランダからよく==見[み]えます==',
    actionLabel:'Naturally enters your field of vision',
    targetRole:'Viewer (implied)',
    targetJa:'（私[わたし]の目[め]に）',
    targetSub:'Without deliberate effort',
   },
   breakdownTitle:'Sentence breakdown · vantage point から + object が + 見える',
   tokens:[
    {ja:'ベランダから',role:'Vantage point (from…)',literal:'from the balcony'},
    {ja:'海[うみ]の船[ふね]が',role:'Visible object (must use が)',literal:'ships on the sea'},
    {ja:'よく==見[み]えます==',role:'Clearly visible (natural)',literal:'are clearly visible',focus:true},
   ],
   contextSignals:['窓[まど]から / ベランダから','よく見[み]える','はっきり見[み]える','見[み]えなくなる'],
  },
  formation:{
   heading:'Mark what is visible with が, then close with 見[み]える.',
   lead:'**見[み]える** is an **intransitive Group 2 verb**, so it **NEVER takes を**! Mark your vantage point (from the window, from the back seat) with **から**. Its negative is **見[み]えません** (“cannot be seen / blocked from view”).',
   chainTitle:'Sentence structure for 〜が見える',
   chainKind:'formula',
   steps:[
    {form:'場所[ばしょ] ＋ から',label:'窓[まど]から · 後[うし]ろの席[せき]から'},
    {form:'N ＋ ==が==',label:'富士山[ふじさん]が · 黒板[こくばん]の字[じ]が'},
    {form:'==見[み]えます / 見[み]えません==',label:'Visible / not visible',focus:true},
   ],
   tables:[
    {
     heading:'Common uses of 〜が見[み]える',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {
       cells:['Clear view','晴[は]れた日[ひ]はここから富士山[ふじさん]が==見[み]えます==。','On clear days Mount Fuji is visible from here.'],
       jaCols:[1],
       badge:{text:'Scenery',tone:'mint'},
      },
      {
       cells:['Blocked view','霧[きり]が濃[こ]くて、前[まえ]がよく==見[み]えません==。','The fog is thick, so I can’t see ahead clearly.'],
       jaCols:[1],
       badge:{text:'Negative',tone:'sand'},
      },
      {
       cells:['With glasses','眼鏡[めがね]をかけると、小[ちい]さい字[じ]も==見[み]えます==。','With glasses on, even small print is visible.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Separate **見[み]える** from **見[み]られる**! If something **naturally enters your sight** (a mountain from a window, the board from your desk), use **見[み]える**. If you have an **opportunity to intentionally watch** (a movie in a theater, a ticketed exhibit), use **見[み]られる**.',
   qa:[
    {speaker:'A',ja:'後[うし]ろの席[せき]からスライドの文字[もじ]が==見[み]えますか==。',translation:'Can you see the text on the slides from the back row?'},
    {speaker:'B',ja:'はい、大[おお]きいのでよく==見[み]えます==。',translation:'Yes, it’s big so I can see it clearly.'},
   ],
  },
  examples:{
   heading:'Indispensable for scenery, visibility conditions, and checking legibility.',
   lead:'Notice that **から** marks where you are looking from, and **が** always marks what comes into view.',
   sentence:{
    label:'Sentence · View from a balcony',
    ja:'新[あたら]しいアパートのベランダから、海[うみ]の船[ふね]がよく==見[み]えます==。',
    translation:'From the balcony of the new apartment, ships on the sea are clearly visible.',
    note:'海[うみ]の船[ふね]が uses が, never を.',
   },
   dialogue:{
    label:'Dialogue · In a classroom',
    turns:[
     {speaker:'A',ja:'その席[せき]からホワイトボードが==見[み]えますか==。',translation:'Can you see the whiteboard from that seat?'},
     {speaker:'B',ja:'少[すこ]し光[ひかり]が反射[はんしゃ]して、右[みぎ]の方[ほう]が==見[み]えません==。',translation:'There’s a bit of glare, so I can’t see the right side.'},
    ],
    note:'見[み]えません reports a naturally obstructed view.',
   },
   reading:{
    label:'Short reading · Staying at a mountain hotel',
    ja:'ホテルの部屋[へや]に着[つ]いてカーテンを開[あ]けると、窓[まど]からきれいな雪山[ゆきやま]が==見[み]えました==。夜[よる]になると、空[そら]にたくさんの星[ほし]も==見[み]えました==。朝[あさ]は霧[きり]が出[で]て山[やま]が==見[み]えなくなりました==が、とてもいい旅[たび]でした。',
    translation:'When I reached my hotel room and opened the curtains, a gorgeous snow-capped mountain came into view from the window. At night, lots of stars were visible in the sky too. In the morning fog rolled in and the mountain disappeared from view, yet it was a wonderful trip.',
    note:'見[み]えました (visible) and 見[み]えなくなりました (disappeared from view) trace natural visibility changes.',
   },
   comparison:{
    heading:'Comparison · 見[み]える (naturally visible) vs 見[み]られる (able to watch)',
    columns:[
     {label:'N が見[み]える',tone:'mint'},
     {label:'N が / を 見[み]られる',tone:'sky'},
    ],
    rows:[
     {aspect:'Nature of seeing',cells:['**Spontaneous / automatic** in your line of sight','**Intentional watching / opportunity** (film, exhibit)']},
     {aspect:'Typical contexts',cells:['Mountain from a window, board, stars','Watching a movie at a theater, seeing pandas at a zoo']},
     {aspect:'Example',ja:true,cells:['窓[まど]から海[うみ]が==見[み]えます==。','この映画館[えいがかん]で最新[さいしん]アニメが==見[み]られます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use を with 見える',
     wrong:'この席[せき]から黒板[こくばん]をよく見[み]えます。',
     right:'この席[せき]から黒板[こくばん]がよく==見[み]えます==。',
     reason:'見[み]える is intransitive, so the visible object **must take が**, never を.',
    },
    {
     kind:'boundary',
     badge:'Intentional viewing opportunity (見られる) vs natural sight',
     wrong:'チケットを買[か]えば、その特別[とくべつ]な展示[てんじ]が見[み]えます。',
     right:'チケットを買[か]えば、その特別[とくべつ]な展示[てんじ]が==見[み]られます==。',
     reason:'Because buying a ticket grants an opportunity to intentionally view the exhibit, use potential **見[み]られます**.',
    },
   ],
  },
  writing:{
   heading:'Describe what you can see from your room window or study desk.',
   prompt:'Write 1–2 sentences using 場所[ばしょ]から + N が見[み]えます (or 見[み]えません).',
   starter:'（place）から、（object / view）が==見[み]えます==。',
   aids:[
    {ja:'窓[まど]から',meaning:'from the window'},
    {ja:'よく',meaning:'clearly'},
    {ja:'山[やま] / 海[うみ]',meaning:'mountain / sea'},
    {ja:'星[ほし]',meaning:'stars'},
    {ja:'見[み]えません',meaning:'cannot be seen'},
   ],
   placeholder:'Describe what is visible from your window…',
   rubric:[
    'Marks the visible object with が (never を).',
    'Describes natural visibility rather than an intentional viewing opportunity (見[み]られる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'（場所[ばしょ]から）N ==が見[み]えます==',isJa:true},
    {key:'Negative',value:'N ==が見[み]えません==',isJa:true},
    {key:'Nuance',value:'Naturally enters your sight'},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'見える vs 見られる',
   exceptionBody:'**見[み]える** = naturally visible (scenery, text); **見[み]られる** = opportunity to intentionally watch (movies, shows).',
   reminder:{ja:'部屋[へや]の窓[まど]からきれいな公園[こうえん]が==見[み]えます==。',translation:'A lovely park is visible from my room window.'},
   relatedTitle:'Sensory perception family',
   related:[
    {ja:'〜が聞[き]こえる',meaning:'naturally audible'},
    {ja:'〜が見[み]られる',meaning:'able to watch'},
    {ja:'〜がする',meaning:'smell / taste / feel'},
   ],
  },
  practiceLead:'Use が (never を) with 見[み]える, and distinguish natural visibility (見[み]える) from an intentional viewing opportunity (見[み]られる).',
 },

 G017:{
  id:'G017',
  strandLabel:'Feelings & Perception · Naturally Audible (聞こえる)',
  meaning:{
   heading:'State that a sound or voice naturally reaches your ears.',
   lead:'The auditory twin of 見[み]える is ==N が聞[き]こえる== (**聞[き]こえます**)! When you open a window and birdsong, children’s laughter, or a siren floats straight to your ears, use **聞[き]こえる**—not 聞[き]ける.',
   visual:{
    mode:'perspective',
    actorRole:'Sound source (が)',
    actorJa:'子[こ]どもたちの笑[わら]い声[ごえ]が',
    actorSub:'Sound occurring',
    actionJa:'庭[にわ]から==聞[き]こえます==',
    actionLabel:'Naturally reaches your ears',
    targetRole:'Listener (implied)',
    targetJa:'（私[わたし]の耳[みみ]に）',
    targetSub:'Without deliberately tuning in',
   },
   breakdownTitle:'Sentence breakdown · origin から + sound が + 聞こえる',
   tokens:[
    {ja:'庭[にわ]から',role:'Direction of sound',literal:'from the yard'},
    {ja:'子[こ]どもたちの笑[わら]い声[ごえ]が',role:'Audible sound (must use が)',literal:'children’s laughter'},
    {ja:'==聞[き]こえます==',role:'Naturally audible',literal:'can be heard',focus:true},
   ],
   contextSignals:['外[そと]から / 隣[となり]の部屋[へや]から','声[こえ]が聞[き]こえる','よく聞[き]こえません','電話[でんわ]の声[こえ]'],
  },
  formation:{
   heading:'Mark the sound with が, then close with 聞[き]こえる.',
   lead:'Just like 見[み]える, **聞[き]こえる** is an **intransitive Group 2 verb** that **must take が** (never を!). It is also the standard expression on phone calls and video meetings: **声[こえ]がよく**==聞[き]こえますか== (“Can you hear me clearly?”).',
   chainTitle:'Sentence structure for 〜が聞こえる',
   chainKind:'formula',
   steps:[
    {form:'場所[ばしょ] ＋ から',label:'隣[となり]の部屋[へや]から · 外[そと]から'},
    {form:'音[おと]・声[こえ] ＋ ==が==',label:'音楽[おんがく]が · 先生[せんせい]の声[こえ]が'},
    {form:'==聞[き]こえます / 聞[き]こえません==',label:'Audible / inaudible',focus:true},
   ],
   tables:[
    {
     heading:'Everyday situations for 〜が聞[き]こえる',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {
       cells:['Ambient sound','朝[あさ]、窓[まど]の外[そと]から鳥[とり]の声[こえ]が==聞[き]こえます==。','In the morning, birdsong can be heard outside the window.'],
       jaCols:[1],
       badge:{text:'Natural',tone:'mint'},
      },
      {
       cells:['Audio / call check','すみません、今[いま]私[わたし]の声[こえ]が==聞[き]こえますか==。','Excuse me, can you hear my voice right now?'],
       jaCols:[1],
       badge:{text:'Online call',tone:'sky'},
      },
      {
       cells:['Too noisy / faint','周[まわ]りがうるさくて、よく==聞[き]こえません==。','It’s noisy around here, so I can’t hear well.'],
       jaCols:[1],
       badge:{text:'Negative',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Separate **聞[き]こえる** from **聞[き]ける**! When sound **reaches your ears automatically** (rain, phone audio, neighbors), use **聞[き]こえる**. When you have the **ability or access to intentionally listen** (stream a song, attend a talk), use **聞[き]ける**.',
   qa:[
    {speaker:'A',ja:'もしもし、今[いま]駅[えき]にいるんですが、声[こえ]が==聞[き]こえますか==。',translation:'Hello, I’m at the station—can you hear me?'},
    {speaker:'B',ja:'すみません、電車[でんしゃ]の音[おと]で大[おお]きくて、あまり==聞[き]こえません==。',translation:'Sorry, the train noise is loud so I can barely hear you.'},
   ],
  },
  examples:{
   heading:'Used everywhere from describing ambient atmosphere to checking your mic on a call.',
   lead:'Remember the pair: **見[み]える** for sight, **聞[き]こえる** for hearing—both always take **が**.',
   sentence:{
    label:'Sentence · Sounds from the yard',
    ja:'窓[まど]を開[あ]けると、庭[にわ]から子[こ]どもたちの笑[わら]い声[ごえ]が==聞[き]こえます==。',
    translation:'When I open the window, I can hear children’s laughter from the yard.',
    note:'笑[わら]い声[ごえ]が takes が; the sound reaches your ears naturally as soon as the window opens.',
   },
   dialogue:{
    label:'Dialogue · On a video meeting',
    turns:[
     {speaker:'A',ja:'マイクをオンにしました。今[いま]、声[こえ]は==聞[き]こえますか==。',translation:'I turned on my mic. Can you hear my voice now?'},
     {speaker:'B',ja:'はい、はっきり==聞[き]こえます==！大丈夫[だいじょうぶ]です。',translation:'Yes, loud and clear! All good.'},
    ],
    note:'One of the most frequent real-life phrases in remote work and online classes.',
   },
   reading:{
    label:'Short reading · A quiet night in the countryside',
    ja:'祖母[そぼ]の家[いえ]は山[やま]の近[ちか]くにあって、とても静[しず]かです。夜[よる]になると、外[そと]から虫[むし]の声[こえ]や川[かわ]の水[みず]の音[おと]が==聞[き]こえます==。都会[とかい]の車[くるま]の音[おと]は全然[ぜんぜん]==聞[き]こえません==。',
    translation:'My grandmother’s house is near the mountains and very peaceful. At night, you can hear insects and the sound of river water outside. You can’t hear city traffic at all.',
    note:'Uses 聞[き]こえます and 聞[き]こえません to paint the acoustic backdrop.',
   },
   comparison:{
    heading:'Comparison · 聞[き]こえる (naturally audible) vs 聞[き]ける (able to listen)',
    columns:[
     {label:'N が聞[き]こえる',tone:'mint'},
     {label:'N が / を 聞[き]ける',tone:'sky'},
    ],
    rows:[
     {aspect:'Nature of hearing',cells:['**Spontaneous / automatic** reaching your ears','**Intentional listening / access**']},
     {aspect:'Typical contexts',cells:['Birdsong, sirens, voice on a call','Streaming music, listening to a lecture']},
     {aspect:'Example',ja:true,cells:['隣[となり]の部屋[へや]から音楽[おんがく]が==聞[き]こえます==。','このアプリで最新[さいしん]の曲[きょく]が==聞[き]けます==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use を with 聞こえる',
     wrong:'外[そと]から変[へん]な音[おと]を聞[き]こえます。',
     right:'外[そと]から変[へん]な音[おと]が==聞[き]こえます==。',
     reason:'聞[き]こえる is intransitive, so the sound **must be marked with が**, never を.',
    },
    {
     kind:'boundary',
     badge:'Access to listen (聞ける) vs natural audibility',
     wrong:'このサイトに登録[とうろく]すれば、いつでも授業[じゅぎょう]の録音[ろくおん]が聞[き]こえます。',
     right:'このサイトに登録[とうろく]すれば、いつでも授業[じゅぎょう]の録音[ろくおん]が==聞[き]けます==。',
     reason:'Class recordings are played intentionally through a website feature—use potential **聞[き]けます**.',
    },
   ],
  },
  writing:{
   heading:'Describe a sound you often hear from where you live.',
   prompt:'Write 1–2 sentences using 場所[ばしょ]から + 音[おと]/声[こえ]が聞[き]こえます (or 聞[き]こえません).',
   starter:'（place）から、（sound / voice）が==聞[き]こえます==。',
   aids:[
    {ja:'外[そと]から',meaning:'from outside'},
    {ja:'鳥[とり]の声[こえ]',meaning:'birdsong'},
    {ja:'電車[でんしゃ]の音[おと]',meaning:'train noise'},
    {ja:'音楽[おんがく]',meaning:'music'},
    {ja:'よく聞[き]こえません',meaning:'cannot hear clearly'},
   ],
   placeholder:'Describe a sound you hear around you…',
   rubric:[
    'Marks the sound or voice with が (never を).',
    'Describes sound reaching your ears naturally rather than access to listen (聞[き]ける).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'（場所[ばしょ]から）N ==が聞[き]こえます==',isJa:true},
    {key:'Negative',value:'N ==が聞[き]こえません==',isJa:true},
    {key:'Nuance',value:'Naturally reaches your ears'},
    {key:'Register',value:'Spoken & Written'},
   ],
   exceptionTitle:'聞こえる vs 聞ける',
   exceptionBody:'**聞[き]こえる** = sound naturally reaches your ears (calls, nature, neighbors); **聞[き]ける** = opportunity or tool to listen intentionally.',
   reminder:{ja:'隣[となり]の部屋[へや]からピアノの音[おと]が==聞[き]こえます==。',translation:'I can hear piano music from the next room.'},
   relatedTitle:'Sensory perception family',
   related:[
    {ja:'〜が見[み]える',meaning:'naturally visible'},
    {ja:'〜が聞[き]ける',meaning:'able to listen'},
    {ja:'〜がする',meaning:'smell / taste / feel'},
   ],
  },
  practiceLead:'Use が (never を) with 聞[き]こえる, and distinguish natural audibility (聞[き]こえる) from intentional listening access (聞[き]ける).',
 },

 G018:{
  id:'G018',
  strandLabel:'Ability, Plans & Intentions · How to Do Something (〜方)',
  meaning:{
   heading:'Name the method, manner, or steps for doing an action.',
   lead:'Want to ask **“How do you read this kanji?”** or **“Please show me how to use this tablet”**? Take the **ます-stem** and attach ==方[かた]==! Once combined, **V-stem + 方[かた]** becomes a **noun** meaning “the way to do V.”',
   beforeAfter:{
    beforeLabel:'Ordinary verb',
    beforeText:'このタブレットを使[つか]います。',
    beforeIsJapanese:true,
    beforeSub:'I use this tablet.',
    afterLabel:'Naming the method (V-stem + 方)',
    afterJa:'このタブレットの==使[つか]い方[かた]==を教[おし]えてください。',
    afterSub:'Please teach me how to use this tablet.',
   },
   breakdownTitle:'Sentence breakdown · object の + V-stem + 方',
   tokens:[
    {ja:'このタブレットの',role:'Object (を → の!)',literal:'of this tablet'},
    {ja:'使[つか]い==方[かた]==を',role:'Noun “how to use”',literal:'the way of using',focus:true},
    {ja:'教[おし]えてください',role:'Request',literal:'please teach me'},
   ],
   contextSignals:['〜方[かた]を教[おし]えてください','〜方[かた]が分[わ]かりません','読[よ]み方[かた] / 書[か]き方[かた] / 使[つか]い方[かた]'],
  },
  formation:{
   heading:'Drop ます from the verb, then attach 方[かた].',
   lead:'Here is a classic JLPT N4 grammar check: because **使[つか]い方[かた]** is now a **noun**, the noun before it connects with ==の== instead of **を** (**漢字[かんじ]を**読[よ]む → **漢字[かんじ]の**読[よ]み方[かた])!',
   chainTitle:'Turning a verb phrase into a “how to …” noun',
   chainKind:'transform',
   steps:[
    {form:'N を V ます',label:'漢字[かんじ]を読[よ]みます'},
    {form:'を → ==の== · drop ます',label:'漢字[かんじ]の読[よ]み'},
    {form:'==＋ 方[かた]==',label:'漢字[かんじ]の読[よ]み方[かた] (how to read kanji)',focus:true},
   ],
   tables:[
    {
     heading:'Most common everyday 〜方[かた] nouns',
     headers:['Source verb','〜方[かた] noun','Example phrase with の','Meaning'],
     rows:[
      {
       cells:['読[よ]みます','==読[よ]み方[かた]==','この漢字[かんじ]の==読[よ]み方[かた]==','how to read this kanji'],
       jaCols:[0,1,2],
       badge:{text:'Essential',tone:'mint'},
      },
      {
       cells:['使[つか]います','==使[つか]い方[かた]==','洗濯機[せんたくき]の==使[つか]い方[かた]==','how to use the washer'],
       jaCols:[0,1,2],
      },
      {
       cells:['作[つく]ります','==作[つく]り方[かた]==','カレーの==作[つく]り方[かた]==','how to make curry'],
       jaCols:[0,1,2],
      },
      {
       cells:['行[い]きます','==行[い]き方[かた]==','駅[えき]への==行[い]き方[かた]==','how to get to the station'],
       jaCols:[0,1,2],
       badge:{text:'へ → への',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Noun + する verbs (like 勉強[べんきょう]する, 料理[りょうり]する) normally become **N の仕方[しかた]** (`勉強[べんきょう]の仕方[しかた]` = how to study), rather than 勉強[べんきょう]し方[かた].',
   qa:[
    {speaker:'A',ja:'すみません、この漢字[かんじ]の==読[よ]み方[かた]==が分[わ]かりません。',translation:'Excuse me, I don’t know how to read this kanji.'},
    {speaker:'B',ja:'これは「よてい」と読[よ]みますよ。',translation:'This is read “yotei.”'},
   ],
  },
  examples:{
   heading:'Your everyday lifeline for learning Japanese, cooking, directions, and new devices.',
   lead:'Because it functions as a noun, **〜方[かた]** pairs freely with any particle (`が`, `を`, `は`, `に`).',
   sentence:{
    label:'Sentence · Asking how to use a device',
    ja:'このタブレットの==使[つか]い方[かた]==を教[おし]えてください。',
    translation:'Please teach me how to use this tablet.',
    note:'Notice の in タブレットの使[つか]い方[かた], not を.',
   },
   dialogue:{
    label:'Dialogue · Cooking with a friend',
    turns:[
     {speaker:'A',ja:'このスープ、すごくおいしい！==作[つく]り方[かた]==を教[おし]えてくれる？',translation:'This soup is delicious! Will you show me how to make it?'},
     {speaker:'B',ja:'いいよ、すごく簡単[かんたん]だよ。今度[こんど]一緒[いっしょ]に作[つく]ろう！',translation:'Sure, it’s super easy. Let’s make it together next time!'},
    ],
    note:'作[つく]ります → 作[つく]り方[かた] (“recipe / how to make”).',
   },
   reading:{
    label:'Short reading · First day at a part-time job',
    ja:'今日[きょう]はカフェのアルバイトの初日[しょにち]でした。先輩[せんぱい]がレジの==使[つか]い方[かた]==や、コーヒーの==いれ方[かた]==をていねいに教[おし]えてくれました。まだ少[すこ]し緊張[きんちょう]していますが、早[はや]く仕事[しごと]の==進[すす]め方[かた]==を覚[おぼ]えたいです。',
    translation:'Today was my first day working part-time at a café. My senior patiently showed me how to use the register and how to brew coffee. I’m still a little nervous, but I want to learn how to handle the workflow quickly.',
    note:'Three natural pairings: レジの使[つか]い方[かた], コーヒーのいれ方[かた], and 仕事[しごと]の進[すす]め方[かた].',
   },
   comparison:{
    heading:'Comparison · 〜方[かた] (how to) vs 〜やすい (easy) vs 〜にくい (hard)',
    columns:[
     {label:'V-stem + 方[かた]',tone:'mint'},
     {label:'V-stem + やすい',tone:'sky'},
     {label:'V-stem + にくい',tone:'sand'},
    ],
    rows:[
     {aspect:'Word class',cells:['**Noun** (“way of doing”)','**い-adjective** (“easy to do”)','**い-adjective** (“hard to do”)']},
     {aspect:'Role',cells:['Ask / explain a method','Praise ease of use','Point out difficulty / friction']},
     {aspect:'Example',ja:true,cells:['この本[ほん]の==読[よ]み方[かた]==','この本[ほん]は==読[よ]みやすい==。','この本[ほん]は==読[よ]みにくい==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Change を to の before 〜方',
     wrong:'この機械[きかい]を使[つか]い方[かた]が分[わ]かりません。',
     right:'この機械[きかい]の==使[つか]い方[かた]==が分[わ]かりません。',
     reason:'Because 使[つか]い方[かた] is a **noun**, connect the preceding noun with **の** (`機械[きかい]の使[つか]い方[かた]`), not を.',
    },
    {
     kind:'boundary',
     badge:'する-verbs take の仕方',
     wrong:'効率[こうりつ]のいい勉強[べんきょう]し方[かた]を知[し]りたいです。',
     right:'効率[こうりつ]のいい==勉強[べんきょう]の仕方[しかた]==を知[し]りたいです。',
     reason:'For noun + する verbs (勉強[べんきょう]する, 予約[よやく]する), use the natural form **N の仕方[しかた]**.',
    },
   ],
  },
  writing:{
   heading:'Ask how to do one thing you want to learn.',
   prompt:'Write 1–2 sentences using N の V-stem + 方[かた] (such as 読[よ]み方[かた], 作[つく]り方[かた], 使[つか]い方[かた], or 勉強[べんきょう]の仕方[しかた]).',
   starter:'（item）の（V-stem）==方[かた]==を教[おし]えてください。',
   aids:[
    {ja:'読[よ]み方[かた]',meaning:'how to read'},
    {ja:'書[か]き方[かた]',meaning:'how to write'},
    {ja:'使[つか]い方[かた]',meaning:'how to use'},
    {ja:'作[つく]り方[かた]',meaning:'how to make'},
    {ja:'分[わ]かりません',meaning:'don’t know'},
   ],
   placeholder:'Write your “how to …” sentence here…',
   rubric:[
    'Uses the ます-stem before 方[かた].',
    'Changes the object particle を to の before the 〜方[かた] noun.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ます-stem) + ==方[かた]==',isJa:true},
    {key:'With object',value:'N ==の== V-stem + 方[かた]',isJa:true},
    {key:'する-verbs',value:'N ==の仕方[しかた]== (勉強[べんきょう]の仕方[しかた])',isJa:true},
    {key:'Word class',value:'Becomes a Noun'},
   ],
   exceptionTitle:'Particle を → の!',
   exceptionBody:'Never write `N を 使[つか]い方[かた]`—since **〜方[かた]** is a noun, link it with **N の 使[つか]い方[かた]**.',
   reminder:{ja:'この漢字[かんじ]の==読[よ]み方[かた]==を教[おし]えてください。',translation:'Please tell me how to read this kanji.'},
   relatedTitle:'Other V-stem suffixes',
   related:[
    {ja:'V-stem + やすい',meaning:'easy to do'},
    {ja:'V-stem + にくい',meaning:'hard to do'},
    {ja:'V-stem + 始[はじ]める',meaning:'start doing'},
   ],
  },
  practiceLead:'Take the ます-stem before 方[かた], swap を to の on preceding objects, and use N の仕方[しかた] for する-verbs.',
 },

 G019:{
  id:'G019',
  strandLabel:'Ability, Plans & Intentions · Easy to Do (やすい)',
  meaning:{
   heading:'Evaluate an action as easy to do or a tendency to happen easily.',
   lead:'Want to praise a pen that is **easy to write with** (`書[か]きやすい`), an explanation that is **easy to understand** (`分[わ]かりやすい`), or shoes that are **comfortable to walk in** (`歩[ある]きやすい`)? Attach ==やすい== to the **ます-stem**! The result behaves just like an **い-adjective**.',
   beforeAfter:{
    beforeLabel:'Ordinary action',
    beforeText:'このタブレットを使[つか]います。',
    beforeIsJapanese:true,
    beforeSub:'I use this tablet.',
    afterLabel:'Praising ease of use (V-stem + やすい)',
    afterJa:'このタブレットは==使[つか]いやすいです==。',
    afterSub:'This tablet is easy to use.',
   },
   breakdownTitle:'Sentence breakdown · V-stem + やすい (becomes い-adjective)',
   tokens:[
    {ja:'このタブレットは',role:'Item evaluated',literal:'this tablet'},
    {ja:'使[つか]い',role:'ます-stem',literal:'use'},
    {ja:'==やすいです==',role:'“Easy to …” (い-adj)',literal:'is easy to use',focus:true},
   ],
   contextSignals:['とても〜やすい','分[わ]かりやすい','使[つか]いやすい','壊[こわ]れやすい (breaks easily)'],
  },
  formation:{
   heading:'Drop ます from the verb, then attach やすい.',
   lead:'Because **V-stem + やすい** turns into an **い-adjective**, its negative is ==やすくないです==, its past is ==やすかったです==, it modifies nouns directly (**使[つか]いやすいアプリ** = an easy-to-use app), and it turns into an adverb with ==やすく== (**見[み]やすくする** = make easy to see).',
   chainTitle:'Building & conjugating 〜やすい',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'使[つか]います · 分[わ]かります · 読[よ]みます'},
    {form:'Drop ます',label:'使[つか]い · 分[わ]かり · 読[よ]み'},
    {form:'==＋ やすい==',label:'使[つか]いやすい · 分[わ]かりやすい',focus:true},
   ],
   tables:[
    {
     heading:'Two meanings & key conjugations of 〜やすい',
     headers:['Form / Nuance','Example sentence','Meaning'],
     rows:[
      {
       cells:['Easy to do','このペンはとても==書[か]きやすいです==。','This pen is very easy to write with.'],
       jaCols:[1],
       badge:{text:'User-friendly',tone:'mint'},
      },
      {
       cells:['Tends to happen','このガラスは薄[うす]いので==割[わ]れやすいです==。','This glass is thin, so it breaks easily.'],
       jaCols:[1],
       badge:{text:'Tendency',tone:'sand'},
      },
      {
       cells:['Negative (やすくない)','この靴[くつ]はあまり==歩[ある]きやすくないです==。','These shoes aren’t very easy to walk in.'],
       jaCols:[1],
      },
      {
       cells:['Before a noun','==分[わ]かりやすい==説明[せつめい]をありがとうございます。','Thank you for the easy-to-understand explanation.'],
       jaCols:[1],
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** Watch for the second meaning of **〜やすい** on spontaneous verbs: **風邪[かぜ]をひきやすい** (“prone to catching colds”), **忘[わす]れやすい** (“easy to forget”), **割[わ]れやすい** (“fragile / breaks easily”)—expressing a **tendency**!',
   qa:[
    {speaker:'A',ja:'新[あたら]しい辞書[じしょ]はどうですか。',translation:'How is your new dictionary?'},
    {speaker:'B',ja:'例文[れいぶん]が多[おお]くて、とても==分[わ]かりやすいです==よ。',translation:'It has lots of example sentences, so it’s super easy to understand.'},
   ],
  },
  examples:{
   heading:'Used constantly in product reviews, praising clear teaching, and noting tendencies.',
   lead:'Notice how smoothly **〜やすい** works both at the end of a sentence and right before a noun.',
   sentence:{
    label:'Sentence · Reviewing a study device',
    ja:'このタブレットは画面[がめん]が大[おお]きくて==使[つか]いやすいです==。',
    translation:'This tablet has a large screen and is easy to use.',
    note:'使[つか]います → 使[つか]い + やすいです.',
   },
   dialogue:{
    label:'Dialogue · Trying on shoes at a store',
    turns:[
     {speaker:'A',ja:'こちらのスニーカー、軽[かる]くて==歩[ある]きやすいです==よ。',translation:'These sneakers are light and easy to walk in.'},
     {speaker:'B',ja:'本当[ほんとう]ですね！デザインも好[す]きなので、これにします。',translation:'You’re right! I like the design too, so I’ll take these.'},
    ],
    note:'歩[ある]きやすい (“easy/comfortable to walk in”) is an everyday shopping phrase.',
   },
   reading:{
    label:'Short reading · Recommending a grammar book',
    ja:'友達[ともだち]にすすめられた文法[ぶんぽう]の本[ほん]を買[か]いました。図[ず]がたくさんあって、難[むずか]しい文法[ぶんぽう]もとても==分[わ]かりやすいです==。字[じ]も大[おお]きくて==読[よ]みやすい==ので、電車[でんしゃ]の中[なか]でも毎日[まいにち]開[ひら]いています。',
    translation:'I bought a grammar book recommended by a friend. It has plenty of diagrams, so even tough grammar points are easy to understand. The print is large and easy to read too, so I open it every day on the train.',
    note:'分[わ]かりやすい (easy to understand) and 読[よ]みやすい (easy to read) both evaluate the book’s usability.',
   },
   comparison:{
    heading:'Comparison · V-stem + やすい vs V-stem + にくい',
    columns:[
     {label:'V-stem + やすい',tone:'mint'},
     {label:'V-stem + にくい',tone:'sky'},
    ],
    rows:[
     {aspect:'Action evaluation',cells:['**Easy / comfortable** to do','**Hard / awkward** to do (not impossible)']},
     {aspect:'Tendency nuance',cells:['**Happens easily** (割[わ]れやすい = fragile)','**Resists happening** (割[わ]れにくい = durable)']},
     {aspect:'Example',ja:true,cells:['この道[みち]は広[ひろ]くて==歩[ある]きやすい==。','この道[みち]は暗[くら]くて==歩[ある]きにくい==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'い-adjective negative: い → くない',
     wrong:'このアプリはあまり使[つか]いやすいくないです。',
     right:'このアプリはあまり==使[つか]いやすくないです==。',
     reason:'やすい is an **い-adjective**, so change い to くない (**やすくない**) rather than keeping い.',
    },
    {
     kind:'boundary',
     badge:'Do not attach やすい to dictionary form',
     wrong:'先生[せんせい]の説明[せつめい]はとても分[わ]かるやすいです。',
     right:'先生[せんせい]の説明[せつめい]はとても==分[わ]かりやすいです==。',
     reason:'Always use the **ます-stem** (分[わ]かり) before やすい, never the dictionary form 分[わ]かる.',
    },
   ],
  },
  writing:{
   heading:'Write a quick review of a favorite item or place.',
   prompt:'Write 1–2 sentences using V-stem + やすい about an app, book, pen, or neighborhood you like.',
   starter:'この（item）は（reason）て、（V-stem）==やすいです==。',
   aids:[
    {ja:'使[つか]いやすい',meaning:'easy to use'},
    {ja:'分[わ]かりやすい',meaning:'easy to understand'},
    {ja:'読[よ]みやすい',meaning:'easy to read'},
    {ja:'住[す]みやすい',meaning:'comfortable to live in'},
    {ja:'歩[ある]きやすい',meaning:'easy to walk in'},
   ],
   placeholder:'Write your short review here…',
   rubric:[
    'Uses the ます-stem before やすい.',
    'Conjugates negative or past like an い-adjective (やすくない / やすかった).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'V (ます-stem) + ==やすいです==',isJa:true},
    {key:'Negative',value:'V-stem + ==やすくないです==',isJa:true},
    {key:'Past',value:'V-stem + ==やすかったです==',isJa:true},
    {key:'Word class',value:'Becomes an い-adjective'},
   ],
   exceptionTitle:'Two meanings of 〜やすい',
   exceptionBody:'Besides “easy to do” (**使[つか]いやすい**), on event verbs it means “prone/tends to happen” (**忘[わす]れやすい**, **割[わ]れやすい**).',
   reminder:{ja:'この教科書[きょうかしょ]はとても==分[わ]かりやすいです==。',translation:'This textbook is very easy to understand.'},
   relatedTitle:'V-stem evaluation pair',
   related:[
    {ja:'V-stem + にくい',meaning:'hard to do'},
    {ja:'V-stem + 方[かた]',meaning:'how to do'},
    {ja:'簡単[かんたん]だ',meaning:'simple / easy'},
   ],
  },
  practiceLead:'Take the ます-stem before やすい, and remember that the resulting word conjugates just like an い-adjective.',
 },

 G020:{
  id:'G020',
  strandLabel:'Ability, Plans & Intentions · Difficult to Do (にくい)',
  meaning:{
   heading:'Evaluate an action as difficult or awkward without calling it impossible.',
   lead:'Is the text on a slide too tiny so it’s **hard to read** (`読[よ]みにくい`), or is an old door stiff and **hard to open** (`開[あ]けにくい`)? Attach ==にくい== to the **ます-stem**! You can still do it, but **real friction makes it awkward or tiring**.',
   beforeAfter:{
    beforeLabel:'Ordinary action',
    beforeText:'このスライドの文字[もじ]を読[よ]みます。',
    beforeIsJapanese:true,
    beforeSub:'I read the text on this slide.',
    afterLabel:'Evaluating difficulty (V-stem + にくい)',
    afterJa:'このスライドは文字[もじ]が小[ちい]さいので、==読[よ]みにくいです==。',
    afterSub:'This slide’s text is small, so it is hard to read.',
   },
   breakdownTitle:'Sentence breakdown · reason + V-stem + にくい (い-adj)',
   tokens:[
    {ja:'文字[もじ]が小[ちい]さいので',role:'Obstacle / reason',literal:'because the text is small'},
    {ja:'読[よ]み',role:'ます-stem',literal:'read'},
    {ja:'==にくいです==',role:'“Hard to …” (い-adj)',literal:'is hard to read',focus:true},
   ],
   contextSignals:['〜ので〜にくい','言[い]いにくい (awkward to say)','読[よ]みにくい / 聞[き]きにくい','壊[こわ]れにくい (durable)'],
  },
  formation:{
   heading:'Drop ます from the verb, then attach にくい.',
   lead:'Exactly like やすい: its negative is ==にくくないです==, past is ==にくかったです==, and before a noun it attaches directly (**読[よ]みにくい字[じ]** = hard-to-read handwriting).',
   chainTitle:'Building V-stem + にくい',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'読[よ]みます · 開[あ]けます · 言[い]います'},
    {form:'Drop ます',label:'読[よ]み · 開[あ]け · 言[い]い'},
    {form:'==＋ にくい==',label:'読[よ]みにくい · 開[あ]けにくい · 言[い]いにくい',focus:true},
   ],
   tables:[
    {
     heading:'Three key nuances of 〜にくい',
     headers:['Nuance','Example sentence','Meaning'],
     rows:[
      {
       cells:['Physical friction','このかばんは重[おも]くて==持[も]ちにくいです==。','This bag is heavy and awkward to carry.'],
       jaCols:[1],
       badge:{text:'Physical',tone:'mint'},
      },
      {
       cells:['Social awkwardness','先輩[せんぱい]にはちょっと==言[い]いにくいです==。','It’s a bit awkward to say that to my senior.'],
       jaCols:[1],
       badge:{text:'Awkward',tone:'sky'},
      },
      {
       cells:['Durable / resistant','このお皿[さら]は丈夫[じょうぶ]で==割[わ]れにくいです==。','This plate is sturdy and doesn’t break easily.'],
       jaCols:[1],
       badge:{text:'Positive!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Key rule:** **〜にくい** is not always negative! Expressions like **割[わ]れにくい** (“shatter-resistant”), **汚[よご]れにくい** (“stain-resistant”), and **疲[つか]れにくい** (“easy on the feet / doesn’t tire you out”) are **selling points**!',
   qa:[
    {speaker:'A',ja:'あのレストラン、場所[ばしょ]はすぐ分[わ]かりましたか。',translation:'Did you find that restaurant easily?'},
    {speaker:'B',ja:'看板[かんばん]が小[ちい]さくて、少[すこ]し==見[み]つけにくかったです==。',translation:'The sign was small, so it was a little hard to spot.'},
   ],
  },
  examples:{
   heading:'Expressive for inconvenience, social hesitation, and product durability.',
   lead:'Notice the gap between **読[よ]みにくい** (hard to read, yet readable) and **読[よ]めない** (completely unreadable).',
   sentence:{
    label:'Sentence · Presentation obstacle',
    ja:'このスライドは文字[もじ]が小[ちい]さいので、==読[よ]みにくいです==。',
    translation:'This slide has tiny text, so it is hard to read.',
    note:'読[よ]みます → 読[よ]み + にくいです.',
   },
   dialogue:{
    label:'Dialogue · Shopping for practical clothes',
    turns:[
     {speaker:'A',ja:'このシャツ、しわになり==にくいですか==。',translation:'Does this shirt resist wrinkling?'},
     {speaker:'B',ja:'はい、アイロンがいらないくらい==しわになりにくいです==よ。',translation:'Yes, it resists wrinkles so well you barely need an iron.'},
    ],
    note:'なりにくい (“does not easily become…”) is frequently used to praise quality.',
   },
   reading:{
    label:'Short reading · Improving meeting handouts',
    ja:'きのう作[つく]った資料[しりょう]を同僚[どうりょう]に見[み]てもらいました。「表[ひょう]が多[おお]すぎて、少[すこ]し==見[み]にくいです==ね」とアドバイスをもらったので、色[いろ]を整理[せいり]して、もっと==分[わ]かりやすく==直[なお]しました。',
    translation:'Yesterday I asked a coworker to look over the handout I made. They advised me, “There are too many tables, so it’s a bit hard to scan,” so I cleaned up the colors and revised it to be easier to understand.',
    note:'見[み]にくいです (hard to look at) contrasts neatly with 分[わ]かりやすく (easier to understand).',
   },
   comparison:{
    heading:'Comparison · V-stem + にくい vs Negative Potential (〜ない)',
    columns:[
     {label:'V-stem + にくい',tone:'mint'},
     {label:'Negative potential (読[よ]めない)',tone:'sky'},
    ],
    rows:[
     {aspect:'Possible or not?',cells:['**Still possible**, just difficult / awkward','**Completely impossible**']},
     {aspect:'Typical cause',cells:['Poor design, hesitation, practical friction','Lack of ability or complete blockage']},
     {aspect:'Example',ja:true,cells:['字[じ]が薄[うす]くて==読[よ]みにくい==。','暗[くら]すぎて全然[ぜんぜん]==読[よ]めない==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not attach にくい to dictionary form',
     wrong:'このドアは古[ふる]くて開[あ]けるにくいです。',
     right:'このドアは古[ふる]くて==開[あ]けにくいです==。',
     reason:'Always take the **ます-stem** (開[あ]け) before にくい, never the dictionary form 開[あ]ける.',
    },
    {
     kind:'boundary',
     badge:'Difficult ≠ completely impossible',
     wrong:'眼鏡[めがね]を忘[わす]れたので、黒板[こくばん]の字[じ]が全然[ぜんぜん]見[み]にくいです。',
     right:'眼鏡[めがね]を忘[わす]れたので、黒板[こくばん]の字[じ]が全然[ぜんぜん]==見[み]えません==。',
     reason:'**全然[ぜんぜん]** (“not at all”) indicates zero visibility—use **見[み]えません**, not 見[み]にくいです.',
    },
   ],
  },
  writing:{
   heading:'Describe one thing that feels awkward to do (or an item that is notably durable).',
   prompt:'Write 1–2 sentences using V-stem + にくいです along with a short reason.',
   starter:'この（item）は（reason）ので、（V-stem）==にくいです==。',
   aids:[
    {ja:'読[よ]みにくい',meaning:'hard to read'},
    {ja:'使[つか]いにくい',meaning:'hard to use'},
    {ja:'言[い]いにくい',meaning:'awkward to say'},
    {ja:'覚[おぼ]えにくい',meaning:'hard to memorize'},
    {ja:'壊[こわ]れにくい',meaning:'hard to break / durable'},
   ],
   placeholder:'Write your 〜にくい evaluation here…',
   rubric:[
    'Uses the ます-stem before にくい.',
    'Expresses difficulty or resistance rather than complete impossibility.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Positive',value:'V (ます-stem) + ==にくいです==',isJa:true},
    {key:'Negative',value:'V-stem + ==にくくないです==',isJa:true},
    {key:'Past',value:'V-stem + ==にくかったです==',isJa:true},
    {key:'Word class',value:'Becomes an い-adjective'},
   ],
   exceptionTitle:'Not impossible!',
   exceptionBody:'**読[よ]みにくい** = hard to read (still possible); **読[よ]めない** = cannot read at all. Remember positive uses like **壊[こわ]れにくい** (durable).',
   reminder:{ja:'この靴[くつ]はヒールが高[たか]くて==歩[ある]きにくいです==。',translation:'These shoes have high heels, so they’re hard to walk in.'},
   relatedTitle:'V-stem evaluation pair',
   related:[
    {ja:'V-stem + やすい',meaning:'easy to do'},
    {ja:'V-stem + 方[かた]',meaning:'how to do'},
    {ja:'Negative 可能形[かのうけい]',meaning:'cannot do at all'},
   ],
  },
  practiceLead:'Attach にくい to the ます-stem, conjugate it like an い-adjective, and separate “hard to do” (にくい) from “completely impossible” (negative potential).',
 },
};
