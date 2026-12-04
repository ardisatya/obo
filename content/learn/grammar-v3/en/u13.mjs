export default {
 G082:{
  id:'G082',
  strandLabel:'Requests & Rules · Polite Requests',
  meaning:{
   heading:'Ask or instruct someone politely with V てください (“Please …”).',
   lead:'Attach **ください** right after a verb’s て-form (**V てください**) to say **“Please do …”**. It covers everyday favors, directions, instructions, and warm hospitality.',
   beforeAfter:{
    beforeLabel:'Plain action statement (～ます)',
    beforeText:'ここに名前[なまえ]を書[か]きます。',
    beforeIsJapanese:true,
    beforeSub:'I write my name here.',
    afterLabel:'Polite request (V てください)',
    afterJa:'ここに名前[なまえ]を==書[か]いてください==。',
    afterSub:'Please write your name here.',
   },
   breakdownTitle:'Sentence breakdown · て-form + ください',
   tokens:[
    {ja:'ゆっくり',role:'Manner',literal:'slowly'},
    {ja:'話[はな]==して==',role:'て-form',literal:'speak'},
    {ja:'==ください==',role:'Polite request',literal:'please',focus:true},
   ],
  },
  formation:{
   heading:'Convert the verb into て-form, then attach ください directly.',
   lead:'Once you know the て-form, this takes zero extra work! Add **すみませんが、…** (“Excuse me, could you…”) or **ちょっと…** (“for a moment”) up front to soften requests further.',
   chainTitle:'Dictionary form → V てください',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'待[ま]つ / 見[み]せる'},
    {form:'て-form',label:'待[ま]って / 見[み]せて'},
    {form:'V ==てください==',label:'待[ま]ってください / 見[み]せてください',focus:true},
   ],
   tables:[
    {
     heading:'Three everyday tones of V てください',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Asking a favor','すみませんが、塩[しお]を==取[と]ってください==。','Excuse me, could you pass the salt?'],jaCols:[1]},
      {cells:['Giving directions','次[つぎ]の角[かど]を左[ひだり]へ==曲[ま]がってください==。','Please turn left at the next corner.'],jaCols:[1]},
      {cells:['Warm hospitality','どうぞ、たくさん==食[た]べてください==。','Please help yourself and eat plenty!'],jaCols:[1],badge:{text:'Warm',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、もう少[すこ]しゆっくり==話[はな]してください==。',translation:'Excuse me, could you please speak a little more slowly?'},
    {speaker:'B',ja:'はい、分[わ]かりました。',translation:'Certainly, I understand.'},
   ],
  },
  examples:{
   heading:'Indispensable in classrooms, workplaces, and travel.',
   lead:'Quick etiquette note: to superiors or strangers, V てください alone can sound slightly instructional—opening with **すみませんが** makes it sound warm and respectful.',
   sentence:{
    label:'Sentence · In class',
    ja:'教科書[きょうかしょ]の十[じゅう]ページを==開[あ]けてください==。',
    translation:'Please open your textbook to page ten.',
    note:'開[あ]けます (Group 2) → 開[あ]けて + ください.',
   },
   dialogue:{
    label:'Dialogue · Asking for a photo',
    turns:[
     {speaker:'A',ja:'すみませんが、写真[しゃしん]を==撮[と]ってください==。',translation:'Excuse me, could you please take our photo?'},
     {speaker:'B',ja:'いいですよ。はい、チーズ！',translation:'Sure! Say cheese!'},
    ],
    note:'撮[と]る (Group 1 る-verb) → 撮[と]って + ください.',
   },
   reading:{
    label:'Short reading · Library guidelines',
    ja:'本[ほん]を借[か]りるときは、カードを受付[うけつけ]に==見[み]せてください==。読[よ]み終[お]わったら、二週間[にしゅうかん]以内[いない]に==返[かえ]してください==。',
    translation:'When borrowing books, please show your card at the desk. Once you finish reading, please return them within two weeks.',
    note:'Public guidance signs across Japan rely heavily on V てください.',
   },
   comparison:{
    heading:'V てください (request an action) vs N をください (request an item)',
    leftLabel:'V て + ください',
    rightLabel:'N + をください',
    rows:[
     {aspect:'Asks for',left:'**Performing an action**',right:'**Giving an item / food order**'},
     {aspect:'Example',left:'ここへ==来[き]てください==。',right:'お水[みず]==をください==。',ja:true},
     {aspect:'Meaning',left:'Please come here.',right:'Water, please.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ます-stem or dictionary form',
     wrong:'ちょっと待[ま]ちください。',
     right:'ちょっと==待[ま]ってください==。',
     reason:'Before ください, the verb must be in **て-form** (待[ま]って), not the ます-stem or dictionary form.',
    },
    {
     kind:'boundary',
     badge:'Never insert を after て-form',
     wrong:'教[おし]えてをください。',
     right:'==教[おし]えてください==。',
     reason:'を only follows nouns (お水[みず]をください); after て-form, attach **ください** directly.',
    },
   ],
  },
  writing:{
   heading:'Try writing two polite requests with V てください.',
   prompt:'Write 2 polite requests or instructions using V てください.',
   aids:[
    {ja:'待[ま]ってください',meaning:'please wait'},
    {ja:'教[おし]えてください',meaning:'please tell/teach me'},
    {ja:'書[か]いてください',meaning:'please write'},
    {ja:'見[み]せてください',meaning:'please show me'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts the verb cleanly into て-form before ください.',
    'Does not insert を between the て-form and ください.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (て-form) + ==ください==',isJa:true},
    {key:'Softener',value:'すみませんが、… V ==てください==',isJa:true},
    {key:'Hospitality',value:'どうぞ、V ==てください==',isJa:true},
    {key:'Negative',value:'V ==ないでください== (“Please don’t …”)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always place the **て-form** straight before ください (no を), and watch **行[い]ってください / 来[き]てください**.',
   reminder:{ja:'すみません、もう少[すこ]しゆっくり==話[はな]してください==。',translation:'Excuse me, please speak a little more slowly.'},
   relatedTitle:'Other request & rule patterns',
   related:[
    {ja:'V ないでください',meaning:'please don’t …'},
    {ja:'V てもいいですか',meaning:'may I …?'},
    {ja:'N をください',meaning:'please give me item N'},
   ],
  },
  practiceLead:'Convert the verb cleanly into て-form and follow directly with ください without extra particles.',
 },

 G083:{
  id:'G083',
  strandLabel:'Requests & Rules · Polite “Please Don’t”',
  meaning:{
   heading:'Ask someone politely not to do something with V ないでください.',
   lead:'This is the negative twin of V てください. Take the verb’s **ない-form** and attach **でください** → **“Please don’t …”** (used for gentle signs, reminders, and warm reassurance).',
   beforeAfter:{
    beforeLabel:'Positive request (V てください)',
    beforeText:'ここで写真[しゃしん]を撮[と]ってください。',
    beforeIsJapanese:true,
    beforeSub:'Please take photos here.',
    afterLabel:'Negative request (V ないでください)',
    afterJa:'ここで写真[しゃしん]を==撮[と]らないでください==。',
    afterSub:'Please do not take photos here.',
   },
   breakdownTitle:'Sentence breakdown · ない-form + でください',
   tokens:[
    {ja:'ここで',role:'Location',literal:'here'},
    {ja:'写真[しゃしん]を撮[と]ら==ない==',role:'ない-form',literal:'not take photos'},
    {ja:'==でください==',role:'“Please don’t”',literal:'please don’t',focus:true},
   ],
  },
  formation:{
   heading:'Add でください directly after the ない-form.',
   lead:'Everything rests on building the **ない-form** cleanly (Unit 11): remember **買[か]う → 買[か]わないでください**, **する → しないでください**, and **来[く]る → 来[こ]ないでください**.',
   chainTitle:'Dictionary form → V ないでください',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'忘[わす]れる / 吸[す]う'},
    {form:'ない-form',label:'忘[わす]れない / 吸[す]わない'},
    {form:'V ==ないでください==',label:'忘[わす]れないでください / 吸[す]わないでください',focus:true},
   ],
   tables:[
    {
     heading:'Everyday V ないでください examples',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Public notice','ここに入[はい]==らないでください==。','Please do not enter here.'],jaCols:[1]},
      {cells:['Reminder','傘[かさ]を忘[わす]==れないでください==。','Please don’t forget your umbrella.'],jaCols:[1]},
      {cells:['Reassuring a friend','心配[しんぱい]==しないでください==。','Please don’t worry.'],jaCols:[1],badge:{text:'Warm',tone:'mint'}},
      {cells:['Doctor’s advice','今日[きょう]はお風呂[ふろ]に入[はい]==らないでください==。','Please don’t take a bath today.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ここでたばこを吸[す]ってもいいですか。',translation:'May I smoke here?'},
    {speaker:'B',ja:'すみません、ここでは吸[す]==わないでください==。',translation:'I’m sorry, please do not smoke here.'},
   ],
  },
  examples:{
   heading:'Polite yet clear—from museum signs to comforting a friend.',
   lead:'Just like V てください, this pattern sounds genuinely caring when offering advice like **無理[むり]をしないでください** (“Please don’t overdo it”).',
   sentence:{
    label:'Sentence · At a museum',
    ja:'作品[さくひん]に触[さわ]==らないでください==。',
    translation:'Please do not touch the artwork.',
    note:'触[さわ]る is Group 1 → 触[さわ]らない + でください.',
   },
   dialogue:{
    label:'Dialogue · Reassuring a nervous friend',
    turns:[
     {speaker:'A',ja:'明日[あした]のスピーチ、とても緊張[きんちょう]します。',translation:'I’m so nervous about tomorrow’s speech.'},
     {speaker:'B',ja:'大丈夫[だいじょうぶ]ですよ。あまり心配[しんぱい]==しないでください==。',translation:'You’ll be fine! Please don’t worry too much.'},
    ],
    note:'心配[しんぱい]しないでください (“Please don’t worry”) is one of the warmest everyday expressions in Japanese.',
   },
   reading:{
    label:'Short reading · Train etiquette',
    ja:'電車[でんしゃ]の中[なか]で、電話[でんわ]で話[はな]==さないでください==。また、大[おお]きい声[こえ]で騒[さわ]==がないでください==。ご協力[きょうりょく]お願[ねが]いします。',
    translation:'Please refrain from talking on the phone inside the train. Also, please do not make loud noise. Thank you for your cooperation.',
    note:'Public transit announcements in Japan favor V ないでください because it sounds far more courteous than a harsh ban.',
   },
   comparison:{
    heading:'V ないでください (polite request) vs V てはいけません (strict ban)',
    leftLabel:'V ないでください',
    rightLabel:'V てはいけません',
    rows:[
     {aspect:'Tone',left:'**Polite request** (“Please don’t …”)',right:'**Strict rule / ban** (“Must not …”)'},
     {aspect:'Base form',left:'**ない-form** + でください',right:'**て-form** + はいけません'},
     {aspect:'Example',left:'ここで==撮[と]らないでください==。',right:'ここで==撮[と]ってはいけません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never drop で before ください',
     wrong:'心配[しんぱい]しないください。',
     right:'心配[しんぱい]==しないでください==。',
     reason:'You must include **で** between the ない-form and ください (**ないでください**).',
    },
    {
     kind:'error',
     badge:'Do not use ません before でください',
     wrong:'忘[わす]れませんでください。',
     right:'忘[わす]==れないでください==。',
     reason:'Always use the **ない-form** (忘[わす]れない), never the polite ません form.',
    },
   ],
  },
  writing:{
   heading:'Try writing two polite “please don’t” sentences.',
   prompt:'Write 2 sentences using V ないでください: one public rule and one caring reminder for a friend.',
   aids:[
    {ja:'忘[わす]れないでください',meaning:'please don’t forget'},
    {ja:'心配[しんぱい]しないでください',meaning:'please don’t worry'},
    {ja:'撮[と]らないでください',meaning:'please don’t take photos'},
    {ja:'入[はい]らないでください',meaning:'please don’t enter'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts the verb to ない-form accurately (never ません).',
    'Includes で right before ください (ないでください).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ない-form) + ==でください==',isJa:true},
    {key:'Meaning',value:'“Please do not …”'},
    {key:'Warm phrases',value:'心配[しんぱい]==しないでください== · 無理[むり]==しないでください==',isJa:true},
    {key:'Must include',value:'==で== right before ください',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always use **ない-form + でください**—never **ないください** (missing で) or **ませんでください**.',
   reminder:{ja:'ここで写真[しゃしん]を==撮[と]らないでください==。',translation:'Please do not take photos here.'},
   relatedTitle:'Other rule patterns',
   related:[
    {ja:'V てください',meaning:'please do …'},
    {ja:'V てはいけません',meaning:'must not … (prohibition)'},
    {ja:'V なくてもいいです',meaning:'don’t have to …'},
   ],
  },
  practiceLead:'Convert each verb into its ない-form first, then attach でください completely.',
 },

 G084:{
  id:'G084',
  strandLabel:'Permissions & Rules · Granting Permission',
  meaning:{
   heading:'Express permission (“may / okay to”) with V てもいいです.',
   lead:'To grant permission or explain what is allowed—like **“You may write in pencil”** or **“You can take photos here”**—pair the て-form with **もいいです** (or **でもいいです** when the て-form ends in で).',
   beforeAfter:{
    beforeLabel:'Plain statement',
    beforeText:'ここで写真[しゃしん]を撮[と]ります。',
    beforeIsJapanese:true,
    beforeSub:'I take photos here.',
    afterLabel:'Giving permission (V てもいいです)',
    afterJa:'ここで写真[しゃしん]を==撮[と]ってもいいです==。',
    afterSub:'You may take photos here.',
   },
   breakdownTitle:'Sentence breakdown · て/で-form + もいいです',
   tokens:[
    {ja:'ここで',role:'Location',literal:'here'},
    {ja:'写真[しゃしん]を撮[と]っ==て==',role:'て-form',literal:'take photos'},
    {ja:'==もいいです==',role:'“May / is allowed”',literal:'is okay even if',focus:true},
   ],
  },
  formation:{
   heading:'Add もいいです after the て-form.',
   lead:'Watch the voiced endings: verbs whose て-form ends in **で** (飲[の]んで, 読[よ]んで, 泳[およ]いで) naturally take **でもいいです** (**飲[の]んでもいいです** = “you may drink”).',
   chainTitle:'て-form → V てもいいです',
   chainKind:'transform',
   steps:[
    {form:'て / で-form',label:'使[つか]って / 読[よ]んで'},
    {form:'V ==てもいいです / でもいいです==',label:'May / is allowed to …',focus:true},
   ],
   tables:[
    {
     heading:'Granting permission with てもいいです / でもいいです',
     headers:['て-form','Permission sentence','Meaning'],
     rows:[
      {cells:['書[か]いて','鉛筆[えんぴつ]で==書[か]いてもいいです==。','You may write in pencil.'],jaCols:[0,1]},
      {cells:['帰[かえ]って','もう==帰[かえ]ってもいいです==よ。','You can go home now.'],jaCols:[0,1],badge:{text:'Friendly',tone:'mint'}},
      {cells:['飲[の]んで','ここで水[みず]を==飲[の]んでもいいです==。','You may drink water here.'],jaCols:[0,1],badge:{text:'でもいい!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'テストのとき、辞書[じしょ]を使[つか]ってもいいですか。',translation:'May we use a dictionary during the test?'},
    {speaker:'B',ja:'はい、紙[かみ]の辞書[じしょ]は==使[つか]ってもいいです==よ。',translation:'Yes, you may use a paper dictionary.'},
   ],
  },
  examples:{
   heading:'Friendly and clear for giving the green light or explaining guidelines.',
   lead:'Adding **よ** at the end (**座[すわ]ってもいいですよ** = “Feel free to sit!”) turns permission into a warm welcome.',
   sentence:{
    label:'Sentence · Study-room rule',
    ja:'この部屋[へや]では、お水[みず]を==飲[の]んでもいいです==。',
    translation:'You may drink water in this room.',
    note:'飲[の]む → 飲[の]んで → 飲[の]んでもいいです (voiced で, not て).',
   },
   dialogue:{
    label:'Dialogue · Offering snacks to a friend',
    turns:[
     {speaker:'A',ja:'わあ、きれいなお菓子[かし]ですね！',translation:'Whoa, what pretty sweets!'},
     {speaker:'B',ja:'よかったら、一[ひと]つ==食[た]べてもいいです==よ。',translation:'If you’d like, you’re welcome to have one.'},
    ],
    note:'Pairing よかったら (“if you’d like”) with V てもいいですよ sounds warm and generous.',
   },
   reading:{
    label:'Short reading · Park rules',
    ja:'この公園[こうえん]では、芝生[しばふ]の上[うえ]で==休[やす]んでもいいです==。お弁当[べんとう]を==食[た]べてもいいです==。でも、ゴミは持[も]ち帰[かえ]ってください。',
    translation:'In this park you may rest on the lawn. You may eat a packed lunch too. However, please take your trash home.',
    note:'Stating what is allowed (てもいいです) alongside a polite reminder (てください) is classic Japanese signage.',
   },
   comparison:{
    heading:'V てもいいです (“may”) vs V なくてもいいです (“don’t have to”)',
    leftLabel:'V てもいいです',
    rightLabel:'V なくてもいいです',
    rows:[
     {aspect:'Meaning',left:'**Allowed** to do V (permission)',right:'**Not required** to do V (optional)'},
     {aspect:'Base form',left:'**て-form** + もいいです',right:'**ない-form** (い→く) + てもいいです'},
     {aspect:'Example',left:'ここへ==来[き]てもいいです==。',right:'明日[あした]は==来[こ]なくてもいいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Keep voiced で for む・ぶ・ぬ・ぐ',
     wrong:'ここで休[やす]んてもいいです。',
     right:'ここで==休[やす]んでもいいです==。',
     reason:'Because the て-form of 休[やす]む is 休[やす]んで, keep the voiced で: **休[やす]んでもいいです**.',
    },
    {
     kind:'boundary',
     badge:'Keep も in standard polite Japanese',
     wrong:'写真[しゃしん]を撮[と]っていいです。',
     right:'写真[しゃしん]を==撮[と]ってもいいです==。',
     reason:'In clean polite Japanese and N5 exams, always include **も** (**てもいいです**).',
    },
   ],
  },
  writing:{
   heading:'Try writing two things that are allowed using V てもいいです.',
   prompt:'Write 2 sentences with V てもいいです / でもいいです about rules at home, school, or a park.',
   aids:[
    {ja:'使[つか]ってもいいです',meaning:'may use'},
    {ja:'飲[の]んでもいいです',meaning:'may drink'},
    {ja:'座[すわ]ってもいいです',meaning:'may sit'},
    {ja:'帰[かえ]ってもいいです',meaning:'may go home'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses てもいいです or でもいいです matching each verb’s て-form.',
    'Includes the particle も cleanly.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (て/で-form) + ==もいいです==',isJa:true},
    {key:'Meaning',value:'“May / is allowed to …”'},
    {key:'Friendly',value:'V ==てもいいですよ==',isJa:true},
    {key:'Ask permission',value:'V ==てもいいですか==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Match **て** vs **で** to the verb’s て-form (**飲[の]んでもいいです**, **泳[およ]いでもいいです**) and keep **も**.',
   reminder:{ja:'ここで写真[しゃしん]を==撮[と]ってもいいです==よ。',translation:'You may take photos here.'},
   relatedTitle:'Permission & rule family',
   related:[
    {ja:'V てもいいですか',meaning:'may I …?'},
    {ja:'V てはいけません',meaning:'must not …'},
    {ja:'V なくてもいいです',meaning:'don’t have to …'},
   ],
  },
  practiceLead:'Match て vs で accurately before もいいです and distinguish permission (てもいい) from “not required” (なくてもいい).',
 },

 G085:{
  id:'G085',
  strandLabel:'Permissions & Rules · Asking Permission',
  meaning:{
   heading:'Ask for permission politely with V てもいいですか.',
   lead:'Simply add **か** to V てもいいです (**V てもいいですか**) to ask **“May I …?”**. It is the safest, most polite phrase whenever you want to sit down, snap a photo, borrow something, or step out.',
   beforeAfter:{
    beforeLabel:'Stating permission (V てもいいです)',
    beforeText:'ここに座[すわ]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'You may sit here.',
    afterLabel:'Asking permission (add か)',
    afterJa:'すみません、ここに==座[すわ]ってもいいですか==。',
    afterSub:'Excuse me, may I sit here?',
   },
   breakdownTitle:'Sentence breakdown · ask permission with てもいいですか',
   tokens:[
    {ja:'すみません、',role:'Polite opener',literal:'excuse me'},
    {ja:'ここに座[すわ]っ==て==',role:'Requested action',literal:'sit here'},
    {ja:'==もいいですか==',role:'“May I?”',literal:'may I?',focus:true},
   ],
  },
  formation:{
   heading:'End V てもいいです with か to ask permission.',
   lead:'Say yes warmly with **ええ、いいですよ / はい、どうぞ**. When turning down a friend’s or guest’s request, avoid a blunt てはいけません—soften it with **すみません、ちょっと…**!',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'すみません、',label:'Polite opener (optional)'},
    {form:'V (て/で-form)',label:'Action you want to take'},
    {form:'==もいいですか==。',label:'“May I …?”',focus:true},
   ],
   workedParts:['ちょっと','窓[まど]を開[あ]けて','==もいいですか==。'],
   workedTranslation:'May I open the window a little?',
   tables:[
    {
     heading:'Asking permission & replying naturally',
     headers:['Situation','Question','Natural reply'],
     rows:[
      {cells:['Saying yes','このペンを==借[か]りてもいいですか==。','ええ、いいですよ。どうぞ。'],jaCols:[1,2],badge:{text:'Yes',tone:'mint'}},
      {cells:['Declining softly','ここで写真[しゃしん]を==撮[と]ってもいいですか==。','すみません、ここはちょっと…。'],jaCols:[1,2],badge:{text:'Polite no',tone:'sand'}},
      {cells:['Official rule','ボールペンで==書[か]いてもいいですか==。','はい、書[か]いてもいいです。'],jaCols:[1,2]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、トイレに==行[い]ってもいいですか==。',translation:'Excuse me, may I go to the restroom?'},
    {speaker:'B',ja:'はい、どうぞ。',translation:'Yes, go right ahead.'},
   ],
  },
  examples:{
   heading:'Go-to polite question in classes, shops, cafés, and friends’ homes.',
   lead:'In Japanese shops, saying **見[み]てもいいですか** (“May I take a look?”) or **着[き]てみてもいいですか** (“May I try this on?”) always earns a warm smile.',
   sentence:{
    label:'Sentence · In a classroom or meeting',
    ja:'すみません、黒板[こくばん]の写真[しゃしん]を==撮[と]ってもいいですか==。',
    translation:'Excuse me, may I take a photo of the blackboard?',
    note:'Polite, respectful, and immediately clear.',
   },
   dialogue:{
    label:'Dialogue · Asking for a seat at a café',
    turns:[
     {speaker:'A',ja:'すみません、この席[せき]に==座[すわ]ってもいいですか==。',translation:'Excuse me, may I sit in this seat?'},
     {speaker:'B',ja:'はい、どうぞ。空[あ]いていますよ。',translation:'Yes, please go ahead. It’s free!'},
    ],
    note:'はい、どうぞ (“Yes, go ahead”) is the cleanest everyday way to grant permission.',
   },
   reading:{
    label:'Short reading · Visiting a friend’s home',
    ja:'客[きゃく]：「すてきな部屋[へや]ですね。あ、この本[ほん]、==見[み]てもいいですか==。」\n主人[しゅじん]：「ええ、いいですよ。どうぞ。あっ、エアコンが寒[さむ]かったら、==消[け]してもいいです==よ。」',
    translation:'Guest: “What a lovely room! Oh, may I look at this book?”\nHost: “Sure, go right ahead. Oh, and if the AC gets chilly, feel free to turn it off too.”',
    note:'Asking with てもいいですか shows thoughtful etiquette when visiting someone.',
   },
   comparison:{
    heading:'Saying no to a request: Soft (すみません、ちょっと…) vs Strict rule (てはいけません)',
    leftLabel:'すみません、ちょっと…',
    rightLabel:'いいえ、V てはいけません',
    rows:[
     {aspect:'Tone',left:'**Tactful & polite** (standard in conversation)',right:'**Firm / authoritative** (rules, safety, authority)'},
     {aspect:'Best with',left:'Friends, coworkers, guests, strangers',right:'Teachers to students, parents to kids, official rules'},
     {aspect:'Example',left:'すみません、ここは==ちょっと…==',right:'いいえ、ここで==撮[と]ってはいけません==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'てはいけません sounds too harsh to peers',
     wrong:'借[か]りてはいけません。',
     right:'すみません、==ちょっと…==。',
     reason:'Telling a peer てはいけません when they ask to borrow something sounds like scolding—give a brief reason or use すみません、ちょっと….',
    },
    {
     kind:'boundary',
     badge:'Do not ask permission with てくださいか',
     wrong:'ここに座[すわ]ってくださいか。',
     right:'ここに==座[すわ]ってもいいですか==。',
     reason:'てください asks someone else to act; to ask permission for yourself, always use **てもいいですか**.',
    },
   ],
  },
  writing:{
   heading:'Try asking two polite permission questions.',
   prompt:'Write 2 permission questions using V てもいいですか (such as in a class, café, or friend’s room).',
   aids:[
    {ja:'座[すわ]ってもいいですか',meaning:'may I sit?'},
    {ja:'借[か]りてもいいですか',meaning:'may I borrow?'},
    {ja:'見[み]てもいいですか',meaning:'may I look?'},
    {ja:'休[やす]んでもいいですか',meaning:'may I rest?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses accurate て/で-form before もいいですか.',
    'Does not confuse it with てください.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Ask permission',value:'すみません、V ==てもいいですか==',isJa:true},
    {key:'Approve',value:'ええ、いいですよ / はい、どうぞ',isJa:true},
    {key:'Soft decline',value:'すみません、ちょっと…',isJa:true},
    {key:'Voiced で',value:'飲[の]ん==でもいいですか== · 休[やす]ん==でもいいですか==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Avoid turning down peers bluntly with **てはいけません**—use a gentle reason or **すみません、ちょっと…**.',
   reminder:{ja:'すみません、ここに==座[すわ]ってもいいですか==。',translation:'Excuse me, may I sit here?'},
   relatedTitle:'Permission & rule family',
   related:[
    {ja:'V てもいいです',meaning:'may … (granting)'},
    {ja:'V てはいけません',meaning:'must not … (prohibition)'},
    {ja:'V てください',meaning:'please do …'},
   ],
  },
  practiceLead:'Use V てもいいですか / でもいいですか to request permission, and pick socially appropriate replies.',
 },

 G086:{
  id:'G086',
  strandLabel:'Permissions & Rules · Prohibition',
  meaning:{
   heading:'Express prohibition (“must not”) with V てはいけません.',
   lead:'For official rules, safety boundaries, and clear bans—like **“You must not smoke here”** or **“You must not drive after drinking”**—use **V てはいけません** (or **ではいけません** for voiced で-forms).',
   beforeAfter:{
    beforeLabel:'Allowed (V てもいいです)',
    beforeText:'ここでたばこを吸[す]ってもいいです。',
    beforeIsJapanese:true,
    beforeSub:'You may smoke here.',
    afterLabel:'Prohibited (V てはいけません)',
    afterJa:'ここでたばこを==吸[す]ってはいけません==。',
    afterSub:'You must not smoke here.',
   },
   breakdownTitle:'Sentence breakdown · て/で-form + はいけません (は read “wa”)',
   tokens:[
    {ja:'ここで',role:'Rule zone',literal:'here'},
    {ja:'たばこを吸[す]っ==て==',role:'て-form',literal:'smoke'},
    {ja:'==はいけません==',role:'Strict prohibition',literal:'must not / not allowed',focus:true},
   ],
  },
  formation:{
   heading:'Add はいけません after the て-form.',
   lead:'Just like the topic particle, **てはいけません** is always spelled **は**, never わ! And voiced で-forms (飲[の]んで, 泳[およ]いで) become **ではいけません**.',
   chainTitle:'て-form → V てはいけません',
   chainKind:'transform',
   steps:[
    {form:'て / で-form',label:'入[はい]って / 飲[の]んで'},
    {form:'V ==てはいけません / ではいけません==',label:'Must not / prohibited',focus:true},
   ],
   tables:[
    {
     heading:'Clear prohibitions across everyday rules',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Safety','お酒[さけ]を飲[の]んで、車[くるま]を==運転[うんてん]してはいけません==。','You must not drive after drinking alcohol.'],jaCols:[1],badge:{text:'Safety',tone:'sand'}},
      {cells:['Exam rules','テストのとき、隣[となり]の人[ひと]を見[み]==てはいけません==。','You must not look at your neighbor during a test.'],jaCols:[1]},
      {cells:['Voiced で','この川[かわ]で==泳[およ]いではいけません==。','You must not swim in this river.'],jaCols:[1],badge:{text:'では!',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ここに車[くるま]を止[と]めてもいいですか。',translation:'May I park my car here?'},
    {speaker:'B',ja:'いいえ、ここに==止[と]めてはいけません==。危[あぶ]ないですから。',translation:'No, you must not park here. It’s dangerous.'},
   ],
  },
  examples:{
   heading:'Firm and unambiguous—made for rules, safety, and classrooms.',
   lead:'Social boundary: because it sounds authoritative (“must not”), use it for **objective regulations**, **safety warnings**, **doctors/teachers/parents**—not to scold a boss or superior.',
   sentence:{
    label:'Sentence · Classroom rule',
    ja:'教室[きょうしつ]でスマホを==使[つか]ってはいけません==。',
    translation:'You must not use smartphones in the classroom.',
    note:'States an institutional rule clearly and directly.',
   },
   dialogue:{
    label:'Dialogue · Doctor’s instructions',
    turns:[
     {speaker:'A',ja:'先生[せんせい]、今日[きょう]、運動[うんどう]してもいいですか。',translation:'Doctor, may I exercise today?'},
     {speaker:'B',ja:'いいえ、今日[きょう]は==運動[うんどう]してはいけません==。ゆっくり休[やす]んでください。',translation:'No, you must not exercise today. Please get plenty of rest.'},
    ],
    note:'Doctors use V てはいけません clearly when giving medical restrictions.',
   },
   reading:{
    label:'Short reading · Swimming pool rules',
    ja:'プールに入[はい]る前[まえ]に、シャワーを浴[あ]びてください。プールサイドを==走[はし]ってはいけません==。また、カメラを持[も]ち==込[こ]んではいけません==。',
    translation:'Please shower before entering the pool. You must not run on the pool deck. Also, you must not bring cameras inside.',
    note:'Compare 走[はし]ってはいけません (ては) with 持[も]ち込[こ]んではいけません (では).',
   },
   comparison:{
    heading:'V てはいけません (“must not”) vs V なくてもいいです (“don’t have to”)',
    leftLabel:'V てはいけません',
    rightLabel:'V なくてもいいです',
    rows:[
     {aspect:'Meaning',left:'**Prohibited** (“not allowed to do”)',right:'**Optional** (“not required to do”)'},
     {aspect:'Example',left:'明日[あした]、==来[き]てはいけません==。',right:'明日[あした]、==来[こ]なくてもいいです==。',ja:true},
     {aspect:'Translation',left:'You are forbidden from coming tomorrow.',right:'You don’t have to come tomorrow.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Write は, never わ',
     wrong:'ここで吸[す]ってわいけません。',
     right:'ここで==吸[す]ってはいけません==。',
     reason:'Though pronounced “te wa ikemasen”, always write **は**, never わ.',
    },
    {
     kind:'error',
     badge:'Use では on voiced で-forms',
     wrong:'ここで泳[およ]いでてはいけません。',
     right:'ここで==泳[およ]いではいけません==。',
     reason:'泳[およ]いで already ends in で—attach はいけません directly to make **泳[およ]いではいけません**.',
    },
   ],
  },
  writing:{
   heading:'Try stating two clear rules with V てはいけません.',
   prompt:'Write 2 safety or public rules using V てはいけません / ではいけません.',
   aids:[
    {ja:'使[つか]ってはいけません',meaning:'must not use'},
    {ja:'入[はい]ってはいけません',meaning:'must not enter'},
    {ja:'飲[の]んではいけません',meaning:'must not drink'},
    {ja:'泳[およ]いではいけません',meaning:'must not swim'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Uses て/で + はいけません spelled accurately with は.',
    'Expresses a genuine prohibition rather than “not required”.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (て/で-form) + ==はいけません==',isJa:true},
    {key:'Spelling',value:'Write ==は==, read “wa”',isJa:true},
    {key:'Meaning',value:'“Must not / is prohibited”'},
    {key:'Casual',value:'V ==ちゃだめ== / ==じゃだめ==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always spell with **は** (never わ), use **ではいけません** after で-forms, and keep it distinct from **なくてもいいです** (“don’t have to”).',
   reminder:{ja:'ここでたばこを==吸[す]ってはいけません==。',translation:'You must not smoke here.'},
   relatedTitle:'Full rule set',
   related:[
    {ja:'V ないでください',meaning:'please don’t (softer)'},
    {ja:'V てもいいです',meaning:'may … (allowed)'},
    {ja:'V なくてもいいです',meaning:'don’t have to …'},
   ],
  },
  practiceLead:'Match て/で + はいけません (spelled は) and confirm the meaning is a strict ban, not merely optional.',
 },

 G087:{
  id:'G087',
  strandLabel:'Permissions & Rules · No Obligation',
  meaning:{
   heading:'Express “don’t have to” with V なくてもいいです.',
   lead:'To say **“You don’t need to come tomorrow”** or **“You don’t have to take off your shoes”**, take the **ない-form**, change **い → く**, and attach **てもいいです** → **V なくてもいいです**.',
   beforeAfter:{
    beforeLabel:'Obligation (must)',
    beforeText:'靴[くつ]を脱[ぬ]がなければなりません。',
    beforeIsJapanese:true,
    beforeSub:'You must take off your shoes.',
    afterLabel:'No obligation (V なくてもいいです)',
    afterJa:'靴[くつ]を==脱[ぬ]がなくてもいいです==。',
    afterSub:'You don’t have to take off your shoes.',
   },
   breakdownTitle:'Sentence breakdown · literally “even if you don’t do V, it’s fine”',
   tokens:[
    {ja:'明日[あした]は',role:'Time',literal:'tomorrow'},
    {ja:'来[こ]な==く==',role:'ない-form (い → く)',literal:'not come'},
    {ja:'==てもいいです==',role:'“Is okay”',literal:'don’t have to',focus:true},
   ],
  },
  formation:{
   heading:'Change the final い of ない to くてもいいです.',
   lead:'Best news: because every ない-form ends in the exact same **い**, **ない → なくてもいいです** is **100% regular** for every verb (including **しない → しなくてもいいです** and **来[こ]ない → 来[こ]なくてもいいです**)!',
   chainTitle:'ない-form → V なくてもいいです',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'行[い]く / 払[はら]う'},
    {form:'ない-form',label:'行[い]かない / 払[はら]わない'},
    {form:'V ==なくてもいいです==',label:'行[い]かなくてもいいです / 払[はら]わなくてもいいです',focus:true},
   ],
   tables:[
    {
     heading:'Converting ない-form → V なくてもいいです',
     headers:['ない-form','Don’t have to (なくてもいいです)','Meaning'],
     rows:[
      {cells:['行[い]かない','行[い]か==なくてもいいです==','don’t have to go'],jaCols:[0,1]},
      {cells:['急[いそ]がない','急[いそ]が==なくてもいいです==','don’t need to hurry'],jaCols:[0,1]},
      {cells:['心配[しんぱい]しない','心配[しんぱい]し==なくてもいいです==','don’t need to worry'],jaCols:[0,1],badge:{text:'Warm',tone:'mint'}},
      {cells:['来[こ]ない','来[こ]==なくてもいいです==','don’t have to come'],jaCols:[0,1],badge:{text:'来[こ]ない!',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、レポートを出[だ]さなければなりませんか。',translation:'Do I have to turn in the report tomorrow?'},
    {speaker:'B',ja:'いいえ、明日[あした]は==出[だ]さなくてもいいです==よ。来週[らいしゅう]でいいです。',translation:'No, you don’t have to turn it in tomorrow. Next week is fine.'},
   ],
  },
  examples:{
   heading:'The exact negative reply to “Do I have to …?”.',
   lead:'Remember this classic N5 exam pair: whenever someone asks **“Must I do V?”** (〜なければなりませんか) and the answer is “no, it’s not required”, reply **いいえ、V なくてもいいです**!',
   sentence:{
    label:'Sentence · Day off',
    ja:'日曜日[にちようび]は会社[かいしゃ]へ==行[い]かなくてもいいです==。',
    translation:'I don’t have to go to the office on Sundays.',
    note:'Unlike 行[い]ってはいけません (“forbidden to go”), this simply means no obligation.',
   },
   dialogue:{
    label:'Dialogue · Telling a guest not to bother',
    turns:[
     {speaker:'A',ja:'あのう、お皿[さら]を洗[あら]いましょうか。',translation:'Um, shall I wash the dishes?'},
     {speaker:'B',ja:'いいえ、==洗[あら]わなくてもいいです==よ。ゆっくりしてください。',translation:'No, you don’t need to wash them! Please relax.'},
    ],
    note:'Warm and hospitable when telling someone not to trouble themselves.',
   },
   reading:{
    label:'Short reading · Conversation class guidelines',
    ja:'このクラスでは、教科書[きょうかしょ]を==買[か]わなくてもいいです==。プリントを配[くば]ります。また、難[むずか]しい漢字[かんじ]は==書[か]かなくてもいいです==。ひらがなで大丈夫[だいじょうぶ]です。',
    translation:'In this class you don’t need to buy a textbook. We hand out worksheets. Also, you don’t have to write difficult kanji; hiragana is fine.',
    note:'Notice 買[か]わなくてもいいです (from 買[か]わない) and 書[か]かなくてもいいです (from 書[か]かない).',
   },
   comparison:{
    heading:'V なくてもいいです (“don’t have to”) vs V てはいけません (“must not”)',
    leftLabel:'V なくてもいいです',
    rightLabel:'V てはいけません',
    rows:[
     {aspect:'Meaning',left:'**Not required** (optional; doing it is fine)',right:'**Strictly forbidden** (not allowed)'},
     {aspect:'Example',left:'薬[くすり]を==飲[の]まなくてもいいです==。',right:'お酒[さけ]を==飲[の]んではいけません==。',ja:true},
     {aspect:'Context',left:'Recovered → no longer need medicine',right:'Sick / driving → alcohol is forbidden'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not attach てもいい straight to ない',
     wrong:'明日[あした]は来[こ]ないてもいいです。',
     right:'明日[あした]は==来[こ]なくてもいいです==。',
     reason:'Always swap the final **い** of ない to **く** before てもいいです → **なくてもいいです**.',
    },
    {
     kind:'boundary',
     badge:'Do not answer “must I?” with てはいけません',
     wrong:'いいえ、出[だ]してはいけません。',
     right:'いいえ、==出[だ]さなくてもいいです==。',
     reason:'When you mean “you don’t have to” (not “you are forbidden”), always use **なくてもいいです**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you don’t have to do.',
   prompt:'Write 2 sentences using V なくてもいいです about things that are optional on days off or in class.',
   aids:[
    {ja:'行[い]かなくてもいいです',meaning:'don’t have to go'},
    {ja:'買[か]わなくてもいいです',meaning:'don’t need to buy'},
    {ja:'急[いそ]がなくてもいいです',meaning:'don’t need to rush'},
    {ja:'心配[しんぱい]しなくてもいいです',meaning:'don’t need to worry'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts ない cleanly into なくてもいいです (never ないてもいい).',
    'Conveys “not required”, not “forbidden”.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ない-form − い) + ==くてもいいです==',isJa:true},
    {key:'Shortcut',value:'V ==ない== → V ==なくてもいいです==',isJa:true},
    {key:'Meaning',value:'“Don’t have to / don’t need to …”'},
    {key:'Negative reply',value:'Answers “No” to V なければなりませんか',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Always shift **ない → なくてもいいです** (never ないてもいい), and keep it distinct from prohibition (**てはいけません**).',
   reminder:{ja:'明日[あした]は会社[かいしゃ]へ==行[い]かなくてもいいです==。',translation:'I don’t have to go to the office tomorrow.'},
   relatedTitle:'Obligation & permission family',
   related:[
    {ja:'V なければなりません',meaning:'must … (obligation)'},
    {ja:'V てもいいです',meaning:'may … (permission)'},
    {ja:'V てはいけません',meaning:'must not …'},
   ],
  },
  practiceLead:'Shift ない → なくてもいいです accurately and check that the context is “not required” rather than “forbidden”.',
 },

 G088:{
  id:'G088',
  strandLabel:'Permissions & Rules · Obligation',
  meaning:{
   heading:'Express obligation (“must / have to”) with V なければなりません.',
   lead:'To say **“I have to take medicine”** or **“I must wake up early tomorrow”**, start from the **ない-form**, swap **い → ければ**, and close with **なりません** → **V なければなりません** (literally: “if I don’t do V, it won’t do”).',
   beforeAfter:{
    beforeLabel:'Ordinary plan (～ます)',
    beforeText:'明日[あした]、早[はや]く起[お]きます。',
    beforeIsJapanese:true,
    beforeSub:'I will wake up early tomorrow.',
    afterLabel:'Obligation (V なければなりません)',
    afterJa:'明日[あした]、早[はや]く==起[お]きなければなりません==。',
    afterSub:'I have to wake up early tomorrow.',
   },
   breakdownTitle:'Sentence breakdown · ない-form (い → ければ) + なりません',
   tokens:[
    {ja:'毎日[まいにち]、',role:'Frequency',literal:'every day'},
    {ja:'薬[くすり]を飲[の]まな==ければ==',role:'“If I don’t take”',literal:'if not take'},
    {ja:'==なりません==',role:'“Won’t do”',literal:'must / have to',focus:true},
   ],
  },
  formation:{
   heading:'Change the final い of ない to ければなりません.',
   lead:'Just like G087, every ない-form ends in **い**, so **い → ければなりません** is **100% regular** across all verbs! For past tense (“had to …”), change the ending to **なりませんでした**!',
   chainTitle:'ない-form → V なければなりません',
   chainKind:'transform',
   steps:[
    {form:'Dictionary form',label:'帰[かえ]る / 勉強[べんきょう]する'},
    {form:'ない-form',label:'帰[かえ]らない / 勉強[べんきょう]しない'},
    {form:'V ==なければなりません==',label:'帰[かえ]らなければなりません',focus:true},
   ],
   tables:[
    {
     heading:'V なければなりません in present, past, and everyday speech',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['Present obligation','パスポートを==見[み]せなければなりません==。','You must show your passport.'],jaCols:[1]},
      {cells:['Past obligation','昨日[きのう]は残業[ざんぎょう]==しなければなりませんでした==。','I had to work overtime yesterday.'],jaCols:[1],badge:{text:'Past',tone:'sand'}},
      {cells:['Spoken polite','もう==帰[かえ]らないといけません==。','I’ve got to head home now.'],jaCols:[1],badge:{text:'Spoken',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'明日[あした]、何時[なんじ]までに==来[こ]なければなりませんか==。',translation:'By what time do I have to arrive tomorrow?'},
    {speaker:'B',ja:'八時[はちじ]半[はん]までに来[き]てください。',translation:'Please arrive by 8:30.'},
   ],
  },
  examples:{
   heading:'Essential for deadlines, rules, and personal duties.',
   lead:'It looks long at first glance, so read it in two smooth beats: **V なければ** + **なりません**—it soon becomes second nature!',
   sentence:{
    label:'Sentence · Deadline obligation',
    ja:'金曜日[きんようび]までにレポートを==出[だ]さなければなりません==。',
    translation:'I have to submit the report by Friday.',
    note:'Pairs naturally with deadline **〜までに** (“by that time”).',
   },
   dialogue:{
    label:'Dialogue · Excusing yourself politely',
    turns:[
     {speaker:'A',ja:'もう帰[かえ]るんですか。もう少[すこ]し話[はな]しましょうよ。',translation:'Leaving already? Let’s chat a bit longer!'},
     {speaker:'B',ja:'すみません、六時[ろくじ]までに家[いえ]へ==帰[かえ]らなければなりません==。',translation:'I’m sorry, I have to be home by six.'},
    ],
    note:'Polite and clear when you need to excuse yourself due to a schedule.',
   },
   reading:{
    label:'Short reading · Preparing for the JLPT',
    ja:'来月[らいげつ]、日本語[にほんご]の試験[しけん]があります。毎日[まいにち]、漢字[かんじ]を十[じゅっ]個[こ]==覚[おぼ]えなければなりません==。でも、日曜日[にちようび]は少[すこ]し休[やす]みたいです。',
    translation:'Next month there is a Japanese exam. Every day I have to memorize ten kanji. On Sunday, though, I want to rest a little.',
    note:'覚[おぼ]える (Group 2) → 覚[おぼ]えない → 覚[おぼ]えなければなりません.',
   },
   comparison:{
    heading:'V なければなりません (“must”) vs V なくてもいいです (“don’t have to”)',
    leftLabel:'V なければなりません',
    rightLabel:'V なくてもいいです',
    rows:[
     {aspect:'Meaning',left:'**Required / must** do V',right:'**Optional / don’t have to** do V'},
     {aspect:'From ない-form',left:'ない → **なければなりません**',right:'ない → **なくてもいいです**'},
     {aspect:'Example',left:'薬[くすり]を==飲[の]まなければなりません==。',right:'薬[くすり]を==飲[の]まなくてもいいです==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never drop ければ',
     wrong:'明日[あした]、行[い]かないなりません。',
     right:'明日[あした]、==行[い]かなければなりません==。',
     reason:'You must change the final い of ない to **ければ** before なりません (**なければなりません**).',
    },
    {
     kind:'boundary',
     badge:'Past tense is なりませんでした',
     wrong:'行[い]かなければなりました。',
     right:'==行[い]かなければなりませんでした==。',
     reason:'Because なりません is negative, its past form is **なりませんでした** (never なりました).',
    },
   ],
  },
  writing:{
   heading:'Try writing two things you have to do this week.',
   prompt:'Write 2 sentences using V なければなりません about obligations or deadlines you have today or this week.',
   aids:[
    {ja:'勉強[べんきょう]しなければなりません',meaning:'have to study'},
    {ja:'帰[かえ]らなければなりません',meaning:'have to go home'},
    {ja:'出[だ]さなければなりません',meaning:'have to submit'},
    {ja:'〜までに',meaning:'by (deadline)'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Converts ない cleanly into なければなりません.',
    'Uses なりませんでした if describing a past obligation.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'V (ない-form − い) + ==ければなりません==',isJa:true},
    {key:'Past tense',value:'V ==なければなりませんでした==',isJa:true},
    {key:'Spoken polite',value:'V ==ないといけません== / ==なきゃ==',isJa:true},
    {key:'“No need” reply',value:'いいえ、V ==なくてもいいです==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never skip **ければ** before なりません, and remember past tense is **なりませんでした** (not なりました).',
   reminder:{ja:'毎日[まいにち]、薬[くすり]を==飲[の]まなければなりません==。',translation:'I have to take medicine every day.'},
   relatedTitle:'Unit 13 rule quartet',
   related:[
    {ja:'V なくてもいいです',meaning:'don’t have to …'},
    {ja:'V てはいけません',meaning:'must not …'},
    {ja:'V てもいいです',meaning:'may … (allowed)'},
   ],
  },
  practiceLead:'Convert ない → なければなりません (past: なりませんでした), and answer “no need” with なくてもいいです.',
 },
};
