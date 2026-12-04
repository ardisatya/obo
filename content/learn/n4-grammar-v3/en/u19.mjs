export default {
 G127:{
  id:'G127',
  strandLabel:'Interaction & Politeness · Respectful 〜(ら)れる',
  meaning:{
   heading:'Honor the actor with Japanese’s lightest, most versatile respectful form.',
   lead:'Welcome to **Keigo (敬語[けいご])**! The lightest, most versatile respectful form (尊敬語[そんけいご]) that works on almost any verb is ==〜(ら)れる== (`帰[かえ]られます`, `見[み]られます`, `されます`, `来[こ]られます`)! Its conjugation is **100% identical to the passive (G113)**, yet its meaning stays **ACTIVE**—it simply elevates the respected person doing the action!',
   visual:{
    mode:'perspective',
    actorRole:'Respected actor ↑ (teacher / boss / guest)',
    actorJa:'先生[せんせい]は',
    actorSub:'Active doer elevated with respect',
    actionJa:'もう==帰[かえ]られました==',
    actionLabel:'尊敬語[そんけいご] 〜(ら)れる (active meaning!)',
    targetRole:'Speaker’s viewpoint',
    targetJa:'私[わたし]（聴[き]き手[て]へ報告[ほうこく]）',
    targetSub:'Honoring someone else’s action (NEVER yourself!)',
   },
   breakdownTitle:'Sentence breakdown · Respected person + V-(ら)れる (active respectful!)',
   tokens:[
    {ja:'先生[せんせい]は',role:'Respected actor ↑',literal:'the teacher'},
    {ja:'さっき',role:'Time cue',literal:'just now'},
    {ja:'==帰[かえ]られました==',role:'Respectful 〜(ら)れる (NOT passive!)',literal:'went home (respectful)',focus:true},
   ],
   contextSignals:['先生[せんせい]・部長[ぶちょう]＋V-(ら)れる','Same form as Passive, Active meaning!','ONLY for respected others!','No double keigo (二重敬語[にじゅうけいご])!'],
  },
  formation:{
   heading:'Change the verb to ～れる or ～られる while keeping an active meaning.',
   lead:'Follow the passive rule from G113 unchanged: **Group 1** `帰[かえ]る → ==帰[かえ]られる==`, `話[はな]す → ==話[はな]される==`, `使[つか]う → ==使[つか]われる==`; **Group 2** `見[み]る → ==見[み]られる==`, `出[で]る → ==出[で]られる==`; **Group 3** `する → ==される==`, `来[く]る → ==来[こ]られる==`! Compared to `お〜になる` (G128), it feels lighter, fits news/speeches naturally, and **even works on short verbs like 出[で]る and 来[く]る**!',
   chainTitle:'Dictionary V → Same shape as 受身形 → 尊敬語 〜(ら)れる (active respectful)',
   chainKind:'transform',
   steps:[
    {form:'帰[かえ]る · 出席[しゅっせき]する · 来[く]る',label:'Action of teacher / boss / guest'},
    {form:'帰[かえ]られる · 出席[しゅっせき]される · 来[こ]られる',label:'Respectful 〜(ら)れる form'},
    {form:'==帰[かえ]られました · 出席[しゅっせき]されます · 来[こ]られます==',label:'Smoothly honors the actor',focus:true},
   ],
   tables:[
    {
     heading:'Three meanings of 〜(ら)れる — how to tell them apart instantly!',
     headers:['Meaning','Example sentence','Deciding clue'],
     rows:[
      {
       cells:['1. Respectful (尊敬語[そんけいご] · G127)','社長[しゃちょう]は明日[あした]大阪[おおさか]へ==行[い]かれます==。','Subject = **respected person** (`社長[しゃちょう]・先生[せんせい]`), no agent `Bに`!'],
       jaCols:[1],
       badge:{text:'Respectful ↑',tone:'mint'},
      },
      {
       cells:['2. Passive (受身[うけみ] · G114)','私[わたし]は先生[せんせい]に==ほめられました==。','Another agent **Bに** acts upon the subject!'],
       jaCols:[1],
       badge:{text:'Passive',tone:'sky'},
      },
      {
       cells:['3. Potential (可能[かのう] · Grp 2/来[く]る)','このアプリで漢字[かんじ]が==覚[おぼ]えられます==。','Expresses **ability** (often pairs with object `が`)!'],
       jaCols:[1],
       badge:{text:'Potential',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two golden Keigo guardrails:** **(1) NEVER use respectful 〜(ら)れる for YOURSELF (`私[わたし]`) or your in-group (`ウチ` — family/colleagues) when speaking to outsiders (`ソト`)!** **(2) Avoid double keigo (二重敬語[にじゅうけいご]):** never stack `られる` onto another respectful form (`お読[よ]みになられる` ×, `いらっしゃられる` × → just **お読[よ]みになる** or **いらっしゃる**)!',
   qa:[
    {speaker:'A',ja:'すみません、山田[やまだ]先生[せんせい]はいらっしゃいますか。',translation:'Excuse me, is Professor Yamada here?'},
    {speaker:'B',ja:'あ、先生[せんせい]は十分[じゅっぷん]ほど前[まえ]に==帰[かえ]られました==よ。',translation:'Oh, the professor headed home about ten minutes ago.'},
   ],
  },
  examples:{
   heading:'Effortless and versatile for office schedules, reporting a manager’s plans internally, and formal announcements.',
   lead:'Notice how clean **〜されます** is for suru-verbs (`出席[しゅっせき]されます`, `発表[はっぴょう]されます`, `参加[さんか]されます`)—much brisker than `ご出席[しゅっせき]になります`!',
   sentence:{
    label:'Sentence · Reporting a guest speaker’s schedule',
    ja:'鈴木[すずき]教授[きょうじゅ]は、午後[ごご]二時[にじ]の講演[こうえん]に==出席[しゅっせき]されます==。',
    translation:'Professor Suzuki will attend the 2 p.m. lecture.',
    note:'出席[しゅっせき]する → 出席[しゅっせき]されます (clean, balanced respect for a professor).',
   },
   dialogue:{
    label:'Dialogue · Checking when a guest is arriving at reception',
    turns:[
     {speaker:'A',ja:'お客様[きゃくさま]は何時[なんじ]ごろこちらへ==来[こ]られます==か。',translation:'Around what time will the guest be arriving here?'},
     {speaker:'B',ja:'三時[さんじ]ごろ==到着[とうちゃく]される==予定[よてい]です。会議室[かいぎしつ]を準備[じゅんび]しておきましょう。',translation:'They’re scheduled to arrive around three. Let’s get the meeting room ready ahead of time.'},
    ],
    note:'来[く]る → 来[こ]られます and 到着[とうちゃく]する → 到着[とうちゃく]される honor the guest actively.',
   },
   reading:{
    label:'Short reading · Campus announcement for a visiting author',
    ja:'来週[らいしゅう]の金曜日[きんようび]、有名[ゆうめい]な小説家[しょうせつか]の佐藤[さとう]先生[せんせい]が本学[ほんがく]を==訪[おとず]れられます==。会場[かいじょう]では新[あたら]しい作品[さくひん]について==話[はな]され==、最後[さいご]に学生[がくせい]からの質問[しつもん]にも==答[こた]えられます==。興味[きょうみ]のある方[かた]はぜひご参加[さんか]ください。',
    translation:'Next Friday, the renowned novelist Sato-sensei will visit our university. At the hall they will speak about their latest book, and at the end they will answer questions from students. Anyone interested is warmly invited to attend.',
    note:'訪[おとず]れられます, 話[はな]され, and 答[こた]えられます keep the announcement consistently respectful without feeling stiff.',
   },
   comparison:{
    heading:'Comparison · 〜(ら)れる (G127) vs お＋Vます-stem＋になる (G128)',
    columns:[
     {label:'〜(ら)れる (G127)',tone:'mint'},
     {label:'お〜になる (G128)',tone:'sky'},
    ],
    rows:[
     {aspect:'Respect level',cells:['**Light / versatile respect** (news, workplace, meetings)','**Higher, softer respect** (VIP guests, clients, superiors)']},
     {aspect:'Verb coverage',cells:['Almost **every verb** (including `出[で]る`, `来[く]る`, `〜する`)','Restricted (not for 1-mora verbs like `見[み]る・出[で]る`, `する`, `来[く]る`)']},
     {aspect:'Example',ja:true,cells:['先生[せんせい]が==読[よ]まれました==。','先生[せんせい]が==お読[よ]みになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'NEVER use respectful 〜(ら)れる for your own actions (私)!',
     wrong:'私[わたし]は明日[あした]の会議[かいぎ]に出席[しゅっせき]されます。',
     right:'私[わたし]は明日[あした]の会議[かいぎ]に==出席[しゅっせき]します==。',
     reason:'尊敬語[そんけいご] elevates the doer—using it for yourself sounds as though you are exalting yourself! For your own action, use plain polite or humble (`出席[しゅっせき]いたします`).',
    },
    {
     kind:'boundary',
     badge:'Avoid double keigo (二重敬語) by stacking られる onto another respectful form!',
     wrong:'社長[しゃちょう]はもう資料[しりょう]をお読[よ]みになられましたか。',
     right:'社長[しゃちょう]はもう資料[しりょう]を==お読[よ]みになりました==か。',
     reason:'`お読[よ]みになる` is already full respectful keigo—adding `られる` (`お読[よ]みになられる`) is redundant double keigo! Pick one: **お読[よ]みになりましたか** or **読[よ]まれましたか**.',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences about a teacher’s, boss’s, or guest’s schedule or actions using respectful 〜(ら)れる!',
   prompt:'Write 1–2 sentences using （先生[せんせい] / 部長[ぶちょう] / お客様[きゃくさま]）は + V-(ら)れます / V-(ら)れました.',
   starter:'（respected person）は（time / place）で（V-(ら)れ）==ます / ました==。',
   aids:[
    {ja:'帰[かえ]られました',meaning:'went home (respectful)'},
    {ja:'来[こ]られます',meaning:'will come (respectful)'},
    {ja:'出席[しゅっせき]されます',meaning:'will attend (respectful)'},
    {ja:'話[はな]されました',meaning:'spoke (respectful)'},
    {ja:'作[つく]られました',meaning:'made / created (respectful)'},
   ],
   placeholder:'Write your respectful 〜(ら)れる sentence…',
   rubric:[
    'Forms 〜(ら)れる accurately and applies it strictly to respected others (never to oneself).',
    'Avoids double keigo (二重敬語[にじゅうけいご]).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Form',value:'Identical to 受身形[うけみけい] (`帰[かえ]られる` · `される` · `来[こ]られる`)',isJa:true},
    {key:'Meaning',value:'**Active respect ↑** for teachers, bosses, guests, public figures'},
    {key:'Never #1',value:'**NEVER** for yourself (`私[わたし]`) or your `ウチ` to outsiders (`ソト`)!'},
    {key:'Never #2',value:'**NEVER** 二重敬語[にじゅうけいご] (`お読[よ]みになられる` × · `いらっしゃられる` ×)',isJa:true},
   ],
   exceptionTitle:'Check the subject: Respectful vs Passive!',
   exceptionBody:'No agent `Bに` + respected subject (`先生[せんせい]は帰[かえ]られました`) → **Active respectful**! Never apply it to yourself!',
   reminder:{ja:'先生[せんせい]はもう==帰[かえ]られました==。',translation:'The teacher has already gone home (respectful).'},
   relatedTitle:'Respectful keigo (尊敬語[そんけいご]) family',
   related:[
    {ja:'お＋Vます-stem＋になる',meaning:'higher respect (G128)'},
    {ja:'Special respectful verbs',meaning:'いらっしゃる · おっしゃる · なさる (G130)'},
    {ja:'お／ご〜する',meaning:'humble own actions (G131)'},
   ],
  },
  practiceLead:'Use 〜(ら)れる (passive form, active meaning) to elevate respected others—never for yourself, and never stacked into double keigo.',
 },

 G128:{
  id:'G128',
  strandLabel:'Interaction & Politeness · Higher Respect (お〜になる)',
  meaning:{
   heading:'Honor the actions of teachers, superiors, or guests at a higher tier.',
   lead:'Want a warmer, more polished level of respect when asking if a guest has read the brochure or if your boss has gone home? Frame the verb’s ます-stem inside ==お + Vます-stem + になる== (`==お帰[かえ]りになります==`, `==お読[よ]みになりましたか==`)—or for Chinese-origin suru-nouns (`利用[りよう]`, `到着[とうちゃく]`), use ==ご + 漢語[かんご]名詞[めいし] + になる== (`==ご利用[りよう]になります==`)!',
   visual:{
    mode:'perspective',
    actorRole:'Respected party ↑ (guest / teacher / boss)',
    actorJa:'お客様[きゃくさま]・先生[せんせい]',
    actorSub:'Elevated at a higher respectful tier',
    actionJa:'もう==お帰[かえ]りになりました==',
    actionLabel:'お + Vます-stem + になる (尊敬語[そんけいご] ↑↑)',
    targetRole:'Speaker',
    targetJa:'私[わたし]',
    targetSub:'Reporting / asking with refined respect',
   },
   breakdownTitle:'Formula breakdown · お + Vます-stem (drop ます!) + になる',
   tokens:[
    {ja:'==お==',role:'Respect prefix (ご for 漢語[かんご])',literal:'(respect)',focus:true},
    {ja:'帰[かえ]り',role:'ます-stem (帰[かえ]ります → 帰[かえ]り)',literal:'return home'},
    {ja:'==になりました==',role:'Higher respectful close (never になられました!)',literal:'did (respectful)',focus:true},
   ],
   contextSignals:['お＋Vます-stem＋になる','ご＋漢語[かんご]＋になる','Not for 1-mora / する / 来[く]る!','Never for yourself!'],
  },
  formation:{
   heading:'Wrap the ます-stem in お～になる, or a 漢語[かんご] noun in ご～になる.',
   lead:'Take the ます-form, strip off `ます`, and wrap it in ==お + … + になる==: `読[よ]みます → ==お読[よ]みになる==`, `待[ま]ちます → ==お待[ま]ちになる==`, `休[やす]みます → ==お休[やす]みになる==`. For kanji compound suru-verbs (`利用[りよう]する`, `出発[しゅっぱつ]する`), drop `する` and use ==ご + … + になる== (`==ご利用[りよう]になる==`). Crucial limit: **one-mora stem verbs (`見[み]る`, `寝[ね]る`, `着[き]る`, `出[で]る`, `いる`), `する`, and `来[く]る` NEVER take `お〜になる`**!',
   chainTitle:'Vます → drop ます → お + Vます-stem + になる（漢語する → ご + N + になる）',
   chainKind:'transform',
   steps:[
    {form:'読[よ]みます · 帰[かえ]ります · 利用[りよう]します',label:'Standard polite verb'},
    {form:'読[よ]み · 帰[かえ]り · 利用[りよう]',label:'Extract ます-stem / 漢語[かんご] noun'},
    {form:'==お読[よ]みになる · お帰[かえ]りになる · ご利用[りよう]になる==',label:'Higher respectful form (尊敬語[そんけいご])',focus:true},
   ],
   tables:[
    {
     heading:'Fits お〜になる vs Must switch to a special verb (G130)!',
     headers:['Verb','Correct (✓)','Why?'],
     rows:[
      {
       cells:['帰[かえ]る · 読[よ]む · 話[はな]す','==お帰[かえ]りになる== · ==お読[よ]みになる==','2+ mora ます-stems fit `お〜になる` seamlessly!'],
       jaCols:[0,1],
       badge:{text:'お〜になる ✓',tone:'mint'},
      },
      {
       cells:['利用[りよう]する · 到着[とうちゃく]する','==ご利用[りよう]になる== · ==ご到着[とうちゃく]になる==','Kanji compound suru-nouns (`漢語[かんご]`) take **ご〜になる**!'],
       jaCols:[0,1],
       badge:{text:'ご〜になる ✓',tone:'sky'},
      },
      {
       cells:['見[み]る · 寝[ね]る · する · 来[く]る','==ご覧[らん]になる== · ==お休[やす]みになる== · ==なさる== · ==いらっしゃる==','1-mora stems / Group 3 **NEVER** become `お見[み]になる` ×! Switch to special forms (G130)!'],
       jaCols:[0,1],
       badge:{text:'Use special!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Watch two classic slips:** **(1)** Never say `私[わたし]はお帰[かえ]りになりました`—**お〜になる** is strictly for respected others! **(2)** Never mix `お〜になる` + `れる` into **お帰[かえ]りになられました** (double keigo 二重敬語[にじゅうけいご]!)—stop cleanly at **お帰[かえ]りになりました**!',
   qa:[
    {speaker:'A',ja:'お客様[きゃくさま]、もうパンフレットは==お読[よ]みになりました==か。',translation:'Have you already had a chance to read the brochure?'},
    {speaker:'B',ja:'はい、先[さき]ほど目[め]を通[とお]しましたよ。',translation:'Yes, I looked through it just a moment ago.'},
   ],
  },
  examples:{
   heading:'Polished and gracious in hospitality, customer service, interviews, and conversations with professors or executives.',
   lead:'To ask “Are you waiting?” politely, simply put the ending into progressive **〜になっていますか** (`こちらで==お待[ま]ちになっています==か`)!',
   sentence:{
    label:'Sentence · Politely asking when a manager leaves',
    ja:'部長[ぶちょう]は今日[きょう]、何時[なんじ]ごろ==お帰[かえ]りになります==か。',
    translation:'Around what time will the department manager be heading home today?',
    note:'帰[かえ]ります → お + 帰[かえ]り + になります (refined respect).',
   },
   dialogue:{
    label:'Dialogue · Hotel staff checking a guest’s plans',
    turns:[
     {speaker:'A',ja:'今夜[こんや]、ホテルの温泉[おんせん]を==ご利用[りよう]になります==か。',translation:'Will you be using the hotel hot spring this evening?'},
     {speaker:'B',ja:'ええ、夕食[ゆうしょく]の後[あと]で行[い]くつもりです。',translation:'Yes, I plan to go after dinner.'},
    ],
    note:'利用[りよう]する (漢語[かんご]) → ご + 利用[りよう] + になります.',
   },
   reading:{
    label:'Short reading · Preparing for a visiting professor',
    ja:'明日[あした]の午後[ごご]、京都[きょうと]から高橋[たかはし]先生[せんせい]が==ご到着[とうちゃく]になります==。先生[せんせい]は長[なが]い旅[たび]でお疲[つか]れでしょうから、まず控室[ひかえしつ]で少[すこ]し==お休[やす]みになって==から、会場[かいじょう]へご案内[あんない]する予定[よてい]です。新[あたら]しい資料[しりょう]もすでに==お持[も]ちになっています==。',
    translation:'Tomorrow afternoon, Professor Takahashi will arrive from Kyoto. Since the professor will surely be tired from the long trip, we plan to let them rest briefly in the waiting room before guiding them to the hall. They already have the new handouts with them as well.',
    note:'ご到着[とうちゃく]になります, お休[やす]みになって, and お持[も]ちになっています showcase the elegance of `お/ご〜になる`.',
   },
   comparison:{
    heading:'Comparison · お〜になる (Respectful · G128) vs お〜する (Humble · G131)',
    columns:[
     {label:'お〜になる (尊敬語[そんけいご] · G128)',tone:'mint'},
     {label:'お〜する (謙譲語[けんじょうご] · G131)',tone:'sky'},
    ],
    rows:[
     {aspect:'Who performs V?',cells:['**Respected other ↑** (`先生[せんせい]`, `お客様[きゃくさま]`)','**Yourself / Your team ↓** (for a respected other)']},
     {aspect:'Direction',cells:['Elevates **their** action','Humbles **your own** action']},
     {aspect:'持[も]つ',ja:true,cells:['お客様[きゃくさま]が==お持[も]ちになります==。','私[わたし]が==お持[も]ちします==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'1-mora verbs (見る・寝る・着る) CANNOT use お〜になる!',
     wrong:'先生[せんせい]はもうその映画[えいが]をお見[み]になりましたか。',
     right:'先生[せんせい]はもうその映画[えいが]を==ご覧[らん]になりました==か。',
     reason:'`見[み]る` has a one-mora stem (`み`), so `お見[み]になる` is invalid—use its special respectful verb **ご覧[らん]になる** (or `見[み]られましたか`)!',
    },
    {
     kind:'boundary',
     badge:'NEVER use お〜になる for yourself or stack られる on top!',
     wrong:'私[わたし]は昨日[きのう]その本[ほん]をお読[よ]みになりました。',
     right:'私[わたし]は昨日[きのう]その本[ほん]を==読[よ]みました==。',
     reason:'**お〜になる** exclusively honors others—for your own reading, say `読[よ]みました` (or humble `拝見[はいけん]しました` for a superior’s document)!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 refined respectful sentences about a guest’s, teacher’s, or boss’s actions using お＋Vます-stem＋になる (or ご＋漢語[かんご]＋になる)!',
   prompt:'Write 1–2 sentences using お〜になります / になりました (no 1-mora verbs and never for yourself!).',
   starter:'（respected person）は（object / time）を==お==（Vます-stem）==になります / になりました==。',
   aids:[
    {ja:'お帰[かえ]りになりました',meaning:'went home (respectful)'},
    {ja:'お読[よ]みになりましたか',meaning:'have you read?'},
    {ja:'お待[ま]ちになっています',meaning:'is waiting (respectful)'},
    {ja:'お休[やす]みになりました',meaning:'rested / went to bed'},
    {ja:'ご利用[りよう]になりますか',meaning:'will you be using?'},
   ],
   placeholder:'Write your refined respectful sentence お〜になる…',
   rubric:[
    'Wraps a valid ます-stem in お〜になる (or 漢語[かんご] in ご〜になる) with no double keigo.',
    'Applied strictly to respected others and avoids 1-mora/する/来[く]る.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Native verbs',value:'==お== + Vます-stem + ==になる== (`お読[よ]みになる` · `お帰[かえ]りになる`)',isJa:true},
    {key:'漢語する',value:'==ご== + 漢語[かんご]名詞[めいし] + ==になる== (`ご利用[りよう]になる`)',isJa:true},
    {key:'Excluded!',value:'1-mora (`見[み]る・寝[ね]る・着[き]る・出[で]る・いる`) · `する` · `来[く]る`',isJa:true},
    {key:'No double!',value:'`お帰[かえ]りになられました` × → ==お帰[かえ]りになりました== ✓',isJa:true},
   ],
   exceptionTitle:'Others only, and skip 1-mora verbs!',
   exceptionBody:'Never use for `私[わたし]`! For `見[み]る` use **ご覧[らん]になる**, for `する` use **なさる**, for `来[く]る` use **いらっしゃる**.',
   reminder:{ja:'先生[せんせい]はもう==お帰[かえ]りになりました==。',translation:'The teacher has already gone home (high respect).'},
   relatedTitle:'Respectful keigo (尊敬語[そんけいご]) family',
   related:[
    {ja:'〜(ら)れる (respectful)',meaning:'lighter versatile respect (G127)'},
    {ja:'お／ご〜ください',meaning:'respectful requests (G129)'},
    {ja:'Special respectful verbs',meaning:'いらっしゃる · ご覧[らん]になる (G130)'},
   ],
  },
  practiceLead:'Frame the ます-stem in お〜になる (or 漢語[かんご] in ご〜になる) to honor others at a higher tier—skipping 1-mora verbs, yourself, and double keigo.',
 },

 G129:{
  id:'G129',
  strandLabel:'Interaction & Politeness · Respectful Requests (お／ご〜ください)',
  meaning:{
   heading:'Politely ask, guide, or invite the listener with warm respect.',
   lead:'Step into any Japanese shop, hotel, train station, or office and you’ll immediately hear ==お＋Vます-stem＋ください== (`少々[しょうしょう]==お待[ま]ちください==`, `どうぞ==お座[すわ]りください==`) and ==ご＋漢語[かんご]名詞[めいし]＋ください== (`==ご確認[かくにん]ください==`, `==ご注意[ちゅうい]ください==`)! Far softer and more courteous than everyday `〜てください`!',
   beforeAfter:{
    beforeLabel:'Standard polite request (〜てください)',
    beforeText:'こちらで少[すこ]し待[ま]ってください。',
    beforeIsJapanese:true,
    beforeSub:'Please wait a moment here.',
    afterLabel:'Respectful hospitality / business guidance (お〜ください)',
    afterJa:'こちらで少々[しょうしょう]==お待[ま]ちください==。',
    afterSub:'Please kindly wait just a moment over here.',
   },
   breakdownTitle:'Formula breakdown · お + Vます-stem + ください ／ ご + 漢語 + ください',
   tokens:[
    {ja:'==お== / ==ご==',role:'お (native verb) · ご (漢語[かんご])',literal:'(respect)',focus:true},
    {ja:'待[ま]ち · 確認[かくにん]',role:'ます-stem (never て!) · 漢語[かんご] noun',literal:'wait · check'},
    {ja:'==ください==',role:'Polite invitation / request',literal:'please kindly',focus:true},
   ],
   contextSignals:['お待[ま]ちください (please wait)','お座[すわ]りください (please have a seat)','ご確認[かくにん]ください (please check)','ご注意[ちゅうい]ください (please be careful)'],
  },
  formation:{
   heading:'Use お plus a ます-stem and ください, or ご plus a 漢語[かんご] noun and ください.',
   lead:'Two mirror rules that immediately make your Japanese sound pro-level: **(1) Native Japanese verbs (`和語[わご]`):** drop `ます` → ==お + Vます-stem + ください== (`待[ま]ちます → ==お待[ま]ちください==`, `入[はい]ります → ==お入[はい]りください==`); **(2) Kanji compound suru-verbs (`漢語[かんご]する`):** drop `する` → ==ご + 漢語[かんご] + ください== (`確認[かくにん]する → ==ご確認[かくにん]ください==`, `利用[りよう]する → ==ご利用[りよう]ください==`)!',
   chainTitle:'Vます → drop ます → お + stem + ください ／ 漢語する → drop する → ご + N + ください',
   chainKind:'transform',
   steps:[
    {form:'待[ま]ちます · 座[すわ]ります · 確認[かくにん]します',label:'Standard polite verb'},
    {form:'待[ま]ち · 座[すわ]り · 確認[かくにん]',label:'ます-stem / 漢語[かんご] noun'},
    {form:'==お待[ま]ちください · お座[すわ]りください · ご確認[かくにん]ください==',label:'Respectful request / guidance!',focus:true},
   ],
   tables:[
    {
     heading:'Essential お／ご〜ください phrases in public spaces & business emails',
     headers:['Prefix','Must-know phrases','Real-world setting'],
     rows:[
      {
       cells:['==お== + Vます-stem','==お待[ま]ちください== · ==おかけください== · ==お入[はい]りください==','Receptions, shops, inviting a guest to enter or sit.'],
       jaCols:[1],
       badge:{text:'Native verb (お)',tone:'mint'},
      },
      {
       cells:['==ご== + 漢語[かんご]','==ご確認[かくにん]ください== · ==ご連絡[れんらく]ください== · ==ご注意[ちゅうい]ください==','Work emails, train platforms, public signs.'],
       jaCols:[1],
       badge:{text:'漢語[かんご] (ご)',tone:'sky'},
      },
      {
       cells:['Common exceptions (お + 漢語[かんご])','==お電話[でんわ]ください== · ==お返事[へんじ]ください==','A few everyday nouns like `電話[でんわ]` and `返事[へんじ]` stay with **お**!'],
       jaCols:[1],
       badge:{text:'Exceptions!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Keep the 3 look-alike お-siblings straight!** **(1) `お待[ま]ちください`** (G129) = **Please wait** (request to you); **(2) `お待[ま]ちになる`** (G128) = **You wait** (respectful statement); **(3) `お待[ま]ちします`** (G131) = **I will wait for you** (humble)! The ending decides everything!',
   qa:[
    {speaker:'A',ja:'すみません、田中[たなか]と申[もう]しますが、佐藤[さとう]部長[ぶちょう]はいらっしゃいますか。',translation:'Excuse me, my name is Tanaka—is Manager Sato in?'},
    {speaker:'B',ja:'はい、すぐお呼[よ]びいたします。どうぞあちらのいすに==おかけください==。',translation:'Yes, I’ll call him right away. Please have a seat in the chair over there.'},
   ],
  },
  examples:{
   heading:'One of the most frequently heard and read patterns in Japan—on signs, trains, hospitality desks, and work emails.',
   lead:'For ultra-formal hospitality (luxury hotels or formal letters), you’ll also see **〜くださいませ** (`どうぞごゆっくり==お過[す]ごしくださいませ==`).',
   sentence:{
    label:'Sentence · Closing a work email with an attachment',
    ja:'資料[しりょう]を添付[てんぷ]いたしましたので、==ご確認[かくにん]ください==。',
    translation:'I have attached the document, so please kindly take a look.',
    note:'確認[かくにん]する (漢語[かんご]) → ご + 確認[かくにん] + ください (drop する!).',
   },
   dialogue:{
    label:'Dialogue · Everyday announcements at a Japanese train station',
    turns:[
     {speaker:'A',ja:'まもなく一番線[いちばんせん]に電車[でんしゃ]が参[まい]ります。黄色[きいろ]い線[せん]の内側[うちがわ]まで==お下[さ]がりください==。',translation:'A train will soon arrive on Track 1. Please step back behind the yellow line.'},
     {speaker:'B',ja:'お降[お]りの際[さい]は、お忘[わす]れ物[もの]のないよう==ご注意[ちゅうい]ください==。',translation:'When getting off, please take care not to leave any belongings behind.'},
    ],
    note:'お下[さ]がりください (native verb) and ご注意[ちゅうい]ください (漢語[かんご]) echo across stations nationwide!',
   },
   reading:{
    label:'Short reading · Welcome sign at an art museum desk',
    ja:'本日[ほんじつ]は当[とう]美術館[びじゅつかん]へお越[こ]しいただき、ありがとうございます。館内[かんない]では写真[しゃしん]撮影[さつえい]をご遠慮[えんりょ]いただいております。大[おお]きなお荷物[にもつ]は一階[いっかい]のロッカーを==ご利用[りよう]ください==。ご不明[ふめい]な点[てん]がございましたら、スタッフまでお気軽[きがる]に==お声[こえ]かけください==。',
    translation:'Thank you for visiting our museum today. We ask that you refrain from photography inside the galleries. For large bags, please use the lockers on the first floor. Should you have any questions, please feel free to speak to our staff.',
    note:'ご利用[りよう]ください and お声[こえ]かけください guide visitors with polished hospitality.',
   },
   comparison:{
    heading:'Comparison · Three Look-alike お-Patterns (`待[ま]つ`)',
    columns:[
     {label:'お待[ま]ちください (G129)',tone:'mint'},
     {label:'お待[ま]ちになる (G128)',tone:'sky'},
     {label:'お待[ま]ちします (G131)',tone:'sand'},
    ],
    rows:[
     {aspect:'Role',cells:['**Asking/inviting you** to wait','**Reporting that you** wait','**I** will wait for you (humble)']},
     {aspect:'Meaning',cells:['Please kindly wait.','You are waiting.','I will be waiting for you.']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'After お, use the ます-stem (お待ちください), NEVER the て-form (お待ってください)!',
     wrong:'こちらで少々[しょうしょう]お待[ま]ってください。',
     right:'こちらで少々[しょうしょう]==お待[ま]ちください==。',
     reason:'Never blend `〜てください` into `お〜ください`! After `お`, always use the **ます-stem** (`待[ま]ち`, `座[すわ]り`, `入[はい]り`) + `ください`!',
    },
    {
     kind:'boundary',
     badge:'Use ご (not お!) and drop する for 漢語 compound verbs (ご確認ください)!',
     wrong:'明日[あした]までにメールをお確認[かくにん]してください。',
     right:'明日[あした]までにメールを==ご確認[かくにん]ください==。',
     reason:'`確認[かくにん]する` is a kanji compound (`漢語[かんご]`) → use **ご** and drop `する` to form **ご確認[かくにん]ください**!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 respectful guidance lines for a guest, customer, or work email using お＋Vます-stem＋ください or ご＋漢語[かんご]＋ください!',
   prompt:'Write 1–2 sentences using お〜ください and/or ご〜ください (checkます-stem & drop する!).',
   starter:'どうぞ（object / place）を==お==（Vます-stem）==ください==。／==ご==（漢語[かんご]）==ください==。',
   aids:[
    {ja:'お待[ま]ちください',meaning:'please wait'},
    {ja:'お座[すわ]りください',meaning:'please have a seat'},
    {ja:'ご確認[かくにん]ください',meaning:'please confirm/check'},
    {ja:'ご利用[りよう]ください',meaning:'please use'},
    {ja:'ご連絡[れんらく]ください',meaning:'please contact us'},
   ],
   placeholder:'Write your respectful request お／ご〜ください…',
   rubric:[
    'Uses the ます-stem (never て-form) after お, and ご + noun without する for 漢語[かんご].',
    'Fits a polite guidance, invitation, or customer/email context.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Native verbs',value:'==お== + Vます-stem + ==ください== (`お待[ま]ちください`)',isJa:true},
    {key:'漢語する',value:'==ご== + 漢語[かんご] + ==ください== (`ご確認[かくにん]ください`)',isJa:true},
    {key:'Exceptions',value:'==お電話[でんわ]ください== · ==お返事[へんじ]ください== (keep お!)',isJa:true},
    {key:'Not て-form!',value:'`お待[ま]ってください` × → ==お待[ま]ちください== ✓',isJa:true},
   ],
   exceptionTitle:'Check お vs ご & never use て-form!',
   exceptionBody:'Always drop `ます` (`お座[すわ]りください`) or drop `する` (`ご連絡[れんらく]ください`)! Never write `お座[すわ]ってください`!',
   reminder:{ja:'少々[しょうしょう]==お待[ま]ちください==。',translation:'Please wait just a moment.'},
   relatedTitle:'Respectful request family',
   related:[
    {ja:'お〜になる',meaning:'reporting respectful actions (G128)'},
    {ja:'お／ご〜する',meaning:'humble own actions (G131)'},
    {ja:'〜てくださいませんか',meaning:'respectful request for help (G140)'},
   ],
  },
  practiceLead:'Use お＋Vます-stem＋ください (not て-form!) for native verbs and ご＋漢語[かんご]＋ください (dropping する!) to politely guide or invite the listener.',
 },

 G130:{
  id:'G130',
  strandLabel:'Interaction & Politeness · Special Respectful Verbs (いらっしゃる・おっしゃる)',
  meaning:{
   heading:'Honor core everyday actions of others using dedicated respectful verbs.',
   lead:'Several of Japan’s most frequent verbs—`行[い]く・来[く]る・いる`, `する`, `言[い]う`, `見[み]る`, `食[た]べる`, and `くれる`—skip `お〜になる` and swap completely into **dedicated respectful verbs**: ==いらっしゃる==, ==なさる==, ==おっしゃる==, ==くださる==, ==ご覧[らん]になる==, and ==召[め]し上[あ]がる==! Mastering this core list immediately transforms N4 listening and reading!',
   beforeAfter:{
    beforeLabel:'Standard polite verb (too plain for a guest/teacher)',
    beforeText:'先生[せんせい]はそう言[い]いました。',
    beforeIsJapanese:true,
    beforeSub:'The teacher said so.',
    afterLabel:'Special respectful verb (尊敬語 · おっしゃる)',
    afterJa:'先生[せんせい]はそう==おっしゃいました==。',
    afterSub:'The teacher (honorably) said so.',
   },
   breakdownTitle:'Four special verbs whose r drops before ます!',
   tokens:[
    {ja:'いらっしゃる → ==いらっしゃいます==',role:'行[い]く · 来[く]る · いる (3-in-1!)',literal:'go · come · be',focus:true},
    {ja:'なさる → ==なさいます== · くださる → ==くださいます==',role:'する · くれる (drop r!)',literal:'do · give to me',focus:true},
    {ja:'おっしゃる → ==おっしゃいます==',role:'言[い]う (drop r!)',literal:'say',focus:true},
   ],
   contextSignals:['いらっしゃいます (行[い]く/来[く]る/いる)','なさいます (する) · くださいます (くれる)','おっしゃいます (言[い]う)','ご覧[らん]になる (見[み]る) · 召[め]し上[あ]がる (食[た]べる)'],
  },
  formation:{
   heading:'Replace everyday verbs with special respectful forms like いらっしゃる and おっしゃる.',
   lead:'Here’s the #1 exam quirk to lock in: four special respectful verbs ending in `る` (**いらっしゃる, なさる, くださる, おっしゃる**) do **NOT** become `〜ります`—their `r` drops to form ==〜います==: `いらっしゃる → ==いらっしゃいます==`, `なさる → ==なさいます==`, `くださる → ==くださいます==`, `おっしゃる → ==おっしゃいます==`! (Their て/た forms stay normal Group 1: `いらっしゃって`, `おっしゃった`!)',
   chainTitle:'Everyday verb → Swap to special respectful verb → Drop r in ます-form (〜います!)',
   chainKind:'transform',
   steps:[
    {form:'行[い]く · 来[く]る · いる · する · 言[い]う · くれる',label:'Everyday verbs (respected person’s action)'},
    {form:'いらっしゃる · なさる · おっしゃる · くださる',label:'Special respectful verbs (尊敬語[そんけいご])'},
    {form:'==いらっしゃいます · なさいます · おっしゃいます · くださいます==',label:'Polite ます-forms (no r!)',focus:true},
   ],
   tables:[
    {
     heading:'7 Must-Know Special Respectful Verb Pairs for JLPT N4',
     headers:['Everyday verb','Respectful verb (尊敬語[そんけいご])','Example sentence'],
     rows:[
      {
       cells:['行[い]く / 来[く]る / いる','==いらっしゃる==（いらっしゃいます）','先生[せんせい]は職員室[しょくいんしつ]に==いらっしゃいます==。'],
       jaCols:[0,1,2],
       badge:{text:'3-in-1!',tone:'mint'},
      },
      {
       cells:['する','==なさる==（なさいます）','週末[しゅうまつ]はゴルフを==なさいます==か。'],
       jaCols:[0,1,2],
       badge:{text:'Drops r!',tone:'sky'},
      },
      {
       cells:['言[い]う','==おっしゃる==（おっしゃいます）','部長[ぶちょう]は何[なん]と==おっしゃいました==か。'],
       jaCols:[0,1,2],
       badge:{text:'Drops r!',tone:'sky'},
      },
      {
       cells:['くれる','==くださる==（くださいます）','先生[せんせい]がこの本[ほん]を==くださいました==。'],
       jaCols:[0,1,2],
       badge:{text:'Drops r!',tone:'sky'},
      },
      {
       cells:['見[み]る','==ご覧[らん]になる==','もう資料[しりょう]は==ご覧[らん]になりました==か。'],
       jaCols:[0,1,2],
       badge:{text:'Not お見[み]になる!',tone:'sand'},
      },
      {
       cells:['食[た]べる / 飲[の]む','==召[め]し上[あ]がる==','どうぞ温[あたた]かいうちに==召[め]し上[あ]がって==ください。'],
       jaCols:[0,1,2],
      },
      {
       cells:['知[し]っている','==ご存[ぞん]じだ==','田中[たなか]先生[せんせい]を==ご存[ぞん]じです==か。'],
       jaCols:[0,1,2],
      },
     ],
    },
   ],
   constraintNote:'**Decoding 3-in-1 `いらっしゃる` in a flash!** Because `いらっしゃる` covers `行[い]く`, `来[く]る`, and `いる`, check the location particle: **place + に + いらっしゃる** = **be present** (`お部屋[へや]にいらっしゃいます`); **place + へ + いらっしゃる** = **go / come** (`東京[とうきょう]へいらっしゃいます`)! And **NEVER use these for yourself** (`私[わたし]は参[まい]ります`, G132)!',
   qa:[
    {speaker:'A',ja:'佐藤[さとう]先生[せんせい]は、このニュースをもう==ご存[ぞん]じです==か。',translation:'Does Professor Sato already know about this news?'},
    {speaker:'B',ja:'ええ、今朝[けさ]新聞[しんぶん]で==ご覧[らん]になった==と==おっしゃっていました==よ。',translation:'Yes, they mentioned seeing it in the newspaper this morning.'},
   ],
  },
  examples:{
   heading:'The heartbeat of formal Japanese conversation—tested constantly in N4 listening, hotels, restaurants, and offices!',
   lead:'Even the famous Japanese shop greeting **いらっしゃいませ！** comes directly from respectful `いらっしゃる` (“Welcome!”).',
   sentence:{
    label:'Sentence · Politely asking when a boss/guest will arrive',
    ja:'課長[かちょう]は明日[あした]、何時[なんじ]ごろこちらへ==いらっしゃいます==か。',
    translation:'Section Chief, around what time will you be coming here tomorrow?',
    note:'こちらへ + いらっしゃいます (with へ = come here, dropping r!).',
   },
   dialogue:{
    label:'Dialogue · Offering a drink to a guest',
    turns:[
     {speaker:'A',ja:'お飲[の]み物[もの]は何[なに]になさいますか。コーヒーとお茶[ちゃ]がございます。',translation:'What would you care to drink? We have coffee and tea.'},
     {speaker:'B',ja:'ありがとうございます。では、お茶[ちゃ]をいただきます。',translation:'Thank you. I’ll have tea, then.'},
    ],
    note:'何[なに]になさいますか (“What will you have?”) from `何[なに]にしますか` is a hospitality classic!',
   },
   reading:{
    label:'Short reading · Hosting a former professor visiting Tokyo',
    ja:'今日[きょう]、大学[だいがく]の恩師[おんし]が東京[とうきょう]へ==いらっしゃいました==。駅[えき]でお迎[むか]えして、一緒[いっしょ]に和食[わしょく]の店[みせ]へ行[い]きました。先生[せんせい]はおいしいと==おっしゃって==、季節[きせつ]の料理[りょうり]を楽[たの]しそうに==召[め]し上[あ]がりました==。帰[かえ]り際[ぎわ]に、すてきなおみやげまで==くださいました==。',
    translation:'Today my former college professor came to Tokyo. I met them at the station and went together to a Japanese restaurant. Saying the food was delicious, the professor happily enjoyed the seasonal dishes. Right before parting, they even gave me a lovely souvenir.',
    note:'いらっしゃいました, おっしゃって, 召[め]し上[あ]がりました, and くださいました flow seamlessly in one warm story!',
   },
   comparison:{
    heading:'Comparison · Special Respectful Verbs (G130 · Others ↑) vs Special Humble Verbs (G132 · Self ↓)',
    columns:[
     {label:'Special Respectful (G130 ↑)',tone:'mint'},
     {label:'Special Humble (G132 ↓)',tone:'sky'},
    ],
    rows:[
     {aspect:'行[い]く / 来[く]る',ja:true,cells:['==いらっしゃる==','==参[まい]る== · ==伺[うかが]う==']},
     {aspect:'言[い]う',ja:true,cells:['==おっしゃる==','==申[もう]す==']},
     {aspect:'見[み]る',ja:true,cells:['==ご覧[らん]になる==','==拝見[はいけん]する==']},
     {aspect:'する',ja:true,cells:['==なさる==','==いたす==']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Drop the r before ます on いらっしゃる・おっしゃる・なさる・くださる (〜います)!',
     wrong:'先生[せんせい]は教室[きょうしつ]にいらっしゃります。',
     right:'先生[せんせい]は教室[きょうしつ]に==いらっしゃいます==。',
     reason:'All four special verbs drop `r` in their polite ます-forms: **いらっしゃいます, おっしゃいます, なさいます, くださいます**!',
    },
    {
     kind:'boundary',
     badge:'NEVER use special respectful verbs for yourself or your family when speaking to outsiders!',
     wrong:'私[わたし]は明日[あした]十時[じゅうじ]にそちらへいらっしゃいます。',
     right:'私[わたし]は明日[あした]十時[じゅうじ]にそちらへ==伺[うかが]います==。',
     reason:'`いらっしゃいます` elevates the doer—when you yourself are visiting, switch to humble **伺[うかが]います** or **参[まい]ります** (G132)!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences about a teacher’s, boss’s, or guest’s actions using special respectful verbs (いらっしゃいます / おっしゃいました / ご覧[らん]になる / 召[め]し上[あ]がる)!',
   prompt:'Write 1–2 sentences—remember to drop r in ます-forms and use them strictly for respected others!',
   starter:'（先生[せんせい] / お客様[きゃくさま]）は（detail）==いらっしゃいます / おっしゃいました / ご覧[らん]になりました==。',
   aids:[
    {ja:'いらっしゃいます',meaning:'be / go / come (respectful)'},
    {ja:'おっしゃいました',meaning:'said (respectful)'},
    {ja:'なさいますか',meaning:'will you do…?'},
    {ja:'ご覧[らん]になりましたか',meaning:'have you seen?'},
    {ja:'召[め]し上[あ]がってください',meaning:'please enjoy (eating/drinking)'},
   ],
   placeholder:'Write your special respectful verb sentence…',
   rubric:[
    'Chooses the right special respectful verb and drops r in its polite ます-form (〜います).',
    'Applies it strictly to respected others (never to oneself).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'行く/来る/いる',value:'==いらっしゃる== → ==いらっしゃいます==',isJa:true},
    {key:'する / 言う / くれる',value:'==なさいます== · ==おっしゃいます== · ==くださいます==',isJa:true},
    {key:'見る / 食べる',value:'==ご覧[らん]になる== · ==召[め]し上[あ]がる==',isJa:true},
    {key:'知っている',value:'==ご存[ぞん]じです== (never ご存[ぞん]じしています!)',isJa:true},
   ],
   exceptionTitle:'Drop r in ます & NEVER use for 私!',
   exceptionBody:'Always `いらっしゃいます · おっしゃいます · なさいます · くださいます` (never `〜ります`!), and strictly for respected others!',
   reminder:{ja:'先生[せんせい]は今[いま]、研究室[けんきゅうしつ]に==いらっしゃいます==。',translation:'The professor is in their office right now.'},
   relatedTitle:'Keigo verb family',
   related:[
    {ja:'お〜になる',meaning:'general respectful pattern (G128)'},
    {ja:'Special humble verbs',meaning:'参[まい]る · 伺[うかが]う · 申[もう]す (G132)'},
    {ja:'Formal polite forms',meaning:'ございます · おります (G133)'},
   ],
  },
  practiceLead:'Use special respectful verbs (dropping r in 〜います) for teachers, superiors, or guests, and read the 3 meanings of いらっしゃる from location particles.',
 },

 G131:{
  id:'G131',
  strandLabel:'Interaction & Politeness · Humbling Own Actions (お／ご〜する)',
  meaning:{
   heading:'Humble your own action when it is directed toward a respected recipient.',
   lead:'Now flip the lens to **謙譲語[けんじょうご] (humble language)**! When you offer to carry a guest’s bag, escort a visitor to a meeting room, or email a client, frame your action with ==お + Vます-stem + する== (`お荷物[にもつ]を==お持[も]ちします==`) or ==ご + 漢語[かんご] + する== (`会議室[かいぎしつ]へ==ご案内[あんない]します==`)! Lowering your own action ↓ indirectly **elevates the person you serve ↑**!',
   visual:{
    mode:'perspective',
    actorRole:'Speaker / Own team ↓ (humble)',
    actorJa:'私[わたし]が',
    actorSub:'Lowers own action (謙譲語[けんじょうご])',
    actionJa:'お荷物[にもつ]を==お持[も]ちします==',
    actionLabel:'お + Vます-stem + する (directed at respected party)',
    targetRole:'Respected recipient ↑ (guest / teacher / client)',
    targetJa:'お客様[きゃくさま]・先生[せんせい]',
    targetSub:'Indirectly honored by your humble service',
   },
   breakdownTitle:'Formula breakdown · お + Vます-stem + する ／ ご + 漢語 + する',
   tokens:[
    {ja:'==お== / ==ご==',role:'お (native verb) · ご (漢語[かんご])',literal:'(humble)',focus:true},
    {ja:'持[も]ち · 案内[あんない]',role:'ます-stem (never dictionary!) · 漢語[かんご]',literal:'carry · guide'},
    {ja:'==します==（いたします）',role:'Speaker’s own action ↓',literal:'I do',focus:true},
   ],
   contextSignals:['お持[も]ちします (let me carry that)','お届[とど]けします (I will deliver)','ご案内[あんない]します (I will guide you)','ご連絡[れんらく]します (I will contact you)'],
  },
  formation:{
   heading:'Wrap the ます-stem in お～する, or a 漢語[かんご] noun in ご～する.',
   lead:'The `お` vs `ご` split matches G129 identically: **(1) Native verbs:** take the ます-stem (NEVER dictionary form!) + ==お〜します== (`届[とど]けます → ==お届[とど]けします==`, `手伝[てつだ]います → ==お手伝[てつだ]いします==`, `呼[よ]びます → ==お呼[よ]びします==`); **(2) Kanji compound nouns (`漢語[かんご]`):** ==ご〜します== (`案内[あんない]する → ==ご案内[あんない]します==`, `説明[せつめい]する → ==ご説明[せつめい]します==`, `連絡[れんらく]する → ==ご連絡[れんらく]します==`)! To raise formality even higher, swap `します` → ==いたします== (`ご案内[あんない]いたします`)!',
   chainTitle:'Vます → drop ます → お + stem + します（漢語 → ご + N + します / いたします）',
   chainKind:'transform',
   steps:[
    {form:'持[も]ちます · 届[とど]けます · 案内[あんない]します',label:'MY action toward a guest/superior'},
    {form:'持[も]ち · 届[とど]け · 案内[あんない]',label:'ます-stem / 漢語[かんご] noun'},
    {form:'==お持[も]ちします · お届[とど]けします · ご案内[あんない]します==',label:'Humble form (謙譲語[けんじょうご])!',focus:true},
   ],
   tables:[
    {
     heading:'Essential service & email phrases using お／ご〜する',
     headers:['Type','Example sentence','Meaning'],
     rows:[
      {
       cells:['==お== + Vます-stem + する','重[おも]そうですね。私[わたし]が==お持[も]ちします==。','That looks heavy. Let me carry it for you.'],
       jaCols:[1],
       badge:{text:'Native verb (お)',tone:'mint'},
      },
      {
       cells:['==ご== + 漢語[かんご] + する','ただいま会議室[かいぎしつ]へ==ご案内[あんない]します==。','I’ll show you to the meeting room right now.'],
       jaCols:[1],
       badge:{text:'漢語[かんご] (ご)',tone:'sky'},
      },
      {
       cells:['Extra formal (+ ==いたします==)','詳細[しょうさい]は明日[あした]メールで==ご連絡[れんらく]いたします==。','I will contact you by email tomorrow with the details.'],
       jaCols:[1],
       badge:{text:'〜いたします',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Mandatory rule: there MUST be a respected recipient!** You can say `お客様[きゃくさま]を駅[えき]まで==お送[おく]りします==` (the guest receives your ride), but **NEVER** use it for purely personal actions (`今朝[けさ]七時[しちじ]にお起[お]きしました` × — who are you honoring by waking up?!)!',
   qa:[
    {speaker:'A',ja:'すみません、新[あたら]しいカタログはどこにありますか。',translation:'Excuse me, where can I find the new catalog?'},
    {speaker:'B',ja:'ただいまこちらへ==お持[も]ちします==ので、少々[しょうしょう]お待[ま]ちください。',translation:'I’ll bring one right over to you now, so please wait just a moment.'},
   ],
  },
  examples:{
   heading:'Instantly makes offering help to a teacher/guest, hosting visitors, and writing Japanese business emails sound poised.',
   lead:'Quick anti-confusion tip with G128 (`お〜になる`): ending in **する / します** ALWAYS means **I do it** (`お送[おく]りします` = I send it to you), whereas **になる** means **YOU do it**!',
   sentence:{
    label:'Sentence · Offering to carry papers for a teacher',
    ja:'資料[しりょう]がたくさんありますね。教室[きょうしつ]まで==お運[はこ]びします==。',
    translation:'You have so many handouts—let me carry them to the classroom for you.',
    note:'運[はこ]びます → お + 運[はこ]び + します (speaker’s action directed to the teacher).',
   },
   dialogue:{
    label:'Dialogue · Receptionist escorting a visiting client',
    turns:[
     {speaker:'A',ja:'お待[ま]たせいたしました。応接室[おうせつしつ]へ==ご案内[あんない]いたします==。',translation:'Thank you for waiting. Right this way—I’ll guide you to the reception room.'},
     {speaker:'B',ja:'ありがとうございます。よろしくお願[ねが]いします。',translation:'Thank you very much.'},
    ],
    note:'ご案内[あんない]いたします elevates ご案内[あんない]します to formal business/hotel polish.',
   },
   reading:{
    label:'Short reading · Order confirmation email from an online store',
    ja:'このたびはご注文[ちゅうもん]いただき、ありがとうございます。ご注文[ちゅうもん]の商品[しょうひん]は、明日[あした]の午前中[ごぜんちゅう]にお宅[たく]へ==お届[とど]けします==。発送[はっそう]が終[お]わりましたら、改[あらた]めてメールで==ご連絡[れんらく]いたします==。今後[こんご]ともよろしくお願[ねが]いいたします。',
    translation:'Thank you for your order. We will deliver the item you ordered to your home tomorrow morning. Once shipment is complete, we will contact you again by email. We look forward to serving you again.',
    note:'お届[とど]けします (native verb) and ご連絡[れんらく]いたします (漢語[かんご]) are the gold standard of Japanese customer care.',
   },
   comparison:{
    heading:'Comparison · お／ご〜する (G131 · Self ↓) vs お／ご〜になる (G128 · Others ↑)',
    columns:[
     {label:'お／ご〜する (謙譲語[けんじょうご] · G131)',tone:'mint'},
     {label:'お／ご〜になる (尊敬語[そんけいご] · G128)',tone:'sky'},
    ],
    rows:[
     {aspect:'Actor',cells:['**Me / Our side ↓**','**Guest / Teacher / Superior ↑**']},
     {aspect:'Condition',cells:['Action **must involve a respected recipient**','Others only (not 1-mora/する/来[く]る)']},
     {aspect:'送[おく]る',ja:true,cells:['私[わたし]がメールを==お送[おく]りします==。','先生[せんせい]がメールを==お送[おく]りになりました==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use the ます-stem after お (お届けします), NEVER dictionary form (お届けるします)!',
     wrong:'明日[あした]までに資料[しりょう]をお届[とど]けるします。',
     right:'明日[あした]までに資料[しりょう]を==お届[とど]けします==。',
     reason:'The ます-stem of `届[とど]ける` is **届[とど]け**—always write **お届[とど]けします**, dropping `る`!',
    },
    {
     kind:'boundary',
     badge:'Do not use お〜する for private actions with no respected recipient!',
     wrong:'きのうの夜[よる]、早[はや]くお帰[かえ]りしました。',
     right:'きのうの夜[よる]、早[はや]く==帰[かえ]りました==。',
     reason:'Going home on your own doesn’t serve a respected recipient—`お帰[かえ]りしました` is incorrect! Simply say `帰[かえ]りました`.',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 lines offering help or service to a guest, teacher, or client using お＋Vます-stem＋します or ご＋漢語[かんご]＋します!',
   prompt:'Write 1–2 sentences—ensure your action is directed toward a respected recipient!',
   starter:'（object / place）を==お==（Vます-stem）==します==。／==ご==（漢語[かんご]）==します==。',
   aids:[
    {ja:'お持[も]ちします',meaning:'let me carry it'},
    {ja:'お届[とど]けします',meaning:'I will deliver it'},
    {ja:'お手伝[てつだ]いします',meaning:'let me help you'},
    {ja:'ご案内[あんない]します',meaning:'I will guide you'},
    {ja:'ご連絡[れんらく]します',meaning:'I will contact you'},
   ],
   placeholder:'Write your humble お／ご〜する sentence…',
   rubric:[
    'Uses the ます-stem after お and ご + 漢語[かんご] before します / いたします.',
    'Clearly targets a respected recipient.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Native verbs',value:'==お== + Vます-stem + ==する / します== (`お持[も]ちします`)',isJa:true},
    {key:'漢語',value:'==ご== + 漢語[かんご] + ==する / します== (`ご案内[あんない]します`)',isJa:true},
    {key:'More formal',value:'Swap します → ==いたします== (`ご連絡[れんらく]いたします`)',isJa:true},
    {key:'Requirement',value:'**MY** action directed toward a **respected recipient**!'},
   ],
   exceptionTitle:'Needs a recipient & check お vs ご!',
   exceptionBody:'Never use for personal habits (`お起[お]きしました` ×)! Use `お` for native verbs (`お送[おく]りします`) and `ご` for 漢語[かんご] (`ご説明[せつめい]します`).',
   reminder:{ja:'会場[かいじょう]まで私[わたし]が==ご案内[あんない]します==。',translation:'I will guide you to the venue.'},
   relatedTitle:'Humble keigo (謙譲語[けんじょうご]) family',
   related:[
    {ja:'Special humble verbs',meaning:'参[まい]る · 伺[うかが]う · 拝見[はいけん]する (G132)'},
    {ja:'お〜になる',meaning:'respectful for others (G128)'},
    {ja:'〜させていただく',meaning:'humble with permission (G125)'},
   ],
  },
  practiceLead:'Use お＋Vます-stem＋する (native verbs) or ご＋漢語[かんご]＋する to humble your own action directed toward a respected person.',
 },

 G132:{
  id:'G132',
  strandLabel:'Interaction & Politeness · Special Humble Verbs (参る・伺う・申す)',
  meaning:{
   heading:'Humble your own core actions using dedicated special humble verbs.',
   lead:'The exact mirror image of G130! When **YOU** (never the guest!) go, visit, ask, state your name, look at a superior’s document, or receive something, swap the everyday verb for these 6 dedicated humble verbs (謙譲語[けんじょうご]): ==参[まい]る==, ==伺[うかが]う==, ==申[もう]す==, ==拝見[はいけん]する==, ==いたす==, and ==いただく==!',
   visual:{
    mode:'perspective',
    actorRole:'Self / Own company ↓',
    actorJa:'私[わたし]は（こちらから）',
    actorSub:'STRICTLY for your own or your team’s actions!',
    actionJa:'明日[あした]==伺[うかが]います== · ==拝見[はいけん]しました==',
    actionLabel:'Special humble verbs (謙譲語[けんじょうご] ↓)',
    targetRole:'Respected party ↑',
    targetJa:'先生[せんせい]・お客様[きゃくさま]・御社[おんしゃ]',
    targetSub:'Destination of your visit, question, or document’s owner',
   },
   breakdownTitle:'6 Must-Know Special Humble Verbs (STRICTLY for yourself ↓)',
   tokens:[
    {ja:'==参[まい]る== · ==伺[うかが]う==',role:'行[い]く / 来[く]る · 訪[たず]ねる / 聞[き]く',literal:'go/come · visit/ask',focus:true},
    {ja:'==申[もう]す== · ==拝見[はいけん]する==',role:'言[い]う · 見[み]る',literal:'be named/say · view/read',focus:true},
    {ja:'==いたす== · ==いただく==',role:'する · もらう / 食[た]べる / 飲[の]む',literal:'do · receive/eat',focus:true},
   ],
   contextSignals:['〜と申[もう]します (my name is…)','明日[あした]伺[うかが]います (I’ll visit)','拝見[はいけん]しました (I read/saw it)','いたします (I’ll do) · いただきます'],
  },
  formation:{
   heading:'Replace everyday verbs with special humble forms like 参[まい]る and 伺[うかが]う.',
   lead:'Notice how JLPT N4 distinguishes the two humble “go” verbs: ==参[まい]ります== is general humble **go/come anywhere** (`今[いま]すぐ参[まい]ります`, `東京[とうきょう]から参[まい]りました`), whereas ==伺[うかが]います== is specifically for **visiting a respected person’s place** (`明日[あした]、御社[おんしゃ]に伺[うかが]います`) OR **asking/hearing from a respected person** (`少[すこ]し伺[うかが]いたいことがあります`)!',
   chainTitle:'Everyday verb (MY action ↓) → Swap directly to special humble verb',
   chainKind:'transform',
   steps:[
    {form:'行[い]く/来[く]る · 聞[き]く/訪[たず]ねる · 言[い]う',label:'Own everyday action'},
    {form:'見[み]る · する · もらう/食[た]べる',label:'Own everyday action'},
    {form:'==参[まい]る · 伺[うかが]う · 申[もう]す · 拝見[はいけん]する · いたす · いただく==',label:'Special humble verbs (謙譲語[けんじょうご])',focus:true},
   ],
   tables:[
    {
     heading:'6 Essential Special Humble Verb Pairs for JLPT N4',
     headers:['Everyday verb','Humble verb (謙譲語[けんじょうご])','Example sentence'],
     rows:[
      {
       cells:['行[い]く / 来[く]る','==参[まい]る==（参[まい]ります）','はじめまして。大阪[おおさか]から==参[まい]りました==。'],
       jaCols:[0,1,2],
       badge:{text:'Go/Come',tone:'mint'},
      },
      {
       cells:['訪[たず]ねる / 聞[き]く','==伺[うかが]う==（伺[うかが]います）','明日[あした]十時[じゅうじ]に御社[おんしゃ]へ==伺[うかが]います==。'],
       jaCols:[0,1,2],
       badge:{text:'Visit/Ask',tone:'sky'},
      },
      {
       cells:['言[い]う','==申[もう]す==（申[もう]します）','私[わたし]、田中[たなか]と==申[もう]します==。'],
       jaCols:[0,1,2],
       badge:{text:'Self-intro!',tone:'mint'},
      },
      {
       cells:['見[み]る','==拝見[はいけん]する==（拝見[はいけん]します）','いただいた資料[しりょう]を==拝見[はいけん]しました==。'],
       jaCols:[0,1,2],
       badge:{text:'Not お見[み]する!',tone:'sand'},
      },
      {
       cells:['する','==いたす==（いたします）','すぐ準備[じゅんび]==いたします==。'],
       jaCols:[0,1,2],
      },
      {
       cells:['もらう / 食[た]べる / 飲[の]む','==いただく==（いただきます）','おいしく==いただきました==。'],
       jaCols:[0,1,2],
      },
     ],
    },
   ],
   constraintNote:'**NEVER reverse the direction of respect!** Applying `参[まい]る`, `申[もう]す`, or `拝見[はいけん]する` to a **teacher, boss, or guest** (`先生[せんせい]が申[もう]しました` ×) accidentally lowers them and sounds rude! For their actions, use G130’s special respectful verbs (`先生[せんせい]が==おっしゃいました==`)! And never invent `お見[み]する`—always use **拝見[はいけん]する**!',
   qa:[
    {speaker:'A',ja:'はじめまして。山田[やまだ]と==申[もう]します==。京都[きょうと]から==参[まい]りました==。',translation:'Pleased to meet you. My name is Yamada, and I came from Kyoto.'},
    {speaker:'B',ja:'遠[とお]くからありがとうございます。お送[おく]りいただいたメール、先[さき]ほど==拝見[はいけん]いたしました==。',translation:'Thank you for coming all this way. I read the email you sent just earlier.'},
   ],
  },
  examples:{
   heading:'Your toolkit for job interviews, client visits, office phone calls, and polished business emails.',
   lead:'Keep this graceful question opener in your pocket: **少[すこ]し**==伺[うかが]いたい==**のですが…** (“There is something I’d like to ask you…”)—effortlessly polite!',
   sentence:{
    label:'Sentence · Confirming you read a client’s document',
    ja:'先[さき]ほどお送[おく]りいただいた資料[しりょう]を、さっそく==拝見[はいけん]しました==。',
    translation:'I immediately looked over the document you just sent me.',
    note:'見[み]る / 読[よ]む for a respected party’s document → 拝見[はいけん]しました (never お見[み]しました!).',
   },
   dialogue:{
    label:'Dialogue · Scheduling a client visit over the phone',
    turns:[
     {speaker:'A',ja:'明日[あした]の午後[ごご]二時[にじ]に、そちらへ==伺[うかが]っても==よろしいでしょうか。',translation:'Would it be alright if I visited your office tomorrow at 2 p.m.?'},
     {speaker:'B',ja:'はい、お待[ま]ちしております。気[き]をつけてお越[こ]しください。',translation:'Yes, we look forward to seeing you. Please have a safe trip.'},
    ],
    note:'伺[うかが]う (visiting a client) pairs naturally with お待[ま]ちしております (we await you).',
   },
   reading:{
    label:'Short reading · Formal reply confirming a job interview',
    ja:'人事部[じんじぶ]の佐藤[さとう]様[さま]。いつもお世話[せわ]になっております。鈴木[すずき]と==申[もう]します==。面接[めんせつ]のご連絡[れんらく]を==いただき==、ありがとうございます。ご指定[してい]の日時[にちじ]に、必[かなら]ず御社[おんしゃ]へ==伺[うかが]います==。当日[とうじつ]はよろしくお願[ねが]い==いたします==。',
    translation:'Dear Sato-sama of Human Resources, Thank you for your continued assistance. My name is Suzuki. Thank you very much for reaching out regarding the interview. I will certainly visit your company at the designated date and time. I look forward to meeting you then.',
    note:'申[もう]します, いただき, 伺[うかが]います, and いたします create an authentic, workplace-ready Japanese email!',
   },
   comparison:{
    heading:'Comparison · 参[まい]る (General humble go/come) vs 伺[うかが]う (Visit/ask respected person)',
    columns:[
     {label:'参[まい]る (General)',tone:'mint'},
     {label:'伺[うかが]う (To respected party)',tone:'sky'},
    ],
    rows:[
     {aspect:'Use',cells:['Humble go/come **anywhere** (even train announcements!)','**Visiting a respected person’s home/office**, or **asking/hearing** from them']},
     {aspect:'Example',ja:true,cells:['大阪[おおさか]から==参[まい]りました==。','先生[せんせい]のお宅[たく]へ==伺[うかが]います==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'NEVER use 申す・参る・拝見する for a teacher’s or guest’s actions!',
     wrong:'先生[せんせい]は来週[らいしゅう]アメリカへ参[まい]ります。',
     right:'先生[せんせい]は来週[らいしゅう]アメリカへ==いらっしゃいます==。',
     reason:'`参[まい]る` lowers the actor—using it for your teacher flips respect upside down! Use special respectful **いらっしゃいます** (G130)!',
    },
    {
     kind:'boundary',
     badge:'Never invent お見する—use the special humble verb 拝見する!',
     wrong:'先生[せんせい]の新[あたら]しい本[ほん]をお見[み]しました。',
     right:'先生[せんせい]の新[あたら]しい本[ほん]を==拝見[はいけん]しました==。',
     reason:'Because `見[み]る` has a dedicated humble verb, use **拝見[はいけん]しました** (never ungrammatical `お見[み]しました`)!',
    },
   ],
  },
  writing:{
   heading:'Write 2 self-introduction or formal visit lines using special humble verbs (申[もう]します / 参[まい]りました / 伺[うかが]います / 拝見[はいけん]しました)!',
   prompt:'Write 1–2 sentences—STRICTLY for your own actions (never a teacher’s or guest’s)!',
   starter:'（name）と==申[もう]します==。（detail）==伺[うかが]います / 拝見[はいけん]しました==。',
   aids:[
    {ja:'〜と申[もう]します',meaning:'my name is…'},
    {ja:'〜から参[まい]りました',meaning:'I came from…'},
    {ja:'明日[あした]伺[うかが]います',meaning:'I will visit tomorrow'},
    {ja:'拝見[はいけん]しました',meaning:'I read/viewed it'},
    {ja:'よろしくお願[ねが]いいたします',meaning:'thank you in advance'},
   ],
   placeholder:'Write your special humble verb sentence…',
   rubric:[
    'Selects the right special humble verb (参[まい]る vs 伺[うかが]う, 拝見[はいけん]する, 申[もう]す, いたす, いただく).',
    'Applies it strictly to the speaker’s own or team’s actions.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'行く/来る',value:'==参[まい]る== (general) · ==伺[うかが]う== (visit respected party)',isJa:true},
    {key:'聞く / 言う',value:'==伺[うかが]う== (ask/hear) · ==申[もう]す== (be named/say)',isJa:true},
    {key:'見る / する',value:'==拝見[はいけん]する== (not お見[み]する!) · ==いたす==',isJa:true},
    {key:'もらう/食べる',value:'==いただく== (`いただきました`)',isJa:true},
   ],
   exceptionTitle:'Never flip the direction of respect!',
   exceptionBody:'These verbs are STRICTLY for **yourself / your own company ↓**. For teachers, bosses, or guests, use **いらっしゃいます · おっしゃいます · ご覧[らん]になる** (G130)!',
   reminder:{ja:'はじめまして、田中[たなか]と==申[もう]します==。明日[あした]十時[じゅうじ]に==伺[うかが]います==。',translation:'Pleased to meet you, my name is Tanaka. I will visit at ten tomorrow.'},
   relatedTitle:'Keigo verb family',
   related:[
    {ja:'Special respectful verbs',meaning:'いらっしゃる · おっしゃる (G130)'},
    {ja:'お／ご〜する',meaning:'general humble pattern (G131)'},
    {ja:'Formal polite forms',meaning:'ございます · でございます · おります (G133)'},
   ],
  },
  practiceLead:'Use 参[まい]る, 伺[うかが]う, 申[もう]す, 拝見[はいけん]する, いたす, and いただく strictly to humble your own actions—never for respected others.',
 },

 G133:{
  id:'G133',
  strandLabel:'Interaction & Politeness · Formal Polite Expressions (ございます・おります)',
  meaning:{
   heading:'Elevate everyday polite expressions into formal office and hospitality register.',
   lead:'Pick up a business phone or step into a Japanese hotel and everyday politeness shifts up a gear: `あります` becomes ==ございます==, `〜です` becomes ==〜でございます==, `います` (for your own side) becomes ==おります==, and `いいですか` becomes ==よろしいでしょうか==! Knowing each one’s exact job makes your formal Japanese sound crisp and trustworthy!',
   beforeAfter:{
    beforeLabel:'Everyday polite Japanese (です / あります / います)',
    beforeText:'お問[と]い合[あ]わせの部屋[へや]は二階[にかい]にあります。',
    beforeIsJapanese:true,
    beforeSub:'The room you asked about is on the second floor.',
    afterLabel:'Formal polite reception / hospitality register (ございます)',
    afterJa:'お問[と]い合[あ]わせの部屋[へや]は二階[にかい]に==ございます==。',
    afterSub:'The room you inquired about is located on the second floor (formal polite).',
   },
   breakdownTitle:'5 Formal Polite Upgrades (丁重語・丁寧語)',
   tokens:[
    {ja:'ある → ==ございます== · です → ==でございます==',role:'Existence of things · Identification',literal:'exists · is',focus:true},
    {ja:'いる（own side） → ==おります==',role:'Presence of self / own staff ↓',literal:'be present / -ing',focus:true},
    {ja:'いいですか → ==よろしいでしょうか==',role:'Ultra-polite confirmation',literal:'would that be alright?',focus:true},
   ],
   contextSignals:['Nがございます (there is N)','Nでございます (is N)','おります (ONLY own side!)','よろしいでしょうか (would that be fine?)'],
  },
  formation:{
   heading:'Swap ある, です, いる, and いいですか for ございます, でございます, おります, and よろしいでしょうか.',
   lead:'They sound similar at first, yet their roles never overlap: **(1) **==Nがございます== = “**there is** N” (formal `あります` for objects, rooms, time, questions); **(2) **==Nでございます== = “**is** N” (formal `です` for introducing names, companies, or items); **(3) **==おります== = humble `います` **strictly for yourself or your own team** (also forms `〜ております`!).',
   chainTitle:'ある → ございます · です → でございます · いる（self）→ おります · いいですか → よろしいでしょうか',
   chainKind:'transform',
   steps:[
    {form:'あります · です · います（self）',label:'Everyday polite'},
    {form:'します · いいですか',label:'Everyday polite'},
    {form:'==ございます · でございます · おります · いたします · よろしいでしょうか==',label:'Formal polite (reception / hotel / office)!',focus:true},
   ],
   tables:[
    {
     heading:'5 Essential Formal Polite Expressions for JLPT N4',
     headers:['Everyday → Formal','Exact role','Example sentence'],
     rows:[
      {
       cells:['ある → ==ございます==','Existence of objects / abstract things','お手洗[てあら]いは突[つ]き当[あ]たりに==ございます==。'],
       jaCols:[0,2],
       badge:{text:'Exists (ある)',tone:'mint'},
      },
      {
       cells:['です → ==でございます==','Identifying / introducing','はい、さくらホテル==でございます==。'],
       jaCols:[0,2],
       badge:{text:'Is (です)',tone:'sky'},
      },
      {
       cells:['いる → ==おります==','Presence of **own side** (`〜ております`)','田中[たなか]はただいま席[せき]を外[はず]して==おります==。'],
       jaCols:[0,2],
       badge:{text:'Own side only!',tone:'sand'},
      },
      {
       cells:['する → ==いたします==','Own formal action','こちらで準備[じゅんび]==いたします==。'],
       jaCols:[0,2],
       badge:{text:'Own action',tone:'mint'},
      },
      {
       cells:['いいですか → ==よろしいでしょうか==','Very polite confirmation','お会計[かいけい]はご一緒[いっしょ]で==よろしいでしょうか==。'],
       jaCols:[0,2],
       badge:{text:'Polite check',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**#1 phone & reception pitfall (`おります` vs `いらっしゃいます`):** **おります** is strictly for **yourself or your company’s staff (`ウチ`)**! When asking about a **guest, client, or outside superior**, you MUST use **いらっしゃいますか** (`佐藤[さとう]様[さま]はいらっしゃいますか` ✓, NEVER `おりますか` ×)!',
   qa:[
    {speaker:'A',ja:'お電話[でんわ]ありがとうございます。青空[あおぞら]旅行[りょこう]==でございます==。',translation:'Thank you for calling. This is Aozora Travel.'},
    {speaker:'B',ja:'お世話[せわ]になって==おります==。予約[よやく]の件[けん]で少[すこ]し確認[かくにん]したいことが==ございます==。',translation:'Thank you for your assistance. There is something I’d like to confirm regarding my reservation.'},
   ],
  },
  examples:{
   heading:'Unlocks store announcements, hotels, flights, receptions, and professional phone calls across Japan.',
   lead:'Listen for this everyday checkout favorite across Japan: **以上[いじょう]で**==よろしいでしょうか== (“Will that be all for you?”)!',
   sentence:{
    label:'Sentence · Inviting questions at the end of a talk',
    ja:'ここまでで、何[なに]かご質問[しつもん]は==ございます==か。',
    translation:'So far, are there any questions?',
    note:'質問[しつもん]がありますか → ご質問[しつもん]はございますか (formal polite for abstract things).',
   },
   dialogue:{
    label:'Dialogue · Taking an order at a nice café',
    turns:[
     {speaker:'A',ja:'ご注文[ちゅうもん]はホットコーヒーお一[ひと]つで==よろしいでしょうか==。',translation:'Would one hot coffee be everything for your order?'},
     {speaker:'B',ja:'はい、それでお願[ねが]いします。あと、お手洗[てあら]いはどちらに==ございます==か。',translation:'Yes, please. Also, where is the restroom located?'},
    ],
    note:'よろしいでしょうか (polite confirmation) and どちらにございますか (formal location inquiry).',
   },
   reading:{
    label:'Short reading · Information desk staff at a department store',
    ja:'いらっしゃいませ。こちらが三階[さんがい]の案内[あんない]カウンター==でございます==。お探[さが]しの時計[とけい]売[う]り場[ば]は、エスカレーターを上[あ]がって右手[みぎて]に==ございます==。担当[たんとう]のスタッフも売[う]り場[ば]に==おります==ので、どうぞお気軽[きがる]にお尋[たず]ねください。他[ほか]に何[なに]かご用件[ようけん]は==ございます==か。',
    translation:'Welcome. This is the third-floor information counter. The watch department you’re looking for is on your right at the top of the escalator. Our staff in charge are also at the counter, so please feel free to ask them anything. Is there anything else I may help you with?',
    note:'Cleanly separates でございます (identification), ございます (location/needs), and おります (our own staff!).',
   },
   comparison:{
    heading:'Comparison · Nがございます vs Nでございます vs おります',
    columns:[
     {label:'Nがございます',tone:'mint'},
     {label:'Nでございます',tone:'sky'},
     {label:'おります',tone:'sand'},
    ],
    rows:[
     {aspect:'Everyday match',cells:['**Nがあります** (there is N)','**Nです** (is N)','**います** (own side is present)']},
     {aspect:'Example',ja:true,cells:['駐車場[ちゅうしゃじょう]が==ございます==。','こちらが入口[いりぐち]==でございます==。','私[わたし]は東京[とうきょう]に住[す]んで==おります==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'NEVER use おります for a guest or client—use いらっしゃいます!',
     wrong:'お客様[きゃくさま]、もう会議室[かいぎしつ]におりますか。',
     right:'お客様[きゃくさま]、もう会議室[かいぎしつ]に==いらっしゃいます==か。',
     reason:'`おります` humbles **your own side** (`私[わたし]` / your colleagues). A guest’s presence requires respectful **いらっしゃいます**!',
    },
    {
     kind:'boundary',
     badge:'Distinguish Nがございます (“there is N”) from Nでございます (“is N”)!',
     wrong:'もしもし、私[わたし]、田中[たなか]がございます。',
     right:'もしもし、私[わたし]、田中[たなか]==でございます==。',
     reason:'`田中[たなか]がございます` literally sounds like “a Tanaka exists here”! For identifying yourself (`田中[たなか]です`), always use **でございます**!',
    },
   ],
  },
  writing:{
   heading:'Write 2 reception or business phone lines using ございます, でございます, おります, or よろしいでしょうか!',
   prompt:'Write 1–2 sentences—keep ございます (exists), でございます (is), and おります (own side only!) distinct.',
   starter:'（name / place）==でございます==。（thing）は（location）に==ございます==。',
   aids:[
    {ja:'〜でございます',meaning:'is… (formal polite)'},
    {ja:'〜にございます',meaning:'is located at… (thing)'},
    {ja:'お待[ま]ちしております',meaning:'we are awaiting you'},
    {ja:'〜いたします',meaning:'I/we will do'},
    {ja:'よろしいでしょうか',meaning:'would that be alright?'},
   ],
   placeholder:'Write your formal polite expression…',
   rubric:[
    'Distinguishes Nがございます (existence) from Nでございます (identification).',
    'Uses おります strictly for one’s own side and よろしいでしょうか for polite confirmation.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'ある → Exists',value:'Nが==ございます== (`駐車場[ちゅうしゃじょう]がございます`)',isJa:true},
    {key:'です → Is',value:'N==でございます== (`田中[たなか]でございます`)',isJa:true},
    {key:'いる (own side)',value:'==おります== · `〜ております` (NEVER for guests!)',isJa:true},
    {key:'する / いい?',value:'==いたします== · ==よろしいでしょうか==',isJa:true},
   ],
   exceptionTitle:'Check ございます vs でございます & おります vs いらっしゃいます!',
   exceptionBody:'`ございます` = exists (`ある`), `でございます` = is (`です`), `おります` = our staff (`いる`), `いらっしゃいます` = guest (`いる`)!',
   reminder:{ja:'ご不明[ふめい]な点[てん]は==ございます==か。こちらで==よろしいでしょうか==。',translation:'Are there any unclear points? Would this be alright?'},
   relatedTitle:'Keigo & formal politeness family',
   related:[
    {ja:'Special respectful verbs',meaning:'いらっしゃる · おっしゃる (G130)'},
    {ja:'Special humble verbs',meaning:'参[まい]る · 伺[うかが]う · 申[もう]す (G132)'},
    {ja:'〜ていただけませんか',meaning:'polite request for help (G139)'},
   ],
  },
  practiceLead:'Keep ございます (exists), でございます (is), おります (own side’s presence), いたします (own action), and よろしいでしょうか (polite confirmation) strictly in their roles.',
 },
};
