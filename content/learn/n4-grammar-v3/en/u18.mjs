export default {
 G120:{
  id:'G120',
  strandLabel:'Verb Forms & Voice · Building the Causative Form (使役形)',
  meaning:{
   heading:'Convert verbs into the causative form to express making or letting someone act.',
   lead:'How do you say “make someone write” or “let a child play”? Rather than adding a separate verb in front, Japanese transforms the verb ending itself into ==使役形[しえきけい]== (`〜せる / 〜させる`)! Just like the passive, once built, **EVERY causative verb conjugates like a Group 2 (ichidan) verb** (`〜せます / 〜せない / 〜せた`)!',
   beforeAfter:{
    beforeLabel:'Plain sentence (subject acts directly)',
    beforeText:'子[こ]どもが野菜[やさい]を食[た]べます。',
    beforeIsJapanese:true,
    beforeSub:'The child eats vegetables.',
    afterLabel:'Causative form (subject makes/lets someone act · 使役形)',
    afterJa:'母[はは]は子[こ]どもに野菜[やさい]を==食[た]べさせます==。',
    afterSub:'Mom makes the child eat vegetables.',
   },
   breakdownTitle:'Formation map · Dictionary V → 使役形 (all become Group 2!)',
   tokens:[
    {ja:'書[か]く → ==書[か]かせる==',role:'Group 1 (あ-row + せる)',literal:'make/let write',focus:true},
    {ja:'食[た]べる → ==食[た]べさせる==',role:'Group 2 (drop る + させる)',literal:'make/let eat',focus:true},
    {ja:'する → ==させる== · 来[く]る → ==来[こ]させる==',role:'Group 3 (memorize!)',literal:'make do · make come',focus:true},
   ],
   contextSignals:['Group 1: あ-row＋せる (う→わ!)','Group 2: る → させる','する → させる','来[く]る → 来[こ]させる'],
  },
  formation:{
   heading:'Change the verb ending to ～せる or ～させる.',
   lead:'This mirrors the passive (G113) cleanly—simply swap `れる` for ==せる== and `られる` for ==させる==: **(1) Group 1**: あ-row + ==せる== (bare `う` turns to ==わ==: `買[か]う → 買[か]==わせる==`, `使[つか]う → 使[つか]==わせる==`); **(2) Group 2**: drop `る` + ==させる== (`見[み]る → 見[み]==させる==`); **(3) Group 3**: `する → ==させる==`, `来[く]る → ==来[こ]させる==`!',
   chainTitle:'Dictionary V → Apply Group 1 / 2 / 3 rule → 使役形 (conjugates like Group 2)',
   chainKind:'transform',
   steps:[
    {form:'書[か]く · 買[か]う · 読[よ]む',label:'Group 1 → あ-row + せる (う → わ!)'},
    {form:'食[た]べる · 見[み]る · 覚[おぼ]える',label:'Group 2 → drop る + させる'},
    {form:'==書[か]かせる · 買[か]わせる · 見[み]させる · させる · 来[こ]させる==',label:'Complete 使役形[しえきけい]',focus:true},
   ],
   tables:[
    {
     heading:'Complete 使役形[しえきけい] conjugation table (Groups 1, 2, 3)',
     headers:['Verb group','Dictionary → Causative','Polite form (ます)'],
     rows:[
      {
       cells:['Group 1 (regular)','書[か]く → ==書[か]かせる== · 読[よ]む → ==読[よ]ませる==','書[か]かせます · 読[よ]ませます'],
       jaCols:[1,2],
       badge:{text:'あ-row＋せる',tone:'mint'},
      },
      {
       cells:['Group 1 (ends in う!)','買[か]う → ==買[か]わせる== · 使[つか]う → ==使[つか]わせる==','買[か]わせます · 使[つか]わせます'],
       jaCols:[1,2],
       badge:{text:'う → わ!',tone:'sand'},
      },
      {
       cells:['Group 2 (ichidan)','見[み]る → ==見[み]させる== · 食[た]べる → ==食[た]べさせる==','見[み]させます · 食[た]べさせます'],
       jaCols:[1,2],
       badge:{text:'る → させる',tone:'sky'},
      },
      {
       cells:['Group 3 (irregular)','する → ==させる== · 来[く]る → ==来[こ]させる==','させます · 来[こ]させます'],
       jaCols:[1,2],
       badge:{text:'Memorize!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Never mix up Causative (`せる / させる`) and Passive (`れる / られる`)!** Both use the あ-row in Group 1, differing by just one consonant: **書[か]かせる** = causative (“make/let write”), while **書[か]かれる** = passive (“be written”). Remember too that `使役形[しえきけい]` covers **two meanings**: **letting (G121)** and **making/assigning (G122)**!',
   qa:[
    {speaker:'A',ja:'新[あたら]しいアルバイトの人[ひと]には、まず何[なに]を覚[おぼ]えてもらいますか。',translation:'What will you have the new part-timer learn first?'},
    {speaker:'B',ja:'最初[さいしょ]にレジの使[つか]い方[かた]を==覚[おぼ]えさせます==。',translation:'First I’ll have them learn how to use the cash register.'},
   ],
  },
  examples:{
   heading:'The master key to all of Unit 18—unlocking permission, assigning tasks, `〜させてください`, and `〜させていただく`!',
   lead:'Drill all three groups—especially high-frequency gems like `使[つか]う → 使[つか]わせる`, `待[ま]つ → 待[ま]たせる` (“keep waiting”), and `来[く]る → 来[こ]させる`!',
   sentence:{
    label:'Sentence · Apologizing for keeping someone waiting',
    ja:'道[みち]が込[こ]んでいて、長[なが]い間[あいだ]==お待[ま]たせして==すみませんでした。',
    translation:'I’m so sorry for keeping you waiting a long time—traffic was heavy.',
    note:'待[ま]つ (Group 1) → 待[ま]たせる (“make wait”) → polite お待[ま]たせしました is heard everywhere in Japan!',
   },
   dialogue:{
    label:'Dialogue · Talking about kids’ chores at home',
    turns:[
     {speaker:'A',ja:'お宅[たく]では、お子[こ]さんに家[いえ]の手伝[てつだ]いを==させています==か。',translation:'At your house, do you have your child help with chores?'},
     {speaker:'B',ja:'ええ、毎日[まいにち]自分[じぶん]のお茶碗[ちゃわん]だけは==洗[あら]わせています==よ。',translation:'Yes, every day I have them wash at least their own rice bowl.'},
    ],
    note:'する → させる (`させています`) and 洗[あら]う → 洗[あら]わせる (`洗[あら]わせています`, う→わ!).',
   },
   reading:{
    label:'Short reading · A favorite Japanese teacher’s classroom style',
    ja:'私[わたし]の日本語[にほんご]の先生[せんせい]は、授業[じゅぎょう]でいつも学生[がくせい]にたくさん==話[はな]させます==。間違[まちが]えても怒[おこ]らないで、自分[じぶん]で答[こた]えを==考[かんが]えさせて==くれるので、みんな自信[じしん]がつきました。次[つぎ]の授業[じゅぎょう]では、好[す]きなテーマで発表[はっぴょう]==させる==予定[よてい]だそうです。',
    translation:'My Japanese teacher always gets students talking a lot in class. Even when we make mistakes, she never gets angry and lets us think through the answers ourselves, so everyone gained confidence. In the next class, she plans to have us present on a topic of our choice.',
    note:'話[はな]させます (Group 1), 考[かんが]えさせて (Group 2), and 発表[はっぴょう]させる (Group 3) in one short passage!',
   },
   comparison:{
    heading:'Comparison · 使役形[しえきけい] (Causative) vs 受身形[うけみけい] (Passive)',
    columns:[
     {label:'使役形[しえきけい] (Causative · せる/させる)',tone:'mint'},
     {label:'受身形[うけみけい] (Passive · れる/られる)',tone:'sky'},
    ],
    rows:[
     {aspect:'Ending',cells:['Group 1 **〜せる** · Group 2 **〜させる**','Group 1 **〜れる** · Group 2 **〜られる**']},
     {aspect:'Core meaning',cells:['**Make / have / let** someone else V','**Be V-ed** (receive someone else’s action)']},
     {aspect:'書[か]く / 来[く]る',ja:true,cells:['==書[か]かせる== · ==来[こ]させる==','==書[か]かれる== · ==来[こ]られる==']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Group 1 verbs ending in う turn into わ (never あ!) before せる!',
     wrong:'子[こ]どもに新[あたら]しい辞書[じしょ]を使[つか]あせました。',
     right:'子[こ]どもに新[あたら]しい辞書[じしょ]を==使[つか]わせました==。',
     reason:'Just like passive and negative forms, `使[つか]う / 買[か]う / 言[い]う` shift to **わ + せる** (`使[つか]わせる`, `買[か]わせる`, `言[い]わせる`)!',
    },
    {
     kind:'boundary',
     badge:'The causative of 来る is read 来させる (never 来させる or 来させる)!',
     wrong:'明日[あした]は弟[おとうと]も会場[かいじょう]へ来[き]させます。',
     right:'明日[あした]は弟[おとうと]も会場[かいじょう]へ==来[こ]させます==。',
     reason:'`来[く]る` is a Group 3 irregular: its causative always uses the `こ` stem — **来[こ]させる**!',
    },
   ],
  },
  writing:{
   heading:'Practice building 使役形[しえきけい] by writing 1–2 sentences about a teacher or parent having or letting someone act!',
   prompt:'Write 1–2 sentences using Group 1, Group 2, or Group 3 causative verbs.',
   starter:'（A）は（B）に（object）を（V使役形[しえきけい]）==ます / ました==。',
   aids:[
    {ja:'書[か]かせます',meaning:'make/let write'},
    {ja:'使[つか]わせます',meaning:'let/have use'},
    {ja:'食[た]べさせます',meaning:'make/let eat'},
    {ja:'待[ま]たせます',meaning:'keep waiting'},
    {ja:'来[こ]させます',meaning:'have/let come'},
   ],
   placeholder:'Write your causative verb sentence with 使役形[しえきけい]…',
   rubric:[
    'Forms 使役形[しえきけい] accurately for Group 1 (う→わ), Group 2 (+させる), or Group 3 (させる / 来[こ]させる).',
    'Conjugates the resulting causative verb like a Group 2 verb.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'あ-row + ==せる== · special `う → わせる` (`買[か]わせる`)',isJa:true},
    {key:'Group 2',value:'drop る + ==させる== (`食[た]べさせる` · `見[み]させる`)',isJa:true},
    {key:'Group 3',value:'する → ==させる== · 来[く]る → ==来[こ]させる==',isJa:true},
    {key:'Afterward',value:'All causatives conjugate like **Group 2** (`〜せます`)'},
   ],
   exceptionTitle:'Watch う → わ and 来させる!',
   exceptionBody:'`買[か]う → 買[か]わせる` (not `買[か]あせる`), `来[く]る → 来[こ]させる` (`こ` stem), and don’t confuse with passive (`書[か]かれる`)!',
   reminder:{ja:'先生[せんせい]は学生[がくせい]に漢字[かんじ]を==書[か]かせます==。',translation:'The teacher has the students write kanji.'},
   relatedTitle:'Causative form family',
   related:[
    {ja:'〜させる (letting)',meaning:'letting / allowing (G121)'},
    {ja:'〜させる (making)',meaning:'making / assigning (G122)'},
    {ja:'使役受身形[しえきうけみけい]',meaning:'being made to act (G126)'},
   ],
  },
  practiceLead:'Build 使役形[しえきけい] by verb group (う→わ in Group 1, る→させる in Group 2, する→させる, 来[く]る→来[こ]させる) and conjugate it like Group 2.',
 },

 G121:{
  id:'G121',
  strandLabel:'Verb Forms & Voice · Letting Someone Act (〜させる)',
  meaning:{
   heading:'Express that someone in authority lets another person do what they want.',
   lead:'Many learners think `〜させる` always means “force/make”—not at all! When **the doer (B) actually WANTS to act** (a child choosing their own cake, or you wanting to study abroad) and A gives the green light, ==〜させる== warmly means **“let / allow”**!',
   visual:{
    mode:'perspective',
    actorRole:'Permission giver (Aは)',
    actorJa:'両親[りょうしん]は',
    actorSub:'Holds authority & grants B’s wish',
    actionJa:'留学[りゅうがく]==させてくれました==',
    actionLabel:'Permissive causative (often + てくれる)',
    targetRole:'Allowed doer (Bに)',
    targetJa:'私[わたし]に',
    targetSub:'Actively wants to perform V',
   },
   breakdownTitle:'Sentence breakdown · Aは (permits) + Bに + V使役形',
   tokens:[
    {ja:'両親[りょうしん]は',role:'Permission giver (Aは)',literal:'my parents'},
    {ja:'私[わたし]==に==',role:'Allowed doer (Bに)',literal:'me'},
    {ja:'留学[りゅうがく]==させてくれました==',role:'Letting (+ gratitude)',literal:'kindly let me study abroad',focus:true},
   ],
   contextSignals:['好[す]きな〜を選[えら]ばせる','自由[じゆう]に〜させる (let freely)','〜たがっている→〜させる','〜させてくれました (grateful to be allowed)'],
  },
  formation:{
   heading:'Mark the permission giver with は, the doer with に, and use the causative form.',
   lead:'How do listeners tell **“letting” (G121)** apart from “making” (G122)? Look for **3 golden cues**: **(1)** Freedom/desire markers like **好[す]きなように**, **自由[じゆう]に**, **〜たい / 〜たがる**; **(2)** With intransitive verbs (`遊[あそ]ぶ`, `行[い]く`), marking the doer with ==に== (`子[こ]ども==に==遊[あそ]ばせる`) highlights letting them do what they want (whereas `を` leans toward making them); **(3)** When **you yourself are grateful for being allowed**, add ==〜てくれる== (`行[い]かせてくれました`)!',
   chainTitle:'Aは（permits）+ Bに（wants to act）+ (Nを) + V使役形（＋てくれる）',
   chainKind:'formula',
   steps:[
    {form:'Aは（parent · teacher · boss）',label:'Person granting permission'},
    {form:'Bに + desire cue (好[す]きな · 自由[じゆう]に)',label:'B actively wants to perform V'},
    {form:'==V使役形[しえきけい]（＋てくれる）==',label:'Let / allow B to act',focus:true},
   ],
   tables:[
    {
     heading:'Three clear cues for the “letting” reading of 〜させる',
     headers:['Cue','Example sentence','Why it reads as “letting”'],
     rows:[
      {
       cells:['Freedom cue','先生[せんせい]は学生[がくせい]に==自由[じゆう]にテーマを選[えら]ばせました==。','**自由[じゆう]に** (“freely”) signals students choosing what they want.'],
       jaCols:[1],
       badge:{text:'自由[じゆう]に',tone:'mint'},
      },
      {
       cells:['Doer’s desire (〜たがる)','犬[いぬ]が外[そと]へ出[で]たがっていたので、庭[にわ]で==遊[あそ]ばせました==。','The doer (`犬[いぬ]`) clearly wanted to go out and play!'],
       jaCols:[1],
       badge:{text:'〜たがる',tone:'sky'},
      },
      {
       cells:['Speaker gratitude (+ てくれる)','父[ちち]は私[わたし]の夢[ゆめ]を応援[おうえん]して、音楽[おんがく]を==続[つづ]けさせてくれました==。','Adding **てくれました** makes appreciated permission unmistakable!'],
       jaCols:[1],
       badge:{text:'〜させてくれる',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Add `〜てくれる` when YOU are gratefully allowed!** Saying bare `母[はは]は私[わたし]に旅行[りょこう]に行[い]かせました` without `てくれた` can sound like Mom “made you go.” Adding **てくれました** (`行[い]かせてくれました`) makes it 100% clear that you appreciate Mom **letting you** go!',
   qa:[
    {speaker:'A',ja:'お父[とう]さんは、一人暮[ひとりぐ]らしに賛成[さんせい]してくれましたか。',translation:'Did your dad agree to you living on your own?'},
    {speaker:'B',ja:'最初[さいしょ]は心配[しんぱい]していましたが、最後[さいご]は「頑張[がんば]れ」と言[い]って==一人暮[ひとりぐ]らしさせてくれました==。',translation:'He was worried at first, yet in the end he said “Do your best” and let me live alone.'},
   ],
  },
  examples:{
   heading:'Warm and expressive for sharing parental support, creative freedom from teachers, and letting kids or pets play.',
   lead:'Watch for phrases like **好[す]きなだけ** (“as much as they like”) and **思[おも]う存分[ぞんぶん]** (“to their heart’s content”)—they instantly lock in the “letting” reading!',
   sentence:{
    label:'Sentence · Letting a child pick their own birthday cake',
    ja:'誕生日[たんじょうび]だったので、娘[むすめ]に好[す]きなケーキを==選[えら]ばせました==。',
    translation:'Since it was her birthday, I let my daughter choose whichever cake she liked.',
    note:'好[す]きなケーキ clearly signals her own preference → permissive meaning.',
   },
   dialogue:{
    label:'Dialogue · Appreciating a boss giving you a chance to lead',
    turns:[
     {speaker:'A',ja:'新[あたら]しいプロジェクトのリーダーになったんですね！すごい！',translation:'You became the leader of the new project? That’s amazing!'},
     {speaker:'B',ja:'はい、挑戦[ちょうせん]してみたいと話[はな]したら、部長[ぶちょう]が私[わたし]に==やらせてくれた==んです。',translation:'Yes—when I said I wanted to take on the challenge, the manager kindly let me do it.'},
    ],
    note:'挑戦[ちょうせん]してみたい + やらせてくれた pairs desire with grateful permission.',
   },
   reading:{
    label:'Short reading · Grateful for family support in music',
    ja:'高校[こうこう]のとき、私[わたし]はピアノをもっと本格[ほんかく]的[てき]に学[まな]びたいと思[おも]っていました。両親[りょうしん]は忙[いそが]しい中[なか]で私[わたし]の気持[きも]ちを大切[たいせつ]にしてくれて、毎週[まいしゅう]教室[きょうしつ]に==通[かよ]わせてくれました==。自分[じぶん]の好[す]きな道[みち]を==歩[ある]かせてくれた==家族[かぞく]に、今[いま]も感謝[かんしゃ]しています。',
    translation:'In high school, I wanted to study piano more seriously. Despite being busy, my parents respected my wish and let me attend lessons every week. I remain grateful to my family for letting me walk the path I love.',
    note:'通[かよ]わせてくれました and 歩[ある]かせてくれた convey heartfelt appreciation for being allowed to pursue a dream.',
   },
   comparison:{
    heading:'Comparison · 〜させる (Letting · G121) vs 〜させる (Making/Assigning · G122)',
    columns:[
     {label:'〜させる (Letting · G121)',tone:'mint'},
     {label:'〜させる (Making · G122)',tone:'sky'},
    ],
    rows:[
     {aspect:'Doer B’s wish',cells:['**B actively WANTS** to do it','**A requires or assigns** it']},
     {aspect:'Context cues',cells:['`自由[じゆう]に` · `好[す]きな` · `〜たい` · `〜させてくれる`','Chores, rules, drills, assignments (`片付[かたづ]けさせる`)']},
     {aspect:'Example',ja:true,cells:['子[こ]どもに好[す]きな本[ほん]を==読[よ]ませた==。','生徒[せいと]に毎日[まいにち]漢字[かんじ]を==書[か]かせた==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Add てくれる when YOU are gratefully receiving permission!',
     wrong:'父[ちち]は私[わたし]に車[くるま]を運転[うんてん]させました。（meaning: Dad kindly let me drive）',
     right:'父[ちち]は私[わたし]に車[くるま]を==運転[うんてん]させてくれました==。',
     reason:'Bare `運転[うんてん]させました` can read as “Dad made me drive.” Adding **〜させてくれました** clearly expresses appreciated permission!',
    },
    {
     kind:'boundary',
     badge:'Include a desire cue so the sentence doesn’t read as an order!',
     wrong:'子[こ]どもを公園[こうえん]で遊[あそ]ばせました。（can sound like sending them out）',
     right:'子[こ]どもが外[そと]へ行[い]きたがったので、公園[こうえん]で==遊[あそ]ばせました==。',
     reason:'Supplying desire context (`行[い]きたがった`, `自由[じゆう]に`) and using `に` on the doer makes “letting/allowing” unmistakable.',
    },
   ],
  },
  writing:{
   heading:'Write about a time a parent, teacher, or manager let you do something you wanted using 〜させてくれました (or you let someone act using 〜させました)!',
   prompt:'Write 1–2 sentences with a desire/freedom cue + V使役形[しえきけい]（＋てくれました）.',
   starter:'（A）は（B）に（自由[じゆう]に / 好[す]きな〜）を（V使役形[しえきけい]）==てくれました / ました==。',
   aids:[
    {ja:'選[えら]ばせてくれました',meaning:'kindly let me choose'},
    {ja:'行[い]かせてくれました',meaning:'kindly let me go'},
    {ja:'留学[りゅうがく]させてくれました',meaning:'kindly let me study abroad'},
    {ja:'自由[じゆう]に',meaning:'freely'},
    {ja:'好[す]きなように',meaning:'as one likes'},
   ],
   placeholder:'Write your permissive causative sentence…',
   rubric:[
    'Uses an accurate causative verb alongside a clear cue of the doer’s desire or freedom.',
    'Adds 〜てくれる when the speaker is gratefully receiving the permission.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'Aは B==に==（Nを）==V使役形[しえきけい]==',isJa:true},
    {key:'Letting cues',value:'`自由[じゆう]に` · `好[す]きな〜` · `〜たがる` (B wants to!)',isJa:true},
    {key:'I was allowed',value:'Aは私[わたし]に〜==させてくれました== (grateful!)',isJa:true},
    {key:'Intransitive',value:'Prefer B==に== (`子[こ]どもに遊[あそ]ばせる`) → letting feel',isJa:true},
   ],
   exceptionTitle:'Bare causative vs 〜させてくれる!',
   exceptionBody:'When you yourself are happy to be allowed, add **〜てくれました** so it doesn’t sound like you were ordered!',
   reminder:{ja:'両親[りょうしん]は私[わたし]に好[す]きな仕事[しごと]を==選[えら]ばせてくれました==。',translation:'My parents let me choose the career I loved.'},
   relatedTitle:'Causative & permission family',
   related:[
    {ja:'〜させる (making)',meaning:'making / assigning (G122)'},
    {ja:'〜させてください',meaning:'asking permission directly (G123)'},
    {ja:'〜させてもらう',meaning:'receiving permission (G124)'},
   ],
  },
  practiceLead:'Pair the causative form with desire/freedom cues (and 〜てくれる when you gratefully receive permission) to express letting or allowing someone to act.',
 },

 G122:{
  id:'G122',
  strandLabel:'Verb Forms & Voice · Making or Having Someone Act (〜させる)',
  meaning:{
   heading:'Report that someone in authority assigns or requires another person to act.',
   lead:'A teacher assigning an essay, a boss having staff check data, or a coach making players run laps—in school, work, training, and safety settings, ==〜させる== means **“make / have someone do”**!',
   visual:{
    mode:'perspective',
    actorRole:'Authority (Aは)',
    actorJa:'先生[せんせい]は',
    actorSub:'Teacher / Manager / Coach / Parent',
    actionJa:'作文[さくぶん]を==書[か]かせました==',
    actionLabel:'Assigning / making act (使役形[しえきけい])',
    targetRole:'Doer (Bに / Bを)',
    targetJa:'生徒[せいと]に',
    targetSub:'Carries out A’s assignment',
   },
   breakdownTitle:'Particle map · Transitive: Bに Nを Vさせる · Intransitive: Bを Vさせる',
   tokens:[
    {ja:'先生[せんせい]は',role:'Authority (Aは)',literal:'the teacher'},
    {ja:'生徒[せいと]==に==作文[さくぶん]==を==',role:'Transitive: Bに + object を',literal:'students · essay',focus:true},
    {ja:'==書[か]かせました==',role:'Assigning (使役形[しえきけい])',literal:'had them write',focus:true},
   ],
   contextSignals:['Transitive: Bに Nを Vさせる','Intransitive: Bを Vさせる','No double を!','Not for direct face-to-face commands!'],
  },
  formation:{
   heading:'Mark the doer with に when an object を is present, or with を for intransitive verbs.',
   lead:'The particle rule for ==〜させる== (making/assigning) is clean and logical: **(1) Transitive verbs** (which already have an object `を`, like `作文[さくぶん]を書[か]く`, `机[つくえ]を片付[かたづ]ける`) **MUST mark the doer with **==に== to avoid two `を`s in one clause (`生徒[せいと]==に==机[つくえ]==を==片付[かたづ]けさせた`); **(2) Intransitive verbs** (no `を`, like `走[はし]る`, `立[た]つ`, `待[ま]つ`) mark the doer with ==を== (`選手[せんしゅ]==を==走[はし]らせた`)!',
   chainTitle:'Transitive: Aは Bに Nを Vさせる · Intransitive: Aは Bを Vさせる',
   chainKind:'formula',
   steps:[
    {form:'Transitive verb (has Nを)',label:'B MUST take ==に== (`生徒[せいと]に机[つくえ]を片付[かたづ]けさせた`)'},
    {form:'Intransitive verb (no Nを)',label:'B takes ==を== (`選手[せんしゅ]を走[はし]らせた`)'},
    {form:'==V使役形[しえきけい]== (Group 2 needs さ!)',label:'片付[かたづ]けさせる (never 片付[かたづ]けせる!)',focus:true},
   ],
   tables:[
    {
     heading:'Particle map · Bに vs Bを with 〜させる (making/assigning)',
     headers:['Verb type','Particle frame','Example sentence'],
     rows:[
      {
       cells:['Transitive (has object を)','Aは B==に== N==を== Vさせる','部長[ぶちょう]は新人[しんじん]==に==資料[しりょう]==を==コピーさせました。'],
       jaCols:[1,2],
       badge:{text:'Must be Bに!',tone:'mint'},
      },
      {
       cells:['Intransitive (no を)','Aは B==を== Vさせる','コーチは選手[せんしゅ]==を==グラウンドで==走[はし]らせました==。'],
       jaCols:[1,2],
       badge:{text:'Use Bを',tone:'sky'},
      },
      {
       cells:['Group 2 (keep さ!)','る → ==させる==','先生[せんせい]は生徒[せいと]に安全[あんぜん]ベルトを==着[つ]けさせました==。'],
       jaCols:[1,2],
       badge:{text:'Keep さ!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Two crucial guardrails:** **(1)** Never use `〜させる` to **command someone directly to their face**—it reports who made/assigned whom (for direct requests, use `〜てください`)! **(2)** Never drop **さ** on Group 2 verbs (`片付[かたづ]けさせる`, NEVER `片付[かたづ]けせる` ×)!',
   qa:[
    {speaker:'A',ja:'今日[きょう]の練習[れんしゅう]、ずいぶんハードでしたね。',translation:'Today’s practice was seriously tough, wasn’t it?'},
    {speaker:'B',ja:'ええ、大会[たいかい]前[まえ]なので、監督[かんとく]がみんなを十周[じゅっしゅう]==走[はし]らせた==んです。',translation:'Yeah, since the tournament is coming up, the coach made everyone run ten laps.'},
   ],
  },
  examples:{
   heading:'Common in sports coaching, safety protocols, parenting, and delegating tasks at school or work.',
   lead:'Tip: to tell the exact same event from **the perspective of the person who was made to do it** (“I was made to run ten laps by the coach”), use the **causative-passive** (`使役受身形[しえきうけみけい]`) coming up in G126!',
   sentence:{
    label:'Sentence · Teacher having students tidy up desks',
    ja:'掃除[そうじ]の時間[じかん]に、先生[せんせい]は生徒[せいと]==に==机[つくえ]==を==片付[かたづ]けさせました。',
    translation:'During cleaning time, the teacher had the students tidy up their desks.',
    note:'With object 机[つくえ]を present, doer 生徒[せいと] takes に, and Group 2 片付[かたづ]ける → 片付[かたづ]けさせました.',
   },
   dialogue:{
    label:'Dialogue · New-hire orientation at the office',
    turns:[
     {speaker:'A',ja:'新入社員[しんにゅうしゃいん]の研修[けんしゅう]、どんなことをしているんですか。',translation:'What are you having the new hires do during orientation?'},
     {speaker:'B',ja:'今週[こんしゅう]は、全員[ぜんいん]に五分間[ごふんかん]の自己紹介[じこしょうかい]を==発表[はっぴょう]させて==います。',translation:'This week we’re having everyone give a five-minute self-introduction presentation.'},
    ],
    note:'全員[ぜんいん]に (doer) + 自己紹介[じこしょうかい]を (object) + 発表[はっぴょう]させています (Group 3).',
   },
   reading:{
    label:'Short reading · Safety procedures before a science lab',
    ja:'理科[りか]の実験[じっけん]の前[まえ]に、先生[せんせい]は生徒[せいと]全員[ぜんいん]に安全[あんぜん]めがねを==着[つ]けさせました==。また、実験[じっけん]の手順[てじゅん]を声[こえ]に出[だ]して==確認[かくにん]させて==から始[はじ]めました。安全[あんぜん]のためなので、少[すこ]し厳[きび]しくても大切[たいせつ]なルールです。',
    translation:'Before the science experiment, the teacher had every student put on safety goggles. She also had them confirm the lab steps aloud before starting. Since it’s for safety, it’s an important rule even if it feels a little strict.',
    note:'着[つ]けさせました (Group 2 keeping さ!) and 確認[かくにん]させて (Group 3) show safety supervision.',
   },
   comparison:{
    heading:'Comparison · Doer Particle in Transitive vs Intransitive Causatives',
    columns:[
     {label:'Transitive verb (has Nを)',tone:'mint'},
     {label:'Intransitive verb (no Nを)',tone:'sky'},
    ],
    rows:[
     {aspect:'Doer particle B',cells:['**MUST be Bに** (`を` is taken by the object!)','**Bを** (make/have) · Bに (letting feel)']},
     {aspect:'Frame',cells:['Aは B==に== N==を== Vさせる','Aは B==を== Vさせる']},
     {aspect:'Example',ja:true,cells:['生徒[せいと]==に==本[ほん]==を==読[よ]ませる。','子[こ]ども==を==早[はや]く寝[ね]させる。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'NEVER use two をs in one clause—mark the doer with Bに!',
     wrong:'先生[せんせい]は生徒[せいと]を机[つくえ]を片付[かたづ]けさせました。',
     right:'先生[せんせい]は==生徒[せいと]に机[つくえ]を==片付[かたづ]けさせました。',
     reason:'Japanese prohibits double `を` on one verb! When object `机[つくえ]を` is present, the doer `生徒[せいと]` must take **に**!',
    },
    {
     kind:'boundary',
     badge:'Never drop さ in Group 2 causatives (片付けさせる)!',
     wrong:'母[はは]は弟[おとうと]に部屋[へや]を片付[かたづ]けせました。',
     right:'母[はは]は弟[おとうと]に部屋[へや]を==片付[かたづ]けさせました==。',
     reason:'`片付[かたづ]ける` is Group 2 (drop `る` + **させる**), so the accurate form is **片付[かたづ]けさせました**, not `片付[かたづ]けせました`!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences about a teacher, coach, parent, or boss assigning or requiring someone to do something using 〜させます / 〜させました!',
   prompt:'Write 1–2 sentences—watch Bに Nを (transitive) vs Bを (intransitive) with no double を!',
   starter:'（A）は（Bに Nを / Bを）（V使役形[しえきけい]）==ました==。',
   aids:[
    {ja:'書[か]かせました',meaning:'had them write'},
    {ja:'片付[かたづ]けさせました',meaning:'had them tidy up'},
    {ja:'走[はし]らせました',meaning:'made them run'},
    {ja:'確認[かくにん]させました',meaning:'had them check'},
    {ja:'早[はや]く寝[ね]させました',meaning:'made them go to bed early'},
   ],
   placeholder:'Write your assignment causative sentence…',
   rubric:[
    'Avoids double を by using Bに for transitive verbs and Bを for intransitive verbs.',
    'Includes さ accurately in Group 2 causatives (〜させる).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Transitive',value:'Aは B==に== N==を== V使役形[しえきけい] (NO double を!)',isJa:true},
    {key:'Intransitive',value:'Aは B==を== V使役形[しえきけい] (`走[はし]らせる`)',isJa:true},
    {key:'Group 2',value:'Must keep ==させる== (`片付[かたづ]けさせる`, not けせる!)',isJa:true},
    {key:'Use',value:'Reports who assigned/made whom act (not direct commands)'},
   ],
   exceptionTitle:'No double を & keep さ on Group 2!',
   exceptionBody:'`生徒[せいと]を机[つくえ]を…` × → **生徒[せいと]に机[つくえ]を片付[かたづ]けさせた** ✓!',
   reminder:{ja:'先生[せんせい]は学生[がくせい]==に==漢字[かんじ]==を==練習[れんしゅう]==させました==。',translation:'The teacher had the students practice kanji.'},
   relatedTitle:'Causative & assignment family',
   related:[
    {ja:'〜させる (letting)',meaning:'letting / allowing (G121)'},
    {ja:'使役受身形[しえきうけみけい]',meaning:'being made to act (G126)'},
    {ja:'〜てください',meaning:'direct polite request'},
   ],
  },
  practiceLead:'Use Bに Nを Vさせる (transitive) or Bを Vさせる (intransitive) with no double を to report someone assigning or requiring an action, keeping さ on Group 2 verbs.',
 },

 G123:{
  id:'G123',
  strandLabel:'Interaction & Politeness · Asking Permission Directly (させてください)',
  meaning:{
   heading:'Ask the listener directly to let you perform an action.',
   lead:'Want to volunteer to explain a plan, try out a friend’s guitar, or ask for a moment to think? Don’t use `〜てください` (that tells the listener to do it!)—put the verb into causative て-form + `ください`: ==V使役形[しえきけい]て + ください==! `説明[せつめい]==させてください==` = “Please let **ME** explain!”',
   visual:{
    mode:'perspective',
    actorRole:'Permission giver (listener)',
    actorJa:'あなた・先生[せんせい]',
    actorSub:'Grants permission for your action',
    actionJa:'私[わたし]に説明[せつめい]==させてください==',
    actionLabel:'“Please let ME perform V!”',
    targetRole:'Action doer (YOU!)',
    targetJa:'私[わたし]',
    targetSub:'You yourself will perform V',
   },
   breakdownTitle:'Breakdown · V使役形て (let me do) + ください (please)',
   tokens:[
    {ja:'私[わたし]に',role:'Doer = speaker themselves',literal:'to me'},
    {ja:'説明[せつめい]させ==て==',role:'Causative て-form',literal:'letting explain',focus:true},
    {ja:'==ください==',role:'Direct request',literal:'please',focus:true},
   ],
   contextSignals:['V使役形[しえきけい]て＋ください','説明[せつめい]させてください','考[かんが]えさせてください','使[つか]わせてください (NO extra さ!)'],
  },
  formation:{
   heading:'Put the verb in causative て-form, then attach ください.',
   lead:'Because all causatives act like Group 2 verbs, making the て-form is effortless—just turn `る` into ==て== (`使[つか]わせる → 使[つか]わせ==て==ください`, `見[み]させる → 見[み]させ==て==ください`, `する → させ==て==ください`)! Watch one notorious mistake (**さ入[い]れ**): on Group 1 verbs, NEVER insert an extra `さ` (`使[つか]わさせてください` × → **使[つか]わせてください** ✓)!',
   chainTitle:'Dictionary V → V使役形 → drop る + てください',
   chainKind:'transform',
   steps:[
    {form:'使[つか]う · 休[やす]む · 見[み]る · 説明[せつめい]する',label:'Action YOU want to perform'},
    {form:'使[つか]わせる · 休[やす]ませる · 見[み]させる · 説明[せつめい]させる',label:'Causative form'},
    {form:'==使[つか]わせてください · 説明[せつめい]させてください==',label:'“Please let me …”',focus:true},
   ],
   tables:[
    {
     heading:'Huge difference: 〜てください vs 〜させてください!',
     headers:['〜てください (Listener does V)','〜させてください (I do V!)','Who acts?'],
     rows:[
      {
       cells:['説明[せつめい]==してください==。','説明[せつめい]==させてください==。','Left: **You** explain · Right: Let **me** explain!'],
       jaCols:[0,1],
       badge:{text:'Check doer!',tone:'mint'},
      },
      {
       cells:['少[すこ]し考[かんが]え==てください==。','少[すこ]し考[かんが]え==させてください==。','Left: Please think about it · Right: Give **me** a moment to think!'],
       jaCols:[0,1],
       badge:{text:'Super useful!',tone:'sky'},
      },
      {
       cells:['手伝[てつだ]っ==てください==。','私[わたし]にも手伝[てつだ]==わせてください==。','Left: Please help me · Right: Please let **me** help too!'],
       jaCols:[0,1],
       badge:{text:'Eager!',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Politeness to bosses & clients:** Because it uses `ください`, **〜させてください** sounds direct and enthusiastic (ideal when volunteering to help!). When asking a boss or client for time off or leaving early, softening it into a question—**〜させてもらえますか** (G124) or **〜させていただけますか** (G125)—is much gentler and more polite!',
   qa:[
    {speaker:'A',ja:'この仕事[しごと]、誰[だれ]か手伝[てつだ]ってくれる人[ひと]はいませんか。',translation:'Is there anyone who can help out with this task?'},
    {speaker:'B',ja:'ぜひ私[わたし]に==やらせてください==！すぐ取[と]りかかります。',translation:'Please let me do it! I’ll get started right away.'},
   ],
  },
  examples:{
   heading:'Natural and energetic when volunteering, buying time to think, or eagerly asking to try something out.',
   lead:'Save this golden life-saver phrase: **少[すこ]し考[かんが]えさせてください** (“Please give me a little time to think it over”)—polite, poised, and handy in any conversation!',
   sentence:{
    label:'Sentence · Asking for time before deciding',
    ja:'大切[たいせつ]な決断[けつだん]なので、もう少[すこ]し==考[かんが]えさせてください==。',
    translation:'Since it’s an important decision, please let me think about it a little longer.',
    note:'考[かんが]える (Group 2) → 考[かんが]えさせる → 考[かんが]えさせてください.',
   },
   dialogue:{
    label:'Dialogue · Asking to try out a friend’s guitar',
    turns:[
     {speaker:'A',ja:'わあ、かっこいいギターですね！ちょっと==触[さわ]らせてください==。',translation:'Whoa, what a cool guitar! Let me try holding it for a second!'},
     {speaker:'B',ja:'いいよ、どうぞ！好[す]きなだけ弾[ひ]いてみてね。',translation:'Sure, go right ahead! Play it as much as you like.'},
    ],
    note:'触[さわ]る (Group 1) → 触[さわ]らせる → 触[さわ]らせてください (no extra さ!).',
   },
   reading:{
    label:'Short reading · Volunteering for an international event',
    ja:'来月[らいげつ]の国際[こくさい]交流[こうりゅう]イベントで、案内[あんない]スタッフを募集[ぼしゅう]していました。私[わたし]は外国[がいこく]から来[き]た人[ひと]とたくさん話[はな]したいと思[おも]い、担当[たんとう]の先生[せんせい]に「ぜひ私[わたし]にも==手伝[てつだ]わせてください==」とお願[ねが]いしました。先生[せんせい]は笑顔[えがお]で「よろしくね」と言[い]ってくれました。',
    translation:'They were recruiting guide staff for next month’s international exchange event. Wanting to talk with lots of visitors from abroad, I asked the teacher in charge, “Please let me help out too!” The teacher smiled and said, “I’m counting on you.”',
    note:'手伝[てつだ]う → 手伝[てつだ]わせてください expresses genuine enthusiasm to volunteer.',
   },
   comparison:{
    heading:'Comparison · 〜させてください vs 〜てもいいですか vs 〜させていただけますか',
    columns:[
     {label:'〜させてください (G123)',tone:'mint'},
     {label:'〜てもいいですか (N5)',tone:'sky'},
     {label:'〜させていただけますか (G125)',tone:'sand'},
    ],
    rows:[
     {aspect:'Tone',cells:['**Direct & eager** (volunteering / earnest request)','**Neutral polite** (everyday permission)','**Very soft & formal** (boss / client)']},
     {aspect:'Example',ja:true,cells:['私[わたし]に==やらせてください==！','ここで写真[しゃしん]を==撮[と]ってもいいですか==。','明日[あした]==休[やす]ませていただけますか==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Avoid extra さ (さ入れ) on Group 1 verbs (使わせてください, NOT 使わさせて)!',
     wrong:'ちょっとパソコンを使[つか]わさせてください。',
     right:'ちょっとパソコンを==使[つか]わせてください==。',
     reason:'`使[つか]う` is Group 1 (`使[つか]わせる`), so its て-form is simply **使[つか]わせて**—never insert an extra `さ` (`使[つか]わさせて` ×)!',
    },
    {
     kind:'boundary',
     badge:'Don’t confuse 説明してください (you explain) vs 説明させてください (let me explain)!',
     wrong:'私[わたし]から計画[けいかく]を説明[せつめい]してください。（when YOU want to explain!）',
     right:'私[わたし]から計画[けいかく]を==説明[せつめい]させてください==。',
     reason:'`説明[せつめい]してください` asks the listener to explain. When **you yourself** ask permission to explain, use causative **説明[せつめい]させてください**!',
    },
   ],
  },
  writing:{
   heading:'Write 1–2 sentences directly asking permission to try something, volunteer, or take a moment to think using 〜させてください!',
   prompt:'Write 1–2 sentences using V使役形[しえきけい]て + ください (watch Group 1 so no extra さ creeps in!).',
   starter:'（context）ので、（私[わたし]に）（V使役形[しえきけい]て）==ください==。',
   aids:[
    {ja:'説明[せつめい]させてください',meaning:'please let me explain'},
    {ja:'考[かんが]えさせてください',meaning:'please let me think'},
    {ja:'手伝[てつだ]わせてください',meaning:'please let me help'},
    {ja:'使[つか]わせてください',meaning:'please let me use'},
    {ja:'やらせてください',meaning:'please let me do it'},
   ],
   placeholder:'Write your direct permission request with 〜させてください…',
   rubric:[
    'Forms causative て accurately without adding extra さ on Group 1 verbs.',
    'Clearly casts the speaker themselves as the doer asking permission.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V使役形[しえきけい]て + ==ください== (“please let me …”)',isJa:true},
    {key:'Group 1',value:'使[つか]う → ==使[つか]わせてください== (NOT 使[つか]わさせて!)',isJa:true},
    {key:'Group 2 / 3',value:'考[かんが]え==させてください== · 説明[せつめい]==させてください==',isJa:true},
    {key:'Softer',value:'To bosses/clients → ==〜させていただけますか== (G125)',isJa:true},
   ],
   exceptionTitle:'Check who acts & watch extra さ!',
   exceptionBody:'`〜てください` = you do it. `〜させてください` = **I** do it! And on Group 1 verbs use `〜せてください` with no extra `さ`!',
   reminder:{ja:'ぜひ私[わたし]にも==手伝[てつだ]わせてください==！',translation:'Please let me help out too!'},
   relatedTitle:'Asking & receiving permission family',
   related:[
    {ja:'〜させてもらう',meaning:'getting permission / asking softly (G124)'},
    {ja:'〜させていただく',meaning:'humble formal permission (G125)'},
    {ja:'〜てもいいですか',meaning:'everyday neutral permission'},
   ],
  },
  practiceLead:'Use V使役形[しえきけい]て + ください (no extra さ on Group 1!) to ask the listener to let you perform an action yourself.',
 },

 G124:{
  id:'G124',
  strandLabel:'Interaction & Politeness · Granted Permission & Soft Requests (させてもらう)',
  meaning:{
   heading:'Report granted permission or ask permission more softly.',
   lead:'Your teacher let you use the music room, or you want to ask gently to head home early? Pair causative て-form with `もらう` (“receive”): ==V使役形[しえきけい]て + もらう==! To report granted permission: `教室[きょうしつ]を==使[つか]わせてもらいました==` (“I was allowed to use the classroom”); to ask softly: `早[はや]く==帰[かえ]らせてもらえますか==` (“Could I possibly leave early?”)!',
   visual:{
    mode:'perspective',
    actorRole:'Permission giver (Bに)',
    actorJa:'先生[せんせい]に',
    actorSub:'Grants you permission / opportunity',
    actionJa:'教室[きょうしつ]を==使[つか]わせてもらいました==',
    actionLabel:'Receiving permission to do V yourself',
    targetRole:'Doer & recipient (私は)',
    targetJa:'私[わたし]は',
    targetSub:'You yourself perform V!',
   },
   breakdownTitle:'Breakdown · Bに (permits) + V使役形て + もらう',
   tokens:[
    {ja:'先生[せんせい]==に==',role:'Permission giver (NOT the doer!)',literal:'from the teacher'},
    {ja:'教室[きょうしつ]を使[つか]わせ==て==',role:'Causative て (I use it)',literal:'allowed to use the room',focus:true},
    {ja:'==もらいました==',role:'Received permission',literal:'received',focus:true},
   ],
   contextSignals:['Bに V使役形[しえきけい]てもらいました','〜させてもらえますか / もらえませんか','〜させてもらう (I do V!)','vs 〜てもらう (B does V!)'],
  },
  formation:{
   heading:'Put the verb in causative て-form, then attach もらう.',
   lead:'Here is G124’s #1 distinction: in **〜てもらう** (no causative), **someone else (B)** does the verb for you (`友達[ともだち]にピアノを==弾[ひ]いてもらった==` = your friend played the piano). In ==〜させてもらう== (with causative!), **YOU YOURSELF** do the verb with B’s permission (`友達[ともだち]にピアノを==弾[ひ]かせてもらった==` = you got to play your friend’s piano)!',
   chainTitle:'V使役形て + もらいます（report permission） / もらえませんか（ask softly）',
   chainKind:'transform',
   steps:[
    {form:'使[つか]わせる · 帰[かえ]らせる · 参加[さんか]させる',label:'Causative form'},
    {form:'使[つか]わせて · 帰[かえ]らせて · 参加[さんか]させて',label:'Causative て-form'},
    {form:'==使[つか]わせてもらいました · 帰[かえ]らせてもらえますか==',label:'Report permission · Soft permission request',focus:true},
   ],
   tables:[
    {
     heading:'Two golden uses of 〜させてもらう in JLPT N4',
     headers:['Use','Example sentence','Nuance'],
     rows:[
      {
       cells:['1. Reporting granted permission','先生[せんせい]に放課後[ほうかご]も教室[きょうしつ]を==使[つか]わせてもらいました==。','The teacher kindly let me use the classroom after school (appreciative).'],
       jaCols:[1],
       badge:{text:'Granted!',tone:'mint'},
      },
      {
       cells:['2. Asking softly (potential)','体調[たいちょう]が悪[わる]いので、早[はや]く==帰[かえ]らせてもらえませんか==。','Much gentler than `帰[かえ]らせてください` because it asks rather than commands!'],
       jaCols:[1],
       badge:{text:'〜もらえませんか',tone:'sky'},
      },
      {
       cells:['3. Formal business upgrade (G125)','明日[あした]、お休[やす]みを==取[と]らせていただけますか==。','For clients or senior executives, elevate `もらう` → **いただく**!'],
       jaCols:[1],
       badge:{text:'→ G125 いただく',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Watch the に particle on the permission giver!** In `先生[せんせい]に教室[きょうしつ]を==使[つか]わせてもらいました==`, **先生[せんせい]に** is the **one granting permission**, NOT the one using the classroom! The speaker (`私[わたし]`) is the one using it.',
   qa:[
    {speaker:'A',ja:'すみません、今日[きょう]は病院[びょういん]へ行[い]くので、四時[よじ]に==帰[かえ]らせてもらえますか==。',translation:'Excuse me, I have a doctor’s appointment today—could I leave at four?'},
    {speaker:'B',ja:'はい、大丈夫[だいじょうぶ]ですよ。お大事[だいじ]にしてくださいね。',translation:'Yes, that’s completely fine. Take care of yourself!'},
   ],
  },
  examples:{
   heading:'Warm, considerate, and ubiquitous on campus, at part-time jobs, and in everyday workplace chats.',
   lead:'Saying “I was allowed to join the meeting” (`会議[かいぎ]に参加[さんか]させてもらいました`) conveys humility and gratitude for the opportunity, sounding warmer than bare `参加[さんか]しました`!',
   sentence:{
    label:'Sentence · Getting the chance to try a rare instrument',
    ja:'友達[ともだち]の家[いえ]で、めずらしい楽器[がっき]を==弾[ひ]かせてもらいました==。',
    translation:'At my friend’s house, they let me play a rare musical instrument.',
    note:'弾[ひ]く → 弾[ひ]かせる → 弾[ひ]かせてもらいました (you played it with your friend’s permission).',
   },
   dialogue:{
    label:'Dialogue · Politely asking to take a photo',
    turns:[
     {speaker:'A',ja:'わあ、すてきなお庭[にわ]ですね！写真[しゃしん]を一枚[いちまい]==撮[と]らせてもらってもいいですか==。',translation:'Wow, what a gorgeous garden! Would you mind if I took a photo?'},
     {speaker:'B',ja:'もちろんです！どうぞたくさん撮[と]ってください。',translation:'Of course! Feel free to take as many as you like.'},
    ],
    note:'撮[と]らせてもらえますか / 撮[と]らせてもらってもいいですか sounds friendly and considerate.',
   },
   reading:{
    label:'Short reading · A rewarding short internship at a bakery',
    ja:'夏休[なつやす]みに近[ちか]くのパン屋[や]さんで職場[しょくば]体験[たいけん]をしました。店長[てんちょう]さんにパンの生地[きじ]をこねる作業[さぎょう]を==やらせてもらい==、レジの接客[せっきゃく]も少[すこ]し==経験[けいけん]させてもらいました==。難[むずか]しかったですが、本当[ほんとう]にいい勉強[べんきょう]になりました。',
    translation:'Over summer vacation I did a work-experience placement at a nearby bakery. The manager let me try kneading bread dough and also gave me the chance to experience working the register for a bit. It was tough, yet a truly valuable lesson.',
    note:'やらせてもらい and 経験[けいけん]させてもらいました radiate gratitude for the learning opportunity.',
   },
   comparison:{
    heading:'Comparison · 〜させてもらう (G124 · I do V) vs 〜てもらう (Someone else does V)',
    columns:[
     {label:'〜させてもらう (Causative)',tone:'mint'},
     {label:'〜てもらう (Non-causative)',tone:'sky'},
    ],
    rows:[
     {aspect:'Who performs V?',cells:['**The speaker (`私[わたし]`)** with B’s permission','**Someone else (`B`)** as a favor to the speaker']},
     {aspect:'Role of Bに',cells:['**Permission / opportunity giver**','**Helper who performs V**']},
     {aspect:'弾[ひ]く',ja:true,cells:['兄[あに]にギターを==弾[ひ]かせてもらった==。(I played)','兄[あに]にギターを==弾[ひ]いてもらった==。(Brother played)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Don’t confuse 撮らせてもらった (I took photos) vs 撮ってもらった (someone took photos for me)!',
     wrong:'友達[ともだち]の新[あたら]しいカメラを撮[と]ってもらいました。（meaning: my friend let me shoot with their camera）',
     right:'友達[ともだち]の新[あたら]しいカメラで写真[しゃしん]を==撮[と]らせてもらいました==。',
     reason:'When **you yourself** operate the camera with permission, you must use causative **撮[と]らせてもらいました** (`撮[と]ってもらいました` means your friend took the photo for you)!',
    },
    {
     kind:'boundary',
     badge:'In formal business emails to clients or executives, upgrade もらう to いただく!',
     wrong:'（in a formal client email）明日[あした]、御社[おんしゃ]に伺[うかが]わせてもらえますか。',
     right:'明日[あした]、御社[おんしゃ]に==伺[うかが]わせていただけますか==。',
     reason:'`〜させてもらう` fits friends, approachable teachers, and coworkers; in formal business settings, upgrade to **〜させていただく** (G125)!',
    },
   ],
  },
  writing:{
   heading:'Write about an opportunity or permission someone gave you (`〜させてもらいました`) or a soft permission request (`〜させてもらえますか`)!',
   prompt:'Write 1–2 sentences using V使役形[しえきけい]て + もらいました / もらえませんか.',
   starter:'（permission giver）に（object）を（V使役形[しえきけい]て）==もらいました / もらえますか==。',
   aids:[
    {ja:'使[つか]わせてもらいました',meaning:'was allowed to use'},
    {ja:'見[み]せてもらいました',meaning:'was shown / allowed to see'},
    {ja:'参加[さんか]させてもらいました',meaning:'was allowed to participate'},
    {ja:'帰[かえ]らせてもらえますか',meaning:'could I head home?'},
    {ja:'休[やす]ませてもらえませんか',meaning:'could I take time off?'},
   ],
   placeholder:'Write your 〜させてもらう sentence here…',
   rubric:[
    'Uses causative て-form before もらう so the speaker themselves is clearly the doer.',
    'Marks the permission giver with に (if stated) or uses potential もらえますか/もらえませんか for a soft request.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Report permission',value:'Bに V使役形[しえきけい]て + ==もらいました==',isJa:true},
    {key:'Ask softly',value:'V使役形[しえきけい]て + ==もらえますか / もらえませんか==',isJa:true},
    {key:'Who acts?',value:'==〜させてもらう== = **I** act · 〜てもらう = **B** acts'},
    {key:'Formal upgrade',value:'Elevate もらう → ==いただく== (G125)',isJa:true},
   ],
   exceptionTitle:'Bに grants permission—B doesn’t do V!',
   exceptionBody:'`先生[せんせい]に教室[きょうしつ]を使[つか]わせてもらった` = **I** used the room; **the teacher** granted permission!',
   reminder:{ja:'先生[せんせい]に大切[たいせつ]な本[ほん]を==読[よ]ませてもらいました==。',translation:'My teacher kindly let me read an important book.'},
   relatedTitle:'Permission & politeness family',
   related:[
    {ja:'〜させてください',meaning:'direct permission request (G123)'},
    {ja:'〜させていただく',meaning:'humble formal version (G125)'},
    {ja:'〜てもらう',meaning:'receiving a favor (someone else acts)'},
   ],
  },
  practiceLead:'Use V使役形[しえきけい]て + もらう (or もらえますか/もらえませんか) to report granted permission or ask softly—keeping it distinct from 〜てもらう.',
 },

 G125:{
  id:'G125',
  strandLabel:'Interaction & Politeness · Humble Permission (させていただく)',
  meaning:{
   heading:'Present your own action humbly with the listener’s permission or understanding.',
   lead:'At the start of a presentation (`これより発表[はっぴょう]==させていただきます==`), in business emails (`資料[しりょう]をお送[おく]り==させていただきます==`), and on store notices (`本日[ほんじつ]は休業[きゅうぎょう]==させていただきます==`), you’ll hear ==V使役形[しえきけい]て + いただく== everywhere! It is the **formal humble (謙譲語[けんじょうご])** counterpart of `〜させてもらう` (G124)!',
   visual:{
    mode:'perspective',
    actorRole:'Respected party (client / audience / boss)',
    actorJa:'お客様[きゃくさま]・皆[みな]さま',
    actorSub:'Grants permission, time, or understanding',
    actionJa:'ご説明[せつめい]==させていただきます==',
    actionLabel:'Humbly acting with the other party’s consent',
    targetRole:'Speaker / Own company',
    targetJa:'私[わたし]（こちら）',
    targetSub:'Performs the action with humility',
   },
   breakdownTitle:'Breakdown · V使役形て (I act) + いただきます (humble)',
   tokens:[
    {ja:'私[わたし]から',role:'Doer = speaker themselves',literal:'from me'},
    {ja:'説明[せつめい]させ==て==',role:'Causative て-form',literal:'allowed to explain',focus:true},
    {ja:'==いただきます==',role:'Formal humble (謙譲語[けんじょうご])',literal:'humbly receive',focus:true},
   ],
   contextSignals:['〜させていただきます (talks/emails)','〜させていただけますか (formal request)','No extra さ! (休[やす]ませていただく)','vs 〜ていただく (listener acts)'],
  },
  formation:{
   heading:'Put the verb in causative て-form, then attach いただく.',
   lead:'Simply replace `もらう` from G124 with ==いただく== (`説明[せつめい]させ==ていただきます==`, `休[やす]ませ==ていただけますか==`, `確認[かくにん]させ==ていただきました==`). Follow two golden business rules: **(1)** Never add extra `さ` (**さ入[い]れ**) on Group 1 verbs (`休[やす]ませていただきます`, NEVER `休[やす]まさせていただきます` ×); **(2)** Use it only when **permission, opportunity, or understanding** from the other party is genuinely involved—don’t overuse it for neutral facts!',
   chainTitle:'V使役形て + いただきます（humble statement） / いただけますか（formal request）',
   chainKind:'transform',
   steps:[
    {form:'説明[せつめい]する · 休[やす]む · 確認[かくにん]する',label:'Speaker’s action with listener’s consent'},
    {form:'説明[せつめい]させて · 休[やす]ませて · 確認[かくにん]させて',label:'Causative て (Group 1 without extra さ!)'},
    {form:'==説明[せつめい]させていただきます · 休[やす]ませていただけますか==',label:'Humble statement · Formal permission request',focus:true},
   ],
   tables:[
    {
     heading:'Three real-world stages for 〜させていただく in Japan',
     headers:['Setting','Example sentence','Polite meaning'],
     rows:[
      {
       cells:['1. Presentations & speeches','それでは、私[わたし]から結果[けっか]をご報告[ほうこく]==させていただきます==。','Allow me now to present the results.'],
       jaCols:[1],
       badge:{text:'Presentation',tone:'mint'},
      },
      {
       cells:['2. Formal request to a boss','体調[たいちょう]不良[ふりょう]のため、本日[ほんじつ]お休[やす]みを==取[と]らせていただけますか==。','Due to feeling unwell, might I humbly request the day off today?'],
       jaCols:[1],
       badge:{text:'〜いただけますか',tone:'sky'},
      },
      {
       cells:['3. Public & store notices','点検[てんけん]のため、午後[ごご]三時[さんじ]で閉店[へいてん]==させていただきます==。','Due to inspection, we will be closing at 3 p.m. (asking your kind understanding).'],
       jaCols:[1],
       badge:{text:'Public notice',tone:'sand'},
      },
     ],
    },
   ],
   constraintNote:'**Never mix up `確認[かくにん]させていただきます` vs `確認[かくにん]していただきます`!** Just like G124: **確認[かくにん]させていただきます** (with causative `させ`) means **I** will check with your permission; **確認[かくにん]していただきます** (without `させ`) asks **YOU** to check! One syllable flips who does the job!',
   qa:[
    {speaker:'A',ja:'お忙[いそが]しいところ恐縮[きょうしゅく]ですが、明日[あした]の午後[ごご]にお時間[じかん]をいただけますか。',translation:'I’m sorry to trouble you when you’re busy, but might you have time tomorrow afternoon?'},
    {speaker:'B',ja:'はい、スケジュールを確認[かくにん]==させていただき==、後[あと]ほどご連絡[れんらく]いたします。',translation:'Certainly—allow me to check my schedule, and I will get back to you shortly.'},
   ],
  },
  examples:{
   heading:'A signature expression of Japanese business life—mastering it immediately elevates your formal Japanese!',
   lead:'Note the clean boundary: for neutral facts that don’t involve permission or the listener’s understanding (e.g., “I live in Tokyo”), skip `させていただく` and use plain humble **おります** or **いたします** (G133)!',
   sentence:{
    label:'Sentence · Opening a presentation humbly',
    ja:'ただいまより、新[あたら]しい計画[けいかく]についてご説明[せつめい]==させていただきます==。',
    translation:'Starting now, allow me to explain our new plan.',
    note:'説明[せつめい]する → 説明[せつめい]させて + いただきます humbly opens a talk before an audience.',
   },
   dialogue:{
    label:'Dialogue · Formally asking a manager to leave early',
    turns:[
     {speaker:'A',ja:'部長[ぶちょう]、大変[たいへん]申[もう]し訳[わけ]ありませんが、今日[きょう]は五時[ごじ]で==帰[かえ]らせていただけますか==。',translation:'Manager, I’m terribly sorry, but might I be permitted to leave at five today?'},
     {speaker:'B',ja:'分[わ]かりました。引[ひ]き継[つ]ぎが終[お]わっていれば大丈夫[だいじょうぶ]ですよ。',translation:'Understood. As long as your handover is finished, that’s fine.'},
    ],
    note:'帰[かえ]る (Group 1) → 帰[かえ]らせて + いただけますか (no extra さ!).',
   },
   reading:{
    label:'Short reading · Store notice about early closing',
    ja:'いつも当店[とうてん]をご利用[りよう]いただき、ありがとうございます。まことに勝手[かって]ながら、来週[らいしゅう]の水曜日[すいようび]は社内[しゃない]研修[けんしゅう]のため、午後[ごご]二時[にじ]で営業[えいぎょう]を終了[しゅうりょう]==させていただきます==。お客様[きゃくさま]にはご不便[ふべん]をおかけいたしますが、何卒[なにとぞ]ご了承[りょうしょう]ください。',
    translation:'Thank you for always patronizing our store. We regret the inconvenience, but next Wednesday we will conclude business at 2 p.m. for staff training. We apologize for any inconvenience and appreciate your kind understanding.',
    note:'終了[しゅうりょう]させていただきます politely asks customers’ understanding for an exceptional closing time.',
   },
   comparison:{
    heading:'Comparison · 〜させていただく (I act) vs 〜ていただく (You act) vs 〜いたします (Neutral)',
    columns:[
     {label:'〜させていただく (G125)',tone:'mint'},
     {label:'〜ていただく (Favor)',tone:'sky'},
     {label:'〜いたします (G132)',tone:'sand'},
    ],
    rows:[
     {aspect:'Who does V?',cells:['**I** (with your permission/understanding)','**You / Other party** (for me)','**I** (no permission involved)']},
     {aspect:'Example',ja:true,cells:['私[わたし]が確認[かくにん]==させていただきます==。','皆[みな]さまに確認[かくにん]==していただきます==。','明日[あした]ご連絡[れんらく]==いたします==。']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Avoid extra さ (さ入れ) on Group 1 verbs (休ませていただきます, NOT 休まさせて)!',
     wrong:'明日[あした]は私用[しよう]のため、休[やす]まさせていただきます。',
     right:'明日[あした]は私用[しよう]のため、==休[やす]ませていただきます==。',
     reason:'`休[やす]む` is Group 1 (`休[やす]ませる`), so the standard form is **休[やす]ませていただきます**—never slip in an extra `さ`!',
    },
    {
     kind:'boundary',
     badge:'Don’t mix up 確認させていただきます (I check) vs 確認していただきます (you check)!',
     wrong:'送[おく]った書類[しょるい]を、私[わたし]のほうで確認[かくにん]していただきます。',
     right:'送[おく]った書類[しょるい]を、私[わたし]のほうで==確認[かくにん]させていただきます==。',
     reason:'When **you yourself** (`私[わたし]のほうで`) are doing the checking with consent, you must use causative **確認[かくにん]させていただきます**!',
    },
   ],
  },
  writing:{
   heading:'Write a presentation opener, business email line, or formal permission request to a boss using 〜させていただきます / 〜させていただけますか!',
   prompt:'Write 1–2 sentences using V使役形[しえきけい]て + いただきます / いただけますか (with real permission/understanding and no extra さ!).',
   starter:'（formal context）、（V使役形[しえきけい]て）==いただきます / いただけますか==。',
   aids:[
    {ja:'説明[せつめい]させていただきます',meaning:'allow me to explain'},
    {ja:'確認[かくにん]させていただきます',meaning:'allow me to confirm'},
    {ja:'休[やす]ませていただけますか',meaning:'might I take leave?'},
    {ja:'参加[さんか]させていただきました',meaning:'I was honored to take part'},
    {ja:'使[つか]わせていただきます',meaning:'allow me to use'},
   ],
   placeholder:'Write your formal humble sentence with 〜させていただく…',
   rubric:[
    'Forms causative て accurately with no extra さ on Group 1 verbs.',
    'Used where permission, opportunity, or understanding from the other party applies.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Statement',value:'V使役形[しえきけい]て + ==いただきます== (presentations / notices)',isJa:true},
    {key:'Formal ask',value:'V使役形[しえきけい]て + ==いただけますか== (bosses / clients)',isJa:true},
    {key:'No extra さ',value:'休[やす]む → ==休[やす]ませていただきます== (NOT 休[やす]まさせて!)',isJa:true},
    {key:'Condition',value:'Requires **permission / opportunity / understanding** from listener'},
   ],
   exceptionTitle:'No extra さ & check vs 〜ていただく!',
   exceptionBody:'`使[つか]わせていただく` ✓ (not `使[つか]わさせていただく`). And `確認[かくにん]させていただく` = **I** check, while `確認[かくにん]していただく` = **you** check!',
   reminder:{ja:'それでは、私[わたし]から発表[はっぴょう]==させていただきます==。',translation:'Now, allow me to give the presentation.'},
   relatedTitle:'Formal politeness & permission family',
   related:[
    {ja:'〜させてもらう',meaning:'everyday polite version (G124)'},
    {ja:'〜させてください',meaning:'direct permission request (G123)'},
    {ja:'お／ご〜する',meaning:'humble own actions (G131)'},
   ],
  },
  practiceLead:'Use V使役形[しえきけい]て + いただく (no extra さ!) to humbly frame your action around the listener’s permission or understanding, and keep it distinct from 〜ていただく.',
 },

 G126:{
  id:'G126',
  strandLabel:'Verb Forms & Voice · Causative Passive (使役受身形)',
  meaning:{
   heading:'Express being made or forced to perform an action by someone else.',
   lead:'Kept waiting two hours outside a shop, made to eat vegetables as a kid, or stuck working overtime on short notice? To tell the story from **the reluctant doer’s side**, stack **Causative + Passive**: ==使役受身形[しえきうけみけい]== (`〜させられる` / short Group 1 `〜される`)!',
   visual:{
    mode:'perspective',
    actorRole:'Person who made A act (Bに)',
    actorJa:'部長[ぶちょう]に',
    actorSub:'Assigns / forces A to perform V',
    actionJa:'残業[ざんぎょう]==させられました==',
    actionLabel:'Causative + Passive (made to act)',
    targetRole:'Reluctant doer (Aは)',
    targetJa:'私[わたし]は',
    targetSub:'Performs V reluctantly / with no choice',
   },
   breakdownTitle:'Breakdown · Aは (reluctant doer) + Bに (causer) + 使役受身形',
   tokens:[
    {ja:'私[わたし]は',role:'Reluctant doer (Aは)',literal:'I'},
    {ja:'部長[ぶちょう]==に==',role:'Causer (Bに)',literal:'by the manager'},
    {ja:'残業[ざんぎょう]==させられました==',role:'Causative → then Passive',literal:'was made to work overtime',focus:true},
   ],
   contextSignals:['Aは Bに Vさせられる','Group 1 (non-す): 〜される (short!)','Group 1 (-す) / Group 2 / Group 3: 〜させられる','Order: Causative first → then Passive!'],
  },
  formation:{
   heading:'Combine the causative and passive forms into ～せられる or ～させられる.',
   lead:'The order is ironclad: **Dictionary V → Causative (`〜せる / 〜させる`) → drop `る` + **==られる== (`書[か]かせる → 書[か]かせ==られる==`, `食[た]べさせる → 食[た]べさせ==られる==`). In real speech, **ONLY Group 1 verbs that do NOT end in す** almost always take the crisp **short form **==〜される==: `書[か]かせられる → ==書[か]かされる==`, `待[ま]たせられる → ==待[ま]たされる==`, `買[か]わせられる → ==買[か]わされる==`!',
   chainTitle:'Dictionary V → Causative (〜せる/〜させる) → Passive (+られる) → Short Group 1 non-す (〜される)',
   chainKind:'transform',
   steps:[
    {form:'書[か]く · 話[はな]す · 食[た]べる · する',label:'Base verb'},
    {form:'書[か]かせる · 話[はな]させる · 食[た]べさせる · させる',label:'1. Build Causative first'},
    {form:'==書[か]かせられる（書[か]かされる） · 話[はな]させられる · 食[た]べさせられる · させられる==',label:'2. Then turn Passive!',focus:true},
   ],
   tables:[
    {
     heading:'Complete 使役受身形[しえきうけみけい] guide — which verbs shorten?',
     headers:['Verb class','Full form','Short form (〜される)','Shortens?'],
     rows:[
      {
       cells:['Group 1 (NOT -す)','書[か]かせられる · 運[はこ]ばせられる','==書[か]かされる== · ==運[はこ]ばされる==','**YES! Super common!**'],
       jaCols:[1,2],
       badge:{text:'Shortens!',tone:'mint'},
      },
      {
       cells:['Group 1 (ends in す!)','話[はな]させられる · 直[なお]させられる','(never shortened!)','**NO** (would collide with passive `話[はな]される`!)'],
       jaCols:[1],
       badge:{text:'Never shorten!',tone:'sand'},
      },
      {
       cells:['Group 2 (ichidan)','食[た]べさせられる · 見[み]させられる','(never shortened!)','**NO**'],
       jaCols:[1],
       badge:{text:'Full form only',tone:'sky'},
      },
      {
       cells:['Group 3 (する / 来[く]る)','させられる · 来[こ]させられる','(never shortened!)','**NO**'],
       jaCols:[1],
       badge:{text:'Full form only',tone:'sky'},
      },
     ],
    },
   ],
   constraintNote:'**Huge contrast: Passive (`食[た]べられた`) vs Causative-Passive (`食[た]べさせられた`)!** `食[た]べられた` means **someone ate your food**; `食[た]べさせられた` means **YOU were forced to eat**! And never reverse the order into passive-then-causative (`書[か]かれさせる` ×)!',
   qa:[
    {speaker:'A',ja:'人気[にんき]のラーメン屋[や]さん、おいしかったですか。',translation:'Was that popular ramen shop good?'},
    {speaker:'B',ja:'味[あじ]はおいしかったんですが、外[そと]で一時間[いちじかん]も==待[ま]たされました==よ。',translation:'The flavor was great, though I was kept waiting outside for a whole hour.'},
   ],
  },
  examples:{
   heading:'Packed with personality for venting about long lines, childhood veggies, tough drills, and sudden chores.',
   lead:'Watch for amplifying cues like **嫌[いや]なのに** (“even though I didn’t want to”) and **〜も** on big amounts (`一時間[いちじかん]も待[ま]たされた` = “made to wait a whole hour!”).',
   sentence:{
    label:'Sentence · Childhood memory of being made to eat vegetables',
    ja:'子[こ]どものころ、母[はは]に嫌[きら]いなピーマンを毎日[まいにち]==食[た]べさせられました==。',
    translation:'As a kid, my mom made me eat green peppers I hated every single day.',
    note:'食[た]べる (Group 2, never shortened!) → 食[た]べさせられました.',
   },
   dialogue:{
    label:'Dialogue · Venting about hauling heavy boxes',
    turns:[
     {speaker:'A',ja:'わあ、すごく疲[つか]れた顔[かお]してるね。どうしたの？',translation:'Whoa, you look exhausted. What happened?'},
     {speaker:'B',ja:'イベントの会場[かいじょう]で、重[おも]い箱[はこ]を十個[じゅっこ]も==運[はこ]ばされた==んだよ。',translation:'At the event venue, I was made to carry ten heavy boxes!'},
    ],
    note:'運[はこ]ぶ (Group 1 non-す) → short form 運[はこ]ばされた sounds crisp and natural!',
   },
   reading:{
    label:'Short reading · First days in middle school track club',
    ja:'中学校[ちゅうがっこう]で陸上部[りくじょうぶ]に入[はい]ったばかりのころ、毎日[まいにち]の練習[れんしゅう]は本当[ほんとう]に厳[きび]しかったです。先輩[せんぱい]にグラウンドを何周[なんしゅう]も==走[はし]らされ==、腕立[うでた]て伏[ふ]せも五十回[ごじっかい]==させられました==。最初[さいしょ]はつらかったですが、おかげで体力[たいりょく]がつきました。',
    translation:'When I first joined the track club in middle school, daily practice was brutal. Our seniors made us run lap after lap around the field and made us do fifty push-ups. It was rough at first, yet thanks to that I built up stamina.',
    note:'走[はし]らされ (short Group 1) and させられました (Group 3) convey grueling, involuntary effort.',
   },
   comparison:{
    heading:'Comparison · 使役受身形[しえきうけみけい] (Made to V) vs 受身形[うけみけい] (Was V-ed)',
    columns:[
     {label:'使役受身形[しえきうけみけい] (G126)',tone:'mint'},
     {label:'受身形[うけみけい] (G114/G115)',tone:'sky'},
    ],
    rows:[
     {aspect:'Who performs V?',cells:['**Subject A themselves** (forced/made by B)','**Someone else B** (affecting A or A’s item)']},
     {aspect:'食[た]べる',ja:true,cells:['母[はは]に野菜[やさい]を==食[た]べさせられた==。(I ate)','弟[おとうと]にケーキを==食[た]べられた==。(Brother ate)']},
     {aspect:'買[か]う',ja:true,cells:['高[たか]い服[ふく]を==買[か]わされた==。(I bought)','最後[さいご]の一[ひと]つを==買[か]われた==。(Someone bought)']},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Always Causative first then Passive (書かせられる), NEVER 書かれさせる!',
     wrong:'先生[せんせい]に漢字[かんじ]を百回[ひゃっかい]書[か]かれさせられました。',
     right:'先生[せんせい]に漢字[かんじ]を百回[ひゃっかい]==書[か]かされました==。',
     reason:'The order is always **Causative (`書[か]かせる`) → Passive (`書[か]かせられる` / short `書[か]かされる`)**, never reversed!',
    },
    {
     kind:'boundary',
     badge:'Verbs ending in す (話す) and Group 2 (食べる) NEVER shorten!',
     wrong:'パーティーでみんなの前[まえ]でスピーチを話[はな]されました。（meaning: was made to give a speech）',
     right:'パーティーでみんなの前[まえ]でスピーチを==話[はな]させられました==。',
     reason:'`話[はな]す` ends in `す`—shortening it to `話[はな]される` produces the **plain passive** (“be talked about”)! Always keep full **話[はな]させられる**.',
    },
   ],
  },
  writing:{
   heading:'Share one time you were kept waiting, made to train hard, or forced to eat something you disliked using 使役受身形[しえきうけみけい]!',
   prompt:'Write 1–2 sentences using （B）に + 使役受身形[しえきうけみけい]ました.',
   starter:'（time）、（B）==に==（V使役受身形[しえきうけみけい]）==ました==。',
   aids:[
    {ja:'待[ま]たされました',meaning:'was kept waiting'},
    {ja:'食[た]べさせられました',meaning:'was made to eat'},
    {ja:'書[か]かされました',meaning:'was made to write'},
    {ja:'走[はし]らされました',meaning:'was made to run'},
    {ja:'残業[ざんぎょう]させられました',meaning:'was made to work overtime'},
   ],
   placeholder:'Write your causative-passive experience…',
   rubric:[
    'Builds causative first then passive (only shortening Group 1 verbs not ending in す).',
    'Clearly distinguishes being made to act from the plain passive.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Strict order',value:'Dictionary V → **Causative** → **Passive (`+られる`)**'},
    {key:'Group 1 (non-す)',value:'書[か]かせられる → short ==書[か]かされる== · ==待[ま]たされる==',isJa:true},
    {key:'Group 1 (ends in す)',value:'話[はな]す → ==話[はな]させられる== (**never shortens!**)',isJa:true},
    {key:'Group 2 / Group 3',value:'食[た]べ==させられる== · ==させられる== · 来[こ]==させられる==',isJa:true},
   ],
   exceptionTitle:'Watch -す verbs & plain passive!',
   exceptionBody:'`話[はな]させられる` never shortens! And contrast **食[た]べさせられた** (made to eat) vs **食[た]べられた** (had your food eaten)!',
   reminder:{ja:'人気[にんき]の店[みせ]で一時間[いちじかん]も==待[ま]たされました==。',translation:'I was kept waiting a whole hour at that popular restaurant.'},
   relatedTitle:'Causative & passive family',
   related:[
    {ja:'使役形[しえきけい]',meaning:'forming the causative (G120)'},
    {ja:'〜させる (making)',meaning:'authority’s perspective (G122)'},
    {ja:'受身形[うけみけい]',meaning:'plain passive (G113)'},
   ],
  },
  practiceLead:'Stack causative first then passive (shortening only Group 1 verbs not ending in す to 〜される) to express being made or forced to act.',
 },
};
