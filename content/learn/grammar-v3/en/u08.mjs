export default {
 G047:{
  id:'G047',
  strandLabel:'Polite Expressions · Ordering & Requests',
  meaning:{
   heading:'Order food or ask for an item politely with N をください.',
   lead:'At a restaurant, café, or shop counter in Japan, simply name what you want and close with **をください** (“Please give me …”). Short, polite, and universally understood.',
   beforeAfter:{
    beforeLabel:'Just naming the item',
    beforeText:'コーヒー',
    beforeIsJapanese:true,
    beforeSub:'Coffee (too abrupt on its own)',
    afterLabel:'Add をください',
    afterJa:'コーヒー==をください==。',
    afterSub:'Coffee, please.',
   },
   breakdownTitle:'Sentence breakdown · item + を + (count) + ください',
   tokens:[
    {ja:'コーヒー==を==',role:'Item / order',literal:'coffee',focus:true},
    {ja:'二[ふた]つ',role:'Quantity (optional)',literal:'two'},
    {ja:'==ください==',role:'Polite request',literal:'please give me',focus:true},
   ],
  },
  formation:{
   heading:'Use N + を + (quantity) + ください.',
   lead:'When specifying how many, place the **counter between を and ください** (**りんごを三[みっ]つください** = “Three apples, please”) with no extra particle after the number.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Item / Menu',label:'N'},
    {form:'==を==',label:'Object marker',focus:true},
    {form:'(Count) + ==ください==',label:'Please give me',focus:true},
   ],
   workedParts:['お水[みず]','==を==','==ください==。'],
   workedTranslation:'Water, please.',
   tables:[
    {
     heading:'Everyday situations for N をください',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Ordering food','ラーメン==をください==。','Ramen, please.'],jaCols:[1]},
      {cells:['With a quantity','コーヒー==を==二[ふた]つ==ください==。','Two coffees, please.'],jaCols:[1],badge:{text:'With count',tone:'mint'}},
      {cells:['While pointing','これ==をください==。','This one, please.'],jaCols:[1]},
      {cells:['Even softer','メニュー==をお願[ねが]いします==。','Could I have the menu, please?'],jaCols:[1],badge:{text:'Alternative',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'ご注文[ちゅうもん]はお決[き]まりですか。',translation:'Are you ready to order?'},
    {speaker:'B',ja:'はい、カレーライス==を==一[ひと]つ==ください==。',translation:'Yes, one curry rice, please.'},
   ],
  },
  examples:{
   heading:'Your #1 survival phrase at cafés, bakeries, and ticket counters.',
   lead:'Whether ordering lunch, buying train tickets, or asking for a map at a hotel desk, **N をください** works smoothly every time.',
   sentence:{
    label:'Sentence · At a bakery',
    ja:'すみません、このクロワッサン==を==二[ふた]つ==ください==。',
    translation:'Excuse me, two of these croissants, please.',
    note:'Opening with すみません gets the clerk’s attention warmly.',
   },
   dialogue:{
    label:'Dialogue · Ordering at a café',
    turns:[
     {speaker:'A',ja:'いらっしゃいませ。何[なに]になさいますか。',translation:'Welcome! What can I get for you?'},
     {speaker:'B',ja:'ホットコーヒー==を==一[ひと]つと、チーズケーキ==を==一[ひと]つ==ください==。',translation:'One hot coffee and one cheesecake, please.'},
    ],
    note:'When ordering two items, connect them with と and end once with ください.',
   },
   reading:{
    label:'Short reading · Buying fruit',
    ja:'客[きゃく]：「すみません、そのりんご==を==三[みっ]つ==ください==。それから、バナナ==もください==。」\n店員[てんいん]：「はい、ありがとうございます。」',
    translation:'Customer: “Excuse me, three of those apples, please. And bananas too, please.”\nClerk: “Certainly, thank you!”',
    note:'When adding a follow-up item, swap を for も (バナナもください = “bananas too, please”).',
   },
   comparison:{
    heading:'N をください vs V てください',
    leftLabel:'N + をください',
    rightLabel:'V て + ください',
    rows:[
     {aspect:'Asks for',left:'**Physical items / orders** (nouns)',right:'**An action** (please read, please wait)'},
     {aspect:'Example',left:'地図[ちず]==をください==。',right:'ゆっくり話[はな]==してください==。',ja:true},
     {aspect:'Meaning',left:'A map, please.',right:'Please speak slowly.'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Dropping を in standard Japanese',
     wrong:'お水[みず]ください。',
     right:'お水[みず]==をください==。',
     reason:'In clean standard Japanese and N5 exams, always include the object particle **を** before ください.',
    },
    {
     kind:'boundary',
     badge:'Wrong counter placement',
     wrong:'二[ふた]つコーヒーをください。',
     right:'コーヒー==を==二[ふた]つ==ください==。',
     reason:'Place the quantity **after を** right before ください—never in front of the noun.',
    },
   ],
  },
  writing:{
   heading:'Try placing an order in Japanese.',
   prompt:'Write 2 restaurant or shop requests using N をください (include a quantity in one of them).',
   aids:[
    {ja:'〜をください',meaning:'please give me …'},
    {ja:'一[ひと]つ・二[ふた]つ',meaning:'one / two items'},
    {ja:'お水[みず]',meaning:'water'},
    {ja:'これ',meaning:'this one'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Follows N + を + (count) + ください in the right order.',
    'Places any counter after を rather than before the noun.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Core frame',value:'N + ==をください==',isJa:true},
    {key:'With count',value:'N + ==を== + Count + ==ください==',isJa:true},
    {key:'Add another',value:'N + ==もください==',isJa:true},
    {key:'Softer',value:'N + ==をお願[ねが]いします==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Put the **count between を and ください** (**りんごを二[ふた]つください**), and use **V てください** when requesting an action.',
   reminder:{ja:'すみません、コーヒー==を==二[ふた]つ==ください==。',translation:'Excuse me, two coffees, please.'},
   relatedTitle:'Other shop & café phrases',
   related:[
    {ja:'〜をお願[ねが]いします',meaning:'please (items & services)'},
    {ja:'V てください',meaning:'please do …'},
    {ja:'いくらですか',meaning:'how much is it?'},
   ],
  },
  practiceLead:'Check that を is included and that counters sit cleanly between を and ください.',
 },

 G048:{
  id:'G048',
  strandLabel:'Verbs · Suggestions',
  meaning:{
   heading:'Suggest doing something together with V ましょう (“Let’s …”).',
   lead:'When you want to enthusiastically propose an activity—like **“Let’s eat!”** or **“Let’s take a break!”**—simply change the polite ending **ます** to **ましょう**.',
   beforeAfter:{
    beforeLabel:'Regular statement (～ます)',
    beforeText:'昼[ひる]ごはんを食[た]べます。',
    beforeIsJapanese:true,
    beforeSub:'I eat lunch.',
    afterLabel:'Turn into “Let’s…” (ます → ましょう)',
    afterJa:'一緒[いっしょ]に昼[ひる]ごはんを食[た]べ==ましょう==。',
    afterSub:'Let’s eat lunch together!',
   },
   breakdownTitle:'Sentence breakdown · verb stem stays the same, ます → ましょう',
   tokens:[
    {ja:'一緒[いっしょ]に',role:'Togetherness',literal:'together'},
    {ja:'昼[ひる]ごはんを',role:'Direct object',literal:'lunch'},
    {ja:'食[た]べ==ましょう==',role:'Polite “let’s”',literal:'let’s eat!',focus:true},
   ],
  },
  formation:{
   heading:'Swap ます for ましょう—and add か (ましょうか) to offer help.',
   lead:'Every verb follows one exception-free rule: **V ます → V ましょう**. Add **か** at the end (**V ましょうか**) to say **“Shall we…?”** or **“Shall I help you…?”**.',
   chainTitle:'Converting ～ます → ～ましょう',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'行[い]きます / 休[やす]みます'},
    {form:'V ==ましょう==',label:'Let’s … (suggestion)',focus:true},
    {form:'V ==ましょうか==',label:'Shall I …? / Shall we …?'},
   ],
   tables:[
    {
     heading:'Core uses of ～ましょう and ～ましょうか',
     headers:['Form','Example sentence','Meaning & context'],
     rows:[
      {cells:['V ==ましょう==','少[すこ]し休[やす]み==ましょう==。','Let’s rest a bit. (Direct suggestion)'],jaCols:[1]},
      {cells:['V ==ましょう== (accepting)','はい、行[い]き==ましょう==！','Yes, let’s go! (Accepting an invite)'],jaCols:[1],badge:{text:'Accept',tone:'mint'}},
      {cells:['V ==ましょうか==','荷物[にもつ]を持[も]ち==ましょうか==。','Shall I carry your bag? (Offering help)'],jaCols:[1],badge:{text:'Offer',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'そろそろ帰[かえ]り==ましょう==か。',translation:'Shall we head home soon?'},
    {speaker:'B',ja:'はい、そうし==ましょう==。',translation:'Yes, let’s do that!'},
   ],
  },
  examples:{
   heading:'Warm and upbeat once everyone is ready to move.',
   lead:'The short reply **そうしましょう** (“Yes, let’s do that!”) is a staple for enthusiastically agreeing with any suggestion.',
   sentence:{
    label:'Sentence · Starting a session',
    ja:'じゃ、日本語[にほんご]の勉強[べんきょう]を始[はじ]め==ましょう==。',
    translation:'Well then, let’s start studying Japanese.',
    note:'Teachers, guides, and teammates use V ましょう constantly to kick off an activity.',
   },
   dialogue:{
    label:'Dialogue · Offering help with ましょうか',
    turns:[
     {speaker:'A',ja:'重[おも]そうですね。手伝[てつだ]い==ましょうか==。',translation:'That looks heavy. Shall I help?'},
     {speaker:'B',ja:'すみません、お願[ねが]いします。',translation:'Thank you so much, please do.'},
    ],
    note:'With か attached, the speaker volunteers to perform the action for the listener.',
   },
   reading:{
    label:'Short reading · Office lunch break',
    ja:'もう十二時[じゅうにじ]ですね。そろそろ昼[ひる]ごはんを食[た]べに行[い]き==ましょう==。駅[えき]の前[まえ]に新[あたら]しい店[みせ]ができましたよ。そこで食[た]べ==ましょう==。',
    translation:'It’s already twelve o’clock. Let’s go get lunch soon. A new restaurant opened in front of the station. Let’s eat there.',
    note:'V ましょう feels natural and upbeat when the plan is already welcome.',
   },
   comparison:{
    heading:'V ましょう vs V ませんか',
    leftLabel:'V ましょう (“Let’s …”)',
    rightLabel:'V ませんか (“Won’t you …?”)',
    rows:[
     {aspect:'Tone',left:'**Upbeat & direct** (assumes agreement)',right:'**Polite & open** (leaves easy room to decline)'},
     {aspect:'Best for',left:'Friends, teammates, or **accepting an invite**',right:'First-time invitations to coworkers or acquaintances'},
     {aspect:'Example',left:'コーヒーを飲[の]み==ましょう==。',right:'コーヒーを飲[の]み==ませんか==。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Never add です',
     wrong:'一緒[いっしょ]に行[い]きましょうです。',
     right:'一緒[いっしょ]に行[い]き==ましょう==。',
     reason:'～ましょう is already a complete polite verb ending—never stack です after it.',
    },
    {
     kind:'boundary',
     badge:'Declining an offer gently',
     wrong:'いいえ、持[も]ちません。',
     right:'いいえ、==大丈夫[だいじょうぶ]です==。',
     reason:'When politely declining an offer of help (持[も]ちましょうか), say **いいえ、大丈夫[だいじょうぶ]です** (“No, I’m all right, thank you”).',
    },
   ],
  },
  writing:{
   heading:'Try writing one suggestion and one offer of help.',
   prompt:'Write 1 “Let’s…” sentence using V ましょう and 1 offer of help using V ましょうか.',
   aids:[
    {ja:'一緒[いっしょ]に',meaning:'together'},
    {ja:'休[やす]みましょう',meaning:'let’s rest'},
    {ja:'行[い]きましょう',meaning:'let’s go'},
    {ja:'手伝[てつだ]いましょうか',meaning:'shall I help?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Replaces ます with ましょう cleanly with no extra です.',
    'Distinguishes a suggestion (ましょう) from an offer of help (ましょうか).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Suggestion',value:'V ます → V ==ましょう== (“Let’s …”)',isJa:true},
    {key:'Offer / Shall we',value:'V ==ましょうか== (“Shall I help…?”)',isJa:true},
    {key:'Quick agree',value:'はい、そうし==ましょう==。',isJa:true},
    {key:'Decline offer',value:'いいえ、大丈夫[だいじょうぶ]です。',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never put **です** after ましょう. For a gentler first-time invitation, use **V ませんか** instead.',
   reminder:{ja:'一緒[いっしょ]に昼[ひる]ごはんを食[た]べ==ましょう==。',translation:'Let’s eat lunch together!'},
   relatedTitle:'Related invitation patterns',
   related:[
    {ja:'V ませんか',meaning:'won’t you …? (politer invite)'},
    {ja:'V ましょうか',meaning:'shall we / shall I help'},
    {ja:'V ませんか → ましょう',meaning:'invite & accept pair'},
   ],
  },
  practiceLead:'Convert ます → ましょう for suggestions or accepting invites, and add か (ましょうか) when offering assistance.',
 },

 G049:{
  id:'G049',
  strandLabel:'Verbs · Polite Invitations',
  meaning:{
   heading:'Invite someone politely while giving them space to choose: V ませんか.',
   lead:'Even though **～ませんか** looks like a negative question, it is **not asking “why don’t you?”**—it is the most polite, considerate way to invite someone: **“Would you like to … together?”**.',
   beforeAfter:{
    beforeLabel:'Plain schedule question (～ますか)',
    beforeText:'明日[あした]、映画[えいが]を見[み]ますか。',
    beforeIsJapanese:true,
    beforeSub:'Are you watching a movie tomorrow? (Just checking plans)',
    afterLabel:'Polite invitation (～ませんか)',
    afterJa:'明日[あした]、一緒[いっしょ]に映画[えいが]を見[み]==ませんか==。',
    afterSub:'Would you like to watch a movie together tomorrow?',
   },
   breakdownTitle:'Sentence breakdown · invite with ませんか, accept with ましょう',
   tokens:[
    {ja:'一緒[いっしょ]に',role:'Togetherness',literal:'together'},
    {ja:'映画[えいが]を',role:'Direct object',literal:'a movie'},
    {ja:'見[み]==ませんか==',role:'Polite invitation',literal:'would you like to watch?',focus:true},
   ],
  },
  formation:{
   heading:'Swap ます → ませんか; accept with ましょう, decline softly.',
   lead:'The classic pair: A invites with **V ませんか**, and to say yes B replies **ええ、V ましょう** (“Sure, let’s!”). To decline gracefully, skip a blunt いいえ and soften it with **すみません、ちょっと…** (“Sorry, it’s a bit difficult…”).',
   chainTitle:'Forming a polite invitation',
   chainKind:'transform',
   steps:[
    {form:'V ます',label:'飲[の]みます / 行[い]きます'},
    {form:'V ==ませんか==',label:'Would you like to …?',focus:true},
   ],
   tables:[
    {
     heading:'Inviting, accepting, and declining gracefully',
     headers:['Role','Example sentence','Meaning'],
     rows:[
      {cells:['Inviting','今度[こんど]、一緒[いっしょ]に食事[しょくじ]し==ませんか==。','Would you like to grab a meal sometime?'],jaCols:[1]},
      {cells:['Accepting','いいですね！ぜひ行[い]き==ましょう==。','Sounds great! Let’s definitely go!'],jaCols:[1],badge:{text:'Accept',tone:'mint'}},
      {cells:['Declining softly','すみません、土曜日[どようび]はちょっと…。','Sorry, Saturday is a little tough for me…'],jaCols:[1],badge:{text:'Polite',tone:'sand'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'一緒[いっしょ]にコーヒーを飲[の]み==ませんか==。',translation:'Would you like to get coffee together?'},
    {speaker:'B',ja:'ええ、いいですね。飲[の]み==ましょう==。',translation:'Sure, sounds good. Let’s go!'},
   ],
  },
  examples:{
   heading:'The safest, most thoughtful way to invite coworkers or new friends.',
   lead:'Because **V ませんか** respects the other person’s schedule, native speakers reach for it whenever making an initial invitation.',
   sentence:{
    label:'Sentence · Inviting to lunch',
    ja:'今日[きょう]、一緒[いっしょ]に昼[ひる]ごはんを食[た]べ==ませんか==。',
    translation:'Would you like to eat lunch together today?',
    note:'Polite, warm, and zero pressure.',
   },
   dialogue:{
    label:'Dialogue · Declining gracefully',
    turns:[
     {speaker:'A',ja:'日曜日[にちようび]、一緒[いっしょ]に京都[きょうと]へ行[い]き==ませんか==。',translation:'Would you like to go to Kyoto together on Sunday?'},
     {speaker:'B',ja:'すみません、日曜日[にちようび]は用事[ようじ]がありますから、ちょっと…。また今度[こんど]お願[ねが]いします。',translation:'I’m sorry, I have errands on Sunday so it’s a bit tricky… Next time, please!'},
    ],
    note:'Adding また今度[こんど]お願[ねが]いします (“Let’s do next time!”) keeps the mood friendly.',
   },
   reading:{
    label:'Short reading · Texting a classmate',
    ja:'アリさん、明日[あした]の午後[ごご]、図書館[としょかん]で一緒[いっしょ]にテストの勉強[べんきょう]をし==ませんか==。二時[にじ]ごろはどうですか。',
    translation:'Ari, would you like to study together for the test at the library tomorrow afternoon? How about around two?',
    note:'Pairing V ませんか with どうですか (“How about…?”) sounds effortlessly natural.',
   },
   comparison:{
    heading:'V ますか (asking plans) vs V ませんか (inviting)',
    leftLabel:'V ますか',
    rightLabel:'V ませんか',
    rows:[
     {aspect:'Intent',left:'Simply **asking a fact or plan**',right:'**Inviting** the listener to join you'},
     {aspect:'Example',left:'お茶[ちゃ]を飲[の]==みますか==。',right:'お茶[ちゃ]を飲[の]==みませんか==。',ja:true},
     {aspect:'Meaning',left:'Do you drink tea?',right:'Would you like to have some tea?'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Accept with ましょう, not ません',
     wrong:'はい、見[み]ません。',
     right:'はい、==見[み]ましょう==。',
     reason:'Even though the invite uses ませんか, accepting always uses positive **V ましょう**.',
    },
    {
     kind:'boundary',
     badge:'Avoid blunt いいえ、行きません',
     wrong:'いいえ、行[い]きません。',
     right:'すみません、==ちょっと…==。',
     reason:'Turning down an invite with a flat いいえ、行[い]きません feels cold—soften it with すみません、ちょっと….',
    },
   ],
  },
  writing:{
   heading:'Try inviting a friend politely with V ませんか.',
   prompt:'Write 1 polite invitation using V ませんか and 1 positive reply accepting with V ましょう.',
   aids:[
    {ja:'一緒[いっしょ]に',meaning:'together'},
    {ja:'行[い]きませんか',meaning:'would you like to go?'},
    {ja:'食[た]べませんか',meaning:'would you like to eat?'},
    {ja:'いいですね',meaning:'sounds great!'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'The invitation uses V ませんか cleanly.',
    'The acceptance uses V ましょう (not V ません).',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Polite invite',value:'（一緒[いっしょ]に）V ==ませんか==',isJa:true},
    {key:'Accept',value:'いいですね！V ==ましょう==',isJa:true},
    {key:'Decline softly',value:'すみません、ちょっと…',isJa:true},
    {key:'Contrast',value:'V ますか = ask · V ==ませんか== = invite',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Don’t let the negative ending trick you: say yes to **V ませんか** with **V ましょう**, never ません!',
   reminder:{ja:'一緒[いっしょ]に映画[えいが]を見[み]==ませんか==。',translation:'Would you like to watch a movie together?'},
   relatedTitle:'Other invitation patterns',
   related:[
    {ja:'V ましょう',meaning:'let’s … (direct / accepting)'},
    {ja:'V ましょうか',meaning:'shall we / offering help'},
    {ja:'〜はどうですか',meaning:'how about …?'},
   ],
  },
  practiceLead:'Distinguish V ませんか (polite invitation) from V ますか (plain question), and accept invites with V ましょう.',
 },

 G050:{
  id:'G050',
  strandLabel:'Particles · Complete Lists',
  meaning:{
   heading:'List two or more nouns exhaustively with N₁ と N₂ (“and”).',
   lead:'When ordering food or naming a **complete set** of items (“ramen and gyoza”, “Saturday and Sunday”), connect the nouns with **と**.',
   beforeAfter:{
    beforeLabel:'Single item',
    beforeText:'コーヒーをください。',
    beforeIsJapanese:true,
    beforeSub:'Coffee, please.',
    afterLabel:'Combine a complete pair with と',
    afterJa:'コーヒー==と==サンドイッチをください。',
    afterSub:'Coffee and a sandwich, please.',
   },
   breakdownTitle:'Sentence breakdown · と sits strictly between nouns',
   tokens:[
    {ja:'コーヒー',role:'Item 1',literal:'coffee'},
    {ja:'==と==',role:'“And” (complete list)',literal:'and',focus:true},
    {ja:'サンドイッチを',role:'Item 2 + particle',literal:'sandwich'},
    {ja:'ください',role:'Predicate',literal:'please give me'},
   ],
  },
  formation:{
   heading:'Link nouns with と—never use it for adjectives or verbs.',
   lead:'For three items, place **と** between each pair (**A と B と C**). Attach the sentence particle (は, が, を) **once after the final noun**.',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'N₁',label:'Item 1'},
    {form:'==と==',label:'“And”',focus:true},
    {form:'N₂ + particle',label:'Item 2 + role'},
   ],
   workedParts:['土曜日[どようび]','==と==','日曜日[にちようび]は休[やす]みです。'],
   workedTranslation:'Saturday and Sunday are days off.',
   tables:[
    {
     heading:'Complete noun lists with N₁ と N₂',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Ordering food','カレー==と==サラダをお願[ねが]いします。','Curry and salad, please.'],jaCols:[1]},
      {cells:['Class days','月曜日[げつようび]==と==木曜日[もくようび]に授業[じゅぎょう]があります。','I have class on Monday and Thursday.'],jaCols:[1]},
      {cells:['Three items','パン==と==卵[たまご]==と==牛乳[ぎゅうにゅう]を買[か]いました。','I bought bread, eggs, and milk.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'お店[みせ]の休[やす]みは何曜日[なんようび]ですか。',translation:'What days is the shop closed?'},
    {speaker:'B',ja:'火曜日[かようび]==と==水曜日[すいようび]です。',translation:'Tuesday and Wednesday.'},
   ],
  },
  examples:{
   heading:'Exact and clear—ideal for orders and fixed schedules.',
   lead:'Because **と** signals a complete list, always use **と** when placing orders so the staff knows every item you want.',
   sentence:{
    label:'Sentence · Ordering two dishes',
    ja:'すみません、ラーメン==と==ぎょうざをください。',
    translation:'Excuse me, ramen and gyoza, please.',
    note:'The particle を attaches once at the end of the whole phrase ラーメンとぎょうざ.',
   },
   dialogue:{
    label:'Dialogue · Naming your subjects',
    turns:[
     {speaker:'A',ja:'大学[だいがく]で何[なに]を勉強[べんきょう]していますか。',translation:'What are you studying at university?'},
     {speaker:'B',ja:'経済[けいざい]==と==日本語[にほんご]を勉強[べんきょう]しています。',translation:'I’m studying economics and Japanese.'},
    ],
    note:'Naming the exact two subjects cleanly calls for と.',
   },
   reading:{
    label:'Short reading · Daily breakfast',
    ja:'毎朝[まいあさ]、トースト==と==目玉焼[めだまや]きを食[た]べます。飲[の]み物[もの]はコーヒー==と==水[みず]です。簡単[かんたん]ですが、おいしいです。',
    translation:'Every morning I eat toast and a fried egg. My drinks are coffee and water. Simple, yet delicious.',
    note:'Every item in the breakfast is listed completely with と.',
   },
   comparison:{
    heading:'N₁ と N₂ (complete) vs N₁ や N₂ (open examples)',
    leftLabel:'N₁ と N₂',
    rightLabel:'N₁ や N₂（など）',
    rows:[
     {aspect:'Scope',left:'**Everything in the list** is named',right:'**Just examples** (other items exist too)'},
     {aspect:'Ordering food',left:'**Always use と** (be exact!)',right:'Never use や when ordering a meal'},
     {aspect:'Example',left:'りんご==と==バナナを買[か]いました。',right:'りんご==や==バナナなどを買[か]いました。',ja:true},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'と never links adjectives or verbs',
     wrong:'安[やす]いとおいしいです。',
     right:'安[やす]==くて==おいしいです。',
     reason:'**と connects nouns only**. To link adjectives (“cheap and tasty”), use the て-form (安[やす]くて).',
    },
    {
     kind:'boundary',
     badge:'Do not add an extra と at the end',
     wrong:'パンと卵[たまご]とを食[た]べます。',
     right:'パン==と==卵[たまご]を食[た]べます。',
     reason:'Place と only **between** the nouns, not after the last noun before を.',
    },
   ],
  },
  writing:{
   heading:'Try listing a meal order or schedule with と.',
   prompt:'Write 2 sentences using N₁ と N₂: one restaurant order and one weekly schedule.',
   aids:[
    {ja:'〜と〜',meaning:'… and … (complete)'},
    {ja:'をください',meaning:'please give me'},
    {ja:'土曜日[どようび]と日曜日[にちようび]',meaning:'Saturday and Sunday'},
    {ja:'買[か]いました',meaning:'bought'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'と connects nouns only (never adjectives or verbs).',
    'The sentence particle is placed once after the final noun.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'N₁ ==と== N₂ (+ particle)',isJa:true},
    {key:'Meaning',value:'Exhaustive list (“both A and B”)'},
    {key:'Scope',value:'Connects **nouns only**'},
    {key:'For adjectives',value:'Use て-form instead (安[やす]くて)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Never use **と** to join **adjectives or verbs** (“cheap and good” = **安[やす]くておいしい**), and never pair it with **など**.',
   reminder:{ja:'コーヒー==と==サンドイッチをください。',translation:'Coffee and a sandwich, please.'},
   relatedTitle:'Other noun linkers',
   related:[
    {ja:'N₁ や N₂ など',meaning:'open examples (etc.)'},
    {ja:'N₁ か N₂',meaning:'alternatives (or)'},
    {ja:'Person と',meaning:'together with someone'},
   ],
  },
  practiceLead:'Use と for complete noun lists (like orders or fixed days), and avoid using it between adjectives or verbs.',
 },

 G051:{
  id:'G051',
  strandLabel:'Particles · Alternatives',
  meaning:{
   heading:'Express “A or B” inside a sentence with か.',
   lead:'Besides marking questions at the end of a sentence, **か** placed between two nouns means **“or”**—as in **“I eat bread or rice”** or **“on Saturday or Sunday”**.',
   beforeAfter:{
    beforeLabel:'Both together (と)',
    beforeText:'毎朝[まいあさ]、パンとご飯[はん]を食[た]べます。',
    beforeIsJapanese:true,
    beforeSub:'Every morning I eat bread AND rice together.',
    afterLabel:'One or the other (か)',
    afterJa:'毎朝[まいあさ]、パン==か==ご飯[はん]を食[た]べます。',
    afterSub:'Every morning I eat bread or rice.',
   },
   breakdownTitle:'Sentence breakdown · か means “either one of these”',
   tokens:[
    {ja:'パン',role:'Option 1',literal:'bread'},
    {ja:'==か==',role:'“Or”',literal:'or',focus:true},
    {ja:'ご飯[はん]を',role:'Option 2 + object',literal:'rice'},
    {ja:'食[た]べます',role:'Verb',literal:'eat'},
   ],
  },
  formation:{
   heading:'Put か straight between two options: A か B (+ particle).',
   lead:'Just like と and や, attach the sentence particle (は, が, を, に, で) **once after the final option**—for example, **土曜日[どようび]か日曜日[にちようび]に** (“on Saturday or Sunday”).',
   chainTitle:'Formula & aligned example',
   chainKind:'formula',
   steps:[
    {form:'Option A',label:'N₁'},
    {form:'==か==',label:'“Or”',focus:true},
    {form:'Option B + particle',label:'N₂ + role'},
   ],
   workedParts:['バス','==か==','電車[でんしゃ]で行[い]きます。'],
   workedTranslation:'I’ll go by bus or train.',
   tables:[
    {
     heading:'Everyday alternatives with A か B',
     headers:['Context','Example sentence','Meaning'],
     rows:[
      {cells:['Meals','昼[ひる]はそば==か==うどんを食[た]べます。','For lunch I eat soba or udon.'],jaCols:[1]},
      {cells:['Scheduling','金曜日[きんようび]==か==土曜日[どようび]に会[あ]いましょう。','Let’s meet on Friday or Saturday.'],jaCols:[1]},
      {cells:['Transport','タクシー==か==地下鉄[ちかてつ]で行[い]きましょう。','Let’s go by taxi or subway.'],jaCols:[1]},
      {cells:['Rough numbers','二[ふた]つ==か==三[みっ]つ買[か]います。','I’ll buy two or three.'],jaCols:[1],badge:{text:'Numbers',tone:'mint'}},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'週末[しゅうまつ]、どこへ行[い]きますか。',translation:'Where are you going this weekend?'},
    {speaker:'B',ja:'海[うみ]==か==山[やま]へ行[い]きたいです。',translation:'I want to go to the beach or the mountains.'},
   ],
  },
  examples:{
   heading:'Keeps plans flexible and requests easygoing.',
   lead:'Whenever a choice is still open—or either option works fine—**A か B** says it effortlessly in one phrase.',
   sentence:{
    label:'Sentence · Flexible routine',
    ja:'休[やす]みの日[ひ]は家[いえ]==か==カフェで本[ほん]を読[よ]みます。',
    translation:'On my days off I read books at home or at a café.',
    note:'The location particle で attaches once at the end of 家[いえ]かカフェ.',
   },
   dialogue:{
    label:'Dialogue · Easygoing drink request',
    turns:[
     {speaker:'A',ja:'お飲[の]み物[もの]、何[なに]がいいですか。',translation:'What would you like to drink?'},
     {speaker:'B',ja:'お水[みず]==か==お茶[ちゃ]をお願[ねが]いします。',translation:'Water or tea, please.'},
    ],
    note:'Saying お水[みず]かお茶[ちゃ] sounds relaxed and considerate—whichever is convenient.',
   },
   reading:{
    label:'Short reading · Planning a long weekend',
    ja:'来月[らいげつ]の連休[れんきゅう]に、友達[ともだち]と箱根[はこね]==か==日光[にっこう]へ行[い]きます。車[くるま]==か==電車[でんしゃ]で行[い]く予定[よてい]です。',
    translation:'Over next month’s long weekend, I’ll go to Hakone or Nikko with friends. We plan to go by car or train.',
    note:'か works smoothly for destinations (箱根[はこね]か日光[にっこう]へ) and vehicles (車[くるま]か電車[でんしゃ]で) alike.',
   },
   comparison:{
    heading:'N₁ か N₂ (either/or phrase) vs A ですか、B ですか (choice question)',
    leftLabel:'N₁ か N₂',
    rightLabel:'A ですか、B ですか',
    rows:[
     {aspect:'Role',left:'Names **alternatives (“A or B”)** inside a statement/request',right:'**Directly asks** someone to pick A or B'},
     {aspect:'Example',left:'パン==か==ご飯[はん]を食[た]べます。',right:'パン==ですか==、ご飯[はん]==ですか==。',ja:true},
     {aspect:'Meaning',left:'I eat bread or rice.',right:'Is it bread or rice?'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Use A ですか、B ですか for direct choice questions',
     wrong:'コーヒーか紅茶[こうちゃ]ですか。',
     right:'コーヒー==ですか==、紅茶[こうちゃ]==ですか==。',
     reason:'To ask “Would you like coffee or tea?”, Japanese puts two questions side by side (**A ですか、B ですか**), not A か B ですか.',
    },
    {
     kind:'boundary',
     badge:'Mixing up と (“and”) vs か (“or”)',
     wrong:'コーヒーと紅茶[こうちゃ]を飲[の]みます。',
     right:'コーヒー==か==紅茶[こうちゃ]を飲[の]みます。',
     reason:'と means you drink both every morning; when you pick one or the other, use **か**.',
    },
   ],
  },
  writing:{
   heading:'Try writing two sentences with A か B.',
   prompt:'Write 2 sentences using A か B about your meal choices or weekend plans.',
   aids:[
    {ja:'〜か〜',meaning:'… or …'},
    {ja:'土曜日[どようび]か日曜日[にちようび]',meaning:'Saturday or Sunday'},
    {ja:'バスか電車[でんしゃ]',meaning:'bus or train'},
    {ja:'お願[ねが]いします',meaning:'please'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'Places か between two nouns, with the sentence particle after the second noun.',
    'Expresses an “either/or” alternative rather than “both”.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Pattern',value:'A ==か== B + particle',isJa:true},
    {key:'Meaning',value:'“A or B” (one or the other)'},
    {key:'With numbers',value:'二[ふた]つ==か==三[みっ]つ (two or three)',isJa:true},
    {key:'Choice question',value:'A ですか、B ですか (not A か B ですか)',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **A か B** for alternatives inside a sentence; use **A ですか、B ですか** when directly asking someone to pick between two options.',
   reminder:{ja:'毎朝[まいあさ]、パン==か==ご飯[はん]を食[た]べます。',translation:'Every morning I eat bread or rice.'},
   relatedTitle:'Other noun linkers',
   related:[
    {ja:'N₁ と N₂',meaning:'and (both)'},
    {ja:'N₁ や N₂ など',meaning:'open examples'},
    {ja:'A ですか、B ですか',meaning:'choice question'},
   ],
  },
  practiceLead:'Use か between nouns for “or (either one)”, and distinguish it from と (“and”) and A ですか、B ですか.',
 },

 G052:{
  id:'G052',
  strandLabel:'Sentence-Final Particles · Agreement',
  meaning:{
   heading:'Invite agreement and add warmth with ね (“…, isn’t it? / right?”).',
   lead:'Add **ね** at the end of a sentence when you expect your listener to **agree** or **share the same knowledge**—like saying **“It’s hot today, isn’t it?”** or **“Delicious, right?”**.',
   beforeAfter:{
    beforeLabel:'Flat statement',
    beforeText:'今日[きょう]は暑[あつ]いです。',
    beforeIsJapanese:true,
    beforeSub:'Today is hot. (Sounds like a weather report)',
    afterLabel:'Add ね for warmth and rapport',
    afterJa:'今日[きょう]は暑[あつ]いです==ね==。',
    afterSub:'It’s hot today, isn’t it? (Invites a friendly nod)',
   },
   breakdownTitle:'Sentence breakdown · ね sits at the very end after です / ます',
   tokens:[
    {ja:'このケーキ、',role:'Shared experience',literal:'this cake'},
    {ja:'おいしいです',role:'Polite predicate',literal:'is delicious'},
    {ja:'==ね==',role:'Agreement / rapport',literal:'isn’t it?',focus:true},
   ],
  },
  formation:{
   heading:'Attach ね straight onto です or ～ます.',
   lead:'**ね** has two everyday flavors: a gentle falling tone to **share a feeling** (“Delicious, isn’t it?”), and a slightly rising tone to **confirm shared info** (“The meeting starts at 9, right?”).',
   chainTitle:'Statement → warm connection with ね',
   chainKind:'transform',
   steps:[
    {form:'Polite sentence (です / ます)',label:'Plain statement'},
    {form:'Polite sentence + ==ね==。',label:'Agreement / confirmation',focus:true},
   ],
   tables:[
    {
     heading:'Everyday roles of sentence-final ね',
     headers:['Role','Example sentence','Meaning & vibe'],
     rows:[
      {cells:['Shared impression','いい天気[てんき]です==ね==。','Nice weather, isn’t it? (Looking outside together)'],jaCols:[1],badge:{text:'Rapport',tone:'mint'}},
      {cells:['Confirming info','明日[あした]は九時[くじ]からです==ね==。','Tomorrow starts at nine, right? (Double-checking)'],jaCols:[1],badge:{text:'Confirm',tone:'sand'}},
      {cells:['Empathy','それは大変[たいへん]でした==ね==。','That must have been tough! (Sympathy)'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'このラーメン、本当[ほんとう]においしいです==ね==。',translation:'This ramen is really delicious, isn’t it?'},
    {speaker:'B',ja:'ええ、おいしいです==ね==！また来[き]ましょう。',translation:'Yes, it really is! Let’s come again.'},
   ],
  },
  examples:{
   heading:'The secret to sounding warm and human instead of robotic.',
   lead:'Japanese speakers use **ね** constantly—praising food, making small talk about the weather, and showing empathy when a friend tells a story.',
   sentence:{
    label:'Sentence · Sharing a reaction at a café',
    ja:'このお店[みせ]は静[しず]かでいいです==ね==。',
    translation:'This shop is quiet and nice, isn’t it?',
    note:'Always attach a single ね right after です.',
   },
   dialogue:{
    label:'Dialogue · Confirming details',
    turns:[
     {speaker:'A',ja:'田中[たなか]さんの電話番号[でんわばんごう]は090-1234-5678です==ね==。',translation:'Tanaka’s phone number is 090-1234-5678, right?'},
     {speaker:'B',ja:'はい、そうです。',translation:'Yes, that’s right.'},
    ],
    note:'Here ね acts as “right?”—confirming information the speaker already has.',
   },
   reading:{
    label:'Short reading · Chatting on a walk',
    ja:'A：「桜[さくら]がとてもきれいです==ね==。」\nB：「本当[ほんとう]です==ね==。暖[あたた]かくなりました==ね==。」',
    translation:'A: “The cherry blossoms are so pretty, aren’t they?”\nB: “They really are. It’s gotten warm, hasn’t it?”',
    note:'Echoing ね back with 本当[ほんとう]ですね (“They really are!”) is classic warm Japanese small talk.',
   },
   comparison:{
    heading:'〜ね (shared) vs 〜よ (new to the listener)',
    leftLabel:'〜ね (“…, right? / isn’t it?”)',
    rightLabel:'〜よ (“…, you know!”)',
    rows:[
     {aspect:'Listener’s knowledge',left:'Listener **already knows or feels it too**',right:'Listener **does not know yet** (new info)'},
     {aspect:'Example',left:'今日[きょう]は寒[さむ]いです==ね==。',right:'この道[みち]は危[あぶ]ないです==よ==。',ja:true},
     {aspect:'Meaning',left:'It’s cold today, isn’t it? (Both outside)',right:'This road is dangerous, you know! (Warning)'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use ね for info the listener doesn’t know',
     wrong:'私[わたし]の誕生日[たんじょうび]は五月[ごがつ]ですね。',
     right:'私[わたし]の誕生日[たんじょうび]は五月[ごがつ]です==よ==。',
     reason:'If the listener does not already know your birthday, use **よ** (telling them), not ね (which assumes they already know).',
    },
    {
     kind:'boundary',
     badge:'ね always comes last',
     wrong:'暑[あつ]いねです。',
     right:'暑[あつ]いです==ね==。',
     reason:'Sentence-final ね always sits **after** です or ～ます, never before です.',
    },
   ],
  },
  writing:{
   heading:'Try writing two friendly sentences with ね.',
   prompt:'Write 2 sentences using ね: one sharing an impression (weather or food) and one confirming a schedule or fact.',
   aids:[
    {ja:'いいですね',meaning:'nice, isn’t it?'},
    {ja:'おいしいですね',meaning:'delicious, right?'},
    {ja:'暑[あつ]いですね',meaning:'hot, isn’t it?'},
    {ja:'〜からですね',meaning:'starts at …, right?'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'ね is placed at the very end after です / ～ます.',
    'Context matches shared experience or confirmation.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Position',value:'Polite sentence + ==ね==。',isJa:true},
    {key:'Shared feeling',value:'おいしいです==ね== (“Delicious, right?”)',isJa:true},
    {key:'Confirmation',value:'九時[くじ]からです==ね== (“From 9, right?”)',isJa:true},
    {key:'Warm reply',value:'本当[ほんとう]です==ね== / そうですね',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **ね** only when the listener **shares the experience or already knows**—for brand-new info, switch to **よ**.',
   reminder:{ja:'今日[きょう]はいい天気[てんき]です==ね==。',translation:'It’s nice weather today, isn’t it?'},
   relatedTitle:'Other sentence-final particles',
   related:[
    {ja:'〜よ',meaning:'new info / reminder'},
    {ja:'〜よね',meaning:'seeking confirmation'},
    {ja:'〜か',meaning:'question'},
   ],
  },
  practiceLead:'Check whether the listener already shares the feeling/fact (use ね) or is hearing new information (use よ).',
 },

 G053:{
  id:'G053',
  strandLabel:'Sentence-Final Particles · New Info',
  meaning:{
   heading:'Share new info, tips, or gentle reminders with よ (“…, you know!”).',
   lead:'The twin of ね is **よ**. Place **よ** at the very end when telling your listener **something they don’t know yet**—a recommendation, a helpful heads-up, or a friendly reassurance.',
   beforeAfter:{
    beforeLabel:'Plain neutral statement',
    beforeText:'このパンはおいしいです。',
    beforeIsJapanese:true,
    beforeSub:'This bread is delicious. (Matter-of-fact)',
    afterLabel:'Add よ to recommend it warmly',
    afterJa:'このパン、とてもおいしいです==よ==。',
    afterSub:'This bread is really delicious, you know! (Give it a try!)',
   },
   breakdownTitle:'Sentence breakdown · よ signals “here’s something new for you”',
   tokens:[
    {ja:'このパン、',role:'Topic',literal:'this bread'},
    {ja:'とてもおいしいです',role:'New info',literal:'is very delicious'},
    {ja:'==よ==',role:'New-info particle',literal:'you know!',focus:true},
   ],
  },
  formation:{
   heading:'Attach よ at the very end after です or ～ます.',
   lead:'Keep your voice light and friendly when saying **よ**—it sounds helpful and warm, never pushy.',
   chainTitle:'Statement → sharing new info with よ',
   chainKind:'transform',
   steps:[
    {form:'Polite sentence (です / ます)',label:'Plain info'},
    {form:'Polite sentence + ==よ==。',label:'Tip / reminder / assurance',focus:true},
   ],
   tables:[
    {
     heading:'Three natural uses of sentence-final よ',
     headers:['Situation','Example sentence','Meaning'],
     rows:[
      {cells:['Recommendation','あの店[みせ]のカレー、安[やす]くておいしいです==よ==。','The curry at that shop is cheap and delicious, you know!'],jaCols:[1],badge:{text:'Tip',tone:'mint'}},
      {cells:['Heads-up / reminder','あ、傘[かさ]を忘[わす]れました==よ==！','Hey, you forgot your umbrella!'],jaCols:[1],badge:{text:'Alert',tone:'sand'}},
      {cells:['Gentle correction','明日[あした]の会議[かいぎ]は二時[にじ]からです==よ==。','Tomorrow’s meeting starts at two, just so you know.'],jaCols:[1]},
     ],
    },
   ],
   qa:[
    {speaker:'A',ja:'すみません、このバスは駅[えき]へ行[い]きますか。',translation:'Excuse me, does this bus go to the station?'},
    {speaker:'B',ja:'はい、行[い]きます==よ==。',translation:'Yes, it sure does!'},
   ],
  },
  examples:{
   heading:'Indispensable for giving tips, reminders, and reassurance.',
   lead:'Friends and shop staff add **よ** all the time to recommend dishes or reassure you (“It’s not spicy at all!” = 辛[から]くないです==よ==).',
   sentence:{
    label:'Sentence · Reassuring a friend',
    ja:'この料理[りょうり]は辛[から]くないです==よ==。食[た]べてみてください。',
    translation:'This dish isn’t spicy at all! Give it a try.',
    note:'よ softens the sentence into warm reassurance.',
   },
   dialogue:{
    label:'Dialogue · Alerting a stranger',
    turns:[
     {speaker:'A',ja:'すみません、スマホが落[お]ちました==よ==！',translation:'Excuse me, you dropped your phone!'},
     {speaker:'B',ja:'あ、ありがとうございます！',translation:'Oh, thank you so much!'},
    ],
    note:'Because B hasn’t noticed yet, A alerts them with よ (never ね).',
   },
   reading:{
    label:'Short reading · Local travel tips',
    ja:'京都[きょうと]へ行[い]きますか。秋[あき]はとてもきれいです==よ==。でも、週末[しゅうまつ]は人[ひと]が多[おお]いです==よ==。朝[あさ]早[はや]く行[い]くといいです==よ==。',
    translation:'Are you going to Kyoto? Autumn is gorgeous there! Weekends get crowded, though. It’s great if you go early in the morning.',
    note:'Sharing helpful insider tips naturally stacks よ on each piece of new advice.',
   },
   comparison:{
    heading:'〜よ (new info) vs 〜ね (shared)',
    leftLabel:'〜よ (“…, you know!”)',
    rightLabel:'〜ね (“…, isn’t it?”)',
    rows:[
     {aspect:'Who knows?',left:'**You know, the listener doesn’t yet**',right:'**Both of you know / experience it**'},
     {aspect:'Example',left:'あ、雨[あめ]が降[ふ]っています==よ==。',right:'雨[あめ]、よく降[ふ]ります==ね==。',ja:true},
     {aspect:'Scene',left:'Telling someone still indoors',right:'Both looking out at the rain together'},
    ],
   },
   traps:[
    {
     kind:'error',
     badge:'Do not use よ for something obvious to both',
     wrong:'いい天気[てんき]ですよ。',
     right:'いい天気[てんき]です==ね==。',
     reason:'When you are both already standing outside in sunshine, use **ね**—using よ can sound awkwardly bossy.',
    },
    {
     kind:'boundary',
     badge:'よ always comes last',
     wrong:'おいしいよです。',
     right:'おいしいです==よ==。',
     reason:'Sentence-final よ always sits right **after** です or ～ます.',
    },
   ],
  },
  writing:{
   heading:'Try giving a recommendation or heads-up with よ.',
   prompt:'Write 2 sentences using よ: one recommending a food or place, and one sharing new information or reassurance.',
   aids:[
    {ja:'おいしいですよ',meaning:'it’s delicious, you know'},
    {ja:'安[やす]いですよ',meaning:'it’s cheap, you know'},
    {ja:'便利[べんり]ですよ',meaning:'it’s convenient, you know'},
    {ja:'大丈夫[だいじょうぶ]ですよ',meaning:'it’s totally fine'},
   ],
   placeholder:'Write your Japanese sentence here…',
   rubric:[
    'よ is attached at the very end after です / ～ます.',
    'Delivers new info, a tip, or reassurance unknown to the listener.',
   ],
  },
  cheatSheet:{
   rules:[
    {key:'Position',value:'Polite sentence + ==よ==。',isJa:true},
    {key:'Recommendation',value:'とてもおいしいです==よ== (“So good!”)',isJa:true},
    {key:'Reassurance',value:'大丈夫[だいじょうぶ]です==よ== (“No worries!”)',isJa:true},
    {key:'Contrast',value:'Shared feeling/fact → use ==ね==',isJa:true},
   ],
   exceptionTitle:'Key boundary',
   exceptionBody:'Use **よ** for **new info, reminders, and tips**—switch to **ね** whenever the listener already sees or knows it.',
   reminder:{ja:'このパン、とてもおいしいです==よ==。',translation:'This bread is really delicious, you know!'},
   relatedTitle:'Other sentence-final particles',
   related:[
    {ja:'〜ね',meaning:'agreement / confirmation'},
    {ja:'〜よね',meaning:'checking agreement'},
    {ja:'〜か',meaning:'question'},
   ],
  },
  practiceLead:'Choose よ when giving new information, recommendations, or reminders the listener does not yet know.',
 },
};
