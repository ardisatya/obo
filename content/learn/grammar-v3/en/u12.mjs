export default {
 G075:{
  id:'G075',
  strandLabel:'Verb Forms & Syntax',
  meaning:{
   heading:'The all-purpose “comma” that connects verbs.',
   lead:'The て-form does not finish a sentence by itself—instead, it turns a verb into a connector so you can **chain actions together** and build essential patterns like **〜てください** (please) and **〜てもいい** (may I).',
   beforeAfter:{
    beforeLabel:'Before · Two choppy sentences',
    beforeText:'本[ほん]を買[か]います。家[いえ]へ帰[かえ]ります。',
    beforeIsJapanese:true,
    beforeSub:'I buy a book. I go home.',
    afterLabel:'After · Joined with て-form',
    afterJa:'本[ほん]を買[か]==って==、家[いえ]へ帰[かえ]ります。',
    afterSub:'I buy a book, and then go home.',
   },
   breakdownTitle:'Role of each piece in the sentence',
   tokens:[
    {ja:'本[ほん]を',role:'Object of action 1',literal:'a book'},
    {ja:'買[か]って、',role:'Action 1 · て-form',literal:'buy, and…',focus:true},
    {ja:'家[いえ]へ帰[かえ]ります。',role:'Action 2 · Finale',literal:'go home'},
   ],
  },
  formation:{
   heading:'Change the verb ending according to its group.',
   lead:'Group 1 takes a bit of memorization at first, but it **pays off twice**—the exact same sound changes will come back when you learn the past た-form.',
   chainTitle:'Sample transformation (Group 1 · く ending)',
   chainKind:'transform',
   steps:[
    {form:'書[か]==く==',label:'Dictionary form'},
    {form:'書[か] + ==いて==',label:'Swap く → いて'},
    {form:'書[か]いて',label:'て-form',focus:true},
   ],
   tables:[
    {
     heading:'て-form conjugation table',
     headers:['Group','Rule','Dictionary form','て-form'],
     rows:[
      {cells:['Group 1','う・つ・る → ==って==','買[か]う・待[ま]つ・取[と]る','買[か]==って==・待[ま]==って==・取[と]==って=='],jaCols:[1,2,3]},
      {cells:['Group 1','む・ぶ・ぬ → ==んで==','読[よ]む・遊[あそ]ぶ・死[し]ぬ','読[よ]==んで==・遊[あそ]==んで==・死[し]==んで=='],jaCols:[1,2,3]},
      {cells:['Group 1','く→==いて== / ぐ→==いで==','書[か]く・泳[およ]ぐ','書[か]==いて==・泳[およ]==いで=='],jaCols:[1,2,3]},
      {cells:['Group 1','す → ==して==','話[はな]す','話[はな]==して=='],jaCols:[1,2,3]},
      {cells:['Exception','行[い]く → ==って==','行[い]く','行[い]==って=='],jaCols:[1,2,3],badge:{text:'Exception',tone:'sand'}},
      {cells:['Group 2','る → ==て==','食[た]べる・見[み]る','食[た]べ==て==・見[み]==て=='],jaCols:[1,2,3]},
      {cells:['Group 3','Irregular','する・来[く]る','==して==・==来[き]て=='],jaCols:[2,3]},
     ],
    },
   ],
  },
  examples:{
   heading:'See the て-form in action & avoid the classic traps.',
   lead:'Notice how the て-form makes polite requests and sequences of daily actions flow naturally.',
   sentence:{
    label:'Sentence · Polite request',
    ja:'ここに名前[なまえ]を書[か]==いて==ください。',
    translation:'Please write your name here.',
    note:'書[か]く (Group 1, く ending) turns into 書[か]いて before ください.',
   },
   dialogue:{
    label:'Dialogue · Asking someone to wait',
    turns:[
     {speaker:'A',ja:'ちょっと待[ま]==って==ください。',translation:'Please wait a moment.'},
     {speaker:'B',ja:'はい、分[わ]かりました。',translation:'Sure, got it.'},
    ],
    note:'待[ま]つ ends in つ, so it changes directly to 待[ま]って.',
   },
   reading:{
    label:'Short reading · Morning routine',
    ja:'朝[あさ]ごはんを食[た]べ==て==、コーヒーを飲[の]==んで==、会社[かいしゃ]へ行[い]きます。',
    translation:'I eat breakfast, drink coffee, and then head to work.',
    note:'食[た]べる (Group 2 → 食[た]べて) and 飲[の]む (Group 1 む → 飲[の]んで) link smoothly in order.',
   },
   comparison:{
    heading:'Watch closely · Group 1 る-endings vs Group 2',
    leftLabel:'Group 1 (る → って)',
    rightLabel:'Group 2 (る → て)',
    rows:[
     {aspect:'Dictionary',left:'帰[かえ]る・取[と]る・作[つく]る',right:'食[た]べる・見[み]る・寝[ね]る',ja:true},
     {aspect:'て-form',left:'帰[かえ]==って==・取[と]==って==・作[つく]==って==',right:'食[た]べ==て==・見[み]==て==・寝[ね]==て==',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Most common exception',
     wrong:'駅[えき]へ行[い]いてください。',
     right:'駅[えき]へ行[い]==って==ください。',
     reason:'Even though it ends in く, **行[い]く is a mandatory exception**: its て-form is **行[い]って**, never いいて.',
    },
    {
     kind:'boundary',
     badge:'Group 1 disguised as Group 2',
     wrong:'家[いえ]へ帰[かえ]てください。',
     right:'家[いえ]へ帰[かえ]==って==ください。',
     reason:'**帰[かえ]る** (return home) is Group 1, not Group 2—so it takes the small っ (**帰[かえ]って**).',
    },
   ],
  },
  writing:{
   heading:'Now try converting & writing a sentence.',
   prompt:'Write one polite request with 〜てください or chain two actions using the て-form.',
   aids:[
    {ja:'読[よ]む → 読[よ]==んで==',meaning:'read'},
    {ja:'見[み]る → 見[み]==て==',meaning:'watch / see'},
    {ja:'行[い]く → 行[い]==って==',meaning:'go'},
    {ja:'ください',meaning:'please'},
   ],
   placeholder:'Example: 本を読んで、寝ます…',
   rubric:[
    'The て-form ending matches the verb’s group.',
    'If you used 行[い]く or 帰[かえ]る, it includes the small っ (行[い]って / 帰[かえ]って).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Group 1',value:'う・つ・る → ==って==',isJa:true},
    {key:'Group 1',value:'む・ぶ・ぬ → ==んで==',isJa:true},
    {key:'Group 1',value:'く→==いて== / ぐ→==いで== / す→==して==',isJa:true},
    {key:'Group 2',value:'る → ==て==',isJa:true},
    {key:'Group 3',value:'する→==して== · 来[く]る→==来[き]て==',isJa:true},
   ],
   exceptionTitle:'Must-know exceptions',
   exceptionBody:'**行[い]く → 行[い]って** (never いいて) · **帰[かえ]る → 帰[かえ]って** (Group 1).',
   reminder:{ja:'ここに名前[なまえ]を書[か]==いて==ください。',translation:'Please write your name here.'},
   relatedTitle:'Next patterns built on Vて',
   related:[
    {ja:'Vてください',meaning:'please do'},
    {ja:'Vてもいい',meaning:'may I'},
    {ja:'Vています',meaning:'in progress'},
    {ja:'Vてから',meaning:'after doing'},
   ],
  },
  practiceLead:'Identify the verb group and its final syllable before choosing or typing the て-form.',
 },

 G076:{
  id:'G076',
  strandLabel:'Action Sequences · Chaining Vて',
  meaning:{
   heading:'Chain two or more actions in time order in one smooth sentence.',
   lead:'Instead of chopping your story into stiff mini-sentences, link actions in sequence with **V₁て、V₂ます**! The **final verb alone** sets the tense (present, past, or suggestion) for the entire chain.',
   beforeAfter:{
    beforeLabel:'Two choppy sentences',
    beforeText:'公園[こうえん]へ行[い]きました。写真[しゃしん]を撮[と]りました。',
    beforeIsJapanese:true,
    beforeSub:'I went to the park. I took photos.',
    afterLabel:'Joined smoothly in one sentence',
    afterJa:'公園[こうえん]へ==行[い]って==、写真[しゃしん]を撮[と]りました。',
    afterSub:'I went to the park and took photos.',
   },
   breakdownTitle:'Sentence breakdown · chronological order, tense sits on the last verb',
   tokens:[
    {ja:'公園[こうえん]へ==行[い]って==、',role:'Action 1 (て-form)',literal:'went to the park, and…',focus:true},
    {ja:'写真[しゃしん]を撮[と]りました',role:'Action 2 (sets tense)',literal:'took photos (past)'},
   ],
  },
  formation:{
   heading:'Put earlier verbs in て-form and close with one final verb.',
   lead:'You can link two or three sequential steps (**V₁て、V₂て、V₃ます**). Remember: the て-form itself is **tenseless**—if the final verb is ました, every earlier action automatically becomes past too.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V₁ (て-form)、',label:'Action 1',focus:true},
    {form:'(V₂ て-form、)',label:'Action 2 (optional)'},
    {form:'Final V',label:'Last action + tense'},
   ],
   workedParts:['朝[あさ]起[お]==きて==、','顔[かお]を洗[あら]==って==、','朝[あさ]ごはんを食[た]べます。'],
   workedTranslation:'In the morning I wake up, wash my face, and eat breakfast.',
   tables:[
    {
     heading:'Chaining Vて with different final verb endings',
     headers:['Final tense','Example sentence','Meaning'],
     rows:[
      {cells:['Routine (ます)','シャワーを浴[あ]==びて==、寝[ね]ます。','I take a shower and go to bed.'],jaCols:[1]},
      {cells:['Past (ました)','渋谷[しぶや]へ==行[い]って==、映画[えいが]を見[み]ました。','I went to Shibuya and watched a movie.'],jaCols:[1],badge:{text:'Past',tone:'mint'}},
      {cells:['Suggestion (ましょう)','カフェに==入[はい]って==、少[すこ]し話[はな]しましょう。','Let’s go into a café and chat a bit.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'昨日[きのう]、何[なに]をしましたか。',translation:'What did you do yesterday?'},
    {speaker:'B',ja:'図書館[としょかん]へ==行[い]って==、本[ほん]を借[か]りました。',translation:'I went to the library and borrowed a book.'},
   ],
  },
  examples:{
   heading:'Actions must follow real chronological order.',
   lead:'**V₁て、V₂** is ideal for giving directions, explaining recipes, or narrating your day—keep each sentence to 2–3 verbs so it stays crisp and readable.',
   sentence:{
    label:'Sentence · Giving street directions',
    ja:'この道[みち]をまっすぐ==行[い]って==、右[みぎ]へ曲[ま]がってください。',
    translation:'Go straight down this street, then turn right.',
    note:'Classic directions structure: step 1 (行[い]って) → step 2 (曲[ま]がってください).',
   },
   dialogue:{
    label:'Dialogue · After-work routine',
    turns:[
     {speaker:'A',ja:'毎日[まいにち]、仕事[しごと]のあと何[なに]をしますか。',translation:'What do you do after work every day?'},
     {speaker:'B',ja:'スーパーで野菜[やさい]を==買[か]って==、うちへ==帰[かえ]って==、料理[りょうり]をします。',translation:'I buy vegetables at the supermarket, go home, and cook.'},
    ],
    note:'All three actions line up cleanly in the exact order they happen.',
   },
   reading:{
    label:'Short reading · Saturday afternoon with a friend',
    ja:'土曜日[どようび]、駅[えき]で友達[ともだち]に==会[あ]って==、一緒[いっしょ]にランチを食[た]べました。それから、公園[こうえん]を==散歩[さんぽ]して==、カフェでコーヒーを飲[の]みました。',
    translation:'On Saturday I met a friend at the station and had lunch together. After that, we strolled through the park and drank coffee at a café.',
    note:'Breaking long stories with それから (“after that”) reads much better than stringing five て-forms together.',
   },
   comparison:{
    heading:'V₁て、V₂ (natural chain) vs V₁てから、V₂ (strictly “after finishing”)',
    leftLabel:'V₁て、V₂',
    rightLabel:'V₁てから、V₂',
    rows:[
     {aspect:'Feel',left:'**Smooth, everyday sequence**',right:'Emphasizes **completing V₁ first** before V₂'},
     {aspect:'Length',left:'Can link 2–3 steps in one sentence',right:'Usually used **once** per sentence'},
     {aspect:'Example',left:'手[て]を==洗[あら]って==、食[た]べます。',right:'手[て]を==洗[あら]ってから==、食[た]べます。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not put ました mid-sentence',
     wrong:'家[いえ]に帰[かえ]りました、寝[ね]ます。',
     right:'家[いえ]に==帰[かえ]って==、寝[ね]ます。',
     reason:'To join two sequential actions in one sentence, put the first verb in **て-form**, not ました.',
    },
    {
     kind:'boundary',
     badge:'Do not link verbs with と',
     wrong:'ご飯[はん]を食[た]べると寝[ね]ます。',
     right:'ご飯[はん]を==食[た]べて==、寝[ね]ます。',
     reason:'と does not mean “and then” between verbs—use the **て-form** to chain actions.',
    },
   ],
  },
  writing:{
   heading:'Try chaining two or three daily actions.',
   prompt:'Write 2 sentences using V₁て、V₂ます/ました about your morning routine or what you did yesterday.',
   aids:[
    {ja:'起[お]きて',meaning:'wake up, and'},
    {ja:'行[い]って',meaning:'go, and'},
    {ja:'買[か]って',meaning:'buy, and'},
    {ja:'帰[かえ]って',meaning:'go home, and'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Earlier verbs are in て-form, and tense is shown only on the final verb.',
    'The actions appear in chronological order.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V₁==て==、V₂ます / ました / ましょう',isJa:true},
    {key:'Order',value:'Action 1 happens first → then Action 2'},
    {key:'Tense',value:'Decided only by the final verb'},
    {key:'Style tip',value:'Keep 2–3 verbs per sentence for clarity'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never connect sequential verbs with **と** or drop **ました** in the middle—always link with the **て-form**.',
   reminder:{ja:'公園[こうえん]へ==行[い]って==、写真[しゃしん]を撮[と]りました。',translation:'I went to the park and took photos.'},
   relatedTitle:'Other verb-linking patterns',
   related:[
    {ja:'V てから',meaning:'after finishing V₁, V₂'},
    {ja:'V たり、V たりする',meaning:'sample actions (any order)'},
    {ja:'それから',meaning:'after that (new sentence)'},
   ],
  },
  practiceLead:'Convert earlier verbs cleanly into て-form and place tense strictly on the final verb.',
 },

 G077:{
  id:'G077',
  strandLabel:'Time Sequence · After Doing',
  meaning:{
   heading:'Show sequence (“after finishing V₁, then V₂”) with V₁てから.',
   lead:'Attach **から** right after the て-form (**V₁てから、V₂**) whenever you want to underline the sequence: **finish V₁ first**, and only then do V₂.',
   beforeAfter:{
    beforeLabel:'Simple chain (Vて、)',
    beforeText:'宿題[しゅくだい]をして、ゲームをします。',
    beforeIsJapanese:true,
    beforeSub:'I do homework and play games.',
    afterLabel:'Emphasize “after finishing” (Vてから)',
    afterJa:'宿題[しゅくだい]を==してから==、ゲームをします。',
    afterSub:'After finishing my homework, I play games.',
   },
   breakdownTitle:'Sentence breakdown · V₁ completes first, then V₂ follows',
   tokens:[
    {ja:'宿題[しゅくだい]を==して==',role:'Prerequisite action (て-form)',literal:'do homework'},
    {ja:'==から==、',role:'“After …”',literal:'after finishing',focus:true},
    {ja:'ゲームをします',role:'Next action',literal:'play games'},
   ],
  },
  formation:{
   heading:'Attach から directly after the て-form.',
   lead:'Just like Vて, the final verb alone shows tense (present, past, request). Keep **てから** to **one pivot per sentence** rather than repeating it.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V₁ (て-form)',label:'Action finished first'},
    {form:'==から==、',label:'“After …”',focus:true},
    {form:'V₂',label:'Following action'},
   ],
   workedParts:['仕事[しごと]が終[お]わって','==から==、','友達[ともだち]と飲[の]みに行[い]きます。'],
   workedTranslation:'After work finishes, I’ll go out for drinks with friends.',
   tables:[
    {
     heading:'Natural everyday uses of Vてから',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['Instructions','手[て]を==洗[あら]ってから==、料理[りょうり]してください。','After washing your hands, please cook.'],jaCols:[1],badge:{text:'Instruction',tone:'mint'}},
      {cells:['Work schedule','昼[ひる]ごはんを==食[た]べてから==、会議[かいぎ]を始[はじ]めます。','After eating lunch, we’ll start the meeting.'],jaCols:[1]},
      {cells:['Ongoing “since”','日本[にほん]へ==来[き]てから==、毎日[まいにち]が楽[たの]しいです。','Since coming to Japan, every day has been fun.'],jaCols:[1],badge:{text:'Since…',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつ掃除[そうじ]をしますか。',translation:'When do you clean?'},
    {speaker:'B',ja:'朝[あさ]ごはんを==食[た]べてから==、掃除[そうじ]をします。',translation:'I clean after eating breakfast.'},
   ],
  },
  examples:{
   heading:'Crystal clear for instructions, house rules, and step-by-step plans.',
   lead:'Bonus meaning: when followed by an ongoing present state, **Vてから** also means **“since …”** (**日本[にほん]へ来[き]てから、二年[にねん]になります** = “It has been two years since I came to Japan”).',
   sentence:{
    label:'Sentence · After-class plans',
    ja:'授業[じゅぎょう]が==終[お]わってから==、図書館[としょかん]へ行[い]きます。',
    translation:'After class ends, I’ll go to the library.',
    note:'Highlights that going to the library happens right after class wraps up.',
   },
   dialogue:{
    label:'Dialogue · Checking before heading out',
    turns:[
     {speaker:'A',ja:'もう出[で]かけましょうか。',translation:'Shall we head out now?'},
     {speaker:'B',ja:'ちょっと待[ま]って。天気予報[てんきよほう]を==見[み]てから==、出[で]かけましょう。',translation:'Hang on. Let’s check the weather forecast first, then head out.'},
    ],
    note:'Vてから makes a quick “let’s do X first” suggestion sound clear and natural.',
   },
   reading:{
    label:'Short reading · House rules',
    ja:'うちへ==帰[かえ]ってから==、まず手[て]を洗[あら]ってください。宿題[しゅくだい]を==終[お]わらせてから==、テレビを見[み]てもいいですよ。',
    translation:'After getting home, please wash your hands first. After you finish your homework, you may watch TV.',
    note:'Ideal whenever one task must be completed before the next is allowed.',
   },
   comparison:{
    heading:'Vてから (“after”) vs Vる前[まえ]に (“before”)',
    leftLabel:'V₁てから、V₂',
    rightLabel:'V₁る前[まえ]に、V₂',
    rows:[
     {aspect:'Form of V₁',left:'**て-form** (食[た]べてから)',right:'**Dictionary form** (食[た]べる前[まえ]に)',ja:true},
     {aspect:'Time order',left:'**V₁ first**, then V₂',right:'**V₂ first**, then V₁'},
     {aspect:'Meaning',left:'“After doing V₁, do V₂”',right:'“Before doing V₁, do V₂”'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use た-form before から (for “after”)',
     wrong:'ご飯[はん]を食[た]べたから、出[で]かけます。',
     right:'ご飯[はん]を==食[た]べてから==、出[で]かけます。',
     reason:'Vた + から means “because I ate”, not “after eating”! Always use **Vてから** for time sequence.',
    },
    {
     kind:'boundary',
     badge:'Do not repeat てから in one sentence',
     wrong:'帰[かえ]ってから洗[あら]ってから寝[ね]ます。',
     right:'帰[かえ]==って==、洗[あら]==ってから==寝[ね]ます。',
     reason:'Use **てから** only **once** per sentence; link extra steps with plain て-form.',
    },
   ],
  },
  writing:{
   heading:'Try writing two step-by-step plans with Vてから.',
   prompt:'Write 2 sentences using Vてから about what you do after coming home or after eating.',
   aids:[
    {ja:'帰[かえ]ってから',meaning:'after returning home'},
    {ja:'食[た]べてから',meaning:'after eating'},
    {ja:'終[お]わってから',meaning:'after finishing'},
    {ja:'勉強[べんきょう]します',meaning:'study'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses て-form (never た-form or dictionary form) right before から.',
    'Uses てから only once per sentence.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V₁==てから==、V₂',isJa:true},
    {key:'Meaning 1',value:'“After finishing V₁, then V₂”'},
    {key:'Meaning 2',value:'“Since V₁ …” (with present state)'},
    {key:'Watch out',value:'V==た==から = “because…” (not after!)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never confuse **Vてから** (“after”) with **Vたから** (“because”), and use **てから** at most once per sentence.',
   reminder:{ja:'宿題[しゅくだい]を==してから==、ゲームをします。',translation:'After finishing my homework, I play games.'},
   relatedTitle:'Other sequence patterns',
   related:[
    {ja:'V る前[まえ]に',meaning:'before doing V'},
    {ja:'V て、V ます',meaning:'everyday sequence'},
    {ja:'V た後[あと]で',meaning:'after doing V (alt)'},
   ],
  },
  practiceLead:'Put the first verb in て-form before から and keep “after” (Vてから) distinct from “because” (Vたから).',
 },

 G078:{
  id:'G078',
  strandLabel:'Verb Patterns · Sample Activities',
  meaning:{
   heading:'Give examples of activities (“doing things like X and Y”) with Vたり、Vたりします.',
   lead:'When someone asks **“What do you do on weekends?”** and you want to mention a couple of examples (in no strict order, implying you do other things too), use **V₁たり、V₂たりします**—the verb twin of や…など!',
   beforeAfter:{
    beforeLabel:'Strict chronological order (Vて、)',
    beforeText:'本[ほん]を読[よ]んで、音楽[おんがく]を聞[き]きます。',
    beforeIsJapanese:true,
    beforeSub:'I read a book, and then listen to music.',
    afterLabel:'Representative examples (Vたり、Vたりします)',
    afterJa:'本[ほん]を==読[よ]んだり==、音楽[おんがく]を==聞[き]いたりします==。',
    afterSub:'I do things like reading books and listening to music.',
   },
   breakdownTitle:'Sentence breakdown · た-form + り, always closed with します',
   tokens:[
    {ja:'本[ほん]を==読[よ]んだり==、',role:'Sample activity 1',literal:'reading books…',focus:true},
    {ja:'音楽[おんがく]を==聞[き]いたり==',role:'Sample activity 2',literal:'listening to music…',focus:true},
    {ja:'==します==',role:'Closer (sets tense)',literal:'do (etc.)',focus:true},
   ],
  },
  formation:{
   heading:'Take the た-form, add り, and finish with します.',
   lead:'Two classic spots to watch: (1) if the た-form ends in **だ** (飲[の]んだ, 読[よ]んだ), it becomes **だり** (**飲[の]んだり**, **読[よ]んだり**); (2) **never forget します/しました** at the end!',
   chainTitle:'た-form → たり-form',
   chainKind:'transform',
   steps:[
    {form:'た-form',label:'食[た]べた / 読[よ]んだ'},
    {form:'Add り',label:'食[た]べ==たり== / 読[よ]ん==だり=='},
    {form:'V₁==たり==、V₂==たりします==',label:'Always close with します',focus:true},
   ],
   tables:[
    {
     heading:'Converting た/だ → たり/だり & closing with します',
     headers:['た-form','たり-form','Example sentence'],
     rows:[
      {cells:['見[み]た・買[か]った','見[み]==たり==・買[か]っ==たり==','映画[えいが]を見[み]==たり==、買[か]い物[もの]をし==たりしました==。'],jaCols:[0,1,2]},
      {cells:['読[よ]んだ・遊[あそ]んだ','読[よ]ん==だり==・遊[あそ]ん==だり==','本[ほん]を読[よ]ん==だり==、公園[こうえん]で遊[あそ]ん==だりします==。'],jaCols:[0,1,2],badge:{text:'Use だり!',tone:'sand'}},
      {cells:['With “want to”','… ==たりしたいです==','京都[きょうと]でお寺[てら]を見[み]==たり==、抹茶[まっちゃ]を飲[の]ん==だりしたいです==。'],jaCols:[1,2],badge:{text:'Want to',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'休[やす]みの日[ひ]はいつも何[なに]をしますか。',translation:'What do you usually do on your days off?'},
    {speaker:'B',ja:'掃除[そうじ]をし==たり==、洗濯[せんたく]をし==たりします==。',translation:'I do things like cleaning and laundry.'},
   ],
  },
  examples:{
   heading:'Perfect for describing weekends, vacations, and hobbies naturally.',
   lead:'Every tense or mood change (past **しました**, desire **したいです**, suggestion **しましょう**) sits strictly on the final **します**—the **たり** parts stay unchanged!',
   sentence:{
    label:'Sentence · Vacation wishlist',
    ja:'夏休[なつやす]みは海[うみ]で泳[およ]==いだり==、山[やま]に登[のぼ]==ったりしたいです==。',
    translation:'Over summer break I want to do things like swim in the ocean and hike in the mountains.',
    note:'Watch 泳[およ]ぐ → 泳[およ]いだ → 泳[およ]いだり (voiced だり).',
   },
   dialogue:{
    label:'Dialogue · Weekend recap',
    turns:[
     {speaker:'A',ja:'週末[しゅうまつ]は何[なに]をしましたか。',translation:'What did you do over the weekend?'},
     {speaker:'B',ja:'友達[ともだち]とカフェで話[はな]==したり==、買[か]い物[もの]を==したりしました==。',translation:'I chatted at a café with a friend, did some shopping, stuff like that.'},
    ],
    note:'Because it happened last weekend, the closing verb becomes しました.',
   },
   reading:{
    label:'Short reading · Relaxing New Year at home',
    ja:'お正月[しょうがつ]は家族[かぞく]とゆっくり過[す]ごしました。おいしい料理[りょうり]を食[た]べ==たり==、テレビを見[み]==たり==、トランプをし==たりしました==。とても楽[たの]しかったです。',
    translation:'I spent New Year’s relaxing with my family. We ate delicious food, watched TV, played cards, and so on. It was wonderful.',
    note:'You can list two or three sample activities with たり and close once with しました.',
   },
   comparison:{
    heading:'Vたり、Vたりします vs Vて、Vます',
    leftLabel:'V₁たり、V₂たりします',
    rightLabel:'V₁て、V₂ます',
    rows:[
     {aspect:'Order',left:'**No strict order** (representative examples)',right:'**Chronological order** (V₁ then V₂)'},
     {aspect:'Completeness',left:'**Open sample** (other things happened too)',right:'Direct sequence of the named steps'},
     {aspect:'Ending',left:'**Must** close with します / しました',right:'Closes directly with V₂'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Forgetting します at the end',
     wrong:'本[ほん]を読[よ]んだり、寝[ね]たり。',
     right:'本[ほん]を==読[よ]んだり==、寝[ね]==たりします==。',
     reason:'A complete polite sentence with たり〜たり **always requires します / しました / したいです** at the end.',
    },
    {
     kind:'error',
     badge:'Forgetting だり on む・ぶ・ぬ・ぐ verbs',
     wrong:'本[ほん]を読[よ]んたり、飲[の]んたりします。',
     right:'本[ほん]を==読[よ]んだり==、==飲[の]んだり==します。',
     reason:'Because the た-forms of 読[よ]む and 飲[の]む end in **だ** (読[よ]んだ, 飲[の]んだ), add り to get **だり**.',
    },
   ],
  },
  writing:{
   heading:'Try listing sample weekend activities with Vたり、Vたりします.',
   prompt:'Write 2 sentences using Vたり、Vたりします/しました (one about usual days off and one about last weekend).',
   aids:[
    {ja:'見[み]たり',meaning:'watching…'},
    {ja:'読[よ]んだり',meaning:'reading…'},
    {ja:'買[か]い物[もの]をしたり',meaning:'shopping…'},
    {ja:'します / しました',meaning:'do / did'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses たり and だり matching each verb’s た-form.',
    'Closes the sentence cleanly with します / しました / したいです.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V₁==たり==、V₂==たりします==',isJa:true},
    {key:'Formation',value:'た-form + り (た→==たり== · だ→==だり==)',isJa:true},
    {key:'Tense / mood',value:'Change final します → ==しました== / ==したいです==',isJa:true},
    {key:'Nuance',value:'Sample activities (any order)'},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never drop **します / しました** at the end, and keep voiced **だり** for む・ぶ・ぬ・ぐ verbs (**読[よ]んだり, 泳[およ]いだり**).',
   reminder:{ja:'休[やす]みの日[ひ]は本[ほん]を==読[よ]んだり==、音楽[おんがく]を==聞[き]いたりします==。',translation:'On my days off I do things like reading books and listening to music.'},
   relatedTitle:'Other listing patterns',
   related:[
    {ja:'N₁ や N₂ など',meaning:'open examples for nouns'},
    {ja:'V て、V ます',meaning:'sequential actions'},
    {ja:'V た (普通形[ふつうけい])',meaning:'base for たり'},
   ],
  },
  practiceLead:'Build たり/だり cleanly from the た-form and always close the sentence with します/しました.',
 },

 G079:{
  id:'G079',
  strandLabel:'Time Clauses · When (とき)',
  meaning:{
   heading:'Say “when doing something” using Plain Verb + とき.',
   lead:'Attach **とき** (“when / at the time”) right after a plain-form verb to anchor when your main action happens. Crucial N5 insight: **Vる + とき** vs **Vた + とき** cleanly separates “before/on the way” from “after arriving/finishing”!',
   beforeAfter:{
    beforeLabel:'No situation mentioned',
    beforeText:'辞書[じしょ]を使[つか]います。',
    beforeIsJapanese:true,
    beforeSub:'I use a dictionary. (When?)',
    afterLabel:'Add a time clause with とき',
    afterJa:'漢字[かんじ]が分[わ]からない==とき==、辞書[じしょ]を使[つか]います。',
    afterSub:'When I don’t understand a kanji, I use a dictionary.',
   },
   breakdownTitle:'Sentence breakdown · verb before とき is always plain form',
   tokens:[
    {ja:'漢字[かんじ]が分[わ]からない',role:'Plain verb (ない)',literal:'don’t know kanji'},
    {ja:'==とき==、',role:'Time clause marker',literal:'when',focus:true},
    {ja:'辞書[じしょ]を使[つか]います',role:'Main action',literal:'use a dictionary'},
   ],
  },
  formation:{
   heading:'Connect plain verbs (Vる / Vない / Vた) directly to とき.',
   lead:'Study this famous contrast: **日本[にほん]へ行[い]くとき** = before/while heading to Japan (not there yet); **日本[にほん]へ行[い]ったとき** = after arriving / while in Japan!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V (dict / ない / た)',label:'Time condition (plain)'},
    {form:'==とき==、',label:'“When”',focus:true},
    {form:'Main clause',label:'What happens then'},
   ],
   workedParts:['家[いえ]を出[で]る','==とき==、','「いってきます」と言[い]います。'],
   workedTranslation:'When leaving home, you say “ittekimasu”.',
   tables:[
    {
     heading:'Key contrast: Vる + とき vs Vた + とき',
     headers:['Form','Example sentence','When does the main action happen?'],
     rows:[
      {cells:['Vる + ==とき==','国[くに]へ==帰[かえ]るとき==、お土産[みやげ]を買[か]います。','**Before / on the way** back (bought in Japan)'],jaCols:[0,1],badge:{text:'Before',tone:'mint'}},
      {cells:['Vた + ==とき==','国[くに]へ==帰[かえ]ったとき==、家族[かぞく]に会[あ]いました。','**After arriving** back home'],jaCols:[0,1],badge:{text:'After',tone:'sand'}},
      {cells:['Vない + ==とき==','時間[じかん]が==ないとき==、タクシーに乗[の]ります。','When you **don’t** have time'],jaCols:[0,1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'眠[ねむ]い==とき==、どうしますか。',translation:'What do you do when you’re sleepy?'},
    {speaker:'B',ja:'コーヒーを飲[の]みます。',translation:'I drink coffee.'},
   ],
  },
  examples:{
   heading:'Great for everyday habits, travel memories, and etiquette.',
   lead:'Handy extra note for other word types before **とき**: い-adjectives attach directly (**暑[あつ]いとき**), な-adjectives take な (**暇[ひま]なとき**), and nouns take の (**子[こ]どものとき**).',
   sentence:{
    label:'Sentence · Everyday safety habit',
    ja:'道[みち]を==渡[わた]るとき==、右[みぎ]と左[ひだり]を見[み]ます。',
    translation:'When crossing the street, I look right and left.',
    note:'渡[わた]る (dictionary form) + とき = right before / while crossing.',
   },
   dialogue:{
    label:'Dialogue · Bought there vs before going',
    turns:[
     {speaker:'A',ja:'そのきれいなマグカップ、どこで買[か]いましたか。',translation:'Where did you buy that pretty mug?'},
     {speaker:'B',ja:'京都[きょうと]へ==行[い]ったとき==、買[か]いました。',translation:'I bought it when I went to Kyoto.'},
    ],
    note:'Using 行[い]ったとき shows the mug was bought once they were in Kyoto.',
   },
   reading:{
    label:'Short reading · Daily greetings in Japan',
    ja:'日本[にほん]では、家[いえ]を出[で]==るとき==、「いってきます」と言[い]います。家[いえ]に帰[かえ]==ったとき==、「ただいま」と言[い]います。ご飯[はん]を食[た]べ==るとき==、「いただきます」と言[い]います。',
    translation:'In Japan, when leaving home we say “ittekimasu”. When we get back home, we say “tadaima”. When about to eat, we say “itadakimasu”.',
    note:'Compare 出[で]るとき & 食[た]べるとき (before/at the start) with 帰[かえ]ったとき (once back home)!',
   },
   comparison:{
    heading:'Vる + とき vs Vた + とき in the same trip',
    leftLabel:'Vる + とき',
    rightLabel:'Vた + とき',
    rows:[
     {aspect:'Timing',left:'**Before / right as** V begins',right:'**After** V is completed / upon arrival'},
     {aspect:'Example',left:'東京[とうきょう]へ==行[い]くとき==、弁当[べんとう]を買[か]いました。',right:'東京[とうきょう]へ==行[い]ったとき==、お土産[みやげ]を買[か]いました。',ja:true},
     {aspect:'Where bought',left:'Bought a bento **before leaving** for Tokyo',right:'Bought souvenirs **in Tokyo** after arriving'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never use ます-form before とき',
     wrong:'寝[ね]ますとき、電気[でんき]を消[け]します。',
     right:'==寝[ね]るとき==、電気[でんき]を消[け]します。',
     reason:'Verbs before とき must be in **plain form** (寝[ね]るとき, 寝[ね]ないとき, 寝[ね]たとき), never ます.',
    },
    {
     kind:'boundary',
     badge:'Mixing up Vる vs Vた',
     wrong:'日本[にほん]へ来[く]るとき、見[み]ました。',
     right:'日本[にほん]へ==来[き]たとき==、見[み]ました。',
     reason:'If you saw something **after** arriving in Japan, use the た-form (**来[き]たとき**), not 来[く]るとき.',
    },
   ],
  },
  writing:{
   heading:'Try writing two “when …” sentences with V + とき.',
   prompt:'Write 2 sentences using Plain Verb + とき (one with Vる/Vない and one past experience with Vた + とき).',
   aids:[
    {ja:'分[わ]からないとき',meaning:'when I don’t understand'},
    {ja:'出[で]かけるとき',meaning:'when going out'},
    {ja:'行[い]ったとき',meaning:'when I went to…'},
    {ja:'〜とき',meaning:'when'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses plain form (Vる / Vない / Vた), never ます, right before とき.',
    'Matches Vる (before/at start) vs Vた (after finishing/arriving) accurately.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Before / as',value:'V (dict) + ==とき==',isJa:true},
    {key:'After / once',value:'V (た) + ==とき==',isJa:true},
    {key:'When not…',value:'V (ない) + ==とき==',isJa:true},
    {key:'Other words',value:'い-adj + とき · な-adj + なとき · N + のとき',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **plain form** before とき (never ます), and check **Vる + とき** (before/heading to) vs **Vた + とき** (after arriving/finishing).',
   reminder:{ja:'漢字[かんじ]が分[わ]からない==とき==、辞書[じしょ]を使[つか]います。',translation:'When I don’t understand a kanji, I use a dictionary.'},
   relatedTitle:'Other time clauses',
   related:[
    {ja:'V る前[まえ]に',meaning:'before doing V'},
    {ja:'V てから',meaning:'after doing V'},
    {ja:'V ながら',meaning:'while doing V'},
   ],
  },
  practiceLead:'Keep verbs before とき in plain form and check whether the timing calls for Vる (before/starting) or Vた (after arriving/finishing).',
 },

 G080:{
  id:'G080',
  strandLabel:'Verb Patterns · Simultaneous Actions',
  meaning:{
   heading:'Describe two simultaneous actions (“while”) with V₁ながらV₂.',
   lead:'When the same person does two things at once—like **“studying while listening to music”** or **“walking while chatting”**—attach **ながら** to the **V ます-stem** of the background action.',
   beforeAfter:{
    beforeLabel:'Two separate actions',
    beforeText:'音楽[おんがく]を聞[き]きます。勉強[べんきょう]します。',
    beforeIsJapanese:true,
    beforeSub:'I listen to music. I study. (Doesn’t show they overlap)',
    afterLabel:'Overlap them with ながら',
    afterJa:'音楽[おんがく]を聞[き]き==ながら==、勉強[べんきょう]します。',
    afterSub:'I study while listening to music.',
   },
   breakdownTitle:'Sentence breakdown · secondary action first (ながら), MAIN action last',
   tokens:[
    {ja:'音楽[おんがく]を聞[き]き',role:'Side action (V ます-stem)',literal:'listening to music'},
    {ja:'==ながら==、',role:'“While”',literal:'while',focus:true},
    {ja:'勉強[べんきょう]します',role:'MAIN action',literal:'study',focus:true},
   ],
  },
  formation:{
   heading:'Replace ます on the side action with ながら.',
   lead:'Word order matters here: **the main action always goes at the end (V₂)**, while the accompanying background action sits up front with **ながら (V₁)**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'V₁ (V ます-stem)',label:'Background action'},
    {form:'==ながら==、',label:'“While”',focus:true},
    {form:'V₂ (main action)',label:'Main action + tense',focus:true},
   ],
   workedParts:['テレビを見[み]','==ながら==、','晩[ばん]ごはんを食[た]べます。'],
   workedTranslation:'I eat dinner while watching TV.',
   tables:[
    {
     heading:'Everyday V₁ながらV₂ pairs (main action always last)',
     headers:['Side action (V₁)','Main action (V₂)','Full sentence & meaning'],
     rows:[
      {cells:['コーヒーを飲[の]み','話[はな]しましょう','コーヒーを飲[の]み==ながら==、話[はな]しましょう。（Let’s chat over coffee.）'],jaCols:[0,1,2]},
      {cells:['地図[ちず]を見[み]','歩[ある]きます','地図[ちず]を見[み]==ながら==、歩[ある]きます。（Walk while checking a map.）'],jaCols:[0,1,2]},
      {cells:['アルバイトをし','大学[だいがく]へ通[かよ]います','アルバイトをし==ながら==、大学[だいがく]へ通[かよ]っています。（Go to college while working part-time.）'],jaCols:[0,1,2],badge:{text:'Ongoing',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'いつも音楽[おんがく]を聞[き]き==ながら==勉強[べんきょう]しますか。',translation:'Do you always study while listening to music?'},
    {speaker:'B',ja:'はい、静[しず]かな音楽[おんがく]を聞[き]き==ながら==勉強[べんきょう]します。',translation:'Yes, I study while listening to calm music.'},
   ],
  },
  examples:{
   heading:'Also works for parallel life routines (“studying while working”).',
   lead:'Two requirements for **ながら**: **both actions must share the same subject**, and V₁ needs duration (not an instant one-moment verb like “wake up” or “drop”).',
   sentence:{
    label:'Sentence · Balancing work and study',
    ja:'働[はたら]き==ながら==、日本語[にほんご]を勉強[べんきょう]しています。',
    translation:'I am studying Japanese while working.',
    note:'ながら covers both exact same-second multitasking and parallel ongoing routines.',
   },
   dialogue:{
    label:'Dialogue · Safety reminder',
    turns:[
     {speaker:'A',ja:'スマホを見[み]==ながら==歩[ある]いてはいけませんよ。',translation:'You mustn’t walk while looking at your phone!'},
     {speaker:'B',ja:'あ、すみません。気[き]をつけます。',translation:'Oh, sorry. I’ll be careful.'},
    ],
    note:'Combines effortlessly with prohibitions (〜てはいけません) and requests (〜てください).',
   },
   reading:{
    label:'Short reading · Hanging out at a café',
    ja:'昨日[きのう]、友達[ともだち]とカフェへ行[い]きました。おいしいケーキを食[た]べ==ながら==、二時間[にじかん]ぐらい話[はな]しました。帰[かえ]り道[みち]も笑[わら]い==ながら==歩[ある]きました。',
    translation:'Yesterday I went to a café with a friend. We talked for about two hours while eating delicious cake. On the way home we walked while laughing too.',
    note:'Notice the main purpose always lands on V₂: talking (話[はな]しました) and walking home (歩[ある]きました).',
   },
   comparison:{
    heading:'English order (“V₂ while V₁”) vs Japanese order (“V₁ ながら V₂”)',
    leftLabel:'English (Main action first)',
    rightLabel:'Japanese (Main action last)',
    rows:[
     {aspect:'Example 1',left:'**Eat** while watching TV',right:'テレビを見[み]==ながら==、**食[た]べます**',ja:false},
     {aspect:'Example 2',left:'**Drive** while listening to the radio',right:'ラジオを聞[き]き==ながら==、**運転[うんてん]します**',ja:false},
     {aspect:'Rule',left:'Main verb comes first',right:'**Main verb always comes last**'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Putting the main action before ながら',
     wrong:'運転[うんてん]しながらラジオを聞[き]きます。',
     right:'ラジオを聞[き]き==ながら==運転[うんてん]します。',
     reason:'Driving (運転[うんてん]します) is the primary task—place it **last**, with listening to the radio up front on **ながら**.',
    },
    {
     kind:'error',
     badge:'Do not use dictionary form before ながら',
     wrong:'音楽[おんがく]を聞[き]くながら勉強[べんきょう]します。',
     right:'音楽[おんがく]を==聞[き]きながら==勉強[べんきょう]します。',
     reason:'ながら always attaches to the **V ます-stem** (聞[き]きます → 聞[き]きながら), never dictionary form 聞[き]く.',
    },
   ],
  },
  writing:{
   heading:'Try writing two multitasking habits with V₁ながらV₂.',
   prompt:'Write 2 sentences using V₁ながらV₂ (making sure your primary action sits at the very end).',
   aids:[
    {ja:'音楽[おんがく]を聞[き]きながら',meaning:'while listening to music'},
    {ja:'テレビを見[み]ながら',meaning:'while watching TV'},
    {ja:'コーヒーを飲[の]みながら',meaning:'while drinking coffee'},
    {ja:'勉強[べんきょう]します',meaning:'study'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Attaches ながら cleanly to the V ます-stem (not dictionary or て-form).',
    'Places the primary action last (V₂) and the background action first (V₁).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V₁ (V ます-stem) + ==ながら==、V₂',isJa:true},
    {key:'Order',value:'Side action (V₁) + ながら → **Main action (V₂)**'},
    {key:'Subject',value:'Same person performs both V₁ and V₂'},
    {key:'Quick stems',value:'聞[き]き==ながら== · 見[み]==ながら== · し==ながら==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Attach **ながら** to the **V ます-stem** (聞[き]きながら, never 聞[き]くながら) and always place the **main action at the end**.',
   reminder:{ja:'音楽[おんがく]を聞[き]き==ながら==、勉強[べんきょう]します。',translation:'I study while listening to music.'},
   relatedTitle:'Other verb combinations',
   related:[
    {ja:'V て、V ます',meaning:'sequential actions'},
    {ja:'V たり、V たりします',meaning:'sample activities'},
    {ja:'V る + とき',meaning:'when doing V'},
   ],
  },
  practiceLead:'Use V ます-stem + ながら for the side action and always put the main activity at the end (V₂).',
 },

 G081:{
  id:'G081',
  strandLabel:'Verbs · Offering Help & Proposing',
  meaning:{
   heading:'Offer help or suggest doing something together with V ましょうか.',
   lead:'Add **か** to V ましょう (**V ましょうか**) and you get two warm, considerate expressions: **offering to help** (“Shall I carry that for you?”) and **gently proposing a joint activity** (“Shall we take a short break?”).',
   beforeAfter:{
    beforeLabel:'Direct “Let’s…” (V ましょう)',
    beforeText:'荷物[にもつ]を持[も]ちましょう。',
    beforeIsJapanese:true,
    beforeSub:'Let’s carry the bags. (Doesn’t sound like volunteering help)',
    afterLabel:'Add か to volunteer help',
    afterJa:'荷物[にもつ]を持[も]ち==ましょうか==。',
    afterSub:'Shall I carry your bags for you?',
   },
   breakdownTitle:'Sentence breakdown · context tells “Shall I…?” from “Shall we…?”',
   tokens:[
    {ja:'窓[まど]を開[あ]け==ましょうか==',role:'Offering help (“Shall I”)',literal:'shall I open the window?',focus:true},
    {ja:'少[すこ]し休[やす]み==ましょうか==',role:'Proposing (“Shall we”)',literal:'shall we rest a bit?',focus:true},
   ],
  },
  formation:{
   heading:'Change V ます to V ましょうか.',
   lead:'When someone offers help with **V ましょうか**, accept with **はい、お願[ねが]いします** (or すみません、お願[ねが]いします), or decline politely with **いいえ、大丈夫[だいじょうぶ]です / 結構[けっこう]です**.',
   chainTitle:'～ます → ～ましょうか',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'手伝[てつだ]います / 開[あ]けます'},
    {form:'V ==ましょうか==',label:'Shall I …? / Shall we …?',focus:true},
   ],
   tables:[
    {
     heading:'Two roles of V ましょうか & natural responses',
     headers:['Role','Example sentence','Accept / polite decline'],
     rows:[
      {cells:['Offering help','コピーを手伝[てつだ]い==ましょうか==。','はい、お願[ねが]いします。 / いいえ、大丈夫[だいじょうぶ]です。'],jaCols:[1,2],badge:{text:'Offer',tone:'mint'}},
      {cells:['Proposing together','そろそろ昼[ひる]ごはんに==しましょうか==。','ええ、そうしましょう！'],jaCols:[1,2],badge:{text:'Proposal',tone:'sand'}},
      {cells:['Offering pickup','駅[えき]まで迎[むか]えに行[い]き==ましょうか==。','すみません、お願[ねが]いします。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'暑[あつ]いですね。エアコンをつけ==ましょうか==。',translation:'It’s hot, isn’t it? Shall I turn on the AC?'},
    {speaker:'B',ja:'ええ、お願[ねが]いします。',translation:'Yes, please do.'},
   ],
  },
  examples:{
   heading:'Thoughtful everyday Japanese that people immediately appreciate.',
   lead:'Noticing someone juggling bags or tasks and saying **手伝[てつだ]いましょうか** (“Shall I help?”) or **持[も]ちましょうか** (“Shall I carry that?”) sounds genuinely warm and natural.',
   sentence:{
    label:'Sentence · Hosting a guest',
    ja:'お飲[の]み物[もの]、何[なに]か入[い]れ==ましょうか==。',
    translation:'Shall I make you something to drink?',
    note:'Polite and hospitable when welcoming someone at home or in the office.',
   },
   dialogue:{
    label:'Dialogue · Politely declining help',
    turns:[
     {speaker:'A',ja:'雨[あめ]が降[ふ]っていますよ。傘[かさ]を貸[か]し==ましょうか==。',translation:'It’s raining! Shall I lend you an umbrella?'},
     {speaker:'B',ja:'ありがとうございます。でも、かばんの中[なか]にありますから、大丈夫[だいじょうぶ]です。',translation:'Thank you so much! I have one in my bag, so I’m all right.'},
    ],
    note:'Opening a polite decline with ありがとうございます keeps the exchange warm.',
   },
   reading:{
    label:'Short reading · Wrapping up a meeting',
    ja:'A：「もう五時[ごじ]ですね。今日[きょう]はここまでにし==ましょうか==。」\nB：「はい、そうしましょう。資料[しりょう]の片付[かたづ]けを手伝[てつだ]い==ましょうか==。」\nA：「すみません、お願[ねが]いします。」',
    translation:'A: “It’s already five o’clock. Shall we wrap up here for today?”\nB: “Yes, let’s. Shall I help tidy up the handouts?”\nA: “Thank you, please do.”',
    note:'Both meanings of V ましょうか appear back-to-back in a real workplace exchange.',
   },
   comparison:{
    heading:'V ましょうか (offer / propose) vs V ませんか (polite invite)',
    leftLabel:'V ましょうか',
    rightLabel:'V ませんか',
    rows:[
     {aspect:'Can offer personal help?',left:'**Yes!** (“Shall I carry it?”)',right:'**No** (only invites the listener to join)'},
     {aspect:'For shared plans',left:'“Shall we…?” (casual proposal)',right:'“Would you like to…?” (initial polite invite)'},
     {aspect:'Example',left:'荷物[にもつ]を持[も]ち==ましょうか==。',right:'一緒[いっしょ]に映画[えいが]を見[み]==ませんか==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Accept help with お願いします, not ましょう',
     wrong:'はい、持[も]ちましょう。',
     right:'すみません、==お願[ねが]いします==。',
     reason:'When someone offers to do something for you (“Shall I carry it?”), accept with **お願[ねが]いします**, not ましょう.',
    },
    {
     kind:'boundary',
     badge:'Never use ませんか to volunteer help',
     wrong:'荷物[にもつ]を持[も]ちませんか。',
     right:'荷物[にもつ]を==持[も]ちましょうか==。',
     reason:'持[も]ちませんか asks the other person to carry it! To offer your own help, always use **V ましょうか**.',
    },
   ],
  },
  writing:{
   heading:'Try writing one offer of help and one proposal with V ましょうか.',
   prompt:'Write 2 sentences using V ましょうか: one volunteering to help someone and one proposing a shared activity.',
   aids:[
    {ja:'手伝[てつだ]いましょうか',meaning:'shall I help?'},
    {ja:'開[あ]けましょうか',meaning:'shall I open it?'},
    {ja:'休[やす]みましょうか',meaning:'shall we take a break?'},
    {ja:'お願[ねが]いします',meaning:'yes, please'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses V ましょうか cleanly for offering assistance and proposing plans.',
    'Does not substitute V ませんか when offering personal help.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Offer help',value:'V ==ましょうか== (“Shall I …?”)',isJa:true},
    {key:'Propose',value:'V ==ましょうか== (“Shall we …?”)',isJa:true},
    {key:'Accept help',value:'はい、お願[ねが]いします。',isJa:true},
    {key:'Decline softly',value:'いいえ、大丈夫[だいじょうぶ]です / 結構[けっこう]です。',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always volunteer help with **V ましょうか** (never V ませんか), and accept offers of help with **お願[ねが]いします**.',
   reminder:{ja:'重[おも]そうですね。荷物[にもつ]を持[も]ち==ましょうか==。',translation:'That looks heavy. Shall I carry your bags?'},
   relatedTitle:'Other suggestions & requests',
   related:[
    {ja:'V ましょう',meaning:'let’s … (direct / agreeing)'},
    {ja:'V ませんか',meaning:'would you like to …? (invite)'},
    {ja:'V てください',meaning:'please do … (request)'},
   ],
  },
  practiceLead:'Separate offering help (replied with お願[ねが]いします / 大丈夫[だいじょうぶ]です) from proposing together (replied with そうしましょう).',
 },
};
